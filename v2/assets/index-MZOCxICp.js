var gd=Object.defineProperty;var _d=(o,t,e)=>t in o?gd(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var v=(o,t,e)=>_d(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(i){if(i.ep)return;i.ep=!0;const n=e(i);fetch(i.href,n)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="172",on={ROTATE:0,DOLLY:1,PAN:2},en={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vd=0,Zl=1,Md=2,du=1,pu=2,Is=3,Qs=0,Ze=1,as=2,Ks=0,rn=1,jl=2,Kl=3,Jl=4,xd=5,gi=100,yd=101,Sd=102,wd=103,bd=104,Ed=200,Td=201,Ad=202,Rd=203,Ta=204,Aa=205,Cd=206,Pd=207,Dd=208,Gd=209,Id=210,Ld=211,Nd=212,Ud=213,kd=214,Ra=0,Ca=1,Pa=2,hn=3,Da=4,Ga=5,Ia=6,La=7,fu=0,Bd=1,Fd=2,Js=0,Od=1,zd=2,Hd=3,mu=4,Vd=5,Wd=6,$d=7,gu=300,un=301,dn=302,Na=303,Ua=304,fr=306,ka=1e3,Mi=1001,Ba=1002,es=1003,Xd=1004,io=1005,xs=1006,Tr=1007,xi=1008,ks=1009,_u=1010,vu=1011,Wn=1012,bl=1013,Si=1014,Ls=1015,jn=1016,El=1017,Tl=1018,pn=1020,Mu=35902,xu=1021,yu=1022,fs=1023,Su=1024,wu=1025,an=1026,fn=1027,bu=1028,Al=1029,Eu=1030,Rl=1031,Cl=1033,Ko=33776,Jo=33777,Qo=33778,tr=33779,Fa=35840,Oa=35841,za=35842,Ha=35843,Va=36196,Wa=37492,$a=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,ja=37812,Ka=37813,Ja=37814,Qa=37815,tl=37816,el=37817,sl=37818,il=37819,nl=37820,ol=37821,er=36492,rl=36494,al=36495,Tu=36283,ll=36284,cl=36285,hl=36286,qd=3200,Yd=3201,Au=0,Zd=1,js="",ts="srgb",mn="srgb-linear",or="linear",ue="srgb",Ri=7680,Ql=519,jd=512,Kd=513,Jd=514,Ru=515,Qd=516,tp=517,ep=518,sp=519,tc=35044,ec="300 es",Ns=2e3,rr=2001;class Ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const n=i.indexOf(e);n!==-1&&i.splice(n,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const i=s.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],On=Math.PI/180,ul=180/Math.PI;function Mn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fe[o&255]+Fe[o>>8&255]+Fe[o>>16&255]+Fe[o>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]).toLowerCase()}function Qt(o,t,e){return Math.max(t,Math.min(e,o))}function ip(o,t){return(o%t+t)%t}function Ar(o,t,e){return(1-e)*o+e*t}function wn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $e(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const np={DEG2RAD:On};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,s=this.y,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6],this.y=i[1]*e+i[4]*s+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Qt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(Qt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const s=Math.cos(e),i=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*s-r*i+t.x,this.y=n*i+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,s,i,n,r,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,a,l,c)}set(t,e,s,i,n,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=n,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],a=s[3],l=s[6],c=s[1],h=s[4],u=s[7],d=s[2],p=s[5],m=s[8],_=i[0],g=i[3],f=i[6],y=i[1],M=i[4],x=i[7],T=i[2],E=i[5],b=i[8];return n[0]=r*_+a*y+l*T,n[3]=r*g+a*M+l*E,n[6]=r*f+a*x+l*b,n[1]=c*_+h*y+u*T,n[4]=c*g+h*M+u*E,n[7]=c*f+h*x+u*b,n[2]=d*_+p*y+m*T,n[5]=d*g+p*M+m*E,n[8]=d*f+p*x+m*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-s*n*h+s*a*l+i*n*c-i*r*l}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*n,p=c*n-r*l,m=e*u+s*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*s)*_,t[2]=(a*s-i*r)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*n-a*e)*_,t[6]=p*_,t[7]=(s*l-c*e)*_,t[8]=(r*e-s*n)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,i,n,r,a){const l=Math.cos(n),c=Math.sin(n);return this.set(s*l,s*c,-s*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<9;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new Zt;function Cu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function ar(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function op(){const o=ar("canvas");return o.style.display="block",o}const sc={};function Qi(o){o in sc||(sc[o]=!0,console.warn(o))}function rp(o,t,e){return new Promise(function(s,i){function n(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(n,e);break;default:s()}}setTimeout(n,e)})}function ap(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lp(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ic=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){const o={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(i,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===ue&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ue&&(i.r=ln(i.r),i.g=ln(i.g),i.b=ln(i.b))),i},fromWorkingColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},toWorkingColorSpace:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===js?or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,r){return i.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[mn]:{primaries:t,whitePoint:s,transfer:or,toXYZ:ic,fromXYZ:nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ts},outputColorSpaceConfig:{drawingBufferColorSpace:ts}},[ts]:{primaries:t,whitePoint:s,transfer:ue,toXYZ:ic,fromXYZ:nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ts}}}),o}const ne=cp();function Us(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ln(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ci;class hp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=ar("canvas")),Ci.width=t.width,Ci.height=t.height;const s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const i=s.getImageData(0,0,t.width,t.height),n=i.data;for(let r=0;r<n.length;r++)n[r]=Us(n[r]/255)*255;return s.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Us(e[s]/255)*255):e[s]=Us(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let up=0;class Pu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?n.push(Cr(i[r].image)):n.push(Cr(i[r]))}else n=Cr(i);s.url=n}return e||(t.images[this.uuid]=s),s}}function Cr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?hp.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dp=0;class Le extends Ti{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,s=Mi,i=Mi,n=xs,r=xi,a=fs,l=ks,c=Le.DEFAULT_ANISOTROPY,h=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Mn(),this.name="",this.source=new Pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=n,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=gu;Le.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,s=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,i){return this.x=t,this.y=e,this.z=s,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*i+r[12]*n,this.y=r[1]*e+r[5]*s+r[9]*i+r[13]*n,this.z=r[2]*e+r[6]*s+r[10]*i+r[14]*n,this.w=r[3]*e+r[7]*s+r[11]*i+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,i,n;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(p+1)/2,T=(f+1)/2,E=(h+d)/4,b=(u+_)/4,A=(m+g)/4;return M>x&&M>T?M<.01?(s=0,i=.707106781,n=.707106781):(s=Math.sqrt(M),i=E/s,n=b/s):x>T?x<.01?(s=.707106781,i=0,n=.707106781):(i=Math.sqrt(x),s=E/i,n=A/i):T<.01?(s=.707106781,i=.707106781,n=0):(n=Math.sqrt(T),s=b/n,i=A/n),this.set(s,i,n,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Qt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pp extends Ti{constructor(t=1,e=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const n=new Le(i,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);n.flipY=!1,n.generateMipmaps=s.generateMipmaps,n.internalFormat=s.internalFormat,this.textures=[];const r=s.count;for(let a=0;a<r;a++)this.textures[a]=n.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let i=0,n=this.textures.length;i<n;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=s;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,i=t.textures.length;s<i;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Pu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends pp{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}}class Du extends Le{constructor(t=null,e=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:i},this.magFilter=es,this.minFilter=es,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fp extends Le{constructor(t=null,e=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:i},this.magFilter=es,this.minFilter=es,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(t=0,e=0,s=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=i}static slerpFlat(t,e,s,i,n,r,a){let l=s[i+0],c=s[i+1],h=s[i+2],u=s[i+3];const d=n[r+0],p=n[r+1],m=n[r+2],_=n[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==m){let g=1-a;const f=l*d+c*p+h*m+u*_,y=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const T=Math.sqrt(M),E=Math.atan2(T,f*y);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}const x=a*y;if(l=l*g+d*x,c=c*g+p*x,h=h*g+m*x,u=u*g+_*x,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,i,n,r){const a=s[i],l=s[i+1],c=s[i+2],h=s[i+3],u=n[r],d=n[r+1],p=n[r+2],m=n[r+3];return t[e]=a*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-a*p,t[e+2]=c*m+h*p+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,i){return this._x=t,this._y=e,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,i=t._y,n=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(s/2),h=a(i/2),u=a(n/2),d=l(s/2),p=l(i/2),m=l(n/2);switch(r){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,i=Math.sin(s);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],i=e[4],n=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=s+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(n-c)*p,this._z=(r-i)*p}else if(s>a&&s>u){const p=2*Math.sqrt(1+s-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(n+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-s-u);this._w=(n-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-s-a);this._w=(r-i)/p,this._x=(n+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const i=Math.min(1,e/s);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,i=t._y,n=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=s*h+r*a+i*c-n*l,this._y=i*h+r*l+n*a-s*c,this._z=n*h+r*c+s*l-i*a,this._w=r*h-s*a-i*l-n*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const s=this._x,i=this._y,n=this._z,r=this._w;let a=r*t._w+s*t._x+i*t._y+n*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=s,this._y=i,this._z=n,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*s+e*this._x,this._y=p*i+e*this._y,this._z=p*n+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=s*u+this._x*d,this._y=i*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),n=Math.sqrt(s);return this.set(i*Math.sin(t),i*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,s=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6]*i,this.y=n[1]*e+n[4]*s+n[7]*i,this.z=n[2]*e+n[5]*s+n[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=t.elements,r=1/(n[3]*e+n[7]*s+n[11]*i+n[15]);return this.x=(n[0]*e+n[4]*s+n[8]*i+n[12])*r,this.y=(n[1]*e+n[5]*s+n[9]*i+n[13])*r,this.z=(n[2]*e+n[6]*s+n[10]*i+n[14])*r,this}applyQuaternion(t){const e=this.x,s=this.y,i=this.z,n=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*s),h=2*(a*e-n*i),u=2*(n*s-r*e);return this.x=e+l*c+r*u-a*h,this.y=s+l*h+a*c-n*u,this.z=i+l*u+n*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[4]*s+n[8]*i,this.y=n[1]*e+n[5]*s+n[9]*i,this.z=n[2]*e+n[6]*s+n[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Qt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,i=t.y,n=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-n*a,this.y=n*r-s*l,this.z=s*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Pr.copy(this).projectOnVector(t),this.sub(Pr)}reflect(t){return this.sub(Pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(Qt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,i=this.z-t.z;return e*e+s*s+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const i=Math.sin(e)*t;return this.x=i*Math.sin(s),this.y=Math.cos(e)*t,this.z=i*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new N,oc=new ti;class Kn{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(us.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(us.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const s=us.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const n=s.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=n.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,us):us.fromBufferAttribute(n,r),us.applyMatrix4(t.matrixWorld),this.expandByPoint(us);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),no.copy(s.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}const i=t.children;for(let n=0,r=i.length;n<r;n++)this.expandByObject(i[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,us),us.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bn),oo.subVectors(this.max,bn),Pi.subVectors(t.a,bn),Di.subVectors(t.b,bn),Gi.subVectors(t.c,bn),Bs.subVectors(Di,Pi),Fs.subVectors(Gi,Di),oi.subVectors(Pi,Gi);let e=[0,-Bs.z,Bs.y,0,-Fs.z,Fs.y,0,-oi.z,oi.y,Bs.z,0,-Bs.x,Fs.z,0,-Fs.x,oi.z,0,-oi.x,-Bs.y,Bs.x,0,-Fs.y,Fs.x,0,-oi.y,oi.x,0];return!Dr(e,Pi,Di,Gi,oo)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,Pi,Di,Gi,oo))?!1:(ro.crossVectors(Bs,Fs),e=[ro.x,ro.y,ro.z],Dr(e,Pi,Di,Gi,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,us).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(us).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ts=[new N,new N,new N,new N,new N,new N,new N,new N],us=new N,no=new Kn,Pi=new N,Di=new N,Gi=new N,Bs=new N,Fs=new N,oi=new N,bn=new N,oo=new N,ro=new N,ri=new N;function Dr(o,t,e,s,i){for(let n=0,r=o.length-3;n<=r;n+=3){ri.fromArray(o,n);const a=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=s.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const mp=new Kn,En=new N,Gr=new N;class mr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const s=this.center;e!==void 0?s.copy(e):mp.setFromPoints(t).getCenter(s);let i=0;for(let n=0,r=t.length;n<r;n++)i=Math.max(i,s.distanceToSquared(t[n]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;En.subVectors(t,this.center);const e=En.lengthSq();if(e>this.radius*this.radius){const s=Math.sqrt(e),i=(s-this.radius)*.5;this.center.addScaledVector(En,i/s),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(En.copy(t.center).add(Gr)),this.expandByPoint(En.copy(t.center).sub(Gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const As=new N,Ir=new N,ao=new N,Os=new N,Lr=new N,lo=new N,Nr=new N;class Pl{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,s,i){Ir.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),Os.copy(this.origin).sub(Ir);const n=t.distanceTo(e)*.5,r=-this.direction.dot(ao),a=Os.dot(this.direction),l=-Os.dot(ao),c=Os.lengthSq(),h=Math.abs(1-r*r);let u,d,p,m;if(h>0)if(u=r*l-a,d=r*a-l,m=n*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,p=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=n,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d=-n,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*n+a)),d=u>0?-n:Math.min(Math.max(-n,-l),n),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-n,-l),n),p=d*(d+2*l)+c):(u=Math.max(0,-(r*n+a)),d=u>0?n:Math.min(Math.max(-n,-l),n),p=-u*u+d*(d+2*l)+c);else d=r>0?-n:n,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ir).addScaledVector(ao,d),p}intersectSphere(t,e){As.subVectors(t.center,this.origin);const s=As.dot(this.direction),i=As.dot(As)-s*s,n=t.radius*t.radius;if(i>n)return null;const r=Math.sqrt(n-i),a=s-r,l=s+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){const s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,i,n,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(n=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(n=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),s>r||n>i||((n>s||isNaN(s))&&(s=n),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),s>l||a>i)||((a>s||s!==s)&&(s=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,s,i,n){Lr.subVectors(e,t),lo.subVectors(s,t),Nr.crossVectors(Lr,lo);let r=this.direction.dot(Nr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Os.subVectors(this.origin,t);const l=a*this.direction.dot(lo.crossVectors(Os,lo));if(l<0)return null;const c=a*this.direction.dot(Lr.cross(Os));if(c<0||l+c>r)return null;const h=-a*Os.dot(Nr);return h<0?null:this.at(h/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,s,i,n,r,a,l,c,h,u,d,p,m,_,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,a,l,c,h,u,d,p,m,_,g)}set(t,e,s,i,n,r,a,l,c,h,u,d,p,m,_,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=s,f[12]=i,f[1]=n,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){const e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,s=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),n=1/Ii.setFromMatrixColumn(t,1).length(),r=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=s[0]*i,e[1]=s[1]*i,e[2]=s[2]*i,e[3]=0,e[4]=s[4]*n,e[5]=s[5]*n,e[6]=s[6]*n,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,s=t.x,i=t.y,n=t.z,r=Math.cos(s),a=Math.sin(s),l=Math.cos(i),c=Math.sin(i),h=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*h,p=r*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-m,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-r*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=r*h,e[9]=_-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=r*l,p=r*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=r*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,s){const i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),zs.crossVectors(s,Ke),zs.lengthSq()===0&&(Math.abs(s.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),zs.crossVectors(s,Ke)),zs.normalize(),co.crossVectors(Ke,zs),i[0]=zs.x,i[4]=co.x,i[8]=Ke.x,i[1]=zs.y,i[5]=co.y,i[9]=Ke.y,i[2]=zs.z,i[6]=co.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],a=s[4],l=s[8],c=s[12],h=s[1],u=s[5],d=s[9],p=s[13],m=s[2],_=s[6],g=s[10],f=s[14],y=s[3],M=s[7],x=s[11],T=s[15],E=i[0],b=i[4],A=i[8],w=i[12],S=i[1],C=i[5],G=i[9],k=i[13],O=i[2],H=i[6],B=i[10],$=i[14],F=i[3],Z=i[7],j=i[11],tt=i[15];return n[0]=r*E+a*S+l*O+c*F,n[4]=r*b+a*C+l*H+c*Z,n[8]=r*A+a*G+l*B+c*j,n[12]=r*w+a*k+l*$+c*tt,n[1]=h*E+u*S+d*O+p*F,n[5]=h*b+u*C+d*H+p*Z,n[9]=h*A+u*G+d*B+p*j,n[13]=h*w+u*k+d*$+p*tt,n[2]=m*E+_*S+g*O+f*F,n[6]=m*b+_*C+g*H+f*Z,n[10]=m*A+_*G+g*B+f*j,n[14]=m*w+_*k+g*$+f*tt,n[3]=y*E+M*S+x*O+T*F,n[7]=y*b+M*C+x*H+T*Z,n[11]=y*A+M*G+x*B+T*j,n[15]=y*w+M*k+x*$+T*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[4],i=t[8],n=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],_=t[7],g=t[11],f=t[15];return m*(+n*l*u-i*c*u-n*a*d+s*c*d+i*a*p-s*l*p)+_*(+e*l*p-e*c*d+n*r*d-i*r*p+i*c*h-n*l*h)+g*(+e*c*u-e*a*p-n*r*u+s*r*p+n*a*h-s*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*r*u-s*r*d+s*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=s),this}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],_=t[13],g=t[14],f=t[15],y=u*g*c-_*d*c+_*l*p-a*g*p-u*l*f+a*d*f,M=m*d*c-h*g*c-m*l*p+r*g*p+h*l*f-r*d*f,x=h*_*c-m*u*c+m*a*p-r*_*p-h*a*f+r*u*f,T=m*u*l-h*_*l-m*a*d+r*_*d+h*a*g-r*u*g,E=e*y+s*M+i*x+n*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=y*b,t[1]=(_*d*n-u*g*n-_*i*p+s*g*p+u*i*f-s*d*f)*b,t[2]=(a*g*n-_*l*n+_*i*c-s*g*c-a*i*f+s*l*f)*b,t[3]=(u*l*n-a*d*n-u*i*c+s*d*c+a*i*p-s*l*p)*b,t[4]=M*b,t[5]=(h*g*n-m*d*n+m*i*p-e*g*p-h*i*f+e*d*f)*b,t[6]=(m*l*n-r*g*n-m*i*c+e*g*c+r*i*f-e*l*f)*b,t[7]=(r*d*n-h*l*n+h*i*c-e*d*c-r*i*p+e*l*p)*b,t[8]=x*b,t[9]=(m*u*n-h*_*n-m*s*p+e*_*p+h*s*f-e*u*f)*b,t[10]=(r*_*n-m*a*n+m*s*c-e*_*c-r*s*f+e*a*f)*b,t[11]=(h*a*n-r*u*n-h*s*c+e*u*c+r*s*p-e*a*p)*b,t[12]=T*b,t[13]=(h*_*i-m*u*i+m*s*d-e*_*d-h*s*g+e*u*g)*b,t[14]=(m*a*i-r*_*i-m*s*l+e*_*l+r*s*g-e*a*g)*b,t[15]=(r*u*i-h*a*i+h*s*l-e*u*l-r*s*d+e*a*d)*b,this}scale(t){const e=this.elements,s=t.x,i=t.y,n=t.z;return e[0]*=s,e[4]*=i,e[8]*=n,e[1]*=s,e[5]*=i,e[9]*=n,e[2]*=s,e[6]*=i,e[10]*=n,e[3]*=s,e[7]*=i,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,i))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const s=Math.cos(e),i=Math.sin(e),n=1-s,r=t.x,a=t.y,l=t.z,c=n*r,h=n*a;return this.set(c*r+s,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+s,h*l-i*r,0,c*l-i*a,h*l+i*r,n*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,i,n,r){return this.set(1,s,n,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,s){const i=this.elements,n=e._x,r=e._y,a=e._z,l=e._w,c=n+n,h=r+r,u=a+a,d=n*c,p=n*h,m=n*u,_=r*h,g=r*u,f=a*u,y=l*c,M=l*h,x=l*u,T=s.x,E=s.y,b=s.z;return i[0]=(1-(_+f))*T,i[1]=(p+x)*T,i[2]=(m-M)*T,i[3]=0,i[4]=(p-x)*E,i[5]=(1-(d+f))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(m+M)*b,i[9]=(g-y)*b,i[10]=(1-(d+_))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,s){const i=this.elements;let n=Ii.set(i[0],i[1],i[2]).length();const r=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(n=-n),t.x=i[12],t.y=i[13],t.z=i[14],ds.copy(this);const c=1/n,h=1/r,u=1/a;return ds.elements[0]*=c,ds.elements[1]*=c,ds.elements[2]*=c,ds.elements[4]*=h,ds.elements[5]*=h,ds.elements[6]*=h,ds.elements[8]*=u,ds.elements[9]*=u,ds.elements[10]*=u,e.setFromRotationMatrix(ds),s.x=n,s.y=r,s.z=a,this}makePerspective(t,e,s,i,n,r,a=Ns){const l=this.elements,c=2*n/(e-t),h=2*n/(s-i),u=(e+t)/(e-t),d=(s+i)/(s-i);let p,m;if(a===Ns)p=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(a===rr)p=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,s,i,n,r,a=Ns){const l=this.elements,c=1/(e-t),h=1/(s-i),u=1/(r-n),d=(e+t)*c,p=(s+i)*h;let m,_;if(a===Ns)m=(r+n)*u,_=-2*u;else if(a===rr)m=n*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<16;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}}const Ii=new N,ds=new ge,gp=new N(0,0,0),_p=new N(1,1,1),zs=new N,co=new N,Ke=new N,rc=new ge,ac=new ti;class ws{constructor(t=0,e=0,s=0,i=ws.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,i=this._order){return this._x=t,this._y=e,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){const i=t.elements,n=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rc,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ac.setFromEuler(this),this.setFromQuaternion(ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ws.DEFAULT_ORDER="XYZ";class Gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vp=0;const lc=new N,Li=new ti,Rs=new ge,ho=new N,Tn=new N,Mp=new N,xp=new ti,cc=new N(1,0,0),hc=new N(0,1,0),uc=new N(0,0,1),dc={type:"added"},yp={type:"removed"},Ni={type:"childadded",child:null},Ur={type:"childremoved",child:null};class Ne extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new N,e=new ws,s=new ti,i=new N(1,1,1);function n(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(n),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(cc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return lc.copy(t).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?ho.copy(t):ho.set(t,e,s);const i=this.parent;this.updateWorldMatrix(!0,!1),Tn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Tn,ho,this.up):Rs.lookAt(ho,Tn,this.up),this.quaternion.setFromRotationMatrix(Rs),i&&(Rs.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(Rs),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,i=this.children.length;s<i;s++){const r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function n(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(n(t.materials,this.material[l]));i.material=a}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(n(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),m=r(t.nodes);a.length>0&&(s.geometries=a),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),p.length>0&&(s.animations=p),m.length>0&&(s.nodes=m)}return s.object=i,s;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){const i=t.children[s];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new N(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ps=new N,Cs=new N,kr=new N,Ps=new N,Ui=new N,ki=new N,pc=new N,Br=new N,Fr=new N,Or=new N,zr=new we,Hr=new we,Vr=new we;class ls{constructor(t=new N,e=new N,s=new N){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,i){i.subVectors(s,e),ps.subVectors(t,e),i.cross(ps);const n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,e,s,i,n){ps.subVectors(i,e),Cs.subVectors(s,e),kr.subVectors(t,e);const r=ps.dot(ps),a=ps.dot(Cs),l=ps.dot(kr),c=Cs.dot(Cs),h=Cs.dot(kr),u=r*c-a*a;if(u===0)return n.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,m=(r*h-a*l)*d;return n.set(1-p-m,m,p)}static containsPoint(t,e,s,i){return this.getBarycoord(t,e,s,i,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,s,i,n,r,a,l){return this.getBarycoord(t,e,s,i,Ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ps.x),l.addScaledVector(r,Ps.y),l.addScaledVector(a,Ps.z),l)}static getInterpolatedAttribute(t,e,s,i,n,r){return zr.setScalar(0),Hr.setScalar(0),Vr.setScalar(0),zr.fromBufferAttribute(t,e),Hr.fromBufferAttribute(t,s),Vr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(zr,n.x),r.addScaledVector(Hr,n.y),r.addScaledVector(Vr,n.z),r}static isFrontFacing(t,e,s,i){return ps.subVectors(s,e),Cs.subVectors(t,e),ps.cross(Cs).dot(i)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,i){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,s,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ps.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),ps.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ls.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ls.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,i,n){return ls.getInterpolation(t,this.a,this.b,this.c,e,s,i,n)}containsPoint(t){return ls.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ls.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const s=this.a,i=this.b,n=this.c;let r,a;Ui.subVectors(i,s),ki.subVectors(n,s),Br.subVectors(t,s);const l=Ui.dot(Br),c=ki.dot(Br);if(l<=0&&c<=0)return e.copy(s);Fr.subVectors(t,i);const h=Ui.dot(Fr),u=ki.dot(Fr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(s).addScaledVector(Ui,r);Or.subVectors(t,n);const p=Ui.dot(Or),m=ki.dot(Or);if(m>=0&&p<=m)return e.copy(n);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(s).addScaledVector(ki,a);const g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return pc.subVectors(n,i),a=(u-h)/(u-h+(p-m)),e.copy(i).addScaledVector(pc,a);const f=1/(g+_+d);return r=_*f,a=d*f,e.copy(s).addScaledVector(Ui,r).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Wr(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Gt{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ts){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,s,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=s,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,s,i=ne.workingColorSpace){if(t=ip(t,1),e=Qt(e,0,1),s=Qt(s,0,1),e===0)this.r=this.g=this.b=s;else{const n=s<=.5?s*(1+e):s+e-s*e,r=2*s-n;this.r=Wr(r,n,t+1/3),this.g=Wr(r,n,t),this.b=Wr(r,n,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=ts){function s(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let n;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=i[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ts){const s=Iu[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}copyLinearToSRGB(t){return this.r=ln(t.r),this.g=ln(t.g),this.b=ln(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ts){return ne.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Qt(Oe.r*255,0,255))*65536+Math.round(Qt(Oe.g*255,0,255))*256+Math.round(Qt(Oe.b*255,0,255))}getHexString(t=ts){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Oe.copy(this),e);const s=Oe.r,i=Oe.g,n=Oe.b,r=Math.max(s,i,n),a=Math.min(s,i,n);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case s:l=(i-n)/u+(i<n?6:0);break;case i:l=(n-s)/u+2;break;case n:l=(s-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ts){ne.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,s=Oe.g,i=Oe.b;return t!==ts?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(i*255)})`}offsetHSL(t,e,s){return this.getHSL(Hs),this.setHSL(Hs.h+t,Hs.s+e,Hs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Hs),t.getHSL(uo);const s=Ar(Hs.h,uo.h,e),i=Ar(Hs.s,uo.s,e),n=Ar(Hs.l,uo.l,e);return this.setHSL(s,i,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,s=this.g,i=this.b,n=t.elements;return this.r=n[0]*e+n[3]*s+n[6]*i,this.g=n[1]*e+n[4]*s+n[7]*i,this.b=n[2]*e+n[5]*s+n[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Gt;Gt.NAMES=Iu;let Sp=0;class xn extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=rn,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Aa,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=hn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const s=t[e];if(s===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(s):i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==rn&&(s.blending=this.blending),this.side!==Qs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ta&&(s.blendSrc=this.blendSrc),this.blendDst!==Aa&&(s.blendDst=this.blendDst),this.blendEquation!==gi&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==hn&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(n){const r=[];for(const a in n){const l=n[a];delete l.metadata,r.push(l)}return r}if(e){const n=i(t.textures),r=i(t.images);n.length>0&&(s.textures=n),r.length>0&&(s.images=r)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let s=null;if(e!==null){const i=e.length;s=new Array(i);for(let n=0;n!==i;++n)s[n]=e[n].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bi extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new N,po=new mt;class ys{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=tc,this.updateRanges=[],this.gpuType=Ls,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[t+i]=e.array[s+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=wn(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=$e(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),s=$e(s,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this}setXYZW(t,e,s,i,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),s=$e(s,this.array),i=$e(i,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}}class Lu extends ys{constructor(t,e,s){super(new Uint16Array(t),e,s)}}class Nu extends ys{constructor(t,e,s){super(new Uint32Array(t),e,s)}}class oe extends ys{constructor(t,e,s){super(new Float32Array(t),e,s)}}let wp=0;const ns=new ge,$r=new Ne,Bi=new N,Je=new Kn,An=new Kn,Ge=new N;class Ue extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cu(t)?Nu:Lu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const n=new Zt().getNormalMatrix(t);s.applyNormalMatrix(n),s.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ns.makeRotationFromQuaternion(t),this.applyMatrix4(ns),this}rotateX(t){return ns.makeRotationX(t),this.applyMatrix4(ns),this}rotateY(t){return ns.makeRotationY(t),this.applyMatrix4(ns),this}rotateZ(t){return ns.makeRotationZ(t),this.applyMatrix4(ns),this}translate(t,e,s){return ns.makeTranslation(t,e,s),this.applyMatrix4(ns),this}scale(t,e,s){return ns.makeScale(t,e,s),this.applyMatrix4(ns),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const s=[];for(let i=0,n=t.length;i<n;i++){const r=t[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(s,3))}else{const s=Math.min(t.length,e.count);for(let i=0;i<s;i++){const n=t[i];e.setXYZ(i,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){const n=e[s];Je.setFromBufferAttribute(n),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const s=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const a=e[n];An.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Je.min,An.min),Je.expandByPoint(Ge),Ge.addVectors(Je.max,An.max),Je.expandByPoint(Ge)):(Je.expandByPoint(An.min),Je.expandByPoint(An.max))}Je.getCenter(s);let i=0;for(let n=0,r=t.count;n<r;n++)Ge.fromBufferAttribute(t,n),i=Math.max(i,s.distanceToSquared(Ge));if(e)for(let n=0,r=e.length;n<r;n++){const a=e[n],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Bi.fromBufferAttribute(t,c),Ge.add(Bi)),i=Math.max(i,s.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.position,i=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ys(new Float32Array(4*s.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<s.count;A++)a[A]=new N,l[A]=new N;const c=new N,h=new N,u=new N,d=new mt,p=new mt,m=new mt,_=new N,g=new N;function f(A,w,S){c.fromBufferAttribute(s,A),h.fromBufferAttribute(s,w),u.fromBufferAttribute(s,S),d.fromBufferAttribute(n,A),p.fromBufferAttribute(n,w),m.fromBufferAttribute(n,S),h.sub(c),u.sub(c),p.sub(d),m.sub(d);const C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(C),a[A].add(_),a[w].add(_),a[S].add(_),l[A].add(g),l[w].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){const S=y[A],C=S.start,G=S.count;for(let k=C,O=C+G;k<O;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new N,x=new N,T=new N,E=new N;function b(A){T.fromBufferAttribute(i,A),E.copy(T);const w=a[A];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(E,w);const C=x.dot(l[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,w=y.length;A<w;++A){const S=y[A],C=S.start,G=S.count;for(let k=C,O=C+G;k<O;k+=3)b(t.getX(k+0)),b(t.getX(k+1)),b(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ys(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,p=s.count;d<p;d++)s.setXYZ(d,0,0,0);const i=new N,n=new N,r=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),n.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),h.subVectors(r,n),u.subVectors(i,n),h.cross(u),a.fromBufferAttribute(s,m),l.fromBufferAttribute(s,_),c.fromBufferAttribute(s,g),a.add(h),l.add(h),c.add(h),s.setXYZ(m,a.x,a.y,a.z),s.setXYZ(_,l.x,l.y,l.z),s.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,n),u.subVectors(i,n),h.cross(u),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new ys(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,s=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,s);e.setAttribute(a,c)}const n=this.morphAttributes;for(const a in n){const l=[],c=n[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,s);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const s=this.attributes;for(const l in s){const c=s[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let n=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const n=t.morphAttributes;for(const c in n){const h=[],u=n[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fc=new ge,ai=new Pl,fo=new mr,mc=new N,mo=new N,go=new N,_o=new N,Xr=new N,vo=new N,gc=new N,Mo=new N;class D extends Ne{constructor(t=new Ue,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){const a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(t,e){const s=this.geometry,i=s.attributes.position,n=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(n&&a){vo.set(0,0,0);for(let l=0,c=n.length;l<c;l++){const h=a[l],u=n[l];h!==0&&(Xr.fromBufferAttribute(u,t),r?vo.addScaledVector(Xr,h):vo.addScaledVector(Xr.sub(e),h))}e.add(vo)}return e}raycast(t,e){const s=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),fo.copy(s.boundingSphere),fo.applyMatrix4(n),ai.copy(t.ray).recast(t.near),!(fo.containsPoint(ai.origin)===!1&&(ai.intersectSphere(fo,mc)===null||ai.origin.distanceToSquared(mc)>(t.far-t.near)**2))&&(fc.copy(n).invert(),ai.copy(t.ray).applyMatrix4(fc),!(s.boundingBox!==null&&ai.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,s){let i;const n=this.geometry,r=this.material,a=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,u=n.attributes.normal,d=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const g=d[m],f=r[g.materialIndex],y=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,T=M;x<T;x+=3){const E=a.getX(x),b=a.getX(x+1),A=a.getX(x+2);i=xo(this,f,t,s,c,h,u,E,b,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const y=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);i=xo(this,r,t,s,c,h,u,y,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const g=d[m],f=r[g.materialIndex],y=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,T=M;x<T;x+=3){const E=x,b=x+1,A=x+2;i=xo(this,f,t,s,c,h,u,E,b,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const y=g,M=g+1,x=g+2;i=xo(this,r,t,s,c,h,u,y,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function bp(o,t,e,s,i,n,r,a){let l;if(t.side===Ze?l=s.intersectTriangle(r,n,i,!0,a):l=s.intersectTriangle(i,n,r,t.side===Qs,a),l===null)return null;Mo.copy(a),Mo.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:o}}function xo(o,t,e,s,i,n,r,a,l,c){o.getVertexPosition(a,mo),o.getVertexPosition(l,go),o.getVertexPosition(c,_o);const h=bp(o,t,e,s,mo,go,_o,gc);if(h){const u=new N;ls.getBarycoord(gc,mo,go,_o,u),i&&(h.uv=ls.getInterpolatedAttribute(i,a,l,c,u,new mt)),n&&(h.uv1=ls.getInterpolatedAttribute(n,a,l,c,u,new mt)),r&&(h.normal=ls.getInterpolatedAttribute(r,a,l,c,u,new N),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};ls.getNormal(mo,go,_o,d.normal),h.face=d,h.barycoord=u}return h}class jt extends Ue{constructor(t=1,e=1,s=1,i=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:i,heightSegments:n,depthSegments:r};const a=this;i=Math.floor(i),n=Math.floor(n),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,s,e,t,r,n,0),m("z","y","x",1,-1,s,e,-t,r,n,1),m("x","z","y",1,1,t,s,e,i,r,2),m("x","z","y",1,-1,t,s,-e,i,r,3),m("x","y","z",1,-1,t,e,s,i,n,4),m("x","y","z",-1,-1,t,e,-s,i,n,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function m(_,g,f,y,M,x,T,E,b,A,w){const S=x/b,C=T/A,G=x/2,k=T/2,O=E/2,H=b+1,B=A+1;let $=0,F=0;const Z=new N;for(let j=0;j<B;j++){const tt=j*C-k;for(let ct=0;ct<H;ct++){const Lt=ct*S-G;Z[_]=Lt*y,Z[g]=tt*M,Z[f]=O,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[f]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ct/b),u.push(1-j/A),$+=1}}for(let j=0;j<A;j++)for(let tt=0;tt<b;tt++){const ct=d+tt+H*j,Lt=d+tt+H*(j+1),K=d+(tt+1)+H*(j+1),at=d+(tt+1)+H*j;l.push(ct,Lt,at),l.push(Lt,K,at),F+=6}a.addGroup(p,F,w),p+=F,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gn(o){const t={};for(const e in o){t[e]={};for(const s in o[e]){const i=o[e][s];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=i.clone():Array.isArray(i)?t[e][s]=i.slice():t[e][s]=i}}return t}function He(o){const t={};for(let e=0;e<o.length;e++){const s=gn(o[e]);for(const i in s)t[i]=s[i]}return t}function Ep(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Uu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Tp={clone:gn,merge:He};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gn(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const s={};for(const i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}}class ku extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vs=new N,_c=new mt,vc=new mt;class rs extends ku{constructor(t=50,e=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(On*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(On*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,_c,vc),e.subVectors(vc,_c)}setViewOffset(t,e,s,i,n,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=i,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(On*.5*this.fov)/this.zoom,s=2*e,i=this.aspect*s,n=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;n+=r.offsetX*i/l,e-=r.offsetY*s/c,i*=r.width/l,s*=r.height/c}const a=this.filmOffset;a!==0&&(n+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,e,e-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class Cp extends Ne{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rs(Fi,Oi,t,e);i.layers=this.layers,this.add(i);const n=new rs(Fi,Oi,t,e);n.layers=this.layers,this.add(n);const r=new rs(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const a=new rs(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const l=new rs(Fi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new rs(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[s,i,n,r,a,l]=e;for(const c of e)this.remove(c);if(t===Ns)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[n,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,i),t.render(e,n),t.setRenderTarget(s,1,i),t.render(e,r),t.setRenderTarget(s,2,i),t.render(e,a),t.setRenderTarget(s,3,i),t.render(e,l),t.setRenderTarget(s,4,i),t.render(e,c),s.texture.generateMipmaps=_,t.setRenderTarget(s,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,s.texture.needsPMREMUpdate=!0}}class Bu extends Le{constructor(t,e,s,i,n,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:un,super(t,e,s,i,n,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pp extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},i=[s,s,s,s,s,s];this.texture=new Bu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),n=new ei({name:"CubemapFromEquirect",uniforms:gn(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Ze,blending:Ks});n.uniforms.tEquirect.value=e;const r=new D(i,n),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=xs),new Cp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,s,i){const n=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,i);t.setRenderTarget(n)}}class Dl{constructor(t,e=1,s=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=s}clone(){return new Dl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dp extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gp extends Le{constructor(t=null,e=1,s=1,i,n,r,a,l,c=es,h=es,u,d){super(null,r,a,l,c,h,i,n,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qr=new N,Ip=new N,Lp=new Zt;class Zs{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,i){return this.normal.set(t,e,s),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){const i=qr.subVectors(s,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const s=t.delta(qr),i=this.normal.dot(s);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const n=-(t.start.dot(this.normal)+this.constant)/i;return n<0||n>1?null:e.copy(t.start).addScaledVector(s,n)}intersectsLine(t){const e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const s=e||Lp.getNormalMatrix(t),i=this.coplanarPoint(qr).applyMatrix4(t),n=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(n),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new mr,yo=new N;class Gl{constructor(t=new Zs,e=new Zs,s=new Zs,i=new Zs,n=new Zs,r=new Zs){this.planes=[t,e,s,i,n,r]}set(t,e,s,i,n,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(s),a[3].copy(i),a[4].copy(n),a[5].copy(r),this}copy(t){const e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=Ns){const s=this.planes,i=t.elements,n=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],m=i[9],_=i[10],g=i[11],f=i[12],y=i[13],M=i[14],x=i[15];if(s[0].setComponents(l-n,d-c,g-p,x-f).normalize(),s[1].setComponents(l+n,d+c,g+p,x+f).normalize(),s[2].setComponents(l+r,d+h,g+m,x+y).normalize(),s[3].setComponents(l-r,d-h,g-m,x-y).normalize(),s[4].setComponents(l-a,d-u,g-_,x-M).normalize(),e===Ns)s[5].setComponents(l+a,d+u,g+_,x+M).normalize();else if(e===rr)s[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,s=t.center,i=-t.radius;for(let n=0;n<6;n++)if(e[n].distanceToPoint(s)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let s=0;s<6;s++){const i=e[s];if(yo.x=i.normal.x>0?t.max.x:t.min.x,yo.y=i.normal.y>0?t.max.y:t.min.y,yo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _n extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lr=new N,cr=new N,Mc=new ge,Rn=new Pl,So=new mr,Yr=new N,xc=new N;class Fu extends Ne{constructor(t=new Ue,e=new _n){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,s=[0];for(let i=1,n=e.count;i<n;i++)lr.fromBufferAttribute(e,i-1),cr.fromBufferAttribute(e,i),s[i]=s[i-1],s[i]+=lr.distanceTo(cr);t.setAttribute("lineDistance",new oe(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const s=this.geometry,i=this.matrixWorld,n=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),So.copy(s.boundingSphere),So.applyMatrix4(i),So.radius+=n,t.ray.intersectsSphere(So)===!1)return;Mc.copy(i).invert(),Rn.copy(t.ray).applyMatrix4(Mc);const a=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=s.index,d=s.attributes.position;if(h!==null){const p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let _=p,g=m-1;_<g;_+=c){const f=h.getX(_),y=h.getX(_+1),M=wo(this,t,Rn,l,f,y);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(p),f=wo(this,t,Rn,l,_,g);f&&e.push(f)}}else{const p=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=p,g=m-1;_<g;_+=c){const f=wo(this,t,Rn,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=wo(this,t,Rn,l,m-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){const a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}}function wo(o,t,e,s,i,n){const r=o.geometry.attributes.position;if(lr.fromBufferAttribute(r,i),cr.fromBufferAttribute(r,n),e.distanceSqToSegment(lr,cr,Yr,xc)>s)return;Yr.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(Yr);if(!(l<t.near||l>t.far))return{distance:l,point:xc.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const yc=new N,Sc=new N;class gr extends Fu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,s=[];for(let i=0,n=e.count;i<n;i+=2)yc.fromBufferAttribute(e,i),Sc.fromBufferAttribute(e,i+1),s[i]=i===0?0:s[i-1],s[i+1]=s[i]+yc.distanceTo(Sc);t.setAttribute("lineDistance",new oe(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Np extends Fu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class st extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Up extends Le{constructor(t,e,s,i,n,r,a,l,c){super(t,e,s,i,n,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ou extends Le{constructor(t,e,s,i,n,r,a,l,c,h=an){if(h!==an&&h!==fn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&h===an&&(s=Si),s===void 0&&h===fn&&(s=pn),super(null,i,n,r,a,l,h,s,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:es,this.minFilter=l!==void 0?l:es,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let s,i=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),n+=s.distanceTo(i),e.push(n),i=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const s=this.getLengths();let i=0;const n=s.length;let r;e?r=e:r=t*s[n-1];let a=0,l=n-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=s[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,s[i]===r)return i/(n-1);const h=s[i],d=s[i+1]-h,p=(r-h)/d;return(i+p)/(n-1)}getTangent(t,e){let i=t-1e-4,n=t+1e-4;i<0&&(i=0),n>1&&(n=1);const r=this.getPoint(i),a=this.getPoint(n),l=e||(r.isVector2?new mt:new N);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e){const s=new N,i=[],n=[],r=[],a=new N,l=new ge;for(let p=0;p<=t;p++){const m=p/t;i[p]=this.getTangentAt(m,new N)}n[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,s.set(1,0,0)),u<=c&&(c=u,s.set(0,1,0)),d<=c&&s.set(0,0,1),a.crossVectors(i[0],s).normalize(),n[0].crossVectors(i[0],a),r[0].crossVectors(i[0],n[0]);for(let p=1;p<=t;p++){if(n[p]=n[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Qt(i[p-1].dot(i[p]),-1,1));n[p].applyMatrix4(l.makeRotationAxis(a,m))}r[p].crossVectors(i[p],n[p])}if(e===!0){let p=Math.acos(Qt(n[0].dot(n[t]),-1,1));p/=t,i[0].dot(a.crossVectors(n[0],n[t]))>0&&(p=-p);for(let m=1;m<=t;m++)n[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),r[m].crossVectors(i[m],n[m])}return{tangents:i,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Il extends bs{constructor(t=0,e=0,s=1,i=1,n=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=i,this.aStartAngle=n,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){const s=e,i=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const r=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=i;for(;n>i;)n-=i;n<Number.EPSILON&&(r?n=0:n=i),this.aClockwise===!0&&!r&&(n===i?n=-i:n=n-i);const a=this.aStartAngle+t*n;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return s.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kp extends Il{constructor(t,e,s,i,n,r){super(t,e,s,s,i,n,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ll(){let o=0,t=0,e=0,s=0;function i(n,r,a,l){o=n,t=a,e=-3*n+3*r-2*a-l,s=2*n-2*r+a+l}return{initCatmullRom:function(n,r,a,l,c){i(r,a,c*(a-n),c*(l-r))},initNonuniformCatmullRom:function(n,r,a,l,c,h,u){let d=(r-n)/c-(a-n)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,p*=h,i(r,a,d,p)},calc:function(n){const r=n*n,a=r*n;return o+t*n+e*r+s*a}}}const bo=new N,Zr=new Ll,jr=new Ll,Kr=new Ll;class dl extends bs{constructor(t=[],e=!1,s="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=i}getPoint(t,e=new N){const s=e,i=this.points,n=i.length,r=(n-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/n)+1)*n:l===0&&a===n-1&&(a=n-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%n]:(bo.subVectors(i[0],i[1]).add(i[0]),c=bo);const u=i[a%n],d=i[(a+1)%n];if(this.closed||a+2<n?h=i[(a+2)%n]:(bo.subVectors(i[n-1],i[n-2]).add(i[n-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Zr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),jr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Kr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),jr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Kr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return s.set(Zr.calc(l),jr.calc(l),Kr.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wc(o,t,e,s,i){const n=(s-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*s+n+r)*l+(-3*e+3*s-2*n-r)*a+n*o+e}function Bp(o,t){const e=1-o;return e*e*t}function Fp(o,t){return 2*(1-o)*o*t}function Op(o,t){return o*o*t}function zn(o,t,e,s){return Bp(o,t)+Fp(o,e)+Op(o,s)}function zp(o,t){const e=1-o;return e*e*e*t}function Hp(o,t){const e=1-o;return 3*e*e*o*t}function Vp(o,t){return 3*(1-o)*o*o*t}function Wp(o,t){return o*o*o*t}function Hn(o,t,e,s,i){return zp(o,t)+Hp(o,e)+Vp(o,s)+Wp(o,i)}class zu extends bs{constructor(t=new mt,e=new mt,s=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new mt){const s=e,i=this.v0,n=this.v1,r=this.v2,a=this.v3;return s.set(Hn(t,i.x,n.x,r.x,a.x),Hn(t,i.y,n.y,r.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $p extends bs{constructor(t=new N,e=new N,s=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new N){const s=e,i=this.v0,n=this.v1,r=this.v2,a=this.v3;return s.set(Hn(t,i.x,n.x,r.x,a.x),Hn(t,i.y,n.y,r.y,a.y),Hn(t,i.z,n.z,r.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hu extends bs{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xp extends bs{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vu extends bs{constructor(t=new mt,e=new mt,s=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new mt){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(zn(t,i.x,n.x,r.x),zn(t,i.y,n.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wu extends bs{constructor(t=new N,e=new N,s=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new N){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(zn(t,i.x,n.x,r.x),zn(t,i.y,n.y,r.y),zn(t,i.z,n.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $u extends bs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const s=e,i=this.points,n=(i.length-1)*t,r=Math.floor(n),a=n-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return s.set(wc(a,l.x,c.x,h.x,u.x),wc(a,l.y,c.y,h.y,u.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var hr=Object.freeze({__proto__:null,ArcCurve:kp,CatmullRomCurve3:dl,CubicBezierCurve:zu,CubicBezierCurve3:$p,EllipseCurve:Il,LineCurve:Hu,LineCurve3:Xp,QuadraticBezierCurve:Vu,QuadraticBezierCurve3:Wu,SplineCurve:$u});class qp extends bs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hr[s](e,t))}return this}getPoint(t,e){const s=t*this.getLength(),i=this.getCurveLengths();let n=0;for(;n<i.length;){if(i[n]>=s){const r=i[n]-s,a=this.curves[n],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}n++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let s=0,i=this.curves.length;s<i;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let s;for(let i=0,n=this.curves;i<n.length;i++){const r=n[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(new hr[i.type]().fromJSON(i))}return this}}class bc extends qp{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const s=new Hu(this.currentPoint.clone(),new mt(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,i){const n=new Vu(this.currentPoint.clone(),new mt(t,e),new mt(s,i));return this.curves.push(n),this.currentPoint.set(s,i),this}bezierCurveTo(t,e,s,i,n,r){const a=new zu(this.currentPoint.clone(),new mt(t,e),new mt(s,i),new mt(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),s=new $u(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,i,n,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,s,i,n,r),this}absarc(t,e,s,i,n,r){return this.absellipse(t,e,s,s,i,n,r),this}ellipse(t,e,s,i,n,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,s,i,n,r,a,l),this}absellipse(t,e,s,i,n,r,a,l){const c=new Il(t,e,s,i,n,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class re extends Ue{constructor(t=1,e=1,s=1,i=32,n=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),n=Math.floor(n);const h=[],u=[],d=[],p=[];let m=0;const _=[],g=s/2;let f=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function y(){const x=new N,T=new N;let E=0;const b=(e-t)/s;for(let A=0;A<=n;A++){const w=[],S=A/n,C=S*(e-t)+t;for(let G=0;G<=i;G++){const k=G/i,O=k*l+a,H=Math.sin(O),B=Math.cos(O);T.x=C*H,T.y=-S*s+g,T.z=C*B,u.push(T.x,T.y,T.z),x.set(H,b,B).normalize(),d.push(x.x,x.y,x.z),p.push(k,1-S),w.push(m++)}_.push(w)}for(let A=0;A<i;A++)for(let w=0;w<n;w++){const S=_[w][A],C=_[w+1][A],G=_[w+1][A+1],k=_[w][A+1];(t>0||w!==0)&&(h.push(S,C,k),E+=3),(e>0||w!==n-1)&&(h.push(C,G,k),E+=3)}c.addGroup(f,E,0),f+=E}function M(x){const T=m,E=new mt,b=new N;let A=0;const w=x===!0?t:e,S=x===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,g*S,0),d.push(0,S,0),p.push(.5,.5),m++;const C=m;for(let G=0;G<=i;G++){const O=G/i*l+a,H=Math.cos(O),B=Math.sin(O);b.x=w*B,b.y=g*S,b.z=w*H,u.push(b.x,b.y,b.z),d.push(0,S,0),E.x=H*.5+.5,E.y=B*.5*S+.5,p.push(E.x,E.y),m++}for(let G=0;G<i;G++){const k=T+G,O=C+G;x===!0?h.push(O,O+1,k):h.push(O+1,O,k),A+=3}c.addGroup(f,A,x===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jn extends re{constructor(t=1,e=1,s=32,i=1,n=!1,r=0,a=Math.PI*2){super(0,t,e,s,i,n,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:i,openEnded:n,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Jn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _r extends Ue{constructor(t=[],e=[],s=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:s,detail:i};const n=[],r=[];a(i),c(s),h(),this.setAttribute("position",new oe(n,3)),this.setAttribute("normal",new oe(n.slice(),3)),this.setAttribute("uv",new oe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new N,x=new N,T=new N;for(let E=0;E<e.length;E+=3)p(e[E+0],M),p(e[E+1],x),p(e[E+2],T),l(M,x,T,y)}function l(y,M,x,T){const E=T+1,b=[];for(let A=0;A<=E;A++){b[A]=[];const w=y.clone().lerp(x,A/E),S=M.clone().lerp(x,A/E),C=E-A;for(let G=0;G<=C;G++)G===0&&A===E?b[A][G]=w:b[A][G]=w.clone().lerp(S,G/C)}for(let A=0;A<E;A++)for(let w=0;w<2*(E-A)-1;w++){const S=Math.floor(w/2);w%2===0?(d(b[A][S+1]),d(b[A+1][S]),d(b[A][S])):(d(b[A][S+1]),d(b[A+1][S+1]),d(b[A+1][S]))}}function c(y){const M=new N;for(let x=0;x<n.length;x+=3)M.x=n[x+0],M.y=n[x+1],M.z=n[x+2],M.normalize().multiplyScalar(y),n[x+0]=M.x,n[x+1]=M.y,n[x+2]=M.z}function h(){const y=new N;for(let M=0;M<n.length;M+=3){y.x=n[M+0],y.y=n[M+1],y.z=n[M+2];const x=g(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;r.push(x,1-T)}m(),u()}function u(){for(let y=0;y<r.length;y+=6){const M=r[y+0],x=r[y+2],T=r[y+4],E=Math.max(M,x,T),b=Math.min(M,x,T);E>.9&&b<.1&&(M<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function d(y){n.push(y.x,y.y,y.z)}function p(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const y=new N,M=new N,x=new N,T=new N,E=new mt,b=new mt,A=new mt;for(let w=0,S=0;w<n.length;w+=9,S+=6){y.set(n[w+0],n[w+1],n[w+2]),M.set(n[w+3],n[w+4],n[w+5]),x.set(n[w+6],n[w+7],n[w+8]),E.set(r[S+0],r[S+1]),b.set(r[S+2],r[S+3]),A.set(r[S+4],r[S+5]),T.copy(y).add(M).add(x).divideScalar(3);const C=g(T);_(E,S+0,y,C),_(b,S+2,M,C),_(A,S+4,x,C)}}function _(y,M,x,T){T<0&&y.x===1&&(r[M]=y.x-1),x.x===0&&x.z===0&&(r[M]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.vertices,t.indices,t.radius,t.details)}}class Nl extends _r{constructor(t=1,e=0){const s=(1+Math.sqrt(5))/2,i=1/s,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-s,0,-i,s,0,i,-s,0,i,s,-i,-s,0,-i,s,0,i,-s,0,i,s,0,-s,0,-i,s,0,-i,-s,0,i,s,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Nl(t.radius,t.detail)}}const Eo=new N,To=new N,Jr=new N,Ao=new ls;class Ul extends Ue{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),n=Math.cos(On*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:_,b:g,c:f}=Ao;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Ao.getNormal(Jr),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const M=(y+1)%3,x=u[y],T=u[M],E=Ao[h[y]],b=Ao[h[M]],A=`${x}_${T}`,w=`${T}_${x}`;w in d&&d[w]?(Jr.dot(d[w].normal)<=n&&(p.push(E.x,E.y,E.z),p.push(b.x,b.y,b.z)),d[w]=null):A in d||(d[A]={index0:c[y],index1:c[M],normal:Jr.clone()})}}for(const m in d)if(d[m]){const{index0:_,index1:g}=d[m];Eo.fromBufferAttribute(a,_),To.fromBufferAttribute(a,g),p.push(Eo.x,Eo.y,Eo.z),p.push(To.x,To.y,To.z)}this.setAttribute("position",new oe(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $n extends bc{constructor(t){super(t),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let s=0,i=this.holes.length;s<i;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(new bc().fromJSON(i))}return this}}const Yp={triangulate:function(o,t,e=2){const s=t&&t.length,i=s?t[0]*e:o.length;let n=Xu(o,0,i,e,!0);const r=[];if(!n||n.next===n.prev)return r;let a,l,c,h,u,d,p;if(s&&(n=Qp(o,t,n,e)),o.length>80*e){a=c=o[0],l=h=o[1];for(let m=e;m<i;m+=e)u=o[m],d=o[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Xn(n,r,e,a,l,p,0),r}};function Xu(o,t,e,s,i){let n,r;if(i===uf(o,t,e,s)>0)for(n=t;n<e;n+=s)r=Ec(n,o[n],o[n+1],r);else for(n=e-s;n>=t;n-=s)r=Ec(n,o[n],o[n+1],r);return r&&vr(r,r.next)&&(Yn(r),r=r.next),r}function Ei(o,t){if(!o)return o;t||(t=o);let e=o,s;do if(s=!1,!e.steiner&&(vr(e,e.next)||ve(e.prev,e,e.next)===0)){if(Yn(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function Xn(o,t,e,s,i,n,r){if(!o)return;!r&&n&&of(o,s,i,n);let a=o,l,c;for(;o.prev!==o.next;){if(l=o.prev,c=o.next,n?jp(o,s,i,n):Zp(o)){t.push(l.i/e|0),t.push(o.i/e|0),t.push(c.i/e|0),Yn(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=Kp(Ei(o),t,e),Xn(o,t,e,s,i,n,2)):r===2&&Jp(o,t,e,s,i,n):Xn(Ei(o),t,e,s,i,n,1);break}}}function Zp(o){const t=o.prev,e=o,s=o.next;if(ve(t,e,s)>=0)return!1;const i=t.x,n=e.x,r=s.x,a=t.y,l=e.y,c=s.y,h=i<n?i<r?i:r:n<r?n:r,u=a<l?a<c?a:c:l<c?l:c,d=i>n?i>r?i:r:n>r?n:r,p=a>l?a>c?a:c:l>c?l:c;let m=s.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&sn(i,a,n,l,r,c,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jp(o,t,e,s){const i=o.prev,n=o,r=o.next;if(ve(i,n,r)>=0)return!1;const a=i.x,l=n.x,c=r.x,h=i.y,u=n.y,d=r.y,p=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,f=pl(p,m,t,e,s),y=pl(_,g,t,e,s);let M=o.prevZ,x=o.nextZ;for(;M&&M.z>=f&&x&&x.z<=y;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==i&&M!==r&&sn(a,h,l,u,c,d,M.x,M.y)&&ve(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==r&&sn(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==i&&M!==r&&sn(a,h,l,u,c,d,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==r&&sn(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Kp(o,t,e){let s=o;do{const i=s.prev,n=s.next.next;!vr(i,n)&&qu(i,s,s.next,n)&&qn(i,n)&&qn(n,i)&&(t.push(i.i/e|0),t.push(s.i/e|0),t.push(n.i/e|0),Yn(s),Yn(s.next),s=o=n),s=s.next}while(s!==o);return Ei(s)}function Jp(o,t,e,s,i,n){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&lf(r,a)){let l=Yu(r,a);r=Ei(r,r.next),l=Ei(l,l.next),Xn(r,t,e,s,i,n,0),Xn(l,t,e,s,i,n,0);return}a=a.next}r=r.next}while(r!==o)}function Qp(o,t,e,s){const i=[];let n,r,a,l,c;for(n=0,r=t.length;n<r;n++)a=t[n]*s,l=n<r-1?t[n+1]*s:o.length,c=Xu(o,a,l,s,!1),c===c.next&&(c.steiner=!0),i.push(af(c));for(i.sort(tf),n=0;n<i.length;n++)e=ef(i[n],e);return e}function tf(o,t){return o.x-t.x}function ef(o,t){const e=sf(o,t);if(!e)return t;const s=Yu(e,o);return Ei(s,s.next),Ei(e,e.next)}function sf(o,t){let e=t,s=-1/0,i;const n=o.x,r=o.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,i=e.x<e.next.x?e:e.next,d===n))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do n>=e.x&&e.x>=l&&n!==e.x&&sn(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(n-e.x),qn(e,o)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&nf(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function nf(o,t){return ve(o.prev,o,t.prev)<0&&ve(t.next,o,o.next)<0}function of(o,t,e,s){let i=o;do i.z===0&&(i.z=pl(i.x,i.y,t,e,s)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,rf(i)}function rf(o){let t,e,s,i,n,r,a,l,c=1;do{for(e=o,o=null,n=null,r=0;e;){for(r++,s=e,a=0,t=0;t<c&&(a++,s=s.nextZ,!!s);t++);for(l=c;a>0||l>0&&s;)a!==0&&(l===0||!s||e.z<=s.z)?(i=e,e=e.nextZ,a--):(i=s,s=s.nextZ,l--),n?n.nextZ=i:o=i,i.prevZ=n,n=i;e=s}n.nextZ=null,c*=2}while(r>1);return o}function pl(o,t,e,s,i){return o=(o-e)*i|0,t=(t-s)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function af(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function sn(o,t,e,s,i,n,r,a){return(i-r)*(t-a)>=(o-r)*(n-a)&&(o-r)*(s-a)>=(e-r)*(t-a)&&(e-r)*(n-a)>=(i-r)*(s-a)}function lf(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!cf(o,t)&&(qn(o,t)&&qn(t,o)&&hf(o,t)&&(ve(o.prev,o,t.prev)||ve(o,t.prev,t))||vr(o,t)&&ve(o.prev,o,o.next)>0&&ve(t.prev,t,t.next)>0)}function ve(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function vr(o,t){return o.x===t.x&&o.y===t.y}function qu(o,t,e,s){const i=Co(ve(o,t,e)),n=Co(ve(o,t,s)),r=Co(ve(e,s,o)),a=Co(ve(e,s,t));return!!(i!==n&&r!==a||i===0&&Ro(o,e,t)||n===0&&Ro(o,s,t)||r===0&&Ro(e,o,s)||a===0&&Ro(e,t,s))}function Ro(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Co(o){return o>0?1:o<0?-1:0}function cf(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&qu(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function qn(o,t){return ve(o.prev,o,o.next)<0?ve(o,t,o.next)>=0&&ve(o,o.prev,t)>=0:ve(o,t,o.prev)<0||ve(o,o.next,t)<0}function hf(o,t){let e=o,s=!1;const i=(o.x+t.x)/2,n=(o.y+t.y)/2;do e.y>n!=e.next.y>n&&e.next.y!==e.y&&i<(e.next.x-e.x)*(n-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==o);return s}function Yu(o,t){const e=new fl(o.i,o.x,o.y),s=new fl(t.i,t.x,t.y),i=o.next,n=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,s.next=e,e.prev=s,n.next=s,s.prev=n,s}function Ec(o,t,e,s){const i=new fl(o,t,e);return s?(i.next=s.next,i.prev=s,s.next.prev=i,s.next=i):(i.prev=i,i.next=i),i}function Yn(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function fl(o,t,e){this.i=o,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uf(o,t,e,s){let i=0;for(let n=t,r=e-s;n<e;n+=s)i+=(o[r]-o[n])*(o[n+1]+o[r+1]),r=n;return i}class Vn{static area(t){const e=t.length;let s=0;for(let i=e-1,n=0;n<e;i=n++)s+=t[i].x*t[n].y-t[n].x*t[i].y;return s*.5}static isClockWise(t){return Vn.area(t)<0}static triangulateShape(t,e){const s=[],i=[],n=[];Tc(t),Ac(s,t);let r=t.length;e.forEach(Tc);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Ac(s,e[l]);const a=Yp.triangulate(s,i);for(let l=0;l<a.length;l+=3)n.push(a.slice(l,l+3));return n}}function Tc(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Ac(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class vn extends Ue{constructor(t=new $n([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const s=this,i=[],n=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(n,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:df;let M,x=!1,T,E,b,A;f&&(M=f.getSpacedPoints(h),x=!0,d=!1,T=f.computeFrenetFrames(h,!1),E=new N,b=new N,A=new N),d||(g=0,p=0,m=0,_=0);const w=a.extractPoints(c);let S=w.shape;const C=w.holes;if(!Vn.isClockWise(S)){S=S.reverse();for(let J=0,rt=C.length;J<rt;J++){const L=C[J];Vn.isClockWise(L)&&(C[J]=L.reverse())}}const k=Vn.triangulateShape(S,C),O=S;for(let J=0,rt=C.length;J<rt;J++){const L=C[J];S=S.concat(L)}function H(J,rt,L){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,L)}const B=S.length,$=k.length;function F(J,rt,L){let It,ut,Rt;const vt=J.x-rt.x,zt=J.y-rt.y,St=L.x-J.x,I=L.y-J.y,R=vt*vt+zt*zt,X=vt*I-zt*St;if(Math.abs(X)>Number.EPSILON){const nt=Math.sqrt(R),ht=Math.sqrt(St*St+I*I),ot=rt.x-zt/nt,Ft=rt.y+vt/nt,yt=L.x-I/ht,Pt=L.y+St/ht,te=((yt-ot)*I-(Pt-Ft)*St)/(vt*I-zt*St);It=ot+vt*te-J.x,ut=Ft+zt*te-J.y;const _t=It*It+ut*ut;if(_t<=2)return new mt(It,ut);Rt=Math.sqrt(_t/2)}else{let nt=!1;vt>Number.EPSILON?St>Number.EPSILON&&(nt=!0):vt<-Number.EPSILON?St<-Number.EPSILON&&(nt=!0):Math.sign(zt)===Math.sign(I)&&(nt=!0),nt?(It=-zt,ut=vt,Rt=Math.sqrt(R)):(It=vt,ut=zt,Rt=Math.sqrt(R/2))}return new mt(It/Rt,ut/Rt)}const Z=[];for(let J=0,rt=O.length,L=rt-1,It=J+1;J<rt;J++,L++,It++)L===rt&&(L=0),It===rt&&(It=0),Z[J]=F(O[J],O[L],O[It]);const j=[];let tt,ct=Z.concat();for(let J=0,rt=C.length;J<rt;J++){const L=C[J];tt=[];for(let It=0,ut=L.length,Rt=ut-1,vt=It+1;It<ut;It++,Rt++,vt++)Rt===ut&&(Rt=0),vt===ut&&(vt=0),tt[It]=F(L[It],L[Rt],L[vt]);j.push(tt),ct=ct.concat(tt)}for(let J=0;J<g;J++){const rt=J/g,L=p*Math.cos(rt*Math.PI/2),It=m*Math.sin(rt*Math.PI/2)+_;for(let ut=0,Rt=O.length;ut<Rt;ut++){const vt=H(O[ut],Z[ut],It);dt(vt.x,vt.y,-L)}for(let ut=0,Rt=C.length;ut<Rt;ut++){const vt=C[ut];tt=j[ut];for(let zt=0,St=vt.length;zt<St;zt++){const I=H(vt[zt],tt[zt],It);dt(I.x,I.y,-L)}}}const Lt=m+_;for(let J=0;J<B;J++){const rt=d?H(S[J],ct[J],Lt):S[J];x?(b.copy(T.normals[0]).multiplyScalar(rt.x),E.copy(T.binormals[0]).multiplyScalar(rt.y),A.copy(M[0]).add(b).add(E),dt(A.x,A.y,A.z)):dt(rt.x,rt.y,0)}for(let J=1;J<=h;J++)for(let rt=0;rt<B;rt++){const L=d?H(S[rt],ct[rt],Lt):S[rt];x?(b.copy(T.normals[J]).multiplyScalar(L.x),E.copy(T.binormals[J]).multiplyScalar(L.y),A.copy(M[J]).add(b).add(E),dt(A.x,A.y,A.z)):dt(L.x,L.y,u/h*J)}for(let J=g-1;J>=0;J--){const rt=J/g,L=p*Math.cos(rt*Math.PI/2),It=m*Math.sin(rt*Math.PI/2)+_;for(let ut=0,Rt=O.length;ut<Rt;ut++){const vt=H(O[ut],Z[ut],It);dt(vt.x,vt.y,u+L)}for(let ut=0,Rt=C.length;ut<Rt;ut++){const vt=C[ut];tt=j[ut];for(let zt=0,St=vt.length;zt<St;zt++){const I=H(vt[zt],tt[zt],It);x?dt(I.x,I.y+M[h-1].y,M[h-1].x+L):dt(I.x,I.y,u+L)}}}K(),at();function K(){const J=i.length/3;if(d){let rt=0,L=B*rt;for(let It=0;It<$;It++){const ut=k[It];Ct(ut[2]+L,ut[1]+L,ut[0]+L)}rt=h+g*2,L=B*rt;for(let It=0;It<$;It++){const ut=k[It];Ct(ut[0]+L,ut[1]+L,ut[2]+L)}}else{for(let rt=0;rt<$;rt++){const L=k[rt];Ct(L[2],L[1],L[0])}for(let rt=0;rt<$;rt++){const L=k[rt];Ct(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}s.addGroup(J,i.length/3-J,0)}function at(){const J=i.length/3;let rt=0;Mt(O,rt),rt+=O.length;for(let L=0,It=C.length;L<It;L++){const ut=C[L];Mt(ut,rt),rt+=ut.length}s.addGroup(J,i.length/3-J,1)}function Mt(J,rt){let L=J.length;for(;--L>=0;){const It=L;let ut=L-1;ut<0&&(ut=J.length-1);for(let Rt=0,vt=h+g*2;Rt<vt;Rt++){const zt=B*Rt,St=B*(Rt+1),I=rt+It+zt,R=rt+ut+zt,X=rt+ut+St,nt=rt+It+St;At(I,R,X,nt)}}}function dt(J,rt,L){l.push(J),l.push(rt),l.push(L)}function Ct(J,rt,L){Ot(J),Ot(rt),Ot(L);const It=i.length/3,ut=y.generateTopUV(s,i,It-3,It-2,It-1);it(ut[0]),it(ut[1]),it(ut[2])}function At(J,rt,L,It){Ot(J),Ot(rt),Ot(It),Ot(rt),Ot(L),Ot(It);const ut=i.length/3,Rt=y.generateSideWallUV(s,i,ut-6,ut-3,ut-2,ut-1);it(Rt[0]),it(Rt[1]),it(Rt[3]),it(Rt[1]),it(Rt[2]),it(Rt[3])}function Ot(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function it(J){n.push(J.x),n.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return pf(e,s,t)}static fromJSON(t,e){const s=[];for(let n=0,r=t.shapes.length;n<r;n++){const a=e[t.shapes[n]];s.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hr[i.type]().fromJSON(i)),new vn(s,t.options)}}const df={generateTopUV:function(o,t,e,s,i){const n=t[e*3],r=t[e*3+1],a=t[s*3],l=t[s*3+1],c=t[i*3],h=t[i*3+1];return[new mt(n,r),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(o,t,e,s,i,n){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[s*3],h=t[s*3+1],u=t[s*3+2],d=t[i*3],p=t[i*3+1],m=t[i*3+2],_=t[n*3],g=t[n*3+1],f=t[n*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new mt(r,1-l),new mt(c,1-u),new mt(d,1-m),new mt(_,1-f)]:[new mt(a,1-l),new mt(h,1-u),new mt(p,1-m),new mt(g,1-f)]}};function pf(o,t,e){if(e.shapes=[],Array.isArray(o))for(let s=0,i=o.length;s<i;s++){const n=o[s];e.shapes.push(n.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mr extends _r{constructor(t=1,e=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mr(t.radius,t.detail)}}class he extends Ue{constructor(t=1,e=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:i};const n=t/2,r=e/2,a=Math.floor(s),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){const y=f*d-r;for(let M=0;M<c;M++){const x=M*u-n;m.push(x,-y,0),_.push(0,0,1),g.push(M/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const M=y+c*f,x=y+c*(f+1),T=y+1+c*(f+1),E=y+1+c*f;p.push(M,x,E),p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qn extends Ue{constructor(t=.5,e=1,s=32,i=1,n=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:i,thetaStart:n,thetaLength:r},s=Math.max(3,s),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,p=new N,m=new mt;for(let _=0;_<=i;_++){for(let g=0;g<=s;g++){const f=n+g/s*r;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){const g=_*(s+1);for(let f=0;f<s;f++){const y=f+g,M=y,x=y+s+1,T=y+s+2,E=y+1;a.push(M,x,E),a.push(x,T,E)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Re extends Ue{constructor(t=1,e=32,s=16,i=0,n=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:i,phiLength:n,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new N,d=new N,p=[],m=[],_=[],g=[];for(let f=0;f<=s;f++){const y=[],M=f/s;let x=0;f===0&&r===0?x=.5/e:f===s&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(i+E*n)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(i+E*n)*Math.sin(r+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(E+x,1-M),y.push(c++)}h.push(y)}for(let f=0;f<s;f++)for(let y=0;y<e;y++){const M=h[f][y+1],x=h[f][y],T=h[f+1][y],E=h[f+1][y+1];(f!==0||r>0)&&p.push(M,x,E),(f!==s-1||l<Math.PI)&&p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class de extends Ue{constructor(t=1,e=.4,s=12,i=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:i,arc:n},s=Math.floor(s),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=s;p++)for(let m=0;m<=i;m++){const _=m/i*n,g=p/s*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(p/s)}for(let p=1;p<=s;p++)for(let m=1;m<=i;m++){const _=(i+1)*p+m-1,g=(i+1)*(p-1)+m-1,f=(i+1)*(p-1)+m,y=(i+1)*p+m;r.push(_,g,y),r.push(g,f,y)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ur extends Ue{constructor(t=new Wu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,s=1,i=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:i,closed:n};const r=t.computeFrenetFrames(e,n);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new N,l=new N,c=new mt;let h=new N;const u=[],d=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function _(){for(let M=0;M<e;M++)g(M);g(n===!1?e:0),y(),f()}function g(M){h=t.getPointAt(M/e,h);const x=r.normals[M],T=r.binormals[M];for(let E=0;E<=i;E++){const b=E/i*Math.PI*2,A=Math.sin(b),w=-Math.cos(b);l.x=w*x.x+A*T.x,l.y=w*x.y+A*T.y,l.z=w*x.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+s*l.x,a.y=h.y+s*l.y,a.z=h.z+s*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let M=1;M<=e;M++)for(let x=1;x<=i;x++){const T=(i+1)*(M-1)+(x-1),E=(i+1)*M+(x-1),b=(i+1)*M+x,A=(i+1)*(M-1)+x;m.push(T,E,A),m.push(E,b,A)}}function y(){for(let M=0;M<=e;M++)for(let x=0;x<=i;x++)c.x=M/e,c.y=x/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ur(new hr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class U extends xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ms extends U{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ff extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mf extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class kl extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gf extends kl{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qr=new ge,Rc=new N,Cc=new N;class _f{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gl,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,s=this.matrix;Rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rc),Cc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cc),e.updateMatrixWorld(),Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Zu extends ku{constructor(t=-1,e=1,s=1,i=-1,n=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=i,this.near=n,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,i,n,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=i,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let n=s-t,r=s+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,r=n+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(n,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vf extends _f{constructor(){super(new Zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pc extends kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new vf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mf extends kl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class xf extends rs{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class dr{constructor(t=1,e=0,s=0){return this.radius=t,this.phi=e,this.theta=s,this}set(t,e,s){return this.radius=t,this.phi=e,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,s){return this.radius=Math.sqrt(t*t+e*e+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class yf extends gr{constructor(t=10,e=10,s=4473924,i=8947848){s=new Gt(s),i=new Gt(i);const n=e/2,r=t/e,a=t/2,l=[],c=[];for(let d=0,p=0,m=-a;d<=e;d++,m+=r){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const _=d===n?s:i;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Ue;h.setAttribute("position",new oe(l,3)),h.setAttribute("color",new oe(c,3));const u=new _n({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Sf extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Dc(o,t,e,s){const i=wf(s);switch(e){case xu:return o*t;case Su:return o*t;case wu:return o*t*2;case bu:return o*t/i.components*i.byteLength;case Al:return o*t/i.components*i.byteLength;case Eu:return o*t*2/i.components*i.byteLength;case Rl:return o*t*2/i.components*i.byteLength;case yu:return o*t*3/i.components*i.byteLength;case fs:return o*t*4/i.components*i.byteLength;case Cl:return o*t*4/i.components*i.byteLength;case Ko:case Jo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Qo:case tr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Ha:return Math.max(o,16)*Math.max(t,8)/4;case Fa:case za:return Math.max(o,8)*Math.max(t,8)/2;case Va:case Wa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case er:case rl:case al:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Tu:case ll:return Math.ceil(o/4)*Math.ceil(t/4)*8;case cl:case hl:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wf(o){switch(o){case ks:case _u:return{byteLength:1,components:1};case Wn:case vu:case jn:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Si:case bl:case Ls:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ju(){let o=null,t=!1,e=null,s=null;function i(n,r){e(n,r),s=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(s=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(n){e=n},setContext:function(n){o=n}}}function bf(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=o.HALF_FLOAT:p=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=o.SHORT;else if(c instanceof Uint32Array)p=o.UNSIGNED_INT;else if(c instanceof Int32Array)p=o.INT;else if(c instanceof Int8Array)p=o.BYTE;else if(c instanceof Uint8Array)p=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function s(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){const m=u[d],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){const _=u[p];o.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function n(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:i,remove:n,update:r}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,bm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,O0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,K0=`#define TOON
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Ef,alphahash_pars_fragment:Tf,alphamap_fragment:Af,alphamap_pars_fragment:Rf,alphatest_fragment:Cf,alphatest_pars_fragment:Pf,aomap_fragment:Df,aomap_pars_fragment:Gf,batching_pars_vertex:If,batching_vertex:Lf,begin_vertex:Nf,beginnormal_vertex:Uf,bsdfs:kf,iridescence_fragment:Bf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Wf,color_pars_fragment:$f,color_pars_vertex:Xf,color_vertex:qf,common:Yf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:Jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:sm,envmap_fragment:im,envmap_common_pars_fragment:nm,envmap_pars_fragment:om,envmap_pars_vertex:rm,envmap_physical_pars_fragment:_m,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:fm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:Mm,lights_phong_fragment:xm,lights_phong_pars_fragment:ym,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:bm,lights_fragment_maps:Em,lights_fragment_end:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Dm,map_pars_fragment:Gm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphinstance_vertex:km,morphcolor_vertex:Bm,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:$m,normal_vertex:Xm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Km,opaque_fragment:Jm,packing:Qm,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:s0,dithering_pars_fragment:i0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:f0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:_0,transmission_fragment:v0,transmission_pars_fragment:M0,uv_pars_fragment:x0,uv_pars_vertex:y0,uv_vertex:S0,worldpos_vertex:w0,background_vert:b0,background_frag:E0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:D0,distanceRGBA_vert:G0,distanceRGBA_frag:I0,equirect_vert:L0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:k0,meshbasic_vert:B0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:z0,meshmatcap_vert:H0,meshmatcap_frag:V0,meshnormal_vert:W0,meshnormal_frag:$0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:Z0,meshtoon_vert:j0,meshtoon_frag:K0,points_vert:J0,points_frag:Q0,shadow_vert:tg,shadow_frag:eg,sprite_vert:sg,sprite_frag:ig},xt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ms={basic:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:He([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:He([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:He([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:He([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:He([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:He([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:He([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:He([xt.lights,xt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ms.physical={uniforms:He([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Po={r:0,b:0,g:0},ci=new ws,ng=new ge;function og(o,t,e,s,i,n,r){const a=new Gt(0);let l=n===!0?0:1,c,h,u=null,d=0,p=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const T=m(M);T===null?f(a,l):T&&T.isColor&&(f(T,1),x=!0);const E=o.xr.getEnvironmentBlendMode();E==="additive"?s.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,r),(o.autoClear||x)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(M,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===fr)?(h===void 0&&(h=new D(new jt(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:gn(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ci.copy(x.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(ci)),h.material.toneMapped=ne.getTransfer(T.colorSpace)!==ue,(u!==T||d!==T.version||p!==o.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=o.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new D(new he(2,2),new ei({name:"BackgroundMaterial",uniforms:gn(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ne.getTransfer(T.colorSpace)!==ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==o.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,p=o.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,x){M.getRGB(Po,Uu(o)),s.buffers.color.setClear(Po.r,Po.g,Po.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:_,addToRenderList:g,dispose:y}}function rg(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},i=d(null);let n=i,r=!1;function a(S,C,G,k,O){let H=!1;const B=u(k,G,C);n!==B&&(n=B,c(n.object)),H=p(S,k,G,O),H&&m(S,k,G,O),O!==null&&t.update(O,o.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,x(S,C,G,k),O!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return o.createVertexArray()}function c(S){return o.bindVertexArray(S)}function h(S){return o.deleteVertexArray(S)}function u(S,C,G){const k=G.wireframe===!0;let O=s[S.id];O===void 0&&(O={},s[S.id]=O);let H=O[C.id];H===void 0&&(H={},O[C.id]=H);let B=H[k];return B===void 0&&(B=d(l()),H[k]=B),B}function d(S){const C=[],G=[],k=[];for(let O=0;O<e;O++)C[O]=0,G[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,C,G,k){const O=n.attributes,H=C.attributes;let B=0;const $=G.getAttributes();for(const F in $)if($[F].location>=0){const j=O[F];let tt=H[F];if(tt===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),j===void 0||j.attribute!==tt||tt&&j.data!==tt.data)return!0;B++}return n.attributesNum!==B||n.index!==k}function m(S,C,G,k){const O={},H=C.attributes;let B=0;const $=G.getAttributes();for(const F in $)if($[F].location>=0){let j=H[F];j===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));const tt={};tt.attribute=j,j&&j.data&&(tt.data=j.data),O[F]=tt,B++}n.attributes=O,n.attributesNum=B,n.index=k}function _(){const S=n.newAttributes;for(let C=0,G=S.length;C<G;C++)S[C]=0}function g(S){f(S,0)}function f(S,C){const G=n.newAttributes,k=n.enabledAttributes,O=n.attributeDivisors;G[S]=1,k[S]===0&&(o.enableVertexAttribArray(S),k[S]=1),O[S]!==C&&(o.vertexAttribDivisor(S,C),O[S]=C)}function y(){const S=n.newAttributes,C=n.enabledAttributes;for(let G=0,k=C.length;G<k;G++)C[G]!==S[G]&&(o.disableVertexAttribArray(G),C[G]=0)}function M(S,C,G,k,O,H,B){B===!0?o.vertexAttribIPointer(S,C,G,O,H):o.vertexAttribPointer(S,C,G,k,O,H)}function x(S,C,G,k){_();const O=k.attributes,H=G.getAttributes(),B=C.defaultAttributeValues;for(const $ in H){const F=H[$];if(F.location>=0){let Z=O[$];if(Z===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const j=Z.normalized,tt=Z.itemSize,ct=t.get(Z);if(ct===void 0)continue;const Lt=ct.buffer,K=ct.type,at=ct.bytesPerElement,Mt=K===o.INT||K===o.UNSIGNED_INT||Z.gpuType===bl;if(Z.isInterleavedBufferAttribute){const dt=Z.data,Ct=dt.stride,At=Z.offset;if(dt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<F.locationSize;Ot++)f(F.location+Ot,dt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<F.locationSize;Ot++)g(F.location+Ot);o.bindBuffer(o.ARRAY_BUFFER,Lt);for(let Ot=0;Ot<F.locationSize;Ot++)M(F.location+Ot,tt/F.locationSize,K,j,Ct*at,(At+tt/F.locationSize*Ot)*at,Mt)}else{if(Z.isInstancedBufferAttribute){for(let dt=0;dt<F.locationSize;dt++)f(F.location+dt,Z.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let dt=0;dt<F.locationSize;dt++)g(F.location+dt);o.bindBuffer(o.ARRAY_BUFFER,Lt);for(let dt=0;dt<F.locationSize;dt++)M(F.location+dt,tt/F.locationSize,K,j,tt*at,tt/F.locationSize*dt*at,Mt)}}else if(B!==void 0){const j=B[$];if(j!==void 0)switch(j.length){case 2:o.vertexAttrib2fv(F.location,j);break;case 3:o.vertexAttrib3fv(F.location,j);break;case 4:o.vertexAttrib4fv(F.location,j);break;default:o.vertexAttrib1fv(F.location,j)}}}}y()}function T(){A();for(const S in s){const C=s[S];for(const G in C){const k=C[G];for(const O in k)h(k[O].object),delete k[O];delete C[G]}delete s[S]}}function E(S){if(s[S.id]===void 0)return;const C=s[S.id];for(const G in C){const k=C[G];for(const O in k)h(k[O].object),delete k[O];delete C[G]}delete s[S.id]}function b(S){for(const C in s){const G=s[C];if(G[S.id]===void 0)continue;const k=G[S.id];for(const O in k)h(k[O].object),delete k[O];delete G[S.id]}}function A(){w(),r=!0,n!==i&&(n=i,c(n.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function ag(o,t,e){let s;function i(c){s=c}function n(c,h){o.drawArrays(s,c,h),e.update(h,s,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(s,c,h,u),e.update(h,s,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,s,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(s,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,s,1)}}this.setMode=i,this.render=n,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lg(o,t,e,s){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(b){return!(b!==fs&&s.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ks&&s.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ls&&!A)}function l(b){if(b==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),f=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),x=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function cg(o){const t=this;let e=null,s=0,i=!1,n=!1;const r=new Zs,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||s!==0||i;return i=d,s=u.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=o.get(u);if(!i||m===null||m.length===0||n&&!g)n?h(null):c();else{const y=n?0:s,M=y*4;let x=f.clippingState||null;l.value=x,x=h(m,d,M,p);for(let T=0;T!==M;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(u,d,p,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const f=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,x=p;M!==_;++M,x+=4)r.copy(u[M]).applyMatrix4(y,a),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function hg(o){let t=new WeakMap;function e(r,a){return a===Na?r.mapping=un:a===Ua&&(r.mapping=dn),r}function s(r){if(r&&r.isTexture){const a=r.mapping;if(a===Na||a===Ua)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Pp(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function n(){t=new WeakMap}return{get:s,dispose:n}}const nn=4,Gc=[.125,.215,.35,.446,.526,.582],_i=20,ta=new Zu,Ic=new Gt;let ea=null,sa=0,ia=0,na=!1;const fi=(1+Math.sqrt(5))/2,zi=1/fi,Lc=[new N(-fi,zi,0),new N(fi,zi,0),new N(-zi,0,fi),new N(zi,0,fi),new N(0,fi,-zi),new N(0,fi,zi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Nc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,s=.1,i=100){ea=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(t,s,i,n),e>0&&this._blur(n,0,0,e),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ea,sa,ia),this._renderer.xr.enabled=na,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===un||t.mapping===dn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ea=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=e||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,s={magFilter:xs,minFilter:xs,generateMipmaps:!1,type:jn,format:fs,colorSpace:mn,depthBuffer:!1},i=Uc(t,e,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(t,e,s);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(n)),this._blurMaterial=dg(n,t,e)}return i}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,ta)}_sceneToCubeUV(t,e,s,i){const a=new rs(90,1,e,s),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ic),h.toneMapping=Js,h.autoClear=!1;const p=new bi({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new D(new jt,p);let _=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,_=!0):(p.color.copy(Ic),_=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const M=this._cubeSize;Do(i,y*M,f>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const s=this._renderer,i=t.mapping===un||t.mapping===dn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());const n=i?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],n),a=n.uniforms;a.envMap.value=t;const l=this._cubeSize;Do(e,0,0,3*l,2*l),s.setRenderTarget(e),s.render(r,ta)}_applyPMREM(t){const e=this._renderer,s=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let n=1;n<i;n++){const r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Lc[(i-n-1)%Lc.length];this._blur(t,n-1,n,r,a)}e.autoClear=s}_blur(t,e,s,i,n){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,s,i,"latitudinal",n),this._halfBlur(r,t,s,s,i,"longitudinal",n)}_halfBlur(t,e,s,i,n,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new D(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[s]-1,m=isFinite(n)?Math.PI/(2*p):2*Math.PI/(2*_i-1),_=n/m,g=isFinite(n)?1+Math.floor(h*_):_i;g>_i&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_i}`);const f=[];let y=0;for(let b=0;b<_i;++b){const A=b/_,w=Math.exp(-A*A/2);f.push(w),b===0?y+=w:b<g&&(y+=2*w)}for(let b=0;b<f.length;b++)f[b]=f[b]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-s;const x=this._sizeLods[i],T=3*x*(i>M-nn?i-M+nn:0),E=4*(this._cubeSize-x);Do(e,T,E,3*x,2*x),l.setRenderTarget(e),l.render(u,ta)}}function ug(o){const t=[],e=[],s=[];let i=o;const n=o-nn+1+Gc.length;for(let r=0;r<n;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-nn?l=Gc[r-o+nn-1]:r===0&&(l=0),s.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,f=1,y=new Float32Array(_*m*p),M=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let E=0;E<p;E++){const b=E%3*2/3-1,A=E>2?0:-1,w=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];y.set(w,_*m*E),M.set(d,g*m*E);const S=[E,E,E,E,E,E];x.set(S,f*m*E)}const T=new Ue;T.setAttribute("position",new ys(y,_)),T.setAttribute("uv",new ys(M,g)),T.setAttribute("faceIndex",new ys(x,f)),t.push(T),i>nn&&i--}return{lodPlanes:t,sizeLods:e,sigmas:s}}function Uc(o,t,e){const s=new wi(o,t,e);return s.texture.mapping=fr,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Do(o,t,e,s,i){o.viewport.set(t,e,s,i),o.scissor.set(t,e,s,i)}function dg(o,t,e){const s=new Float32Array(_i),i=new N(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Ks,depthTest:!1,depthWrite:!1})}function kc(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Ks,depthTest:!1,depthWrite:!1})}function Bc(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ks,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function pg(o){let t=new WeakMap,e=null;function s(a){if(a&&a.isTexture){const l=a.mapping,c=l===Na||l===Ua,h=l===un||l===dn;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Nc(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Nc(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",n),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function n(a){const l=a.target;l.removeEventListener("dispose",n);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:s,dispose:r}}function fg(o){const t={};function e(s){if(t[s]!==void 0)return t[s];let i;switch(s){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(s)}return t[s]=i,i}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){const i=e(s);return i===null&&Qi("THREE.WebGLRenderer: "+s+" extension not supported."),i}}}function mg(o,t,e,s){const i={},n=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete i[d.id];const p=n.get(d);p&&(t.remove(p),n.delete(d)),s.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],o.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,m=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let M=0,x=y.length;M<x;M+=3){const T=y[M+0],E=y[M+1],b=y[M+2];d.push(T,E,E,b,b,T)}}else if(m!==void 0){const y=m.array;_=m.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const T=M+0,E=M+1,b=M+2;d.push(T,E,E,b,b,T)}}else return;const g=new(Cu(d)?Nu:Lu)(d,1);g.version=_;const f=n.get(u);f&&t.remove(f),n.set(u,g)}function h(u){const d=n.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return n.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function gg(o,t,e){let s;function i(d){s=d}let n,r;function a(d){n=d.type,r=d.bytesPerElement}function l(d,p){o.drawElements(s,p,n,d*r),e.update(p,s,1)}function c(d,p,m){m!==0&&(o.drawElementsInstanced(s,p,n,d*r,m),e.update(p,s,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,p,0,n,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,s,1)}function u(d,p,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(s,p,0,n,d,0,_,0,m);let f=0;for(let y=0;y<m;y++)f+=p[y]*_[y];e.update(f,s,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _g(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(n,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(n/3);break;case o.LINES:e.lines+=a*(n/2);break;case o.LINE_STRIP:e.lines+=a*(n-1);break;case o.LINE_LOOP:e.lines+=a*n;break;case o.POINTS:e.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:s}}function vg(o,t,e){const s=new WeakMap,i=new we;function n(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=s.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),s.delete(a),a.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const b=new Float32Array(T*E*4*u),A=new Du(b,T,E,u);A.type=Ls,A.needsUpdate=!0;const w=x*4;for(let C=0;C<u;C++){const G=f[C],k=y[C],O=M[C],H=T*E*4*C;for(let B=0;B<G.count;B++){const $=B*w;m===!0&&(i.fromBufferAttribute(G,B),b[H+$+0]=i.x,b[H+$+1]=i.y,b[H+$+2]=i.z,b[H+$+3]=0),_===!0&&(i.fromBufferAttribute(k,B),b[H+$+4]=i.x,b[H+$+5]=i.y,b[H+$+6]=i.z,b[H+$+7]=0),g===!0&&(i.fromBufferAttribute(O,B),b[H+$+8]=i.x,b[H+$+9]=i.y,b[H+$+10]=i.z,b[H+$+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new mt(T,E)},s.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(o,"morphTargetBaseInfluence",_),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:n}}function Mg(o,t,e,s){let i=new WeakMap;function n(l){const c=s.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:n,dispose:r}}const Ku=new Le,Fc=new Ou(1,1),Ju=new Du,Qu=new fp,td=new Bu,Oc=[],zc=[],Hc=new Float32Array(16),Vc=new Float32Array(9),Wc=new Float32Array(4);function yn(o,t,e){const s=o[0];if(s<=0||s>0)return o;const i=t*e;let n=Oc[i];if(n===void 0&&(n=new Float32Array(i),Oc[i]=n),t!==0){s.toArray(n,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(n,a)}return n}function Pe(o,t){if(o.length!==t.length)return!1;for(let e=0,s=o.length;e<s;e++)if(o[e]!==t[e])return!1;return!0}function De(o,t){for(let e=0,s=t.length;e<s;e++)o[e]=t[e]}function xr(o,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let s=0;s!==t;++s)e[s]=o.allocateTextureUnit();return e}function xg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function yg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;o.uniform2fv(this.addr,t),De(e,t)}}function Sg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;o.uniform3fv(this.addr,t),De(e,t)}}function wg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;o.uniform4fv(this.addr,t),De(e,t)}}function bg(o,t){const e=this.cache,s=t.elements;if(s===void 0){if(Pe(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,s))return;Wc.set(s),o.uniformMatrix2fv(this.addr,!1,Wc),De(e,s)}}function Eg(o,t){const e=this.cache,s=t.elements;if(s===void 0){if(Pe(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,s))return;Vc.set(s),o.uniformMatrix3fv(this.addr,!1,Vc),De(e,s)}}function Tg(o,t){const e=this.cache,s=t.elements;if(s===void 0){if(Pe(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,s))return;Hc.set(s),o.uniformMatrix4fv(this.addr,!1,Hc),De(e,s)}}function Ag(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Rg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;o.uniform2iv(this.addr,t),De(e,t)}}function Cg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;o.uniform3iv(this.addr,t),De(e,t)}}function Pg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;o.uniform4iv(this.addr,t),De(e,t)}}function Dg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Gg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;o.uniform2uiv(this.addr,t),De(e,t)}}function Ig(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;o.uniform3uiv(this.addr,t),De(e,t)}}function Lg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;o.uniform4uiv(this.addr,t),De(e,t)}}function Ng(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i);let n;this.type===o.SAMPLER_2D_SHADOW?(Fc.compareFunction=Ru,n=Fc):n=Ku,e.setTexture2D(t||n,i)}function Ug(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i),e.setTexture3D(t||Qu,i)}function kg(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i),e.setTextureCube(t||td,i)}function Bg(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i),e.setTexture2DArray(t||Ju,i)}function Fg(o){switch(o){case 5126:return xg;case 35664:return yg;case 35665:return Sg;case 35666:return wg;case 35674:return bg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Gg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Og(o,t){o.uniform1fv(this.addr,t)}function zg(o,t){const e=yn(t,this.size,2);o.uniform2fv(this.addr,e)}function Hg(o,t){const e=yn(t,this.size,3);o.uniform3fv(this.addr,e)}function Vg(o,t){const e=yn(t,this.size,4);o.uniform4fv(this.addr,e)}function Wg(o,t){const e=yn(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function $g(o,t){const e=yn(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Xg(o,t){const e=yn(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function qg(o,t){o.uniform1iv(this.addr,t)}function Yg(o,t){o.uniform2iv(this.addr,t)}function Zg(o,t){o.uniform3iv(this.addr,t)}function jg(o,t){o.uniform4iv(this.addr,t)}function Kg(o,t){o.uniform1uiv(this.addr,t)}function Jg(o,t){o.uniform2uiv(this.addr,t)}function Qg(o,t){o.uniform3uiv(this.addr,t)}function t_(o,t){o.uniform4uiv(this.addr,t)}function e_(o,t,e){const s=this.cache,i=t.length,n=xr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Ku,n[r])}function s_(o,t,e){const s=this.cache,i=t.length,n=xr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Qu,n[r])}function i_(o,t,e){const s=this.cache,i=t.length,n=xr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||td,n[r])}function n_(o,t,e){const s=this.cache,i=t.length,n=xr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ju,n[r])}function o_(o){switch(o){case 5126:return Og;case 35664:return zg;case 35665:return Hg;case 35666:return Vg;case 35674:return Wg;case 35675:return $g;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return jg;case 5125:return Kg;case 36294:return Jg;case 36295:return Qg;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return n_}}class r_{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}}class a_{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}}class l_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){const i=this.seq;for(let n=0,r=i.length;n!==r;++n){const a=i[n];a.setValue(t,e[a.id],s)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function $c(o,t){o.seq.push(t),o.map[t.id]=t}function c_(o,t,e){const s=o.name,i=s.length;for(oa.lastIndex=0;;){const n=oa.exec(s),r=oa.lastIndex;let a=n[1];const l=n[2]==="]",c=n[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){$c(e,c===void 0?new r_(a,o,t):new a_(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new l_(a),$c(e,u)),e=u}}}class sr{constructor(t,e){this.seq=[],this.map={};const s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<s;++i){const n=t.getActiveUniform(e,i),r=t.getUniformLocation(e,n.name);c_(n,r,this)}}setValue(t,e,s,i){const n=this.map[e];n!==void 0&&n.setValue(t,s,i)}setOptional(t,e,s){const i=e[s];i!==void 0&&this.setValue(t,s,i)}static upload(t,e,s,i){for(let n=0,r=e.length;n!==r;++n){const a=e[n],l=s[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const s=[];for(let i=0,n=t.length;i!==n;++i){const r=t[i];r.id in e&&s.push(r)}return s}}function Xc(o,t,e){const s=o.createShader(t);return o.shaderSource(s,e),o.compileShader(s),s}const h_=37297;let u_=0;function d_(o,t){const e=o.split(`
`),s=[],i=Math.max(t-6,0),n=Math.min(t+6,e.length);for(let r=i;r<n;r++){const a=r+1;s.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return s.join(`
`)}const qc=new Zt;function p_(o){ne._getMatrix(qc,ne.workingColorSpace,o);const t=`mat3( ${qc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(o)){case or:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Yc(o,t,e){const s=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(s&&i==="")return"";const n=/ERROR: 0:(\d+)/.exec(i);if(n){const r=parseInt(n[1]);return e.toUpperCase()+`

`+i+`

`+d_(o.getShaderSource(t),r)}else return i}function f_(o,t){const e=p_(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m_(o,t){let e;switch(t){case Od:e="Linear";break;case zd:e="Reinhard";break;case Hd:e="Cineon";break;case mu:e="ACESFilmic";break;case Wd:e="AgX";break;case $d:e="Neutral";break;case Vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Go=new N;function g_(){ne.getLuminanceCoefficients(Go);const o=Go.x.toFixed(4),t=Go.y.toFixed(4),e=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kn).join(`
`)}function v_(o){const t=[];for(const e in o){const s=o[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function M_(o,t){const e={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){const n=o.getActiveAttrib(t,i),r=n.name;let a=1;n.type===o.FLOAT_MAT2&&(a=2),n.type===o.FLOAT_MAT3&&(a=3),n.type===o.FLOAT_MAT4&&(a=4),e[r]={type:n.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function kn(o){return o!==""}function Zc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(o){return o.replace(x_,S_)}const y_=new Map;function S_(o,t){let e=Jt[t];if(e===void 0){const s=y_.get(t);if(s!==void 0)e=Jt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return ml(e)}const w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(o){return o.replace(w_,b_)}function b_(o,t,e,s){let i="";for(let n=parseInt(t);n<parseInt(e);n++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return i}function Jc(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function E_(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Is&&(t="SHADOWMAP_TYPE_VSM"),t}function T_(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case un:case dn:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A_(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case dn:t="ENVMAP_MODE_REFRACTION";break}return t}function R_(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case fu:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function C_(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:s,maxMip:e}}function P_(o,t,e,s){const i=o.getContext(),n=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=E_(e),c=T_(e),h=A_(e),u=R_(e),d=C_(e),p=__(e),m=v_(n),_=i.createProgram();let g,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kn).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kn).join(`
`),f.length>0&&(f+=`
`)):(g=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kn).join(`
`),f=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Js?"#define TONE_MAPPING":"",e.toneMapping!==Js?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Js?m_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),g_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kn).join(`
`)),r=ml(r),r=Zc(r,e),r=jc(r,e),a=ml(a),a=Zc(a,e),a=jc(a,e),r=Kc(r),a=Kc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=y+g+r,x=y+f+a,T=Xc(i,i.VERTEX_SHADER,M),E=Xc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(C){if(o.debug.checkShaderErrors){const G=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(T).trim(),O=i.getShaderInfoLog(E).trim();let H=!0,B=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,_,T,E);else{const $=Yc(i,T,"vertex"),F=Yc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+$+`
`+F)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||O==="")&&(B=!1);B&&(C.diagnostics={runnable:H,programLog:G,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:f}})}i.deleteShader(T),i.deleteShader(E),A=new sr(i,_),w=M_(i,_)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,h_)),S},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let D_=0;class G_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,s=t.fragmentShader,i=this._getShaderStage(e),n=this._getShaderStage(s),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){const e=this.shaderCache;let s=e.get(t);return s===void 0&&(s=new I_(t),e.set(t,s)),s}}class I_{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}}function L_(o,t,e,s,i,n,r){const a=new Gu,l=new G_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,C,G,k){const O=G.fog,H=k.geometry,B=w.isMeshStandardMaterial?G.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||B),F=$&&$.mapping===fr?$.image.height:null,Z=m[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,tt=j!==void 0?j.length:0;let ct=0;H.morphAttributes.position!==void 0&&(ct=1),H.morphAttributes.normal!==void 0&&(ct=2),H.morphAttributes.color!==void 0&&(ct=3);let Lt,K,at,Mt;if(Z){const ce=Ms[Z];Lt=ce.vertexShader,K=ce.fragmentShader}else Lt=w.vertexShader,K=w.fragmentShader,l.update(w),at=l.getVertexShaderID(w),Mt=l.getFragmentShaderID(w);const dt=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),At=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,it=!!w.map,J=!!w.matcap,rt=!!$,L=!!w.aoMap,It=!!w.lightMap,ut=!!w.bumpMap,Rt=!!w.normalMap,vt=!!w.displacementMap,zt=!!w.emissiveMap,St=!!w.metalnessMap,I=!!w.roughnessMap,R=w.anisotropy>0,X=w.clearcoat>0,nt=w.dispersion>0,ht=w.iridescence>0,ot=w.sheen>0,Ft=w.transmission>0,yt=R&&!!w.anisotropyMap,Pt=X&&!!w.clearcoatMap,te=X&&!!w.clearcoatNormalMap,_t=X&&!!w.clearcoatRoughnessMap,Nt=ht&&!!w.iridescenceMap,Wt=ht&&!!w.iridescenceThicknessMap,$t=ot&&!!w.sheenColorMap,Ut=ot&&!!w.sheenRoughnessMap,ee=!!w.specularMap,Kt=!!w.specularColorMap,fe=!!w.specularIntensityMap,z=Ft&&!!w.transmissionMap,wt=Ft&&!!w.thicknessMap,et=!!w.gradientMap,lt=!!w.alphaMap,Tt=w.alphaTest>0,Et=!!w.alphaHash,Yt=!!w.extensions;let ye=Js;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ye=o.toneMapping);const Be={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Lt,fragmentShader:K,defines:w.defines,customVertexShaderID:at,customFragmentShaderID:Mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:At,instancingColor:At&&k.instanceColor!==null,instancingMorph:At&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:mn,alphaToCoverage:!!w.alphaToCoverage,map:it,matcap:J,envMap:rt,envMapMode:rt&&$.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:It,bumpMap:ut,normalMap:Rt,displacementMap:d&&vt,emissiveMap:zt,normalMapObjectSpace:Rt&&w.normalMapType===Zd,normalMapTangentSpace:Rt&&w.normalMapType===Au,metalnessMap:St,roughnessMap:I,anisotropy:R,anisotropyMap:yt,clearcoat:X,clearcoatMap:Pt,clearcoatNormalMap:te,clearcoatRoughnessMap:_t,dispersion:nt,iridescence:ht,iridescenceMap:Nt,iridescenceThicknessMap:Wt,sheen:ot,sheenColorMap:$t,sheenRoughnessMap:Ut,specularMap:ee,specularColorMap:Kt,specularIntensityMap:fe,transmission:Ft,transmissionMap:z,thicknessMap:wt,gradientMap:et,opaque:w.transparent===!1&&w.blending===rn&&w.alphaToCoverage===!1,alphaMap:lt,alphaTest:Tt,alphaHash:Et,combine:w.combine,mapUv:it&&_(w.map.channel),aoMapUv:L&&_(w.aoMap.channel),lightMapUv:It&&_(w.lightMap.channel),bumpMapUv:ut&&_(w.bumpMap.channel),normalMapUv:Rt&&_(w.normalMap.channel),displacementMapUv:vt&&_(w.displacementMap.channel),emissiveMapUv:zt&&_(w.emissiveMap.channel),metalnessMapUv:St&&_(w.metalnessMap.channel),roughnessMapUv:I&&_(w.roughnessMap.channel),anisotropyMapUv:yt&&_(w.anisotropyMap.channel),clearcoatMapUv:Pt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(w.sheenRoughnessMap.channel),specularMapUv:ee&&_(w.specularMap.channel),specularColorMapUv:Kt&&_(w.specularColorMap.channel),specularIntensityMapUv:fe&&_(w.specularIntensityMap.channel),transmissionMapUv:z&&_(w.transmissionMap.channel),thicknessMapUv:wt&&_(w.thicknessMap.channel),alphaMapUv:lt&&_(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Rt||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(it||lt),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&C.length>0,shadowMapType:o.shadowMap.type,toneMapping:ye,decodeVideoTexture:it&&w.map.isVideoTexture===!0&&ne.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:zt&&w.emissiveMap.isVideoTexture===!0&&ne.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===as,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Yt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&w.extensions.multiDraw===!0||Ot)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function f(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)S.push(C),S.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(S,w),M(S,w),S.push(o.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const S=m[w.type];let C;if(S){const G=Ms[S];C=Tp.clone(G.uniforms)}else C=w.uniforms;return C}function T(w,S){let C;for(let G=0,k=h.length;G<k;G++){const O=h[G];if(O.cacheKey===S){C=O,++C.usedTimes;break}}return C===void 0&&(C=new P_(o,S,w,n),h.push(C)),C}function E(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function b(w){l.remove(w)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:A}}function N_(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function s(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function n(){o=new WeakMap}return{has:t,get:e,remove:s,update:i,dispose:n}}function U_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Qc(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function th(){const o=[];let t=0;const e=[],s=[],i=[];function n(){t=0,e.length=0,s.length=0,i.length=0}function r(u,d,p,m,_,g){let f=o[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},o[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=_,f.group=g),t++,f}function a(u,d,p,m,_,g){const f=r(u,d,p,m,_,g);p.transmission>0?s.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,m,_,g){const f=r(u,d,p,m,_,g);p.transmission>0?s.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||U_),s.length>1&&s.sort(d||Qc),i.length>1&&i.sort(d||Qc)}function h(){for(let u=t,d=o.length;u<d;u++){const p=o[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:s,transparent:i,init:n,push:a,unshift:l,finish:h,sort:c}}function k_(){let o=new WeakMap;function t(s,i){const n=o.get(s);let r;return n===void 0?(r=new th,o.set(s,[r])):i>=n.length?(r=new th,n.push(r)):r=n[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function B_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Gt};break;case"SpotLight":e={position:new N,direction:new N,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new N,halfWidth:new N,halfHeight:new N};break}return o[t.id]=e,e}}}function F_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let O_=0;function z_(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function H_(o){const t=new B_,e=F_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new N);const i=new N,n=new ge,r=new ge;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,y=0,M=0,x=0,T=0,E=0,b=0;c.sort(z_);for(let w=0,S=c.length;w<S;w++){const C=c[w],G=C.color,k=C.intensity,O=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=G.r*k,u+=G.g*k,d+=G.b*k;else if(C.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(C.sh.coefficients[B],k);b++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,F=e.get(C);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,s.directionalShadow[p]=F,s.directionalShadowMap[p]=H,s.directionalShadowMatrix[p]=C.shadow.matrix,y++}s.directional[p]=B,p++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(G).multiplyScalar(k),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,s.spot[_]=B;const $=C.shadow;if(C.map&&(s.spotLightMap[T]=C.map,T++,$.updateMatrices(C),C.castShadow&&E++),s.spotLightMatrix[_]=$.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,s.spotShadow[_]=F,s.spotShadowMap[_]=H,x++}_++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(G).multiplyScalar(k),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),s.rectArea[g]=B,g++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const $=C.shadow,F=e.get(C);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,s.pointShadow[m]=F,s.pointShadowMap[m]=H,s.pointShadowMatrix[m]=C.shadow.matrix,M++}s.point[m]=B,m++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(k),B.groundColor.copy(C.groundColor).multiplyScalar(k),s.hemi[f]=B,f++}}g>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=xt.LTC_FLOAT_1,s.rectAreaLTC2=xt.LTC_FLOAT_2):(s.rectAreaLTC1=xt.LTC_HALF_1,s.rectAreaLTC2=xt.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=u,s.ambient[2]=d;const A=s.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==f||A.numDirectionalShadows!==y||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==T||A.numLightProbes!==b)&&(s.directional.length=p,s.spot.length=_,s.rectArea.length=g,s.point.length=m,s.hemi.length=f,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=M,s.pointShadowMap.length=M,s.spotShadow.length=x,s.spotShadowMap.length=x,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=M,s.spotLightMatrix.length=x+T-E,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=E,s.numLightProbes=b,A.directionalLength=p,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=f,A.numDirectionalShadows=y,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=T,A.numLightProbes=b,s.version=O_++)}function l(c,h){let u=0,d=0,p=0,m=0,_=0;const g=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const M=c[f];if(M.isDirectionalLight){const x=s.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(M.isSpotLight){const x=s.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const x=s.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),r.identity(),n.copy(M.matrixWorld),n.premultiply(g),r.extractRotation(n),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const x=s.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const x=s.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:s}}function eh(o){const t=new H_(o),e=[],s=[];function i(h){c.camera=h,e.length=0,s.length=0}function n(h){e.push(h)}function r(h){s.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:n,pushShadow:r}}function V_(o){let t=new WeakMap;function e(i,n=0){const r=t.get(i);let a;return r===void 0?(a=new eh(o),t.set(i,[a])):n>=r.length?(a=new eh(o),r.push(a)):a=r[n],a}function s(){t=new WeakMap}return{get:e,dispose:s}}const W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`;function X_(o,t,e){let s=new Gl;const i=new mt,n=new mt,r=new we,a=new ff({depthPacking:Yd}),l=new mf,c={},h=e.maxTextureSize,u={[Qs]:Ze,[Ze]:Qs,[as]:as},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:W_,fragmentShader:$_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new Ue;m.setAttribute("position",new ys(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new D(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let f=this.type;this.render=function(E,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const w=o.getRenderTarget(),S=o.getActiveCubeFace(),C=o.getActiveMipmapLevel(),G=o.state;G.setBlending(Ks),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=f!==Is&&this.type===Is,O=f===Is&&this.type!==Is;for(let H=0,B=E.length;H<B;H++){const $=E[H],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const Z=F.getFrameExtents();if(i.multiply(Z),n.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(n.x=Math.floor(h/Z.x),i.x=n.x*Z.x,F.mapSize.x=n.x),i.y>h&&(n.y=Math.floor(h/Z.y),i.y=n.y*Z.y,F.mapSize.y=n.y)),F.map===null||k===!0||O===!0){const tt=this.type!==Is?{minFilter:es,magFilter:es}:{};F.map!==null&&F.map.dispose(),F.map=new wi(i.x,i.y,tt),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}o.setRenderTarget(F.map),o.clear();const j=F.getViewportCount();for(let tt=0;tt<j;tt++){const ct=F.getViewport(tt);r.set(n.x*ct.x,n.y*ct.y,n.x*ct.z,n.y*ct.w),G.viewport(r),F.updateMatrices($,tt),s=F.getFrustum(),x(b,A,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===Is&&y(F,A),F.needsUpdate=!1}f=this.type,g.needsUpdate=!1,o.setRenderTarget(w,S,C)};function y(E,b){const A=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new wi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,o.setRenderTarget(E.mapPass),o.clear(),o.renderBufferDirect(b,null,A,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,o.setRenderTarget(E.map),o.clear(),o.renderBufferDirect(b,null,A,p,_,null)}function M(E,b,A,w){let S=null;const C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=A.isPointLight===!0?l:a,o.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const G=S.uuid,k=b.uuid;let O=c[G];O===void 0&&(O={},c[G]=O);let H=O[k];H===void 0&&(H=S.clone(),O[k]=H,b.addEventListener("dispose",T)),S=H}if(S.visible=b.visible,S.wireframe=b.wireframe,w===Is?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:u[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=o.properties.get(S);G.light=A}return S}function x(E,b,A,w,S){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Is)&&(!E.frustumCulled||s.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const k=t.update(E),O=E.material;if(Array.isArray(O)){const H=k.groups;for(let B=0,$=H.length;B<$;B++){const F=H[B],Z=O[F.materialIndex];if(Z&&Z.visible){const j=M(E,Z,w,S);E.onBeforeShadow(o,E,b,A,k,j,F),o.renderBufferDirect(A,null,k,j,E,F),E.onAfterShadow(o,E,b,A,k,j,F)}}}else if(O.visible){const H=M(E,O,w,S);E.onBeforeShadow(o,E,b,A,k,H,null),o.renderBufferDirect(A,null,k,H,E,null),E.onAfterShadow(o,E,b,A,k,H,null)}}const G=E.children;for(let k=0,O=G.length;k<O;k++)x(G[k],b,A,w,S)}function T(E){E.target.removeEventListener("dispose",T);for(const A in c){const w=c[A],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const q_={[Ra]:Ca,[Pa]:Ia,[Da]:La,[hn]:Ga,[Ca]:Ra,[Ia]:Pa,[La]:Da,[Ga]:hn};function Y_(o,t){function e(){let z=!1;const wt=new we;let et=null;const lt=new we(0,0,0,0);return{setMask:function(Tt){et!==Tt&&!z&&(o.colorMask(Tt,Tt,Tt,Tt),et=Tt)},setLocked:function(Tt){z=Tt},setClear:function(Tt,Et,Yt,ye,Be){Be===!0&&(Tt*=ye,Et*=ye,Yt*=ye),wt.set(Tt,Et,Yt,ye),lt.equals(wt)===!1&&(o.clearColor(Tt,Et,Yt,ye),lt.copy(wt))},reset:function(){z=!1,et=null,lt.set(-1,0,0,0)}}}function s(){let z=!1,wt=!1,et=null,lt=null,Tt=null;return{setReversed:function(Et){if(wt!==Et){const Yt=t.get("EXT_clip_control");wt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const ye=Tt;Tt=null,this.setClear(ye)}wt=Et},getReversed:function(){return wt},setTest:function(Et){Et?dt(o.DEPTH_TEST):Ct(o.DEPTH_TEST)},setMask:function(Et){et!==Et&&!z&&(o.depthMask(Et),et=Et)},setFunc:function(Et){if(wt&&(Et=q_[Et]),lt!==Et){switch(Et){case Ra:o.depthFunc(o.NEVER);break;case Ca:o.depthFunc(o.ALWAYS);break;case Pa:o.depthFunc(o.LESS);break;case hn:o.depthFunc(o.LEQUAL);break;case Da:o.depthFunc(o.EQUAL);break;case Ga:o.depthFunc(o.GEQUAL);break;case Ia:o.depthFunc(o.GREATER);break;case La:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}lt=Et}},setLocked:function(Et){z=Et},setClear:function(Et){Tt!==Et&&(wt&&(Et=1-Et),o.clearDepth(Et),Tt=Et)},reset:function(){z=!1,et=null,lt=null,Tt=null,wt=!1}}}function i(){let z=!1,wt=null,et=null,lt=null,Tt=null,Et=null,Yt=null,ye=null,Be=null;return{setTest:function(ce){z||(ce?dt(o.STENCIL_TEST):Ct(o.STENCIL_TEST))},setMask:function(ce){wt!==ce&&!z&&(o.stencilMask(ce),wt=ce)},setFunc:function(ce,cs,Es){(et!==ce||lt!==cs||Tt!==Es)&&(o.stencilFunc(ce,cs,Es),et=ce,lt=cs,Tt=Es)},setOp:function(ce,cs,Es){(Et!==ce||Yt!==cs||ye!==Es)&&(o.stencilOp(ce,cs,Es),Et=ce,Yt=cs,ye=Es)},setLocked:function(ce){z=ce},setClear:function(ce){Be!==ce&&(o.clearStencil(ce),Be=ce)},reset:function(){z=!1,wt=null,et=null,lt=null,Tt=null,Et=null,Yt=null,ye=null,Be=null}}}const n=new e,r=new s,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,y=null,M=null,x=null,T=null,E=null,b=new Gt(0,0,0),A=0,w=!1,S=null,C=null,G=null,k=null,O=null;const H=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const F=o.getParameter(o.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=$>=2);let Z=null,j={};const tt=o.getParameter(o.SCISSOR_BOX),ct=o.getParameter(o.VIEWPORT),Lt=new we().fromArray(tt),K=new we().fromArray(ct);function at(z,wt,et,lt){const Tt=new Uint8Array(4),Et=o.createTexture();o.bindTexture(z,Et),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Yt=0;Yt<et;Yt++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,lt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(wt+Yt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return Et}const Mt={};Mt[o.TEXTURE_2D]=at(o.TEXTURE_2D,o.TEXTURE_2D,1),Mt[o.TEXTURE_CUBE_MAP]=at(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[o.TEXTURE_2D_ARRAY]=at(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Mt[o.TEXTURE_3D]=at(o.TEXTURE_3D,o.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),dt(o.DEPTH_TEST),r.setFunc(hn),ut(!1),Rt(Zl),dt(o.CULL_FACE),L(Ks);function dt(z){h[z]!==!0&&(o.enable(z),h[z]=!0)}function Ct(z){h[z]!==!1&&(o.disable(z),h[z]=!1)}function At(z,wt){return u[z]!==wt?(o.bindFramebuffer(z,wt),u[z]=wt,z===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=wt),z===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ot(z,wt){let et=p,lt=!1;if(z){et=d.get(wt),et===void 0&&(et=[],d.set(wt,et));const Tt=z.textures;if(et.length!==Tt.length||et[0]!==o.COLOR_ATTACHMENT0){for(let Et=0,Yt=Tt.length;Et<Yt;Et++)et[Et]=o.COLOR_ATTACHMENT0+Et;et.length=Tt.length,lt=!0}}else et[0]!==o.BACK&&(et[0]=o.BACK,lt=!0);lt&&o.drawBuffers(et)}function it(z){return m!==z?(o.useProgram(z),m=z,!0):!1}const J={[gi]:o.FUNC_ADD,[yd]:o.FUNC_SUBTRACT,[Sd]:o.FUNC_REVERSE_SUBTRACT};J[wd]=o.MIN,J[bd]=o.MAX;const rt={[Ed]:o.ZERO,[Td]:o.ONE,[Ad]:o.SRC_COLOR,[Ta]:o.SRC_ALPHA,[Id]:o.SRC_ALPHA_SATURATE,[Dd]:o.DST_COLOR,[Cd]:o.DST_ALPHA,[Rd]:o.ONE_MINUS_SRC_COLOR,[Aa]:o.ONE_MINUS_SRC_ALPHA,[Gd]:o.ONE_MINUS_DST_COLOR,[Pd]:o.ONE_MINUS_DST_ALPHA,[Ld]:o.CONSTANT_COLOR,[Nd]:o.ONE_MINUS_CONSTANT_COLOR,[Ud]:o.CONSTANT_ALPHA,[kd]:o.ONE_MINUS_CONSTANT_ALPHA};function L(z,wt,et,lt,Tt,Et,Yt,ye,Be,ce){if(z===Ks){_===!0&&(Ct(o.BLEND),_=!1);return}if(_===!1&&(dt(o.BLEND),_=!0),z!==xd){if(z!==g||ce!==w){if((f!==gi||x!==gi)&&(o.blendEquation(o.FUNC_ADD),f=gi,x=gi),ce)switch(z){case rn:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jl:o.blendFunc(o.ONE,o.ONE);break;case Kl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Jl:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case rn:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jl:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Kl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Jl:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,T=null,E=null,b.set(0,0,0),A=0,g=z,w=ce}return}Tt=Tt||wt,Et=Et||et,Yt=Yt||lt,(wt!==f||Tt!==x)&&(o.blendEquationSeparate(J[wt],J[Tt]),f=wt,x=Tt),(et!==y||lt!==M||Et!==T||Yt!==E)&&(o.blendFuncSeparate(rt[et],rt[lt],rt[Et],rt[Yt]),y=et,M=lt,T=Et,E=Yt),(ye.equals(b)===!1||Be!==A)&&(o.blendColor(ye.r,ye.g,ye.b,Be),b.copy(ye),A=Be),g=z,w=!1}function It(z,wt){z.side===as?Ct(o.CULL_FACE):dt(o.CULL_FACE);let et=z.side===Ze;wt&&(et=!et),ut(et),z.blending===rn&&z.transparent===!1?L(Ks):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),n.setMask(z.colorWrite);const lt=z.stencilWrite;a.setTest(lt),lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),zt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Ct(o.SAMPLE_ALPHA_TO_COVERAGE)}function ut(z){S!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),S=z)}function Rt(z){z!==vd?(dt(o.CULL_FACE),z!==C&&(z===Zl?o.cullFace(o.BACK):z===Md?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ct(o.CULL_FACE),C=z}function vt(z){z!==G&&(B&&o.lineWidth(z),G=z)}function zt(z,wt,et){z?(dt(o.POLYGON_OFFSET_FILL),(k!==wt||O!==et)&&(o.polygonOffset(wt,et),k=wt,O=et)):Ct(o.POLYGON_OFFSET_FILL)}function St(z){z?dt(o.SCISSOR_TEST):Ct(o.SCISSOR_TEST)}function I(z){z===void 0&&(z=o.TEXTURE0+H-1),Z!==z&&(o.activeTexture(z),Z=z)}function R(z,wt,et){et===void 0&&(Z===null?et=o.TEXTURE0+H-1:et=Z);let lt=j[et];lt===void 0&&(lt={type:void 0,texture:void 0},j[et]=lt),(lt.type!==z||lt.texture!==wt)&&(Z!==et&&(o.activeTexture(et),Z=et),o.bindTexture(z,wt||Mt[z]),lt.type=z,lt.texture=wt)}function X(){const z=j[Z];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{o.compressedTexImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{o.texSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{o.texSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{o.texStorage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{o.texStorage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{o.texImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Wt(){try{o.texImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(z){Lt.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),Lt.copy(z))}function Ut(z){K.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function ee(z,wt){let et=c.get(wt);et===void 0&&(et=new WeakMap,c.set(wt,et));let lt=et.get(z);lt===void 0&&(lt=o.getUniformBlockIndex(wt,z.name),et.set(z,lt))}function Kt(z,wt){const lt=c.get(wt).get(z);l.get(wt)!==lt&&(o.uniformBlockBinding(wt,lt,z.__bindingPointIndex),l.set(wt,lt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},Z=null,j={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,y=null,M=null,x=null,T=null,E=null,b=new Gt(0,0,0),A=0,w=!1,S=null,C=null,G=null,k=null,O=null,Lt.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),n.reset(),r.reset(),a.reset()}return{buffers:{color:n,depth:r,stencil:a},enable:dt,disable:Ct,bindFramebuffer:At,drawBuffers:Ot,useProgram:it,setBlending:L,setMaterial:It,setFlipSided:ut,setCullFace:Rt,setLineWidth:vt,setPolygonOffset:zt,setScissorTest:St,activeTexture:I,bindTexture:R,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:ht,texImage2D:Nt,texImage3D:Wt,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:te,texStorage3D:_t,texSubImage2D:ot,texSubImage3D:Ft,compressedTexSubImage2D:yt,compressedTexSubImage3D:Pt,scissor:$t,viewport:Ut,reset:fe}}function Z_(o,t,e,s,i,n,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,R){return p?new OffscreenCanvas(I,R):ar("canvas")}function _(I,R,X){let nt=1;const ht=St(I);if((ht.width>X||ht.height>X)&&(nt=X/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ot=Math.floor(nt*ht.width),Ft=Math.floor(nt*ht.height);u===void 0&&(u=m(ot,Ft));const yt=R?m(ot,Ft):u;return yt.width=ot,yt.height=Ft,yt.getContext("2d").drawImage(I,0,0,ot,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ot+"x"+Ft+")."),yt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function g(I){return I.generateMipmaps}function f(I){o.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function M(I,R,X,nt,ht=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=R;if(R===o.RED&&(X===o.FLOAT&&(ot=o.R32F),X===o.HALF_FLOAT&&(ot=o.R16F),X===o.UNSIGNED_BYTE&&(ot=o.R8)),R===o.RED_INTEGER&&(X===o.UNSIGNED_BYTE&&(ot=o.R8UI),X===o.UNSIGNED_SHORT&&(ot=o.R16UI),X===o.UNSIGNED_INT&&(ot=o.R32UI),X===o.BYTE&&(ot=o.R8I),X===o.SHORT&&(ot=o.R16I),X===o.INT&&(ot=o.R32I)),R===o.RG&&(X===o.FLOAT&&(ot=o.RG32F),X===o.HALF_FLOAT&&(ot=o.RG16F),X===o.UNSIGNED_BYTE&&(ot=o.RG8)),R===o.RG_INTEGER&&(X===o.UNSIGNED_BYTE&&(ot=o.RG8UI),X===o.UNSIGNED_SHORT&&(ot=o.RG16UI),X===o.UNSIGNED_INT&&(ot=o.RG32UI),X===o.BYTE&&(ot=o.RG8I),X===o.SHORT&&(ot=o.RG16I),X===o.INT&&(ot=o.RG32I)),R===o.RGB_INTEGER&&(X===o.UNSIGNED_BYTE&&(ot=o.RGB8UI),X===o.UNSIGNED_SHORT&&(ot=o.RGB16UI),X===o.UNSIGNED_INT&&(ot=o.RGB32UI),X===o.BYTE&&(ot=o.RGB8I),X===o.SHORT&&(ot=o.RGB16I),X===o.INT&&(ot=o.RGB32I)),R===o.RGBA_INTEGER&&(X===o.UNSIGNED_BYTE&&(ot=o.RGBA8UI),X===o.UNSIGNED_SHORT&&(ot=o.RGBA16UI),X===o.UNSIGNED_INT&&(ot=o.RGBA32UI),X===o.BYTE&&(ot=o.RGBA8I),X===o.SHORT&&(ot=o.RGBA16I),X===o.INT&&(ot=o.RGBA32I)),R===o.RGB&&X===o.UNSIGNED_INT_5_9_9_9_REV&&(ot=o.RGB9_E5),R===o.RGBA){const Ft=ht?or:ne.getTransfer(nt);X===o.FLOAT&&(ot=o.RGBA32F),X===o.HALF_FLOAT&&(ot=o.RGBA16F),X===o.UNSIGNED_BYTE&&(ot=Ft===ue?o.SRGB8_ALPHA8:o.RGBA8),X===o.UNSIGNED_SHORT_4_4_4_4&&(ot=o.RGBA4),X===o.UNSIGNED_SHORT_5_5_5_1&&(ot=o.RGB5_A1)}return(ot===o.R16F||ot===o.R32F||ot===o.RG16F||ot===o.RG32F||ot===o.RGBA16F||ot===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(I,R){let X;return I?R===null||R===Si||R===pn?X=o.DEPTH24_STENCIL8:R===Ls?X=o.DEPTH32F_STENCIL8:R===Wn&&(X=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Si||R===pn?X=o.DEPTH_COMPONENT24:R===Ls?X=o.DEPTH_COMPONENT32F:R===Wn&&(X=o.DEPTH_COMPONENT16),X}function T(I,R){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==es&&I.minFilter!==xs?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function E(I){const R=I.target;R.removeEventListener("dispose",E),A(R),R.isVideoTexture&&h.delete(R)}function b(I){const R=I.target;R.removeEventListener("dispose",b),S(R)}function A(I){const R=s.get(I);if(R.__webglInit===void 0)return;const X=I.source,nt=d.get(X);if(nt){const ht=nt[R.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&w(I),Object.keys(nt).length===0&&d.delete(X)}s.remove(I)}function w(I){const R=s.get(I);o.deleteTexture(R.__webglTexture);const X=I.source,nt=d.get(X);delete nt[R.__cacheKey],r.memory.textures--}function S(I){const R=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let ht=0;ht<R.__webglFramebuffer[nt].length;ht++)o.deleteFramebuffer(R.__webglFramebuffer[nt][ht]);else o.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)o.deleteFramebuffer(R.__webglFramebuffer[nt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=I.textures;for(let nt=0,ht=X.length;nt<ht;nt++){const ot=s.get(X[nt]);ot.__webglTexture&&(o.deleteTexture(ot.__webglTexture),r.memory.textures--),s.remove(X[nt])}s.remove(I)}let C=0;function G(){C=0}function k(){const I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function O(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function H(I,R){const X=s.get(I);if(I.isVideoTexture&&vt(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){const nt=I.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,I,R);return}}e.bindTexture(o.TEXTURE_2D,X.__webglTexture,o.TEXTURE0+R)}function B(I,R){const X=s.get(I);if(I.version>0&&X.__version!==I.version){K(X,I,R);return}e.bindTexture(o.TEXTURE_2D_ARRAY,X.__webglTexture,o.TEXTURE0+R)}function $(I,R){const X=s.get(I);if(I.version>0&&X.__version!==I.version){K(X,I,R);return}e.bindTexture(o.TEXTURE_3D,X.__webglTexture,o.TEXTURE0+R)}function F(I,R){const X=s.get(I);if(I.version>0&&X.__version!==I.version){at(X,I,R);return}e.bindTexture(o.TEXTURE_CUBE_MAP,X.__webglTexture,o.TEXTURE0+R)}const Z={[ka]:o.REPEAT,[Mi]:o.CLAMP_TO_EDGE,[Ba]:o.MIRRORED_REPEAT},j={[es]:o.NEAREST,[Xd]:o.NEAREST_MIPMAP_NEAREST,[io]:o.NEAREST_MIPMAP_LINEAR,[xs]:o.LINEAR,[Tr]:o.LINEAR_MIPMAP_NEAREST,[xi]:o.LINEAR_MIPMAP_LINEAR},tt={[jd]:o.NEVER,[sp]:o.ALWAYS,[Kd]:o.LESS,[Ru]:o.LEQUAL,[Jd]:o.EQUAL,[ep]:o.GEQUAL,[Qd]:o.GREATER,[tp]:o.NOTEQUAL};function ct(I,R){if(R.type===Ls&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===xs||R.magFilter===Tr||R.magFilter===io||R.magFilter===xi||R.minFilter===xs||R.minFilter===Tr||R.minFilter===io||R.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,Z[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,Z[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,Z[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,j[R.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,j[R.minFilter]),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===es||R.minFilter!==io&&R.minFilter!==xi||R.type===Ls&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Lt(I,R){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",E));const nt=R.source;let ht=d.get(nt);ht===void 0&&(ht={},d.set(nt,ht));const ot=O(R);if(ot!==I.__cacheKey){ht[ot]===void 0&&(ht[ot]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,X=!0),ht[ot].usedTimes++;const Ft=ht[I.__cacheKey];Ft!==void 0&&(ht[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(R)),I.__cacheKey=ot,I.__webglTexture=ht[ot].texture}return X}function K(I,R,X){let nt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=o.TEXTURE_3D);const ht=Lt(I,R),ot=R.source;e.bindTexture(nt,I.__webglTexture,o.TEXTURE0+X);const Ft=s.get(ot);if(ot.version!==Ft.__version||ht===!0){e.activeTexture(o.TEXTURE0+X);const yt=ne.getPrimaries(ne.workingColorSpace),Pt=R.colorSpace===js?null:ne.getPrimaries(R.colorSpace),te=R.colorSpace===js||yt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let _t=_(R.image,!1,i.maxTextureSize);_t=zt(R,_t);const Nt=n.convert(R.format,R.colorSpace),Wt=n.convert(R.type);let $t=M(R.internalFormat,Nt,Wt,R.colorSpace,R.isVideoTexture);ct(nt,R);let Ut;const ee=R.mipmaps,Kt=R.isVideoTexture!==!0,fe=Ft.__version===void 0||ht===!0,z=ot.dataReady,wt=T(R,_t);if(R.isDepthTexture)$t=x(R.format===fn,R.type),fe&&(Kt?e.texStorage2D(o.TEXTURE_2D,1,$t,_t.width,_t.height):e.texImage2D(o.TEXTURE_2D,0,$t,_t.width,_t.height,0,Nt,Wt,null));else if(R.isDataTexture)if(ee.length>0){Kt&&fe&&e.texStorage2D(o.TEXTURE_2D,wt,$t,ee[0].width,ee[0].height);for(let et=0,lt=ee.length;et<lt;et++)Ut=ee[et],Kt?z&&e.texSubImage2D(o.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Nt,Wt,Ut.data):e.texImage2D(o.TEXTURE_2D,et,$t,Ut.width,Ut.height,0,Nt,Wt,Ut.data);R.generateMipmaps=!1}else Kt?(fe&&e.texStorage2D(o.TEXTURE_2D,wt,$t,_t.width,_t.height),z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,_t.width,_t.height,Nt,Wt,_t.data)):e.texImage2D(o.TEXTURE_2D,0,$t,_t.width,_t.height,0,Nt,Wt,_t.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Kt&&fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,wt,$t,ee[0].width,ee[0].height,_t.depth);for(let et=0,lt=ee.length;et<lt;et++)if(Ut=ee[et],R.format!==fs)if(Nt!==null)if(Kt){if(z)if(R.layerUpdates.size>0){const Tt=Dc(Ut.width,Ut.height,R.format,R.type);for(const Et of R.layerUpdates){const Yt=Ut.data.subarray(Et*Tt/Ut.data.BYTES_PER_ELEMENT,(Et+1)*Tt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,et,0,0,Et,Ut.width,Ut.height,1,Nt,Yt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,_t.depth,Nt,Ut.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,et,$t,Ut.width,Ut.height,_t.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?z&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,_t.depth,Nt,Wt,Ut.data):e.texImage3D(o.TEXTURE_2D_ARRAY,et,$t,Ut.width,Ut.height,_t.depth,0,Nt,Wt,Ut.data)}else{Kt&&fe&&e.texStorage2D(o.TEXTURE_2D,wt,$t,ee[0].width,ee[0].height);for(let et=0,lt=ee.length;et<lt;et++)Ut=ee[et],R.format!==fs?Nt!==null?Kt?z&&e.compressedTexSubImage2D(o.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Nt,Ut.data):e.compressedTexImage2D(o.TEXTURE_2D,et,$t,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?z&&e.texSubImage2D(o.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Nt,Wt,Ut.data):e.texImage2D(o.TEXTURE_2D,et,$t,Ut.width,Ut.height,0,Nt,Wt,Ut.data)}else if(R.isDataArrayTexture)if(Kt){if(fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,wt,$t,_t.width,_t.height,_t.depth),z)if(R.layerUpdates.size>0){const et=Dc(_t.width,_t.height,R.format,R.type);for(const lt of R.layerUpdates){const Tt=_t.data.subarray(lt*et/_t.data.BYTES_PER_ELEMENT,(lt+1)*et/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,lt,_t.width,_t.height,1,Nt,Wt,Tt)}R.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Nt,Wt,_t.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,_t.width,_t.height,_t.depth,0,Nt,Wt,_t.data);else if(R.isData3DTexture)Kt?(fe&&e.texStorage3D(o.TEXTURE_3D,wt,$t,_t.width,_t.height,_t.depth),z&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Nt,Wt,_t.data)):e.texImage3D(o.TEXTURE_3D,0,$t,_t.width,_t.height,_t.depth,0,Nt,Wt,_t.data);else if(R.isFramebufferTexture){if(fe)if(Kt)e.texStorage2D(o.TEXTURE_2D,wt,$t,_t.width,_t.height);else{let et=_t.width,lt=_t.height;for(let Tt=0;Tt<wt;Tt++)e.texImage2D(o.TEXTURE_2D,Tt,$t,et,lt,0,Nt,Wt,null),et>>=1,lt>>=1}}else if(ee.length>0){if(Kt&&fe){const et=St(ee[0]);e.texStorage2D(o.TEXTURE_2D,wt,$t,et.width,et.height)}for(let et=0,lt=ee.length;et<lt;et++)Ut=ee[et],Kt?z&&e.texSubImage2D(o.TEXTURE_2D,et,0,0,Nt,Wt,Ut):e.texImage2D(o.TEXTURE_2D,et,$t,Nt,Wt,Ut);R.generateMipmaps=!1}else if(Kt){if(fe){const et=St(_t);e.texStorage2D(o.TEXTURE_2D,wt,$t,et.width,et.height)}z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,Wt,_t)}else e.texImage2D(o.TEXTURE_2D,0,$t,Nt,Wt,_t);g(R)&&f(nt),Ft.__version=ot.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function at(I,R,X){if(R.image.length!==6)return;const nt=Lt(I,R),ht=R.source;e.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+X);const ot=s.get(ht);if(ht.version!==ot.__version||nt===!0){e.activeTexture(o.TEXTURE0+X);const Ft=ne.getPrimaries(ne.workingColorSpace),yt=R.colorSpace===js?null:ne.getPrimaries(R.colorSpace),Pt=R.colorSpace===js||Ft===yt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const te=R.isCompressedTexture||R.image[0].isCompressedTexture,_t=R.image[0]&&R.image[0].isDataTexture,Nt=[];for(let lt=0;lt<6;lt++)!te&&!_t?Nt[lt]=_(R.image[lt],!0,i.maxCubemapSize):Nt[lt]=_t?R.image[lt].image:R.image[lt],Nt[lt]=zt(R,Nt[lt]);const Wt=Nt[0],$t=n.convert(R.format,R.colorSpace),Ut=n.convert(R.type),ee=M(R.internalFormat,$t,Ut,R.colorSpace),Kt=R.isVideoTexture!==!0,fe=ot.__version===void 0||nt===!0,z=ht.dataReady;let wt=T(R,Wt);ct(o.TEXTURE_CUBE_MAP,R);let et;if(te){Kt&&fe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,wt,ee,Wt.width,Wt.height);for(let lt=0;lt<6;lt++){et=Nt[lt].mipmaps;for(let Tt=0;Tt<et.length;Tt++){const Et=et[Tt];R.format!==fs?$t!==null?Kt?z&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Et.width,Et.height,$t,Et.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,ee,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Et.width,Et.height,$t,Ut,Et.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,ee,Et.width,Et.height,0,$t,Ut,Et.data)}}}else{if(et=R.mipmaps,Kt&&fe){et.length>0&&wt++;const lt=St(Nt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,wt,ee,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(_t){Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt[lt].width,Nt[lt].height,$t,Ut,Nt[lt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,Nt[lt].width,Nt[lt].height,0,$t,Ut,Nt[lt].data);for(let Tt=0;Tt<et.length;Tt++){const Yt=et[Tt].image[lt].image;Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,Yt.width,Yt.height,$t,Ut,Yt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,ee,Yt.width,Yt.height,0,$t,Ut,Yt.data)}}else{Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,$t,Ut,Nt[lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,$t,Ut,Nt[lt]);for(let Tt=0;Tt<et.length;Tt++){const Et=et[Tt];Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,$t,Ut,Et.image[lt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,ee,$t,Ut,Et.image[lt])}}}g(R)&&f(o.TEXTURE_CUBE_MAP),ot.__version=ht.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Mt(I,R,X,nt,ht,ot){const Ft=n.convert(X.format,X.colorSpace),yt=n.convert(X.type),Pt=M(X.internalFormat,Ft,yt,X.colorSpace),te=s.get(R),_t=s.get(X);if(_t.__renderTarget=R,!te.__hasExternalTextures){const Nt=Math.max(1,R.width>>ot),Wt=Math.max(1,R.height>>ot);ht===o.TEXTURE_3D||ht===o.TEXTURE_2D_ARRAY?e.texImage3D(ht,ot,Pt,Nt,Wt,R.depth,0,Ft,yt,null):e.texImage2D(ht,ot,Pt,Nt,Wt,0,Ft,yt,null)}e.bindFramebuffer(o.FRAMEBUFFER,I),Rt(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,nt,ht,_t.__webglTexture,0,ut(R)):(ht===o.TEXTURE_2D||ht>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,nt,ht,_t.__webglTexture,ot),e.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(I,R,X){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer){const nt=R.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,ot=x(R.stencilBuffer,ht),Ft=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=ut(R);Rt(R)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,yt,ot,R.width,R.height):X?o.renderbufferStorageMultisample(o.RENDERBUFFER,yt,ot,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,ot,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ft,o.RENDERBUFFER,I)}else{const nt=R.textures;for(let ht=0;ht<nt.length;ht++){const ot=nt[ht],Ft=n.convert(ot.format,ot.colorSpace),yt=n.convert(ot.type),Pt=M(ot.internalFormat,Ft,yt,ot.colorSpace),te=ut(R);X&&Rt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Pt,R.width,R.height):Rt(R)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,te,Pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=s.get(R.depthTexture);nt.__renderTarget=R,(!nt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);const ht=nt.__webglTexture,ot=ut(R);if(R.depthTexture.format===an)Rt(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ht,0,ot):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ht,0);else if(R.depthTexture.format===fn)Rt(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ht,0,ot):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function At(I){const R=s.get(I),X=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const nt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){const ht=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),R.__depthDisposeCallback=ht}R.__boundDepthTexture=nt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ct(R.__webglFramebuffer,I)}else if(X){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=o.createRenderbuffer(),dt(R.__webglDepthbuffer[nt],I,!1);else{const ht=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ot=R.__webglDepthbuffer[nt];o.bindRenderbuffer(o.RENDERBUFFER,ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,ht,o.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),dt(R.__webglDepthbuffer,I,!1);else{const nt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,nt,o.RENDERBUFFER,ht)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(I,R,X){const nt=s.get(I);R!==void 0&&Mt(nt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),X!==void 0&&At(I)}function it(I){const R=I.texture,X=s.get(I),nt=s.get(R);I.addEventListener("dispose",b);const ht=I.textures,ot=I.isWebGLCubeRenderTarget===!0,Ft=ht.length>1;if(Ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=o.createTexture()),nt.__version=R.version,r.memory.textures++),ot){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)X.__webglFramebuffer[yt][Pt]=o.createFramebuffer()}else X.__webglFramebuffer[yt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<R.mipmaps.length;yt++)X.__webglFramebuffer[yt]=o.createFramebuffer()}else X.__webglFramebuffer=o.createFramebuffer();if(Ft)for(let yt=0,Pt=ht.length;yt<Pt;yt++){const te=s.get(ht[yt]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),r.memory.textures++)}if(I.samples>0&&Rt(I)===!1){X.__webglMultisampledFramebuffer=o.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<ht.length;yt++){const Pt=ht[yt];X.__webglColorRenderbuffer[yt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);const te=n.convert(Pt.format,Pt.colorSpace),_t=n.convert(Pt.type),Nt=M(Pt.internalFormat,te,_t,Pt.colorSpace,I.isXRRenderTarget===!0),Wt=ut(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Nt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+yt,o.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ot){e.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture),ct(o.TEXTURE_CUBE_MAP,R);for(let yt=0;yt<6;yt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Mt(X.__webglFramebuffer[yt][Pt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt);else Mt(X.__webglFramebuffer[yt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(R)&&f(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let yt=0,Pt=ht.length;yt<Pt;yt++){const te=ht[yt],_t=s.get(te);e.bindTexture(o.TEXTURE_2D,_t.__webglTexture),ct(o.TEXTURE_2D,te),Mt(X.__webglFramebuffer,I,te,o.COLOR_ATTACHMENT0+yt,o.TEXTURE_2D,0),g(te)&&f(o.TEXTURE_2D)}e.unbindTexture()}else{let yt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),ct(yt,R),R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Mt(X.__webglFramebuffer[Pt],I,R,o.COLOR_ATTACHMENT0,yt,Pt);else Mt(X.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,yt,0);g(R)&&f(yt),e.unbindTexture()}I.depthBuffer&&At(I)}function J(I){const R=I.textures;for(let X=0,nt=R.length;X<nt;X++){const ht=R[X];if(g(ht)){const ot=y(I),Ft=s.get(ht).__webglTexture;e.bindTexture(ot,Ft),f(ot),e.unbindTexture()}}}const rt=[],L=[];function It(I){if(I.samples>0){if(Rt(I)===!1){const R=I.textures,X=I.width,nt=I.height;let ht=o.COLOR_BUFFER_BIT;const ot=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ft=s.get(I),yt=R.length>1;if(yt)for(let Pt=0;Pt<R.length;Pt++)e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=o.STENCIL_BUFFER_BIT)),yt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Pt]);const te=s.get(R[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,te,0)}o.blitFramebuffer(0,0,X,nt,0,0,X,nt,ht,o.NEAREST),l===!0&&(rt.length=0,L.length=0,rt.push(o.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(rt.push(ot),L.push(ot),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,L)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),yt)for(let Pt=0;Pt<R.length;Pt++){e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Pt]);const te=s.get(R[Pt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,te,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const R=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function ut(I){return Math.min(i.maxSamples,I.samples)}function Rt(I){const R=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function vt(I){const R=r.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function zt(I,R){const X=I.colorSpace,nt=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==mn&&X!==js&&(ne.getTransfer(X)===ue?(nt!==fs||ht!==ks)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function St(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=Ot,this.setupRenderTarget=it,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Rt}function j_(o,t){function e(s,i=js){let n;const r=ne.getTransfer(i);if(s===ks)return o.UNSIGNED_BYTE;if(s===El)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Tl)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Mu)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===_u)return o.BYTE;if(s===vu)return o.SHORT;if(s===Wn)return o.UNSIGNED_SHORT;if(s===bl)return o.INT;if(s===Si)return o.UNSIGNED_INT;if(s===Ls)return o.FLOAT;if(s===jn)return o.HALF_FLOAT;if(s===xu)return o.ALPHA;if(s===yu)return o.RGB;if(s===fs)return o.RGBA;if(s===Su)return o.LUMINANCE;if(s===wu)return o.LUMINANCE_ALPHA;if(s===an)return o.DEPTH_COMPONENT;if(s===fn)return o.DEPTH_STENCIL;if(s===bu)return o.RED;if(s===Al)return o.RED_INTEGER;if(s===Eu)return o.RG;if(s===Rl)return o.RG_INTEGER;if(s===Cl)return o.RGBA_INTEGER;if(s===Ko||s===Jo||s===Qo||s===tr)if(r===ue)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(s===Ko)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Jo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Qo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===tr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(s===Ko)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Jo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Qo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===tr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Fa||s===Oa||s===za||s===Ha)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(s===Fa)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Oa)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===za)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ha)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Va||s===Wa||s===$a)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(s===Va||s===Wa)return r===ue?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(s===$a)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Xa||s===qa||s===Ya||s===Za||s===ja||s===Ka||s===Ja||s===Qa||s===tl||s===el||s===sl||s===il||s===nl||s===ol)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(s===Xa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===qa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ya)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Za)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ja)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ka)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ja)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Qa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===tl)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===el)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===sl)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===il)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===nl)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ol)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===er||s===rl||s===al)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(s===er)return r===ue?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===rl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===al)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Tu||s===ll||s===cl||s===hl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(s===er)return n.COMPRESSED_RED_RGTC1_EXT;if(s===ll)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===cl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===hl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pn?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:e}}const K_={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let i=null,n=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,s),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(n=e.getPose(t.gripSpace,s),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,s),i===null&&n!==null&&(i=n),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const s=new st;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}}const J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`;class tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,s){if(this.texture===null){const i=new Le,n=t.properties.get(i);n.__webglTexture=e.texture,(e.depthNear!==s.depthNear||e.depthFar!==s.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,s=new ei({vertexShader:J_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new he(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ev extends Ti{constructor(t,e){super();const s=this;let i=null,n=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null;const _=new tv,g=e.getContextAttributes();let f=null,y=null;const M=[],x=[],T=new mt;let E=null;const b=new rs;b.viewport=new we;const A=new rs;A.viewport=new we;const w=[b,A],S=new xf;let C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let at=M[K];return at===void 0&&(at=new ra,M[K]=at),at.getTargetRaySpace()},this.getControllerGrip=function(K){let at=M[K];return at===void 0&&(at=new ra,M[K]=at),at.getGripSpace()},this.getHand=function(K){let at=M[K];return at===void 0&&(at=new ra,M[K]=at),at.getHandSpace()};function k(K){const at=x.indexOf(K.inputSource);if(at===-1)return;const Mt=M[at];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||r),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",H);for(let K=0;K<M.length;K++){const at=x[K];at!==null&&(x[K]=null,M[K].disconnect(at))}C=null,G=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,i=null,y=null,Lt.stop(),s.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){n=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Mt=null,dt=null,Ct=null;g.depth&&(Ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=g.stencil?fn:an,dt=g.stencil?pn:Si);const At={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:n};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(At),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new wi(d.textureWidth,d.textureHeight,{format:fs,type:ks,depthTexture:new Ou(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:n};p=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new wi(p.framebufferWidth,p.framebufferHeight,{format:fs,type:ks,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Lt.setContext(i),Lt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(K){for(let at=0;at<K.removed.length;at++){const Mt=K.removed[at],dt=x.indexOf(Mt);dt>=0&&(x[dt]=null,M[dt].disconnect(Mt))}for(let at=0;at<K.added.length;at++){const Mt=K.added[at];let dt=x.indexOf(Mt);if(dt===-1){for(let At=0;At<M.length;At++)if(At>=x.length){x.push(Mt),dt=At;break}else if(x[At]===null){x[At]=Mt,dt=At;break}if(dt===-1)break}const Ct=M[dt];Ct&&Ct.connect(Mt)}}const B=new N,$=new N;function F(K,at,Mt){B.setFromMatrixPosition(at.matrixWorld),$.setFromMatrixPosition(Mt.matrixWorld);const dt=B.distanceTo($),Ct=at.projectionMatrix.elements,At=Mt.projectionMatrix.elements,Ot=Ct[14]/(Ct[10]-1),it=Ct[14]/(Ct[10]+1),J=(Ct[9]+1)/Ct[5],rt=(Ct[9]-1)/Ct[5],L=(Ct[8]-1)/Ct[0],It=(At[8]+1)/At[0],ut=Ot*L,Rt=Ot*It,vt=dt/(-L+It),zt=vt*-L;if(at.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(zt),K.translateZ(vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ct[10]===-1)K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const St=Ot+vt,I=it+vt,R=ut-zt,X=Rt+(dt-zt),nt=J*it/I*St,ht=rt*it/I*St;K.projectionMatrix.makePerspective(R,X,nt,ht,St,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Z(K,at){at===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(at.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let at=K.near,Mt=K.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),S.near=A.near=b.near=at,S.far=A.far=b.far=Mt,(C!==S.near||G!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,G=S.far),b.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,S.layers.mask=b.layers.mask|A.layers.mask;const dt=K.parent,Ct=S.cameras;Z(S,dt);for(let At=0;At<Ct.length;At++)Z(Ct[At],dt);Ct.length===2?F(S,b,A):S.projectionMatrix.copy(b.projectionMatrix),j(K,S,dt)};function j(K,at,Mt){Mt===null?K.matrix.copy(at.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(at.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ul*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let tt=null;function ct(K,at){if(h=at.getViewerPose(c||r),m=at,h!==null){const Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let dt=!1;Mt.length!==S.cameras.length&&(S.cameras.length=0,dt=!0);for(let At=0;At<Mt.length;At++){const Ot=Mt[At];let it=null;if(p!==null)it=p.getViewport(Ot);else{const rt=u.getViewSubImage(d,Ot);it=rt.viewport,At===0&&(t.setRenderTargetTextures(y,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(y))}let J=w[At];J===void 0&&(J=new rs,J.layers.enable(At),J.viewport=new we,w[At]=J),J.matrix.fromArray(Ot.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ot.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(it.x,it.y,it.width,it.height),At===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),dt===!0&&S.cameras.push(J)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const At=u.getDepthInformation(Mt[0]);At&&At.isValid&&At.texture&&_.init(t,At,i.renderState)}}for(let Mt=0;Mt<M.length;Mt++){const dt=x[Mt],Ct=M[Mt];dt!==null&&Ct!==void 0&&Ct.update(dt,at,c||r)}tt&&tt(K,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),m=null}const Lt=new ju;Lt.setAnimationLoop(ct),this.setAnimationLoop=function(K){tt=K},this.dispose=function(){}}}const hi=new ws,sv=new ge;function iv(o,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function s(g,f){f.color.getRGB(g.fogColor.value,Uu(o)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,y,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(g,f):f.isMeshToonMaterial?(n(g,f),u(g,f)):f.isMeshPhongMaterial?(n(g,f),h(g,f)):f.isMeshStandardMaterial?(n(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(n(g,f),m(g,f)):f.isMeshDepthMaterial?n(g,f):f.isMeshDistanceMaterial?(n(g,f),_(g,f)):f.isMeshNormalMaterial?n(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,y,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ze&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ze&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const y=t.get(f),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),g.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(hi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function nv(o,t,e,s){let i={},n={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const x=M.program;s.uniformBlockBinding(y,x)}function c(y,M){let x=i[y.id];x===void 0&&(m(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));const T=M.program;s.updateUBOMapping(y,T);const E=t.render.frame;n[y.id]!==E&&(d(y),n[y.id]=E)}function h(y){const M=u();y.__bindingPointIndex=M;const x=o.createBuffer(),T=y.__size,E=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,x),o.bufferData(o.UNIFORM_BUFFER,T,E),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,M,x),x}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=i[y.id],x=y.uniforms,T=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let E=0,b=x.length;E<b;E++){const A=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,S=A.length;w<S;w++){const C=A[w];if(p(C,E,w,T)===!0){const G=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let H=0;H<k.length;H++){const B=k[H],$=_(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,G+O,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,G,C.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function p(y,M,x,T){const E=y.value,b=M+"_"+x;if(T[b]===void 0)return typeof E=="number"||typeof E=="boolean"?T[b]=E:T[b]=E.clone(),!0;{const A=T[b];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return T[b]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(y){const M=y.uniforms;let x=0;const T=16;for(let b=0,A=M.length;b<A;b++){const w=Array.isArray(M[b])?M[b]:[M[b]];for(let S=0,C=w.length;S<C;S++){const G=w[S],k=Array.isArray(G.value)?G.value:[G.value];for(let O=0,H=k.length;O<H;O++){const B=k[O],$=_(B),F=x%T,Z=F%$.boundary,j=F+Z;x+=Z,j!==0&&T-j<$.storage&&(x+=T-j),G.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=$.storage}}}const E=x%T;return E>0&&(x+=T-E),y.__size=x,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),o.deleteBuffer(i[M.id]),delete i[M.id],delete n[M.id]}function f(){for(const y in i)o.deleteBuffer(i[y]);r=[],i={},n={}}return{bind:l,update:c,dispose:f}}class ov{constructor(t={}){const{canvas:e=op(),context:s=null,depth:i=!0,stencil:n=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=r;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,f=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ts,this.toneMapping=Js,this.toneMappingExposure=1;const x=this;let T=!1,E=0,b=0,A=null,w=-1,S=null;const C=new we,G=new we;let k=null;const O=new Gt(0);let H=0,B=e.width,$=e.height,F=1,Z=null,j=null;const tt=new we(0,0,B,$),ct=new we(0,0,B,$);let Lt=!1;const K=new Gl;let at=!1,Mt=!1;this.transmissionResolutionScale=1;const dt=new ge,Ct=new ge,At=new N,Ot=new we,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function rt(){return A===null?F:1}let L=s;function It(P,V){return e.getContext(P,V)}try{const P={alpha:!0,depth:i,stencil:n,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),L===null){const V="webgl2";if(L=It(V,P),L===null)throw It(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ut,Rt,vt,zt,St,I,R,X,nt,ht,ot,Ft,yt,Pt,te,_t,Nt,Wt,$t,Ut,ee,Kt,fe,z;function wt(){ut=new fg(L),ut.init(),Kt=new j_(L,ut),Rt=new lg(L,ut,t,Kt),vt=new Y_(L,ut),Rt.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),zt=new _g(L),St=new N_,I=new Z_(L,ut,vt,St,Rt,Kt,zt),R=new hg(x),X=new pg(x),nt=new bf(L),fe=new rg(L,nt),ht=new mg(L,nt,zt,fe),ot=new Mg(L,ht,nt,zt),$t=new vg(L,Rt,I),_t=new cg(St),Ft=new L_(x,R,X,ut,Rt,fe,_t),yt=new iv(x,St),Pt=new k_,te=new V_(ut),Wt=new og(x,R,X,vt,ot,p,l),Nt=new X_(x,ot,Rt),z=new nv(L,zt,Rt,vt),Ut=new ag(L,ut,zt),ee=new gg(L,ut,zt),zt.programs=Ft.programs,x.capabilities=Rt,x.extensions=ut,x.properties=St,x.renderLists=Pt,x.shadowMap=Nt,x.state=vt,x.info=zt}wt();const et=new ev(x,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const P=ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(B,$,!1))},this.getSize=function(P){return P.set(B,$)},this.setSize=function(P,V,q=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,$=V,e.width=Math.floor(P*F),e.height=Math.floor(V*F),q===!0&&(e.style.width=P+"px",e.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(B*F,$*F).floor()},this.setDrawingBufferSize=function(P,V,q){B=P,$=V,F=q,e.width=Math.floor(P*q),e.height=Math.floor(V*q),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(tt)},this.setViewport=function(P,V,q,Y){P.isVector4?tt.set(P.x,P.y,P.z,P.w):tt.set(P,V,q,Y),vt.viewport(C.copy(tt).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(ct)},this.setScissor=function(P,V,q,Y){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,V,q,Y),vt.scissor(G.copy(ct).multiplyScalar(F).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(P){vt.setScissorTest(Lt=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){j=P},this.getClearColor=function(P){return P.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(P=!0,V=!0,q=!0){let Y=0;if(P){let W=!1;if(A!==null){const ft=A.texture.format;W=ft===Cl||ft===Rl||ft===Al}if(W){const ft=A.texture.type,bt=ft===ks||ft===Si||ft===Wn||ft===pn||ft===El||ft===Tl,Dt=Wt.getClearColor(),kt=Wt.getClearAlpha(),Xt=Dt.r,qt=Dt.g,Ht=Dt.b;bt?(m[0]=Xt,m[1]=qt,m[2]=Ht,m[3]=kt,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Xt,_[1]=qt,_[2]=Ht,_[3]=kt,L.clearBufferiv(L.COLOR,0,_))}else Y|=L.COLOR_BUFFER_BIT}V&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Wt.dispose(),Pt.dispose(),te.dispose(),St.dispose(),R.dispose(),X.dispose(),ot.dispose(),fe.dispose(),z.dispose(),Ft.dispose(),et.dispose(),et.removeEventListener("sessionstart",Hl),et.removeEventListener("sessionend",Vl),ii.stop()};function lt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=zt.autoReset,V=Nt.enabled,q=Nt.autoUpdate,Y=Nt.needsUpdate,W=Nt.type;wt(),zt.autoReset=P,Nt.enabled=V,Nt.autoUpdate=q,Nt.needsUpdate=Y,Nt.type=W}function Et(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Yt(P){const V=P.target;V.removeEventListener("dispose",Yt),ye(V)}function ye(P){Be(P),St.remove(P)}function Be(P){const V=St.get(P).programs;V!==void 0&&(V.forEach(function(q){Ft.releaseProgram(q)}),P.isShaderMaterial&&Ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,q,Y,W,ft){V===null&&(V=it);const bt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=hd(P,V,q,Y,W);vt.setMaterial(Y,bt);let kt=q.index,Xt=1;if(Y.wireframe===!0){if(kt=ht.getWireframeAttribute(q),kt===void 0)return;Xt=2}const qt=q.drawRange,Ht=q.attributes.position;let se=qt.start*Xt,ae=(qt.start+qt.count)*Xt;ft!==null&&(se=Math.max(se,ft.start*Xt),ae=Math.min(ae,(ft.start+ft.count)*Xt)),kt!==null?(se=Math.max(se,0),ae=Math.min(ae,kt.count)):Ht!=null&&(se=Math.max(se,0),ae=Math.min(ae,Ht.count));const Te=ae-se;if(Te<0||Te===1/0)return;fe.setup(W,Y,Dt,q,kt);let Se,ie=Ut;if(kt!==null&&(Se=nt.get(kt),ie=ee,ie.setIndex(Se)),W.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*rt()),ie.setMode(L.LINES)):ie.setMode(L.TRIANGLES);else if(W.isLine){let Vt=Y.linewidth;Vt===void 0&&(Vt=1),vt.setLineWidth(Vt*rt()),W.isLineSegments?ie.setMode(L.LINES):W.isLineLoop?ie.setMode(L.LINE_LOOP):ie.setMode(L.LINE_STRIP)}else W.isPoints?ie.setMode(L.POINTS):W.isSprite&&ie.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ie.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ie.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Vt=W._multiDrawStarts,ke=W._multiDrawCounts,le=W._multiDrawCount,hs=kt?nt.get(kt).bytesPerElement:1,Ai=St.get(Y).currentProgram.getUniforms();for(let je=0;je<le;je++)Ai.setValue(L,"_gl_DrawID",je),ie.render(Vt[je]/hs,ke[je])}else if(W.isInstancedMesh)ie.renderInstances(se,Te,W.count);else if(q.isInstancedBufferGeometry){const Vt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ke=Math.min(q.instanceCount,Vt);ie.renderInstances(se,Te,ke)}else ie.render(se,Te)};function ce(P,V,q){P.transparent===!0&&P.side===as&&P.forceSinglePass===!1?(P.side=Ze,P.needsUpdate=!0,so(P,V,q),P.side=Qs,P.needsUpdate=!0,so(P,V,q),P.side=as):so(P,V,q)}this.compile=function(P,V,q=null){q===null&&(q=P),f=te.get(q),f.init(V),M.push(f),q.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),P!==q&&P.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();const Y=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ft=W.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const Dt=ft[bt];ce(Dt,q,W),Y.add(Dt)}else ce(ft,q,W),Y.add(ft)}),M.pop(),f=null,Y},this.compileAsync=function(P,V,q=null){const Y=this.compile(P,V,q);return new Promise(W=>{function ft(){if(Y.forEach(function(bt){St.get(bt).currentProgram.isReady()&&Y.delete(bt)}),Y.size===0){W(P);return}setTimeout(ft,10)}ut.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let cs=null;function Es(P){cs&&cs(P)}function Hl(){ii.stop()}function Vl(){ii.start()}const ii=new ju;ii.setAnimationLoop(Es),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(P){cs=P,et.setAnimationLoop(P),P===null?ii.stop():ii.start()},et.addEventListener("sessionstart",Hl),et.addEventListener("sessionend",Vl),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(V),V=et.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,V,A),f=te.get(P,M.length),f.init(V),M.push(f),Ct.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(Ct),Mt=this.localClippingEnabled,at=_t.init(this.clippingPlanes,Mt),g=Pt.get(P,y.length),g.init(),y.push(g),et.enabled===!0&&et.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&br(ft,V,-1/0,x.sortObjects)}br(P,V,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Z,j),J=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,J&&Wt.addToRenderList(g,P),this.info.render.frame++,at===!0&&_t.beginShadows();const q=f.state.shadowsArray;Nt.render(q,P,V),at===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,W=g.transmissive;if(f.setupLights(),V.isArrayCamera){const ft=V.cameras;if(W.length>0)for(let bt=0,Dt=ft.length;bt<Dt;bt++){const kt=ft[bt];$l(Y,W,P,kt)}J&&Wt.render(P);for(let bt=0,Dt=ft.length;bt<Dt;bt++){const kt=ft[bt];Wl(g,P,kt,kt.viewport)}}else W.length>0&&$l(Y,W,P,V),J&&Wt.render(P),Wl(g,P,V);A!==null&&b===0&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(x,P,V),fe.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],at===!0&&_t.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function br(P,V,q,Y){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){Y&&Ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ct);const bt=ot.update(P),Dt=P.material;Dt.visible&&g.push(P,bt,Dt,q,Ot.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){const bt=ot.update(P),Dt=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ot.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(P.matrixWorld).applyMatrix4(Ct)),Array.isArray(Dt)){const kt=bt.groups;for(let Xt=0,qt=kt.length;Xt<qt;Xt++){const Ht=kt[Xt],se=Dt[Ht.materialIndex];se&&se.visible&&g.push(P,bt,se,q,Ot.z,Ht)}}else Dt.visible&&g.push(P,bt,Dt,q,Ot.z,null)}}const ft=P.children;for(let bt=0,Dt=ft.length;bt<Dt;bt++)br(ft[bt],V,q,Y)}function Wl(P,V,q,Y){const W=P.opaque,ft=P.transmissive,bt=P.transparent;f.setupLightsView(q),at===!0&&_t.setGlobalState(x.clippingPlanes,q),Y&&vt.viewport(C.copy(Y)),W.length>0&&eo(W,V,q),ft.length>0&&eo(ft,V,q),bt.length>0&&eo(bt,V,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function $l(P,V,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new wi(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?jn:ks,minFilter:xi,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ft=f.state.transmissionRenderTarget[Y.id],bt=Y.viewport||C;ft.setSize(bt.z*x.transmissionResolutionScale,bt.w*x.transmissionResolutionScale);const Dt=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(O),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),J&&Wt.render(q);const kt=x.toneMapping;x.toneMapping=Js;const Xt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),at===!0&&_t.setGlobalState(x.clippingPlanes,Y),eo(P,q,Y),I.updateMultisampleRenderTarget(ft),I.updateRenderTargetMipmap(ft),ut.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ht=0,se=V.length;Ht<se;Ht++){const ae=V[Ht],Te=ae.object,Se=ae.geometry,ie=ae.material,Vt=ae.group;if(ie.side===as&&Te.layers.test(Y.layers)){const ke=ie.side;ie.side=Ze,ie.needsUpdate=!0,Xl(Te,q,Y,Se,ie,Vt),ie.side=ke,ie.needsUpdate=!0,qt=!0}}qt===!0&&(I.updateMultisampleRenderTarget(ft),I.updateRenderTargetMipmap(ft))}x.setRenderTarget(Dt),x.setClearColor(O,H),Xt!==void 0&&(Y.viewport=Xt),x.toneMapping=kt}function eo(P,V,q){const Y=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ft=P.length;W<ft;W++){const bt=P[W],Dt=bt.object,kt=bt.geometry,Xt=Y===null?bt.material:Y,qt=bt.group;Dt.layers.test(q.layers)&&Xl(Dt,V,q,kt,Xt,qt)}}function Xl(P,V,q,Y,W,ft){P.onBeforeRender(x,V,q,Y,W,ft),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(x,V,q,Y,P,ft),W.transparent===!0&&W.side===as&&W.forceSinglePass===!1?(W.side=Ze,W.needsUpdate=!0,x.renderBufferDirect(q,V,Y,W,P,ft),W.side=Qs,W.needsUpdate=!0,x.renderBufferDirect(q,V,Y,W,P,ft),W.side=as):x.renderBufferDirect(q,V,Y,W,P,ft),P.onAfterRender(x,V,q,Y,W,ft)}function so(P,V,q){V.isScene!==!0&&(V=it);const Y=St.get(P),W=f.state.lights,ft=f.state.shadowsArray,bt=W.state.version,Dt=Ft.getParameters(P,W.state,ft,V,q),kt=Ft.getProgramCacheKey(Dt);let Xt=Y.programs;Y.environment=P.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(P.isMeshStandardMaterial?X:R).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",Yt),Xt=new Map,Y.programs=Xt);let qt=Xt.get(kt);if(qt!==void 0){if(Y.currentProgram===qt&&Y.lightsStateVersion===bt)return Yl(P,Dt),qt}else Dt.uniforms=Ft.getUniforms(P),P.onBeforeCompile(Dt,x),qt=Ft.acquireProgram(Dt,kt),Xt.set(kt,qt),Y.uniforms=Dt.uniforms;const Ht=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=_t.uniform),Yl(P,Dt),Y.needsLights=dd(P),Y.lightsStateVersion=bt,Y.needsLights&&(Ht.ambientLightColor.value=W.state.ambient,Ht.lightProbe.value=W.state.probe,Ht.directionalLights.value=W.state.directional,Ht.directionalLightShadows.value=W.state.directionalShadow,Ht.spotLights.value=W.state.spot,Ht.spotLightShadows.value=W.state.spotShadow,Ht.rectAreaLights.value=W.state.rectArea,Ht.ltc_1.value=W.state.rectAreaLTC1,Ht.ltc_2.value=W.state.rectAreaLTC2,Ht.pointLights.value=W.state.point,Ht.pointLightShadows.value=W.state.pointShadow,Ht.hemisphereLights.value=W.state.hemi,Ht.directionalShadowMap.value=W.state.directionalShadowMap,Ht.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ht.spotShadowMap.value=W.state.spotShadowMap,Ht.spotLightMatrix.value=W.state.spotLightMatrix,Ht.spotLightMap.value=W.state.spotLightMap,Ht.pointShadowMap.value=W.state.pointShadowMap,Ht.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=qt,Y.uniformsList=null,qt}function ql(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=sr.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Yl(P,V){const q=St.get(P);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function hd(P,V,q,Y,W){V.isScene!==!0&&(V=it),I.resetTextureUnits();const ft=V.fog,bt=Y.isMeshStandardMaterial?V.environment:null,Dt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:mn,kt=(Y.isMeshStandardMaterial?X:R).get(Y.envMap||bt),Xt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,ae=!!q.morphAttributes.color;let Te=Js;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Te=x.toneMapping);const Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ie=Se!==void 0?Se.length:0,Vt=St.get(Y),ke=f.state.lights;if(at===!0&&(Mt===!0||P!==S)){const ze=P===S&&Y.id===w;_t.setState(Y,P,ze)}let le=!1;Y.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ke.state.version||Vt.outputColorSpace!==Dt||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==kt||Y.fog===!0&&Vt.fog!==ft||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==_t.numPlanes||Vt.numIntersection!==_t.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==qt||Vt.morphTargets!==Ht||Vt.morphNormals!==se||Vt.morphColors!==ae||Vt.toneMapping!==Te||Vt.morphTargetsCount!==ie)&&(le=!0):(le=!0,Vt.__version=Y.version);let hs=Vt.currentProgram;le===!0&&(hs=so(Y,V,W));let Ai=!1,je=!1,Sn=!1;const me=hs.getUniforms(),ss=Vt.uniforms;if(vt.useProgram(hs.program)&&(Ai=!0,je=!0,Sn=!0),Y.id!==w&&(w=Y.id,je=!0),Ai||S!==P){vt.buffers.depth.getReversed()?(dt.copy(P.projectionMatrix),ap(dt),lp(dt),me.setValue(L,"projectionMatrix",dt)):me.setValue(L,"projectionMatrix",P.projectionMatrix),me.setValue(L,"viewMatrix",P.matrixWorldInverse);const We=me.map.cameraPosition;We!==void 0&&We.setValue(L,At.setFromMatrixPosition(P.matrixWorld)),Rt.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&me.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,je=!0,Sn=!0)}if(W.isSkinnedMesh){me.setOptional(L,W,"bindMatrix"),me.setOptional(L,W,"bindMatrixInverse");const ze=W.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),me.setValue(L,"boneTexture",ze.boneTexture,I))}W.isBatchedMesh&&(me.setOptional(L,W,"batchingTexture"),me.setValue(L,"batchingTexture",W._matricesTexture,I),me.setOptional(L,W,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",W._indirectTexture,I),me.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",W._colorsTexture,I));const is=q.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&$t.update(W,q,hs),(je||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,me.setValue(L,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ss.envMap.value=kt,ss.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(ss.envMapIntensity.value=V.environmentIntensity),je&&(me.setValue(L,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&ud(ss,Sn),ft&&Y.fog===!0&&yt.refreshFogUniforms(ss,ft),yt.refreshMaterialUniforms(ss,Y,F,$,f.state.transmissionRenderTarget[P.id]),sr.upload(L,ql(Vt),ss,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sr.upload(L,ql(Vt),ss,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&me.setValue(L,"center",W.center),me.setValue(L,"modelViewMatrix",W.modelViewMatrix),me.setValue(L,"normalMatrix",W.normalMatrix),me.setValue(L,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const ze=Y.uniformsGroups;for(let We=0,Er=ze.length;We<Er;We++){const ni=ze[We];z.update(ni,hs),z.bind(ni,hs)}}return hs}function ud(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function dd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,V,q){St.get(P.texture).__webglTexture=V,St.get(P.depthTexture).__webglTexture=q;const Y=St.get(P);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){const q=St.get(P);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const pd=L.createFramebuffer();this.setRenderTarget=function(P,V=0,q=0){A=P,E=V,b=q;let Y=!0,W=null,ft=!1,bt=!1;if(P){const kt=St.get(P);if(kt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(kt.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(kt.__hasExternalTextures)I.rebindTextures(P,St.get(P.texture).__webglTexture,St.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ht=P.depthTexture;if(kt.__boundDepthTexture!==Ht){if(Ht!==null&&St.has(Ht)&&(P.width!==Ht.image.width||P.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const Xt=P.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const qt=St.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?W=qt[V][q]:W=qt[V],ft=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?W=St.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[q]:W=qt,C.copy(P.viewport),G.copy(P.scissor),k=P.scissorTest}else C.copy(tt).multiplyScalar(F).floor(),G.copy(ct).multiplyScalar(F).floor(),k=Lt;if(q!==0&&(W=pd),vt.bindFramebuffer(L.FRAMEBUFFER,W)&&Y&&vt.drawBuffers(P,W),vt.viewport(C),vt.scissor(G),vt.setScissorTest(k),ft){const kt=St.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,kt.__webglTexture,q)}else if(bt){const kt=St.get(P.texture),Xt=V;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.__webglTexture,q,Xt)}else if(P!==null&&q!==0){const kt=St.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(P,V,q,Y,W,ft,bt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Dt=Dt[bt]),Dt){vt.bindFramebuffer(L.FRAMEBUFFER,Dt);try{const kt=P.texture,Xt=kt.format,qt=kt.type;if(!Rt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-Y&&q>=0&&q<=P.height-W&&L.readPixels(V,q,Y,W,Kt.convert(Xt),Kt.convert(qt),ft)}finally{const kt=A!==null?St.get(A).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(P,V,q,Y,W,ft,bt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=St.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Dt=Dt[bt]),Dt){const kt=P.texture,Xt=kt.format,qt=kt.type;if(!Rt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-Y&&q>=0&&q<=P.height-W){vt.bindFramebuffer(L.FRAMEBUFFER,Dt);const Ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(V,q,Y,W,Kt.convert(Xt),Kt.convert(qt),0);const se=A!==null?St.get(A).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,se);const ae=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rp(L,ae,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(Ht),L.deleteSync(ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,q=0){P.isTexture!==!0&&(Qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);const Y=Math.pow(2,-q),W=Math.floor(P.image.width*Y),ft=Math.floor(P.image.height*Y),bt=V!==null?V.x:0,Dt=V!==null?V.y:0;I.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,bt,Dt,W,ft),vt.unbindTexture()};const fd=L.createFramebuffer(),md=L.createFramebuffer();this.copyTextureToTexture=function(P,V,q=null,Y=null,W=0,ft=null){P.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1],V=arguments[2],ft=arguments[3]||0,q=null),ft===null&&(W!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=W,W=0):ft=0);let bt,Dt,kt,Xt,qt,Ht,se,ae,Te;const Se=P.isCompressedTexture?P.mipmaps[ft]:P.image;if(q!==null)bt=q.max.x-q.min.x,Dt=q.max.y-q.min.y,kt=q.isBox3?q.max.z-q.min.z:1,Xt=q.min.x,qt=q.min.y,Ht=q.isBox3?q.min.z:0;else{const is=Math.pow(2,-W);bt=Math.floor(Se.width*is),Dt=Math.floor(Se.height*is),P.isDataArrayTexture?kt=Se.depth:P.isData3DTexture?kt=Math.floor(Se.depth*is):kt=1,Xt=0,qt=0,Ht=0}Y!==null?(se=Y.x,ae=Y.y,Te=Y.z):(se=0,ae=0,Te=0);const ie=Kt.convert(V.format),Vt=Kt.convert(V.type);let ke;V.isData3DTexture?(I.setTexture3D(V,0),ke=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),ke=L.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),ke=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);const le=L.getParameter(L.UNPACK_ROW_LENGTH),hs=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ai=L.getParameter(L.UNPACK_SKIP_PIXELS),je=L.getParameter(L.UNPACK_SKIP_ROWS),Sn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht);const me=P.isDataArrayTexture||P.isData3DTexture,ss=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const is=St.get(P),ze=St.get(V),We=St.get(is.__renderTarget),Er=St.get(ze.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,We.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let ni=0;ni<kt;ni++)me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(P).__webglTexture,W,Ht+ni),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(V).__webglTexture,ft,Te+ni)),L.blitFramebuffer(Xt,qt,bt,Dt,se,ae,bt,Dt,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||St.has(P)){const is=St.get(P),ze=St.get(V);vt.bindFramebuffer(L.READ_FRAMEBUFFER,fd),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,md);for(let We=0;We<kt;We++)me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,is.__webglTexture,W,Ht+We):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,is.__webglTexture,W),ss?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,ft,Te+We):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,ft),W!==0?L.blitFramebuffer(Xt,qt,bt,Dt,se,ae,bt,Dt,L.COLOR_BUFFER_BIT,L.NEAREST):ss?L.copyTexSubImage3D(ke,ft,se,ae,Te+We,Xt,qt,bt,Dt):L.copyTexSubImage2D(ke,ft,se,ae,Xt,qt,bt,Dt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ss?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(ke,ft,se,ae,Te,bt,Dt,kt,ie,Vt,Se.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(ke,ft,se,ae,Te,bt,Dt,kt,ie,Se.data):L.texSubImage3D(ke,ft,se,ae,Te,bt,Dt,kt,ie,Vt,Se):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ft,se,ae,bt,Dt,ie,Vt,Se.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ft,se,ae,Se.width,Se.height,ie,Se.data):L.texSubImage2D(L.TEXTURE_2D,ft,se,ae,bt,Dt,ie,Vt,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,le),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hs),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ai),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sn),ft===0&&V.generateMipmaps&&L.generateMipmap(ke),vt.unbindTexture()},this.copyTextureToTexture3D=function(P,V,q=null,Y=null,W=0){return P.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,P=arguments[2],V=arguments[3],W=arguments[4]||0),Qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,q,Y,W)},this.initRenderTarget=function(P){St.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){E=0,b=0,A=null,vt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}function Ie(o,t,e){return Math.max(t,Math.min(e,o))}function Bt(o,t,e){return o+(t-o)*e}function Me(o){const t=Ie(o,0,1);return 1-Math.pow(1-t,3)}function to(o){const t=Ie(o,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function xe(o,t={}){const e=t.backgroundHex??725536;o.background=new Gt(e),t.fogHex!==void 0&&(o.fog=new Dl(t.fogHex,t.fogNear??22,t.fogFar??75));const s=new st;s.name="studio-lighting-rig";const i=new Mf(13358561,.42);s.add(i);const n=new gf(14870768,1976635,.72);n.position.set(0,18,0),s.add(n);const r=t.keyPosition??[10,18,12],a=new Pc(16775149,t.keyIntensity??1.45);a.position.set(r[0],r[1],r[2]),a.castShadow=!0;const l=t.shadowExtent??12;a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=1,a.shadow.camera.far=65,a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.bias=-5e-4,s.add(a);const c=new Pc(3718648,.55);return c.position.set(-r[0]*.9,r[1]*.55,-r[2]*.9),s.add(c),o.add(s),s}function Q(o,t,e,s,i=3){const r=Math.min(o,t,e)*.45,a=Ie(s,Math.min(.001,r),r),l=1e-5*4,c=Math.max(l,o-a*2),h=Math.max(l,t-a*2),u=Math.max(l,e-a*2),d=new $n;d.absarc(1e-5,1e-5,1e-5,-Math.PI/2,-Math.PI,!0),d.absarc(1e-5,h,1e-5,Math.PI,Math.PI/2,!0),d.absarc(c,h,1e-5,Math.PI/2,0,!0),d.absarc(c,1e-5,1e-5,0,-Math.PI/2,!0);const p=new vn(d,{depth:u,bevelEnabled:!0,bevelSegments:i,steps:1,bevelSize:a,bevelThickness:a,curveSegments:i});return p.center(),p.computeVertexNormals(),p}const rv=new N(0,1,0),Io=new N,sh=new N,ih=new ti;function pr(o,t,e,s){Io.subVectors(e,t);const i=Io.length();if(i<1e-6){o.visible=!1;return}o.visible=!0,sh.addVectors(t,e).multiplyScalar(.5),o.position.copy(sh),Io.normalize(),ih.setFromUnitVectors(rv,Io),o.quaternion.copy(ih),o.scale.set(s,i,s)}function gt(o){o.traverse(t=>{var i,n,r;const e=t;e.geometry&&!((i=e.geometry.userData)!=null&&i.shared)&&e.geometry.dispose();const s=e.material;if(Array.isArray(s))for(const a of s)(n=a.userData)!=null&&n.shared||nh(a);else s&&!((r=s.userData)!=null&&r.shared)&&nh(s)})}function nh(o){const t=o;for(const e of Object.values(t))e instanceof Le&&e.dispose();o.dispose()}const ed=new Map;function Ee(o,t){ed.set(o,t)}function av(o){const t=ed.get(o);return t?t():new lv}class lv{constructor(){v(this,"root",new st);v(this,"mesh",null)}init(t,e){xe(t);const s=new Mr(1.4,1),i=new U({color:3718648,roughness:.3,metalness:.45,wireframe:!0});this.mesh=new D(s,i),this.root.add(this.mesh),t.add(this.root)}applySnapshot(t,e){}update(t){this.mesh&&(this.mesh.rotation.y+=t*.65,this.mesh.rotation.x+=t*.25)}dispose(){gt(this.root),this.root.clear(),this.mesh=null}getCameraPreset(){return{position:[0,2.2,5.2],target:[0,0,0]}}}function Hi(o,t){return`${o},${t}`}function oh(o){const t=o.walls.map(([s,i])=>`${s},${i}`).join(";"),e=o.targets.map(([s,i])=>`${s},${i}`).join(";");return`${o.rows}x${o.cols}|w:${t}|t:${e}`}function cv(o){switch(o==null?void 0:o.toUpperCase()){case"R":return Math.PI*.5;case"L":return-Math.PI*.5;case"U":return Math.PI;case"D":return 0;default:return null}}class hv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"targetRings",[]);v(this,"targetMats",[]);v(this,"boxVisuals",[]);v(this,"playerGroup",new st);v(this,"rows",0);v(this,"cols",0);v(this,"boardSignature","");v(this,"wallSet",new Set);v(this,"targetSet",new Set);v(this,"playerFrom",new N);v(this,"playerTo",new N);v(this,"playerYaw",0);v(this,"playerTargetYaw",0);v(this,"bumpOffset",new N);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"isBlockedBump",!1);v(this,"isSolved",!1);v(this,"isDeadlock",!1);v(this,"clockSec",0);v(this,"boxGeom",null);v(this,"crateBraceGeom",null);v(this,"sharedBoxWood",new Gt(14251782));v(this,"sharedBoxGoal",new Gt(1096065));v(this,"sharedBraceWood",new Gt(7877903));v(this,"sharedBraceGoal",new Gt(16498468))}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[9,16,11],shadowExtent:12}),t.add(this.root),this.root.add(this.staticGroup),this.boxGeom=Q(.78,.78,.78,.06,3),this.boxGeom.userData.shared=!0,this.crateBraceGeom=new jt(.82,.11,.82),this.crateBraceGeom.userData.shared=!0,this.buildPlayerMesh(),this.root.add(this.playerGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(4,e.rows||7),i=Math.max(4,e.cols||7),n=Math.max(s,i);return{position:[0,n*1.15,n*.95],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}gridToWorld(t,e){const s=e-(this.cols-1)/2,i=t-(this.rows-1)/2;return[s,i]}buildPlayerMesh(){this.playerGroup.clear();const t=new U({color:3718648,roughness:.35,metalness:.15}),e=new D(new re(.24,.3,.48,20),t);e.position.y=.28,e.castShadow=!0,e.receiveShadow=!0,this.playerGroup.add(e);const s=new U({color:16708551,roughness:.4}),i=new D(new Re(.18,20,16),s);i.position.y=.64,i.castShadow=!0,this.playerGroup.add(i);const n=new U({color:16096779,roughness:.25,metalness:.3}),r=new D(new Re(.205,20,12,0,Math.PI*2,0,Math.PI*.55),n);r.position.y=.66,r.castShadow=!0,this.playerGroup.add(r);const a=new D(new jt(.22,.05,.16),n);a.position.set(0,.65,.17),this.playerGroup.add(a)}computeInteriorFloor(t){const e=new Set,s=[[1,0],[-1,0],[0,1],[0,-1]],i=[],n=[t.player,...t.boxes,...t.targets];for(const[r,a]of n){const l=Hi(r,a);!this.wallSet.has(l)&&!e.has(l)&&(e.add(l),i.push([r,a]))}for(;i.length>0;){const r=i.shift();for(const[a,l]of s){const c=r[0]+a,h=r[1]+l;if(c<0||c>=t.rows||h<0||h>=t.cols)continue;const u=Hi(c,h);!this.wallSet.has(u)&&!e.has(u)&&(e.add(u),i.push([c,h]))}}return e}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),this.targetRings=[],this.targetMats=[];for(const y of this.boxVisuals)this.root.remove(y.group),gt(y.group);this.boxVisuals=[];const e=t.state;this.rows=e.rows,this.cols=e.cols,this.boardSignature=oh(e),this.wallSet=new Set(e.walls.map(([y,M])=>Hi(y,M))),this.targetSet=new Set(e.targets.map(([y,M])=>Hi(y,M)));const s=this.computeInteriorFloor(e),i=Q(this.cols+.6,.36,this.rows+.6,.12,2),n=new U({color:988970,roughness:.85,metalness:.1}),r=new D(i,n);r.position.y=-.22,r.receiveShadow=!0,this.staticGroup.add(r);const a=Q(.94,.1,.94,.04,2),l=new U({color:1976635,roughness:.78}),c=new U({color:2503753,roughness:.78}),h=Q(.94,.88,.94,.06,2),u=Q(.86,.14,.86,.04,2),d=new U({color:4674921,roughness:.72,metalness:.08}),p=new U({color:6583435,roughness:.62,metalness:.12});for(let y=0;y<this.rows;y++)for(let M=0;M<this.cols;M++){const x=Hi(y,M),[T,E]=this.gridToWorld(y,M);if(this.wallSet.has(x)){const b=new D(h,d);b.position.set(T,.44,E),b.castShadow=!0,b.receiveShadow=!0,this.staticGroup.add(b);const A=new D(u,p);A.position.set(T,.92,E),A.castShadow=!0,A.receiveShadow=!0,this.staticGroup.add(A)}else if(s.has(x)){const b=new D(a,(y+M)%2===0?l:c);b.position.set(T,-.04,E),b.receiveShadow=!0,this.staticGroup.add(b)}}const m=new re(.32,.36,.04,24),_=new de(.34,.035,10,28);for(const[y,M]of e.targets){const[x,T]=this.gridToWorld(y,M),E=new U({color:366185,emissive:1096065,emissiveIntensity:.55,roughness:.3}),b=new D(m,E);b.position.set(x,.02,T),b.receiveShadow=!0,this.staticGroup.add(b);const A=new U({color:3462041,emissive:3462041,emissiveIntensity:.85,roughness:.2}),w=new D(_,A);w.rotation.x=Math.PI/2,w.position.set(x,.045,T),this.staticGroup.add(w),this.targetRings.push(w),this.targetMats.push(A)}for(const[y,M]of e.boxes)this.createBoxVisual(y,M);const[g,f]=this.gridToWorld(e.player[0],e.player[1]);this.playerFrom.set(g,0,f),this.playerTo.set(g,0,f),this.playerGroup.position.set(g,0,f)}createBoxVisual(t,e){const s=new st,i=new U({color:this.sharedBoxWood.clone(),roughness:.55,metalness:.08}),n=new U({color:this.sharedBraceWood.clone(),roughness:.65,metalness:.12}),r=new D(this.boxGeom,i);r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new D(this.crateBraceGeom,n);a.position.y=.28,s.add(a);const l=new D(this.crateBraceGeom,n);l.position.y=-.28,s.add(l);const[c,h]=this.gridToWorld(t,e);s.position.set(c,.4,h),this.root.add(s);const u={group:s,bodyMat:i,trimMat:n,fromX:c,fromZ:h,toX:c,toZ:h,row:t,col:e};return this.boxVisuals.push(u),u}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.isSolved=!!i.solved,this.isDeadlock=!!i.deadlock;const a=oh(s)!==this.boardSignature||s.boxes.length!==this.boxVisuals.length||n.type==="reset";a&&this.rebuildBoard(t);const[l,c]=this.gridToWorld(s.player[0],s.player[1]);if(n.type==="step"&&n.player_from&&e>0){const[g,f]=this.gridToWorld(n.player_from[0],n.player_from[1]);this.playerFrom.set(g,0,f)}else a||e<=0?this.playerFrom.set(l,0,c):this.playerFrom.copy(this.playerGroup.position);this.playerTo.set(l,0,c),this.isBlockedBump=!!n.blocked,this.bumpOffset.set(0,0,0);const h=cv(n.direction);h!==null&&(this.playerTargetYaw=h,this.isBlockedBump&&this.bumpOffset.set(Math.sin(h)*.22,0,Math.cos(h)*.22));const u=s.boxes,d=new Set(u.map((g,f)=>f)),p=new Set(this.boxVisuals.map((g,f)=>f));if(n.type==="step"&&n.pushed&&n.box_from&&n.box_to){const[g,f]=n.box_from,[y,M]=n.box_to,x=this.boxVisuals.findIndex(E=>E.row===g&&E.col===f),T=u.findIndex(([E,b])=>E===y&&b===M);if(x>=0&&T>=0){const E=this.boxVisuals[x],[b,A]=this.gridToWorld(g,f),[w,S]=this.gridToWorld(y,M);E.fromX=b,E.fromZ=A,E.toX=w,E.toZ=S,E.row=y,E.col=M,p.delete(x),d.delete(T)}}for(const g of Array.from(p)){const f=this.boxVisuals[g];for(const y of Array.from(d)){const[M,x]=u[y];if(f.row===M&&f.col===x){const[T,E]=this.gridToWorld(M,x);f.fromX=f.group.position.x,f.fromZ=f.group.position.z,f.toX=T,f.toZ=E,p.delete(g),d.delete(y);break}}}const m=Array.from(p),_=Array.from(d);m.forEach((g,f)=>{const y=_[f];if(y===void 0)return;const M=this.boxVisuals[g],[x,T]=u[y],[E,b]=this.gridToWorld(x,T);M.fromX=M.group.position.x,M.fromZ=M.group.position.z,M.toX=E,M.toZ=b,M.row=x,M.col=T}),this.animElapsed=0,this.animDuration=Math.max(0,e/1e3),this.animDuration===0&&this.syncTransforms(1)}syncTransforms(t){const e=Me(t);if(this.isBlockedBump&&t<1){const s=Math.sin(t*Math.PI);this.playerGroup.position.set(this.playerTo.x+this.bumpOffset.x*s,0,this.playerTo.z+this.bumpOffset.z*s)}else this.playerGroup.position.set(Bt(this.playerFrom.x,this.playerTo.x,e),0,Bt(this.playerFrom.z,this.playerTo.z,e));for(const s of this.boxVisuals)s.group.position.x=Bt(s.fromX,s.toX,e),s.group.position.z=Bt(s.fromZ,s.toZ,e),this.targetSet.has(Hi(s.row,s.col))?(s.bodyMat.color.copy(this.sharedBoxGoal),s.bodyMat.emissive.setHex(1096065),s.bodyMat.emissiveIntensity=this.isSolved?.55:.35,s.trimMat.color.copy(this.sharedBraceGoal),s.trimMat.emissive.setHex(16096779),s.trimMat.emissiveIntensity=.25):(s.bodyMat.color.copy(this.sharedBoxWood),s.bodyMat.emissive.setHex(0),s.bodyMat.emissiveIntensity=0,s.trimMat.color.copy(this.sharedBraceWood),s.trimMat.emissive.setHex(0),s.trimMat.emissiveIntensity=0)}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const i=this.animElapsed/this.animDuration;this.syncTransforms(i)}else this.animDuration>0&&(this.syncTransforms(1),this.animDuration=0);let e=this.playerTargetYaw-this.playerYaw;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;this.playerYaw+=e*Math.min(1,t*14),this.playerGroup.rotation.y=this.playerYaw,this.isSolved?this.playerGroup.position.y=Math.abs(Math.sin(this.clockSec*5))*.16:this.playerGroup.position.y=0;const s=.65+.35*Math.sin(this.clockSec*3.2);for(let i=0;i<this.targetMats.length;i++)this.targetMats[i].emissiveIntensity=this.isDeadlock?.2:s,this.targetMats[i].emissive.setHex(this.isDeadlock?15680580:3462041)}dispose(){var t,e;gt(this.root),this.root.clear(),(t=this.boxGeom)==null||t.dispose(),(e=this.crateBraceGeom)==null||e.dispose(),this.boxGeom=null,this.crateBraceGeom=null,this.boxVisuals=[],this.targetRings=[],this.targetMats=[]}}Ee("sokoban",()=>new hv);const rh=["U","R","F","D","L","B"],aa={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},uv={U:[0,0,-1],R:[0,1,0],F:[0,1,0],D:[0,0,1],L:[0,1,0],B:[0,1,0]},dv={U:[1,0,0],R:[0,0,-1],F:[1,0,0],D:[1,0,0],L:[0,0,1],B:[-1,0,0]},ah={U:16317180,R:15680580,F:2278750,D:16436245,L:16347926,B:3900150},pv={x:new N(1,0,0),y:new N(0,1,0),z:new N(0,0,1)};class fv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"pivotGroup",new st);v(this,"cubies",[]);v(this,"size",0);v(this,"cubieGeom",null);v(this,"stickerGeom",null);v(this,"bodyMat",null);v(this,"activeAxis",null);v(this,"startAngle",0);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"solved",!1);v(this,"clockSec",0)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[7,11,9],shadowExtent:7}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.pivotGroup),this.bodyMat=new U({color:1120295,roughness:.32,metalness:.25}),this.bodyMat.userData.shared=!0,this.rebuildCubies(e),this.applySnapshot(e,0)}getCameraPreset(t){const i=(t.state.size||3)===2?5.2:6.8;return{position:[i*.72,i*.58,i*.85],target:[0,0,0],fov:42,maxPolarAngle:Math.PI}}rebuildCubies(t){var i,n;this.detachPivotToStatic(),gt(this.staticGroup),this.staticGroup.clear(),this.cubies=[],(i=this.cubieGeom)==null||i.dispose(),(n=this.stickerGeom)==null||n.dispose();const e=t.state;this.size=e.size===2?2:3;const s=(this.size-1)/2;this.cubieGeom=Q(.93,.93,.93,.08,3),this.stickerGeom=Q(.76,.76,.04,.06,2);for(let r=0;r<this.size;r++)for(let a=0;a<this.size;a++)for(let l=0;l<this.size;l++){const c=r-s,h=a-s,u=l-s,d=new st;d.position.set(c,h,u);const p=new D(this.cubieGeom,this.bodyMat);p.castShadow=!0,p.receiveShadow=!0,d.add(p);const m={};for(const _ of rh){const[g,f,y]=aa[_];if(!(g!==0&&Math.abs(c-g*s)<1e-4||f!==0&&Math.abs(h-f*s)<1e-4||y!==0&&Math.abs(u-y*s)<1e-4))continue;const x=new U({color:ah[_],roughness:.16,metalness:.06}),T=new D(this.stickerGeom,x);T.position.set(g*.47,f*.47,y*.47),T.lookAt(g*2,f*2,y*2),d.add(T),m[_]=x}this.staticGroup.add(d),this.cubies.push({gx:c,gy:h,gz:u,group:d,stickers:m})}}detachPivotToStatic(){for(;this.pivotGroup.children.length>0;){const t=this.pivotGroup.children[0];this.pivotGroup.remove(t),this.staticGroup.add(t)}this.pivotGroup.quaternion.identity(),this.activeAxis=null}paintStickers(t){const e=(this.size-1)/2,s=[];for(let i=0;i<this.size;i++)s.push(i-e);for(const i of rh){const n=t[i];if(!Array.isArray(n)||n.length!==this.size*this.size)continue;const r=aa[i],a=uv[i],l=dv[i];for(let c=0;c<this.size;c++){const h=s[this.size-1-c];for(let u=0;u<this.size;u++){const d=s[u],p=r[0]*e+a[0]*h+l[0]*d,m=r[1]*e+a[1]*h+l[1]*d,_=r[2]*e+a[2]*h+l[2]*d,g=this.cubies.find(y=>Math.abs(y.gx-p)<1e-4&&Math.abs(y.gy-m)<1e-4&&Math.abs(y.gz-_)<1e-4),f=g==null?void 0:g.stickers[i];if(f){const y=n[c*this.size+u];f.color.setHex(ah[y]??9741240)}}}}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};if(this.solved=!!i.solved,(s.size!==this.size||this.cubies.length===0)&&this.rebuildCubies(t),this.detachPivotToStatic(),this.paintStickers(s.faces),n.type==="rotate_face"&&n.face&&n.axis&&typeof n.quarters=="number"&&n.quarters!==0&&e>0){const r=aa[n.face],a=n.axis,l=a==="x"?0:a==="y"?1:2,c=(this.size-1)/2,h=r[l]*c;for(const u of this.cubies){const d=l===0?u.gx:l===1?u.gy:u.gz;Math.abs(d-h)<1e-4&&(this.staticGroup.remove(u.group),this.pivotGroup.add(u.group))}this.activeAxis=pv[a],this.startAngle=-n.quarters*(Math.PI/2),this.pivotGroup.quaternion.setFromAxisAngle(this.activeAxis,this.startAngle),this.animElapsed=0,this.animDuration=Math.max(.05,e/1e3)}else this.animElapsed=0,this.animDuration=0}update(t){if(this.clockSec+=t,this.activeAxis&&this.animDuration>0){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=to(this.animElapsed/this.animDuration),s=this.startAngle*(1-e);this.pivotGroup.quaternion.setFromAxisAngle(this.activeAxis,s),this.animElapsed>=this.animDuration&&(this.detachPivotToStatic(),this.animDuration=0)}this.solved?(this.root.position.y=Math.sin(this.clockSec*2.8)*.08,this.root.rotation.y+=t*.35):(this.root.position.y=0,this.root.rotation.y=0)}dispose(){var t,e,s;this.detachPivotToStatic(),gt(this.root),this.root.clear(),(t=this.cubieGeom)==null||t.dispose(),(e=this.stickerGeom)==null||e.dispose(),(s=this.bodyMat)==null||s.dispose(),this.cubieGeom=null,this.stickerGeom=null,this.bodyMat=null,this.cubies=[]}}Ee("cube",()=>new fv);const gs=.85;function mv(o,t,e){var n,r;if(o.stress_ratio>1+1e-6)return!0;const s=!t.passed||(e==null?void 0:e.type)==="fail",i=(r=(n=t.first_failure)==null?void 0:n.limit)==null?void 0:r.id;return!!(s&&i&&o.id===i)}function gv(o){const t=o.build_bounds,e=t?`${t.minX_m},${t.maxX_m},${t.minY_m},${t.maxY_m}`:"none",s=(o.keepout_rects||[]).map(r=>`${r.id}:${r.kind}:${r.minX_m},${r.maxX_m},${r.minY_m},${r.maxY_m}`).join(";"),i=(o.docks||[]).map(r=>`${r.id}:${r.x_m},${r.y_m}`).join(";"),n=t?(t.minX_m+t.maxX_m)*.5:(o.span_m||12)*.5;return`${o.kind}|${o.span_m}|${o.deck_y}|${o.water_y}|${n}|bb:${e}|k:${s}|d:${i}`}function _v(o,t,e){return e||o>1+1e-6?15680580:!t&&o<=1e-6?6333946:o>.85?16347926:o>.5?15381256:2278750}function vv(o,t,e){if(e)return .13;switch(o.toUpperCase()){case"C":return t?.11:.1;case"H":return .095;case"P":return .11;case"L":default:return .065}}class Mv{constructor(){v(this,"root",new st);v(this,"envGroup",new st);v(this,"dynamicGroup",new st);v(this,"waterMesh",null);v(this,"unitCylinder",new re(1,1,1,12));v(this,"nodeGeom",new Re(.16,14,12));v(this,"wheelGeom",new re(.32,.32,.24,16));v(this,"deckBoxGeom",new jt(1,.16,gs*2.15));v(this,"centerX",6);v(this,"spanM",12);v(this,"waterY",-4);v(this,"envSignature","");v(this,"topoSignature","");v(this,"prevNodePos",new Map);v(this,"curNodePos",new Map);v(this,"lastSnapshot",null);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"hasNodeMotion",!1);v(this,"clockSec",0)}init(t,e){this.unitCylinder.userData.shared=!0,this.nodeGeom.userData.shared=!0,this.wheelGeom.userData.shared=!0,this.deckBoxGeom.userData.shared=!0;const s=e.state;this.spanM=Math.max(6,s.span_m||12),this.centerX=this.computeCenterX(s),xe(t,{backgroundHex:594207,fogHex:594207,fogNear:32,fogFar:95,keyPosition:[14,22,18],shadowExtent:Math.max(16,this.spanM*.9)}),t.add(this.root),this.root.add(this.envGroup),this.root.add(this.dynamicGroup),this.rebuildEnvironment(s),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(8,e.span_m||12),i=s*1.15;return{position:[i*.18,s*.28+2.5,i],target:[0,(e.deck_y??0)*.5,0],fov:44,maxPolarAngle:Math.PI*.62}}computeCenterX(t){if(t.nodes&&t.nodes.length>0){let e=1/0,s=-1/0;for(const i of t.nodes)e=Math.min(e,i.x_m),s=Math.max(s,i.x_m);if(Number.isFinite(e)&&Number.isFinite(s))return(e+s)*.5}return(t.span_m||12)*.5}toWorldX(t){return t-this.centerX}rebuildEnvironment(t){var A,w;const e=gv(t);if(e===this.envSignature)return!1;this.envSignature=e,gt(this.envGroup),this.envGroup.clear(),this.waterMesh=null,this.spanM=Math.max(6,t.span_m||12),this.centerX=this.computeCenterX(t),this.waterY=Number.isFinite(t.water_y)?t.water_y:-4;const s=((A=t.build_bounds)==null?void 0:A.minX_m)??0,i=((w=t.build_bounds)==null?void 0:w.maxX_m)??this.spanM,n=this.toWorldX(s),r=this.toWorldX(i),a=t.deck_y??0,l=Math.max(6,a-this.waterY+4),c=new U({color:3359061,roughness:.9,metalness:.05}),h=new U({color:1976635,roughness:.78}),u=14,d=Q(u,l,7.5,.25,2),p=new D(d,c);p.position.set(n-u/2+.15,a-l/2,0),p.receiveShadow=!0,this.envGroup.add(p);const m=new D(d,c);m.position.set(r+u/2-.15,a-l/2,0),m.receiveShadow=!0,this.envGroup.add(m);const _=new jt(u,.18,gs*2.2),g=new D(_,h);g.position.set(n-u/2+.15,a+.04,0),g.receiveShadow=!0,this.envGroup.add(g);const f=new D(_,h);f.position.set(r+u/2-.15,a+.04,0),f.receiveShadow=!0,this.envGroup.add(f);const y=new he(this.spanM+40,22),M=new U({color:988970,roughness:.95}),x=new D(y,M);x.rotation.x=-Math.PI/2,x.position.set(0,this.waterY-2.2,0),this.envGroup.add(x);const T=new he(this.spanM+36,18,24,12),E=new ms({color:165063,emissive:481669,emissiveIntensity:.28,roughness:.18,metalness:.1,transparent:!0,opacity:.56}),b=new D(T,E);b.rotation.x=-Math.PI/2,b.position.set(0,this.waterY,0),this.envGroup.add(b),this.waterMesh=b;for(const S of t.keepout_rects||[]){const C=Math.max(.2,S.maxX_m-S.minX_m),G=Math.max(.2,S.maxY_m-S.minY_m),k=this.toWorldX((S.minX_m+S.maxX_m)*.5),O=(S.minY_m+S.maxY_m)*.5,H=S.kind==="boat",B=H?440020:16096779,$=new jt(C,G,gs*2.5),F=new bi({color:B,transparent:!0,opacity:H?.08:.1,depthWrite:!1}),Z=new D($,F);Z.position.set(k,O,0),this.envGroup.add(Z);const j=new Ul($),tt=new _n({color:B,transparent:!0,opacity:.55}),ct=new gr(j,tt);ct.position.set(k,O,0),this.envGroup.add(ct)}for(const S of t.docks||[]){const C=this.toWorldX(S.x_m),G=S.y_m,k=Q(2.6,.28,gs*2.6,.06,2),O=new U({color:1096065,emissive:366185,emissiveIntensity:.35,roughness:.35}),H=new D(k,O);H.position.set(C+1.1,G-.14,0),H.castShadow=!0,H.receiveShadow=!0,this.envGroup.add(H)}return!0}applySnapshot(t,e){const s=t.state,i=t.anim_hint??{},n=this.rebuildEnvironment(s),r=(s.nodes||[]).map(c=>`${c.id}:${c.role}:${c.leaf??""}`).join("|"),a=n||i.type==="idle"||r!==this.topoSignature||e<=0;this.topoSignature=r,this.prevNodePos=a?new Map:new Map(this.curNodePos);const l=new Map;for(const c of s.nodes||[])l.set(c.id,[c.x_m,c.y_m]);if(this.curNodePos=l,this.lastSnapshot=t,this.hasNodeMotion=!1,!a&&e>0&&this.prevNodePos.size>0)for(const[c,h]of l.entries()){const u=this.prevNodePos.get(c);if(u&&(Math.abs(u[0]-h[0])>.001||Math.abs(u[1]-h[1])>.001)){this.hasNodeMotion=!0;break}}this.animElapsed=0,this.animDuration=this.hasNodeMotion?Math.max(0,e/1e3):0,this.rebuildDynamicGeometry(t,this.animDuration===0?1:0)}getInterpolatedNode(t,e){const s=this.curNodePos.get(t);if(!s)return null;const i=this.prevNodePos.get(t);return!i||e>=1?s:[Bt(i[0],s[0],e),Bt(i[1],s[1],e)]}rebuildDynamicGeometry(t,e){gt(this.dynamicGroup),this.dynamicGroup.clear();const s=t.state,i=t.anim_hint??{},n=i.phase==="sweep"||i.phase==="verdict"||i.type==="load_sweep"||i.type==="pass"||i.type==="fail",r=new Map;for(const M of s.nodes||[]){const x=this.getInterpolatedNode(M.id,e);x&&r.set(M.id,x)}const a=new U({color:14870768,roughness:.4,metalness:.4}),l=new U({color:3718648,roughness:.35,metalness:.4}),c=new U({color:16096779,roughness:.4,metalness:.5});for(const M of s.nodes||[]){const x=r.get(M.id);if(!x)continue;const T=this.toWorldX(x[0]),E=x[1],b=M.role==="anchor"?c:M.role==="added"?l:a;for(const w of[-1,1]){const S=new D(this.nodeGeom,b);S.position.set(T,E,w*gs),S.castShadow=!0,this.dynamicGroup.add(S)}const A=new D(this.unitCylinder,new U({color:4674921,roughness:.6,metalness:.35}));pr(A,new N(T,E,-gs),new N(T,E,gs),.055),this.dynamicGroup.add(A)}const h=new U({color:9741240,roughness:.5,metalness:.35});for(const M of s.supports||[]){const x=r.get(M.node);if(!x)continue;const T=this.toWorldX(x[0]),E=x[1];for(const b of[-1,1]){const A=new D(new Jn(.28,.48,M.x&&M.y?4:16),h);A.position.set(T,E-.26,b*gs),this.dynamicGroup.add(A)}}const u=new Set((s.nodes||[]).filter(M=>M.role==="deck").map(M=>M.id)),d=new U({color:1976635,roughness:.8,metalness:.1}),p=(M,x)=>{const T=r.get(M.a),E=r.get(M.b);if(!T||!E)return;const b=this.toWorldX(T[0]),A=T[1],w=this.toWorldX(E[0]),S=E[1],C=mv(M,s,i),G=M.is_hydraulic?C?15680580:16096779:_v(M.stress_ratio,n,C),k=new U({color:G,emissive:C?15680580:0,emissiveIntensity:C?.55:0,roughness:M.is_hydraulic?.22:.45,metalness:M.is_hydraulic?.72:.35}),O=vv(M.profile,x,!!M.is_hydraulic);for(const H of[-1,1]){const B=new D(this.unitCylinder,k);pr(B,new N(b,A,H*gs),new N(w,S,H*gs),O),B.castShadow=!0,this.dynamicGroup.add(B)}if(x&&u.has(M.a)&&u.has(M.b)){const H=w-b,B=S-A,$=Math.hypot(H,B);if($>1e-4){const F=new D(this.deckBoxGeom,d);F.position.set((b+w)*.5,(A+S)*.5+.04,0),F.rotation.z=Math.atan2(B,H),F.scale.set($,1,1),F.receiveShadow=!0,this.dynamicGroup.add(F)}}};for(const M of s.fixed_members||[])p(M,!0);for(const M of s.submitted_members||[])p(M,!1);const m=[];for(const M of s.fixed_members||[]){if(!u.has(M.a)||!u.has(M.b))continue;const x=r.get(M.a),T=r.get(M.b);if(!x||!T)continue;const[E,b]=x[0]<=T[0]?x:T,[A,w]=x[0]<=T[0]?T:x;m.push({x0:E,y0:b,x1:A,y1:w})}const _=M=>{for(const x of m)if(M>=x.x0-.15&&M<=x.x1+.15&&x.x1-x.x0>1e-4){const T=Math.max(0,Math.min(1,(M-x.x0)/(x.x1-x.x0)));return Bt(x.y0,x.y1,T)}return s.deck_y??0},g=new U({color:16007006,roughness:.35,metalness:.25}),f=new U({color:14870768,roughness:.3,metalness:.3}),y=new U({color:988970,roughness:.85});for(const M of s.vehicle_positions||[]){const x=M.axle_xs&&M.axle_xs.length>0?M.axle_xs:[M.front_m],T=Math.max(...x),E=Math.min(...x),b=_(T),A=_(E),w=this.toWorldX((T+E)*.5),S=(b+A)*.5,C=Math.abs(T-E)>.1?Math.atan2(b-A,T-E):0,G=new st;G.position.set(w,S+.12,0),G.rotation.z=C;const k=Math.max(2.1,T-E+1),O=new D(Q(k*.72,.82,1.1,.06,2),g);O.position.set(-k*.14,.74,0),O.castShadow=!0,G.add(O);const H=new D(Q(k*.32,.72,1.04,.06,2),f);H.position.set(k*.36,.68,0),H.castShadow=!0,G.add(H);const B=(T+E)*.5;for(const $ of x){const F=$-B;for(const Z of[-1,1]){const j=new D(this.wheelGeom,y);j.rotation.x=Math.PI/2,j.position.set(F,.32,Z*.52),G.add(j)}}this.dynamicGroup.add(G)}}update(t){if(this.clockSec+=t,this.lastSnapshot&&this.animDuration>0&&this.animElapsed<this.animDuration){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=Me(this.animElapsed/this.animDuration);this.rebuildDynamicGeometry(this.lastSnapshot,e),this.animElapsed>=this.animDuration&&(this.animDuration=0)}this.waterMesh&&(this.waterMesh.position.y=this.waterY+Math.sin(this.clockSec*1.4)*.04)}dispose(){gt(this.root),this.root.clear(),this.unitCylinder.dispose(),this.nodeGeom.dispose(),this.wheelGeom.dispose(),this.deckBoxGeom.dispose(),this.prevNodePos.clear(),this.curNodePos.clear(),this.lastSnapshot=null}}Ee("bridge_lab",()=>new Mv);function _e(o,t,e){if(typeof document>"u"){const r=new Gp(new Uint8Array([255,255,255,255]),1,1);return r.needsUpdate=!0,r}const s=document.createElement("canvas");s.width=o,s.height=t;const i=s.getContext("2d");i&&(i.clearRect(0,0,o,t),e(i,o,t));const n=new Up(s);return n.colorSpace=ts,n.anisotropy=4,n.needsUpdate=!0,n}function be(o){for(const t of o.values()){const e=t;for(const s of Object.values(e))s instanceof Le&&s.dispose();t.dispose()}o.clear()}const gl=1.02,_l=.14,lh=.24,ch=.19,ui=.08;function hh(o){return(Array.isArray(o.givens)?o.givens:[]).map(e=>Array.isArray(e)?e.join(","):"").join(";")}function uh(o,t){const e=Math.floor(t/3)-1,s=Math.floor(o/3)-1;return[(t-4)*gl+e*_l,(o-4)*gl+s*_l]}function Lo(o,t){return`${o},${t}`}class xv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"dynamicGroup",new st);v(this,"cells",[]);v(this,"boardSignature","");v(this,"solved",!1);v(this,"conflictKeys",new Set);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"givenTileGeom",null);v(this,"playerTileGeom",null);v(this,"digitPlaneGeom",null);v(this,"conflictRingGeom",null);v(this,"digitMaterials",new Map);v(this,"colorGiven",new Gt(1976635));v(this,"colorPlayer",new Gt(947344));v(this,"colorPlayerSolved",new Gt(292951));v(this,"colorConflict",new Gt(10033947))}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[10,18,12],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dynamicGroup),this.givenTileGeom=Q(.84,lh,.84,.06,2),this.givenTileGeom.userData.shared=!0,this.playerTileGeom=Q(.82,ch,.82,.06,2),this.playerTileGeom.userData.shared=!0,this.digitPlaneGeom=new he(.7,.7),this.digitPlaneGeom.userData.shared=!0,this.conflictRingGeom=new Qn(.42,.48,4),this.conflictRingGeom.rotateZ(Math.PI/4),this.conflictRingGeom.rotateX(-Math.PI/2),this.conflictRingGeom.userData.shared=!0,this.buildDigitMaterials(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,12.2,7.6],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}buildDigitMaterials(){for(let t=1;t<=9;t++){const e=_e(128,128,(r,a,l)=>{r.fillStyle="#fde68a",r.font="700 84px ui-sans-serif, system-ui, -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2+4)}),s=new U({map:e,transparent:!0,roughness:.35,metalness:.15,depthWrite:!1});s.userData.shared=!0,this.digitMaterials.set(`given:${t}`,s);const i=_e(128,128,(r,a,l)=>{r.fillStyle="#e0f2fe",r.font="700 84px ui-sans-serif, system-ui, -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(56, 189, 248, 0.65)",r.shadowBlur=10,r.fillText(String(t),a/2,l/2+4)}),n=new U({map:i,emissive:3718648,emissiveMap:i,emissiveIntensity:.45,transparent:!0,roughness:.2,depthWrite:!1});n.userData.shared=!0,this.digitMaterials.set(`player:${t}`,n)}}rebuildBoard(t){var b;gt(this.staticGroup),this.staticGroup.clear(),gt(this.dynamicGroup),this.dynamicGroup.clear(),this.cells=[];const e=t.state;this.boardSignature=hh(e);const s=Q(10.8,.44,10.8,.18,2),i=new U({color:988970,roughness:.78,metalness:.18}),n=new D(s,i);n.position.y=-.22,n.receiveShadow=!0,this.staticGroup.add(n);const r=Q(10.05,.16,10.05,.1,2),a=new U({color:14870768,roughness:.34,metalness:.04}),l=new D(r,a);l.position.y=0,l.receiveShadow=!0,l.castShadow=!0,this.staticGroup.add(l);const c=Q(.92,.03,.92,.03,1),h=new U({color:16317180,roughness:.28}),u=new U({color:13358561,roughness:.36});for(let A=0;A<9;A++)for(let w=0;w<9;w++){const[S,C]=uh(A,w),G=(Math.floor(A/3)+Math.floor(w/3))%2,k=new D(c,G===0?h:u);k.position.set(S,ui-.005,C),k.receiveShadow=!0,this.staticGroup.add(k)}const d=new U({color:9741240,roughness:.28,metalness:.74}),p=9.52,m=p+.16,_=p/2,g=9.32,f=1.5*gl+.5*_l,y=Q(m,.16,.16,.03,1),M=Q(.16,.16,m,.03,1);for(const A of[-1,1]){const w=new D(y,d);w.position.set(0,ui+.06,A*_),w.castShadow=!0,w.receiveShadow=!0,this.staticGroup.add(w);const S=new D(M,d);S.position.set(A*_,ui+.06,0),S.castShadow=!0,S.receiveShadow=!0,this.staticGroup.add(S)}const x=Q(g,.14,.09,.02,1),T=Q(.09,.14,g,.02,1);for(const A of[-1,1]){const w=new D(x,d);w.position.set(0,ui+.065,A*f),w.castShadow=!0,this.staticGroup.add(w);const S=new D(T,d);S.position.set(A*f,ui+.065,0),S.castShadow=!0,this.staticGroup.add(S)}const E=e.givens??[];for(let A=0;A<9;A++){const w=[];for(let S=0;S<9;S++){const[C,G]=uh(A,S),k=((b=E[A])==null?void 0:b[S])??0,O=k!==0,H=O?lh:ch,B=ui+H*.5,$=new st;$.position.set(C,B,G);const F=new U({color:O?this.colorGiven.clone():this.colorPlayer.clone(),roughness:O?.42:.2,metalness:O?.16:.25,emissive:O?0:561586,emissiveIntensity:O?0:.24}),Z=new D(O?this.givenTileGeom:this.playerTileGeom,F);Z.castShadow=!0,Z.receiveShadow=!0,$.add(Z);const j=this.digitMaterials.get(`${O?"given":"player"}:${k||1}`),tt=new D(this.digitPlaneGeom,j);tt.rotation.x=-Math.PI/2,tt.position.y=H*.5+.004,$.add(tt);const ct=new U({color:15680580,emissive:15680580,emissiveIntensity:.9,roughness:.25,side:as}),Lt=new D(this.conflictRingGeom,ct);Lt.position.set(C,ui+.016,G),Lt.visible=!1,this.dynamicGroup.add($),this.dynamicGroup.add(Lt),w.push({r:A,c:S,isGiven:O,value:k,prevValue:k,tileGroup:$,tileMesh:Z,tileMat:F,digitMesh:tt,conflictFrame:Lt,conflictMat:ct,baseY:B,animKind:"none"})}this.cells.push(w)}}applySnapshot(t,e){var u;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=hh(s)!==this.boardSignature||this.cells.length!==9;a&&this.rebuildBoard(t),this.conflictKeys=new Set((s.conflicts??[]).map(([d,p])=>Lo(d,p)));const l=new Set,c=new Set;if(!a&&e>0){if(n.type==="set_cells"&&Array.isArray(n.cells))for(const d of n.cells)l.add(Lo(d.r,d.c));else if(n.type==="clear_cells"&&Array.isArray(n.cells))for(const d of n.cells)c.add(Lo(d.r,d.c))}const h=s.board??[];for(let d=0;d<9;d++)for(let p=0;p<9;p++){const m=this.cells[d][p],_=((u=h[d])==null?void 0:u[p])??0,g=Lo(d,p),f=_!==m.value;m.prevValue=m.value,m.value=_,!a&&e>0&&(l.has(g)||f&&_!==0)?m.animKind="drop":!a&&e>0&&(c.has(g)||f&&_===0)?m.animKind=m.prevValue!==0?"clear":"none":m.animKind="none";const y=m.animKind==="clear"?m.prevValue:_;if(y>=1&&y<=9){const x=m.isGiven?"given":"player";m.digitMesh.material=this.digitMaterials.get(`${x}:${y}`),m.tileGroup.visible=!0}else m.tileGroup.visible=!1;const M=this.conflictKeys.has(g);m.conflictFrame.visible=M&&_!==0,M&&_!==0?(m.tileMat.color.copy(this.colorConflict),m.tileMat.emissive.setHex(15680580),m.tileMat.emissiveIntensity=.65):m.isGiven?(m.tileMat.color.copy(this.colorGiven),m.tileMat.emissive.setHex(0),m.tileMat.emissiveIntensity=0):(m.tileMat.color.copy(this.solved?this.colorPlayerSolved:this.colorPlayer),m.tileMat.emissive.setHex(this.solved?1096065:561586),m.tileMat.emissiveIntensity=this.solved?.5:.25)}this.animElapsed=0,this.animDuration=!a&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t);for(let s=0;s<9;s++)for(let i=0;i<9;i++){const n=this.cells[s][i];if(n.animKind==="drop"){n.tileGroup.position.y=Bt(n.baseY+.58,n.baseY,e);const r=Bt(.78,1,e);n.tileGroup.scale.set(r,r,r),t>=1&&(n.animKind="none")}else if(n.animKind==="clear")if(t>=1)n.tileGroup.visible=!1,n.tileGroup.scale.set(1,1,1),n.tileGroup.position.y=n.baseY,n.animKind="none";else{const r=Bt(1,.05,e);n.tileGroup.position.y=Bt(n.baseY,n.baseY+.35,e),n.tileGroup.scale.set(r,r,r)}else n.tileGroup.position.y=n.baseY,n.tileGroup.scale.set(1,1,1)}}update(t){var e;if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.conflictKeys.size>0){const s=.55+.45*Math.sin(this.clockSec*5.2);for(const i of this.conflictKeys){const[n,r]=i.split(","),a=(e=this.cells[Number(n)])==null?void 0:e[Number(r)];a&&a.conflictFrame.visible&&(a.conflictMat.emissiveIntensity=s,a.tileMat.emissiveIntensity=.35+.4*s)}}if(this.solved&&this.animDuration===0)for(let s=0;s<9;s++)for(let i=0;i<9;i++){const n=this.cells[s][i];if(!n.isGiven&&n.value!==0){const r=Math.sin(this.clockSec*3.4-(s+i)*.45)*.035;n.tileGroup.position.y=n.baseY+Math.max(0,r)}}}dispose(){var t,e,s,i;gt(this.root),this.root.clear(),(t=this.givenTileGeom)==null||t.dispose(),(e=this.playerTileGeom)==null||e.dispose(),(s=this.digitPlaneGeom)==null||s.dispose(),(i=this.conflictRingGeom)==null||i.dispose(),this.givenTileGeom=null,this.playerTileGeom=null,this.digitPlaneGeom=null,this.conflictRingGeom=null,be(this.digitMaterials),this.cells=[]}}Ee("sudoku",()=>new xv);const yv={1:"#1d4ed8",2:"#15803d",3:"#dc2626",4:"#1e3a8a",5:"#7f1d1d",6:"#0f766e",7:"#111827",8:"#4b5563"},No=.14,dh=-.06,Sv=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,1,1],[-1,1,1],[1,-1,1],[-1,-1,1],[1,1,-1],[-1,1,-1],[1,-1,-1],[-1,-1,-1]];function ph(o){return`${o.rows||8}x${o.cols||8}|m:${o.mine_count??0}`}function Vi(o,t){return`${o},${t}`}class wv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"dynamicGroup",new st);v(this,"cells",[]);v(this,"blastRing",null);v(this,"blastMat",null);v(this,"rows",0);v(this,"cols",0);v(this,"boardSignature","");v(this,"solved",!1);v(this,"failed",!1);v(this,"hitMinePos",null);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"coverGeom",null);v(this,"digitPlaneGeom",null);v(this,"poleGeom",null);v(this,"flagBaseGeom",null);v(this,"pennantGeom",null);v(this,"mineSphereGeom",null);v(this,"mineSpikeGeom",null);v(this,"poleMat",null);v(this,"pennantMat",null);v(this,"mineBodyMat",null);v(this,"mineHitMat",null);v(this,"clueMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(8,s.rows||8,s.cols||8);xe(t,{backgroundHex:725536,keyPosition:[i*.9,i*1.4,i*1],shadowExtent:i*.78}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dynamicGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(6,e.rows||8,e.cols||8);return{position:[0,s*1.18,s*.94],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}initSharedAssets(){this.coverGeom=Q(.88,.24,.88,.05,2),this.coverGeom.userData.shared=!0,this.digitPlaneGeom=new he(.76,.76),this.digitPlaneGeom.userData.shared=!0,this.poleGeom=new re(.025,.03,.46,10),this.poleGeom.userData.shared=!0,this.flagBaseGeom=new re(.11,.14,.04,14),this.flagBaseGeom.userData.shared=!0;const t=new $n;t.moveTo(0,.12),t.lineTo(.28,.02),t.lineTo(0,-.09),t.closePath(),this.pennantGeom=new vn(t,{depth:.024,bevelEnabled:!1}),this.pennantGeom.translate(0,0,-.012),this.pennantGeom.userData.shared=!0,this.mineSphereGeom=new Re(.23,18,14),this.mineSphereGeom.userData.shared=!0,this.mineSpikeGeom=new Jn(.045,.16,8),this.mineSpikeGeom.userData.shared=!0,this.poleMat=new U({color:14870768,metalness:.75,roughness:.25}),this.poleMat.userData.shared=!0,this.pennantMat=new U({color:15680580,emissive:10033947,emissiveIntensity:.35,roughness:.35}),this.pennantMat.userData.shared=!0,this.mineBodyMat=new U({color:1120295,metalness:.82,roughness:.18}),this.mineBodyMat.userData.shared=!0,this.mineHitMat=new U({color:8330525,emissive:15680580,emissiveIntensity:.95,metalness:.55,roughness:.22}),this.mineHitMat.userData.shared=!0;for(let e=1;e<=8;e++){const s=_e(128,128,(n,r,a)=>{n.fillStyle=yv[e]??"#111827",n.font="800 88px ui-sans-serif, system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(e),r/2,a/2+4)}),i=new U({map:s,transparent:!0,roughness:.4,depthWrite:!1});i.userData.shared=!0,this.clueMaterials.set(`clue:${e}`,i)}}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}createMineMeshGroup(t){const e=new st,s=t?this.mineHitMat:this.mineBodyMat,i=new D(this.mineSphereGeom,s);i.castShadow=!0,e.add(i);const n=new N(0,1,0),r=new N;for(const[a,l,c]of Sv){r.set(a,l,c).normalize();const h=new D(this.mineSpikeGeom,s);h.position.copy(r).multiplyScalar(.24),h.quaternion.setFromUnitVectors(n,r),e.add(h)}return e}setMineMaterial(t,e){const s=e?this.mineHitMat:this.mineBodyMat;for(const i of t.children)i instanceof D&&(i.material=s)}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.dynamicGroup),this.dynamicGroup.clear(),this.cells=[],this.blastRing=null,this.blastMat=null;const e=t.state;this.rows=Math.max(1,e.rows||8),this.cols=Math.max(1,e.cols||8),this.boardSignature=ph(e);const s=Q(this.cols+.72,.38,this.rows+.72,.16,2),i=new U({color:988970,roughness:.82,metalness:.14}),n=new D(s,i);n.position.y=-.22,n.receiveShadow=!0,this.staticGroup.add(n);const r=Q(.92,.08,.92,.03,1),a=new U({color:14870768,roughness:.72}),l=new U({color:13819112,roughness:.72});for(let c=0;c<this.rows;c++){const h=[];for(let u=0;u<this.cols;u++){const[d,p]=this.gridToWorld(c,u),m=(c+u)%2===0,_=new D(r,m?a:l);_.position.set(d,-.02,p),_.receiveShadow=!0,this.staticGroup.add(_);const g=new D(this.digitPlaneGeom,this.clueMaterials.get("clue:1"));g.rotation.x=-Math.PI/2,g.position.set(d,.026,p),g.visible=!1,this.dynamicGroup.add(g);const f=m?3112271:2583363,y=new U({color:f,roughness:.56,metalness:.06}),M=new D(this.coverGeom,y);M.position.set(d,No,p),M.castShadow=!0,M.receiveShadow=!0,this.dynamicGroup.add(M);const x=new st;x.position.set(d,No+.12,p);const T=new D(this.flagBaseGeom,this.poleMat);T.position.y=.02,x.add(T);const E=new D(this.poleGeom,this.poleMat);E.position.y=.24,E.castShadow=!0,x.add(E);const b=new D(this.pennantGeom,this.pennantMat);b.position.set(.01,.35,0),b.castShadow=!0,x.add(b),x.visible=!1,this.dynamicGroup.add(x);const A=this.createMineMeshGroup(!1);A.position.set(d,.22,p),A.visible=!1,this.dynamicGroup.add(A),h.push({r:c,c:u,revealed:!1,flagged:!1,hasMine:!1,isHitMine:!1,coverMesh:M,coverMat:y,digitMesh:g,flagGroup:x,mineGroup:A,revealDelayNorm:0,animType:"none",baseCoverColor:f})}this.cells.push(h)}this.blastMat=new U({color:15680580,emissive:16347926,emissiveIntensity:1.1,transparent:!0,opacity:.85,roughness:.2}),this.blastRing=new D(new de(.45,.045,10,32),this.blastMat),this.blastRing.rotation.x=Math.PI/2,this.blastRing.visible=!1,this.dynamicGroup.add(this.blastRing)}applySnapshot(t,e){var p,m;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!(i.failed||s.hit_mine!==null),this.hitMinePos=s.hit_mine??null;const a=ph(s)!==this.boardSignature||this.cells.length!==s.rows;a&&this.rebuildBoard(t);const l=s.visible??[],c=new Set((s.flags??[]).map(([_,g])=>Vi(_,g))),h=new Set;if(Array.isArray(s.mines))for(const[_,g]of s.mines)h.add(Vi(_,g));s.hit_mine&&h.add(Vi(s.hit_mine[0],s.hit_mine[1]));let u=a||e<=0;if(!u)for(let _=0;_<this.rows;_++){for(let g=0;g<this.cols;g++){const f=((p=l[_])==null?void 0:p[g])??null;if(this.cells[_][g].revealed&&f===null){u=!0;break}}if(u)break}const d=new Map;if(n.type==="reveal"&&Array.isArray(n.cells)){const _=n.cells,g=Math.max(1,_.length);_.forEach((f,y)=>{typeof f=="object"&&f!==null&&"r"in f&&"c"in f&&d.set(Vi(f.r,f.c),y/g)})}else if(n.type==="explode"&&Array.isArray(n.revealed)){const _=Math.max(1,n.revealed.length);n.revealed.forEach((g,f)=>{d.set(Vi(g.r,g.c),f/_)})}for(let _=0;_<this.rows;_++)for(let g=0;g<this.cols;g++){const f=this.cells[_][g],y=Vi(_,g),M=((m=l[_])==null?void 0:m[g])??null,x=M!==null,T=!x&&c.has(y),E=h.has(y),b=s.hit_mine!==null&&s.hit_mine[0]===_&&s.hit_mine[1]===g,A=f.revealed,w=f.flagged;f.revealed=x,f.flagged=T,f.hasMine=E,f.isHitMine=b,x&&M>=1&&M<=8?(f.digitMesh.material=this.clueMaterials.get(`clue:${M}`),f.digitMesh.visible=!0):f.digitMesh.visible=!1,E?(this.setMineMaterial(f.mineGroup,b),f.mineGroup.visible=!0,f.mineGroup.position.y=b?.25:.34):f.mineGroup.visible=!1,b?f.coverMesh.visible=!1:E&&!x?(f.coverMesh.visible=!0,f.coverMat.transparent=!0,f.coverMat.opacity=.36,f.coverMat.color.setHex(4674921),f.coverMat.emissive.setHex(15680580),f.coverMat.emissiveIntensity=.18):(f.coverMat.transparent=!1,f.coverMat.opacity=1,f.coverMat.color.setHex(this.solved&&!x?1096065:f.baseCoverColor),f.coverMat.emissive.setHex(0),f.coverMat.emissiveIntensity=0),!u&&!A&&x?(f.animType="reveal",f.revealDelayNorm=(d.get(y)??0)*.55):!u&&!w&&T?(f.animType="flag_in",f.revealDelayNorm=0):!u&&w&&!T?(f.animType="flag_out",f.revealDelayNorm=0):(f.animType="none",f.revealDelayNorm=0)}if(this.blastRing&&s.hit_mine){const[_,g]=this.gridToWorld(s.hit_mine[0],s.hit_mine[1]);this.blastRing.position.set(_,.08,g),this.blastRing.visible=!0}else this.blastRing&&(this.blastRing.visible=!1);this.animElapsed=0,this.animDuration=!u&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){for(let e=0;e<this.rows;e++)for(let s=0;s<this.cols;s++){const i=this.cells[e][s];if(i.isHitMine){i.coverMesh.visible=!1,i.flagGroup.visible=!1;continue}if(i.animType==="reveal"){const n=Ie((t-i.revealDelayNorm)/(1-i.revealDelayNorm+1e-4),0,1),r=Me(n);if(n>=1)i.coverMesh.visible=!1,i.coverMesh.scale.set(1,1,1),i.coverMesh.position.y=dh,i.animType="none";else{i.coverMesh.visible=!0,i.coverMesh.position.y=Bt(No,dh,r);const a=Bt(1,.1,r),l=Bt(1,.72,r);i.coverMesh.scale.set(l,a,l)}}else i.coverMesh.visible=!i.revealed,i.coverMesh.position.y=No,i.coverMesh.scale.set(1,1,1);if(i.animType==="flag_in"){const n=Me(t);i.flagGroup.visible=!0;const r=Bt(.1,1,n);i.flagGroup.scale.set(r,r,r),t>=1&&(i.animType="none")}else if(i.animType==="flag_out")if(t>=1)i.flagGroup.visible=!1,i.flagGroup.scale.set(1,1,1),i.animType="none";else{const n=Bt(1,.05,Me(t));i.flagGroup.visible=!0,i.flagGroup.scale.set(n,n,n)}else i.flagGroup.visible=i.flagged,i.flagGroup.scale.set(1,1,1)}}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.failed&&this.hitMinePos&&this.blastRing&&this.blastMat){const e=this.clockSec*1.6%1,s=.65+e*1.45;this.blastRing.visible=!0,this.blastRing.scale.set(s,s,1),this.blastMat.opacity=(1-e)*.9,this.mineHitMat&&(this.mineHitMat.emissiveIntensity=.65+.55*Math.sin(this.clockSec*7))}}dispose(){var t,e,s,i,n,r,a,l,c,h,u;gt(this.root),this.root.clear(),(t=this.coverGeom)==null||t.dispose(),(e=this.digitPlaneGeom)==null||e.dispose(),(s=this.poleGeom)==null||s.dispose(),(i=this.flagBaseGeom)==null||i.dispose(),(n=this.pennantGeom)==null||n.dispose(),(r=this.mineSphereGeom)==null||r.dispose(),(a=this.mineSpikeGeom)==null||a.dispose(),(l=this.poleMat)==null||l.dispose(),(c=this.pennantMat)==null||c.dispose(),(h=this.mineBodyMat)==null||h.dispose(),(u=this.mineHitMat)==null||u.dispose(),this.coverGeom=null,this.digitPlaneGeom=null,this.poleGeom=null,this.flagBaseGeom=null,this.pennantGeom=null,this.mineSphereGeom=null,this.mineSpikeGeom=null,this.poleMat=null,this.pennantMat=null,this.mineBodyMat=null,this.mineHitMat=null,this.blastRing=null,this.blastMat=null,be(this.clueMaterials),this.cells=[]}}Ee("minesweeper",()=>new wv);const bv=1.18,Ws=-3.05,la=-1.25,fh=.9,mh=.028,gh=1.28;function _h(o){var t;return`r:${o.max_rank||13}|cols:${((t=o.columns)==null?void 0:t.length)??8}`}function Wi(o){return(o-3.5)*bv}function Ev(o){const t=o.slice(-1).toUpperCase();return{rank:o.slice(0,-1).toUpperCase(),suitChar:t,isRed:t==="H"||t==="D"}}function ca(o,t,e,s,i){const n=i*.5;if(o.save(),o.translate(e,s),o.beginPath(),t==="D")o.moveTo(0,-n),o.lineTo(n*.78,0),o.lineTo(0,n),o.lineTo(-n*.78,0),o.closePath(),o.fill();else if(t==="H")o.moveTo(0,n*.92),o.bezierCurveTo(-n*1.15,n*.2,-n*1.12,-n*.85,-n*.46,-n*.88),o.bezierCurveTo(-n*.14,-n*.9,0,-n*.56,0,-n*.36),o.bezierCurveTo(0,-n*.56,n*.14,-n*.9,n*.46,-n*.88),o.bezierCurveTo(n*1.12,-n*.85,n*1.15,n*.2,0,n*.92),o.closePath(),o.fill();else if(t==="S")o.moveTo(0,-n*.95),o.bezierCurveTo(n*1.08,-n*.12,n*1.05,n*.68,n*.42,n*.62),o.bezierCurveTo(n*.18,n*.6,n*.08,n*.45,n*.06,n*.34),o.lineTo(n*.3,n*.95),o.lineTo(-n*.3,n*.95),o.lineTo(-n*.06,n*.34),o.bezierCurveTo(-n*.08,n*.45,-n*.18,n*.6,-n*.42,n*.62),o.bezierCurveTo(-n*1.05,n*.68,-n*1.08,-n*.12,0,-n*.95),o.closePath(),o.fill();else if(t==="C"){const r=n*.4;o.arc(0,-n*.44,r,0,Math.PI*2),o.arc(-n*.46,n*.14,r,0,Math.PI*2),o.arc(n*.46,n*.14,r,0,Math.PI*2),o.fill(),o.beginPath(),o.moveTo(0,-n*.08),o.lineTo(n*.3,n*.95),o.lineTo(-n*.3,n*.95),o.closePath(),o.fill()}else o.font=`700 ${Math.round(i)}px ui-sans-serif, system-ui, -apple-system, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(t,0,0);o.restore()}class Tv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"cardsGroup",new st);v(this,"cards",new Map);v(this,"foundationFrames",[]);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"cardBodyGeom",null);v(this,"cardFaceGeom",null);v(this,"cardSideMat",null);v(this,"cardFaceMaterials",new Map);v(this,"labelMaterials",new Map)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[9,17,12],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cardsGroup),this.cardBodyGeom=Q(fh,mh,gh,.045,2),this.cardBodyGeom.userData.shared=!0,this.cardFaceGeom=new he(fh-.04,gh-.04),this.cardFaceGeom.userData.shared=!0,this.cardSideMat=new U({color:15857145,roughness:.36,metalness:.04}),this.cardSideMat.userData.shared=!0,this.buildTable(),this.boardSignature=_h(e.state),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,11.4,8.8],target:[0,0,.3],fov:42,maxPolarAngle:Math.PI*.46}}getSlotLabelMaterial(t,e){const s=`${t}:${e}`,i=this.labelMaterials.get(s);if(i)return i;const n=_e(128,128,(a,l,c)=>{a.fillStyle=e,a.font="700 44px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2)}),r=new U({map:n,transparent:!0,roughness:.5,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(s,r),r}getCardFaceMaterial(t){const e=this.cardFaceMaterials.get(t);if(e)return e;const{rank:s,suitChar:i,isRed:n}=Ev(t),r=n?"#dc2626":"#0f172a",a=_e(256,358,(c,h,u)=>{c.fillStyle="#f8fafc",c.fillRect(0,0,h,u),c.strokeStyle="#cbd5e1",c.lineWidth=6,c.strokeRect(6,6,h-12,u-12),c.fillStyle=r,c.font="800 54px ui-sans-serif, system-ui, -apple-system, sans-serif",c.textAlign="left",c.textBaseline="top",c.fillText(s,20,16),ca(c,i,h-44,42,46),ca(c,i,h/2,u/2+12,114),c.font="700 38px ui-sans-serif, system-ui, -apple-system, sans-serif",c.textAlign="right",c.textBaseline="bottom",c.fillText(s,h-54,u-16),ca(c,i,h-32,u-36,30)}),l=new U({map:a,roughness:.42,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return l.userData.shared=!0,this.cardFaceMaterials.set(t,l),l}buildTable(){gt(this.staticGroup),this.staticGroup.clear(),this.foundationFrames=[];const t=Q(11.4,.44,10.2,.24,3),e=new U({color:4858384,roughness:.46,metalness:.08}),s=new D(t,e);s.position.set(0,-.2,.35),s.receiveShadow=!0,this.staticGroup.add(s);const i=Q(10.5,.14,9.3,.14,2),n=new U({color:1003826,roughness:.92,metalness:.02}),r=new D(i,n);r.position.set(0,.01,.35),r.receiveShadow=!0,this.staticGroup.add(r);const a=Q(.98,.04,1.36,.06,2),l=new he(.65,.65),c=new U({color:1976635,roughness:.5,metalness:.35}),h=new U({color:9741240,roughness:.3,metalness:.65}),u=Q(1.04,.03,1.42,.06,2);for(let m=0;m<4;m++){const _=Wi(m),g=new D(u,h);g.position.set(_,.085,Ws),this.staticGroup.add(g);const f=new D(a,c);f.position.set(_,.095,Ws),f.receiveShadow=!0,this.staticGroup.add(f);const y=new D(l,this.getSlotLabelMaterial(`F${m}`,"#cbd5e1"));y.rotation.x=-Math.PI/2,y.position.set(_,.118,Ws),this.staticGroup.add(y)}const d=new U({color:413243,roughness:.65,metalness:.15});for(let m=0;m<4;m++){const _=Wi(4+m),g=new U({color:16096779,emissive:14251782,emissiveIntensity:.15,roughness:.26,metalness:.72});this.foundationFrames.push(g);const f=new D(u,g);f.position.set(_,.085,Ws),this.staticGroup.add(f);const y=new D(a,d);y.position.set(_,.095,Ws),y.receiveShadow=!0,this.staticGroup.add(y);const M=new D(l,this.getSlotLabelMaterial(`H${m}`,"#fde68a"));M.rotation.x=-Math.PI/2,M.position.set(_,.118,Ws),this.staticGroup.add(M)}const p=new U({color:671014,roughness:.85});for(let m=0;m<8;m++){const _=Wi(m),g=new D(a,p);g.position.set(_,.075,la),g.receiveShadow=!0,this.staticGroup.add(g);const f=new D(l,this.getSlotLabelMaterial(`C${m}`,"#6ee7b7"));f.rotation.x=-Math.PI/2,f.position.set(_,.098,la),this.staticGroup.add(f)}}getOrCreateCard(t,e){const s=this.cards.get(t);if(s)return s;const i=new st,n=new D(this.cardBodyGeom,this.cardSideMat);n.castShadow=!0,n.receiveShadow=!0,i.add(n);const r=new D(this.cardFaceGeom,this.getCardFaceMaterial(t));r.rotation.x=-Math.PI/2,r.position.y=mh*.5+.003,i.add(r),i.position.set(e.x,e.y,e.z),this.cardsGroup.add(i);const a={code:t,group:i,fromPos:new N(e.x,e.y,e.z),toPos:new N(e.x,e.y,e.z),arcHeight:0};return this.cards.set(t,a),a}computeTargetPoses(t,e){const s=new Map,i=Array.isArray(e.cards)?e.cards:[],n=new Map;return i.forEach((r,a)=>n.set(r,a+1)),(t.freecells??[]).forEach((r,a)=>{r&&s.set(r,{x:Wi(a),y:.132,z:Ws,arcOrder:n.get(r)??0})}),(t.foundations??[]).forEach((r,a)=>{(r??[]).forEach((l,c)=>{s.set(l,{x:Wi(4+a),y:.132+c*.012,z:Ws,arcOrder:n.get(l)??0})})}),(t.columns??[]).forEach((r,a)=>{const l=(r==null?void 0:r.length)??0,c=Math.min(.45,5.1/Math.max(1,l));(r??[]).forEach((h,u)=>{s.set(h,{x:Wi(a),y:.115+u*.036,z:la+u*c,arcOrder:n.get(h)??0})})}),s}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const r=_h(s),a=r!==this.boardSignature;this.boardSignature=r;const l=this.computeTargetPoses(s,n);let c=a||this.cards.size===0;if(!c){for(const u of this.cards.keys())if(!l.has(u)){c=!0;break}}if(!c){for(const u of l.keys())if(!this.cards.has(u)){c=!0;break}}for(const[u,d]of Array.from(this.cards.entries()))l.has(u)||(this.cardsGroup.remove(d.group),gt(d.group),this.cards.delete(u));const h=c||e<=0;for(const[u,d]of l.entries()){const p=this.getOrCreateCard(u,d);if(h)p.fromPos.set(d.x,d.y,d.z),p.toPos.set(d.x,d.y,d.z),p.arcHeight=0,p.group.position.copy(p.toPos);else{p.fromPos.copy(p.group.position),p.toPos.set(d.x,d.y,d.z);const m=p.fromPos.distanceTo(p.toPos);p.arcHeight=m>.05?d.arcOrder>0?.72+(d.arcOrder-1)*.08:.35:0}}this.animElapsed=0,this.animDuration=h?0:Math.max(.08,e/1e3),this.animDuration===0&&this.syncCards(1)}syncCards(t){const e=to(t),s=Math.sin(t*Math.PI);for(const i of this.cards.values()){const n=Bt(i.fromPos.x,i.toPos.x,e),r=Bt(i.fromPos.z,i.toPos.z,e),a=Bt(i.fromPos.y,i.toPos.y,e)+s*i.arcHeight;i.group.position.set(n,a,r)}}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncCards(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));for(const e of this.foundationFrames)e.emissiveIntensity=this.solved?.45+.35*Math.sin(this.clockSec*4):.15}dispose(){var t,e,s;gt(this.root),this.root.clear(),(t=this.cardBodyGeom)==null||t.dispose(),(e=this.cardFaceGeom)==null||e.dispose(),(s=this.cardSideMat)==null||s.dispose(),this.cardBodyGeom=null,this.cardFaceGeom=null,this.cardSideMat=null,be(this.cardFaceMaterials),be(this.labelMaterials),this.cards.clear(),this.foundationFrames=[]}}Ee("freecell",()=>new Tv);const ha=.06;function vh(o){const t=[...o.pieces??[]].sort((e,s)=>e.id.localeCompare(s.id)).map(e=>`${e.id}:${e.h}x${e.w}:${e.kind}`).join(";");return`${o.rows||5}x${o.cols||4}|${t}`}function Uo(o,t,e,s,i,n){const r=t+(s-1)*.5-(n-1)*.5,a=o+(e-1)*.5-(i-1)*.5;return[r,a]}function Av(o){switch(o){case"caocao":return{color:10033947,trimColor:16096779,height:.54,textColor:"#fef08a"};case"vertical":return{color:7158554,trimColor:4531214,height:.42,textColor:"#fef3c7"};case"horizontal":return{color:11561004,trimColor:7881761,height:.42,textColor:"#fffbeb"};case"soldier":default:return{color:14262105,trimColor:9592360,height:.38,textColor:"#271406"}}}class Rv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"blocksGroup",new st);v(this,"blocks",new Map);v(this,"exitThresholdMat",null);v(this,"rows",5);v(this,"cols",4);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"labelMaterials",new Map)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[6,12,8],shadowExtent:6}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.blocksGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,7.6,5.4],target:[0,0,.15],fov:40,maxPolarAngle:Math.PI*.47}}getIdBadgeMaterial(t,e){const s=`${t}:${e}`,i=this.labelMaterials.get(s);if(i)return i;const n=_e(128,128,(a,l,c)=>{a.fillStyle=e,a.font=t.length>1?"800 54px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2+2)}),r=new U({map:n,transparent:!0,roughness:.35,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(s,r),r}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.blocksGroup),this.blocksGroup.clear(),this.blocks.clear(),this.exitThresholdMat=null;const e=t.state;this.rows=e.rows||5,this.cols=e.cols||4,this.boardSignature=vh(e);const s=Q(this.cols+.16,.16,this.rows+.16,.06,2),i=new U({color:2495500,roughness:.72,metalness:.06}),n=new D(s,i);n.position.y=-.02,n.receiveShadow=!0,this.staticGroup.add(n);const r=Q(.92,.02,.92,.03,1),a=new U({color:3349265,roughness:.78}),l=new U({color:2889486,roughness:.78});for(let M=0;M<this.rows;M++)for(let x=0;x<this.cols;x++){const[T,E]=Uo(M,x,1,1,this.rows,this.cols),b=new D(r,(M+x)%2===0?a:l);b.position.set(T,ha-.005,E),b.receiveShadow=!0,this.staticGroup.add(b)}const c=new U({color:6038052,roughness:.44,metalness:.08}),h=.48,u=.34,d=this.cols*.5,p=this.rows*.5,m=new D(Q(this.cols+u*2,h,u,.05,2),c);m.position.set(0,h*.5-.06,-(p+u*.5)),m.castShadow=!0,m.receiveShadow=!0,this.staticGroup.add(m);const _=Q(u,h,this.rows+u*2,.05,2);for(const M of[-1,1]){const x=new D(_,c);x.position.set(M*(d+u*.5),h*.5-.06,0),x.castShadow=!0,x.receiveShadow=!0,this.staticGroup.add(x)}const g=1+u,f=Q(g,h,u,.05,2);for(const M of[-1,1]){const x=new D(f,c);x.position.set(M*(1+g*.5),h*.5-.06,p+u*.5),x.castShadow=!0,x.receiveShadow=!0,this.staticGroup.add(x)}this.exitThresholdMat=new U({color:16096779,emissive:16096779,emissiveIntensity:.72,roughness:.25,metalness:.4});const y=new D(Q(1.94,.05,.3,.02,1),this.exitThresholdMat);y.position.set(0,ha-.015,p+.16),this.staticGroup.add(y);for(const M of e.pieces??[]){const x=Av(M.kind),T=M.w-.08,E=M.h-.08,b=x.height,A=new st,w=Q(T,b,E,.06,2),S=new U({color:x.color,roughness:.36,metalness:M.kind==="caocao"?.16:.06}),C=new D(w,S);C.castShadow=!0,C.receiveShadow=!0,A.add(C);const G=Q(T-.1,.035,E-.1,.03,1),k=new U({color:x.trimColor,roughness:M.kind==="caocao"?.24:.55,metalness:M.kind==="caocao"?.65:.08}),O=new D(G,k);O.position.y=b*.5+.005,A.add(O);const H=new he(Math.min(T,E)*.68,Math.min(T,E)*.68),B=new D(H,this.getIdBadgeMaterial(M.id,x.textColor));B.rotation.x=-Math.PI/2,B.position.y=b*.5+.026,A.add(B);const[$,F]=Uo(M.r,M.c,M.h,M.w,this.rows,this.cols),Z=ha+b*.5;A.position.set($,Z,F),this.blocksGroup.add(A),this.blocks.set(M.id,{id:M.id,kind:M.kind,h:M.h,w:M.w,baseY:Z,group:A,fromX:$,fromZ:F,toX:$,toZ:F})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=vh(s)!==this.boardSignature||this.blocks.size===0;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";for(const c of s.pieces??[]){const h=this.blocks.get(c.id);if(!h)continue;const[u,d]=Uo(c.r,c.c,c.h,c.w,this.rows,this.cols);if(l)h.fromX=u,h.fromZ=d;else if(n.type==="slide"&&n.piece===c.id&&n.from){const[p,m]=Uo(n.from[0],n.from[1],c.h,c.w,this.rows,this.cols);h.fromX=p,h.fromZ=m}else h.fromX=h.group.position.x,h.fromZ=h.group.position.z;h.toX=u,h.toZ=d}this.animElapsed=0,this.animDuration=l?0:Math.max(.05,e/1e3),this.animDuration===0&&this.syncBlocks(1)}syncBlocks(t){const e=Me(t);for(const s of this.blocks.values())s.group.position.x=Bt(s.fromX,s.toX,e),s.group.position.z=Bt(s.fromZ,s.toZ,e)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncBlocks(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.exitThresholdMat&&(this.solved?(this.exitThresholdMat.color.setHex(1096065),this.exitThresholdMat.emissive.setHex(3462041),this.exitThresholdMat.emissiveIntensity=.85+.4*Math.sin(this.clockSec*5)):(this.exitThresholdMat.color.setHex(16096779),this.exitThresholdMat.emissive.setHex(16096779),this.exitThresholdMat.emissiveIntensity=.55+.2*Math.sin(this.clockSec*2.5)));const e=this.blocks.get("C");e&&(e.group.position.y=this.solved?e.baseY+Math.abs(Math.sin(this.clockSec*4.5))*.1:e.baseY)}dispose(){gt(this.root),this.root.clear(),be(this.labelMaterials),this.blocks.clear(),this.exitThresholdMat=null}}Ee("klotski",()=>new Rv);const Mh={LT1:15680580,LT2:3900150,MT:1096065,ST1:16096779,ST2:11032055,SQ:440020,PL:15485081},xh=.16,ua=.055;function yh(o){const t=(o.target_xy??[]).map(([s,i])=>`${Number(s).toFixed(4)},${Number(i).toFixed(4)}`).join(";"),e=(o.required_pieces??[]).join(",");return`t:${t}|r:${e}`}function da(o){if(!o||o.length===0)return{centerX:0,centerY:0,spanX:4,spanY:4};let t=1/0,e=-1/0,s=1/0,i=-1/0;for(const[n,r]of o)t=Math.min(t,n),e=Math.max(e,n),s=Math.min(s,r),i=Math.max(i,r);return{centerX:(t+e)*.5,centerY:(s+i)*.5,spanX:Math.max(1.5,e-t),spanY:Math.max(1.5,i-s)}}function Sh(o){if(o.length===0)return[0,0];let t=0,e=0;for(const[s,i]of o)t+=s,e+=i;return[t/o.length,e/o.length]}class Cv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"piecesGroup",new st);v(this,"pieces",new Map);v(this,"targetSilMat",null);v(this,"targetOutlineMat",null);v(this,"centerX",0);v(this,"centerY",0);v(this,"boardSignature","");v(this,"solved",!1);v(this,"failed",!1);v(this,"submitFailFlash",0);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"badgeGeom",null);v(this,"badgeMaterials",new Map)}init(t,e){const s=e.state,i=da(s.target_xy??[]),n=Math.max(4,i.spanX,i.spanY);xe(t,{backgroundHex:725536,keyPosition:[n*1.1,n*1.7,n*1.2],shadowExtent:Math.max(7,n*.9)}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.piecesGroup),this.badgeGeom=new he(.62,.62),this.badgeGeom.userData.shared=!0,this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=da(e.target_xy??[]),i=Math.max(4.2,s.spanX,s.spanY);return{position:[0,i*1.42,i*.86],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}getBadgeMaterial(t){const e=this.badgeMaterials.get(t);if(e)return e;const s=_e(128,128,(n,r,a)=>{n.fillStyle="rgba(255, 255, 255, 0.94)",n.font="800 42px ui-sans-serif, system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(15, 23, 42, 0.75)",n.shadowBlur=6,n.fillText(t,r/2,a/2)}),i=new U({map:s,transparent:!0,roughness:.3,depthWrite:!1});return i.userData.shared=!0,this.badgeMaterials.set(t,i),i}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.piecesGroup),this.piecesGroup.clear(),this.pieces.clear(),this.targetSilMat=null,this.targetOutlineMat=null;const e=t.state;this.boardSignature=yh(e);const s=e.target_xy??[],i=da(s);this.centerX=i.centerX,this.centerY=i.centerY;const n=i.spanX+2.8,r=i.spanY+2.8,a=Q(n,.24,r,.14,2),l=new U({color:1976635,roughness:.56,metalness:.34}),c=new D(a,l);c.position.y=-.12,c.receiveShadow=!0,this.staticGroup.add(c);const h=Q(n+.26,.16,r+.26,.16,2),u=new U({color:988970,roughness:.72,metalness:.24}),d=new D(h,u);if(d.position.y=-.18,d.receiveShadow=!0,this.staticGroup.add(d),s.length>=3){const p=new $n;s.forEach(([M,x],T)=>{const E=M-this.centerX,b=x-this.centerY;T===0?p.moveTo(E,b):p.lineTo(E,b)}),p.closePath();const m=new vn(p,{depth:.05,bevelEnabled:!1});this.targetSilMat=new U({color:988970,emissive:959977,emissiveIntensity:.28,roughness:.35,metalness:.15,transparent:!0,opacity:.78});const _=new D(m,this.targetSilMat);_.rotation.x=-Math.PI/2,_.position.y=.004,_.receiveShadow=!0,this.staticGroup.add(_);const g=s.map(([M,x])=>new N(M-this.centerX,ua+.012,-(x-this.centerY))),f=new Ue().setFromPoints(g);this.targetOutlineMat=new _n({color:3718648,transparent:!0,opacity:.92});const y=new Np(f,this.targetOutlineMat);this.staticGroup.add(y)}}buildPieceVisual(t,e){const s=t.vertices_xy??[],[i,n]=Sh(s),r=i-this.centerX,a=-(n-this.centerY),l=ua+.01+e*.005,c=new st,h=new $n;s.forEach(([M,x],T)=>{const E=M-i,b=x-n;T===0?h.moveTo(E,b):h.lineTo(E,b)}),s.length>=3&&h.closePath();const u=new vn(h,{depth:xh,bevelEnabled:!0,bevelThickness:.02,bevelSize:.018,bevelSegments:2});u.computeVertexNormals();const d=Mh[t.id]??9741240,p=new ms({color:d,roughness:.14,metalness:.06,clearcoat:.72,clearcoatRoughness:.12,transparent:!0,opacity:.92}),m=new D(u,p);m.rotation.x=-Math.PI/2,m.castShadow=!0,m.receiveShadow=!0,c.add(m);const _=new Ul(u,24),g=new _n({color:16317180,transparent:!0,opacity:.55}),f=new gr(_,g);f.rotation.x=-Math.PI/2,c.add(f);const y=new D(this.badgeGeom,this.getBadgeMaterial(t.id));return y.rotation.x=-Math.PI/2,y.position.y=xh+.024,c.add(y),c.position.set(r,l,a),this.piecesGroup.add(c),{id:t.id,poseSig:`${t.angle}|${t.flipped}|${s.map(M=>M.map(x=>x.toFixed(3)).join(",")).join(";")}`,group:c,bodyMat:p,outlineMat:g,fromPos:new N(r,l,a),toPos:new N(r,l,a),isNewDrop:!1}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed,n.type==="submit_fail"&&e>0&&(this.submitFailFlash=1);const a=yh(s)!==this.boardSignature;a&&this.rebuildBoard(t);const l=s.placed??[],c=new Set(l.map(d=>d.id));for(const[d,p]of Array.from(this.pieces.entries()))c.has(d)||(this.piecesGroup.remove(p.group),gt(p.group),this.pieces.delete(d));const h=new Set(Array.isArray(n.pieces)?n.pieces:[]),u=a||e<=0;l.forEach((d,p)=>{const m=d.vertices_xy??[];if(m.length<3)return;const[_,g]=Sh(m),f=_-this.centerX,y=-(g-this.centerY),M=ua+.01+p*.005,x=`${d.angle}|${d.flipped}|${m.map(b=>b.map(A=>A.toFixed(3)).join(",")).join(";")}`;let T=this.pieces.get(d.id),E=!1;(!T||T.poseSig!==x)&&(T&&(this.piecesGroup.remove(T.group),gt(T.group),this.pieces.delete(d.id)),T=this.buildPieceVisual(d,p),this.pieces.set(d.id,T),E=!0),u?(T.fromPos.set(f,M,y),T.toPos.set(f,M,y),T.isNewDrop=!1,T.group.position.set(f,M,y)):E||h.has(d.id)?(T.fromPos.set(f,M+.65,y),T.toPos.set(f,M,y),T.isNewDrop=!0,T.group.position.copy(T.fromPos)):(T.fromPos.copy(T.group.position),T.toPos.set(f,M,y),T.isNewDrop=!1),d.overlaps?(T.outlineMat.color.setHex(15680580),T.outlineMat.opacity=1,T.bodyMat.emissive.setHex(10033947),T.bodyMat.emissiveIntensity=.45):d.out_of_bounds?(T.outlineMat.color.setHex(16096779),T.outlineMat.opacity=.95,T.bodyMat.emissive.setHex(9584654),T.bodyMat.emissiveIntensity=.35):(T.outlineMat.color.setHex(16317180),T.outlineMat.opacity=.55,T.bodyMat.emissive.setHex(this.solved?Mh[d.id]??1096065:0),T.bodyMat.emissiveIntensity=this.solved?.25:0)}),this.animElapsed=0,this.animDuration=u?0:Math.max(.06,e/1e3),this.animDuration===0&&this.syncPieces(1)}syncPieces(t){const e=Me(t);for(const s of this.pieces.values())if(s.group.position.set(Bt(s.fromPos.x,s.toPos.x,e),Bt(s.fromPos.y,s.toPos.y,e),Bt(s.fromPos.z,s.toPos.z,e)),s.isNewDrop){const i=Bt(.85,1,e);s.group.scale.set(i,i,i)}else s.group.scale.set(1,1,1)}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncPieces(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.submitFailFlash>0&&(this.submitFailFlash=Math.max(0,this.submitFailFlash-t*1.8)),this.targetSilMat&&this.targetOutlineMat)if(this.solved){const e=.55+.4*Math.sin(this.clockSec*4.2);this.targetSilMat.emissive.setHex(16498468),this.targetSilMat.emissiveIntensity=e*.7,this.targetOutlineMat.color.setHex(16638023)}else this.submitFailFlash>0||this.failed?(this.targetSilMat.emissive.setHex(15680580),this.targetSilMat.emissiveIntensity=this.failed?.45:.28+.5*this.submitFailFlash,this.targetOutlineMat.color.setHex(16281969)):(this.targetSilMat.emissive.setHex(959977),this.targetSilMat.emissiveIntensity=.24+.1*Math.sin(this.clockSec*2.2),this.targetOutlineMat.color.setHex(3718648))}dispose(){var t;gt(this.root),this.root.clear(),(t=this.badgeGeom)==null||t.dispose(),this.badgeGeom=null,be(this.badgeMaterials),this.pieces.clear(),this.targetSilMat=null,this.targetOutlineMat=null}}Ee("tangram",()=>new Cv);const wh=[3718648,3462041,10980346,16020150,16436245,6333946,3003583,16486972,12616956,10741301],bh=["#7dd3fc","#6ee7b7","#c4b5fd","#f9a8d4","#fde047","#93c5fd","#5eead4","#fdba74","#d8b4fe","#bef264"],$i=.28,ko=.56;function Eh(o){return`${o.rows||5}x${o.cols||5}|a:${o.atom_count??0}|m:${o.max_rays??0}`}function Pv(o){const t=Math.max(0,(o??1)-1);return wh[t%wh.length]}function Dv(o){const t=Math.max(0,(o??1)-1);return bh[t%bh.length]}function Th(o,t){return o==="HIT"?15680580:o==="REFLECT"?16096779:Pv(t)}class Gv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"portsGroup",new st);v(this,"guessesGroup",new st);v(this,"secretGroup",new st);v(this,"raysGroup",new st);v(this,"portVisuals",new Map);v(this,"guessMeshes",new Map);v(this,"atomMeshes",[]);v(this,"laserPaths",[]);v(this,"rows",5);v(this,"cols",5);v(this,"boardSignature","");v(this,"prevRayCount",0);v(this,"prevRayPathKeys",new Set);v(this,"solved",!1);v(this,"failed",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"portHousingGeom",null);v(this,"portEmitterGeom",null);v(this,"portLabelPlaneGeom",null);v(this,"badgePlaneGeom",null);v(this,"guessOctGeom",null);v(this,"guessRingGeom",null);v(this,"submittedRingGeom",null);v(this,"atomCoreGeom",null);v(this,"atomHaloGeom",null);v(this,"unitCylinderGeom",null);v(this,"laserJointGeom",null);v(this,"photonGeom",null);v(this,"guessCoreMat",null);v(this,"guessRingMat",null);v(this,"submittedPassMat",null);v(this,"submittedFailMat",null);v(this,"atomCoreMat",null);v(this,"atomCoreSolvedMat",null);v(this,"atomHaloMat",null);v(this,"photonMat",null);v(this,"portLabelMaterials",new Map);v(this,"badgeMaterials",new Map);v(this,"laserMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(5,s.rows||5,s.cols||5);xe(t,{backgroundHex:462104,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.portsGroup),this.root.add(this.guessesGroup),this.root.add(this.secretGroup),this.root.add(this.raysGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||5,e.cols||5);return{position:[0,s*1.24+.8,s*.98+.6],target:[0,.1,0],fov:42,maxPolarAngle:Math.PI*.47}}initSharedAssets(){this.portHousingGeom=Q(.46,.24,.34,.04,2),this.portHousingGeom.userData.shared=!0,this.portEmitterGeom=new re(.11,.13,.18,16),this.portEmitterGeom.userData.shared=!0,this.portLabelPlaneGeom=new he(.56,.56),this.portLabelPlaneGeom.userData.shared=!0,this.badgePlaneGeom=new he(.42,.42),this.badgePlaneGeom.userData.shared=!0,this.guessOctGeom=new Mr(.2,0),this.guessOctGeom.userData.shared=!0,this.guessRingGeom=new de(.28,.032,10,24),this.guessRingGeom.rotateX(Math.PI/2),this.guessRingGeom.userData.shared=!0,this.submittedRingGeom=new de(.36,.036,10,28),this.submittedRingGeom.rotateX(Math.PI/2),this.submittedRingGeom.userData.shared=!0,this.atomCoreGeom=new Re(.25,20,16),this.atomCoreGeom.userData.shared=!0,this.atomHaloGeom=new de(.34,.024,10,28),this.atomHaloGeom.userData.shared=!0,this.unitCylinderGeom=new re(1,1,1,12),this.unitCylinderGeom.userData.shared=!0,this.laserJointGeom=new Re(.055,12,10),this.laserJointGeom.userData.shared=!0,this.photonGeom=new Re(.088,14,10),this.photonGeom.userData.shared=!0,this.guessCoreMat=new U({color:3718648,emissive:959977,emissiveIntensity:.72,roughness:.2,metalness:.3,transparent:!0,opacity:.88}),this.guessCoreMat.userData.shared=!0,this.guessRingMat=new U({color:8246268,emissive:3718648,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.8}),this.guessRingMat.userData.shared=!0,this.submittedPassMat=new U({color:1096065,emissive:3462041,emissiveIntensity:.85,roughness:.2,metalness:.35}),this.submittedPassMat.userData.shared=!0,this.submittedFailMat=new U({color:16347926,emissive:15680580,emissiveIntensity:.85,roughness:.25,metalness:.3}),this.submittedFailMat.userData.shared=!0,this.atomCoreMat=new U({color:9133302,emissive:1096065,emissiveIntensity:.9,roughness:.14,metalness:.35}),this.atomCoreMat.userData.shared=!0,this.atomCoreSolvedMat=new U({color:1096065,emissive:3462041,emissiveIntensity:1.05,roughness:.14,metalness:.35}),this.atomCoreSolvedMat.userData.shared=!0,this.atomHaloMat=new U({color:10980346,emissive:9133302,emissiveIntensity:.85,roughness:.2,transparent:!0,opacity:.85}),this.atomHaloMat.userData.shared=!0,this.photonMat=new U({color:16777215,emissive:16777215,emissiveIntensity:1.35,roughness:.1}),this.photonMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}portWorldInfo(t){const e=t[0],s=Number(t.slice(1)),i=this.cols/2,n=this.rows/2;if(e==="T"){const a=s-(this.cols-1)/2;return{wx:a,wz:-n-.22,lx:a,lz:-n-.66,rotY:0,nozzleX:a,nozzleZ:-n-.04}}if(e==="B"){const a=s-(this.cols-1)/2;return{wx:a,wz:n+.22,lx:a,lz:n+.66,rotY:0,nozzleX:a,nozzleZ:n+.04}}if(e==="L"){const a=s-(this.rows-1)/2;return{wx:-i-.22,wz:a,lx:-i-.66,lz:a,rotY:Math.PI/2,nozzleX:-i-.04,nozzleZ:a}}const r=s-(this.rows-1)/2;return{wx:i+.22,wz:r,lx:i+.66,lz:r,rotY:Math.PI/2,nozzleX:i+.04,nozzleZ:r}}getPortIdMaterial(t){const e=this.portLabelMaterials.get(t);if(e)return e;const s=_e(96,96,(n,r,a)=>{n.fillStyle="#94a3b8",n.font="700 38px ui-monospace, SFMono-Regular, Menlo, monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,r/2,a/2)}),i=new U({map:s,transparent:!0,roughness:.4,depthWrite:!1});return i.userData.shared=!0,this.portLabelMaterials.set(t,i),i}getOutcomeBadgeMaterial(t,e,s){const i=`${t}|${e}|${s??""}`,n=this.badgeMaterials.get(i);if(n)return n;let r="#f8fafc",a="rgba(15, 23, 42, 0.9)",l="#64748b";e==="HIT"?(r="#fecaca",a="rgba(153, 27, 27, 0.92)",l="#f87171"):e==="REFLECT"?(r="#fef3c7",a="rgba(146, 64, 14, 0.92)",l="#fbbf24"):(r=Dv(s),a="rgba(15, 23, 42, 0.92)",l=r);const c=_e(128,128,(u,d,p)=>{u.beginPath(),u.arc(d/2,p/2,54,0,Math.PI*2),u.fillStyle=a,u.fill(),u.lineWidth=6,u.strokeStyle=l,u.stroke(),u.fillStyle=r,u.font=t.length>1?"800 54px ui-sans-serif, system-ui, sans-serif":"800 66px ui-sans-serif, system-ui, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText(t,d/2,p/2+2)}),h=new U({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.45,transparent:!0,roughness:.25,depthWrite:!1});return h.userData.shared=!0,this.badgeMaterials.set(i,h),h}getLaserMaterial(t){const e=`laser:${t}`,s=this.laserMaterials.get(e);if(s)return s;const i=new U({color:t,emissive:t,emissiveIntensity:1.05,roughness:.16,metalness:.2,transparent:!0,opacity:.94});return i.userData.shared=!0,this.laserMaterials.set(e,i),i}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.portsGroup),this.portsGroup.clear(),gt(this.guessesGroup),this.guessesGroup.clear(),gt(this.secretGroup),this.secretGroup.clear(),gt(this.raysGroup),this.raysGroup.clear(),this.portVisuals.clear(),this.guessMeshes.clear(),this.atomMeshes=[],this.laserPaths=[],this.prevRayPathKeys.clear();const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5),this.boardSignature=Eh(e);const s=Q(this.cols+2.1,.26,this.rows+2.1,.2,2),i=new U({color:988970,roughness:.55,metalness:.42}),n=new D(s,i);n.position.y=-.15,n.receiveShadow=!0,this.staticGroup.add(n);const r=new U({color:6583435,roughness:.28,metalness:.82}),a=.14,l=.16,c=Q(this.cols+l*2,a,l,.03,1),h=Q(l,a,this.rows+l*2,.03,1);for(const x of[-1,1]){const T=new D(c,r);T.position.set(0,.04,x*(this.rows/2+l/2)),T.castShadow=!0,T.receiveShadow=!0,this.staticGroup.add(T);const E=new D(h,r);E.position.set(x*(this.cols/2+l/2),.04,0),E.castShadow=!0,E.receiveShadow=!0,this.staticGroup.add(E)}const u=Q(.92,.04,.92,.03,1),d=new U({color:1120295,roughness:.62,metalness:.2}),p=new U({color:725536,roughness:.62,metalness:.2});for(let x=0;x<this.rows;x++)for(let T=0;T<this.cols;T++){const[E,b]=this.gridToWorld(x,T),A=new D(u,(x+T)%2===0?d:p);A.position.set(E,0,b),A.receiveShadow=!0,this.staticGroup.add(A)}const m=Q(this.cols+.04,ko,this.rows+.04,.06,2),_=new ms({color:988970,roughness:.14,metalness:.1,transmission:.25,transparent:!0,opacity:.28,depthWrite:!1,clearcoat:.85,clearcoatRoughness:.12}),g=new D(m,_);g.position.y=ko*.5+.02,this.staticGroup.add(g);const f=new jt(this.cols+.04,ko,this.rows+.04),y=new gr(new Ul(f),new _n({color:3718648,transparent:!0,opacity:.35}));f.dispose(),y.position.y=ko*.5+.02,this.staticGroup.add(y);const M=[];for(let x=0;x<this.cols;x++)M.push(`T${x}`);for(let x=0;x<this.cols;x++)M.push(`B${x}`);for(let x=0;x<this.rows;x++)M.push(`L${x}`);for(let x=0;x<this.rows;x++)M.push(`R${x}`);for(const x of M){const T=this.portWorldInfo(x),E=new U({color:3359061,roughness:.35,metalness:.72}),b=new D(this.portHousingGeom,E);b.position.set(T.wx,.12,T.wz),b.rotation.y=T.rotY,b.castShadow=!0,b.receiveShadow=!0,this.portsGroup.add(b);const A=new U({color:1976635,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.45}),w=new D(this.portEmitterGeom,A);w.position.set(T.wx,.24,T.wz),this.portsGroup.add(w);const S=new D(this.badgePlaneGeom,this.getOutcomeBadgeMaterial(".","IDLE",null));S.rotation.x=-Math.PI/2,S.position.set(T.wx,.34,T.wz),S.visible=!1,this.portsGroup.add(S);const C=new D(this.portLabelPlaneGeom,this.getPortIdMaterial(x));C.rotation.x=-Math.PI/2,C.position.set(T.lx,.01,T.lz),this.portsGroup.add(C),this.portVisuals.set(x,{port:x,housingMat:E,emitterMat:A,badgeMesh:S,worldX:T.wx,worldZ:T.wz})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed;const a=Eh(s)!==this.boardSignature||this.portVisuals.size===0;a&&this.rebuildBoard(t);const l=s.rays??[],c=a||e<=0||l.length<this.prevRayCount||(i.total_steps??0)===0;this.prevRayCount=l.length;const h=s.ports??{};for(const[d,p]of this.portVisuals.entries()){const m=h[d];if(!m){p.housingMat.color.setHex(3359061),p.emitterMat.color.setHex(1976635),p.emitterMat.emissive.setHex(0),p.emitterMat.emissiveIntensity=0,p.badgeMesh.visible=!1;continue}const _=Th(m.outcome,m.detour_id);p.housingMat.color.setHex(4674921),p.emitterMat.color.setHex(_),p.emitterMat.emissive.setHex(_),p.emitterMat.emissiveIntensity=n.type==="fire"&&(n.port===d||n.exit_port===d)?1.25:.78,p.badgeMesh.material=this.getOutcomeBadgeMaterial(m.label,m.outcome,m.detour_id),p.badgeMesh.visible=!0}gt(this.guessesGroup),this.guessesGroup.clear(),this.guessMeshes.clear();for(const[d,p]of s.guesses??[]){const[m,_]=this.gridToWorld(d,p),g=new st;g.position.set(m,.25,_);const f=new D(this.guessOctGeom,this.guessCoreMat);f.castShadow=!0,g.add(f);const y=new D(this.guessRingGeom,this.guessRingMat);y.position.y=-.14,g.add(y),this.guessesGroup.add(g),this.guessMeshes.set(`${d},${p}`,g)}if(Array.isArray(s.submitted_atoms)){const d=this.solved?this.submittedPassMat:this.submittedFailMat;for(const[p,m]of s.submitted_atoms){const[_,g]=this.gridToWorld(p,m),f=new D(this.submittedRingGeom,d);f.position.set(_,.06,g),this.guessesGroup.add(f)}}if(gt(this.secretGroup),this.secretGroup.clear(),this.atomMeshes=[],Array.isArray(s.atoms)){const d=this.solved?this.atomCoreSolvedMat:this.atomCoreMat;for(const[p,m]of s.atoms){const[_,g]=this.gridToWorld(p,m),f=new st;f.position.set(_,.3,g);const y=new D(this.atomCoreGeom,d);y.castShadow=!0,f.add(y);const M=new D(this.atomHaloGeom,this.atomHaloMat);M.rotation.x=Math.PI/3,f.add(M);const x=new D(this.atomHaloGeom,this.atomHaloMat);x.rotation.x=-Math.PI/3,x.rotation.y=Math.PI/4,f.add(x),this.secretGroup.add(f),this.atomMeshes.push(f)}}gt(this.raysGroup),this.raysGroup.clear(),this.laserPaths=[];const u=new Set;Array.isArray(s.ray_paths)&&s.ray_paths.forEach((d,p)=>{u.add(d.port);const m=!c&&!this.prevRayPathKeys.has(d.port),_=this.buildLaserPathVisual(d,p,m);_&&(this.raysGroup.add(_.group),this.laserPaths.push(_))}),this.prevRayPathKeys=u,this.animElapsed=0,this.animDuration=!c&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}buildLaserPathVisual(t,e,s){const i=t.path??[];if(i.length===0)return null;const n=Th(t.result,t.detour_id),r=this.getLaserMaterial(n),a=new st,l=[];if(i.length===1){const p=this.portWorldInfo(t.port),m=new N(p.wx,$i,p.wz),_=new N(p.nozzleX,$i+.08,p.nozzleZ),g=new N(p.wx,$i+.02,p.wz);l.push(m,_,g)}else i.forEach(([p,m],_)=>{const[g,f]=this.gridToWorld(p,m);if(_===0){const y=this.portWorldInfo(t.port);l.push(new N(y.wx,$i,y.wz))}else if(_===i.length-1&&t.exit_port){const y=this.portWorldInfo(t.exit_port);l.push(new N(y.wx,$i,y.wz))}else l.push(new N(g,$i,f))});const c=[0];let h=0;for(let p=0;p<l.length-1;p++){const m=new D(this.unitCylinderGeom,r);pr(m,l[p],l[p+1],.042),a.add(m);const _=new D(this.laserJointGeom,r);_.position.copy(l[p]),a.add(_),h+=l[p].distanceTo(l[p+1]),c.push(h)}const u=new D(this.laserJointGeom,r);u.position.copy(l[l.length-1]),a.add(u);const d=new D(this.photonGeom,this.photonMat);return d.position.copy(l[0]),a.add(d),{group:a,points:l,cumLen:c,totalLen:Math.max(.01,h),photonMesh:d,speed:2.8,phaseOffset:e*.37,isNew:s}}samplePathPoint(t,e){const s=Ie(e,0,1)*t.totalLen,{points:i,cumLen:n}=t;for(let r=0;r<i.length-1;r++)if(s<=n[r+1]+1e-6){const a=Math.max(1e-6,n[r+1]-n[r]),l=Ie((s-n[r])/a,0,1);return new N().lerpVectors(i[r],i[r+1],l)}return i[i.length-1].clone()}syncAnimation(t){const e=Me(t);for(const s of this.laserPaths)if(s.isNew&&t<1){const i=Bt(.15,1,e);s.group.scale.set(i,1,i)}else s.group.scale.set(1,1,1)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));let e=0;for(const s of this.guessMeshes.values())s.position.y=.25+Math.sin(this.clockSec*2.6+e*.7)*.035,s.rotation.y=this.clockSec*1.1+e*.5,e++;this.atomMeshes.forEach((s,i)=>{s.rotation.y=this.clockSec*1.4+i;const n=1+.06*Math.sin(this.clockSec*4+i);s.scale.set(n,n,n)});for(const s of this.laserPaths){const i=(this.clockSec*s.speed/s.totalLen+s.phaseOffset)%1,n=this.samplePathPoint(s,i);s.photonMesh.position.copy(n)}if(this.failed)for(const s of this.portVisuals.values())s.badgeMesh.visible&&(s.emitterMat.emissiveIntensity=.65+.25*Math.sin(this.clockSec*5))}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,p,m,_,g,f,y,M,x;gt(this.root),this.root.clear(),(t=this.portHousingGeom)==null||t.dispose(),(e=this.portEmitterGeom)==null||e.dispose(),(s=this.portLabelPlaneGeom)==null||s.dispose(),(i=this.badgePlaneGeom)==null||i.dispose(),(n=this.guessOctGeom)==null||n.dispose(),(r=this.guessRingGeom)==null||r.dispose(),(a=this.submittedRingGeom)==null||a.dispose(),(l=this.atomCoreGeom)==null||l.dispose(),(c=this.atomHaloGeom)==null||c.dispose(),(h=this.unitCylinderGeom)==null||h.dispose(),(u=this.laserJointGeom)==null||u.dispose(),(d=this.photonGeom)==null||d.dispose(),(p=this.guessCoreMat)==null||p.dispose(),(m=this.guessRingMat)==null||m.dispose(),(_=this.submittedPassMat)==null||_.dispose(),(g=this.submittedFailMat)==null||g.dispose(),(f=this.atomCoreMat)==null||f.dispose(),(y=this.atomCoreSolvedMat)==null||y.dispose(),(M=this.atomHaloMat)==null||M.dispose(),(x=this.photonMat)==null||x.dispose(),this.portHousingGeom=null,this.portEmitterGeom=null,this.portLabelPlaneGeom=null,this.badgePlaneGeom=null,this.guessOctGeom=null,this.guessRingGeom=null,this.submittedRingGeom=null,this.atomCoreGeom=null,this.atomHaloGeom=null,this.unitCylinderGeom=null,this.laserJointGeom=null,this.photonGeom=null,this.guessCoreMat=null,this.guessRingMat=null,this.submittedPassMat=null,this.submittedFailMat=null,this.atomCoreMat=null,this.atomCoreSolvedMat=null,this.atomHaloMat=null,this.photonMat=null,be(this.portLabelMaterials),be(this.badgeMaterials),be(this.laserMaterials),this.portVisuals.clear(),this.guessMeshes.clear(),this.atomMeshes=[],this.laserPaths=[]}}Ee("blackbox",()=>new Gv);const Ah=[3718648,16020150,16436245,10980346,3003583,16486972,6333946,10741301],Iv=.24,Bo=.16;function Rh(o){const t=[...o.islands??[]].sort((e,s)=>e.r-s.r||e.c-s.c).map(e=>`${e.r},${e.c}:${e.target}`).join(";");return`${o.rows||7}x${o.cols||7}|${t}`}function Ch(o,t,e,s){return`${o},${t}-${e},${s}`}class Lv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"islandsGroup",new st);v(this,"bridgesGroup",new st);v(this,"waterMesh",null);v(this,"islandVisuals",new Map);v(this,"bridgeVisuals",new Map);v(this,"prevBridgeCounts",new Map);v(this,"rows",7);v(this,"cols",7);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"reefGeom",null);v(this,"islandGeom",null);v(this,"ringGeom",null);v(this,"digitDiscGeom",null);v(this,"unitBeamGeom",null);v(this,"unitCableGeom",null);v(this,"pierPostGeom",null);v(this,"reefMat",null);v(this,"steelCableMat",null);v(this,"digitMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(7,s.rows||7,s.cols||7);xe(t,{backgroundHex:463910,fogHex:463910,fogNear:28,fogFar:88,keyPosition:[i*.9,i*1.4,i*1],shadowExtent:i*.85}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.islandsGroup),this.root.add(this.bridgesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(6,e.rows||7,e.cols||7);return{position:[0,s*1.15+.8,s*.88+.6],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.reefGeom=new re(.41,.48,.18,22),this.reefGeom.userData.shared=!0,this.islandGeom=new re(.35,.4,.24,24),this.islandGeom.userData.shared=!0,this.ringGeom=new de(.44,.026,10,28),this.ringGeom.rotateX(Math.PI/2),this.ringGeom.userData.shared=!0,this.digitDiscGeom=new he(.54,.54),this.digitDiscGeom.userData.shared=!0,this.unitBeamGeom=new jt(1,.075,.14),this.unitBeamGeom.userData.shared=!0,this.unitCableGeom=new re(1,1,1,10),this.unitCableGeom.userData.shared=!0,this.pierPostGeom=new re(.032,.038,.22,10),this.pierPostGeom.userData.shared=!0,this.reefMat=new U({color:3359061,roughness:.86,metalness:.08}),this.reefMat.userData.shared=!0,this.steelCableMat=new U({color:9741240,roughness:.28,metalness:.78}),this.steelCableMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}getDegreeDigitMaterial(t,e){const s=`${t}:${e}`,i=this.digitMaterials.get(s);if(i)return i;let n="rgba(241, 232, 212, 0.92)",r="#1e293b",a="#94a3b8",l=0,c=0;e==="solved"||e==="satisfied"?(n="rgba(6, 78, 59, 0.95)",r="#6ee7b7",a="#10b981",l=1096065,c=e==="solved"?.65:.48):e==="over"&&(n="rgba(127, 29, 29, 0.95)",r="#fecaca",a="#ef4444",l=15680580,c=.65);const h=_e(128,128,(d,p,m)=>{d.beginPath(),d.arc(p/2,m/2,54,0,Math.PI*2),d.fillStyle=n,d.fill(),d.lineWidth=7,d.strokeStyle=a,d.stroke(),d.fillStyle=r,d.font="800 68px ui-sans-serif, system-ui, -apple-system, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(String(t),p/2,m/2+2)}),u=new U({map:h,emissive:l,emissiveMap:l?h:null,emissiveIntensity:c,transparent:!0,roughness:.3,depthWrite:!1});return u.userData.shared=!0,this.digitMaterials.set(s,u),u}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.islandsGroup),this.islandsGroup.clear(),gt(this.bridgesGroup),this.bridgesGroup.clear(),this.waterMesh=null,this.islandVisuals.clear(),this.bridgeVisuals.clear(),this.prevBridgeCounts.clear();const e=t.state;this.rows=Math.max(2,e.rows||7),this.cols=Math.max(2,e.cols||7),this.boardSignature=Rh(e);const s=this.cols+1.8,i=this.rows+1.8,n=new D(Q(s+.36,.24,i+.36,.2,2),new U({color:400692,roughness:.85,metalness:.14}));n.position.y=-.22,n.receiveShadow=!0,this.staticGroup.add(n);const r=new ms({color:165063,emissive:805486,emissiveIntensity:.32,roughness:.16,metalness:.08,clearcoat:.85,clearcoatRoughness:.14,transparent:!0,opacity:.78});this.waterMesh=new D(Q(s,.12,i,.14,2),r),this.waterMesh.position.y=-.06,this.waterMesh.receiveShadow=!0,this.staticGroup.add(this.waterMesh);const a=new yf(Math.max(this.rows,this.cols),Math.max(this.rows,this.cols),959977,481669);a.position.y=-.02;const l=a.material;l.transparent=!0,l.opacity=.22,this.staticGroup.add(a);for(const c of e.islands??[]){const[h,u]=this.gridToWorld(c.r,c.c),d=new st;d.position.set(h,0,u);const p=new D(this.reefGeom,this.reefMat);p.position.y=.02,p.receiveShadow=!0,d.add(p);const m=new U({color:14074789,roughness:.65,metalness:.05}),_=new D(this.islandGeom,m);_.position.y=.12,_.castShadow=!0,_.receiveShadow=!0,d.add(_);const g=new U({color:4674921,emissive:0,emissiveIntensity:0,roughness:.3,metalness:.35}),f=new D(this.ringGeom,g);f.position.y=.02,d.add(f);const y=new D(this.digitDiscGeom,this.getDegreeDigitMaterial(c.target,"normal"));y.rotation.x=-Math.PI/2,y.position.y=Iv+.008,d.add(y),this.islandsGroup.add(d),this.islandVisuals.set(c.id,{id:c.id,r:c.r,c:c.c,target:c.target,badgeMesh:y,ringMat:g,islandBodyMat:m})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Rh(s)!==this.boardSignature||this.islandVisuals.size===0;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";for(const h of s.islands??[]){const u=this.islandVisuals.get(h.id);if(!u)continue;let d="normal";if(this.solved?d="solved":h.current>h.target?d="over":h.current===h.target&&(d="satisfied"),u.badgeMesh.material=this.getDegreeDigitMaterial(h.target,d),this.solved)u.ringMat.color.setHex(1096065),u.ringMat.emissive.setHex(3462041),u.ringMat.emissiveIntensity=.8,u.islandBodyMat.color.setHex(14870768);else if(h.current>h.target)u.ringMat.color.setHex(15680580),u.ringMat.emissive.setHex(15680580),u.ringMat.emissiveIntensity=.85,u.islandBodyMat.color.setHex(16557477);else if(h.current>0){const p=Ah[h.component%Ah.length];u.ringMat.color.setHex(p),u.ringMat.emissive.setHex(p),u.ringMat.emissiveIntensity=h.current===h.target?.62:.4,u.islandBodyMat.color.setHex(14074789)}else u.ringMat.color.setHex(4674921),u.ringMat.emissive.setHex(0),u.ringMat.emissiveIntensity=0,u.islandBodyMat.color.setHex(14074789)}gt(this.bridgesGroup),this.bridgesGroup.clear(),this.bridgeVisuals.clear();const c=new Map;for(const h of s.bridges??[]){const u=Ch(h.r1,h.c1,h.r2,h.c2);c.set(u,h.count);const d=this.prevBridgeCounts.get(u)??0,p=!l&&h.count>d,m=this.createBridgeVisual(h,p);this.bridgesGroup.add(m.group),this.bridgeVisuals.set(u,m)}this.prevBridgeCounts=c,this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}createBridgeVisual(t,e){const[s,i]=this.gridToWorld(t.r1,t.c1),[n,r]=this.gridToWorld(t.r2,t.c2),a=t.r1===t.r2,l=Math.hypot(n-s,r-i),c=Math.max(.24,l-.56),h=new st;h.position.set((s+n)*.5,Bo,(i+r)*.5),a||(h.rotation.y=Math.PI/2);const u=new U({color:this.solved?1096065:e?3718648:12750428,emissive:this.solved?366185:e?165063:0,emissiveIntensity:this.solved?.35:e?.45:0,roughness:.42,metalness:.16}),d=t.count>=2?[-.13,.13]:[0];for(const p of d){const m=new D(this.unitBeamGeom,u);m.position.set(0,0,p),m.scale.set(c,1,1),m.castShadow=!0,m.receiveShadow=!0,h.add(m);const _=c*.44,g=new D(this.pierPostGeom,this.steelCableMat);g.position.set(-_,.06,p),h.add(g);const f=new D(this.pierPostGeom,this.steelCableMat);f.position.set(_,.06,p),h.add(f);const y=new D(this.unitCableGeom,this.steelCableMat);pr(y,new N(-_,.15,p),new N(_,.15,p),.02),h.add(y)}return{key:Ch(t.r1,t.c1,t.r2,t.c2),group:h,count:t.count,isNew:e,beamMat:u}}syncAnimation(t){const e=Me(t);for(const s of this.bridgeVisuals.values())if(s.isNew&&t<1){const i=Bt(.08,1,e);s.group.scale.set(i,Bt(.5,1,e),1),s.group.position.y=Bt(Bo+.18,Bo,e)}else s.group.scale.set(1,1,1),s.group.position.y=Bo}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.waterMesh&&(this.waterMesh.position.y=-.06+Math.sin(this.clockSec*1.4)*.012),this.solved){const e=.25+.25*Math.sin(this.clockSec*3.8);for(const s of this.bridgeVisuals.values())s.beamMat.emissiveIntensity=e}}dispose(){var t,e,s,i,n,r,a,l,c;gt(this.root),this.root.clear(),(t=this.reefGeom)==null||t.dispose(),(e=this.islandGeom)==null||e.dispose(),(s=this.ringGeom)==null||s.dispose(),(i=this.digitDiscGeom)==null||i.dispose(),(n=this.unitBeamGeom)==null||n.dispose(),(r=this.unitCableGeom)==null||r.dispose(),(a=this.pierPostGeom)==null||a.dispose(),(l=this.reefMat)==null||l.dispose(),(c=this.steelCableMat)==null||c.dispose(),this.reefGeom=null,this.islandGeom=null,this.ringGeom=null,this.digitDiscGeom=null,this.unitBeamGeom=null,this.unitCableGeom=null,this.pierPostGeom=null,this.reefMat=null,this.steelCableMat=null,this.waterMesh=null,be(this.digitMaterials),this.islandVisuals.clear(),this.bridgeVisuals.clear()}}Ee("bridges",()=>new Lv);const Xi=.06;function Ph(o){const t=(o.clues??[]).map(e=>(e??[]).map(s=>s==null?".":String(s)).join("")).join("/");return`${o.rows||5}x${o.cols||5}|${t}`}function Fo(o,t){return`${o},${t}`}class Nv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"cluesGroup",new st);v(this,"edgesGroup",new st);v(this,"verticesGroup",new st);v(this,"clueVisuals",[]);v(this,"hEdgeVisuals",[]);v(this,"vEdgeVisuals",[]);v(this,"vertexVisuals",[]);v(this,"rows",5);v(this,"cols",5);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"pillarGeom",null);v(this,"digitPlaneGeom",null);v(this,"edgeTubeGeom",null);v(this,"offBarGeom",null);v(this,"vertexGeom",null);v(this,"errRingGeom",null);v(this,"offMat",null);v(this,"errRingMat",null);v(this,"clueDigitMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(5,s.rows||5,s.cols||5);xe(t,{backgroundHex:593693,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.85}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.edgesGroup),this.root.add(this.verticesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||5,e.cols||5);return{position:[0,s*1.18+.7,s*.84+.5],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.pillarGeom=Q(.66,.16,.66,.05,2),this.pillarGeom.userData.shared=!0,this.digitPlaneGeom=new he(.54,.54),this.digitPlaneGeom.userData.shared=!0,this.edgeTubeGeom=new re(.055,.055,.88,12),this.edgeTubeGeom.userData.shared=!0,this.offBarGeom=new jt(.24,.03,.045),this.offBarGeom.userData.shared=!0,this.vertexGeom=new Re(.088,14,10),this.vertexGeom.userData.shared=!0,this.errRingGeom=new de(.16,.024,8,20),this.errRingGeom.rotateX(Math.PI/2),this.errRingGeom.userData.shared=!0,this.offMat=new U({color:11817737,emissive:9584654,emissiveIntensity:.45,roughness:.38}),this.offMat.userData.shared=!0,this.errRingMat=new U({color:15680580,emissive:15680580,emissiveIntensity:1,roughness:.2}),this.errRingMat.userData.shared=!0}getClueDigitMaterial(t,e){const s=`${t}:${e}`,i=this.clueDigitMaterials.get(s);if(i)return i;let n="#e2e8f0",r=3718648,a=.2;e==="satisfied"?(n="#6ee7b7",r=1096065,a=.65):e==="invalid"&&(n="#fecaca",r=15680580,a=.85);const l=_e(128,128,(h,u,d)=>{h.fillStyle=n,h.font="800 84px ui-sans-serif, system-ui, -apple-system, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(String(t),u/2,d/2+4)}),c=new U({map:l,emissive:r,emissiveMap:l,emissiveIntensity:a,transparent:!0,roughness:.25,depthWrite:!1});return c.userData.shared=!0,this.clueDigitMaterials.set(s,c),c}vertexWorldXZ(t,e){return[e-this.cols/2,t-this.rows/2]}cellWorldXZ(t,e){return[e+.5-this.cols/2,t+.5-this.rows/2]}rebuildBoard(t){var l;gt(this.staticGroup),this.staticGroup.clear(),gt(this.cluesGroup),this.cluesGroup.clear(),gt(this.edgesGroup),this.edgesGroup.clear(),gt(this.verticesGroup),this.verticesGroup.clear(),this.clueVisuals=[],this.hEdgeVisuals=[],this.vEdgeVisuals=[],this.vertexVisuals=[];const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5),this.boardSignature=Ph(e);const s=new D(Q(this.cols+1.2,.26,this.rows+1.2,.14,2),new U({color:988970,roughness:.72,metalness:.24}));s.position.y=-.1,s.receiveShadow=!0,this.staticGroup.add(s);const i=Q(.92,.04,.92,.03,1),n=new U({color:1976635,roughness:.65}),r=new U({color:1515827,roughness:.65}),a=e.clues??[];for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.cellWorldXZ(c,h),p=new D(i,(c+h)%2===0?n:r);p.position.set(u,.03,d),p.receiveShadow=!0,this.staticGroup.add(p);const m=(l=a[c])==null?void 0:l[h];if(m!=null){const _=new U({color:3359061,emissive:988970,emissiveIntensity:.15,roughness:.28,metalness:.22}),g=new D(this.pillarGeom,_);g.position.set(u,Xi+.08,d),g.castShadow=!0,g.receiveShadow=!0,this.cluesGroup.add(g);const f=new D(this.digitPlaneGeom,this.getClueDigitMaterial(m,"normal"));f.rotation.x=-Math.PI/2,f.position.set(u,Xi+.165,d),this.cluesGroup.add(f),this.clueVisuals.push({r:c,c:h,clue:m,pillarMat:_,digitMesh:f})}}for(let c=0;c<=this.rows;c++){const h=[];for(let u=0;u<this.cols;u++){const d=u+.5-this.cols/2,p=c-this.rows/2;h.push(this.createEdgeVisual(`h:${c},${u}`,"h",d,p))}this.hEdgeVisuals.push(h)}for(let c=0;c<this.rows;c++){const h=[];for(let u=0;u<=this.cols;u++){const d=u-this.cols/2,p=c+.5-this.rows/2;h.push(this.createEdgeVisual(`v:${c},${u}`,"v",d,p))}this.vEdgeVisuals.push(h)}for(let c=0;c<=this.rows;c++){const h=[];for(let u=0;u<=this.cols;u++){const[d,p]=this.vertexWorldXZ(c,u),m=new U({color:4674921,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.65}),_=new D(this.vertexGeom,m);_.position.set(d,Xi+.06,p),_.castShadow=!0,this.verticesGroup.add(_);const g=new D(this.errRingGeom,this.errRingMat);g.position.set(d,Xi+.03,p),g.visible=!1,this.verticesGroup.add(g),h.push({vr:c,vc:u,sphereMesh:_,mat:m,errRing:g,isInvalid:!1,onDeg:0})}this.vertexVisuals.push(h)}}createEdgeVisual(t,e,s,i){const n=new U({color:3718648,emissive:959977,emissiveIntensity:.85,roughness:.16,metalness:.25}),r=new D(this.edgeTubeGeom,n);r.position.set(s,Xi+.06,i),e==="h"?r.rotation.z=Math.PI/2:r.rotation.x=Math.PI/2,r.castShadow=!0,r.visible=!1,this.edgesGroup.add(r);const a=new st;a.position.set(s,Xi+.025,i);const l=new D(this.offBarGeom,this.offMat);l.rotation.y=Math.PI/4,a.add(l);const c=new D(this.offBarGeom,this.offMat);return c.rotation.y=-Math.PI/4,a.add(c),a.visible=!1,this.edgesGroup.add(a),{key:t,orientation:e,state:"clear",tubeMesh:r,tubeMat:n,offGroup:a,isNewOn:!1}}applySnapshot(t,e){var p,m,_,g,f,y,M,x,T,E;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Ph(s)!==this.boardSignature||this.vertexVisuals.length===0;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=s.h_edges??[],h=s.v_edges??[];for(let b=0;b<=this.rows;b++)for(let A=0;A<this.cols;A++){const w=this.hEdgeVisuals[b][A],S=((p=c[b])==null?void 0:p[A])??"clear";w.isNewOn=!l&&w.state!=="on"&&S==="on",w.state=S,w.tubeMesh.visible=S==="on",w.offGroup.visible=S==="off",S==="on"&&(w.tubeMat.color.setHex(this.solved?16498468:3718648),w.tubeMat.emissive.setHex(this.solved?3718648:959977)),w.tubeMat.emissiveIntensity=.85}for(let b=0;b<this.rows;b++)for(let A=0;A<=this.cols;A++){const w=this.vEdgeVisuals[b][A],S=((m=h[b])==null?void 0:m[A])??"clear";w.isNewOn=!l&&w.state!=="on"&&S==="on",w.state=S,w.tubeMesh.visible=S==="on",w.offGroup.visible=S==="off",S==="on"&&(w.tubeMat.color.setHex(this.solved?16498468:3718648),w.tubeMat.emissive.setHex(this.solved?3718648:959977)),w.tubeMat.emissiveIntensity=.85}const u=new Set((s.invalid_cells??[]).map(([b,A])=>Fo(b,A)));for(const b of this.clueVisuals){const A=u.has(Fo(b.r,b.c));let w=0;((_=c[b.r])==null?void 0:_[b.c])==="on"&&w++,((g=c[b.r+1])==null?void 0:g[b.c])==="on"&&w++,((f=h[b.r])==null?void 0:f[b.c])==="on"&&w++,((y=h[b.r])==null?void 0:y[b.c+1])==="on"&&w++,A?(b.pillarMat.color.setHex(8330525),b.pillarMat.emissive.setHex(15680580),b.pillarMat.emissiveIntensity=.55,b.digitMesh.material=this.getClueDigitMaterial(b.clue,"invalid")):w===b.clue?(b.pillarMat.color.setHex(413243),b.pillarMat.emissive.setHex(1096065),b.pillarMat.emissiveIntensity=.4,b.digitMesh.material=this.getClueDigitMaterial(b.clue,"satisfied")):(b.pillarMat.color.setHex(3359061),b.pillarMat.emissive.setHex(988970),b.pillarMat.emissiveIntensity=.15,b.digitMesh.material=this.getClueDigitMaterial(b.clue,"normal"))}const d=new Set((s.invalid_vertices??[]).map(([b,A])=>Fo(b,A)));for(let b=0;b<=this.rows;b++)for(let A=0;A<=this.cols;A++){const w=this.vertexVisuals[b][A];let S=0;A>0&&((M=c[b])==null?void 0:M[A-1])==="on"&&S++,A<this.cols&&((x=c[b])==null?void 0:x[A])==="on"&&S++,b>0&&((T=h[b-1])==null?void 0:T[A])==="on"&&S++,b<this.rows&&((E=h[b])==null?void 0:E[A])==="on"&&S++;const C=d.has(Fo(b,A));w.isInvalid=C,w.onDeg=S,w.errRing.visible=C,C||w.errRing.scale.set(1,1,1),C?(w.mat.color.setHex(15680580),w.mat.emissive.setHex(15680580),w.mat.emissiveIntensity=.95):S>0?(w.mat.color.setHex(this.solved?16498468:8246268),w.mat.emissive.setHex(this.solved?16096779:3718648),w.mat.emissiveIntensity=.72):(w.mat.color.setHex(4674921),w.mat.emissive.setHex(0),w.mat.emissiveIntensity=0)}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t),s=i=>{if(i.isNewOn&&t<1){const n=Bt(.08,1,e);i.tubeMesh.scale.set(1.25,n,1.25)}else i.tubeMesh.scale.set(1,1,1)};for(const i of this.hEdgeVisuals)for(const n of i)s(n);for(const i of this.vEdgeVisuals)for(const n of i)s(n)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.55+.45*Math.sin(this.clockSec*5.6);for(const s of this.vertexVisuals)for(const i of s)if(i.isInvalid){i.mat.emissiveIntensity=.65+.5*e;const n=.88+.35*e;i.errRing.scale.set(n,1,n)}else this.solved&&i.onDeg>0&&(i.mat.emissiveIntensity=.6+.4*Math.sin(this.clockSec*3.8+i.vr+i.vc));if(this.solved){const s=(i,n)=>{i.state==="on"&&(i.tubeMat.emissiveIntensity=.65+.45*Math.sin(this.clockSec*4.2+n))};this.hEdgeVisuals.forEach((i,n)=>i.forEach((r,a)=>s(r,n*.45+a*.35))),this.vEdgeVisuals.forEach((i,n)=>i.forEach((r,a)=>s(r,n*.45+a*.35+.2)))}}dispose(){var t,e,s,i,n,r,a,l;gt(this.root),this.root.clear(),(t=this.pillarGeom)==null||t.dispose(),(e=this.digitPlaneGeom)==null||e.dispose(),(s=this.edgeTubeGeom)==null||s.dispose(),(i=this.offBarGeom)==null||i.dispose(),(n=this.vertexGeom)==null||n.dispose(),(r=this.errRingGeom)==null||r.dispose(),(a=this.offMat)==null||a.dispose(),(l=this.errRingMat)==null||l.dispose(),this.pillarGeom=null,this.digitPlaneGeom=null,this.edgeTubeGeom=null,this.offBarGeom=null,this.vertexGeom=null,this.errRingGeom=null,this.offMat=null,this.errRingMat=null,be(this.clueDigitMaterials),this.clueVisuals=[],this.hEdgeVisuals=[],this.vEdgeVisuals=[],this.vertexVisuals=[]}}Ee("loopy",()=>new Nv);const vl=.04,tn=.2,Dh=vl+tn*.5+.01;function Gh(o){const t=(o.grid??[]).map(e=>(e??[]).join(",")).join(";");return`${o.rows||4}x${o.cols||5}|n:${o.max_pip??3}|${t}`}function Ih(o,t,e,s){return`${o},${t}-${e},${s}`}class Uv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"dominoesGroup",new st);v(this,"dominoVisuals",[]);v(this,"prevKeys",new Set);v(this,"rows",4);v(this,"cols",5);v(this,"gridData",[]);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"basePipPlaneGeom",null);v(this,"tilePipPlaneGeom",null);v(this,"hDominoGeom",null);v(this,"vDominoGeom",null);v(this,"hDividerGeom",null);v(this,"vDividerGeom",null);v(this,"hWarnRimGeom",null);v(this,"vWarnRimGeom",null);v(this,"dividerMat",null);v(this,"engravedMaterials",new Map);v(this,"tilePipMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(5,s.rows||4,s.cols||5);xe(t,{backgroundHex:1182986,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.88}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dominoesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||4,e.cols||5);return{position:[0,s*1.15+.7,s*.85+.5],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.basePipPlaneGeom=new he(.68,.68),this.basePipPlaneGeom.userData.shared=!0,this.tilePipPlaneGeom=new he(.66,.66),this.tilePipPlaneGeom.userData.shared=!0,this.hDominoGeom=Q(1.88,tn,.88,.06,2),this.hDominoGeom.userData.shared=!0,this.vDominoGeom=Q(.88,tn,1.88,.06,2),this.vDominoGeom.userData.shared=!0,this.hDividerGeom=Q(.05,.03,.72,.01,1),this.hDividerGeom.userData.shared=!0,this.vDividerGeom=Q(.72,.03,.05,.01,1),this.vDividerGeom.userData.shared=!0,this.hWarnRimGeom=Q(1.98,.08,.98,.06,1),this.hWarnRimGeom.userData.shared=!0,this.vWarnRimGeom=Q(.98,.08,1.98,.06,1),this.vWarnRimGeom.userData.shared=!0,this.dividerMat=new U({color:6583435,roughness:.25,metalness:.82}),this.dividerMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}getEngravedMaterial(t){const e=`engraved:${t}`,s=this.engravedMaterials.get(e);if(s)return s;const i=_e(128,128,(r,a,l)=>{r.fillStyle="#e6c79c",r.font="700 78px ui-serif, Georgia, Cambria, serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2+2)}),n=new U({map:i,transparent:!0,roughness:.55,depthWrite:!1});return n.userData.shared=!0,this.engravedMaterials.set(e,n),n}getTilePipMaterial(t,e){const s=`${t}:${e}`,i=this.tilePipMaterials.get(s);if(i)return i;let n="#1e293b";e==="duplicate"?n="#991b1b":e==="solved"&&(n="#065f46");const r=_e(128,128,(l,c,h)=>{l.fillStyle=n,l.font="800 76px ui-sans-serif, system-ui, -apple-system, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(t),c/2,h/2+2)}),a=new U({map:r,transparent:!0,roughness:.28,depthWrite:!1});return a.userData.shared=!0,this.tilePipMaterials.set(s,a),a}rebuildBoard(t){var l;gt(this.staticGroup),this.staticGroup.clear(),gt(this.dominoesGroup),this.dominoesGroup.clear(),this.dominoVisuals=[],this.prevKeys.clear();const e=t.state;this.rows=Math.max(2,e.rows||4),this.cols=Math.max(2,e.cols||5),this.gridData=(e.grid??[]).map(c=>[...c]),this.boardSignature=Gh(e);const s=new D(Q(this.cols+.9,.34,this.rows+.9,.14,2),new U({color:3875092,roughness:.56,metalness:.08}));s.position.y=-.14,s.receiveShadow=!0,this.staticGroup.add(s);const i=new D(Q(this.cols+.24,.1,this.rows+.24,.06,2),new U({color:2364170,roughness:.72,metalness:.05}));i.position.y=-.02,i.receiveShadow=!0,this.staticGroup.add(i);const n=Q(.92,.04,.92,.03,1),r=new U({color:3415056,roughness:.68}),a=new U({color:2889485,roughness:.68});for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.gridToWorld(c,h),p=new D(n,(c+h)%2===0?r:a);p.position.set(u,vl-.015,d),p.receiveShadow=!0,this.staticGroup.add(p);const m=((l=this.gridData[c])==null?void 0:l[h])??0,_=new D(this.basePipPlaneGeom,this.getEngravedMaterial(m));_.rotation.x=-Math.PI/2,_.position.set(u,vl+.008,d),this.staticGroup.add(_)}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Gh(s)!==this.boardSignature||this.gridData.length!==this.rows;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";gt(this.dominoesGroup),this.dominoesGroup.clear(),this.dominoVisuals=[];const c=new Set;for(const h of s.dominoes??[]){const u=Ih(h.r1,h.c1,h.r2,h.c2);c.add(u);const d=!l&&!this.prevKeys.has(u),p=this.createDominoVisual(h,d);this.dominoesGroup.add(p.group),this.dominoVisuals.push(p)}this.prevKeys=c,this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}createDominoVisual(t,e){var x,T;const[s,i]=this.gridToWorld(t.r1,t.c1),[n,r]=this.gridToWorld(t.r2,t.c2),a=(s+n)*.5,l=(i+r)*.5,c=t.r1===t.r2,h=new st;h.position.set(a,Dh,l);const u=new ms({color:t.duplicate?16708338:this.solved?15531509:16117990,emissive:t.duplicate?10033947:this.solved?1096065:0,emissiveIntensity:t.duplicate?.25:this.solved?.16:0,roughness:.18,metalness:.04,clearcoat:.72,clearcoatRoughness:.15}),d=new D(c?this.hDominoGeom:this.vDominoGeom,u);d.castShadow=!0,d.receiveShadow=!0,h.add(d);const p=new D(c?this.hDividerGeom:this.vDividerGeom,this.dividerMat);p.position.y=tn*.5+.008,h.add(p);const m=t.duplicate?"duplicate":this.solved?"solved":"normal",_=((x=this.gridData[t.r1])==null?void 0:x[t.c1])??t.pair[0],g=new D(this.tilePipPlaneGeom,this.getTilePipMaterial(_,m));g.rotation.x=-Math.PI/2,g.position.set(s-a,tn*.5+.008,i-l),h.add(g);const f=((T=this.gridData[t.r2])==null?void 0:T[t.c2])??t.pair[1],y=new D(this.tilePipPlaneGeom,this.getTilePipMaterial(f,m));y.rotation.x=-Math.PI/2,y.position.set(n-a,tn*.5+.008,r-l),h.add(y);let M=null;if(t.duplicate){M=new U({color:16096779,emissive:15680580,emissiveIntensity:.9,roughness:.24,transparent:!0,opacity:.85});const E=new D(c?this.hWarnRimGeom:this.vWarnRimGeom,M);E.position.y=-.05,h.add(E)}return{key:Ih(t.r1,t.c1,t.r2,t.c2),group:h,bodyMat:u,rimMat:M,duplicate:t.duplicate,isNew:e,baseY:Dh}}syncAnimation(t){const e=Me(t);for(const s of this.dominoVisuals)if(s.isNew&&t<1){s.group.position.y=Bt(s.baseY+.58,s.baseY,e);const i=Bt(.84,1,e);s.group.scale.set(i,i,i)}else s.group.position.y=s.baseY,s.group.scale.set(1,1,1)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.55+.45*Math.sin(this.clockSec*5.2);for(const s of this.dominoVisuals)s.duplicate&&s.rimMat?(s.rimMat.emissiveIntensity=.6+.55*e,s.bodyMat.emissiveIntensity=.16+.18*e):this.solved&&this.animDuration===0&&(s.bodyMat.emissiveIntensity=.14+.12*Math.sin(this.clockSec*3.4))}dispose(){var t,e,s,i,n,r,a,l,c;gt(this.root),this.root.clear(),(t=this.basePipPlaneGeom)==null||t.dispose(),(e=this.tilePipPlaneGeom)==null||e.dispose(),(s=this.hDominoGeom)==null||s.dispose(),(i=this.vDominoGeom)==null||i.dispose(),(n=this.hDividerGeom)==null||n.dispose(),(r=this.vDividerGeom)==null||r.dispose(),(a=this.hWarnRimGeom)==null||a.dispose(),(l=this.vWarnRimGeom)==null||l.dispose(),(c=this.dividerMat)==null||c.dispose(),this.basePipPlaneGeom=null,this.tilePipPlaneGeom=null,this.hDominoGeom=null,this.vDominoGeom=null,this.hDividerGeom=null,this.vDividerGeom=null,this.hWarnRimGeom=null,this.vWarnRimGeom=null,this.dividerMat=null,be(this.engravedMaterials),be(this.tilePipMaterials),this.dominoVisuals=[]}}Ee("dominosa",()=>new Uv);const kv={R:15680580,G:2278750,B:3900150,Y:16436245,O:16347926,P:11032055,C:440020,W:16317180},Lh=.86,pa=.78,Xe=.11;function Nh(o){const t=(o.colors??[]).join(",");return`l:${o.length||4}|g:${o.max_guesses||10}|d:${o.allow_duplicates?1:0}|c:${t}`}class Bv{constructor(){v(this,"root",new st);v(this,"rackPivot",new st);v(this,"staticGroup",new st);v(this,"rowsGroup",new st);v(this,"secretPegsGroup",new st);v(this,"rowVisuals",[]);v(this,"shieldGroup",null);v(this,"shieldMat",null);v(this,"shieldBasePos",new N(0,.36,0));v(this,"shieldFromOpen",0);v(this,"shieldToOpen",0);v(this,"prevShieldRevealed",!1);v(this,"length",4);v(this,"maxGuesses",10);v(this,"boardSignature","");v(this,"prevHistoryLen",0);v(this,"solved",!1);v(this,"failed",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"socketRingGeom",null);v(this,"pegSphereGeom",null);v(this,"pegStemGeom",null);v(this,"pinCollarGeom",null);v(this,"pinHeadGeom",null);v(this,"rowBadgeGeom",null);v(this,"shieldQuestionGeom",null);v(this,"socketRingMat",null);v(this,"pinBlackMat",null);v(this,"pinWhiteMat",null);v(this,"pinCollarMat",null);v(this,"pegMaterials",new Map);v(this,"rowBadgeMaterials",new Map);v(this,"shieldQuestionMat",null)}init(t,e){const s=e.state,i=Math.max(8,(s.max_guesses||10)*.95);xe(t,{backgroundHex:854800,keyPosition:[i*.85,i*1.3,i*.95],shadowExtent:i*.85}),this.rackPivot.rotation.x=.14,t.add(this.root),this.root.add(this.rackPivot),this.rackPivot.add(this.staticGroup),this.rackPivot.add(this.rowsGroup),this.rackPivot.add(this.secretPegsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=e.length||4,i=e.max_guesses||10,n=Math.max(s*1.15+2.5,i*.96+1.5);return{position:[0,n*.92+.5,n*.95+.6],target:[0,.25,-.35],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.socketRingGeom=new de(.22,.03,10,22),this.socketRingGeom.rotateX(Math.PI/2),this.socketRingGeom.userData.shared=!0,this.pegSphereGeom=new Re(.22,20,16),this.pegSphereGeom.userData.shared=!0,this.pegStemGeom=new re(.09,.1,.16,12),this.pegStemGeom.userData.shared=!0,this.pinCollarGeom=new de(.085,.018,8,16),this.pinCollarGeom.rotateX(Math.PI/2),this.pinCollarGeom.userData.shared=!0,this.pinHeadGeom=new Re(.078,14,12),this.pinHeadGeom.userData.shared=!0,this.rowBadgeGeom=new he(.48,.48),this.rowBadgeGeom.userData.shared=!0,this.shieldQuestionGeom=new he(.56,.56),this.shieldQuestionGeom.userData.shared=!0,this.socketRingMat=new U({color:9741240,roughness:.32,metalness:.72}),this.socketRingMat.userData.shared=!0,this.pinBlackMat=new ms({color:593174,roughness:.12,metalness:.2,clearcoat:.9,clearcoatRoughness:.08}),this.pinBlackMat.userData.shared=!0,this.pinWhiteMat=new ms({color:16317180,emissive:14870768,emissiveIntensity:.18,roughness:.14,metalness:.05,clearcoat:.85,clearcoatRoughness:.1}),this.pinWhiteMat.userData.shared=!0,this.pinCollarMat=new U({color:13358561,roughness:.24,metalness:.82}),this.pinCollarMat.userData.shared=!0;const t=_e(128,128,(e,s,i)=>{e.fillStyle="#fbbf24",e.font="800 84px ui-sans-serif, system-ui, -apple-system, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("?",s/2,i/2+4)});this.shieldQuestionMat=new U({map:t,emissive:16096779,emissiveMap:t,emissiveIntensity:.45,transparent:!0,roughness:.25,depthWrite:!1}),this.shieldQuestionMat.userData.shared=!0}getPegMaterial(t){const e=this.pegMaterials.get(t);if(e)return e;const s=kv[t]??9741240,i=new ms({color:s,emissive:s,emissiveIntensity:.08,roughness:.14,metalness:.05,clearcoat:.92,clearcoatRoughness:.08});return i.userData.shared=!0,this.pegMaterials.set(t,i),i}getRowBadgeMaterial(t){const e=String(t),s=this.rowBadgeMaterials.get(e);if(s)return s;const i=_e(96,96,(r,a,l)=>{r.fillStyle="#d6b88d",r.font="700 44px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2)}),n=new U({map:i,transparent:!0,roughness:.45,depthWrite:!1});return n.userData.shared=!0,this.rowBadgeMaterials.set(e,n),n}pegX(t){return(t-(this.length-1)*.5)*pa-.55}rowZ(t){return((this.maxGuesses+1)*.5-t)*Lh+.6}secretZ(){return this.rowZ(this.maxGuesses)-1.28}feedbackOriginX(){return this.pegX(this.length-1)+.95}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.rowsGroup),this.rowsGroup.clear(),gt(this.secretPegsGroup),this.secretPegsGroup.clear(),this.rowVisuals=[],this.shieldGroup=null,this.shieldMat=null,this.prevHistoryLen=0,this.prevShieldRevealed=!1,this.shieldFromOpen=0,this.shieldToOpen=0;const e=t.state;this.length=Math.max(2,e.length||4),this.maxGuesses=Math.max(1,e.max_guesses||10),this.boardSignature=Nh(e);const s=Math.ceil(this.length/2),i=this.length*pa+s*.34+2.1,n=(this.maxGuesses+2.2)*Lh+.9,r=new U({color:3875092,roughness:.5,metalness:.08}),a=new D(Q(i,.26,n,.14,2),r);a.position.set(0,-.02,0),a.receiveShadow=!0,a.castShadow=!0,this.staticGroup.add(a);const l=new D(Q(i-.36,.06,n-.38,.08,1),new U({color:1970442,roughness:.78}));l.position.set(0,Xe-.02,.02),l.receiveShadow=!0,this.staticGroup.add(l);const c=this.pegX(0)-.66,h=this.feedbackOriginX();for(let y=1;y<=this.maxGuesses;y++){const M=this.rowZ(y),x=new D(this.rowBadgeGeom,this.getRowBadgeMaterial(y));x.rotation.x=-Math.PI/2,x.position.set(c,Xe+.015,M),this.staticGroup.add(x);for(let b=0;b<this.length;b++){const A=new D(this.socketRingGeom,this.socketRingMat);A.position.set(this.pegX(b),Xe+.015,M),this.staticGroup.add(A)}for(let b=0;b<this.length;b++){const A=Math.floor(b/s),w=b%s,S=h+w*.28,C=M+(A===0?-.14:.14),G=new D(this.pinCollarGeom,this.pinCollarMat);G.position.set(S,Xe+.015,C),this.staticGroup.add(G)}const T=new st,E=new st;this.rowsGroup.add(T),this.rowsGroup.add(E),this.rowVisuals.push({row:y,pegsGroup:T,pinsGroup:E,pegMeshes:[],pinMeshes:[],isNew:!1})}const u=this.secretZ(),d=this.length*pa+.6,p=(this.pegX(0)+this.pegX(this.length-1))*.5,m=new D(Q(d+.2,.34,.96,.06,2),new U({color:2495500,roughness:.45,metalness:.18}));m.position.set(p,Xe+.12,u),m.castShadow=!0,m.receiveShadow=!0,this.staticGroup.add(m);for(let y=0;y<this.length;y++){const M=new D(this.socketRingGeom,this.socketRingMat);M.position.set(this.pegX(y),Xe+.295,u),this.staticGroup.add(M)}this.shieldGroup=new st,this.shieldBasePos.set(p,Xe+.44,u),this.shieldGroup.position.copy(this.shieldBasePos),this.shieldMat=new U({color:1976635,emissive:0,emissiveIntensity:0,roughness:.28,metalness:.62,transparent:!0,opacity:.96});const _=new D(Q(d+.12,.3,.92,.06,2),this.shieldMat);_.castShadow=!0,this.shieldGroup.add(_);const g=new D(Q(d+.18,.05,.98,.02,1),this.socketRingMat);g.position.y=-.14,this.shieldGroup.add(g);const f=new D(this.shieldQuestionGeom,this.shieldQuestionMat);f.rotation.x=-Math.PI/2,f.position.y=.16,this.shieldGroup.add(f),this.staticGroup.add(this.shieldGroup)}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed;const a=Nh(s)!==this.boardSignature||this.rowVisuals.length===0;a&&this.rebuildBoard(t);const l=s.history??[],c=a||e<=0||l.length<this.prevHistoryLen,h=new Map;for(const m of l)h.set(m.row,m);const u=Math.ceil(this.length/2),d=this.feedbackOriginX();for(const m of this.rowVisuals){const _=h.get(m.row),g=m.pegMeshes.length>0;if(gt(m.pegsGroup),m.pegsGroup.clear(),gt(m.pinsGroup),m.pinsGroup.clear(),m.pegMeshes=[],m.pinMeshes=[],!_){m.isNew=!1;continue}m.isNew=!c&&(!g||n.type==="guess"&&n.row===m.row);const f=this.rowZ(m.row);_.code.forEach((M,x)=>{const T=new st;T.position.set(this.pegX(x),Xe+.22,f);const E=new D(this.pegStemGeom,this.getPegMaterial(M));E.position.y=-.12,T.add(E);const b=new D(this.pegSphereGeom,this.getPegMaterial(M));b.castShadow=!0,b.receiveShadow=!0,T.add(b),m.pegsGroup.add(T),m.pegMeshes.push(T)});const y=Math.min(this.length,_.black+_.white);for(let M=0;M<y;M++){const x=Math.floor(M/u),T=M%u,E=d+T*.28,b=f+(x===0?-.14:.14),A=M<_.black,w=new D(this.pinHeadGeom,A?this.pinBlackMat:this.pinWhiteMat);w.position.set(E,Xe+.085,b),w.castShadow=!0,m.pinsGroup.add(w),m.pinMeshes.push(w)}}this.prevHistoryLen=l.length,gt(this.secretPegsGroup),this.secretPegsGroup.clear();const p=Array.isArray(s.secret_code)&&s.secret_code.length>0;if(p&&s.secret_code){const m=this.secretZ();s.secret_code.forEach((_,g)=>{const f=new st;f.position.set(this.pegX(g),Xe+.49,m);const y=new D(this.pegStemGeom,this.getPegMaterial(_));y.position.y=-.12,f.add(y);const M=new D(this.pegSphereGeom,this.getPegMaterial(_));M.castShadow=!0,f.add(M),this.secretPegsGroup.add(f)})}e<=0||a?this.shieldFromOpen=p?1:0:this.shieldFromOpen=this.prevShieldRevealed?1:0,this.shieldToOpen=p?1:0,this.prevShieldRevealed=p,!this.failed&&this.shieldMat&&(this.shieldMat.emissive.setHex(0),this.shieldMat.emissiveIntensity=0),this.animElapsed=0,this.animDuration=!c&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t);for(const s of this.rowVisuals)if(s.isNew&&t<1){const i=Math.max(1,s.pegMeshes.length);s.pegMeshes.forEach((a,l)=>{const c=l/i*.35,h=Ie((t-c)/(1-c+1e-4),0,1),u=Me(h);a.position.y=Bt(Xe+.72,Xe+.22,u);const d=Bt(.25,1,u);a.scale.set(d,d,d)});const n=Ie((t-.35)/.65,0,1),r=Me(n);s.pinMeshes.forEach(a=>{const l=Bt(.05,1,r);a.scale.set(l,l,l)})}else s.pegMeshes.forEach(i=>{i.position.y=Xe+.22,i.scale.set(1,1,1)}),s.pinMeshes.forEach(i=>{i.scale.set(1,1,1)});if(this.shieldGroup&&this.shieldMat){const s=Bt(this.shieldFromOpen,this.shieldToOpen,e);this.shieldGroup.visible=s<.99,this.shieldGroup.position.set(this.shieldBasePos.x,this.shieldBasePos.y+s*.42,this.shieldBasePos.z-s*.55),this.shieldGroup.rotation.x=-s*(Math.PI*.38),this.shieldMat.opacity=Ie(.96*(1-s),0,.96)}}update(t){var e;this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.solved&&this.secretPegsGroup.children.length>0?this.secretPegsGroup.children.forEach((s,i)=>{s.position.y=Xe+.49+Math.max(0,Math.sin(this.clockSec*4.2-i*.5)*.06)}):this.failed&&this.shieldMat&&((e=this.shieldGroup)!=null&&e.visible)&&(this.shieldMat.emissive.setHex(10033947),this.shieldMat.emissiveIntensity=.2+.15*Math.sin(this.clockSec*4.5))}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d;gt(this.root),this.root.clear(),(t=this.socketRingGeom)==null||t.dispose(),(e=this.pegSphereGeom)==null||e.dispose(),(s=this.pegStemGeom)==null||s.dispose(),(i=this.pinCollarGeom)==null||i.dispose(),(n=this.pinHeadGeom)==null||n.dispose(),(r=this.rowBadgeGeom)==null||r.dispose(),(a=this.shieldQuestionGeom)==null||a.dispose(),(l=this.socketRingMat)==null||l.dispose(),(c=this.pinBlackMat)==null||c.dispose(),(h=this.pinWhiteMat)==null||h.dispose(),(u=this.pinCollarMat)==null||u.dispose(),this.shieldQuestionMat&&((d=this.shieldQuestionMat.map)==null||d.dispose(),this.shieldQuestionMat.dispose()),this.socketRingGeom=null,this.pegSphereGeom=null,this.pegStemGeom=null,this.pinCollarGeom=null,this.pinHeadGeom=null,this.rowBadgeGeom=null,this.shieldQuestionGeom=null,this.socketRingMat=null,this.pinBlackMat=null,this.pinWhiteMat=null,this.pinCollarMat=null,this.shieldQuestionMat=null,this.shieldGroup=null,this.shieldMat=null,be(this.pegMaterials),be(this.rowBadgeMaterials),this.rowVisuals=[]}}Ee("guess",()=>new Bv);const os=.06,sd=.24,qi=os+sd*.5,Cn=.1;function vs(o){return!Array.isArray(o)||o.length===0?[0]:o}function Uh(o){const t=(o.row_clues??[]).map(s=>vs(s).join(",")).join(";"),e=(o.col_clues??[]).map(s=>vs(s).join(",")).join(";");return`${o.rows||5}x${o.cols||5}|r:${t}|c:${e}`}function kh(o,t){return`${o},${t}`}class Fv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"cluesGroup",new st);v(this,"cellsGroup",new st);v(this,"cells",[]);v(this,"rowClueVisuals",[]);v(this,"colClueVisuals",[]);v(this,"rows",5);v(this,"cols",5);v(this,"maxRowClueLen",1);v(this,"maxColClueLen",1);v(this,"rowClueW",1.8);v(this,"colClueH",1.8);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"padGeom",null);v(this,"voxelGeom",null);v(this,"crossBarGeom",null);v(this,"cluePlaneGeom",null);v(this,"padMatA",null);v(this,"padMatB",null);v(this,"emptyMat",null);v(this,"minorLineMat",null);v(this,"majorLineMat",null);v(this,"clueTabletNormMat",null);v(this,"clueTabletSatMat",null);v(this,"clueMaterials",new Map);v(this,"shimmerColorA",new Gt(1013358));v(this,"shimmerColorB",new Gt(292951));v(this,"shimmerEmissiveA",new Gt(1096065));v(this,"shimmerEmissiveB",new Gt(16498468));v(this,"tmpColor",new Gt)}init(t,e){const s=e.state,i=this.computeVisualSpan(s);xe(t,{backgroundHex:725536,keyPosition:[i*.85,i*1.38,i*.95],shadowExtent:i*.78}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.cellsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}computeVisualSpan(t){const e=Math.max(1,t.rows||5),s=Math.max(1,t.cols||5),i=Math.max(1,...(t.row_clues??[]).map(l=>vs(l).length)),n=Math.max(1,...(t.col_clues??[]).map(l=>vs(l).length)),r=Math.max(1.8,Math.min(4.6,i*.58+.45)),a=Math.max(1.8,Math.min(4.6,n*.58+.45));return Math.max(7,e+a+1.2,s+r+1.2)}getCameraPreset(t){const e=t.state,s=this.computeVisualSpan(e);return{position:[0,s*1.12+.75,s*.72+.55],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.padGeom=Q(.92,.04,.92,.03,1),this.padGeom.userData.shared=!0,this.voxelGeom=Q(.84,sd,.84,.06,2),this.voxelGeom.userData.shared=!0,this.crossBarGeom=new jt(.52,.024,.085),this.crossBarGeom.userData.shared=!0,this.cluePlaneGeom=new he(1,1),this.cluePlaneGeom.userData.shared=!0,this.padMatA=new U({color:14870768,roughness:.55,metalness:.04}),this.padMatA.userData.shared=!0,this.padMatB=new U({color:14016492,roughness:.58,metalness:.04}),this.padMatB.userData.shared=!0,this.emptyMat=new U({color:6583435,roughness:.48,metalness:.1}),this.emptyMat.userData.shared=!0,this.minorLineMat=new U({color:9741240,roughness:.55,metalness:.15}),this.minorLineMat.userData.shared=!0,this.majorLineMat=new U({color:988970,roughness:.34,metalness:.48}),this.majorLineMat.userData.shared=!0,this.clueTabletNormMat=new U({color:1976635,roughness:.46,metalness:.18}),this.clueTabletNormMat.userData.shared=!0,this.clueTabletSatMat=new U({color:413243,emissive:1096065,emissiveIntensity:.38,roughness:.35,metalness:.2}),this.clueTabletSatMat.userData.shared=!0}getRowClueMaterial(t,e){const s=vs(t),i=`r:${s.join(",")}:len${this.maxRowClueLen}:${e?"sat":"norm"}`,n=this.clueMaterials.get(i);if(n)return n;const r=Math.max(128,this.maxRowClueLen*54+28),a=80,l=s.join(" "),c=e?"#6ee7b7":"#e2e8f0",h=_e(r,a,(d,p,m)=>{d.fillStyle=c;const _=s.length>=6?34:s.length>=4?40:46;d.font=`700 ${_}px ui-sans-serif, system-ui, -apple-system, sans-serif`,d.textAlign="right",d.textBaseline="middle",d.fillText(l,p-14,m/2+2,p-24)}),u=new U({map:h,transparent:!0,roughness:.32,depthWrite:!1,emissive:e?1096065:0,emissiveMap:e?h:null,emissiveIntensity:e?.45:0});return u.userData.shared=!0,this.clueMaterials.set(i,u),u}getColClueMaterial(t,e){const s=vs(t),i=`c:${s.join(",")}:len${this.maxColClueLen}:${e?"sat":"norm"}`,n=this.clueMaterials.get(i);if(n)return n;const r=80,a=Math.max(128,this.maxColClueLen*50+28),l=e?"#6ee7b7":"#e2e8f0",c=_e(r,a,(u,d,p)=>{u.fillStyle=l;const m=s.length,_=Math.min(44,(p-24)/Math.max(1,this.maxColClueLen)),g=m>=6?30:m>=4?34:40;u.font=`700 ${g}px ui-sans-serif, system-ui, -apple-system, sans-serif`,u.textAlign="center",u.textBaseline="middle";for(let f=0;f<m;f++){const y=p-14-_*(m-1-f)-_*.35;u.fillText(String(s[f]),d/2,y)}}),h=new U({map:c,transparent:!0,roughness:.32,depthWrite:!1,emissive:e?1096065:0,emissiveMap:e?c:null,emissiveIntensity:e?.45:0});return h.userData.shared=!0,this.clueMaterials.set(i,h),h}gridOriginXZ(){const t=(this.rowClueW-this.cols)*.5,e=(this.colClueH-this.rows)*.5;return[t,e]}cellWorldXZ(t,e){const[s,i]=this.gridOriginXZ();return[s+e+.5,i+t+.5]}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.cluesGroup),this.cluesGroup.clear(),gt(this.cellsGroup),this.cellsGroup.clear(),this.cells=[],this.rowClueVisuals=[],this.colClueVisuals=[];const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5);const s=e.row_clues??[],i=e.col_clues??[];this.maxRowClueLen=Math.max(1,...s.map(E=>vs(E).length)),this.maxColClueLen=Math.max(1,...i.map(E=>vs(E).length)),this.rowClueW=Math.max(1.8,Math.min(4.6,this.maxRowClueLen*.58+.45)),this.colClueH=Math.max(1.8,Math.min(4.6,this.maxColClueLen*.58+.45)),this.boardSignature=Uh(e);const n=this.rowClueW+this.cols,r=this.colClueH+this.rows,[a,l]=this.gridOriginXZ(),c=a+this.cols*.5,h=l+this.rows*.5,u=new D(Q(n+.9,.34,r+.9,.16,2),new U({color:988970,roughness:.72,metalness:.2}));u.position.set(0,-.14,0),u.receiveShadow=!0,this.staticGroup.add(u);const d=new D(Q(this.cols+.24,.1,this.rows+.24,.05,1),new U({color:13358561,roughness:.65,metalness:.05}));d.position.set(c,0,h),d.receiveShadow=!0,this.staticGroup.add(d);const p=new D(Q(this.rowClueW-.16,Cn,this.colClueH-.16,.06,1),new U({color:1450034,roughness:.55,metalness:.28}));p.position.set(-this.cols*.5,os-.01,-this.rows*.5),p.receiveShadow=!0,this.staticGroup.add(p);const m=new jt(this.cols,.014,.02),_=new jt(.02,.014,this.rows),g=new jt(this.cols+.08,.028,.06),f=new jt(.06,.028,this.rows+.08);for(let E=0;E<=this.rows;E++){const b=E===0||E===this.rows||E%5===0,A=new D(b?g:m,b?this.majorLineMat:this.minorLineMat);A.position.set(c,os+(b?.012:.004),l+E),this.staticGroup.add(A)}for(let E=0;E<=this.cols;E++){const b=E===0||E===this.cols||E%5===0,A=new D(b?f:_,b?this.majorLineMat:this.minorLineMat);A.position.set(a+E,os+(b?.012:.004),h),this.staticGroup.add(A)}const y=Q(this.rowClueW-.14,Cn,.86,.04,1),M=-this.cols*.5;for(let E=0;E<this.rows;E++){const b=vs(s[E]),A=l+E+.5,w=new D(y,this.clueTabletNormMat);w.position.set(M,os-.01,A),w.receiveShadow=!0,w.castShadow=!0,this.cluesGroup.add(w);const S=new D(this.cluePlaneGeom,this.getRowClueMaterial(b,!1));S.rotation.x=-Math.PI/2,S.scale.set(this.rowClueW-.2,.78,1),S.position.set(M,os+Cn*.5-.005,A),this.cluesGroup.add(S),this.rowClueVisuals.push({index:E,clue:b,tabletMesh:w,textMesh:S,satisfied:!1})}const x=Q(.86,Cn,this.colClueH-.14,.04,1),T=-this.rows*.5;for(let E=0;E<this.cols;E++){const b=vs(i[E]),A=a+E+.5,w=new D(x,this.clueTabletNormMat);w.position.set(A,os-.01,T),w.receiveShadow=!0,w.castShadow=!0,this.cluesGroup.add(w);const S=new D(this.cluePlaneGeom,this.getColClueMaterial(b,!1));S.rotation.x=-Math.PI/2,S.scale.set(.78,this.colClueH-.2,1),S.position.set(A,os+Cn*.5-.005,T),this.cluesGroup.add(S),this.colClueVisuals.push({index:E,clue:b,tabletMesh:w,textMesh:S,satisfied:!1})}for(let E=0;E<this.rows;E++){const b=[];for(let A=0;A<this.cols;A++){const[w,S]=this.cellWorldXZ(E,A),C=(E+A)%2===0?this.padMatA:this.padMatB,G=new D(this.padGeom,C);G.position.set(w,os-.016,S),G.receiveShadow=!0,this.staticGroup.add(G);const k=new U({color:1976635,emissive:988970,emissiveIntensity:.08,roughness:.24,metalness:.16}),O=new D(this.voxelGeom,k);O.position.set(w,qi,S),O.castShadow=!0,O.receiveShadow=!0,O.visible=!1,this.cellsGroup.add(O);const H=new st;H.position.set(w,os+.012,S);const B=new D(this.crossBarGeom,this.emptyMat);B.rotation.y=Math.PI/4,H.add(B);const $=new D(this.crossBarGeom,this.emptyMat);$.rotation.y=-Math.PI/4,H.add($),H.visible=!1,this.cellsGroup.add(H),b.push({r:E,c:A,state:"clear",voxelMesh:O,voxelMat:k,emptyGroup:H,animKind:"none"})}this.cells.push(b)}}applySnapshot(t,e){var p;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Uh(s)!==this.boardSignature||this.cells.length!==(s.rows||5);a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=s.row_satisfied??[];for(const m of this.rowClueVisuals){const _=!!c[m.index];m.satisfied=_,m.tabletMesh.material=_?this.clueTabletSatMat:this.clueTabletNormMat,m.textMesh.material=this.getRowClueMaterial(m.clue,_)}const h=s.col_satisfied??[];for(const m of this.colClueVisuals){const _=!!h[m.index];m.satisfied=_,m.tabletMesh.material=_?this.clueTabletSatMat:this.clueTabletNormMat,m.textMesh.material=this.getColClueMaterial(m.clue,_)}const u=new Map;if(!l&&n.type==="set_cells"&&Array.isArray(n.cells))for(const m of n.cells)u.set(kh(m.r,m.c),m);const d=s.grid??[];for(let m=0;m<this.rows;m++)for(let _=0;_<this.cols;_++){const g=this.cells[m][_],f=((p=d[m])==null?void 0:p[_])??"clear",y=u.get(kh(m,_)),M=(y==null?void 0:y.prev_state)??g.state,x=f!==g.state;g.state=f,!l&&(y!==void 0||x)?f==="fill"&&M!=="fill"?g.animKind="fill_pop":f==="empty"&&M!=="empty"?g.animKind="empty_pop":f!=="fill"&&M==="fill"?g.animKind="fill_shrink":g.animKind="none":g.animKind="none",this.solved?(g.voxelMat.color.setHex(1013358),g.voxelMat.emissive.setHex(1096065),g.voxelMat.emissiveIntensity=.35):(g.voxelMat.color.setHex(1976635),g.voxelMat.emissive.setHex(988970),g.voxelMat.emissiveIntensity=.08),g.voxelMesh.visible=f==="fill"||g.animKind==="fill_shrink",g.emptyGroup.visible=f==="empty"}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.cells[s][i];if(n.animKind==="fill_pop"){n.voxelMesh.visible=!0;const r=Bt(.58,1,e),a=Bt(.06,1,e);n.voxelMesh.scale.set(r,a,r),n.voxelMesh.position.y=Bt(os+.02,qi,e),t>=1&&(n.animKind="none")}else if(n.animKind==="empty_pop"){n.emptyGroup.visible=!0;const r=Bt(.15,1,e);n.emptyGroup.scale.set(r,1,r),t>=1&&(n.animKind="none")}else if(n.animKind==="fill_shrink")if(t>=1)n.voxelMesh.visible=!1,n.voxelMesh.scale.set(1,1,1),n.voxelMesh.position.y=qi,n.animKind="none";else{n.voxelMesh.visible=!0;const r=Bt(1,.06,e);n.voxelMesh.scale.set(r,r,r),n.voxelMesh.position.y=Bt(qi,os+.02,e)}else n.voxelMesh.visible=n.state==="fill",n.voxelMesh.scale.set(1,1,1),n.voxelMesh.position.y=qi,n.emptyGroup.visible=n.state==="empty",n.emptyGroup.scale.set(1,1,1)}}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.solved&&this.animDuration===0)for(let e=0;e<this.rows;e++)for(let s=0;s<this.cols;s++){const i=this.cells[e][s];if(i.state!=="fill")continue;const n=.5+.5*Math.sin(this.clockSec*3.2-(e+s)*.38);this.tmpColor.lerpColors(this.shimmerColorB,this.shimmerColorA,n),i.voxelMat.color.copy(this.tmpColor),this.tmpColor.lerpColors(this.shimmerEmissiveA,this.shimmerEmissiveB,n*.55),i.voxelMat.emissive.copy(this.tmpColor),i.voxelMat.emissiveIntensity=.24+.34*n,i.voxelMesh.position.y=qi+.028*n}}dispose(){var t,e,s,i,n,r,a,l,c,h,u;gt(this.root),this.root.clear(),(t=this.padGeom)==null||t.dispose(),(e=this.voxelGeom)==null||e.dispose(),(s=this.crossBarGeom)==null||s.dispose(),(i=this.cluePlaneGeom)==null||i.dispose(),(n=this.padMatA)==null||n.dispose(),(r=this.padMatB)==null||r.dispose(),(a=this.emptyMat)==null||a.dispose(),(l=this.minorLineMat)==null||l.dispose(),(c=this.majorLineMat)==null||c.dispose(),(h=this.clueTabletNormMat)==null||h.dispose(),(u=this.clueTabletSatMat)==null||u.dispose(),this.padGeom=null,this.voxelGeom=null,this.crossBarGeom=null,this.cluePlaneGeom=null,this.padMatA=null,this.padMatB=null,this.emptyMat=null,this.minorLineMat=null,this.majorLineMat=null,this.clueTabletNormMat=null,this.clueTabletSatMat=null,be(this.clueMaterials),this.cells=[],this.rowClueVisuals=[],this.colClueVisuals=[]}}Ee("pattern",()=>new Fv);const Bh=.04,fa=.24;function Fh(o){const t=o.rows||4,e=o.cols||4,s=o.rule_type||"cross";let i="";return Array.isArray(o.offsets)?i=o.offsets.map(([n,r])=>`${n},${r}`).join(";"):Array.isArray(o.flip_map)&&(i=o.flip_map.map(n=>(n??[]).map(r=>(r??[]).map(([a,l])=>`${a},${l}`).join("+")).join(",")).join("/")),`${t}x${e}|${s}|${i}`}function ma(o,t){return`${o},${t}`}class Ov{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"tilesGroup",new st);v(this,"tiles",[]);v(this,"solvedRimMesh",null);v(this,"solvedRimMat",null);v(this,"rows",4);v(this,"cols",4);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"socketPadGeom",null);v(this,"tileCoreGeom",null);v(this,"tileFaceGeom",null);v(this,"tileInlayGeom",null);v(this,"pressedRingGeom",null);v(this,"socketMatA",null);v(this,"socketMatB",null);v(this,"coreRimMat",null);v(this,"offInlayMat",null);v(this,"onFaceMat",null);v(this,"onInlayMat",null)}init(t,e){const s=e.state,i=Math.max(4,s.rows||4,s.cols||4);xe(t,{backgroundHex:593174,keyPosition:[i*1.1,i*1.6,i*1.15],shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.tilesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(4,e.rows||4,e.cols||4);return{position:[0,s*1.25+.95,s*.92+.65],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.socketPadGeom=Q(.92,.04,.92,.04,1),this.socketPadGeom.userData.shared=!0,this.tileCoreGeom=Q(.84,.09,.84,.04,2),this.tileCoreGeom.userData.shared=!0,this.tileFaceGeom=Q(.75,.036,.75,.03,1),this.tileFaceGeom.userData.shared=!0,this.tileInlayGeom=new de(.18,.022,8,24),this.tileInlayGeom.rotateX(Math.PI/2),this.tileInlayGeom.userData.shared=!0,this.pressedRingGeom=new de(.455,.022,10,32),this.pressedRingGeom.rotateX(Math.PI/2),this.pressedRingGeom.userData.shared=!0,this.socketMatA=new U({color:1252398,roughness:.72,metalness:.22}),this.socketMatA.userData.shared=!0,this.socketMatB=new U({color:988970,roughness:.76,metalness:.22}),this.socketMatB.userData.shared=!0,this.coreRimMat=new U({color:4674921,roughness:.26,metalness:.72}),this.coreRimMat.userData.shared=!0,this.offInlayMat=new U({color:3359061,roughness:.45,metalness:.35}),this.offInlayMat.userData.shared=!0,this.onFaceMat=new U({color:16498468,emissive:16096779,emissiveIntensity:.76,roughness:.18,metalness:.2}),this.onFaceMat.userData.shared=!0,this.onInlayMat=new U({color:16708551,emissive:16639626,emissiveIntensity:.92,roughness:.14,metalness:.15}),this.onInlayMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.tilesGroup),this.tilesGroup.clear(),this.tiles=[],this.solvedRimMesh=null,this.solvedRimMat=null;const e=t.state;this.rows=Math.max(1,e.rows||4),this.cols=Math.max(1,e.cols||4),this.boardSignature=Fh(e);const s=new D(Q(this.cols+.9,.24,this.rows+.9,.14,2),new U({color:725280,roughness:.68,metalness:.28}));s.position.y=-.1,s.receiveShadow=!0,this.staticGroup.add(s);const i=new D(Q(this.cols+.52,.08,this.rows+.52,.08,1),new U({color:1976635,roughness:.38,metalness:.62}));i.position.y=0,i.receiveShadow=!0,this.staticGroup.add(i),this.solvedRimMat=new U({color:1096065,emissive:1357990,emissiveIntensity:0,roughness:.22,transparent:!0,opacity:.85}),this.solvedRimMesh=new D(Q(this.cols+.62,.06,this.rows+.62,.09,1),this.solvedRimMat),this.solvedRimMesh.position.y=.02,this.solvedRimMesh.visible=!1,this.staticGroup.add(this.solvedRimMesh);for(let n=0;n<this.rows;n++){const r=[];for(let a=0;a<this.cols;a++){const[l,c]=this.gridToWorld(n,a),h=new D(this.socketPadGeom,(n+a)%2===0?this.socketMatA:this.socketMatB);h.position.set(l,Bh-.015,c),h.receiveShadow=!0,this.staticGroup.add(h);const u=new U({color:3718648,emissive:959977,emissiveIntensity:.95,roughness:.2,transparent:!0,opacity:.9}),d=new D(this.pressedRingGeom,u);d.position.set(l,Bh+.018,c),d.visible=!1,this.tilesGroup.add(d);const p=new st;p.position.set(l,fa,c);const m=new D(this.tileCoreGeom,this.coreRimMat);m.castShadow=!0,m.receiveShadow=!0,p.add(m);const _=new U({color:1976635,emissive:0,emissiveIntensity:0,roughness:.42,metalness:.26}),g=new D(this.tileFaceGeom,_);g.position.y=.04,g.castShadow=!0,g.receiveShadow=!0,p.add(g);const f=new D(this.tileInlayGeom,this.offInlayMat);f.position.y=.058,p.add(f);const y=new D(this.tileFaceGeom,this.onFaceMat);y.position.y=-.04,y.castShadow=!0,y.receiveShadow=!0,p.add(y);const M=new D(this.tileInlayGeom,this.onInlayMat);M.position.y=-.058,p.add(M),this.tilesGroup.add(p),r.push({r:n,c:a,value:0,pivotGroup:p,offFaceMat:_,pressedRing:d,pressedMat:u,isPressed:!1,isFlipping:!1,startRotX:0,endRotX:0})}this.tiles.push(r)}}applySnapshot(t,e){var d;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Fh(s)!==this.boardSignature||this.tiles.length!==(s.rows||4);a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=new Set,h=new Set;if(n.type==="press"){if(Array.isArray(n.pressed))for(const[p,m]of n.pressed)c.add(ma(p,m));if(!l&&Array.isArray(n.flipped))for(const[p,m]of n.flipped)h.add(ma(p,m))}this.solvedRimMesh&&this.solvedRimMat&&(this.solvedRimMesh.visible=this.solved,this.solvedRimMat.emissiveIntensity=this.solved?.55:0);const u=s.grid??[];for(let p=0;p<this.rows;p++)for(let m=0;m<this.cols;m++){const _=this.tiles[p][m],g=Number(((d=u[p])==null?void 0:d[m])??0)===1?1:0,f=ma(p,m),y=!l&&(h.has(f)||g!==_.value);_.value=g,_.isPressed=c.has(f),_.pressedRing.visible=_.isPressed,y?(_.isFlipping=!0,_.endRotX=g===1?Math.PI:Math.PI*2,_.startRotX=_.endRotX-Math.PI):(_.isFlipping=!1,_.startRotX=g===1?Math.PI:0,_.endRotX=_.startRotX),this.solved?(_.offFaceMat.color.setHex(998198),_.offFaceMat.emissive.setHex(1096065),_.offFaceMat.emissiveIntensity=.28):(_.offFaceMat.color.setHex(1976635),_.offFaceMat.emissive.setHex(0),_.offFaceMat.emissiveIntensity=0)}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=to(t);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.tiles[s][i];n.isFlipping&&t<1?(n.pivotGroup.rotation.x=Bt(n.startRotX,n.endRotX,e),n.pivotGroup.rotation.z=Math.sin(t*Math.PI)*.16,n.pivotGroup.position.y=fa+Math.sin(t*Math.PI)*.34):(n.isFlipping=!1,n.pivotGroup.rotation.x=n.value===1?Math.PI:0,n.pivotGroup.rotation.z=0,n.pivotGroup.position.y=fa)}}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.72+.28*Math.sin(this.clockSec*5);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.tiles[s][i];if(n.isPressed&&n.pressedRing.visible&&(n.pressedMat.emissiveIntensity=.65+.5*e),this.solved&&this.animDuration===0){const r=.5+.5*Math.sin(this.clockSec*2.6-(s+i)*.4);n.offFaceMat.emissiveIntensity=.2+.18*r}}this.solved&&this.animDuration===0&&this.solvedRimMat&&(this.solvedRimMat.emissiveIntensity=.45+.25*Math.sin(this.clockSec*2.8))}dispose(){var t,e,s,i,n,r,a,l,c,h,u;gt(this.root),this.root.clear(),(t=this.socketPadGeom)==null||t.dispose(),(e=this.tileCoreGeom)==null||e.dispose(),(s=this.tileFaceGeom)==null||s.dispose(),(i=this.tileInlayGeom)==null||i.dispose(),(n=this.pressedRingGeom)==null||n.dispose(),(r=this.socketMatA)==null||r.dispose(),(a=this.socketMatB)==null||a.dispose(),(l=this.coreRimMat)==null||l.dispose(),(c=this.offInlayMat)==null||c.dispose(),(h=this.onFaceMat)==null||h.dispose(),(u=this.onInlayMat)==null||u.dispose(),this.socketPadGeom=null,this.tileCoreGeom=null,this.tileFaceGeom=null,this.tileInlayGeom=null,this.pressedRingGeom=null,this.socketMatA=null,this.socketMatB=null,this.coreRimMat=null,this.offInlayMat=null,this.onFaceMat=null,this.onInlayMat=null,this.tiles=[],this.solvedRimMesh=null,this.solvedRimMat=null}}Ee("flip",()=>new Ov);const _s=.08,id=.3,Ds=_s+id-.045,zv=.92;function Oh(o){var a,l;const t=o.rows||7,e=o.cols||7,s=o.variant||"custom",i=((a=o.target)==null?void 0:a[0])??0,n=((l=o.target)==null?void 0:l[1])??0,r=(o.grid??[]).map(c=>(c??[]).map(h=>h==="void"?".":"#").join("")).join("/");return`${t}x${e}|${s}|t:${i},${n}|${r}`}function Yi(o,t){return`${o},${t}`}class Hv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"marblesGroup",new st);v(this,"marbles",[]);v(this,"rimMat",null);v(this,"victoryHalo",null);v(this,"victoryHaloMat",null);v(this,"rows",7);v(this,"cols",7);v(this,"targetRC",[3,3]);v(this,"boardSignature","");v(this,"solved",!1);v(this,"deadlock",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"woodCellGeom",null);v(this,"woodSkirtGeom",null);v(this,"dimpleGeom",null);v(this,"collarGeom",null);v(this,"targetRingGeom",null);v(this,"targetDiscGeom",null);v(this,"rimBarXGeom",null);v(this,"rimBarZGeom",null);v(this,"marbleGeom",null);v(this,"haloGeom",null);v(this,"woodTopMat",null);v(this,"woodSkirtMat",null);v(this,"dimpleMat",null);v(this,"collarMat",null);v(this,"targetBrassMat",null)}init(t,e){const s=e.state,i=Math.max(5,s.rows||5,s.cols||5);xe(t,{backgroundHex:1117193,keyPosition:[i*.95,i*1.48,i*1],shadowExtent:i*.82}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.marblesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||5,e.cols||5);return{position:[0,s*1.18+.9,s*.88+.6],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.woodCellGeom=Q(1.06,.28,1.06,.08,2),this.woodCellGeom.userData.shared=!0,this.woodSkirtGeom=Q(1.2,.18,1.2,.1,2),this.woodSkirtGeom.userData.shared=!0,this.dimpleGeom=new re(.32,.21,.055,22),this.dimpleGeom.userData.shared=!0,this.collarGeom=new de(.33,.032,8,24),this.collarGeom.rotateX(Math.PI/2),this.collarGeom.userData.shared=!0,this.targetRingGeom=new de(.39,.042,12,32),this.targetRingGeom.rotateX(Math.PI/2),this.targetRingGeom.userData.shared=!0,this.targetDiscGeom=new re(.16,.16,.012,20),this.targetDiscGeom.userData.shared=!0,this.rimBarXGeom=Q(1.14,.1,.09,.025,1),this.rimBarXGeom.userData.shared=!0,this.rimBarZGeom=Q(.09,.1,1.14,.025,1),this.rimBarZGeom.userData.shared=!0,this.marbleGeom=new Re(id,24,18),this.marbleGeom.userData.shared=!0,this.haloGeom=new de(.42,.036,12,32),this.haloGeom.rotateX(Math.PI/2),this.haloGeom.userData.shared=!0,this.woodTopMat=new U({color:4860952,roughness:.48,metalness:.06}),this.woodTopMat.userData.shared=!0,this.woodSkirtMat=new U({color:2758156,roughness:.62,metalness:.08}),this.woodSkirtMat.userData.shared=!0,this.dimpleMat=new U({color:1707270,roughness:.78,metalness:.04}),this.dimpleMat.userData.shared=!0,this.collarMat=new U({color:6043165,roughness:.42,metalness:.08}),this.collarMat.userData.shared=!0,this.targetBrassMat=new U({color:16096779,emissive:7877903,emissiveIntensity:.32,roughness:.2,metalness:.85}),this.targetBrassMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){var a,l;gt(this.staticGroup),this.staticGroup.clear(),gt(this.marblesGroup),this.marblesGroup.clear(),this.marbles=[],this.rimMat=null,this.victoryHalo=null,this.victoryHaloMat=null;const e=t.state;this.rows=Math.max(1,e.rows||7),this.cols=Math.max(1,e.cols||7),this.targetRC=[((a=e.target)==null?void 0:a[0])??0,((l=e.target)==null?void 0:l[1])??0],this.boardSignature=Oh(e);const s=e.grid??[],i=(c,h)=>{var u;return c>=0&&c<this.rows&&h>=0&&h<this.cols&&((u=s[c])==null?void 0:u[h])!=="void"};this.rimMat=new U({color:2955277,emissive:0,emissiveIntensity:0,roughness:.42,metalness:.24});for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){if(!i(c,h))continue;const[u,d]=this.gridToWorld(c,h),p=new D(this.woodSkirtGeom,this.woodSkirtMat);p.position.set(u,-.18,d),p.receiveShadow=!0,this.staticGroup.add(p);const m=new D(this.woodCellGeom,this.woodTopMat);m.position.set(u,-.06,d),m.receiveShadow=!0,m.castShadow=!0,this.staticGroup.add(m);const _=new D(this.dimpleGeom,this.dimpleMat);_.position.set(u,_s-.012,d),_.receiveShadow=!0,this.staticGroup.add(_);const g=new D(this.collarGeom,this.collarMat);if(g.position.set(u,_s+.005,d),this.staticGroup.add(g),c===this.targetRC[0]&&h===this.targetRC[1]){const f=new D(this.targetRingGeom,this.targetBrassMat);f.position.set(u,_s+.015,d),this.staticGroup.add(f);const y=new D(this.targetDiscGeom,this.targetBrassMat);y.position.set(u,_s+.018,d),this.staticGroup.add(y)}if(!i(c-1,h)){const f=new D(this.rimBarXGeom,this.rimMat);f.position.set(u,_s-.02,d-.54),this.staticGroup.add(f)}if(!i(c+1,h)){const f=new D(this.rimBarXGeom,this.rimMat);f.position.set(u,_s-.02,d+.54),this.staticGroup.add(f)}if(!i(c,h-1)){const f=new D(this.rimBarZGeom,this.rimMat);f.position.set(u-.54,_s-.02,d),this.staticGroup.add(f)}if(!i(c,h+1)){const f=new D(this.rimBarZGeom,this.rimMat);f.position.set(u+.54,_s-.02,d),this.staticGroup.add(f)}}const[n,r]=this.gridToWorld(this.targetRC[0],this.targetRC[1]);this.victoryHaloMat=new U({color:16638023,emissive:16096779,emissiveIntensity:.95,roughness:.16,metalness:.55}),this.victoryHalo=new D(this.haloGeom,this.victoryHaloMat),this.victoryHalo.position.set(n,Ds+.04,r),this.victoryHalo.visible=!1,this.staticGroup.add(this.victoryHalo)}createMarbleVisual(t,e,s){const[i,n]=this.gridToWorld(t,e),[r,a]=this.gridToWorld(s[0],s[1]),l=s[0]===this.targetRC[0]&&s[1]===this.targetRC[1],c=new ms({color:this.solved&&l?16498468:165063,emissive:this.solved&&l?16096779:this.deadlock?8330525:536393,emissiveIntensity:this.solved&&l?.52:this.deadlock?.24:.12,roughness:.08,metalness:.06,clearcoat:1,clearcoatRoughness:.06}),h=new D(this.marbleGeom,c);return h.position.set(i,Ds,n),h.castShadow=!0,h.receiveShadow=!0,this.marblesGroup.add(h),{mesh:h,mat:c,initX:i,initZ:n,finalRC:s,finalX:r,finalZ:a,jumps:[],captureWindow:null}}applySnapshot(t,e){var d,p,m,_,g,f,y,M,x,T,E;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.deadlock=!this.solved&&!!i.deadlock;const a=Oh(s)!==this.boardSignature||this.rimMat===null;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";this.rimMat&&(this.deadlock?(this.rimMat.color.setHex(8330525),this.rimMat.emissive.setHex(14427686),this.rimMat.emissiveIntensity=.62):this.solved?(this.rimMat.color.setHex(9584654),this.rimMat.emissive.setHex(16096779),this.rimMat.emissiveIntensity=.42):(this.rimMat.color.setHex(2955277),this.rimMat.emissive.setHex(0),this.rimMat.emissiveIntensity=0)),this.victoryHalo&&(this.victoryHalo.visible=!1,this.victoryHalo.scale.set(1,1,1)),gt(this.marblesGroup),this.marblesGroup.clear(),this.marbles=[];const c=s.grid??[],h=!l&&n.type==="jump"&&Array.isArray(n.moves)&&n.moves.length>0?n.moves:[];let u=!1;if(h.length>0){const b=c.map(w=>[...w]);let A=!0;for(let w=h.length-1;w>=0;w--){const S=h[w],C=(d=S==null?void 0:S.from)==null?void 0:d[0],G=(p=S==null?void 0:S.from)==null?void 0:p[1],k=(m=S==null?void 0:S.over)==null?void 0:m[0],O=(_=S==null?void 0:S.over)==null?void 0:_[1],H=(g=S==null?void 0:S.to)==null?void 0:g[0],B=(f=S==null?void 0:S.to)==null?void 0:f[1];if(C===void 0||k===void 0||H===void 0||((y=b[H])==null?void 0:y[B])!=="peg"||((M=b[k])==null?void 0:M[O])!=="empty"||((x=b[C])==null?void 0:x[G])!=="empty"){A=!1;break}b[H][B]="empty",b[k][O]="peg",b[C][G]="peg"}if(A){u=!0;const w=new Map;for(let C=0;C<this.rows;C++)for(let G=0;G<this.cols;G++)if(((T=b[C])==null?void 0:T[G])==="peg"){const k=this.createMarbleVisual(C,G,[C,G]);w.set(Yi(C,G),k),this.marbles.push(k)}const S=h.length;for(let C=0;C<S;C++){const G=h[C],k=C/S,O=(C+1)/S,H=Yi(G.from[0],G.from[1]),B=Yi(G.over[0],G.over[1]),$=Yi(G.to[0],G.to[1]),F=w.get(H);if(F){const[j,tt]=this.gridToWorld(G.from[0],G.from[1]),[ct,Lt]=this.gridToWorld(G.to[0],G.to[1]);F.jumps.push({t0:k,t1:O,fromX:j,fromZ:tt,toX:ct,toZ:Lt}),F.finalRC=[G.to[0],G.to[1]],F.finalX=ct,F.finalZ=Lt;const K=G.to[0]===this.targetRC[0]&&G.to[1]===this.targetRC[1];this.solved&&K&&(F.mat.color.setHex(16498468),F.mat.emissive.setHex(16096779),F.mat.emissiveIntensity=.52),w.delete(H),w.set($,F)}const Z=w.get(B);Z&&(Z.captureWindow={t0:k,t1:O},w.delete(B))}}}if(!u){const b=h.length>0?h[h.length-1]:null,A=b?Yi(b.to[0],b.to[1]):null;for(let w=0;w<this.rows;w++)for(let S=0;S<this.cols;S++){if(((E=c[w])==null?void 0:E[S])!=="peg")continue;const C=Yi(w,S);if(b&&C===A){const G=this.createMarbleVisual(b.from[0],b.from[1],[w,S]),[k,O]=this.gridToWorld(b.from[0],b.from[1]),[H,B]=this.gridToWorld(w,S);G.jumps.push({t0:0,t1:1,fromX:k,fromZ:O,toX:H,toZ:B}),this.marbles.push(G)}else this.marbles.push(this.createMarbleVisual(w,S,[w,S]))}if(b){const w=this.createMarbleVisual(b.over[0],b.over[1],[b.over[0],b.over[1]]);w.captureWindow={t0:0,t1:1},this.marbles.push(w)}}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){for(const e of this.marbles){if(e.captureWindow){const{t0:s,t1:i}=e.captureWindow;if(t<s)e.mesh.visible=!0,e.mesh.scale.set(1,1,1),e.mesh.position.set(e.initX,Ds,e.initZ),e.mat.transparent=!1,e.mat.opacity=1;else if(t>=i)e.mesh.visible=!1,e.mesh.scale.set(1,1,1),e.mat.transparent=!1,e.mat.opacity=1;else{const n=(t-s)/Math.max(1e-6,i-s),r=Me(Ie((n-.15)/.78,0,1)),a=Bt(1,.05,r);e.mesh.visible=!0,e.mesh.scale.set(a,a,a),e.mesh.position.set(e.initX,Bt(Ds,_s-.04,r),e.initZ),e.mat.transparent=!0,e.mat.opacity=Bt(1,0,r)}continue}if(e.mesh.visible=!0,e.mesh.scale.set(1,1,1),e.mat.transparent=!1,e.mat.opacity=1,e.jumps.length===0||t>=1)e.mesh.position.set(e.finalX,Ds,e.finalZ);else{let s=!1;for(let i=0;i<e.jumps.length;i++){const n=e.jumps[i];if(t<n.t0){e.mesh.position.set(n.fromX,Ds,n.fromZ),s=!0;break}if(t>=n.t0&&t<n.t1){const r=(t-n.t0)/Math.max(1e-6,n.t1-n.t0),a=to(r),l=Bt(n.fromX,n.toX,a),c=Bt(n.fromZ,n.toZ,a),h=Ds+4*zv*r*(1-r);e.mesh.position.set(l,h,c),s=!0;break}}s||e.mesh.position.set(e.finalX,Ds,e.finalZ)}}this.victoryHalo&&(this.victoryHalo.visible=this.solved&&t>=1,this.victoryHalo.visible||this.victoryHalo.scale.set(1,1,1))}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.deadlock&&this.rimMat){const e=.5+.5*Math.sin(this.clockSec*4.2);this.rimMat.emissiveIntensity=.42+.42*e}if(this.solved&&this.animDuration===0&&this.victoryHalo&&this.victoryHaloMat){this.victoryHalo.visible=!0;const e=.5+.5*Math.sin(this.clockSec*3.4),s=.96+.08*e;this.victoryHalo.scale.set(s,1,s),this.victoryHalo.position.y=Ds+.03+.04*e,this.victoryHaloMat.emissiveIntensity=.72+.45*e}}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,p,m,_;gt(this.root),this.root.clear(),(t=this.woodCellGeom)==null||t.dispose(),(e=this.woodSkirtGeom)==null||e.dispose(),(s=this.dimpleGeom)==null||s.dispose(),(i=this.collarGeom)==null||i.dispose(),(n=this.targetRingGeom)==null||n.dispose(),(r=this.targetDiscGeom)==null||r.dispose(),(a=this.rimBarXGeom)==null||a.dispose(),(l=this.rimBarZGeom)==null||l.dispose(),(c=this.marbleGeom)==null||c.dispose(),(h=this.haloGeom)==null||h.dispose(),(u=this.woodTopMat)==null||u.dispose(),(d=this.woodSkirtMat)==null||d.dispose(),(p=this.dimpleMat)==null||p.dispose(),(m=this.collarMat)==null||m.dispose(),(_=this.targetBrassMat)==null||_.dispose(),this.woodCellGeom=null,this.woodSkirtGeom=null,this.dimpleGeom=null,this.collarGeom=null,this.targetRingGeom=null,this.targetDiscGeom=null,this.rimBarXGeom=null,this.rimBarZGeom=null,this.marbleGeom=null,this.haloGeom=null,this.woodTopMat=null,this.woodSkirtMat=null,this.dimpleMat=null,this.collarMat=null,this.targetBrassMat=null,this.marbles=[],this.rimMat=null,this.victoryHalo=null,this.victoryHaloMat=null}}Ee("pegs",()=>new Hv);const Pn=1.02,$s=0,zh=.22,Zi=.24,Bn=.04,Ml=.14,ji=Bn+Ml*.5;function Oo(o,t){return`${o},${t}`}function ga(o,t,e){return`${o}:${t},${e}`}function Fn(o){return!o||typeof o.state!="object"||o.state===null?{}:o.state}function Hh(o){const t=Fn(o),e=typeof t.rows=="number"&&t.rows>0?t.rows:0,s=typeof t.cols=="number"&&t.cols>0?t.cols:0,n=(Array.isArray(t.cells)?t.cells:[]).map(r=>Array.isArray(r)?r.map(a=>{if(a==null)return"w";const l=typeof a.down=="number"?String(a.down):"",c=typeof a.across=="number"?String(a.across):"";return!l&&!c?"x":`${l}\\${c}`}).join(","):"").join(";");return`${e}x${s}|${n}`}class Vv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"cluesGroup",new st);v(this,"cellsGroup",new st);v(this,"clueVisuals",[]);v(this,"whiteVisuals",[]);v(this,"whiteByCoord",new Map);v(this,"rows",5);v(this,"cols",5);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"wallGeom",null);v(this,"clueBodyGeom",null);v(this,"clueFaceGeom",null);v(this,"clueGrooveGeom",null);v(this,"trimHGeom",null);v(this,"trimVGeom",null);v(this,"wellGeom",null);v(this,"capGeom",null);v(this,"digitPlaneGeom",null);v(this,"conflictRingGeom",null);v(this,"wallMat",null);v(this,"clueBodyMat",null);v(this,"grooveMat",null);v(this,"wellMat",null);v(this,"trimNormMat",null);v(this,"trimSatMat",null);v(this,"trimConfMat",null);v(this,"clueMaterials",new Map);v(this,"digitMaterials",new Map);v(this,"colorCapNorm",new Gt(16710903));v(this,"colorCapSolvedA",new Gt(15531509));v(this,"colorCapSolvedB",new Gt(13761253));v(this,"colorCapConflict",new Gt(16704226));v(this,"colorEmissiveSolvedA",new Gt(1096065));v(this,"colorEmissiveSolvedB",new Gt(16096779));v(this,"tmpColor",new Gt)}init(t,e){const s=Fn(e),i=this.computeVisualSpan(s);xe(t,{backgroundHex:725536,keyPosition:[i*.85,i*1.45,i*.92],shadowExtent:i*.75}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.cellsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}computeVisualSpan(t){const e=typeof t.rows=="number"&&t.rows>0?t.rows:5,s=typeof t.cols=="number"&&t.cols>0?t.cols:5;return Math.max(6.2,Math.max(e,s)*Pn+1.4)}getCameraPreset(t){const e=Fn(t),s=this.computeVisualSpan(e);return{position:[0,s*1.16+.65,s*.68+.45],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.wallGeom=Q(.94,zh,.94,.055,2),this.wallGeom.userData.shared=!0,this.clueBodyGeom=Q(.94,Zi,.94,.055,2),this.clueBodyGeom.userData.shared=!0,this.clueFaceGeom=new he(.84,.84),this.clueFaceGeom.rotateX(-Math.PI/2),this.clueFaceGeom.userData.shared=!0,this.clueGrooveGeom=new jt(1.06,.014,.028),this.clueGrooveGeom.rotateY(-Math.PI/4),this.clueGrooveGeom.userData.shared=!0,this.trimHGeom=Q(.76,.042,.072,.015,1),this.trimHGeom.userData.shared=!0,this.trimVGeom=Q(.072,.042,.76,.015,1),this.trimVGeom.userData.shared=!0,this.wellGeom=Q(.92,.07,.92,.03,1),this.wellGeom.userData.shared=!0,this.capGeom=Q(.82,Ml,.82,.055,2),this.capGeom.userData.shared=!0,this.digitPlaneGeom=new he(.68,.68),this.digitPlaneGeom.rotateX(-Math.PI/2),this.digitPlaneGeom.userData.shared=!0,this.conflictRingGeom=new Qn(.41,.48,4),this.conflictRingGeom.rotateZ(Math.PI/4),this.conflictRingGeom.rotateX(-Math.PI/2),this.conflictRingGeom.userData.shared=!0,this.wallMat=new U({color:1712946,roughness:.56,metalness:.24}),this.wallMat.userData.shared=!0,this.clueBodyMat=new U({color:2372167,roughness:.46,metalness:.22}),this.clueBodyMat.userData.shared=!0,this.grooveMat=new U({color:725536,roughness:.78,metalness:.12}),this.grooveMat.userData.shared=!0,this.wellMat=new U({color:15328213,roughness:.62,metalness:.02}),this.wellMat.userData.shared=!0,this.trimNormMat=new U({color:3359061,roughness:.52,metalness:.25}),this.trimNormMat.userData.shared=!0,this.trimSatMat=new U({color:1096065,emissive:1096065,emissiveIntensity:.72,roughness:.28,metalness:.12}),this.trimSatMat.userData.shared=!0,this.trimConfMat=new U({color:15680580,emissive:14427686,emissiveIntensity:.65,roughness:.3,metalness:.12}),this.trimConfMat.userData.shared=!0,this.buildDigitMaterials()}buildDigitMaterials(){const t={norm:{fg:"#1e293b",glow:"rgba(15, 23, 42, 0.08)",emissive:0},conflict:{fg:"#991b1b",glow:"rgba(220, 38, 38, 0.32)",emissive:14427686},solved:{fg:"#065f46",glow:"rgba(16, 185, 129, 0.28)",emissive:1096065}};for(let e=1;e<=9;e++)for(const s of["norm","conflict","solved"]){const i=t[s],n=_e(192,192,(a,l,c)=>{a.fillStyle=i.fg,a.font="800 124px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.shadowColor=i.glow,a.shadowBlur=8,a.fillText(String(e),l/2,c/2+5)}),r=new U({map:n,transparent:!0,roughness:.28,metalness:.05,depthWrite:!1,emissive:i.emissive,emissiveMap:s==="norm"?null:n,emissiveIntensity:s==="norm"?0:.28});r.userData.shared=!0,this.digitMaterials.set(`${s}:${e}`,r)}}getClueFaceMaterial(t,e,s,i,n,r){const c=`${t??"-"}|${e??"-"}|${n?"c":s?"s":"n"}|${r?"c":i?"s":"n"}`,h=this.clueMaterials.get(c);if(h)return h;const u=_e(256,256,(p,m,_)=>{p.beginPath(),p.moveTo(0,0),p.lineTo(0,_),p.lineTo(m,_),p.closePath(),p.fillStyle=t===null?"#162030":n?"#4c1d24":s?"#0f3d33":"#1d293b",p.fill(),p.beginPath(),p.moveTo(0,0),p.lineTo(m,0),p.lineTo(m,_),p.closePath(),p.fillStyle=e===null?"#1a2436":r?"#55212a":i?"#13473b":"#273549",p.fill(),p.strokeStyle="#475569",p.lineWidth=6,p.beginPath(),p.moveTo(4,4),p.lineTo(m-4,_-4),p.stroke(),p.strokeStyle="rgba(148, 163, 184, 0.24)",p.lineWidth=5,p.strokeRect(3,3,m-6,_-6),p.textAlign="center",p.textBaseline="middle",t!==null&&(p.fillStyle=n?"#fca5a5":s?"#6ee7b7":"#f1f5f9",p.font=t>=10?"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 78px ui-sans-serif, system-ui, -apple-system, sans-serif",p.fillText(String(t),m*.29,_*.74)),e!==null&&(p.fillStyle=r?"#fca5a5":i?"#6ee7b7":"#f1f5f9",p.font=e>=10?"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 78px ui-sans-serif, system-ui, -apple-system, sans-serif",p.fillText(String(e),m*.71,_*.29))}),d=new U({map:u,roughness:.36,metalness:.14,emissive:s||i?366185:0,emissiveIntensity:s&&i?.14:s||i?.08:0});return d.userData.shared=!0,this.clueMaterials.set(c,d),d}cellWorldXZ(t,e){const s=(e-(this.cols-1)*.5)*Pn,i=(t-(this.rows-1)*.5)*Pn;return[s,i]}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.cluesGroup),this.cluesGroup.clear(),gt(this.cellsGroup),this.cellsGroup.clear(),this.clueVisuals=[],this.whiteVisuals=[],this.whiteByCoord.clear();const e=Fn(t);this.rows=typeof e.rows=="number"&&e.rows>0?e.rows:5,this.cols=typeof e.cols=="number"&&e.cols>0?e.cols:5,this.boardSignature=Hh(t);const s=this.cols*Pn,i=this.rows*Pn,n=new D(Q(s+.86,.38,i+.86,.16,2),new U({color:988970,roughness:.74,metalness:.24}));n.position.set(0,$s-.19,0),n.receiveShadow=!0,this.staticGroup.add(n);const r=new D(Q(s+.34,.1,i+.34,.06,1),new U({color:1976635,roughness:.58,metalness:.28}));r.position.set(0,$s-.02,0),r.receiveShadow=!0,this.staticGroup.add(r);const a=Array.isArray(e.cells)?e.cells:[];for(let l=0;l<this.rows;l++){const c=Array.isArray(a[l])?a[l]:[];for(let h=0;h<this.cols;h++){const u=c[h]??null,[d,p]=this.cellWorldXZ(l,h);if(u===null){const E=new D(this.wellGeom,this.wellMat);E.position.set(d,Bn-.035,p),E.receiveShadow=!0,this.staticGroup.add(E);const b=new st;b.position.set(d,ji,p),b.visible=!1;const A=new U({color:this.colorCapNorm.getHex(),roughness:.32,metalness:.04}),w=new D(this.capGeom,A);w.castShadow=!0,w.receiveShadow=!0,b.add(w);const S=this.digitMaterials.get("norm:1"),C=new D(this.digitPlaneGeom,S);C.position.y=Ml*.5+.004,b.add(C),this.cellsGroup.add(b);const G=new U({color:15680580,emissive:14427686,emissiveIntensity:.95,roughness:.25,transparent:!0,opacity:.92,side:as}),k=new D(this.conflictRingGeom,G);k.position.set(d,Bn+.012,p),k.visible=!1,this.cellsGroup.add(k);const O={r:l,c:h,value:0,inConflict:!1,capGroup:b,capMesh:w,capMat:A,digitMesh:C,conflictRing:k,conflictMat:G,animKind:"none"};this.whiteVisuals.push(O),this.whiteByCoord.set(Oo(l,h),O);continue}const m=typeof u.down=="number"?u.down:null,_=typeof u.across=="number"?u.across:null;if(m===null&&_===null){const E=new D(this.wallGeom,this.wallMat);E.position.set(d,$s+zh*.5,p),E.castShadow=!0,E.receiveShadow=!0,this.staticGroup.add(E);continue}const g=new D(this.clueBodyGeom,this.clueBodyMat);g.position.set(d,$s+Zi*.5,p),g.castShadow=!0,g.receiveShadow=!0,this.cluesGroup.add(g);const f=this.getClueFaceMaterial(m,_,!1,!1,!1,!1),y=new D(this.clueFaceGeom,f);y.position.set(d,$s+Zi+.003,p),this.cluesGroup.add(y);const M=new D(this.clueGrooveGeom,this.grooveMat);M.position.set(d,$s+Zi+.002,p),this.cluesGroup.add(M);let x=null;_!==null&&(x=new D(this.trimVGeom,this.trimNormMat),x.position.set(d+.445,$s+Zi-.015,p),this.cluesGroup.add(x));let T=null;m!==null&&(T=new D(this.trimHGeom,this.trimNormMat),T.position.set(d,$s+Zi-.015,p+.445),this.cluesGroup.add(T)),this.clueVisuals.push({r:l,c:h,down:m,across:_,faceMesh:y,acrossTrim:x,downTrim:T,downSat:!1,acrossSat:!1,downConf:!1,acrossConf:!1})}}}applySnapshot(t,e){var p;const s=Fn(t),i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Hh(t)!==this.boardSignature||this.wallGeom===null;this.wallGeom===null&&this.initSharedAssets(),a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=new Map;if(Array.isArray(s.satisfied_runs))for(const m of s.satisfied_runs)m&&typeof m.r=="number"&&typeof m.c=="number"&&c.set(ga(m.dir,m.r,m.c),m);for(const m of this.clueVisuals){const _=m.down!==null?c.get(ga("down",m.r,m.c)):void 0,g=m.across!==null?c.get(ga("across",m.r,m.c)):void 0,f=!!(_!=null&&_.satisfied),y=!!(g!=null&&g.satisfied),M=!!(_!=null&&_.conflict),x=!!(g!=null&&g.conflict);(a||f!==m.downSat||y!==m.acrossSat||M!==m.downConf||x!==m.acrossConf)&&(m.downSat=f,m.acrossSat=y,m.downConf=M,m.acrossConf=x,m.faceMesh.material=this.getClueFaceMaterial(m.down,m.across,f,y,M,x)),m.acrossTrim&&(m.acrossTrim.material=x?this.trimConfMat:y?this.trimSatMat:this.trimNormMat),m.downTrim&&(m.downTrim.material=M?this.trimConfMat:f?this.trimSatMat:this.trimNormMat)}const h=new Set;if(Array.isArray(s.conflicts))for(const m of s.conflicts)Array.isArray(m)&&m.length>=2&&h.add(Oo(m[0],m[1]));const u=new Map;if(!l&&(n.type==="set_cells"||n.type==="clear_board"||n.type==="solved")&&Array.isArray(n.cells))for(const m of n.cells)m&&typeof m.r=="number"&&typeof m.c=="number"&&u.set(Oo(m.r,m.c),m);const d=Array.isArray(s.grid)?s.grid:[];for(const m of this.whiteVisuals){const _=(p=d[m.r])==null?void 0:p[m.c],g=typeof _=="number"&&_>=1&&_<=9?_:0,f=Oo(m.r,m.c),y=u.get(f),M=typeof(y==null?void 0:y.prev)=="number"?y.prev:m.value,x=g!==m.value,T=!this.solved&&h.has(f);if(m.value=g,m.inConflict=T,!l&&(y!==void 0||x)?g>0&&g!==M?m.animKind="pop":g===0&&M>0?m.animKind="shrink":m.animKind="none":m.animKind="none",g>0){const E=this.solved?"solved":T?"conflict":"norm",b=this.digitMaterials.get(`${E}:${g}`);b&&(m.digitMesh.material=b)}this.solved?(m.capMat.color.copy(this.colorCapSolvedA),m.capMat.emissive.copy(this.colorEmissiveSolvedA),m.capMat.emissiveIntensity=.22):T?(m.capMat.color.copy(this.colorCapConflict),m.capMat.emissive.setHex(14427686),m.capMat.emissiveIntensity=.28):(m.capMat.color.copy(this.colorCapNorm),m.capMat.emissive.setHex(0),m.capMat.emissiveIntensity=0),m.conflictRing.visible=T,m.capGroup.visible=g>0||m.animKind==="shrink"}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.syncAnimation(this.animDuration===0?1:0)}syncAnimation(t){const e=Me(t),s=t<1?Math.sin(t*Math.PI)*.08:0;for(const i of this.whiteVisuals)if(i.animKind==="pop"){i.capGroup.visible=!0;const n=Bt(.56,1,e)+s,r=Bt(.12,1,e)+s*.6;i.capGroup.scale.set(n,r,n),i.capGroup.position.y=Bt(Bn+.02,ji,e)+s*.45,t>=1&&(i.animKind="none")}else if(i.animKind==="shrink")if(t>=1)i.capGroup.visible=!1,i.capGroup.scale.set(1,1,1),i.capGroup.position.y=ji,i.animKind="none";else{i.capGroup.visible=!0;const n=Bt(1,.08,e);i.capGroup.scale.set(n,n,n),i.capGroup.position.y=Bt(ji,Bn+.01,e)}else i.capGroup.visible=i.value>0,i.capGroup.scale.set(1,1,1),i.capGroup.position.y=ji}update(t){if(!Number.isFinite(t)||t<0||(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.animDuration>0))return;if(this.solved){for(const s of this.whiteVisuals){if(s.value<=0)continue;const i=.5+.5*Math.sin(this.clockSec*3.1-(s.r+s.c)*.42);this.tmpColor.lerpColors(this.colorCapSolvedA,this.colorCapSolvedB,i),s.capMat.color.copy(this.tmpColor),this.tmpColor.lerpColors(this.colorEmissiveSolvedA,this.colorEmissiveSolvedB,i*.35),s.capMat.emissive.copy(this.tmpColor),s.capMat.emissiveIntensity=.14+.24*i,s.capGroup.position.y=ji+.025*i}return}const e=.5+.5*Math.sin(this.clockSec*5.2);for(const s of this.whiteVisuals)s.inConflict&&(s.conflictMat.emissiveIntensity=.55+.65*e,s.conflictMat.opacity=.68+.28*e,s.value>0&&(s.capMat.emissiveIntensity=.18+.22*e))}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,p,m,_,g,f;gt(this.root),this.staticGroup.clear(),this.cluesGroup.clear(),this.cellsGroup.clear(),this.root.clear(),(t=this.wallGeom)==null||t.dispose(),(e=this.clueBodyGeom)==null||e.dispose(),(s=this.clueFaceGeom)==null||s.dispose(),(i=this.clueGrooveGeom)==null||i.dispose(),(n=this.trimHGeom)==null||n.dispose(),(r=this.trimVGeom)==null||r.dispose(),(a=this.wellGeom)==null||a.dispose(),(l=this.capGeom)==null||l.dispose(),(c=this.digitPlaneGeom)==null||c.dispose(),(h=this.conflictRingGeom)==null||h.dispose(),(u=this.wallMat)==null||u.dispose(),(d=this.clueBodyMat)==null||d.dispose(),(p=this.grooveMat)==null||p.dispose(),(m=this.wellMat)==null||m.dispose(),(_=this.trimNormMat)==null||_.dispose(),(g=this.trimSatMat)==null||g.dispose(),(f=this.trimConfMat)==null||f.dispose(),this.wallGeom=null,this.clueBodyGeom=null,this.clueFaceGeom=null,this.clueGrooveGeom=null,this.trimHGeom=null,this.trimVGeom=null,this.wellGeom=null,this.capGeom=null,this.digitPlaneGeom=null,this.conflictRingGeom=null,this.wallMat=null,this.clueBodyMat=null,this.grooveMat=null,this.wellMat=null,this.trimNormMat=null,this.trimSatMat=null,this.trimConfMat=null,be(this.clueMaterials),be(this.digitMaterials),this.clueVisuals=[],this.whiteVisuals=[],this.whiteByCoord.clear(),this.boardSignature="",this.solved=!1,this.animElapsed=0,this.animDuration=0}}Ee("kakuro",()=>new Vv);const vi=.08,nd=.4,mi=.44,Wv=nd*mi,di=vi+Wv-.015,$v=vi+.022,Xs=.44,Dn=.24,_a=6;function ir(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function Vh(o,t){return typeof o=="number"&&Number.isFinite(o)&&o>=1?Math.floor(o):t}function Wh(o,t){return typeof o=="number"&&Number.isFinite(o)&&o>=0?Math.floor(o):t}function xl(o){return o==="W"?"W":o==="B"?"B":"."}function $h(o,t,e){const s=[],i=Array.isArray(o)?o:[];for(let n=0;n<t;n++){const r=i[n],a=[];if(typeof r=="string")for(let l=0;l<e;l++)a.push(xl(r.charAt(l)));else if(Array.isArray(r))for(let l=0;l<e;l++)a.push(xl(r[l]));else for(let l=0;l<e;l++)a.push(".");s.push(a)}return s}function Xv(o,t,e){if(!Array.isArray(o))return[];const s=[];for(const i of o){if(!Array.isArray(i)||i.length<2)continue;const n=i[0],r=i[1];typeof n=="number"&&typeof r=="number"&&Number.isInteger(n)&&Number.isInteger(r)&&n>=0&&n<t-1&&r>=0&&r<e-1&&s.push([n,r])}return s}function qv(o){if(!Array.isArray(o))return[];const t=[];for(const e of o){if(!ir(e))continue;const s=e.r,i=e.c,n=e.color,r=e.prev;typeof s=="number"&&typeof i=="number"&&Number.isInteger(s)&&Number.isInteger(i)&&typeof n=="string"&&t.push({r:s,c:i,color:n,prev:typeof r=="string"?r:void 0})}return t}function nr(o){const t=ir(o.state)?o.state:{},e=ir(o.meta)?o.meta:{},s=ir(o.anim_hint)?o.anim_hint:{},i=Vh(t.rows,6),n=Vh(t.cols,6),r=$h(t.givens,i,n),a=$h(t.grid,i,n),l=Xv(t.violations_2x2,i,n),c=Wh(t.white_components,0),h=Wh(t.black_components,0),u=e.solved===!0,d=typeof s.type=="string"?s.type:"idle",p=qv(s.cells);return{rows:i,cols:n,givens:r,grid:a,violations:l,whiteComponents:c,blackComponents:h,solved:u,hintType:d,hintCells:p}}function Xh(o){const t=nr(o),e=t.givens.map(s=>s.join("")).join("/");return`${t.rows}x${t.cols}|g:${e}`}function Yv(o){const t=Ie(o,0,1);return t>=1?1:1-Math.exp(-6.2*t)*Math.cos(t*Math.PI*2.5)}function qh(o,t){return`${o},${t}`}class Zv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"violationsGroup",new st);v(this,"stonesGroup",new st);v(this,"statusGroup",new st);v(this,"cells",[]);v(this,"violationPool",[]);v(this,"activeViolations",0);v(this,"whitePips",[]);v(this,"blackPips",[]);v(this,"trimMat",null);v(this,"rows",6);v(this,"cols",6);v(this,"boardSignature","");v(this,"solved",!1);v(this,"whiteComponents",0);v(this,"blackComponents",0);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"tileGeom",null);v(this,"seatGeom",null);v(this,"stoneGeom",null);v(this,"collarGeom",null);v(this,"violBarHGeom",null);v(this,"violBarVGeom",null);v(this,"violPadGeom",null);v(this,"pipBezelGeom",null);v(this,"pipBulbGeom",null);v(this,"legendDiscGeom",null);v(this,"woodFrameMat",null);v(this,"woodPlinthMat",null);v(this,"groutMat",null);v(this,"tileMatA",null);v(this,"tileMatB",null);v(this,"seatMat",null);v(this,"whiteStoneMat",null);v(this,"blackStoneMat",null);v(this,"collarMat",null);v(this,"pipBezelMat",null)}init(t,e){const s=nr(e),i=Math.max(6,s.rows,s.cols);xe(t,{backgroundHex:988185,keyPosition:[i*.95,i*1.55,i*1.05],keyIntensity:1.5,shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.violationsGroup),this.root.add(this.stonesGroup),this.root.add(this.statusGroup),this.initSharedAssets(),this.rebuildBoard(s,Xh(e)),this.applySnapshot(e,0)}getCameraPreset(t){const e=nr(t),s=Math.max(6,e.rows,e.cols);return{position:[0,s*1.2+.9,s*.85+.65],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.tileGeom=Q(.94,.06,.94,.025,1),this.tileGeom.userData.shared=!0,this.seatGeom=new re(.35,.31,.008,24),this.seatGeom.userData.shared=!0,this.stoneGeom=new Re(nd,28,18),this.stoneGeom.userData.shared=!0,this.collarGeom=new de(.425,.03,10,32),this.collarGeom.rotateX(Math.PI/2),this.collarGeom.userData.shared=!0,this.violBarHGeom=Q(2.04,.045,.085,.016,1),this.violBarHGeom.userData.shared=!0,this.violBarVGeom=Q(.085,.045,2.04,.016,1),this.violBarVGeom.userData.shared=!0,this.violPadGeom=new he(1.94,1.94),this.violPadGeom.rotateX(-Math.PI/2),this.violPadGeom.userData.shared=!0,this.pipBezelGeom=new de(.105,.02,8,20),this.pipBezelGeom.rotateX(Math.PI/2),this.pipBezelGeom.userData.shared=!0,this.pipBulbGeom=new Re(.088,14,10),this.pipBulbGeom.userData.shared=!0,this.legendDiscGeom=new re(.135,.145,.04,22),this.legendDiscGeom.userData.shared=!0,this.woodFrameMat=new U({color:9067058,roughness:.44,metalness:.05}),this.woodFrameMat.userData.shared=!0,this.woodPlinthMat=new U({color:5387291,roughness:.58,metalness:.06}),this.woodPlinthMat.userData.shared=!0,this.groutMat=new U({color:4608330,roughness:.88,metalness:.04}),this.groutMat.userData.shared=!0,this.tileMatA=new U({color:8293763,roughness:.82,metalness:.03}),this.tileMatA.userData.shared=!0,this.tileMatB=new U({color:7635833,roughness:.84,metalness:.03}),this.tileMatB.userData.shared=!0,this.seatMat=new U({color:6780268,roughness:.9,metalness:.02}),this.seatMat.userData.shared=!0,this.whiteStoneMat=new ms({color:16183782,roughness:.22,metalness:.02,clearcoat:.38,clearcoatRoughness:.2}),this.whiteStoneMat.userData.shared=!0,this.blackStoneMat=new ms({color:1514274,roughness:.24,metalness:.08,clearcoat:.48,clearcoatRoughness:.16}),this.blackStoneMat.userData.shared=!0,this.collarMat=new U({color:13939306,roughness:.24,metalness:.86,emissive:2891784,emissiveIntensity:.12}),this.collarMat.userData.shared=!0,this.pipBezelMat=new U({color:12163934,roughness:.3,metalness:.78}),this.pipBezelMat.userData.shared=!0}cellWorldXZ(t,e){const s=e-(this.cols-1)*.5,i=t-(this.rows-1)*.5;return[s,i]}clearBoardGroups(){gt(this.staticGroup),this.staticGroup.clear(),gt(this.violationsGroup),this.violationsGroup.clear(),gt(this.stonesGroup),this.stonesGroup.clear(),gt(this.statusGroup),this.statusGroup.clear(),this.cells=[],this.violationPool=[],this.activeViolations=0,this.whitePips=[],this.blackPips=[],this.trimMat=null}rebuildBoard(t,e){this.clearBoardGroups(),this.rows=t.rows,this.cols=t.cols,this.boardSignature=e;const s=this.cols,i=this.rows,n=s+Xs*2+.12,r=i+Xs*2+.12,a=Q(n+.22,.22,r+.22,.08,2),l=new D(a,this.woodPlinthMat??void 0);l.position.set(0,-.15,0),l.receiveShadow=!0,this.staticGroup.add(l);const c=new jt(s+.12,.12,i+.12),h=new D(c,this.groutMat??void 0);h.position.set(0,0,0),h.receiveShadow=!0,this.staticGroup.add(h);const u=Q(n,Dn,Xs,.055,2),d=(i+.12+Xs)*.5,p=new D(u,this.woodFrameMat??void 0);p.position.set(0,.06,-d),p.castShadow=!0,p.receiveShadow=!0,this.staticGroup.add(p);const m=new D(Q(n,Dn,Xs,.055,2),this.woodFrameMat??void 0);m.position.set(0,.06,d),m.castShadow=!0,m.receiveShadow=!0,this.staticGroup.add(m);const _=i+.14,g=(s+.12+Xs)*.5,f=new D(Q(Xs,Dn,_,.055,2),this.woodFrameMat??void 0);f.position.set(-g,.06,0),f.castShadow=!0,f.receiveShadow=!0,this.staticGroup.add(f);const y=new D(Q(Xs,Dn,_,.055,2),this.woodFrameMat??void 0);y.position.set(g,.06,0),y.castShadow=!0,y.receiveShadow=!0,this.staticGroup.add(y),this.trimMat=new U({color:12755298,emissive:1096065,emissiveIntensity:0,roughness:.32,metalness:.72});const M=.035,x=.045,T=vi+.01,E=new D(new jt(s+.12,M,x),this.trimMat);E.position.set(0,T,-(i*.5+.06)),this.staticGroup.add(E);const b=new D(new jt(s+.12,M,x),this.trimMat);b.position.set(0,T,i*.5+.06),this.staticGroup.add(b);const A=new D(new jt(x,M,i+.12),this.trimMat);A.position.set(-(s*.5+.06),T,0),this.staticGroup.add(A);const w=new D(new jt(x,M,i+.12),this.trimMat);w.position.set(s*.5+.06,T,0),this.staticGroup.add(w);for(let S=0;S<this.rows;S++){const C=[];for(let G=0;G<this.cols;G++){const[k,O]=this.cellWorldXZ(S,G),H=(S+G)%2===0?this.tileMatA:this.tileMatB,B=new D(this.tileGeom??void 0,H??void 0);B.position.set(k,vi-.03,O),B.receiveShadow=!0,this.staticGroup.add(B);const $=new D(this.seatGeom??void 0,this.seatMat??void 0);$.position.set(k,vi+.002,O),$.receiveShadow=!0,this.staticGroup.add($);const F=t.givens[S][G]!==".",Z=new D(this.collarGeom??void 0,this.collarMat??void 0);Z.position.set(k,$v,O),Z.visible=F,Z.receiveShadow=!0,this.stonesGroup.add(Z);const j=new D(this.stoneGeom??void 0,this.whiteStoneMat??void 0);j.position.set(k,di,O),j.scale.set(1,mi,1),j.castShadow=!0,j.receiveShadow=!0,j.visible=!1,this.stonesGroup.add(j),C.push({r:S,c:G,isGiven:F,color:".",stoneMesh:j,collarMesh:Z,animKind:"none",clearPrevColor:null})}this.cells.push(C)}this.whitePips=this.buildStatusBank(-g,this.whiteStoneMat,"white-status-bank"),this.blackPips=this.buildStatusBank(g,this.blackStoneMat,"black-status-bank")}buildStatusBank(t,e,s){const i=new st;i.name=s;const n=.06+Dn*.5+.008,r=Math.min(.42,(this.rows-.8)/(_a+1)),a=-(_a*r)*.5,l=new D(this.legendDiscGeom??void 0,e??void 0);l.position.set(t,n+.015,a-r*.45),i.add(l);const c=[];for(let h=0;h<_a;h++){const u=a+(h+.55)*r,d=new D(this.pipBezelGeom??void 0,this.pipBezelMat??void 0);d.position.set(t,n+.004,u),i.add(d);const p=new U({color:2502186,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.15}),m=new D(this.pipBulbGeom??void 0,p);m.position.set(t,n+.01,u),m.scale.set(1,.55,1),i.add(m),c.push({bulbMat:p,active:!1,mode:"off"})}return this.statusGroup.add(i),c}ensureViolationFrame(t){for(;this.violationPool.length<=t;){const e=new st,s=new U({color:15680580,emissive:14427686,emissiveIntensity:1.05,roughness:.22,metalness:.12}),i=new bi({color:15680580,transparent:!0,opacity:.22,depthWrite:!1}),n=vi+.025,r=new D(this.violBarHGeom??void 0,s);r.position.set(0,n,-.98),e.add(r);const a=new D(this.violBarHGeom??void 0,s);a.position.set(0,n,.98),e.add(a);const l=new D(this.violBarVGeom??void 0,s);l.position.set(-.98,n,0),e.add(l);const c=new D(this.violBarVGeom??void 0,s);c.position.set(.98,n,0),e.add(c);const h=new D(this.violPadGeom??void 0,i);h.position.set(0,vi+.008,0),e.add(h),e.visible=!1,this.violationsGroup.add(e),this.violationPool.push({group:e,barMat:s,padMat:i})}return this.violationPool[t]}syncViolations(t){this.activeViolations=t.length;for(let e=0;e<t.length;e++){const[s,i]=t[e],n=this.ensureViolationFrame(e),[r,a]=this.cellWorldXZ(s,i);n.group.position.set(r+.5,0,a+.5),n.group.visible=!0,n.barMat.emissiveIntensity=1.05,n.padMat.opacity=.22}for(let e=t.length;e<this.violationPool.length;e++)this.violationPool[e].group.visible=!1}syncStatusPips(t,e,s){const i=e>1?Math.min(e,t.length):0;for(let n=0;n<t.length;n++){const r=t[n];s&&n===0?(r.active=!0,r.mode="solved",r.bulbMat.color.setHex(7268279),r.bulbMat.emissive.setHex(1096065),r.bulbMat.emissiveIntensity=.95):e===1&&n===0?(r.active=!0,r.mode="ok",r.bulbMat.color.setHex(3462041),r.bulbMat.emissive.setHex(366185),r.bulbMat.emissiveIntensity=.55):e>1&&n<i?(r.active=!0,r.mode="warn",r.bulbMat.color.setHex(16486972),r.bulbMat.emissive.setHex(15680580),r.bulbMat.emissiveIntensity=.9):(r.active=!1,r.mode="off",r.bulbMat.color.setHex(2502186),r.bulbMat.emissive.setHex(0),r.bulbMat.emissiveIntensity=0)}}materialForColor(t){return(t==="W"?this.whiteStoneMat:this.blackStoneMat)??void 0}applySnapshot(t,e){const s=nr(t),i=Xh(t);i!==this.boardSignature&&this.rebuildBoard(s,i),this.solved=s.solved,this.whiteComponents=s.whiteComponents,this.blackComponents=s.blackComponents;const n=new Map;for(const l of s.hintCells)n.set(qh(l.r,l.c),l);const r=e>0&&(s.hintType==="set_cells"||s.hintType==="clear_board"||s.hintType==="solved");let a=!1;for(let l=0;l<this.rows;l++)for(let c=0;c<this.cols;c++){const h=this.cells[l][c],u=h.color,d=s.grid[l][c],p=n.get(qh(l,c)),m=p!=null&&p.prev?xl(p.prev):u;h.isGiven=s.givens[l][c]!==".",h.collarMesh.visible=h.isGiven,h.color=d,h.animKind="none",h.clearPrevColor=null,r&&(p!==void 0||u!==d)&&(d!=="."&&m==="."?(h.animKind="pop_in",a=!0):d!=="."&&m!=="."&&m!==d?(h.animKind="recolor",a=!0):d==="."&&m!=="."&&(h.animKind="clear_out",h.clearPrevColor=m,a=!0)),this.snapCellVisual(h)}this.syncViolations(s.violations),this.syncStatusPips(this.whitePips,this.whiteComponents,this.solved),this.syncStatusPips(this.blackPips,this.blackComponents,this.solved),this.trimMat&&(this.solved?(this.trimMat.color.setHex(7268279),this.trimMat.emissive.setHex(1096065),this.trimMat.emissiveIntensity=.55):(this.trimMat.color.setHex(12755298),this.trimMat.emissive.setHex(1096065),this.trimMat.emissiveIntensity=0)),r&&a?(this.animElapsed=0,this.animDuration=Math.max(.08,e/1e3),this.syncAnimation(0)):(this.animElapsed=0,this.animDuration=0)}snapCellVisual(t){const[e,s]=this.cellWorldXZ(t.r,t.c);if(t.stoneMesh.position.set(e,di,s),t.stoneMesh.scale.set(1,mi,1),t.color==="W"||t.color==="B"){const i=this.materialForColor(t.color);i&&(t.stoneMesh.material=i),t.stoneMesh.visible=!0}else t.stoneMesh.visible=!1}syncAnimation(t){const e=Ie(t,0,1);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.cells[s][i];if(n.animKind==="none")continue;const[r,a]=this.cellWorldXZ(s,i);if(n.animKind==="pop_in"&&(n.color==="W"||n.color==="B")){const l=Math.max(.02,Yv(e)),c=(1-Me(e))*.24,h=this.materialForColor(n.color);h&&(n.stoneMesh.material=h),n.stoneMesh.visible=!0,n.stoneMesh.scale.set(l,mi*l,l),n.stoneMesh.position.set(r,di+c,a)}else if(n.animKind==="recolor"&&(n.color==="W"||n.color==="B")){const l=1+.16*Math.sin(e*Math.PI),c=.2*Math.sin(e*Math.PI),h=this.materialForColor(n.color);h&&(n.stoneMesh.material=h),n.stoneMesh.visible=!0,n.stoneMesh.scale.set(l,mi*l,l),n.stoneMesh.position.set(r,di+c,a)}else if(n.animKind==="clear_out"){const l=1-Me(e);if(l<=.02||n.clearPrevColor===null)n.stoneMesh.visible=!1,n.stoneMesh.scale.set(1,mi,1),n.stoneMesh.position.set(r,di,a);else{const c=this.materialForColor(n.clearPrevColor);c&&(n.stoneMesh.material=c),n.stoneMesh.visible=!0,n.stoneMesh.scale.set(l,mi*l,l),n.stoneMesh.position.set(r,di+(1-l)*.1,a)}}}}update(t){const e=Number.isFinite(t)&&t>0?t:0;if(this.clockSec+=e,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+e),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration)){this.animDuration=0;for(let i=0;i<this.rows;i++)for(let n=0;n<this.cols;n++){const r=this.cells[i][n];r.animKind="none",r.clearPrevColor=null,this.snapCellVisual(r)}}if(this.activeViolations>0){const i=.5+.5*Math.sin(this.clockSec*5.4);for(let n=0;n<this.activeViolations;n++){const r=this.violationPool[n];r.barMat.emissiveIntensity=.7+.7*i,r.padMat.opacity=.14+.16*i}}const s=.5+.5*Math.sin(this.clockSec*4.4);for(const i of[this.whitePips,this.blackPips])for(const n of i)n.mode==="warn"?n.bulbMat.emissiveIntensity=.55+.65*s:n.mode==="solved"&&(n.bulbMat.emissiveIntensity=.75+.35*Math.sin(this.clockSec*2.6));if(this.solved&&this.animDuration===0){this.trimMat&&(this.trimMat.emissiveIntensity=.45+.3*Math.sin(this.clockSec*2.6));for(let i=0;i<this.rows;i++)for(let n=0;n<this.cols;n++){const r=this.cells[i][n];if(!r.stoneMesh.visible)continue;const a=.5+.5*Math.sin(this.clockSec*2.4-(i+n)*.42);r.stoneMesh.position.y=di+a*.032}}}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,p,m,_,g,f,y,M,x;this.clearBoardGroups(),this.root.clear(),(t=this.tileGeom)==null||t.dispose(),(e=this.seatGeom)==null||e.dispose(),(s=this.stoneGeom)==null||s.dispose(),(i=this.collarGeom)==null||i.dispose(),(n=this.violBarHGeom)==null||n.dispose(),(r=this.violBarVGeom)==null||r.dispose(),(a=this.violPadGeom)==null||a.dispose(),(l=this.pipBezelGeom)==null||l.dispose(),(c=this.pipBulbGeom)==null||c.dispose(),(h=this.legendDiscGeom)==null||h.dispose(),(u=this.woodFrameMat)==null||u.dispose(),(d=this.woodPlinthMat)==null||d.dispose(),(p=this.groutMat)==null||p.dispose(),(m=this.tileMatA)==null||m.dispose(),(_=this.tileMatB)==null||_.dispose(),(g=this.seatMat)==null||g.dispose(),(f=this.whiteStoneMat)==null||f.dispose(),(y=this.blackStoneMat)==null||y.dispose(),(M=this.collarMat)==null||M.dispose(),(x=this.pipBezelMat)==null||x.dispose(),this.tileGeom=null,this.seatGeom=null,this.stoneGeom=null,this.collarGeom=null,this.violBarHGeom=null,this.violBarVGeom=null,this.violPadGeom=null,this.pipBezelGeom=null,this.pipBulbGeom=null,this.legendDiscGeom=null,this.woodFrameMat=null,this.woodPlinthMat=null,this.groutMat=null,this.tileMatA=null,this.tileMatB=null,this.seatMat=null,this.whiteStoneMat=null,this.blackStoneMat=null,this.collarMat=null,this.pipBezelMat=null,this.boardSignature="",this.solved=!1,this.animElapsed=0,this.animDuration=0}}Ee("yinyang",()=>new Zv);const Gs=1,Gn=.08,va=.175,In=.2,Ln=-.14;function pi(o,t,e){return`${o},${t},${e}`}function Yh(o){switch(o){case"N":return[0,0,-1];case"E":return[1,0,0];case"S":return[0,0,1];case"W":return[-1,0,0];case"T":return[0,1,0];case"B":return[0,-1,0];default:return[0,0,0]}}function Zh(o){switch(o){case"E":return 0;case"S":return-Math.PI*.5;case"W":return Math.PI;case"N":return Math.PI*.5;default:return 0}}function Ma(o,t){const e=Number.isFinite(t)?(Math.round(t/90)*90%360+360)%360:0;return o==="cross"||o==="spacer"?0:o==="straight"?e%180:e}function jh(o){const t=o.state??{},e=Math.max(1,Number(t.rows)||4),s=Math.max(1,Number(t.cols)||4),i=Math.max(1,Number(t.layers)||3),n=Math.max(1,Number(t.max_momentum)||3),r=t.start?`${t.start.r},${t.start.c},${t.start.z},${t.start.exit_face}`:"none",a=t.goal?`${t.goal.r},${t.goal.c},${t.goal.z},${t.goal.entry_face}`:"none",l=(Array.isArray(t.obstacles)?t.obstacles:[]).map(h=>`${h.r},${h.c},${h.z}`).sort().join(";"),c=(Array.isArray(t.checkpoints)?t.checkpoints:[]).map(h=>`${h.r},${h.c},${h.z}`).sort().join(";");return`${e}x${s}x${i}|m:${n}|s:${r}|g:${a}|o:${l}|cp:${c}`}class jv{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"blocksGroup",new st);v(this,"checkpointsGroup",new st);v(this,"trailGroup",new st);v(this,"blockVisuals",new Map);v(this,"checkpointVisuals",[]);v(this,"labelMaterials",new Map);v(this,"sphereMesh",null);v(this,"sphereMat",null);v(this,"statusRingMesh",null);v(this,"statusRingMat",null);v(this,"goalGlowMat",null);v(this,"padGeom",null);v(this,"labelPlaneGeom",null);v(this,"obstacleGeom",null);v(this,"obstacleBandGeom",null);v(this,"fixedBodyGeom",null);v(this,"spacerGeom",null);v(this,"spacerBandGeom",null);v(this,"straightBaseGeom",null);v(this,"straightWallGeom",null);v(this,"straightGrooveGeom",null);v(this,"straightRailGeom",null);v(this,"turnBaseGeom",null);v(this,"turnArcGeom",null);v(this,"turnOuterXGeom",null);v(this,"turnOuterZGeom",null);v(this,"turnInnerPostGeom",null);v(this,"shellGlassGeom",null);v(this,"dropShaftGeom",null);v(this,"dropFunnelGeom",null);v(this,"dropIntakeGeom",null);v(this,"chevronGeom",null);v(this,"rampChuteGeom",null);v(this,"rampFunnelGeom",null);v(this,"crossUpperTroughGeom",null);v(this,"crossUpperRailGeom",null);v(this,"crossTunnelGeom",null);v(this,"crossCollarGeom",null);v(this,"checkpointRingGeom",null);v(this,"padMatA",null);v(this,"padMatB",null);v(this,"obstacleMat",null);v(this,"obstacleBandMat",null);v(this,"startMat",null);v(this,"startAccentMat",null);v(this,"goalMat",null);v(this,"portDarkMat",null);v(this,"woodMat",null);v(this,"woodTranslucentMat",null);v(this,"crossWoodMat",null);v(this,"spacerMat",null);v(this,"spacerBandMat",null);v(this,"grooveMat",null);v(this,"brassMat",null);v(this,"shaftMat",null);v(this,"dropAccentMat",null);v(this,"rampChuteMat",null);v(this,"rampAccentMat",null);v(this,"crossTunnelMat",null);v(this,"crossCollarMat",null);v(this,"ghostPostMat",null);v(this,"rows",4);v(this,"cols",4);v(this,"layers",3);v(this,"signature","");v(this,"solved",!1);v(this,"lastSimFailed",!1);v(this,"clockSec",0);v(this,"popElapsed",0);v(this,"popDuration",0);v(this,"hasBall",!1);v(this,"ballWaypoints",[]);v(this,"ballCumLengths",[]);v(this,"ballTotalLen",0);v(this,"ballAnimElapsed",0);v(this,"ballAnimDuration",0);v(this,"currentBallWorld",new N);v(this,"lastTrailKey","");v(this,"tmpVec",new N);v(this,"goldColor",new Gt(16498468));v(this,"hitColor",new Gt(3462041));v(this,"failColor",new Gt(15680580));v(this,"solveColor",new Gt(1096065))}init(t,e){const s=e.state??{},i=this.computeSpan(s),n=Math.max(2,Number(s.layers)||3);xe(t,{backgroundHex:791330,fogHex:791330,fogNear:i*3.4,fogFar:i*8.5,keyPosition:[i*1.15,n*1.6+i*1.4,i*1.25],keyIntensity:1.5,shadowExtent:Math.max(8,i+n*.8)}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.blocksGroup),this.root.add(this.checkpointsGroup),this.root.add(this.trailGroup),this.initSharedAssets(),this.initBallAndRing(),this.rebuildStaticBoard(e),this.applySnapshot(e,0)}computeSpan(t){const e=Math.max(2,Number(t.rows)||4),s=Math.max(2,Number(t.cols)||4),i=Math.max(1,Number(t.layers)||3);return Math.max(5.5,e+1.5,s+1.5,i*1.45+1.5)}getCameraPreset(t){const e=t.state??{},s=this.computeSpan(e),i=Math.max(1,Number(e.layers)||3),n=Gn+i*.44;return{position:[s*.92,n+s*.88,s*1.18],target:[0,n,0],fov:40,maxPolarAngle:Math.PI*.48}}voxelToWorld(t,e,s,i){const n=(e-(this.cols-1)*.5)*Gs,r=Gn+(s+.5)*Gs,a=(t-(this.rows-1)*.5)*Gs;return i?i.set(n,r,a):new N(n,r,a)}markShared(t){return t.userData.shared=!0,t}initSharedAssets(){this.padGeom=this.markShared(Q(.95,.04,.95,.025,1)),this.labelPlaneGeom=this.markShared(new he(.56,.34)),this.obstacleGeom=this.markShared(Q(.94,.96,.94,.055,2)),this.obstacleBandGeom=this.markShared(new jt(.96,.12,.96)),this.fixedBodyGeom=this.markShared(Q(.94,.96,.94,.07,2)),this.spacerGeom=this.markShared(Q(.9,.94,.9,.06,2)),this.spacerBandGeom=this.markShared(new jt(.92,.08,.92)),this.straightBaseGeom=this.markShared(Q(.94,.56,.94,.045,2)),this.straightWallGeom=this.markShared(Q(.94,.4,.24,.035,1)),this.straightGrooveGeom=this.markShared(new jt(.95,.08,.44)),this.straightRailGeom=this.markShared(new jt(.94,.035,.04)),this.turnBaseGeom=this.markShared(Q(.94,.56,.94,.045,2)),this.turnArcGeom=this.markShared(new de(.47,.095,10,18,Math.PI*.5)),this.turnOuterXGeom=this.markShared(Q(.94,.4,.22,.035,1)),this.turnOuterZGeom=this.markShared(Q(.22,.4,.72,.035,1)),this.turnInnerPostGeom=this.markShared(Q(.22,.4,.22,.04,1)),this.shellGlassGeom=this.markShared(Q(.93,.95,.93,.06,2)),this.dropShaftGeom=this.markShared(new re(.21,.21,.96,18)),this.dropFunnelGeom=this.markShared(new de(.24,.05,10,20)),this.dropIntakeGeom=this.markShared(new jt(.5,.22,.34)),this.chevronGeom=this.markShared(new Jn(.11,.22,4));const t=new dl([new N(0,.46,0),new N(.03,.22,0),new N(.2,.04,0),new N(.47,0,0)]);this.rampChuteGeom=this.markShared(new ur(t,14,.145,12,!1)),this.rampFunnelGeom=this.markShared(new de(.21,.042,10,18)),this.crossUpperTroughGeom=this.markShared(new jt(.95,.1,.38)),this.crossUpperRailGeom=this.markShared(new jt(.94,.16,.07)),this.crossTunnelGeom=this.markShared(new re(.16,.16,.95,16)),this.crossCollarGeom=this.markShared(new de(.18,.04,8,16)),this.checkpointRingGeom=this.markShared(new de(.32,.048,12,28)),this.padMatA=this.markShared(new U({color:14071176,roughness:.72,metalness:.04})),this.padMatB=this.markShared(new U({color:13149300,roughness:.76,metalness:.04})),this.obstacleMat=this.markShared(new U({color:2765892,roughness:.85,metalness:.14})),this.obstacleBandMat=this.markShared(new U({color:1712688,roughness:.75,metalness:.22})),this.startMat=this.markShared(new U({color:561586,emissive:440020,emissiveIntensity:.28,roughness:.3,metalness:.32})),this.startAccentMat=this.markShared(new U({color:6809849,emissive:2282478,emissiveIntensity:.55,roughness:.22,metalness:.35})),this.goalMat=this.markShared(new U({color:366185,emissive:1096065,emissiveIntensity:.28,roughness:.3,metalness:.32})),this.portDarkMat=this.markShared(new U({color:593690,roughness:.9,metalness:.1})),this.woodMat=this.markShared(new U({color:14262363,roughness:.52,metalness:.05})),this.woodTranslucentMat=this.markShared(new U({color:14922096,roughness:.36,metalness:.05,transparent:!0,opacity:.62,depthWrite:!1})),this.crossWoodMat=this.markShared(new U({color:15116364,roughness:.32,metalness:.08,transparent:!0,opacity:.52,depthWrite:!1})),this.spacerMat=this.markShared(new U({color:10265519,roughness:.78,metalness:.06})),this.spacerBandMat=this.markShared(new U({color:6583435,roughness:.72,metalness:.14})),this.grooveMat=this.markShared(new U({color:4927001,roughness:.42,metalness:.18})),this.brassMat=this.markShared(new U({color:16096779,roughness:.28,metalness:.65})),this.shaftMat=this.markShared(new U({color:1973038,roughness:.38,metalness:.35})),this.dropAccentMat=this.markShared(new U({color:15235577,emissive:12592851,emissiveIntensity:.45,roughness:.28,metalness:.3})),this.rampChuteMat=this.markShared(new U({color:3900150,emissive:1920728,emissiveIntensity:.25,roughness:.28,metalness:.52})),this.rampAccentMat=this.markShared(new U({color:8246268,emissive:3718648,emissiveIntensity:.45,roughness:.25,metalness:.35})),this.crossTunnelMat=this.markShared(new U({color:7877903,roughness:.35,metalness:.42})),this.crossCollarMat=this.markShared(new U({color:16498468,emissive:14251782,emissiveIntensity:.35,roughness:.26,metalness:.6})),this.ghostPostMat=this.markShared(new U({color:4674921,roughness:.6,metalness:.2,transparent:!0,opacity:.32}))}initBallAndRing(){this.sphereMat=new U({color:15857145,metalness:.94,roughness:.1,emissive:0,emissiveIntensity:0}),this.sphereMesh=new D(new Re(va,24,18),this.sphereMat),this.sphereMesh.castShadow=!0,this.sphereMesh.visible=!1,this.root.add(this.sphereMesh),this.statusRingMat=new U({color:15680580,emissive:15680580,emissiveIntensity:.85,roughness:.25,transparent:!0,opacity:.9}),this.statusRingMesh=new D(new de(.4,.05,10,28),this.statusRingMat),this.statusRingMesh.rotation.x=Math.PI*.5,this.statusRingMesh.visible=!1,this.root.add(this.statusRingMesh)}getLabelMaterial(t){const e=this.labelMaterials.get(t);if(e)return e;const s=_e(128,72,(n,r,a)=>{n.fillStyle="rgba(15, 23, 42, 0)",n.fillRect(0,0,r,a),n.font="700 36px ui-monospace, SFMono-Regular, Menlo, monospace",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#cbd5e1",n.fillText(t,r*.5,a*.52)}),i=this.markShared(new U({map:s,transparent:!0,roughness:.7,metalness:.05,depthWrite:!1}));return this.labelMaterials.set(t,i),i}rebuildStaticBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.checkpointsGroup),this.checkpointsGroup.clear(),this.checkpointVisuals=[],this.goalGlowMat=null;const e=t.state??{};this.rows=Math.max(1,Number(e.rows)||4),this.cols=Math.max(1,Number(e.cols)||4),this.layers=Math.max(1,Number(e.layers)||3),this.signature=jh(t);const s=this.cols+1.15,i=this.rows+1.15,n=new D(Q(s,.24,i,.08,2),new U({color:1976635,roughness:.65,metalness:.18}));n.position.y=-.08,n.receiveShadow=!0,this.staticGroup.add(n);const r=new D(Q(this.cols+.16,.06,this.rows+.16,.03,1),new U({color:8150078,roughness:.7,metalness:.06}));if(r.position.y=.04,r.receiveShadow=!0,this.staticGroup.add(r),this.padGeom&&this.padMatA&&this.padMatB)for(let a=0;a<this.rows;a++)for(let l=0;l<this.cols;l++){const c=new D(this.padGeom,(a+l)%2===0?this.padMatA:this.padMatB),h=(l-(this.cols-1)*.5)*Gs,u=(a-(this.rows-1)*.5)*Gs;c.position.set(h,Gn-.02,u),c.receiveShadow=!0,this.staticGroup.add(c)}if(this.labelPlaneGeom){for(let a=0;a<this.cols;a++){const l=new D(this.labelPlaneGeom,this.getLabelMaterial(`c${a}`));l.rotation.x=-Math.PI*.5,l.position.set((a-(this.cols-1)*.5)*Gs,.048,this.rows*.5+.34),this.staticGroup.add(l)}for(let a=0;a<this.rows;a++){const l=new D(this.labelPlaneGeom,this.getLabelMaterial(`r${a}`));l.rotation.x=-Math.PI*.5,l.position.set(-this.cols*.5-.34,.048,(a-(this.rows-1)*.5)*Gs),this.staticGroup.add(l)}}if(this.ghostPostMat&&this.layers>1){const a=this.layers*Gs,l=new re(.018,.018,a,6),c=new jt(.12,.018,.12),h=this.cols*.5+.06,u=this.rows*.5+.06,d=[[-h,-u],[h,-u],[-h,u],[h,u]];for(const[p,m]of d){const _=new D(l,this.ghostPostMat);_.position.set(p,Gn+a*.5,m),this.staticGroup.add(_);for(let g=1;g<=this.layers;g++){const f=new D(c,this.ghostPostMat);f.position.set(p,Gn+g*Gs,m),this.staticGroup.add(f)}}}if(this.obstacleGeom&&this.obstacleBandGeom&&this.obstacleMat&&this.obstacleBandMat)for(const a of Array.isArray(e.obstacles)?e.obstacles:[]){const l=new st,c=new D(this.obstacleGeom,this.obstacleMat);c.castShadow=!0,c.receiveShadow=!0,l.add(c);const h=new D(this.obstacleBandGeom,this.obstacleBandMat);l.add(h),this.voxelToWorld(a.r,a.c,a.z,l.position),this.staticGroup.add(l)}if(e.start&&this.fixedBodyGeom&&this.startMat&&this.startAccentMat&&this.portDarkMat){const a=new st,l=new D(this.fixedBodyGeom,this.startMat);l.castShadow=!0,l.receiveShadow=!0,a.add(l);const c=new st;c.rotation.y=Zh(e.start.exit_face);const h=new D(new re(.22,.22,.14,18),this.portDarkMat);h.rotation.z=Math.PI*.5,h.position.set(.42,.02,0),c.add(h);const u=new D(new de(.24,.045,10,20),this.startAccentMat);if(u.rotation.y=Math.PI*.5,u.position.set(.47,.02,0),c.add(u),this.chevronGeom){const d=new D(this.chevronGeom,this.startAccentMat);d.rotation.z=-Math.PI*.5,d.position.set(.12,.52,0),c.add(d)}a.add(c),this.voxelToWorld(e.start.r,e.start.c,e.start.z,a.position),this.staticGroup.add(a)}if(e.goal&&this.fixedBodyGeom&&this.goalMat&&this.portDarkMat){const a=new st,l=new D(this.fixedBodyGeom,this.goalMat);if(l.castShadow=!0,l.receiveShadow=!0,a.add(l),this.goalGlowMat=new U({color:7268279,emissive:1096065,emissiveIntensity:.55,roughness:.22,metalness:.4}),e.goal.entry_face==="T"){const c=new D(new re(.24,.24,.14,18),this.portDarkMat);c.position.set(0,.43,0),a.add(c);const h=new D(new de(.28,.055,10,22),this.goalGlowMat);h.rotation.x=Math.PI*.5,h.position.set(0,.48,0),a.add(h)}else{const c=new st;c.rotation.y=Zh(e.goal.entry_face);const h=new D(new re(.24,.24,.14,18),this.portDarkMat);h.rotation.z=Math.PI*.5,h.position.set(.42,.02,0),c.add(h);const u=new D(new de(.27,.055,10,22),this.goalGlowMat);if(u.rotation.y=Math.PI*.5,u.position.set(.47,.02,0),c.add(u),this.chevronGeom){const d=new D(this.chevronGeom,this.goalGlowMat);d.rotation.z=Math.PI*.5,d.position.set(.12,.52,0),c.add(d)}a.add(c)}this.voxelToWorld(e.goal.r,e.goal.c,e.goal.z,a.position),this.staticGroup.add(a)}if(this.checkpointRingGeom)for(const a of Array.isArray(e.checkpoints)?e.checkpoints:[]){const l=new U({color:16498468,emissive:16096779,emissiveIntensity:.72,roughness:.2,metalness:.65}),c=new D(this.checkpointRingGeom,l),h=this.voxelToWorld(a.r,a.c,a.z),u=h.y+.34;c.position.set(h.x,u,h.z),c.rotation.x=Math.PI*.5,this.checkpointsGroup.add(c),this.checkpointVisuals.push({key:pi(a.r,a.c,a.z),coord:{r:a.r,c:a.c,z:a.z},ring:c,mat:l,baseY:u,hit:!1})}}buildBlockGroup(t,e){const s=new st,i=Ma(t,e);if(s.rotation.y=-(i*Math.PI)/180,t==="spacer"){if(this.spacerGeom&&this.spacerMat){const n=new D(this.spacerGeom,this.spacerMat);n.castShadow=!0,n.receiveShadow=!0,s.add(n)}if(this.spacerBandGeom&&this.spacerBandMat){const n=new D(this.spacerBandGeom,this.spacerBandMat);n.position.y=.26,s.add(n);const r=new D(this.spacerBandGeom,this.spacerBandMat);r.position.y=-.26,s.add(r)}return s}if(t==="straight"){if(this.straightBaseGeom&&this.woodMat){const n=new D(this.straightBaseGeom,this.woodMat);n.position.y=-.2,n.castShadow=!0,n.receiveShadow=!0,s.add(n)}if(this.straightWallGeom&&this.woodMat){const n=new D(this.straightWallGeom,this.woodMat);n.position.set(0,.27,-.35),n.castShadow=!0,n.receiveShadow=!0,s.add(n);const r=new D(this.straightWallGeom,this.woodMat);r.position.set(0,.27,.35),r.castShadow=!0,r.receiveShadow=!0,s.add(r)}if(this.straightGrooveGeom&&this.grooveMat){const n=new D(this.straightGrooveGeom,this.grooveMat);n.position.y=.08,s.add(n)}if(this.straightRailGeom&&this.brassMat){const n=new D(this.straightRailGeom,this.brassMat);n.position.set(0,.47,-.24),s.add(n);const r=new D(this.straightRailGeom,this.brassMat);r.position.set(0,.47,.24),s.add(r)}return s}if(t==="turn"){if(this.turnBaseGeom&&this.woodMat){const n=new D(this.turnBaseGeom,this.woodMat);n.position.y=-.2,n.castShadow=!0,n.receiveShadow=!0,s.add(n)}if(this.turnOuterXGeom&&this.woodMat){const n=new D(this.turnOuterXGeom,this.woodMat);n.position.set(0,.27,.36),n.castShadow=!0,s.add(n)}if(this.turnOuterZGeom&&this.woodMat){const n=new D(this.turnOuterZGeom,this.woodMat);n.position.set(-.36,.27,-.11),n.castShadow=!0,s.add(n)}if(this.turnInnerPostGeom&&this.woodMat){const n=new D(this.turnInnerPostGeom,this.woodMat);n.position.set(.36,.27,-.36),n.castShadow=!0,s.add(n)}if(this.turnArcGeom&&this.grooveMat){const n=new D(this.turnArcGeom,this.grooveMat);n.rotation.order="YXZ",n.rotation.x=Math.PI*.5,n.rotation.y=-Math.PI*.5,n.position.set(.47,.14,-.47),s.add(n)}if(this.turnArcGeom&&this.brassMat){const n=new D(this.turnArcGeom,this.brassMat);n.rotation.order="YXZ",n.rotation.x=Math.PI*.5,n.rotation.y=-Math.PI*.5,n.scale.set(1,1,.35),n.position.set(.47,.22,-.47),s.add(n)}return s}if(t==="drop"){if(this.dropShaftGeom&&this.shaftMat){const n=new D(this.dropShaftGeom,this.shaftMat);s.add(n)}if(this.dropFunnelGeom&&this.dropAccentMat){const n=new D(this.dropFunnelGeom,this.dropAccentMat);n.rotation.x=Math.PI*.5,n.position.y=.45,s.add(n);const r=new D(this.dropFunnelGeom,this.dropAccentMat);r.rotation.x=Math.PI*.5,r.position.y=-.45,s.add(r)}if(this.dropIntakeGeom&&this.grooveMat){const n=new D(this.dropIntakeGeom,this.grooveMat);n.position.set(-.23,.08,0),s.add(n)}if(this.chevronGeom&&this.dropAccentMat){const n=new D(this.chevronGeom,this.dropAccentMat);n.rotation.z=-Math.PI*.5,n.position.set(-.34,.42,0),s.add(n)}if(this.shellGlassGeom&&this.woodTranslucentMat){const n=new D(this.shellGlassGeom,this.woodTranslucentMat);n.renderOrder=2,s.add(n)}return s}if(t==="ramp"){if(this.rampChuteGeom&&this.rampChuteMat){const n=new D(this.rampChuteGeom,this.rampChuteMat);s.add(n)}if(this.rampFunnelGeom&&this.rampAccentMat){const n=new D(this.rampFunnelGeom,this.rampAccentMat);n.rotation.x=Math.PI*.5,n.position.y=.45,s.add(n)}if(this.chevronGeom&&this.rampAccentMat){const n=new D(this.chevronGeom,this.rampAccentMat);n.rotation.z=-Math.PI*.5,n.position.set(.35,.36,0),s.add(n)}if(this.shellGlassGeom&&this.woodTranslucentMat){const n=new D(this.shellGlassGeom,this.woodTranslucentMat);n.renderOrder=2,s.add(n)}return s}if(this.crossUpperTroughGeom&&this.grooveMat){const n=new D(this.crossUpperTroughGeom,this.grooveMat);n.position.y=In,s.add(n)}if(this.crossUpperRailGeom&&this.brassMat){const n=new D(this.crossUpperRailGeom,this.brassMat);n.position.set(0,In+.12,-.22),s.add(n);const r=new D(this.crossUpperRailGeom,this.brassMat);r.position.set(0,In+.12,.22),s.add(r)}if(this.crossTunnelGeom&&this.crossTunnelMat){const n=new D(this.crossTunnelGeom,this.crossTunnelMat);n.rotation.x=Math.PI*.5,n.position.y=Ln,s.add(n)}if(this.crossCollarGeom&&this.crossCollarMat){const n=new D(this.crossCollarGeom,this.crossCollarMat);n.position.set(0,Ln,-.46),s.add(n);const r=new D(this.crossCollarGeom,this.crossCollarMat);r.position.set(0,Ln,.46),s.add(r)}if(this.shellGlassGeom&&this.crossWoodMat){const n=new D(this.shellGlassGeom,this.crossWoodMat);n.renderOrder=2,s.add(n)}return s}syncBlocks(t,e,s){const i=new Map;for(const r of t)i.set(pi(r.r,r.c,r.z),r);for(const[r,a]of Array.from(this.blockVisuals.entries())){const l=i.get(r);(!l||l.kind!==a.kind||Ma(l.kind,l.rot)!==a.rot)&&(this.blocksGroup.remove(a.group),gt(a.group),this.blockVisuals.delete(r))}let n=!1;for(const[r,a]of i.entries()){const l=Ma(a.kind,a.rot);let c=this.blockVisuals.get(r);if(c)c.popActive=s>0&&e.has(r),c.popActive?(c.group.scale.set(.65,.65,.65),n=!0):c.group.scale.set(1,1,1);else{const h=this.buildBlockGroup(a.kind,l);this.voxelToWorld(a.r,a.c,a.z,h.position);const u=s>0&&e.has(r);u&&(h.scale.set(.2,.2,.2),n=!0),this.blocksGroup.add(h),c={key:r,kind:a.kind,rot:l,coord:{r:a.r,c:a.c,z:a.z},group:h,popActive:u},this.blockVisuals.set(r,c)}}n&&s>0?(this.popElapsed=0,this.popDuration=Math.min(.45,Math.max(.12,s/1e3))):(this.popElapsed=0,this.popDuration=0)}nodeWorldPoint(t,e){const s=this.voxelToWorld(t.r,t.c,t.z),i=e.get(pi(t.r,t.c,t.z));if(i==="cross"){const n=t.entry_face??t.exit_face;n==="W"||n==="E"?s.y+=In+.08:(n==="N"||n==="S")&&(s.y+=Ln)}else(i==="straight"||i==="turn")&&(s.y+=.2);return s}buildWorldPolyline(t,e,s){const i=[];for(let n=0;n<t.length;n++){const r=t[n],a=this.nodeWorldPoint(r,e);if(n>0&&r.entry_face){const[l,c,h]=Yh(r.entry_face),u=new N(a.x+l*.45,a.y+c*.45,a.z+h*.45);(i.length===0||i[i.length-1].distanceToSquared(u)>1e-4)&&i.push(u)}(i.length===0||i[i.length-1].distanceToSquared(a)>1e-4)&&i.push(a)}if(s==="out_of_bounds"&&t.length>0){const n=t[t.length-1];if(n.exit_face){const[r,a,l]=Yh(n.exit_face),c=i[i.length-1].clone().add(new N(r*.55,a*.55,l*.55));i.push(c)}}return i}syncTrail(t,e,s){const i=t.length===0?"":`${s!=null&&s.ok?"1":"0"}:${(s==null?void 0:s.reason)??""}:${t.map(d=>`${d.r},${d.c},${d.z},${d.exit_face??""}`).join(";")}`;if(i===this.lastTrailKey||(this.lastTrailKey=i,gt(this.trailGroup),this.trailGroup.clear(),t.length<2))return;const n=this.buildWorldPolyline(t,e,s==null?void 0:s.reason);if(n.length<2)return;const r=new dl(n,!1,"catmullrom",.25),a=new ur(r,Math.max(12,n.length*4),.042,8,!1),l=!!(s!=null&&s.ok),c=l?3462041:3718648,h=new U({color:c,emissive:c,emissiveIntensity:l?.65:.45,roughness:.25,transparent:!0,opacity:.82}),u=new D(a,h);u.renderOrder=3,this.trailGroup.add(u)}setBallAnimationPath(t,e){if(t.length===0){this.hasBall=!1,this.sphereMesh&&(this.sphereMesh.visible=!1);return}this.hasBall=!0,this.ballWaypoints=t,this.ballCumLengths=[0];let s=0;for(let i=1;i<t.length;i++)s+=t[i-1].distanceTo(t[i]),this.ballCumLengths.push(s);this.ballTotalLen=s,this.ballAnimElapsed=0,this.ballAnimDuration=s>1e-4?Math.max(0,e):0,this.ballAnimDuration<=0?this.currentBallWorld.copy(t[t.length-1]):this.currentBallWorld.copy(t[0]),this.sphereMesh&&(this.sphereMesh.position.copy(this.currentBallWorld),this.sphereMesh.visible=!0)}sampleBallAt(t,e){const s=this.ballWaypoints;if(s.length===0)return e.set(0,0,0);if(s.length===1||this.ballTotalLen<=1e-6)return e.copy(s[s.length-1]);const i=Ie(t,0,1)*this.ballTotalLen;for(let n=1;n<s.length;n++){const r=this.ballCumLengths[n];if(i<=r||n===s.length-1){const a=this.ballCumLengths[n-1],l=Math.max(1e-6,r-a),c=Ie((i-a)/l,0,1);return e.lerpVectors(s[n-1],s[n],c)}}return e.copy(s[s.length-1])}applySnapshot(t,e){jh(t)!==this.signature&&(this.rebuildStaticBoard(t),this.lastTrailKey="",this.hasBall=!1);const i=t.state??{},n=t.meta??{},r=t.anim_hint??{},a=Array.isArray(i.blocks)?i.blocks:[],l=new Set;if(r.type==="place"&&Array.isArray(r.changed))for(const f of r.changed)l.add(pi(f.r,f.c,f.z));this.syncBlocks(a,l,e);const c=new Map;for(const f of a)c.set(pi(f.r,f.c,f.z),f.kind);this.solved=!!(n.solved||r.type==="solved");const h=i.last_sim??null,u=Array.isArray(r.sim_path)&&r.sim_path.length>0?r.sim_path:Array.isArray(h==null?void 0:h.path)?h.path:[];this.lastSimFailed=!!(h&&!h.ok&&u.length>0);const d=new Set;if(h&&Array.isArray(h.checkpoints_hit))for(const f of h.checkpoints_hit)d.add(pi(f.r,f.c,f.z));for(const f of this.checkpointVisuals)f.hit=d.has(f.key),f.mat.color.copy(f.hit?this.hitColor:this.goldColor),f.mat.emissive.copy(f.hit?this.hitColor:this.goldColor),f.mat.emissiveIntensity=f.hit?.95:.65;this.syncTrail(u,c,h);const p=i.ball_pos??null;if(!!!(p||(r.type==="simulate"||r.type==="solved")&&u.length>0)){this.hasBall=!1,this.ballWaypoints=[],this.ballAnimDuration=0,this.sphereMesh&&(this.sphereMesh.visible=!1),this.statusRingMesh&&(this.statusRingMesh.visible=!1);return}const _=e>0?Ie(e/1e3,.08,2.4):0,g=u.length>0?this.buildWorldPolyline(u,c,h==null?void 0:h.reason):[];if(p){const f=this.voxelToWorld(p.y,p.x,p.z),y=pi(Math.round(p.y),Math.round(p.x),Math.round(p.z)),M=c.get(y);if(M==="straight"||M==="turn")f.y+=.2;else if(M==="cross"&&u.length>0){const x=Ie(Math.round(p.progress*Math.max(0,u.length-1)),0,u.length-1),T=u[x],E=(T==null?void 0:T.entry_face)??(T==null?void 0:T.exit_face);E==="W"||E==="E"?f.y+=In+.08:(E==="N"||E==="S")&&(f.y+=Ln)}(h==null?void 0:h.reason)==="out_of_bounds"&&p.progress>=.999&&g.length>0&&f.copy(g[g.length-1]),_>0&&this.hasBall?this.setBallAnimationPath([this.currentBallWorld.clone(),f],_):_>0&&g.length>=2&&p.progress>=.99?this.setBallAnimationPath(g,_):this.setBallAnimationPath([f],0)}else g.length>0&&this.setBallAnimationPath(g,_);if(this.statusRingMesh&&this.statusRingMat){const f=!p||p.progress>=.99;if(this.solved&&f&&i.goal){const y=this.voxelToWorld(i.goal.r,i.goal.c,i.goal.z);this.statusRingMesh.position.set(y.x,y.y+.54,y.z),this.statusRingMat.color.copy(this.solveColor),this.statusRingMat.emissive.copy(this.solveColor),this.statusRingMesh.visible=!0}else if(this.lastSimFailed&&f&&(h!=null&&h.stop_voxel)){const y=h.stop_voxel,M=this.voxelToWorld(y.r,y.c,y.z);this.statusRingMesh.position.set(M.x,M.y+.05,M.z),this.statusRingMat.color.copy(this.failColor),this.statusRingMat.emissive.copy(this.failColor),this.statusRingMesh.visible=!0}else this.statusRingMesh.visible=!1}this.sphereMat&&(this.solved&&(!p||p.progress>=.99)?(this.sphereMat.emissive.copy(this.solveColor),this.sphereMat.emissiveIntensity=.45):this.lastSimFailed&&(!p||p.progress>=.99)?(this.sphereMat.emissive.copy(this.failColor),this.sphereMat.emissiveIntensity=.45):(this.sphereMat.emissive.setHex(0),this.sphereMat.emissiveIntensity=0))}update(t){var s;const e=Math.max(0,Math.min(.25,t));if(this.clockSec+=e,this.popDuration>0){this.popElapsed=Math.min(this.popDuration,this.popElapsed+e);const n=.2+.8*Me(this.popElapsed/this.popDuration);for(const r of this.blockVisuals.values())r.popActive&&(r.group.scale.set(n,n,n),this.popElapsed>=this.popDuration&&(r.group.scale.set(1,1,1),r.popActive=!1));this.popElapsed>=this.popDuration&&(this.popDuration=0)}for(let i=0;i<this.checkpointVisuals.length;i++){const n=this.checkpointVisuals[i],r=this.clockSec*2.6+i*1.1;n.ring.position.y=n.baseY+Math.sin(r)*.045,n.ring.rotation.z=this.clockSec*(n.hit?1.8:.85);const a=n.hit?1.04+.06*Math.sin(r*1.5):1;n.ring.scale.set(a,a,a)}if(this.hasBall&&this.ballAnimDuration>0&&this.sphereMesh){this.ballAnimElapsed=Math.min(this.ballAnimDuration,this.ballAnimElapsed+e);const i=this.ballAnimElapsed/this.ballAnimDuration,n=this.ballWaypoints.length>2?i:to(i);this.sampleBallAt(n,this.tmpVec);const r=this.tmpVec.x-this.currentBallWorld.x,a=this.tmpVec.z-this.currentBallWorld.z;this.currentBallWorld.copy(this.tmpVec),this.sphereMesh.position.copy(this.currentBallWorld),this.sphereMesh.rotation.z-=r/va,this.sphereMesh.rotation.x+=a/va,this.ballAnimElapsed>=this.ballAnimDuration&&(this.ballAnimDuration=0)}if((s=this.statusRingMesh)!=null&&s.visible&&this.statusRingMat){const i=this.solved?3.5:6,n=.5+.5*Math.sin(this.clockSec*i),r=.92+.22*n;this.statusRingMesh.scale.set(r,r,1),this.statusRingMat.opacity=.45+.5*n,this.statusRingMat.emissiveIntensity=.55+.65*n}if(this.goalGlowMat){const i=.5+.5*Math.sin(this.clockSec*(this.solved?5:2.2));this.goalGlowMat.emissiveIntensity=this.solved?.85+.65*i:.4+.25*i}}dispose(){gt(this.root),this.root.clear(),this.staticGroup.clear(),this.blocksGroup.clear(),this.checkpointsGroup.clear(),this.trailGroup.clear(),this.blockVisuals.clear(),this.checkpointVisuals=[];const t=[this.padGeom,this.labelPlaneGeom,this.obstacleGeom,this.obstacleBandGeom,this.fixedBodyGeom,this.spacerGeom,this.spacerBandGeom,this.straightBaseGeom,this.straightWallGeom,this.straightGrooveGeom,this.straightRailGeom,this.turnBaseGeom,this.turnArcGeom,this.turnOuterXGeom,this.turnOuterZGeom,this.turnInnerPostGeom,this.shellGlassGeom,this.dropShaftGeom,this.dropFunnelGeom,this.dropIntakeGeom,this.chevronGeom,this.rampChuteGeom,this.rampFunnelGeom,this.crossUpperTroughGeom,this.crossUpperRailGeom,this.crossTunnelGeom,this.crossCollarGeom,this.checkpointRingGeom];for(const s of t)s==null||s.dispose();const e=[this.padMatA,this.padMatB,this.obstacleMat,this.obstacleBandMat,this.startMat,this.startAccentMat,this.goalMat,this.portDarkMat,this.woodMat,this.woodTranslucentMat,this.crossWoodMat,this.spacerMat,this.spacerBandMat,this.grooveMat,this.brassMat,this.shaftMat,this.dropAccentMat,this.rampChuteMat,this.rampAccentMat,this.crossTunnelMat,this.crossCollarMat,this.ghostPostMat];for(const s of e)s==null||s.dispose();be(this.labelMaterials),this.padGeom=null,this.labelPlaneGeom=null,this.obstacleGeom=null,this.obstacleBandGeom=null,this.fixedBodyGeom=null,this.spacerGeom=null,this.spacerBandGeom=null,this.straightBaseGeom=null,this.straightWallGeom=null,this.straightGrooveGeom=null,this.straightRailGeom=null,this.turnBaseGeom=null,this.turnArcGeom=null,this.turnOuterXGeom=null,this.turnOuterZGeom=null,this.turnInnerPostGeom=null,this.shellGlassGeom=null,this.dropShaftGeom=null,this.dropFunnelGeom=null,this.dropIntakeGeom=null,this.chevronGeom=null,this.rampChuteGeom=null,this.rampFunnelGeom=null,this.crossUpperTroughGeom=null,this.crossUpperRailGeom=null,this.crossTunnelGeom=null,this.crossCollarGeom=null,this.checkpointRingGeom=null,this.padMatA=null,this.padMatB=null,this.obstacleMat=null,this.obstacleBandMat=null,this.startMat=null,this.startAccentMat=null,this.goalMat=null,this.portDarkMat=null,this.woodMat=null,this.woodTranslucentMat=null,this.crossWoodMat=null,this.spacerMat=null,this.spacerBandMat=null,this.grooveMat=null,this.brassMat=null,this.shaftMat=null,this.dropAccentMat=null,this.rampChuteMat=null,this.rampAccentMat=null,this.crossTunnelMat=null,this.crossCollarMat=null,this.ghostPostMat=null,this.sphereMesh=null,this.sphereMat=null,this.statusRingMesh=null,this.statusRingMat=null,this.goalGlowMat=null,this.ballWaypoints=[],this.ballCumLengths=[],this.hasBall=!1,this.signature="",this.lastTrailKey=""}}Ee("marble_run",()=>new jv);const zo={A:{color:16478597,emissive:4982041},B:{color:3718648,emissive:536393},C:{color:16498468,emissive:4528643},D:{color:3462041,emissive:413243}},Kv={N:{dx:0,dz:-1,rx:Math.PI*.5,rz:0},S:{dx:0,dz:1,rx:Math.PI*.5,rz:0},E:{dx:1,dz:0,rx:0,rz:Math.PI*.5},W:{dx:-1,dz:0,rx:0,rz:Math.PI*.5}},Jv=.08,Ho=Jv+.34,Vo=.27,xa=.24,Wo=.065,Kh=2.5,Qv=2.2,Jh=.75,tM=.05;function Qh(o){const t=o.state??{},e=Math.max(1,Number(t.rows)||7),s=Math.max(1,Number(t.cols)||7),i=Array.isArray(t.walls)?t.walls.join("/"):"",n=(Array.isArray(t.target)?t.target:[]).map(r=>`${r.dr},${r.dc},${r.kind},${r.bonds}`).sort().join(";");return`${e}x${s}|w:${i}|t:${n}`}class eM{constructor(){v(this,"sceneRef",null);v(this,"root",new st);v(this,"staticGroup",new st);v(this,"piecesGroup",new st);v(this,"plaqueGroup",new st);v(this,"plaqueTrimMat",null);v(this,"pieceVisuals",new Map);v(this,"labelMaterials",new Map);v(this,"rows",7);v(this,"cols",7);v(this,"signature","");v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"solved",!1);v(this,"clockSec",0);v(this,"wallGeom",null);v(this,"floorGeom",null);v(this,"sphereGeom",null);v(this,"bondCylGeom",null);v(this,"bondCollarGeom",null);v(this,"badgePlaneGeom",null);v(this,"bondMetalMat",null);v(this,"bondCollarMat",null)}init(t,e){this.sceneRef=t,xe(t,{backgroundHex:725536,keyPosition:[10,17,12],shadowExtent:14}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.piecesGroup),this.root.add(this.plaqueGroup),this.wallGeom=Q(.95,.56,.95,.08,2),this.wallGeom.userData.shared=!0,this.floorGeom=Q(.94,.16,.94,.025,1),this.floorGeom.userData.shared=!0,this.sphereGeom=new Re(Vo,24,20),this.sphereGeom.userData.shared=!0,this.bondCylGeom=new re(Wo,Wo,xa,14),this.bondCylGeom.userData.shared=!0,this.bondCollarGeom=new re(Wo*1.45,Wo*1.45,.045,14),this.bondCollarGeom.userData.shared=!0,this.badgePlaneGeom=new he(.32,.32),this.badgePlaneGeom.userData.shared=!0,this.bondMetalMat=new U({color:14870768,roughness:.22,metalness:.85}),this.bondMetalMat.userData.shared=!0,this.bondCollarMat=new U({color:9741240,roughness:.3,metalness:.8}),this.bondCollarMat.userData.shared=!0,this.rebuildStaticBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state??{},s=Math.max(4,Number(e.rows)||7),i=Math.max(4,Number(e.cols)||7),n=-(i*.5+.25),r=i*.5+Jh+Kh+tM,a=(n+r)*.5,l=Math.max(s+.5,r-n);return{position:[a,l*1.48,l*1.14],target:[a,0,0],fov:42,maxPolarAngle:Math.PI*.47}}gridToWorld(t,e){const s=Number.isFinite(t)?t:0;return[(Number.isFinite(e)?e:0)-(this.cols-1)/2,s-(this.rows-1)/2]}getLabelMaterial(t){const e=this.labelMaterials.get(t);if(e)return e;const s=_e(128,128,(n,r,a)=>{n.fillStyle="rgba(15, 23, 42, 0.78)",n.beginPath(),n.arc(r/2,a/2,54,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(226, 232, 240, 0.85)",n.lineWidth=6,n.stroke(),n.fillStyle="#f8fafc",n.font="bold 52px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,r/2,a/2+2)}),i=new bi({map:s,transparent:!0,depthWrite:!1});return i.userData.shared=!0,this.labelMaterials.set(t,i),i}createBondStubs(t,e=1){const s=new st;if(!this.bondCylGeom||!this.bondCollarGeom||!this.bondMetalMat||!this.bondCollarMat)return s;const i=(Vo+xa*.36)*e,n=(Vo+xa*.76)*e;for(const r of t){const a=Kv[r];if(!a)continue;const l=new D(this.bondCylGeom,this.bondMetalMat);l.position.set(a.dx*i,0,a.dz*i),l.rotation.set(a.rx,0,a.rz),l.scale.setScalar(e),s.add(l);const c=new D(this.bondCollarGeom,this.bondCollarMat);c.position.set(a.dx*n,0,a.dz*n),c.rotation.set(a.rx,0,a.rz),c.scale.setScalar(e),s.add(c)}return s}rebuildStaticBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.plaqueGroup),this.plaqueGroup.clear(),gt(this.piecesGroup),this.piecesGroup.clear(),this.pieceVisuals.clear(),this.plaqueTrimMat=null;const e=t.state??{};this.rows=Math.max(3,Number(e.rows)||7),this.cols=Math.max(3,Number(e.cols)||7);const s=Array.isArray(e.walls)?e.walls:[],i=Array.isArray(e.target)?e.target:[],n=Q(this.cols+.5,.24,this.rows+.5,.08,2),r=new U({color:988970,roughness:.72,metalness:.22}),a=new D(n,r);a.position.set(0,-.14,0),a.receiveShadow=!0,this.staticGroup.add(a);const l=new U({color:1976635,roughness:.45,metalness:.18}),c=new U({color:1450034,roughness:.48,metalness:.16}),h=new U({color:3359061,roughness:.52,metalness:.35}),u=new U({color:4674921,roughness:.4,metalness:.42}),d=new jt(.76,.05,.76);d.userData.shared=!0,l.userData.shared=!0,c.userData.shared=!0,h.userData.shared=!0,u.userData.shared=!0,this.staticGroup.userData.ownedGeoms=[d],this.staticGroup.userData.ownedMats=[l,c,h,u];for(let p=0;p<this.rows;p++){const m=s[p]??"";for(let _=0;_<this.cols;_++){const[g,f]=this.gridToWorld(p,_);if((m[_]??"#")==="#"&&this.wallGeom){const M=new D(this.wallGeom,h);M.position.set(g,.28,f),M.castShadow=!0,M.receiveShadow=!0,this.staticGroup.add(M);const x=new D(d,u);x.position.set(g,.565,f),this.staticGroup.add(x)}else if(this.floorGeom){const M=new D(this.floorGeom,(p+_)%2===0?l:c);M.position.set(g,0,f),M.receiveShadow=!0,this.staticGroup.add(M)}}}this.buildTargetPlaque(i),this.signature=Qh(t)}buildTargetPlaque(t){const e=t.reduce((y,M)=>Math.max(y,Number(M.dr)||0),0),s=t.reduce((y,M)=>Math.max(y,Number(M.dc)||0),0),i=Math.max(1,e+1),n=Math.max(1,s+1),r=Kh,a=Qv,l=Ie(Math.min((r-.6)/n,(a-.6)/i),.35,.72),c=Q(r,.12,a,.08,2),h=new U({color:988970,roughness:.35,metalness:.45,transparent:!0,opacity:.92}),u=new D(c,h);this.plaqueGroup.add(u);const d=Q(r+.1,.06,a+.1,.06,1);this.plaqueTrimMat=new U({color:3718648,emissive:165063,emissiveIntensity:.45,roughness:.25,metalness:.5});const p=new D(d,this.plaqueTrimMat);p.position.set(0,-.04,0),this.plaqueGroup.add(p);for(const y of t){if(!this.sphereGeom)break;const M=zo[y.kind]??zo.A,x=new st,T=new U({color:M.color,emissive:M.emissive,emissiveIntensity:.25,roughness:.2,metalness:.25}),E=new D(this.sphereGeom,T);E.scale.setScalar(l*.92),x.add(E);const b=this.createBondStubs(String(y.bonds??""),l*.92);x.add(b);const A=((Number(y.dc)||0)-s/2)*l,w=((Number(y.dr)||0)-e/2)*l;x.position.set(A,.22,w),this.plaqueGroup.add(x)}const m=_e(256,48,(y,M,x)=>{y.fillStyle="rgba(15, 23, 42, 0.85)",y.fillRect(0,0,M,x),y.fillStyle="#38bdf8",y.font="bold 26px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("TARGET",M/2,x/2)}),_=new he(r*.65,.28),g=new bi({map:m,transparent:!0}),f=new D(_,g);f.rotation.x=-Math.PI*.5,f.position.set(0,.068,-a*.5+.2),this.plaqueGroup.add(f),this.plaqueGroup.position.set(this.cols*.5+r*.5+Jh,.85,-this.rows*.5+a*.5+.4),this.plaqueGroup.rotation.x=.28}disposeStaticOwned(){const t=this.staticGroup.userData.ownedGeoms??[];for(const s of t)s.dispose();const e=this.staticGroup.userData.ownedMats??[];for(const s of e)s.dispose();this.staticGroup.userData.ownedGeoms=[],this.staticGroup.userData.ownedMats=[]}ensurePieceVisual(t){const e=this.pieceVisuals.get(t.id);if(e&&e.kind===t.kind&&e.bonds===t.bonds)return e;e&&(this.piecesGroup.remove(e.group),e.sphereMat.dispose(),this.pieceVisuals.delete(t.id));const s=zo[t.kind]??zo.A,i=new st;i.name=`piece-${t.id}`;const n=new U({color:s.color,emissive:s.emissive,emissiveIntensity:.14,roughness:.18,metalness:.25});if(this.sphereGeom){const a=new D(this.sphereGeom,n);a.castShadow=!0,a.receiveShadow=!0,i.add(a)}if(i.add(this.createBondStubs(t.bonds,1)),this.badgePlaneGeom){const a=new D(this.badgePlaneGeom,this.getLabelMaterial(t.id));a.rotation.x=-Math.PI*.5,a.position.set(0,Vo+.03,0),i.add(a)}this.piecesGroup.add(i);const r={id:t.id,kind:t.kind,bonds:t.bonds,group:i,sphereMat:n,fromX:0,fromZ:0,toX:0,toZ:0,animating:!1};return this.pieceVisuals.set(t.id,r),r}applySnapshot(t,e){Qh(t)!==this.signature&&(this.disposeStaticOwned(),this.rebuildStaticBoard(t));const i=t.state??{},n=t.meta??{},r=t.anim_hint??{},a=Array.isArray(i.pieces)?i.pieces:[],l=typeof r.type=="string"?r.type:"idle";this.solved=!!n.solved||l==="solved";const c=new Map;if((l==="slide"||l==="solved")&&Array.isArray(r.path))for(const p of r.path)p&&typeof p.id=="string"&&Array.isArray(p.from)&&p.from.length===2&&c.set(p.id,[Number(p.from[0])||0,Number(p.from[1])||0]);const h=Number.isFinite(e)&&e>0?e/1e3:0,u=h>0&&(l==="slide"||l==="solved")&&c.size>0;this.animElapsed=0,this.animDuration=u?h:0;const d=new Set;for(const p of a){d.add(p.id);const m=this.ensurePieceVisual(p),[_,g]=this.gridToWorld(p.r,p.c),f=c.get(p.id);if(u&&f){const[y,M]=this.gridToWorld(f[0],f[1]);m.fromX=y,m.fromZ=M,m.toX=_,m.toZ=g,m.animating=!0,m.group.position.set(y,Ho,M)}else m.fromX=_,m.fromZ=g,m.toX=_,m.toZ=g,m.animating=!1,m.group.position.set(_,Ho,g)}for(const[p,m]of this.pieceVisuals.entries())d.has(p)||(this.piecesGroup.remove(m.group),m.sphereMat.dispose(),this.pieceVisuals.delete(p));if(this.plaqueTrimMat){const p=Number(i.total_pieces)>0&&Number(i.matched_count)===Number(i.total_pieces);this.solved||p?(this.plaqueTrimMat.color.setHex(1096065),this.plaqueTrimMat.emissive.setHex(366185),this.plaqueTrimMat.emissiveIntensity=.9):(this.plaqueTrimMat.color.setHex(3718648),this.plaqueTrimMat.emissive.setHex(165063),this.plaqueTrimMat.emissiveIntensity=.45)}}update(t){if(!(!Number.isFinite(t)||t<=0)){if(this.clockSec+=t,this.animDuration>0){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=Ie(this.animElapsed/this.animDuration,0,1);for(const s of this.pieceVisuals.values())s.animating&&(s.group.position.x=Bt(s.fromX,s.toX,e),s.group.position.z=Bt(s.fromZ,s.toZ,e),e>=1&&(s.animating=!1));this.animElapsed>=this.animDuration&&(this.animDuration=0)}if(this.solved){const e=.5+.5*Math.sin(this.clockSec*5);for(const s of this.pieceVisuals.values())s.sphereMat.emissiveIntensity=.25+e*.45,s.group.position.y=Ho+e*.05}else for(const e of this.pieceVisuals.values())e.sphereMat.emissiveIntensity=.14,e.group.position.y=Ho}}dispose(){var e,s;this.disposeStaticOwned(),gt(this.root),this.root.clear(),this.staticGroup.clear(),this.piecesGroup.clear(),this.plaqueGroup.clear(),this.pieceVisuals.clear(),this.sceneRef&&this.sceneRef.remove(this.root),this.sceneRef=null;const t=[this.wallGeom,this.floorGeom,this.sphereGeom,this.bondCylGeom,this.bondCollarGeom,this.badgePlaneGeom];for(const i of t)i==null||i.dispose();(e=this.bondMetalMat)==null||e.dispose(),(s=this.bondCollarMat)==null||s.dispose(),be(this.labelMaterials),this.wallGeom=null,this.floorGeom=null,this.sphereGeom=null,this.bondCylGeom=null,this.bondCollarGeom=null,this.badgePlaneGeom=null,this.bondMetalMat=null,this.bondCollarMat=null,this.plaqueTrimMat=null,this.signature=""}}Ee("atomix",()=>new eM);const $o=.06,tu=[{body:165063,cabin:805486,text:"#f0f9ff"},{body:889992,cabin:1265226,text:"#f0fdfa"},{body:14251782,cabin:7877903,text:"#fffbeb"},{body:8141549,cabin:3868516,text:"#f5f3ff"},{body:6660877,cabin:3560212,text:"#f7fee7"},{body:4674921,cabin:1976635,text:"#f8fafc"},{body:561586,cabin:1461859,text:"#ecfeff"},{body:15357964,cabin:8138002,text:"#fff7ed"},{body:5195493,cabin:1973067,text:"#eef2ff"},{body:13273604,cabin:7421714,text:"#fefce8"},{body:366185,cabin:413243,text:"#ecfdf5"},{body:9647082,cabin:3868516,text:"#faf5ff"}];function eu(o){const t=[...o.vehicles??[]].sort((e,s)=>e.id.localeCompare(s.id)).map(e=>`${e.id}:${e.orient}:${e.length}`).join(";");return`${o.rows||8}x${o.cols||8}:e${o.exit_row??3}|${t}`}function su(o){return o.orient==="H"?[o.length,1]:[1,o.length]}function Nn(o,t,e,s,i,n){const r=t+(s-1)*.5-(n-1)*.5,a=o+(e-1)*.5-(i-1)*.5;return[r,a]}function sM(o){if(o.id==="X")return{body:14427686,cabin:8330525,text:"#fef08a",metalness:.36,roughness:.2,height:.48};const t=Math.abs(o.id.charCodeAt(0)-65)%tu.length,e=tu[t];return{body:e.body,cabin:e.cabin,text:e.text,metalness:o.length===3?.14:.22,roughness:o.length===3?.48:.34,height:o.length===3?.54:.42}}class iM{constructor(){v(this,"root",new st);v(this,"staticGroup",new st);v(this,"vehiclesGroup",new st);v(this,"vehicles",new Map);v(this,"exitStripMat",null);v(this,"gateBeaconMat",null);v(this,"rows",8);v(this,"cols",8);v(this,"exitRow",3);v(this,"boardSignature","");v(this,"solved",!1);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"clockSec",0);v(this,"labelMaterials",new Map)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[10,16,10],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.vehiclesGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state??{},s=e.rows||8,i=e.cols||8,n=Math.max(s,i);return{position:[n*.26,n*1.18,n*.92],target:[.35,0,-.1],fov:40,maxPolarAngle:Math.PI*.47}}getIdBadgeMaterial(t,e){const s=`${t}:${e}`,i=this.labelMaterials.get(s);if(i)return i;const n=_e(128,128,(a,l,c)=>{a.fillStyle="rgba(15, 23, 42, 0.58)",a.beginPath(),a.arc(l/2,c/2,l*.4,0,Math.PI*2),a.fill(),a.fillStyle=e,a.font="800 72px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2+2)}),r=new U({map:n,transparent:!0,roughness:.35,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(s,r),r}rebuildBoard(t){gt(this.staticGroup),this.staticGroup.clear(),gt(this.vehiclesGroup),this.vehiclesGroup.clear(),this.vehicles.clear(),this.exitStripMat=null,this.gateBeaconMat=null;const e=t.state;this.rows=e.rows||8,this.cols=e.cols||8,this.exitRow=typeof e.exit_row=="number"?e.exit_row:3,this.boardSignature=eu(e);const s=this.cols*.5,i=this.rows*.5,n=Q(this.cols+.2,.16,this.rows+.2,.06,2),r=new U({color:1449774,roughness:.86,metalness:.05}),a=new D(n,r);a.position.y=-.02,a.receiveShadow=!0,this.staticGroup.add(a);const l=Q(.92,.02,.92,.025,1),c=new U({color:2108221,roughness:.9}),h=new U({color:1844790,roughness:.9}),u=new U({color:2765122,roughness:.82}),d=new jt(.32,.012,.06),p=new U({color:16096779,emissive:9584654,emissiveIntensity:.25,roughness:.5});for(let G=0;G<this.rows;G++)for(let k=0;k<this.cols;k++){const[O,H]=Nn(G,k,1,1,this.rows,this.cols),B=G===this.exitRow,$=new D(l,B?u:(G+k)%2===0?c:h);if($.position.set(O,$o-.005,H),$.receiveShadow=!0,this.staticGroup.add($),B){const F=new D(d,p);F.position.set(O,$o+.006,H),this.staticGroup.add(F)}}const m=new U({color:4674921,roughness:.62,metalness:.14}),_=.44,g=.32,f=Q(this.cols+g*2,_,g,.04,2);for(const G of[-1,1]){const k=new D(f,m);k.position.set(0,_*.5-.06,G*(i+g*.5)),k.castShadow=!0,k.receiveShadow=!0,this.staticGroup.add(k)}const y=new D(Q(g,_,this.rows+g*2,.04,2),m);y.position.set(-(s+g*.5),_*.5-.06,0),y.castShadow=!0,y.receiveShadow=!0,this.staticGroup.add(y);const M=this.exitRow,x=this.rows-this.exitRow-1,T=s+g*.5;if(M>0){const G=new D(Q(g,_,M+g,.04,2),m);G.position.set(T,_*.5-.06,-i+M*.5-g*.5),G.castShadow=!0,G.receiveShadow=!0,this.staticGroup.add(G)}if(x>0){const G=new D(Q(g,_,x+g,.04,2),m);G.position.set(T,_*.5-.06,i-x*.5+g*.5),G.castShadow=!0,G.receiveShadow=!0,this.staticGroup.add(G)}const[,E]=Nn(this.exitRow,this.cols-1,1,1,this.rows,this.cols);this.exitStripMat=new U({color:16096779,emissive:16096779,emissiveIntensity:.72,roughness:.25,metalness:.35});const b=new D(Q(.46,.045,.96,.02,1),this.exitStripMat);b.position.set(s+.22,$o-.012,E),this.staticGroup.add(b);const A=new U({color:3359061,roughness:.38,metalness:.52}),w=Q(.24,1.15,.14,.03,1);for(const G of[-1,1]){const k=new D(w,A);k.position.set(s+.22,.52,E+G*.52),k.castShadow=!0,this.staticGroup.add(k)}const S=new D(Q(.26,.18,1.24,.03,1),A);S.position.set(s+.22,1.08,E),S.castShadow=!0,this.staticGroup.add(S),this.gateBeaconMat=new U({color:16498468,emissive:16096779,emissiveIntensity:.9,roughness:.2});const C=new D(Q(.3,.09,.92,.02,1),this.gateBeaconMat);C.position.set(s+.22,1.08,E),this.staticGroup.add(C);for(const G of e.vehicles??[]){const k=sM(G),[O,H]=su(G),B=O-.14,$=H-.14,F=k.height,Z=new st;Z.name=`vehicle-${G.id}`;const j=Q(B,F*.62,$,.07,2),tt=new U({color:k.body,roughness:k.roughness,metalness:k.metalness}),ct=new D(j,tt);ct.position.y=-F*.19,ct.castShadow=!0,ct.receiveShadow=!0,Z.add(ct);const Lt=G.orient==="H"?B*.66:B*.84,K=G.orient==="H"?$*.84:$*.66,at=F*.44,Mt=Q(Lt,at,K,.06,2),dt=new U({color:k.cabin,roughness:.28,metalness:.35}),Ct=new D(Mt,dt);Ct.position.y=F*.24,Ct.castShadow=!0,Z.add(Ct);const At=Math.min(Lt,K)*.84,Ot=new D(new he(At,At),this.getIdBadgeMaterial(G.id,k.text));if(Ot.rotation.x=-Math.PI/2,Ot.position.y=F*.46+.012,Z.add(Ot),G.id==="X"){const L=new jt(.05,.08,$*.68),It=new U({color:16707722,emissive:16436245,emissiveIntensity:.95,roughness:.15}),ut=new D(L,It);ut.position.set(B*.5-.01,-F*.14,0),Z.add(ut)}const[it,J]=Nn(G.r,G.c,H,O,this.rows,this.cols),rt=$o+F*.5;Z.position.set(it,rt,J),this.vehiclesGroup.add(Z),this.vehicles.set(G.id,{id:G.id,orient:G.orient,length:G.length,baseY:rt,group:Z,fromX:it,fromZ:J,toX:it,toZ:J})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved||n.type==="solved";const a=eu(s)!==this.boardSignature||this.vehicles.size===0;a&&this.rebuildBoard(t);const l=new Map;if(Array.isArray(n.moves))for(const u of n.moves)u.id&&Array.isArray(u.from)&&u.from.length===2&&l.set(u.id,u.from);else n.piece&&Array.isArray(n.from)&&n.from.length===2&&l.set(n.piece,n.from);const c=Number.isFinite(e)?e:0,h=a||c<=0||n.type==="idle";for(const u of s.vehicles??[]){const d=this.vehicles.get(u.id);if(!d)continue;const[p,m]=su(u),[_,g]=Nn(u.r,u.c,m,p,this.rows,this.cols),f=l.get(u.id);if(h)d.fromX=_,d.fromZ=g;else if(f){const[y,M]=Nn(f[0],f[1],m,p,this.rows,this.cols);d.fromX=y,d.fromZ=M}else d.fromX=d.group.position.x,d.fromZ=d.group.position.z;d.toX=_,d.toZ=g}this.animElapsed=0,this.animDuration=h?0:Math.max(.05,c/1e3),this.animDuration===0&&this.syncVehicles(1)}syncVehicles(t){const e=Me(t);for(const s of this.vehicles.values())s.group.position.x=Bt(s.fromX,s.toX,e),s.group.position.z=Bt(s.fromZ,s.toZ,e)}update(t){const e=Number.isFinite(t)&&t>0?t:0;this.clockSec+=e,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+e),this.syncVehicles(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const s=this.solved?.9+.4*Math.sin(this.clockSec*5.2):.55+.2*Math.sin(this.clockSec*2.4);this.exitStripMat&&(this.exitStripMat.color.setHex(this.solved?1096065:16096779),this.exitStripMat.emissive.setHex(this.solved?3462041:16096779),this.exitStripMat.emissiveIntensity=s),this.gateBeaconMat&&(this.gateBeaconMat.color.setHex(this.solved?3462041:16498468),this.gateBeaconMat.emissive.setHex(this.solved?1096065:16096779),this.gateBeaconMat.emissiveIntensity=s+.15);const i=this.vehicles.get("X");i&&(i.group.position.y=this.solved?i.baseY+Math.abs(Math.sin(this.clockSec*4.5))*.08:i.baseY)}dispose(){gt(this.root),this.root.clear(),be(this.labelMaterials),this.vehicles.clear(),this.exitStripMat=null,this.gateBeaconMat=null}}Ee("rush_hour",()=>new iM);const nM="#38bdf8",oM="#f8fafc",rM="#fbbf24";function Ys(o,t){return`${o},${t}`}function aM(o){return`${o.rows}x${o.cols}`}function lM(o,t,e){const s=new Map;for(const r of o){if(r.kind!=="word")continue;const a=Ys(r.r,r.c);let l=s.get(a);l||(l=[],s.set(a,l)),l.push(r)}const i=new Set,n=(r,a,l,c)=>{const h=s.get(Ys(r,a)),u=s.get(Ys(r+l,a+c)),d=s.get(Ys(r+l*2,a+c*2));if(!h||!u||!d)return;const p=h.some(g=>g.role==="noun"),m=u.some(g=>g.role==="is"&&g.name==="IS"),_=d.some(g=>g.role==="prop"||g.role==="noun");p&&m&&_&&(i.add(Ys(r,a)),i.add(Ys(r+l,a+c)),i.add(Ys(r+l*2,a+c*2)))};for(let r=0;r<t;r++)for(let a=0;a<e;a++)a+2<e&&n(r,a,0,1),r+2<t&&n(r,a,1,0);return i}function cM(o){return o==="is"?oM:o==="prop"?rM:nM}function hM(o){return o==="is"?3359061:o==="prop"?4333574:805486}function Xo(o){return o==="is"?14870768:o==="prop"?16498468:3718648}class uM{constructor(){v(this,"root",new st);v(this,"boardGroup",new st);v(this,"dynamicGroup",new st);v(this,"fxGroup",new st);v(this,"rows",0);v(this,"cols",0);v(this,"boardSignature","");v(this,"visuals",[]);v(this,"fxRings",[]);v(this,"wordMatCache",new Map);v(this,"sharedWordTileGeom",null);v(this,"sharedWordRimGeom",null);v(this,"sharedWordTopGeom",null);v(this,"sharedWallGeom",null);v(this,"sharedRockGeom",null);v(this,"sharedLavaGeom",null);v(this,"sharedFxRingGeom",null);v(this,"sharedWallMat",null);v(this,"sharedRockMat",null);v(this,"sharedLavaMat",null);v(this,"sharedAgentMat",null);v(this,"sharedEyeMat",null);v(this,"sharedKeyMat",null);v(this,"sharedDoorMat",null);v(this,"sharedDoorTrimMat",null);v(this,"sharedFlagPoleMat",null);v(this,"sharedFlagClothMat",null);v(this,"animElapsed",0);v(this,"animDuration",0);v(this,"isSolved",!1);v(this,"softLockFlash",0);v(this,"restartFlash",0);v(this,"clockSec",0);v(this,"bumpDir",new mt(0,0));v(this,"isBlocked",!1);v(this,"youNouns",new Set);v(this,"winNouns",new Set)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[10,18,12],shadowExtent:14}),t.add(this.root),this.root.add(this.boardGroup),this.root.add(this.dynamicGroup),this.root.add(this.fxGroup),this.initSharedAssets(),this.rebuildBoard(e.state),this.applySnapshot(e,0)}initSharedAssets(){this.sharedWordTileGeom=Q(.84,.24,.84,.04,2),this.sharedWordTileGeom.userData.shared=!0,this.sharedWordRimGeom=Q(.9,.14,.9,.04,2),this.sharedWordRimGeom.userData.shared=!0,this.sharedWordTopGeom=new he(.76,.76),this.sharedWordTopGeom.userData.shared=!0,this.sharedWallGeom=Q(.88,.56,.88,.05,2),this.sharedWallGeom.userData.shared=!0,this.sharedRockGeom=new Nl(.32,0),this.sharedRockGeom.userData.shared=!0,this.sharedLavaGeom=Q(.92,.14,.92,.03,1),this.sharedLavaGeom.userData.shared=!0,this.sharedFxRingGeom=new Qn(.28,.44,24),this.sharedFxRingGeom.userData.shared=!0;const t=e=>(e.userData.shared=!0,e);this.sharedWallMat=t(new U({color:3359061,roughness:.72,metalness:.12})),this.sharedRockMat=t(new U({color:14251782,roughness:.82,metalness:.08})),this.sharedLavaMat=t(new U({color:15680580,emissive:14427686,emissiveIntensity:.65,roughness:.35})),this.sharedAgentMat=t(new U({color:16317180,roughness:.32,metalness:.05})),this.sharedEyeMat=t(new U({color:988970,roughness:.4})),this.sharedKeyMat=t(new U({color:16436245,emissive:13273604,emissiveIntensity:.25,roughness:.25,metalness:.78})),this.sharedDoorMat=t(new U({color:9584654,roughness:.55,metalness:.35})),this.sharedDoorTrimMat=t(new U({color:14251782,roughness:.32,metalness:.65})),this.sharedFlagPoleMat=t(new U({color:14870768,roughness:.35,metalness:.7})),this.sharedFlagClothMat=t(new U({color:1096065,emissive:366185,emissiveIntensity:.35,roughness:.45}))}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||8),i=Math.max(5,e.cols||10),n=Math.max(s,i);return{position:[0,n*1.56,n*1.22],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){const e=aM(t);if(e===this.boardSignature)return;this.boardSignature=e,this.rows=Math.max(3,t.rows||8),this.cols=Math.max(3,t.cols||10),gt(this.boardGroup),this.boardGroup.clear();const s=this.cols+.55,i=this.rows+.55,n=new D(Q(s,.36,i,.08,2),new U({color:988970,roughness:.8,metalness:.2}));n.position.y=-.22,n.receiveShadow=!0,this.boardGroup.add(n);const r=new U({color:1976635,roughness:.78}),a=new U({color:1515571,roughness:.78}),l=new jt(.96,.06,.96);l.userData.shared=!0,r.userData.shared=!0,a.userData.shared=!0;for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.gridToWorld(c,h),p=new D(l,(c+h)%2===0?r:a);p.position.set(u,-.02,d),p.receiveShadow=!0,this.boardGroup.add(p)}l.userData.shared=!1,r.userData.shared=!1,a.userData.shared=!1}getWordLabelMaterial(t,e,s){const i=`${e}:${t}:${s?1:0}`,n=this.wordMatCache.get(i);if(n)return n;const r=cM(e),a=_e(128,128,(c,h,u)=>{c.fillStyle=e==="is"?"#1e293b":e==="prop"?"#3b1d06":"#082f49",c.fillRect(0,0,h,u),c.strokeStyle=s?"#fef08a":r,c.lineWidth=s?8:5,c.strokeRect(6,6,h-12,u-12),c.fillStyle=r;const d=t.length>=6?24:t.length>=5?28:t.length>=4?32:42;c.font=`bold ${d}px ui-monospace, SFMono-Regular, Menlo, monospace`,c.textAlign="center",c.textBaseline="middle",c.fillText(t,h/2,u/2+2)}),l=new U({map:a,emissive:new Gt(s?Xo(e):0),emissiveIntensity:s?.35:0,roughness:.42,metalness:.1});return l.userData.shared=!0,this.wordMatCache.set(i,l),l}buildWordVisual(t,e){const s=new st,i=t.role??"noun",n=new U({color:hM(i),roughness:.42,metalness:.16,emissive:e?Xo(i):0,emissiveIntensity:e?.25:0}),r=new D(this.sharedWordTileGeom,n);r.position.y=.16,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new U({color:e?Xo(i):3359061,emissive:e?Xo(i):0,emissiveIntensity:e?.95:0,roughness:.28,metalness:.25}),l=new D(this.sharedWordRimGeom,a);l.position.y=.08,s.add(l);const c=new D(this.sharedWordTopGeom,this.getWordLabelMaterial(t.name,i,e));return c.rotation.x=-Math.PI/2,c.position.y=.292,s.add(c),{group:s,rimMat:a}}buildEntityVisual(t){const e=new st;switch(t){case"AGENT":{const s=new D(new re(.22,.28,.44,16),this.sharedAgentMat);s.position.y=.24,s.castShadow=!0,e.add(s);const i=new D(new Re(.2,16,12),this.sharedAgentMat);i.position.y=.52,i.castShadow=!0,e.add(i);const n=new D(new Re(.04,10,8),this.sharedEyeMat);n.position.set(-.075,.55,.17);const r=new D(new Re(.04,10,8),this.sharedEyeMat);r.position.set(.075,.55,.17),e.add(n,r);break}case"WALL":{const s=new D(this.sharedWallGeom,this.sharedWallMat);s.position.y=.29,s.castShadow=!0,s.receiveShadow=!0,e.add(s);break}case"ROCK":{const s=new D(this.sharedRockGeom,this.sharedRockMat);s.position.y=.3,s.scale.set(1.08,.85,1),s.castShadow=!0,s.receiveShadow=!0,e.add(s);break}case"KEY":{const s=new D(new de(.14,.045,10,16),this.sharedKeyMat);s.rotation.x=Math.PI/2,s.position.set(-.14,.28,0),s.castShadow=!0;const i=new D(new jt(.36,.07,.08),this.sharedKeyMat);i.position.set(.14,.28,0),i.castShadow=!0;const n=new D(new jt(.07,.07,.14),this.sharedKeyMat);n.position.set(.24,.28,.09),e.add(s,i,n);break}case"DOOR":{const s=new D(new jt(.8,.72,.24),this.sharedDoorTrimMat);s.position.y=.37,s.castShadow=!0;const i=new D(new jt(.62,.58,.28),this.sharedDoorMat);i.position.y=.35,i.castShadow=!0,e.add(s,i);break}case"FLAG":{const s=new D(new re(.035,.045,.76,10),this.sharedFlagPoleMat);s.position.set(-.18,.39,0),s.castShadow=!0;const i=new D(new jt(.46,.28,.06),this.sharedFlagClothMat);i.position.set(.06,.6,0),i.castShadow=!0,e.add(s,i);break}case"LAVA":{const s=new D(this.sharedLavaGeom,this.sharedLavaMat);s.position.y=.08,s.receiveShadow=!0,e.add(s);break}default:{const s=new D(this.sharedRockGeom,this.sharedRockMat);s.position.y=.28,e.add(s);break}}return e}spawnFxRing(t,e,s){const i=new bi({color:s,transparent:!0,opacity:.9,side:as}),n=new D(this.sharedFxRingGeom,i),[r,a]=this.gridToWorld(t,e);n.rotation.x=-Math.PI/2,n.position.set(r,.36,a),this.fxGroup.add(n),this.fxRings.push({mesh:n,mat:i,age:0,duration:.5})}applySnapshot(t,e){const s=t.state,i=t.anim_hint??{},n=t.meta??{};this.rebuildBoard(s),this.isSolved=!!(n.solved||i.type==="solved"),this.isBlocked=!!i.blocked,this.youNouns.clear(),this.winNouns.clear();for(const h of Array.isArray(s.active_rules)?s.active_rules:[])h.length===3&&h[1]==="IS"&&(h[2]==="YOU"&&this.youNouns.add(h[0]),h[2]==="WIN"&&this.winNouns.add(h[0]));if(this.bumpDir.set(0,0),this.isBlocked&&i.direction)switch(i.direction.toUpperCase()){case"R":this.bumpDir.set(.2,0);break;case"L":this.bumpDir.set(-.2,0);break;case"D":this.bumpDir.set(0,.2);break;case"U":this.bumpDir.set(0,-.2);break}i.type==="soft_lock"&&(this.softLockFlash=.65),i.type==="restart"&&(this.restartFlash=.5);for(const h of i.transformed??[])this.spawnFxRing(h.r,h.c,3718648);for(const h of i.consumed??[])this.spawnFxRing(h.r,h.c,16498468);for(const h of i.defeated??[])this.spawnFxRing(h.r,h.c,15680580);const r=this.visuals.map(h=>({kind:h.kind,name:h.name,x:h.group.position.x,y:h.group.position.y,z:h.group.position.z,used:!1}));gt(this.dynamicGroup),this.dynamicGroup.clear(),this.visuals=[];const a=Array.isArray(s.objects)?s.objects:[],l=lM(a,this.rows,this.cols),c=new Map;for(const h of a){const u=Ys(h.r,h.c);let d=c.get(u);d||(d=[],c.set(u,d)),d.push(h)}for(const[h,u]of c.entries()){const d=u.length,p=l.has(h);for(let m=0;m<d;m++){const _=u[m],[g,f]=this.gridToWorld(_.r,_.c),y=d>1?m/d*Math.PI*2:0,M=d>1?.16:0,x=g+Math.cos(y)*M,T=f+Math.sin(y)*M,E=d>1?m*.08:0,b=d>1?.78:1;let A,w,S=!1;if(_.kind==="word"){S=p;const O=this.buildWordVisual(_,S);A=O.group,w=O.rimMat}else A=this.buildEntityVisual(_.name);let C=x,G=E,k=T;if(e>0&&i.type!=="restart"&&i.type!=="soft_lock"){let O=-1,H=1/0;for(let B=0;B<r.length;B++){const $=r[B];if($.used||$.kind!==_.kind||$.name!==_.name)continue;const F=Math.hypot($.x-x,$.z-T);F<H&&F<=2.2&&(H=F,O=B)}if(O>=0){const B=r[O];B.used=!0,C=B.x,G=B.y,k=B.z}}A.position.set(C,G,k),A.scale.setScalar(b),this.dynamicGroup.add(A),this.visuals.push({group:A,rimMat:w,fromX:C,fromY:G,fromZ:k,toX:x,toY:E,toZ:T,baseScale:b,kind:_.kind,name:_.name,r:_.r,c:_.c,isActiveWord:S})}}this.animElapsed=0,this.animDuration=Math.max(0,e/1e3),this.animDuration===0&&this.syncVisuals(1)}syncVisuals(t){const e=Me(t),s=this.isBlocked&&t<1?Math.sin(t*Math.PI):0;for(const i of this.visuals){let n=0,r=0;s>0&&i.kind==="entity"&&this.youNouns.has(i.name)&&(n=this.bumpDir.x*s,r=this.bumpDir.y*s),i.group.position.set(Bt(i.fromX,i.toX,e)+n,Bt(i.fromY,i.toY,e),Bt(i.fromZ,i.toZ,e)+r),i.group.scale.setScalar(i.baseScale)}}update(t){const e=Number.isFinite(t)&&t>0?Math.min(t,.25):0;this.clockSec+=e,this.animDuration>0&&this.animElapsed<this.animDuration?(this.animElapsed=Math.min(this.animDuration,this.animElapsed+e),this.syncVisuals(this.animElapsed/this.animDuration)):this.animDuration>0&&(this.syncVisuals(1),this.animDuration=0),this.softLockFlash>0&&(this.softLockFlash=Math.max(0,this.softLockFlash-e)),this.restartFlash>0&&(this.restartFlash=Math.max(0,this.restartFlash-e));const s=.78+.28*Math.sin(this.clockSec*3.6);for(const n of this.visuals)n.isActiveWord&&n.rimMat&&(n.rimMat.emissiveIntensity=s),this.isSolved&&n.kind==="entity"&&this.winNouns.has(n.name)?n.group.position.y=n.toY+Math.abs(Math.sin(this.clockSec*5))*.14:this.softLockFlash>0&&n.kind==="entity"?n.group.position.y=n.toY+Math.sin(this.softLockFlash*24)*.04:this.restartFlash>0&&(n.group.position.y=n.toY+this.restartFlash*.12);const i=[];for(const n of this.fxRings){if(n.age+=e,n.age>=n.duration){this.fxGroup.remove(n.mesh),n.mat.dispose();continue}const r=n.age/n.duration;n.mesh.scale.setScalar(1+r*.9),n.mat.opacity=(1-r)*.9,i.push(n)}this.fxRings=i}dispose(){gt(this.root),be(this.wordMatCache),this.root.clear(),this.boardGroup.clear(),this.dynamicGroup.clear(),this.fxGroup.clear();const t=[this.sharedWordTileGeom,this.sharedWordRimGeom,this.sharedWordTopGeom,this.sharedWallGeom,this.sharedRockGeom,this.sharedLavaGeom,this.sharedFxRingGeom];for(const s of t)s==null||s.dispose();this.sharedWordTileGeom=null,this.sharedWordRimGeom=null,this.sharedWordTopGeom=null,this.sharedWallGeom=null,this.sharedRockGeom=null,this.sharedLavaGeom=null,this.sharedFxRingGeom=null;const e=[this.sharedWallMat,this.sharedRockMat,this.sharedLavaMat,this.sharedAgentMat,this.sharedEyeMat,this.sharedKeyMat,this.sharedDoorMat,this.sharedDoorTrimMat,this.sharedFlagPoleMat,this.sharedFlagClothMat];for(const s of e)s==null||s.dispose();this.sharedWallMat=null,this.sharedRockMat=null,this.sharedLavaMat=null,this.sharedAgentMat=null,this.sharedEyeMat=null,this.sharedKeyMat=null,this.sharedDoorMat=null,this.sharedDoorTrimMat=null,this.sharedFlagPoleMat=null,this.sharedFlagClothMat=null,this.visuals=[],this.fxRings=[],this.youNouns.clear(),this.winNouns.clear(),this.boardSignature=""}}Ee("baba_is_you",()=>new uM);let ya=null,Un=null;const iu=new Map;class Zn extends Error{constructor(t="Static leaderboard data (data/index.json) was not found."){super(t),this.name="StaticDataMissingError"}}async function yr(o=!1){return ya&&!o?ya:(Un&&!o||(Un=(async()=>{const t=await fetch("./data/index.json",{cache:"no-cache"});if(t.status===404)throw new Zn;if(!t.ok)throw new Error(`Failed to fetch data/index.json (${t.status} ${t.statusText})`);const e=t.headers.get("content-type")??"";if(!e.includes("json")&&e.includes("text/html"))throw new Zn;const s=await t.json();return ya=s,s})().finally(()=>{Un=null})),Un)}async function dM(o,t){const e=iu.get(o);if(e)return e;const s=t?`./${t.replace(/^\.?\//,"")}`:`./data/replays/${encodeURIComponent(o)}.json`,i=await fetch(s,{cache:"force-cache"});if(!i.ok)throw new Error(`Failed to load replay for ${o} (${i.status})`);const n=await i.json();return iu.set(o,n),n}function pM(){return`
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="#/">
        <span class="brand-mark">PG</span>
        <span>PureGameBenchmark</span>
        <span class="brand-version brand-version-v2">V2</span>
      </a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <div class="version-switch" role="group" aria-label="Benchmark Version">
          <a class="version-pill version-pill-v1" data-route="version-v1" href="../#/">V1</a>
          <a class="version-pill version-pill-v2 active" href="#/" aria-current="page">V2</a>
        </div>
        <a class="nav-link" data-route="leaderboard" href="#/">Leaderboard</a>
        <a class="nav-link" data-route="replay" href="#/replay">3-Way Replay</a>
        <a class="nav-link" href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </nav>
    </header>
    <main class="main-content" id="route-host"></main>
    <footer class="site-footer">
      <span>PureGameBenchmark V2 · WitnessBench OAE Evaluation</span>
      <a href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">github.com/PureGameBenchmark/PureGameBenchmark</a>
    </footer>
  </div>
`}async function fM(o,t){if(o)return o;try{return await t(),""}catch(e){return e instanceof Zn?"#/live":""}}function Ss(o,t){const e=(t??"").trim();if(e==="PGB"||e==="Claude"||e==="Codex")return e;const s=(o??"").trim().toLowerCase();return s==="claude_code_cli"?"Claude":s==="codex_cli"?"Codex":"PGB"}function pt(o){return(o==null?"":String(o)).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ye(o){if(!Number.isFinite(o)||o<=0)return"0.0s";if(o<1e3)return`${Math.round(o)}ms`;const t=o/1e3;if(t<60)return`${t.toFixed(1)}s`;const e=Math.floor(t/60),s=t-e*60;if(e<60)return`${e}m ${s.toFixed(0)}s`;const i=Math.floor(e/60),n=e%60;return`${i}h ${n}m`}function Ve(o){return!Number.isFinite(o)||o<=0?"0":o>=1e6?`${(o/1e6).toFixed(2)}M`:o>=1e4?`${(o/1e3).toFixed(1)}k`:o.toLocaleString("en-US")}function Fl(o){return Number.isFinite(o)?`${(o*100).toFixed(1)}%`:"0.0%"}function Sr(o){const t=(o||"none").toLowerCase();return`<span class="pill ${t!=="none"?"badge-thinking-max":"badge-thinking-none"}">${pt(t)}</span>`}function si(o,t){const e=Ss(t,o);return`<span class="pill ${e==="Claude"?"badge-agent-claude":e==="Codex"?"badge-agent-codex":"badge-agent-pgb"}">${pt(e)}</span>`}function yl(o,t){return`<span class="pill ${t?"badge-pass":"badge-fail"}">${pt(o||(t?"solved":"failed"))}</span>`}function Ol(o){return o===1?'<span class="medal medal-1">#1</span>':o===2?'<span class="medal medal-2">#2</span>':o===3?'<span class="medal medal-3">#3</span>':`<span class="medal medal-n">#${o}</span>`}function yi(o){return Number.isFinite(o)?Number.isInteger(o)?String(o):o.toFixed(1):"0"}function Sa(o,t,e,s={}){if(t.length===0){o.innerHTML=`
      <div class="empty-state">
        <div class="empty-title">No matching runs in this cohort</div>
        <p class="empty-sub">Run <code>python run.py run --suite official</code> and <code>python scripts/build_pages.py</code>.</p>
      </div>
    `;return}const i=t.map(r=>{var g;const a=Object.values(r.games??{}).some(f=>!f.is_complete),l=s.includeIncomplete&&a?'<span class="pill badge-warn">Partial</span>':"",c=r.llm_type??((g=Object.values(r.games??{})[0])==null?void 0:g.llm_type),h=Math.max(0,Math.min(100,r.pass_rate*100)),u=r.oae_score??r.weighted_score,d=r.oae_std!==null&&r.oae_std!==void 0&&Number.isFinite(r.oae_std)?` <span class="muted">±${r.oae_std.toFixed(2)}</span>`:"",p=typeof r.seeds_count=="number"&&r.seeds_count>1?`<div class="sub-metric">${r.seeds_count} seeds</div>`:"",m=`<strong>${u.toFixed(2)}</strong>${d}${p}`,_=`${yi(r.passed_count)}/${yi(r.total_count)} <strong>(${Fl(r.pass_rate)})</strong>`;return`
        <tr>
          <td class="col-rank">${Ol(r.rank)}</td>
          <td class="col-agent">${si(r.agent,c)}</td>
          <td class="col-model">
            <div class="model-cell">
              <span class="model-name">${pt(r.model)}</span>
              ${Sr(r.thinking)}
              ${l}
            </div>
          </td>
          <td class="num">
            <div class="rate-wrap">
              <span>${_}</span>
              <div class="mini-bar"><span style="width:${h.toFixed(1)}%"></span></div>
            </div>
          </td>
          <td class="num score-cell">
            ${m}
          </td>
          <td class="num">
            <div><strong>${Ve(r.total_tokens)}</strong></div>
            <div class="sub-metric" title="Input (incl. cache) / Cache Read / Output">
              in ${Ve(r.total_input_tokens)} · cr ${Ve(r.cache_read_tokens)} · out ${Ve(r.total_output_tokens)}
            </div>
          </td>
          <td class="num">${Ye(r.total_duration_ms)}</td>
          <td class="num">${r.total_steps.toLocaleString("en-US")}</td>
          <td class="num">${yi(r.reflection_calls??0)}</td>
        </tr>
      `}).join(""),n=pt(s.levelsHeader??"Levels Beaten (x/36)");o.innerHTML=`
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Agent</th>
            <th>Model</th>
            <th class="num">${n}</th>
            <th class="num">OAE Score (0–100)</th>
            <th class="num">Tokens (incl. cache)</th>
            <th class="num">Duration</th>
            <th class="num">Steps</th>
            <th class="num">Reflections</th>
          </tr>
        </thead>
        <tbody>${i}</tbody>
      </table>
    </div>
  `}function Ki(o){return Math.round(o*1e4)/1e4}function qo(o){return Math.round(o*100)/100}function Qe(o){return o.length===0?0:o.reduce((t,e)=>t+e,0)/o.length}function nu(o){if(o.length<=1)return null;const t=Qe(o),e=o.reduce((s,i)=>s+(i-t)*(i-t),0)/(o.length-1);return Math.sqrt(e)}const mM=["blackbox","bridge_lab","cube","freecell","guess","klotski","loopy","minesweeper","pattern","pegs","sokoban","tangram"],gM=["atomix","baba_is_you","bridges","dominosa","flip","kakuro","marble_run","rush_hour","sudoku","yinyang"],_M=new Set(gM);function wa(o,t={}){const e=!!t.includeOptIn,s=[...o].filter(l=>l.is_complete&&(e||!_M.has(l.game_id))).sort((l,c)=>{const h=l.finished_at??"",u=c.finished_at??"";return h!==u?u.localeCompare(h):l.started_at!==c.started_at?c.started_at.localeCompare(l.started_at):c.run_id.localeCompare(l.run_id)}),i=new Map,n=new Map;for(const l of s){const c=Ss(l.llm_type,l.agent),h=`${l.model}\0${l.thinking}\0${c}\0${l.game_id}`;let u=i.get(h);if(u===void 0&&(u=l.batch_id,i.set(h,u)),l.batch_id!==u)continue;let d=n.get(h);d||(d=new Map,n.set(h,d));const p=l.seed??0;d.has(p)||d.set(p,l)}const r=new Map;for(const[l,c]of n.entries()){const h=Array.from(c.values()),u=h[0],d=new Map;for(const y of h)d.set(y.seed??0,y.oae_score??y.weighted_score);const p=Array.from(d.values()),m={latest:u,scoresBySeed:d,scoreMean:Qe(p),scoreStd:nu(p),seedsCount:h.length,passedAvg:Qe(h.map(y=>y.passed_count)),totalAvg:Qe(h.map(y=>y.total_count)),inputTokensAvg:Qe(h.map(y=>y.total_input_tokens)),cacheReadAvg:Qe(h.map(y=>y.cache_read_tokens)),cacheCreationAvg:Qe(h.map(y=>y.cache_creation_tokens)),outputTokensAvg:Qe(h.map(y=>y.total_output_tokens)),durationAvg:Qe(h.map(y=>y.total_duration_ms)),stepsAvg:Qe(h.map(y=>y.total_steps)),reflectionsAvg:Qe(h.map(y=>y.reflection_calls??0)),truncatedAvg:Qe(h.map(y=>y.truncated_levels)),batchId:i.get(l)??u.batch_id},_=Ss(u.llm_type,u.agent),g=`${u.model}\0${u.thinking}\0${_}`,f=r.get(g)??[];f.push(m),r.set(g,f)}const a=[];for(const l of r.values()){const c=l[0].latest,h=Ss(c.llm_type,c.agent),u=Ki(Qe(l.map(S=>S.scoreMean))),d=Math.min(...l.map(S=>S.seedsCount));let p=null;if(d>=2){const C=Array.from(l[0].scoresBySeed.keys()).filter(G=>l.every(k=>k.scoresBySeed.has(G))).sort((G,k)=>G-k);if(C.length>=2){const G=C.map(O=>l.reduce((H,B)=>H+(B.scoresBySeed.get(O)??0),0)/l.length),k=nu(G);p=k!==null?Ki(k):null}else{const G=l.reduce((k,O)=>{const H=O.scoreStd??0;return k+H*H},0);p=Ki(Math.sqrt(G)/l.length)}}const m=qo(l.reduce((S,C)=>S+C.passedAvg,0)),_=qo(l.reduce((S,C)=>S+C.totalAvg,0)),g=Math.round(l.reduce((S,C)=>S+C.inputTokensAvg,0)),f=Math.round(l.reduce((S,C)=>S+C.cacheReadAvg,0)),y=Math.round(l.reduce((S,C)=>S+C.cacheCreationAvg,0)),M=Math.round(l.reduce((S,C)=>S+C.outputTokensAvg,0)),x=g+M,T=Math.round(l.reduce((S,C)=>S+C.durationAvg,0)),E=Math.round(l.reduce((S,C)=>S+C.stepsAvg,0)),b=Math.round(l.reduce((S,C)=>S+C.reflectionsAvg,0)),A=Math.round(l.reduce((S,C)=>S+C.truncatedAvg,0)),w={};for(const S of l)w[S.latest.game_id]={...S.latest,passed_count:qo(S.passedAvg),total_count:qo(S.totalAvg),weighted_score:Ki(S.scoreMean),oae_score:Ki(S.scoreMean),oae_std:S.scoreStd!==null?Ki(S.scoreStd):null,seeds_count:S.seedsCount,max_weighted_score:100,reflection_calls:Math.round(S.reflectionsAvg)};a.push({rank:0,model:c.model,thinking:c.thinking,agent:h,llm_type:c.llm_type,games_completed:l.length,game_ids:l.map(S=>S.latest.game_id).sort(),batch_ids:Array.from(new Set(l.map(S=>S.batchId))).sort(),passed_count:m,total_count:_,pass_rate:_>0?m/_:0,weighted_score:u,max_weighted_score:100,oae_score:u,oae_std:p,seeds_count:d,reflection_calls:b,total_input_tokens:g,cache_read_tokens:f,cache_creation_tokens:y,total_output_tokens:M,total_tokens:x,total_duration_ms:T,total_steps:E,truncated_levels:A,games:w})}return Sl(a,!1),a}function Sl(o,t){const e=r=>{const a=[-r.weighted_score,r.total_tokens,r.total_duration_ms,r.total_steps];return t?[-r.games_completed,...a]:a},s=(r,a)=>{for(let l=0;l<r.length;l++)if(r[l]!==a[l])return r[l]-a[l];return 0};o.sort((r,a)=>s(e(r),e(a))||r.model.localeCompare(a.model)||r.thinking.localeCompare(a.thinking)||Ss(r.llm_type,r.agent).localeCompare(Ss(a.llm_type,a.agent)));let i=0,n=null;o.forEach((r,a)=>{const l=e(r);r.rank=n!==null&&s(l,n)===0?i:a+1,i=r.rank,n=l})}function ba(o,t){const e=[],s=[];for(const i of o){const n=new Set(i.game_ids);(t.every(r=>n.has(r))?e:s).push({...i})}return Sl(e,!1),Sl(s,!0),{full:e,partial:s}}function vM(o){const t=Math.max(0,Math.min(1,o/100));return t>=.85?"rgba(16, 185, 129, 0.38)":t>=.55?"rgba(234, 179, 8, 0.30)":t>0?"rgba(249, 115, 22, 0.28)":"rgba(239, 68, 68, 0.22)"}function ou(o,t,e,s,i){if(t.length===0||e.length===0){o.innerHTML="";return}const n=e.map(a=>`<th title="${pt(a.name)}">${pt(a.id)}</th>`).join(""),r=t.map(a=>{var u;const l=a.llm_type??((u=Object.values(a.games??{})[0])==null?void 0:u.llm_type),c=Ss(l,a.agent),h=e.map(d=>{var y;const p=(y=a.games)==null?void 0:y[d.id];if(!p)return'<td class="hm-cell hm-empty">—</td>';const m=p.oae_score??p.weighted_score,_=typeof p.oae_std=="number"&&Number.isFinite(p.oae_std)?` ±${p.oae_std.toFixed(2)}`:"",g=`${yi(p.passed_count)}/${yi(p.total_count)}`,f=`${a.model} [${c}] (${a.thinking}) · ${d.name}: ${m.toFixed(2)}${_} OAE · ${g}`;return`<td class="hm-cell" style="background:${vM(m)}">
            <a class="hm-link" href="#/runs/${encodeURIComponent(p.run_id)}" title="${pt(f)}">
              <strong>${m.toFixed(2)}</strong>
              <span>${g}</span>
            </a>
          </td>`}).join("");return`
        <tr>
          <th class="hm-row-head">
            <span>${pt(a.model)}</span>
            ${si(a.agent,l)}
            <span class="pill badge-neutral">${pt(a.thinking)}</span>
          </th>
          ${h}
        </tr>
      `}).join("");o.innerHTML=`
    <div class="panel">
      <div class="panel-head">
        <h3>${pt(s)}</h3>
        <span class="muted">${pt(i)}</span>
      </div>
      <div class="table-scroll">
        <table class="heatmap-table">
          <thead>
            <tr>
              <th>Model Identity</th>
              ${n}
            </tr>
          </thead>
          <tbody>${r}</tbody>
        </table>
      </div>
    </div>
  `}function MM(o,t){return`
    <section class="panel" id="lb-scoring-panel">
      <div class="panel-head">
        <h3>WitnessBench Evaluation &amp; OAE Scoring Criteria</h3>
        <span class="muted">
          Rules ${pt(t)} · Suite ${pt(o)} ·
          <a href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">github.com/PureGameBenchmark/PureGameBenchmark</a>
        </span>
      </div>
      <div class="scoring-grid">
        <div class="scoring-card">
          <h4>OAE Efficiency Formula (0–100)</h4>
          <ul class="scoring-list">
            <li><strong>Level Score:</strong> <code>min((S_opt / S_agent)^2, 1.15)</code> if solved; unsolved or unreached levels score <code>0</code>.</li>
            <li><strong>Level Weights:</strong> <code>L1 = 1</code>, <code>L2 = 2</code>, <code>L3 = 3</code> (denominator <code>W = 6</code>).</li>
            <li><strong>Game Score (0–100):</strong> <code>100 × min(weighted_eff / 6, solved_weights / 6)</code>.</li>
            <li><strong>No Time Bonus:</strong> All wall-clock timing bonuses are removed (<code>0</code>).</li>
          </ul>
        </div>
        <div class="scoring-card">
          <h4>Suite Partition &amp; Multi-Seed Aggregation</h4>
          <ul class="scoring-list">
            <li><strong>12 Core Games (36 Levels, E/M/H Ladder):</strong> Arithmetic mean of the 12 game scores (<code>0.00–100.00</code>).</li>
            <li><strong>10 Opt-In Games (30 Levels, E/M/H Ladder):</strong> Reported independently in the Opt-In section; excluded from Core mean.</li>
            <li><strong>Multi-Seed (<code>--seeds N</code>):</strong> Latest completed batch per <code>(model, thinking, agent, game)</code>, deduplicated by <code>seed</code>, mean ± <code>ddof=1</code> sample std.</li>
          </ul>
        </div>
        <div class="scoring-card">
          <h4>Budgets &amp; Tie-Breakers</h4>
          <ul class="scoring-list">
            <li><strong>Budgets:</strong> <code>300</code> atomic steps/level · <code>60</code> reflections/game · <code>30 min</code>/level · <code>&le;65,536</code> output tokens/turn · <code>16</code> actions/plan · <code>5</code> invalid replies.</li>
            <li><strong>Rule Book:</strong> Max <code>15</code> rules, <code>+2</code> added per call, carried verbatim across <code>L1 → L2 → L3</code>.</li>
            <li><strong>Tie-Breakers:</strong> Higher OAE → fewer tokens → shorter duration → fewer steps.</li>
          </ul>
        </div>
      </div>
    </section>
  `}function xM(o,t){var b,A,w,S,C,G,k,O,H;const s=(t.official_groups&&t.official_groups.length>0?t.official_groups:((b=t.official)==null?void 0:b.groups)??[])[0]??null;let i=[],n=[],r=[];if(s){const B=new Set(s.suite_versions&&s.suite_versions.length>0?s.suite_versions:[s.suite_version]);i=t.runs.filter(j=>{if(j.suite_type!=="official"||!j.is_complete||!B.has(j.suite_version)||j.rules_version!==s.rules_version||s.suite_manifest_hash&&j.suite_manifest_hash!==s.suite_manifest_hash)return!1;const tt=s.game_file_hashes;if(Object.keys(tt).length>0){if(!Object.prototype.hasOwnProperty.call(tt,j.game_id))return!1;const ct=tt[j.game_id];if(ct&&j.game_file_hash!==ct)return!1}return!0});const $=s.required_game_ids??Object.keys(s.game_file_hashes),F=new Set($),Z=F.size>0?i.filter(j=>F.has(j.game_id)):i;if(s.partial_leaderboard)n=s.leaderboard,r=s.partial_leaderboard;else{const j=ba(s.leaderboard??wa(Z),$);n=j.full,r=j.partial}}else{i=t.runs.filter(F=>F.suite_type==="official"&&F.is_complete);const B=(A=t.official)!=null&&A.required_game_ids&&t.official.required_game_ids.length>0?t.official.required_game_ids:mM,$=((w=t.official)==null?void 0:w.leaderboard)??[];if($.length>0||((S=t.official)==null?void 0:S.partial_leaderboard)!==void 0)if(((C=t.official)==null?void 0:C.partial_leaderboard)!==void 0)n=$,r=t.official.partial_leaderboard;else{const F=ba($,B);n=F.full,r=F.partial}else{const F=ba(wa(i),B);n=F.full,r=F.partial}}const a=(s==null?void 0:s.opt_in_game_ids)??((G=t.official)==null?void 0:G.opt_in_game_ids)??[],l=(s==null?void 0:s.opt_in_leaderboard)??((k=t.official)==null?void 0:k.opt_in_leaderboard),c=l!==void 0?l:a.length>0?wa(i.filter(B=>a.includes(B.game_id)),{includeOptIn:!0}):[],h=n[0]??null,u=n.length>0?[...n].sort((B,$)=>($.oae_score??$.weighted_score)/Math.max(1,$.total_tokens)-(B.oae_score??B.weighted_score)/Math.max(1,B.total_tokens))[0]:null,d=((O=t.official)==null?void 0:O.suite_version)||t.active_suite_version||"v2.0",p=((H=t.official)==null?void 0:H.rules_version)||t.active_rules_version||"v2-oae-1.0",m=B=>{var $;return B.llm_type??(($=Object.values(B.games??{})[0])==null?void 0:$.llm_type)},_=s&&s.required_game_ids&&s.required_game_ids.length>0?new Set(s.required_game_ids):null,g=_?t.games.filter(B=>_.has(B.id)):t.games,f=h?(()=>{const B=h.oae_score??h.weighted_score,$=h.oae_std!==null&&h.oae_std!==void 0&&Number.isFinite(h.oae_std)?` ±${h.oae_std.toFixed(2)}`:"";return`${pt(h.thinking)} · ${B.toFixed(2)}${$} OAE · ${yi(h.passed_count)}/${yi(h.total_count)} beaten`})():"No runs yet",y=r.length>0?`
        <section class="panel" id="lb-partial-panel">
          <div class="panel-head">
            <h3>Partial Core Coverage</h3>
            <span class="muted">Models missing at least one of the 12 Core games (not ranked in main board)</span>
          </div>
          <div id="lb-partial-table-host"></div>
        </section>
      `:"",M=a.map(B=>`<span class="pill badge-neutral">${pt(B)}</span>`).join(" "),x=c.length>0||a.length>0?`
        <section class="panel" id="lb-opt-in-panel">
          <div class="panel-head">
            <h3>Opt-In Games (${a.length||10})</h3>
            <span class="muted">Reported independently; excluded from the 12 Core OAE mean</span>
          </div>
          ${M?`<div class="opt-in-chips">${M}</div>`:""}
          <div id="lb-opt-in-table-host"></div>
          <div id="lb-opt-in-matrix-host"></div>
        </section>
      `:"";o.innerHTML=`
    <div class="page-stack">
      <section class="hero-strip">
        <div>
          <h1>WitnessBench v2 Leaderboard</h1>
          <p class="hero-sub">
            Evaluates 12 Core (+ 10 Opt-In) games with hidden rules, stateless reflection + carried Rule Book, and 0–100 OAE efficiency scoring.
          </p>
          <p class="hero-note">3 ladder levels per game: Easy → Medium → Hard (36 Core + 30 Opt-In). Multi-seed runs report latest-batch mean ± ddof=1 sample std.</p>
        </div>
        <div class="hero-actions">
          <a class="btn-ghost" href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
          <a class="btn-primary" href="#/replay">Open 3-Way 3D Replay</a>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Active Cohort</span>
          <strong class="kpi-value">${pt((s==null?void 0:s.suite_version)||d)}</strong>
          <span class="kpi-meta">rules ${pt((s==null?void 0:s.rules_version)||p)}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Ranked Models</span>
          <strong class="kpi-value">${n.length}</strong>
          <span class="kpi-meta">${i.length} run record(s) matched</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Top OAE Leader</span>
          <div class="kpi-value-row">
            <strong class="kpi-value" title="${h?pt(`${h.model} [${Ss(m(h),h.agent)}] (${h.thinking})`):""}">${h?pt(h.model):"—"}</strong>
            ${h?si(h.agent,m(h)):""}
          </div>
          <span class="kpi-meta">${f}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Best Score / Token</span>
          <div class="kpi-value-row">
            <strong class="kpi-value" title="${u?pt(`${u.model} [${Ss(m(u),u.agent)}] (${u.thinking})`):""}">${u?pt(u.model):"—"}</strong>
            ${u?si(u.agent,m(u)):""}
          </div>
          <span class="kpi-meta">${u?`${pt(u.thinking)} · ${Ve(u.total_tokens)} tok · ${Ye(u.total_duration_ms)}`:"No runs yet"}</span>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h3>12 Core Model Standings</h3>
          <span class="muted">Latest batch per (model, thinking, agent, game) · Multi-seed mean ± ddof=1 std</span>
        </div>
        <div id="lb-table-host"></div>
      </section>

      ${y}
      ${x}

      <section id="lb-heatmap-host"></section>

      ${MM((s==null?void 0:s.suite_version)||d,(s==null?void 0:s.rules_version)||p)}
    </div>
  `;const T=o.querySelector("#lb-table-host"),E=o.querySelector("#lb-heatmap-host");if(Sa(T,n,g,{includeIncomplete:!1}),r.length>0){const B=o.querySelector("#lb-partial-table-host");B&&Sa(B,r,g,{includeIncomplete:!0,levelsHeader:"Levels Beaten"})}if(c.length>0||a.length>0){const B=o.querySelector("#lb-opt-in-table-host"),$=o.querySelector("#lb-opt-in-matrix-host"),F=new Map(t.games.map(tt=>[tt.id,tt])),Z=Array.from(new Set([...a,...c.flatMap(tt=>Object.keys(tt.games??{}))])),j=Z.length>0?Z.map(tt=>F.get(tt)??{id:tt,name:tt}):t.games;if(B){const tt=t.games.filter(ct=>Z.includes(ct.id));Sa(B,c,tt,{includeIncomplete:!1,levelsHeader:"Levels Beaten"})}$&&ou($,c,j,"Opt-In Per-Game OAE Breakdown (0–100)","Click any cell to inspect run details · Shows OAE score and levels beaten (x/3)")}ou(E,n,g,"Model × Core Game OAE Matrix (0–100)","Click any evaluated cell to inspect puzzle-by-puzzle results & launch 3D replay")}function yM(o){let t=!1,e=null;o.innerHTML='<div class="loading-box">Loading benchmark leaderboard...</div>';const s=()=>{t||!e||xM(o,e)};return yr().then(i=>{t||(e=i,s())}).catch(i=>{t||(i instanceof Zn?o.innerHTML=`
          <div class="empty-state">
            <div class="empty-title">No Static Leaderboard Export Found</div>
            <p class="empty-sub">Export leaderboard data with <code>python scripts/build_pages.py</code> to populate this site.</p>
          </div>
        `:o.innerHTML=`<div class="error-banner">${pt(i instanceof Error?i.message:String(i))}</div>`)}),{dispose:()=>{t=!0}}}function ru(o){return{slot:o,model:"",thinking:"none",llm_type:"",status:"idle",games:[],total_levels:0,completed_levels:0,passed_levels:0,weighted_score:0,max_weighted_score:0,model_input_tokens:0,model_cache_read_tokens:0,model_cache_creation_tokens:0,model_output_tokens:0,model_duration_ms:0,model_steps:0,current_level:null,last_finished_level:null}}class SM{constructor(t={}){v(this,"ws",null);v(this,"callbacks");v(this,"state",{schema_version:1,batch:null,slots:{},ranking:[]});v(this,"lastSeq",0);v(this,"status","disconnected");v(this,"closedByUser",!1);v(this,"reconnectTimer",null);v(this,"reconnectAttempt",0);this.callbacks=t}getState(){return this.state}getStatus(){return this.status}connect(){if(this.closedByUser=!1,this.clearReconnectTimer(),this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;const e=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;this.setStatus("connecting");try{const s=new WebSocket(e);this.ws=s,s.addEventListener("open",()=>{this.reconnectAttempt=0,this.setStatus("connected")}),s.addEventListener("message",i=>{if(typeof i.data=="string")try{const n=JSON.parse(i.data);this.handleEnvelope(n)}catch{}}),s.addEventListener("close",()=>{this.ws=null,this.setStatus("disconnected"),this.closedByUser||this.scheduleReconnect()}),s.addEventListener("error",()=>{this.setStatus("disconnected","WebSocket connection failed")})}catch{this.setStatus("disconnected","WebSocket unavailable"),this.closedByUser||this.scheduleReconnect()}}requestSync(){this.ws&&this.ws.readyState===WebSocket.OPEN?this.ws.send(JSON.stringify({type:"request_sync"})):this.connect()}disconnect(){this.closedByUser=!0,this.clearReconnectTimer(),this.ws&&(this.ws.close(),this.ws=null),this.setStatus("disconnected")}setStatus(t,e){var s,i;this.status=t,(i=(s=this.callbacks).onStatusChange)==null||i.call(s,t,e)}clearReconnectTimer(){this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null)}scheduleReconnect(){this.clearReconnectTimer();const t=Math.min(8e3,1e3*Math.pow(1.5,this.reconnectAttempt));this.reconnectAttempt+=1,this.reconnectTimer=window.setTimeout(()=>{this.closedByUser||this.connect()},t)}ingestEnvelope(t){this.handleEnvelope(t)}handleEnvelope(t){var e,s,i,n;if(t.type==="state_sync"){if(t.seq<this.lastSeq)return;const r=t.payload;this.lastSeq=t.seq,this.state={schema_version:r.schema_version??1,batch:r.batch??null,slots:r.slots??{},ranking:Array.isArray(r.ranking)?r.ranking:[]},(s=(e=this.callbacks).onStateChange)==null||s.call(e,this.state,"state_sync");return}typeof t.seq=="number"&&t.seq<=this.lastSeq&&this.lastSeq>0||(typeof t.seq=="number"&&(this.lastSeq=t.seq),this.applyEvent(t.type,t.payload??{}),(n=(i=this.callbacks).onStateChange)==null||n.call(i,this.state,t.type))}getOrCreateSlot(t){const e=String(t);return this.state.slots[e]||(this.state.slots[e]=ru(t)),this.state.slots[e]}applyEvent(t,e){var r,a,l,c,h,u;if(t==="batch_started"){this.state.batch={batch_id:String(e.batch_id??""),suite_type:String(e.suite_type??"official"),suite_id:String(e.suite_id??""),suite_version:String(e.suite_version??""),games:e.games??[],models:e.models??[],display_concurrency:Number(e.display_concurrency??1),resumed:!!e.resumed,total_levels:Number(e.total_levels??0),status:"running",interrupted:!1,common_level_keys:null,error:null},this.state.ranking=[];return}if(t==="batch_finished"){this.state.batch||(this.state.batch={batch_id:String(e.batch_id??""),suite_type:"official",suite_id:"",suite_version:"",games:[],models:[],display_concurrency:1,resumed:!1,total_levels:0,status:"complete",interrupted:!1,common_level_keys:null,error:null}),this.state.batch.status=String(e.status??"complete"),this.state.batch.interrupted=!!e.interrupted,this.state.batch.common_level_keys=e.common_level_keys??null,this.state.batch.error=e.error!==void 0&&e.error!==null?String(e.error):null,this.state.ranking=Array.isArray(e.ranking)?e.ranking:[];return}if(e.slot===void 0||e.slot===null)return;const s=Number(e.slot),i=this.getOrCreateSlot(s);if(t==="slot_assigned"){const d=ru(s);d.model=String(e.model??""),d.thinking=String(e.thinking??"none"),d.llm_type=String(e.llm_type??""),d.status="running",this.state.slots[String(s)]=d;return}if(t==="model_started"){i.model=String(e.model??i.model),i.thinking=String(e.thinking??i.thinking),i.llm_type=String(e.llm_type??i.llm_type),i.games=Array.isArray(e.games)?e.games:i.games,i.total_levels=Number(e.total_levels??i.total_levels),e.passed_count!==void 0&&e.passed_count!==null&&(i.passed_levels=Number(e.passed_count)),e.completed_count!==void 0&&e.completed_count!==null&&(i.completed_levels=Number(e.completed_count)),e.weighted_score!==void 0&&e.weighted_score!==null&&(i.weighted_score=Number(e.weighted_score)),e.max_weighted_score!==void 0&&e.max_weighted_score!==null&&(i.max_weighted_score=Number(e.max_weighted_score)),e.total_input_tokens!==void 0&&e.total_input_tokens!==null&&(i.model_input_tokens=Number(e.total_input_tokens)),e.cache_read_tokens!==void 0&&e.cache_read_tokens!==null&&(i.model_cache_read_tokens=Number(e.cache_read_tokens)),e.cache_creation_tokens!==void 0&&e.cache_creation_tokens!==null&&(i.model_cache_creation_tokens=Number(e.cache_creation_tokens)),e.total_output_tokens!==void 0&&e.total_output_tokens!==null&&(i.model_output_tokens=Number(e.total_output_tokens)),e.total_duration_ms!==void 0&&e.total_duration_ms!==null&&(i.model_duration_ms=Number(e.total_duration_ms)),e.total_steps!==void 0&&e.total_steps!==null&&(i.model_steps=Number(e.total_steps)),i.status="running";return}if(t==="level_started"){const d=Number(e.max_steps??0),p=Number(e.max_tool_calls??0),m=e.snapshot??null;i.model=String(e.model??i.model),i.thinking=String(e.thinking??i.thinking),i.current_level={run_id:String(e.run_id??""),attempt_id:String(e.attempt_id??""),game_id:String(e.game_id??""),level_id:String(e.level_id??""),tier:String(e.tier??""),puzzle_hash:String(e.puzzle_hash??""),level_index:Number(e.level_index??0),levels_total:Number(e.levels_total??0),max_steps:d,max_tool_calls:p,max_chances:Number(e.max_chances??1),max_duration_sec:Number(e.max_duration_sec??0),turn_idx:0,steps_in_chance:0,total_steps:0,tool_calls_used:0,chances_used:1,remaining_calls:p,remaining_steps:d,truncated_turns:0,input_tokens:0,output_tokens:0,turn_input_tokens:0,turn_output_tokens:0,query_preview:"",stream_text:"",last_action:"",last_feedback:"",actions:[],ascii:String(e.ascii??""),snapshot:m,recent_frames:m?[m]:[]},(a=(r=this.callbacks).onFramesQueued)==null||a.call(r,s,m?[m]:[],!0);return}const n=i.current_level;if(t==="turn_started"&&n){n.turn_idx=Number(e.turn_idx??n.turn_idx),n.chances_used=Number(e.chances_used??n.chances_used),n.steps_in_chance=Number(e.steps_in_chance??n.steps_in_chance),n.total_steps=Number(e.total_steps??n.total_steps),n.tool_calls_used=Number(e.tool_calls_used??n.tool_calls_used),n.remaining_calls=Number(e.remaining_calls??n.remaining_calls),n.remaining_steps=Number(e.remaining_steps??n.remaining_steps),n.query_preview=String(e.query_preview??""),n.stream_text="";return}if(t==="token_delta"&&n){const d=String(e.delta??"");d&&(n.stream_text=(n.stream_text+d).slice(-4e3));return}if(t==="token_counts"&&n){n.input_tokens=Number(e.input_tokens??n.input_tokens),n.output_tokens=Number(e.output_tokens??n.output_tokens),n.turn_input_tokens=Number(e.turn_input_tokens??n.turn_input_tokens),n.turn_output_tokens=Number(e.turn_output_tokens??n.turn_output_tokens);return}if(t==="turn_truncated"&&n){n.truncated_turns=Number(e.total_truncated_turns??n.truncated_turns);return}if(t==="frame_emitted"&&n){n.steps_in_chance=Number(e.steps_in_chance??n.steps_in_chance),n.total_steps=Number(e.total_steps??n.total_steps),n.tool_calls_used=Number(e.tool_calls_used??n.tool_calls_used),n.chances_used=Number(e.chances_used??n.chances_used);const d=String(e.action_label??e.tool_name??"");if(d){const m=e.valid===!1?"invalid":"ok";n.last_action=d,n.actions=[...n.actions,`${d} [${m}]`].slice(-5)}e.feedback_preview!==void 0&&(n.last_feedback=String(e.feedback_preview??"")),e.ascii!==void 0&&(n.ascii=String(e.ascii??"")),e.snapshot&&typeof e.snapshot=="object"&&(n.snapshot=e.snapshot);const p=Array.isArray(e.frames)?e.frames:n.snapshot?[n.snapshot]:[];p.length>0&&(n.recent_frames=[...n.recent_frames,...p].slice(-32),(c=(l=this.callbacks).onFramesQueued)==null||c.call(l,s,p));return}if(t==="turn_completed"&&n){e.action_label&&(n.last_action=String(e.action_label)),e.result_summary!==void 0&&(n.last_feedback=String(e.result_summary??"")),n.input_tokens=Number(e.total_input_tokens??n.input_tokens),n.output_tokens=Number(e.total_output_tokens??n.output_tokens),n.total_steps=Number(e.steps??n.total_steps),n.tool_calls_used=Number(e.tool_calls??n.tool_calls_used),n.chances_used=Number(e.chances_used??n.chances_used);return}if(t==="level_finished"){const d=!!e.passed;i.completed_levels+=1,d&&(i.passed_levels+=1),i.weighted_score+=Number(e.score??0);const p=Number(e.input_tokens??0),m=Number(e.cache_read_tokens??0),_=Number(e.cache_creation_tokens??0),g=Number(e.output_tokens??0),f=Number(e.duration_ms??0),y=Number(e.steps??0);i.model_input_tokens+=p,i.model_cache_read_tokens+=m,i.model_cache_creation_tokens+=_,i.model_output_tokens+=g,i.model_duration_ms+=f,i.model_steps+=y,n&&(n.input_tokens=0,n.output_tokens=0,n.turn_input_tokens=0,n.turn_output_tokens=0,n.truncated_turns=Number(e.truncated_turns??n.truncated_turns),e.snapshot&&typeof e.snapshot=="object"&&(n.snapshot=e.snapshot),(u=(h=this.callbacks).onFramesQueued)==null||u.call(h,s,n.snapshot?[n.snapshot]:[],!0)),i.last_finished_level={game_id:String(e.game_id??(n==null?void 0:n.game_id)??""),level_id:String(e.level_id??(n==null?void 0:n.level_id)??""),tier:String(e.tier??(n==null?void 0:n.tier)??""),puzzle_hash:String(e.puzzle_hash??(n==null?void 0:n.puzzle_hash)??""),passed:d,score:Number(e.score??0),terminal:String(e.terminal??""),steps:y,duration_ms:f,input_tokens:p,output_tokens:g};return}t==="model_finished"&&(i.status=String(e.status??"complete"),e.passed_count!==void 0&&(i.passed_levels=Number(e.passed_count)),e.completed_count!==void 0&&(i.completed_levels=Number(e.completed_count)),e.weighted_score!==void 0&&(i.weighted_score=Number(e.weighted_score)),e.max_weighted_score!==void 0&&(i.max_weighted_score=Number(e.max_weighted_score)),e.total_input_tokens!==void 0&&(i.model_input_tokens=Number(e.total_input_tokens)),e.cache_read_tokens!==void 0&&e.cache_read_tokens!==null&&(i.model_cache_read_tokens=Number(e.cache_read_tokens)),e.cache_creation_tokens!==void 0&&e.cache_creation_tokens!==null&&(i.model_cache_creation_tokens=Number(e.cache_creation_tokens)),e.total_output_tokens!==void 0&&(i.model_output_tokens=Number(e.total_output_tokens)),e.total_duration_ms!==void 0&&(i.model_duration_ms=Number(e.total_duration_ms)),e.total_steps!==void 0&&(i.model_steps=Number(e.total_steps)),i.current_level&&(i.current_level.input_tokens=0,i.current_level.output_tokens=0))}}function od(o){const t=document.createElement("section");return t.className="pane-card",t.dataset.paneId=o.paneId,t.innerHTML=`
    <header class="pane-header">
      <div class="pane-title-wrap">
        <div class="pane-model-row">
          <strong class="pane-model-name">${pt(o.model||"Waiting...")}</strong>
          ${si(o.agent,o.llmType)}
          ${Sr(o.thinking||"none")}
        </div>
        <div class="pane-subtitle">${pt(o.subtitle??"")}</div>
      </div>
      <div class="pane-header-badge"></div>
    </header>
    <div class="pane-stats-bar"></div>
    <div class="pane-viewport" data-pane-overlay="${pt(o.paneId)}">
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
  `,{rootEl:t,overlayEl:t.querySelector(".pane-viewport"),headerBadgeEl:t.querySelector(".pane-header-badge"),statsEl:t.querySelector(".pane-stats-bar"),statusOverlayEl:t.querySelector(".viewport-status-pill"),truthBoxEl:t.querySelector(".viewport-truth-card"),footerActionEl:t.querySelector(".pane-action-line"),footerStreamEl:t.querySelector(".pane-stream-box"),drawerEl:t.querySelector(".pane-drawer"),drawerBodyEl:t.querySelector(".pane-drawer-body")}}function rd(o,t){const e=t.inputTokens+t.outputTokens,s=t.truncatedTurns&&t.truncatedTurns>0?`<span class="stat-pill stat-warn">trunc ${t.truncatedTurns}</span>`:"";o.statsEl.innerHTML=`
    <span class="stat-pill"><strong>Steps</strong> ${pt(t.stepsLabel)}</span>
    <span class="stat-pill"><strong>Calls</strong> ${pt(t.callsLabel)}</span>
    <span class="stat-pill"><strong>Time</strong> ${pt(Ye(t.elapsedMs))}</span>
    <span class="stat-pill" title="Input ${Ve(t.inputTokens)} (Cache Read ${Ve(t.cacheReadTokens??0)}) + Output ${Ve(t.outputTokens)}">
      <strong>Tok</strong> ${pt(Ve(e))}
    </span>
    ${s}
  `}const au={type:"change"},zl={type:"start"},ad={type:"end"},Yo=new Pl,lu=new Zs,wM=Math.cos(70*np.DEG2RAD),Ce=new N,qe=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ea=1e-6;class bM extends Sf{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:on.ROTATE,MIDDLE:on.DOLLY,RIGHT:on.PAN},this.touches={ONE:en.ROTATE,TWO:en.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new ti,this._lastTargetPosition=new N,this._quat=new ti().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dr,this._sphericalDelta=new dr,this._scale=1,this._panOffset=new N,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new N,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=TM.bind(this),this._onPointerDown=EM.bind(this),this._onPointerUp=AM.bind(this),this._onContextMenu=LM.bind(this),this._onMouseWheel=PM.bind(this),this._onKeyDown=DM.bind(this),this._onTouchStart=GM.bind(this),this._onTouchMove=IM.bind(this),this._onMouseDown=RM.bind(this),this._onMouseMove=CM.bind(this),this._interceptControlDown=NM.bind(this),this._interceptControlUp=UM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(au),this.update(),this.state=pe.NONE}update(t=null){const e=this.object.position;Ce.copy(e).sub(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromVector3(Ce),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(s)&&isFinite(i)&&(s<-Math.PI?s+=qe:s>Math.PI&&(s-=qe),i<-Math.PI?i+=qe:i>Math.PI&&(i-=qe),s<=i?this._spherical.theta=Math.max(s,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+i)/2?Math.max(s,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),n=r!=this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ce.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),n=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),n=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Yo.origin.copy(this.object.position),Yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yo.direction))<wM?this.object.lookAt(this.target):(lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yo.intersectPlane(lu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),n=!0)}return this._scale=1,this._performCursorZoom=!1,n||this._lastPosition.distanceToSquared(this.object.position)>Ea||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ea||this._lastTargetPosition.distanceToSquared(this.target)>Ea?(this.dispatchEvent(au),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qe/60*this.autoRotateSpeed*t:qe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ce.setFromMatrixColumn(e,0),Ce.multiplyScalar(-t),this._panOffset.add(Ce)}_panUp(t,e){this.screenSpacePanning===!0?Ce.setFromMatrixColumn(e,1):(Ce.setFromMatrixColumn(e,0),Ce.crossVectors(this.object.up,Ce)),Ce.multiplyScalar(t),this._panOffset.add(Ce)}_pan(t,e){const s=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Ce.copy(i).sub(this.target);let n=Ce.length();n*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*n/s.clientHeight,this.object.matrix),this._panUp(2*e*n/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),i=t-s.left,n=e-s.top,r=s.width,a=s.height;this._mouse.x=i/r*2-1,this._mouse.y=-(n/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(s,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(s,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,n=Math.sqrt(s*s+i*i);this._dollyStart.set(0,n)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),i=.5*(t.pageX+s.x),n=.5*(t.pageY+s.y);this._rotateEnd.set(i,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(s,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,n=Math.sqrt(s*s+i*i);this._dollyEnd.set(0,n),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function EM(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function TM(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function AM(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ad),this.state=pe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function RM(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case on.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=pe.DOLLY;break;case on.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=pe.ROTATE}break;case on.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(zl)}function CM(o){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function PM(o){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(o.preventDefault(),this.dispatchEvent(zl),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(ad))}function DM(o){this.enabled!==!1&&this._handleKeyDown(o)}function GM(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case en.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=pe.TOUCH_ROTATE;break;case en.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case en.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=pe.TOUCH_DOLLY_PAN;break;case en.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(zl)}function IM(o){switch(this._trackPointer(o),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=pe.NONE}}function LM(o){this.enabled!==!1&&o.preventDefault()}function NM(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function UM(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ji={position:[0,6,10],target:[0,0,0],fov:45};function kM(o,t){for(let s=0;s<3;s++)if(Math.abs(o.position[s]-t.position[s])>.001||Math.abs(o.target[s]-t.target[s])>.001)return!0;return Math.abs((o.fov??45)-(t.fov??45))>.001||Math.abs((o.maxPolarAngle??Math.PI*.495)-(t.maxPolarAngle??Math.PI*.495))>.001}class ld{constructor(t,e){v(this,"containerEl");v(this,"canvas");v(this,"glRenderer",null);v(this,"panes",[]);v(this,"resizeObserver");v(this,"rafId",null);v(this,"lastTimeMs",0);v(this,"syncCamera",!1);v(this,"isPropagatingSync",!1);v(this,"onFrameTick");v(this,"webglError",!1);v(this,"tempSpherical",new dr);v(this,"tempOffset",new N);v(this,"handleWindowResize",()=>{this.syncRendererSize()});this.containerEl=t,this.onFrameTick=e,this.canvas=document.createElement("canvas"),this.canvas.className="scissor-webgl-canvas",this.canvas.setAttribute("aria-hidden","true"),this.containerEl.prepend(this.canvas);try{this.glRenderer=new ov({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.glRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.glRenderer.shadowMap.enabled=!0,this.glRenderer.shadowMap.type=pu,this.glRenderer.toneMapping=mu,this.glRenderer.toneMappingExposure=1.08,this.glRenderer.setClearColor(593693,1)}catch{this.webglError=!0,this.glRenderer=null,this.canvas.style.display="none"}this.resizeObserver=new ResizeObserver(()=>{this.syncRendererSize()}),this.resizeObserver.observe(this.containerEl),window.addEventListener("resize",this.handleWindowResize),this.syncRendererSize(),this.startLoop()}isWebGLAvailable(){return!this.webglError&&this.glRenderer!==null}setSyncCamera(t){this.syncCamera=t}getSyncCamera(){return this.syncCamera}setPanes(t){this.clearPanes();for(const e of t){const s=new Dp,i=new rs(45,1,.1,250);i.position.set(...Ji.position);const n=new bM(i,e.overlayEl);n.enableDamping=!0,n.dampingFactor=.08,n.minDistance=2,n.maxDistance=110,n.maxPolarAngle=Math.PI*.495,n.target.set(...Ji.target),n.update();const r={id:e.id,overlayEl:e.overlayEl,scene:s,camera:i,controls:n,rendererImpl:null,gameId:null,defaultPreset:{...Ji},baseDistance:new N(...Ji.position).distanceTo(new N(...Ji.target))};n.addEventListener("change",()=>{!this.syncCamera||this.isPropagatingSync||this.propagateCameraFrom(r)}),this.resizeObserver.observe(e.overlayEl),this.panes.push(r),e.initialSnapshot&&this.updatePaneSnapshot(e.id,e.initialSnapshot,0)}this.syncRendererSize()}getPane(t){return this.panes.find(e=>e.id===t)}updatePaneSnapshot(t,e,s=180){var n;const i=this.getPane(t);if(!(!i||!e)){if(i.gameId!==e.game_id||!i.rendererImpl){i.rendererImpl&&i.rendererImpl.dispose(),this.disposeSceneLights(i.scene),i.scene.clear();const r=av(e.game_id);r.init(i.scene,e),i.rendererImpl=r,i.gameId=e.game_id;const a=((n=r.getCameraPreset)==null?void 0:n.call(r,e))??Ji;this.applyCameraPreset(i,a)}else if(i.rendererImpl.getCameraPreset){const r=i.rendererImpl.getCameraPreset(e);kM(i.defaultPreset,r)&&(s<=0?this.applyCameraPreset(i,r):i.defaultPreset={position:[...r.position],target:[...r.target],fov:r.fov??45,maxPolarAngle:r.maxPolarAngle??Math.PI*.495})}i.rendererImpl.applySnapshot(e,s)}}resetCameras(){this.isPropagatingSync=!0;try{for(const t of this.panes)this.applyCameraPreset(t,t.defaultPreset)}finally{this.isPropagatingSync=!1}}applyCameraPreset(t,e){t.defaultPreset={position:[...e.position],target:[...e.target],fov:e.fov??45,maxPolarAngle:e.maxPolarAngle??Math.PI*.495},t.camera.fov=t.defaultPreset.fov??45,t.controls.maxPolarAngle=t.defaultPreset.maxPolarAngle??Math.PI*.495,t.camera.position.set(...e.position),t.controls.target.set(...e.target),t.baseDistance=Math.max(1,t.camera.position.distanceTo(t.controls.target)),t.camera.updateProjectionMatrix(),t.controls.update()}propagateCameraFrom(t){this.isPropagatingSync=!0;try{this.tempOffset.subVectors(t.camera.position,t.controls.target),this.tempSpherical.setFromVector3(this.tempOffset);const e=this.tempSpherical.radius/Math.max(1,t.baseDistance);for(const s of this.panes){if(s===t)continue;const i=new dr(Math.max(2,e*s.baseDistance),this.tempSpherical.phi,this.tempSpherical.theta);this.tempOffset.setFromSpherical(i),s.camera.position.copy(s.controls.target).add(this.tempOffset),s.camera.lookAt(s.controls.target),s.controls.update()}}finally{this.isPropagatingSync=!1}}syncRendererSize(){if(!this.glRenderer)return;const t=this.containerEl.getBoundingClientRect(),e=Math.max(1,Math.floor(t.width)),s=Math.max(1,Math.floor(t.height));this.glRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.glRenderer.setSize(e,s,!1)}startLoop(){this.lastTimeMs=performance.now();const t=e=>{const s=Math.min(.1,Math.max(0,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.onFrameTick&&this.onFrameTick(s),this.renderFrame(s),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}renderFrame(t){var s;if(!this.glRenderer)return;const e=this.canvas.getBoundingClientRect();if(!(e.width<=0||e.height<=0)){this.glRenderer.setScissorTest(!1),this.glRenderer.clear(!0,!0,!0),this.glRenderer.setScissorTest(!0);for(const i of this.panes){i.controls.update(),(s=i.rendererImpl)==null||s.update(t);const n=i.overlayEl.getBoundingClientRect();if(n.width<=1||n.height<=1||n.bottom<=e.top||n.top>=e.bottom||n.right<=e.left||n.left>=e.right)continue;const r=n.left-e.left,a=n.top-e.top,l=n.width,c=n.height,h=e.height-(a+c),u=l/c;Math.abs(i.camera.aspect-u)>1e-4&&(i.camera.aspect=u,i.camera.updateProjectionMatrix()),this.glRenderer.setViewport(r,h,l,c),this.glRenderer.setScissor(r,h,l,c),this.glRenderer.clearDepth(),this.glRenderer.render(i.scene,i.camera)}}}disposeSceneLights(t){t.traverse(e=>{var i,n,r,a;const s=e;s.shadow&&((n=(i=s.shadow.map)==null?void 0:i.dispose)==null||n.call(i),(a=(r=s.shadow).dispose)==null||a.call(r))})}clearPanes(){var t;for(const e of this.panes)this.resizeObserver.unobserve(e.overlayEl),e.controls.dispose(),(t=e.rendererImpl)==null||t.dispose(),this.disposeSceneLights(e.scene),e.scene.clear();this.panes=[]}dispose(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.clearPanes(),this.resizeObserver.disconnect(),window.removeEventListener("resize",this.handleWindowResize),this.glRenderer&&(this.glRenderer.dispose(),this.glRenderer=null),this.canvas.remove()}}function BM(o){var y,M,x;let t=!1,e=!1,s=!1,i="",n="";const r=new Map;o.innerHTML=`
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
  `;const a=o.querySelector("#live-ws-badge"),l=o.querySelector("#live-batch-meta"),c=o.querySelector("#live-podium-host"),h=o.querySelector("#live-stage"),u=o.querySelector("#live-grid"),d=new ld(h,T=>{for(const E of r.values())if(E.frameQueue.length!==0&&(E.drainCooldownMs-=T*1e3,E.drainCooldownMs<=0)){const b=E.frameQueue.shift(),A=Math.max(45,Math.min(180,320/Math.max(1,E.frameQueue.length+1)));E.drainCooldownMs=A,E.lastAppliedSnap=b,d.updatePaneSnapshot(`slot-${E.slotId}`,b,A*.85)}});if(!d.isWebGLAvailable()){const T=document.createElement("div");T.className="error-banner",T.textContent="WebGL context is unavailable; live text & token telemetry remain active.",h.prepend(T)}const p=(T,E)=>{t||(T==="connected"?(a.textContent="WS Connected",a.className="pill badge-pass"):T==="connecting"?(a.textContent="Connecting...",a.className="pill badge-warn"):(a.textContent=E?`Disconnected (${E})`:"Disconnected",a.className="pill badge-fail"))},m=T=>{var S;const E=T.batch;if(!E||E.status==="running"||s){c.innerHTML="";return}const A=E.status==="interrupted"||E.interrupted?E.common_level_keys!==null?`<div class="podium-notice is-warn">Interrupted (Ctrl+C): ranked fairly across <strong>${E.common_level_keys.length}</strong> common completed level(s).</div>`:`<div class="podium-notice is-warn">Interrupted (Ctrl+C): batch stopped before completion (${pt(E.batch_id)}).</div>`:E.status==="failed"?`<div class="podium-notice is-fail">Batch failed: ${pt(E.error||"Unknown error")}</div>`:`<div class="podium-notice is-pass">Evaluation batch complete (${pt(E.batch_id)}).</div>`,w=T.ranking.map(C=>`
        <div class="podium-card rank-${C.rank}">
          <div class="podium-top">
            ${Ol(C.rank)}
            <div class="model-cell">
              <strong>${pt(C.model)}</strong>
              ${si(C.agent,C.llm_type)}
              ${Sr(C.thinking)}
            </div>
          </div>
          <div class="podium-score">${C.weighted_score.toFixed(2)} <span>/ ${C.max_weighted_score.toFixed(2)} pts</span></div>
          <div class="podium-stats">
            <span>Pass ${C.passed_count}/${C.evaluated_count} (${Fl(C.pass_rate)})</span>
            <span>Tokens ${Ve(C.total_tokens)} (cr ${Ve(C.cache_read_tokens)})</span>
            <span>Time ${Ye(C.total_duration_ms)} · ${C.total_steps} steps</span>
          </div>
        </div>
      `).join("");c.innerHTML=`
      <section class="panel podium-panel">
        <div class="panel-head">
          <h3>Final Standings (#1 / #2 / #3)</h3>
          <button type="button" class="btn-ghost" id="live-dismiss-podium">Hide Podium</button>
        </div>
        ${A}
        <div class="podium-grid">${w||'<div class="muted">No completed results to rank.</div>'}</div>
      </section>
    `,(S=c.querySelector("#live-dismiss-podium"))==null||S.addEventListener("click",()=>{s=!0,c.innerHTML=""})},_=T=>{const E=T.map(b=>`${b.slot}:${b.model}:${b.thinking}:${b.llm_type??""}:${b.agent??""}`).join(",");if(E!==n){if(n=E,r.clear(),u.innerHTML="",T.length===0){d.setPanes([]),u.className="arena-grid cols-1",u.innerHTML='<div class="empty-state">Connected to <code>/ws</code>. Waiting for batch slots to be assigned...</div>';return}u.className=`arena-grid cols-${Math.min(3,T.length)}`;const b=T.map(A=>{var S,C;const w=od({paneId:`slot-${A.slot}`,model:A.model||`Slot ${A.slot}`,thinking:A.thinking||"none",agent:A.agent,llmType:A.llm_type,subtitle:A.current_level?`${A.current_level.game_id} · ${A.current_level.level_id}`:"Idle",showDrawer:!1});return u.appendChild(w.rootEl),r.set(A.slot,{slotId:A.slot,hud:w,lastAppliedSnap:((S=A.current_level)==null?void 0:S.snapshot)??null,lastLevelKey:A.current_level?`${A.current_level.run_id}:${A.current_level.attempt_id}:${A.current_level.level_id}`:"",frameQueue:[],drainCooldownMs:0}),{id:`slot-${A.slot}`,overlayEl:w.overlayEl,initialSnapshot:((C=A.current_level)==null?void 0:C.snapshot)??null}});d.setPanes(b)}for(const b of T){const A=r.get(b.slot);if(!A)continue;const{hud:w}=A,S=w.rootEl.querySelector(".pane-model-name");S&&S.textContent!==(b.model||`Slot ${b.slot}`)&&(S.textContent=b.model||`Slot ${b.slot}`);const C=w.rootEl.querySelector(".pane-subtitle"),G=b.current_level;C&&(C.textContent=G?`${G.game_id} · ${G.level_id} (${G.tier}) · Level ${G.level_index}/${G.levels_total}`:b.last_finished_level?`Last: ${b.last_finished_level.level_id} (${b.last_finished_level.terminal})`:"Waiting for puzzle...");const k=b.status==="complete"?"badge-pass":b.status==="interrupted"||b.status==="failed"?"badge-warn":"badge-neutral";w.headerBadgeEl.innerHTML=`
        <span class="pill ${k}">${pt(b.status)}</span>
        <span class="muted">${b.passed_levels}/${b.completed_levels} solved · ${b.weighted_score.toFixed(2)} pts</span>
      `;const O=b.model_input_tokens+((G==null?void 0:G.input_tokens)??0),H=b.model_output_tokens+((G==null?void 0:G.output_tokens)??0);if(rd(w,{stepsLabel:G?`${G.total_steps}/${G.max_steps}`:`${b.model_steps}`,callsLabel:G?`${G.tool_calls_used}/${G.max_tool_calls}`:"—",elapsedMs:b.model_duration_ms,inputTokens:O,cacheReadTokens:b.model_cache_read_tokens,outputTokens:H,truncatedTurns:(G==null?void 0:G.truncated_turns)??0}),G){const B=`${G.run_id}:${G.attempt_id}:${G.level_id}`,$=A.lastLevelKey!==B;A.lastLevelKey=B,G.snapshot&&A.frameQueue.length===0&&A.lastAppliedSnap!==G.snapshot&&(A.lastAppliedSnap=G.snapshot,d.updatePaneSnapshot(`slot-${b.slot}`,G.snapshot,$?0:140))}G?(w.footerActionEl.innerHTML=`
          <span class="action-chip">${pt(G.last_action||`turn ${G.turn_idx}`)}</span>
          <span class="feedback-line">${pt(G.last_feedback||"")}</span>
        `,G.stream_text?(w.footerStreamEl.classList.remove("hidden"),w.footerStreamEl.textContent=G.stream_text.slice(-900),w.footerStreamEl.scrollTop=w.footerStreamEl.scrollHeight):w.footerStreamEl.classList.add("hidden")):(w.footerActionEl.innerHTML='<span class="muted">Idle</span>',w.footerStreamEl.classList.add("hidden"))}},g=T=>{if(t)return;const E=T.batch;E?(E.status!==i&&(E.status==="running"&&(s=!1),i=E.status),l.textContent=`Batch ${E.batch_id} · ${E.suite_type} (${E.suite_version||E.suite_id}) · Games: ${E.games.join(", ")} · Status: ${E.status}`):l.textContent="Connected to /ws — awaiting batch_started event...";const b=Object.values(T.slots).sort((A,w)=>A.slot-w.slot);_(b),m(T)},f=new SM({onStatusChange:p,onStateChange:(T,E)=>{if(E==="state_sync")for(const b of r.values())b.frameQueue=[];g(T)},onFramesQueued:(T,E,b=!1)=>{const A=r.get(T);if(A){if(b){if(A.frameQueue=[],A.drainCooldownMs=0,E.length>0){const w=E[0];A.lastAppliedSnap=w,d.updatePaneSnapshot(`slot-${T}`,w,0)}return}E.length!==0&&(A.frameQueue.push(...E),A.frameQueue.length>48&&(A.frameQueue=A.frameQueue.slice(-48)))}}});return(y=o.querySelector("#live-sync-cam"))==null||y.addEventListener("change",T=>{e=T.target.checked,d.setSyncCamera(e)}),(M=o.querySelector("#live-reset-cam"))==null||M.addEventListener("click",()=>{d.resetCameras()}),(x=o.querySelector("#live-resync"))==null||x.addEventListener("click",()=>{f.requestSync()}),f.connect(),{dispose:()=>{t=!0,f.disconnect(),d.dispose()}}}const FM=[1,2,5,10,30];function OM(o,t,e){var a,l,c,h,u,d,p,m,_;const s=FM.map(g=>`<button type="button" class="btn-seg ${t.speed===g?"active":""}" data-speed="${g}">${g}x</button>`).join(""),i=t.hasHiddenTruth?`<label class="toggle-chip">
        <input type="checkbox" id="rc-reveal-truth" ${t.revealTruth?"checked":""} />
        <span>Reveal Truth</span>
      </label>`:`<label class="toggle-chip muted disabled" title="This game has no hidden secret state">
        <input type="checkbox" id="rc-reveal-truth" disabled />
        <span>Reveal Truth</span>
      </label>`,n=t.axisMode==="step"?Math.max(.01,t.maxCursor):Math.max(1,t.maxCursor),r=t.axisMode==="step"?"0.02":"10";o.innerHTML=`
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
          ${s}
        </div>

        <div class="toolbar-toggles">
          <label class="toggle-chip ${t.axisMode==="step"?"disabled":""}">
            <input type="checkbox" id="rc-compress" ${t.compressIdle?"checked":""} ${t.axisMode==="step"?"disabled":""} />
            <span>Compress Idle Think</span>
            ${t.idleSavedLabel?`<em class="saved-tag">${pt(t.idleSavedLabel)}</em>`:""}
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
          max="${n}"
          step="${r}"
          value="${Math.min(n,Math.max(0,t.cursor))}"
          aria-label="Replay timeline scrubber"
        />
        <span class="scrubber-readout" id="rc-readout">${pt(t.cursorLabel)}</span>
      </div>
    </div>
  `,(a=o.querySelector("#rc-play"))==null||a.addEventListener("click",()=>e.onTogglePlay()),(l=o.querySelector("#rc-restart"))==null||l.addEventListener("click",()=>e.onRestart()),(c=o.querySelector("#rc-prev"))==null||c.addEventListener("click",()=>e.onStepDelta(-1)),(h=o.querySelector("#rc-next"))==null||h.addEventListener("click",()=>e.onStepDelta(1)),(u=o.querySelector("#rc-reset-cam"))==null||u.addEventListener("click",()=>e.onResetCameras()),o.querySelectorAll("[data-axis]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.axis;e.onAxisModeChange(f)})}),o.querySelectorAll("[data-speed]").forEach(g=>{g.addEventListener("click",()=>{e.onSpeedChange(Number(g.dataset.speed??1))})}),(d=o.querySelector("#rc-compress"))==null||d.addEventListener("change",g=>{e.onToggleCompressIdle(g.target.checked)}),(p=o.querySelector("#rc-sync-cam"))==null||p.addEventListener("change",g=>{e.onToggleSyncCamera(g.target.checked)}),(m=o.querySelector("#rc-reveal-truth"))==null||m.addEventListener("change",g=>{const f=g.target;if(!t.hasHiddenTruth){f.checked=!1;return}e.onToggleRevealTruth(f.checked)}),(_=o.querySelector("#rc-scrubber"))==null||_.addEventListener("input",g=>{const f=Number(g.target.value);e.onScrub(f)})}function cu(o,t){return t?o.filter(e=>e.puzzle_hash===t):[]}function zM(o){const t=[...o].sort((r,a)=>{if(r.passed!==a.passed)return r.passed?-1:1;if(r.duration_ms!==a.duration_ms)return r.duration_ms-a.duration_ms;const l=r.steps??0,c=a.steps??0;if(l!==c)return l-c;const h=(r.input_tokens??0)+(r.output_tokens??0),u=(a.input_tokens??0)+(a.output_tokens??0);return h!==u?h-u:r.attempt_id.localeCompare(a.attempt_id)}),e={};let s=0,i=null,n=null;return t.forEach((r,a)=>{const l=i===r.passed&&n===r.duration_ms?s:a+1;s=l,i=r.passed,n=r.duration_ms,e[r.attempt_id]={attempt_id:r.attempt_id,rank:l,label:`#${l}`,passed:r.passed,duration_ms:r.duration_ms}}),e}function HM(o){if(o.length===0)return[];const t=[...o].sort((s,i)=>s.start-i.start||s.end-i.end),e=[{...t[0]}];for(let s=1;s<t.length;s++){const i=t[s],n=e[e.length-1];i.start<=n.end+1e-6?n.end=Math.max(n.end,i.end):e.push({...i})}return e}function VM(o,t){for(const e of t)if(o>=e.start&&o<=e.end)return!0;return!1}function WM(o,t=800,e){const s=[],i=[],n=new Set([0]);o.forEach((g,f)=>{let y=0;for(const A of g)y=Math.max(y,A.t_start_ms,A.t_llm_end_ms,A.t_end_ms);const M=(e==null?void 0:e[f])??0,x=Math.max(0,y,M);s.push(x),n.add(x);const T=[];let E=0;const b=[...g].sort((A,w)=>A.t_start_ms-w.t_start_ms);for(const A of b){const w=Math.max(0,Math.min(x,A.t_start_ms)),S=Math.max(w,Math.min(x,A.t_llm_end_ms)),C=Math.max(S,Math.min(x,A.t_end_ms));w>E+1e-6&&T.push({start:E,end:w}),S>w+1e-6&&T.push({start:w,end:S}),n.add(w),n.add(S),n.add(C),E=Math.max(E,C)}x>E+1e-6&&T.push({start:E,end:x}),i.push(HM(T))});const r=s.reduce((g,f)=>Math.max(g,f),0);if(r<=0)return{segments:[],totalRawMs:0,totalCompressedMs:0,idleSavedMs:0,toCompressedMs:g=>Math.max(0,g),toRawMs:g=>Math.max(0,g)};const a=Array.from(n).filter(g=>Number.isFinite(g)&&g>=0&&g<=r).sort((g,f)=>g-f),l=[];for(const g of a)(l.length===0||g-l[l.length-1]>1e-6)&&l.push(g);l[l.length-1]<r-1e-6&&l.push(r);const c=[];for(let g=0;g<l.length-1;g++){const f=l[g],y=l[g+1];if(y-f<=1e-6)continue;const M=(f+y)/2;let x=0,T=!0;for(let A=0;A<s.length;A++)if(s[A]>=y-1e-6&&(x+=1,!VM(M,i[A]))){T=!1;break}const E=x>0&&T,b=c[c.length-1];b&&b.isCompressedIdle===E?b.rawEndMs=y:c.push({rawStartMs:f,rawEndMs:y,isCompressedIdle:E})}const h=[];let u=0;for(const g of c){const f=g.rawEndMs-g.rawStartMs;let y=f;if(g.isCompressedIdle){const M=t<=0?Math.min(f,1):Math.min(f,t);y=Math.max(Math.min(f,.5),M)}h.push({rawStartMs:g.rawStartMs,rawEndMs:g.rawEndMs,compressedStartMs:u,compressedEndMs:u+y,isCompressedIdle:g.isCompressedIdle}),u+=y}const d=u,p=Math.max(0,r-d);return{segments:h,totalRawMs:r,totalCompressedMs:d,idleSavedMs:p,toCompressedMs:g=>{if(g<=0||h.length===0)return 0;if(g>=r)return d;for(const f of h)if(g<=f.rawEndMs+1e-9){const y=f.rawEndMs-f.rawStartMs,M=y>0?Math.max(0,Math.min(1,(g-f.rawStartMs)/y)):0;return f.compressedStartMs+M*(f.compressedEndMs-f.compressedStartMs)}return d},toRawMs:g=>{if(g<=0||h.length===0)return 0;if(g>=d)return r;for(const f of h)if(g<=f.compressedEndMs+1e-9){const y=f.compressedEndMs-f.compressedStartMs,M=y>0?Math.max(0,Math.min(1,(g-f.compressedStartMs)/y)):0;return f.rawStartMs+M*(f.rawEndMs-f.rawStartMs)}return r}}}function $M(o){let t=1/0,e=-1,s=!1;for(const i of o)for(const n of i)s=!0,t=Math.min(t,n.turn_idx),e=Math.max(e,n.turn_idx);return s?{minTurnIdx:Math.min(0,t),maxStepCursor:e+1}:{minTurnIdx:0,maxStepCursor:0}}function cn(o,t){return o.frames.length>0?o.frames[o.frames.length-1]:t}function XM(o,t,e,s){if(o.length===0)return{snapshot:s>0?e:t,prevSnapshot:t,turn:null,turnIdx:0,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:s>0};const i=[...o].sort((g,f)=>g.turn_idx-f.turn_idx),n=i[0].turn_idx,r=i[i.length-1].turn_idx;if(s<n)return{snapshot:t,prevSnapshot:t,turn:null,turnIdx:Math.floor(s),subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1};if(s>=r+1){const g=i[i.length-1];let f=t;for(let y=0;y<i.length-1;y++)f=cn(i[y],f);return{snapshot:e,prevSnapshot:g.frames.length>0?cn(g,f):f,turn:g,turnIdx:r,subFrameIndex:Math.max(0,g.frames.length-1),subFrameCount:g.frames.length,localProgress:1,finished:!0}}const a=Math.floor(s),l=Math.max(0,Math.min(.999999,s-a));let c=t,h=null;for(const g of i){if(g.turn_idx===a){h=g;break}g.turn_idx<a&&(c=cn(g,c))}if(!h){const g=i.filter(f=>f.turn_idx<a).pop()??null;return{snapshot:c,prevSnapshot:c,turn:g,turnIdx:a,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1}}const u=h.frames;if(u.length===0)return{snapshot:c,prevSnapshot:c,turn:h,turnIdx:a,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1};const d=l*u.length,p=Math.min(u.length-1,Math.floor(d)),m=Math.max(0,Math.min(1,d-p)),_=p===0?c:u[p-1];return{snapshot:u[p],prevSnapshot:_,turn:h,turnIdx:a,subFrameIndex:p,subFrameCount:u.length,localProgress:m,finished:!1}}function qM(o,t,e,s,i){const n=[...o].sort((h,u)=>h.turn_idx-u.turn_idx),r=n.reduce((h,u)=>Math.max(h,u.t_end_ms,u.t_llm_end_ms,u.t_start_ms),0),a=Math.max(r,i??0);if(n.length===0){const h=s>=a&&a>0;return{snapshot:h?e:t,prevSnapshot:t,turn:null,turnIdx:0,isThinking:!h,localProgress:1,finished:h}}if(s>=a){const h=n[n.length-1];return{snapshot:e,prevSnapshot:cn(h,t),turn:h,turnIdx:h.turn_idx,isThinking:!1,localProgress:1,finished:!0}}let l=t;for(let h=0;h<n.length;h++){const u=n[h],d=n[h+1];if(s<u.t_llm_end_ms)return{snapshot:l,prevSnapshot:l,turn:u,turnIdx:u.turn_idx,isThinking:s>=u.t_start_ms,localProgress:1,finished:!1};const p=u.frames,m=Math.max(0,u.t_end_ms-u.t_llm_end_ms),_=d?d.t_llm_end_ms:a,g=p.length>0?Math.max(m,Math.min(800,p.length*140)):m,f=Math.max(u.t_end_ms,Math.min(_,u.t_llm_end_ms+g));if(s<f||!d){if(p.length===0)return{snapshot:l,prevSnapshot:l,turn:u,turnIdx:u.turn_idx,isThinking:!1,localProgress:1,finished:!1};const y=Math.max(1,f-u.t_llm_end_ms),x=Math.max(0,Math.min(.999999,(s-u.t_llm_end_ms)/y))*p.length,T=Math.min(p.length-1,Math.floor(x)),E=Math.max(0,Math.min(1,x-T)),b=T===0?l:p[T-1];return{snapshot:p[T],prevSnapshot:b,turn:u,turnIdx:u.turn_idx,isThinking:!1,localProgress:E,finished:!1}}l=cn(u,l)}const c=n[n.length-1];return{snapshot:e,prevSnapshot:cn(c,t),turn:c,turnIdx:c.turn_idx,isThinking:!1,localProgress:1,finished:!0}}const hu={solved:"#10b981",out_of_steps:"#f59e0b",out_of_calls:"#fb923c",out_of_chances:"#f97316",deadlock:"#f43f5e",failed_final_attempt:"#ef4444",out_of_time:"#eab308",context_overflow:"#a855f7",empty_response_limit:"#94a3b8",api_error:"#dc2626",interrupted:"#64748b"};function cd(o){const t=new Map;return o.forEach((e,s)=>{t.set(`${e.run_id}\0${e.level_id}`,s)}),o.filter((e,s)=>t.get(`${e.run_id}\0${e.level_id}`)===s)}function YM(o,t){const e=new Map;for(const s of o)s.run_id===t&&e.set(s.level_id,s);return Array.from(e.values()).sort((s,i)=>{const n=typeof s.level_index=="number",r=typeof i.level_index=="number";return n&&r&&s.level_index!==i.level_index?s.level_index-i.level_index:n!==r?n?-1:1:s.level_id.localeCompare(i.level_id)})}function ZM(o,t,e,s={}){const i=t.runs.find(M=>M.run_id===e);if(!i)return o.innerHTML=`
      <div class="empty-state">
        <div class="empty-title">Run not found: ${pt(e)}</div>
        <a class="btn-ghost" href="#/">Back to Leaderboard</a>
      </div>
    `,!1;const n=s.statusFilter??"all",r=YM(t.attempts_index,e),a=new Map;for(const M of cd(t.attempts_index))M.replay_url&&M.puzzle_hash&&a.set(M.puzzle_hash,(a.get(M.puzzle_hash)??0)+1);const l=new Map;for(const M of r)l.set(M.terminal,(l.get(M.terminal)??0)+1);const c=Math.max(1,r.length),h=Array.from(l.entries()).sort((M,x)=>x[1]-M[1]).map(([M,x])=>{const T=x/c*100,E=hu[M]??"#64748b";return`<div class="term-slice" style="width:${T.toFixed(2)}%;background:${E}" title="${pt(M)}: ${x}"></div>`}).join(""),u=Array.from(l.entries()).sort((M,x)=>x[1]-M[1]).map(([M,x])=>`<span class="term-legend-item"><i style="background:${hu[M]??"#64748b"}"></i>${pt(M)} <strong>${x}</strong></span>`).join(""),d=r.filter(M=>!(n==="passed"&&!M.passed||n==="failed"&&M.passed)),p=d.length>0?`<div class="level-grid">${d.map(M=>{var H;const x=M.input_tokens+M.output_tokens,T=a.get(M.puzzle_hash)??0,E=`<span class="stat-pill">Δ ${M.score.toFixed(2)} pts</span>`,b=typeof M.oae_efficiency=="number"?`<span class="stat-pill">eff ${M.oae_efficiency.toFixed(2)}</span>`:"",A=typeof M.ref_steps=="number"?`<span class="stat-pill">S_opt ${M.ref_steps}</span>`:"",w=typeof M.reflection_calls=="number"?`<span class="stat-pill">${M.reflection_calls} refl</span>`:"",S=typeof M.reset_count=="number"?`<span class="stat-pill">${M.reset_count} reset</span>`:"",C=typeof M.level_index=="number"?`<span class="pill badge-neutral">L${M.level_index}</span> `:"",G=typeof((H=M.extra_metrics)==null?void 0:H.cost)=="number"?`<span class="stat-pill">Cost ${Number(M.extra_metrics.cost).toFixed(0)}</span>`:"",k=M.truncated_turns>0?`<span class="stat-pill stat-warn">trunc ${M.truncated_turns}</span>`:"",O=M.replay_url?`<div class="level-actions">
                  <a class="btn-xs btn-primary" href="#/replay?hash=${encodeURIComponent(M.puzzle_hash)}&attempts=${encodeURIComponent(M.attempt_id)}">3D Replay</a>
                  ${T>1?`<a class="btn-xs btn-ghost" href="#/replay?hash=${encodeURIComponent(M.puzzle_hash)}">Compare (${T})</a>`:""}
                </div>`:'<span class="muted">No replay file</span>';return`
              <article class="level-card ${M.passed?"is-pass":"is-fail"}">
                <div class="level-card-top">
                  <div>
                    ${C}<strong class="level-id">${pt(M.level_id)}</strong>
                    <div class="hash-chip" title="Puzzle Hash: ${pt(M.puzzle_hash)}">#${pt(M.puzzle_hash.slice(0,8))}</div>
                  </div>
                  ${yl(M.terminal,M.passed)}
                </div>
                <div class="level-metrics">
                  ${E}
                  ${b}
                  <span class="stat-pill">${M.steps} steps</span>
                  ${A}
                  ${w}
                  ${S}
                  <span class="stat-pill">${Ye(M.duration_ms)}</span>
                  <span class="stat-pill">${Ve(x)} tok</span>
                  ${G}
                  ${k}
                </div>
                ${O}
              </article>
            `}).join("")}</div>`:"",m=i.total_count>0?i.passed_count/i.total_count:0,_=i.oae_score??i.weighted_score,g=typeof i.seed=="number"?`<span class="pill badge-neutral">seed ${i.seed}</span>`:"",f=i.stop_reason?`<span class="pill badge-neutral">${pt(i.stop_reason)}</span>`:"",y=typeof i.reflection_calls=="number"?` · ${i.reflection_calls} refl`:"";return o.innerHTML=`
    <div class="page-stack">
      <div class="breadcrumb-row">
        <a class="btn-ghost" href="#/">← Back to Leaderboard</a>
        <span class="muted">Batch: ${pt(i.batch_id)} · Run: ${pt(i.run_id)}</span>
      </div>

      <section class="hero-strip">
        <div>
          <div class="model-cell">
            <h1>${pt(i.model)}</h1>
            ${si(i.agent,i.llm_type)}
            ${Sr(i.thinking)}
            <span class="pill badge-neutral">${pt(i.game_id)}</span>
            ${g}
            ${f}
            <span class="pill ${i.is_complete?"badge-pass":"badge-warn"}">${i.is_complete?"Complete":pt(i.status)}</span>
          </div>
          <p class="hero-sub">
            Agent: <code>${pt(Ss(i.llm_type,i.agent))}</code>${i.llm_type?` (<code>${pt(i.llm_type)}</code>)`:""} ·
            Suite: <code>${pt(i.suite_type)}</code> (${pt(i.suite_version||i.suite_id)}) ·
            Rules <code>${pt(i.rules_version)}</code> ·
            Game hash <code>${pt(i.game_file_hash.slice(0,12))}</code>
          </p>
        </div>
        <div class="run-score-hero">
          <div class="big-score">${_.toFixed(2)} <span>/ 100.00</span></div>
          <div class="muted">${i.passed_count}/${i.total_count} passed (${Fl(m)})${y} · ${Ye(i.total_duration_ms)} · ${Ve(i.total_tokens)} tok</div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h3>Terminal Reason Distribution</h3>
          <span class="muted">${r.length} recorded puzzle attempt(s)</span>
        </div>
        <div class="term-bar">${h}</div>
        <div class="term-legend">${u}</div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h3>Episode Levels (L1 → L3)</h3>
          <div class="filter-bar">
            <select id="rd-status" class="select-input">
              <option value="all" ${n==="all"?"selected":""}>All Outcomes</option>
              <option value="passed" ${n==="passed"?"selected":""}>Passed Only</option>
              <option value="failed" ${n==="failed"?"selected":""}>Failed Only</option>
            </select>
          </div>
        </div>
        ${p||'<div class="empty-state">No puzzle attempts match the active filters.</div>'}
      </section>
    </div>
  `,!0}function jM(o,t){let e=!1,s="all";return o.innerHTML=`<div class="loading-box">Loading run ${pt(t)}...</div>`,yr().then(i=>{if(e)return;const n=()=>{var a;e||!ZM(o,i,t,{statusFilter:s})||(a=o.querySelector("#rd-status"))==null||a.addEventListener("change",l=>{s=l.target.value,n()})};n()}).catch(i=>{e||(o.innerHTML=`<div class="error-banner">${pt(i instanceof Error?i.message:String(i))}</div>`)}),{dispose:()=>{e=!0}}}function KM(o,t,e){const s=o.reflections;if(!Array.isArray(s)||s.length===0)return"";const i=s.find(l=>l.call_idx===t)??null,n=e?`${pt(e)} · ${s.length} call(s)`:`${pt(o.model)} · ${pt(o.level_id)} · ${s.length} call(s)`,r=s.map(l=>{const h=l.call_idx===t?"reflection-item is-active":"reflection-item",u=[];for(const m of l.deleted_rules)u.push(`<span class="rule-delta is-delete">- #${pt(m)}</span>`);for(const m of l.added_rules)u.push(`<span class="rule-delta is-add">+ ${pt(m)}</span>`);const d=l.plan_actions.length>0?`<div class="reflection-meta-row"><strong>Plan (${l.plan_actions.length}):</strong> <code>${pt(l.plan_actions.map(m=>m.action).join(", "))}</code></div>`:"",p=l.notices.length>0?`<div class="reflection-notices">${l.notices.map(m=>`<span class="pill badge-warn">${pt(m)}</span>`).join(" ")}</div>`:"";return`
        <article class="${h}" data-call-idx="${pt(l.call_idx)}">
          <header class="reflection-item-head">
            <strong>Call #${pt(l.call_idx)}</strong>
            <span class="muted">${l.steps_executed} step(s) · ${Ye(l.duration_ms)} · ${Ve(l.input_tokens+l.output_tokens)} tok</span>
          </header>
          ${l.meta?`<pre class="reflection-meta-text">${pt(l.meta)}</pre>`:""}
          ${u.length>0?`<div class="rule-deltas">${u.join("")}</div>`:""}
          ${d}
          ${p}
        </article>
      `}).join(""),a=i?i.rules_after.length>0?`<ul class="rule-book-list">${i.rules_after.map(l=>`
              <li class="rule-book-item">
                <span class="rule-id">#${pt(l.id)}</span>
                <span class="rule-text">${pt(l.text)}</span>
                ${l.carried?'<span class="pill badge-neutral">[carried]</span>':""}
              </li>
            `).join("")}</ul>`:`<p class="muted">Rule book is empty after Call #${pt(i.call_idx)}.</p>`:'<p class="muted">Advance to Turn 1 to inspect the active Rule Book snapshot.</p>';return`
    <div class="reflection-pane-card" data-attempt-id="${pt(o.attempt_id)}">
      <div class="panel-head">
        <h3>Reflection &amp; Rule Book</h3>
        <span class="muted">${n}</span>
      </div>
      <div class="reflection-layout">
        <div class="reflection-timeline">${r}</div>
        <aside class="rule-book-panel">
          <h4>${i?`Rule Book after Call #${pt(i.call_idx)} (${i.rules_after.length})`:"Rule Book Snapshot"}</h4>
          ${a}
        </aside>
      </div>
    </div>
  `}const JM=new Set(["atoms","ray_paths","secret_code","secret","mines","mine_coords","mine_positions"]);function QM(o,t,e){if(!e){const s=new Set(JM);if(t)for(const r of Object.keys(t))s.add(r);let i=!1;const n={};for(const[r,a]of Object.entries(o.state))s.has(r)?i=!0:n[r]=a;return i?{...o,state:n}:o}if(!t)return o;if(o.game_id==="blackbox"){const s={...o.state};return Array.isArray(t.atoms)&&(s.atoms=t.atoms),Array.isArray(t.ray_paths)&&(s.ray_paths=t.ray_paths),{...o,state:s}}if(o.game_id==="guess"){const s={...o.state};return Array.isArray(t.secret_code)&&(s.secret_code=t.secret_code),{...o,state:s}}return{...o,state:{...o.state,...t}}}function tx(){const o=window.location.hash||"",t=o.indexOf("?");if(t<0)return{hash:"",attemptIds:[]};const e=new URLSearchParams(o.slice(t+1)),s=e.get("hash")??"",n=(e.get("attempts")??"").split(",").map(r=>r.trim()).filter(Boolean);return{hash:s,attemptIds:n}}function ex(o,t,e,s){if(e)return{input:s.input_tokens,cacheRead:s.cache_read_tokens,output:s.output_tokens,truncated:s.truncated_turns};let i=0,n=0,r=0,a=0;for(const l of o)l.turn_idx<=t&&(i+=l.input_tokens,n+=l.cache_read_tokens,r+=l.output_tokens,a+=l.truncated_before_turn);return{input:i,cacheRead:n,output:r,truncated:a}}function sx(o){let t=!1,e=null,s=null,i="all",n="all",r="",a=[],l="time",c=5,h=!0,u=!1,d=!1,p=!1,m=0,_=[],g=null,f={},y={minTurnIdx:0,maxStepCursor:0},M=null,x=null,T=null,E=null,b="";o.innerHTML='<div class="loading-box">Loading replay index...</div>';const A=()=>l==="step"?Math.max(.01,y.maxStepCursor):h&&g?Math.max(1,g.totalCompressedMs):Math.max(1,(g==null?void 0:g.totalRawMs)??1),w=()=>{if(_.length===0)return"—";if(l==="step")return`Turn ${Math.floor(m)} / ${Math.max(0,Math.ceil(y.maxStepCursor)-1)}`;const F=h&&g?g.toRawMs(m):m,Z=(g==null?void 0:g.totalRawMs)??0;return`${Ye(F)} / ${Ye(Z)}`},S=()=>{if(!M||t)return;const F=_.some(j=>j.replay.secret_truth!==null),Z=l==="time"&&h&&g&&g.idleSavedMs>500?`-${Ye(g.idleSavedMs)} idle`:"";OM(M,{playing:p,axisMode:l,speed:c,compressIdle:h,syncCamera:u,revealTruth:d,hasHiddenTruth:F,cursor:m,maxCursor:A(),cursorLabel:w(),idleSavedLabel:Z},{onTogglePlay:()=>{m>=A()-1e-4&&(m=l==="step"?y.minTurnIdx:0),p=!p,S()},onRestart:()=>{p=!1,m=l==="step"?y.minTurnIdx:0,G(!0),S()},onStepDelta:j=>{if(p=!1,l==="step")m=Math.max(y.minTurnIdx,Math.min(y.maxStepCursor,Math.floor(m)+j));else{const tt=h&&g?g.toRawMs(m):m,ct=Math.max(0,Math.min((g==null?void 0:g.totalRawMs)??0,tt+j*1e3));m=h&&g?g.toCompressedMs(ct):ct}G(!1),S()},onScrub:j=>{p=!1,m=j,G(!1),C()},onAxisModeChange:j=>{j!==l&&(p=!1,l=j,m=l==="step"?y.minTurnIdx:0,G(!0),S())},onSpeedChange:j=>{c=j,S()},onToggleCompressIdle:j=>{const tt=h&&g?g.toRawMs(m):m;h=j,m=h&&g?g.toCompressedMs(tt):tt,G(!1),S()},onToggleSyncCamera:j=>{u=j,e==null||e.setSyncCamera(j),S()},onToggleRevealTruth:j=>{d=j,G(!1),S()},onResetCameras:()=>{e==null||e.resetCameras()}})},C=()=>{if(!M)return;const F=M.querySelector("#rc-scrubber"),Z=M.querySelector("#rc-readout");F&&(F.value=String(Math.min(A(),Math.max(0,m)))),Z&&(Z.textContent=w())},G=F=>{var j;if(_.length===0)return;const Z=l==="time"?h&&g?g.toRawMs(m):m:0;for(const tt of _){const{replay:ct,attempt:Lt,hud:K}=tt,at=f[Lt.attempt_id];let Mt,dt=0,Ct=0,At=!1,Ot=!1,it=null;if(l==="step"){const rt=XM(ct.turns,ct.initial_snapshot,ct.final_snapshot,m);Mt=rt.snapshot,dt=rt.turnIdx,Ct=rt.subFrameIndex,At=rt.finished,it=rt.turn}else{const rt=qM(ct.turns,ct.initial_snapshot,ct.final_snapshot,Z,ct.duration_ms);Mt=rt.snapshot,dt=rt.turnIdx,At=rt.finished,Ot=rt.isThinking,it=rt.turn}const J=`${dt}|${Ct}|${At}|${Ot}|${d}|${((j=Mt.anim_hint)==null?void 0:j.type)??""}|${JSON.stringify(Mt.meta??{})}`;if(J!==tt.lastRenderKey||Mt!==tt.lastAppliedSnap){if(tt.lastRenderKey=J,tt.lastTurnIdx=dt,Mt!==tt.lastAppliedSnap||d!==tt.lastAppliedRevealTruth){const vt=Mt===tt.lastAppliedSnap;tt.lastAppliedSnap=Mt,tt.lastAppliedRevealTruth=d;const zt=F||vt?0:Math.max(60,Math.round(280/Math.max(1,c*.4))),St=QM(Mt,ct.secret_truth,d);e==null||e.updatePaneSnapshot(Lt.attempt_id,St,zt)}const rt=at?`${Ol(at.rank)} <span class="muted">(${Ye(at.duration_ms)})</span>`:"";K.headerBadgeEl.innerHTML=`${rt} ${At?yl(ct.terminal,ct.passed):""}`;const L=l==="step"?At?ct.duration_ms:(it==null?void 0:it.t_end_ms)??0:Math.min(ct.duration_ms,Z),It=ex(ct.turns,dt,At,ct),ut=Mt.meta??{},Rt=typeof ut.total_steps=="number"?ut.total_steps:typeof ut.moves_used=="number"?ut.moves_used:At?ct.steps:0;if(rd(K,{stepsLabel:`${Rt}${At?` / ${ct.steps}`:""}`,callsLabel:At?`${ct.tool_calls}`:`turn ${dt}`,elapsedMs:L,inputTokens:It.input,cacheReadTokens:It.cacheRead,outputTokens:It.output,truncatedTurns:It.truncated}),At?(K.statusOverlayEl.textContent=ct.passed?`SOLVED · ${Ye(ct.duration_ms)}`:`${ct.terminal.toUpperCase()} · ${Ye(ct.duration_ms)}`,K.statusOverlayEl.className=`viewport-status-pill ${ct.passed?"is-pass":"is-fail"}`):Ot?(K.statusOverlayEl.textContent=`Turn ${dt} · Thinking...`,K.statusOverlayEl.className="viewport-status-pill is-thinking"):K.statusOverlayEl.className="viewport-status-pill hidden",d&&ct.secret_truth!==null?(K.truthBoxEl.innerHTML=`<strong>Secret Truth</strong><pre>${pt(JSON.stringify(ct.secret_truth,null,2))}</pre>`,K.truthBoxEl.classList.remove("hidden")):K.truthBoxEl.classList.add("hidden"),it){K.footerActionEl.innerHTML=`
            <span class="action-chip">${pt(it.action_label||"turn")}</span>
            <span class="feedback-line">${pt(it.result_summary||"")}</span>
          `;const vt=it.tool_calls.map(zt=>`${zt.name}(${JSON.stringify(zt.input)}) -> ${zt.result}`).join(`
`);K.drawerBodyEl.innerHTML=`
            ${it.reasoning_excerpt?`<div class="excerpt-block"><strong>Reasoning Excerpt</strong><pre>${pt(it.reasoning_excerpt)}</pre></div>`:""}
            ${it.assistant_text_excerpt?`<div class="excerpt-block"><strong>Response Excerpt</strong><pre>${pt(it.assistant_text_excerpt)}</pre></div>`:""}
            ${vt?`<div class="excerpt-block"><strong>Tool Calls</strong><pre>${pt(vt)}</pre></div>`:""}
          `}else K.footerActionEl.innerHTML='<span class="muted">Initial board state</span>',K.drawerBodyEl.innerHTML='<span class="muted">Select or advance to a turn to inspect excerpts.</span>'}}if(E){const tt=_.filter(ct=>Array.isArray(ct.replay.reflections)&&ct.replay.reflections.length>0);if(tt.length===0)b!==""&&(b="",E.innerHTML="",E.classList.add("hidden"));else{const ct=tt.map(Lt=>`${Lt.attempt.attempt_id}:${Lt.lastTurnIdx}`).join("|");ct!==b&&(b=ct,E.innerHTML=tt.map(Lt=>{const K=O(Lt.attempt),at=`${Lt.attempt.model} [${K.agent??"PGB"}] (${Lt.attempt.thinking}) · ${Lt.attempt.level_id}`;return KM(Lt.replay,Lt.lastTurnIdx,at)}).join(""),E.classList.remove("hidden"))}}};let k=0;const O=F=>{if(F.agent||F.llm_type)return{agent:F.agent,llmType:F.llm_type};const Z=s==null?void 0:s.runs.find(j=>j.run_id===F.run_id);return{agent:Z==null?void 0:Z.agent,llmType:Z==null?void 0:Z.llm_type}},H=async()=>{if(!s||!T||!x)return;const F=++k,Z=cu(s.attempts_index,r).filter(tt=>!!tt.replay_url),j=a.map(tt=>Z.find(ct=>ct.attempt_id===tt)).filter(tt=>!!tt).slice(0,3);if(p=!1,_=[],b="",T.innerHTML="",E&&(E.innerHTML="",E.classList.add("hidden")),j.length===0){e==null||e.setPanes([]),T.innerHTML='<div class="empty-state">Select 1 to 3 comparable runs above to launch parallel 3D playback.</div>',g=null,S();return}T.innerHTML=`<div class="loading-box">Fetching ${j.length} replay payload(s)...</div>`;try{const tt=await Promise.all(j.map(at=>dM(at.attempt_id,at.replay_url)));if(t||!T||F!==k)return;T.innerHTML="",T.className=`arena-grid cols-${j.length}`;const ct=j.map((at,Mt)=>{const dt=tt[Mt],Ct=O(at),At=od({paneId:at.attempt_id,model:at.model,thinking:at.thinking,agent:Ct.agent,llmType:Ct.llmType,subtitle:`${at.suite_id} · ${at.level_id} · #${at.puzzle_hash.slice(0,8)}`,showDrawer:!0});return T.appendChild(At.rootEl),_.push({attempt:at,replay:dt,hud:At,lastRenderKey:"",lastAppliedSnap:null,lastAppliedRevealTruth:d,lastTurnIdx:0}),{id:at.attempt_id,overlayEl:At.overlayEl,initialSnapshot:dt.initial_snapshot}}),Lt=tt.map(at=>at.turns),K=tt.map(at=>at.duration_ms);g=WM(Lt,800,K),f=zM(j),y=$M(Lt),m=l==="step"?y.minTurnIdx:0,e==null||e.setPanes(ct),e==null||e.setSyncCamera(u),G(!0),S()}catch(tt){!t&&T&&F===k&&(T.innerHTML=`<div class="error-banner">${pt(tt instanceof Error?tt.message:String(tt))}</div>`)}},B=()=>{var dt,Ct,At,Ot;if(t||!s)return;const Z=cd(s.attempts_index).filter(it=>!!it.replay_url&&!!it.puzzle_hash);if(Z.length===0){o.innerHTML=`
        <div class="empty-state">
          <div class="empty-title">No Replays Available Yet</div>
          <p class="empty-sub">Run evaluations with <code>pgb run</code> and export via <code>pgb leaderboard build</code> to populate 3D replays.</p>
          <a class="btn-ghost" href="#/">Back to Leaderboard</a>
        </div>
      `;return}const j=Z.filter(it=>!(i!=="all"&&it.suite_type!==i||n!=="all"&&it.game_id!==n)),tt=new Map;for(const it of j){const J=tt.get(it.puzzle_hash);J?J.attempts.push(it):tt.set(it.puzzle_hash,{puzzle_hash:it.puzzle_hash,game_id:it.game_id,level_id:it.level_id,tier:it.tier,suite_type:it.suite_type,suite_id:it.suite_id,attempts:[it]})}const ct=Array.from(tt.values()).sort((it,J)=>J.attempts.length-it.attempts.length||it.game_id.localeCompare(J.game_id)||it.level_id.localeCompare(J.level_id));(!r||!tt.has(r))&&(r=((dt=ct[0])==null?void 0:dt.puzzle_hash)??"",a=[]);const Lt=cu(Z,r);a.length===0&&Lt.length>0?a=Lt.slice(0,3).map(it=>it.attempt_id):a=a.filter(it=>Lt.some(J=>J.attempt_id===it));const K=Array.from(new Set(Z.map(it=>it.game_id))).sort(),at=ct.map(it=>`<option value="${pt(it.puzzle_hash)}" ${it.puzzle_hash===r?"selected":""}>[${pt(it.game_id)}] ${pt(it.level_id)} · ${pt(it.suite_id)} · #${pt(it.puzzle_hash.slice(0,8))} (${it.attempts.length} run${it.attempts.length>1?"s":""})</option>`).join(""),Mt=Lt.map(it=>{const J=a.includes(it.attempt_id),rt=!J&&a.length>=3,L=O(it);return`
          <label class="candidate-chip ${J?"is-selected":""} ${rt?"is-disabled":""}">
            <input type="checkbox" class="pr-attempt-cb" value="${pt(it.attempt_id)}" ${J?"checked":""} ${rt?"disabled":""} />
            <span class="cand-main">
              <strong>${pt(it.model)}</strong>
              ${si(L.agent,L.llmType)}
              <span class="pill badge-neutral">${pt(it.thinking)}</span>
              ${yl(it.terminal,it.passed)}
            </span>
            <span class="cand-sub">${pt(it.suite_id)} · ${Ye(it.duration_ms)} · ${it.steps} steps · ${Ve(it.input_tokens+it.output_tokens)} tok</span>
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
              <option value="all" ${n==="all"?"selected":""}>All Games</option>
              ${K.map(it=>`<option value="${pt(it)}" ${n===it?"selected":""}>${pt(it)}</option>`).join("")}
            </select>
            <select id="pr-puzzle" class="select-input select-wide" aria-label="Puzzle selector by puzzle_hash">
              ${at}
            </select>
            <span class="hash-pill" title="Exact puzzle_hash: ${pt(r)}">hash: <code>${pt(r.slice(0,12))}</code></span>
          </div>

          <div class="candidate-strip">
            <div class="candidate-label">Comparable Runs (${Lt.length} matching <code>${pt(r.slice(0,8))}</code> · pick 1–3):</div>
            <div class="candidate-grid">${Mt}</div>
          </div>
        </section>

        <section id="pr-controls-host"></section>

        <section class="arena-stage" id="pr-stage">
          <div class="arena-grid cols-1" id="pr-grid"></div>
        </section>

        <section id="pr-reflections-host" class="reflection-panel-host hidden"></section>
      </div>
    `,M=o.querySelector("#pr-controls-host"),x=o.querySelector("#pr-stage"),T=o.querySelector("#pr-grid"),E=o.querySelector("#pr-reflections-host"),x&&(e=new ld(x,it=>{if(!p||_.length===0)return;const J=A();if(l==="step"){const rt=Math.max(.4,c*.35);m=Math.min(J,m+it*rt)}else m=Math.min(J,m+it*1e3*c);G(!1),C(),m>=J&&(p=!1,S())}),!e.isWebGLAvailable())){const it=document.createElement("div");it.className="error-banner",it.textContent="WebGL context is unavailable in this browser/environment; HUD metrics remain active.",x.prepend(it)}(Ct=o.querySelector("#pr-suite"))==null||Ct.addEventListener("change",it=>{i=it.target.value,r="",a=[],B()}),(At=o.querySelector("#pr-game"))==null||At.addEventListener("change",it=>{n=it.target.value,r="",a=[],B()}),(Ot=o.querySelector("#pr-puzzle"))==null||Ot.addEventListener("change",it=>{r=it.target.value,a=[],B()}),o.querySelectorAll(".pr-attempt-cb").forEach(it=>{it.addEventListener("change",()=>{const J=it.value;it.checked?!a.includes(J)&&a.length<3&&(a=[...a,J]):a=a.filter(rt=>rt!==J),B()})}),H()},$=tx();return yr().then(F=>{if(!t){if(s=F,$.hash&&(r=$.hash),$.attemptIds.length>0){const Z=F.attempts_index.find(j=>j.attempt_id===$.attemptIds[0]);Z&&!r&&(r=Z.puzzle_hash),a=$.attemptIds.slice(0,3)}B()}}).catch(F=>{t||(F instanceof Zn?o.innerHTML=`
          <div class="empty-state">
            <div class="empty-title">Parallel Replay Is Static-Site Only</div>
            <p class="empty-sub">3-way parallel replay runs on exported static leaderboard sites (<code>pgb leaderboard build</code>). For real-time evaluation monitoring, use the Live Arena.</p>
            <div style="margin-top:1rem;"><a class="btn-primary" href="#/live">Open Live Arena</a></div>
          </div>
        `:o.innerHTML=`<div class="error-banner">${pt(F instanceof Error?F.message:String(F))}</div>`)}),{dispose:()=>{t=!0,p=!1,e==null||e.dispose(),e=null}}}const wr=document.querySelector("#app");if(!wr)throw new Error("Root #app element not found");wr.innerHTML=pM();const Zo=wr.querySelector("#route-host"),ix=Array.from(wr.querySelectorAll(".nav-link"));let qs=null;function jo(o){for(const t of ix)t.classList.toggle("active",t.dataset.route===o)}function uu(){qs==null||qs.dispose(),qs=null;const t=(window.location.hash||"#/").slice(1).split("?")[0]||"/";if(t==="/live"){jo("live"),qs=BM(Zo);return}if(t==="/replay"){jo("replay"),qs=sx(Zo);return}if(t.startsWith("/runs/")){const e=decodeURIComponent(t.slice(6));jo("leaderboard"),qs=jM(Zo,e);return}jo("leaderboard"),qs=yM(Zo)}async function nx(){const o=await fM(window.location.hash,yr);o&&o!==window.location.hash&&(window.location.hash=o),window.addEventListener("hashchange",uu),uu()}nx();
