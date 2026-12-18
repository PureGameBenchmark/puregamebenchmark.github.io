var Zu=Object.defineProperty;var ju=(o,t,e)=>t in o?Zu(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var M=(o,t,e)=>ju(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rl="172",ts={ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,Dl=1,Ju=2,$h=1,Xh=2,In=3,Qn=0,je=1,fn=2,Kn=0,es=1,Gl=2,Il=3,Ll=4,Qu=5,mi=100,td=101,ed=102,nd=103,id=104,sd=200,od=201,rd=202,ad=203,ha=204,ua=205,ld=206,cd=207,hd=208,ud=209,dd=210,pd=211,fd=212,md=213,gd=214,da=0,pa=1,fa=2,os=3,ma=4,ga=5,_a=6,va=7,Yh=0,_d=1,vd=2,Jn=0,Md=1,xd=2,yd=3,qh=4,Sd=5,wd=6,bd=7,Zh=300,rs=301,as=302,Ma=303,xa=304,ir=306,ya=1e3,vi=1001,Sa=1002,en=1003,Ed=1004,Qs=1005,yn=1006,mr=1007,Mi=1008,kn=1009,jh=1010,Kh=1011,Bs=1012,al=1013,xi=1014,Ln=1015,$s=1016,ll=1017,cl=1018,ls=1020,Jh=35902,Qh=1021,tu=1022,mn=1023,eu=1024,nu=1025,ns=1026,cs=1027,iu=1028,hl=1029,su=1030,ul=1031,dl=1033,Oo=33776,zo=33777,Ho=33778,Vo=33779,wa=35840,ba=35841,Ea=35842,Ta=35843,Aa=36196,Ra=37492,Ca=37496,Pa=37808,Da=37809,Ga=37810,Ia=37811,La=37812,Na=37813,Ua=37814,ka=37815,Fa=37816,Ba=37817,Oa=37818,za=37819,Ha=37820,Va=37821,Wo=36492,Wa=36494,$a=36495,ou=36283,Xa=36284,Ya=36285,qa=36286,Td=3200,Ad=3201,ru=0,Rd=1,jn="",tn="srgb",hs="srgb-linear",qo="linear",ce="srgb",Ei=7680,Nl=519,Cd=512,Pd=513,Dd=514,au=515,Gd=516,Id=517,Ld=518,Nd=519,Ul=35044,kl="300 es",Nn=2e3,Zo=2001;class wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ns=Math.PI/180,Za=180/Math.PI;function fs(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[o&255]+Be[o>>8&255]+Be[o>>16&255]+Be[o>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Jt(o,t,e){return Math.max(t,Math.min(e,o))}function Ud(o,t){return(o%t+t)%t}function gr(o,t,e){return(1-e)*o+e*t}function vs(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ye(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const kd={DEG2RAD:Ns};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,i,s,r,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c)}set(t,e,n,i,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],w=i[1],x=i[4],v=i[7],T=i[2],E=i[5],y=i[8];return s[0]=r*_+a*w+l*T,s[3]=r*g+a*x+l*E,s[6]=r*p+a*v+l*y,s[1]=c*_+h*w+u*T,s[4]=c*g+h*x+u*E,s[7]=c*p+h*v+u*y,s[2]=d*_+f*w+m*T,s[5]=d*g+f*x+m*E,s[8]=d*p+f*v+m*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*r)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_r.makeScale(t,e)),this}rotate(t){return this.premultiply(_r.makeRotation(-t)),this}translate(t,e){return this.premultiply(_r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _r=new Zt;function lu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function jo(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Fd(){const o=jo("canvas");return o.style.display="block",o}const Fl={};function Zi(o){o in Fl||(Fl[o]=!0,console.warn(o))}function Bd(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Od(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zd(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Bl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){const o={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ce&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ce&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[hs]:{primaries:t,whitePoint:n,transfer:qo,toXYZ:Bl,fromXYZ:Ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Bl,fromXYZ:Ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),o}const ie=Hd();function Un(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function is(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ti;class Vd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ti===void 0&&(Ti=jo("canvas")),Ti.width=t.width,Ti.height=t.height;const n=Ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ti}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Un(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wd=0;class cu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(vr(i[r].image)):s.push(vr(i[r]))}else s=vr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function vr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Vd.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $d=0;class Ge extends wi{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=vi,i=vi,s=yn,r=Mi,a=mn,l=kn,c=Ge.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=fs(),this.name="",this.source=new cu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Zh;Ge.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,i=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,T=(p+1)/2,E=(h+d)/4,y=(u+_)/4,A=(m+g)/4;return x>v&&x>T?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=E/n,s=y/n):v>T?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=A/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=y/s,i=A/s),this.set(n,i,s,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xd extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ge(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new cu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Xd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hu extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],m=s[r+2],_=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,p*w);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}const v=a*w;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],m=s[r+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),m=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*l,this._y=i*h+r*l+s*a-n*c,this._z=s*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mr=new N,zl=new ti;class Xs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,un):un.fromBufferAttribute(s,r),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),eo.subVectors(this.max,Ms),Ai.subVectors(t.a,Ms),Ri.subVectors(t.b,Ms),Ci.subVectors(t.c,Ms),Bn.subVectors(Ri,Ai),On.subVectors(Ci,Ri),si.subVectors(Ai,Ci);let e=[0,-Bn.z,Bn.y,0,-On.z,On.y,0,-si.z,si.y,Bn.z,0,-Bn.x,On.z,0,-On.x,si.z,0,-si.x,-Bn.y,Bn.x,0,-On.y,On.x,0,-si.y,si.x,0];return!xr(e,Ai,Ri,Ci,eo)||(e=[1,0,0,0,1,0,0,0,1],!xr(e,Ai,Ri,Ci,eo))?!1:(no.crossVectors(Bn,On),e=[no.x,no.y,no.z],xr(e,Ai,Ri,Ci,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Tn=[new N,new N,new N,new N,new N,new N,new N,new N],un=new N,to=new Xs,Ai=new N,Ri=new N,Ci=new N,Bn=new N,On=new N,si=new N,Ms=new N,eo=new N,no=new N,oi=new N;function xr(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){oi.fromArray(o,s);const a=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const qd=new Xs,xs=new N,yr=new N;class sr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(yr)),this.expandByPoint(xs.copy(t.center).sub(yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new N,Sr=new N,io=new N,zn=new N,wr=new N,so=new N,br=new N;class pl{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Sr.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(Sr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(io),a=zn.dot(this.direction),l=-zn.dot(io),c=zn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,m;if(h>0)if(u=r*l-a,d=r*a-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sr).addScaledVector(io,d),f}intersectSphere(t,e){An.subVectors(t.center,this.origin);const n=An.dot(this.direction),i=An.dot(An)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,i,s){wr.subVectors(e,t),so.subVectors(n,t),br.crossVectors(wr,so);let r=this.direction.dot(br),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;zn.subVectors(this.origin,t);const l=a*this.direction.dot(so.crossVectors(zn,so));if(l<0)return null;const c=a*this.direction.dot(wr.cross(zn));if(c<0||l+c>r)return null;const h=-a*zn.dot(br);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,i,s,r,a,l,c,h,u,d,f,m,_,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,c,h,u,d,f,m,_,g)}set(t,e,n,i,s,r,a,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),s=1/Pi.setFromMatrixColumn(t,1).length(),r=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-r*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*h,e[9]=_-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=r*l,f=r*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=r*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,jd)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Hn.crossVectors(n,Je),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Hn.crossVectors(n,Je)),Hn.normalize(),oo.crossVectors(Je,Hn),i[0]=Hn.x,i[4]=oo.x,i[8]=Je.x,i[1]=Hn.y,i[5]=oo.y,i[9]=Je.y,i[2]=Hn.z,i[6]=oo.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],w=n[3],x=n[7],v=n[11],T=n[15],E=i[0],y=i[4],A=i[8],b=i[12],S=i[1],P=i[5],L=i[9],U=i[13],O=i[2],W=i[6],F=i[10],$=i[14],B=i[3],Z=i[7],et=i[11],_t=i[15];return s[0]=r*E+a*S+l*O+c*B,s[4]=r*y+a*P+l*W+c*Z,s[8]=r*A+a*L+l*F+c*et,s[12]=r*b+a*U+l*$+c*_t,s[1]=h*E+u*S+d*O+f*B,s[5]=h*y+u*P+d*W+f*Z,s[9]=h*A+u*L+d*F+f*et,s[13]=h*b+u*U+d*$+f*_t,s[2]=m*E+_*S+g*O+p*B,s[6]=m*y+_*P+g*W+p*Z,s[10]=m*A+_*L+g*F+p*et,s[14]=m*b+_*U+g*$+p*_t,s[3]=w*E+x*S+v*O+T*B,s[7]=w*y+x*P+v*W+T*Z,s[11]=w*A+x*L+v*F+T*et,s[15]=w*b+x*U+v*$+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+g*(+e*c*u-e*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],w=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,x=m*d*c-h*g*c-m*l*f+r*g*f+h*l*p-r*d*p,v=h*_*c-m*u*c+m*a*f-r*_*f-h*a*p+r*u*p,T=m*u*l-h*_*l-m*a*d+r*_*d+h*a*g-r*u*g,E=e*w+n*x+i*v+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/E;return t[0]=w*y,t[1]=(_*d*s-u*g*s-_*i*f+n*g*f+u*i*p-n*d*p)*y,t[2]=(a*g*s-_*l*s+_*i*c-n*g*c-a*i*p+n*l*p)*y,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*y,t[4]=x*y,t[5]=(h*g*s-m*d*s+m*i*f-e*g*f-h*i*p+e*d*p)*y,t[6]=(m*l*s-r*g*s-m*i*c+e*g*c+r*i*p-e*l*p)*y,t[7]=(r*d*s-h*l*s+h*i*c-e*d*c-r*i*f+e*l*f)*y,t[8]=v*y,t[9]=(m*u*s-h*_*s-m*n*f+e*_*f+h*n*p-e*u*p)*y,t[10]=(r*_*s-m*a*s+m*n*c-e*_*c-r*n*p+e*a*p)*y,t[11]=(h*a*s-r*u*s-h*n*c+e*u*c+r*n*f-e*a*f)*y,t[12]=T*y,t[13]=(h*_*i-m*u*i+m*n*d-e*_*d-h*n*g+e*u*g)*y,t[14]=(m*a*i-r*_*i-m*n*l+e*_*l+r*n*g-e*a*g)*y,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*y,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,m=s*u,_=r*h,g=r*u,p=a*u,w=l*c,x=l*h,v=l*u,T=n.x,E=n.y,y=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+v)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(g+w)*E,i[7]=0,i[8]=(m+x)*y,i[9]=(g-w)*y,i[10]=(1-(d+_))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Pi.set(i[0],i[1],i[2]).length();const r=Pi.set(i[4],i[5],i[6]).length(),a=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const c=1/s,h=1/r,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Nn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,m;if(a===Nn)f=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===Zo)f=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Nn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-s),d=(e+t)*c,f=(n+i)*h;let m,_;if(a===Nn)m=(r+s)*u,_=-2*u;else if(a===Zo)m=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new N,dn=new ge,Zd=new N(0,0,0),jd=new N(1,1,1),Hn=new N,oo=new N,Je=new N,Hl=new ge,Vl=new ti;class wn{constructor(t=0,e=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class uu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kd=0;const Wl=new N,Di=new ti,Rn=new ge,ro=new N,ys=new N,Jd=new N,Qd=new ti,$l=new N(1,0,0),Xl=new N(0,1,0),Yl=new N(0,0,1),ql={type:"added"},tp={type:"removed"},Gi={type:"childadded",child:null},Er={type:"childremoved",child:null};class Ie extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new N,e=new wn,n=new ti,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,e){return Wl.copy(t).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ys,ro,this.up):Rn.lookAt(ro,ys,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Rn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ql),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),Er.child=t,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ql),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new N(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new N,Cn=new N,Tr=new N,Pn=new N,Ii=new N,Li=new N,Zl=new N,Ar=new N,Rr=new N,Cr=new N,Pr=new xe,Dr=new xe,Gr=new xe;class ln{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){pn.subVectors(i,e),Cn.subVectors(n,e),Tr.subVectors(t,e);const r=pn.dot(pn),a=pn.dot(Cn),l=pn.dot(Tr),c=Cn.dot(Cn),h=Cn.dot(Tr),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(r*h-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pn.x),l.addScaledVector(r,Pn.y),l.addScaledVector(a,Pn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return Pr.setScalar(0),Dr.setScalar(0),Gr.setScalar(0),Pr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),Gr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Pr,s.x),r.addScaledVector(Dr,s.y),r.addScaledVector(Gr,s.z),r}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Cn.subVectors(t,e),pn.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),pn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;Ii.subVectors(i,n),Li.subVectors(s,n),Ar.subVectors(t,n);const l=Ii.dot(Ar),c=Li.dot(Ar);if(l<=0&&c<=0)return e.copy(n);Rr.subVectors(t,i);const h=Ii.dot(Rr),u=Li.dot(Rr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ii,r);Cr.subVectors(t,s);const f=Ii.dot(Cr),m=Li.dot(Cr);if(m>=0&&f<=m)return e.copy(s);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Li,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Zl.subVectors(s,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Zl,a);const p=1/(g+_+d);return r=_*p,a=d*p,e.copy(n).addScaledVector(Ii,r).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Ir(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Ud(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ir(r,s,t+1/3),this.g=Ir(r,s,t),this.b=Ir(r,s,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ie.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Jt(Oe.r*255,0,255))*65536+Math.round(Jt(Oe.g*255,0,255))*256+Math.round(Jt(Oe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,s=Oe.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=tn){ie.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(ao);const n=gr(Vn.h,ao.h,e),i=gr(Vn.s,ao.s,e),s=gr(Vn.l,ao.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new It;It.NAMES=du;let ep=0;class ms extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=es,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class or extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new N,lo=new mt;class Sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}}class pu extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fu extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let np=0;const on=new ge,Lr=new Ie,Ni=new N,Qe=new Xs,Ss=new Xs,De=new N;class Le extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?fu:pu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(Qe.min,Ss.min),Qe.expandByPoint(De),De.addVectors(Qe.max,Ss.max),Qe.expandByPoint(De)):(Qe.expandByPoint(Ss.min),Qe.expandByPoint(Ss.max))}Qe.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(t,c),De.add(Ni)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new N,l[A]=new N;const c=new N,h=new N,u=new N,d=new mt,f=new mt,m=new mt,_=new N,g=new N;function p(A,b,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[A].add(_),a[b].add(_),a[S].add(_),l[A].add(g),l[b].add(g),l[S].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,b=w.length;A<b;++A){const S=w[A],P=S.start,L=S.count;for(let U=P,O=P+L;U<O;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new N,v=new N,T=new N,E=new N;function y(A){T.fromBufferAttribute(i,A),E.copy(T);const b=a[A];x.copy(b),x.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(E,b);const P=v.dot(l[A])<0?-1:1;r.setXYZW(A,x.x,x.y,x.z,P)}for(let A=0,b=w.length;A<b;++A){const S=w[A],P=S.start,L=S.count;for(let U=P,O=P+L;U<O;U+=3)y(t.getX(U+0)),y(t.getX(U+1)),y(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,s=new N,r=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new ge,ri=new pl,co=new sr,Kl=new N,ho=new N,uo=new N,po=new N,Nr=new N,fo=new N,Jl=new N,mo=new N;class G extends Ie{constructor(t=new Le,e=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Nr.fromBufferAttribute(u,t),r?fo.addScaledVector(Nr,h):fo.addScaledVector(Nr.sub(e),h))}e.add(fo)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),ri.copy(t.ray).recast(t.near),!(co.containsPoint(ri.origin)===!1&&(ri.intersectSphere(co,Kl)===null||ri.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(jl.copy(s).invert(),ri.copy(t.ray).applyMatrix4(jl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=r[g.materialIndex],w=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=w,T=x;v<T;v+=3){const E=a.getX(v),y=a.getX(v+1),A=a.getX(v+2);i=go(this,p,t,n,c,h,u,E,y,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const w=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=go(this,r,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=r[g.materialIndex],w=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=w,T=x;v<T;v+=3){const E=v,y=v+1,A=v+2;i=go(this,p,t,n,c,h,u,E,y,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const w=g,x=g+1,v=g+2;i=go(this,r,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function ip(o,t,e,n,i,s,r,a){let l;if(t.side===je?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===Qn,a),l===null)return null;mo.copy(a),mo.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:o}}function go(o,t,e,n,i,s,r,a,l,c){o.getVertexPosition(a,ho),o.getVertexPosition(l,uo),o.getVertexPosition(c,po);const h=ip(o,t,e,n,ho,uo,po,Jl);if(h){const u=new N;ln.getBarycoord(Jl,ho,uo,po,u),i&&(h.uv=ln.getInterpolatedAttribute(i,a,l,c,u,new mt)),s&&(h.uv1=ln.getInterpolatedAttribute(s,a,l,c,u,new mt)),r&&(h.normal=ln.getInterpolatedAttribute(r,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};ln.getNormal(ho,uo,po,d.normal),h.face=d,h.barycoord=u}return h}class se extends Le{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function m(_,g,p,w,x,v,T,E,y,A,b){const S=v/y,P=T/A,L=v/2,U=T/2,O=E/2,W=y+1,F=A+1;let $=0,B=0;const Z=new N;for(let et=0;et<F;et++){const _t=et*P-U;for(let wt=0;wt<W;wt++){const Gt=wt*S-L;Z[_]=Gt*w,Z[g]=_t*x,Z[p]=O,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[p]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(wt/y),u.push(1-et/A),$+=1}}for(let et=0;et<A;et++)for(let _t=0;_t<y;_t++){const wt=d+_t+W*et,Gt=d+_t+W*(et+1),j=d+(_t+1)+W*(et+1),ut=d+(_t+1)+W*et;l.push(wt,Gt,ut),l.push(Gt,j,ut),B+=6}a.addGroup(f,B,b),f+=B,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(o){const t={};for(let e=0;e<o.length;e++){const n=us(o[e]);for(const i in n)t[i]=n[i]}return t}function sp(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function mu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const op={clone:us,merge:We};var rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class gu extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new N,Ql=new mt,tc=new mt;class an extends gu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Ql,tc),e.subVectors(tc,Ql)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ui=-90,ki=1;class lp extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(Ui,ki,t,e);i.layers=this.layers,this.add(i);const s=new an(Ui,ki,t,e);s.layers=this.layers,this.add(s);const r=new an(Ui,ki,t,e);r.layers=this.layers,this.add(r);const a=new an(Ui,ki,t,e);a.layers=this.layers,this.add(a);const l=new an(Ui,ki,t,e);l.layers=this.layers,this.add(l);const c=new an(Ui,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class _u extends Ge{constructor(t,e,n,i,s,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,i,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cp extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _u(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new se(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Kn});s.uniforms.tEquirect.value=e;const r=new G(i,s),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=yn),new lp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class fl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hp extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class up extends Ge{constructor(t=null,e=1,n=1,i,s,r,a,l,c=en,h=en,u,d){super(null,r,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ur=new N,dp=new N,pp=new Zt;class Zn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ur.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ur),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pp.getNormalMatrix(t),i=this.coplanarPoint(Ur).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new sr,_o=new N;class ml{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,s=new Zn,r=new Zn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn){const n=this.planes,i=t.elements,s=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],w=i[13],x=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,g-f,v-p).normalize(),n[1].setComponents(l+s,d+c,g+f,v+p).normalize(),n[2].setComponents(l+r,d+h,g+m,v+w).normalize(),n[3].setComponents(l-r,d-h,g-m,v-w).normalize(),n[4].setComponents(l-a,d-u,g-_,v-x).normalize(),e===Nn)n[5].setComponents(l+a,d+u,g+_,v+x).normalize();else if(e===Zo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(_o.x=i.normal.x>0?t.max.x:t.min.x,_o.y=i.normal.y>0?t.max.y:t.min.y,_o.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ds extends ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ko=new N,Jo=new N,ec=new ge,ws=new pl,vo=new sr,kr=new N,nc=new N;class vu extends Ie{constructor(t=new Le,e=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ko.fromBufferAttribute(e,i-1),Jo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ko.distanceTo(Jo);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=s,t.ray.intersectsSphere(vo)===!1)return;ec.copy(i).invert(),ws.copy(t.ray).applyMatrix4(ec);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),w=h.getX(_+1),x=Mo(this,t,ws,l,p,w);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Mo(this,t,ws,l,_,g);p&&e.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,g=m-1;_<g;_+=c){const p=Mo(this,t,ws,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Mo(this,t,ws,l,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Mo(o,t,e,n,i,s){const r=o.geometry.attributes.position;if(Ko.fromBufferAttribute(r,i),Jo.fromBufferAttribute(r,s),e.distanceSqToSegment(Ko,Jo,kr,nc)>n)return;kr.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(kr);if(!(l<t.near||l>t.far))return{distance:l,point:nc.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const ic=new N,sc=new N;class rr extends vu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)ic.fromBufferAttribute(e,i),sc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ic.distanceTo(sc);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fp extends vu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class at extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}class mp extends Ge{constructor(t,e,n,i,s,r,a,l,c){super(t,e,n,i,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mu extends Ge{constructor(t,e,n,i,s,r,a,l,c,h=ns){if(h!==ns&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=xi),n===void 0&&h===cs&&(n=ls),super(null,i,s,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new mt:new N);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,i=[],s=[],r=[],a=new N,l=new ge;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new N)}s[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Jt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Jt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gl extends bn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gp extends gl{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _l(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){i(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const xo=new N,Fr=new _l,Br=new _l,Or=new _l;class ja extends bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(xo.subVectors(i[0],i[1]).add(i[0]),c=xo);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(xo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Fr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Br.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Or.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Fr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Br.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Or.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Fr.calc(l),Br.calc(l),Or.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function oc(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function _p(o,t){const e=1-o;return e*e*t}function vp(o,t){return 2*(1-o)*o*t}function Mp(o,t){return o*o*t}function Us(o,t,e,n){return _p(o,t)+vp(o,e)+Mp(o,n)}function xp(o,t){const e=1-o;return e*e*e*t}function yp(o,t){const e=1-o;return 3*e*e*o*t}function Sp(o,t){return 3*(1-o)*o*o*t}function wp(o,t){return o*o*o*t}function ks(o,t,e,n,i){return xp(o,t)+yp(o,e)+Sp(o,n)+wp(o,i)}class xu extends bn{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,s.x,r.x,a.x),ks(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bp extends bn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,s.x,r.x,a.x),ks(t,i.y,s.y,r.y,a.y),ks(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yu extends bn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ep extends bn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends bn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Us(t,i.x,s.x,r.x),Us(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wu extends bn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Us(t,i.x,s.x,r.x),Us(t,i.y,s.y,r.y),Us(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(oc(a,l.x,c.x,h.x,u.x),oc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var Qo=Object.freeze({__proto__:null,ArcCurve:gp,CatmullRomCurve3:ja,CubicBezierCurve:xu,CubicBezierCurve3:bp,EllipseCurve:gl,LineCurve:yu,LineCurve3:Ep,QuadraticBezierCurve:Su,QuadraticBezierCurve3:wu,SplineCurve:bu});class Tp extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Qo[i.type]().fromJSON(i))}return this}}class rc extends Tp{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yu(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Su(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new xu(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){const c=new gl(t,e,n,i,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class de extends Le{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function w(){const v=new N,T=new N;let E=0;const y=(e-t)/n;for(let A=0;A<=s;A++){const b=[],S=A/s,P=S*(e-t)+t;for(let L=0;L<=i;L++){const U=L/i,O=U*l+a,W=Math.sin(O),F=Math.cos(O);T.x=P*W,T.y=-S*n+g,T.z=P*F,u.push(T.x,T.y,T.z),v.set(W,y,F).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-S),b.push(m++)}_.push(b)}for(let A=0;A<i;A++)for(let b=0;b<s;b++){const S=_[b][A],P=_[b+1][A],L=_[b+1][A+1],U=_[b][A+1];(t>0||b!==0)&&(h.push(S,P,U),E+=3),(e>0||b!==s-1)&&(h.push(P,L,U),E+=3)}c.addGroup(p,E,0),p+=E}function x(v){const T=m,E=new mt,y=new N;let A=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const P=m;for(let L=0;L<=i;L++){const O=L/i*l+a,W=Math.cos(O),F=Math.sin(O);y.x=b*F,y.y=g*S,y.z=b*W,u.push(y.x,y.y,y.z),d.push(0,S,0),E.x=W*.5+.5,E.y=F*.5*S+.5,f.push(E.x,E.y),m++}for(let L=0;L<i;L++){const U=T+L,O=P+L;v===!0?h.push(O,O+1,U):h.push(O+1,O,U),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ys extends de{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ys(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vl extends Le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const x=new N,v=new N,T=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],v),f(e[E+2],T),l(x,v,T,w)}function l(w,x,v,T){const E=T+1,y=[];for(let A=0;A<=E;A++){y[A]=[];const b=w.clone().lerp(v,A/E),S=x.clone().lerp(v,A/E),P=E-A;for(let L=0;L<=P;L++)L===0&&A===E?y[A][L]=b:y[A][L]=b.clone().lerp(S,L/P)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){const S=Math.floor(b/2);b%2===0?(d(y[A][S+1]),d(y[A+1][S]),d(y[A][S])):(d(y[A][S+1]),d(y[A+1][S+1]),d(y[A+1][S]))}}function c(w){const x=new N;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(w),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function h(){const w=new N;for(let x=0;x<s.length;x+=3){w.x=s[x+0],w.y=s[x+1],w.z=s[x+2];const v=g(w)/2/Math.PI+.5,T=p(w)/Math.PI+.5;r.push(v,1-T)}m(),u()}function u(){for(let w=0;w<r.length;w+=6){const x=r[w+0],v=r[w+2],T=r[w+4],E=Math.max(x,v,T),y=Math.min(x,v,T);E>.9&&y<.1&&(x<.2&&(r[w+0]+=1),v<.2&&(r[w+2]+=1),T<.2&&(r[w+4]+=1))}}function d(w){s.push(w.x,w.y,w.z)}function f(w,x){const v=w*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){const w=new N,x=new N,v=new N,T=new N,E=new mt,y=new mt,A=new mt;for(let b=0,S=0;b<s.length;b+=9,S+=6){w.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),E.set(r[S+0],r[S+1]),y.set(r[S+2],r[S+3]),A.set(r[S+4],r[S+5]),T.copy(w).add(x).add(v).divideScalar(3);const P=g(T);_(E,S+0,w,P),_(y,S+2,x,P),_(A,S+4,v,P)}}function _(w,x,v,T){T<0&&w.x===1&&(r[x]=w.x-1),v.x===0&&v.z===0&&(r[x]=T/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.vertices,t.indices,t.radius,t.details)}}const yo=new N,So=new N,zr=new N,wo=new ln;class Ml extends Le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),s=Math.cos(Ns*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:_,b:g,c:p}=wo;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),wo.getNormal(zr),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){const x=(w+1)%3,v=u[w],T=u[x],E=wo[h[w]],y=wo[h[x]],A=`${v}_${T}`,b=`${T}_${v}`;b in d&&d[b]?(zr.dot(d[b].normal)<=s&&(f.push(E.x,E.y,E.z),f.push(y.x,y.y,y.z)),d[b]=null):A in d||(d[A]={index0:c[w],index1:c[x],normal:zr.clone()})}}for(const m in d)if(d[m]){const{index0:_,index1:g}=d[m];yo.fromBufferAttribute(a,_),So.fromBufferAttribute(a,g),f.push(yo.x,yo.y,yo.z),f.push(So.x,So.y,So.z)}this.setAttribute("position",new oe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Os extends rc{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new rc().fromJSON(i))}return this}}const Ap={triangulate:function(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=Eu(o,0,i,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c,h,u,d,f;if(n&&(s=Gp(o,t,s,e)),o.length>80*e){a=c=o[0],l=h=o[1];for(let m=e;m<i;m+=e)u=o[m],d=o[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return zs(s,r,e,a,l,f,0),r}};function Eu(o,t,e,n,i){let s,r;if(i===Vp(o,t,e,n)>0)for(s=t;s<e;s+=n)r=ac(s,o[s],o[s+1],r);else for(s=e-n;s>=t;s-=n)r=ac(s,o[s],o[s+1],r);return r&&ar(r,r.next)&&(Vs(r),r=r.next),r}function Si(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||_e(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(o,t,e,n,i,s,r){if(!o)return;!r&&s&&kp(o,n,i,s);let a=o,l,c;for(;o.prev!==o.next;){if(l=o.prev,c=o.next,s?Cp(o,n,i,s):Rp(o)){t.push(l.i/e|0),t.push(o.i/e|0),t.push(c.i/e|0),Vs(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=Pp(Si(o),t,e),zs(o,t,e,n,i,s,2)):r===2&&Dp(o,t,e,n,i,s):zs(Si(o),t,e,n,i,s,1);break}}}function Rp(o){const t=o.prev,e=o,n=o.next;if(_e(t,e,n)>=0)return!1;const i=t.x,s=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<r?i:r:s<r?s:r,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>r?i:r:s>r?s:r,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ji(i,a,s,l,r,c,m.x,m.y)&&_e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cp(o,t,e,n){const i=o.prev,s=o,r=o.next;if(_e(i,s,r)>=0)return!1;const a=i.x,l=s.x,c=r.x,h=i.y,u=s.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Ka(f,m,t,e,n),w=Ka(_,g,t,e,n);let x=o.prevZ,v=o.nextZ;for(;x&&x.z>=p&&v&&v.z<=w;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==r&&Ji(a,h,l,u,c,d,x.x,x.y)&&_e(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==r&&Ji(a,h,l,u,c,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==r&&Ji(a,h,l,u,c,d,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==r&&Ji(a,h,l,u,c,d,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pp(o,t,e){let n=o;do{const i=n.prev,s=n.next.next;!ar(i,s)&&Tu(i,n,n.next,s)&&Hs(i,s)&&Hs(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Vs(n),Vs(n.next),n=o=s),n=n.next}while(n!==o);return Si(n)}function Dp(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Op(r,a)){let l=Au(r,a);r=Si(r,r.next),l=Si(l,l.next),zs(r,t,e,n,i,s,0),zs(l,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function Gp(o,t,e,n){const i=[];let s,r,a,l,c;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:o.length,c=Eu(o,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Bp(c));for(i.sort(Ip),s=0;s<i.length;s++)e=Lp(i[s],e);return e}function Ip(o,t){return o.x-t.x}function Lp(o,t){const e=Np(o,t);if(!e)return t;const n=Au(e,o);return Si(n,n.next),Si(e,e.next)}function Np(o,t){let e=t,n=-1/0,i;const s=o.x,r=o.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Ji(r<c?s:n,r,l,c,r<c?n:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),Hs(e,o)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Up(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Up(o,t){return _e(o.prev,o,t.prev)<0&&_e(t.next,o,o.next)<0}function kp(o,t,e,n){let i=o;do i.z===0&&(i.z=Ka(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Fp(i)}function Fp(o){let t,e,n,i,s,r,a,l,c=1;do{for(e=o,o=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(r>1);return o}function Ka(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function Bp(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Ji(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Op(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!zp(o,t)&&(Hs(o,t)&&Hs(t,o)&&Hp(o,t)&&(_e(o.prev,o,t.prev)||_e(o,t.prev,t))||ar(o,t)&&_e(o.prev,o,o.next)>0&&_e(t.prev,t,t.next)>0)}function _e(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function ar(o,t){return o.x===t.x&&o.y===t.y}function Tu(o,t,e,n){const i=Eo(_e(o,t,e)),s=Eo(_e(o,t,n)),r=Eo(_e(e,n,o)),a=Eo(_e(e,n,t));return!!(i!==s&&r!==a||i===0&&bo(o,e,t)||s===0&&bo(o,n,t)||r===0&&bo(e,o,n)||a===0&&bo(e,t,n))}function bo(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Eo(o){return o>0?1:o<0?-1:0}function zp(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Tu(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Hs(o,t){return _e(o.prev,o,o.next)<0?_e(o,t,o.next)>=0&&_e(o,o.prev,t)>=0:_e(o,t,o.prev)<0||_e(o,o.next,t)<0}function Hp(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function Au(o,t){const e=new Ja(o.i,o.x,o.y),n=new Ja(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ac(o,t,e,n){const i=new Ja(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vs(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Ja(o,t,e){this.i=o,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vp(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}class Fs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Fs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];lc(t),cc(n,t);let r=t.length;e.forEach(lc);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,cc(n,e[l]);const a=Ap.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function lc(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function cc(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class ps extends Le{constructor(t=new Os([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Wp;let x,v=!1,T,E,y,A;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,T=p.computeFrenetFrames(h,!1),E=new N,y=new N,A=new N),d||(g=0,f=0,m=0,_=0);const b=a.extractPoints(c);let S=b.shape;const P=b.holes;if(!Fs.isClockWise(S)){S=S.reverse();for(let J=0,dt=P.length;J<dt;J++){const I=P[J];Fs.isClockWise(I)&&(P[J]=I.reverse())}}const U=Fs.triangulateShape(S,P),O=S;for(let J=0,dt=P.length;J<dt;J++){const I=P[J];S=S.concat(I)}function W(J,dt,I){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(dt,I)}const F=S.length,$=U.length;function B(J,dt,I){let Ft,st,Mt;const gt=J.x-dt.x,Wt=J.y-dt.y,At=I.x-J.x,D=I.y-J.y,R=gt*gt+Wt*Wt,X=gt*D-Wt*At;if(Math.abs(X)>Number.EPSILON){const nt=Math.sqrt(R),ht=Math.sqrt(At*At+D*D),it=dt.x-Wt/nt,Bt=dt.y+gt/nt,bt=I.x-D/ht,Pt=I.y+At/ht,Qt=((bt-it)*D-(Pt-Bt)*At)/(gt*D-Wt*At);Ft=it+gt*Qt-J.x,st=Bt+Wt*Qt-J.y;const ft=Ft*Ft+st*st;if(ft<=2)return new mt(Ft,st);Mt=Math.sqrt(ft/2)}else{let nt=!1;gt>Number.EPSILON?At>Number.EPSILON&&(nt=!0):gt<-Number.EPSILON?At<-Number.EPSILON&&(nt=!0):Math.sign(Wt)===Math.sign(D)&&(nt=!0),nt?(Ft=-Wt,st=gt,Mt=Math.sqrt(R)):(Ft=gt,st=Wt,Mt=Math.sqrt(R/2))}return new mt(Ft/Mt,st/Mt)}const Z=[];for(let J=0,dt=O.length,I=dt-1,Ft=J+1;J<dt;J++,I++,Ft++)I===dt&&(I=0),Ft===dt&&(Ft=0),Z[J]=B(O[J],O[I],O[Ft]);const et=[];let _t,wt=Z.concat();for(let J=0,dt=P.length;J<dt;J++){const I=P[J];_t=[];for(let Ft=0,st=I.length,Mt=st-1,gt=Ft+1;Ft<st;Ft++,Mt++,gt++)Mt===st&&(Mt=0),gt===st&&(gt=0),_t[Ft]=B(I[Ft],I[Mt],I[gt]);et.push(_t),wt=wt.concat(_t)}for(let J=0;J<g;J++){const dt=J/g,I=f*Math.cos(dt*Math.PI/2),Ft=m*Math.sin(dt*Math.PI/2)+_;for(let st=0,Mt=O.length;st<Mt;st++){const gt=W(O[st],Z[st],Ft);ct(gt.x,gt.y,-I)}for(let st=0,Mt=P.length;st<Mt;st++){const gt=P[st];_t=et[st];for(let Wt=0,At=gt.length;Wt<At;Wt++){const D=W(gt[Wt],_t[Wt],Ft);ct(D.x,D.y,-I)}}}const Gt=m+_;for(let J=0;J<F;J++){const dt=d?W(S[J],wt[J],Gt):S[J];v?(y.copy(T.normals[0]).multiplyScalar(dt.x),E.copy(T.binormals[0]).multiplyScalar(dt.y),A.copy(x[0]).add(y).add(E),ct(A.x,A.y,A.z)):ct(dt.x,dt.y,0)}for(let J=1;J<=h;J++)for(let dt=0;dt<F;dt++){const I=d?W(S[dt],wt[dt],Gt):S[dt];v?(y.copy(T.normals[J]).multiplyScalar(I.x),E.copy(T.binormals[J]).multiplyScalar(I.y),A.copy(x[J]).add(y).add(E),ct(A.x,A.y,A.z)):ct(I.x,I.y,u/h*J)}for(let J=g-1;J>=0;J--){const dt=J/g,I=f*Math.cos(dt*Math.PI/2),Ft=m*Math.sin(dt*Math.PI/2)+_;for(let st=0,Mt=O.length;st<Mt;st++){const gt=W(O[st],Z[st],Ft);ct(gt.x,gt.y,u+I)}for(let st=0,Mt=P.length;st<Mt;st++){const gt=P[st];_t=et[st];for(let Wt=0,At=gt.length;Wt<At;Wt++){const D=W(gt[Wt],_t[Wt],Ft);v?ct(D.x,D.y+x[h-1].y,x[h-1].x+I):ct(D.x,D.y,u+I)}}}j(),ut();function j(){const J=i.length/3;if(d){let dt=0,I=F*dt;for(let Ft=0;Ft<$;Ft++){const st=U[Ft];Lt(st[2]+I,st[1]+I,st[0]+I)}dt=h+g*2,I=F*dt;for(let Ft=0;Ft<$;Ft++){const st=U[Ft];Lt(st[0]+I,st[1]+I,st[2]+I)}}else{for(let dt=0;dt<$;dt++){const I=U[dt];Lt(I[2],I[1],I[0])}for(let dt=0;dt<$;dt++){const I=U[dt];Lt(I[0]+F*h,I[1]+F*h,I[2]+F*h)}}n.addGroup(J,i.length/3-J,0)}function ut(){const J=i.length/3;let dt=0;yt(O,dt),dt+=O.length;for(let I=0,Ft=P.length;I<Ft;I++){const st=P[I];yt(st,dt),dt+=st.length}n.addGroup(J,i.length/3-J,1)}function yt(J,dt){let I=J.length;for(;--I>=0;){const Ft=I;let st=I-1;st<0&&(st=J.length-1);for(let Mt=0,gt=h+g*2;Mt<gt;Mt++){const Wt=F*Mt,At=F*(Mt+1),D=dt+Ft+Wt,R=dt+st+Wt,X=dt+st+At,nt=dt+Ft+At;K(D,R,X,nt)}}}function ct(J,dt,I){l.push(J),l.push(dt),l.push(I)}function Lt(J,dt,I){St(J),St(dt),St(I);const Ft=i.length/3,st=w.generateTopUV(n,i,Ft-3,Ft-2,Ft-1);tt(st[0]),tt(st[1]),tt(st[2])}function K(J,dt,I,Ft){St(J),St(dt),St(Ft),St(dt),St(I),St(Ft);const st=i.length/3,Mt=w.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);tt(Mt[0]),tt(Mt[1]),tt(Mt[3]),tt(Mt[1]),tt(Mt[2]),tt(Mt[3])}function St(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function tt(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $p(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Qo[i.type]().fromJSON(i)),new ps(n,t.options)}}const Wp={generateTopUV:function(o,t,e,n,i){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new mt(s,r),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(o,t,e,n,i,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],_=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new mt(r,1-l),new mt(c,1-u),new mt(d,1-m),new mt(_,1-p)]:[new mt(a,1-l),new mt(h,1-u),new mt(f,1-m),new mt(g,1-p)]}};function $p(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class lr extends vl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lr(t.radius,t.detail)}}class fe extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const w=p*d-r;for(let x=0;x<c;x++){const v=x*u-s;m.push(v,-w,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const x=w+c*p,v=w+c*(p+1),T=w+1+c*(p+1),E=w+1+c*p;f.push(x,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.widthSegments,t.heightSegments)}}class cr extends Le{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new N,m=new mt;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=s+g/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const w=p+g,x=w,v=w+n+1,T=w+n+2,E=w+1;a.push(x,v,E),a.push(v,T,E)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class He extends Le{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(i+E*s)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(i+E*s)*Math.sin(r+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(E+v,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],v=h[p][w],T=h[p+1][w],E=h[p+1][w+1];(p!==0||r>0)&&f.push(x,v,E),(p!==n-1||l<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ue extends Le{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const _=m/i*s,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,w=(i+1)*f+m;r.push(_,g,w),r.push(g,p,w)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class tr extends Le{constructor(t=new wu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new N,l=new N,c=new mt;let h=new N;const u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function _(){for(let x=0;x<e;x++)g(x);g(s===!1?e:0),w(),p()}function g(x){h=t.getPointAt(x/e,h);const v=r.normals[x],T=r.binormals[x];for(let E=0;E<=i;E++){const y=E/i*Math.PI*2,A=Math.sin(y),b=-Math.cos(y);l.x=b*v.x+A*T.x,l.y=b*v.y+A*T.y,l.z=b*v.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=i;v++){const T=(i+1)*(x-1)+(v-1),E=(i+1)*x+(v-1),y=(i+1)*x+v,A=(i+1)*(x-1)+v;m.push(T,E,A),m.push(E,y,A)}}function w(){for(let x=0;x<=e;x++)for(let v=0;v<=i;v++)c.x=x/e,c.y=v/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new tr(new Qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class k extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gn extends k{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Xp extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yp extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class xl extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qp extends xl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Hr=new ge,hc=new N,uc=new N;class Zp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),Hr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ru extends gu{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jp extends Zp{constructor(){super(new Ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dc extends xl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new jp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kp extends xl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Jp extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class er{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qp extends rr{constructor(t=10,e=10,n=4473924,i=8947848){n=new It(n),i=new It(i);const s=e/2,r=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,m=-a;d<=e;d++,m+=r){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const _=d===s?n:i;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}const h=new Le;h.setAttribute("position",new oe(l,3)),h.setAttribute("color",new oe(c,3));const u=new ds({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class tf extends wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function pc(o,t,e,n){const i=ef(n);switch(e){case Qh:return o*t;case eu:return o*t;case nu:return o*t*2;case iu:return o*t/i.components*i.byteLength;case hl:return o*t/i.components*i.byteLength;case su:return o*t*2/i.components*i.byteLength;case ul:return o*t*2/i.components*i.byteLength;case tu:return o*t*3/i.components*i.byteLength;case mn:return o*t*4/i.components*i.byteLength;case dl:return o*t*4/i.components*i.byteLength;case Oo:case zo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Vo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(o,16)*Math.max(t,8)/4;case wa:case Ea:return Math.max(o,8)*Math.max(t,8)/2;case Aa:case Ra:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Wa:case $a:return Math.ceil(o/4)*Math.ceil(t/4)*16;case ou:case Xa:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ya:case qa:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ef(o){switch(o){case kn:case jh:return{byteLength:1,components:1};case Bs:case Kh:case $s:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case xi:case al:case Ln:return{byteLength:4,components:1};case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cu(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function nf(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];o.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:r}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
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
#endif`,uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_f=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Af=`#define PI 3.141592653589793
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
} // validated`,Rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$f=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,P0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,I0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,U0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:sf,alphahash_pars_fragment:of,alphamap_fragment:rf,alphamap_pars_fragment:af,alphatest_fragment:lf,alphatest_pars_fragment:cf,aomap_fragment:hf,aomap_pars_fragment:uf,batching_pars_vertex:df,batching_vertex:pf,begin_vertex:ff,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:_f,bumpmap_pars_fragment:vf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Sf,color_fragment:wf,color_pars_fragment:bf,color_pars_vertex:Ef,color_vertex:Tf,common:Af,cube_uv_reflection_fragment:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Pf,displacementmap_vertex:Df,emissivemap_fragment:Gf,emissivemap_pars_fragment:If,colorspace_fragment:Lf,colorspace_pars_fragment:Nf,envmap_fragment:Uf,envmap_common_pars_fragment:kf,envmap_pars_fragment:Ff,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:jf,envmap_vertex:Of,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:Vf,fog_pars_fragment:Wf,gradientmap_pars_fragment:$f,lightmap_pars_fragment:Xf,lights_lambert_fragment:Yf,lights_lambert_pars_fragment:qf,lights_pars_begin:Zf,lights_toon_fragment:Kf,lights_toon_pars_fragment:Jf,lights_phong_fragment:Qf,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:om,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:Mm,morphtarget_vertex:xm,normal_fragment_begin:ym,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:bm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Pm,opaque_fragment:Dm,packing:Gm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:km,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:Om,shadowmap_vertex:zm,shadowmask_pars_fragment:Hm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:$m,skinnormal_vertex:Xm,specularmap_fragment:Ym,specularmap_pars_fragment:qm,tonemapping_fragment:Zm,tonemapping_pars_fragment:jm,transmission_fragment:Km,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:o0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distanceRGBA_vert:u0,distanceRGBA_frag:d0,equirect_vert:p0,equirect_frag:f0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:_0,meshbasic_frag:v0,meshlambert_vert:M0,meshlambert_frag:x0,meshmatcap_vert:y0,meshmatcap_frag:S0,meshnormal_vert:w0,meshnormal_frag:b0,meshphong_vert:E0,meshphong_frag:T0,meshphysical_vert:A0,meshphysical_frag:R0,meshtoon_vert:C0,meshtoon_frag:P0,points_vert:D0,points_frag:G0,shadow_vert:I0,shadow_frag:L0,sprite_vert:N0,sprite_frag:U0},xt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},xn={basic:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new It(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:We([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:We([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new It(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:We([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:We([xt.points,xt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:We([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:We([xt.common,xt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:We([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:We([xt.sprite,xt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:We([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:We([xt.lights,xt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};xn.physical={uniforms:We([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const To={r:0,b:0,g:0},li=new wn,k0=new ge;function F0(o,t,e,n,i,s,r){const a=new It(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const T=m(x);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);const E=o.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(x,v){const T=m(v);T&&(T.isCubeTexture||T.mapping===ir)?(h===void 0&&(h=new G(new se(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:us(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),li.copy(v.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(li)),h.material.toneMapped=ie.getTransfer(T.colorSpace)!==ce,(u!==T||d!==T.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=o.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new G(new fe(2,2),new ei({name:"BackgroundMaterial",uniforms:us(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(T.colorSpace)!==ce,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=o.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(To,mu(o)),n.buffers.color.setClear(To.r,To.g,To.b,v,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g,dispose:w}}function B0(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(S,P,L,U,O){let W=!1;const F=u(U,L,P);s!==F&&(s=F,c(s.object)),W=f(S,U,L,O),W&&m(S,U,L,O),O!==null&&t.update(O,o.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,v(S,P,L,U),O!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return o.createVertexArray()}function c(S){return o.bindVertexArray(S)}function h(S){return o.deleteVertexArray(S)}function u(S,P,L){const U=L.wireframe===!0;let O=n[S.id];O===void 0&&(O={},n[S.id]=O);let W=O[P.id];W===void 0&&(W={},O[P.id]=W);let F=W[U];return F===void 0&&(F=d(l()),W[U]=F),F}function d(S){const P=[],L=[],U=[];for(let O=0;O<e;O++)P[O]=0,L[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,P,L,U){const O=s.attributes,W=P.attributes;let F=0;const $=L.getAttributes();for(const B in $)if($[B].location>=0){const et=O[B];let _t=W[B];if(_t===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),et===void 0||et.attribute!==_t||_t&&et.data!==_t.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function m(S,P,L,U){const O={},W=P.attributes;let F=0;const $=L.getAttributes();for(const B in $)if($[B].location>=0){let et=W[B];et===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));const _t={};_t.attribute=et,et&&et.data&&(_t.data=et.data),O[B]=_t,F++}s.attributes=O,s.attributesNum=F,s.index=U}function _(){const S=s.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){const L=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;L[S]=1,U[S]===0&&(o.enableVertexAttribArray(S),U[S]=1),O[S]!==P&&(o.vertexAttribDivisor(S,P),O[S]=P)}function w(){const S=s.newAttributes,P=s.enabledAttributes;for(let L=0,U=P.length;L<U;L++)P[L]!==S[L]&&(o.disableVertexAttribArray(L),P[L]=0)}function x(S,P,L,U,O,W,F){F===!0?o.vertexAttribIPointer(S,P,L,O,W):o.vertexAttribPointer(S,P,L,U,O,W)}function v(S,P,L,U){_();const O=U.attributes,W=L.getAttributes(),F=P.defaultAttributeValues;for(const $ in W){const B=W[$];if(B.location>=0){let Z=O[$];if(Z===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const et=Z.normalized,_t=Z.itemSize,wt=t.get(Z);if(wt===void 0)continue;const Gt=wt.buffer,j=wt.type,ut=wt.bytesPerElement,yt=j===o.INT||j===o.UNSIGNED_INT||Z.gpuType===al;if(Z.isInterleavedBufferAttribute){const ct=Z.data,Lt=ct.stride,K=Z.offset;if(ct.isInstancedInterleavedBuffer){for(let St=0;St<B.locationSize;St++)p(B.location+St,ct.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let St=0;St<B.locationSize;St++)g(B.location+St);o.bindBuffer(o.ARRAY_BUFFER,Gt);for(let St=0;St<B.locationSize;St++)x(B.location+St,_t/B.locationSize,j,et,Lt*ut,(K+_t/B.locationSize*St)*ut,yt)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)p(B.location+ct,Z.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<B.locationSize;ct++)g(B.location+ct);o.bindBuffer(o.ARRAY_BUFFER,Gt);for(let ct=0;ct<B.locationSize;ct++)x(B.location+ct,_t/B.locationSize,j,et,_t*ut,_t/B.locationSize*ct*ut,yt)}}else if(F!==void 0){const et=F[$];if(et!==void 0)switch(et.length){case 2:o.vertexAttrib2fv(B.location,et);break;case 3:o.vertexAttrib3fv(B.location,et);break;case 4:o.vertexAttrib4fv(B.location,et);break;default:o.vertexAttrib1fv(B.location,et)}}}}w()}function T(){A();for(const S in n){const P=n[S];for(const L in P){const U=P[L];for(const O in U)h(U[O].object),delete U[O];delete P[L]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const L in P){const U=P[L];for(const O in U)h(U[O].object),delete U[O];delete P[L]}delete n[S.id]}function y(S){for(const P in n){const L=n[P];if(L[S.id]===void 0)continue;const U=L[S.id];for(const O in U)h(U[O].object),delete U[O];delete L[S.id]}}function A(){b(),r=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function O0(o,t,e){let n;function i(c){n=c}function s(c,h){o.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function z0(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(y){return!(y!==mn&&n.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const A=y===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==kn&&n.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Ln&&!A)}function l(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),w=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),x=o.getParameter(o.MAX_VARYING_VECTORS),v=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function H0(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Zn,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=o.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const w=s?0:n,x=w*4;let v=p.clippingState||null;l.value=v,v=h(m,d,x,f);for(let T=0;T!==x;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)r.copy(u[x]).applyMatrix4(w,a),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function V0(o){let t=new WeakMap;function e(r,a){return a===Ma?r.mapping=rs:a===xa&&(r.mapping=as),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ma||a===xa)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new cp(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Qi=4,fc=[.125,.215,.35,.446,.526,.582],gi=20,Vr=new Ru,mc=new It;let Wr=null,$r=0,Xr=0,Yr=!1;const pi=(1+Math.sqrt(5))/2,Fi=1/pi,gc=[new N(-pi,Fi,0),new N(pi,Fi,0),new N(-Fi,0,pi),new N(Fi,0,pi),new N(0,pi,-Fi),new N(0,pi,Fi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class _c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Wr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wr,$r,Xr),this._renderer.xr.enabled=Yr,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:$s,format:mn,colorSpace:hs,depthBuffer:!1},i=vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(s)),this._blurMaterial=$0(s,t,e)}return i}_compileMaterial(t){const e=new G(this._lodPlanes[0],t);this._renderer.compile(e,Vr)}_sceneToCubeUV(t,e,n,i){const a=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(mc),h.toneMapping=Jn,h.autoClear=!1;const f=new or({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new G(new se,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(mc),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Ao(i,w*x,p>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===rs||t.mapping===as;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mc());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new G(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ao(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Vr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gc[(i-s-1)%gc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new G(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gi-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):gi;g>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gi}`);const p=[];let w=0;for(let y=0;y<gi;++y){const A=y/_,b=Math.exp(-A*A/2);p.push(b),y===0?w+=b:y<g&&(w+=2*b)}for(let y=0;y<p.length;y++)p[y]=p[y]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const v=this._sizeLods[i],T=3*v*(i>x-Qi?i-x+Qi:0),E=4*(this._cubeSize-v);Ao(e,T,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Vr)}}function W0(o){const t=[],e=[],n=[];let i=o;const s=o-Qi+1+fc.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-Qi?l=fc[r-o+Qi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,w=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){const y=E%3*2/3-1,A=E>2?0:-1,b=[y,A,0,y+2/3,A,0,y+2/3,A+1,0,y,A,0,y+2/3,A+1,0,y,A+1,0];w.set(b,_*m*E),x.set(d,g*m*E);const S=[E,E,E,E,E,E];v.set(S,p*m*E)}const T=new Le;T.setAttribute("position",new Sn(w,_)),T.setAttribute("uv",new Sn(x,g)),T.setAttribute("faceIndex",new Sn(v,p)),t.push(T),i>Qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vc(o,t,e){const n=new yi(o,t,e);return n.texture.mapping=ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function $0(o,t,e){const n=new Float32Array(gi),i=new N(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Mc(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function xc(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function X0(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ma||l===xa,h=l===rs||l===as;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new _c(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new _c(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Y0(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function q0(o,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let x=0,v=w.length;x<v;x+=3){const T=w[x+0],E=w[x+1],y=w[x+2];d.push(T,E,E,y,y,T)}}else if(m!==void 0){const w=m.array;_=m.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const T=x+0,E=x+1,y=x+2;d.push(T,E,E,y,y,T)}}else return;const g=new(lu(d)?fu:pu)(d,1);g.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Z0(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,m){m!==0&&(o.drawElementsInstanced(n,f,s,d*r,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function j0(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function K0(o,t,e){const n=new WeakMap,i=new xe;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let T=a.attributes.position.count*v,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const y=new Float32Array(T*E*4*u),A=new hu(y,T,E,u);A.type=Ln,A.needsUpdate=!0;const b=v*4;for(let P=0;P<u;P++){const L=p[P],U=w[P],O=x[P],W=T*E*4*P;for(let F=0;F<L.count;F++){const $=F*b;m===!0&&(i.fromBufferAttribute(L,F),y[W+$+0]=i.x,y[W+$+1]=i.y,y[W+$+2]=i.z,y[W+$+3]=0),_===!0&&(i.fromBufferAttribute(U,F),y[W+$+4]=i.x,y[W+$+5]=i.y,y[W+$+6]=i.z,y[W+$+7]=0),g===!0&&(i.fromBufferAttribute(O,F),y[W+$+8]=i.x,y[W+$+9]=i.y,y[W+$+10]=i.z,y[W+$+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new mt(T,E)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(o,"morphTargetBaseInfluence",_),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function J0(o,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const Pu=new Ge,yc=new Mu(1,1),Du=new hu,Gu=new Yd,Iu=new _u,Sc=[],wc=[],bc=new Float32Array(16),Ec=new Float32Array(9),Tc=new Float32Array(4);function gs(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Sc[i];if(s===void 0&&(s=new Float32Array(i),Sc[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function Re(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function Ce(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function hr(o,t){let e=wc[t];e===void 0&&(e=new Int32Array(t),wc[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Q0(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function tg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;o.uniform2fv(this.addr,t),Ce(e,t)}}function eg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;o.uniform3fv(this.addr,t),Ce(e,t)}}function ng(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;o.uniform4fv(this.addr,t),Ce(e,t)}}function ig(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Tc.set(n),o.uniformMatrix2fv(this.addr,!1,Tc),Ce(e,n)}}function sg(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Ec.set(n),o.uniformMatrix3fv(this.addr,!1,Ec),Ce(e,n)}}function og(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;bc.set(n),o.uniformMatrix4fv(this.addr,!1,bc),Ce(e,n)}}function rg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function ag(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;o.uniform2iv(this.addr,t),Ce(e,t)}}function lg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;o.uniform3iv(this.addr,t),Ce(e,t)}}function cg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;o.uniform4iv(this.addr,t),Ce(e,t)}}function hg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function ug(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;o.uniform2uiv(this.addr,t),Ce(e,t)}}function dg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;o.uniform3uiv(this.addr,t),Ce(e,t)}}function pg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;o.uniform4uiv(this.addr,t),Ce(e,t)}}function fg(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(yc.compareFunction=au,s=yc):s=Pu,e.setTexture2D(t||s,i)}function mg(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gu,i)}function gg(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Iu,i)}function _g(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Du,i)}function vg(o){switch(o){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return og;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}function Mg(o,t){o.uniform1fv(this.addr,t)}function xg(o,t){const e=gs(t,this.size,2);o.uniform2fv(this.addr,e)}function yg(o,t){const e=gs(t,this.size,3);o.uniform3fv(this.addr,e)}function Sg(o,t){const e=gs(t,this.size,4);o.uniform4fv(this.addr,e)}function wg(o,t){const e=gs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function bg(o,t){const e=gs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Eg(o,t){const e=gs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Tg(o,t){o.uniform1iv(this.addr,t)}function Ag(o,t){o.uniform2iv(this.addr,t)}function Rg(o,t){o.uniform3iv(this.addr,t)}function Cg(o,t){o.uniform4iv(this.addr,t)}function Pg(o,t){o.uniform1uiv(this.addr,t)}function Dg(o,t){o.uniform2uiv(this.addr,t)}function Gg(o,t){o.uniform3uiv(this.addr,t)}function Ig(o,t){o.uniform4uiv(this.addr,t)}function Lg(o,t,e){const n=this.cache,i=t.length,s=hr(e,i);Re(n,s)||(o.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Pu,s[r])}function Ng(o,t,e){const n=this.cache,i=t.length,s=hr(e,i);Re(n,s)||(o.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Gu,s[r])}function Ug(o,t,e){const n=this.cache,i=t.length,s=hr(e,i);Re(n,s)||(o.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Iu,s[r])}function kg(o,t,e){const n=this.cache,i=t.length,s=hr(e,i);Re(n,s)||(o.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Du,s[r])}function Fg(o){switch(o){case 5126:return Mg;case 35664:return xg;case 35665:return yg;case 35666:return Sg;case 35674:return wg;case 35675:return bg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Dg;case 36295:return Gg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return kg}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function Ac(o,t){o.seq.push(t),o.map[t.id]=t}function Hg(o,t,e){const n=o.name,i=n.length;for(qr.lastIndex=0;;){const s=qr.exec(n),r=qr.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Ac(e,c===void 0?new Bg(a,o,t):new Og(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new zg(a),Ac(e,u)),e=u}}}class $o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Hg(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Rc(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const Vg=37297;let Wg=0;function $g(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Cc=new Zt;function Xg(o){ie._getMatrix(Cc,ie.workingColorSpace,o);const t=`mat3( ${Cc.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(o)){case qo:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Pc(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+$g(o.getShaderSource(t),r)}else return i}function Yg(o,t){const e=Xg(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qg(o,t){let e;switch(t){case Md:e="Linear";break;case xd:e="Reinhard";break;case yd:e="Cineon";break;case qh:e="ACESFilmic";break;case wd:e="AgX";break;case bd:e="Neutral";break;case Sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ro=new N;function Zg(){ie.getLuminanceCoefficients(Ro);const o=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Kg(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Gs(o){return o!==""}function Dc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(o){return o.replace(Qg,e_)}const t_=new Map;function e_(o,t){let e=Kt[t];if(e===void 0){const n=t_.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}const n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(o){return o.replace(n_,i_)}function i_(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lc(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s_(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function o_(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r_(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function a_(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Yh:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case vd:t="ENVMAP_BLENDING_ADD";break}return t}function l_(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function c_(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=s_(e),c=o_(e),h=r_(e),u=a_(e),d=l_(e),f=jg(e),m=Kg(s),_=i.createProgram();let g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(g=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),r=Qa(r),r=Dc(r,e),r=Gc(r,e),a=Qa(a),a=Dc(a,e),a=Gc(a,e),r=Ic(r),a=Ic(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+g+r,v=w+p+a,T=Rc(i,i.VERTEX_SHADER,x),E=Rc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function y(P){if(o.debug.checkShaderErrors){const L=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(T).trim(),O=i.getShaderInfoLog(E).trim();let W=!0,F=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,_,T,E);else{const $=Pc(i,T,"vertex"),B=Pc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+$+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||O==="")&&(F=!1);F&&(P.diagnostics={runnable:W,programLog:L,vertexShader:{log:U,prefix:g},fragmentShader:{log:O,prefix:p}})}i.deleteShader(T),i.deleteShader(E),A=new $o(i,_),b=Jg(i,_)}let A;this.getUniforms=function(){return A===void 0&&y(this),A};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Vg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let h_=0;class u_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new d_(t),e.set(t,n)),n}}class d_{constructor(t){this.id=h_++,this.code=t,this.usedTimes=0}}function p_(o,t,e,n,i,s,r){const a=new uu,l=new u_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,P,L,U){const O=L.fog,W=U.geometry,F=b.isMeshStandardMaterial?L.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),B=$&&$.mapping===ir?$.image.height:null,Z=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=et!==void 0?et.length:0;let wt=0;W.morphAttributes.position!==void 0&&(wt=1),W.morphAttributes.normal!==void 0&&(wt=2),W.morphAttributes.color!==void 0&&(wt=3);let Gt,j,ut,yt;if(Z){const le=xn[Z];Gt=le.vertexShader,j=le.fragmentShader}else Gt=b.vertexShader,j=b.fragmentShader,l.update(b),ut=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);const ct=o.getRenderTarget(),Lt=o.state.buffers.depth.getReversed(),K=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,tt=!!b.map,J=!!b.matcap,dt=!!$,I=!!b.aoMap,Ft=!!b.lightMap,st=!!b.bumpMap,Mt=!!b.normalMap,gt=!!b.displacementMap,Wt=!!b.emissiveMap,At=!!b.metalnessMap,D=!!b.roughnessMap,R=b.anisotropy>0,X=b.clearcoat>0,nt=b.dispersion>0,ht=b.iridescence>0,it=b.sheen>0,Bt=b.transmission>0,bt=R&&!!b.anisotropyMap,Pt=X&&!!b.clearcoatMap,Qt=X&&!!b.clearcoatNormalMap,ft=X&&!!b.clearcoatRoughnessMap,Nt=ht&&!!b.iridescenceMap,Vt=ht&&!!b.iridescenceThicknessMap,$t=it&&!!b.sheenColorMap,Ut=it&&!!b.sheenRoughnessMap,te=!!b.specularMap,jt=!!b.specularColorMap,pe=!!b.specularIntensityMap,z=Bt&&!!b.transmissionMap,Et=Bt&&!!b.thicknessMap,Q=!!b.gradientMap,lt=!!b.alphaMap,Ct=b.alphaTest>0,Rt=!!b.alphaHash,qt=!!b.extensions;let ve=Jn;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ve=o.toneMapping);const Fe={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Gt,fragmentShader:j,defines:b.defines,customVertexShaderID:ut,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:K,instancingColor:K&&U.instanceColor!==null,instancingMorph:K&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:hs,alphaToCoverage:!!b.alphaToCoverage,map:tt,matcap:J,envMap:dt,envMapMode:dt&&$.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Ft,bumpMap:st,normalMap:Mt,displacementMap:d&&gt,emissiveMap:Wt,normalMapObjectSpace:Mt&&b.normalMapType===Rd,normalMapTangentSpace:Mt&&b.normalMapType===ru,metalnessMap:At,roughnessMap:D,anisotropy:R,anisotropyMap:bt,clearcoat:X,clearcoatMap:Pt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ft,dispersion:nt,iridescence:ht,iridescenceMap:Nt,iridescenceThicknessMap:Vt,sheen:it,sheenColorMap:$t,sheenRoughnessMap:Ut,specularMap:te,specularColorMap:jt,specularIntensityMap:pe,transmission:Bt,transmissionMap:z,thicknessMap:Et,gradientMap:Q,opaque:b.transparent===!1&&b.blending===es&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:Ct,alphaHash:Rt,combine:b.combine,mapUv:tt&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:Ft&&_(b.lightMap.channel),bumpMapUv:st&&_(b.bumpMap.channel),normalMapUv:Mt&&_(b.normalMap.channel),displacementMapUv:gt&&_(b.displacementMap.channel),emissiveMapUv:Wt&&_(b.emissiveMap.channel),metalnessMapUv:At&&_(b.metalnessMap.channel),roughnessMapUv:D&&_(b.roughnessMap.channel),anisotropyMapUv:bt&&_(b.anisotropyMap.channel),clearcoatMapUv:Pt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(b.sheenRoughnessMap.channel),specularMapUv:te&&_(b.specularMap.channel),specularColorMapUv:jt&&_(b.specularColorMap.channel),specularIntensityMapUv:pe&&_(b.specularIntensityMap.channel),transmissionMapUv:z&&_(b.transmissionMap.channel),thicknessMapUv:Et&&_(b.thicknessMap.channel),alphaMapUv:lt&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Mt||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(tt||lt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:ve,decodeVideoTexture:tt&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:Wt&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(w(S,b),x(S,b),S.push(o.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function w(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=m[b.type];let P;if(S){const L=xn[S];P=op.clone(L.uniforms)}else P=b.uniforms;return P}function T(b,S){let P;for(let L=0,U=h.length;L<U;L++){const O=h[L];if(O.cacheKey===S){P=O,++P.usedTimes;break}}return P===void 0&&(P=new c_(o,S,b,s),h.push(P)),P}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function y(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:y,programs:h,dispose:A}}function f_(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function m_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Nc(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Uc(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,m,_,g){let p=o[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},o[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=r(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,m,_,g){const p=r(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||m_),n.length>1&&n.sort(d||Nc),i.length>1&&i.sort(d||Nc)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function g_(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new Uc,o.set(n,[r])):i>=s.length?(r=new Uc,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function __(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return o[t.id]=e,e}}}function v_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let M_=0;function x_(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function y_(o){const t=new __,e=v_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,s=new ge,r=new ge;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,w=0,x=0,v=0,T=0,E=0,y=0;c.sort(x_);for(let b=0,S=c.length;b<S;b++){const P=c[b],L=P.color,U=P.intensity,O=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],U);y++}else if(P.isDirectionalLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,B=e.get(P);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=F,f++}else if(P.isSpotLight){const F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(L).multiplyScalar(U),F.distance=O,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[_]=F;const $=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,$.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=$.matrix,P.castShadow){const B=e.get(P);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=W,v++}_++}else if(P.isRectAreaLight){const F=t.get(P);F.color.copy(L).multiplyScalar(U),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=F,g++}else if(P.isPointLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const $=P.shadow,B=e.get(P);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=F,m++}else if(P.isHemisphereLight){const F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(U),F.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==y)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=y,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=y,n.version=M_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),r.identity(),s.copy(x.matrixWorld),s.premultiply(g),r.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function kc(o){const t=new y_(o),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function S_(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new kc(o),t.set(i,[a])):s>=r.length?(a=new kc(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function E_(o,t,e){let n=new ml;const i=new mt,s=new mt,r=new xe,a=new Xp({depthPacking:Ad}),l=new Yp,c={},h=e.maxTextureSize,u={[Qn]:je,[je]:Qn,[fn]:fn},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:w_,fragmentShader:b_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Le;m.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new G(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let p=this.type;this.render=function(E,y,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=o.getRenderTarget(),S=o.getActiveCubeFace(),P=o.getActiveMipmapLevel(),L=o.state;L.setBlending(Kn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==In&&this.type===In,O=p===In&&this.type!==In;for(let W=0,F=E.length;W<F;W++){const $=E[W],B=$.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const Z=B.getFrameExtents();if(i.multiply(Z),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,B.mapSize.y=s.y)),B.map===null||U===!0||O===!0){const _t=this.type!==In?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new yi(i.x,i.y,_t),B.map.texture.name=$.name+".shadowMap",B.camera.updateProjectionMatrix()}o.setRenderTarget(B.map),o.clear();const et=B.getViewportCount();for(let _t=0;_t<et;_t++){const wt=B.getViewport(_t);r.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),L.viewport(r),B.updateMatrices($,_t),n=B.getFrustum(),v(y,A,B.camera,$,this.type)}B.isPointLightShadow!==!0&&this.type===In&&w(B,A),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,o.setRenderTarget(b,S,P)};function w(E,y){const A=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new yi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,o.setRenderTarget(E.mapPass),o.clear(),o.renderBufferDirect(y,null,A,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,o.setRenderTarget(E.map),o.clear(),o.renderBufferDirect(y,null,A,f,_,null)}function x(E,y,A,b){let S=null;const P=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=A.isPointLight===!0?l:a,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const L=S.uuid,U=y.uuid;let O=c[L];O===void 0&&(O={},c[L]=O);let W=O[U];W===void 0&&(W=S.clone(),O[U]=W,y.addEventListener("dispose",T)),S=W}if(S.visible=y.visible,S.wireframe=y.wireframe,b===In?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:u[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=o.properties.get(S);L.light=A}return S}function v(E,y,A,b,S){if(E.visible===!1)return;if(E.layers.test(y.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===In)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const U=t.update(E),O=E.material;if(Array.isArray(O)){const W=U.groups;for(let F=0,$=W.length;F<$;F++){const B=W[F],Z=O[B.materialIndex];if(Z&&Z.visible){const et=x(E,Z,b,S);E.onBeforeShadow(o,E,y,A,U,et,B),o.renderBufferDirect(A,null,U,et,E,B),E.onAfterShadow(o,E,y,A,U,et,B)}}}else if(O.visible){const W=x(E,O,b,S);E.onBeforeShadow(o,E,y,A,U,W,null),o.renderBufferDirect(A,null,U,W,E,null),E.onAfterShadow(o,E,y,A,U,W,null)}}const L=E.children;for(let U=0,O=L.length;U<O;U++)v(L[U],y,A,b,S)}function T(E){E.target.removeEventListener("dispose",T);for(const A in c){const b=c[A],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const T_={[da]:pa,[fa]:_a,[ma]:va,[os]:ga,[pa]:da,[_a]:fa,[va]:ma,[ga]:os};function A_(o,t){function e(){let z=!1;const Et=new xe;let Q=null;const lt=new xe(0,0,0,0);return{setMask:function(Ct){Q!==Ct&&!z&&(o.colorMask(Ct,Ct,Ct,Ct),Q=Ct)},setLocked:function(Ct){z=Ct},setClear:function(Ct,Rt,qt,ve,Fe){Fe===!0&&(Ct*=ve,Rt*=ve,qt*=ve),Et.set(Ct,Rt,qt,ve),lt.equals(Et)===!1&&(o.clearColor(Ct,Rt,qt,ve),lt.copy(Et))},reset:function(){z=!1,Q=null,lt.set(-1,0,0,0)}}}function n(){let z=!1,Et=!1,Q=null,lt=null,Ct=null;return{setReversed:function(Rt){if(Et!==Rt){const qt=t.get("EXT_clip_control");Et?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const ve=Ct;Ct=null,this.setClear(ve)}Et=Rt},getReversed:function(){return Et},setTest:function(Rt){Rt?ct(o.DEPTH_TEST):Lt(o.DEPTH_TEST)},setMask:function(Rt){Q!==Rt&&!z&&(o.depthMask(Rt),Q=Rt)},setFunc:function(Rt){if(Et&&(Rt=T_[Rt]),lt!==Rt){switch(Rt){case da:o.depthFunc(o.NEVER);break;case pa:o.depthFunc(o.ALWAYS);break;case fa:o.depthFunc(o.LESS);break;case os:o.depthFunc(o.LEQUAL);break;case ma:o.depthFunc(o.EQUAL);break;case ga:o.depthFunc(o.GEQUAL);break;case _a:o.depthFunc(o.GREATER);break;case va:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}lt=Rt}},setLocked:function(Rt){z=Rt},setClear:function(Rt){Ct!==Rt&&(Et&&(Rt=1-Rt),o.clearDepth(Rt),Ct=Rt)},reset:function(){z=!1,Q=null,lt=null,Ct=null,Et=!1}}}function i(){let z=!1,Et=null,Q=null,lt=null,Ct=null,Rt=null,qt=null,ve=null,Fe=null;return{setTest:function(le){z||(le?ct(o.STENCIL_TEST):Lt(o.STENCIL_TEST))},setMask:function(le){Et!==le&&!z&&(o.stencilMask(le),Et=le)},setFunc:function(le,cn,En){(Q!==le||lt!==cn||Ct!==En)&&(o.stencilFunc(le,cn,En),Q=le,lt=cn,Ct=En)},setOp:function(le,cn,En){(Rt!==le||qt!==cn||ve!==En)&&(o.stencilOp(le,cn,En),Rt=le,qt=cn,ve=En)},setLocked:function(le){z=le},setClear:function(le){Fe!==le&&(o.clearStencil(le),Fe=le)},reset:function(){z=!1,Et=null,Q=null,lt=null,Ct=null,Rt=null,qt=null,ve=null,Fe=null}}}const s=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,w=null,x=null,v=null,T=null,E=null,y=new It(0,0,0),A=0,b=!1,S=null,P=null,L=null,U=null,O=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,$=0;const B=o.getParameter(o.VERSION);B.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=$>=1):B.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=$>=2);let Z=null,et={};const _t=o.getParameter(o.SCISSOR_BOX),wt=o.getParameter(o.VIEWPORT),Gt=new xe().fromArray(_t),j=new xe().fromArray(wt);function ut(z,Et,Q,lt){const Ct=new Uint8Array(4),Rt=o.createTexture();o.bindTexture(z,Rt),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let qt=0;qt<Q;qt++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(Et,0,o.RGBA,1,1,lt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Et+qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Rt}const yt={};yt[o.TEXTURE_2D]=ut(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=ut(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=ut(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=ut(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ct(o.DEPTH_TEST),r.setFunc(os),st(!1),Mt(Dl),ct(o.CULL_FACE),I(Kn);function ct(z){h[z]!==!0&&(o.enable(z),h[z]=!0)}function Lt(z){h[z]!==!1&&(o.disable(z),h[z]=!1)}function K(z,Et){return u[z]!==Et?(o.bindFramebuffer(z,Et),u[z]=Et,z===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=Et),z===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=Et),!0):!1}function St(z,Et){let Q=f,lt=!1;if(z){Q=d.get(Et),Q===void 0&&(Q=[],d.set(Et,Q));const Ct=z.textures;if(Q.length!==Ct.length||Q[0]!==o.COLOR_ATTACHMENT0){for(let Rt=0,qt=Ct.length;Rt<qt;Rt++)Q[Rt]=o.COLOR_ATTACHMENT0+Rt;Q.length=Ct.length,lt=!0}}else Q[0]!==o.BACK&&(Q[0]=o.BACK,lt=!0);lt&&o.drawBuffers(Q)}function tt(z){return m!==z?(o.useProgram(z),m=z,!0):!1}const J={[mi]:o.FUNC_ADD,[td]:o.FUNC_SUBTRACT,[ed]:o.FUNC_REVERSE_SUBTRACT};J[nd]=o.MIN,J[id]=o.MAX;const dt={[sd]:o.ZERO,[od]:o.ONE,[rd]:o.SRC_COLOR,[ha]:o.SRC_ALPHA,[dd]:o.SRC_ALPHA_SATURATE,[hd]:o.DST_COLOR,[ld]:o.DST_ALPHA,[ad]:o.ONE_MINUS_SRC_COLOR,[ua]:o.ONE_MINUS_SRC_ALPHA,[ud]:o.ONE_MINUS_DST_COLOR,[cd]:o.ONE_MINUS_DST_ALPHA,[pd]:o.CONSTANT_COLOR,[fd]:o.ONE_MINUS_CONSTANT_COLOR,[md]:o.CONSTANT_ALPHA,[gd]:o.ONE_MINUS_CONSTANT_ALPHA};function I(z,Et,Q,lt,Ct,Rt,qt,ve,Fe,le){if(z===Kn){_===!0&&(Lt(o.BLEND),_=!1);return}if(_===!1&&(ct(o.BLEND),_=!0),z!==Qu){if(z!==g||le!==b){if((p!==mi||v!==mi)&&(o.blendEquation(o.FUNC_ADD),p=mi,v=mi),le)switch(z){case es:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Gl:o.blendFunc(o.ONE,o.ONE);break;case Il:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ll:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case es:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Gl:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Il:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ll:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,x=null,T=null,E=null,y.set(0,0,0),A=0,g=z,b=le}return}Ct=Ct||Et,Rt=Rt||Q,qt=qt||lt,(Et!==p||Ct!==v)&&(o.blendEquationSeparate(J[Et],J[Ct]),p=Et,v=Ct),(Q!==w||lt!==x||Rt!==T||qt!==E)&&(o.blendFuncSeparate(dt[Q],dt[lt],dt[Rt],dt[qt]),w=Q,x=lt,T=Rt,E=qt),(ve.equals(y)===!1||Fe!==A)&&(o.blendColor(ve.r,ve.g,ve.b,Fe),y.copy(ve),A=Fe),g=z,b=!1}function Ft(z,Et){z.side===fn?Lt(o.CULL_FACE):ct(o.CULL_FACE);let Q=z.side===je;Et&&(Q=!Q),st(Q),z.blending===es&&z.transparent===!1?I(Kn):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const lt=z.stencilWrite;a.setTest(lt),lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Wt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Lt(o.SAMPLE_ALPHA_TO_COVERAGE)}function st(z){S!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),S=z)}function Mt(z){z!==Ku?(ct(o.CULL_FACE),z!==P&&(z===Dl?o.cullFace(o.BACK):z===Ju?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Lt(o.CULL_FACE),P=z}function gt(z){z!==L&&(F&&o.lineWidth(z),L=z)}function Wt(z,Et,Q){z?(ct(o.POLYGON_OFFSET_FILL),(U!==Et||O!==Q)&&(o.polygonOffset(Et,Q),U=Et,O=Q)):Lt(o.POLYGON_OFFSET_FILL)}function At(z){z?ct(o.SCISSOR_TEST):Lt(o.SCISSOR_TEST)}function D(z){z===void 0&&(z=o.TEXTURE0+W-1),Z!==z&&(o.activeTexture(z),Z=z)}function R(z,Et,Q){Q===void 0&&(Z===null?Q=o.TEXTURE0+W-1:Q=Z);let lt=et[Q];lt===void 0&&(lt={type:void 0,texture:void 0},et[Q]=lt),(lt.type!==z||lt.texture!==Et)&&(Z!==Q&&(o.activeTexture(Q),Z=Q),o.bindTexture(z,Et||yt[z]),lt.type=z,lt.texture=Et)}function X(){const z=et[Z];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{o.compressedTexImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{o.texSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{o.texSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qt(){try{o.texStorage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{o.texStorage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{o.texImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{o.texImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(z){Gt.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),Gt.copy(z))}function Ut(z){j.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function te(z,Et){let Q=c.get(Et);Q===void 0&&(Q=new WeakMap,c.set(Et,Q));let lt=Q.get(z);lt===void 0&&(lt=o.getUniformBlockIndex(Et,z.name),Q.set(z,lt))}function jt(z,Et){const lt=c.get(Et).get(z);l.get(Et)!==lt&&(o.uniformBlockBinding(Et,lt,z.__bindingPointIndex),l.set(Et,lt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},Z=null,et={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,w=null,x=null,v=null,T=null,E=null,y=new It(0,0,0),A=0,b=!1,S=null,P=null,L=null,U=null,O=null,Gt.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ct,disable:Lt,bindFramebuffer:K,drawBuffers:St,useProgram:tt,setBlending:I,setMaterial:Ft,setFlipSided:st,setCullFace:Mt,setLineWidth:gt,setPolygonOffset:Wt,setScissorTest:At,activeTexture:D,bindTexture:R,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:ht,texImage2D:Nt,texImage3D:Vt,updateUBOMapping:te,uniformBlockBinding:jt,texStorage2D:Qt,texStorage3D:ft,texSubImage2D:it,texSubImage3D:Bt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Pt,scissor:$t,viewport:Ut,reset:pe}}function R_(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,R){return f?new OffscreenCanvas(D,R):jo("canvas")}function _(D,R,X){let nt=1;const ht=At(D);if((ht.width>X||ht.height>X)&&(nt=X/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const it=Math.floor(nt*ht.width),Bt=Math.floor(nt*ht.height);u===void 0&&(u=m(it,Bt));const bt=R?m(it,Bt):u;return bt.width=it,bt.height=Bt,bt.getContext("2d").drawImage(D,0,0,it,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+it+"x"+Bt+")."),bt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){o.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function x(D,R,X,nt,ht=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let it=R;if(R===o.RED&&(X===o.FLOAT&&(it=o.R32F),X===o.HALF_FLOAT&&(it=o.R16F),X===o.UNSIGNED_BYTE&&(it=o.R8)),R===o.RED_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.R8UI),X===o.UNSIGNED_SHORT&&(it=o.R16UI),X===o.UNSIGNED_INT&&(it=o.R32UI),X===o.BYTE&&(it=o.R8I),X===o.SHORT&&(it=o.R16I),X===o.INT&&(it=o.R32I)),R===o.RG&&(X===o.FLOAT&&(it=o.RG32F),X===o.HALF_FLOAT&&(it=o.RG16F),X===o.UNSIGNED_BYTE&&(it=o.RG8)),R===o.RG_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.RG8UI),X===o.UNSIGNED_SHORT&&(it=o.RG16UI),X===o.UNSIGNED_INT&&(it=o.RG32UI),X===o.BYTE&&(it=o.RG8I),X===o.SHORT&&(it=o.RG16I),X===o.INT&&(it=o.RG32I)),R===o.RGB_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.RGB8UI),X===o.UNSIGNED_SHORT&&(it=o.RGB16UI),X===o.UNSIGNED_INT&&(it=o.RGB32UI),X===o.BYTE&&(it=o.RGB8I),X===o.SHORT&&(it=o.RGB16I),X===o.INT&&(it=o.RGB32I)),R===o.RGBA_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.RGBA8UI),X===o.UNSIGNED_SHORT&&(it=o.RGBA16UI),X===o.UNSIGNED_INT&&(it=o.RGBA32UI),X===o.BYTE&&(it=o.RGBA8I),X===o.SHORT&&(it=o.RGBA16I),X===o.INT&&(it=o.RGBA32I)),R===o.RGB&&X===o.UNSIGNED_INT_5_9_9_9_REV&&(it=o.RGB9_E5),R===o.RGBA){const Bt=ht?qo:ie.getTransfer(nt);X===o.FLOAT&&(it=o.RGBA32F),X===o.HALF_FLOAT&&(it=o.RGBA16F),X===o.UNSIGNED_BYTE&&(it=Bt===ce?o.SRGB8_ALPHA8:o.RGBA8),X===o.UNSIGNED_SHORT_4_4_4_4&&(it=o.RGBA4),X===o.UNSIGNED_SHORT_5_5_5_1&&(it=o.RGB5_A1)}return(it===o.R16F||it===o.R32F||it===o.RG16F||it===o.RG32F||it===o.RGBA16F||it===o.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(D,R){let X;return D?R===null||R===xi||R===ls?X=o.DEPTH24_STENCIL8:R===Ln?X=o.DEPTH32F_STENCIL8:R===Bs&&(X=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===xi||R===ls?X=o.DEPTH_COMPONENT24:R===Ln?X=o.DEPTH_COMPONENT32F:R===Bs&&(X=o.DEPTH_COMPONENT16),X}function T(D,R){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==yn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){const R=D.target;R.removeEventListener("dispose",E),A(R),R.isVideoTexture&&h.delete(R)}function y(D){const R=D.target;R.removeEventListener("dispose",y),S(R)}function A(D){const R=n.get(D);if(R.__webglInit===void 0)return;const X=D.source,nt=d.get(X);if(nt){const ht=nt[R.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(D),Object.keys(nt).length===0&&d.delete(X)}n.remove(D)}function b(D){const R=n.get(D);o.deleteTexture(R.__webglTexture);const X=D.source,nt=d.get(X);delete nt[R.__cacheKey],r.memory.textures--}function S(D){const R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let ht=0;ht<R.__webglFramebuffer[nt].length;ht++)o.deleteFramebuffer(R.__webglFramebuffer[nt][ht]);else o.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)o.deleteFramebuffer(R.__webglFramebuffer[nt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=D.textures;for(let nt=0,ht=X.length;nt<ht;nt++){const it=n.get(X[nt]);it.__webglTexture&&(o.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(X[nt])}n.remove(D)}let P=0;function L(){P=0}function U(){const D=P;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),P+=1,D}function O(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function W(D,R){const X=n.get(D);if(D.isVideoTexture&&gt(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){const nt=D.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,D,R);return}}e.bindTexture(o.TEXTURE_2D,X.__webglTexture,o.TEXTURE0+R)}function F(D,R){const X=n.get(D);if(D.version>0&&X.__version!==D.version){j(X,D,R);return}e.bindTexture(o.TEXTURE_2D_ARRAY,X.__webglTexture,o.TEXTURE0+R)}function $(D,R){const X=n.get(D);if(D.version>0&&X.__version!==D.version){j(X,D,R);return}e.bindTexture(o.TEXTURE_3D,X.__webglTexture,o.TEXTURE0+R)}function B(D,R){const X=n.get(D);if(D.version>0&&X.__version!==D.version){ut(X,D,R);return}e.bindTexture(o.TEXTURE_CUBE_MAP,X.__webglTexture,o.TEXTURE0+R)}const Z={[ya]:o.REPEAT,[vi]:o.CLAMP_TO_EDGE,[Sa]:o.MIRRORED_REPEAT},et={[en]:o.NEAREST,[Ed]:o.NEAREST_MIPMAP_NEAREST,[Qs]:o.NEAREST_MIPMAP_LINEAR,[yn]:o.LINEAR,[mr]:o.LINEAR_MIPMAP_NEAREST,[Mi]:o.LINEAR_MIPMAP_LINEAR},_t={[Cd]:o.NEVER,[Nd]:o.ALWAYS,[Pd]:o.LESS,[au]:o.LEQUAL,[Dd]:o.EQUAL,[Ld]:o.GEQUAL,[Gd]:o.GREATER,[Id]:o.NOTEQUAL};function wt(D,R){if(R.type===Ln&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===yn||R.magFilter===mr||R.magFilter===Qs||R.magFilter===Mi||R.minFilter===yn||R.minFilter===mr||R.minFilter===Qs||R.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,Z[R.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,Z[R.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,Z[R.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,et[R.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,et[R.minFilter]),R.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,_t[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==Qs&&R.minFilter!==Mi||R.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");o.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Gt(D,R){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",E));const nt=R.source;let ht=d.get(nt);ht===void 0&&(ht={},d.set(nt,ht));const it=O(R);if(it!==D.__cacheKey){ht[it]===void 0&&(ht[it]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,X=!0),ht[it].usedTimes++;const Bt=ht[D.__cacheKey];Bt!==void 0&&(ht[D.__cacheKey].usedTimes--,Bt.usedTimes===0&&b(R)),D.__cacheKey=it,D.__webglTexture=ht[it].texture}return X}function j(D,R,X){let nt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=o.TEXTURE_3D);const ht=Gt(D,R),it=R.source;e.bindTexture(nt,D.__webglTexture,o.TEXTURE0+X);const Bt=n.get(it);if(it.version!==Bt.__version||ht===!0){e.activeTexture(o.TEXTURE0+X);const bt=ie.getPrimaries(ie.workingColorSpace),Pt=R.colorSpace===jn?null:ie.getPrimaries(R.colorSpace),Qt=R.colorSpace===jn||bt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ft=_(R.image,!1,i.maxTextureSize);ft=Wt(R,ft);const Nt=s.convert(R.format,R.colorSpace),Vt=s.convert(R.type);let $t=x(R.internalFormat,Nt,Vt,R.colorSpace,R.isVideoTexture);wt(nt,R);let Ut;const te=R.mipmaps,jt=R.isVideoTexture!==!0,pe=Bt.__version===void 0||ht===!0,z=it.dataReady,Et=T(R,ft);if(R.isDepthTexture)$t=v(R.format===cs,R.type),pe&&(jt?e.texStorage2D(o.TEXTURE_2D,1,$t,ft.width,ft.height):e.texImage2D(o.TEXTURE_2D,0,$t,ft.width,ft.height,0,Nt,Vt,null));else if(R.isDataTexture)if(te.length>0){jt&&pe&&e.texStorage2D(o.TEXTURE_2D,Et,$t,te[0].width,te[0].height);for(let Q=0,lt=te.length;Q<lt;Q++)Ut=te[Q],jt?z&&e.texSubImage2D(o.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,Nt,Vt,Ut.data):e.texImage2D(o.TEXTURE_2D,Q,$t,Ut.width,Ut.height,0,Nt,Vt,Ut.data);R.generateMipmaps=!1}else jt?(pe&&e.texStorage2D(o.TEXTURE_2D,Et,$t,ft.width,ft.height),z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,ft.width,ft.height,Nt,Vt,ft.data)):e.texImage2D(o.TEXTURE_2D,0,$t,ft.width,ft.height,0,Nt,Vt,ft.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){jt&&pe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Et,$t,te[0].width,te[0].height,ft.depth);for(let Q=0,lt=te.length;Q<lt;Q++)if(Ut=te[Q],R.format!==mn)if(Nt!==null)if(jt){if(z)if(R.layerUpdates.size>0){const Ct=pc(Ut.width,Ut.height,R.format,R.type);for(const Rt of R.layerUpdates){const qt=Ut.data.subarray(Rt*Ct/Ut.data.BYTES_PER_ELEMENT,(Rt+1)*Ct/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Q,0,0,Rt,Ut.width,Ut.height,1,Nt,qt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Q,0,0,0,Ut.width,Ut.height,ft.depth,Nt,Ut.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Q,$t,Ut.width,Ut.height,ft.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?z&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Q,0,0,0,Ut.width,Ut.height,ft.depth,Nt,Vt,Ut.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Q,$t,Ut.width,Ut.height,ft.depth,0,Nt,Vt,Ut.data)}else{jt&&pe&&e.texStorage2D(o.TEXTURE_2D,Et,$t,te[0].width,te[0].height);for(let Q=0,lt=te.length;Q<lt;Q++)Ut=te[Q],R.format!==mn?Nt!==null?jt?z&&e.compressedTexSubImage2D(o.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,Nt,Ut.data):e.compressedTexImage2D(o.TEXTURE_2D,Q,$t,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?z&&e.texSubImage2D(o.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,Nt,Vt,Ut.data):e.texImage2D(o.TEXTURE_2D,Q,$t,Ut.width,Ut.height,0,Nt,Vt,Ut.data)}else if(R.isDataArrayTexture)if(jt){if(pe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Et,$t,ft.width,ft.height,ft.depth),z)if(R.layerUpdates.size>0){const Q=pc(ft.width,ft.height,R.format,R.type);for(const lt of R.layerUpdates){const Ct=ft.data.subarray(lt*Q/ft.data.BYTES_PER_ELEMENT,(lt+1)*Q/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,lt,ft.width,ft.height,1,Nt,Vt,Ct)}R.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Vt,ft.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,ft.width,ft.height,ft.depth,0,Nt,Vt,ft.data);else if(R.isData3DTexture)jt?(pe&&e.texStorage3D(o.TEXTURE_3D,Et,$t,ft.width,ft.height,ft.depth),z&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Nt,Vt,ft.data)):e.texImage3D(o.TEXTURE_3D,0,$t,ft.width,ft.height,ft.depth,0,Nt,Vt,ft.data);else if(R.isFramebufferTexture){if(pe)if(jt)e.texStorage2D(o.TEXTURE_2D,Et,$t,ft.width,ft.height);else{let Q=ft.width,lt=ft.height;for(let Ct=0;Ct<Et;Ct++)e.texImage2D(o.TEXTURE_2D,Ct,$t,Q,lt,0,Nt,Vt,null),Q>>=1,lt>>=1}}else if(te.length>0){if(jt&&pe){const Q=At(te[0]);e.texStorage2D(o.TEXTURE_2D,Et,$t,Q.width,Q.height)}for(let Q=0,lt=te.length;Q<lt;Q++)Ut=te[Q],jt?z&&e.texSubImage2D(o.TEXTURE_2D,Q,0,0,Nt,Vt,Ut):e.texImage2D(o.TEXTURE_2D,Q,$t,Nt,Vt,Ut);R.generateMipmaps=!1}else if(jt){if(pe){const Q=At(ft);e.texStorage2D(o.TEXTURE_2D,Et,$t,Q.width,Q.height)}z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,Vt,ft)}else e.texImage2D(o.TEXTURE_2D,0,$t,Nt,Vt,ft);g(R)&&p(nt),Bt.__version=it.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ut(D,R,X){if(R.image.length!==6)return;const nt=Gt(D,R),ht=R.source;e.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+X);const it=n.get(ht);if(ht.version!==it.__version||nt===!0){e.activeTexture(o.TEXTURE0+X);const Bt=ie.getPrimaries(ie.workingColorSpace),bt=R.colorSpace===jn?null:ie.getPrimaries(R.colorSpace),Pt=R.colorSpace===jn||Bt===bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Qt=R.isCompressedTexture||R.image[0].isCompressedTexture,ft=R.image[0]&&R.image[0].isDataTexture,Nt=[];for(let lt=0;lt<6;lt++)!Qt&&!ft?Nt[lt]=_(R.image[lt],!0,i.maxCubemapSize):Nt[lt]=ft?R.image[lt].image:R.image[lt],Nt[lt]=Wt(R,Nt[lt]);const Vt=Nt[0],$t=s.convert(R.format,R.colorSpace),Ut=s.convert(R.type),te=x(R.internalFormat,$t,Ut,R.colorSpace),jt=R.isVideoTexture!==!0,pe=it.__version===void 0||nt===!0,z=ht.dataReady;let Et=T(R,Vt);wt(o.TEXTURE_CUBE_MAP,R);let Q;if(Qt){jt&&pe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Et,te,Vt.width,Vt.height);for(let lt=0;lt<6;lt++){Q=Nt[lt].mipmaps;for(let Ct=0;Ct<Q.length;Ct++){const Rt=Q[Ct];R.format!==mn?$t!==null?jt?z&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct,0,0,Rt.width,Rt.height,$t,Rt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct,te,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct,0,0,Rt.width,Rt.height,$t,Ut,Rt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct,te,Rt.width,Rt.height,0,$t,Ut,Rt.data)}}}else{if(Q=R.mipmaps,jt&&pe){Q.length>0&&Et++;const lt=At(Nt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Et,te,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ft){jt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt[lt].width,Nt[lt].height,$t,Ut,Nt[lt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,te,Nt[lt].width,Nt[lt].height,0,$t,Ut,Nt[lt].data);for(let Ct=0;Ct<Q.length;Ct++){const qt=Q[Ct].image[lt].image;jt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct+1,0,0,qt.width,qt.height,$t,Ut,qt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct+1,te,qt.width,qt.height,0,$t,Ut,qt.data)}}else{jt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,$t,Ut,Nt[lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,te,$t,Ut,Nt[lt]);for(let Ct=0;Ct<Q.length;Ct++){const Rt=Q[Ct];jt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct+1,0,0,$t,Ut,Rt.image[lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct+1,te,$t,Ut,Rt.image[lt])}}}g(R)&&p(o.TEXTURE_CUBE_MAP),it.__version=ht.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function yt(D,R,X,nt,ht,it){const Bt=s.convert(X.format,X.colorSpace),bt=s.convert(X.type),Pt=x(X.internalFormat,Bt,bt,X.colorSpace),Qt=n.get(R),ft=n.get(X);if(ft.__renderTarget=R,!Qt.__hasExternalTextures){const Nt=Math.max(1,R.width>>it),Vt=Math.max(1,R.height>>it);ht===o.TEXTURE_3D||ht===o.TEXTURE_2D_ARRAY?e.texImage3D(ht,it,Pt,Nt,Vt,R.depth,0,Bt,bt,null):e.texImage2D(ht,it,Pt,Nt,Vt,0,Bt,bt,null)}e.bindFramebuffer(o.FRAMEBUFFER,D),Mt(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,nt,ht,ft.__webglTexture,0,st(R)):(ht===o.TEXTURE_2D||ht>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,nt,ht,ft.__webglTexture,it),e.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(D,R,X){if(o.bindRenderbuffer(o.RENDERBUFFER,D),R.depthBuffer){const nt=R.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,it=v(R.stencilBuffer,ht),Bt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,bt=st(R);Mt(R)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,bt,it,R.width,R.height):X?o.renderbufferStorageMultisample(o.RENDERBUFFER,bt,it,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,it,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,D)}else{const nt=R.textures;for(let ht=0;ht<nt.length;ht++){const it=nt[ht],Bt=s.convert(it.format,it.colorSpace),bt=s.convert(it.type),Pt=x(it.internalFormat,Bt,bt,it.colorSpace),Qt=st(R);X&&Mt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Pt,R.width,R.height):Mt(R)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,Pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Lt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(R.depthTexture);nt.__renderTarget=R,(!nt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),W(R.depthTexture,0);const ht=nt.__webglTexture,it=st(R);if(R.depthTexture.format===ns)Mt(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ht,0,it):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ht,0);else if(R.depthTexture.format===cs)Mt(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ht,0,it):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function K(D){const R=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const nt=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){const ht=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),R.__depthDisposeCallback=ht}R.__boundDepthTexture=nt}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Lt(R.__webglFramebuffer,D)}else if(X){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=o.createRenderbuffer(),ct(R.__webglDepthbuffer[nt],D,!1);else{const ht=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer[nt];o.bindRenderbuffer(o.RENDERBUFFER,it),o.framebufferRenderbuffer(o.FRAMEBUFFER,ht,o.RENDERBUFFER,it)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),ct(R.__webglDepthbuffer,D,!1);else{const nt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,nt,o.RENDERBUFFER,ht)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function St(D,R,X){const nt=n.get(D);R!==void 0&&yt(nt.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),X!==void 0&&K(D)}function tt(D){const R=D.texture,X=n.get(D),nt=n.get(R);D.addEventListener("dispose",y);const ht=D.textures,it=D.isWebGLCubeRenderTarget===!0,Bt=ht.length>1;if(Bt||(nt.__webglTexture===void 0&&(nt.__webglTexture=o.createTexture()),nt.__version=R.version,r.memory.textures++),it){X.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[bt]=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)X.__webglFramebuffer[bt][Pt]=o.createFramebuffer()}else X.__webglFramebuffer[bt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let bt=0;bt<R.mipmaps.length;bt++)X.__webglFramebuffer[bt]=o.createFramebuffer()}else X.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let bt=0,Pt=ht.length;bt<Pt;bt++){const Qt=n.get(ht[bt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=o.createTexture(),r.memory.textures++)}if(D.samples>0&&Mt(D)===!1){X.__webglMultisampledFramebuffer=o.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let bt=0;bt<ht.length;bt++){const Pt=ht[bt];X.__webglColorRenderbuffer[bt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,X.__webglColorRenderbuffer[bt]);const Qt=s.convert(Pt.format,Pt.colorSpace),ft=s.convert(Pt.type),Nt=x(Pt.internalFormat,Qt,ft,Pt.colorSpace,D.isXRRenderTarget===!0),Vt=st(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,Vt,Nt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.RENDERBUFFER,X.__webglColorRenderbuffer[bt])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=o.createRenderbuffer(),ct(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(it){e.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture),wt(o.TEXTURE_CUBE_MAP,R);for(let bt=0;bt<6;bt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)yt(X.__webglFramebuffer[bt][Pt],D,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Pt);else yt(X.__webglFramebuffer[bt],D,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(R)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let bt=0,Pt=ht.length;bt<Pt;bt++){const Qt=ht[bt],ft=n.get(Qt);e.bindTexture(o.TEXTURE_2D,ft.__webglTexture),wt(o.TEXTURE_2D,Qt),yt(X.__webglFramebuffer,D,Qt,o.COLOR_ATTACHMENT0+bt,o.TEXTURE_2D,0),g(Qt)&&p(o.TEXTURE_2D)}e.unbindTexture()}else{let bt=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(bt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(bt,nt.__webglTexture),wt(bt,R),R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)yt(X.__webglFramebuffer[Pt],D,R,o.COLOR_ATTACHMENT0,bt,Pt);else yt(X.__webglFramebuffer,D,R,o.COLOR_ATTACHMENT0,bt,0);g(R)&&p(bt),e.unbindTexture()}D.depthBuffer&&K(D)}function J(D){const R=D.textures;for(let X=0,nt=R.length;X<nt;X++){const ht=R[X];if(g(ht)){const it=w(D),Bt=n.get(ht).__webglTexture;e.bindTexture(it,Bt),p(it),e.unbindTexture()}}}const dt=[],I=[];function Ft(D){if(D.samples>0){if(Mt(D)===!1){const R=D.textures,X=D.width,nt=D.height;let ht=o.COLOR_BUFFER_BIT;const it=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=n.get(D),bt=R.length>1;if(bt)for(let Pt=0;Pt<R.length;Pt++)e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ht|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ht|=o.STENCIL_BUFFER_BIT)),bt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Pt]);const Qt=n.get(R[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Qt,0)}o.blitFramebuffer(0,0,X,nt,0,0,X,nt,ht,o.NEAREST),l===!0&&(dt.length=0,I.length=0,dt.push(o.COLOR_ATTACHMENT0+Pt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(dt.push(it),I.push(it),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,I)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),bt)for(let Pt=0;Pt<R.length;Pt++){e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Pt]);const Qt=n.get(R[Pt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,Qt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function st(D){return Math.min(i.maxSamples,D.samples)}function Mt(D){const R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function gt(D){const R=r.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Wt(D,R){const X=D.colorSpace,nt=D.format,ht=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==hs&&X!==jn&&(ie.getTransfer(X)===ce?(nt!==mn||ht!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function At(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=B,this.rebindTextures=St,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Mt}function C_(o,t){function e(n,i=jn){let s;const r=ie.getTransfer(i);if(n===kn)return o.UNSIGNED_BYTE;if(n===ll)return o.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return o.BYTE;if(n===Kh)return o.SHORT;if(n===Bs)return o.UNSIGNED_SHORT;if(n===al)return o.INT;if(n===xi)return o.UNSIGNED_INT;if(n===Ln)return o.FLOAT;if(n===$s)return o.HALF_FLOAT;if(n===Qh)return o.ALPHA;if(n===tu)return o.RGB;if(n===mn)return o.RGBA;if(n===eu)return o.LUMINANCE;if(n===nu)return o.LUMINANCE_ALPHA;if(n===ns)return o.DEPTH_COMPONENT;if(n===cs)return o.DEPTH_STENCIL;if(n===iu)return o.RED;if(n===hl)return o.RED_INTEGER;if(n===su)return o.RG;if(n===ul)return o.RG_INTEGER;if(n===dl)return o.RGBA_INTEGER;if(n===Oo||n===zo||n===Ho||n===Vo)if(r===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===ba||n===Ea||n===Ta)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ra||n===Ca)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Aa||n===Ra)return r===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ca)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Da||n===Ga||n===Ia||n===La||n===Na||n===Ua||n===ka||n===Fa||n===Ba||n===Oa||n===za||n===Ha||n===Va)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pa)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Wa||n===$a)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Wo)return r===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ou||n===Xa||n===Ya||n===qa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const P_={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new at;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`;class I_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ge,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ei({vertexShader:D_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new G(new fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L_ extends wi{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new I_,g=e.getContextAttributes();let p=null,w=null;const x=[],v=[],T=new mt;let E=null;const y=new an;y.viewport=new xe;const A=new an;A.viewport=new xe;const b=[y,A],S=new Jp;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=x[j];return ut===void 0&&(ut=new Zr,x[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=x[j];return ut===void 0&&(ut=new Zr,x[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=x[j];return ut===void 0&&(ut=new Zr,x[j]=ut),ut.getHandSpace()};function U(j){const ut=v.indexOf(j.inputSource);if(ut===-1)return;const yt=x[ut];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||r),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",W);for(let j=0;j<x.length;j++){const ut=v[j];ut!==null&&(v[j]=null,x[j].disconnect(ut))}P=null,L=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,w=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",O),i.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let yt=null,ct=null,Lt=null;g.depth&&(Lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=g.stencil?cs:ns,ct=g.stencil?ls:xi);const K={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(K),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new yi(d.textureWidth,d.textureHeight,{format:mn,type:kn,depthTexture:new Mu(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new yi(f.framebufferWidth,f.framebufferHeight,{format:mn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(j){for(let ut=0;ut<j.removed.length;ut++){const yt=j.removed[ut],ct=v.indexOf(yt);ct>=0&&(v[ct]=null,x[ct].disconnect(yt))}for(let ut=0;ut<j.added.length;ut++){const yt=j.added[ut];let ct=v.indexOf(yt);if(ct===-1){for(let K=0;K<x.length;K++)if(K>=v.length){v.push(yt),ct=K;break}else if(v[K]===null){v[K]=yt,ct=K;break}if(ct===-1)break}const Lt=x[ct];Lt&&Lt.connect(yt)}}const F=new N,$=new N;function B(j,ut,yt){F.setFromMatrixPosition(ut.matrixWorld),$.setFromMatrixPosition(yt.matrixWorld);const ct=F.distanceTo($),Lt=ut.projectionMatrix.elements,K=yt.projectionMatrix.elements,St=Lt[14]/(Lt[10]-1),tt=Lt[14]/(Lt[10]+1),J=(Lt[9]+1)/Lt[5],dt=(Lt[9]-1)/Lt[5],I=(Lt[8]-1)/Lt[0],Ft=(K[8]+1)/K[0],st=St*I,Mt=St*Ft,gt=ct/(-I+Ft),Wt=gt*-I;if(ut.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const At=St+gt,D=tt+gt,R=st-Wt,X=Mt+(ct-Wt),nt=J*tt/D*At,ht=dt*tt/D*At;j.projectionMatrix.makePerspective(R,X,nt,ht,At,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Z(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ut=j.near,yt=j.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),S.near=A.near=y.near=ut,S.far=A.far=y.far=yt,(P!==S.near||L!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,L=S.far),y.layers.mask=j.layers.mask|2,A.layers.mask=j.layers.mask|4,S.layers.mask=y.layers.mask|A.layers.mask;const ct=j.parent,Lt=S.cameras;Z(S,ct);for(let K=0;K<Lt.length;K++)Z(Lt[K],ct);Lt.length===2?B(S,y,A):S.projectionMatrix.copy(y.projectionMatrix),et(j,S,ct)};function et(j,ut,yt){yt===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Za*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let _t=null;function wt(j,ut){if(h=ut.getViewerPose(c||r),m=ut,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ct=!1;yt.length!==S.cameras.length&&(S.cameras.length=0,ct=!0);for(let K=0;K<yt.length;K++){const St=yt[K];let tt=null;if(f!==null)tt=f.getViewport(St);else{const dt=u.getViewSubImage(d,St);tt=dt.viewport,K===0&&(t.setRenderTargetTextures(w,dt.colorTexture,d.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(w))}let J=b[K];J===void 0&&(J=new an,J.layers.enable(K),J.viewport=new xe,b[K]=J),J.matrix.fromArray(St.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(St.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),K===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ct===!0&&S.cameras.push(J)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const K=u.getDepthInformation(yt[0]);K&&K.isValid&&K.texture&&_.init(t,K,i.renderState)}}for(let yt=0;yt<x.length;yt++){const ct=v[yt],Lt=x[yt];ct!==null&&Lt!==void 0&&Lt.update(ct,ut,c||r)}_t&&_t(j,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}const Gt=new Cu;Gt.setAnimationLoop(wt),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}}const ci=new wn,N_=new ge;function U_(o,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,mu(o)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,w,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,v=w.envMapRotation;x&&(g.envMap.value=x,ci.copy(v),ci.x*=-1,ci.y*=-1,ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),g.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(ci)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function k_(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;n.uniformBlockBinding(w,v)}function c(w,x){let v=i[w.id];v===void 0&&(m(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(w,T);const E=t.render.frame;s[w.id]!==E&&(d(w),s[w.id]=E)}function h(w){const x=u();w.__bindingPointIndex=x;const v=o.createBuffer(),T=w.__size,E=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,v),o.bufferData(o.UNIFORM_BUFFER,T,E),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const x=i[w.id],v=w.uniforms,T=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,x);for(let E=0,y=v.length;E<y;E++){const A=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,S=A.length;b<S;b++){const P=A[b];if(f(P,E,b,T)===!0){const L=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let W=0;W<U.length;W++){const F=U[W],$=_(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,o.bufferSubData(o.UNIFORM_BUFFER,L+O,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,L,P.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(w,x,v,T){const E=w.value,y=x+"_"+v;if(T[y]===void 0)return typeof E=="number"||typeof E=="boolean"?T[y]=E:T[y]=E.clone(),!0;{const A=T[y];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return T[y]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(w){const x=w.uniforms;let v=0;const T=16;for(let y=0,A=x.length;y<A;y++){const b=Array.isArray(x[y])?x[y]:[x[y]];for(let S=0,P=b.length;S<P;S++){const L=b[S],U=Array.isArray(L.value)?L.value:[L.value];for(let O=0,W=U.length;O<W;O++){const F=U[O],$=_(F),B=v%T,Z=B%$.boundary,et=B+Z;v+=Z,et!==0&&T-et<$.storage&&(v+=T-et),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=$.storage}}}const E=v%T;return E>0&&(v+=T-E),w.__size=v,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){const x=w.target;x.removeEventListener("dispose",g);const v=r.indexOf(x.__bindingPointIndex);r.splice(v,1),o.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function p(){for(const w in i)o.deleteBuffer(i[w]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class F_{constructor(t={}){const{canvas:e=Fd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Jn,this.toneMappingExposure=1;const v=this;let T=!1,E=0,y=0,A=null,b=-1,S=null;const P=new xe,L=new xe;let U=null;const O=new It(0);let W=0,F=e.width,$=e.height,B=1,Z=null,et=null;const _t=new xe(0,0,F,$),wt=new xe(0,0,F,$);let Gt=!1;const j=new ml;let ut=!1,yt=!1;this.transmissionResolutionScale=1;const ct=new ge,Lt=new ge,K=new N,St=new xe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function dt(){return A===null?B:1}let I=n;function Ft(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),I===null){const H="webgl2";if(I=Ft(H,C),I===null)throw Ft(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let st,Mt,gt,Wt,At,D,R,X,nt,ht,it,Bt,bt,Pt,Qt,ft,Nt,Vt,$t,Ut,te,jt,pe,z;function Et(){st=new Y0(I),st.init(),jt=new C_(I,st),Mt=new z0(I,st,t,jt),gt=new A_(I,st),Mt.reverseDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Wt=new j0(I),At=new f_,D=new R_(I,st,gt,At,Mt,jt,Wt),R=new V0(v),X=new X0(v),nt=new nf(I),pe=new B0(I,nt),ht=new q0(I,nt,Wt,pe),it=new J0(I,ht,nt,Wt),$t=new K0(I,Mt,D),ft=new H0(At),Bt=new p_(v,R,X,st,Mt,pe,ft),bt=new U_(v,At),Pt=new g_,Qt=new S_(st),Vt=new F0(v,R,X,gt,it,f,l),Nt=new E_(v,it,Mt),z=new k_(I,Wt,Mt,gt),Ut=new O0(I,st,Wt),te=new Z0(I,st,Wt),Wt.programs=Bt.programs,v.capabilities=Mt,v.extensions=st,v.properties=At,v.renderLists=Pt,v.shadowMap=Nt,v.state=gt,v.info=Wt}Et();const Q=new L_(v,I);this.xr=Q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(F,$,!1))},this.getSize=function(C){return C.set(F,$)},this.setSize=function(C,H,Y=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,$=H,e.width=Math.floor(C*B),e.height=Math.floor(H*B),Y===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(F*B,$*B).floor()},this.setDrawingBufferSize=function(C,H,Y){F=C,$=H,B=Y,e.width=Math.floor(C*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(_t)},this.setViewport=function(C,H,Y,q){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,H,Y,q),gt.viewport(P.copy(_t).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,H,Y,q){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,H,Y,q),gt.scissor(L.copy(wt).multiplyScalar(B).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(C){gt.setScissorTest(Gt=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(C=!0,H=!0,Y=!0){let q=0;if(C){let V=!1;if(A!==null){const pt=A.texture.format;V=pt===dl||pt===ul||pt===hl}if(V){const pt=A.texture.type,Tt=pt===kn||pt===xi||pt===Bs||pt===ls||pt===ll||pt===cl,Dt=Vt.getClearColor(),kt=Vt.getClearAlpha(),Xt=Dt.r,Yt=Dt.g,zt=Dt.b;Tt?(m[0]=Xt,m[1]=Yt,m[2]=zt,m[3]=kt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Xt,_[1]=Yt,_[2]=zt,_[3]=kt,I.clearBufferiv(I.COLOR,0,_))}else q|=I.COLOR_BUFFER_BIT}H&&(q|=I.DEPTH_BUFFER_BIT),Y&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Vt.dispose(),Pt.dispose(),Qt.dispose(),At.dispose(),R.dispose(),X.dispose(),it.dispose(),pe.dispose(),z.dispose(),Bt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",bl),Q.removeEventListener("sessionend",El),ni.stop()};function lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=Wt.autoReset,H=Nt.enabled,Y=Nt.autoUpdate,q=Nt.needsUpdate,V=Nt.type;Et(),Wt.autoReset=C,Nt.enabled=H,Nt.autoUpdate=Y,Nt.needsUpdate=q,Nt.type=V}function Rt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qt(C){const H=C.target;H.removeEventListener("dispose",qt),ve(H)}function ve(C){Fe(C),At.remove(C)}function Fe(C){const H=At.get(C).programs;H!==void 0&&(H.forEach(function(Y){Bt.releaseProgram(Y)}),C.isShaderMaterial&&Bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Y,q,V,pt){H===null&&(H=tt);const Tt=V.isMesh&&V.matrixWorld.determinant()<0,Dt=Vu(C,H,Y,q,V);gt.setMaterial(q,Tt);let kt=Y.index,Xt=1;if(q.wireframe===!0){if(kt=ht.getWireframeAttribute(Y),kt===void 0)return;Xt=2}const Yt=Y.drawRange,zt=Y.attributes.position;let ee=Yt.start*Xt,re=(Yt.start+Yt.count)*Xt;pt!==null&&(ee=Math.max(ee,pt.start*Xt),re=Math.min(re,(pt.start+pt.count)*Xt)),kt!==null?(ee=Math.max(ee,0),re=Math.min(re,kt.count)):zt!=null&&(ee=Math.max(ee,0),re=Math.min(re,zt.count));const Se=re-ee;if(Se<0||Se===1/0)return;pe.setup(V,q,Dt,Y,kt);let Me,ne=Ut;if(kt!==null&&(Me=nt.get(kt),ne=te,ne.setIndex(Me)),V.isMesh)q.wireframe===!0?(gt.setLineWidth(q.wireframeLinewidth*dt()),ne.setMode(I.LINES)):ne.setMode(I.TRIANGLES);else if(V.isLine){let Ht=q.linewidth;Ht===void 0&&(Ht=1),gt.setLineWidth(Ht*dt()),V.isLineSegments?ne.setMode(I.LINES):V.isLineLoop?ne.setMode(I.LINE_LOOP):ne.setMode(I.LINE_STRIP)}else V.isPoints?ne.setMode(I.POINTS):V.isSprite&&ne.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ne.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ht=V._multiDrawStarts,Ne=V._multiDrawCounts,ae=V._multiDrawCount,hn=kt?nt.get(kt).bytesPerElement:1,bi=At.get(q).currentProgram.getUniforms();for(let Ke=0;Ke<ae;Ke++)bi.setValue(I,"_gl_DrawID",Ke),ne.render(Ht[Ke]/hn,Ne[Ke])}else if(V.isInstancedMesh)ne.renderInstances(ee,Se,V.count);else if(Y.isInstancedBufferGeometry){const Ht=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,Ht);ne.renderInstances(ee,Se,Ne)}else ne.render(ee,Se)};function le(C,H,Y){C.transparent===!0&&C.side===fn&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,Js(C,H,Y),C.side=Qn,C.needsUpdate=!0,Js(C,H,Y),C.side=fn):Js(C,H,Y)}this.compile=function(C,H,Y=null){Y===null&&(Y=C),p=Qt.get(Y),p.init(H),x.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==Y&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const q=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pt=V.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){const Dt=pt[Tt];le(Dt,Y,V),q.add(Dt)}else le(pt,Y,V),q.add(pt)}),x.pop(),p=null,q},this.compileAsync=function(C,H,Y=null){const q=this.compile(C,H,Y);return new Promise(V=>{function pt(){if(q.forEach(function(Tt){At.get(Tt).currentProgram.isReady()&&q.delete(Tt)}),q.size===0){V(C);return}setTimeout(pt,10)}st.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let cn=null;function En(C){cn&&cn(C)}function bl(){ni.stop()}function El(){ni.start()}const ni=new Cu;ni.setAnimationLoop(En),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(C){cn=C,Q.setAnimationLoop(C),C===null?ni.stop():ni.start()},Q.addEventListener("sessionstart",bl),Q.addEventListener("sessionend",El),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,H,A),p=Qt.get(C,x.length),p.init(H),x.push(p),Lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),j.setFromProjectionMatrix(Lt),yt=this.localClippingEnabled,ut=ft.init(this.clippingPlanes,yt),g=Pt.get(C,w.length),g.init(),w.push(g),Q.enabled===!0&&Q.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&pr(pt,H,-1/0,v.sortObjects)}pr(C,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,et),J=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,J&&Vt.addToRenderList(g,C),this.info.render.frame++,ut===!0&&ft.beginShadows();const Y=p.state.shadowsArray;Nt.render(Y,C,H),ut===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,V=g.transmissive;if(p.setupLights(),H.isArrayCamera){const pt=H.cameras;if(V.length>0)for(let Tt=0,Dt=pt.length;Tt<Dt;Tt++){const kt=pt[Tt];Al(q,V,C,kt)}J&&Vt.render(C);for(let Tt=0,Dt=pt.length;Tt<Dt;Tt++){const kt=pt[Tt];Tl(g,C,kt,kt.viewport)}}else V.length>0&&Al(q,V,C,H),J&&Vt.render(C),Tl(g,C,H);A!==null&&y===0&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,H),pe.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],ut===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function pr(C,H,Y,q){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){q&&St.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);const Tt=it.update(C),Dt=C.material;Dt.visible&&g.push(C,Tt,Dt,Y,St.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){const Tt=it.update(C),Dt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),St.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),St.copy(Tt.boundingSphere.center)),St.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(Dt)){const kt=Tt.groups;for(let Xt=0,Yt=kt.length;Xt<Yt;Xt++){const zt=kt[Xt],ee=Dt[zt.materialIndex];ee&&ee.visible&&g.push(C,Tt,ee,Y,St.z,zt)}}else Dt.visible&&g.push(C,Tt,Dt,Y,St.z,null)}}const pt=C.children;for(let Tt=0,Dt=pt.length;Tt<Dt;Tt++)pr(pt[Tt],H,Y,q)}function Tl(C,H,Y,q){const V=C.opaque,pt=C.transmissive,Tt=C.transparent;p.setupLightsView(Y),ut===!0&&ft.setGlobalState(v.clippingPlanes,Y),q&&gt.viewport(P.copy(q)),V.length>0&&Ks(V,H,Y),pt.length>0&&Ks(pt,H,Y),Tt.length>0&&Ks(Tt,H,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Al(C,H,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new yi(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?$s:kn,minFilter:Mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const pt=p.state.transmissionRenderTarget[q.id],Tt=q.viewport||P;pt.setSize(Tt.z*v.transmissionResolutionScale,Tt.w*v.transmissionResolutionScale);const Dt=v.getRenderTarget();v.setRenderTarget(pt),v.getClearColor(O),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),J&&Vt.render(Y);const kt=v.toneMapping;v.toneMapping=Jn;const Xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ut===!0&&ft.setGlobalState(v.clippingPlanes,q),Ks(C,Y,q),D.updateMultisampleRenderTarget(pt),D.updateRenderTargetMipmap(pt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let zt=0,ee=H.length;zt<ee;zt++){const re=H[zt],Se=re.object,Me=re.geometry,ne=re.material,Ht=re.group;if(ne.side===fn&&Se.layers.test(q.layers)){const Ne=ne.side;ne.side=je,ne.needsUpdate=!0,Rl(Se,Y,q,Me,ne,Ht),ne.side=Ne,ne.needsUpdate=!0,Yt=!0}}Yt===!0&&(D.updateMultisampleRenderTarget(pt),D.updateRenderTargetMipmap(pt))}v.setRenderTarget(Dt),v.setClearColor(O,W),Xt!==void 0&&(q.viewport=Xt),v.toneMapping=kt}function Ks(C,H,Y){const q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,pt=C.length;V<pt;V++){const Tt=C[V],Dt=Tt.object,kt=Tt.geometry,Xt=q===null?Tt.material:q,Yt=Tt.group;Dt.layers.test(Y.layers)&&Rl(Dt,H,Y,kt,Xt,Yt)}}function Rl(C,H,Y,q,V,pt){C.onBeforeRender(v,H,Y,q,V,pt),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,H,Y,q,C,pt),V.transparent===!0&&V.side===fn&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,v.renderBufferDirect(Y,H,q,V,C,pt),V.side=Qn,V.needsUpdate=!0,v.renderBufferDirect(Y,H,q,V,C,pt),V.side=fn):v.renderBufferDirect(Y,H,q,V,C,pt),C.onAfterRender(v,H,Y,q,V,pt)}function Js(C,H,Y){H.isScene!==!0&&(H=tt);const q=At.get(C),V=p.state.lights,pt=p.state.shadowsArray,Tt=V.state.version,Dt=Bt.getParameters(C,V.state,pt,H,Y),kt=Bt.getProgramCacheKey(Dt);let Xt=q.programs;q.environment=C.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(C.isMeshStandardMaterial?X:R).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",qt),Xt=new Map,q.programs=Xt);let Yt=Xt.get(kt);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===Tt)return Pl(C,Dt),Yt}else Dt.uniforms=Bt.getUniforms(C),C.onBeforeCompile(Dt,v),Yt=Bt.acquireProgram(Dt,kt),Xt.set(kt,Yt),q.uniforms=Dt.uniforms;const zt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=ft.uniform),Pl(C,Dt),q.needsLights=$u(C),q.lightsStateVersion=Tt,q.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.directionalShadowMap.value=V.state.directionalShadowMap,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotShadowMap.value=V.state.spotShadowMap,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMap.value=V.state.pointShadowMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function Cl(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=$o.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Pl(C,H){const Y=At.get(C);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Vu(C,H,Y,q,V){H.isScene!==!0&&(H=tt),D.resetTextureUnits();const pt=H.fog,Tt=q.isMeshStandardMaterial?H.environment:null,Dt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hs,kt=(q.isMeshStandardMaterial?X:R).get(q.envMap||Tt),Xt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Yt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,re=!!Y.morphAttributes.color;let Se=Jn;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=v.toneMapping);const Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=Me!==void 0?Me.length:0,Ht=At.get(q),Ne=p.state.lights;if(ut===!0&&(yt===!0||C!==S)){const Ve=C===S&&q.id===b;ft.setState(q,C,Ve)}let ae=!1;q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ne.state.version||Ht.outputColorSpace!==Dt||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==kt||q.fog===!0&&Ht.fog!==pt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Xt||Ht.vertexTangents!==Yt||Ht.morphTargets!==zt||Ht.morphNormals!==ee||Ht.morphColors!==re||Ht.toneMapping!==Se||Ht.morphTargetsCount!==ne)&&(ae=!0):(ae=!0,Ht.__version=q.version);let hn=Ht.currentProgram;ae===!0&&(hn=Js(q,H,V));let bi=!1,Ke=!1,_s=!1;const me=hn.getUniforms(),nn=Ht.uniforms;if(gt.useProgram(hn.program)&&(bi=!0,Ke=!0,_s=!0),q.id!==b&&(b=q.id,Ke=!0),bi||S!==C){gt.buffers.depth.getReversed()?(ct.copy(C.projectionMatrix),Od(ct),zd(ct),me.setValue(I,"projectionMatrix",ct)):me.setValue(I,"projectionMatrix",C.projectionMatrix),me.setValue(I,"viewMatrix",C.matrixWorldInverse);const Xe=me.map.cameraPosition;Xe!==void 0&&Xe.setValue(I,K.setFromMatrixPosition(C.matrixWorld)),Mt.logarithmicDepthBuffer&&me.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Ke=!0,_s=!0)}if(V.isSkinnedMesh){me.setOptional(I,V,"bindMatrix"),me.setOptional(I,V,"bindMatrixInverse");const Ve=V.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),me.setValue(I,"boneTexture",Ve.boneTexture,D))}V.isBatchedMesh&&(me.setOptional(I,V,"batchingTexture"),me.setValue(I,"batchingTexture",V._matricesTexture,D),me.setOptional(I,V,"batchingIdTexture"),me.setValue(I,"batchingIdTexture",V._indirectTexture,D),me.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(I,"batchingColorTexture",V._colorsTexture,D));const sn=Y.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&$t.update(V,Y,hn),(Ke||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,me.setValue(I,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(nn.envMap.value=kt,nn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(nn.envMapIntensity.value=H.environmentIntensity),Ke&&(me.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Wu(nn,_s),pt&&q.fog===!0&&bt.refreshFogUniforms(nn,pt),bt.refreshMaterialUniforms(nn,q,B,$,p.state.transmissionRenderTarget[C.id]),$o.upload(I,Cl(Ht),nn,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($o.upload(I,Cl(Ht),nn,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(I,"center",V.center),me.setValue(I,"modelViewMatrix",V.modelViewMatrix),me.setValue(I,"normalMatrix",V.normalMatrix),me.setValue(I,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ve=q.uniformsGroups;for(let Xe=0,fr=Ve.length;Xe<fr;Xe++){const ii=Ve[Xe];z.update(ii,hn),z.bind(ii,hn)}}return hn}function Wu(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function $u(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,H,Y){At.get(C.texture).__webglTexture=H,At.get(C.depthTexture).__webglTexture=Y;const q=At.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){const Y=At.get(C);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const Xu=I.createFramebuffer();this.setRenderTarget=function(C,H=0,Y=0){A=C,E=H,y=Y;let q=!0,V=null,pt=!1,Tt=!1;if(C){const kt=At.get(C);if(kt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(kt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(kt.__hasExternalTextures)D.rebindTextures(C,At.get(C.texture).__webglTexture,At.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const zt=C.depthTexture;if(kt.__boundDepthTexture!==zt){if(zt!==null&&At.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Tt=!0);const Yt=At.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?V=Yt[H][Y]:V=Yt[H],pt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?V=At.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?V=Yt[Y]:V=Yt,P.copy(C.viewport),L.copy(C.scissor),U=C.scissorTest}else P.copy(_t).multiplyScalar(B).floor(),L.copy(wt).multiplyScalar(B).floor(),U=Gt;if(Y!==0&&(V=Xu),gt.bindFramebuffer(I.FRAMEBUFFER,V)&&q&&gt.drawBuffers(C,V),gt.viewport(P),gt.scissor(L),gt.setScissorTest(U),pt){const kt=At.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,kt.__webglTexture,Y)}else if(Tt){const kt=At.get(C.texture),Xt=H;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.__webglTexture,Y,Xt)}else if(C!==null&&Y!==0){const kt=At.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(C,H,Y,q,V,pt,Tt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Dt=Dt[Tt]),Dt){gt.bindFramebuffer(I.FRAMEBUFFER,Dt);try{const kt=C.texture,Xt=kt.format,Yt=kt.type;if(!Mt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-q&&Y>=0&&Y<=C.height-V&&I.readPixels(H,Y,q,V,jt.convert(Xt),jt.convert(Yt),pt)}finally{const kt=A!==null?At.get(A).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,H,Y,q,V,pt,Tt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Dt=Dt[Tt]),Dt){const kt=C.texture,Xt=kt.format,Yt=kt.type;if(!Mt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-q&&Y>=0&&Y<=C.height-V){gt.bindFramebuffer(I.FRAMEBUFFER,Dt);const zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.bufferData(I.PIXEL_PACK_BUFFER,pt.byteLength,I.STREAM_READ),I.readPixels(H,Y,q,V,jt.convert(Xt),jt.convert(Yt),0);const ee=A!==null?At.get(A).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,ee);const re=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Bd(I,re,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pt),I.deleteBuffer(zt),I.deleteSync(re),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,Y=0){C.isTexture!==!0&&(Zi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);const q=Math.pow(2,-Y),V=Math.floor(C.image.width*q),pt=Math.floor(C.image.height*q),Tt=H!==null?H.x:0,Dt=H!==null?H.y:0;D.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Tt,Dt,V,pt),gt.unbindTexture()};const Yu=I.createFramebuffer(),qu=I.createFramebuffer();this.copyTextureToTexture=function(C,H,Y=null,q=null,V=0,pt=null){C.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],H=arguments[2],pt=arguments[3]||0,Y=null),pt===null&&(V!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=V,V=0):pt=0);let Tt,Dt,kt,Xt,Yt,zt,ee,re,Se;const Me=C.isCompressedTexture?C.mipmaps[pt]:C.image;if(Y!==null)Tt=Y.max.x-Y.min.x,Dt=Y.max.y-Y.min.y,kt=Y.isBox3?Y.max.z-Y.min.z:1,Xt=Y.min.x,Yt=Y.min.y,zt=Y.isBox3?Y.min.z:0;else{const sn=Math.pow(2,-V);Tt=Math.floor(Me.width*sn),Dt=Math.floor(Me.height*sn),C.isDataArrayTexture?kt=Me.depth:C.isData3DTexture?kt=Math.floor(Me.depth*sn):kt=1,Xt=0,Yt=0,zt=0}q!==null?(ee=q.x,re=q.y,Se=q.z):(ee=0,re=0,Se=0);const ne=jt.convert(H.format),Ht=jt.convert(H.type);let Ne;H.isData3DTexture?(D.setTexture3D(H,0),Ne=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(D.setTexture2DArray(H,0),Ne=I.TEXTURE_2D_ARRAY):(D.setTexture2D(H,0),Ne=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const ae=I.getParameter(I.UNPACK_ROW_LENGTH),hn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bi=I.getParameter(I.UNPACK_SKIP_PIXELS),Ke=I.getParameter(I.UNPACK_SKIP_ROWS),_s=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zt);const me=C.isDataArrayTexture||C.isData3DTexture,nn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const sn=At.get(C),Ve=At.get(H),Xe=At.get(sn.__renderTarget),fr=At.get(Ve.__renderTarget);gt.bindFramebuffer(I.READ_FRAMEBUFFER,Xe.__webglFramebuffer),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,fr.__webglFramebuffer);for(let ii=0;ii<kt;ii++)me&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(C).__webglTexture,V,zt+ii),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(H).__webglTexture,pt,Se+ii)),I.blitFramebuffer(Xt,Yt,Tt,Dt,ee,re,Tt,Dt,I.DEPTH_BUFFER_BIT,I.NEAREST);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||At.has(C)){const sn=At.get(C),Ve=At.get(H);gt.bindFramebuffer(I.READ_FRAMEBUFFER,Yu),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,qu);for(let Xe=0;Xe<kt;Xe++)me?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,V,zt+Xe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,V),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.__webglTexture,pt,Se+Xe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ve.__webglTexture,pt),V!==0?I.blitFramebuffer(Xt,Yt,Tt,Dt,ee,re,Tt,Dt,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(Ne,pt,ee,re,Se+Xe,Xt,Yt,Tt,Dt):I.copyTexSubImage2D(Ne,pt,ee,re,Xt,Yt,Tt,Dt);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ne,pt,ee,re,Se,Tt,Dt,kt,ne,Ht,Me.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(Ne,pt,ee,re,Se,Tt,Dt,kt,ne,Me.data):I.texSubImage3D(Ne,pt,ee,re,Se,Tt,Dt,kt,ne,Ht,Me):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pt,ee,re,Tt,Dt,ne,Ht,Me.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pt,ee,re,Me.width,Me.height,ne,Me.data):I.texSubImage2D(I.TEXTURE_2D,pt,ee,re,Tt,Dt,ne,Ht,Me);I.pixelStorei(I.UNPACK_ROW_LENGTH,ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,hn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_s),pt===0&&H.generateMipmaps&&I.generateMipmap(Ne),gt.unbindTexture()},this.copyTextureToTexture3D=function(C,H,Y=null,q=null,V=0){return C.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,C=arguments[2],H=arguments[3],V=arguments[4]||0),Zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,Y,q,V)},this.initRenderTarget=function(C){At.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){E=0,y=0,A=null,gt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}function ze(o,t,e){return Math.max(t,Math.min(e,o))}function Ot(o,t,e){return o+(t-o)*e}function ye(o){const t=ze(o,0,1);return 1-Math.pow(1-t,3)}function qs(o){const t=ze(o,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function Ee(o,t={}){const e=t.backgroundHex??725536;o.background=new It(e),t.fogHex!==void 0&&(o.fog=new fl(t.fogHex,t.fogNear??22,t.fogFar??75));const n=new at;n.name="studio-lighting-rig";const i=new Kp(13358561,.42);n.add(i);const s=new qp(14870768,1976635,.72);s.position.set(0,18,0),n.add(s);const r=t.keyPosition??[10,18,12],a=new dc(16775149,t.keyIntensity??1.45);a.position.set(r[0],r[1],r[2]),a.castShadow=!0;const l=t.shadowExtent??12;a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=1,a.shadow.camera.far=65,a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.bias=-5e-4,n.add(a);const c=new dc(3718648,.55);return c.position.set(-r[0]*.9,r[1]*.55,-r[2]*.9),n.add(c),o.add(n),n}function rt(o,t,e,n,i=3){const s=ze(n,.001,Math.min(o,t,e)*.45),r=Math.max(.01,o-s*2),a=Math.max(.01,t-s*2),l=Math.max(.01,e-s*2),c=new Os,h=1e-5;c.absarc(h,h,h,-Math.PI/2,-Math.PI,!0),c.absarc(h,a,h,Math.PI,Math.PI/2,!0),c.absarc(r,a,h,Math.PI/2,0,!0),c.absarc(r,h,h,0,-Math.PI/2,!0);const u=new ps(c,{depth:l,bevelEnabled:!0,bevelSegments:i,steps:1,bevelSize:s,bevelThickness:s,curveSegments:i});return u.center(),u.computeVertexNormals(),u}const B_=new N(0,1,0),Co=new N,Fc=new N,Bc=new ti;function nr(o,t,e,n){Co.subVectors(e,t);const i=Co.length();if(i<1e-6){o.visible=!1;return}o.visible=!0,Fc.addVectors(t,e).multiplyScalar(.5),o.position.copy(Fc),Co.normalize(),Bc.setFromUnitVectors(B_,Co),o.quaternion.copy(Bc),o.scale.set(n,i,n)}function vt(o){o.traverse(t=>{var i,s,r;const e=t;e.geometry&&!((i=e.geometry.userData)!=null&&i.shared)&&e.geometry.dispose();const n=e.material;if(Array.isArray(n))for(const a of n)(s=a.userData)!=null&&s.shared||Oc(a);else n&&!((r=n.userData)!=null&&r.shared)&&Oc(n)})}function Oc(o){const t=o;for(const e of Object.values(t))e instanceof Ge&&e.dispose();o.dispose()}const Lu=new Map;function Pe(o,t){Lu.set(o,t)}function O_(o){const t=Lu.get(o);return t?t():new z_}class z_{constructor(){M(this,"root",new at);M(this,"mesh",null)}init(t,e){Ee(t);const n=new lr(1.4,1),i=new k({color:3718648,roughness:.3,metalness:.45,wireframe:!0});this.mesh=new G(n,i),this.root.add(this.mesh),t.add(this.root)}applySnapshot(t,e){}update(t){this.mesh&&(this.mesh.rotation.y+=t*.65,this.mesh.rotation.x+=t*.25)}dispose(){vt(this.root),this.root.clear(),this.mesh=null}getCameraPreset(){return{position:[0,2.2,5.2],target:[0,0,0]}}}function Bi(o,t){return`${o},${t}`}function zc(o){const t=o.walls.map(([n,i])=>`${n},${i}`).join(";"),e=o.targets.map(([n,i])=>`${n},${i}`).join(";");return`${o.rows}x${o.cols}|w:${t}|t:${e}`}function H_(o){switch(o==null?void 0:o.toUpperCase()){case"R":return Math.PI*.5;case"L":return-Math.PI*.5;case"U":return Math.PI;case"D":return 0;default:return null}}class V_{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"targetRings",[]);M(this,"targetMats",[]);M(this,"boxVisuals",[]);M(this,"playerGroup",new at);M(this,"rows",0);M(this,"cols",0);M(this,"boardSignature","");M(this,"wallSet",new Set);M(this,"targetSet",new Set);M(this,"playerFrom",new N);M(this,"playerTo",new N);M(this,"playerYaw",0);M(this,"playerTargetYaw",0);M(this,"bumpOffset",new N);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"isBlockedBump",!1);M(this,"isSolved",!1);M(this,"isDeadlock",!1);M(this,"clockSec",0);M(this,"boxGeom",null);M(this,"crateBraceGeom",null);M(this,"sharedBoxWood",new It(14251782));M(this,"sharedBoxGoal",new It(1096065));M(this,"sharedBraceWood",new It(7877903));M(this,"sharedBraceGoal",new It(16498468))}init(t,e){Ee(t,{backgroundHex:725536,keyPosition:[9,16,11],shadowExtent:12}),t.add(this.root),this.root.add(this.staticGroup),this.boxGeom=rt(.78,.78,.78,.06,3),this.boxGeom.userData.shared=!0,this.crateBraceGeom=new se(.82,.11,.82),this.crateBraceGeom.userData.shared=!0,this.buildPlayerMesh(),this.root.add(this.playerGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(4,e.rows||7),i=Math.max(4,e.cols||7),s=Math.max(n,i);return{position:[0,s*1.15,s*.95],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}gridToWorld(t,e){const n=e-(this.cols-1)/2,i=t-(this.rows-1)/2;return[n,i]}buildPlayerMesh(){this.playerGroup.clear();const t=new k({color:3718648,roughness:.35,metalness:.15}),e=new G(new de(.24,.3,.48,20),t);e.position.y=.28,e.castShadow=!0,e.receiveShadow=!0,this.playerGroup.add(e);const n=new k({color:16708551,roughness:.4}),i=new G(new He(.18,20,16),n);i.position.y=.64,i.castShadow=!0,this.playerGroup.add(i);const s=new k({color:16096779,roughness:.25,metalness:.3}),r=new G(new He(.205,20,12,0,Math.PI*2,0,Math.PI*.55),s);r.position.y=.66,r.castShadow=!0,this.playerGroup.add(r);const a=new G(new se(.22,.05,.16),s);a.position.set(0,.65,.17),this.playerGroup.add(a)}computeInteriorFloor(t){const e=new Set,n=[[1,0],[-1,0],[0,1],[0,-1]],i=[],s=[t.player,...t.boxes,...t.targets];for(const[r,a]of s){const l=Bi(r,a);!this.wallSet.has(l)&&!e.has(l)&&(e.add(l),i.push([r,a]))}for(;i.length>0;){const r=i.shift();for(const[a,l]of n){const c=r[0]+a,h=r[1]+l;if(c<0||c>=t.rows||h<0||h>=t.cols)continue;const u=Bi(c,h);!this.wallSet.has(u)&&!e.has(u)&&(e.add(u),i.push([c,h]))}}return e}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),this.targetRings=[],this.targetMats=[];for(const w of this.boxVisuals)this.root.remove(w.group),vt(w.group);this.boxVisuals=[];const e=t.state;this.rows=e.rows,this.cols=e.cols,this.boardSignature=zc(e),this.wallSet=new Set(e.walls.map(([w,x])=>Bi(w,x))),this.targetSet=new Set(e.targets.map(([w,x])=>Bi(w,x)));const n=this.computeInteriorFloor(e),i=rt(this.cols+.6,.36,this.rows+.6,.12,2),s=new k({color:988970,roughness:.85,metalness:.1}),r=new G(i,s);r.position.y=-.22,r.receiveShadow=!0,this.staticGroup.add(r);const a=rt(.94,.1,.94,.04,2),l=new k({color:1976635,roughness:.78}),c=new k({color:2503753,roughness:.78}),h=rt(.94,.88,.94,.06,2),u=rt(.86,.14,.86,.04,2),d=new k({color:4674921,roughness:.72,metalness:.08}),f=new k({color:6583435,roughness:.62,metalness:.12});for(let w=0;w<this.rows;w++)for(let x=0;x<this.cols;x++){const v=Bi(w,x),[T,E]=this.gridToWorld(w,x);if(this.wallSet.has(v)){const y=new G(h,d);y.position.set(T,.44,E),y.castShadow=!0,y.receiveShadow=!0,this.staticGroup.add(y);const A=new G(u,f);A.position.set(T,.92,E),A.castShadow=!0,A.receiveShadow=!0,this.staticGroup.add(A)}else if(n.has(v)){const y=new G(a,(w+x)%2===0?l:c);y.position.set(T,-.04,E),y.receiveShadow=!0,this.staticGroup.add(y)}}const m=new de(.32,.36,.04,24),_=new ue(.34,.035,10,28);for(const[w,x]of e.targets){const[v,T]=this.gridToWorld(w,x),E=new k({color:366185,emissive:1096065,emissiveIntensity:.55,roughness:.3}),y=new G(m,E);y.position.set(v,.02,T),y.receiveShadow=!0,this.staticGroup.add(y);const A=new k({color:3462041,emissive:3462041,emissiveIntensity:.85,roughness:.2}),b=new G(_,A);b.rotation.x=Math.PI/2,b.position.set(v,.045,T),this.staticGroup.add(b),this.targetRings.push(b),this.targetMats.push(A)}for(const[w,x]of e.boxes)this.createBoxVisual(w,x);const[g,p]=this.gridToWorld(e.player[0],e.player[1]);this.playerFrom.set(g,0,p),this.playerTo.set(g,0,p),this.playerGroup.position.set(g,0,p)}createBoxVisual(t,e){const n=new at,i=new k({color:this.sharedBoxWood.clone(),roughness:.55,metalness:.08}),s=new k({color:this.sharedBraceWood.clone(),roughness:.65,metalness:.12}),r=new G(this.boxGeom,i);r.castShadow=!0,r.receiveShadow=!0,n.add(r);const a=new G(this.crateBraceGeom,s);a.position.y=.28,n.add(a);const l=new G(this.crateBraceGeom,s);l.position.y=-.28,n.add(l);const[c,h]=this.gridToWorld(t,e);n.position.set(c,.4,h),this.root.add(n);const u={group:n,bodyMat:i,trimMat:s,fromX:c,fromZ:h,toX:c,toZ:h,row:t,col:e};return this.boxVisuals.push(u),u}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.isSolved=!!i.solved,this.isDeadlock=!!i.deadlock;const a=zc(n)!==this.boardSignature||n.boxes.length!==this.boxVisuals.length||s.type==="reset";a&&this.rebuildBoard(t);const[l,c]=this.gridToWorld(n.player[0],n.player[1]);if(s.type==="step"&&s.player_from&&e>0){const[g,p]=this.gridToWorld(s.player_from[0],s.player_from[1]);this.playerFrom.set(g,0,p)}else a||e<=0?this.playerFrom.set(l,0,c):this.playerFrom.copy(this.playerGroup.position);this.playerTo.set(l,0,c),this.isBlockedBump=!!s.blocked,this.bumpOffset.set(0,0,0);const h=H_(s.direction);h!==null&&(this.playerTargetYaw=h,this.isBlockedBump&&this.bumpOffset.set(Math.sin(h)*.22,0,Math.cos(h)*.22));const u=n.boxes,d=new Set(u.map((g,p)=>p)),f=new Set(this.boxVisuals.map((g,p)=>p));if(s.type==="step"&&s.pushed&&s.box_from&&s.box_to){const[g,p]=s.box_from,[w,x]=s.box_to,v=this.boxVisuals.findIndex(E=>E.row===g&&E.col===p),T=u.findIndex(([E,y])=>E===w&&y===x);if(v>=0&&T>=0){const E=this.boxVisuals[v],[y,A]=this.gridToWorld(g,p),[b,S]=this.gridToWorld(w,x);E.fromX=y,E.fromZ=A,E.toX=b,E.toZ=S,E.row=w,E.col=x,f.delete(v),d.delete(T)}}for(const g of Array.from(f)){const p=this.boxVisuals[g];for(const w of Array.from(d)){const[x,v]=u[w];if(p.row===x&&p.col===v){const[T,E]=this.gridToWorld(x,v);p.fromX=p.group.position.x,p.fromZ=p.group.position.z,p.toX=T,p.toZ=E,f.delete(g),d.delete(w);break}}}const m=Array.from(f),_=Array.from(d);m.forEach((g,p)=>{const w=_[p];if(w===void 0)return;const x=this.boxVisuals[g],[v,T]=u[w],[E,y]=this.gridToWorld(v,T);x.fromX=x.group.position.x,x.fromZ=x.group.position.z,x.toX=E,x.toZ=y,x.row=v,x.col=T}),this.animElapsed=0,this.animDuration=Math.max(0,e/1e3),this.animDuration===0&&this.syncTransforms(1)}syncTransforms(t){const e=ye(t);if(this.isBlockedBump&&t<1){const n=Math.sin(t*Math.PI);this.playerGroup.position.set(this.playerTo.x+this.bumpOffset.x*n,0,this.playerTo.z+this.bumpOffset.z*n)}else this.playerGroup.position.set(Ot(this.playerFrom.x,this.playerTo.x,e),0,Ot(this.playerFrom.z,this.playerTo.z,e));for(const n of this.boxVisuals)n.group.position.x=Ot(n.fromX,n.toX,e),n.group.position.z=Ot(n.fromZ,n.toZ,e),this.targetSet.has(Bi(n.row,n.col))?(n.bodyMat.color.copy(this.sharedBoxGoal),n.bodyMat.emissive.setHex(1096065),n.bodyMat.emissiveIntensity=this.isSolved?.55:.35,n.trimMat.color.copy(this.sharedBraceGoal),n.trimMat.emissive.setHex(16096779),n.trimMat.emissiveIntensity=.25):(n.bodyMat.color.copy(this.sharedBoxWood),n.bodyMat.emissive.setHex(0),n.bodyMat.emissiveIntensity=0,n.trimMat.color.copy(this.sharedBraceWood),n.trimMat.emissive.setHex(0),n.trimMat.emissiveIntensity=0)}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const i=this.animElapsed/this.animDuration;this.syncTransforms(i)}else this.animDuration>0&&(this.syncTransforms(1),this.animDuration=0);let e=this.playerTargetYaw-this.playerYaw;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;this.playerYaw+=e*Math.min(1,t*14),this.playerGroup.rotation.y=this.playerYaw,this.isSolved?this.playerGroup.position.y=Math.abs(Math.sin(this.clockSec*5))*.16:this.playerGroup.position.y=0;const n=.65+.35*Math.sin(this.clockSec*3.2);for(let i=0;i<this.targetMats.length;i++)this.targetMats[i].emissiveIntensity=this.isDeadlock?.2:n,this.targetMats[i].emissive.setHex(this.isDeadlock?15680580:3462041)}dispose(){var t,e;vt(this.root),this.root.clear(),(t=this.boxGeom)==null||t.dispose(),(e=this.crateBraceGeom)==null||e.dispose(),this.boxGeom=null,this.crateBraceGeom=null,this.boxVisuals=[],this.targetRings=[],this.targetMats=[]}}Pe("sokoban",()=>new V_);const Hc=["U","R","F","D","L","B"],jr={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},W_={U:[0,0,-1],R:[0,1,0],F:[0,1,0],D:[0,0,1],L:[0,1,0],B:[0,1,0]},$_={U:[1,0,0],R:[0,0,-1],F:[1,0,0],D:[1,0,0],L:[0,0,1],B:[-1,0,0]},Vc={U:16317180,R:15680580,F:2278750,D:16436245,L:16347926,B:3900150},X_={x:new N(1,0,0),y:new N(0,1,0),z:new N(0,0,1)};class Y_{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"pivotGroup",new at);M(this,"cubies",[]);M(this,"size",0);M(this,"cubieGeom",null);M(this,"stickerGeom",null);M(this,"bodyMat",null);M(this,"activeAxis",null);M(this,"startAngle",0);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"solved",!1);M(this,"clockSec",0)}init(t,e){Ee(t,{backgroundHex:725536,keyPosition:[7,11,9],shadowExtent:7}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.pivotGroup),this.bodyMat=new k({color:1120295,roughness:.32,metalness:.25}),this.bodyMat.userData.shared=!0,this.rebuildCubies(e),this.applySnapshot(e,0)}getCameraPreset(t){const i=(t.state.size||3)===2?5.2:6.8;return{position:[i*.72,i*.58,i*.85],target:[0,0,0],fov:42,maxPolarAngle:Math.PI}}rebuildCubies(t){var i,s;this.detachPivotToStatic(),vt(this.staticGroup),this.staticGroup.clear(),this.cubies=[],(i=this.cubieGeom)==null||i.dispose(),(s=this.stickerGeom)==null||s.dispose();const e=t.state;this.size=e.size===2?2:3;const n=(this.size-1)/2;this.cubieGeom=rt(.93,.93,.93,.08,3),this.stickerGeom=rt(.76,.76,.04,.06,2);for(let r=0;r<this.size;r++)for(let a=0;a<this.size;a++)for(let l=0;l<this.size;l++){const c=r-n,h=a-n,u=l-n,d=new at;d.position.set(c,h,u);const f=new G(this.cubieGeom,this.bodyMat);f.castShadow=!0,f.receiveShadow=!0,d.add(f);const m={};for(const _ of Hc){const[g,p,w]=jr[_];if(!(g!==0&&Math.abs(c-g*n)<1e-4||p!==0&&Math.abs(h-p*n)<1e-4||w!==0&&Math.abs(u-w*n)<1e-4))continue;const v=new k({color:Vc[_],roughness:.16,metalness:.06}),T=new G(this.stickerGeom,v);T.position.set(g*.47,p*.47,w*.47),T.lookAt(g*2,p*2,w*2),d.add(T),m[_]=v}this.staticGroup.add(d),this.cubies.push({gx:c,gy:h,gz:u,group:d,stickers:m})}}detachPivotToStatic(){for(;this.pivotGroup.children.length>0;){const t=this.pivotGroup.children[0];this.pivotGroup.remove(t),this.staticGroup.add(t)}this.pivotGroup.quaternion.identity(),this.activeAxis=null}paintStickers(t){const e=(this.size-1)/2,n=[];for(let i=0;i<this.size;i++)n.push(i-e);for(const i of Hc){const s=t[i];if(!Array.isArray(s)||s.length!==this.size*this.size)continue;const r=jr[i],a=W_[i],l=$_[i];for(let c=0;c<this.size;c++){const h=n[this.size-1-c];for(let u=0;u<this.size;u++){const d=n[u],f=r[0]*e+a[0]*h+l[0]*d,m=r[1]*e+a[1]*h+l[1]*d,_=r[2]*e+a[2]*h+l[2]*d,g=this.cubies.find(w=>Math.abs(w.gx-f)<1e-4&&Math.abs(w.gy-m)<1e-4&&Math.abs(w.gz-_)<1e-4),p=g==null?void 0:g.stickers[i];if(p){const w=s[c*this.size+u];p.color.setHex(Vc[w]??9741240)}}}}}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};if(this.solved=!!i.solved,(n.size!==this.size||this.cubies.length===0)&&this.rebuildCubies(t),this.detachPivotToStatic(),this.paintStickers(n.faces),s.type==="rotate_face"&&s.face&&s.axis&&typeof s.quarters=="number"&&s.quarters!==0&&e>0){const r=jr[s.face],a=s.axis,l=a==="x"?0:a==="y"?1:2,c=(this.size-1)/2,h=r[l]*c;for(const u of this.cubies){const d=l===0?u.gx:l===1?u.gy:u.gz;Math.abs(d-h)<1e-4&&(this.staticGroup.remove(u.group),this.pivotGroup.add(u.group))}this.activeAxis=X_[a],this.startAngle=-s.quarters*(Math.PI/2),this.pivotGroup.quaternion.setFromAxisAngle(this.activeAxis,this.startAngle),this.animElapsed=0,this.animDuration=Math.max(.05,e/1e3)}else this.animElapsed=0,this.animDuration=0}update(t){if(this.clockSec+=t,this.activeAxis&&this.animDuration>0){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=qs(this.animElapsed/this.animDuration),n=this.startAngle*(1-e);this.pivotGroup.quaternion.setFromAxisAngle(this.activeAxis,n),this.animElapsed>=this.animDuration&&(this.detachPivotToStatic(),this.animDuration=0)}this.solved?(this.root.position.y=Math.sin(this.clockSec*2.8)*.08,this.root.rotation.y+=t*.35):(this.root.position.y=0,this.root.rotation.y=0)}dispose(){var t,e,n;this.detachPivotToStatic(),vt(this.root),this.root.clear(),(t=this.cubieGeom)==null||t.dispose(),(e=this.stickerGeom)==null||e.dispose(),(n=this.bodyMat)==null||n.dispose(),this.cubieGeom=null,this.stickerGeom=null,this.bodyMat=null,this.cubies=[]}}Pe("cube",()=>new Y_);const _n=.85;function q_(o,t,e){var s,r;if(o.stress_ratio>1+1e-6)return!0;const n=!t.passed||(e==null?void 0:e.type)==="fail",i=(r=(s=t.first_failure)==null?void 0:s.limit)==null?void 0:r.id;return!!(n&&i&&o.id===i)}function Z_(o){const t=o.build_bounds,e=t?`${t.minX_m},${t.maxX_m},${t.minY_m},${t.maxY_m}`:"none",n=(o.keepout_rects||[]).map(r=>`${r.id}:${r.kind}:${r.minX_m},${r.maxX_m},${r.minY_m},${r.maxY_m}`).join(";"),i=(o.docks||[]).map(r=>`${r.id}:${r.x_m},${r.y_m}`).join(";"),s=t?(t.minX_m+t.maxX_m)*.5:(o.span_m||12)*.5;return`${o.kind}|${o.span_m}|${o.deck_y}|${o.water_y}|${s}|bb:${e}|k:${n}|d:${i}`}function j_(o,t,e){return e||o>1+1e-6?15680580:!t&&o<=1e-6?6333946:o>.85?16347926:o>.5?15381256:2278750}function K_(o,t,e){if(e)return .13;switch(o.toUpperCase()){case"C":return t?.11:.1;case"H":return .095;case"P":return .11;case"L":default:return .065}}class J_{constructor(){M(this,"root",new at);M(this,"envGroup",new at);M(this,"dynamicGroup",new at);M(this,"waterMesh",null);M(this,"unitCylinder",new de(1,1,1,12));M(this,"nodeGeom",new He(.16,14,12));M(this,"wheelGeom",new de(.32,.32,.24,16));M(this,"deckBoxGeom",new se(1,.16,_n*2.15));M(this,"centerX",6);M(this,"spanM",12);M(this,"waterY",-4);M(this,"envSignature","");M(this,"topoSignature","");M(this,"prevNodePos",new Map);M(this,"curNodePos",new Map);M(this,"lastSnapshot",null);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"hasNodeMotion",!1);M(this,"clockSec",0)}init(t,e){this.unitCylinder.userData.shared=!0,this.nodeGeom.userData.shared=!0,this.wheelGeom.userData.shared=!0,this.deckBoxGeom.userData.shared=!0;const n=e.state;this.spanM=Math.max(6,n.span_m||12),this.centerX=this.computeCenterX(n),Ee(t,{backgroundHex:594207,fogHex:594207,fogNear:32,fogFar:95,keyPosition:[14,22,18],shadowExtent:Math.max(16,this.spanM*.9)}),t.add(this.root),this.root.add(this.envGroup),this.root.add(this.dynamicGroup),this.rebuildEnvironment(n),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(8,e.span_m||12),i=n*1.15;return{position:[i*.18,n*.28+2.5,i],target:[0,(e.deck_y??0)*.5,0],fov:44,maxPolarAngle:Math.PI*.62}}computeCenterX(t){if(t.nodes&&t.nodes.length>0){let e=1/0,n=-1/0;for(const i of t.nodes)e=Math.min(e,i.x_m),n=Math.max(n,i.x_m);if(Number.isFinite(e)&&Number.isFinite(n))return(e+n)*.5}return(t.span_m||12)*.5}toWorldX(t){return t-this.centerX}rebuildEnvironment(t){var A,b;const e=Z_(t);if(e===this.envSignature)return!1;this.envSignature=e,vt(this.envGroup),this.envGroup.clear(),this.waterMesh=null,this.spanM=Math.max(6,t.span_m||12),this.centerX=this.computeCenterX(t),this.waterY=Number.isFinite(t.water_y)?t.water_y:-4;const n=((A=t.build_bounds)==null?void 0:A.minX_m)??0,i=((b=t.build_bounds)==null?void 0:b.maxX_m)??this.spanM,s=this.toWorldX(n),r=this.toWorldX(i),a=t.deck_y??0,l=Math.max(6,a-this.waterY+4),c=new k({color:3359061,roughness:.9,metalness:.05}),h=new k({color:1976635,roughness:.78}),u=14,d=rt(u,l,7.5,.25,2),f=new G(d,c);f.position.set(s-u/2+.15,a-l/2,0),f.receiveShadow=!0,this.envGroup.add(f);const m=new G(d,c);m.position.set(r+u/2-.15,a-l/2,0),m.receiveShadow=!0,this.envGroup.add(m);const _=new se(u,.18,_n*2.2),g=new G(_,h);g.position.set(s-u/2+.15,a+.04,0),g.receiveShadow=!0,this.envGroup.add(g);const p=new G(_,h);p.position.set(r+u/2-.15,a+.04,0),p.receiveShadow=!0,this.envGroup.add(p);const w=new fe(this.spanM+40,22),x=new k({color:988970,roughness:.95}),v=new G(w,x);v.rotation.x=-Math.PI/2,v.position.set(0,this.waterY-2.2,0),this.envGroup.add(v);const T=new fe(this.spanM+36,18,24,12),E=new gn({color:165063,emissive:481669,emissiveIntensity:.28,roughness:.18,metalness:.1,transparent:!0,opacity:.56}),y=new G(T,E);y.rotation.x=-Math.PI/2,y.position.set(0,this.waterY,0),this.envGroup.add(y),this.waterMesh=y;for(const S of t.keepout_rects||[]){const P=Math.max(.2,S.maxX_m-S.minX_m),L=Math.max(.2,S.maxY_m-S.minY_m),U=this.toWorldX((S.minX_m+S.maxX_m)*.5),O=(S.minY_m+S.maxY_m)*.5,W=S.kind==="boat",F=W?440020:16096779,$=new se(P,L,_n*2.5),B=new or({color:F,transparent:!0,opacity:W?.08:.1,depthWrite:!1}),Z=new G($,B);Z.position.set(U,O,0),this.envGroup.add(Z);const et=new Ml($),_t=new ds({color:F,transparent:!0,opacity:.55}),wt=new rr(et,_t);wt.position.set(U,O,0),this.envGroup.add(wt)}for(const S of t.docks||[]){const P=this.toWorldX(S.x_m),L=S.y_m,U=rt(2.6,.28,_n*2.6,.06,2),O=new k({color:1096065,emissive:366185,emissiveIntensity:.35,roughness:.35}),W=new G(U,O);W.position.set(P+1.1,L-.14,0),W.castShadow=!0,W.receiveShadow=!0,this.envGroup.add(W)}return!0}applySnapshot(t,e){const n=t.state,i=t.anim_hint??{},s=this.rebuildEnvironment(n),r=(n.nodes||[]).map(c=>`${c.id}:${c.role}:${c.leaf??""}`).join("|"),a=s||i.type==="idle"||r!==this.topoSignature||e<=0;this.topoSignature=r,this.prevNodePos=a?new Map:new Map(this.curNodePos);const l=new Map;for(const c of n.nodes||[])l.set(c.id,[c.x_m,c.y_m]);if(this.curNodePos=l,this.lastSnapshot=t,this.hasNodeMotion=!1,!a&&e>0&&this.prevNodePos.size>0)for(const[c,h]of l.entries()){const u=this.prevNodePos.get(c);if(u&&(Math.abs(u[0]-h[0])>.001||Math.abs(u[1]-h[1])>.001)){this.hasNodeMotion=!0;break}}this.animElapsed=0,this.animDuration=this.hasNodeMotion?Math.max(0,e/1e3):0,this.rebuildDynamicGeometry(t,this.animDuration===0?1:0)}getInterpolatedNode(t,e){const n=this.curNodePos.get(t);if(!n)return null;const i=this.prevNodePos.get(t);return!i||e>=1?n:[Ot(i[0],n[0],e),Ot(i[1],n[1],e)]}rebuildDynamicGeometry(t,e){vt(this.dynamicGroup),this.dynamicGroup.clear();const n=t.state,i=t.anim_hint??{},s=i.phase==="sweep"||i.phase==="verdict"||i.type==="load_sweep"||i.type==="pass"||i.type==="fail",r=new Map;for(const x of n.nodes||[]){const v=this.getInterpolatedNode(x.id,e);v&&r.set(x.id,v)}const a=new k({color:14870768,roughness:.4,metalness:.4}),l=new k({color:3718648,roughness:.35,metalness:.4}),c=new k({color:16096779,roughness:.4,metalness:.5});for(const x of n.nodes||[]){const v=r.get(x.id);if(!v)continue;const T=this.toWorldX(v[0]),E=v[1],y=x.role==="anchor"?c:x.role==="added"?l:a;for(const b of[-1,1]){const S=new G(this.nodeGeom,y);S.position.set(T,E,b*_n),S.castShadow=!0,this.dynamicGroup.add(S)}const A=new G(this.unitCylinder,new k({color:4674921,roughness:.6,metalness:.35}));nr(A,new N(T,E,-_n),new N(T,E,_n),.055),this.dynamicGroup.add(A)}const h=new k({color:9741240,roughness:.5,metalness:.35});for(const x of n.supports||[]){const v=r.get(x.node);if(!v)continue;const T=this.toWorldX(v[0]),E=v[1];for(const y of[-1,1]){const A=new G(new Ys(.28,.48,x.x&&x.y?4:16),h);A.position.set(T,E-.26,y*_n),this.dynamicGroup.add(A)}}const u=new Set((n.nodes||[]).filter(x=>x.role==="deck").map(x=>x.id)),d=new k({color:1976635,roughness:.8,metalness:.1}),f=(x,v)=>{const T=r.get(x.a),E=r.get(x.b);if(!T||!E)return;const y=this.toWorldX(T[0]),A=T[1],b=this.toWorldX(E[0]),S=E[1],P=q_(x,n,i),L=x.is_hydraulic?P?15680580:16096779:j_(x.stress_ratio,s,P),U=new k({color:L,emissive:P?15680580:0,emissiveIntensity:P?.55:0,roughness:x.is_hydraulic?.22:.45,metalness:x.is_hydraulic?.72:.35}),O=K_(x.profile,v,!!x.is_hydraulic);for(const W of[-1,1]){const F=new G(this.unitCylinder,U);nr(F,new N(y,A,W*_n),new N(b,S,W*_n),O),F.castShadow=!0,this.dynamicGroup.add(F)}if(v&&u.has(x.a)&&u.has(x.b)){const W=b-y,F=S-A,$=Math.hypot(W,F);if($>1e-4){const B=new G(this.deckBoxGeom,d);B.position.set((y+b)*.5,(A+S)*.5+.04,0),B.rotation.z=Math.atan2(F,W),B.scale.set($,1,1),B.receiveShadow=!0,this.dynamicGroup.add(B)}}};for(const x of n.fixed_members||[])f(x,!0);for(const x of n.submitted_members||[])f(x,!1);const m=[];for(const x of n.fixed_members||[]){if(!u.has(x.a)||!u.has(x.b))continue;const v=r.get(x.a),T=r.get(x.b);if(!v||!T)continue;const[E,y]=v[0]<=T[0]?v:T,[A,b]=v[0]<=T[0]?T:v;m.push({x0:E,y0:y,x1:A,y1:b})}const _=x=>{for(const v of m)if(x>=v.x0-.15&&x<=v.x1+.15&&v.x1-v.x0>1e-4){const T=Math.max(0,Math.min(1,(x-v.x0)/(v.x1-v.x0)));return Ot(v.y0,v.y1,T)}return n.deck_y??0},g=new k({color:16007006,roughness:.35,metalness:.25}),p=new k({color:14870768,roughness:.3,metalness:.3}),w=new k({color:988970,roughness:.85});for(const x of n.vehicle_positions||[]){const v=x.axle_xs&&x.axle_xs.length>0?x.axle_xs:[x.front_m],T=Math.max(...v),E=Math.min(...v),y=_(T),A=_(E),b=this.toWorldX((T+E)*.5),S=(y+A)*.5,P=Math.abs(T-E)>.1?Math.atan2(y-A,T-E):0,L=new at;L.position.set(b,S+.12,0),L.rotation.z=P;const U=Math.max(2.1,T-E+1),O=new G(rt(U*.72,.82,1.1,.06,2),g);O.position.set(-U*.14,.74,0),O.castShadow=!0,L.add(O);const W=new G(rt(U*.32,.72,1.04,.06,2),p);W.position.set(U*.36,.68,0),W.castShadow=!0,L.add(W);const F=(T+E)*.5;for(const $ of v){const B=$-F;for(const Z of[-1,1]){const et=new G(this.wheelGeom,w);et.rotation.x=Math.PI/2,et.position.set(B,.32,Z*.52),L.add(et)}}this.dynamicGroup.add(L)}}update(t){if(this.clockSec+=t,this.lastSnapshot&&this.animDuration>0&&this.animElapsed<this.animDuration){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=ye(this.animElapsed/this.animDuration);this.rebuildDynamicGeometry(this.lastSnapshot,e),this.animElapsed>=this.animDuration&&(this.animDuration=0)}this.waterMesh&&(this.waterMesh.position.y=this.waterY+Math.sin(this.clockSec*1.4)*.04)}dispose(){vt(this.root),this.root.clear(),this.unitCylinder.dispose(),this.nodeGeom.dispose(),this.wheelGeom.dispose(),this.deckBoxGeom.dispose(),this.prevNodePos.clear(),this.curNodePos.clear(),this.lastSnapshot=null}}Pe("bridge_lab",()=>new J_);function be(o,t,e){if(typeof document>"u"){const r=new up(new Uint8Array([255,255,255,255]),1,1);return r.needsUpdate=!0,r}const n=document.createElement("canvas");n.width=o,n.height=t;const i=n.getContext("2d");i&&(i.clearRect(0,0,o,t),e(i,o,t));const s=new mp(n);return s.colorSpace=tn,s.anisotropy=4,s.needsUpdate=!0,s}function Ae(o){for(const t of o.values()){const e=t;for(const n of Object.values(e))n instanceof Ge&&n.dispose();t.dispose()}o.clear()}const tl=1.02,el=.14,Wc=.24,$c=.19,hi=.08;function Xc(o){return(Array.isArray(o.givens)?o.givens:[]).map(e=>Array.isArray(e)?e.join(","):"").join(";")}function Yc(o,t){const e=Math.floor(t/3)-1,n=Math.floor(o/3)-1;return[(t-4)*tl+e*el,(o-4)*tl+n*el]}function Po(o,t){return`${o},${t}`}class Q_{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"dynamicGroup",new at);M(this,"cells",[]);M(this,"boardSignature","");M(this,"solved",!1);M(this,"conflictKeys",new Set);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"givenTileGeom",null);M(this,"playerTileGeom",null);M(this,"digitPlaneGeom",null);M(this,"conflictRingGeom",null);M(this,"digitMaterials",new Map);M(this,"colorGiven",new It(1976635));M(this,"colorPlayer",new It(947344));M(this,"colorPlayerSolved",new It(292951));M(this,"colorConflict",new It(10033947))}init(t,e){Ee(t,{backgroundHex:725536,keyPosition:[10,18,12],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dynamicGroup),this.givenTileGeom=rt(.84,Wc,.84,.06,2),this.givenTileGeom.userData.shared=!0,this.playerTileGeom=rt(.82,$c,.82,.06,2),this.playerTileGeom.userData.shared=!0,this.digitPlaneGeom=new fe(.7,.7),this.digitPlaneGeom.userData.shared=!0,this.conflictRingGeom=new cr(.42,.48,4),this.conflictRingGeom.rotateZ(Math.PI/4),this.conflictRingGeom.rotateX(-Math.PI/2),this.conflictRingGeom.userData.shared=!0,this.buildDigitMaterials(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,12.2,7.6],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}buildDigitMaterials(){for(let t=1;t<=9;t++){const e=be(128,128,(r,a,l)=>{r.fillStyle="#fde68a",r.font="700 84px ui-sans-serif, system-ui, -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2+4)}),n=new k({map:e,transparent:!0,roughness:.35,metalness:.15,depthWrite:!1});n.userData.shared=!0,this.digitMaterials.set(`given:${t}`,n);const i=be(128,128,(r,a,l)=>{r.fillStyle="#e0f2fe",r.font="700 84px ui-sans-serif, system-ui, -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(56, 189, 248, 0.65)",r.shadowBlur=10,r.fillText(String(t),a/2,l/2+4)}),s=new k({map:i,emissive:3718648,emissiveMap:i,emissiveIntensity:.45,transparent:!0,roughness:.2,depthWrite:!1});s.userData.shared=!0,this.digitMaterials.set(`player:${t}`,s)}}rebuildBoard(t){var y;vt(this.staticGroup),this.staticGroup.clear(),vt(this.dynamicGroup),this.dynamicGroup.clear(),this.cells=[];const e=t.state;this.boardSignature=Xc(e);const n=rt(10.8,.44,10.8,.18,2),i=new k({color:988970,roughness:.78,metalness:.18}),s=new G(n,i);s.position.y=-.22,s.receiveShadow=!0,this.staticGroup.add(s);const r=rt(10.05,.16,10.05,.1,2),a=new k({color:14870768,roughness:.34,metalness:.04}),l=new G(r,a);l.position.y=0,l.receiveShadow=!0,l.castShadow=!0,this.staticGroup.add(l);const c=rt(.92,.03,.92,.03,1),h=new k({color:16317180,roughness:.28}),u=new k({color:13358561,roughness:.36});for(let A=0;A<9;A++)for(let b=0;b<9;b++){const[S,P]=Yc(A,b),L=(Math.floor(A/3)+Math.floor(b/3))%2,U=new G(c,L===0?h:u);U.position.set(S,hi-.005,P),U.receiveShadow=!0,this.staticGroup.add(U)}const d=new k({color:9741240,roughness:.28,metalness:.74}),f=9.52,m=f+.16,_=f/2,g=9.32,p=1.5*tl+.5*el,w=rt(m,.16,.16,.03,1),x=rt(.16,.16,m,.03,1);for(const A of[-1,1]){const b=new G(w,d);b.position.set(0,hi+.06,A*_),b.castShadow=!0,b.receiveShadow=!0,this.staticGroup.add(b);const S=new G(x,d);S.position.set(A*_,hi+.06,0),S.castShadow=!0,S.receiveShadow=!0,this.staticGroup.add(S)}const v=rt(g,.14,.09,.02,1),T=rt(.09,.14,g,.02,1);for(const A of[-1,1]){const b=new G(v,d);b.position.set(0,hi+.065,A*p),b.castShadow=!0,this.staticGroup.add(b);const S=new G(T,d);S.position.set(A*p,hi+.065,0),S.castShadow=!0,this.staticGroup.add(S)}const E=e.givens??[];for(let A=0;A<9;A++){const b=[];for(let S=0;S<9;S++){const[P,L]=Yc(A,S),U=((y=E[A])==null?void 0:y[S])??0,O=U!==0,W=O?Wc:$c,F=hi+W*.5,$=new at;$.position.set(P,F,L);const B=new k({color:O?this.colorGiven.clone():this.colorPlayer.clone(),roughness:O?.42:.2,metalness:O?.16:.25,emissive:O?0:561586,emissiveIntensity:O?0:.24}),Z=new G(O?this.givenTileGeom:this.playerTileGeom,B);Z.castShadow=!0,Z.receiveShadow=!0,$.add(Z);const et=this.digitMaterials.get(`${O?"given":"player"}:${U||1}`),_t=new G(this.digitPlaneGeom,et);_t.rotation.x=-Math.PI/2,_t.position.y=W*.5+.004,$.add(_t);const wt=new k({color:15680580,emissive:15680580,emissiveIntensity:.9,roughness:.25,side:fn}),Gt=new G(this.conflictRingGeom,wt);Gt.position.set(P,hi+.016,L),Gt.visible=!1,this.dynamicGroup.add($),this.dynamicGroup.add(Gt),b.push({r:A,c:S,isGiven:O,value:U,prevValue:U,tileGroup:$,tileMesh:Z,tileMat:B,digitMesh:_t,conflictFrame:Gt,conflictMat:wt,baseY:F,animKind:"none"})}this.cells.push(b)}}applySnapshot(t,e){var u;const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=Xc(n)!==this.boardSignature||this.cells.length!==9;a&&this.rebuildBoard(t),this.conflictKeys=new Set((n.conflicts??[]).map(([d,f])=>Po(d,f)));const l=new Set,c=new Set;if(!a&&e>0){if(s.type==="set_cells"&&Array.isArray(s.cells))for(const d of s.cells)l.add(Po(d.r,d.c));else if(s.type==="clear_cells"&&Array.isArray(s.cells))for(const d of s.cells)c.add(Po(d.r,d.c))}const h=n.board??[];for(let d=0;d<9;d++)for(let f=0;f<9;f++){const m=this.cells[d][f],_=((u=h[d])==null?void 0:u[f])??0,g=Po(d,f),p=_!==m.value;m.prevValue=m.value,m.value=_,!a&&e>0&&(l.has(g)||p&&_!==0)?m.animKind="drop":!a&&e>0&&(c.has(g)||p&&_===0)?m.animKind=m.prevValue!==0?"clear":"none":m.animKind="none";const w=m.animKind==="clear"?m.prevValue:_;if(w>=1&&w<=9){const v=m.isGiven?"given":"player";m.digitMesh.material=this.digitMaterials.get(`${v}:${w}`),m.tileGroup.visible=!0}else m.tileGroup.visible=!1;const x=this.conflictKeys.has(g);m.conflictFrame.visible=x&&_!==0,x&&_!==0?(m.tileMat.color.copy(this.colorConflict),m.tileMat.emissive.setHex(15680580),m.tileMat.emissiveIntensity=.65):m.isGiven?(m.tileMat.color.copy(this.colorGiven),m.tileMat.emissive.setHex(0),m.tileMat.emissiveIntensity=0):(m.tileMat.color.copy(this.solved?this.colorPlayerSolved:this.colorPlayer),m.tileMat.emissive.setHex(this.solved?1096065:561586),m.tileMat.emissiveIntensity=this.solved?.5:.25)}this.animElapsed=0,this.animDuration=!a&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=ye(t);for(let n=0;n<9;n++)for(let i=0;i<9;i++){const s=this.cells[n][i];if(s.animKind==="drop"){s.tileGroup.position.y=Ot(s.baseY+.58,s.baseY,e);const r=Ot(.78,1,e);s.tileGroup.scale.set(r,r,r),t>=1&&(s.animKind="none")}else if(s.animKind==="clear")if(t>=1)s.tileGroup.visible=!1,s.tileGroup.scale.set(1,1,1),s.tileGroup.position.y=s.baseY,s.animKind="none";else{const r=Ot(1,.05,e);s.tileGroup.position.y=Ot(s.baseY,s.baseY+.35,e),s.tileGroup.scale.set(r,r,r)}else s.tileGroup.position.y=s.baseY,s.tileGroup.scale.set(1,1,1)}}update(t){var e;if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.conflictKeys.size>0){const n=.55+.45*Math.sin(this.clockSec*5.2);for(const i of this.conflictKeys){const[s,r]=i.split(","),a=(e=this.cells[Number(s)])==null?void 0:e[Number(r)];a&&a.conflictFrame.visible&&(a.conflictMat.emissiveIntensity=n,a.tileMat.emissiveIntensity=.35+.4*n)}}if(this.solved&&this.animDuration===0)for(let n=0;n<9;n++)for(let i=0;i<9;i++){const s=this.cells[n][i];if(!s.isGiven&&s.value!==0){const r=Math.sin(this.clockSec*3.4-(n+i)*.45)*.035;s.tileGroup.position.y=s.baseY+Math.max(0,r)}}}dispose(){var t,e,n,i;vt(this.root),this.root.clear(),(t=this.givenTileGeom)==null||t.dispose(),(e=this.playerTileGeom)==null||e.dispose(),(n=this.digitPlaneGeom)==null||n.dispose(),(i=this.conflictRingGeom)==null||i.dispose(),this.givenTileGeom=null,this.playerTileGeom=null,this.digitPlaneGeom=null,this.conflictRingGeom=null,Ae(this.digitMaterials),this.cells=[]}}Pe("sudoku",()=>new Q_);const tv={1:"#1d4ed8",2:"#15803d",3:"#dc2626",4:"#1e3a8a",5:"#7f1d1d",6:"#0f766e",7:"#111827",8:"#4b5563"},Do=.14,qc=-.06,ev=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,1,1],[-1,1,1],[1,-1,1],[-1,-1,1],[1,1,-1],[-1,1,-1],[1,-1,-1],[-1,-1,-1]];function Zc(o){return`${o.rows||8}x${o.cols||8}|m:${o.mine_count??0}`}function Oi(o,t){return`${o},${t}`}class nv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"dynamicGroup",new at);M(this,"cells",[]);M(this,"blastRing",null);M(this,"blastMat",null);M(this,"rows",0);M(this,"cols",0);M(this,"boardSignature","");M(this,"solved",!1);M(this,"failed",!1);M(this,"hitMinePos",null);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"coverGeom",null);M(this,"digitPlaneGeom",null);M(this,"poleGeom",null);M(this,"flagBaseGeom",null);M(this,"pennantGeom",null);M(this,"mineSphereGeom",null);M(this,"mineSpikeGeom",null);M(this,"poleMat",null);M(this,"pennantMat",null);M(this,"mineBodyMat",null);M(this,"mineHitMat",null);M(this,"clueMaterials",new Map)}init(t,e){const n=e.state,i=Math.max(8,n.rows||8,n.cols||8);Ee(t,{backgroundHex:725536,keyPosition:[i*.9,i*1.4,i*1],shadowExtent:i*.78}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dynamicGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(6,e.rows||8,e.cols||8);return{position:[0,n*1.18,n*.94],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}initSharedAssets(){this.coverGeom=rt(.88,.24,.88,.05,2),this.coverGeom.userData.shared=!0,this.digitPlaneGeom=new fe(.76,.76),this.digitPlaneGeom.userData.shared=!0,this.poleGeom=new de(.025,.03,.46,10),this.poleGeom.userData.shared=!0,this.flagBaseGeom=new de(.11,.14,.04,14),this.flagBaseGeom.userData.shared=!0;const t=new Os;t.moveTo(0,.12),t.lineTo(.28,.02),t.lineTo(0,-.09),t.closePath(),this.pennantGeom=new ps(t,{depth:.024,bevelEnabled:!1}),this.pennantGeom.translate(0,0,-.012),this.pennantGeom.userData.shared=!0,this.mineSphereGeom=new He(.23,18,14),this.mineSphereGeom.userData.shared=!0,this.mineSpikeGeom=new Ys(.045,.16,8),this.mineSpikeGeom.userData.shared=!0,this.poleMat=new k({color:14870768,metalness:.75,roughness:.25}),this.poleMat.userData.shared=!0,this.pennantMat=new k({color:15680580,emissive:10033947,emissiveIntensity:.35,roughness:.35}),this.pennantMat.userData.shared=!0,this.mineBodyMat=new k({color:1120295,metalness:.82,roughness:.18}),this.mineBodyMat.userData.shared=!0,this.mineHitMat=new k({color:8330525,emissive:15680580,emissiveIntensity:.95,metalness:.55,roughness:.22}),this.mineHitMat.userData.shared=!0;for(let e=1;e<=8;e++){const n=be(128,128,(s,r,a)=>{s.fillStyle=tv[e]??"#111827",s.font="800 88px ui-sans-serif, system-ui, -apple-system, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(String(e),r/2,a/2+4)}),i=new k({map:n,transparent:!0,roughness:.4,depthWrite:!1});i.userData.shared=!0,this.clueMaterials.set(`clue:${e}`,i)}}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}createMineMeshGroup(t){const e=new at,n=t?this.mineHitMat:this.mineBodyMat,i=new G(this.mineSphereGeom,n);i.castShadow=!0,e.add(i);const s=new N(0,1,0),r=new N;for(const[a,l,c]of ev){r.set(a,l,c).normalize();const h=new G(this.mineSpikeGeom,n);h.position.copy(r).multiplyScalar(.24),h.quaternion.setFromUnitVectors(s,r),e.add(h)}return e}setMineMaterial(t,e){const n=e?this.mineHitMat:this.mineBodyMat;for(const i of t.children)i instanceof G&&(i.material=n)}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.dynamicGroup),this.dynamicGroup.clear(),this.cells=[],this.blastRing=null,this.blastMat=null;const e=t.state;this.rows=Math.max(1,e.rows||8),this.cols=Math.max(1,e.cols||8),this.boardSignature=Zc(e);const n=rt(this.cols+.72,.38,this.rows+.72,.16,2),i=new k({color:988970,roughness:.82,metalness:.14}),s=new G(n,i);s.position.y=-.22,s.receiveShadow=!0,this.staticGroup.add(s);const r=rt(.92,.08,.92,.03,1),a=new k({color:14870768,roughness:.72}),l=new k({color:13819112,roughness:.72});for(let c=0;c<this.rows;c++){const h=[];for(let u=0;u<this.cols;u++){const[d,f]=this.gridToWorld(c,u),m=(c+u)%2===0,_=new G(r,m?a:l);_.position.set(d,-.02,f),_.receiveShadow=!0,this.staticGroup.add(_);const g=new G(this.digitPlaneGeom,this.clueMaterials.get("clue:1"));g.rotation.x=-Math.PI/2,g.position.set(d,.026,f),g.visible=!1,this.dynamicGroup.add(g);const p=m?3112271:2583363,w=new k({color:p,roughness:.56,metalness:.06}),x=new G(this.coverGeom,w);x.position.set(d,Do,f),x.castShadow=!0,x.receiveShadow=!0,this.dynamicGroup.add(x);const v=new at;v.position.set(d,Do+.12,f);const T=new G(this.flagBaseGeom,this.poleMat);T.position.y=.02,v.add(T);const E=new G(this.poleGeom,this.poleMat);E.position.y=.24,E.castShadow=!0,v.add(E);const y=new G(this.pennantGeom,this.pennantMat);y.position.set(.01,.35,0),y.castShadow=!0,v.add(y),v.visible=!1,this.dynamicGroup.add(v);const A=this.createMineMeshGroup(!1);A.position.set(d,.22,f),A.visible=!1,this.dynamicGroup.add(A),h.push({r:c,c:u,revealed:!1,flagged:!1,hasMine:!1,isHitMine:!1,coverMesh:x,coverMat:w,digitMesh:g,flagGroup:v,mineGroup:A,revealDelayNorm:0,animType:"none",baseCoverColor:p})}this.cells.push(h)}this.blastMat=new k({color:15680580,emissive:16347926,emissiveIntensity:1.1,transparent:!0,opacity:.85,roughness:.2}),this.blastRing=new G(new ue(.45,.045,10,32),this.blastMat),this.blastRing.rotation.x=Math.PI/2,this.blastRing.visible=!1,this.dynamicGroup.add(this.blastRing)}applySnapshot(t,e){var f,m;const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!(i.failed||n.hit_mine!==null),this.hitMinePos=n.hit_mine??null;const a=Zc(n)!==this.boardSignature||this.cells.length!==n.rows;a&&this.rebuildBoard(t);const l=n.visible??[],c=new Set((n.flags??[]).map(([_,g])=>Oi(_,g))),h=new Set;if(Array.isArray(n.mines))for(const[_,g]of n.mines)h.add(Oi(_,g));n.hit_mine&&h.add(Oi(n.hit_mine[0],n.hit_mine[1]));let u=a||e<=0;if(!u)for(let _=0;_<this.rows;_++){for(let g=0;g<this.cols;g++){const p=((f=l[_])==null?void 0:f[g])??null;if(this.cells[_][g].revealed&&p===null){u=!0;break}}if(u)break}const d=new Map;if(s.type==="reveal"&&Array.isArray(s.cells)){const _=s.cells,g=Math.max(1,_.length);_.forEach((p,w)=>{typeof p=="object"&&p!==null&&"r"in p&&"c"in p&&d.set(Oi(p.r,p.c),w/g)})}else if(s.type==="explode"&&Array.isArray(s.revealed)){const _=Math.max(1,s.revealed.length);s.revealed.forEach((g,p)=>{d.set(Oi(g.r,g.c),p/_)})}for(let _=0;_<this.rows;_++)for(let g=0;g<this.cols;g++){const p=this.cells[_][g],w=Oi(_,g),x=((m=l[_])==null?void 0:m[g])??null,v=x!==null,T=!v&&c.has(w),E=h.has(w),y=n.hit_mine!==null&&n.hit_mine[0]===_&&n.hit_mine[1]===g,A=p.revealed,b=p.flagged;p.revealed=v,p.flagged=T,p.hasMine=E,p.isHitMine=y,v&&x>=1&&x<=8?(p.digitMesh.material=this.clueMaterials.get(`clue:${x}`),p.digitMesh.visible=!0):p.digitMesh.visible=!1,E?(this.setMineMaterial(p.mineGroup,y),p.mineGroup.visible=!0,p.mineGroup.position.y=y?.25:.34):p.mineGroup.visible=!1,y?p.coverMesh.visible=!1:E&&!v?(p.coverMesh.visible=!0,p.coverMat.transparent=!0,p.coverMat.opacity=.36,p.coverMat.color.setHex(4674921),p.coverMat.emissive.setHex(15680580),p.coverMat.emissiveIntensity=.18):(p.coverMat.transparent=!1,p.coverMat.opacity=1,p.coverMat.color.setHex(this.solved&&!v?1096065:p.baseCoverColor),p.coverMat.emissive.setHex(0),p.coverMat.emissiveIntensity=0),!u&&!A&&v?(p.animType="reveal",p.revealDelayNorm=(d.get(w)??0)*.55):!u&&!b&&T?(p.animType="flag_in",p.revealDelayNorm=0):!u&&b&&!T?(p.animType="flag_out",p.revealDelayNorm=0):(p.animType="none",p.revealDelayNorm=0)}if(this.blastRing&&n.hit_mine){const[_,g]=this.gridToWorld(n.hit_mine[0],n.hit_mine[1]);this.blastRing.position.set(_,.08,g),this.blastRing.visible=!0}else this.blastRing&&(this.blastRing.visible=!1);this.animElapsed=0,this.animDuration=!u&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){for(let e=0;e<this.rows;e++)for(let n=0;n<this.cols;n++){const i=this.cells[e][n];if(i.isHitMine){i.coverMesh.visible=!1,i.flagGroup.visible=!1;continue}if(i.animType==="reveal"){const s=ze((t-i.revealDelayNorm)/(1-i.revealDelayNorm+1e-4),0,1),r=ye(s);if(s>=1)i.coverMesh.visible=!1,i.coverMesh.scale.set(1,1,1),i.coverMesh.position.y=qc,i.animType="none";else{i.coverMesh.visible=!0,i.coverMesh.position.y=Ot(Do,qc,r);const a=Ot(1,.1,r),l=Ot(1,.72,r);i.coverMesh.scale.set(l,a,l)}}else i.coverMesh.visible=!i.revealed,i.coverMesh.position.y=Do,i.coverMesh.scale.set(1,1,1);if(i.animType==="flag_in"){const s=ye(t);i.flagGroup.visible=!0;const r=Ot(.1,1,s);i.flagGroup.scale.set(r,r,r),t>=1&&(i.animType="none")}else if(i.animType==="flag_out")if(t>=1)i.flagGroup.visible=!1,i.flagGroup.scale.set(1,1,1),i.animType="none";else{const s=Ot(1,.05,ye(t));i.flagGroup.visible=!0,i.flagGroup.scale.set(s,s,s)}else i.flagGroup.visible=i.flagged,i.flagGroup.scale.set(1,1,1)}}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.failed&&this.hitMinePos&&this.blastRing&&this.blastMat){const e=this.clockSec*1.6%1,n=.65+e*1.45;this.blastRing.visible=!0,this.blastRing.scale.set(n,n,1),this.blastMat.opacity=(1-e)*.9,this.mineHitMat&&(this.mineHitMat.emissiveIntensity=.65+.55*Math.sin(this.clockSec*7))}}dispose(){var t,e,n,i,s,r,a,l,c,h,u;vt(this.root),this.root.clear(),(t=this.coverGeom)==null||t.dispose(),(e=this.digitPlaneGeom)==null||e.dispose(),(n=this.poleGeom)==null||n.dispose(),(i=this.flagBaseGeom)==null||i.dispose(),(s=this.pennantGeom)==null||s.dispose(),(r=this.mineSphereGeom)==null||r.dispose(),(a=this.mineSpikeGeom)==null||a.dispose(),(l=this.poleMat)==null||l.dispose(),(c=this.pennantMat)==null||c.dispose(),(h=this.mineBodyMat)==null||h.dispose(),(u=this.mineHitMat)==null||u.dispose(),this.coverGeom=null,this.digitPlaneGeom=null,this.poleGeom=null,this.flagBaseGeom=null,this.pennantGeom=null,this.mineSphereGeom=null,this.mineSpikeGeom=null,this.poleMat=null,this.pennantMat=null,this.mineBodyMat=null,this.mineHitMat=null,this.blastRing=null,this.blastMat=null,Ae(this.clueMaterials),this.cells=[]}}Pe("minesweeper",()=>new nv);const iv=1.18,$n=-3.05,Kr=-1.25,jc=.9,Kc=.028,Jc=1.28;function Qc(o){var t;return`r:${o.max_rank||13}|cols:${((t=o.columns)==null?void 0:t.length)??8}`}function zi(o){return(o-3.5)*iv}function sv(o){const t=o.slice(-1).toUpperCase();return{rank:o.slice(0,-1).toUpperCase(),suit:{S:"♠",H:"♥",C:"♣",D:"♦"}[t]??t,isRed:t==="H"||t==="D"}}class ov{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"cardsGroup",new at);M(this,"cards",new Map);M(this,"foundationFrames",[]);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"cardBodyGeom",null);M(this,"cardFaceGeom",null);M(this,"cardSideMat",null);M(this,"cardFaceMaterials",new Map);M(this,"labelMaterials",new Map)}init(t,e){Ee(t,{backgroundHex:725536,keyPosition:[9,17,12],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cardsGroup),this.cardBodyGeom=rt(jc,Kc,Jc,.045,2),this.cardBodyGeom.userData.shared=!0,this.cardFaceGeom=new fe(jc-.04,Jc-.04),this.cardFaceGeom.userData.shared=!0,this.cardSideMat=new k({color:15857145,roughness:.36,metalness:.04}),this.cardSideMat.userData.shared=!0,this.buildTable(),this.boardSignature=Qc(e.state),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,11.4,8.8],target:[0,0,.3],fov:42,maxPolarAngle:Math.PI*.46}}getSlotLabelMaterial(t,e){const n=`${t}:${e}`,i=this.labelMaterials.get(n);if(i)return i;const s=be(128,128,(a,l,c)=>{a.fillStyle=e,a.font="700 44px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2)}),r=new k({map:s,transparent:!0,roughness:.5,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(n,r),r}getCardFaceMaterial(t){const e=this.cardFaceMaterials.get(t);if(e)return e;const{rank:n,suit:i,isRed:s}=sv(t),r=s?"#dc2626":"#0f172a",a=be(160,224,(c,h,u)=>{c.fillStyle="#f8fafc",c.fillRect(0,0,h,u),c.strokeStyle="#cbd5e1",c.lineWidth=4,c.strokeRect(4,4,h-8,u-8),c.fillStyle=r,c.font="800 32px ui-sans-serif, system-ui, -apple-system, sans-serif",c.textAlign="left",c.textBaseline="top",c.fillText(`${n}`,12,10),c.textAlign="right",c.fillText(`${i}`,h-12,8),c.font="700 72px ui-sans-serif, system-ui, -apple-system, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(i,h/2,u/2+8),c.font="700 24px ui-sans-serif, system-ui, -apple-system, sans-serif",c.textAlign="right",c.textBaseline="bottom",c.fillText(`${n}${i}`,h-12,u-10)}),l=new k({map:a,roughness:.3,metalness:.04});return l.userData.shared=!0,this.cardFaceMaterials.set(t,l),l}buildTable(){vt(this.staticGroup),this.staticGroup.clear(),this.foundationFrames=[];const t=rt(11.4,.44,10.2,.24,3),e=new k({color:4858384,roughness:.46,metalness:.08}),n=new G(t,e);n.position.set(0,-.2,.35),n.receiveShadow=!0,this.staticGroup.add(n);const i=rt(10.5,.14,9.3,.14,2),s=new k({color:1003826,roughness:.92,metalness:.02}),r=new G(i,s);r.position.set(0,.01,.35),r.receiveShadow=!0,this.staticGroup.add(r);const a=rt(.98,.04,1.36,.06,2),l=new fe(.65,.65),c=new k({color:1976635,roughness:.5,metalness:.35}),h=new k({color:9741240,roughness:.3,metalness:.65}),u=rt(1.04,.03,1.42,.06,2);for(let m=0;m<4;m++){const _=zi(m),g=new G(u,h);g.position.set(_,.085,$n),this.staticGroup.add(g);const p=new G(a,c);p.position.set(_,.095,$n),p.receiveShadow=!0,this.staticGroup.add(p);const w=new G(l,this.getSlotLabelMaterial(`F${m}`,"#cbd5e1"));w.rotation.x=-Math.PI/2,w.position.set(_,.118,$n),this.staticGroup.add(w)}const d=new k({color:413243,roughness:.65,metalness:.15});for(let m=0;m<4;m++){const _=zi(4+m),g=new k({color:16096779,emissive:14251782,emissiveIntensity:.15,roughness:.26,metalness:.72});this.foundationFrames.push(g);const p=new G(u,g);p.position.set(_,.085,$n),this.staticGroup.add(p);const w=new G(a,d);w.position.set(_,.095,$n),w.receiveShadow=!0,this.staticGroup.add(w);const x=new G(l,this.getSlotLabelMaterial(`H${m}`,"#fde68a"));x.rotation.x=-Math.PI/2,x.position.set(_,.118,$n),this.staticGroup.add(x)}const f=new k({color:671014,roughness:.85});for(let m=0;m<8;m++){const _=zi(m),g=new G(a,f);g.position.set(_,.075,Kr),g.receiveShadow=!0,this.staticGroup.add(g);const p=new G(l,this.getSlotLabelMaterial(`C${m}`,"#6ee7b7"));p.rotation.x=-Math.PI/2,p.position.set(_,.098,Kr),this.staticGroup.add(p)}}getOrCreateCard(t,e){const n=this.cards.get(t);if(n)return n;const i=new at,s=new G(this.cardBodyGeom,this.cardSideMat);s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=new G(this.cardFaceGeom,this.getCardFaceMaterial(t));r.rotation.x=-Math.PI/2,r.position.y=Kc*.5+.002,i.add(r),i.position.set(e.x,e.y,e.z),this.cardsGroup.add(i);const a={code:t,group:i,fromPos:new N(e.x,e.y,e.z),toPos:new N(e.x,e.y,e.z),arcHeight:0};return this.cards.set(t,a),a}computeTargetPoses(t,e){const n=new Map,i=Array.isArray(e.cards)?e.cards:[],s=new Map;return i.forEach((r,a)=>s.set(r,a+1)),(t.freecells??[]).forEach((r,a)=>{r&&n.set(r,{x:zi(a),y:.132,z:$n,arcOrder:s.get(r)??0})}),(t.foundations??[]).forEach((r,a)=>{(r??[]).forEach((l,c)=>{n.set(l,{x:zi(4+a),y:.132+c*.012,z:$n,arcOrder:s.get(l)??0})})}),(t.columns??[]).forEach((r,a)=>{const l=(r==null?void 0:r.length)??0,c=Math.min(.45,5.1/Math.max(1,l));(r??[]).forEach((h,u)=>{n.set(h,{x:zi(a),y:.115+u*.036,z:Kr+u*c,arcOrder:s.get(h)??0})})}),n}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const r=Qc(n),a=r!==this.boardSignature;this.boardSignature=r;const l=this.computeTargetPoses(n,s);let c=a||this.cards.size===0;if(!c){for(const u of this.cards.keys())if(!l.has(u)){c=!0;break}}if(!c){for(const u of l.keys())if(!this.cards.has(u)){c=!0;break}}for(const[u,d]of Array.from(this.cards.entries()))l.has(u)||(this.cardsGroup.remove(d.group),vt(d.group),this.cards.delete(u));const h=c||e<=0;for(const[u,d]of l.entries()){const f=this.getOrCreateCard(u,d);if(h)f.fromPos.set(d.x,d.y,d.z),f.toPos.set(d.x,d.y,d.z),f.arcHeight=0,f.group.position.copy(f.toPos);else{f.fromPos.copy(f.group.position),f.toPos.set(d.x,d.y,d.z);const m=f.fromPos.distanceTo(f.toPos);f.arcHeight=m>.05?d.arcOrder>0?.72+(d.arcOrder-1)*.08:.35:0}}this.animElapsed=0,this.animDuration=h?0:Math.max(.08,e/1e3),this.animDuration===0&&this.syncCards(1)}syncCards(t){const e=qs(t),n=Math.sin(t*Math.PI);for(const i of this.cards.values()){const s=Ot(i.fromPos.x,i.toPos.x,e),r=Ot(i.fromPos.z,i.toPos.z,e),a=Ot(i.fromPos.y,i.toPos.y,e)+n*i.arcHeight;i.group.position.set(s,a,r)}}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncCards(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));for(const e of this.foundationFrames)e.emissiveIntensity=this.solved?.45+.35*Math.sin(this.clockSec*4):.15}dispose(){var t,e,n;vt(this.root),this.root.clear(),(t=this.cardBodyGeom)==null||t.dispose(),(e=this.cardFaceGeom)==null||e.dispose(),(n=this.cardSideMat)==null||n.dispose(),this.cardBodyGeom=null,this.cardFaceGeom=null,this.cardSideMat=null,Ae(this.cardFaceMaterials),Ae(this.labelMaterials),this.cards.clear(),this.foundationFrames=[]}}Pe("freecell",()=>new ov);const Jr=.06;function th(o){const t=[...o.pieces??[]].sort((e,n)=>e.id.localeCompare(n.id)).map(e=>`${e.id}:${e.h}x${e.w}:${e.kind}`).join(";");return`${o.rows||5}x${o.cols||4}|${t}`}function Go(o,t,e,n,i,s){const r=t+(n-1)*.5-(s-1)*.5,a=o+(e-1)*.5-(i-1)*.5;return[r,a]}function rv(o){switch(o){case"caocao":return{color:10033947,trimColor:16096779,height:.54,textColor:"#fef08a"};case"vertical":return{color:7158554,trimColor:4531214,height:.42,textColor:"#fef3c7"};case"horizontal":return{color:11561004,trimColor:7881761,height:.42,textColor:"#fffbeb"};case"soldier":default:return{color:14262105,trimColor:9592360,height:.38,textColor:"#271406"}}}class av{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"blocksGroup",new at);M(this,"blocks",new Map);M(this,"exitThresholdMat",null);M(this,"rows",5);M(this,"cols",4);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"labelMaterials",new Map)}init(t,e){Ee(t,{backgroundHex:725536,keyPosition:[6,12,8],shadowExtent:6}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.blocksGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,7.6,5.4],target:[0,0,.15],fov:40,maxPolarAngle:Math.PI*.47}}getIdBadgeMaterial(t,e){const n=`${t}:${e}`,i=this.labelMaterials.get(n);if(i)return i;const s=be(128,128,(a,l,c)=>{a.fillStyle=e,a.font=t.length>1?"800 54px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2+2)}),r=new k({map:s,transparent:!0,roughness:.35,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(n,r),r}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.blocksGroup),this.blocksGroup.clear(),this.blocks.clear(),this.exitThresholdMat=null;const e=t.state;this.rows=e.rows||5,this.cols=e.cols||4,this.boardSignature=th(e);const n=rt(this.cols+.16,.16,this.rows+.16,.06,2),i=new k({color:2495500,roughness:.72,metalness:.06}),s=new G(n,i);s.position.y=-.02,s.receiveShadow=!0,this.staticGroup.add(s);const r=rt(.92,.02,.92,.03,1),a=new k({color:3349265,roughness:.78}),l=new k({color:2889486,roughness:.78});for(let x=0;x<this.rows;x++)for(let v=0;v<this.cols;v++){const[T,E]=Go(x,v,1,1,this.rows,this.cols),y=new G(r,(x+v)%2===0?a:l);y.position.set(T,Jr-.005,E),y.receiveShadow=!0,this.staticGroup.add(y)}const c=new k({color:6038052,roughness:.44,metalness:.08}),h=.48,u=.34,d=this.cols*.5,f=this.rows*.5,m=new G(rt(this.cols+u*2,h,u,.05,2),c);m.position.set(0,h*.5-.06,-(f+u*.5)),m.castShadow=!0,m.receiveShadow=!0,this.staticGroup.add(m);const _=rt(u,h,this.rows+u*2,.05,2);for(const x of[-1,1]){const v=new G(_,c);v.position.set(x*(d+u*.5),h*.5-.06,0),v.castShadow=!0,v.receiveShadow=!0,this.staticGroup.add(v)}const g=1+u,p=rt(g,h,u,.05,2);for(const x of[-1,1]){const v=new G(p,c);v.position.set(x*(1+g*.5),h*.5-.06,f+u*.5),v.castShadow=!0,v.receiveShadow=!0,this.staticGroup.add(v)}this.exitThresholdMat=new k({color:16096779,emissive:16096779,emissiveIntensity:.72,roughness:.25,metalness:.4});const w=new G(rt(1.94,.05,.3,.02,1),this.exitThresholdMat);w.position.set(0,Jr-.015,f+.16),this.staticGroup.add(w);for(const x of e.pieces??[]){const v=rv(x.kind),T=x.w-.08,E=x.h-.08,y=v.height,A=new at,b=rt(T,y,E,.06,2),S=new k({color:v.color,roughness:.36,metalness:x.kind==="caocao"?.16:.06}),P=new G(b,S);P.castShadow=!0,P.receiveShadow=!0,A.add(P);const L=rt(T-.1,.035,E-.1,.03,1),U=new k({color:v.trimColor,roughness:x.kind==="caocao"?.24:.55,metalness:x.kind==="caocao"?.65:.08}),O=new G(L,U);O.position.y=y*.5+.005,A.add(O);const W=new fe(Math.min(T,E)*.68,Math.min(T,E)*.68),F=new G(W,this.getIdBadgeMaterial(x.id,v.textColor));F.rotation.x=-Math.PI/2,F.position.y=y*.5+.026,A.add(F);const[$,B]=Go(x.r,x.c,x.h,x.w,this.rows,this.cols),Z=Jr+y*.5;A.position.set($,Z,B),this.blocksGroup.add(A),this.blocks.set(x.id,{id:x.id,kind:x.kind,h:x.h,w:x.w,baseY:Z,group:A,fromX:$,fromZ:B,toX:$,toZ:B})}}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=th(n)!==this.boardSignature||this.blocks.size===0;a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle";for(const c of n.pieces??[]){const h=this.blocks.get(c.id);if(!h)continue;const[u,d]=Go(c.r,c.c,c.h,c.w,this.rows,this.cols);if(l)h.fromX=u,h.fromZ=d;else if(s.type==="slide"&&s.piece===c.id&&s.from){const[f,m]=Go(s.from[0],s.from[1],c.h,c.w,this.rows,this.cols);h.fromX=f,h.fromZ=m}else h.fromX=h.group.position.x,h.fromZ=h.group.position.z;h.toX=u,h.toZ=d}this.animElapsed=0,this.animDuration=l?0:Math.max(.05,e/1e3),this.animDuration===0&&this.syncBlocks(1)}syncBlocks(t){const e=ye(t);for(const n of this.blocks.values())n.group.position.x=Ot(n.fromX,n.toX,e),n.group.position.z=Ot(n.fromZ,n.toZ,e)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncBlocks(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.exitThresholdMat&&(this.solved?(this.exitThresholdMat.color.setHex(1096065),this.exitThresholdMat.emissive.setHex(3462041),this.exitThresholdMat.emissiveIntensity=.85+.4*Math.sin(this.clockSec*5)):(this.exitThresholdMat.color.setHex(16096779),this.exitThresholdMat.emissive.setHex(16096779),this.exitThresholdMat.emissiveIntensity=.55+.2*Math.sin(this.clockSec*2.5)));const e=this.blocks.get("C");e&&(e.group.position.y=this.solved?e.baseY+Math.abs(Math.sin(this.clockSec*4.5))*.1:e.baseY)}dispose(){vt(this.root),this.root.clear(),Ae(this.labelMaterials),this.blocks.clear(),this.exitThresholdMat=null}}Pe("klotski",()=>new av);const eh={LT1:15680580,LT2:3900150,MT:1096065,ST1:16096779,ST2:11032055,SQ:440020,PL:15485081},nh=.16,Qr=.055;function ih(o){const t=(o.target_xy??[]).map(([n,i])=>`${Number(n).toFixed(4)},${Number(i).toFixed(4)}`).join(";"),e=(o.required_pieces??[]).join(",");return`t:${t}|r:${e}`}function ta(o){if(!o||o.length===0)return{centerX:0,centerY:0,spanX:4,spanY:4};let t=1/0,e=-1/0,n=1/0,i=-1/0;for(const[s,r]of o)t=Math.min(t,s),e=Math.max(e,s),n=Math.min(n,r),i=Math.max(i,r);return{centerX:(t+e)*.5,centerY:(n+i)*.5,spanX:Math.max(1.5,e-t),spanY:Math.max(1.5,i-n)}}function sh(o){if(o.length===0)return[0,0];let t=0,e=0;for(const[n,i]of o)t+=n,e+=i;return[t/o.length,e/o.length]}class lv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"piecesGroup",new at);M(this,"pieces",new Map);M(this,"targetSilMat",null);M(this,"targetOutlineMat",null);M(this,"centerX",0);M(this,"centerY",0);M(this,"boardSignature","");M(this,"solved",!1);M(this,"failed",!1);M(this,"submitFailFlash",0);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"badgeGeom",null);M(this,"badgeMaterials",new Map)}init(t,e){const n=e.state,i=ta(n.target_xy??[]),s=Math.max(4,i.spanX,i.spanY);Ee(t,{backgroundHex:725536,keyPosition:[s*1.1,s*1.7,s*1.2],shadowExtent:Math.max(7,s*.9)}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.piecesGroup),this.badgeGeom=new fe(.62,.62),this.badgeGeom.userData.shared=!0,this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=ta(e.target_xy??[]),i=Math.max(4.2,n.spanX,n.spanY);return{position:[0,i*1.42,i*.86],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}getBadgeMaterial(t){const e=this.badgeMaterials.get(t);if(e)return e;const n=be(128,128,(s,r,a)=>{s.fillStyle="rgba(255, 255, 255, 0.94)",s.font="800 42px ui-sans-serif, system-ui, -apple-system, sans-serif",s.textAlign="center",s.textBaseline="middle",s.shadowColor="rgba(15, 23, 42, 0.75)",s.shadowBlur=6,s.fillText(t,r/2,a/2)}),i=new k({map:n,transparent:!0,roughness:.3,depthWrite:!1});return i.userData.shared=!0,this.badgeMaterials.set(t,i),i}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.piecesGroup),this.piecesGroup.clear(),this.pieces.clear(),this.targetSilMat=null,this.targetOutlineMat=null;const e=t.state;this.boardSignature=ih(e);const n=e.target_xy??[],i=ta(n);this.centerX=i.centerX,this.centerY=i.centerY;const s=i.spanX+2.8,r=i.spanY+2.8,a=rt(s,.24,r,.14,2),l=new k({color:1976635,roughness:.56,metalness:.34}),c=new G(a,l);c.position.y=-.12,c.receiveShadow=!0,this.staticGroup.add(c);const h=rt(s+.26,.16,r+.26,.16,2),u=new k({color:988970,roughness:.72,metalness:.24}),d=new G(h,u);if(d.position.y=-.18,d.receiveShadow=!0,this.staticGroup.add(d),n.length>=3){const f=new Os;n.forEach(([x,v],T)=>{const E=x-this.centerX,y=v-this.centerY;T===0?f.moveTo(E,y):f.lineTo(E,y)}),f.closePath();const m=new ps(f,{depth:.05,bevelEnabled:!1});this.targetSilMat=new k({color:988970,emissive:959977,emissiveIntensity:.28,roughness:.35,metalness:.15,transparent:!0,opacity:.78});const _=new G(m,this.targetSilMat);_.rotation.x=-Math.PI/2,_.position.y=.004,_.receiveShadow=!0,this.staticGroup.add(_);const g=n.map(([x,v])=>new N(x-this.centerX,Qr+.012,-(v-this.centerY))),p=new Le().setFromPoints(g);this.targetOutlineMat=new ds({color:3718648,transparent:!0,opacity:.92});const w=new fp(p,this.targetOutlineMat);this.staticGroup.add(w)}}buildPieceVisual(t,e){const n=t.vertices_xy??[],[i,s]=sh(n),r=i-this.centerX,a=-(s-this.centerY),l=Qr+.01+e*.005,c=new at,h=new Os;n.forEach(([x,v],T)=>{const E=x-i,y=v-s;T===0?h.moveTo(E,y):h.lineTo(E,y)}),n.length>=3&&h.closePath();const u=new ps(h,{depth:nh,bevelEnabled:!0,bevelThickness:.02,bevelSize:.018,bevelSegments:2});u.computeVertexNormals();const d=eh[t.id]??9741240,f=new gn({color:d,roughness:.14,metalness:.06,clearcoat:.72,clearcoatRoughness:.12,transparent:!0,opacity:.92}),m=new G(u,f);m.rotation.x=-Math.PI/2,m.castShadow=!0,m.receiveShadow=!0,c.add(m);const _=new Ml(u,24),g=new ds({color:16317180,transparent:!0,opacity:.55}),p=new rr(_,g);p.rotation.x=-Math.PI/2,c.add(p);const w=new G(this.badgeGeom,this.getBadgeMaterial(t.id));return w.rotation.x=-Math.PI/2,w.position.y=nh+.024,c.add(w),c.position.set(r,l,a),this.piecesGroup.add(c),{id:t.id,poseSig:`${t.angle}|${t.flipped}|${n.map(x=>x.map(v=>v.toFixed(3)).join(",")).join(";")}`,group:c,bodyMat:f,outlineMat:g,fromPos:new N(r,l,a),toPos:new N(r,l,a),isNewDrop:!1}}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed,s.type==="submit_fail"&&e>0&&(this.submitFailFlash=1);const a=ih(n)!==this.boardSignature;a&&this.rebuildBoard(t);const l=n.placed??[],c=new Set(l.map(d=>d.id));for(const[d,f]of Array.from(this.pieces.entries()))c.has(d)||(this.piecesGroup.remove(f.group),vt(f.group),this.pieces.delete(d));const h=new Set(Array.isArray(s.pieces)?s.pieces:[]),u=a||e<=0;l.forEach((d,f)=>{const m=d.vertices_xy??[];if(m.length<3)return;const[_,g]=sh(m),p=_-this.centerX,w=-(g-this.centerY),x=Qr+.01+f*.005,v=`${d.angle}|${d.flipped}|${m.map(y=>y.map(A=>A.toFixed(3)).join(",")).join(";")}`;let T=this.pieces.get(d.id),E=!1;(!T||T.poseSig!==v)&&(T&&(this.piecesGroup.remove(T.group),vt(T.group),this.pieces.delete(d.id)),T=this.buildPieceVisual(d,f),this.pieces.set(d.id,T),E=!0),u?(T.fromPos.set(p,x,w),T.toPos.set(p,x,w),T.isNewDrop=!1,T.group.position.set(p,x,w)):E||h.has(d.id)?(T.fromPos.set(p,x+.65,w),T.toPos.set(p,x,w),T.isNewDrop=!0,T.group.position.copy(T.fromPos)):(T.fromPos.copy(T.group.position),T.toPos.set(p,x,w),T.isNewDrop=!1),d.overlaps?(T.outlineMat.color.setHex(15680580),T.outlineMat.opacity=1,T.bodyMat.emissive.setHex(10033947),T.bodyMat.emissiveIntensity=.45):d.out_of_bounds?(T.outlineMat.color.setHex(16096779),T.outlineMat.opacity=.95,T.bodyMat.emissive.setHex(9584654),T.bodyMat.emissiveIntensity=.35):(T.outlineMat.color.setHex(16317180),T.outlineMat.opacity=.55,T.bodyMat.emissive.setHex(this.solved?eh[d.id]??1096065:0),T.bodyMat.emissiveIntensity=this.solved?.25:0)}),this.animElapsed=0,this.animDuration=u?0:Math.max(.06,e/1e3),this.animDuration===0&&this.syncPieces(1)}syncPieces(t){const e=ye(t);for(const n of this.pieces.values())if(n.group.position.set(Ot(n.fromPos.x,n.toPos.x,e),Ot(n.fromPos.y,n.toPos.y,e),Ot(n.fromPos.z,n.toPos.z,e)),n.isNewDrop){const i=Ot(.85,1,e);n.group.scale.set(i,i,i)}else n.group.scale.set(1,1,1)}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncPieces(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.submitFailFlash>0&&(this.submitFailFlash=Math.max(0,this.submitFailFlash-t*1.8)),this.targetSilMat&&this.targetOutlineMat)if(this.solved){const e=.55+.4*Math.sin(this.clockSec*4.2);this.targetSilMat.emissive.setHex(16498468),this.targetSilMat.emissiveIntensity=e*.7,this.targetOutlineMat.color.setHex(16638023)}else this.submitFailFlash>0||this.failed?(this.targetSilMat.emissive.setHex(15680580),this.targetSilMat.emissiveIntensity=this.failed?.45:.28+.5*this.submitFailFlash,this.targetOutlineMat.color.setHex(16281969)):(this.targetSilMat.emissive.setHex(959977),this.targetSilMat.emissiveIntensity=.24+.1*Math.sin(this.clockSec*2.2),this.targetOutlineMat.color.setHex(3718648))}dispose(){var t;vt(this.root),this.root.clear(),(t=this.badgeGeom)==null||t.dispose(),this.badgeGeom=null,Ae(this.badgeMaterials),this.pieces.clear(),this.targetSilMat=null,this.targetOutlineMat=null}}Pe("tangram",()=>new lv);const oh=[3718648,3462041,10980346,16020150,16436245,6333946,3003583,16486972,12616956,10741301],rh=["#7dd3fc","#6ee7b7","#c4b5fd","#f9a8d4","#fde047","#93c5fd","#5eead4","#fdba74","#d8b4fe","#bef264"],Hi=.28,Io=.56;function ah(o){return`${o.rows||5}x${o.cols||5}|a:${o.atom_count??0}|m:${o.max_rays??0}`}function cv(o){const t=Math.max(0,(o??1)-1);return oh[t%oh.length]}function hv(o){const t=Math.max(0,(o??1)-1);return rh[t%rh.length]}function lh(o,t){return o==="HIT"?15680580:o==="REFLECT"?16096779:cv(t)}class uv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"portsGroup",new at);M(this,"guessesGroup",new at);M(this,"secretGroup",new at);M(this,"raysGroup",new at);M(this,"portVisuals",new Map);M(this,"guessMeshes",new Map);M(this,"atomMeshes",[]);M(this,"laserPaths",[]);M(this,"rows",5);M(this,"cols",5);M(this,"boardSignature","");M(this,"prevRayCount",0);M(this,"prevRayPathKeys",new Set);M(this,"solved",!1);M(this,"failed",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"portHousingGeom",null);M(this,"portEmitterGeom",null);M(this,"portLabelPlaneGeom",null);M(this,"badgePlaneGeom",null);M(this,"guessOctGeom",null);M(this,"guessRingGeom",null);M(this,"submittedRingGeom",null);M(this,"atomCoreGeom",null);M(this,"atomHaloGeom",null);M(this,"unitCylinderGeom",null);M(this,"laserJointGeom",null);M(this,"photonGeom",null);M(this,"guessCoreMat",null);M(this,"guessRingMat",null);M(this,"submittedPassMat",null);M(this,"submittedFailMat",null);M(this,"atomCoreMat",null);M(this,"atomCoreSolvedMat",null);M(this,"atomHaloMat",null);M(this,"photonMat",null);M(this,"portLabelMaterials",new Map);M(this,"badgeMaterials",new Map);M(this,"laserMaterials",new Map)}init(t,e){const n=e.state,i=Math.max(5,n.rows||5,n.cols||5);Ee(t,{backgroundHex:462104,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.portsGroup),this.root.add(this.guessesGroup),this.root.add(this.secretGroup),this.root.add(this.raysGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(5,e.rows||5,e.cols||5);return{position:[0,n*1.24+.8,n*.98+.6],target:[0,.1,0],fov:42,maxPolarAngle:Math.PI*.47}}initSharedAssets(){this.portHousingGeom=rt(.46,.24,.34,.04,2),this.portHousingGeom.userData.shared=!0,this.portEmitterGeom=new de(.11,.13,.18,16),this.portEmitterGeom.userData.shared=!0,this.portLabelPlaneGeom=new fe(.56,.56),this.portLabelPlaneGeom.userData.shared=!0,this.badgePlaneGeom=new fe(.42,.42),this.badgePlaneGeom.userData.shared=!0,this.guessOctGeom=new lr(.2,0),this.guessOctGeom.userData.shared=!0,this.guessRingGeom=new ue(.28,.032,10,24),this.guessRingGeom.rotateX(Math.PI/2),this.guessRingGeom.userData.shared=!0,this.submittedRingGeom=new ue(.36,.036,10,28),this.submittedRingGeom.rotateX(Math.PI/2),this.submittedRingGeom.userData.shared=!0,this.atomCoreGeom=new He(.25,20,16),this.atomCoreGeom.userData.shared=!0,this.atomHaloGeom=new ue(.34,.024,10,28),this.atomHaloGeom.userData.shared=!0,this.unitCylinderGeom=new de(1,1,1,12),this.unitCylinderGeom.userData.shared=!0,this.laserJointGeom=new He(.055,12,10),this.laserJointGeom.userData.shared=!0,this.photonGeom=new He(.088,14,10),this.photonGeom.userData.shared=!0,this.guessCoreMat=new k({color:3718648,emissive:959977,emissiveIntensity:.72,roughness:.2,metalness:.3,transparent:!0,opacity:.88}),this.guessCoreMat.userData.shared=!0,this.guessRingMat=new k({color:8246268,emissive:3718648,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.8}),this.guessRingMat.userData.shared=!0,this.submittedPassMat=new k({color:1096065,emissive:3462041,emissiveIntensity:.85,roughness:.2,metalness:.35}),this.submittedPassMat.userData.shared=!0,this.submittedFailMat=new k({color:16347926,emissive:15680580,emissiveIntensity:.85,roughness:.25,metalness:.3}),this.submittedFailMat.userData.shared=!0,this.atomCoreMat=new k({color:9133302,emissive:1096065,emissiveIntensity:.9,roughness:.14,metalness:.35}),this.atomCoreMat.userData.shared=!0,this.atomCoreSolvedMat=new k({color:1096065,emissive:3462041,emissiveIntensity:1.05,roughness:.14,metalness:.35}),this.atomCoreSolvedMat.userData.shared=!0,this.atomHaloMat=new k({color:10980346,emissive:9133302,emissiveIntensity:.85,roughness:.2,transparent:!0,opacity:.85}),this.atomHaloMat.userData.shared=!0,this.photonMat=new k({color:16777215,emissive:16777215,emissiveIntensity:1.35,roughness:.1}),this.photonMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}portWorldInfo(t){const e=t[0],n=Number(t.slice(1)),i=this.cols/2,s=this.rows/2;if(e==="T"){const a=n-(this.cols-1)/2;return{wx:a,wz:-s-.22,lx:a,lz:-s-.66,rotY:0,nozzleX:a,nozzleZ:-s-.04}}if(e==="B"){const a=n-(this.cols-1)/2;return{wx:a,wz:s+.22,lx:a,lz:s+.66,rotY:0,nozzleX:a,nozzleZ:s+.04}}if(e==="L"){const a=n-(this.rows-1)/2;return{wx:-i-.22,wz:a,lx:-i-.66,lz:a,rotY:Math.PI/2,nozzleX:-i-.04,nozzleZ:a}}const r=n-(this.rows-1)/2;return{wx:i+.22,wz:r,lx:i+.66,lz:r,rotY:Math.PI/2,nozzleX:i+.04,nozzleZ:r}}getPortIdMaterial(t){const e=this.portLabelMaterials.get(t);if(e)return e;const n=be(96,96,(s,r,a)=>{s.fillStyle="#94a3b8",s.font="700 38px ui-monospace, SFMono-Regular, Menlo, monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(t,r/2,a/2)}),i=new k({map:n,transparent:!0,roughness:.4,depthWrite:!1});return i.userData.shared=!0,this.portLabelMaterials.set(t,i),i}getOutcomeBadgeMaterial(t,e,n){const i=`${t}|${e}|${n??""}`,s=this.badgeMaterials.get(i);if(s)return s;let r="#f8fafc",a="rgba(15, 23, 42, 0.9)",l="#64748b";e==="HIT"?(r="#fecaca",a="rgba(153, 27, 27, 0.92)",l="#f87171"):e==="REFLECT"?(r="#fef3c7",a="rgba(146, 64, 14, 0.92)",l="#fbbf24"):(r=hv(n),a="rgba(15, 23, 42, 0.92)",l=r);const c=be(128,128,(u,d,f)=>{u.beginPath(),u.arc(d/2,f/2,54,0,Math.PI*2),u.fillStyle=a,u.fill(),u.lineWidth=6,u.strokeStyle=l,u.stroke(),u.fillStyle=r,u.font=t.length>1?"800 54px ui-sans-serif, system-ui, sans-serif":"800 66px ui-sans-serif, system-ui, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText(t,d/2,f/2+2)}),h=new k({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.45,transparent:!0,roughness:.25,depthWrite:!1});return h.userData.shared=!0,this.badgeMaterials.set(i,h),h}getLaserMaterial(t){const e=`laser:${t}`,n=this.laserMaterials.get(e);if(n)return n;const i=new k({color:t,emissive:t,emissiveIntensity:1.05,roughness:.16,metalness:.2,transparent:!0,opacity:.94});return i.userData.shared=!0,this.laserMaterials.set(e,i),i}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.portsGroup),this.portsGroup.clear(),vt(this.guessesGroup),this.guessesGroup.clear(),vt(this.secretGroup),this.secretGroup.clear(),vt(this.raysGroup),this.raysGroup.clear(),this.portVisuals.clear(),this.guessMeshes.clear(),this.atomMeshes=[],this.laserPaths=[],this.prevRayPathKeys.clear();const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5),this.boardSignature=ah(e);const n=rt(this.cols+2.1,.26,this.rows+2.1,.2,2),i=new k({color:988970,roughness:.55,metalness:.42}),s=new G(n,i);s.position.y=-.15,s.receiveShadow=!0,this.staticGroup.add(s);const r=new k({color:6583435,roughness:.28,metalness:.82}),a=.14,l=.16,c=rt(this.cols+l*2,a,l,.03,1),h=rt(l,a,this.rows+l*2,.03,1);for(const v of[-1,1]){const T=new G(c,r);T.position.set(0,.04,v*(this.rows/2+l/2)),T.castShadow=!0,T.receiveShadow=!0,this.staticGroup.add(T);const E=new G(h,r);E.position.set(v*(this.cols/2+l/2),.04,0),E.castShadow=!0,E.receiveShadow=!0,this.staticGroup.add(E)}const u=rt(.92,.04,.92,.03,1),d=new k({color:1120295,roughness:.62,metalness:.2}),f=new k({color:725536,roughness:.62,metalness:.2});for(let v=0;v<this.rows;v++)for(let T=0;T<this.cols;T++){const[E,y]=this.gridToWorld(v,T),A=new G(u,(v+T)%2===0?d:f);A.position.set(E,0,y),A.receiveShadow=!0,this.staticGroup.add(A)}const m=rt(this.cols+.04,Io,this.rows+.04,.06,2),_=new gn({color:988970,roughness:.14,metalness:.1,transmission:.25,transparent:!0,opacity:.28,depthWrite:!1,clearcoat:.85,clearcoatRoughness:.12}),g=new G(m,_);g.position.y=Io*.5+.02,this.staticGroup.add(g);const p=new se(this.cols+.04,Io,this.rows+.04),w=new rr(new Ml(p),new ds({color:3718648,transparent:!0,opacity:.35}));p.dispose(),w.position.y=Io*.5+.02,this.staticGroup.add(w);const x=[];for(let v=0;v<this.cols;v++)x.push(`T${v}`);for(let v=0;v<this.cols;v++)x.push(`B${v}`);for(let v=0;v<this.rows;v++)x.push(`L${v}`);for(let v=0;v<this.rows;v++)x.push(`R${v}`);for(const v of x){const T=this.portWorldInfo(v),E=new k({color:3359061,roughness:.35,metalness:.72}),y=new G(this.portHousingGeom,E);y.position.set(T.wx,.12,T.wz),y.rotation.y=T.rotY,y.castShadow=!0,y.receiveShadow=!0,this.portsGroup.add(y);const A=new k({color:1976635,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.45}),b=new G(this.portEmitterGeom,A);b.position.set(T.wx,.24,T.wz),this.portsGroup.add(b);const S=new G(this.badgePlaneGeom,this.getOutcomeBadgeMaterial(".","IDLE",null));S.rotation.x=-Math.PI/2,S.position.set(T.wx,.34,T.wz),S.visible=!1,this.portsGroup.add(S);const P=new G(this.portLabelPlaneGeom,this.getPortIdMaterial(v));P.rotation.x=-Math.PI/2,P.position.set(T.lx,.01,T.lz),this.portsGroup.add(P),this.portVisuals.set(v,{port:v,housingMat:E,emitterMat:A,badgeMesh:S,worldX:T.wx,worldZ:T.wz})}}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed;const a=ah(n)!==this.boardSignature||this.portVisuals.size===0;a&&this.rebuildBoard(t);const l=n.rays??[],c=a||e<=0||l.length<this.prevRayCount||(i.total_steps??0)===0;this.prevRayCount=l.length;const h=n.ports??{};for(const[d,f]of this.portVisuals.entries()){const m=h[d];if(!m){f.housingMat.color.setHex(3359061),f.emitterMat.color.setHex(1976635),f.emitterMat.emissive.setHex(0),f.emitterMat.emissiveIntensity=0,f.badgeMesh.visible=!1;continue}const _=lh(m.outcome,m.detour_id);f.housingMat.color.setHex(4674921),f.emitterMat.color.setHex(_),f.emitterMat.emissive.setHex(_),f.emitterMat.emissiveIntensity=s.type==="fire"&&(s.port===d||s.exit_port===d)?1.25:.78,f.badgeMesh.material=this.getOutcomeBadgeMaterial(m.label,m.outcome,m.detour_id),f.badgeMesh.visible=!0}vt(this.guessesGroup),this.guessesGroup.clear(),this.guessMeshes.clear();for(const[d,f]of n.guesses??[]){const[m,_]=this.gridToWorld(d,f),g=new at;g.position.set(m,.25,_);const p=new G(this.guessOctGeom,this.guessCoreMat);p.castShadow=!0,g.add(p);const w=new G(this.guessRingGeom,this.guessRingMat);w.position.y=-.14,g.add(w),this.guessesGroup.add(g),this.guessMeshes.set(`${d},${f}`,g)}if(Array.isArray(n.submitted_atoms)){const d=this.solved?this.submittedPassMat:this.submittedFailMat;for(const[f,m]of n.submitted_atoms){const[_,g]=this.gridToWorld(f,m),p=new G(this.submittedRingGeom,d);p.position.set(_,.06,g),this.guessesGroup.add(p)}}if(vt(this.secretGroup),this.secretGroup.clear(),this.atomMeshes=[],Array.isArray(n.atoms)){const d=this.solved?this.atomCoreSolvedMat:this.atomCoreMat;for(const[f,m]of n.atoms){const[_,g]=this.gridToWorld(f,m),p=new at;p.position.set(_,.3,g);const w=new G(this.atomCoreGeom,d);w.castShadow=!0,p.add(w);const x=new G(this.atomHaloGeom,this.atomHaloMat);x.rotation.x=Math.PI/3,p.add(x);const v=new G(this.atomHaloGeom,this.atomHaloMat);v.rotation.x=-Math.PI/3,v.rotation.y=Math.PI/4,p.add(v),this.secretGroup.add(p),this.atomMeshes.push(p)}}vt(this.raysGroup),this.raysGroup.clear(),this.laserPaths=[];const u=new Set;Array.isArray(n.ray_paths)&&n.ray_paths.forEach((d,f)=>{u.add(d.port);const m=!c&&!this.prevRayPathKeys.has(d.port),_=this.buildLaserPathVisual(d,f,m);_&&(this.raysGroup.add(_.group),this.laserPaths.push(_))}),this.prevRayPathKeys=u,this.animElapsed=0,this.animDuration=!c&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}buildLaserPathVisual(t,e,n){const i=t.path??[];if(i.length===0)return null;const s=lh(t.result,t.detour_id),r=this.getLaserMaterial(s),a=new at,l=[];if(i.length===1){const f=this.portWorldInfo(t.port),m=new N(f.wx,Hi,f.wz),_=new N(f.nozzleX,Hi+.08,f.nozzleZ),g=new N(f.wx,Hi+.02,f.wz);l.push(m,_,g)}else i.forEach(([f,m],_)=>{const[g,p]=this.gridToWorld(f,m);if(_===0){const w=this.portWorldInfo(t.port);l.push(new N(w.wx,Hi,w.wz))}else if(_===i.length-1&&t.exit_port){const w=this.portWorldInfo(t.exit_port);l.push(new N(w.wx,Hi,w.wz))}else l.push(new N(g,Hi,p))});const c=[0];let h=0;for(let f=0;f<l.length-1;f++){const m=new G(this.unitCylinderGeom,r);nr(m,l[f],l[f+1],.042),a.add(m);const _=new G(this.laserJointGeom,r);_.position.copy(l[f]),a.add(_),h+=l[f].distanceTo(l[f+1]),c.push(h)}const u=new G(this.laserJointGeom,r);u.position.copy(l[l.length-1]),a.add(u);const d=new G(this.photonGeom,this.photonMat);return d.position.copy(l[0]),a.add(d),{group:a,points:l,cumLen:c,totalLen:Math.max(.01,h),photonMesh:d,speed:2.8,phaseOffset:e*.37,isNew:n}}samplePathPoint(t,e){const n=ze(e,0,1)*t.totalLen,{points:i,cumLen:s}=t;for(let r=0;r<i.length-1;r++)if(n<=s[r+1]+1e-6){const a=Math.max(1e-6,s[r+1]-s[r]),l=ze((n-s[r])/a,0,1);return new N().lerpVectors(i[r],i[r+1],l)}return i[i.length-1].clone()}syncAnimation(t){const e=ye(t);for(const n of this.laserPaths)if(n.isNew&&t<1){const i=Ot(.15,1,e);n.group.scale.set(i,1,i)}else n.group.scale.set(1,1,1)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));let e=0;for(const n of this.guessMeshes.values())n.position.y=.25+Math.sin(this.clockSec*2.6+e*.7)*.035,n.rotation.y=this.clockSec*1.1+e*.5,e++;this.atomMeshes.forEach((n,i)=>{n.rotation.y=this.clockSec*1.4+i;const s=1+.06*Math.sin(this.clockSec*4+i);n.scale.set(s,s,s)});for(const n of this.laserPaths){const i=(this.clockSec*n.speed/n.totalLen+n.phaseOffset)%1,s=this.samplePathPoint(n,i);n.photonMesh.position.copy(s)}if(this.failed)for(const n of this.portVisuals.values())n.badgeMesh.visible&&(n.emitterMat.emissiveIntensity=.65+.25*Math.sin(this.clockSec*5))}dispose(){var t,e,n,i,s,r,a,l,c,h,u,d,f,m,_,g,p,w,x,v;vt(this.root),this.root.clear(),(t=this.portHousingGeom)==null||t.dispose(),(e=this.portEmitterGeom)==null||e.dispose(),(n=this.portLabelPlaneGeom)==null||n.dispose(),(i=this.badgePlaneGeom)==null||i.dispose(),(s=this.guessOctGeom)==null||s.dispose(),(r=this.guessRingGeom)==null||r.dispose(),(a=this.submittedRingGeom)==null||a.dispose(),(l=this.atomCoreGeom)==null||l.dispose(),(c=this.atomHaloGeom)==null||c.dispose(),(h=this.unitCylinderGeom)==null||h.dispose(),(u=this.laserJointGeom)==null||u.dispose(),(d=this.photonGeom)==null||d.dispose(),(f=this.guessCoreMat)==null||f.dispose(),(m=this.guessRingMat)==null||m.dispose(),(_=this.submittedPassMat)==null||_.dispose(),(g=this.submittedFailMat)==null||g.dispose(),(p=this.atomCoreMat)==null||p.dispose(),(w=this.atomCoreSolvedMat)==null||w.dispose(),(x=this.atomHaloMat)==null||x.dispose(),(v=this.photonMat)==null||v.dispose(),this.portHousingGeom=null,this.portEmitterGeom=null,this.portLabelPlaneGeom=null,this.badgePlaneGeom=null,this.guessOctGeom=null,this.guessRingGeom=null,this.submittedRingGeom=null,this.atomCoreGeom=null,this.atomHaloGeom=null,this.unitCylinderGeom=null,this.laserJointGeom=null,this.photonGeom=null,this.guessCoreMat=null,this.guessRingMat=null,this.submittedPassMat=null,this.submittedFailMat=null,this.atomCoreMat=null,this.atomCoreSolvedMat=null,this.atomHaloMat=null,this.photonMat=null,Ae(this.portLabelMaterials),Ae(this.badgeMaterials),Ae(this.laserMaterials),this.portVisuals.clear(),this.guessMeshes.clear(),this.atomMeshes=[],this.laserPaths=[]}}Pe("blackbox",()=>new uv);const ch=[3718648,16020150,16436245,10980346,3003583,16486972,6333946,10741301],dv=.24,Lo=.16;function hh(o){const t=[...o.islands??[]].sort((e,n)=>e.r-n.r||e.c-n.c).map(e=>`${e.r},${e.c}:${e.target}`).join(";");return`${o.rows||7}x${o.cols||7}|${t}`}function uh(o,t,e,n){return`${o},${t}-${e},${n}`}class pv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"islandsGroup",new at);M(this,"bridgesGroup",new at);M(this,"waterMesh",null);M(this,"islandVisuals",new Map);M(this,"bridgeVisuals",new Map);M(this,"prevBridgeCounts",new Map);M(this,"rows",7);M(this,"cols",7);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"reefGeom",null);M(this,"islandGeom",null);M(this,"ringGeom",null);M(this,"digitDiscGeom",null);M(this,"unitBeamGeom",null);M(this,"unitCableGeom",null);M(this,"pierPostGeom",null);M(this,"reefMat",null);M(this,"steelCableMat",null);M(this,"digitMaterials",new Map)}init(t,e){const n=e.state,i=Math.max(7,n.rows||7,n.cols||7);Ee(t,{backgroundHex:463910,fogHex:463910,fogNear:28,fogFar:88,keyPosition:[i*.9,i*1.4,i*1],shadowExtent:i*.85}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.islandsGroup),this.root.add(this.bridgesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(6,e.rows||7,e.cols||7);return{position:[0,n*1.15+.8,n*.88+.6],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.reefGeom=new de(.41,.48,.18,22),this.reefGeom.userData.shared=!0,this.islandGeom=new de(.35,.4,.24,24),this.islandGeom.userData.shared=!0,this.ringGeom=new ue(.44,.026,10,28),this.ringGeom.rotateX(Math.PI/2),this.ringGeom.userData.shared=!0,this.digitDiscGeom=new fe(.54,.54),this.digitDiscGeom.userData.shared=!0,this.unitBeamGeom=new se(1,.075,.14),this.unitBeamGeom.userData.shared=!0,this.unitCableGeom=new de(1,1,1,10),this.unitCableGeom.userData.shared=!0,this.pierPostGeom=new de(.032,.038,.22,10),this.pierPostGeom.userData.shared=!0,this.reefMat=new k({color:3359061,roughness:.86,metalness:.08}),this.reefMat.userData.shared=!0,this.steelCableMat=new k({color:9741240,roughness:.28,metalness:.78}),this.steelCableMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}getDegreeDigitMaterial(t,e){const n=`${t}:${e}`,i=this.digitMaterials.get(n);if(i)return i;let s="rgba(241, 232, 212, 0.92)",r="#1e293b",a="#94a3b8",l=0,c=0;e==="solved"||e==="satisfied"?(s="rgba(6, 78, 59, 0.95)",r="#6ee7b7",a="#10b981",l=1096065,c=e==="solved"?.65:.48):e==="over"&&(s="rgba(127, 29, 29, 0.95)",r="#fecaca",a="#ef4444",l=15680580,c=.65);const h=be(128,128,(d,f,m)=>{d.beginPath(),d.arc(f/2,m/2,54,0,Math.PI*2),d.fillStyle=s,d.fill(),d.lineWidth=7,d.strokeStyle=a,d.stroke(),d.fillStyle=r,d.font="800 68px ui-sans-serif, system-ui, -apple-system, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(String(t),f/2,m/2+2)}),u=new k({map:h,emissive:l,emissiveMap:l?h:null,emissiveIntensity:c,transparent:!0,roughness:.3,depthWrite:!1});return u.userData.shared=!0,this.digitMaterials.set(n,u),u}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.islandsGroup),this.islandsGroup.clear(),vt(this.bridgesGroup),this.bridgesGroup.clear(),this.waterMesh=null,this.islandVisuals.clear(),this.bridgeVisuals.clear(),this.prevBridgeCounts.clear();const e=t.state;this.rows=Math.max(2,e.rows||7),this.cols=Math.max(2,e.cols||7),this.boardSignature=hh(e);const n=this.cols+1.8,i=this.rows+1.8,s=new G(rt(n+.36,.24,i+.36,.2,2),new k({color:400692,roughness:.85,metalness:.14}));s.position.y=-.22,s.receiveShadow=!0,this.staticGroup.add(s);const r=new gn({color:165063,emissive:805486,emissiveIntensity:.32,roughness:.16,metalness:.08,clearcoat:.85,clearcoatRoughness:.14,transparent:!0,opacity:.78});this.waterMesh=new G(rt(n,.12,i,.14,2),r),this.waterMesh.position.y=-.06,this.waterMesh.receiveShadow=!0,this.staticGroup.add(this.waterMesh);const a=new Qp(Math.max(this.rows,this.cols),Math.max(this.rows,this.cols),959977,481669);a.position.y=-.02;const l=a.material;l.transparent=!0,l.opacity=.22,this.staticGroup.add(a);for(const c of e.islands??[]){const[h,u]=this.gridToWorld(c.r,c.c),d=new at;d.position.set(h,0,u);const f=new G(this.reefGeom,this.reefMat);f.position.y=.02,f.receiveShadow=!0,d.add(f);const m=new k({color:14074789,roughness:.65,metalness:.05}),_=new G(this.islandGeom,m);_.position.y=.12,_.castShadow=!0,_.receiveShadow=!0,d.add(_);const g=new k({color:4674921,emissive:0,emissiveIntensity:0,roughness:.3,metalness:.35}),p=new G(this.ringGeom,g);p.position.y=.02,d.add(p);const w=new G(this.digitDiscGeom,this.getDegreeDigitMaterial(c.target,"normal"));w.rotation.x=-Math.PI/2,w.position.y=dv+.008,d.add(w),this.islandsGroup.add(d),this.islandVisuals.set(c.id,{id:c.id,r:c.r,c:c.c,target:c.target,badgeMesh:w,ringMat:g,islandBodyMat:m})}}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=hh(n)!==this.boardSignature||this.islandVisuals.size===0;a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle";for(const h of n.islands??[]){const u=this.islandVisuals.get(h.id);if(!u)continue;let d="normal";if(this.solved?d="solved":h.current>h.target?d="over":h.current===h.target&&(d="satisfied"),u.badgeMesh.material=this.getDegreeDigitMaterial(h.target,d),this.solved)u.ringMat.color.setHex(1096065),u.ringMat.emissive.setHex(3462041),u.ringMat.emissiveIntensity=.8,u.islandBodyMat.color.setHex(14870768);else if(h.current>h.target)u.ringMat.color.setHex(15680580),u.ringMat.emissive.setHex(15680580),u.ringMat.emissiveIntensity=.85,u.islandBodyMat.color.setHex(16557477);else if(h.current>0){const f=ch[h.component%ch.length];u.ringMat.color.setHex(f),u.ringMat.emissive.setHex(f),u.ringMat.emissiveIntensity=h.current===h.target?.62:.4,u.islandBodyMat.color.setHex(14074789)}else u.ringMat.color.setHex(4674921),u.ringMat.emissive.setHex(0),u.ringMat.emissiveIntensity=0,u.islandBodyMat.color.setHex(14074789)}vt(this.bridgesGroup),this.bridgesGroup.clear(),this.bridgeVisuals.clear();const c=new Map;for(const h of n.bridges??[]){const u=uh(h.r1,h.c1,h.r2,h.c2);c.set(u,h.count);const d=this.prevBridgeCounts.get(u)??0,f=!l&&h.count>d,m=this.createBridgeVisual(h,f);this.bridgesGroup.add(m.group),this.bridgeVisuals.set(u,m)}this.prevBridgeCounts=c,this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}createBridgeVisual(t,e){const[n,i]=this.gridToWorld(t.r1,t.c1),[s,r]=this.gridToWorld(t.r2,t.c2),a=t.r1===t.r2,l=Math.hypot(s-n,r-i),c=Math.max(.24,l-.56),h=new at;h.position.set((n+s)*.5,Lo,(i+r)*.5),a||(h.rotation.y=Math.PI/2);const u=new k({color:this.solved?1096065:e?3718648:12750428,emissive:this.solved?366185:e?165063:0,emissiveIntensity:this.solved?.35:e?.45:0,roughness:.42,metalness:.16}),d=t.count>=2?[-.13,.13]:[0];for(const f of d){const m=new G(this.unitBeamGeom,u);m.position.set(0,0,f),m.scale.set(c,1,1),m.castShadow=!0,m.receiveShadow=!0,h.add(m);const _=c*.44,g=new G(this.pierPostGeom,this.steelCableMat);g.position.set(-_,.06,f),h.add(g);const p=new G(this.pierPostGeom,this.steelCableMat);p.position.set(_,.06,f),h.add(p);const w=new G(this.unitCableGeom,this.steelCableMat);nr(w,new N(-_,.15,f),new N(_,.15,f),.02),h.add(w)}return{key:uh(t.r1,t.c1,t.r2,t.c2),group:h,count:t.count,isNew:e,beamMat:u}}syncAnimation(t){const e=ye(t);for(const n of this.bridgeVisuals.values())if(n.isNew&&t<1){const i=Ot(.08,1,e);n.group.scale.set(i,Ot(.5,1,e),1),n.group.position.y=Ot(Lo+.18,Lo,e)}else n.group.scale.set(1,1,1),n.group.position.y=Lo}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.waterMesh&&(this.waterMesh.position.y=-.06+Math.sin(this.clockSec*1.4)*.012),this.solved){const e=.25+.25*Math.sin(this.clockSec*3.8);for(const n of this.bridgeVisuals.values())n.beamMat.emissiveIntensity=e}}dispose(){var t,e,n,i,s,r,a,l,c;vt(this.root),this.root.clear(),(t=this.reefGeom)==null||t.dispose(),(e=this.islandGeom)==null||e.dispose(),(n=this.ringGeom)==null||n.dispose(),(i=this.digitDiscGeom)==null||i.dispose(),(s=this.unitBeamGeom)==null||s.dispose(),(r=this.unitCableGeom)==null||r.dispose(),(a=this.pierPostGeom)==null||a.dispose(),(l=this.reefMat)==null||l.dispose(),(c=this.steelCableMat)==null||c.dispose(),this.reefGeom=null,this.islandGeom=null,this.ringGeom=null,this.digitDiscGeom=null,this.unitBeamGeom=null,this.unitCableGeom=null,this.pierPostGeom=null,this.reefMat=null,this.steelCableMat=null,this.waterMesh=null,Ae(this.digitMaterials),this.islandVisuals.clear(),this.bridgeVisuals.clear()}}Pe("bridges",()=>new pv);const Vi=.06;function dh(o){const t=(o.clues??[]).map(e=>(e??[]).map(n=>n==null?".":String(n)).join("")).join("/");return`${o.rows||5}x${o.cols||5}|${t}`}function No(o,t){return`${o},${t}`}class fv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"cluesGroup",new at);M(this,"edgesGroup",new at);M(this,"verticesGroup",new at);M(this,"clueVisuals",[]);M(this,"hEdgeVisuals",[]);M(this,"vEdgeVisuals",[]);M(this,"vertexVisuals",[]);M(this,"rows",5);M(this,"cols",5);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"pillarGeom",null);M(this,"digitPlaneGeom",null);M(this,"edgeTubeGeom",null);M(this,"offBarGeom",null);M(this,"vertexGeom",null);M(this,"errRingGeom",null);M(this,"offMat",null);M(this,"errRingMat",null);M(this,"clueDigitMaterials",new Map)}init(t,e){const n=e.state,i=Math.max(5,n.rows||5,n.cols||5);Ee(t,{backgroundHex:593693,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.85}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.edgesGroup),this.root.add(this.verticesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(5,e.rows||5,e.cols||5);return{position:[0,n*1.18+.7,n*.84+.5],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.pillarGeom=rt(.66,.16,.66,.05,2),this.pillarGeom.userData.shared=!0,this.digitPlaneGeom=new fe(.54,.54),this.digitPlaneGeom.userData.shared=!0,this.edgeTubeGeom=new de(.055,.055,.88,12),this.edgeTubeGeom.userData.shared=!0,this.offBarGeom=new se(.24,.03,.045),this.offBarGeom.userData.shared=!0,this.vertexGeom=new He(.088,14,10),this.vertexGeom.userData.shared=!0,this.errRingGeom=new ue(.16,.024,8,20),this.errRingGeom.rotateX(Math.PI/2),this.errRingGeom.userData.shared=!0,this.offMat=new k({color:11817737,emissive:9584654,emissiveIntensity:.45,roughness:.38}),this.offMat.userData.shared=!0,this.errRingMat=new k({color:15680580,emissive:15680580,emissiveIntensity:1,roughness:.2}),this.errRingMat.userData.shared=!0}getClueDigitMaterial(t,e){const n=`${t}:${e}`,i=this.clueDigitMaterials.get(n);if(i)return i;let s="#e2e8f0",r=3718648,a=.2;e==="satisfied"?(s="#6ee7b7",r=1096065,a=.65):e==="invalid"&&(s="#fecaca",r=15680580,a=.85);const l=be(128,128,(h,u,d)=>{h.fillStyle=s,h.font="800 84px ui-sans-serif, system-ui, -apple-system, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(String(t),u/2,d/2+4)}),c=new k({map:l,emissive:r,emissiveMap:l,emissiveIntensity:a,transparent:!0,roughness:.25,depthWrite:!1});return c.userData.shared=!0,this.clueDigitMaterials.set(n,c),c}vertexWorldXZ(t,e){return[e-this.cols/2,t-this.rows/2]}cellWorldXZ(t,e){return[e+.5-this.cols/2,t+.5-this.rows/2]}rebuildBoard(t){var l;vt(this.staticGroup),this.staticGroup.clear(),vt(this.cluesGroup),this.cluesGroup.clear(),vt(this.edgesGroup),this.edgesGroup.clear(),vt(this.verticesGroup),this.verticesGroup.clear(),this.clueVisuals=[],this.hEdgeVisuals=[],this.vEdgeVisuals=[],this.vertexVisuals=[];const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5),this.boardSignature=dh(e);const n=new G(rt(this.cols+1.2,.26,this.rows+1.2,.14,2),new k({color:988970,roughness:.72,metalness:.24}));n.position.y=-.1,n.receiveShadow=!0,this.staticGroup.add(n);const i=rt(.92,.04,.92,.03,1),s=new k({color:1976635,roughness:.65}),r=new k({color:1515827,roughness:.65}),a=e.clues??[];for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.cellWorldXZ(c,h),f=new G(i,(c+h)%2===0?s:r);f.position.set(u,.03,d),f.receiveShadow=!0,this.staticGroup.add(f);const m=(l=a[c])==null?void 0:l[h];if(m!=null){const _=new k({color:3359061,emissive:988970,emissiveIntensity:.15,roughness:.28,metalness:.22}),g=new G(this.pillarGeom,_);g.position.set(u,Vi+.08,d),g.castShadow=!0,g.receiveShadow=!0,this.cluesGroup.add(g);const p=new G(this.digitPlaneGeom,this.getClueDigitMaterial(m,"normal"));p.rotation.x=-Math.PI/2,p.position.set(u,Vi+.165,d),this.cluesGroup.add(p),this.clueVisuals.push({r:c,c:h,clue:m,pillarMat:_,digitMesh:p})}}for(let c=0;c<=this.rows;c++){const h=[];for(let u=0;u<this.cols;u++){const d=u+.5-this.cols/2,f=c-this.rows/2;h.push(this.createEdgeVisual(`h:${c},${u}`,"h",d,f))}this.hEdgeVisuals.push(h)}for(let c=0;c<this.rows;c++){const h=[];for(let u=0;u<=this.cols;u++){const d=u-this.cols/2,f=c+.5-this.rows/2;h.push(this.createEdgeVisual(`v:${c},${u}`,"v",d,f))}this.vEdgeVisuals.push(h)}for(let c=0;c<=this.rows;c++){const h=[];for(let u=0;u<=this.cols;u++){const[d,f]=this.vertexWorldXZ(c,u),m=new k({color:4674921,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.65}),_=new G(this.vertexGeom,m);_.position.set(d,Vi+.06,f),_.castShadow=!0,this.verticesGroup.add(_);const g=new G(this.errRingGeom,this.errRingMat);g.position.set(d,Vi+.03,f),g.visible=!1,this.verticesGroup.add(g),h.push({vr:c,vc:u,sphereMesh:_,mat:m,errRing:g,isInvalid:!1,onDeg:0})}this.vertexVisuals.push(h)}}createEdgeVisual(t,e,n,i){const s=new k({color:3718648,emissive:959977,emissiveIntensity:.85,roughness:.16,metalness:.25}),r=new G(this.edgeTubeGeom,s);r.position.set(n,Vi+.06,i),e==="h"?r.rotation.z=Math.PI/2:r.rotation.x=Math.PI/2,r.castShadow=!0,r.visible=!1,this.edgesGroup.add(r);const a=new at;a.position.set(n,Vi+.025,i);const l=new G(this.offBarGeom,this.offMat);l.rotation.y=Math.PI/4,a.add(l);const c=new G(this.offBarGeom,this.offMat);return c.rotation.y=-Math.PI/4,a.add(c),a.visible=!1,this.edgesGroup.add(a),{key:t,orientation:e,state:"clear",tubeMesh:r,tubeMat:s,offGroup:a,isNewOn:!1}}applySnapshot(t,e){var f,m,_,g,p,w,x,v,T,E;const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=dh(n)!==this.boardSignature||this.vertexVisuals.length===0;a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle",c=n.h_edges??[],h=n.v_edges??[];for(let y=0;y<=this.rows;y++)for(let A=0;A<this.cols;A++){const b=this.hEdgeVisuals[y][A],S=((f=c[y])==null?void 0:f[A])??"clear";b.isNewOn=!l&&b.state!=="on"&&S==="on",b.state=S,b.tubeMesh.visible=S==="on",b.offGroup.visible=S==="off",S==="on"&&(b.tubeMat.color.setHex(this.solved?16498468:3718648),b.tubeMat.emissive.setHex(this.solved?3718648:959977)),b.tubeMat.emissiveIntensity=.85}for(let y=0;y<this.rows;y++)for(let A=0;A<=this.cols;A++){const b=this.vEdgeVisuals[y][A],S=((m=h[y])==null?void 0:m[A])??"clear";b.isNewOn=!l&&b.state!=="on"&&S==="on",b.state=S,b.tubeMesh.visible=S==="on",b.offGroup.visible=S==="off",S==="on"&&(b.tubeMat.color.setHex(this.solved?16498468:3718648),b.tubeMat.emissive.setHex(this.solved?3718648:959977)),b.tubeMat.emissiveIntensity=.85}const u=new Set((n.invalid_cells??[]).map(([y,A])=>No(y,A)));for(const y of this.clueVisuals){const A=u.has(No(y.r,y.c));let b=0;((_=c[y.r])==null?void 0:_[y.c])==="on"&&b++,((g=c[y.r+1])==null?void 0:g[y.c])==="on"&&b++,((p=h[y.r])==null?void 0:p[y.c])==="on"&&b++,((w=h[y.r])==null?void 0:w[y.c+1])==="on"&&b++,A?(y.pillarMat.color.setHex(8330525),y.pillarMat.emissive.setHex(15680580),y.pillarMat.emissiveIntensity=.55,y.digitMesh.material=this.getClueDigitMaterial(y.clue,"invalid")):b===y.clue?(y.pillarMat.color.setHex(413243),y.pillarMat.emissive.setHex(1096065),y.pillarMat.emissiveIntensity=.4,y.digitMesh.material=this.getClueDigitMaterial(y.clue,"satisfied")):(y.pillarMat.color.setHex(3359061),y.pillarMat.emissive.setHex(988970),y.pillarMat.emissiveIntensity=.15,y.digitMesh.material=this.getClueDigitMaterial(y.clue,"normal"))}const d=new Set((n.invalid_vertices??[]).map(([y,A])=>No(y,A)));for(let y=0;y<=this.rows;y++)for(let A=0;A<=this.cols;A++){const b=this.vertexVisuals[y][A];let S=0;A>0&&((x=c[y])==null?void 0:x[A-1])==="on"&&S++,A<this.cols&&((v=c[y])==null?void 0:v[A])==="on"&&S++,y>0&&((T=h[y-1])==null?void 0:T[A])==="on"&&S++,y<this.rows&&((E=h[y])==null?void 0:E[A])==="on"&&S++;const P=d.has(No(y,A));b.isInvalid=P,b.onDeg=S,b.errRing.visible=P,P||b.errRing.scale.set(1,1,1),P?(b.mat.color.setHex(15680580),b.mat.emissive.setHex(15680580),b.mat.emissiveIntensity=.95):S>0?(b.mat.color.setHex(this.solved?16498468:8246268),b.mat.emissive.setHex(this.solved?16096779:3718648),b.mat.emissiveIntensity=.72):(b.mat.color.setHex(4674921),b.mat.emissive.setHex(0),b.mat.emissiveIntensity=0)}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=ye(t),n=i=>{if(i.isNewOn&&t<1){const s=Ot(.08,1,e);i.tubeMesh.scale.set(1.25,s,1.25)}else i.tubeMesh.scale.set(1,1,1)};for(const i of this.hEdgeVisuals)for(const s of i)n(s);for(const i of this.vEdgeVisuals)for(const s of i)n(s)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.55+.45*Math.sin(this.clockSec*5.6);for(const n of this.vertexVisuals)for(const i of n)if(i.isInvalid){i.mat.emissiveIntensity=.65+.5*e;const s=.88+.35*e;i.errRing.scale.set(s,1,s)}else this.solved&&i.onDeg>0&&(i.mat.emissiveIntensity=.6+.4*Math.sin(this.clockSec*3.8+i.vr+i.vc));if(this.solved){const n=(i,s)=>{i.state==="on"&&(i.tubeMat.emissiveIntensity=.65+.45*Math.sin(this.clockSec*4.2+s))};this.hEdgeVisuals.forEach((i,s)=>i.forEach((r,a)=>n(r,s*.45+a*.35))),this.vEdgeVisuals.forEach((i,s)=>i.forEach((r,a)=>n(r,s*.45+a*.35+.2)))}}dispose(){var t,e,n,i,s,r,a,l;vt(this.root),this.root.clear(),(t=this.pillarGeom)==null||t.dispose(),(e=this.digitPlaneGeom)==null||e.dispose(),(n=this.edgeTubeGeom)==null||n.dispose(),(i=this.offBarGeom)==null||i.dispose(),(s=this.vertexGeom)==null||s.dispose(),(r=this.errRingGeom)==null||r.dispose(),(a=this.offMat)==null||a.dispose(),(l=this.errRingMat)==null||l.dispose(),this.pillarGeom=null,this.digitPlaneGeom=null,this.edgeTubeGeom=null,this.offBarGeom=null,this.vertexGeom=null,this.errRingGeom=null,this.offMat=null,this.errRingMat=null,Ae(this.clueDigitMaterials),this.clueVisuals=[],this.hEdgeVisuals=[],this.vEdgeVisuals=[],this.vertexVisuals=[]}}Pe("loopy",()=>new fv);const nl=.04,ji=.2,ph=nl+ji*.5+.01;function fh(o){const t=(o.grid??[]).map(e=>(e??[]).join(",")).join(";");return`${o.rows||4}x${o.cols||5}|n:${o.max_pip??3}|${t}`}function mh(o,t,e,n){return`${o},${t}-${e},${n}`}class mv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"dominoesGroup",new at);M(this,"dominoVisuals",[]);M(this,"prevKeys",new Set);M(this,"rows",4);M(this,"cols",5);M(this,"gridData",[]);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"basePipPlaneGeom",null);M(this,"tilePipPlaneGeom",null);M(this,"hDominoGeom",null);M(this,"vDominoGeom",null);M(this,"hDividerGeom",null);M(this,"vDividerGeom",null);M(this,"hWarnRimGeom",null);M(this,"vWarnRimGeom",null);M(this,"dividerMat",null);M(this,"engravedMaterials",new Map);M(this,"tilePipMaterials",new Map)}init(t,e){const n=e.state,i=Math.max(5,n.rows||4,n.cols||5);Ee(t,{backgroundHex:1182986,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.88}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dominoesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(5,e.rows||4,e.cols||5);return{position:[0,n*1.15+.7,n*.85+.5],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.basePipPlaneGeom=new fe(.68,.68),this.basePipPlaneGeom.userData.shared=!0,this.tilePipPlaneGeom=new fe(.66,.66),this.tilePipPlaneGeom.userData.shared=!0,this.hDominoGeom=rt(1.88,ji,.88,.06,2),this.hDominoGeom.userData.shared=!0,this.vDominoGeom=rt(.88,ji,1.88,.06,2),this.vDominoGeom.userData.shared=!0,this.hDividerGeom=rt(.05,.03,.72,.01,1),this.hDividerGeom.userData.shared=!0,this.vDividerGeom=rt(.72,.03,.05,.01,1),this.vDividerGeom.userData.shared=!0,this.hWarnRimGeom=rt(1.98,.08,.98,.06,1),this.hWarnRimGeom.userData.shared=!0,this.vWarnRimGeom=rt(.98,.08,1.98,.06,1),this.vWarnRimGeom.userData.shared=!0,this.dividerMat=new k({color:6583435,roughness:.25,metalness:.82}),this.dividerMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}getEngravedMaterial(t){const e=`engraved:${t}`,n=this.engravedMaterials.get(e);if(n)return n;const i=be(128,128,(r,a,l)=>{r.fillStyle="#e6c79c",r.font="700 78px ui-serif, Georgia, Cambria, serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2+2)}),s=new k({map:i,transparent:!0,roughness:.55,depthWrite:!1});return s.userData.shared=!0,this.engravedMaterials.set(e,s),s}getTilePipMaterial(t,e){const n=`${t}:${e}`,i=this.tilePipMaterials.get(n);if(i)return i;let s="#1e293b";e==="duplicate"?s="#991b1b":e==="solved"&&(s="#065f46");const r=be(128,128,(l,c,h)=>{l.fillStyle=s,l.font="800 76px ui-sans-serif, system-ui, -apple-system, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(t),c/2,h/2+2)}),a=new k({map:r,transparent:!0,roughness:.28,depthWrite:!1});return a.userData.shared=!0,this.tilePipMaterials.set(n,a),a}rebuildBoard(t){var l;vt(this.staticGroup),this.staticGroup.clear(),vt(this.dominoesGroup),this.dominoesGroup.clear(),this.dominoVisuals=[],this.prevKeys.clear();const e=t.state;this.rows=Math.max(2,e.rows||4),this.cols=Math.max(2,e.cols||5),this.gridData=(e.grid??[]).map(c=>[...c]),this.boardSignature=fh(e);const n=new G(rt(this.cols+.9,.34,this.rows+.9,.14,2),new k({color:3875092,roughness:.56,metalness:.08}));n.position.y=-.14,n.receiveShadow=!0,this.staticGroup.add(n);const i=new G(rt(this.cols+.24,.1,this.rows+.24,.06,2),new k({color:2364170,roughness:.72,metalness:.05}));i.position.y=-.02,i.receiveShadow=!0,this.staticGroup.add(i);const s=rt(.92,.04,.92,.03,1),r=new k({color:3415056,roughness:.68}),a=new k({color:2889485,roughness:.68});for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.gridToWorld(c,h),f=new G(s,(c+h)%2===0?r:a);f.position.set(u,nl-.015,d),f.receiveShadow=!0,this.staticGroup.add(f);const m=((l=this.gridData[c])==null?void 0:l[h])??0,_=new G(this.basePipPlaneGeom,this.getEngravedMaterial(m));_.rotation.x=-Math.PI/2,_.position.set(u,nl+.008,d),this.staticGroup.add(_)}}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=fh(n)!==this.boardSignature||this.gridData.length!==this.rows;a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle";vt(this.dominoesGroup),this.dominoesGroup.clear(),this.dominoVisuals=[];const c=new Set;for(const h of n.dominoes??[]){const u=mh(h.r1,h.c1,h.r2,h.c2);c.add(u);const d=!l&&!this.prevKeys.has(u),f=this.createDominoVisual(h,d);this.dominoesGroup.add(f.group),this.dominoVisuals.push(f)}this.prevKeys=c,this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}createDominoVisual(t,e){var v,T;const[n,i]=this.gridToWorld(t.r1,t.c1),[s,r]=this.gridToWorld(t.r2,t.c2),a=(n+s)*.5,l=(i+r)*.5,c=t.r1===t.r2,h=new at;h.position.set(a,ph,l);const u=new gn({color:t.duplicate?16708338:this.solved?15531509:16117990,emissive:t.duplicate?10033947:this.solved?1096065:0,emissiveIntensity:t.duplicate?.25:this.solved?.16:0,roughness:.18,metalness:.04,clearcoat:.72,clearcoatRoughness:.15}),d=new G(c?this.hDominoGeom:this.vDominoGeom,u);d.castShadow=!0,d.receiveShadow=!0,h.add(d);const f=new G(c?this.hDividerGeom:this.vDividerGeom,this.dividerMat);f.position.y=ji*.5+.008,h.add(f);const m=t.duplicate?"duplicate":this.solved?"solved":"normal",_=((v=this.gridData[t.r1])==null?void 0:v[t.c1])??t.pair[0],g=new G(this.tilePipPlaneGeom,this.getTilePipMaterial(_,m));g.rotation.x=-Math.PI/2,g.position.set(n-a,ji*.5+.008,i-l),h.add(g);const p=((T=this.gridData[t.r2])==null?void 0:T[t.c2])??t.pair[1],w=new G(this.tilePipPlaneGeom,this.getTilePipMaterial(p,m));w.rotation.x=-Math.PI/2,w.position.set(s-a,ji*.5+.008,r-l),h.add(w);let x=null;if(t.duplicate){x=new k({color:16096779,emissive:15680580,emissiveIntensity:.9,roughness:.24,transparent:!0,opacity:.85});const E=new G(c?this.hWarnRimGeom:this.vWarnRimGeom,x);E.position.y=-.05,h.add(E)}return{key:mh(t.r1,t.c1,t.r2,t.c2),group:h,bodyMat:u,rimMat:x,duplicate:t.duplicate,isNew:e,baseY:ph}}syncAnimation(t){const e=ye(t);for(const n of this.dominoVisuals)if(n.isNew&&t<1){n.group.position.y=Ot(n.baseY+.58,n.baseY,e);const i=Ot(.84,1,e);n.group.scale.set(i,i,i)}else n.group.position.y=n.baseY,n.group.scale.set(1,1,1)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.55+.45*Math.sin(this.clockSec*5.2);for(const n of this.dominoVisuals)n.duplicate&&n.rimMat?(n.rimMat.emissiveIntensity=.6+.55*e,n.bodyMat.emissiveIntensity=.16+.18*e):this.solved&&this.animDuration===0&&(n.bodyMat.emissiveIntensity=.14+.12*Math.sin(this.clockSec*3.4))}dispose(){var t,e,n,i,s,r,a,l,c;vt(this.root),this.root.clear(),(t=this.basePipPlaneGeom)==null||t.dispose(),(e=this.tilePipPlaneGeom)==null||e.dispose(),(n=this.hDominoGeom)==null||n.dispose(),(i=this.vDominoGeom)==null||i.dispose(),(s=this.hDividerGeom)==null||s.dispose(),(r=this.vDividerGeom)==null||r.dispose(),(a=this.hWarnRimGeom)==null||a.dispose(),(l=this.vWarnRimGeom)==null||l.dispose(),(c=this.dividerMat)==null||c.dispose(),this.basePipPlaneGeom=null,this.tilePipPlaneGeom=null,this.hDominoGeom=null,this.vDominoGeom=null,this.hDividerGeom=null,this.vDividerGeom=null,this.hWarnRimGeom=null,this.vWarnRimGeom=null,this.dividerMat=null,Ae(this.engravedMaterials),Ae(this.tilePipMaterials),this.dominoVisuals=[]}}Pe("dominosa",()=>new mv);const gv={R:15680580,G:2278750,B:3900150,Y:16436245,O:16347926,P:11032055,C:440020,W:16317180},gh=.86,ea=.78,qe=.11;function _h(o){const t=(o.colors??[]).join(",");return`l:${o.length||4}|g:${o.max_guesses||10}|d:${o.allow_duplicates?1:0}|c:${t}`}class _v{constructor(){M(this,"root",new at);M(this,"rackPivot",new at);M(this,"staticGroup",new at);M(this,"rowsGroup",new at);M(this,"secretPegsGroup",new at);M(this,"rowVisuals",[]);M(this,"shieldGroup",null);M(this,"shieldMat",null);M(this,"shieldBasePos",new N(0,.36,0));M(this,"shieldFromOpen",0);M(this,"shieldToOpen",0);M(this,"prevShieldRevealed",!1);M(this,"length",4);M(this,"maxGuesses",10);M(this,"boardSignature","");M(this,"prevHistoryLen",0);M(this,"solved",!1);M(this,"failed",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"socketRingGeom",null);M(this,"pegSphereGeom",null);M(this,"pegStemGeom",null);M(this,"pinCollarGeom",null);M(this,"pinHeadGeom",null);M(this,"rowBadgeGeom",null);M(this,"shieldQuestionGeom",null);M(this,"socketRingMat",null);M(this,"pinBlackMat",null);M(this,"pinWhiteMat",null);M(this,"pinCollarMat",null);M(this,"pegMaterials",new Map);M(this,"rowBadgeMaterials",new Map);M(this,"shieldQuestionMat",null)}init(t,e){const n=e.state,i=Math.max(8,(n.max_guesses||10)*.95);Ee(t,{backgroundHex:854800,keyPosition:[i*.85,i*1.3,i*.95],shadowExtent:i*.85}),this.rackPivot.rotation.x=.14,t.add(this.root),this.root.add(this.rackPivot),this.rackPivot.add(this.staticGroup),this.rackPivot.add(this.rowsGroup),this.rackPivot.add(this.secretPegsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=e.length||4,i=e.max_guesses||10,s=Math.max(n*1.15+2.5,i*.96+1.5);return{position:[0,s*.92+.5,s*.95+.6],target:[0,.25,-.35],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.socketRingGeom=new ue(.22,.03,10,22),this.socketRingGeom.rotateX(Math.PI/2),this.socketRingGeom.userData.shared=!0,this.pegSphereGeom=new He(.22,20,16),this.pegSphereGeom.userData.shared=!0,this.pegStemGeom=new de(.09,.1,.16,12),this.pegStemGeom.userData.shared=!0,this.pinCollarGeom=new ue(.085,.018,8,16),this.pinCollarGeom.rotateX(Math.PI/2),this.pinCollarGeom.userData.shared=!0,this.pinHeadGeom=new He(.078,14,12),this.pinHeadGeom.userData.shared=!0,this.rowBadgeGeom=new fe(.48,.48),this.rowBadgeGeom.userData.shared=!0,this.shieldQuestionGeom=new fe(.56,.56),this.shieldQuestionGeom.userData.shared=!0,this.socketRingMat=new k({color:9741240,roughness:.32,metalness:.72}),this.socketRingMat.userData.shared=!0,this.pinBlackMat=new gn({color:593174,roughness:.12,metalness:.2,clearcoat:.9,clearcoatRoughness:.08}),this.pinBlackMat.userData.shared=!0,this.pinWhiteMat=new gn({color:16317180,emissive:14870768,emissiveIntensity:.18,roughness:.14,metalness:.05,clearcoat:.85,clearcoatRoughness:.1}),this.pinWhiteMat.userData.shared=!0,this.pinCollarMat=new k({color:13358561,roughness:.24,metalness:.82}),this.pinCollarMat.userData.shared=!0;const t=be(128,128,(e,n,i)=>{e.fillStyle="#fbbf24",e.font="800 84px ui-sans-serif, system-ui, -apple-system, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("?",n/2,i/2+4)});this.shieldQuestionMat=new k({map:t,emissive:16096779,emissiveMap:t,emissiveIntensity:.45,transparent:!0,roughness:.25,depthWrite:!1}),this.shieldQuestionMat.userData.shared=!0}getPegMaterial(t){const e=this.pegMaterials.get(t);if(e)return e;const n=gv[t]??9741240,i=new gn({color:n,emissive:n,emissiveIntensity:.08,roughness:.14,metalness:.05,clearcoat:.92,clearcoatRoughness:.08});return i.userData.shared=!0,this.pegMaterials.set(t,i),i}getRowBadgeMaterial(t){const e=String(t),n=this.rowBadgeMaterials.get(e);if(n)return n;const i=be(96,96,(r,a,l)=>{r.fillStyle="#d6b88d",r.font="700 44px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2)}),s=new k({map:i,transparent:!0,roughness:.45,depthWrite:!1});return s.userData.shared=!0,this.rowBadgeMaterials.set(e,s),s}pegX(t){return(t-(this.length-1)*.5)*ea-.55}rowZ(t){return((this.maxGuesses+1)*.5-t)*gh+.6}secretZ(){return this.rowZ(this.maxGuesses)-1.28}feedbackOriginX(){return this.pegX(this.length-1)+.95}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.rowsGroup),this.rowsGroup.clear(),vt(this.secretPegsGroup),this.secretPegsGroup.clear(),this.rowVisuals=[],this.shieldGroup=null,this.shieldMat=null,this.prevHistoryLen=0,this.prevShieldRevealed=!1,this.shieldFromOpen=0,this.shieldToOpen=0;const e=t.state;this.length=Math.max(2,e.length||4),this.maxGuesses=Math.max(1,e.max_guesses||10),this.boardSignature=_h(e);const n=Math.ceil(this.length/2),i=this.length*ea+n*.34+2.1,s=(this.maxGuesses+2.2)*gh+.9,r=new k({color:3875092,roughness:.5,metalness:.08}),a=new G(rt(i,.26,s,.14,2),r);a.position.set(0,-.02,0),a.receiveShadow=!0,a.castShadow=!0,this.staticGroup.add(a);const l=new G(rt(i-.36,.06,s-.38,.08,1),new k({color:1970442,roughness:.78}));l.position.set(0,qe-.02,.02),l.receiveShadow=!0,this.staticGroup.add(l);const c=this.pegX(0)-.66,h=this.feedbackOriginX();for(let w=1;w<=this.maxGuesses;w++){const x=this.rowZ(w),v=new G(this.rowBadgeGeom,this.getRowBadgeMaterial(w));v.rotation.x=-Math.PI/2,v.position.set(c,qe+.015,x),this.staticGroup.add(v);for(let y=0;y<this.length;y++){const A=new G(this.socketRingGeom,this.socketRingMat);A.position.set(this.pegX(y),qe+.015,x),this.staticGroup.add(A)}for(let y=0;y<this.length;y++){const A=Math.floor(y/n),b=y%n,S=h+b*.28,P=x+(A===0?-.14:.14),L=new G(this.pinCollarGeom,this.pinCollarMat);L.position.set(S,qe+.015,P),this.staticGroup.add(L)}const T=new at,E=new at;this.rowsGroup.add(T),this.rowsGroup.add(E),this.rowVisuals.push({row:w,pegsGroup:T,pinsGroup:E,pegMeshes:[],pinMeshes:[],isNew:!1})}const u=this.secretZ(),d=this.length*ea+.6,f=(this.pegX(0)+this.pegX(this.length-1))*.5,m=new G(rt(d+.2,.34,.96,.06,2),new k({color:2495500,roughness:.45,metalness:.18}));m.position.set(f,qe+.12,u),m.castShadow=!0,m.receiveShadow=!0,this.staticGroup.add(m);for(let w=0;w<this.length;w++){const x=new G(this.socketRingGeom,this.socketRingMat);x.position.set(this.pegX(w),qe+.295,u),this.staticGroup.add(x)}this.shieldGroup=new at,this.shieldBasePos.set(f,qe+.44,u),this.shieldGroup.position.copy(this.shieldBasePos),this.shieldMat=new k({color:1976635,emissive:0,emissiveIntensity:0,roughness:.28,metalness:.62,transparent:!0,opacity:.96});const _=new G(rt(d+.12,.3,.92,.06,2),this.shieldMat);_.castShadow=!0,this.shieldGroup.add(_);const g=new G(rt(d+.18,.05,.98,.02,1),this.socketRingMat);g.position.y=-.14,this.shieldGroup.add(g);const p=new G(this.shieldQuestionGeom,this.shieldQuestionMat);p.rotation.x=-Math.PI/2,p.position.y=.16,this.shieldGroup.add(p),this.staticGroup.add(this.shieldGroup)}applySnapshot(t,e){const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed;const a=_h(n)!==this.boardSignature||this.rowVisuals.length===0;a&&this.rebuildBoard(t);const l=n.history??[],c=a||e<=0||l.length<this.prevHistoryLen,h=new Map;for(const m of l)h.set(m.row,m);const u=Math.ceil(this.length/2),d=this.feedbackOriginX();for(const m of this.rowVisuals){const _=h.get(m.row),g=m.pegMeshes.length>0;if(vt(m.pegsGroup),m.pegsGroup.clear(),vt(m.pinsGroup),m.pinsGroup.clear(),m.pegMeshes=[],m.pinMeshes=[],!_){m.isNew=!1;continue}m.isNew=!c&&(!g||s.type==="guess"&&s.row===m.row);const p=this.rowZ(m.row);_.code.forEach((x,v)=>{const T=new at;T.position.set(this.pegX(v),qe+.22,p);const E=new G(this.pegStemGeom,this.getPegMaterial(x));E.position.y=-.12,T.add(E);const y=new G(this.pegSphereGeom,this.getPegMaterial(x));y.castShadow=!0,y.receiveShadow=!0,T.add(y),m.pegsGroup.add(T),m.pegMeshes.push(T)});const w=Math.min(this.length,_.black+_.white);for(let x=0;x<w;x++){const v=Math.floor(x/u),T=x%u,E=d+T*.28,y=p+(v===0?-.14:.14),A=x<_.black,b=new G(this.pinHeadGeom,A?this.pinBlackMat:this.pinWhiteMat);b.position.set(E,qe+.085,y),b.castShadow=!0,m.pinsGroup.add(b),m.pinMeshes.push(b)}}this.prevHistoryLen=l.length,vt(this.secretPegsGroup),this.secretPegsGroup.clear();const f=Array.isArray(n.secret_code)&&n.secret_code.length>0;if(f&&n.secret_code){const m=this.secretZ();n.secret_code.forEach((_,g)=>{const p=new at;p.position.set(this.pegX(g),qe+.49,m);const w=new G(this.pegStemGeom,this.getPegMaterial(_));w.position.y=-.12,p.add(w);const x=new G(this.pegSphereGeom,this.getPegMaterial(_));x.castShadow=!0,p.add(x),this.secretPegsGroup.add(p)})}e<=0||a?this.shieldFromOpen=f?1:0:this.shieldFromOpen=this.prevShieldRevealed?1:0,this.shieldToOpen=f?1:0,this.prevShieldRevealed=f,!this.failed&&this.shieldMat&&(this.shieldMat.emissive.setHex(0),this.shieldMat.emissiveIntensity=0),this.animElapsed=0,this.animDuration=!c&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=ye(t);for(const n of this.rowVisuals)if(n.isNew&&t<1){const i=Math.max(1,n.pegMeshes.length);n.pegMeshes.forEach((a,l)=>{const c=l/i*.35,h=ze((t-c)/(1-c+1e-4),0,1),u=ye(h);a.position.y=Ot(qe+.72,qe+.22,u);const d=Ot(.25,1,u);a.scale.set(d,d,d)});const s=ze((t-.35)/.65,0,1),r=ye(s);n.pinMeshes.forEach(a=>{const l=Ot(.05,1,r);a.scale.set(l,l,l)})}else n.pegMeshes.forEach(i=>{i.position.y=qe+.22,i.scale.set(1,1,1)}),n.pinMeshes.forEach(i=>{i.scale.set(1,1,1)});if(this.shieldGroup&&this.shieldMat){const n=Ot(this.shieldFromOpen,this.shieldToOpen,e);this.shieldGroup.visible=n<.99,this.shieldGroup.position.set(this.shieldBasePos.x,this.shieldBasePos.y+n*.42,this.shieldBasePos.z-n*.55),this.shieldGroup.rotation.x=-n*(Math.PI*.38),this.shieldMat.opacity=ze(.96*(1-n),0,.96)}}update(t){var e;this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.solved&&this.secretPegsGroup.children.length>0?this.secretPegsGroup.children.forEach((n,i)=>{n.position.y=qe+.49+Math.max(0,Math.sin(this.clockSec*4.2-i*.5)*.06)}):this.failed&&this.shieldMat&&((e=this.shieldGroup)!=null&&e.visible)&&(this.shieldMat.emissive.setHex(10033947),this.shieldMat.emissiveIntensity=.2+.15*Math.sin(this.clockSec*4.5))}dispose(){var t,e,n,i,s,r,a,l,c,h,u,d;vt(this.root),this.root.clear(),(t=this.socketRingGeom)==null||t.dispose(),(e=this.pegSphereGeom)==null||e.dispose(),(n=this.pegStemGeom)==null||n.dispose(),(i=this.pinCollarGeom)==null||i.dispose(),(s=this.pinHeadGeom)==null||s.dispose(),(r=this.rowBadgeGeom)==null||r.dispose(),(a=this.shieldQuestionGeom)==null||a.dispose(),(l=this.socketRingMat)==null||l.dispose(),(c=this.pinBlackMat)==null||c.dispose(),(h=this.pinWhiteMat)==null||h.dispose(),(u=this.pinCollarMat)==null||u.dispose(),this.shieldQuestionMat&&((d=this.shieldQuestionMat.map)==null||d.dispose(),this.shieldQuestionMat.dispose()),this.socketRingGeom=null,this.pegSphereGeom=null,this.pegStemGeom=null,this.pinCollarGeom=null,this.pinHeadGeom=null,this.rowBadgeGeom=null,this.shieldQuestionGeom=null,this.socketRingMat=null,this.pinBlackMat=null,this.pinWhiteMat=null,this.pinCollarMat=null,this.shieldQuestionMat=null,this.shieldGroup=null,this.shieldMat=null,Ae(this.pegMaterials),Ae(this.rowBadgeMaterials),this.rowVisuals=[]}}Pe("guess",()=>new _v);const rn=.06,Nu=.24,Wi=rn+Nu*.5,bs=.1;function Mn(o){return!Array.isArray(o)||o.length===0?[0]:o}function vh(o){const t=(o.row_clues??[]).map(n=>Mn(n).join(",")).join(";"),e=(o.col_clues??[]).map(n=>Mn(n).join(",")).join(";");return`${o.rows||5}x${o.cols||5}|r:${t}|c:${e}`}function Mh(o,t){return`${o},${t}`}class vv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"cluesGroup",new at);M(this,"cellsGroup",new at);M(this,"cells",[]);M(this,"rowClueVisuals",[]);M(this,"colClueVisuals",[]);M(this,"rows",5);M(this,"cols",5);M(this,"maxRowClueLen",1);M(this,"maxColClueLen",1);M(this,"rowClueW",1.8);M(this,"colClueH",1.8);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"padGeom",null);M(this,"voxelGeom",null);M(this,"crossBarGeom",null);M(this,"cluePlaneGeom",null);M(this,"padMatA",null);M(this,"padMatB",null);M(this,"emptyMat",null);M(this,"minorLineMat",null);M(this,"majorLineMat",null);M(this,"clueTabletNormMat",null);M(this,"clueTabletSatMat",null);M(this,"clueMaterials",new Map);M(this,"shimmerColorA",new It(1013358));M(this,"shimmerColorB",new It(292951));M(this,"shimmerEmissiveA",new It(1096065));M(this,"shimmerEmissiveB",new It(16498468));M(this,"tmpColor",new It)}init(t,e){const n=e.state,i=this.computeVisualSpan(n);Ee(t,{backgroundHex:725536,keyPosition:[i*.85,i*1.38,i*.95],shadowExtent:i*.78}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.cellsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}computeVisualSpan(t){const e=Math.max(1,t.rows||5),n=Math.max(1,t.cols||5),i=Math.max(1,...(t.row_clues??[]).map(l=>Mn(l).length)),s=Math.max(1,...(t.col_clues??[]).map(l=>Mn(l).length)),r=Math.max(1.8,Math.min(4.6,i*.58+.45)),a=Math.max(1.8,Math.min(4.6,s*.58+.45));return Math.max(7,e+a+1.2,n+r+1.2)}getCameraPreset(t){const e=t.state,n=this.computeVisualSpan(e);return{position:[0,n*1.12+.75,n*.72+.55],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.padGeom=rt(.92,.04,.92,.03,1),this.padGeom.userData.shared=!0,this.voxelGeom=rt(.84,Nu,.84,.06,2),this.voxelGeom.userData.shared=!0,this.crossBarGeom=new se(.52,.024,.085),this.crossBarGeom.userData.shared=!0,this.cluePlaneGeom=new fe(1,1),this.cluePlaneGeom.userData.shared=!0,this.padMatA=new k({color:14870768,roughness:.55,metalness:.04}),this.padMatA.userData.shared=!0,this.padMatB=new k({color:14016492,roughness:.58,metalness:.04}),this.padMatB.userData.shared=!0,this.emptyMat=new k({color:6583435,roughness:.48,metalness:.1}),this.emptyMat.userData.shared=!0,this.minorLineMat=new k({color:9741240,roughness:.55,metalness:.15}),this.minorLineMat.userData.shared=!0,this.majorLineMat=new k({color:988970,roughness:.34,metalness:.48}),this.majorLineMat.userData.shared=!0,this.clueTabletNormMat=new k({color:1976635,roughness:.46,metalness:.18}),this.clueTabletNormMat.userData.shared=!0,this.clueTabletSatMat=new k({color:413243,emissive:1096065,emissiveIntensity:.38,roughness:.35,metalness:.2}),this.clueTabletSatMat.userData.shared=!0}getRowClueMaterial(t,e){const n=Mn(t),i=`r:${n.join(",")}:len${this.maxRowClueLen}:${e?"sat":"norm"}`,s=this.clueMaterials.get(i);if(s)return s;const r=Math.max(128,this.maxRowClueLen*54+28),a=80,l=n.join(" "),c=e?"#6ee7b7":"#e2e8f0",h=be(r,a,(d,f,m)=>{d.fillStyle=c;const _=n.length>=6?34:n.length>=4?40:46;d.font=`700 ${_}px ui-sans-serif, system-ui, -apple-system, sans-serif`,d.textAlign="right",d.textBaseline="middle",d.fillText(l,f-14,m/2+2,f-24)}),u=new k({map:h,transparent:!0,roughness:.32,depthWrite:!1,emissive:e?1096065:0,emissiveMap:e?h:null,emissiveIntensity:e?.45:0});return u.userData.shared=!0,this.clueMaterials.set(i,u),u}getColClueMaterial(t,e){const n=Mn(t),i=`c:${n.join(",")}:len${this.maxColClueLen}:${e?"sat":"norm"}`,s=this.clueMaterials.get(i);if(s)return s;const r=80,a=Math.max(128,this.maxColClueLen*50+28),l=e?"#6ee7b7":"#e2e8f0",c=be(r,a,(u,d,f)=>{u.fillStyle=l;const m=n.length,_=Math.min(44,(f-24)/Math.max(1,this.maxColClueLen)),g=m>=6?30:m>=4?34:40;u.font=`700 ${g}px ui-sans-serif, system-ui, -apple-system, sans-serif`,u.textAlign="center",u.textBaseline="middle";for(let p=0;p<m;p++){const w=f-14-_*(m-1-p)-_*.35;u.fillText(String(n[p]),d/2,w)}}),h=new k({map:c,transparent:!0,roughness:.32,depthWrite:!1,emissive:e?1096065:0,emissiveMap:e?c:null,emissiveIntensity:e?.45:0});return h.userData.shared=!0,this.clueMaterials.set(i,h),h}gridOriginXZ(){const t=(this.rowClueW-this.cols)*.5,e=(this.colClueH-this.rows)*.5;return[t,e]}cellWorldXZ(t,e){const[n,i]=this.gridOriginXZ();return[n+e+.5,i+t+.5]}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.cluesGroup),this.cluesGroup.clear(),vt(this.cellsGroup),this.cellsGroup.clear(),this.cells=[],this.rowClueVisuals=[],this.colClueVisuals=[];const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5);const n=e.row_clues??[],i=e.col_clues??[];this.maxRowClueLen=Math.max(1,...n.map(E=>Mn(E).length)),this.maxColClueLen=Math.max(1,...i.map(E=>Mn(E).length)),this.rowClueW=Math.max(1.8,Math.min(4.6,this.maxRowClueLen*.58+.45)),this.colClueH=Math.max(1.8,Math.min(4.6,this.maxColClueLen*.58+.45)),this.boardSignature=vh(e);const s=this.rowClueW+this.cols,r=this.colClueH+this.rows,[a,l]=this.gridOriginXZ(),c=a+this.cols*.5,h=l+this.rows*.5,u=new G(rt(s+.9,.34,r+.9,.16,2),new k({color:988970,roughness:.72,metalness:.2}));u.position.set(0,-.14,0),u.receiveShadow=!0,this.staticGroup.add(u);const d=new G(rt(this.cols+.24,.1,this.rows+.24,.05,1),new k({color:13358561,roughness:.65,metalness:.05}));d.position.set(c,0,h),d.receiveShadow=!0,this.staticGroup.add(d);const f=new G(rt(this.rowClueW-.16,bs,this.colClueH-.16,.06,1),new k({color:1450034,roughness:.55,metalness:.28}));f.position.set(-this.cols*.5,rn-.01,-this.rows*.5),f.receiveShadow=!0,this.staticGroup.add(f);const m=new se(this.cols,.014,.02),_=new se(.02,.014,this.rows),g=new se(this.cols+.08,.028,.06),p=new se(.06,.028,this.rows+.08);for(let E=0;E<=this.rows;E++){const y=E===0||E===this.rows||E%5===0,A=new G(y?g:m,y?this.majorLineMat:this.minorLineMat);A.position.set(c,rn+(y?.012:.004),l+E),this.staticGroup.add(A)}for(let E=0;E<=this.cols;E++){const y=E===0||E===this.cols||E%5===0,A=new G(y?p:_,y?this.majorLineMat:this.minorLineMat);A.position.set(a+E,rn+(y?.012:.004),h),this.staticGroup.add(A)}const w=rt(this.rowClueW-.14,bs,.86,.04,1),x=-this.cols*.5;for(let E=0;E<this.rows;E++){const y=Mn(n[E]),A=l+E+.5,b=new G(w,this.clueTabletNormMat);b.position.set(x,rn-.01,A),b.receiveShadow=!0,b.castShadow=!0,this.cluesGroup.add(b);const S=new G(this.cluePlaneGeom,this.getRowClueMaterial(y,!1));S.rotation.x=-Math.PI/2,S.scale.set(this.rowClueW-.2,.78,1),S.position.set(x,rn+bs*.5-.005,A),this.cluesGroup.add(S),this.rowClueVisuals.push({index:E,clue:y,tabletMesh:b,textMesh:S,satisfied:!1})}const v=rt(.86,bs,this.colClueH-.14,.04,1),T=-this.rows*.5;for(let E=0;E<this.cols;E++){const y=Mn(i[E]),A=a+E+.5,b=new G(v,this.clueTabletNormMat);b.position.set(A,rn-.01,T),b.receiveShadow=!0,b.castShadow=!0,this.cluesGroup.add(b);const S=new G(this.cluePlaneGeom,this.getColClueMaterial(y,!1));S.rotation.x=-Math.PI/2,S.scale.set(.78,this.colClueH-.2,1),S.position.set(A,rn+bs*.5-.005,T),this.cluesGroup.add(S),this.colClueVisuals.push({index:E,clue:y,tabletMesh:b,textMesh:S,satisfied:!1})}for(let E=0;E<this.rows;E++){const y=[];for(let A=0;A<this.cols;A++){const[b,S]=this.cellWorldXZ(E,A),P=(E+A)%2===0?this.padMatA:this.padMatB,L=new G(this.padGeom,P);L.position.set(b,rn-.016,S),L.receiveShadow=!0,this.staticGroup.add(L);const U=new k({color:1976635,emissive:988970,emissiveIntensity:.08,roughness:.24,metalness:.16}),O=new G(this.voxelGeom,U);O.position.set(b,Wi,S),O.castShadow=!0,O.receiveShadow=!0,O.visible=!1,this.cellsGroup.add(O);const W=new at;W.position.set(b,rn+.012,S);const F=new G(this.crossBarGeom,this.emptyMat);F.rotation.y=Math.PI/4,W.add(F);const $=new G(this.crossBarGeom,this.emptyMat);$.rotation.y=-Math.PI/4,W.add($),W.visible=!1,this.cellsGroup.add(W),y.push({r:E,c:A,state:"clear",voxelMesh:O,voxelMat:U,emptyGroup:W,animKind:"none"})}this.cells.push(y)}}applySnapshot(t,e){var f;const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=vh(n)!==this.boardSignature||this.cells.length!==(n.rows||5);a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle",c=n.row_satisfied??[];for(const m of this.rowClueVisuals){const _=!!c[m.index];m.satisfied=_,m.tabletMesh.material=_?this.clueTabletSatMat:this.clueTabletNormMat,m.textMesh.material=this.getRowClueMaterial(m.clue,_)}const h=n.col_satisfied??[];for(const m of this.colClueVisuals){const _=!!h[m.index];m.satisfied=_,m.tabletMesh.material=_?this.clueTabletSatMat:this.clueTabletNormMat,m.textMesh.material=this.getColClueMaterial(m.clue,_)}const u=new Map;if(!l&&s.type==="set_cells"&&Array.isArray(s.cells))for(const m of s.cells)u.set(Mh(m.r,m.c),m);const d=n.grid??[];for(let m=0;m<this.rows;m++)for(let _=0;_<this.cols;_++){const g=this.cells[m][_],p=((f=d[m])==null?void 0:f[_])??"clear",w=u.get(Mh(m,_)),x=(w==null?void 0:w.prev_state)??g.state,v=p!==g.state;g.state=p,!l&&(w!==void 0||v)?p==="fill"&&x!=="fill"?g.animKind="fill_pop":p==="empty"&&x!=="empty"?g.animKind="empty_pop":p!=="fill"&&x==="fill"?g.animKind="fill_shrink":g.animKind="none":g.animKind="none",this.solved?(g.voxelMat.color.setHex(1013358),g.voxelMat.emissive.setHex(1096065),g.voxelMat.emissiveIntensity=.35):(g.voxelMat.color.setHex(1976635),g.voxelMat.emissive.setHex(988970),g.voxelMat.emissiveIntensity=.08),g.voxelMesh.visible=p==="fill"||g.animKind==="fill_shrink",g.emptyGroup.visible=p==="empty"}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=ye(t);for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const s=this.cells[n][i];if(s.animKind==="fill_pop"){s.voxelMesh.visible=!0;const r=Ot(.58,1,e),a=Ot(.06,1,e);s.voxelMesh.scale.set(r,a,r),s.voxelMesh.position.y=Ot(rn+.02,Wi,e),t>=1&&(s.animKind="none")}else if(s.animKind==="empty_pop"){s.emptyGroup.visible=!0;const r=Ot(.15,1,e);s.emptyGroup.scale.set(r,1,r),t>=1&&(s.animKind="none")}else if(s.animKind==="fill_shrink")if(t>=1)s.voxelMesh.visible=!1,s.voxelMesh.scale.set(1,1,1),s.voxelMesh.position.y=Wi,s.animKind="none";else{s.voxelMesh.visible=!0;const r=Ot(1,.06,e);s.voxelMesh.scale.set(r,r,r),s.voxelMesh.position.y=Ot(Wi,rn+.02,e)}else s.voxelMesh.visible=s.state==="fill",s.voxelMesh.scale.set(1,1,1),s.voxelMesh.position.y=Wi,s.emptyGroup.visible=s.state==="empty",s.emptyGroup.scale.set(1,1,1)}}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.solved&&this.animDuration===0)for(let e=0;e<this.rows;e++)for(let n=0;n<this.cols;n++){const i=this.cells[e][n];if(i.state!=="fill")continue;const s=.5+.5*Math.sin(this.clockSec*3.2-(e+n)*.38);this.tmpColor.lerpColors(this.shimmerColorB,this.shimmerColorA,s),i.voxelMat.color.copy(this.tmpColor),this.tmpColor.lerpColors(this.shimmerEmissiveA,this.shimmerEmissiveB,s*.55),i.voxelMat.emissive.copy(this.tmpColor),i.voxelMat.emissiveIntensity=.24+.34*s,i.voxelMesh.position.y=Wi+.028*s}}dispose(){var t,e,n,i,s,r,a,l,c,h,u;vt(this.root),this.root.clear(),(t=this.padGeom)==null||t.dispose(),(e=this.voxelGeom)==null||e.dispose(),(n=this.crossBarGeom)==null||n.dispose(),(i=this.cluePlaneGeom)==null||i.dispose(),(s=this.padMatA)==null||s.dispose(),(r=this.padMatB)==null||r.dispose(),(a=this.emptyMat)==null||a.dispose(),(l=this.minorLineMat)==null||l.dispose(),(c=this.majorLineMat)==null||c.dispose(),(h=this.clueTabletNormMat)==null||h.dispose(),(u=this.clueTabletSatMat)==null||u.dispose(),this.padGeom=null,this.voxelGeom=null,this.crossBarGeom=null,this.cluePlaneGeom=null,this.padMatA=null,this.padMatB=null,this.emptyMat=null,this.minorLineMat=null,this.majorLineMat=null,this.clueTabletNormMat=null,this.clueTabletSatMat=null,Ae(this.clueMaterials),this.cells=[],this.rowClueVisuals=[],this.colClueVisuals=[]}}Pe("pattern",()=>new vv);const xh=.04,na=.24;function yh(o){const t=o.rows||4,e=o.cols||4,n=o.rule_type||"cross";let i="";return Array.isArray(o.offsets)?i=o.offsets.map(([s,r])=>`${s},${r}`).join(";"):Array.isArray(o.flip_map)&&(i=o.flip_map.map(s=>(s??[]).map(r=>(r??[]).map(([a,l])=>`${a},${l}`).join("+")).join(",")).join("/")),`${t}x${e}|${n}|${i}`}function ia(o,t){return`${o},${t}`}class Mv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"tilesGroup",new at);M(this,"tiles",[]);M(this,"solvedRimMesh",null);M(this,"solvedRimMat",null);M(this,"rows",4);M(this,"cols",4);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"socketPadGeom",null);M(this,"tileCoreGeom",null);M(this,"tileFaceGeom",null);M(this,"tileInlayGeom",null);M(this,"pressedRingGeom",null);M(this,"socketMatA",null);M(this,"socketMatB",null);M(this,"coreRimMat",null);M(this,"offInlayMat",null);M(this,"onFaceMat",null);M(this,"onInlayMat",null)}init(t,e){const n=e.state,i=Math.max(4,n.rows||4,n.cols||4);Ee(t,{backgroundHex:593174,keyPosition:[i*1.1,i*1.6,i*1.15],shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.tilesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(4,e.rows||4,e.cols||4);return{position:[0,n*1.25+.95,n*.92+.65],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.socketPadGeom=rt(.92,.04,.92,.04,1),this.socketPadGeom.userData.shared=!0,this.tileCoreGeom=rt(.84,.09,.84,.04,2),this.tileCoreGeom.userData.shared=!0,this.tileFaceGeom=rt(.75,.036,.75,.03,1),this.tileFaceGeom.userData.shared=!0,this.tileInlayGeom=new ue(.18,.022,8,24),this.tileInlayGeom.rotateX(Math.PI/2),this.tileInlayGeom.userData.shared=!0,this.pressedRingGeom=new ue(.455,.022,10,32),this.pressedRingGeom.rotateX(Math.PI/2),this.pressedRingGeom.userData.shared=!0,this.socketMatA=new k({color:1252398,roughness:.72,metalness:.22}),this.socketMatA.userData.shared=!0,this.socketMatB=new k({color:988970,roughness:.76,metalness:.22}),this.socketMatB.userData.shared=!0,this.coreRimMat=new k({color:4674921,roughness:.26,metalness:.72}),this.coreRimMat.userData.shared=!0,this.offInlayMat=new k({color:3359061,roughness:.45,metalness:.35}),this.offInlayMat.userData.shared=!0,this.onFaceMat=new k({color:16498468,emissive:16096779,emissiveIntensity:.76,roughness:.18,metalness:.2}),this.onFaceMat.userData.shared=!0,this.onInlayMat=new k({color:16708551,emissive:16639626,emissiveIntensity:.92,roughness:.14,metalness:.15}),this.onInlayMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.tilesGroup),this.tilesGroup.clear(),this.tiles=[],this.solvedRimMesh=null,this.solvedRimMat=null;const e=t.state;this.rows=Math.max(1,e.rows||4),this.cols=Math.max(1,e.cols||4),this.boardSignature=yh(e);const n=new G(rt(this.cols+.9,.24,this.rows+.9,.14,2),new k({color:725280,roughness:.68,metalness:.28}));n.position.y=-.1,n.receiveShadow=!0,this.staticGroup.add(n);const i=new G(rt(this.cols+.52,.08,this.rows+.52,.08,1),new k({color:1976635,roughness:.38,metalness:.62}));i.position.y=0,i.receiveShadow=!0,this.staticGroup.add(i),this.solvedRimMat=new k({color:1096065,emissive:1357990,emissiveIntensity:0,roughness:.22,transparent:!0,opacity:.85}),this.solvedRimMesh=new G(rt(this.cols+.62,.06,this.rows+.62,.09,1),this.solvedRimMat),this.solvedRimMesh.position.y=.02,this.solvedRimMesh.visible=!1,this.staticGroup.add(this.solvedRimMesh);for(let s=0;s<this.rows;s++){const r=[];for(let a=0;a<this.cols;a++){const[l,c]=this.gridToWorld(s,a),h=new G(this.socketPadGeom,(s+a)%2===0?this.socketMatA:this.socketMatB);h.position.set(l,xh-.015,c),h.receiveShadow=!0,this.staticGroup.add(h);const u=new k({color:3718648,emissive:959977,emissiveIntensity:.95,roughness:.2,transparent:!0,opacity:.9}),d=new G(this.pressedRingGeom,u);d.position.set(l,xh+.018,c),d.visible=!1,this.tilesGroup.add(d);const f=new at;f.position.set(l,na,c);const m=new G(this.tileCoreGeom,this.coreRimMat);m.castShadow=!0,m.receiveShadow=!0,f.add(m);const _=new k({color:1976635,emissive:0,emissiveIntensity:0,roughness:.42,metalness:.26}),g=new G(this.tileFaceGeom,_);g.position.y=.04,g.castShadow=!0,g.receiveShadow=!0,f.add(g);const p=new G(this.tileInlayGeom,this.offInlayMat);p.position.y=.058,f.add(p);const w=new G(this.tileFaceGeom,this.onFaceMat);w.position.y=-.04,w.castShadow=!0,w.receiveShadow=!0,f.add(w);const x=new G(this.tileInlayGeom,this.onInlayMat);x.position.y=-.058,f.add(x),this.tilesGroup.add(f),r.push({r:s,c:a,value:0,pivotGroup:f,offFaceMat:_,pressedRing:d,pressedMat:u,isPressed:!1,isFlipping:!1,startRotX:0,endRotX:0})}this.tiles.push(r)}}applySnapshot(t,e){var d;const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=yh(n)!==this.boardSignature||this.tiles.length!==(n.rows||4);a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle",c=new Set,h=new Set;if(s.type==="press"){if(Array.isArray(s.pressed))for(const[f,m]of s.pressed)c.add(ia(f,m));if(!l&&Array.isArray(s.flipped))for(const[f,m]of s.flipped)h.add(ia(f,m))}this.solvedRimMesh&&this.solvedRimMat&&(this.solvedRimMesh.visible=this.solved,this.solvedRimMat.emissiveIntensity=this.solved?.55:0);const u=n.grid??[];for(let f=0;f<this.rows;f++)for(let m=0;m<this.cols;m++){const _=this.tiles[f][m],g=Number(((d=u[f])==null?void 0:d[m])??0)===1?1:0,p=ia(f,m),w=!l&&(h.has(p)||g!==_.value);_.value=g,_.isPressed=c.has(p),_.pressedRing.visible=_.isPressed,w?(_.isFlipping=!0,_.endRotX=g===1?Math.PI:Math.PI*2,_.startRotX=_.endRotX-Math.PI):(_.isFlipping=!1,_.startRotX=g===1?Math.PI:0,_.endRotX=_.startRotX),this.solved?(_.offFaceMat.color.setHex(998198),_.offFaceMat.emissive.setHex(1096065),_.offFaceMat.emissiveIntensity=.28):(_.offFaceMat.color.setHex(1976635),_.offFaceMat.emissive.setHex(0),_.offFaceMat.emissiveIntensity=0)}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=qs(t);for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const s=this.tiles[n][i];s.isFlipping&&t<1?(s.pivotGroup.rotation.x=Ot(s.startRotX,s.endRotX,e),s.pivotGroup.rotation.z=Math.sin(t*Math.PI)*.16,s.pivotGroup.position.y=na+Math.sin(t*Math.PI)*.34):(s.isFlipping=!1,s.pivotGroup.rotation.x=s.value===1?Math.PI:0,s.pivotGroup.rotation.z=0,s.pivotGroup.position.y=na)}}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.72+.28*Math.sin(this.clockSec*5);for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const s=this.tiles[n][i];if(s.isPressed&&s.pressedRing.visible&&(s.pressedMat.emissiveIntensity=.65+.5*e),this.solved&&this.animDuration===0){const r=.5+.5*Math.sin(this.clockSec*2.6-(n+i)*.4);s.offFaceMat.emissiveIntensity=.2+.18*r}}this.solved&&this.animDuration===0&&this.solvedRimMat&&(this.solvedRimMat.emissiveIntensity=.45+.25*Math.sin(this.clockSec*2.8))}dispose(){var t,e,n,i,s,r,a,l,c,h,u;vt(this.root),this.root.clear(),(t=this.socketPadGeom)==null||t.dispose(),(e=this.tileCoreGeom)==null||e.dispose(),(n=this.tileFaceGeom)==null||n.dispose(),(i=this.tileInlayGeom)==null||i.dispose(),(s=this.pressedRingGeom)==null||s.dispose(),(r=this.socketMatA)==null||r.dispose(),(a=this.socketMatB)==null||a.dispose(),(l=this.coreRimMat)==null||l.dispose(),(c=this.offInlayMat)==null||c.dispose(),(h=this.onFaceMat)==null||h.dispose(),(u=this.onInlayMat)==null||u.dispose(),this.socketPadGeom=null,this.tileCoreGeom=null,this.tileFaceGeom=null,this.tileInlayGeom=null,this.pressedRingGeom=null,this.socketMatA=null,this.socketMatB=null,this.coreRimMat=null,this.offInlayMat=null,this.onFaceMat=null,this.onInlayMat=null,this.tiles=[],this.solvedRimMesh=null,this.solvedRimMat=null}}Pe("flip",()=>new Mv);const vn=.08,Uu=.3,Dn=vn+Uu-.045,xv=.92;function Sh(o){var a,l;const t=o.rows||7,e=o.cols||7,n=o.variant||"custom",i=((a=o.target)==null?void 0:a[0])??0,s=((l=o.target)==null?void 0:l[1])??0,r=(o.grid??[]).map(c=>(c??[]).map(h=>h==="void"?".":"#").join("")).join("/");return`${t}x${e}|${n}|t:${i},${s}|${r}`}function $i(o,t){return`${o},${t}`}class yv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"marblesGroup",new at);M(this,"marbles",[]);M(this,"rimMat",null);M(this,"victoryHalo",null);M(this,"victoryHaloMat",null);M(this,"rows",7);M(this,"cols",7);M(this,"targetRC",[3,3]);M(this,"boardSignature","");M(this,"solved",!1);M(this,"deadlock",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"woodCellGeom",null);M(this,"woodSkirtGeom",null);M(this,"dimpleGeom",null);M(this,"collarGeom",null);M(this,"targetRingGeom",null);M(this,"targetDiscGeom",null);M(this,"rimBarXGeom",null);M(this,"rimBarZGeom",null);M(this,"marbleGeom",null);M(this,"haloGeom",null);M(this,"woodTopMat",null);M(this,"woodSkirtMat",null);M(this,"dimpleMat",null);M(this,"collarMat",null);M(this,"targetBrassMat",null)}init(t,e){const n=e.state,i=Math.max(5,n.rows||5,n.cols||5);Ee(t,{backgroundHex:1117193,keyPosition:[i*.95,i*1.48,i*1],shadowExtent:i*.82}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.marblesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,n=Math.max(5,e.rows||5,e.cols||5);return{position:[0,n*1.18+.9,n*.88+.6],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.woodCellGeom=rt(1.06,.28,1.06,.08,2),this.woodCellGeom.userData.shared=!0,this.woodSkirtGeom=rt(1.2,.18,1.2,.1,2),this.woodSkirtGeom.userData.shared=!0,this.dimpleGeom=new de(.32,.21,.055,22),this.dimpleGeom.userData.shared=!0,this.collarGeom=new ue(.33,.032,8,24),this.collarGeom.rotateX(Math.PI/2),this.collarGeom.userData.shared=!0,this.targetRingGeom=new ue(.39,.042,12,32),this.targetRingGeom.rotateX(Math.PI/2),this.targetRingGeom.userData.shared=!0,this.targetDiscGeom=new de(.16,.16,.012,20),this.targetDiscGeom.userData.shared=!0,this.rimBarXGeom=rt(1.14,.1,.09,.025,1),this.rimBarXGeom.userData.shared=!0,this.rimBarZGeom=rt(.09,.1,1.14,.025,1),this.rimBarZGeom.userData.shared=!0,this.marbleGeom=new He(Uu,24,18),this.marbleGeom.userData.shared=!0,this.haloGeom=new ue(.42,.036,12,32),this.haloGeom.rotateX(Math.PI/2),this.haloGeom.userData.shared=!0,this.woodTopMat=new k({color:4860952,roughness:.48,metalness:.06}),this.woodTopMat.userData.shared=!0,this.woodSkirtMat=new k({color:2758156,roughness:.62,metalness:.08}),this.woodSkirtMat.userData.shared=!0,this.dimpleMat=new k({color:1707270,roughness:.78,metalness:.04}),this.dimpleMat.userData.shared=!0,this.collarMat=new k({color:6043165,roughness:.42,metalness:.08}),this.collarMat.userData.shared=!0,this.targetBrassMat=new k({color:16096779,emissive:7877903,emissiveIntensity:.32,roughness:.2,metalness:.85}),this.targetBrassMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){var a,l;vt(this.staticGroup),this.staticGroup.clear(),vt(this.marblesGroup),this.marblesGroup.clear(),this.marbles=[],this.rimMat=null,this.victoryHalo=null,this.victoryHaloMat=null;const e=t.state;this.rows=Math.max(1,e.rows||7),this.cols=Math.max(1,e.cols||7),this.targetRC=[((a=e.target)==null?void 0:a[0])??0,((l=e.target)==null?void 0:l[1])??0],this.boardSignature=Sh(e);const n=e.grid??[],i=(c,h)=>{var u;return c>=0&&c<this.rows&&h>=0&&h<this.cols&&((u=n[c])==null?void 0:u[h])!=="void"};this.rimMat=new k({color:2955277,emissive:0,emissiveIntensity:0,roughness:.42,metalness:.24});for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){if(!i(c,h))continue;const[u,d]=this.gridToWorld(c,h),f=new G(this.woodSkirtGeom,this.woodSkirtMat);f.position.set(u,-.18,d),f.receiveShadow=!0,this.staticGroup.add(f);const m=new G(this.woodCellGeom,this.woodTopMat);m.position.set(u,-.06,d),m.receiveShadow=!0,m.castShadow=!0,this.staticGroup.add(m);const _=new G(this.dimpleGeom,this.dimpleMat);_.position.set(u,vn-.012,d),_.receiveShadow=!0,this.staticGroup.add(_);const g=new G(this.collarGeom,this.collarMat);if(g.position.set(u,vn+.005,d),this.staticGroup.add(g),c===this.targetRC[0]&&h===this.targetRC[1]){const p=new G(this.targetRingGeom,this.targetBrassMat);p.position.set(u,vn+.015,d),this.staticGroup.add(p);const w=new G(this.targetDiscGeom,this.targetBrassMat);w.position.set(u,vn+.018,d),this.staticGroup.add(w)}if(!i(c-1,h)){const p=new G(this.rimBarXGeom,this.rimMat);p.position.set(u,vn-.02,d-.54),this.staticGroup.add(p)}if(!i(c+1,h)){const p=new G(this.rimBarXGeom,this.rimMat);p.position.set(u,vn-.02,d+.54),this.staticGroup.add(p)}if(!i(c,h-1)){const p=new G(this.rimBarZGeom,this.rimMat);p.position.set(u-.54,vn-.02,d),this.staticGroup.add(p)}if(!i(c,h+1)){const p=new G(this.rimBarZGeom,this.rimMat);p.position.set(u+.54,vn-.02,d),this.staticGroup.add(p)}}const[s,r]=this.gridToWorld(this.targetRC[0],this.targetRC[1]);this.victoryHaloMat=new k({color:16638023,emissive:16096779,emissiveIntensity:.95,roughness:.16,metalness:.55}),this.victoryHalo=new G(this.haloGeom,this.victoryHaloMat),this.victoryHalo.position.set(s,Dn+.04,r),this.victoryHalo.visible=!1,this.staticGroup.add(this.victoryHalo)}createMarbleVisual(t,e,n){const[i,s]=this.gridToWorld(t,e),[r,a]=this.gridToWorld(n[0],n[1]),l=n[0]===this.targetRC[0]&&n[1]===this.targetRC[1],c=new gn({color:this.solved&&l?16498468:165063,emissive:this.solved&&l?16096779:this.deadlock?8330525:536393,emissiveIntensity:this.solved&&l?.52:this.deadlock?.24:.12,roughness:.08,metalness:.06,clearcoat:1,clearcoatRoughness:.06}),h=new G(this.marbleGeom,c);return h.position.set(i,Dn,s),h.castShadow=!0,h.receiveShadow=!0,this.marblesGroup.add(h),{mesh:h,mat:c,initX:i,initZ:s,finalRC:n,finalX:r,finalZ:a,jumps:[],captureWindow:null}}applySnapshot(t,e){var d,f,m,_,g,p,w,x,v,T,E;const n=t.state,i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved,this.deadlock=!this.solved&&!!i.deadlock;const a=Sh(n)!==this.boardSignature||this.rimMat===null;a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle";this.rimMat&&(this.deadlock?(this.rimMat.color.setHex(8330525),this.rimMat.emissive.setHex(14427686),this.rimMat.emissiveIntensity=.62):this.solved?(this.rimMat.color.setHex(9584654),this.rimMat.emissive.setHex(16096779),this.rimMat.emissiveIntensity=.42):(this.rimMat.color.setHex(2955277),this.rimMat.emissive.setHex(0),this.rimMat.emissiveIntensity=0)),this.victoryHalo&&(this.victoryHalo.visible=!1,this.victoryHalo.scale.set(1,1,1)),vt(this.marblesGroup),this.marblesGroup.clear(),this.marbles=[];const c=n.grid??[],h=!l&&s.type==="jump"&&Array.isArray(s.moves)&&s.moves.length>0?s.moves:[];let u=!1;if(h.length>0){const y=c.map(b=>[...b]);let A=!0;for(let b=h.length-1;b>=0;b--){const S=h[b],P=(d=S==null?void 0:S.from)==null?void 0:d[0],L=(f=S==null?void 0:S.from)==null?void 0:f[1],U=(m=S==null?void 0:S.over)==null?void 0:m[0],O=(_=S==null?void 0:S.over)==null?void 0:_[1],W=(g=S==null?void 0:S.to)==null?void 0:g[0],F=(p=S==null?void 0:S.to)==null?void 0:p[1];if(P===void 0||U===void 0||W===void 0||((w=y[W])==null?void 0:w[F])!=="peg"||((x=y[U])==null?void 0:x[O])!=="empty"||((v=y[P])==null?void 0:v[L])!=="empty"){A=!1;break}y[W][F]="empty",y[U][O]="peg",y[P][L]="peg"}if(A){u=!0;const b=new Map;for(let P=0;P<this.rows;P++)for(let L=0;L<this.cols;L++)if(((T=y[P])==null?void 0:T[L])==="peg"){const U=this.createMarbleVisual(P,L,[P,L]);b.set($i(P,L),U),this.marbles.push(U)}const S=h.length;for(let P=0;P<S;P++){const L=h[P],U=P/S,O=(P+1)/S,W=$i(L.from[0],L.from[1]),F=$i(L.over[0],L.over[1]),$=$i(L.to[0],L.to[1]),B=b.get(W);if(B){const[et,_t]=this.gridToWorld(L.from[0],L.from[1]),[wt,Gt]=this.gridToWorld(L.to[0],L.to[1]);B.jumps.push({t0:U,t1:O,fromX:et,fromZ:_t,toX:wt,toZ:Gt}),B.finalRC=[L.to[0],L.to[1]],B.finalX=wt,B.finalZ=Gt;const j=L.to[0]===this.targetRC[0]&&L.to[1]===this.targetRC[1];this.solved&&j&&(B.mat.color.setHex(16498468),B.mat.emissive.setHex(16096779),B.mat.emissiveIntensity=.52),b.delete(W),b.set($,B)}const Z=b.get(F);Z&&(Z.captureWindow={t0:U,t1:O},b.delete(F))}}}if(!u){const y=h.length>0?h[h.length-1]:null,A=y?$i(y.to[0],y.to[1]):null;for(let b=0;b<this.rows;b++)for(let S=0;S<this.cols;S++){if(((E=c[b])==null?void 0:E[S])!=="peg")continue;const P=$i(b,S);if(y&&P===A){const L=this.createMarbleVisual(y.from[0],y.from[1],[b,S]),[U,O]=this.gridToWorld(y.from[0],y.from[1]),[W,F]=this.gridToWorld(b,S);L.jumps.push({t0:0,t1:1,fromX:U,fromZ:O,toX:W,toZ:F}),this.marbles.push(L)}else this.marbles.push(this.createMarbleVisual(b,S,[b,S]))}if(y){const b=this.createMarbleVisual(y.over[0],y.over[1],[y.over[0],y.over[1]]);b.captureWindow={t0:0,t1:1},this.marbles.push(b)}}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){for(const e of this.marbles){if(e.captureWindow){const{t0:n,t1:i}=e.captureWindow;if(t<n)e.mesh.visible=!0,e.mesh.scale.set(1,1,1),e.mesh.position.set(e.initX,Dn,e.initZ),e.mat.transparent=!1,e.mat.opacity=1;else if(t>=i)e.mesh.visible=!1,e.mesh.scale.set(1,1,1),e.mat.transparent=!1,e.mat.opacity=1;else{const s=(t-n)/Math.max(1e-6,i-n),r=ye(ze((s-.15)/.78,0,1)),a=Ot(1,.05,r);e.mesh.visible=!0,e.mesh.scale.set(a,a,a),e.mesh.position.set(e.initX,Ot(Dn,vn-.04,r),e.initZ),e.mat.transparent=!0,e.mat.opacity=Ot(1,0,r)}continue}if(e.mesh.visible=!0,e.mesh.scale.set(1,1,1),e.mat.transparent=!1,e.mat.opacity=1,e.jumps.length===0||t>=1)e.mesh.position.set(e.finalX,Dn,e.finalZ);else{let n=!1;for(let i=0;i<e.jumps.length;i++){const s=e.jumps[i];if(t<s.t0){e.mesh.position.set(s.fromX,Dn,s.fromZ),n=!0;break}if(t>=s.t0&&t<s.t1){const r=(t-s.t0)/Math.max(1e-6,s.t1-s.t0),a=qs(r),l=Ot(s.fromX,s.toX,a),c=Ot(s.fromZ,s.toZ,a),h=Dn+4*xv*r*(1-r);e.mesh.position.set(l,h,c),n=!0;break}}n||e.mesh.position.set(e.finalX,Dn,e.finalZ)}}this.victoryHalo&&(this.victoryHalo.visible=this.solved&&t>=1,this.victoryHalo.visible||this.victoryHalo.scale.set(1,1,1))}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.deadlock&&this.rimMat){const e=.5+.5*Math.sin(this.clockSec*4.2);this.rimMat.emissiveIntensity=.42+.42*e}if(this.solved&&this.animDuration===0&&this.victoryHalo&&this.victoryHaloMat){this.victoryHalo.visible=!0;const e=.5+.5*Math.sin(this.clockSec*3.4),n=.96+.08*e;this.victoryHalo.scale.set(n,1,n),this.victoryHalo.position.y=Dn+.03+.04*e,this.victoryHaloMat.emissiveIntensity=.72+.45*e}}dispose(){var t,e,n,i,s,r,a,l,c,h,u,d,f,m,_;vt(this.root),this.root.clear(),(t=this.woodCellGeom)==null||t.dispose(),(e=this.woodSkirtGeom)==null||e.dispose(),(n=this.dimpleGeom)==null||n.dispose(),(i=this.collarGeom)==null||i.dispose(),(s=this.targetRingGeom)==null||s.dispose(),(r=this.targetDiscGeom)==null||r.dispose(),(a=this.rimBarXGeom)==null||a.dispose(),(l=this.rimBarZGeom)==null||l.dispose(),(c=this.marbleGeom)==null||c.dispose(),(h=this.haloGeom)==null||h.dispose(),(u=this.woodTopMat)==null||u.dispose(),(d=this.woodSkirtMat)==null||d.dispose(),(f=this.dimpleMat)==null||f.dispose(),(m=this.collarMat)==null||m.dispose(),(_=this.targetBrassMat)==null||_.dispose(),this.woodCellGeom=null,this.woodSkirtGeom=null,this.dimpleGeom=null,this.collarGeom=null,this.targetRingGeom=null,this.targetDiscGeom=null,this.rimBarXGeom=null,this.rimBarZGeom=null,this.marbleGeom=null,this.haloGeom=null,this.woodTopMat=null,this.woodSkirtMat=null,this.dimpleMat=null,this.collarMat=null,this.targetBrassMat=null,this.marbles=[],this.rimMat=null,this.victoryHalo=null,this.victoryHaloMat=null}}Pe("pegs",()=>new yv);const Es=1.02,Xn=0,wh=.22,Xi=.24,Is=.04,il=.14,Yi=Is+il*.5;function Uo(o,t){return`${o},${t}`}function sa(o,t,e){return`${o}:${t},${e}`}function Ls(o){return!o||typeof o.state!="object"||o.state===null?{}:o.state}function bh(o){const t=Ls(o),e=typeof t.rows=="number"&&t.rows>0?t.rows:0,n=typeof t.cols=="number"&&t.cols>0?t.cols:0,s=(Array.isArray(t.cells)?t.cells:[]).map(r=>Array.isArray(r)?r.map(a=>{if(a==null)return"w";const l=typeof a.down=="number"?String(a.down):"",c=typeof a.across=="number"?String(a.across):"";return!l&&!c?"x":`${l}\\${c}`}).join(","):"").join(";");return`${e}x${n}|${s}`}class Sv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"cluesGroup",new at);M(this,"cellsGroup",new at);M(this,"clueVisuals",[]);M(this,"whiteVisuals",[]);M(this,"whiteByCoord",new Map);M(this,"rows",5);M(this,"cols",5);M(this,"boardSignature","");M(this,"solved",!1);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"wallGeom",null);M(this,"clueBodyGeom",null);M(this,"clueFaceGeom",null);M(this,"clueGrooveGeom",null);M(this,"trimHGeom",null);M(this,"trimVGeom",null);M(this,"wellGeom",null);M(this,"capGeom",null);M(this,"digitPlaneGeom",null);M(this,"conflictRingGeom",null);M(this,"wallMat",null);M(this,"clueBodyMat",null);M(this,"grooveMat",null);M(this,"wellMat",null);M(this,"trimNormMat",null);M(this,"trimSatMat",null);M(this,"trimConfMat",null);M(this,"clueMaterials",new Map);M(this,"digitMaterials",new Map);M(this,"colorCapNorm",new It(16710903));M(this,"colorCapSolvedA",new It(15531509));M(this,"colorCapSolvedB",new It(13761253));M(this,"colorCapConflict",new It(16704226));M(this,"colorEmissiveSolvedA",new It(1096065));M(this,"colorEmissiveSolvedB",new It(16096779));M(this,"tmpColor",new It)}init(t,e){const n=Ls(e),i=this.computeVisualSpan(n);Ee(t,{backgroundHex:725536,keyPosition:[i*.85,i*1.45,i*.92],shadowExtent:i*.75}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.cellsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}computeVisualSpan(t){const e=typeof t.rows=="number"&&t.rows>0?t.rows:5,n=typeof t.cols=="number"&&t.cols>0?t.cols:5;return Math.max(6.2,Math.max(e,n)*Es+1.4)}getCameraPreset(t){const e=Ls(t),n=this.computeVisualSpan(e);return{position:[0,n*1.16+.65,n*.68+.45],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.wallGeom=rt(.94,wh,.94,.055,2),this.wallGeom.userData.shared=!0,this.clueBodyGeom=rt(.94,Xi,.94,.055,2),this.clueBodyGeom.userData.shared=!0,this.clueFaceGeom=new fe(.84,.84),this.clueFaceGeom.rotateX(-Math.PI/2),this.clueFaceGeom.userData.shared=!0,this.clueGrooveGeom=new se(1.06,.014,.028),this.clueGrooveGeom.rotateY(-Math.PI/4),this.clueGrooveGeom.userData.shared=!0,this.trimHGeom=rt(.76,.042,.072,.015,1),this.trimHGeom.userData.shared=!0,this.trimVGeom=rt(.072,.042,.76,.015,1),this.trimVGeom.userData.shared=!0,this.wellGeom=rt(.92,.07,.92,.03,1),this.wellGeom.userData.shared=!0,this.capGeom=rt(.82,il,.82,.055,2),this.capGeom.userData.shared=!0,this.digitPlaneGeom=new fe(.68,.68),this.digitPlaneGeom.rotateX(-Math.PI/2),this.digitPlaneGeom.userData.shared=!0,this.conflictRingGeom=new cr(.41,.48,4),this.conflictRingGeom.rotateZ(Math.PI/4),this.conflictRingGeom.rotateX(-Math.PI/2),this.conflictRingGeom.userData.shared=!0,this.wallMat=new k({color:1712946,roughness:.56,metalness:.24}),this.wallMat.userData.shared=!0,this.clueBodyMat=new k({color:2372167,roughness:.46,metalness:.22}),this.clueBodyMat.userData.shared=!0,this.grooveMat=new k({color:725536,roughness:.78,metalness:.12}),this.grooveMat.userData.shared=!0,this.wellMat=new k({color:15328213,roughness:.62,metalness:.02}),this.wellMat.userData.shared=!0,this.trimNormMat=new k({color:3359061,roughness:.52,metalness:.25}),this.trimNormMat.userData.shared=!0,this.trimSatMat=new k({color:1096065,emissive:1096065,emissiveIntensity:.72,roughness:.28,metalness:.12}),this.trimSatMat.userData.shared=!0,this.trimConfMat=new k({color:15680580,emissive:14427686,emissiveIntensity:.65,roughness:.3,metalness:.12}),this.trimConfMat.userData.shared=!0,this.buildDigitMaterials()}buildDigitMaterials(){const t={norm:{fg:"#1e293b",glow:"rgba(15, 23, 42, 0.08)",emissive:0},conflict:{fg:"#991b1b",glow:"rgba(220, 38, 38, 0.32)",emissive:14427686},solved:{fg:"#065f46",glow:"rgba(16, 185, 129, 0.28)",emissive:1096065}};for(let e=1;e<=9;e++)for(const n of["norm","conflict","solved"]){const i=t[n],s=be(192,192,(a,l,c)=>{a.fillStyle=i.fg,a.font="800 124px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.shadowColor=i.glow,a.shadowBlur=8,a.fillText(String(e),l/2,c/2+5)}),r=new k({map:s,transparent:!0,roughness:.28,metalness:.05,depthWrite:!1,emissive:i.emissive,emissiveMap:n==="norm"?null:s,emissiveIntensity:n==="norm"?0:.28});r.userData.shared=!0,this.digitMaterials.set(`${n}:${e}`,r)}}getClueFaceMaterial(t,e,n,i,s,r){const c=`${t??"-"}|${e??"-"}|${s?"c":n?"s":"n"}|${r?"c":i?"s":"n"}`,h=this.clueMaterials.get(c);if(h)return h;const u=be(256,256,(f,m,_)=>{f.beginPath(),f.moveTo(0,0),f.lineTo(0,_),f.lineTo(m,_),f.closePath(),f.fillStyle=t===null?"#162030":s?"#4c1d24":n?"#0f3d33":"#1d293b",f.fill(),f.beginPath(),f.moveTo(0,0),f.lineTo(m,0),f.lineTo(m,_),f.closePath(),f.fillStyle=e===null?"#1a2436":r?"#55212a":i?"#13473b":"#273549",f.fill(),f.strokeStyle="#475569",f.lineWidth=6,f.beginPath(),f.moveTo(4,4),f.lineTo(m-4,_-4),f.stroke(),f.strokeStyle="rgba(148, 163, 184, 0.24)",f.lineWidth=5,f.strokeRect(3,3,m-6,_-6),f.textAlign="center",f.textBaseline="middle",t!==null&&(f.fillStyle=s?"#fca5a5":n?"#6ee7b7":"#f1f5f9",f.font=t>=10?"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 78px ui-sans-serif, system-ui, -apple-system, sans-serif",f.fillText(String(t),m*.29,_*.74)),e!==null&&(f.fillStyle=r?"#fca5a5":i?"#6ee7b7":"#f1f5f9",f.font=e>=10?"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 78px ui-sans-serif, system-ui, -apple-system, sans-serif",f.fillText(String(e),m*.71,_*.29))}),d=new k({map:u,roughness:.36,metalness:.14,emissive:n||i?366185:0,emissiveIntensity:n&&i?.14:n||i?.08:0});return d.userData.shared=!0,this.clueMaterials.set(c,d),d}cellWorldXZ(t,e){const n=(e-(this.cols-1)*.5)*Es,i=(t-(this.rows-1)*.5)*Es;return[n,i]}rebuildBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.cluesGroup),this.cluesGroup.clear(),vt(this.cellsGroup),this.cellsGroup.clear(),this.clueVisuals=[],this.whiteVisuals=[],this.whiteByCoord.clear();const e=Ls(t);this.rows=typeof e.rows=="number"&&e.rows>0?e.rows:5,this.cols=typeof e.cols=="number"&&e.cols>0?e.cols:5,this.boardSignature=bh(t);const n=this.cols*Es,i=this.rows*Es,s=new G(rt(n+.86,.38,i+.86,.16,2),new k({color:988970,roughness:.74,metalness:.24}));s.position.set(0,Xn-.19,0),s.receiveShadow=!0,this.staticGroup.add(s);const r=new G(rt(n+.34,.1,i+.34,.06,1),new k({color:1976635,roughness:.58,metalness:.28}));r.position.set(0,Xn-.02,0),r.receiveShadow=!0,this.staticGroup.add(r);const a=Array.isArray(e.cells)?e.cells:[];for(let l=0;l<this.rows;l++){const c=Array.isArray(a[l])?a[l]:[];for(let h=0;h<this.cols;h++){const u=c[h]??null,[d,f]=this.cellWorldXZ(l,h);if(u===null){const E=new G(this.wellGeom,this.wellMat);E.position.set(d,Is-.035,f),E.receiveShadow=!0,this.staticGroup.add(E);const y=new at;y.position.set(d,Yi,f),y.visible=!1;const A=new k({color:this.colorCapNorm.getHex(),roughness:.32,metalness:.04}),b=new G(this.capGeom,A);b.castShadow=!0,b.receiveShadow=!0,y.add(b);const S=this.digitMaterials.get("norm:1"),P=new G(this.digitPlaneGeom,S);P.position.y=il*.5+.004,y.add(P),this.cellsGroup.add(y);const L=new k({color:15680580,emissive:14427686,emissiveIntensity:.95,roughness:.25,transparent:!0,opacity:.92,side:fn}),U=new G(this.conflictRingGeom,L);U.position.set(d,Is+.012,f),U.visible=!1,this.cellsGroup.add(U);const O={r:l,c:h,value:0,inConflict:!1,capGroup:y,capMesh:b,capMat:A,digitMesh:P,conflictRing:U,conflictMat:L,animKind:"none"};this.whiteVisuals.push(O),this.whiteByCoord.set(Uo(l,h),O);continue}const m=typeof u.down=="number"?u.down:null,_=typeof u.across=="number"?u.across:null;if(m===null&&_===null){const E=new G(this.wallGeom,this.wallMat);E.position.set(d,Xn+wh*.5,f),E.castShadow=!0,E.receiveShadow=!0,this.staticGroup.add(E);continue}const g=new G(this.clueBodyGeom,this.clueBodyMat);g.position.set(d,Xn+Xi*.5,f),g.castShadow=!0,g.receiveShadow=!0,this.cluesGroup.add(g);const p=this.getClueFaceMaterial(m,_,!1,!1,!1,!1),w=new G(this.clueFaceGeom,p);w.position.set(d,Xn+Xi+.003,f),this.cluesGroup.add(w);const x=new G(this.clueGrooveGeom,this.grooveMat);x.position.set(d,Xn+Xi+.002,f),this.cluesGroup.add(x);let v=null;_!==null&&(v=new G(this.trimVGeom,this.trimNormMat),v.position.set(d+.445,Xn+Xi-.015,f),this.cluesGroup.add(v));let T=null;m!==null&&(T=new G(this.trimHGeom,this.trimNormMat),T.position.set(d,Xn+Xi-.015,f+.445),this.cluesGroup.add(T)),this.clueVisuals.push({r:l,c:h,down:m,across:_,faceMesh:w,acrossTrim:v,downTrim:T,downSat:!1,acrossSat:!1,downConf:!1,acrossConf:!1})}}}applySnapshot(t,e){var f;const n=Ls(t),i=t.meta??{},s=t.anim_hint??{};this.solved=!!i.solved;const a=bh(t)!==this.boardSignature||this.wallGeom===null;this.wallGeom===null&&this.initSharedAssets(),a&&this.rebuildBoard(t);const l=a||e<=0||s.type==="idle",c=new Map;if(Array.isArray(n.satisfied_runs))for(const m of n.satisfied_runs)m&&typeof m.r=="number"&&typeof m.c=="number"&&c.set(sa(m.dir,m.r,m.c),m);for(const m of this.clueVisuals){const _=m.down!==null?c.get(sa("down",m.r,m.c)):void 0,g=m.across!==null?c.get(sa("across",m.r,m.c)):void 0,p=!!(_!=null&&_.satisfied),w=!!(g!=null&&g.satisfied),x=!!(_!=null&&_.conflict),v=!!(g!=null&&g.conflict);(a||p!==m.downSat||w!==m.acrossSat||x!==m.downConf||v!==m.acrossConf)&&(m.downSat=p,m.acrossSat=w,m.downConf=x,m.acrossConf=v,m.faceMesh.material=this.getClueFaceMaterial(m.down,m.across,p,w,x,v)),m.acrossTrim&&(m.acrossTrim.material=v?this.trimConfMat:w?this.trimSatMat:this.trimNormMat),m.downTrim&&(m.downTrim.material=x?this.trimConfMat:p?this.trimSatMat:this.trimNormMat)}const h=new Set;if(Array.isArray(n.conflicts))for(const m of n.conflicts)Array.isArray(m)&&m.length>=2&&h.add(Uo(m[0],m[1]));const u=new Map;if(!l&&(s.type==="set_cells"||s.type==="clear_board"||s.type==="solved")&&Array.isArray(s.cells))for(const m of s.cells)m&&typeof m.r=="number"&&typeof m.c=="number"&&u.set(Uo(m.r,m.c),m);const d=Array.isArray(n.grid)?n.grid:[];for(const m of this.whiteVisuals){const _=(f=d[m.r])==null?void 0:f[m.c],g=typeof _=="number"&&_>=1&&_<=9?_:0,p=Uo(m.r,m.c),w=u.get(p),x=typeof(w==null?void 0:w.prev)=="number"?w.prev:m.value,v=g!==m.value,T=!this.solved&&h.has(p);if(m.value=g,m.inConflict=T,!l&&(w!==void 0||v)?g>0&&g!==x?m.animKind="pop":g===0&&x>0?m.animKind="shrink":m.animKind="none":m.animKind="none",g>0){const E=this.solved?"solved":T?"conflict":"norm",y=this.digitMaterials.get(`${E}:${g}`);y&&(m.digitMesh.material=y)}this.solved?(m.capMat.color.copy(this.colorCapSolvedA),m.capMat.emissive.copy(this.colorEmissiveSolvedA),m.capMat.emissiveIntensity=.22):T?(m.capMat.color.copy(this.colorCapConflict),m.capMat.emissive.setHex(14427686),m.capMat.emissiveIntensity=.28):(m.capMat.color.copy(this.colorCapNorm),m.capMat.emissive.setHex(0),m.capMat.emissiveIntensity=0),m.conflictRing.visible=T,m.capGroup.visible=g>0||m.animKind==="shrink"}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.syncAnimation(this.animDuration===0?1:0)}syncAnimation(t){const e=ye(t),n=t<1?Math.sin(t*Math.PI)*.08:0;for(const i of this.whiteVisuals)if(i.animKind==="pop"){i.capGroup.visible=!0;const s=Ot(.56,1,e)+n,r=Ot(.12,1,e)+n*.6;i.capGroup.scale.set(s,r,s),i.capGroup.position.y=Ot(Is+.02,Yi,e)+n*.45,t>=1&&(i.animKind="none")}else if(i.animKind==="shrink")if(t>=1)i.capGroup.visible=!1,i.capGroup.scale.set(1,1,1),i.capGroup.position.y=Yi,i.animKind="none";else{i.capGroup.visible=!0;const s=Ot(1,.08,e);i.capGroup.scale.set(s,s,s),i.capGroup.position.y=Ot(Yi,Is+.01,e)}else i.capGroup.visible=i.value>0,i.capGroup.scale.set(1,1,1),i.capGroup.position.y=Yi}update(t){if(!Number.isFinite(t)||t<0||(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.animDuration>0))return;if(this.solved){for(const n of this.whiteVisuals){if(n.value<=0)continue;const i=.5+.5*Math.sin(this.clockSec*3.1-(n.r+n.c)*.42);this.tmpColor.lerpColors(this.colorCapSolvedA,this.colorCapSolvedB,i),n.capMat.color.copy(this.tmpColor),this.tmpColor.lerpColors(this.colorEmissiveSolvedA,this.colorEmissiveSolvedB,i*.35),n.capMat.emissive.copy(this.tmpColor),n.capMat.emissiveIntensity=.14+.24*i,n.capGroup.position.y=Yi+.025*i}return}const e=.5+.5*Math.sin(this.clockSec*5.2);for(const n of this.whiteVisuals)n.inConflict&&(n.conflictMat.emissiveIntensity=.55+.65*e,n.conflictMat.opacity=.68+.28*e,n.value>0&&(n.capMat.emissiveIntensity=.18+.22*e))}dispose(){var t,e,n,i,s,r,a,l,c,h,u,d,f,m,_,g,p;vt(this.root),this.staticGroup.clear(),this.cluesGroup.clear(),this.cellsGroup.clear(),this.root.clear(),(t=this.wallGeom)==null||t.dispose(),(e=this.clueBodyGeom)==null||e.dispose(),(n=this.clueFaceGeom)==null||n.dispose(),(i=this.clueGrooveGeom)==null||i.dispose(),(s=this.trimHGeom)==null||s.dispose(),(r=this.trimVGeom)==null||r.dispose(),(a=this.wellGeom)==null||a.dispose(),(l=this.capGeom)==null||l.dispose(),(c=this.digitPlaneGeom)==null||c.dispose(),(h=this.conflictRingGeom)==null||h.dispose(),(u=this.wallMat)==null||u.dispose(),(d=this.clueBodyMat)==null||d.dispose(),(f=this.grooveMat)==null||f.dispose(),(m=this.wellMat)==null||m.dispose(),(_=this.trimNormMat)==null||_.dispose(),(g=this.trimSatMat)==null||g.dispose(),(p=this.trimConfMat)==null||p.dispose(),this.wallGeom=null,this.clueBodyGeom=null,this.clueFaceGeom=null,this.clueGrooveGeom=null,this.trimHGeom=null,this.trimVGeom=null,this.wellGeom=null,this.capGeom=null,this.digitPlaneGeom=null,this.conflictRingGeom=null,this.wallMat=null,this.clueBodyMat=null,this.grooveMat=null,this.wellMat=null,this.trimNormMat=null,this.trimSatMat=null,this.trimConfMat=null,Ae(this.clueMaterials),Ae(this.digitMaterials),this.clueVisuals=[],this.whiteVisuals=[],this.whiteByCoord.clear(),this.boardSignature="",this.solved=!1,this.animElapsed=0,this.animDuration=0}}Pe("kakuro",()=>new Sv);const _i=.08,ku=.4,fi=.44,wv=ku*fi,ui=_i+wv-.015,bv=_i+.022,Yn=.44,Ts=.24,oa=6;function Xo(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function Eh(o,t){return typeof o=="number"&&Number.isFinite(o)&&o>=1?Math.floor(o):t}function Th(o,t){return typeof o=="number"&&Number.isFinite(o)&&o>=0?Math.floor(o):t}function sl(o){return o==="W"?"W":o==="B"?"B":"."}function Ah(o,t,e){const n=[],i=Array.isArray(o)?o:[];for(let s=0;s<t;s++){const r=i[s],a=[];if(typeof r=="string")for(let l=0;l<e;l++)a.push(sl(r.charAt(l)));else if(Array.isArray(r))for(let l=0;l<e;l++)a.push(sl(r[l]));else for(let l=0;l<e;l++)a.push(".");n.push(a)}return n}function Ev(o,t,e){if(!Array.isArray(o))return[];const n=[];for(const i of o){if(!Array.isArray(i)||i.length<2)continue;const s=i[0],r=i[1];typeof s=="number"&&typeof r=="number"&&Number.isInteger(s)&&Number.isInteger(r)&&s>=0&&s<t-1&&r>=0&&r<e-1&&n.push([s,r])}return n}function Tv(o){if(!Array.isArray(o))return[];const t=[];for(const e of o){if(!Xo(e))continue;const n=e.r,i=e.c,s=e.color,r=e.prev;typeof n=="number"&&typeof i=="number"&&Number.isInteger(n)&&Number.isInteger(i)&&typeof s=="string"&&t.push({r:n,c:i,color:s,prev:typeof r=="string"?r:void 0})}return t}function Yo(o){const t=Xo(o.state)?o.state:{},e=Xo(o.meta)?o.meta:{},n=Xo(o.anim_hint)?o.anim_hint:{},i=Eh(t.rows,6),s=Eh(t.cols,6),r=Ah(t.givens,i,s),a=Ah(t.grid,i,s),l=Ev(t.violations_2x2,i,s),c=Th(t.white_components,0),h=Th(t.black_components,0),u=e.solved===!0,d=typeof n.type=="string"?n.type:"idle",f=Tv(n.cells);return{rows:i,cols:s,givens:r,grid:a,violations:l,whiteComponents:c,blackComponents:h,solved:u,hintType:d,hintCells:f}}function Rh(o){const t=Yo(o),e=t.givens.map(n=>n.join("")).join("/");return`${t.rows}x${t.cols}|g:${e}`}function Av(o){const t=ze(o,0,1);return t>=1?1:1-Math.exp(-6.2*t)*Math.cos(t*Math.PI*2.5)}function Ch(o,t){return`${o},${t}`}class Rv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"violationsGroup",new at);M(this,"stonesGroup",new at);M(this,"statusGroup",new at);M(this,"cells",[]);M(this,"violationPool",[]);M(this,"activeViolations",0);M(this,"whitePips",[]);M(this,"blackPips",[]);M(this,"trimMat",null);M(this,"rows",6);M(this,"cols",6);M(this,"boardSignature","");M(this,"solved",!1);M(this,"whiteComponents",0);M(this,"blackComponents",0);M(this,"animElapsed",0);M(this,"animDuration",0);M(this,"clockSec",0);M(this,"tileGeom",null);M(this,"seatGeom",null);M(this,"stoneGeom",null);M(this,"collarGeom",null);M(this,"violBarHGeom",null);M(this,"violBarVGeom",null);M(this,"violPadGeom",null);M(this,"pipBezelGeom",null);M(this,"pipBulbGeom",null);M(this,"legendDiscGeom",null);M(this,"woodFrameMat",null);M(this,"woodPlinthMat",null);M(this,"groutMat",null);M(this,"tileMatA",null);M(this,"tileMatB",null);M(this,"seatMat",null);M(this,"whiteStoneMat",null);M(this,"blackStoneMat",null);M(this,"collarMat",null);M(this,"pipBezelMat",null)}init(t,e){const n=Yo(e),i=Math.max(6,n.rows,n.cols);Ee(t,{backgroundHex:988185,keyPosition:[i*.95,i*1.55,i*1.05],keyIntensity:1.5,shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.violationsGroup),this.root.add(this.stonesGroup),this.root.add(this.statusGroup),this.initSharedAssets(),this.rebuildBoard(n,Rh(e)),this.applySnapshot(e,0)}getCameraPreset(t){const e=Yo(t),n=Math.max(6,e.rows,e.cols);return{position:[0,n*1.2+.9,n*.85+.65],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.tileGeom=rt(.94,.06,.94,.025,1),this.tileGeom.userData.shared=!0,this.seatGeom=new de(.35,.31,.008,24),this.seatGeom.userData.shared=!0,this.stoneGeom=new He(ku,28,18),this.stoneGeom.userData.shared=!0,this.collarGeom=new ue(.425,.03,10,32),this.collarGeom.rotateX(Math.PI/2),this.collarGeom.userData.shared=!0,this.violBarHGeom=rt(2.04,.045,.085,.016,1),this.violBarHGeom.userData.shared=!0,this.violBarVGeom=rt(.085,.045,2.04,.016,1),this.violBarVGeom.userData.shared=!0,this.violPadGeom=new fe(1.94,1.94),this.violPadGeom.rotateX(-Math.PI/2),this.violPadGeom.userData.shared=!0,this.pipBezelGeom=new ue(.105,.02,8,20),this.pipBezelGeom.rotateX(Math.PI/2),this.pipBezelGeom.userData.shared=!0,this.pipBulbGeom=new He(.088,14,10),this.pipBulbGeom.userData.shared=!0,this.legendDiscGeom=new de(.135,.145,.04,22),this.legendDiscGeom.userData.shared=!0,this.woodFrameMat=new k({color:9067058,roughness:.44,metalness:.05}),this.woodFrameMat.userData.shared=!0,this.woodPlinthMat=new k({color:5387291,roughness:.58,metalness:.06}),this.woodPlinthMat.userData.shared=!0,this.groutMat=new k({color:4608330,roughness:.88,metalness:.04}),this.groutMat.userData.shared=!0,this.tileMatA=new k({color:8293763,roughness:.82,metalness:.03}),this.tileMatA.userData.shared=!0,this.tileMatB=new k({color:7635833,roughness:.84,metalness:.03}),this.tileMatB.userData.shared=!0,this.seatMat=new k({color:6780268,roughness:.9,metalness:.02}),this.seatMat.userData.shared=!0,this.whiteStoneMat=new gn({color:16183782,roughness:.22,metalness:.02,clearcoat:.38,clearcoatRoughness:.2}),this.whiteStoneMat.userData.shared=!0,this.blackStoneMat=new gn({color:1514274,roughness:.24,metalness:.08,clearcoat:.48,clearcoatRoughness:.16}),this.blackStoneMat.userData.shared=!0,this.collarMat=new k({color:13939306,roughness:.24,metalness:.86,emissive:2891784,emissiveIntensity:.12}),this.collarMat.userData.shared=!0,this.pipBezelMat=new k({color:12163934,roughness:.3,metalness:.78}),this.pipBezelMat.userData.shared=!0}cellWorldXZ(t,e){const n=e-(this.cols-1)*.5,i=t-(this.rows-1)*.5;return[n,i]}clearBoardGroups(){vt(this.staticGroup),this.staticGroup.clear(),vt(this.violationsGroup),this.violationsGroup.clear(),vt(this.stonesGroup),this.stonesGroup.clear(),vt(this.statusGroup),this.statusGroup.clear(),this.cells=[],this.violationPool=[],this.activeViolations=0,this.whitePips=[],this.blackPips=[],this.trimMat=null}rebuildBoard(t,e){this.clearBoardGroups(),this.rows=t.rows,this.cols=t.cols,this.boardSignature=e;const n=this.cols,i=this.rows,s=n+Yn*2+.12,r=i+Yn*2+.12,a=rt(s+.22,.22,r+.22,.08,2),l=new G(a,this.woodPlinthMat??void 0);l.position.set(0,-.15,0),l.receiveShadow=!0,this.staticGroup.add(l);const c=new se(n+.12,.12,i+.12),h=new G(c,this.groutMat??void 0);h.position.set(0,0,0),h.receiveShadow=!0,this.staticGroup.add(h);const u=rt(s,Ts,Yn,.055,2),d=(i+.12+Yn)*.5,f=new G(u,this.woodFrameMat??void 0);f.position.set(0,.06,-d),f.castShadow=!0,f.receiveShadow=!0,this.staticGroup.add(f);const m=new G(rt(s,Ts,Yn,.055,2),this.woodFrameMat??void 0);m.position.set(0,.06,d),m.castShadow=!0,m.receiveShadow=!0,this.staticGroup.add(m);const _=i+.14,g=(n+.12+Yn)*.5,p=new G(rt(Yn,Ts,_,.055,2),this.woodFrameMat??void 0);p.position.set(-g,.06,0),p.castShadow=!0,p.receiveShadow=!0,this.staticGroup.add(p);const w=new G(rt(Yn,Ts,_,.055,2),this.woodFrameMat??void 0);w.position.set(g,.06,0),w.castShadow=!0,w.receiveShadow=!0,this.staticGroup.add(w),this.trimMat=new k({color:12755298,emissive:1096065,emissiveIntensity:0,roughness:.32,metalness:.72});const x=.035,v=.045,T=_i+.01,E=new G(new se(n+.12,x,v),this.trimMat);E.position.set(0,T,-(i*.5+.06)),this.staticGroup.add(E);const y=new G(new se(n+.12,x,v),this.trimMat);y.position.set(0,T,i*.5+.06),this.staticGroup.add(y);const A=new G(new se(v,x,i+.12),this.trimMat);A.position.set(-(n*.5+.06),T,0),this.staticGroup.add(A);const b=new G(new se(v,x,i+.12),this.trimMat);b.position.set(n*.5+.06,T,0),this.staticGroup.add(b);for(let S=0;S<this.rows;S++){const P=[];for(let L=0;L<this.cols;L++){const[U,O]=this.cellWorldXZ(S,L),W=(S+L)%2===0?this.tileMatA:this.tileMatB,F=new G(this.tileGeom??void 0,W??void 0);F.position.set(U,_i-.03,O),F.receiveShadow=!0,this.staticGroup.add(F);const $=new G(this.seatGeom??void 0,this.seatMat??void 0);$.position.set(U,_i+.002,O),$.receiveShadow=!0,this.staticGroup.add($);const B=t.givens[S][L]!==".",Z=new G(this.collarGeom??void 0,this.collarMat??void 0);Z.position.set(U,bv,O),Z.visible=B,Z.receiveShadow=!0,this.stonesGroup.add(Z);const et=new G(this.stoneGeom??void 0,this.whiteStoneMat??void 0);et.position.set(U,ui,O),et.scale.set(1,fi,1),et.castShadow=!0,et.receiveShadow=!0,et.visible=!1,this.stonesGroup.add(et),P.push({r:S,c:L,isGiven:B,color:".",stoneMesh:et,collarMesh:Z,animKind:"none",clearPrevColor:null})}this.cells.push(P)}this.whitePips=this.buildStatusBank(-g,this.whiteStoneMat,"white-status-bank"),this.blackPips=this.buildStatusBank(g,this.blackStoneMat,"black-status-bank")}buildStatusBank(t,e,n){const i=new at;i.name=n;const s=.06+Ts*.5+.008,r=Math.min(.42,(this.rows-.8)/(oa+1)),a=-(oa*r)*.5,l=new G(this.legendDiscGeom??void 0,e??void 0);l.position.set(t,s+.015,a-r*.45),i.add(l);const c=[];for(let h=0;h<oa;h++){const u=a+(h+.55)*r,d=new G(this.pipBezelGeom??void 0,this.pipBezelMat??void 0);d.position.set(t,s+.004,u),i.add(d);const f=new k({color:2502186,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.15}),m=new G(this.pipBulbGeom??void 0,f);m.position.set(t,s+.01,u),m.scale.set(1,.55,1),i.add(m),c.push({bulbMat:f,active:!1,mode:"off"})}return this.statusGroup.add(i),c}ensureViolationFrame(t){for(;this.violationPool.length<=t;){const e=new at,n=new k({color:15680580,emissive:14427686,emissiveIntensity:1.05,roughness:.22,metalness:.12}),i=new or({color:15680580,transparent:!0,opacity:.22,depthWrite:!1}),s=_i+.025,r=new G(this.violBarHGeom??void 0,n);r.position.set(0,s,-.98),e.add(r);const a=new G(this.violBarHGeom??void 0,n);a.position.set(0,s,.98),e.add(a);const l=new G(this.violBarVGeom??void 0,n);l.position.set(-.98,s,0),e.add(l);const c=new G(this.violBarVGeom??void 0,n);c.position.set(.98,s,0),e.add(c);const h=new G(this.violPadGeom??void 0,i);h.position.set(0,_i+.008,0),e.add(h),e.visible=!1,this.violationsGroup.add(e),this.violationPool.push({group:e,barMat:n,padMat:i})}return this.violationPool[t]}syncViolations(t){this.activeViolations=t.length;for(let e=0;e<t.length;e++){const[n,i]=t[e],s=this.ensureViolationFrame(e),[r,a]=this.cellWorldXZ(n,i);s.group.position.set(r+.5,0,a+.5),s.group.visible=!0,s.barMat.emissiveIntensity=1.05,s.padMat.opacity=.22}for(let e=t.length;e<this.violationPool.length;e++)this.violationPool[e].group.visible=!1}syncStatusPips(t,e,n){const i=e>1?Math.min(e,t.length):0;for(let s=0;s<t.length;s++){const r=t[s];n&&s===0?(r.active=!0,r.mode="solved",r.bulbMat.color.setHex(7268279),r.bulbMat.emissive.setHex(1096065),r.bulbMat.emissiveIntensity=.95):e===1&&s===0?(r.active=!0,r.mode="ok",r.bulbMat.color.setHex(3462041),r.bulbMat.emissive.setHex(366185),r.bulbMat.emissiveIntensity=.55):e>1&&s<i?(r.active=!0,r.mode="warn",r.bulbMat.color.setHex(16486972),r.bulbMat.emissive.setHex(15680580),r.bulbMat.emissiveIntensity=.9):(r.active=!1,r.mode="off",r.bulbMat.color.setHex(2502186),r.bulbMat.emissive.setHex(0),r.bulbMat.emissiveIntensity=0)}}materialForColor(t){return(t==="W"?this.whiteStoneMat:this.blackStoneMat)??void 0}applySnapshot(t,e){const n=Yo(t),i=Rh(t);i!==this.boardSignature&&this.rebuildBoard(n,i),this.solved=n.solved,this.whiteComponents=n.whiteComponents,this.blackComponents=n.blackComponents;const s=new Map;for(const l of n.hintCells)s.set(Ch(l.r,l.c),l);const r=e>0&&(n.hintType==="set_cells"||n.hintType==="clear_board"||n.hintType==="solved");let a=!1;for(let l=0;l<this.rows;l++)for(let c=0;c<this.cols;c++){const h=this.cells[l][c],u=h.color,d=n.grid[l][c],f=s.get(Ch(l,c)),m=f!=null&&f.prev?sl(f.prev):u;h.isGiven=n.givens[l][c]!==".",h.collarMesh.visible=h.isGiven,h.color=d,h.animKind="none",h.clearPrevColor=null,r&&(f!==void 0||u!==d)&&(d!=="."&&m==="."?(h.animKind="pop_in",a=!0):d!=="."&&m!=="."&&m!==d?(h.animKind="recolor",a=!0):d==="."&&m!=="."&&(h.animKind="clear_out",h.clearPrevColor=m,a=!0)),this.snapCellVisual(h)}this.syncViolations(n.violations),this.syncStatusPips(this.whitePips,this.whiteComponents,this.solved),this.syncStatusPips(this.blackPips,this.blackComponents,this.solved),this.trimMat&&(this.solved?(this.trimMat.color.setHex(7268279),this.trimMat.emissive.setHex(1096065),this.trimMat.emissiveIntensity=.55):(this.trimMat.color.setHex(12755298),this.trimMat.emissive.setHex(1096065),this.trimMat.emissiveIntensity=0)),r&&a?(this.animElapsed=0,this.animDuration=Math.max(.08,e/1e3),this.syncAnimation(0)):(this.animElapsed=0,this.animDuration=0)}snapCellVisual(t){const[e,n]=this.cellWorldXZ(t.r,t.c);if(t.stoneMesh.position.set(e,ui,n),t.stoneMesh.scale.set(1,fi,1),t.color==="W"||t.color==="B"){const i=this.materialForColor(t.color);i&&(t.stoneMesh.material=i),t.stoneMesh.visible=!0}else t.stoneMesh.visible=!1}syncAnimation(t){const e=ze(t,0,1);for(let n=0;n<this.rows;n++)for(let i=0;i<this.cols;i++){const s=this.cells[n][i];if(s.animKind==="none")continue;const[r,a]=this.cellWorldXZ(n,i);if(s.animKind==="pop_in"&&(s.color==="W"||s.color==="B")){const l=Math.max(.02,Av(e)),c=(1-ye(e))*.24,h=this.materialForColor(s.color);h&&(s.stoneMesh.material=h),s.stoneMesh.visible=!0,s.stoneMesh.scale.set(l,fi*l,l),s.stoneMesh.position.set(r,ui+c,a)}else if(s.animKind==="recolor"&&(s.color==="W"||s.color==="B")){const l=1+.16*Math.sin(e*Math.PI),c=.2*Math.sin(e*Math.PI),h=this.materialForColor(s.color);h&&(s.stoneMesh.material=h),s.stoneMesh.visible=!0,s.stoneMesh.scale.set(l,fi*l,l),s.stoneMesh.position.set(r,ui+c,a)}else if(s.animKind==="clear_out"){const l=1-ye(e);if(l<=.02||s.clearPrevColor===null)s.stoneMesh.visible=!1,s.stoneMesh.scale.set(1,fi,1),s.stoneMesh.position.set(r,ui,a);else{const c=this.materialForColor(s.clearPrevColor);c&&(s.stoneMesh.material=c),s.stoneMesh.visible=!0,s.stoneMesh.scale.set(l,fi*l,l),s.stoneMesh.position.set(r,ui+(1-l)*.1,a)}}}}update(t){const e=Number.isFinite(t)&&t>0?t:0;if(this.clockSec+=e,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+e),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration)){this.animDuration=0;for(let i=0;i<this.rows;i++)for(let s=0;s<this.cols;s++){const r=this.cells[i][s];r.animKind="none",r.clearPrevColor=null,this.snapCellVisual(r)}}if(this.activeViolations>0){const i=.5+.5*Math.sin(this.clockSec*5.4);for(let s=0;s<this.activeViolations;s++){const r=this.violationPool[s];r.barMat.emissiveIntensity=.7+.7*i,r.padMat.opacity=.14+.16*i}}const n=.5+.5*Math.sin(this.clockSec*4.4);for(const i of[this.whitePips,this.blackPips])for(const s of i)s.mode==="warn"?s.bulbMat.emissiveIntensity=.55+.65*n:s.mode==="solved"&&(s.bulbMat.emissiveIntensity=.75+.35*Math.sin(this.clockSec*2.6));if(this.solved&&this.animDuration===0){this.trimMat&&(this.trimMat.emissiveIntensity=.45+.3*Math.sin(this.clockSec*2.6));for(let i=0;i<this.rows;i++)for(let s=0;s<this.cols;s++){const r=this.cells[i][s];if(!r.stoneMesh.visible)continue;const a=.5+.5*Math.sin(this.clockSec*2.4-(i+s)*.42);r.stoneMesh.position.y=ui+a*.032}}}dispose(){var t,e,n,i,s,r,a,l,c,h,u,d,f,m,_,g,p,w,x,v;this.clearBoardGroups(),this.root.clear(),(t=this.tileGeom)==null||t.dispose(),(e=this.seatGeom)==null||e.dispose(),(n=this.stoneGeom)==null||n.dispose(),(i=this.collarGeom)==null||i.dispose(),(s=this.violBarHGeom)==null||s.dispose(),(r=this.violBarVGeom)==null||r.dispose(),(a=this.violPadGeom)==null||a.dispose(),(l=this.pipBezelGeom)==null||l.dispose(),(c=this.pipBulbGeom)==null||c.dispose(),(h=this.legendDiscGeom)==null||h.dispose(),(u=this.woodFrameMat)==null||u.dispose(),(d=this.woodPlinthMat)==null||d.dispose(),(f=this.groutMat)==null||f.dispose(),(m=this.tileMatA)==null||m.dispose(),(_=this.tileMatB)==null||_.dispose(),(g=this.seatMat)==null||g.dispose(),(p=this.whiteStoneMat)==null||p.dispose(),(w=this.blackStoneMat)==null||w.dispose(),(x=this.collarMat)==null||x.dispose(),(v=this.pipBezelMat)==null||v.dispose(),this.tileGeom=null,this.seatGeom=null,this.stoneGeom=null,this.collarGeom=null,this.violBarHGeom=null,this.violBarVGeom=null,this.violPadGeom=null,this.pipBezelGeom=null,this.pipBulbGeom=null,this.legendDiscGeom=null,this.woodFrameMat=null,this.woodPlinthMat=null,this.groutMat=null,this.tileMatA=null,this.tileMatB=null,this.seatMat=null,this.whiteStoneMat=null,this.blackStoneMat=null,this.collarMat=null,this.pipBezelMat=null,this.boardSignature="",this.solved=!1,this.animElapsed=0,this.animDuration=0}}Pe("yinyang",()=>new Rv);const Gn=1,As=.08,ra=.175,Rs=.2,Cs=-.14;function di(o,t,e){return`${o},${t},${e}`}function Ph(o){switch(o){case"N":return[0,0,-1];case"E":return[1,0,0];case"S":return[0,0,1];case"W":return[-1,0,0];case"T":return[0,1,0];case"B":return[0,-1,0];default:return[0,0,0]}}function Dh(o){switch(o){case"E":return 0;case"S":return-Math.PI*.5;case"W":return Math.PI;case"N":return Math.PI*.5;default:return 0}}function aa(o,t){const e=Number.isFinite(t)?(Math.round(t/90)*90%360+360)%360:0;return o==="cross"||o==="spacer"?0:o==="straight"?e%180:e}function Gh(o){const t=o.state??{},e=Math.max(1,Number(t.rows)||4),n=Math.max(1,Number(t.cols)||4),i=Math.max(1,Number(t.layers)||3),s=Math.max(1,Number(t.max_momentum)||3),r=t.start?`${t.start.r},${t.start.c},${t.start.z},${t.start.exit_face}`:"none",a=t.goal?`${t.goal.r},${t.goal.c},${t.goal.z},${t.goal.entry_face}`:"none",l=(Array.isArray(t.obstacles)?t.obstacles:[]).map(h=>`${h.r},${h.c},${h.z}`).sort().join(";"),c=(Array.isArray(t.checkpoints)?t.checkpoints:[]).map(h=>`${h.r},${h.c},${h.z}`).sort().join(";");return`${e}x${n}x${i}|m:${s}|s:${r}|g:${a}|o:${l}|cp:${c}`}class Cv{constructor(){M(this,"root",new at);M(this,"staticGroup",new at);M(this,"blocksGroup",new at);M(this,"checkpointsGroup",new at);M(this,"trailGroup",new at);M(this,"blockVisuals",new Map);M(this,"checkpointVisuals",[]);M(this,"labelMaterials",new Map);M(this,"sphereMesh",null);M(this,"sphereMat",null);M(this,"statusRingMesh",null);M(this,"statusRingMat",null);M(this,"goalGlowMat",null);M(this,"padGeom",null);M(this,"labelPlaneGeom",null);M(this,"obstacleGeom",null);M(this,"obstacleBandGeom",null);M(this,"fixedBodyGeom",null);M(this,"spacerGeom",null);M(this,"spacerBandGeom",null);M(this,"straightBaseGeom",null);M(this,"straightWallGeom",null);M(this,"straightGrooveGeom",null);M(this,"straightRailGeom",null);M(this,"turnBaseGeom",null);M(this,"turnArcGeom",null);M(this,"turnOuterXGeom",null);M(this,"turnOuterZGeom",null);M(this,"turnInnerPostGeom",null);M(this,"shellGlassGeom",null);M(this,"dropShaftGeom",null);M(this,"dropFunnelGeom",null);M(this,"dropIntakeGeom",null);M(this,"chevronGeom",null);M(this,"rampChuteGeom",null);M(this,"rampFunnelGeom",null);M(this,"crossUpperTroughGeom",null);M(this,"crossUpperRailGeom",null);M(this,"crossTunnelGeom",null);M(this,"crossCollarGeom",null);M(this,"checkpointRingGeom",null);M(this,"padMatA",null);M(this,"padMatB",null);M(this,"obstacleMat",null);M(this,"obstacleBandMat",null);M(this,"startMat",null);M(this,"startAccentMat",null);M(this,"goalMat",null);M(this,"portDarkMat",null);M(this,"woodMat",null);M(this,"woodTranslucentMat",null);M(this,"crossWoodMat",null);M(this,"spacerMat",null);M(this,"spacerBandMat",null);M(this,"grooveMat",null);M(this,"brassMat",null);M(this,"shaftMat",null);M(this,"dropAccentMat",null);M(this,"rampChuteMat",null);M(this,"rampAccentMat",null);M(this,"crossTunnelMat",null);M(this,"crossCollarMat",null);M(this,"ghostPostMat",null);M(this,"rows",4);M(this,"cols",4);M(this,"layers",3);M(this,"signature","");M(this,"solved",!1);M(this,"lastSimFailed",!1);M(this,"clockSec",0);M(this,"popElapsed",0);M(this,"popDuration",0);M(this,"hasBall",!1);M(this,"ballWaypoints",[]);M(this,"ballCumLengths",[]);M(this,"ballTotalLen",0);M(this,"ballAnimElapsed",0);M(this,"ballAnimDuration",0);M(this,"currentBallWorld",new N);M(this,"lastTrailKey","");M(this,"tmpVec",new N);M(this,"goldColor",new It(16498468));M(this,"hitColor",new It(3462041));M(this,"failColor",new It(15680580));M(this,"solveColor",new It(1096065))}init(t,e){const n=e.state??{},i=this.computeSpan(n),s=Math.max(2,Number(n.layers)||3);Ee(t,{backgroundHex:791330,fogHex:791330,fogNear:i*3.4,fogFar:i*8.5,keyPosition:[i*1.15,s*1.6+i*1.4,i*1.25],keyIntensity:1.5,shadowExtent:Math.max(8,i+s*.8)}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.blocksGroup),this.root.add(this.checkpointsGroup),this.root.add(this.trailGroup),this.initSharedAssets(),this.initBallAndRing(),this.rebuildStaticBoard(e),this.applySnapshot(e,0)}computeSpan(t){const e=Math.max(2,Number(t.rows)||4),n=Math.max(2,Number(t.cols)||4),i=Math.max(1,Number(t.layers)||3);return Math.max(5.5,e+1.5,n+1.5,i*1.45+1.5)}getCameraPreset(t){const e=t.state??{},n=this.computeSpan(e),i=Math.max(1,Number(e.layers)||3),s=As+i*.44;return{position:[n*.92,s+n*.88,n*1.18],target:[0,s,0],fov:40,maxPolarAngle:Math.PI*.48}}voxelToWorld(t,e,n,i){const s=(e-(this.cols-1)*.5)*Gn,r=As+(n+.5)*Gn,a=(t-(this.rows-1)*.5)*Gn;return i?i.set(s,r,a):new N(s,r,a)}markShared(t){return t.userData.shared=!0,t}initSharedAssets(){this.padGeom=this.markShared(rt(.95,.04,.95,.025,1)),this.labelPlaneGeom=this.markShared(new fe(.56,.34)),this.obstacleGeom=this.markShared(rt(.94,.96,.94,.055,2)),this.obstacleBandGeom=this.markShared(new se(.96,.12,.96)),this.fixedBodyGeom=this.markShared(rt(.94,.96,.94,.07,2)),this.spacerGeom=this.markShared(rt(.9,.94,.9,.06,2)),this.spacerBandGeom=this.markShared(new se(.92,.08,.92)),this.straightBaseGeom=this.markShared(rt(.94,.56,.94,.045,2)),this.straightWallGeom=this.markShared(rt(.94,.4,.24,.035,1)),this.straightGrooveGeom=this.markShared(new se(.95,.08,.44)),this.straightRailGeom=this.markShared(new se(.94,.035,.04)),this.turnBaseGeom=this.markShared(rt(.94,.56,.94,.045,2)),this.turnArcGeom=this.markShared(new ue(.47,.095,10,18,Math.PI*.5)),this.turnOuterXGeom=this.markShared(rt(.94,.4,.22,.035,1)),this.turnOuterZGeom=this.markShared(rt(.22,.4,.72,.035,1)),this.turnInnerPostGeom=this.markShared(rt(.22,.4,.22,.04,1)),this.shellGlassGeom=this.markShared(rt(.93,.95,.93,.06,2)),this.dropShaftGeom=this.markShared(new de(.21,.21,.96,18)),this.dropFunnelGeom=this.markShared(new ue(.24,.05,10,20)),this.dropIntakeGeom=this.markShared(new se(.5,.22,.34)),this.chevronGeom=this.markShared(new Ys(.11,.22,4));const t=new ja([new N(0,.46,0),new N(.03,.22,0),new N(.2,.04,0),new N(.47,0,0)]);this.rampChuteGeom=this.markShared(new tr(t,14,.145,12,!1)),this.rampFunnelGeom=this.markShared(new ue(.21,.042,10,18)),this.crossUpperTroughGeom=this.markShared(new se(.95,.1,.38)),this.crossUpperRailGeom=this.markShared(new se(.94,.16,.07)),this.crossTunnelGeom=this.markShared(new de(.16,.16,.95,16)),this.crossCollarGeom=this.markShared(new ue(.18,.04,8,16)),this.checkpointRingGeom=this.markShared(new ue(.32,.048,12,28)),this.padMatA=this.markShared(new k({color:14071176,roughness:.72,metalness:.04})),this.padMatB=this.markShared(new k({color:13149300,roughness:.76,metalness:.04})),this.obstacleMat=this.markShared(new k({color:2765892,roughness:.85,metalness:.14})),this.obstacleBandMat=this.markShared(new k({color:1712688,roughness:.75,metalness:.22})),this.startMat=this.markShared(new k({color:561586,emissive:440020,emissiveIntensity:.28,roughness:.3,metalness:.32})),this.startAccentMat=this.markShared(new k({color:6809849,emissive:2282478,emissiveIntensity:.55,roughness:.22,metalness:.35})),this.goalMat=this.markShared(new k({color:366185,emissive:1096065,emissiveIntensity:.28,roughness:.3,metalness:.32})),this.portDarkMat=this.markShared(new k({color:593690,roughness:.9,metalness:.1})),this.woodMat=this.markShared(new k({color:14262363,roughness:.52,metalness:.05})),this.woodTranslucentMat=this.markShared(new k({color:14922096,roughness:.36,metalness:.05,transparent:!0,opacity:.62,depthWrite:!1})),this.crossWoodMat=this.markShared(new k({color:15116364,roughness:.32,metalness:.08,transparent:!0,opacity:.52,depthWrite:!1})),this.spacerMat=this.markShared(new k({color:10265519,roughness:.78,metalness:.06})),this.spacerBandMat=this.markShared(new k({color:6583435,roughness:.72,metalness:.14})),this.grooveMat=this.markShared(new k({color:4927001,roughness:.42,metalness:.18})),this.brassMat=this.markShared(new k({color:16096779,roughness:.28,metalness:.65})),this.shaftMat=this.markShared(new k({color:1973038,roughness:.38,metalness:.35})),this.dropAccentMat=this.markShared(new k({color:15235577,emissive:12592851,emissiveIntensity:.45,roughness:.28,metalness:.3})),this.rampChuteMat=this.markShared(new k({color:3900150,emissive:1920728,emissiveIntensity:.25,roughness:.28,metalness:.52})),this.rampAccentMat=this.markShared(new k({color:8246268,emissive:3718648,emissiveIntensity:.45,roughness:.25,metalness:.35})),this.crossTunnelMat=this.markShared(new k({color:7877903,roughness:.35,metalness:.42})),this.crossCollarMat=this.markShared(new k({color:16498468,emissive:14251782,emissiveIntensity:.35,roughness:.26,metalness:.6})),this.ghostPostMat=this.markShared(new k({color:4674921,roughness:.6,metalness:.2,transparent:!0,opacity:.32}))}initBallAndRing(){this.sphereMat=new k({color:15857145,metalness:.94,roughness:.1,emissive:0,emissiveIntensity:0}),this.sphereMesh=new G(new He(ra,24,18),this.sphereMat),this.sphereMesh.castShadow=!0,this.sphereMesh.visible=!1,this.root.add(this.sphereMesh),this.statusRingMat=new k({color:15680580,emissive:15680580,emissiveIntensity:.85,roughness:.25,transparent:!0,opacity:.9}),this.statusRingMesh=new G(new ue(.4,.05,10,28),this.statusRingMat),this.statusRingMesh.rotation.x=Math.PI*.5,this.statusRingMesh.visible=!1,this.root.add(this.statusRingMesh)}getLabelMaterial(t){const e=this.labelMaterials.get(t);if(e)return e;const n=be(128,72,(s,r,a)=>{s.fillStyle="rgba(15, 23, 42, 0)",s.fillRect(0,0,r,a),s.font="700 36px ui-monospace, SFMono-Regular, Menlo, monospace",s.textAlign="center",s.textBaseline="middle",s.fillStyle="#cbd5e1",s.fillText(t,r*.5,a*.52)}),i=this.markShared(new k({map:n,transparent:!0,roughness:.7,metalness:.05,depthWrite:!1}));return this.labelMaterials.set(t,i),i}rebuildStaticBoard(t){vt(this.staticGroup),this.staticGroup.clear(),vt(this.checkpointsGroup),this.checkpointsGroup.clear(),this.checkpointVisuals=[],this.goalGlowMat=null;const e=t.state??{};this.rows=Math.max(1,Number(e.rows)||4),this.cols=Math.max(1,Number(e.cols)||4),this.layers=Math.max(1,Number(e.layers)||3),this.signature=Gh(t);const n=this.cols+1.15,i=this.rows+1.15,s=new G(rt(n,.24,i,.08,2),new k({color:1976635,roughness:.65,metalness:.18}));s.position.y=-.08,s.receiveShadow=!0,this.staticGroup.add(s);const r=new G(rt(this.cols+.16,.06,this.rows+.16,.03,1),new k({color:8150078,roughness:.7,metalness:.06}));if(r.position.y=.04,r.receiveShadow=!0,this.staticGroup.add(r),this.padGeom&&this.padMatA&&this.padMatB)for(let a=0;a<this.rows;a++)for(let l=0;l<this.cols;l++){const c=new G(this.padGeom,(a+l)%2===0?this.padMatA:this.padMatB),h=(l-(this.cols-1)*.5)*Gn,u=(a-(this.rows-1)*.5)*Gn;c.position.set(h,As-.02,u),c.receiveShadow=!0,this.staticGroup.add(c)}if(this.labelPlaneGeom){for(let a=0;a<this.cols;a++){const l=new G(this.labelPlaneGeom,this.getLabelMaterial(`c${a}`));l.rotation.x=-Math.PI*.5,l.position.set((a-(this.cols-1)*.5)*Gn,.048,this.rows*.5+.34),this.staticGroup.add(l)}for(let a=0;a<this.rows;a++){const l=new G(this.labelPlaneGeom,this.getLabelMaterial(`r${a}`));l.rotation.x=-Math.PI*.5,l.position.set(-this.cols*.5-.34,.048,(a-(this.rows-1)*.5)*Gn),this.staticGroup.add(l)}}if(this.ghostPostMat&&this.layers>1){const a=this.layers*Gn,l=new de(.018,.018,a,6),c=new se(.12,.018,.12),h=this.cols*.5+.06,u=this.rows*.5+.06,d=[[-h,-u],[h,-u],[-h,u],[h,u]];for(const[f,m]of d){const _=new G(l,this.ghostPostMat);_.position.set(f,As+a*.5,m),this.staticGroup.add(_);for(let g=1;g<=this.layers;g++){const p=new G(c,this.ghostPostMat);p.position.set(f,As+g*Gn,m),this.staticGroup.add(p)}}}if(this.obstacleGeom&&this.obstacleBandGeom&&this.obstacleMat&&this.obstacleBandMat)for(const a of Array.isArray(e.obstacles)?e.obstacles:[]){const l=new at,c=new G(this.obstacleGeom,this.obstacleMat);c.castShadow=!0,c.receiveShadow=!0,l.add(c);const h=new G(this.obstacleBandGeom,this.obstacleBandMat);l.add(h),this.voxelToWorld(a.r,a.c,a.z,l.position),this.staticGroup.add(l)}if(e.start&&this.fixedBodyGeom&&this.startMat&&this.startAccentMat&&this.portDarkMat){const a=new at,l=new G(this.fixedBodyGeom,this.startMat);l.castShadow=!0,l.receiveShadow=!0,a.add(l);const c=new at;c.rotation.y=Dh(e.start.exit_face);const h=new G(new de(.22,.22,.14,18),this.portDarkMat);h.rotation.z=Math.PI*.5,h.position.set(.42,.02,0),c.add(h);const u=new G(new ue(.24,.045,10,20),this.startAccentMat);if(u.rotation.y=Math.PI*.5,u.position.set(.47,.02,0),c.add(u),this.chevronGeom){const d=new G(this.chevronGeom,this.startAccentMat);d.rotation.z=-Math.PI*.5,d.position.set(.12,.52,0),c.add(d)}a.add(c),this.voxelToWorld(e.start.r,e.start.c,e.start.z,a.position),this.staticGroup.add(a)}if(e.goal&&this.fixedBodyGeom&&this.goalMat&&this.portDarkMat){const a=new at,l=new G(this.fixedBodyGeom,this.goalMat);if(l.castShadow=!0,l.receiveShadow=!0,a.add(l),this.goalGlowMat=new k({color:7268279,emissive:1096065,emissiveIntensity:.55,roughness:.22,metalness:.4}),e.goal.entry_face==="T"){const c=new G(new de(.24,.24,.14,18),this.portDarkMat);c.position.set(0,.43,0),a.add(c);const h=new G(new ue(.28,.055,10,22),this.goalGlowMat);h.rotation.x=Math.PI*.5,h.position.set(0,.48,0),a.add(h)}else{const c=new at;c.rotation.y=Dh(e.goal.entry_face);const h=new G(new de(.24,.24,.14,18),this.portDarkMat);h.rotation.z=Math.PI*.5,h.position.set(.42,.02,0),c.add(h);const u=new G(new ue(.27,.055,10,22),this.goalGlowMat);if(u.rotation.y=Math.PI*.5,u.position.set(.47,.02,0),c.add(u),this.chevronGeom){const d=new G(this.chevronGeom,this.goalGlowMat);d.rotation.z=Math.PI*.5,d.position.set(.12,.52,0),c.add(d)}a.add(c)}this.voxelToWorld(e.goal.r,e.goal.c,e.goal.z,a.position),this.staticGroup.add(a)}if(this.checkpointRingGeom)for(const a of Array.isArray(e.checkpoints)?e.checkpoints:[]){const l=new k({color:16498468,emissive:16096779,emissiveIntensity:.72,roughness:.2,metalness:.65}),c=new G(this.checkpointRingGeom,l),h=this.voxelToWorld(a.r,a.c,a.z),u=h.y+.34;c.position.set(h.x,u,h.z),c.rotation.x=Math.PI*.5,this.checkpointsGroup.add(c),this.checkpointVisuals.push({key:di(a.r,a.c,a.z),coord:{r:a.r,c:a.c,z:a.z},ring:c,mat:l,baseY:u,hit:!1})}}buildBlockGroup(t,e){const n=new at,i=aa(t,e);if(n.rotation.y=-(i*Math.PI)/180,t==="spacer"){if(this.spacerGeom&&this.spacerMat){const s=new G(this.spacerGeom,this.spacerMat);s.castShadow=!0,s.receiveShadow=!0,n.add(s)}if(this.spacerBandGeom&&this.spacerBandMat){const s=new G(this.spacerBandGeom,this.spacerBandMat);s.position.y=.26,n.add(s);const r=new G(this.spacerBandGeom,this.spacerBandMat);r.position.y=-.26,n.add(r)}return n}if(t==="straight"){if(this.straightBaseGeom&&this.woodMat){const s=new G(this.straightBaseGeom,this.woodMat);s.position.y=-.2,s.castShadow=!0,s.receiveShadow=!0,n.add(s)}if(this.straightWallGeom&&this.woodMat){const s=new G(this.straightWallGeom,this.woodMat);s.position.set(0,.27,-.35),s.castShadow=!0,s.receiveShadow=!0,n.add(s);const r=new G(this.straightWallGeom,this.woodMat);r.position.set(0,.27,.35),r.castShadow=!0,r.receiveShadow=!0,n.add(r)}if(this.straightGrooveGeom&&this.grooveMat){const s=new G(this.straightGrooveGeom,this.grooveMat);s.position.y=.08,n.add(s)}if(this.straightRailGeom&&this.brassMat){const s=new G(this.straightRailGeom,this.brassMat);s.position.set(0,.47,-.24),n.add(s);const r=new G(this.straightRailGeom,this.brassMat);r.position.set(0,.47,.24),n.add(r)}return n}if(t==="turn"){if(this.turnBaseGeom&&this.woodMat){const s=new G(this.turnBaseGeom,this.woodMat);s.position.y=-.2,s.castShadow=!0,s.receiveShadow=!0,n.add(s)}if(this.turnOuterXGeom&&this.woodMat){const s=new G(this.turnOuterXGeom,this.woodMat);s.position.set(0,.27,.36),s.castShadow=!0,n.add(s)}if(this.turnOuterZGeom&&this.woodMat){const s=new G(this.turnOuterZGeom,this.woodMat);s.position.set(-.36,.27,-.11),s.castShadow=!0,n.add(s)}if(this.turnInnerPostGeom&&this.woodMat){const s=new G(this.turnInnerPostGeom,this.woodMat);s.position.set(.36,.27,-.36),s.castShadow=!0,n.add(s)}if(this.turnArcGeom&&this.grooveMat){const s=new G(this.turnArcGeom,this.grooveMat);s.rotation.order="YXZ",s.rotation.x=Math.PI*.5,s.rotation.y=-Math.PI*.5,s.position.set(.47,.14,-.47),n.add(s)}if(this.turnArcGeom&&this.brassMat){const s=new G(this.turnArcGeom,this.brassMat);s.rotation.order="YXZ",s.rotation.x=Math.PI*.5,s.rotation.y=-Math.PI*.5,s.scale.set(1,1,.35),s.position.set(.47,.22,-.47),n.add(s)}return n}if(t==="drop"){if(this.dropShaftGeom&&this.shaftMat){const s=new G(this.dropShaftGeom,this.shaftMat);n.add(s)}if(this.dropFunnelGeom&&this.dropAccentMat){const s=new G(this.dropFunnelGeom,this.dropAccentMat);s.rotation.x=Math.PI*.5,s.position.y=.45,n.add(s);const r=new G(this.dropFunnelGeom,this.dropAccentMat);r.rotation.x=Math.PI*.5,r.position.y=-.45,n.add(r)}if(this.dropIntakeGeom&&this.grooveMat){const s=new G(this.dropIntakeGeom,this.grooveMat);s.position.set(-.23,.08,0),n.add(s)}if(this.chevronGeom&&this.dropAccentMat){const s=new G(this.chevronGeom,this.dropAccentMat);s.rotation.z=-Math.PI*.5,s.position.set(-.34,.42,0),n.add(s)}if(this.shellGlassGeom&&this.woodTranslucentMat){const s=new G(this.shellGlassGeom,this.woodTranslucentMat);s.renderOrder=2,n.add(s)}return n}if(t==="ramp"){if(this.rampChuteGeom&&this.rampChuteMat){const s=new G(this.rampChuteGeom,this.rampChuteMat);n.add(s)}if(this.rampFunnelGeom&&this.rampAccentMat){const s=new G(this.rampFunnelGeom,this.rampAccentMat);s.rotation.x=Math.PI*.5,s.position.y=.45,n.add(s)}if(this.chevronGeom&&this.rampAccentMat){const s=new G(this.chevronGeom,this.rampAccentMat);s.rotation.z=-Math.PI*.5,s.position.set(.35,.36,0),n.add(s)}if(this.shellGlassGeom&&this.woodTranslucentMat){const s=new G(this.shellGlassGeom,this.woodTranslucentMat);s.renderOrder=2,n.add(s)}return n}if(this.crossUpperTroughGeom&&this.grooveMat){const s=new G(this.crossUpperTroughGeom,this.grooveMat);s.position.y=Rs,n.add(s)}if(this.crossUpperRailGeom&&this.brassMat){const s=new G(this.crossUpperRailGeom,this.brassMat);s.position.set(0,Rs+.12,-.22),n.add(s);const r=new G(this.crossUpperRailGeom,this.brassMat);r.position.set(0,Rs+.12,.22),n.add(r)}if(this.crossTunnelGeom&&this.crossTunnelMat){const s=new G(this.crossTunnelGeom,this.crossTunnelMat);s.rotation.x=Math.PI*.5,s.position.y=Cs,n.add(s)}if(this.crossCollarGeom&&this.crossCollarMat){const s=new G(this.crossCollarGeom,this.crossCollarMat);s.position.set(0,Cs,-.46),n.add(s);const r=new G(this.crossCollarGeom,this.crossCollarMat);r.position.set(0,Cs,.46),n.add(r)}if(this.shellGlassGeom&&this.crossWoodMat){const s=new G(this.shellGlassGeom,this.crossWoodMat);s.renderOrder=2,n.add(s)}return n}syncBlocks(t,e,n){const i=new Map;for(const r of t)i.set(di(r.r,r.c,r.z),r);for(const[r,a]of Array.from(this.blockVisuals.entries())){const l=i.get(r);(!l||l.kind!==a.kind||aa(l.kind,l.rot)!==a.rot)&&(this.blocksGroup.remove(a.group),vt(a.group),this.blockVisuals.delete(r))}let s=!1;for(const[r,a]of i.entries()){const l=aa(a.kind,a.rot);let c=this.blockVisuals.get(r);if(c)c.popActive=n>0&&e.has(r),c.popActive?(c.group.scale.set(.65,.65,.65),s=!0):c.group.scale.set(1,1,1);else{const h=this.buildBlockGroup(a.kind,l);this.voxelToWorld(a.r,a.c,a.z,h.position);const u=n>0&&e.has(r);u&&(h.scale.set(.2,.2,.2),s=!0),this.blocksGroup.add(h),c={key:r,kind:a.kind,rot:l,coord:{r:a.r,c:a.c,z:a.z},group:h,popActive:u},this.blockVisuals.set(r,c)}}s&&n>0?(this.popElapsed=0,this.popDuration=Math.min(.45,Math.max(.12,n/1e3))):(this.popElapsed=0,this.popDuration=0)}nodeWorldPoint(t,e){const n=this.voxelToWorld(t.r,t.c,t.z),i=e.get(di(t.r,t.c,t.z));if(i==="cross"){const s=t.entry_face??t.exit_face;s==="W"||s==="E"?n.y+=Rs+.08:(s==="N"||s==="S")&&(n.y+=Cs)}else(i==="straight"||i==="turn")&&(n.y+=.2);return n}buildWorldPolyline(t,e,n){const i=[];for(let s=0;s<t.length;s++){const r=t[s],a=this.nodeWorldPoint(r,e);if(s>0&&r.entry_face){const[l,c,h]=Ph(r.entry_face),u=new N(a.x+l*.45,a.y+c*.45,a.z+h*.45);(i.length===0||i[i.length-1].distanceToSquared(u)>1e-4)&&i.push(u)}(i.length===0||i[i.length-1].distanceToSquared(a)>1e-4)&&i.push(a)}if(n==="out_of_bounds"&&t.length>0){const s=t[t.length-1];if(s.exit_face){const[r,a,l]=Ph(s.exit_face),c=i[i.length-1].clone().add(new N(r*.55,a*.55,l*.55));i.push(c)}}return i}syncTrail(t,e,n){const i=t.length===0?"":`${n!=null&&n.ok?"1":"0"}:${(n==null?void 0:n.reason)??""}:${t.map(d=>`${d.r},${d.c},${d.z},${d.exit_face??""}`).join(";")}`;if(i===this.lastTrailKey||(this.lastTrailKey=i,vt(this.trailGroup),this.trailGroup.clear(),t.length<2))return;const s=this.buildWorldPolyline(t,e,n==null?void 0:n.reason);if(s.length<2)return;const r=new ja(s,!1,"catmullrom",.25),a=new tr(r,Math.max(12,s.length*4),.042,8,!1),l=!!(n!=null&&n.ok),c=l?3462041:3718648,h=new k({color:c,emissive:c,emissiveIntensity:l?.65:.45,roughness:.25,transparent:!0,opacity:.82}),u=new G(a,h);u.renderOrder=3,this.trailGroup.add(u)}setBallAnimationPath(t,e){if(t.length===0){this.hasBall=!1,this.sphereMesh&&(this.sphereMesh.visible=!1);return}this.hasBall=!0,this.ballWaypoints=t,this.ballCumLengths=[0];let n=0;for(let i=1;i<t.length;i++)n+=t[i-1].distanceTo(t[i]),this.ballCumLengths.push(n);this.ballTotalLen=n,this.ballAnimElapsed=0,this.ballAnimDuration=n>1e-4?Math.max(0,e):0,this.ballAnimDuration<=0?this.currentBallWorld.copy(t[t.length-1]):this.currentBallWorld.copy(t[0]),this.sphereMesh&&(this.sphereMesh.position.copy(this.currentBallWorld),this.sphereMesh.visible=!0)}sampleBallAt(t,e){const n=this.ballWaypoints;if(n.length===0)return e.set(0,0,0);if(n.length===1||this.ballTotalLen<=1e-6)return e.copy(n[n.length-1]);const i=ze(t,0,1)*this.ballTotalLen;for(let s=1;s<n.length;s++){const r=this.ballCumLengths[s];if(i<=r||s===n.length-1){const a=this.ballCumLengths[s-1],l=Math.max(1e-6,r-a),c=ze((i-a)/l,0,1);return e.lerpVectors(n[s-1],n[s],c)}}return e.copy(n[n.length-1])}applySnapshot(t,e){Gh(t)!==this.signature&&(this.rebuildStaticBoard(t),this.lastTrailKey="",this.hasBall=!1);const i=t.state??{},s=t.meta??{},r=t.anim_hint??{},a=Array.isArray(i.blocks)?i.blocks:[],l=new Set;if(r.type==="place"&&Array.isArray(r.changed))for(const p of r.changed)l.add(di(p.r,p.c,p.z));this.syncBlocks(a,l,e);const c=new Map;for(const p of a)c.set(di(p.r,p.c,p.z),p.kind);this.solved=!!(s.solved||r.type==="solved");const h=i.last_sim??null,u=Array.isArray(r.sim_path)&&r.sim_path.length>0?r.sim_path:Array.isArray(h==null?void 0:h.path)?h.path:[];this.lastSimFailed=!!(h&&!h.ok&&u.length>0);const d=new Set;if(h&&Array.isArray(h.checkpoints_hit))for(const p of h.checkpoints_hit)d.add(di(p.r,p.c,p.z));for(const p of this.checkpointVisuals)p.hit=d.has(p.key),p.mat.color.copy(p.hit?this.hitColor:this.goldColor),p.mat.emissive.copy(p.hit?this.hitColor:this.goldColor),p.mat.emissiveIntensity=p.hit?.95:.65;this.syncTrail(u,c,h);const f=i.ball_pos??null;if(!!!(f||(r.type==="simulate"||r.type==="solved")&&u.length>0)){this.hasBall=!1,this.ballWaypoints=[],this.ballAnimDuration=0,this.sphereMesh&&(this.sphereMesh.visible=!1),this.statusRingMesh&&(this.statusRingMesh.visible=!1);return}const _=e>0?ze(e/1e3,.08,2.4):0,g=u.length>0?this.buildWorldPolyline(u,c,h==null?void 0:h.reason):[];if(f){const p=this.voxelToWorld(f.y,f.x,f.z),w=di(Math.round(f.y),Math.round(f.x),Math.round(f.z)),x=c.get(w);if(x==="straight"||x==="turn")p.y+=.2;else if(x==="cross"&&u.length>0){const v=ze(Math.round(f.progress*Math.max(0,u.length-1)),0,u.length-1),T=u[v],E=(T==null?void 0:T.entry_face)??(T==null?void 0:T.exit_face);E==="W"||E==="E"?p.y+=Rs+.08:(E==="N"||E==="S")&&(p.y+=Cs)}(h==null?void 0:h.reason)==="out_of_bounds"&&f.progress>=.999&&g.length>0&&p.copy(g[g.length-1]),_>0&&this.hasBall?this.setBallAnimationPath([this.currentBallWorld.clone(),p],_):_>0&&g.length>=2&&f.progress>=.99?this.setBallAnimationPath(g,_):this.setBallAnimationPath([p],0)}else g.length>0&&this.setBallAnimationPath(g,_);if(this.statusRingMesh&&this.statusRingMat){const p=!f||f.progress>=.99;if(this.solved&&p&&i.goal){const w=this.voxelToWorld(i.goal.r,i.goal.c,i.goal.z);this.statusRingMesh.position.set(w.x,w.y+.54,w.z),this.statusRingMat.color.copy(this.solveColor),this.statusRingMat.emissive.copy(this.solveColor),this.statusRingMesh.visible=!0}else if(this.lastSimFailed&&p&&(h!=null&&h.stop_voxel)){const w=h.stop_voxel,x=this.voxelToWorld(w.r,w.c,w.z);this.statusRingMesh.position.set(x.x,x.y+.05,x.z),this.statusRingMat.color.copy(this.failColor),this.statusRingMat.emissive.copy(this.failColor),this.statusRingMesh.visible=!0}else this.statusRingMesh.visible=!1}this.sphereMat&&(this.solved&&(!f||f.progress>=.99)?(this.sphereMat.emissive.copy(this.solveColor),this.sphereMat.emissiveIntensity=.45):this.lastSimFailed&&(!f||f.progress>=.99)?(this.sphereMat.emissive.copy(this.failColor),this.sphereMat.emissiveIntensity=.45):(this.sphereMat.emissive.setHex(0),this.sphereMat.emissiveIntensity=0))}update(t){var n;const e=Math.max(0,Math.min(.25,t));if(this.clockSec+=e,this.popDuration>0){this.popElapsed=Math.min(this.popDuration,this.popElapsed+e);const s=.2+.8*ye(this.popElapsed/this.popDuration);for(const r of this.blockVisuals.values())r.popActive&&(r.group.scale.set(s,s,s),this.popElapsed>=this.popDuration&&(r.group.scale.set(1,1,1),r.popActive=!1));this.popElapsed>=this.popDuration&&(this.popDuration=0)}for(let i=0;i<this.checkpointVisuals.length;i++){const s=this.checkpointVisuals[i],r=this.clockSec*2.6+i*1.1;s.ring.position.y=s.baseY+Math.sin(r)*.045,s.ring.rotation.z=this.clockSec*(s.hit?1.8:.85);const a=s.hit?1.04+.06*Math.sin(r*1.5):1;s.ring.scale.set(a,a,a)}if(this.hasBall&&this.ballAnimDuration>0&&this.sphereMesh){this.ballAnimElapsed=Math.min(this.ballAnimDuration,this.ballAnimElapsed+e);const i=this.ballAnimElapsed/this.ballAnimDuration,s=this.ballWaypoints.length>2?i:qs(i);this.sampleBallAt(s,this.tmpVec);const r=this.tmpVec.x-this.currentBallWorld.x,a=this.tmpVec.z-this.currentBallWorld.z;this.currentBallWorld.copy(this.tmpVec),this.sphereMesh.position.copy(this.currentBallWorld),this.sphereMesh.rotation.z-=r/ra,this.sphereMesh.rotation.x+=a/ra,this.ballAnimElapsed>=this.ballAnimDuration&&(this.ballAnimDuration=0)}if((n=this.statusRingMesh)!=null&&n.visible&&this.statusRingMat){const i=this.solved?3.5:6,s=.5+.5*Math.sin(this.clockSec*i),r=.92+.22*s;this.statusRingMesh.scale.set(r,r,1),this.statusRingMat.opacity=.45+.5*s,this.statusRingMat.emissiveIntensity=.55+.65*s}if(this.goalGlowMat){const i=.5+.5*Math.sin(this.clockSec*(this.solved?5:2.2));this.goalGlowMat.emissiveIntensity=this.solved?.85+.65*i:.4+.25*i}}dispose(){vt(this.root),this.root.clear(),this.staticGroup.clear(),this.blocksGroup.clear(),this.checkpointsGroup.clear(),this.trailGroup.clear(),this.blockVisuals.clear(),this.checkpointVisuals=[];const t=[this.padGeom,this.labelPlaneGeom,this.obstacleGeom,this.obstacleBandGeom,this.fixedBodyGeom,this.spacerGeom,this.spacerBandGeom,this.straightBaseGeom,this.straightWallGeom,this.straightGrooveGeom,this.straightRailGeom,this.turnBaseGeom,this.turnArcGeom,this.turnOuterXGeom,this.turnOuterZGeom,this.turnInnerPostGeom,this.shellGlassGeom,this.dropShaftGeom,this.dropFunnelGeom,this.dropIntakeGeom,this.chevronGeom,this.rampChuteGeom,this.rampFunnelGeom,this.crossUpperTroughGeom,this.crossUpperRailGeom,this.crossTunnelGeom,this.crossCollarGeom,this.checkpointRingGeom];for(const n of t)n==null||n.dispose();const e=[this.padMatA,this.padMatB,this.obstacleMat,this.obstacleBandMat,this.startMat,this.startAccentMat,this.goalMat,this.portDarkMat,this.woodMat,this.woodTranslucentMat,this.crossWoodMat,this.spacerMat,this.spacerBandMat,this.grooveMat,this.brassMat,this.shaftMat,this.dropAccentMat,this.rampChuteMat,this.rampAccentMat,this.crossTunnelMat,this.crossCollarMat,this.ghostPostMat];for(const n of e)n==null||n.dispose();Ae(this.labelMaterials),this.padGeom=null,this.labelPlaneGeom=null,this.obstacleGeom=null,this.obstacleBandGeom=null,this.fixedBodyGeom=null,this.spacerGeom=null,this.spacerBandGeom=null,this.straightBaseGeom=null,this.straightWallGeom=null,this.straightGrooveGeom=null,this.straightRailGeom=null,this.turnBaseGeom=null,this.turnArcGeom=null,this.turnOuterXGeom=null,this.turnOuterZGeom=null,this.turnInnerPostGeom=null,this.shellGlassGeom=null,this.dropShaftGeom=null,this.dropFunnelGeom=null,this.dropIntakeGeom=null,this.chevronGeom=null,this.rampChuteGeom=null,this.rampFunnelGeom=null,this.crossUpperTroughGeom=null,this.crossUpperRailGeom=null,this.crossTunnelGeom=null,this.crossCollarGeom=null,this.checkpointRingGeom=null,this.padMatA=null,this.padMatB=null,this.obstacleMat=null,this.obstacleBandMat=null,this.startMat=null,this.startAccentMat=null,this.goalMat=null,this.portDarkMat=null,this.woodMat=null,this.woodTranslucentMat=null,this.crossWoodMat=null,this.spacerMat=null,this.spacerBandMat=null,this.grooveMat=null,this.brassMat=null,this.shaftMat=null,this.dropAccentMat=null,this.rampChuteMat=null,this.rampAccentMat=null,this.crossTunnelMat=null,this.crossCollarMat=null,this.ghostPostMat=null,this.sphereMesh=null,this.sphereMat=null,this.statusRingMesh=null,this.statusRingMat=null,this.goalGlowMat=null,this.ballWaypoints=[],this.ballCumLengths=[],this.hasBall=!1,this.signature="",this.lastTrailKey=""}}Pe("marble_run",()=>new Cv);let la=null,Ps=null;const Ih=new Map;class Ws extends Error{constructor(t="Static leaderboard data (data/index.json) was not found."){super(t),this.name="StaticDataMissingError"}}async function ur(o=!1){return la&&!o?la:(Ps&&!o||(Ps=(async()=>{const t=await fetch("./data/index.json",{cache:"no-cache"});if(t.status===404)throw new Ws;if(!t.ok)throw new Error(`Failed to fetch data/index.json (${t.status} ${t.statusText})`);const e=t.headers.get("content-type")??"";if(!e.includes("json")&&e.includes("text/html"))throw new Ws;const n=await t.json();return la=n,n})().finally(()=>{Ps=null})),Ps)}async function Pv(o,t){const e=Ih.get(o);if(e)return e;const n=t?`./${t.replace(/^\.?\//,"")}`:`./data/replays/${encodeURIComponent(o)}.json`,i=await fetch(n,{cache:"force-cache"});if(!i.ok)throw new Error(`Failed to load replay for ${o} (${i.status})`);const s=await i.json();return Ih.set(o,s),s}function Ue(o,t){const e=(t??"").trim();if(e==="PGB"||e==="Claude"||e==="Codex")return e;const n=(o??"").trim().toLowerCase();return n==="claude_code_cli"?"Claude":n==="codex_cli"?"Codex":"PGB"}function ot(o){return(o==null?"":String(o)).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function $e(o){if(!Number.isFinite(o)||o<=0)return"0.0s";if(o<1e3)return`${Math.round(o)}ms`;const t=o/1e3;if(t<60)return`${t.toFixed(1)}s`;const e=Math.floor(t/60),n=t-e*60;if(e<60)return`${e}m ${n.toFixed(0)}s`;const i=Math.floor(e/60),s=e%60;return`${i}h ${s}m`}function ke(o){return!Number.isFinite(o)||o<=0?"0":o>=1e6?`${(o/1e6).toFixed(2)}M`:o>=1e4?`${(o/1e3).toFixed(1)}k`:o.toLocaleString("en-US")}function Zs(o){return Number.isFinite(o)?`${(o*100).toFixed(1)}%`:"0.0%"}function js(o){const t=(o||"none").toLowerCase();return`<span class="pill ${t!=="none"?"badge-thinking-max":"badge-thinking-none"}">${ot(t)}</span>`}function Fn(o,t){const e=Ue(t,o);return`<span class="pill ${e==="Claude"?"badge-agent-claude":e==="Codex"?"badge-agent-codex":"badge-agent-pgb"}">${ot(e)}</span>`}function ol(o,t){return`<span class="pill ${t?"badge-pass":"badge-fail"}">${ot(o||(t?"solved":"failed"))}</span>`}function Sl(o){return o===1?'<span class="medal medal-1">#1</span>':o===2?'<span class="medal medal-2">#2</span>':o===3?'<span class="medal medal-3">#3</span>':`<span class="medal medal-n">#${o}</span>`}function Lh(o,t,e,n={}){if(t.length===0){o.innerHTML=`
      <div class="empty-state">
        <div class="empty-title">No matching runs in this cohort</div>
        <p class="empty-sub">Run <code>pgb run --suite official</code> and <code>pgb leaderboard build</code>, or switch suite/filter controls above.</p>
      </div>
    `;return}const i=e.length||1,s=t.map(r=>{var f;const a=r.game_ids.map(m=>{var p;const _=(p=r.games)==null?void 0:p[m];if(!_)return`<span class="game-chip">${ot(m)}</span>`;const g=_.is_complete?"":'<span class="dot-partial" title="Incomplete / partial run"></span>';return`<a class="game-chip ${_.is_complete?"":"is-partial"}" href="#/runs/${encodeURIComponent(_.run_id)}" title="${ot(m)}: ${_.passed_count}/${_.total_count} passed (${_.weighted_score.toFixed(2)} pts)">
            ${g}${ot(m)} <strong>${_.passed_count}/${_.total_count}</strong>
          </a>`}).join(""),l=Object.values(r.games??{}).some(m=>!m.is_complete),c=n.includeIncomplete&&l?'<span class="pill badge-warn">Partial</span>':"",h=r.llm_type??((f=Object.values(r.games??{})[0])==null?void 0:f.llm_type),u=Math.max(0,Math.min(100,r.pass_rate*100)),d=r.truncated_levels>0?`<span class="pill badge-warn" title="Levels hitting 512K context truncation">${r.truncated_levels} trunc</span>`:'<span class="muted">0</span>';return`
        <tr>
          <td class="col-rank">${Sl(r.rank)}</td>
          <td class="col-agent">${Fn(r.agent,h)}</td>
          <td class="col-model">
            <div class="model-cell">
              <span class="model-name">${ot(r.model)}</span>
              ${js(r.thinking)}
              ${c}
            </div>
            <div class="chip-row">${a}</div>
          </td>
          <td class="num">${r.games_completed}<span class="muted">/${i}</span></td>
          <td class="num">
            <div class="rate-wrap">
              <span>${r.passed_count}/${r.total_count} <strong>(${Zs(r.pass_rate)})</strong></span>
              <div class="mini-bar"><span style="width:${u.toFixed(1)}%"></span></div>
            </div>
          </td>
          <td class="num score-cell">
            <strong>${r.weighted_score.toFixed(2)}</strong>
            <span class="muted">/ ${r.max_weighted_score.toFixed(2)}</span>
          </td>
          <td class="num">
            <div><strong>${ke(r.total_tokens)}</strong></div>
            <div class="sub-metric" title="Input (incl. cache) / Cache Read / Output">
              in ${ke(r.total_input_tokens)} · cr ${ke(r.cache_read_tokens)} · out ${ke(r.total_output_tokens)}
            </div>
          </td>
          <td class="num">${$e(r.total_duration_ms)}</td>
          <td class="num">${r.total_steps.toLocaleString("en-US")}</td>
          <td class="num">${d}</td>
        </tr>
      `}).join("");o.innerHTML=`
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Agent</th>
            <th>Model Identity &amp; Runs</th>
            <th class="num">Games</th>
            <th class="num">Pass Rate</th>
            <th class="num">Score</th>
            <th class="num">Tokens (incl. cache)</th>
            <th class="num">Duration</th>
            <th class="num">Steps</th>
            <th class="num">Trunc</th>
          </tr>
        </thead>
        <tbody>${s}</tbody>
      </table>
    </div>
  `}function Dv(o,t){if(t.length===0){o.innerHTML=`
      <div class="empty-state">
        <div class="empty-title">No historical runs match your filters</div>
      </div>
    `;return}const e=t.map(n=>{const i=n.total_count>0?n.passed_count/n.total_count:0,s=n.is_complete?'<span class="pill badge-pass">complete</span>':`<span class="pill badge-warn">${ot(n.status||"partial")}</span>`;return`
        <tr class="clickable-row" data-run-id="${ot(n.run_id)}">
          <td>
            <div class="model-cell">
              <a class="row-link" href="#/runs/${encodeURIComponent(n.run_id)}">${ot(n.model)}</a>
              ${js(n.thinking)}
            </div>
            <div class="sub-metric">${ot(n.run_id)} · ${ot(n.started_at)}</div>
          </td>
          <td class="col-agent">${Fn(n.agent,n.llm_type)}</td>
          <td><span class="pill badge-neutral">${ot(n.game_id)}</span></td>
          <td>
            <span>${ot(n.suite_type)}</span>
            <span class="muted">${ot(n.suite_version||n.suite_id)}</span>
          </td>
          <td>${s}</td>
          <td class="num">${n.passed_count}/${n.total_count} (${Zs(i)})</td>
          <td class="num"><strong>${n.weighted_score.toFixed(2)}</strong> <span class="muted">/ ${n.max_weighted_score.toFixed(2)}</span></td>
          <td class="num">${ke(n.total_tokens)}</td>
          <td class="num">${$e(n.total_duration_ms)}</td>
          <td class="num">${n.total_steps}</td>
        </tr>
      `}).join("");o.innerHTML=`
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>Model &amp; Timestamp</th>
            <th>Agent</th>
            <th>Game</th>
            <th>Suite</th>
            <th>Status</th>
            <th class="num">Passed</th>
            <th class="num">Score</th>
            <th class="num">Tokens</th>
            <th class="num">Duration</th>
            <th class="num">Steps</th>
          </tr>
        </thead>
        <tbody>${e}</tbody>
      </table>
    </div>
  `,o.querySelectorAll("tr.clickable-row").forEach(n=>{n.addEventListener("click",i=>{if(i.target.closest("a"))return;const s=n.dataset.runId;s&&(window.location.hash=`#/runs/${encodeURIComponent(s)}`)})})}function Fu(o){var t;return o.llm_type??((t=Object.values(o.games??{})[0])==null?void 0:t.llm_type)}function Gv(o){return Ue(Fu(o),o.agent)}const Nh=["#38bdf8","#34d399","#f59e0b","#a78bfa","#f472b6","#fb7185","#22d3ee","#facc15"];function Iv(o){const t=[...o].sort((i,s)=>i.x-s.x||s.y-i.y),e=[];let n=-1/0;for(const i of t)i.y>n+1e-9?(i.isPareto=!0,e.push(i),n=i.y):Math.abs(i.y-n)<=1e-9&&e.length>0&&Math.abs(i.x-e[e.length-1].x)<=1e-9&&(i.isPareto=!0);return e}function Uh(o,t,e,n,i){const f=e.map((S,P)=>({entry:S,x:Math.max(0,n(S)),y:S.weighted_score,color:Nh[P%Nh.length],isPareto:!1})),m=Iv(f),_=Math.max(1,...f.map(S=>S.x)),g=Math.max(1,...f.map(S=>S.y),...e.map(S=>S.max_weighted_score)),p=0,w=_*1.1,x=0,v=g*1.08,T=S=>56+(S-p)/Math.max(1e-6,w-p)*440,E=S=>228-(S-x)/Math.max(1e-6,v-x)*204,y=[];for(let S=0;S<=4;S++){const P=v*S/4,L=E(P);y.push(`<line x1="56" y1="${L.toFixed(1)}" x2="496" y2="${L.toFixed(1)}" stroke="rgba(148,163,184,0.14)" stroke-dasharray="3 3" />`,`<text x="48" y="${(L+4).toFixed(1)}" text-anchor="end" fill="#94a3b8" font-size="10">${P.toFixed(0)}</text>`);const U=w*S/4,O=T(U);y.push(`<line x1="${O.toFixed(1)}" y1="24" x2="${O.toFixed(1)}" y2="228" stroke="rgba(148,163,184,0.10)" stroke-dasharray="3 3" />`,`<text x="${O.toFixed(1)}" y="244" text-anchor="middle" fill="#94a3b8" font-size="10">${ot(i(U))}</text>`)}let A="";m.length>=2&&(A=`<polyline points="${m.map(P=>`${T(P.x).toFixed(1)},${E(P.y).toFixed(1)}`).join(" ")}" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3" opacity="0.85" />`);const b=f.map(S=>{const P=T(S.x),L=E(S.y),U=Gv(S.entry),W=`${`${S.entry.model} [${U}] (${S.entry.thinking})`} · Score ${S.y.toFixed(2)} · ${i(S.x)} · Pass ${Zs(S.entry.pass_rate)}${S.isPareto?" · Pareto Frontier":""}`,F=`${S.entry.model.slice(0,14)} [${U}]`,$=S.isPareto?`<circle cx="${P.toFixed(1)}" cy="${L.toFixed(1)}" r="9" fill="none" stroke="#34d399" stroke-width="1.6" opacity="0.85" />`:"";return`
        <g class="chart-point" data-tip="${ot(W)}">
          ${$}
          <circle cx="${P.toFixed(1)}" cy="${L.toFixed(1)}" r="5.5" fill="${S.color}" stroke="#0b1220" stroke-width="1.6" />
          <text x="${(P+8).toFixed(1)}" y="${(L-6).toFixed(1)}" fill="#cbd5e1" font-size="10">${ot(F)}</text>
        </g>
      `}).join("");return`
    <div class="chart-card">
      <div class="chart-card-head">
        <h3>${ot(o)}</h3>
        <span class="pareto-legend"><span class="pareto-swatch"></span>Pareto Frontier</span>
      </div>
      <svg viewBox="0 0 520 270" class="efficiency-svg" role="img" aria-label="${ot(o)}">
        ${y.join("")}
        <line x1="56" y1="24" x2="56" y2="228" stroke="rgba(148,163,184,0.35)" />
        <line x1="56" y1="228" x2="496" y2="228" stroke="rgba(148,163,184,0.35)" />
        <text x="${520/2}" y="264" text-anchor="middle" fill="#64748b" font-size="11">${ot(t)} (lower is better →)</text>
        <text x="14" y="${270/2}" text-anchor="middle" fill="#64748b" font-size="11" transform="rotate(-90 14 ${270/2})">Weighted Score</text>
        ${A}
        ${b}
      </svg>
    </div>
  `}function Lv(o,t){if(t.length===0){o.innerHTML="";return}const e=Uh("Score vs. Total Tokens","Total Tokens (incl. cache)",t,s=>s.total_tokens,s=>ke(s)),n=Uh("Score vs. Total Duration","Total Duration",t,s=>s.total_duration_ms,s=>$e(s));o.innerHTML=`
    <div class="charts-grid">${e}${n}</div>
    <div class="chart-tooltip hidden" id="chart-tooltip"></div>
  `;const i=o.querySelector("#chart-tooltip");i&&o.querySelectorAll(".chart-point").forEach(s=>{s.addEventListener("mouseenter",r=>{const a=s.dataset.tip??"";i.textContent=a,i.classList.remove("hidden");const l=r;i.style.left=`${l.clientX+12}px`,i.style.top=`${l.clientY-28}px`}),s.addEventListener("mousemove",r=>{const a=r;i.style.left=`${a.clientX+12}px`,i.style.top=`${a.clientY-28}px`}),s.addEventListener("mouseleave",()=>{i.classList.add("hidden")})})}function Nv(o){const t=Math.max(0,Math.min(1,o));return t>=.85?"rgba(16, 185, 129, 0.38)":t>=.55?"rgba(234, 179, 8, 0.30)":t>0?"rgba(249, 115, 22, 0.28)":"rgba(239, 68, 68, 0.22)"}function Uv(o,t,e){if(t.length===0||e.length===0){o.innerHTML="";return}const n=e.map(s=>`<th title="${ot(s.name)} (${ot(s.category)}, phase ${s.phase})">${ot(s.id)}</th>`).join(""),i=t.map(s=>{const r=Fu(s),a=Ue(r,s.agent),l=e.map(c=>{var f;const h=(f=s.games)==null?void 0:f[c.id];if(!h)return'<td class="hm-cell hm-empty">—</td>';const u=h.total_count>0?h.passed_count/h.total_count:0;return`<td class="hm-cell" style="background:${Nv(u)}">
            <a class="hm-link" href="#/runs/${encodeURIComponent(h.run_id)}" title="${ot(s.model)} [${ot(a)}] (${ot(s.thinking)}) · ${ot(c.name)}: ${h.passed_count}/${h.total_count}">
              <strong>${Math.round(u*100)}%</strong>
              <span>${h.passed_count}/${h.total_count}</span>
            </a>
          </td>`}).join("");return`
        <tr>
          <th class="hm-row-head">
            <span>${ot(s.model)}</span>
            ${Fn(s.agent,r)}
            <span class="pill badge-neutral">${ot(s.thinking)}</span>
          </th>
          ${l}
        </tr>
      `}).join("");o.innerHTML=`
    <div class="panel">
      <div class="panel-head">
        <h3>Model × Game Pass-Rate Matrix</h3>
        <span class="muted">Click any evaluated cell to inspect puzzle-by-puzzle results &amp; launch 3D replay</span>
      </div>
      <div class="table-scroll">
        <table class="heatmap-table">
          <thead>
            <tr>
              <th>Model Identity</th>
              ${n}
            </tr>
          </thead>
          <tbody>${i}</tbody>
        </table>
      </div>
    </div>
  `}function Ds(o){const t=new Map,e=[...o].sort((a,l)=>{const c=a.finished_at??"",h=l.finished_at??"";return c!==h?h.localeCompare(c):l.started_at.localeCompare(a.started_at)});for(const a of e){const l=Ue(a.llm_type,a.agent),c=`${a.model}\0${a.thinking}\0${l}\0${a.game_id}`;t.has(c)||t.set(c,a)}const n=new Map;for(const a of t.values()){const l=Ue(a.llm_type,a.agent),c=`${a.model}\0${a.thinking}\0${l}`,h=n.get(c)??[];h.push(a),n.set(c,h)}const i=[];for(const a of n.values()){const l=a[0],c=Ue(l.llm_type,l.agent),h=a.reduce((y,A)=>y+A.passed_count,0),u=a.reduce((y,A)=>y+A.total_count,0),d=Math.round(a.reduce((y,A)=>y+A.weighted_score,0)*1e4)/1e4,f=Math.round(a.reduce((y,A)=>y+A.max_weighted_score,0)*1e4)/1e4,m=a.reduce((y,A)=>y+A.total_input_tokens,0),_=a.reduce((y,A)=>y+A.cache_read_tokens,0),g=a.reduce((y,A)=>y+A.cache_creation_tokens,0),p=a.reduce((y,A)=>y+A.total_output_tokens,0),w=m+p,x=a.reduce((y,A)=>y+A.total_duration_ms,0),v=a.reduce((y,A)=>y+A.total_steps,0),T=a.reduce((y,A)=>y+A.truncated_levels,0),E={};for(const y of a)E[y.game_id]=y;i.push({rank:0,model:l.model,thinking:l.thinking,agent:c,llm_type:l.llm_type,games_completed:a.length,game_ids:a.map(y=>y.game_id).sort(),batch_ids:Array.from(new Set(a.map(y=>y.batch_id))).sort(),passed_count:h,total_count:u,pass_rate:u>0?h/u:0,weighted_score:d,max_weighted_score:f,total_input_tokens:m,cache_read_tokens:_,cache_creation_tokens:g,total_output_tokens:p,total_tokens:w,total_duration_ms:x,total_steps:v,truncated_levels:T,games:E})}i.sort((a,l)=>l.weighted_score-a.weighted_score||a.total_tokens-l.total_tokens||a.total_duration_ms-l.total_duration_ms||a.total_steps-l.total_steps||a.model.localeCompare(l.model)||a.thinking.localeCompare(l.thinking)||Ue(a.llm_type,a.agent).localeCompare(Ue(l.llm_type,l.agent)));let s=0,r="";return i.forEach((a,l)=>{const c=`${a.weighted_score}|${a.total_tokens}|${a.total_duration_ms}|${a.total_steps}`;a.rank=c===r?s:l+1,s=a.rank,r=c}),i}function kh(o,t){const e=r=>{const a=[-r.weighted_score,r.total_tokens,r.total_duration_ms,r.total_steps];return t?[-r.games_completed,...a]:a},n=(r,a)=>{for(let l=0;l<r.length;l++)if(r[l]!==a[l])return r[l]-a[l];return 0};o.sort((r,a)=>n(e(r),e(a))||r.model.localeCompare(a.model)||r.thinking.localeCompare(a.thinking)||Ue(r.llm_type,r.agent).localeCompare(Ue(a.llm_type,a.agent)));let i=0,s=null;o.forEach((r,a)=>{const l=e(r);r.rank=s!==null&&n(l,s)===0?i:a+1,i=r.rank,s=l})}function kv(o,t){const e=[],n=[];for(const i of o){const s=new Set(i.game_ids);(t.every(r=>s.has(r))?e:n).push({...i})}return kh(e,!1),kh(n,!0),{full:e,partial:n}}function Fv(o,t="all",e="all",n="all"){return o.filter(i=>i.suite_type==="legacy"&&(t==="all"||i.thinking===t)&&(e==="all"||i.game_id===e)&&(n==="all"||Ue(i.llm_type,i.agent)===n))}function Bv(o){let t=!1,e="official",n=0,i="",s="all",r="all",a="all",l=!1,c=!1,h=null;o.innerHTML='<div class="loading-box">Loading benchmark leaderboard...</div>';const u=()=>{var _t,wt,Gt,j,ut,yt,ct,Lt,K,St;if(t||!h)return;const d=h,f=d.official_groups&&d.official_groups.length>0?d.official_groups:((_t=d.official)==null?void 0:_t.groups)??[];n>=f.length&&(n=0);const m=f[n]??null;!i&&d.custom.suites.length>0&&(i=d.custom.suites[0].suite_id);const _=d.runs.some(tt=>tt.suite_type==="legacy");!_&&e==="legacy"&&(e="official");const g=Array.from(new Set(d.runs.map(tt=>tt.thinking||"none"))).sort();let p=[],w=[],x=[],v=0;if(e==="official")if(m){p=d.runs.filter(st=>{if(st.suite_type!=="official"||!l&&!st.is_complete||st.suite_version!==m.suite_version||st.rules_version!==m.rules_version)return!1;const Mt=m.game_file_hashes;if(Object.keys(Mt).length>0){if(!Object.prototype.hasOwnProperty.call(Mt,st.game_id))return!1;const gt=Mt[st.game_id];if(gt&&st.game_file_hash!==gt)return!1}return!(r!=="all"&&st.thinking!==r||a!=="all"&&st.game_id!==a||s!=="all"&&Ue(st.llm_type,st.agent)!==s)});const tt=m.required_game_ids??Object.keys(m.game_file_hashes),J=new Set(tt),dt=a==="all"&&!l&&J.size>0?p.filter(st=>J.has(st.game_id)):p,I=a==="all"?tt:[a];v=I.length;const Ft=!l&&r==="all"&&a==="all"&&s==="all";if(Ft&&m.partial_leaderboard)w=m.leaderboard,x=m.partial_leaderboard;else if(l)w=Ds(p);else{const st=kv(Ft?m.leaderboard:Ds(dt),I);w=st.full,x=st.partial}}else p=d.runs.filter(tt=>tt.suite_type==="official"&&(l||tt.is_complete)&&(r==="all"||tt.thinking===r)&&(a==="all"||tt.game_id===a)&&(s==="all"||Ue(tt.llm_type,tt.agent)===s)),w=Ds(p);else if(e==="legacy")p=Fv(d.runs,r,a,s),w=Ds(p);else{const tt=d.custom.suites.find(J=>J.suite_id===i)??d.custom.suites[0]??null;p=(tt?tt.runs:d.custom.runs).filter(J=>(l||J.is_complete)&&(r==="all"||J.thinking===r)&&(a==="all"||J.game_id===a)&&(s==="all"||Ue(J.llm_type,J.agent)===s)),w=Ds(p)}const T=w[0]??null,E=w.length>0?[...w].sort((tt,J)=>J.weighted_score/Math.max(1,J.total_tokens)-tt.weighted_score/Math.max(1,tt.total_tokens))[0]:null,y=((wt=d.official)==null?void 0:wt.suite_version)||d.active_suite_version||"v1.2",A=((Gt=d.official)==null?void 0:Gt.rules_version)||d.active_rules_version||"2.0",b=f.map((tt,J)=>{var dt;return`<option value="${J}" ${J===n?"selected":""}>suite ${ot(tt.suite_version||y)} · rules ${ot(tt.rules_version||A)} (${tt.leaderboard.length} models${(dt=tt.partial_leaderboard)!=null&&dt.length?` + ${tt.partial_leaderboard.length} partial`:""})</option>`}).join(""),S=d.custom.suites.map(tt=>`<option value="${ot(tt.suite_id)}" ${tt.suite_id===i?"selected":""}>${ot(tt.suite_id)} (${tt.runs.length} runs)</option>`).join(""),L=[`<option value="all" ${s==="all"?"selected":""}>All Agents</option>`,...["PGB","Claude","Codex"].map(tt=>`<option value="${ot(tt)}" ${s===tt?"selected":""}>${ot(tt)}</option>`)].join(""),U=tt=>{var J;return tt.llm_type??((J=Object.values(tt.games??{})[0])==null?void 0:J.llm_type)},O=[`<option value="all" ${r==="all"?"selected":""}>All Thinking</option>`,...g.map(tt=>`<option value="${ot(tt)}" ${r===tt?"selected":""}>${ot(tt)}</option>`)].join(""),W=[`<option value="all" ${a==="all"?"selected":""}>All Games (${d.games.length})</option>`,...d.games.map(tt=>`<option value="${ot(tt.id)}" ${a===tt.id?"selected":""}>${ot(tt.name)} (${ot(tt.id)})</option>`)].join(""),F=e==="official"&&m&&a==="all"&&!l&&m.required_game_ids&&m.required_game_ids.length>0?new Set(m.required_game_ids):null,$=a==="all"?F?d.games.filter(tt=>F.has(tt.id)):d.games:d.games.filter(tt=>tt.id===a);o.innerHTML=`
      <div class="page-stack">
        <section class="hero-strip">
          <div>
            <h1>Benchmark Leaderboard</h1>
            <p class="hero-sub">
              Pure reasoning &amp; efficiency evaluation across ${d.games.length} registered game(s) · Exported ${ot(d.generated_at)}
            </p>
          </div>
          <div class="hero-actions">
            <a class="btn-ghost" href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
            <a class="btn-primary" href="#/replay">Open 3-Way 3D Replay</a>
          </div>
        </section>

        <section class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-label">Active Cohort</span>
            <strong class="kpi-value">${e==="official"?ot((m==null?void 0:m.suite_version)||y):e==="legacy"?"legacy":ot(i||"custom")}</strong>
            <span class="kpi-meta">${e==="official"?`rules ${ot((m==null?void 0:m.rules_version)||A)}`:e==="legacy"?"Imported Historical Results (no 3D replay)":"Procedural Custom Suite"}</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Ranked Models</span>
            <strong class="kpi-value">${w.length}</strong>
            <span class="kpi-meta">${p.length} run record(s) matched</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Top Score Leader</span>
            <div class="kpi-value-row">
              <strong class="kpi-value" title="${T?ot(`${T.model} [${Ue(U(T),T.agent)}] (${T.thinking})`):""}">${T?ot(T.model):"—"}</strong>
              ${T?Fn(T.agent,U(T)):""}
            </div>
            <span class="kpi-meta">${T?`${ot(T.thinking)} · ${T.weighted_score.toFixed(2)} pts · ${T.passed_count}/${T.total_count} solved`:"No runs yet"}</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Best Score / Token</span>
            <div class="kpi-value-row">
              <strong class="kpi-value" title="${E?ot(`${E.model} [${Ue(U(E),E.agent)}] (${E.thinking})`):""}">${E?ot(E.model):"—"}</strong>
              ${E?Fn(E.agent,U(E)):""}
            </div>
            <span class="kpi-meta">${E?`${ot(E.thinking)} · ${ke(E.total_tokens)} tok · ${$e(E.total_duration_ms)}`:"No runs yet"}</span>
          </div>
        </section>

        <section class="panel controls-panel">
          <div class="filter-bar">
            <div class="segmented" role="group" aria-label="Suite Selector">
              <button type="button" class="btn-seg ${e==="official"?"active":""}" data-suite="official">Official</button>
              <button type="button" class="btn-seg ${e==="custom"?"active":""}" data-suite="custom">Custom</button>
              ${_?`<button type="button" class="btn-seg ${e==="legacy"?"active":""}" data-suite="legacy">Legacy</button>`:""}
            </div>

            ${e==="official"?`<select id="lb-cohort" class="select-input" aria-label="Official cohort version">${b||`<option value="0">suite ${ot(y)} · rules ${ot(A)} (0 models)</option>`}</select>`:e==="custom"?`<select id="lb-custom-suite" class="select-input" aria-label="Custom suite">${S||'<option value="">No custom suites</option>'}</select>`:'<span class="pill badge-neutral" id="lb-legacy-note">Imported historical results · no 3D replay</span>'}

            <select id="lb-agent" class="select-input" aria-label="Agent filter">${L}</select>
            <select id="lb-thinking" class="select-input" aria-label="Thinking filter">${O}</select>
            <select id="lb-game" class="select-input" aria-label="Game filter">${W}</select>

            <label class="toggle-chip">
              <input type="checkbox" id="lb-incomplete" ${l?"checked":""} />
              <span>Include incomplete/partial</span>
            </label>
            <label class="toggle-chip">
              <input type="checkbox" id="lb-history" ${c?"checked":""} />
              <span>Show all historical runs</span>
            </label>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <h3>${c?"All Historical Run Records":"Model Standings"}</h3>
            <span class="muted">${c?"Every matching historical run (newest first)":"Latest run per (model, thinking, agent, game) in cohort"}</span>
          </div>
          <div id="lb-table-host"></div>
        </section>

        ${!c&&x.length>0?`<section class="panel" id="lb-partial-panel">
          <div class="panel-head">
            <h3>Partial Coverage</h3>
            <span class="muted">Not ranked on the full board: these models have not completed all ${v} game(s) of this cohort</span>
          </div>
          <div id="lb-partial-host"></div>
        </section>`:""}

        <section id="lb-charts-host"></section>
        <section id="lb-heatmap-host"></section>

        <section class="panel" id="lb-scoring-panel">
          <div class="panel-head">
            <h3>Evaluation &amp; Scoring Criteria</h3>
            <span class="muted">
              Rules v2.0 · Suite v1.2 ·
              <a href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">github.com/PureGameBenchmark/PureGameBenchmark</a>
            </span>
          </div>
          <div class="scoring-grid">
            <div class="scoring-card">
              <h4>Difficulty Weighting &amp; Speed Bonus (80% / 20%)</h4>
              <ul class="scoring-list">
                <li><strong>Solved Level Score:</strong> <code>w + 0.25 × w × f(t)</code>; unsolved or timed-out levels score <code>0</code>.</li>
                <li><strong>Base Weights (w):</strong> <code>easy = 1</code>, <code>medium = 2</code>, <code>hard = 3</code> (max speed bonus: <code>0.25</code>, <code>0.50</code>, <code>0.75</code>).</li>
                <li><strong>Per-Level Max:</strong> <code>easy 1.25</code>, <code>medium 2.50</code>, <code>hard 3.75</code>.</li>
                <li><strong>Per-Game Max (15 levels):</strong> <code>37.5</code> pts (<code>30</code> base + <code>7.5</code> speed).</li>
                <li><strong>Core Overall Max (12 games, 180 puzzles):</strong> <code>450.0</code> pts (<code>360</code> base + <code>90</code> speed).</li>
              </ul>
            </div>
            <div class="scoring-card">
              <h4>Time Limit &amp; Speed Schedule f(t)</h4>
              <ul class="scoring-list">
                <li><strong>Unified Limit:</strong> <code>600s</code> (10 min) per level across all tiers and games.</li>
                <li><strong>Effective Duration t:</strong> Excludes discarded <code>api_retry</code> stream-drop retries and backoff wait time.</li>
                <li><strong>Step Schedule f(t):</strong> <code>≤30s: 1.0</code> · <code>≤60s: 0.8</code> · <code>≤120s: 0.6</code> · <code>≤240s: 0.4</code> · <code>≤420s: 0.2</code> · <code>420–600s: 0.0</code>.</li>
                <li><strong>Cohort Isolation:</strong> Standings are strictly grouped by <code>(suite_version, rules_version, game_file_hash)</code>.</li>
              </ul>
            </div>
            <div class="scoring-card">
              <h4>Tie-Breakers &amp; Ranking Rules</h4>
              <ol class="scoring-list">
                <li>Higher <strong>weighted total score</strong> (<code>weighted_score</code>) ranks first.</li>
                <li>Fewer <strong>total tokens</strong> (<code>input + output</code>, including cache reads) ranks first.</li>
                <li>Shorter <strong>total duration</strong> (<code>total_duration_ms</code>) ranks first.</li>
                <li>Fewer <strong>total steps</strong> (<code>total_steps</code>) ranks first.</li>
              </ol>
              <p class="scoring-note">Full standings require completing all 12 core games (<code>is_complete = 1</code>); partial runs appear in Partial Coverage. Agents (<code>PGB</code>, <code>Claude</code>, <code>Codex</code>) are ranked independently.</p>
            </div>
          </div>
        </section>
      </div>
    `;const B=o.querySelector("#lb-table-host"),Z=o.querySelector("#lb-charts-host"),et=o.querySelector("#lb-heatmap-host");if(c)Dv(B,p);else{Lh(B,w,$,{includeIncomplete:l});const tt=o.querySelector("#lb-partial-host");tt&&Lh(tt,x,$,{includeIncomplete:l})}Lv(Z,w),Uv(et,w,$),o.querySelectorAll("[data-suite]").forEach(tt=>{tt.addEventListener("click",()=>{e=tt.dataset.suite,u()})}),(j=o.querySelector("#lb-cohort"))==null||j.addEventListener("change",tt=>{n=Number(tt.target.value),u()}),(ut=o.querySelector("#lb-custom-suite"))==null||ut.addEventListener("change",tt=>{i=tt.target.value,u()}),(yt=o.querySelector("#lb-agent"))==null||yt.addEventListener("change",tt=>{s=tt.target.value,u()}),(ct=o.querySelector("#lb-thinking"))==null||ct.addEventListener("change",tt=>{r=tt.target.value,u()}),(Lt=o.querySelector("#lb-game"))==null||Lt.addEventListener("change",tt=>{a=tt.target.value,u()}),(K=o.querySelector("#lb-incomplete"))==null||K.addEventListener("change",tt=>{l=tt.target.checked,u()}),(St=o.querySelector("#lb-history"))==null||St.addEventListener("change",tt=>{c=tt.target.checked,u()})};return ur().then(d=>{t||(h=d,u())}).catch(d=>{t||(d instanceof Ws?o.innerHTML=`
          <div class="empty-state">
            <div class="empty-title">No Static Leaderboard Export Found</div>
            <p class="empty-sub">This server looks like a live arena server or an unbuilt static directory. Export results with <code>pgb leaderboard build</code>, or switch to the Live Arena.</p>
            <div style="margin-top:1rem;"><a class="btn-primary" href="#/live">Go to Live Arena</a></div>
          </div>
        `:o.innerHTML=`<div class="error-banner">${ot(d instanceof Error?d.message:String(d))}</div>`)}),{dispose:()=>{t=!0}}}function Fh(o){return{slot:o,model:"",thinking:"none",llm_type:"",status:"idle",games:[],total_levels:0,completed_levels:0,passed_levels:0,weighted_score:0,max_weighted_score:0,model_input_tokens:0,model_cache_read_tokens:0,model_cache_creation_tokens:0,model_output_tokens:0,model_duration_ms:0,model_steps:0,current_level:null,last_finished_level:null}}class Ov{constructor(t={}){M(this,"ws",null);M(this,"callbacks");M(this,"state",{schema_version:1,batch:null,slots:{},ranking:[]});M(this,"lastSeq",0);M(this,"status","disconnected");M(this,"closedByUser",!1);M(this,"reconnectTimer",null);M(this,"reconnectAttempt",0);this.callbacks=t}getState(){return this.state}getStatus(){return this.status}connect(){if(this.closedByUser=!1,this.clearReconnectTimer(),this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;const e=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;this.setStatus("connecting");try{const n=new WebSocket(e);this.ws=n,n.addEventListener("open",()=>{this.reconnectAttempt=0,this.setStatus("connected")}),n.addEventListener("message",i=>{if(typeof i.data=="string")try{const s=JSON.parse(i.data);this.handleEnvelope(s)}catch{}}),n.addEventListener("close",()=>{this.ws=null,this.setStatus("disconnected"),this.closedByUser||this.scheduleReconnect()}),n.addEventListener("error",()=>{this.setStatus("disconnected","WebSocket connection failed")})}catch{this.setStatus("disconnected","WebSocket unavailable"),this.closedByUser||this.scheduleReconnect()}}requestSync(){this.ws&&this.ws.readyState===WebSocket.OPEN?this.ws.send(JSON.stringify({type:"request_sync"})):this.connect()}disconnect(){this.closedByUser=!0,this.clearReconnectTimer(),this.ws&&(this.ws.close(),this.ws=null),this.setStatus("disconnected")}setStatus(t,e){var n,i;this.status=t,(i=(n=this.callbacks).onStatusChange)==null||i.call(n,t,e)}clearReconnectTimer(){this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null)}scheduleReconnect(){this.clearReconnectTimer();const t=Math.min(8e3,1e3*Math.pow(1.5,this.reconnectAttempt));this.reconnectAttempt+=1,this.reconnectTimer=window.setTimeout(()=>{this.closedByUser||this.connect()},t)}ingestEnvelope(t){this.handleEnvelope(t)}handleEnvelope(t){var e,n,i,s;if(t.type==="state_sync"){if(t.seq<this.lastSeq)return;const r=t.payload;this.lastSeq=t.seq,this.state={schema_version:r.schema_version??1,batch:r.batch??null,slots:r.slots??{},ranking:Array.isArray(r.ranking)?r.ranking:[]},(n=(e=this.callbacks).onStateChange)==null||n.call(e,this.state,"state_sync");return}typeof t.seq=="number"&&t.seq<=this.lastSeq&&this.lastSeq>0||(typeof t.seq=="number"&&(this.lastSeq=t.seq),this.applyEvent(t.type,t.payload??{}),(s=(i=this.callbacks).onStateChange)==null||s.call(i,this.state,t.type))}getOrCreateSlot(t){const e=String(t);return this.state.slots[e]||(this.state.slots[e]=Fh(t)),this.state.slots[e]}applyEvent(t,e){var r,a,l,c,h,u;if(t==="batch_started"){this.state.batch={batch_id:String(e.batch_id??""),suite_type:String(e.suite_type??"official"),suite_id:String(e.suite_id??""),suite_version:String(e.suite_version??""),games:e.games??[],models:e.models??[],display_concurrency:Number(e.display_concurrency??1),resumed:!!e.resumed,total_levels:Number(e.total_levels??0),status:"running",interrupted:!1,common_level_keys:null,error:null},this.state.ranking=[];return}if(t==="batch_finished"){this.state.batch||(this.state.batch={batch_id:String(e.batch_id??""),suite_type:"official",suite_id:"",suite_version:"",games:[],models:[],display_concurrency:1,resumed:!1,total_levels:0,status:"complete",interrupted:!1,common_level_keys:null,error:null}),this.state.batch.status=String(e.status??"complete"),this.state.batch.interrupted=!!e.interrupted,this.state.batch.common_level_keys=e.common_level_keys??null,this.state.batch.error=e.error!==void 0&&e.error!==null?String(e.error):null,this.state.ranking=Array.isArray(e.ranking)?e.ranking:[];return}if(e.slot===void 0||e.slot===null)return;const n=Number(e.slot),i=this.getOrCreateSlot(n);if(t==="slot_assigned"){const d=Fh(n);d.model=String(e.model??""),d.thinking=String(e.thinking??"none"),d.llm_type=String(e.llm_type??""),d.status="running",this.state.slots[String(n)]=d;return}if(t==="model_started"){i.model=String(e.model??i.model),i.thinking=String(e.thinking??i.thinking),i.llm_type=String(e.llm_type??i.llm_type),i.games=Array.isArray(e.games)?e.games:i.games,i.total_levels=Number(e.total_levels??i.total_levels),e.passed_count!==void 0&&e.passed_count!==null&&(i.passed_levels=Number(e.passed_count)),e.completed_count!==void 0&&e.completed_count!==null&&(i.completed_levels=Number(e.completed_count)),e.weighted_score!==void 0&&e.weighted_score!==null&&(i.weighted_score=Number(e.weighted_score)),e.max_weighted_score!==void 0&&e.max_weighted_score!==null&&(i.max_weighted_score=Number(e.max_weighted_score)),e.total_input_tokens!==void 0&&e.total_input_tokens!==null&&(i.model_input_tokens=Number(e.total_input_tokens)),e.cache_read_tokens!==void 0&&e.cache_read_tokens!==null&&(i.model_cache_read_tokens=Number(e.cache_read_tokens)),e.cache_creation_tokens!==void 0&&e.cache_creation_tokens!==null&&(i.model_cache_creation_tokens=Number(e.cache_creation_tokens)),e.total_output_tokens!==void 0&&e.total_output_tokens!==null&&(i.model_output_tokens=Number(e.total_output_tokens)),e.total_duration_ms!==void 0&&e.total_duration_ms!==null&&(i.model_duration_ms=Number(e.total_duration_ms)),e.total_steps!==void 0&&e.total_steps!==null&&(i.model_steps=Number(e.total_steps)),i.status="running";return}if(t==="level_started"){const d=Number(e.max_steps??0),f=Number(e.max_tool_calls??0),m=e.snapshot??null;i.model=String(e.model??i.model),i.thinking=String(e.thinking??i.thinking),i.current_level={run_id:String(e.run_id??""),attempt_id:String(e.attempt_id??""),game_id:String(e.game_id??""),level_id:String(e.level_id??""),tier:String(e.tier??""),puzzle_hash:String(e.puzzle_hash??""),level_index:Number(e.level_index??0),levels_total:Number(e.levels_total??0),max_steps:d,max_tool_calls:f,max_chances:Number(e.max_chances??1),max_duration_sec:Number(e.max_duration_sec??0),turn_idx:0,steps_in_chance:0,total_steps:0,tool_calls_used:0,chances_used:1,remaining_calls:f,remaining_steps:d,truncated_turns:0,input_tokens:0,output_tokens:0,turn_input_tokens:0,turn_output_tokens:0,query_preview:"",stream_text:"",last_action:"",last_feedback:"",actions:[],ascii:String(e.ascii??""),snapshot:m,recent_frames:m?[m]:[]},(a=(r=this.callbacks).onFramesQueued)==null||a.call(r,n,m?[m]:[],!0);return}const s=i.current_level;if(t==="turn_started"&&s){s.turn_idx=Number(e.turn_idx??s.turn_idx),s.chances_used=Number(e.chances_used??s.chances_used),s.steps_in_chance=Number(e.steps_in_chance??s.steps_in_chance),s.total_steps=Number(e.total_steps??s.total_steps),s.tool_calls_used=Number(e.tool_calls_used??s.tool_calls_used),s.remaining_calls=Number(e.remaining_calls??s.remaining_calls),s.remaining_steps=Number(e.remaining_steps??s.remaining_steps),s.query_preview=String(e.query_preview??""),s.stream_text="";return}if(t==="token_delta"&&s){const d=String(e.delta??"");d&&(s.stream_text=(s.stream_text+d).slice(-4e3));return}if(t==="token_counts"&&s){s.input_tokens=Number(e.input_tokens??s.input_tokens),s.output_tokens=Number(e.output_tokens??s.output_tokens),s.turn_input_tokens=Number(e.turn_input_tokens??s.turn_input_tokens),s.turn_output_tokens=Number(e.turn_output_tokens??s.turn_output_tokens);return}if(t==="turn_truncated"&&s){s.truncated_turns=Number(e.total_truncated_turns??s.truncated_turns);return}if(t==="frame_emitted"&&s){s.steps_in_chance=Number(e.steps_in_chance??s.steps_in_chance),s.total_steps=Number(e.total_steps??s.total_steps),s.tool_calls_used=Number(e.tool_calls_used??s.tool_calls_used),s.chances_used=Number(e.chances_used??s.chances_used);const d=String(e.action_label??e.tool_name??"");if(d){const m=e.valid===!1?"invalid":"ok";s.last_action=d,s.actions=[...s.actions,`${d} [${m}]`].slice(-5)}e.feedback_preview!==void 0&&(s.last_feedback=String(e.feedback_preview??"")),e.ascii!==void 0&&(s.ascii=String(e.ascii??"")),e.snapshot&&typeof e.snapshot=="object"&&(s.snapshot=e.snapshot);const f=Array.isArray(e.frames)?e.frames:s.snapshot?[s.snapshot]:[];f.length>0&&(s.recent_frames=[...s.recent_frames,...f].slice(-32),(c=(l=this.callbacks).onFramesQueued)==null||c.call(l,n,f));return}if(t==="turn_completed"&&s){e.action_label&&(s.last_action=String(e.action_label)),e.result_summary!==void 0&&(s.last_feedback=String(e.result_summary??"")),s.input_tokens=Number(e.total_input_tokens??s.input_tokens),s.output_tokens=Number(e.total_output_tokens??s.output_tokens),s.total_steps=Number(e.steps??s.total_steps),s.tool_calls_used=Number(e.tool_calls??s.tool_calls_used),s.chances_used=Number(e.chances_used??s.chances_used);return}if(t==="level_finished"){const d=!!e.passed;i.completed_levels+=1,d&&(i.passed_levels+=1),i.weighted_score+=Number(e.score??0);const f=Number(e.input_tokens??0),m=Number(e.cache_read_tokens??0),_=Number(e.cache_creation_tokens??0),g=Number(e.output_tokens??0),p=Number(e.duration_ms??0),w=Number(e.steps??0);i.model_input_tokens+=f,i.model_cache_read_tokens+=m,i.model_cache_creation_tokens+=_,i.model_output_tokens+=g,i.model_duration_ms+=p,i.model_steps+=w,s&&(s.input_tokens=0,s.output_tokens=0,s.turn_input_tokens=0,s.turn_output_tokens=0,s.truncated_turns=Number(e.truncated_turns??s.truncated_turns),e.snapshot&&typeof e.snapshot=="object"&&(s.snapshot=e.snapshot),(u=(h=this.callbacks).onFramesQueued)==null||u.call(h,n,s.snapshot?[s.snapshot]:[],!0)),i.last_finished_level={game_id:String(e.game_id??(s==null?void 0:s.game_id)??""),level_id:String(e.level_id??(s==null?void 0:s.level_id)??""),tier:String(e.tier??(s==null?void 0:s.tier)??""),puzzle_hash:String(e.puzzle_hash??(s==null?void 0:s.puzzle_hash)??""),passed:d,score:Number(e.score??0),terminal:String(e.terminal??""),steps:w,duration_ms:p,input_tokens:f,output_tokens:g};return}t==="model_finished"&&(i.status=String(e.status??"complete"),e.passed_count!==void 0&&(i.passed_levels=Number(e.passed_count)),e.completed_count!==void 0&&(i.completed_levels=Number(e.completed_count)),e.weighted_score!==void 0&&(i.weighted_score=Number(e.weighted_score)),e.max_weighted_score!==void 0&&(i.max_weighted_score=Number(e.max_weighted_score)),e.total_input_tokens!==void 0&&(i.model_input_tokens=Number(e.total_input_tokens)),e.cache_read_tokens!==void 0&&e.cache_read_tokens!==null&&(i.model_cache_read_tokens=Number(e.cache_read_tokens)),e.cache_creation_tokens!==void 0&&e.cache_creation_tokens!==null&&(i.model_cache_creation_tokens=Number(e.cache_creation_tokens)),e.total_output_tokens!==void 0&&(i.model_output_tokens=Number(e.total_output_tokens)),e.total_duration_ms!==void 0&&(i.model_duration_ms=Number(e.total_duration_ms)),e.total_steps!==void 0&&(i.model_steps=Number(e.total_steps)),i.current_level&&(i.current_level.input_tokens=0,i.current_level.output_tokens=0))}}function Bu(o){const t=document.createElement("section");return t.className="pane-card",t.dataset.paneId=o.paneId,t.innerHTML=`
    <header class="pane-header">
      <div class="pane-title-wrap">
        <div class="pane-model-row">
          <strong class="pane-model-name">${ot(o.model||"Waiting...")}</strong>
          ${Fn(o.agent,o.llmType)}
          ${js(o.thinking||"none")}
        </div>
        <div class="pane-subtitle">${ot(o.subtitle??"")}</div>
      </div>
      <div class="pane-header-badge"></div>
    </header>
    <div class="pane-stats-bar"></div>
    <div class="pane-viewport" data-pane-overlay="${ot(o.paneId)}">
      <div class="viewport-corner-hint">Drag to Orbit · Scroll to Zoom</div>
      <div class="viewport-status-pill hidden"></div>
      <div class="viewport-truth-card hidden"></div>
    </div>
    <footer class="pane-footer">
      <div class="pane-action-line"></div>
      <pre class="pane-stream-box hidden"></pre>
      <details class="pane-drawer ${o.showDrawer?"":"hidden"}">
        <summary>Reasoning &amp; Response Excerpt</summary>
        <div class="pane-drawer-body"></div>
      </details>
    </footer>
  `,{rootEl:t,overlayEl:t.querySelector(".pane-viewport"),headerBadgeEl:t.querySelector(".pane-header-badge"),statsEl:t.querySelector(".pane-stats-bar"),statusOverlayEl:t.querySelector(".viewport-status-pill"),truthBoxEl:t.querySelector(".viewport-truth-card"),footerActionEl:t.querySelector(".pane-action-line"),footerStreamEl:t.querySelector(".pane-stream-box"),drawerEl:t.querySelector(".pane-drawer"),drawerBodyEl:t.querySelector(".pane-drawer-body")}}function Ou(o,t){const e=t.inputTokens+t.outputTokens,n=t.truncatedTurns&&t.truncatedTurns>0?`<span class="stat-pill stat-warn">trunc ${t.truncatedTurns}</span>`:"";o.statsEl.innerHTML=`
    <span class="stat-pill"><strong>Steps</strong> ${ot(t.stepsLabel)}</span>
    <span class="stat-pill"><strong>Calls</strong> ${ot(t.callsLabel)}</span>
    <span class="stat-pill"><strong>Time</strong> ${ot($e(t.elapsedMs))}</span>
    <span class="stat-pill" title="Input ${ke(t.inputTokens)} (Cache Read ${ke(t.cacheReadTokens??0)}) + Output ${ke(t.outputTokens)}">
      <strong>Tok</strong> ${ot(ke(e))}
    </span>
    ${n}
  `}const Bh={type:"change"},wl={type:"start"},zu={type:"end"},ko=new pl,Oh=new Zn,zv=Math.cos(70*kd.DEG2RAD),Te=new N,Ze=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ca=1e-6;class Hv extends tf{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new ti,this._lastTargetPosition=new N,this._quat=new ti().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new er,this._sphericalDelta=new er,this._scale=1,this._panOffset=new N,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new N,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wv.bind(this),this._onPointerDown=Vv.bind(this),this._onPointerUp=$v.bind(this),this._onContextMenu=Jv.bind(this),this._onMouseWheel=qv.bind(this),this._onKeyDown=Zv.bind(this),this._onTouchStart=jv.bind(this),this._onTouchMove=Kv.bind(this),this._onMouseDown=Xv.bind(this),this._onMouseMove=Yv.bind(this),this._interceptControlDown=Qv.bind(this),this._interceptControlUp=tM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bh),this.update(),this.state=he.NONE}update(t=null){const e=this.object.position;Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ze:n>Math.PI&&(n-=Ze),i<-Math.PI?i+=Ze:i>Math.PI&&(i-=Ze),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Te.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ko.origin.copy(this.object.position),ko.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ko.direction))<zv?this.object.lookAt(this.target):(Oh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ko.intersectPlane(Oh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ca||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ca||this._lastTargetPosition.distanceToSquared(this.target)>ca?(this.dispatchEvent(Bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ze/60*this.autoRotateSpeed*t:Ze/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){this.screenSpacePanning===!0?Te.setFromMatrixColumn(e,1):(Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te)),Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Te.copy(i).sub(this.target);let s=Te.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Vv(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Wv(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function $v(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zu),this.state=he.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Xv(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=he.DOLLY;break;case ts.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=he.ROTATE}break;case ts.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(wl)}function Yv(o){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function qv(o){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(o.preventDefault(),this.dispatchEvent(wl),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(zu))}function Zv(o){this.enabled!==!1&&this._handleKeyDown(o)}function jv(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=he.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=he.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(wl)}function Kv(o){switch(this._trackPointer(o),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=he.NONE}}function Jv(o){this.enabled!==!1&&o.preventDefault()}function Qv(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tM(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const qi={position:[0,6,10],target:[0,0,0],fov:45};function eM(o,t){for(let n=0;n<3;n++)if(Math.abs(o.position[n]-t.position[n])>.001||Math.abs(o.target[n]-t.target[n])>.001)return!0;return Math.abs((o.fov??45)-(t.fov??45))>.001||Math.abs((o.maxPolarAngle??Math.PI*.495)-(t.maxPolarAngle??Math.PI*.495))>.001}class Hu{constructor(t,e){M(this,"containerEl");M(this,"canvas");M(this,"glRenderer",null);M(this,"panes",[]);M(this,"resizeObserver");M(this,"rafId",null);M(this,"lastTimeMs",0);M(this,"syncCamera",!1);M(this,"isPropagatingSync",!1);M(this,"onFrameTick");M(this,"webglError",!1);M(this,"tempSpherical",new er);M(this,"tempOffset",new N);M(this,"handleWindowResize",()=>{this.syncRendererSize()});this.containerEl=t,this.onFrameTick=e,this.canvas=document.createElement("canvas"),this.canvas.className="scissor-webgl-canvas",this.canvas.setAttribute("aria-hidden","true"),this.containerEl.prepend(this.canvas);try{this.glRenderer=new F_({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.glRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.glRenderer.shadowMap.enabled=!0,this.glRenderer.shadowMap.type=Xh,this.glRenderer.toneMapping=qh,this.glRenderer.toneMappingExposure=1.08,this.glRenderer.setClearColor(593693,1)}catch{this.webglError=!0,this.glRenderer=null,this.canvas.style.display="none"}this.resizeObserver=new ResizeObserver(()=>{this.syncRendererSize()}),this.resizeObserver.observe(this.containerEl),window.addEventListener("resize",this.handleWindowResize),this.syncRendererSize(),this.startLoop()}isWebGLAvailable(){return!this.webglError&&this.glRenderer!==null}setSyncCamera(t){this.syncCamera=t}getSyncCamera(){return this.syncCamera}setPanes(t){this.clearPanes();for(const e of t){const n=new hp,i=new an(45,1,.1,250);i.position.set(...qi.position);const s=new Hv(i,e.overlayEl);s.enableDamping=!0,s.dampingFactor=.08,s.minDistance=2,s.maxDistance=110,s.maxPolarAngle=Math.PI*.495,s.target.set(...qi.target),s.update();const r={id:e.id,overlayEl:e.overlayEl,scene:n,camera:i,controls:s,rendererImpl:null,gameId:null,defaultPreset:{...qi},baseDistance:new N(...qi.position).distanceTo(new N(...qi.target))};s.addEventListener("change",()=>{!this.syncCamera||this.isPropagatingSync||this.propagateCameraFrom(r)}),this.resizeObserver.observe(e.overlayEl),this.panes.push(r),e.initialSnapshot&&this.updatePaneSnapshot(e.id,e.initialSnapshot,0)}this.syncRendererSize()}getPane(t){return this.panes.find(e=>e.id===t)}updatePaneSnapshot(t,e,n=180){var s;const i=this.getPane(t);if(!(!i||!e)){if(i.gameId!==e.game_id||!i.rendererImpl){i.rendererImpl&&i.rendererImpl.dispose(),this.disposeSceneLights(i.scene),i.scene.clear();const r=O_(e.game_id);r.init(i.scene,e),i.rendererImpl=r,i.gameId=e.game_id;const a=((s=r.getCameraPreset)==null?void 0:s.call(r,e))??qi;this.applyCameraPreset(i,a)}else if(i.rendererImpl.getCameraPreset){const r=i.rendererImpl.getCameraPreset(e);eM(i.defaultPreset,r)&&(n<=0?this.applyCameraPreset(i,r):i.defaultPreset={position:[...r.position],target:[...r.target],fov:r.fov??45,maxPolarAngle:r.maxPolarAngle??Math.PI*.495})}i.rendererImpl.applySnapshot(e,n)}}resetCameras(){this.isPropagatingSync=!0;try{for(const t of this.panes)this.applyCameraPreset(t,t.defaultPreset)}finally{this.isPropagatingSync=!1}}applyCameraPreset(t,e){t.defaultPreset={position:[...e.position],target:[...e.target],fov:e.fov??45,maxPolarAngle:e.maxPolarAngle??Math.PI*.495},t.camera.fov=t.defaultPreset.fov??45,t.controls.maxPolarAngle=t.defaultPreset.maxPolarAngle??Math.PI*.495,t.camera.position.set(...e.position),t.controls.target.set(...e.target),t.baseDistance=Math.max(1,t.camera.position.distanceTo(t.controls.target)),t.camera.updateProjectionMatrix(),t.controls.update()}propagateCameraFrom(t){this.isPropagatingSync=!0;try{this.tempOffset.subVectors(t.camera.position,t.controls.target),this.tempSpherical.setFromVector3(this.tempOffset);const e=this.tempSpherical.radius/Math.max(1,t.baseDistance);for(const n of this.panes){if(n===t)continue;const i=new er(Math.max(2,e*n.baseDistance),this.tempSpherical.phi,this.tempSpherical.theta);this.tempOffset.setFromSpherical(i),n.camera.position.copy(n.controls.target).add(this.tempOffset),n.camera.lookAt(n.controls.target),n.controls.update()}}finally{this.isPropagatingSync=!1}}syncRendererSize(){if(!this.glRenderer)return;const t=this.containerEl.getBoundingClientRect(),e=Math.max(1,Math.floor(t.width)),n=Math.max(1,Math.floor(t.height));this.glRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.glRenderer.setSize(e,n,!1)}startLoop(){this.lastTimeMs=performance.now();const t=e=>{const n=Math.min(.1,Math.max(0,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.onFrameTick&&this.onFrameTick(n),this.renderFrame(n),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}renderFrame(t){var n;if(!this.glRenderer)return;const e=this.canvas.getBoundingClientRect();if(!(e.width<=0||e.height<=0)){this.glRenderer.setScissorTest(!1),this.glRenderer.clear(!0,!0,!0),this.glRenderer.setScissorTest(!0);for(const i of this.panes){i.controls.update(),(n=i.rendererImpl)==null||n.update(t);const s=i.overlayEl.getBoundingClientRect();if(s.width<=1||s.height<=1||s.bottom<=e.top||s.top>=e.bottom||s.right<=e.left||s.left>=e.right)continue;const r=s.left-e.left,a=s.top-e.top,l=s.width,c=s.height,h=e.height-(a+c),u=l/c;Math.abs(i.camera.aspect-u)>1e-4&&(i.camera.aspect=u,i.camera.updateProjectionMatrix()),this.glRenderer.setViewport(r,h,l,c),this.glRenderer.setScissor(r,h,l,c),this.glRenderer.clearDepth(),this.glRenderer.render(i.scene,i.camera)}}}disposeSceneLights(t){t.traverse(e=>{var i,s,r,a;const n=e;n.shadow&&((s=(i=n.shadow.map)==null?void 0:i.dispose)==null||s.call(i),(a=(r=n.shadow).dispose)==null||a.call(r))})}clearPanes(){var t;for(const e of this.panes)this.resizeObserver.unobserve(e.overlayEl),e.controls.dispose(),(t=e.rendererImpl)==null||t.dispose(),this.disposeSceneLights(e.scene),e.scene.clear();this.panes=[]}dispose(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.clearPanes(),this.resizeObserver.disconnect(),window.removeEventListener("resize",this.handleWindowResize),this.glRenderer&&(this.glRenderer.dispose(),this.glRenderer=null),this.canvas.remove()}}function nM(o){var w,x,v;let t=!1,e=!1,n=!1,i="",s="";const r=new Map;o.innerHTML=`
    <div class="page-stack">
      <section class="hero-strip">
        <div>
          <div class="model-cell">
            <h1>Live Benchmark Arena</h1>
            <span class="pill badge-neutral" id="live-ws-badge">Connecting...</span>
          </div>
          <p class="hero-sub" id="live-batch-meta">Waiting for <code>state_sync</code> from local <code>pgb run --display web</code> server on <code>/ws</code>...</p>
        </div>
        <div class="hero-actions">
          <label class="toggle-chip">
            <input type="checkbox" id="live-sync-cam" />
            <span>Sync Camera</span>
          </label>
          <button type="button" class="btn-ghost" id="live-reset-cam">Reset View</button>
          <button type="button" class="btn-ghost" id="live-resync">Request Sync</button>
        </div>
      </section>

      <section id="live-podium-host"></section>

      <section class="arena-stage" id="live-stage">
        <div class="arena-grid cols-1" id="live-grid">
          <div class="empty-state">Waiting for evaluation slots to start...</div>
        </div>
      </section>
    </div>
  `;const a=o.querySelector("#live-ws-badge"),l=o.querySelector("#live-batch-meta"),c=o.querySelector("#live-podium-host"),h=o.querySelector("#live-stage"),u=o.querySelector("#live-grid"),d=new Hu(h,T=>{for(const E of r.values())if(E.frameQueue.length!==0&&(E.drainCooldownMs-=T*1e3,E.drainCooldownMs<=0)){const y=E.frameQueue.shift(),A=Math.max(45,Math.min(180,320/Math.max(1,E.frameQueue.length+1)));E.drainCooldownMs=A,E.lastAppliedSnap=y,d.updatePaneSnapshot(`slot-${E.slotId}`,y,A*.85)}});if(!d.isWebGLAvailable()){const T=document.createElement("div");T.className="error-banner",T.textContent="WebGL context is unavailable; live text & token telemetry remain active.",h.prepend(T)}const f=(T,E)=>{t||(T==="connected"?(a.textContent="WS Connected",a.className="pill badge-pass"):T==="connecting"?(a.textContent="Connecting...",a.className="pill badge-warn"):(a.textContent=E?`Disconnected (${E})`:"Disconnected",a.className="pill badge-fail"))},m=T=>{var S;const E=T.batch;if(!E||E.status==="running"||n){c.innerHTML="";return}const A=E.status==="interrupted"||E.interrupted?E.common_level_keys!==null?`<div class="podium-notice is-warn">Interrupted (Ctrl+C): ranked fairly across <strong>${E.common_level_keys.length}</strong> common completed level(s).</div>`:`<div class="podium-notice is-warn">Interrupted (Ctrl+C): batch stopped before completion (${ot(E.batch_id)}).</div>`:E.status==="failed"?`<div class="podium-notice is-fail">Batch failed: ${ot(E.error||"Unknown error")}</div>`:`<div class="podium-notice is-pass">Evaluation batch complete (${ot(E.batch_id)}).</div>`,b=T.ranking.map(P=>`
        <div class="podium-card rank-${P.rank}">
          <div class="podium-top">
            ${Sl(P.rank)}
            <div class="model-cell">
              <strong>${ot(P.model)}</strong>
              ${Fn(P.agent,P.llm_type)}
              ${js(P.thinking)}
            </div>
          </div>
          <div class="podium-score">${P.weighted_score.toFixed(2)} <span>/ ${P.max_weighted_score.toFixed(2)} pts</span></div>
          <div class="podium-stats">
            <span>Pass ${P.passed_count}/${P.evaluated_count} (${Zs(P.pass_rate)})</span>
            <span>Tokens ${ke(P.total_tokens)} (cr ${ke(P.cache_read_tokens)})</span>
            <span>Time ${$e(P.total_duration_ms)} · ${P.total_steps} steps</span>
          </div>
        </div>
      `).join("");c.innerHTML=`
      <section class="panel podium-panel">
        <div class="panel-head">
          <h3>Final Standings (#1 / #2 / #3)</h3>
          <button type="button" class="btn-ghost" id="live-dismiss-podium">Hide Podium</button>
        </div>
        ${A}
        <div class="podium-grid">${b||'<div class="muted">No completed results to rank.</div>'}</div>
      </section>
    `,(S=c.querySelector("#live-dismiss-podium"))==null||S.addEventListener("click",()=>{n=!0,c.innerHTML=""})},_=T=>{const E=T.map(y=>`${y.slot}:${y.model}:${y.thinking}:${y.llm_type??""}:${y.agent??""}`).join(",");if(E!==s){if(s=E,r.clear(),u.innerHTML="",T.length===0){d.setPanes([]),u.className="arena-grid cols-1",u.innerHTML='<div class="empty-state">Connected to <code>/ws</code>. Waiting for batch slots to be assigned...</div>';return}u.className=`arena-grid cols-${Math.min(3,T.length)}`;const y=T.map(A=>{var S,P;const b=Bu({paneId:`slot-${A.slot}`,model:A.model||`Slot ${A.slot}`,thinking:A.thinking||"none",agent:A.agent,llmType:A.llm_type,subtitle:A.current_level?`${A.current_level.game_id} · ${A.current_level.level_id}`:"Idle",showDrawer:!1});return u.appendChild(b.rootEl),r.set(A.slot,{slotId:A.slot,hud:b,lastAppliedSnap:((S=A.current_level)==null?void 0:S.snapshot)??null,lastLevelKey:A.current_level?`${A.current_level.run_id}:${A.current_level.attempt_id}:${A.current_level.level_id}`:"",frameQueue:[],drainCooldownMs:0}),{id:`slot-${A.slot}`,overlayEl:b.overlayEl,initialSnapshot:((P=A.current_level)==null?void 0:P.snapshot)??null}});d.setPanes(y)}for(const y of T){const A=r.get(y.slot);if(!A)continue;const{hud:b}=A,S=b.rootEl.querySelector(".pane-model-name");S&&S.textContent!==(y.model||`Slot ${y.slot}`)&&(S.textContent=y.model||`Slot ${y.slot}`);const P=b.rootEl.querySelector(".pane-subtitle"),L=y.current_level;P&&(P.textContent=L?`${L.game_id} · ${L.level_id} (${L.tier}) · Level ${L.level_index}/${L.levels_total}`:y.last_finished_level?`Last: ${y.last_finished_level.level_id} (${y.last_finished_level.terminal})`:"Waiting for puzzle...");const U=y.status==="complete"?"badge-pass":y.status==="interrupted"||y.status==="failed"?"badge-warn":"badge-neutral";b.headerBadgeEl.innerHTML=`
        <span class="pill ${U}">${ot(y.status)}</span>
        <span class="muted">${y.passed_levels}/${y.completed_levels} solved · ${y.weighted_score.toFixed(2)} pts</span>
      `;const O=y.model_input_tokens+((L==null?void 0:L.input_tokens)??0),W=y.model_output_tokens+((L==null?void 0:L.output_tokens)??0);if(Ou(b,{stepsLabel:L?`${L.total_steps}/${L.max_steps}`:`${y.model_steps}`,callsLabel:L?`${L.tool_calls_used}/${L.max_tool_calls}`:"—",elapsedMs:y.model_duration_ms,inputTokens:O,cacheReadTokens:y.model_cache_read_tokens,outputTokens:W,truncatedTurns:(L==null?void 0:L.truncated_turns)??0}),L){const F=`${L.run_id}:${L.attempt_id}:${L.level_id}`,$=A.lastLevelKey!==F;A.lastLevelKey=F,L.snapshot&&A.frameQueue.length===0&&A.lastAppliedSnap!==L.snapshot&&(A.lastAppliedSnap=L.snapshot,d.updatePaneSnapshot(`slot-${y.slot}`,L.snapshot,$?0:140))}L?(b.footerActionEl.innerHTML=`
          <span class="action-chip">${ot(L.last_action||`turn ${L.turn_idx}`)}</span>
          <span class="feedback-line">${ot(L.last_feedback||"")}</span>
        `,L.stream_text?(b.footerStreamEl.classList.remove("hidden"),b.footerStreamEl.textContent=L.stream_text.slice(-900),b.footerStreamEl.scrollTop=b.footerStreamEl.scrollHeight):b.footerStreamEl.classList.add("hidden")):(b.footerActionEl.innerHTML='<span class="muted">Idle</span>',b.footerStreamEl.classList.add("hidden"))}},g=T=>{if(t)return;const E=T.batch;E?(E.status!==i&&(E.status==="running"&&(n=!1),i=E.status),l.textContent=`Batch ${E.batch_id} · ${E.suite_type} (${E.suite_version||E.suite_id}) · Games: ${E.games.join(", ")} · Status: ${E.status}`):l.textContent="Connected to /ws — awaiting batch_started event...";const y=Object.values(T.slots).sort((A,b)=>A.slot-b.slot);_(y),m(T)},p=new Ov({onStatusChange:f,onStateChange:(T,E)=>{if(E==="state_sync")for(const y of r.values())y.frameQueue=[];g(T)},onFramesQueued:(T,E,y=!1)=>{const A=r.get(T);if(A){if(y){if(A.frameQueue=[],A.drainCooldownMs=0,E.length>0){const b=E[0];A.lastAppliedSnap=b,d.updatePaneSnapshot(`slot-${T}`,b,0)}return}E.length!==0&&(A.frameQueue.push(...E),A.frameQueue.length>48&&(A.frameQueue=A.frameQueue.slice(-48)))}}});return(w=o.querySelector("#live-sync-cam"))==null||w.addEventListener("change",T=>{e=T.target.checked,d.setSyncCamera(e)}),(x=o.querySelector("#live-reset-cam"))==null||x.addEventListener("click",()=>{d.resetCameras()}),(v=o.querySelector("#live-resync"))==null||v.addEventListener("click",()=>{p.requestSync()}),p.connect(),{dispose:()=>{t=!0,p.disconnect(),d.dispose()}}}const iM=[1,2,5,10,30];function sM(o,t,e){var a,l,c,h,u,d,f,m,_;const n=iM.map(g=>`<button type="button" class="btn-seg ${t.speed===g?"active":""}" data-speed="${g}">${g}x</button>`).join(""),i=t.hasHiddenTruth?`<label class="toggle-chip">
        <input type="checkbox" id="rc-reveal-truth" ${t.revealTruth?"checked":""} />
        <span>Reveal Truth</span>
      </label>`:`<label class="toggle-chip muted disabled" title="This game has no hidden secret state">
        <input type="checkbox" id="rc-reveal-truth" disabled />
        <span>Reveal Truth</span>
      </label>`,s=t.axisMode==="step"?Math.max(.01,t.maxCursor):Math.max(1,t.maxCursor),r=t.axisMode==="step"?"0.02":"10";o.innerHTML=`
    <div class="replay-toolbar">
      <div class="toolbar-row">
        <div class="btn-group">
          <button type="button" class="btn-primary" id="rc-play">${t.playing?"Pause":"Play"}</button>
          <button type="button" class="btn-ghost" id="rc-restart" title="Restart from 0">Restart</button>
          <button type="button" class="btn-ghost" id="rc-prev" title="Step back">◀ Step</button>
          <button type="button" class="btn-ghost" id="rc-next" title="Step forward">Step ▶</button>
        </div>

        <div class="segmented" role="group" aria-label="Sync Axis">
          <button type="button" class="btn-seg ${t.axisMode==="time"?"active":""}" data-axis="time">Time Sync</button>
          <button type="button" class="btn-seg ${t.axisMode==="step"?"active":""}" data-axis="step">Step Sync</button>
        </div>

        <div class="segmented" role="group" aria-label="Playback Speed">
          ${n}
        </div>

        <div class="toolbar-toggles">
          <label class="toggle-chip ${t.axisMode==="step"?"disabled":""}">
            <input type="checkbox" id="rc-compress" ${t.compressIdle?"checked":""} ${t.axisMode==="step"?"disabled":""} />
            <span>Compress Idle Think</span>
            ${t.idleSavedLabel?`<em class="saved-tag">${ot(t.idleSavedLabel)}</em>`:""}
          </label>
          <label class="toggle-chip">
            <input type="checkbox" id="rc-sync-cam" ${t.syncCamera?"checked":""} />
            <span>Sync Camera</span>
          </label>
          ${i}
          <button type="button" class="btn-ghost" id="rc-reset-cam">Reset View</button>
        </div>
      </div>

      <div class="scrubber-row">
        <input
          type="range"
          id="rc-scrubber"
          min="0"
          max="${s}"
          step="${r}"
          value="${Math.min(s,Math.max(0,t.cursor))}"
          aria-label="Replay timeline scrubber"
        />
        <span class="scrubber-readout" id="rc-readout">${ot(t.cursorLabel)}</span>
      </div>
    </div>
  `,(a=o.querySelector("#rc-play"))==null||a.addEventListener("click",()=>e.onTogglePlay()),(l=o.querySelector("#rc-restart"))==null||l.addEventListener("click",()=>e.onRestart()),(c=o.querySelector("#rc-prev"))==null||c.addEventListener("click",()=>e.onStepDelta(-1)),(h=o.querySelector("#rc-next"))==null||h.addEventListener("click",()=>e.onStepDelta(1)),(u=o.querySelector("#rc-reset-cam"))==null||u.addEventListener("click",()=>e.onResetCameras()),o.querySelectorAll("[data-axis]").forEach(g=>{g.addEventListener("click",()=>{const p=g.dataset.axis;e.onAxisModeChange(p)})}),o.querySelectorAll("[data-speed]").forEach(g=>{g.addEventListener("click",()=>{e.onSpeedChange(Number(g.dataset.speed??1))})}),(d=o.querySelector("#rc-compress"))==null||d.addEventListener("change",g=>{e.onToggleCompressIdle(g.target.checked)}),(f=o.querySelector("#rc-sync-cam"))==null||f.addEventListener("change",g=>{e.onToggleSyncCamera(g.target.checked)}),(m=o.querySelector("#rc-reveal-truth"))==null||m.addEventListener("change",g=>{const p=g.target;if(!t.hasHiddenTruth){p.checked=!1;return}e.onToggleRevealTruth(p.checked)}),(_=o.querySelector("#rc-scrubber"))==null||_.addEventListener("input",g=>{const p=Number(g.target.value);e.onScrub(p)})}function zh(o,t){return t?o.filter(e=>e.puzzle_hash===t):[]}function oM(o){const t=[...o].sort((r,a)=>{if(r.passed!==a.passed)return r.passed?-1:1;if(r.duration_ms!==a.duration_ms)return r.duration_ms-a.duration_ms;const l=r.steps??0,c=a.steps??0;if(l!==c)return l-c;const h=(r.input_tokens??0)+(r.output_tokens??0),u=(a.input_tokens??0)+(a.output_tokens??0);return h!==u?h-u:r.attempt_id.localeCompare(a.attempt_id)}),e={};let n=0,i=null,s=null;return t.forEach((r,a)=>{const l=i===r.passed&&s===r.duration_ms?n:a+1;n=l,i=r.passed,s=r.duration_ms,e[r.attempt_id]={attempt_id:r.attempt_id,rank:l,label:`#${l}`,passed:r.passed,duration_ms:r.duration_ms}}),e}function rM(o){if(o.length===0)return[];const t=[...o].sort((n,i)=>n.start-i.start||n.end-i.end),e=[{...t[0]}];for(let n=1;n<t.length;n++){const i=t[n],s=e[e.length-1];i.start<=s.end+1e-6?s.end=Math.max(s.end,i.end):e.push({...i})}return e}function aM(o,t){for(const e of t)if(o>=e.start&&o<=e.end)return!0;return!1}function lM(o,t=800,e){const n=[],i=[],s=new Set([0]);o.forEach((g,p)=>{let w=0;for(const A of g)w=Math.max(w,A.t_start_ms,A.t_llm_end_ms,A.t_end_ms);const x=(e==null?void 0:e[p])??0,v=Math.max(0,w,x);n.push(v),s.add(v);const T=[];let E=0;const y=[...g].sort((A,b)=>A.t_start_ms-b.t_start_ms);for(const A of y){const b=Math.max(0,Math.min(v,A.t_start_ms)),S=Math.max(b,Math.min(v,A.t_llm_end_ms)),P=Math.max(S,Math.min(v,A.t_end_ms));b>E+1e-6&&T.push({start:E,end:b}),S>b+1e-6&&T.push({start:b,end:S}),s.add(b),s.add(S),s.add(P),E=Math.max(E,P)}v>E+1e-6&&T.push({start:E,end:v}),i.push(rM(T))});const r=n.reduce((g,p)=>Math.max(g,p),0);if(r<=0)return{segments:[],totalRawMs:0,totalCompressedMs:0,idleSavedMs:0,toCompressedMs:g=>Math.max(0,g),toRawMs:g=>Math.max(0,g)};const a=Array.from(s).filter(g=>Number.isFinite(g)&&g>=0&&g<=r).sort((g,p)=>g-p),l=[];for(const g of a)(l.length===0||g-l[l.length-1]>1e-6)&&l.push(g);l[l.length-1]<r-1e-6&&l.push(r);const c=[];for(let g=0;g<l.length-1;g++){const p=l[g],w=l[g+1];if(w-p<=1e-6)continue;const x=(p+w)/2;let v=0,T=!0;for(let A=0;A<n.length;A++)if(n[A]>=w-1e-6&&(v+=1,!aM(x,i[A]))){T=!1;break}const E=v>0&&T,y=c[c.length-1];y&&y.isCompressedIdle===E?y.rawEndMs=w:c.push({rawStartMs:p,rawEndMs:w,isCompressedIdle:E})}const h=[];let u=0;for(const g of c){const p=g.rawEndMs-g.rawStartMs;let w=p;if(g.isCompressedIdle){const x=t<=0?Math.min(p,1):Math.min(p,t);w=Math.max(Math.min(p,.5),x)}h.push({rawStartMs:g.rawStartMs,rawEndMs:g.rawEndMs,compressedStartMs:u,compressedEndMs:u+w,isCompressedIdle:g.isCompressedIdle}),u+=w}const d=u,f=Math.max(0,r-d);return{segments:h,totalRawMs:r,totalCompressedMs:d,idleSavedMs:f,toCompressedMs:g=>{if(g<=0||h.length===0)return 0;if(g>=r)return d;for(const p of h)if(g<=p.rawEndMs+1e-9){const w=p.rawEndMs-p.rawStartMs,x=w>0?Math.max(0,Math.min(1,(g-p.rawStartMs)/w)):0;return p.compressedStartMs+x*(p.compressedEndMs-p.compressedStartMs)}return d},toRawMs:g=>{if(g<=0||h.length===0)return 0;if(g>=d)return r;for(const p of h)if(g<=p.compressedEndMs+1e-9){const w=p.compressedEndMs-p.compressedStartMs,x=w>0?Math.max(0,Math.min(1,(g-p.compressedStartMs)/w)):0;return p.rawStartMs+x*(p.rawEndMs-p.rawStartMs)}return r}}}function cM(o){let t=1/0,e=-1,n=!1;for(const i of o)for(const s of i)n=!0,t=Math.min(t,s.turn_idx),e=Math.max(e,s.turn_idx);return n?{minTurnIdx:Math.min(0,t),maxStepCursor:e+1}:{minTurnIdx:0,maxStepCursor:0}}function ss(o,t){return o.frames.length>0?o.frames[o.frames.length-1]:t}function hM(o,t,e,n){if(o.length===0)return{snapshot:n>0?e:t,prevSnapshot:t,turn:null,turnIdx:0,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:n>0};const i=[...o].sort((g,p)=>g.turn_idx-p.turn_idx),s=i[0].turn_idx,r=i[i.length-1].turn_idx;if(n<s)return{snapshot:t,prevSnapshot:t,turn:null,turnIdx:Math.floor(n),subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1};if(n>=r+1){const g=i[i.length-1];let p=t;for(let w=0;w<i.length-1;w++)p=ss(i[w],p);return{snapshot:e,prevSnapshot:g.frames.length>0?ss(g,p):p,turn:g,turnIdx:r,subFrameIndex:Math.max(0,g.frames.length-1),subFrameCount:g.frames.length,localProgress:1,finished:!0}}const a=Math.floor(n),l=Math.max(0,Math.min(.999999,n-a));let c=t,h=null;for(const g of i){if(g.turn_idx===a){h=g;break}g.turn_idx<a&&(c=ss(g,c))}if(!h){const g=i.filter(p=>p.turn_idx<a).pop()??null;return{snapshot:c,prevSnapshot:c,turn:g,turnIdx:a,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1}}const u=h.frames;if(u.length===0)return{snapshot:c,prevSnapshot:c,turn:h,turnIdx:a,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1};const d=l*u.length,f=Math.min(u.length-1,Math.floor(d)),m=Math.max(0,Math.min(1,d-f)),_=f===0?c:u[f-1];return{snapshot:u[f],prevSnapshot:_,turn:h,turnIdx:a,subFrameIndex:f,subFrameCount:u.length,localProgress:m,finished:!1}}function uM(o,t,e,n,i){const s=[...o].sort((h,u)=>h.turn_idx-u.turn_idx),r=s.reduce((h,u)=>Math.max(h,u.t_end_ms,u.t_llm_end_ms,u.t_start_ms),0),a=Math.max(r,i??0);if(s.length===0){const h=n>=a&&a>0;return{snapshot:h?e:t,prevSnapshot:t,turn:null,turnIdx:0,isThinking:!h,localProgress:1,finished:h}}if(n>=a){const h=s[s.length-1];return{snapshot:e,prevSnapshot:ss(h,t),turn:h,turnIdx:h.turn_idx,isThinking:!1,localProgress:1,finished:!0}}let l=t;for(let h=0;h<s.length;h++){const u=s[h],d=s[h+1];if(n<u.t_llm_end_ms)return{snapshot:l,prevSnapshot:l,turn:u,turnIdx:u.turn_idx,isThinking:n>=u.t_start_ms,localProgress:1,finished:!1};const f=u.frames,m=Math.max(0,u.t_end_ms-u.t_llm_end_ms),_=d?d.t_llm_end_ms:a,g=f.length>0?Math.max(m,Math.min(800,f.length*140)):m,p=Math.max(u.t_end_ms,Math.min(_,u.t_llm_end_ms+g));if(n<p||!d){if(f.length===0)return{snapshot:l,prevSnapshot:l,turn:u,turnIdx:u.turn_idx,isThinking:!1,localProgress:1,finished:!1};const w=Math.max(1,p-u.t_llm_end_ms),v=Math.max(0,Math.min(.999999,(n-u.t_llm_end_ms)/w))*f.length,T=Math.min(f.length-1,Math.floor(v)),E=Math.max(0,Math.min(1,v-T)),y=T===0?l:f[T-1];return{snapshot:f[T],prevSnapshot:y,turn:u,turnIdx:u.turn_idx,isThinking:!1,localProgress:E,finished:!1}}l=ss(u,l)}const c=s[s.length-1];return{snapshot:e,prevSnapshot:ss(c,t),turn:c,turnIdx:c.turn_idx,isThinking:!1,localProgress:1,finished:!0}}const dM=new Set(["atoms","ray_paths","secret_code","secret","mines","mine_coords","mine_positions"]);function pM(o,t,e){if(!e){const n=new Set(dM);if(t)for(const r of Object.keys(t))n.add(r);let i=!1;const s={};for(const[r,a]of Object.entries(o.state))n.has(r)?i=!0:s[r]=a;return i?{...o,state:s}:o}if(!t)return o;if(o.game_id==="blackbox"){const n={...o.state};return Array.isArray(t.atoms)&&(n.atoms=t.atoms),Array.isArray(t.ray_paths)&&(n.ray_paths=t.ray_paths),{...o,state:n}}if(o.game_id==="guess"){const n={...o.state};return Array.isArray(t.secret_code)&&(n.secret_code=t.secret_code),{...o,state:n}}return{...o,state:{...o.state,...t}}}function fM(){const o=window.location.hash||"",t=o.indexOf("?");if(t<0)return{hash:"",attemptIds:[]};const e=new URLSearchParams(o.slice(t+1)),n=e.get("hash")??"",s=(e.get("attempts")??"").split(",").map(r=>r.trim()).filter(Boolean);return{hash:n,attemptIds:s}}function mM(o,t,e,n){if(e)return{input:n.input_tokens,cacheRead:n.cache_read_tokens,output:n.output_tokens,truncated:n.truncated_turns};let i=0,s=0,r=0,a=0;for(const l of o)l.turn_idx<=t&&(i+=l.input_tokens,s+=l.cache_read_tokens,r+=l.output_tokens,a+=l.truncated_before_turn);return{input:i,cacheRead:s,output:r,truncated:a}}function gM(o){let t=!1,e=null,n=null,i="all",s="all",r="",a=[],l="time",c=5,h=!0,u=!1,d=!1,f=!1,m=0,_=[],g=null,p={},w={minTurnIdx:0,maxStepCursor:0},x=null,v=null,T=null;o.innerHTML='<div class="loading-box">Loading replay index...</div>';const E=()=>l==="step"?Math.max(.01,w.maxStepCursor):h&&g?Math.max(1,g.totalCompressedMs):Math.max(1,(g==null?void 0:g.totalRawMs)??1),y=()=>{if(_.length===0)return"—";if(l==="step")return`Turn ${Math.floor(m)} / ${Math.max(0,Math.ceil(w.maxStepCursor)-1)}`;const F=h&&g?g.toRawMs(m):m,$=(g==null?void 0:g.totalRawMs)??0;return`${$e(F)} / ${$e($)}`},A=()=>{if(!x||t)return;const F=_.some(B=>B.replay.secret_truth!==null),$=l==="time"&&h&&g&&g.idleSavedMs>500?`-${$e(g.idleSavedMs)} idle`:"";sM(x,{playing:f,axisMode:l,speed:c,compressIdle:h,syncCamera:u,revealTruth:d,hasHiddenTruth:F,cursor:m,maxCursor:E(),cursorLabel:y(),idleSavedLabel:$},{onTogglePlay:()=>{m>=E()-1e-4&&(m=l==="step"?w.minTurnIdx:0),f=!f,A()},onRestart:()=>{f=!1,m=l==="step"?w.minTurnIdx:0,S(!0),A()},onStepDelta:B=>{if(f=!1,l==="step")m=Math.max(w.minTurnIdx,Math.min(w.maxStepCursor,Math.floor(m)+B));else{const Z=h&&g?g.toRawMs(m):m,et=Math.max(0,Math.min((g==null?void 0:g.totalRawMs)??0,Z+B*1e3));m=h&&g?g.toCompressedMs(et):et}S(!1),A()},onScrub:B=>{f=!1,m=B,S(!1),b()},onAxisModeChange:B=>{B!==l&&(f=!1,l=B,m=l==="step"?w.minTurnIdx:0,S(!0),A())},onSpeedChange:B=>{c=B,A()},onToggleCompressIdle:B=>{const Z=h&&g?g.toRawMs(m):m;h=B,m=h&&g?g.toCompressedMs(Z):Z,S(!1),A()},onToggleSyncCamera:B=>{u=B,e==null||e.setSyncCamera(B),A()},onToggleRevealTruth:B=>{d=B,S(!1),A()},onResetCameras:()=>{e==null||e.resetCameras()}})},b=()=>{if(!x)return;const F=x.querySelector("#rc-scrubber"),$=x.querySelector("#rc-readout");F&&(F.value=String(Math.min(E(),Math.max(0,m)))),$&&($.textContent=y())},S=F=>{var B;if(_.length===0)return;const $=l==="time"?h&&g?g.toRawMs(m):m:0;for(const Z of _){const{replay:et,attempt:_t,hud:wt}=Z,Gt=p[_t.attempt_id];let j,ut=0,yt=0,ct=!1,Lt=!1,K=null;if(l==="step"){const tt=hM(et.turns,et.initial_snapshot,et.final_snapshot,m);j=tt.snapshot,ut=tt.turnIdx,yt=tt.subFrameIndex,ct=tt.finished,K=tt.turn}else{const tt=uM(et.turns,et.initial_snapshot,et.final_snapshot,$,et.duration_ms);j=tt.snapshot,ut=tt.turnIdx,ct=tt.finished,Lt=tt.isThinking,K=tt.turn}const St=`${ut}|${yt}|${ct}|${Lt}|${d}|${((B=j.anim_hint)==null?void 0:B.type)??""}|${JSON.stringify(j.meta??{})}`;if(St!==Z.lastRenderKey||j!==Z.lastAppliedSnap){if(Z.lastRenderKey=St,j!==Z.lastAppliedSnap||d!==Z.lastAppliedRevealTruth){const st=j===Z.lastAppliedSnap;Z.lastAppliedSnap=j,Z.lastAppliedRevealTruth=d;const Mt=F||st?0:Math.max(60,Math.round(280/Math.max(1,c*.4))),gt=pM(j,et.secret_truth,d);e==null||e.updatePaneSnapshot(_t.attempt_id,gt,Mt)}const tt=Gt?`${Sl(Gt.rank)} <span class="muted">(${$e(Gt.duration_ms)})</span>`:"";wt.headerBadgeEl.innerHTML=`${tt} ${ct?ol(et.terminal,et.passed):""}`;const J=l==="step"?ct?et.duration_ms:(K==null?void 0:K.t_end_ms)??0:Math.min(et.duration_ms,$),dt=mM(et.turns,ut,ct,et),I=j.meta??{},Ft=typeof I.total_steps=="number"?I.total_steps:typeof I.moves_used=="number"?I.moves_used:ct?et.steps:0;if(Ou(wt,{stepsLabel:`${Ft}${ct?` / ${et.steps}`:""}`,callsLabel:ct?`${et.tool_calls}`:`turn ${ut}`,elapsedMs:J,inputTokens:dt.input,cacheReadTokens:dt.cacheRead,outputTokens:dt.output,truncatedTurns:dt.truncated}),ct?(wt.statusOverlayEl.textContent=et.passed?`SOLVED · ${$e(et.duration_ms)}`:`${et.terminal.toUpperCase()} · ${$e(et.duration_ms)}`,wt.statusOverlayEl.className=`viewport-status-pill ${et.passed?"is-pass":"is-fail"}`):Lt?(wt.statusOverlayEl.textContent=`Turn ${ut} · Thinking...`,wt.statusOverlayEl.className="viewport-status-pill is-thinking"):wt.statusOverlayEl.className="viewport-status-pill hidden",d&&et.secret_truth!==null?(wt.truthBoxEl.innerHTML=`<strong>Secret Truth</strong><pre>${ot(JSON.stringify(et.secret_truth,null,2))}</pre>`,wt.truthBoxEl.classList.remove("hidden")):wt.truthBoxEl.classList.add("hidden"),K){wt.footerActionEl.innerHTML=`
            <span class="action-chip">${ot(K.action_label||"turn")}</span>
            <span class="feedback-line">${ot(K.result_summary||"")}</span>
          `;const st=K.tool_calls.map(Mt=>`${Mt.name}(${JSON.stringify(Mt.input)}) -> ${Mt.result}`).join(`
`);wt.drawerBodyEl.innerHTML=`
            ${K.reasoning_excerpt?`<div class="excerpt-block"><strong>Reasoning Excerpt</strong><pre>${ot(K.reasoning_excerpt)}</pre></div>`:""}
            ${K.assistant_text_excerpt?`<div class="excerpt-block"><strong>Response Excerpt</strong><pre>${ot(K.assistant_text_excerpt)}</pre></div>`:""}
            ${st?`<div class="excerpt-block"><strong>Tool Calls</strong><pre>${ot(st)}</pre></div>`:""}
          `}else wt.footerActionEl.innerHTML='<span class="muted">Initial board state</span>',wt.drawerBodyEl.innerHTML='<span class="muted">Select or advance to a turn to inspect excerpts.</span>'}}};let P=0;const L=F=>{if(F.agent||F.llm_type)return{agent:F.agent,llmType:F.llm_type};const $=n==null?void 0:n.runs.find(B=>B.run_id===F.run_id);return{agent:$==null?void 0:$.agent,llmType:$==null?void 0:$.llm_type}},U=async()=>{if(!n||!T||!v)return;const F=++P,$=zh(n.attempts_index,r).filter(Z=>!!Z.replay_url),B=a.map(Z=>$.find(et=>et.attempt_id===Z)).filter(Z=>!!Z).slice(0,3);if(f=!1,_=[],T.innerHTML="",B.length===0){e==null||e.setPanes([]),T.innerHTML='<div class="empty-state">Select 1 to 3 comparable runs above to launch parallel 3D playback.</div>',g=null,A();return}T.innerHTML=`<div class="loading-box">Fetching ${B.length} replay payload(s)...</div>`;try{const Z=await Promise.all(B.map(Gt=>Pv(Gt.attempt_id,Gt.replay_url)));if(t||!T||F!==P)return;T.innerHTML="",T.className=`arena-grid cols-${B.length}`;const et=B.map((Gt,j)=>{const ut=Z[j],yt=L(Gt),ct=Bu({paneId:Gt.attempt_id,model:Gt.model,thinking:Gt.thinking,agent:yt.agent,llmType:yt.llmType,subtitle:`${Gt.suite_id} · ${Gt.level_id} · #${Gt.puzzle_hash.slice(0,8)}`,showDrawer:!0});return T.appendChild(ct.rootEl),_.push({attempt:Gt,replay:ut,hud:ct,lastRenderKey:"",lastAppliedSnap:null,lastAppliedRevealTruth:d}),{id:Gt.attempt_id,overlayEl:ct.overlayEl,initialSnapshot:ut.initial_snapshot}}),_t=Z.map(Gt=>Gt.turns),wt=Z.map(Gt=>Gt.duration_ms);g=lM(_t,800,wt),p=oM(B),w=cM(_t),m=l==="step"?w.minTurnIdx:0,e==null||e.setPanes(et),e==null||e.setSyncCamera(u),S(!0),A()}catch(Z){!t&&T&&F===P&&(T.innerHTML=`<div class="error-banner">${ot(Z instanceof Error?Z.message:String(Z))}</div>`)}},O=()=>{var ut,yt,ct,Lt;if(t||!n)return;const $=n.attempts_index.filter(K=>!!K.replay_url&&!!K.puzzle_hash);if($.length===0){o.innerHTML=`
        <div class="empty-state">
          <div class="empty-title">No Replays Available Yet</div>
          <p class="empty-sub">Run evaluations with <code>pgb run</code> and export via <code>pgb leaderboard build</code> to populate 3D replays.</p>
          <a class="btn-ghost" href="#/">Back to Leaderboard</a>
        </div>
      `;return}const B=$.filter(K=>!(i!=="all"&&K.suite_type!==i||s!=="all"&&K.game_id!==s)),Z=new Map;for(const K of B){const St=Z.get(K.puzzle_hash);St?St.attempts.push(K):Z.set(K.puzzle_hash,{puzzle_hash:K.puzzle_hash,game_id:K.game_id,level_id:K.level_id,tier:K.tier,suite_type:K.suite_type,suite_id:K.suite_id,attempts:[K]})}const et=Array.from(Z.values()).sort((K,St)=>St.attempts.length-K.attempts.length||K.game_id.localeCompare(St.game_id)||K.level_id.localeCompare(St.level_id));(!r||!Z.has(r))&&(r=((ut=et[0])==null?void 0:ut.puzzle_hash)??"",a=[]);const _t=zh($,r);a.length===0&&_t.length>0?a=_t.slice(0,3).map(K=>K.attempt_id):a=a.filter(K=>_t.some(St=>St.attempt_id===K));const wt=Array.from(new Set($.map(K=>K.game_id))).sort(),Gt=et.map(K=>`<option value="${ot(K.puzzle_hash)}" ${K.puzzle_hash===r?"selected":""}>[${ot(K.game_id)}] ${ot(K.level_id)} · ${ot(K.suite_id)} · #${ot(K.puzzle_hash.slice(0,8))} (${K.attempts.length} run${K.attempts.length>1?"s":""})</option>`).join(""),j=_t.map(K=>{const St=a.includes(K.attempt_id),tt=!St&&a.length>=3,J=L(K);return`
          <label class="candidate-chip ${St?"is-selected":""} ${tt?"is-disabled":""}">
            <input type="checkbox" class="pr-attempt-cb" value="${ot(K.attempt_id)}" ${St?"checked":""} ${tt?"disabled":""} />
            <span class="cand-main">
              <strong>${ot(K.model)}</strong>
              ${Fn(J.agent,J.llmType)}
              <span class="pill badge-neutral">${ot(K.thinking)}</span>
              ${ol(K.terminal,K.passed)}
            </span>
            <span class="cand-sub">${ot(K.suite_id)} · ${$e(K.duration_ms)} · ${K.steps} steps · ${ke(K.input_tokens+K.output_tokens)} tok</span>
          </label>
        `}).join("");if(e==null||e.dispose(),e=null,o.innerHTML=`
      <div class="page-stack">
        <section class="hero-strip">
          <div>
            <h1>3-Way Parallel 3D Replay</h1>
            <p class="hero-sub">
              Matched strictly by canonical <code>puzzle_hash</code> · Independent per-pane <code>OrbitControls</code> · Dual Time &amp; Step Sync
            </p>
          </div>
          <div class="hero-actions">
            <a class="btn-ghost" href="#/">Back to Leaderboard</a>
          </div>
        </section>

        <section class="panel selector-panel">
          <div class="filter-bar">
            <select id="pr-suite" class="select-input" aria-label="Suite filter">
              <option value="all" ${i==="all"?"selected":""}>All Suites</option>
              <option value="official" ${i==="official"?"selected":""}>Official</option>
              <option value="custom" ${i==="custom"?"selected":""}>Custom</option>
            </select>
            <select id="pr-game" class="select-input" aria-label="Game filter">
              <option value="all" ${s==="all"?"selected":""}>All Games</option>
              ${wt.map(K=>`<option value="${ot(K)}" ${s===K?"selected":""}>${ot(K)}</option>`).join("")}
            </select>
            <select id="pr-puzzle" class="select-input select-wide" aria-label="Puzzle selector by puzzle_hash">
              ${Gt}
            </select>
            <span class="hash-pill" title="Exact puzzle_hash: ${ot(r)}">hash: <code>${ot(r.slice(0,12))}</code></span>
          </div>

          <div class="candidate-strip">
            <div class="candidate-label">Comparable Runs (${_t.length} matching <code>${ot(r.slice(0,8))}</code> · pick 1–3):</div>
            <div class="candidate-grid">${j}</div>
          </div>
        </section>

        <section id="pr-controls-host"></section>

        <section class="arena-stage" id="pr-stage">
          <div class="arena-grid cols-1" id="pr-grid"></div>
        </section>
      </div>
    `,x=o.querySelector("#pr-controls-host"),v=o.querySelector("#pr-stage"),T=o.querySelector("#pr-grid"),v&&(e=new Hu(v,K=>{if(!f||_.length===0)return;const St=E();if(l==="step"){const tt=Math.max(.4,c*.35);m=Math.min(St,m+K*tt)}else m=Math.min(St,m+K*1e3*c);S(!1),b(),m>=St&&(f=!1,A())}),!e.isWebGLAvailable())){const K=document.createElement("div");K.className="error-banner",K.textContent="WebGL context is unavailable in this browser/environment; HUD metrics remain active.",v.prepend(K)}(yt=o.querySelector("#pr-suite"))==null||yt.addEventListener("change",K=>{i=K.target.value,r="",a=[],O()}),(ct=o.querySelector("#pr-game"))==null||ct.addEventListener("change",K=>{s=K.target.value,r="",a=[],O()}),(Lt=o.querySelector("#pr-puzzle"))==null||Lt.addEventListener("change",K=>{r=K.target.value,a=[],O()}),o.querySelectorAll(".pr-attempt-cb").forEach(K=>{K.addEventListener("change",()=>{const St=K.value;K.checked?!a.includes(St)&&a.length<3&&(a=[...a,St]):a=a.filter(tt=>tt!==St),O()})}),U()},W=fM();return ur().then(F=>{if(!t){if(n=F,W.hash&&(r=W.hash),W.attemptIds.length>0){const $=F.attempts_index.find(B=>B.attempt_id===W.attemptIds[0]);$&&!r&&(r=$.puzzle_hash),a=W.attemptIds.slice(0,3)}O()}}).catch(F=>{t||(F instanceof Ws?o.innerHTML=`
          <div class="empty-state">
            <div class="empty-title">Parallel Replay Is Static-Site Only</div>
            <p class="empty-sub">3-way parallel replay runs on exported static leaderboard sites (<code>pgb leaderboard build</code>). For real-time evaluation monitoring, use the Live Arena.</p>
            <div style="margin-top:1rem;"><a class="btn-primary" href="#/live">Open Live Arena</a></div>
          </div>
        `:o.innerHTML=`<div class="error-banner">${ot(F instanceof Error?F.message:String(F))}</div>`)}),{dispose:()=>{t=!0,f=!1,e==null||e.dispose(),e=null}}}const Hh=["easy","medium","hard"],Vh={solved:"#10b981",out_of_steps:"#f59e0b",out_of_calls:"#fb923c",out_of_chances:"#f97316",deadlock:"#f43f5e",failed_final_attempt:"#ef4444",out_of_time:"#eab308",context_overflow:"#a855f7",empty_response_limit:"#94a3b8",api_error:"#dc2626",interrupted:"#64748b"};function _M(o,t){const e=new Map;for(const n of o)n.run_id===t&&e.set(n.level_id,n);return Array.from(e.values()).sort((n,i)=>n.level_id.localeCompare(i.level_id))}function vM(o,t){let e=!1,n="all",i="all";return o.innerHTML=`<div class="loading-box">Loading run ${ot(t)}...</div>`,ur().then(s=>{if(e)return;const r=s.runs.find(h=>h.run_id===t);if(!r){o.innerHTML=`
          <div class="empty-state">
            <div class="empty-title">Run not found: ${ot(t)}</div>
            <a class="btn-ghost" href="#/">Back to Leaderboard</a>
          </div>
        `;return}const a=_M(s.attempts_index,t),l=new Map;for(const h of s.attempts_index)h.replay_url&&h.puzzle_hash&&l.set(h.puzzle_hash,(l.get(h.puzzle_hash)??0)+1);const c=()=>{var w,x;if(e)return;const h=new Map;for(const v of a)h.set(v.terminal,(h.get(v.terminal)??0)+1);const u=Math.max(1,a.length),d=Array.from(h.entries()).sort((v,T)=>T[1]-v[1]).map(([v,T])=>{const E=T/u*100,y=Vh[v]??"#64748b";return`<div class="term-slice" style="width:${E.toFixed(2)}%;background:${y}" title="${ot(v)}: ${T}"></div>`}).join(""),f=Array.from(h.entries()).sort((v,T)=>T[1]-v[1]).map(([v,T])=>`<span class="term-legend-item"><i style="background:${Vh[v]??"#64748b"}"></i>${ot(v)} <strong>${T}</strong></span>`).join(""),m=Hh.map(v=>{const T=a.filter(b=>b.tier===v);if(T.length===0)return"";const E=T.filter(b=>b.passed).length,y=T.reduce((b,S)=>b+S.steps,0)/T.length,A=T.reduce((b,S)=>b+S.input_tokens+S.output_tokens,0)/T.length;return`
            <div class="kpi-card">
              <span class="kpi-label">Tier: ${ot(v)}</span>
              <strong class="kpi-value">${E}/${T.length}</strong>
              <span class="kpi-meta">Avg ${y.toFixed(1)} steps · ${ke(A)} tok</span>
            </div>
          `}).join(""),_=a.filter(v=>!(n!=="all"&&v.tier!==n||i==="passed"&&!v.passed||i==="failed"&&v.passed)),g=Hh.map(v=>{const T=_.filter(y=>y.tier===v);if(T.length===0)return"";const E=T.map(y=>{var O,W,F;const A=y.input_tokens+y.output_tokens,b=l.get(y.puzzle_hash)??0,S=typeof((O=y.extra_metrics)==null?void 0:O.base_score)=="number"&&typeof((W=y.extra_metrics)==null?void 0:W.speed_bonus)=="number"?`<span class="stat-pill" title="Base ${Number(y.extra_metrics.base_score).toFixed(2)} + Speed ${Number(y.extra_metrics.speed_bonus).toFixed(2)}">${y.score.toFixed(2)} pts</span>`:`<span class="stat-pill">${y.score.toFixed(2)} pts</span>`,P=typeof((F=y.extra_metrics)==null?void 0:F.cost)=="number"?`<span class="stat-pill">Cost ${Number(y.extra_metrics.cost).toFixed(0)}</span>`:"",L=y.truncated_turns>0?`<span class="stat-pill stat-warn">trunc ${y.truncated_turns}</span>`:"",U=y.replay_url?`<div class="level-actions">
                    <a class="btn-xs btn-primary" href="#/replay?hash=${encodeURIComponent(y.puzzle_hash)}&attempts=${encodeURIComponent(y.attempt_id)}">3D Replay</a>
                    ${b>1?`<a class="btn-xs btn-ghost" href="#/replay?hash=${encodeURIComponent(y.puzzle_hash)}">Compare (${b})</a>`:""}
                  </div>`:'<span class="muted">No replay file</span>';return`
                <article class="level-card ${y.passed?"is-pass":"is-fail"}">
                  <div class="level-card-top">
                    <div>
                      <strong class="level-id">${ot(y.level_id)}</strong>
                      <div class="hash-chip" title="Puzzle Hash: ${ot(y.puzzle_hash)}">#${ot(y.puzzle_hash.slice(0,8))}</div>
                    </div>
                    ${ol(y.terminal,y.passed)}
                  </div>
                  <div class="level-metrics">
                    ${S}
                    <span class="stat-pill">${y.steps} steps</span>
                    <span class="stat-pill">${y.tool_calls} calls</span>
                    <span class="stat-pill">${$e(y.duration_ms)}</span>
                    <span class="stat-pill">${ke(A)} tok</span>
                    ${P}
                    ${L}
                  </div>
                  ${U}
                </article>
              `}).join("");return`
            <div class="tier-section">
              <h4 class="tier-heading">${ot(v.toUpperCase())} (${T.filter(y=>y.passed).length}/${T.length})</h4>
              <div class="level-grid">${E}</div>
            </div>
          `}).join(""),p=r.total_count>0?r.passed_count/r.total_count:0;o.innerHTML=`
          <div class="page-stack">
            <div class="breadcrumb-row">
              <a class="btn-ghost" href="#/">← Back to Leaderboard</a>
              <span class="muted">Batch: ${ot(r.batch_id)} · Run: ${ot(r.run_id)}</span>
            </div>

            <section class="hero-strip">
              <div>
                <div class="model-cell">
                  <h1>${ot(r.model)}</h1>
                  ${Fn(r.agent,r.llm_type)}
                  ${js(r.thinking)}
                  <span class="pill badge-neutral">${ot(r.game_id)}</span>
                  <span class="pill ${r.is_complete?"badge-pass":"badge-warn"}">${r.is_complete?"Complete":ot(r.status)}</span>
                </div>
                <p class="hero-sub">
                  Agent: <code>${ot(Ue(r.llm_type,r.agent))}</code>${r.llm_type?` (<code>${ot(r.llm_type)}</code>)`:""} ·
                  Suite: <code>${ot(r.suite_type)}</code> (${ot(r.suite_version||r.suite_id)}) ·
                  Rules <code>${ot(r.rules_version)}</code> ·
                  Game hash <code>${ot(r.game_file_hash.slice(0,12))}</code>
                </p>
              </div>
              <div class="run-score-hero">
                <div class="big-score">${r.weighted_score.toFixed(2)} <span>/ ${r.max_weighted_score.toFixed(2)}</span></div>
                <div class="muted">${r.passed_count}/${r.total_count} passed (${Zs(p)}) · ${$e(r.total_duration_ms)} · ${ke(r.total_tokens)} tok</div>
              </div>
            </section>

            <section class="kpi-grid">${m}</section>

            <section class="panel">
              <div class="panel-head">
                <h3>Terminal Reason Distribution</h3>
                <span class="muted">${a.length} recorded puzzle attempt(s)</span>
              </div>
              <div class="term-bar">${d}</div>
              <div class="term-legend">${f}</div>
            </section>

            <section class="panel">
              <div class="panel-head">
                <h3>Puzzle Results Grid</h3>
                <div class="filter-bar">
                  <select id="rd-tier" class="select-input">
                    <option value="all" ${n==="all"?"selected":""}>All Tiers</option>
                    <option value="easy" ${n==="easy"?"selected":""}>Easy</option>
                    <option value="medium" ${n==="medium"?"selected":""}>Medium</option>
                    <option value="hard" ${n==="hard"?"selected":""}>Hard</option>
                  </select>
                  <select id="rd-status" class="select-input">
                    <option value="all" ${i==="all"?"selected":""}>All Outcomes</option>
                    <option value="passed" ${i==="passed"?"selected":""}>Passed Only</option>
                    <option value="failed" ${i==="failed"?"selected":""}>Failed Only</option>
                  </select>
                </div>
              </div>
              ${g||'<div class="empty-state">No puzzle attempts match the active filters.</div>'}
            </section>
          </div>
        `,(w=o.querySelector("#rd-tier"))==null||w.addEventListener("change",v=>{n=v.target.value,c()}),(x=o.querySelector("#rd-status"))==null||x.addEventListener("change",v=>{i=v.target.value,c()})};c()}).catch(s=>{e||(o.innerHTML=`<div class="error-banner">${ot(s instanceof Error?s.message:String(s))}</div>`)}),{dispose:()=>{e=!0}}}const dr=document.querySelector("#app");if(!dr)throw new Error("Root #app element not found");dr.innerHTML=`
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="#/">
        <span class="brand-mark">PG</span>
        <span>PureGameBenchmark</span>
      </a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <a class="nav-link" data-route="leaderboard" href="#/">Leaderboard</a>
        <a class="nav-link" data-route="replay" href="#/replay">3-Way Replay</a>
        <a class="nav-link" data-route="live" href="#/live">Live Arena</a>
        <a class="nav-link" href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </nav>
    </header>
    <main class="main-content" id="route-host"></main>
    <footer class="site-footer">
      <span>PureGameBenchmark · Pure Reasoning &amp; Efficiency Evaluation</span>
      <a href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">github.com/PureGameBenchmark/PureGameBenchmark</a>
    </footer>
  </div>
`;const Fo=dr.querySelector("#route-host"),MM=Array.from(dr.querySelectorAll(".nav-link"));let qn=null;function Bo(o){for(const t of MM)t.classList.toggle("active",t.dataset.route===o)}function Wh(){qn==null||qn.dispose(),qn=null;const t=(window.location.hash||"#/").slice(1).split("?")[0]||"/";if(t==="/live"){Bo("live"),qn=nM(Fo);return}if(t==="/replay"){Bo("replay"),qn=gM(Fo);return}if(t.startsWith("/runs/")){const e=decodeURIComponent(t.slice(6));Bo("leaderboard"),qn=vM(Fo,e);return}Bo("leaderboard"),qn=Bv(Fo)}async function xM(){if(!window.location.hash)try{await ur()}catch(o){o instanceof Ws&&(window.location.hash="#/live")}window.addEventListener("hashchange",Wh),Wh()}xM();
