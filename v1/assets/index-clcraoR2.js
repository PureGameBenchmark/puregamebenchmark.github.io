var hd=Object.defineProperty;var ud=(o,t,e)=>t in o?hd(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var _=(o,t,e)=>ud(o,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(i){if(i.ep)return;i.ep=!0;const n=e(i);fetch(i.href,n)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ml="172",en={ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dd=0,zl=1,pd=2,ou=1,ru=2,Gs=3,Js=0,qe=1,rs=2,js=0,sn=1,Hl=2,Vl=3,Wl=4,fd=5,mi=100,md=101,gd=102,_d=103,vd=104,Md=200,xd=201,yd=202,wd=203,Ma=204,xa=205,Sd=206,bd=207,Ed=208,Td=209,Ad=210,Rd=211,Cd=212,Pd=213,Dd=214,ya=0,wa=1,Sa=2,an=3,ba=4,Ea=5,Ta=6,Aa=7,au=0,Gd=1,Id=2,Ks=0,Ld=1,Nd=2,Ud=3,lu=4,kd=5,Fd=6,Bd=7,cu=300,ln=301,cn=302,Ra=303,Ca=304,hr=306,Pa=1e3,vi=1001,Da=1002,ts=1003,Od=1004,to=1005,xs=1006,wr=1007,Mi=1008,Us=1009,hu=1010,uu=1011,zn=1012,gl=1013,xi=1014,Is=1015,Yn=1016,_l=1017,vl=1018,hn=1020,du=35902,pu=1021,fu=1022,fs=1023,mu=1024,gu=1025,nn=1026,un=1027,_u=1028,Ml=1029,vu=1030,xl=1031,yl=1033,Yo=33776,qo=33777,Zo=33778,jo=33779,Ga=35840,Ia=35841,La=35842,Na=35843,Ua=36196,ka=37492,Fa=37496,Ba=37808,Oa=37809,za=37810,Ha=37811,Va=37812,Wa=37813,$a=37814,Xa=37815,Ya=37816,qa=37817,Za=37818,ja=37819,Ka=37820,Ja=37821,Ko=36492,Qa=36494,tl=36495,Mu=36283,el=36284,sl=36285,il=36286,zd=3200,Hd=3201,xu=0,Vd=1,Zs="",Je="srgb",dn="srgb-linear",er="linear",ue="srgb",Ti=7680,$l=519,Wd=512,$d=513,Xd=514,yu=515,Yd=516,qd=517,Zd=518,jd=519,Xl=35044,Yl="300 es",Ls=2e3,sr=2001;class bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const n=i.indexOf(e);n!==-1&&i.splice(n,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const i=s.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kn=Math.PI/180,nl=180/Math.PI;function gn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Be[o&255]+Be[o>>8&255]+Be[o>>16&255]+Be[o>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]).toLowerCase()}function Qt(o,t,e){return Math.max(t,Math.min(e,o))}function Kd(o,t){return(o%t+t)%t}function Sr(o,t,e){return(1-e)*o+e*t}function xn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $e(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Jd={DEG2RAD:kn};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,s=this.y,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6],this.y=i[1]*e+i[4]*s+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Qt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(Qt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const s=Math.cos(e),i=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*s-r*i+t.x,this.y=n*i+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,s,i,n,r,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,a,l,c)}set(t,e,s,i,n,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=n,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],a=s[3],l=s[6],c=s[1],h=s[4],u=s[7],d=s[2],f=s[5],g=s[8],v=i[0],m=i[3],p=i[6],y=i[1],x=i[4],M=i[7],A=i[2],E=i[5],w=i[8];return n[0]=r*v+a*y+l*A,n[3]=r*m+a*x+l*E,n[6]=r*p+a*M+l*w,n[1]=c*v+h*y+u*A,n[4]=c*m+h*x+u*E,n[7]=c*p+h*M+u*w,n[2]=d*v+f*y+g*A,n[5]=d*m+f*x+g*E,n[8]=d*p+f*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-s*n*h+s*a*l+i*n*c-i*r*l}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*n,f=c*n-r*l,g=e*u+s*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*s)*v,t[2]=(a*s-i*r)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*n-a*e)*v,t[6]=f*v,t[7]=(s*l-c*e)*v,t[8]=(r*e-s*n)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,i,n,r,a){const l=Math.cos(n),c=Math.sin(n);return this.set(s*l,s*c,-s*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<9;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new Zt;function wu(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function ir(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Qd(){const o=ir("canvas");return o.style.display="block",o}const ql={};function ji(o){o in ql||(ql[o]=!0,console.warn(o))}function tp(o,t,e){return new Promise(function(s,i){function n(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(n,e);break;default:s()}}setTimeout(n,e)})}function ep(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sp(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){const o={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===ue&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ue&&(i.r=on(i.r),i.g=on(i.g),i.b=on(i.b))),i},fromWorkingColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},toWorkingColorSpace:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zs?er:this.spaces[i].transfer},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,r){return i.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[dn]:{primaries:t,whitePoint:s,transfer:er,toXYZ:Zl,fromXYZ:jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:s,transfer:ue,toXYZ:Zl,fromXYZ:jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),o}const ne=ip();function Ns(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function on(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ai;class np{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=ir("canvas")),Ai.width=t.width,Ai.height=t.height;const s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const i=s.getImageData(0,0,t.width,t.height),n=i.data;for(let r=0;r<n.length;r++)n[r]=Ns(n[r]/255)*255;return s.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Ns(e[s]/255)*255):e[s]=Ns(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let op=0;class Su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?n.push(Er(i[r].image)):n.push(Er(i[r]))}else n=Er(i);s.url=n}return e||(t.images[this.uuid]=s),s}}function Er(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?np.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rp=0;class Le extends bi{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,s=vi,i=vi,n=xs,r=Mi,a=fs,l=Us,c=Le.DEFAULT_ANISOTROPY,h=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=gn(),this.name="",this.source=new Su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=n,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=cu;Le.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,s=0,i=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,i){return this.x=t,this.y=e,this.z=s,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*i+r[12]*n,this.y=r[1]*e+r[5]*s+r[9]*i+r[13]*n,this.z=r[2]*e+r[6]*s+r[10]*i+r[14]*n,this.w=r[3]*e+r[7]*s+r[11]*i+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,i,n;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(f+1)/2,A=(p+1)/2,E=(h+d)/4,w=(u+v)/4,T=(g+m)/4;return x>M&&x>A?x<.01?(s=0,i=.707106781,n=.707106781):(s=Math.sqrt(x),i=E/s,n=w/s):M>A?M<.01?(s=.707106781,i=0,n=.707106781):(i=Math.sqrt(M),s=E/i,n=T/i):A<.01?(s=.707106781,i=.707106781,n=0):(n=Math.sqrt(A),s=w/n,i=T/n),this.set(s,i,n,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Qt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ap extends bi{constructor(t=1,e=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const i={width:t,height:e,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const n=new Le(i,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);n.flipY=!1,n.generateMipmaps=s.generateMipmaps,n.internalFormat=s.internalFormat,this.textures=[];const r=s.count;for(let a=0;a<r;a++)this.textures[a]=n.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let i=0,n=this.textures.length;i<n;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=s;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,i=t.textures.length;s<i;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Su(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends ap{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}}class bu extends Le{constructor(t=null,e=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:i},this.magFilter=ts,this.minFilter=ts,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lp extends Le{constructor(t=null,e=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:i},this.magFilter=ts,this.minFilter=ts,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qs{constructor(t=0,e=0,s=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=i}static slerpFlat(t,e,s,i,n,r,a){let l=s[i+0],c=s[i+1],h=s[i+2],u=s[i+3];const d=n[r+0],f=n[r+1],g=n[r+2],v=n[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const A=Math.sqrt(x),E=Math.atan2(A,p*y);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}const M=a*y;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+v*M,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,i,n,r){const a=s[i],l=s[i+1],c=s[i+2],h=s[i+3],u=n[r],d=n[r+1],f=n[r+2],g=n[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,i){return this._x=t,this._y=e,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,i=t._y,n=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(s/2),h=a(i/2),u=a(n/2),d=l(s/2),f=l(i/2),g=l(n/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,i=Math.sin(s);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],i=e[4],n=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=s+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(n-c)*f,this._z=(r-i)*f}else if(s>a&&s>u){const f=2*Math.sqrt(1+s-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(n+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-s-u);this._w=(n-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-s-a);this._w=(r-i)/f,this._x=(n+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const i=Math.min(1,e/s);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,i=t._y,n=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=s*h+r*a+i*c-n*l,this._y=i*h+r*l+n*a-s*c,this._z=n*h+r*c+s*l-i*a,this._w=r*h-s*a-i*l-n*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const s=this._x,i=this._y,n=this._z,r=this._w;let a=r*t._w+s*t._x+i*t._y+n*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=s,this._y=i,this._z=n,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*s+e*this._x,this._y=f*i+e*this._y,this._z=f*n+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=s*u+this._x*d,this._y=i*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),n=Math.sqrt(s);return this.set(i*Math.sin(t),i*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,s=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6]*i,this.y=n[1]*e+n[4]*s+n[7]*i,this.z=n[2]*e+n[5]*s+n[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=t.elements,r=1/(n[3]*e+n[7]*s+n[11]*i+n[15]);return this.x=(n[0]*e+n[4]*s+n[8]*i+n[12])*r,this.y=(n[1]*e+n[5]*s+n[9]*i+n[13])*r,this.z=(n[2]*e+n[6]*s+n[10]*i+n[14])*r,this}applyQuaternion(t){const e=this.x,s=this.y,i=this.z,n=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*s),h=2*(a*e-n*i),u=2*(n*s-r*e);return this.x=e+l*c+r*u-a*h,this.y=s+l*h+a*c-n*u,this.z=i+l*u+n*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[4]*s+n[8]*i,this.y=n[1]*e+n[5]*s+n[9]*i,this.z=n[2]*e+n[6]*s+n[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Qt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,i=t.y,n=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-n*a,this.y=n*r-s*l,this.z=s*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Tr.copy(this).projectOnVector(t),this.sub(Tr)}reflect(t){return this.sub(Tr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(Qt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,i=this.z-t.z;return e*e+s*s+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const i=Math.sin(e)*t;return this.x=i*Math.sin(s),this.y=Math.cos(e)*t,this.z=i*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tr=new N,Kl=new Qs;class qn{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(us.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(us.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const s=us.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const n=s.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=n.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,us):us.fromBufferAttribute(n,r),us.applyMatrix4(t.matrixWorld),this.expandByPoint(us);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),eo.copy(s.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}const i=t.children;for(let n=0,r=i.length;n<r;n++)this.expandByObject(i[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,us),us.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yn),so.subVectors(this.max,yn),Ri.subVectors(t.a,yn),Ci.subVectors(t.b,yn),Pi.subVectors(t.c,yn),ks.subVectors(Ci,Ri),Fs.subVectors(Pi,Ci),ni.subVectors(Ri,Pi);let e=[0,-ks.z,ks.y,0,-Fs.z,Fs.y,0,-ni.z,ni.y,ks.z,0,-ks.x,Fs.z,0,-Fs.x,ni.z,0,-ni.x,-ks.y,ks.x,0,-Fs.y,Fs.x,0,-ni.y,ni.x,0];return!Ar(e,Ri,Ci,Pi,so)||(e=[1,0,0,0,1,0,0,0,1],!Ar(e,Ri,Ci,Pi,so))?!1:(io.crossVectors(ks,Fs),e=[io.x,io.y,io.z],Ar(e,Ri,Ci,Pi,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,us).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(us).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Es=[new N,new N,new N,new N,new N,new N,new N,new N],us=new N,eo=new qn,Ri=new N,Ci=new N,Pi=new N,ks=new N,Fs=new N,ni=new N,yn=new N,so=new N,io=new N,oi=new N;function Ar(o,t,e,s,i){for(let n=0,r=o.length-3;n<=r;n+=3){oi.fromArray(o,n);const a=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=s.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const cp=new qn,wn=new N,Rr=new N;class ur{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const s=this.center;e!==void 0?s.copy(e):cp.setFromPoints(t).getCenter(s);let i=0;for(let n=0,r=t.length;n<r;n++)i=Math.max(i,s.distanceToSquared(t[n]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wn.subVectors(t,this.center);const e=wn.lengthSq();if(e>this.radius*this.radius){const s=Math.sqrt(e),i=(s-this.radius)*.5;this.center.addScaledVector(wn,i/s),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wn.copy(t.center).add(Rr)),this.expandByPoint(wn.copy(t.center).sub(Rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ts=new N,Cr=new N,no=new N,Bs=new N,Pr=new N,oo=new N,Dr=new N;class wl{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ts.copy(this.origin).addScaledVector(this.direction,e),Ts.distanceToSquared(t))}distanceSqToSegment(t,e,s,i){Cr.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Bs.copy(this.origin).sub(Cr);const n=t.distanceTo(e)*.5,r=-this.direction.dot(no),a=Bs.dot(this.direction),l=-Bs.dot(no),c=Bs.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=n*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=n,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-n,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*n+a)),d=u>0?-n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-n,-l),n),f=d*(d+2*l)+c):(u=Math.max(0,-(r*n+a)),d=u>0?n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+c);else d=r>0?-n:n,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cr).addScaledVector(no,d),f}intersectSphere(t,e){Ts.subVectors(t.center,this.origin);const s=Ts.dot(this.direction),i=Ts.dot(Ts)-s*s,n=t.radius*t.radius;if(i>n)return null;const r=Math.sqrt(n-i),a=s-r,l=s+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){const s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,i,n,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(n=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(n=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),s>r||n>i||((n>s||isNaN(s))&&(s=n),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),s>l||a>i)||((a>s||s!==s)&&(s=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,e)}intersectsBox(t){return this.intersectBox(t,Ts)!==null}intersectTriangle(t,e,s,i,n){Pr.subVectors(e,t),oo.subVectors(s,t),Dr.crossVectors(Pr,oo);let r=this.direction.dot(Dr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bs.subVectors(this.origin,t);const l=a*this.direction.dot(oo.crossVectors(Bs,oo));if(l<0)return null;const c=a*this.direction.dot(Pr.cross(Bs));if(c<0||l+c>r)return null;const h=-a*Bs.dot(Dr);return h<0?null:this.at(h/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,s,i,n,r,a,l,c,h,u,d,f,g,v,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,a,l,c,h,u,d,f,g,v,m)}set(t,e,s,i,n,r,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=s,p[12]=i,p[1]=n,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){const e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,s=t.elements,i=1/Di.setFromMatrixColumn(t,0).length(),n=1/Di.setFromMatrixColumn(t,1).length(),r=1/Di.setFromMatrixColumn(t,2).length();return e[0]=s[0]*i,e[1]=s[1]*i,e[2]=s[2]*i,e[3]=0,e[4]=s[4]*n,e[5]=s[5]*n,e[6]=s[6]*n,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,s=t.x,i=t.y,n=t.z,r=Math.cos(s),a=Math.sin(s),l=Math.cos(i),c=Math.sin(i),h=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,s){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Os.crossVectors(s,je),Os.lengthSq()===0&&(Math.abs(s.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Os.crossVectors(s,je)),Os.normalize(),ro.crossVectors(je,Os),i[0]=Os.x,i[4]=ro.x,i[8]=je.x,i[1]=Os.y,i[5]=ro.y,i[9]=je.y,i[2]=Os.z,i[6]=ro.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],a=s[4],l=s[8],c=s[12],h=s[1],u=s[5],d=s[9],f=s[13],g=s[2],v=s[6],m=s[10],p=s[14],y=s[3],x=s[7],M=s[11],A=s[15],E=i[0],w=i[4],T=i[8],b=i[12],S=i[1],D=i[5],G=i[9],k=i[13],O=i[2],$=i[6],B=i[10],V=i[14],F=i[3],q=i[7],et=i[11],mt=i[15];return n[0]=r*E+a*S+l*O+c*F,n[4]=r*w+a*D+l*$+c*q,n[8]=r*T+a*G+l*B+c*et,n[12]=r*b+a*k+l*V+c*mt,n[1]=h*E+u*S+d*O+f*F,n[5]=h*w+u*D+d*$+f*q,n[9]=h*T+u*G+d*B+f*et,n[13]=h*b+u*k+d*V+f*mt,n[2]=g*E+v*S+m*O+p*F,n[6]=g*w+v*D+m*$+p*q,n[10]=g*T+v*G+m*B+p*et,n[14]=g*b+v*k+m*V+p*mt,n[3]=y*E+x*S+M*O+A*F,n[7]=y*w+x*D+M*$+A*q,n[11]=y*T+x*G+M*B+A*et,n[15]=y*b+x*k+M*V+A*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[4],i=t[8],n=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+n*l*u-i*c*u-n*a*d+s*c*d+i*a*f-s*l*f)+v*(+e*l*f-e*c*d+n*r*d-i*r*f+i*c*h-n*l*h)+m*(+e*c*u-e*a*f-n*r*u+s*r*f+n*a*h-s*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*r*u-s*r*d+s*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=s),this}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,M=h*v*c-g*u*c+g*a*f-r*v*f-h*a*p+r*u*p,A=g*u*l-h*v*l-g*a*d+r*v*d+h*a*m-r*u*m,E=e*y+s*x+i*M+n*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=y*w,t[1]=(v*d*n-u*m*n-v*i*f+s*m*f+u*i*p-s*d*p)*w,t[2]=(a*m*n-v*l*n+v*i*c-s*m*c-a*i*p+s*l*p)*w,t[3]=(u*l*n-a*d*n-u*i*c+s*d*c+a*i*f-s*l*f)*w,t[4]=x*w,t[5]=(h*m*n-g*d*n+g*i*f-e*m*f-h*i*p+e*d*p)*w,t[6]=(g*l*n-r*m*n-g*i*c+e*m*c+r*i*p-e*l*p)*w,t[7]=(r*d*n-h*l*n+h*i*c-e*d*c-r*i*f+e*l*f)*w,t[8]=M*w,t[9]=(g*u*n-h*v*n-g*s*f+e*v*f+h*s*p-e*u*p)*w,t[10]=(r*v*n-g*a*n+g*s*c-e*v*c-r*s*p+e*a*p)*w,t[11]=(h*a*n-r*u*n-h*s*c+e*u*c+r*s*f-e*a*f)*w,t[12]=A*w,t[13]=(h*v*i-g*u*i+g*s*d-e*v*d-h*s*m+e*u*m)*w,t[14]=(g*a*i-r*v*i-g*s*l+e*v*l+r*s*m-e*a*m)*w,t[15]=(r*u*i-h*a*i+h*s*l-e*u*l-r*s*d+e*a*d)*w,this}scale(t){const e=this.elements,s=t.x,i=t.y,n=t.z;return e[0]*=s,e[4]*=i,e[8]*=n,e[1]*=s,e[5]*=i,e[9]*=n,e[2]*=s,e[6]*=i,e[10]*=n,e[3]*=s,e[7]*=i,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,i))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const s=Math.cos(e),i=Math.sin(e),n=1-s,r=t.x,a=t.y,l=t.z,c=n*r,h=n*a;return this.set(c*r+s,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+s,h*l-i*r,0,c*l-i*a,h*l+i*r,n*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,i,n,r){return this.set(1,s,n,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,s){const i=this.elements,n=e._x,r=e._y,a=e._z,l=e._w,c=n+n,h=r+r,u=a+a,d=n*c,f=n*h,g=n*u,v=r*h,m=r*u,p=a*u,y=l*c,x=l*h,M=l*u,A=s.x,E=s.y,w=s.z;return i[0]=(1-(v+p))*A,i[1]=(f+M)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(d+p))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+x)*w,i[9]=(m-y)*w,i[10]=(1-(d+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,s){const i=this.elements;let n=Di.set(i[0],i[1],i[2]).length();const r=Di.set(i[4],i[5],i[6]).length(),a=Di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(n=-n),t.x=i[12],t.y=i[13],t.z=i[14],ds.copy(this);const c=1/n,h=1/r,u=1/a;return ds.elements[0]*=c,ds.elements[1]*=c,ds.elements[2]*=c,ds.elements[4]*=h,ds.elements[5]*=h,ds.elements[6]*=h,ds.elements[8]*=u,ds.elements[9]*=u,ds.elements[10]*=u,e.setFromRotationMatrix(ds),s.x=n,s.y=r,s.z=a,this}makePerspective(t,e,s,i,n,r,a=Ls){const l=this.elements,c=2*n/(e-t),h=2*n/(s-i),u=(e+t)/(e-t),d=(s+i)/(s-i);let f,g;if(a===Ls)f=-(r+n)/(r-n),g=-2*r*n/(r-n);else if(a===sr)f=-r/(r-n),g=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,s,i,n,r,a=Ls){const l=this.elements,c=1/(e-t),h=1/(s-i),u=1/(r-n),d=(e+t)*c,f=(s+i)*h;let g,v;if(a===Ls)g=(r+n)*u,v=-2*u;else if(a===sr)g=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<16;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}}const Di=new N,ds=new ge,hp=new N(0,0,0),up=new N(1,1,1),Os=new N,ro=new N,je=new N,Jl=new ge,Ql=new Qs;class ws{constructor(t=0,e=0,s=0,i=ws.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,i=this._order){return this._x=t,this._y=e,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){const i=t.elements,n=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ws.DEFAULT_ORDER="XYZ";class Eu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dp=0;const tc=new N,Gi=new Qs,As=new ge,ao=new N,Sn=new N,pp=new N,fp=new Qs,ec=new N(1,0,0),sc=new N(0,1,0),ic=new N(0,0,1),nc={type:"added"},mp={type:"removed"},Ii={type:"childadded",child:null},Gr={type:"childremoved",child:null};class Ne extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new N,e=new ws,s=new Qs,i=new N(1,1,1);function n(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(n),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?ao.copy(t):ao.set(t,e,s);const i=this.parent;this.updateWorldMatrix(!0,!1),Sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Sn,ao,this.up):As.lookAt(ao,Sn,this.up),this.quaternion.setFromRotationMatrix(As),i&&(As.extractRotation(i.matrixWorld),Gi.setFromRotationMatrix(As),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),As.multiply(t.parent.matrixWorld)),t.applyMatrix4(As),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,i=this.children.length;s<i;s++){const r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sn,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sn,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function n(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(n(t.materials,this.material[l]));i.material=a}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(n(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(s.geometries=a),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),f.length>0&&(s.animations=f),g.length>0&&(s.nodes=g)}return s.object=i,s;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){const i=t.children[s];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new N(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ps=new N,Rs=new N,Ir=new N,Cs=new N,Li=new N,Ni=new N,oc=new N,Lr=new N,Nr=new N,Ur=new N,kr=new Se,Fr=new Se,Br=new Se;class as{constructor(t=new N,e=new N,s=new N){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,i){i.subVectors(s,e),ps.subVectors(t,e),i.cross(ps);const n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,e,s,i,n){ps.subVectors(i,e),Rs.subVectors(s,e),Ir.subVectors(t,e);const r=ps.dot(ps),a=ps.dot(Rs),l=ps.dot(Ir),c=Rs.dot(Rs),h=Rs.dot(Ir),u=r*c-a*a;if(u===0)return n.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return n.set(1-f-g,g,f)}static containsPoint(t,e,s,i){return this.getBarycoord(t,e,s,i,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(t,e,s,i,n,r,a,l){return this.getBarycoord(t,e,s,i,Cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Cs.x),l.addScaledVector(r,Cs.y),l.addScaledVector(a,Cs.z),l)}static getInterpolatedAttribute(t,e,s,i,n,r){return kr.setScalar(0),Fr.setScalar(0),Br.setScalar(0),kr.fromBufferAttribute(t,e),Fr.fromBufferAttribute(t,s),Br.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(kr,n.x),r.addScaledVector(Fr,n.y),r.addScaledVector(Br,n.z),r}static isFrontFacing(t,e,s,i){return ps.subVectors(s,e),Rs.subVectors(t,e),ps.cross(Rs).dot(i)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,i){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,s,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ps.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),ps.cross(Rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return as.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return as.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,i,n){return as.getInterpolation(t,this.a,this.b,this.c,e,s,i,n)}containsPoint(t){return as.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return as.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const s=this.a,i=this.b,n=this.c;let r,a;Li.subVectors(i,s),Ni.subVectors(n,s),Lr.subVectors(t,s);const l=Li.dot(Lr),c=Ni.dot(Lr);if(l<=0&&c<=0)return e.copy(s);Nr.subVectors(t,i);const h=Li.dot(Nr),u=Ni.dot(Nr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(s).addScaledVector(Li,r);Ur.subVectors(t,n);const f=Li.dot(Ur),g=Ni.dot(Ur);if(g>=0&&f<=g)return e.copy(n);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(s).addScaledVector(Ni,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return oc.subVectors(n,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(oc,a);const p=1/(m+v+d);return r=v*p,a=d*p,e.copy(s).addScaledVector(Li,r).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Or(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Dt{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,s,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=s,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,s,i=ne.workingColorSpace){if(t=Kd(t,1),e=Qt(e,0,1),s=Qt(s,0,1),e===0)this.r=this.g=this.b=s;else{const n=s<=.5?s*(1+e):s+e-s*e,r=2*s-n;this.r=Or(r,n,t+1/3),this.g=Or(r,n,t),this.b=Or(r,n,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=Je){function s(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let n;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=i[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const s=Tu[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ne.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Qt(Oe.r*255,0,255))*65536+Math.round(Qt(Oe.g*255,0,255))*256+Math.round(Qt(Oe.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Oe.copy(this),e);const s=Oe.r,i=Oe.g,n=Oe.b,r=Math.max(s,i,n),a=Math.min(s,i,n);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case s:l=(i-n)/u+(i<n?6:0);break;case i:l=(n-s)/u+2;break;case n:l=(s-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Je){ne.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,s=Oe.g,i=Oe.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(i*255)})`}offsetHSL(t,e,s){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(lo);const s=Sr(zs.h,lo.h,e),i=Sr(zs.s,lo.s,e),n=Sr(zs.l,lo.l,e);return this.setHSL(s,i,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,s=this.g,i=this.b,n=t.elements;return this.r=n[0]*e+n[3]*s+n[6]*i,this.g=n[1]*e+n[4]*s+n[7]*i,this.b=n[2]*e+n[5]*s+n[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Dt;Dt.NAMES=Tu;let gp=0;class _n extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=sn,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=xa,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=an,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const s=t[e];if(s===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(s):i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==sn&&(s.blending=this.blending),this.side!==Js&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ma&&(s.blendSrc=this.blendSrc),this.blendDst!==xa&&(s.blendDst=this.blendDst),this.blendEquation!==mi&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==an&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(n){const r=[];for(const a in n){const l=n[a];delete l.metadata,r.push(l)}return r}if(e){const n=i(t.textures),r=i(t.images);n.length>0&&(s.textures=n),r.length>0&&(s.images=r)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let s=null;if(e!==null){const i=e.length;s=new Array(i);for(let n=0;n!==i;++n)s[n]=e[n].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wi extends _n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new N,co=new dt;class ys{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=Xl,this.updateRanges=[],this.gpuType=Is,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[t+i]=e.array[s+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=xn(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=$e(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),s=$e(s,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this}setXYZW(t,e,s,i,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),s=$e(s,this.array),i=$e(i,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}}class Au extends ys{constructor(t,e,s){super(new Uint16Array(t),e,s)}}class Ru extends ys{constructor(t,e,s){super(new Uint32Array(t),e,s)}}class oe extends ys{constructor(t,e,s){super(new Float32Array(t),e,s)}}let _p=0;const is=new ge,zr=new Ne,Ui=new N,Ke=new qn,bn=new qn,Ge=new N;class Ue extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Ru:Au)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const n=new Zt().getNormalMatrix(t);s.applyNormalMatrix(n),s.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return is.makeRotationFromQuaternion(t),this.applyMatrix4(is),this}rotateX(t){return is.makeRotationX(t),this.applyMatrix4(is),this}rotateY(t){return is.makeRotationY(t),this.applyMatrix4(is),this}rotateZ(t){return is.makeRotationZ(t),this.applyMatrix4(is),this}translate(t,e,s){return is.makeTranslation(t,e,s),this.applyMatrix4(is),this}scale(t,e,s){return is.makeScale(t,e,s),this.applyMatrix4(is),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const s=[];for(let i=0,n=t.length;i<n;i++){const r=t[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(s,3))}else{const s=Math.min(t.length,e.count);for(let i=0;i<s;i++){const n=t[i];e.setXYZ(i,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){const n=e[s];Ke.setFromBufferAttribute(n),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const s=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const a=e[n];bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Ke.min,bn.min),Ke.expandByPoint(Ge),Ge.addVectors(Ke.max,bn.max),Ke.expandByPoint(Ge)):(Ke.expandByPoint(bn.min),Ke.expandByPoint(bn.max))}Ke.getCenter(s);let i=0;for(let n=0,r=t.count;n<r;n++)Ge.fromBufferAttribute(t,n),i=Math.max(i,s.distanceToSquared(Ge));if(e)for(let n=0,r=e.length;n<r;n++){const a=e[n],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Ui.fromBufferAttribute(t,c),Ge.add(Ui)),i=Math.max(i,s.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.position,i=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ys(new Float32Array(4*s.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<s.count;T++)a[T]=new N,l[T]=new N;const c=new N,h=new N,u=new N,d=new dt,f=new dt,g=new dt,v=new N,m=new N;function p(T,b,S){c.fromBufferAttribute(s,T),h.fromBufferAttribute(s,b),u.fromBufferAttribute(s,S),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,b),g.fromBufferAttribute(n,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[T].add(v),a[b].add(v),a[S].add(v),l[T].add(m),l[b].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,b=y.length;T<b;++T){const S=y[T],D=S.start,G=S.count;for(let k=D,O=D+G;k<O;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new N,M=new N,A=new N,E=new N;function w(T){A.fromBufferAttribute(i,T),E.copy(A);const b=a[T];x.copy(b),x.sub(A.multiplyScalar(A.dot(b))).normalize(),M.crossVectors(E,b);const D=M.dot(l[T])<0?-1:1;r.setXYZW(T,x.x,x.y,x.z,D)}for(let T=0,b=y.length;T<b;++T){const S=y[T],D=S.start,G=S.count;for(let k=D,O=D+G;k<O;k+=3)w(t.getX(k+0)),w(t.getX(k+1)),w(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ys(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,f=s.count;d<f;d++)s.setXYZ(d,0,0,0);const i=new N,n=new N,r=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,n),u.subVectors(i,n),h.cross(u),a.fromBufferAttribute(s,g),l.fromBufferAttribute(s,v),c.fromBufferAttribute(s,m),a.add(h),l.add(h),c.add(h),s.setXYZ(g,a.x,a.y,a.z),s.setXYZ(v,l.x,l.y,l.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,n),u.subVectors(i,n),h.cross(u),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ys(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,s=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,s);e.setAttribute(a,c)}const n=this.morphAttributes;for(const a in n){const l=[],c=n[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,s);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const s=this.attributes;for(const l in s){const c=s[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let n=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const n=t.morphAttributes;for(const c in n){const h=[],u=n[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new ge,ri=new wl,ho=new ur,ac=new N,uo=new N,po=new N,fo=new N,Hr=new N,mo=new N,lc=new N,go=new N;class P extends Ne{constructor(t=new Ue,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){const a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(t,e){const s=this.geometry,i=s.attributes.position,n=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(n&&a){mo.set(0,0,0);for(let l=0,c=n.length;l<c;l++){const h=a[l],u=n[l];h!==0&&(Hr.fromBufferAttribute(u,t),r?mo.addScaledVector(Hr,h):mo.addScaledVector(Hr.sub(e),h))}e.add(mo)}return e}raycast(t,e){const s=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ho.copy(s.boundingSphere),ho.applyMatrix4(n),ri.copy(t.ray).recast(t.near),!(ho.containsPoint(ri.origin)===!1&&(ri.intersectSphere(ho,ac)===null||ri.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(rc.copy(n).invert(),ri.copy(t.ray).applyMatrix4(rc),!(s.boundingBox!==null&&ri.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,s){let i;const n=this.geometry,r=this.material,a=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,u=n.attributes.normal,d=n.groups,f=n.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=x;M<A;M+=3){const E=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);i=_o(this,p,t,s,c,h,u,E,w,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);i=_o(this,r,t,s,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=x;M<A;M+=3){const E=M,w=M+1,T=M+2;i=_o(this,p,t,s,c,h,u,E,w,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,M=m+2;i=_o(this,r,t,s,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function vp(o,t,e,s,i,n,r,a){let l;if(t.side===qe?l=s.intersectTriangle(r,n,i,!0,a):l=s.intersectTriangle(i,n,r,t.side===Js,a),l===null)return null;go.copy(a),go.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:o}}function _o(o,t,e,s,i,n,r,a,l,c){o.getVertexPosition(a,uo),o.getVertexPosition(l,po),o.getVertexPosition(c,fo);const h=vp(o,t,e,s,uo,po,fo,lc);if(h){const u=new N;as.getBarycoord(lc,uo,po,fo,u),i&&(h.uv=as.getInterpolatedAttribute(i,a,l,c,u,new dt)),n&&(h.uv1=as.getInterpolatedAttribute(n,a,l,c,u,new dt)),r&&(h.normal=as.getInterpolatedAttribute(r,a,l,c,u,new N),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};as.getNormal(uo,po,fo,d.normal),h.face=d,h.barycoord=u}return h}class jt extends Ue{constructor(t=1,e=1,s=1,i=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:i,heightSegments:n,depthSegments:r};const a=this;i=Math.floor(i),n=Math.floor(n),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,s,e,t,r,n,0),g("z","y","x",1,-1,s,e,-t,r,n,1),g("x","z","y",1,1,t,s,e,i,r,2),g("x","z","y",1,-1,t,s,-e,i,r,3),g("x","y","z",1,-1,t,e,s,i,n,4),g("x","y","z",-1,-1,t,e,-s,i,n,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(v,m,p,y,x,M,A,E,w,T,b){const S=M/w,D=A/T,G=M/2,k=A/2,O=E/2,$=w+1,B=T+1;let V=0,F=0;const q=new N;for(let et=0;et<B;et++){const mt=et*D-k;for(let vt=0;vt<$;vt++){const Gt=vt*S-G;q[v]=Gt*y,q[m]=mt*x,q[p]=O,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(vt/w),u.push(1-et/T),V+=1}}for(let et=0;et<T;et++)for(let mt=0;mt<w;mt++){const vt=d+mt+$*et,Gt=d+mt+$*(et+1),j=d+(mt+1)+$*(et+1),ct=d+(mt+1)+$*et;l.push(vt,Gt,ct),l.push(Gt,j,ct),F+=6}a.addGroup(f,F,b),f+=F,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function pn(o){const t={};for(const e in o){t[e]={};for(const s in o[e]){const i=o[e][s];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=i.clone():Array.isArray(i)?t[e][s]=i.slice():t[e][s]=i}}return t}function He(o){const t={};for(let e=0;e<o.length;e++){const s=pn(o[e]);for(const i in s)t[i]=s[i]}return t}function Mp(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Cu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const xp={clone:pn,merge:He};var yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends _n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pn(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const s={};for(const i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}}class Pu extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ls}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hs=new N,cc=new dt,hc=new dt;class os extends Pu{constructor(t=50,e=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(kn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,cc,hc),e.subVectors(hc,cc)}setViewOffset(t,e,s,i,n,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=i,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kn*.5*this.fov)/this.zoom,s=2*e,i=this.aspect*s,n=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;n+=r.offsetX*i/l,e-=r.offsetY*s/c,i*=r.width/l,s*=r.height/c}const a=this.filmOffset;a!==0&&(n+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,e,e-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ki=-90,Fi=1;class Sp extends Ne{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new os(ki,Fi,t,e);i.layers=this.layers,this.add(i);const n=new os(ki,Fi,t,e);n.layers=this.layers,this.add(n);const r=new os(ki,Fi,t,e);r.layers=this.layers,this.add(r);const a=new os(ki,Fi,t,e);a.layers=this.layers,this.add(a);const l=new os(ki,Fi,t,e);l.layers=this.layers,this.add(l);const c=new os(ki,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[s,i,n,r,a,l]=e;for(const c of e)this.remove(c);if(t===Ls)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[n,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,i),t.render(e,n),t.setRenderTarget(s,1,i),t.render(e,r),t.setRenderTarget(s,2,i),t.render(e,a),t.setRenderTarget(s,3,i),t.render(e,l),t.setRenderTarget(s,4,i),t.render(e,c),s.texture.generateMipmaps=v,t.setRenderTarget(s,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,s.texture.needsPMREMUpdate=!0}}class Du extends Le{constructor(t,e,s,i,n,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ln,super(t,e,s,i,n,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bp extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},i=[s,s,s,s,s,s];this.texture=new Du(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),n=new ti({name:"CubemapFromEquirect",uniforms:pn(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:qe,blending:js});n.uniforms.tEquirect.value=e;const r=new P(i,n),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=xs),new Sp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,s,i){const n=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,i);t.setRenderTarget(n)}}class Sl{constructor(t,e=1,s=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=s}clone(){return new Sl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ep extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tp extends Le{constructor(t=null,e=1,s=1,i,n,r,a,l,c=ts,h=ts,u,d){super(null,r,a,l,c,h,i,n,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vr=new N,Ap=new N,Rp=new Zt;class qs{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,i){return this.normal.set(t,e,s),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){const i=Vr.subVectors(s,e).cross(Ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const s=t.delta(Vr),i=this.normal.dot(s);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const n=-(t.start.dot(this.normal)+this.constant)/i;return n<0||n>1?null:e.copy(t.start).addScaledVector(s,n)}intersectsLine(t){const e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const s=e||Rp.getNormalMatrix(t),i=this.coplanarPoint(Vr).applyMatrix4(t),n=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(n),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new ur,vo=new N;class bl{constructor(t=new qs,e=new qs,s=new qs,i=new qs,n=new qs,r=new qs){this.planes=[t,e,s,i,n,r]}set(t,e,s,i,n,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(s),a[3].copy(i),a[4].copy(n),a[5].copy(r),this}copy(t){const e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=Ls){const s=this.planes,i=t.elements,n=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],x=i[14],M=i[15];if(s[0].setComponents(l-n,d-c,m-f,M-p).normalize(),s[1].setComponents(l+n,d+c,m+f,M+p).normalize(),s[2].setComponents(l+r,d+h,m+g,M+y).normalize(),s[3].setComponents(l-r,d-h,m-g,M-y).normalize(),s[4].setComponents(l-a,d-u,m-v,M-x).normalize(),e===Ls)s[5].setComponents(l+a,d+u,m+v,M+x).normalize();else if(e===sr)s[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,s=t.center,i=-t.radius;for(let n=0;n<6;n++)if(e[n].distanceToPoint(s)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let s=0;s<6;s++){const i=e[s];if(vo.x=i.normal.x>0?t.max.x:t.min.x,vo.y=i.normal.y>0?t.max.y:t.min.y,vo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fn extends _n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const nr=new N,or=new N,uc=new ge,En=new wl,Mo=new ur,Wr=new N,dc=new N;class Gu extends Ne{constructor(t=new Ue,e=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,s=[0];for(let i=1,n=e.count;i<n;i++)nr.fromBufferAttribute(e,i-1),or.fromBufferAttribute(e,i),s[i]=s[i-1],s[i]+=nr.distanceTo(or);t.setAttribute("lineDistance",new oe(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const s=this.geometry,i=this.matrixWorld,n=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Mo.copy(s.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=n,t.ray.intersectsSphere(Mo)===!1)return;uc.copy(i).invert(),En.copy(t.ray).applyMatrix4(uc);const a=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=s.index,d=s.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),y=h.getX(v+1),x=xo(this,t,En,l,p,y);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=xo(this,t,En,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=xo(this,t,En,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=xo(this,t,En,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){const a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}}function xo(o,t,e,s,i,n){const r=o.geometry.attributes.position;if(nr.fromBufferAttribute(r,i),or.fromBufferAttribute(r,n),e.distanceSqToSegment(nr,or,Wr,dc)>s)return;Wr.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(Wr);if(!(l<t.near||l>t.far))return{distance:l,point:dc.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}const pc=new N,fc=new N;class dr extends Gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,s=[];for(let i=0,n=e.count;i<n;i+=2)pc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,i+1),s[i]=i===0?0:s[i-1],s[i+1]=s[i]+pc.distanceTo(fc);t.setAttribute("lineDistance",new oe(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cp extends Gu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class tt extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Pp extends Le{constructor(t,e,s,i,n,r,a,l,c){super(t,e,s,i,n,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Iu extends Le{constructor(t,e,s,i,n,r,a,l,c,h=nn){if(h!==nn&&h!==un)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&h===nn&&(s=xi),s===void 0&&h===un&&(s=hn),super(null,i,n,r,a,l,h,s,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ts,this.minFilter=l!==void 0?l:ts,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ss{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let s,i=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),n+=s.distanceTo(i),e.push(n),i=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const s=this.getLengths();let i=0;const n=s.length;let r;e?r=e:r=t*s[n-1];let a=0,l=n-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=s[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,s[i]===r)return i/(n-1);const h=s[i],d=s[i+1]-h,f=(r-h)/d;return(i+f)/(n-1)}getTangent(t,e){let i=t-1e-4,n=t+1e-4;i<0&&(i=0),n>1&&(n=1);const r=this.getPoint(i),a=this.getPoint(n),l=e||(r.isVector2?new dt:new N);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e){const s=new N,i=[],n=[],r=[],a=new N,l=new ge;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new N)}n[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,s.set(1,0,0)),u<=c&&(c=u,s.set(0,1,0)),d<=c&&s.set(0,0,1),a.crossVectors(i[0],s).normalize(),n[0].crossVectors(i[0],a),r[0].crossVectors(i[0],n[0]);for(let f=1;f<=t;f++){if(n[f]=n[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));n[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],n[f])}if(e===!0){let f=Math.acos(Qt(n[0].dot(n[t]),-1,1));f/=t,i[0].dot(a.crossVectors(n[0],n[t]))>0&&(f=-f);for(let g=1;g<=t;g++)n[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],n[g])}return{tangents:i,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class El extends Ss{constructor(t=0,e=0,s=1,i=1,n=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=i,this.aStartAngle=n,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){const s=e,i=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const r=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=i;for(;n>i;)n-=i;n<Number.EPSILON&&(r?n=0:n=i),this.aClockwise===!0&&!r&&(n===i?n=-i:n=n-i);const a=this.aStartAngle+t*n;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return s.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dp extends El{constructor(t,e,s,i,n,r){super(t,e,s,s,i,n,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Tl(){let o=0,t=0,e=0,s=0;function i(n,r,a,l){o=n,t=a,e=-3*n+3*r-2*a-l,s=2*n-2*r+a+l}return{initCatmullRom:function(n,r,a,l,c){i(r,a,c*(a-n),c*(l-r))},initNonuniformCatmullRom:function(n,r,a,l,c,h,u){let d=(r-n)/c-(a-n)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(n){const r=n*n,a=r*n;return o+t*n+e*r+s*a}}}const yo=new N,$r=new Tl,Xr=new Tl,Yr=new Tl;class ol extends Ss{constructor(t=[],e=!1,s="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=i}getPoint(t,e=new N){const s=e,i=this.points,n=i.length,r=(n-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/n)+1)*n:l===0&&a===n-1&&(a=n-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%n]:(yo.subVectors(i[0],i[1]).add(i[0]),c=yo);const u=i[a%n],d=i[(a+1)%n];if(this.closed||a+2<n?h=i[(a+2)%n]:(yo.subVectors(i[n-1],i[n-2]).add(i[n-1]),h=yo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$r.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Xr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Yr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&($r.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return s.set($r.calc(l),Xr.calc(l),Yr.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mc(o,t,e,s,i){const n=(s-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*s+n+r)*l+(-3*e+3*s-2*n-r)*a+n*o+e}function Gp(o,t){const e=1-o;return e*e*t}function Ip(o,t){return 2*(1-o)*o*t}function Lp(o,t){return o*o*t}function Fn(o,t,e,s){return Gp(o,t)+Ip(o,e)+Lp(o,s)}function Np(o,t){const e=1-o;return e*e*e*t}function Up(o,t){const e=1-o;return 3*e*e*o*t}function kp(o,t){return 3*(1-o)*o*o*t}function Fp(o,t){return o*o*o*t}function Bn(o,t,e,s,i){return Np(o,t)+Up(o,e)+kp(o,s)+Fp(o,i)}class Lu extends Ss{constructor(t=new dt,e=new dt,s=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new dt){const s=e,i=this.v0,n=this.v1,r=this.v2,a=this.v3;return s.set(Bn(t,i.x,n.x,r.x,a.x),Bn(t,i.y,n.y,r.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bp extends Ss{constructor(t=new N,e=new N,s=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new N){const s=e,i=this.v0,n=this.v1,r=this.v2,a=this.v3;return s.set(Bn(t,i.x,n.x,r.x,a.x),Bn(t,i.y,n.y,r.y,a.y),Bn(t,i.z,n.z,r.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nu extends Ss{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Op extends Ss{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uu extends Ss{constructor(t=new dt,e=new dt,s=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new dt){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(Fn(t,i.x,n.x,r.x),Fn(t,i.y,n.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends Ss{constructor(t=new N,e=new N,s=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new N){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(Fn(t,i.x,n.x,r.x),Fn(t,i.y,n.y,r.y),Fn(t,i.z,n.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends Ss{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const s=e,i=this.points,n=(i.length-1)*t,r=Math.floor(n),a=n-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return s.set(mc(a,l.x,c.x,h.x,u.x),mc(a,l.y,c.y,h.y,u.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new dt().fromArray(i))}return this}}var rr=Object.freeze({__proto__:null,ArcCurve:Dp,CatmullRomCurve3:ol,CubicBezierCurve:Lu,CubicBezierCurve3:Bp,EllipseCurve:El,LineCurve:Nu,LineCurve3:Op,QuadraticBezierCurve:Uu,QuadraticBezierCurve3:ku,SplineCurve:Fu});class zp extends Ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rr[s](e,t))}return this}getPoint(t,e){const s=t*this.getLength(),i=this.getCurveLengths();let n=0;for(;n<i.length;){if(i[n]>=s){const r=i[n]-s,a=this.curves[n],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}n++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let s=0,i=this.curves.length;s<i;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let s;for(let i=0,n=this.curves;i<n.length;i++){const r=n[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(new rr[i.type]().fromJSON(i))}return this}}class gc extends zp{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const s=new Nu(this.currentPoint.clone(),new dt(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,i){const n=new Uu(this.currentPoint.clone(),new dt(t,e),new dt(s,i));return this.curves.push(n),this.currentPoint.set(s,i),this}bezierCurveTo(t,e,s,i,n,r){const a=new Lu(this.currentPoint.clone(),new dt(t,e),new dt(s,i),new dt(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),s=new Fu(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,i,n,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,s,i,n,r),this}absarc(t,e,s,i,n,r){return this.absellipse(t,e,s,s,i,n,r),this}ellipse(t,e,s,i,n,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,s,i,n,r,a,l),this}absellipse(t,e,s,i,n,r,a,l){const c=new El(t,e,s,i,n,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class re extends Ue{constructor(t=1,e=1,s=1,i=32,n=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),n=Math.floor(n);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=s/2;let p=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function y(){const M=new N,A=new N;let E=0;const w=(e-t)/s;for(let T=0;T<=n;T++){const b=[],S=T/n,D=S*(e-t)+t;for(let G=0;G<=i;G++){const k=G/i,O=k*l+a,$=Math.sin(O),B=Math.cos(O);A.x=D*$,A.y=-S*s+m,A.z=D*B,u.push(A.x,A.y,A.z),M.set($,w,B).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-S),b.push(g++)}v.push(b)}for(let T=0;T<i;T++)for(let b=0;b<n;b++){const S=v[b][T],D=v[b+1][T],G=v[b+1][T+1],k=v[b][T+1];(t>0||b!==0)&&(h.push(S,D,k),E+=3),(e>0||b!==n-1)&&(h.push(D,G,k),E+=3)}c.addGroup(p,E,0),p+=E}function x(M){const A=g,E=new dt,w=new N;let T=0;const b=M===!0?t:e,S=M===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const D=g;for(let G=0;G<=i;G++){const O=G/i*l+a,$=Math.cos(O),B=Math.sin(O);w.x=b*B,w.y=m*S,w.z=b*$,u.push(w.x,w.y,w.z),d.push(0,S,0),E.x=$*.5+.5,E.y=B*.5*S+.5,f.push(E.x,E.y),g++}for(let G=0;G<i;G++){const k=A+G,O=D+G;M===!0?h.push(O,O+1,k):h.push(O+1,O,k),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zn extends re{constructor(t=1,e=1,s=32,i=1,n=!1,r=0,a=Math.PI*2){super(0,t,e,s,i,n,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:i,openEnded:n,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Zn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pr extends Ue{constructor(t=[],e=[],s=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:s,detail:i};const n=[],r=[];a(i),c(s),h(),this.setAttribute("position",new oe(n,3)),this.setAttribute("normal",new oe(n.slice(),3)),this.setAttribute("uv",new oe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new N,M=new N,A=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],M),f(e[E+2],A),l(x,M,A,y)}function l(y,x,M,A){const E=A+1,w=[];for(let T=0;T<=E;T++){w[T]=[];const b=y.clone().lerp(M,T/E),S=x.clone().lerp(M,T/E),D=E-T;for(let G=0;G<=D;G++)G===0&&T===E?w[T][G]=b:w[T][G]=b.clone().lerp(S,G/D)}for(let T=0;T<E;T++)for(let b=0;b<2*(E-T)-1;b++){const S=Math.floor(b/2);b%2===0?(d(w[T][S+1]),d(w[T+1][S]),d(w[T][S])):(d(w[T][S+1]),d(w[T+1][S+1]),d(w[T+1][S]))}}function c(y){const x=new N;for(let M=0;M<n.length;M+=3)x.x=n[M+0],x.y=n[M+1],x.z=n[M+2],x.normalize().multiplyScalar(y),n[M+0]=x.x,n[M+1]=x.y,n[M+2]=x.z}function h(){const y=new N;for(let x=0;x<n.length;x+=3){y.x=n[x+0],y.y=n[x+1],y.z=n[x+2];const M=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;r.push(M,1-A)}g(),u()}function u(){for(let y=0;y<r.length;y+=6){const x=r[y+0],M=r[y+2],A=r[y+4],E=Math.max(x,M,A),w=Math.min(x,M,A);E>.9&&w<.1&&(x<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function d(y){n.push(y.x,y.y,y.z)}function f(y,x){const M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const y=new N,x=new N,M=new N,A=new N,E=new dt,w=new dt,T=new dt;for(let b=0,S=0;b<n.length;b+=9,S+=6){y.set(n[b+0],n[b+1],n[b+2]),x.set(n[b+3],n[b+4],n[b+5]),M.set(n[b+6],n[b+7],n[b+8]),E.set(r[S+0],r[S+1]),w.set(r[S+2],r[S+3]),T.set(r[S+4],r[S+5]),A.copy(y).add(x).add(M).divideScalar(3);const D=m(A);v(E,S+0,y,D),v(w,S+2,x,D),v(T,S+4,M,D)}}function v(y,x,M,A){A<0&&y.x===1&&(r[x]=y.x-1),M.x===0&&M.z===0&&(r[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.vertices,t.indices,t.radius,t.details)}}class Al extends pr{constructor(t=1,e=0){const s=(1+Math.sqrt(5))/2,i=1/s,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-s,0,-i,s,0,i,-s,0,i,s,-i,-s,0,-i,s,0,i,-s,0,i,s,0,-s,0,-i,s,0,-i,-s,0,i,s,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Al(t.radius,t.detail)}}const wo=new N,So=new N,qr=new N,bo=new as;class Rl extends Ue{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),n=Math.cos(kn*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:p}=bo;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),bo.getNormal(qr),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const x=(y+1)%3,M=u[y],A=u[x],E=bo[h[y]],w=bo[h[x]],T=`${M}_${A}`,b=`${A}_${M}`;b in d&&d[b]?(qr.dot(d[b].normal)<=n&&(f.push(E.x,E.y,E.z),f.push(w.x,w.y,w.z)),d[b]=null):T in d||(d[T]={index0:c[y],index1:c[x],normal:qr.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];wo.fromBufferAttribute(a,v),So.fromBufferAttribute(a,m),f.push(wo.x,wo.y,wo.z),f.push(So.x,So.y,So.z)}this.setAttribute("position",new oe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Hn extends gc{constructor(t){super(t),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let s=0,i=this.holes.length;s<i;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(new gc().fromJSON(i))}return this}}const Hp={triangulate:function(o,t,e=2){const s=t&&t.length,i=s?t[0]*e:o.length;let n=Bu(o,0,i,e,!0);const r=[];if(!n||n.next===n.prev)return r;let a,l,c,h,u,d,f;if(s&&(n=Yp(o,t,n,e)),o.length>80*e){a=c=o[0],l=h=o[1];for(let g=e;g<i;g+=e)u=o[g],d=o[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Vn(n,r,e,a,l,f,0),r}};function Bu(o,t,e,s,i){let n,r;if(i===of(o,t,e,s)>0)for(n=t;n<e;n+=s)r=_c(n,o[n],o[n+1],r);else for(n=e-s;n>=t;n-=s)r=_c(n,o[n],o[n+1],r);return r&&fr(r,r.next)&&($n(r),r=r.next),r}function Si(o,t){if(!o)return o;t||(t=o);let e=o,s;do if(s=!1,!e.steiner&&(fr(e,e.next)||ve(e.prev,e,e.next)===0)){if($n(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function Vn(o,t,e,s,i,n,r){if(!o)return;!r&&n&&Jp(o,s,i,n);let a=o,l,c;for(;o.prev!==o.next;){if(l=o.prev,c=o.next,n?Wp(o,s,i,n):Vp(o)){t.push(l.i/e|0),t.push(o.i/e|0),t.push(c.i/e|0),$n(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=$p(Si(o),t,e),Vn(o,t,e,s,i,n,2)):r===2&&Xp(o,t,e,s,i,n):Vn(Si(o),t,e,s,i,n,1);break}}}function Vp(o){const t=o.prev,e=o,s=o.next;if(ve(t,e,s)>=0)return!1;const i=t.x,n=e.x,r=s.x,a=t.y,l=e.y,c=s.y,h=i<n?i<r?i:r:n<r?n:r,u=a<l?a<c?a:c:l<c?l:c,d=i>n?i>r?i:r:n>r?n:r,f=a>l?a>c?a:c:l>c?l:c;let g=s.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Qi(i,a,n,l,r,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wp(o,t,e,s){const i=o.prev,n=o,r=o.next;if(ve(i,n,r)>=0)return!1;const a=i.x,l=n.x,c=r.x,h=i.y,u=n.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=rl(f,g,t,e,s),y=rl(v,m,t,e,s);let x=o.prevZ,M=o.nextZ;for(;x&&x.z>=p&&M&&M.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Qi(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Qi(a,h,l,u,c,d,M.x,M.y)&&ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Qi(a,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Qi(a,h,l,u,c,d,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $p(o,t,e){let s=o;do{const i=s.prev,n=s.next.next;!fr(i,n)&&Ou(i,s,s.next,n)&&Wn(i,n)&&Wn(n,i)&&(t.push(i.i/e|0),t.push(s.i/e|0),t.push(n.i/e|0),$n(s),$n(s.next),s=o=n),s=s.next}while(s!==o);return Si(s)}function Xp(o,t,e,s,i,n){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ef(r,a)){let l=zu(r,a);r=Si(r,r.next),l=Si(l,l.next),Vn(r,t,e,s,i,n,0),Vn(l,t,e,s,i,n,0);return}a=a.next}r=r.next}while(r!==o)}function Yp(o,t,e,s){const i=[];let n,r,a,l,c;for(n=0,r=t.length;n<r;n++)a=t[n]*s,l=n<r-1?t[n+1]*s:o.length,c=Bu(o,a,l,s,!1),c===c.next&&(c.steiner=!0),i.push(tf(c));for(i.sort(qp),n=0;n<i.length;n++)e=Zp(i[n],e);return e}function qp(o,t){return o.x-t.x}function Zp(o,t){const e=jp(o,t);if(!e)return t;const s=zu(e,o);return Si(s,s.next),Si(e,e.next)}function jp(o,t){let e=t,s=-1/0,i;const n=o.x,r=o.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,i=e.x<e.next.x?e:e.next,d===n))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do n>=e.x&&e.x>=l&&n!==e.x&&Qi(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(n-e.x),Wn(e,o)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Kp(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Kp(o,t){return ve(o.prev,o,t.prev)<0&&ve(t.next,o,o.next)<0}function Jp(o,t,e,s){let i=o;do i.z===0&&(i.z=rl(i.x,i.y,t,e,s)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Qp(i)}function Qp(o){let t,e,s,i,n,r,a,l,c=1;do{for(e=o,o=null,n=null,r=0;e;){for(r++,s=e,a=0,t=0;t<c&&(a++,s=s.nextZ,!!s);t++);for(l=c;a>0||l>0&&s;)a!==0&&(l===0||!s||e.z<=s.z)?(i=e,e=e.nextZ,a--):(i=s,s=s.nextZ,l--),n?n.nextZ=i:o=i,i.prevZ=n,n=i;e=s}n.nextZ=null,c*=2}while(r>1);return o}function rl(o,t,e,s,i){return o=(o-e)*i|0,t=(t-s)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function tf(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Qi(o,t,e,s,i,n,r,a){return(i-r)*(t-a)>=(o-r)*(n-a)&&(o-r)*(s-a)>=(e-r)*(t-a)&&(e-r)*(n-a)>=(i-r)*(s-a)}function ef(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!sf(o,t)&&(Wn(o,t)&&Wn(t,o)&&nf(o,t)&&(ve(o.prev,o,t.prev)||ve(o,t.prev,t))||fr(o,t)&&ve(o.prev,o,o.next)>0&&ve(t.prev,t,t.next)>0)}function ve(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function fr(o,t){return o.x===t.x&&o.y===t.y}function Ou(o,t,e,s){const i=To(ve(o,t,e)),n=To(ve(o,t,s)),r=To(ve(e,s,o)),a=To(ve(e,s,t));return!!(i!==n&&r!==a||i===0&&Eo(o,e,t)||n===0&&Eo(o,s,t)||r===0&&Eo(e,o,s)||a===0&&Eo(e,t,s))}function Eo(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function To(o){return o>0?1:o<0?-1:0}function sf(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Ou(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Wn(o,t){return ve(o.prev,o,o.next)<0?ve(o,t,o.next)>=0&&ve(o,o.prev,t)>=0:ve(o,t,o.prev)<0||ve(o,o.next,t)<0}function nf(o,t){let e=o,s=!1;const i=(o.x+t.x)/2,n=(o.y+t.y)/2;do e.y>n!=e.next.y>n&&e.next.y!==e.y&&i<(e.next.x-e.x)*(n-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==o);return s}function zu(o,t){const e=new al(o.i,o.x,o.y),s=new al(t.i,t.x,t.y),i=o.next,n=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,s.next=e,e.prev=s,n.next=s,s.prev=n,s}function _c(o,t,e,s){const i=new al(o,t,e);return s?(i.next=s.next,i.prev=s,s.next.prev=i,s.next=i):(i.prev=i,i.next=i),i}function $n(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function al(o,t,e){this.i=o,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function of(o,t,e,s){let i=0;for(let n=t,r=e-s;n<e;n+=s)i+=(o[r]-o[n])*(o[n+1]+o[r+1]),r=n;return i}class On{static area(t){const e=t.length;let s=0;for(let i=e-1,n=0;n<e;i=n++)s+=t[i].x*t[n].y-t[n].x*t[i].y;return s*.5}static isClockWise(t){return On.area(t)<0}static triangulateShape(t,e){const s=[],i=[],n=[];vc(t),Mc(s,t);let r=t.length;e.forEach(vc);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Mc(s,e[l]);const a=Hp.triangulate(s,i);for(let l=0;l<a.length;l+=3)n.push(a.slice(l,l+3));return n}}function vc(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Mc(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class mn extends Ue{constructor(t=new Hn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const s=this,i=[],n=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(n,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:rf;let x,M=!1,A,E,w,T;p&&(x=p.getSpacedPoints(h),M=!0,d=!1,A=p.computeFrenetFrames(h,!1),E=new N,w=new N,T=new N),d||(m=0,f=0,g=0,v=0);const b=a.extractPoints(c);let S=b.shape;const D=b.holes;if(!On.isClockWise(S)){S=S.reverse();for(let nt=0,ht=D.length;nt<ht;nt++){const L=D[nt];On.isClockWise(L)&&(D[nt]=L.reverse())}}const k=On.triangulateShape(S,D),O=S;for(let nt=0,ht=D.length;nt<ht;nt++){const L=D[nt];S=S.concat(L)}function $(nt,ht,L){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ht,L)}const B=S.length,V=k.length;function F(nt,ht,L){let kt,lt,Et;const gt=nt.x-ht.x,Wt=nt.y-ht.y,Tt=L.x-nt.x,I=L.y-nt.y,R=gt*gt+Wt*Wt,X=gt*I-Wt*Tt;if(Math.abs(X)>Number.EPSILON){const st=Math.sqrt(R),at=Math.sqrt(Tt*Tt+I*I),it=ht.x-Wt/st,Bt=ht.y+gt/st,wt=L.x-I/at,Ct=L.y+Tt/at,te=((wt-it)*I-(Ct-Bt)*Tt)/(gt*I-Wt*Tt);kt=it+gt*te-nt.x,lt=Bt+Wt*te-nt.y;const ft=kt*kt+lt*lt;if(ft<=2)return new dt(kt,lt);Et=Math.sqrt(ft/2)}else{let st=!1;gt>Number.EPSILON?Tt>Number.EPSILON&&(st=!0):gt<-Number.EPSILON?Tt<-Number.EPSILON&&(st=!0):Math.sign(Wt)===Math.sign(I)&&(st=!0),st?(kt=-Wt,lt=gt,Et=Math.sqrt(R)):(kt=gt,lt=Wt,Et=Math.sqrt(R/2))}return new dt(kt/Et,lt/Et)}const q=[];for(let nt=0,ht=O.length,L=ht-1,kt=nt+1;nt<ht;nt++,L++,kt++)L===ht&&(L=0),kt===ht&&(kt=0),q[nt]=F(O[nt],O[L],O[kt]);const et=[];let mt,vt=q.concat();for(let nt=0,ht=D.length;nt<ht;nt++){const L=D[nt];mt=[];for(let kt=0,lt=L.length,Et=lt-1,gt=kt+1;kt<lt;kt++,Et++,gt++)Et===lt&&(Et=0),gt===lt&&(gt=0),mt[kt]=F(L[kt],L[Et],L[gt]);et.push(mt),vt=vt.concat(mt)}for(let nt=0;nt<m;nt++){const ht=nt/m,L=f*Math.cos(ht*Math.PI/2),kt=g*Math.sin(ht*Math.PI/2)+v;for(let lt=0,Et=O.length;lt<Et;lt++){const gt=$(O[lt],q[lt],kt);rt(gt.x,gt.y,-L)}for(let lt=0,Et=D.length;lt<Et;lt++){const gt=D[lt];mt=et[lt];for(let Wt=0,Tt=gt.length;Wt<Tt;Wt++){const I=$(gt[Wt],mt[Wt],kt);rt(I.x,I.y,-L)}}}const Gt=g+v;for(let nt=0;nt<B;nt++){const ht=d?$(S[nt],vt[nt],Gt):S[nt];M?(w.copy(A.normals[0]).multiplyScalar(ht.x),E.copy(A.binormals[0]).multiplyScalar(ht.y),T.copy(x[0]).add(w).add(E),rt(T.x,T.y,T.z)):rt(ht.x,ht.y,0)}for(let nt=1;nt<=h;nt++)for(let ht=0;ht<B;ht++){const L=d?$(S[ht],vt[ht],Gt):S[ht];M?(w.copy(A.normals[nt]).multiplyScalar(L.x),E.copy(A.binormals[nt]).multiplyScalar(L.y),T.copy(x[nt]).add(w).add(E),rt(T.x,T.y,T.z)):rt(L.x,L.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const ht=nt/m,L=f*Math.cos(ht*Math.PI/2),kt=g*Math.sin(ht*Math.PI/2)+v;for(let lt=0,Et=O.length;lt<Et;lt++){const gt=$(O[lt],q[lt],kt);rt(gt.x,gt.y,u+L)}for(let lt=0,Et=D.length;lt<Et;lt++){const gt=D[lt];mt=et[lt];for(let Wt=0,Tt=gt.length;Wt<Tt;Wt++){const I=$(gt[Wt],mt[Wt],kt);M?rt(I.x,I.y+x[h-1].y,x[h-1].x+L):rt(I.x,I.y,u+L)}}}j(),ct();function j(){const nt=i.length/3;if(d){let ht=0,L=B*ht;for(let kt=0;kt<V;kt++){const lt=k[kt];It(lt[2]+L,lt[1]+L,lt[0]+L)}ht=h+m*2,L=B*ht;for(let kt=0;kt<V;kt++){const lt=k[kt];It(lt[0]+L,lt[1]+L,lt[2]+L)}}else{for(let ht=0;ht<V;ht++){const L=k[ht];It(L[2],L[1],L[0])}for(let ht=0;ht<V;ht++){const L=k[ht];It(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}s.addGroup(nt,i.length/3-nt,0)}function ct(){const nt=i.length/3;let ht=0;yt(O,ht),ht+=O.length;for(let L=0,kt=D.length;L<kt;L++){const lt=D[L];yt(lt,ht),ht+=lt.length}s.addGroup(nt,i.length/3-nt,1)}function yt(nt,ht){let L=nt.length;for(;--L>=0;){const kt=L;let lt=L-1;lt<0&&(lt=nt.length-1);for(let Et=0,gt=h+m*2;Et<gt;Et++){const Wt=B*Et,Tt=B*(Et+1),I=ht+kt+Wt,R=ht+lt+Wt,X=ht+lt+Tt,st=ht+kt+Tt;K(I,R,X,st)}}}function rt(nt,ht,L){l.push(nt),l.push(ht),l.push(L)}function It(nt,ht,L){Mt(nt),Mt(ht),Mt(L);const kt=i.length/3,lt=y.generateTopUV(s,i,kt-3,kt-2,kt-1);Ot(lt[0]),Ot(lt[1]),Ot(lt[2])}function K(nt,ht,L,kt){Mt(nt),Mt(ht),Mt(kt),Mt(ht),Mt(L),Mt(kt);const lt=i.length/3,Et=y.generateSideWallUV(s,i,lt-6,lt-3,lt-2,lt-1);Ot(Et[0]),Ot(Et[1]),Ot(Et[3]),Ot(Et[1]),Ot(Et[2]),Ot(Et[3])}function Mt(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function Ot(nt){n.push(nt.x),n.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return af(e,s,t)}static fromJSON(t,e){const s=[];for(let n=0,r=t.shapes.length;n<r;n++){const a=e[t.shapes[n]];s.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new rr[i.type]().fromJSON(i)),new mn(s,t.options)}}const rf={generateTopUV:function(o,t,e,s,i){const n=t[e*3],r=t[e*3+1],a=t[s*3],l=t[s*3+1],c=t[i*3],h=t[i*3+1];return[new dt(n,r),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(o,t,e,s,i,n){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[s*3],h=t[s*3+1],u=t[s*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[n*3],m=t[n*3+1],p=t[n*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new dt(r,1-l),new dt(c,1-u),new dt(d,1-g),new dt(v,1-p)]:[new dt(a,1-l),new dt(h,1-u),new dt(f,1-g),new dt(m,1-p)]}};function af(o,t,e){if(e.shapes=[],Array.isArray(o))for(let s=0,i=o.length;s<i;s++){const n=o[s];e.shapes.push(n.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class mr extends pr{constructor(t=1,e=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mr(t.radius,t.detail)}}class he extends Ue{constructor(t=1,e=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:i};const n=t/2,r=e/2,a=Math.floor(s),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-r;for(let x=0;x<c;x++){const M=x*u-n;g.push(M,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,M=y+c*(p+1),A=y+1+c*(p+1),E=y+1+c*p;f.push(x,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.widthSegments,t.heightSegments)}}class jn extends Ue{constructor(t=.5,e=1,s=32,i=1,n=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:i,thetaStart:n,thetaLength:r},s=Math.max(3,s),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new N,g=new dt;for(let v=0;v<=i;v++){for(let m=0;m<=s;m++){const p=n+m/s*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(s+1);for(let p=0;p<s;p++){const y=p+m,x=y,M=y+s+1,A=y+s+2,E=y+1;a.push(x,M,E),a.push(M,A,E)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Re extends Ue{constructor(t=1,e=32,s=16,i=0,n=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:i,phiLength:n,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new N,d=new N,f=[],g=[],v=[],m=[];for(let p=0;p<=s;p++){const y=[],x=p/s;let M=0;p===0&&r===0?M=.5/e:p===s&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){const E=A/e;u.x=-t*Math.cos(i+E*n)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(i+E*n)*Math.sin(r+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+M,1-x),y.push(c++)}h.push(y)}for(let p=0;p<s;p++)for(let y=0;y<e;y++){const x=h[p][y+1],M=h[p][y],A=h[p+1][y],E=h[p+1][y+1];(p!==0||r>0)&&f.push(x,M,E),(p!==s-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class de extends Ue{constructor(t=1,e=.4,s=12,i=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:i,arc:n},s=Math.floor(s),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=s;f++)for(let g=0;g<=i;g++){const v=g/i*n,m=f/s*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/s)}for(let f=1;f<=s;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;r.push(v,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ar extends Ue{constructor(t=new ku(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,s=1,i=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:i,closed:n};const r=t.computeFrenetFrames(e,n);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new N,l=new N,c=new dt;let h=new N;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function v(){for(let x=0;x<e;x++)m(x);m(n===!1?e:0),y(),p()}function m(x){h=t.getPointAt(x/e,h);const M=r.normals[x],A=r.binormals[x];for(let E=0;E<=i;E++){const w=E/i*Math.PI*2,T=Math.sin(w),b=-Math.cos(w);l.x=b*M.x+T*A.x,l.y=b*M.y+T*A.y,l.z=b*M.z+T*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+s*l.x,a.y=h.y+s*l.y,a.z=h.z+s*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let M=1;M<=i;M++){const A=(i+1)*(x-1)+(M-1),E=(i+1)*x+(M-1),w=(i+1)*x+M,T=(i+1)*(x-1)+M;g.push(A,E,T),g.push(E,w,T)}}function y(){for(let x=0;x<=e;x++)for(let M=0;M<=i;M++)c.x=x/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ar(new rr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class U extends _n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ms extends U{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lf extends _n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cf extends _n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Cl extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hf extends Cl{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zr=new ge,xc=new N,yc=new N;class uf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,s=this.matrix;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),Zr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zr),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Zr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Hu extends Pu{constructor(t=-1,e=1,s=1,i=-1,n=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=i,this.near=n,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,i,n,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=i,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let n=s-t,r=s+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,r=n+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(n,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class df extends uf{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wc extends Cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new df}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pf extends Cl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class ff extends os{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class lr{constructor(t=1,e=0,s=0){return this.radius=t,this.phi=e,this.theta=s,this}set(t,e,s){return this.radius=t,this.phi=e,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,s){return this.radius=Math.sqrt(t*t+e*e+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class mf extends dr{constructor(t=10,e=10,s=4473924,i=8947848){s=new Dt(s),i=new Dt(i);const n=e/2,r=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,g=-a;d<=e;d++,g+=r){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const v=d===n?s:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Ue;h.setAttribute("position",new oe(l,3)),h.setAttribute("color",new oe(c,3));const u=new fn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class gf extends bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Sc(o,t,e,s){const i=_f(s);switch(e){case pu:return o*t;case mu:return o*t;case gu:return o*t*2;case _u:return o*t/i.components*i.byteLength;case Ml:return o*t/i.components*i.byteLength;case vu:return o*t*2/i.components*i.byteLength;case xl:return o*t*2/i.components*i.byteLength;case fu:return o*t*3/i.components*i.byteLength;case fs:return o*t*4/i.components*i.byteLength;case yl:return o*t*4/i.components*i.byteLength;case Yo:case qo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Zo:case jo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Na:return Math.max(o,16)*Math.max(t,8)/4;case Ga:case La:return Math.max(o,8)*Math.max(t,8)/2;case Ua:case ka:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Fa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Va:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case qa:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ko:case Qa:case tl:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Mu:case el:return Math.ceil(o/4)*Math.ceil(t/4)*8;case sl:case il:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _f(o){switch(o){case Us:case hu:return{byteLength:1,components:1};case zn:case uu:case Yn:return{byteLength:2,components:1};case _l:case vl:return{byteLength:2,components:4};case xi:case gl:case Is:return{byteLength:4,components:1};case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vu(){let o=null,t=!1,e=null,s=null;function i(n,r){e(n,r),s=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(s=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(n){e=n},setContext:function(n){o=n}}}function vf(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function s(a,l,c){const h=l.array,u=l.updateRanges;if(o.bindBuffer(c,a),u.length===0)o.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];o.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function n(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:i,remove:n,update:r}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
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
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,_m=`struct PhysicalMaterial {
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,$0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Mf,alphahash_pars_fragment:xf,alphamap_fragment:yf,alphamap_pars_fragment:wf,alphatest_fragment:Sf,alphatest_pars_fragment:bf,aomap_fragment:Ef,aomap_pars_fragment:Tf,batching_pars_vertex:Af,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:Pf,bsdfs:Df,iridescence_fragment:Gf,bumpmap_pars_fragment:If,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:kf,color_fragment:Ff,color_pars_fragment:Bf,color_pars_vertex:Of,color_vertex:zf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:$f,displacementmap_vertex:Xf,emissivemap_fragment:Yf,emissivemap_pars_fragment:qf,colorspace_fragment:Zf,colorspace_pars_fragment:jf,envmap_fragment:Kf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:Qf,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:sm,fog_pars_vertex:im,fog_fragment:nm,fog_pars_fragment:om,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:dm,lights_toon_pars_fragment:pm,lights_phong_fragment:fm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:_m,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:xm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:Em,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Dm,morphcolor_vertex:Gm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:km,normal_pars_fragment:Fm,normal_pars_vertex:Bm,normal_vertex:Om,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:$m,opaque_fragment:Xm,packing:Ym,premultiplied_alpha_fragment:qm,project_vertex:Zm,dithering_fragment:jm,dithering_pars_fragment:Km,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:s0,shadowmask_pars_fragment:i0,skinbase_vertex:n0,skinning_pars_vertex:o0,skinning_vertex:r0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:p0,uv_pars_fragment:f0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:_0,background_vert:v0,background_frag:M0,backgroundCube_vert:x0,backgroundCube_frag:y0,cube_vert:w0,cube_frag:S0,depth_vert:b0,depth_frag:E0,distanceRGBA_vert:T0,distanceRGBA_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:D0,meshbasic_vert:G0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:N0,meshmatcap_vert:U0,meshmatcap_frag:k0,meshnormal_vert:F0,meshnormal_frag:B0,meshphong_vert:O0,meshphong_frag:z0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:$0,points_vert:X0,points_frag:Y0,shadow_vert:q0,shadow_frag:Z0,sprite_vert:j0,sprite_frag:K0},xt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ms={basic:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:He([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:He([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:He([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:He([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:He([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:He([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:He([xt.common,xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:He([xt.lights,xt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ms.physical={uniforms:He([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Ao={r:0,b:0,g:0},li=new ws,J0=new ge;function Q0(o,t,e,s,i,n,r){const a=new Dt(0);let l=n===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function v(x){let M=!1;const A=g(x);A===null?p(a,l):A&&A.isColor&&(p(A,1),M=!0);const E=o.xr.getEnvironmentBlendMode();E==="additive"?s.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,r),(o.autoClear||M)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(x,M){const A=g(M);A&&(A.isCubeTexture||A.mapping===hr)?(h===void 0&&(h=new P(new jt(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:pn(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),li.copy(M.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(li)),h.material.toneMapped=ne.getTransfer(A.colorSpace)!==ue,(u!==A||d!==A.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=o.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new P(new he(2,2),new ti({name:"BackgroundMaterial",uniforms:pn(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ne.getTransfer(A.colorSpace)!==ue,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=o.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(Ao,Cu(o)),s.buffers.color.setClear(Ao.r,Ao.g,Ao.b,M,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:m,dispose:y}}function tg(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},i=d(null);let n=i,r=!1;function a(S,D,G,k,O){let $=!1;const B=u(k,G,D);n!==B&&(n=B,c(n.object)),$=f(S,k,G,O),$&&g(S,k,G,O),O!==null&&t.update(O,o.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,M(S,D,G,k),O!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return o.createVertexArray()}function c(S){return o.bindVertexArray(S)}function h(S){return o.deleteVertexArray(S)}function u(S,D,G){const k=G.wireframe===!0;let O=s[S.id];O===void 0&&(O={},s[S.id]=O);let $=O[D.id];$===void 0&&($={},O[D.id]=$);let B=$[k];return B===void 0&&(B=d(l()),$[k]=B),B}function d(S){const D=[],G=[],k=[];for(let O=0;O<e;O++)D[O]=0,G[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,D,G,k){const O=n.attributes,$=D.attributes;let B=0;const V=G.getAttributes();for(const F in V)if(V[F].location>=0){const et=O[F];let mt=$[F];if(mt===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),et===void 0||et.attribute!==mt||mt&&et.data!==mt.data)return!0;B++}return n.attributesNum!==B||n.index!==k}function g(S,D,G,k){const O={},$=D.attributes;let B=0;const V=G.getAttributes();for(const F in V)if(V[F].location>=0){let et=$[F];et===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));const mt={};mt.attribute=et,et&&et.data&&(mt.data=et.data),O[F]=mt,B++}n.attributes=O,n.attributesNum=B,n.index=k}function v(){const S=n.newAttributes;for(let D=0,G=S.length;D<G;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){const G=n.newAttributes,k=n.enabledAttributes,O=n.attributeDivisors;G[S]=1,k[S]===0&&(o.enableVertexAttribArray(S),k[S]=1),O[S]!==D&&(o.vertexAttribDivisor(S,D),O[S]=D)}function y(){const S=n.newAttributes,D=n.enabledAttributes;for(let G=0,k=D.length;G<k;G++)D[G]!==S[G]&&(o.disableVertexAttribArray(G),D[G]=0)}function x(S,D,G,k,O,$,B){B===!0?o.vertexAttribIPointer(S,D,G,O,$):o.vertexAttribPointer(S,D,G,k,O,$)}function M(S,D,G,k){v();const O=k.attributes,$=G.getAttributes(),B=D.defaultAttributeValues;for(const V in $){const F=$[V];if(F.location>=0){let q=O[V];if(q===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){const et=q.normalized,mt=q.itemSize,vt=t.get(q);if(vt===void 0)continue;const Gt=vt.buffer,j=vt.type,ct=vt.bytesPerElement,yt=j===o.INT||j===o.UNSIGNED_INT||q.gpuType===gl;if(q.isInterleavedBufferAttribute){const rt=q.data,It=rt.stride,K=q.offset;if(rt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<F.locationSize;Mt++)p(F.location+Mt,rt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Mt=0;Mt<F.locationSize;Mt++)m(F.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,Gt);for(let Mt=0;Mt<F.locationSize;Mt++)x(F.location+Mt,mt/F.locationSize,j,et,It*ct,(K+mt/F.locationSize*Mt)*ct,yt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<F.locationSize;rt++)p(F.location+rt,q.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<F.locationSize;rt++)m(F.location+rt);o.bindBuffer(o.ARRAY_BUFFER,Gt);for(let rt=0;rt<F.locationSize;rt++)x(F.location+rt,mt/F.locationSize,j,et,mt*ct,mt/F.locationSize*rt*ct,yt)}}else if(B!==void 0){const et=B[V];if(et!==void 0)switch(et.length){case 2:o.vertexAttrib2fv(F.location,et);break;case 3:o.vertexAttrib3fv(F.location,et);break;case 4:o.vertexAttrib4fv(F.location,et);break;default:o.vertexAttrib1fv(F.location,et)}}}}y()}function A(){T();for(const S in s){const D=s[S];for(const G in D){const k=D[G];for(const O in k)h(k[O].object),delete k[O];delete D[G]}delete s[S]}}function E(S){if(s[S.id]===void 0)return;const D=s[S.id];for(const G in D){const k=D[G];for(const O in k)h(k[O].object),delete k[O];delete D[G]}delete s[S.id]}function w(S){for(const D in s){const G=s[D];if(G[S.id]===void 0)continue;const k=G[S.id];for(const O in k)h(k[O].object),delete k[O];delete G[S.id]}}function T(){b(),r=!0,n!==i&&(n=i,c(n.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function eg(o,t,e){let s;function i(c){s=c}function n(c,h){o.drawArrays(s,c,h),e.update(h,s,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(s,c,h,u),e.update(h,s,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,s,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(s,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,s,1)}}this.setMode=i,this.render=n,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sg(o,t,e,s){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){return!(w!==fs&&s.convert(w)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const T=w===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Us&&s.convert(w)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Is&&!T)}function l(w){if(w==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),x=o.getParameter(o.MAX_VARYING_VECTORS),M=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:A,maxSamples:E}}function ig(o){const t=this;let e=null,s=0,i=!1,n=!1;const r=new qs,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||s!==0||i;return i=d,s=u.length,f},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=o.get(u);if(!i||g===null||g.length===0||n&&!m)n?h(null):c();else{const y=n?0:s,x=y*4;let M=p.clippingState||null;l.value=M,M=h(g,d,x,f);for(let A=0;A!==x;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==v;++x,M+=4)r.copy(u[x]).applyMatrix4(y,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ng(o){let t=new WeakMap;function e(r,a){return a===Ra?r.mapping=ln:a===Ca&&(r.mapping=cn),r}function s(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ra||a===Ca)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new bp(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function n(){t=new WeakMap}return{get:s,dispose:n}}const tn=4,bc=[.125,.215,.35,.446,.526,.582],gi=20,jr=new Hu,Ec=new Dt;let Kr=null,Jr=0,Qr=0,ta=!1;const pi=(1+Math.sqrt(5))/2,Bi=1/pi,Tc=[new N(-pi,Bi,0),new N(pi,Bi,0),new N(-Bi,0,pi),new N(Bi,0,pi),new N(0,pi,-Bi),new N(0,pi,Bi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Ac{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,s=.1,i=100){Kr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(t,s,i,n),e>0&&this._blur(n,0,0,e),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kr,Jr,Qr),this._renderer.xr.enabled=ta,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ln||t.mapping===cn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=e||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,s={magFilter:xs,minFilter:xs,generateMipmaps:!1,type:Yn,format:fs,colorSpace:dn,depthBuffer:!1},i=Rc(t,e,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(t,e,s);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(n)),this._blurMaterial=rg(n,t,e)}return i}_compileMaterial(t){const e=new P(this._lodPlanes[0],t);this._renderer.compile(e,jr)}_sceneToCubeUV(t,e,s,i){const a=new os(90,1,e,s),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ec),h.toneMapping=Ks,h.autoClear=!1;const f=new wi({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new P(new jt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Ec),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Ro(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const s=this._renderer,i=t.mapping===ln||t.mapping===cn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const n=i?this._cubemapMaterial:this._equirectMaterial,r=new P(this._lodPlanes[0],n),a=n.uniforms;a.envMap.value=t;const l=this._cubeSize;Ro(e,0,0,3*l,2*l),s.setRenderTarget(e),s.render(r,jr)}_applyPMREM(t){const e=this._renderer,s=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let n=1;n<i;n++){const r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Tc[(i-n-1)%Tc.length];this._blur(t,n-1,n,r,a)}e.autoClear=s}_blur(t,e,s,i,n){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,s,i,"latitudinal",n),this._halfBlur(r,t,s,s,i,"longitudinal",n)}_halfBlur(t,e,s,i,n,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new P(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[s]-1,g=isFinite(n)?Math.PI/(2*f):2*Math.PI/(2*gi-1),v=n/g,m=isFinite(n)?1+Math.floor(h*v):gi;m>gi&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const p=[];let y=0;for(let w=0;w<gi;++w){const T=w/v,b=Math.exp(-T*T/2);p.push(b),w===0?y+=b:w<m&&(y+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-s;const M=this._sizeLods[i],A=3*M*(i>x-tn?i-x+tn:0),E=4*(this._cubeSize-M);Ro(e,A,E,3*M,2*M),l.setRenderTarget(e),l.render(u,jr)}}function og(o){const t=[],e=[],s=[];let i=o;const n=o-tn+1+bc.length;for(let r=0;r<n;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>o-tn?l=bc[r-o+tn-1]:r===0&&(l=0),s.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let E=0;E<f;E++){const w=E%3*2/3-1,T=E>2?0:-1,b=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];y.set(b,v*g*E),x.set(d,m*g*E);const S=[E,E,E,E,E,E];M.set(S,p*g*E)}const A=new Ue;A.setAttribute("position",new ys(y,v)),A.setAttribute("uv",new ys(x,m)),A.setAttribute("faceIndex",new ys(M,p)),t.push(A),i>tn&&i--}return{lodPlanes:t,sizeLods:e,sigmas:s}}function Rc(o,t,e){const s=new yi(o,t,e);return s.texture.mapping=hr,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ro(o,t,e,s,i){o.viewport.set(t,e,s,i),o.scissor.set(t,e,s,i)}function rg(o,t,e){const s=new Float32Array(gi),i=new N(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:js,depthTest:!1,depthWrite:!1})}function Cc(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:js,depthTest:!1,depthWrite:!1})}function Pc(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:js,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function ag(o){let t=new WeakMap,e=null;function s(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ra||l===Ca,h=l===ln||l===cn;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ac(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ac(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",n),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function n(a){const l=a.target;l.removeEventListener("dispose",n);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:s,dispose:r}}function lg(o){const t={};function e(s){if(t[s]!==void 0)return t[s];let i;switch(s){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(s)}return t[s]=i,i}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){const i=e(s);return i===null&&ji("THREE.WebGLRenderer: "+s+" extension not supported."),i}}}function cg(o,t,e,s){const i={},n=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=n.get(d);f&&(t.remove(f),n.delete(d)),s.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,M=y.length;x<M;x+=3){const A=y[x+0],E=y[x+1],w=y[x+2];d.push(A,E,E,w,w,A)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const A=x+0,E=x+1,w=x+2;d.push(A,E,E,w,w,A)}}else return;const m=new(wu(d)?Ru:Au)(d,1);m.version=v;const p=n.get(u);p&&t.remove(p),n.set(u,m)}function h(u){const d=n.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return n.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hg(o,t,e){let s;function i(d){s=d}let n,r;function a(d){n=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(s,f,n,d*r),e.update(f,s,1)}function c(d,f,g){g!==0&&(o.drawElementsInstanced(s,f,n,d*r,g),e.update(f,s,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,f,0,n,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,s,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(s,f,0,n,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,s,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ug(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(n,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(n/3);break;case o.LINES:e.lines+=a*(n/2);break;case o.LINE_STRIP:e.lines+=a*(n-1);break;case o.LINE_LOOP:e.lines+=a*n;break;case o.POINTS:e.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:s}}function dg(o,t,e){const s=new WeakMap,i=new Se;function n(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=s.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),s.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let A=a.attributes.position.count*M,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const w=new Float32Array(A*E*4*u),T=new bu(w,A,E,u);T.type=Is,T.needsUpdate=!0;const b=M*4;for(let D=0;D<u;D++){const G=p[D],k=y[D],O=x[D],$=A*E*4*D;for(let B=0;B<G.count;B++){const V=B*b;g===!0&&(i.fromBufferAttribute(G,B),w[$+V+0]=i.x,w[$+V+1]=i.y,w[$+V+2]=i.z,w[$+V+3]=0),v===!0&&(i.fromBufferAttribute(k,B),w[$+V+4]=i.x,w[$+V+5]=i.y,w[$+V+6]=i.z,w[$+V+7]=0),m===!0&&(i.fromBufferAttribute(O,B),w[$+V+8]=i.x,w[$+V+9]=i.y,w[$+V+10]=i.z,w[$+V+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new dt(A,E)},s.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",v),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:n}}function pg(o,t,e,s){let i=new WeakMap;function n(l){const c=s.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:n,dispose:r}}const Wu=new Le,Dc=new Iu(1,1),$u=new bu,Xu=new lp,Yu=new Du,Gc=[],Ic=[],Lc=new Float32Array(16),Nc=new Float32Array(9),Uc=new Float32Array(4);function vn(o,t,e){const s=o[0];if(s<=0||s>0)return o;const i=t*e;let n=Gc[i];if(n===void 0&&(n=new Float32Array(i),Gc[i]=n),t!==0){s.toArray(n,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(n,a)}return n}function Pe(o,t){if(o.length!==t.length)return!1;for(let e=0,s=o.length;e<s;e++)if(o[e]!==t[e])return!1;return!0}function De(o,t){for(let e=0,s=t.length;e<s;e++)o[e]=t[e]}function gr(o,t){let e=Ic[t];e===void 0&&(e=new Int32Array(t),Ic[t]=e);for(let s=0;s!==t;++s)e[s]=o.allocateTextureUnit();return e}function fg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function mg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;o.uniform2fv(this.addr,t),De(e,t)}}function gg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;o.uniform3fv(this.addr,t),De(e,t)}}function _g(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;o.uniform4fv(this.addr,t),De(e,t)}}function vg(o,t){const e=this.cache,s=t.elements;if(s===void 0){if(Pe(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,s))return;Uc.set(s),o.uniformMatrix2fv(this.addr,!1,Uc),De(e,s)}}function Mg(o,t){const e=this.cache,s=t.elements;if(s===void 0){if(Pe(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,s))return;Nc.set(s),o.uniformMatrix3fv(this.addr,!1,Nc),De(e,s)}}function xg(o,t){const e=this.cache,s=t.elements;if(s===void 0){if(Pe(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,s))return;Lc.set(s),o.uniformMatrix4fv(this.addr,!1,Lc),De(e,s)}}function yg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function wg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;o.uniform2iv(this.addr,t),De(e,t)}}function Sg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;o.uniform3iv(this.addr,t),De(e,t)}}function bg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;o.uniform4iv(this.addr,t),De(e,t)}}function Eg(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Tg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;o.uniform2uiv(this.addr,t),De(e,t)}}function Ag(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;o.uniform3uiv(this.addr,t),De(e,t)}}function Rg(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;o.uniform4uiv(this.addr,t),De(e,t)}}function Cg(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i);let n;this.type===o.SAMPLER_2D_SHADOW?(Dc.compareFunction=yu,n=Dc):n=Wu,e.setTexture2D(t||n,i)}function Pg(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i),e.setTexture3D(t||Xu,i)}function Dg(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i),e.setTextureCube(t||Yu,i)}function Gg(o,t,e){const s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(o.uniform1i(this.addr,i),s[0]=i),e.setTexture2DArray(t||$u,i)}function Ig(o){switch(o){case 5126:return fg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return Mg;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return wg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Lg(o,t){o.uniform1fv(this.addr,t)}function Ng(o,t){const e=vn(t,this.size,2);o.uniform2fv(this.addr,e)}function Ug(o,t){const e=vn(t,this.size,3);o.uniform3fv(this.addr,e)}function kg(o,t){const e=vn(t,this.size,4);o.uniform4fv(this.addr,e)}function Fg(o,t){const e=vn(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function Bg(o,t){const e=vn(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function Og(o,t){const e=vn(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function zg(o,t){o.uniform1iv(this.addr,t)}function Hg(o,t){o.uniform2iv(this.addr,t)}function Vg(o,t){o.uniform3iv(this.addr,t)}function Wg(o,t){o.uniform4iv(this.addr,t)}function $g(o,t){o.uniform1uiv(this.addr,t)}function Xg(o,t){o.uniform2uiv(this.addr,t)}function Yg(o,t){o.uniform3uiv(this.addr,t)}function qg(o,t){o.uniform4uiv(this.addr,t)}function Zg(o,t,e){const s=this.cache,i=t.length,n=gr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Wu,n[r])}function jg(o,t,e){const s=this.cache,i=t.length,n=gr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Xu,n[r])}function Kg(o,t,e){const s=this.cache,i=t.length,n=gr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Yu,n[r])}function Jg(o,t,e){const s=this.cache,i=t.length,n=gr(e,i);Pe(s,n)||(o.uniform1iv(this.addr,n),De(s,n));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||$u,n[r])}function Qg(o){switch(o){case 5126:return Lg;case 35664:return Ng;case 35665:return Ug;case 35666:return kg;case 35674:return Fg;case 35675:return Bg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return $g;case 36294:return Xg;case 36295:return Yg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Jg}}class t_{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}}class e_{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}}class s_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){const i=this.seq;for(let n=0,r=i.length;n!==r;++n){const a=i[n];a.setValue(t,e[a.id],s)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function kc(o,t){o.seq.push(t),o.map[t.id]=t}function i_(o,t,e){const s=o.name,i=s.length;for(ea.lastIndex=0;;){const n=ea.exec(s),r=ea.lastIndex;let a=n[1];const l=n[2]==="]",c=n[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){kc(e,c===void 0?new t_(a,o,t):new e_(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new s_(a),kc(e,u)),e=u}}}class Jo{constructor(t,e){this.seq=[],this.map={};const s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<s;++i){const n=t.getActiveUniform(e,i),r=t.getUniformLocation(e,n.name);i_(n,r,this)}}setValue(t,e,s,i){const n=this.map[e];n!==void 0&&n.setValue(t,s,i)}setOptional(t,e,s){const i=e[s];i!==void 0&&this.setValue(t,s,i)}static upload(t,e,s,i){for(let n=0,r=e.length;n!==r;++n){const a=e[n],l=s[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const s=[];for(let i=0,n=t.length;i!==n;++i){const r=t[i];r.id in e&&s.push(r)}return s}}function Fc(o,t,e){const s=o.createShader(t);return o.shaderSource(s,e),o.compileShader(s),s}const n_=37297;let o_=0;function r_(o,t){const e=o.split(`
`),s=[],i=Math.max(t-6,0),n=Math.min(t+6,e.length);for(let r=i;r<n;r++){const a=r+1;s.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return s.join(`
`)}const Bc=new Zt;function a_(o){ne._getMatrix(Bc,ne.workingColorSpace,o);const t=`mat3( ${Bc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(o)){case er:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Oc(o,t,e){const s=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(s&&i==="")return"";const n=/ERROR: 0:(\d+)/.exec(i);if(n){const r=parseInt(n[1]);return e.toUpperCase()+`

`+i+`

`+r_(o.getShaderSource(t),r)}else return i}function l_(o,t){const e=a_(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c_(o,t){let e;switch(t){case Ld:e="Linear";break;case Nd:e="Reinhard";break;case Ud:e="Cineon";break;case lu:e="ACESFilmic";break;case Fd:e="AgX";break;case Bd:e="Neutral";break;case kd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Co=new N;function h_(){ne.getLuminanceCoefficients(Co);const o=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ln).join(`
`)}function d_(o){const t=[];for(const e in o){const s=o[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function p_(o,t){const e={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){const n=o.getActiveAttrib(t,i),r=n.name;let a=1;n.type===o.FLOAT_MAT2&&(a=2),n.type===o.FLOAT_MAT3&&(a=3),n.type===o.FLOAT_MAT4&&(a=4),e[r]={type:n.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Ln(o){return o!==""}function zc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(o){return o.replace(f_,g_)}const m_=new Map;function g_(o,t){let e=Jt[t];if(e===void 0){const s=m_.get(t);if(s!==void 0)e=Jt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}const __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(o){return o.replace(__,v_)}function v_(o,t,e,s){let i="";for(let n=parseInt(t);n<parseInt(e);n++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return i}function Wc(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function M_(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ou?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Gs&&(t="SHADOWMAP_TYPE_VSM"),t}function x_(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ln:case cn:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y_(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case cn:t="ENVMAP_MODE_REFRACTION";break}return t}function w_(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case au:t="ENVMAP_BLENDING_MULTIPLY";break;case Gd:t="ENVMAP_BLENDING_MIX";break;case Id:t="ENVMAP_BLENDING_ADD";break}return t}function S_(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:s,maxMip:e}}function b_(o,t,e,s){const i=o.getContext(),n=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=M_(e),c=x_(e),h=y_(e),u=w_(e),d=S_(e),f=u_(e),g=d_(n),v=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ln).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ln).join(`
`),p.length>0&&(p+=`
`)):(m=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ln).join(`
`),p=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ks?"#define TONE_MAPPING":"",e.toneMapping!==Ks?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ks?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,l_("linearToOutputTexel",e.outputColorSpace),h_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ln).join(`
`)),r=ll(r),r=zc(r,e),r=Hc(r,e),a=ll(a),a=zc(a,e),a=Hc(a,e),r=Vc(r),a=Vc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+r,M=y+p+a,A=Fc(i,i.VERTEX_SHADER,x),E=Fc(i,i.FRAGMENT_SHADER,M);i.attachShader(v,A),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(D){if(o.debug.checkShaderErrors){const G=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(A).trim(),O=i.getShaderInfoLog(E).trim();let $=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,A,E);else{const V=Oc(i,A,"vertex"),F=Oc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+V+`
`+F)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||O==="")&&(B=!1);B&&(D.diagnostics={runnable:$,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(A),i.deleteShader(E),T=new Jo(i,v),b=p_(i,v)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,n_)),S},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let E_=0;class T_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,s=t.fragmentShader,i=this._getShaderStage(e),n=this._getShaderStage(s),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){const e=this.shaderCache;let s=e.get(t);return s===void 0&&(s=new A_(t),e.set(t,s)),s}}class A_{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}}function R_(o,t,e,s,i,n,r){const a=new Eu,l=new T_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,D,G,k){const O=G.fog,$=k.geometry,B=b.isMeshStandardMaterial?G.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),F=V&&V.mapping===hr?V.image.height:null,q=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mt=et!==void 0?et.length:0;let vt=0;$.morphAttributes.position!==void 0&&(vt=1),$.morphAttributes.normal!==void 0&&(vt=2),$.morphAttributes.color!==void 0&&(vt=3);let Gt,j,ct,yt;if(q){const ce=Ms[q];Gt=ce.vertexShader,j=ce.fragmentShader}else Gt=b.vertexShader,j=b.fragmentShader,l.update(b),ct=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);const rt=o.getRenderTarget(),It=o.state.buffers.depth.getReversed(),K=k.isInstancedMesh===!0,Mt=k.isBatchedMesh===!0,Ot=!!b.map,nt=!!b.matcap,ht=!!V,L=!!b.aoMap,kt=!!b.lightMap,lt=!!b.bumpMap,Et=!!b.normalMap,gt=!!b.displacementMap,Wt=!!b.emissiveMap,Tt=!!b.metalnessMap,I=!!b.roughnessMap,R=b.anisotropy>0,X=b.clearcoat>0,st=b.dispersion>0,at=b.iridescence>0,it=b.sheen>0,Bt=b.transmission>0,wt=R&&!!b.anisotropyMap,Ct=X&&!!b.clearcoatMap,te=X&&!!b.clearcoatNormalMap,ft=X&&!!b.clearcoatRoughnessMap,Lt=at&&!!b.iridescenceMap,Vt=at&&!!b.iridescenceThicknessMap,$t=it&&!!b.sheenColorMap,Nt=it&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Kt=!!b.specularColorMap,fe=!!b.specularIntensityMap,z=Bt&&!!b.transmissionMap,St=Bt&&!!b.thicknessMap,Q=!!b.gradientMap,ot=!!b.alphaMap,Rt=b.alphaTest>0,At=!!b.alphaHash,qt=!!b.extensions;let ye=Ks;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ye=o.toneMapping);const Fe={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:Gt,fragmentShader:j,defines:b.defines,customVertexShaderID:ct,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&k._colorsTexture!==null,instancing:K,instancingColor:K&&k.instanceColor!==null,instancingMorph:K&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:dn,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:nt,envMap:ht,envMapMode:ht&&V.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:kt,bumpMap:lt,normalMap:Et,displacementMap:d&&gt,emissiveMap:Wt,normalMapObjectSpace:Et&&b.normalMapType===Vd,normalMapTangentSpace:Et&&b.normalMapType===xu,metalnessMap:Tt,roughnessMap:I,anisotropy:R,anisotropyMap:wt,clearcoat:X,clearcoatMap:Ct,clearcoatNormalMap:te,clearcoatRoughnessMap:ft,dispersion:st,iridescence:at,iridescenceMap:Lt,iridescenceThicknessMap:Vt,sheen:it,sheenColorMap:$t,sheenRoughnessMap:Nt,specularMap:ee,specularColorMap:Kt,specularIntensityMap:fe,transmission:Bt,transmissionMap:z,thicknessMap:St,gradientMap:Q,opaque:b.transparent===!1&&b.blending===sn&&b.alphaToCoverage===!1,alphaMap:ot,alphaTest:Rt,alphaHash:At,combine:b.combine,mapUv:Ot&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:kt&&v(b.lightMap.channel),bumpMapUv:lt&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:gt&&v(b.displacementMap.channel),emissiveMapUv:Wt&&v(b.emissiveMap.channel),metalnessMapUv:Tt&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:wt&&v(b.anisotropyMap.channel),clearcoatMapUv:Ct&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:Kt&&v(b.specularColorMap.channel),specularIntensityMapUv:fe&&v(b.specularIntensityMap.channel),transmissionMapUv:z&&v(b.transmissionMap.channel),thicknessMapUv:St&&v(b.thicknessMap.channel),alphaMapUv:ot&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Et||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Ot||ot),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&D.length>0,shadowMapType:o.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:Wt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rs,flipSided:b.side===qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||Mt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(y(S,b),x(S,b),S.push(o.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const S=g[b.type];let D;if(S){const G=Ms[S];D=xp.clone(G.uniforms)}else D=b.uniforms;return D}function A(b,S){let D;for(let G=0,k=h.length;G<k;G++){const O=h[G];if(O.cacheKey===S){D=O,++D.usedTimes;break}}return D===void 0&&(D=new b_(o,S,b,n),h.push(D)),D}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:T}}function C_(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function s(r){o.delete(r)}function i(r,a,l){o.get(r)[a]=l}function n(){o=new WeakMap}return{has:t,get:e,remove:s,update:i,dispose:n}}function P_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function $c(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Xc(){const o=[];let t=0;const e=[],s=[],i=[];function n(){t=0,e.length=0,s.length=0,i.length=0}function r(u,d,f,g,v,m){let p=o[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},o[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?s.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?s.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||P_),s.length>1&&s.sort(d||$c),i.length>1&&i.sort(d||$c)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:s,transparent:i,init:n,push:a,unshift:l,finish:h,sort:c}}function D_(){let o=new WeakMap;function t(s,i){const n=o.get(s);let r;return n===void 0?(r=new Xc,o.set(s,[r])):i>=n.length?(r=new Xc,n.push(r)):r=n[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function G_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return o[t.id]=e,e}}}function I_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let L_=0;function N_(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function U_(o){const t=new G_,e=I_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new N);const i=new N,n=new ge,r=new ge;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)s.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,x=0,M=0,A=0,E=0,w=0;c.sort(N_);for(let b=0,S=c.length;b<S;b++){const D=c[b],G=D.color,k=D.intensity,O=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=G.r*k,u+=G.g*k,d+=G.b*k;else if(D.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(D.sh.coefficients[B],k);w++}else if(D.isDirectionalLight){const B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,F=e.get(D);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,s.directionalShadow[f]=F,s.directionalShadowMap[f]=$,s.directionalShadowMatrix[f]=D.shadow.matrix,y++}s.directional[f]=B,f++}else if(D.isSpotLight){const B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(G).multiplyScalar(k),B.distance=O,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,s.spot[v]=B;const V=D.shadow;if(D.map&&(s.spotLightMap[A]=D.map,A++,V.updateMatrices(D),D.castShadow&&E++),s.spotLightMatrix[v]=V.matrix,D.castShadow){const F=e.get(D);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,s.spotShadow[v]=F,s.spotShadowMap[v]=$,M++}v++}else if(D.isRectAreaLight){const B=t.get(D);B.color.copy(G).multiplyScalar(k),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),s.rectArea[m]=B,m++}else if(D.isPointLight){const B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const V=D.shadow,F=e.get(D);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,s.pointShadow[g]=F,s.pointShadowMap[g]=$,s.pointShadowMatrix[g]=D.shadow.matrix,x++}s.point[g]=B,g++}else if(D.isHemisphereLight){const B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(k),B.groundColor.copy(D.groundColor).multiplyScalar(k),s.hemi[p]=B,p++}}m>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=xt.LTC_FLOAT_1,s.rectAreaLTC2=xt.LTC_FLOAT_2):(s.rectAreaLTC1=xt.LTC_HALF_1,s.rectAreaLTC2=xt.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=u,s.ambient[2]=d;const T=s.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==x||T.numSpotShadows!==M||T.numSpotMaps!==A||T.numLightProbes!==w)&&(s.directional.length=f,s.spot.length=v,s.rectArea.length=m,s.point.length=g,s.hemi.length=p,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=x,s.pointShadowMap.length=x,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=x,s.spotLightMatrix.length=M+A-E,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=E,s.numLightProbes=w,T.directionalLength=f,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=x,T.numSpotShadows=M,T.numSpotMaps=A,T.numLightProbes=w,s.version=L_++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const M=s.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=s.spot[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const M=s.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),r.identity(),n.copy(x.matrixWorld),n.premultiply(m),r.extractRotation(n),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const M=s.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const M=s.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:s}}function Yc(o){const t=new U_(o),e=[],s=[];function i(h){c.camera=h,e.length=0,s.length=0}function n(h){e.push(h)}function r(h){s.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:n,pushShadow:r}}function k_(o){let t=new WeakMap;function e(i,n=0){const r=t.get(i);let a;return r===void 0?(a=new Yc(o),t.set(i,[a])):n>=r.length?(a=new Yc(o),r.push(a)):a=r[n],a}function s(){t=new WeakMap}return{get:e,dispose:s}}const F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`;function O_(o,t,e){let s=new bl;const i=new dt,n=new dt,r=new Se,a=new lf({depthPacking:Hd}),l=new cf,c={},h=e.maxTextureSize,u={[Js]:qe,[qe]:Js,[rs]:rs},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:F_,fragmentShader:B_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new ys(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new P(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let p=this.type;this.render=function(E,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=o.getRenderTarget(),S=o.getActiveCubeFace(),D=o.getActiveMipmapLevel(),G=o.state;G.setBlending(js),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=p!==Gs&&this.type===Gs,O=p===Gs&&this.type!==Gs;for(let $=0,B=E.length;$<B;$++){const V=E[$],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const q=F.getFrameExtents();if(i.multiply(q),n.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(n.x=Math.floor(h/q.x),i.x=n.x*q.x,F.mapSize.x=n.x),i.y>h&&(n.y=Math.floor(h/q.y),i.y=n.y*q.y,F.mapSize.y=n.y)),F.map===null||k===!0||O===!0){const mt=this.type!==Gs?{minFilter:ts,magFilter:ts}:{};F.map!==null&&F.map.dispose(),F.map=new yi(i.x,i.y,mt),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}o.setRenderTarget(F.map),o.clear();const et=F.getViewportCount();for(let mt=0;mt<et;mt++){const vt=F.getViewport(mt);r.set(n.x*vt.x,n.y*vt.y,n.x*vt.z,n.y*vt.w),G.viewport(r),F.updateMatrices(V,mt),s=F.getFrustum(),M(w,T,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Gs&&y(F,T),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,o.setRenderTarget(b,S,D)};function y(E,w){const T=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new yi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,o.setRenderTarget(E.mapPass),o.clear(),o.renderBufferDirect(w,null,T,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,o.setRenderTarget(E.map),o.clear(),o.renderBufferDirect(w,null,T,f,v,null)}function x(E,w,T,b){let S=null;const D=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)S=D;else if(S=T.isPointLight===!0?l:a,o.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const G=S.uuid,k=w.uuid;let O=c[G];O===void 0&&(O={},c[G]=O);let $=O[k];$===void 0&&($=S.clone(),O[k]=$,w.addEventListener("dispose",A)),S=$}if(S.visible=w.visible,S.wireframe=w.wireframe,b===Gs?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=o.properties.get(S);G.light=T}return S}function M(E,w,T,b,S){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Gs)&&(!E.frustumCulled||s.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const k=t.update(E),O=E.material;if(Array.isArray(O)){const $=k.groups;for(let B=0,V=$.length;B<V;B++){const F=$[B],q=O[F.materialIndex];if(q&&q.visible){const et=x(E,q,b,S);E.onBeforeShadow(o,E,w,T,k,et,F),o.renderBufferDirect(T,null,k,et,E,F),E.onAfterShadow(o,E,w,T,k,et,F)}}}else if(O.visible){const $=x(E,O,b,S);E.onBeforeShadow(o,E,w,T,k,$,null),o.renderBufferDirect(T,null,k,$,E,null),E.onAfterShadow(o,E,w,T,k,$,null)}}const G=E.children;for(let k=0,O=G.length;k<O;k++)M(G[k],w,T,b,S)}function A(E){E.target.removeEventListener("dispose",A);for(const T in c){const b=c[T],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const z_={[ya]:wa,[Sa]:Ta,[ba]:Aa,[an]:Ea,[wa]:ya,[Ta]:Sa,[Aa]:ba,[Ea]:an};function H_(o,t){function e(){let z=!1;const St=new Se;let Q=null;const ot=new Se(0,0,0,0);return{setMask:function(Rt){Q!==Rt&&!z&&(o.colorMask(Rt,Rt,Rt,Rt),Q=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,At,qt,ye,Fe){Fe===!0&&(Rt*=ye,At*=ye,qt*=ye),St.set(Rt,At,qt,ye),ot.equals(St)===!1&&(o.clearColor(Rt,At,qt,ye),ot.copy(St))},reset:function(){z=!1,Q=null,ot.set(-1,0,0,0)}}}function s(){let z=!1,St=!1,Q=null,ot=null,Rt=null;return{setReversed:function(At){if(St!==At){const qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const ye=Rt;Rt=null,this.setClear(ye)}St=At},getReversed:function(){return St},setTest:function(At){At?rt(o.DEPTH_TEST):It(o.DEPTH_TEST)},setMask:function(At){Q!==At&&!z&&(o.depthMask(At),Q=At)},setFunc:function(At){if(St&&(At=z_[At]),ot!==At){switch(At){case ya:o.depthFunc(o.NEVER);break;case wa:o.depthFunc(o.ALWAYS);break;case Sa:o.depthFunc(o.LESS);break;case an:o.depthFunc(o.LEQUAL);break;case ba:o.depthFunc(o.EQUAL);break;case Ea:o.depthFunc(o.GEQUAL);break;case Ta:o.depthFunc(o.GREATER);break;case Aa:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ot=At}},setLocked:function(At){z=At},setClear:function(At){Rt!==At&&(St&&(At=1-At),o.clearDepth(At),Rt=At)},reset:function(){z=!1,Q=null,ot=null,Rt=null,St=!1}}}function i(){let z=!1,St=null,Q=null,ot=null,Rt=null,At=null,qt=null,ye=null,Fe=null;return{setTest:function(ce){z||(ce?rt(o.STENCIL_TEST):It(o.STENCIL_TEST))},setMask:function(ce){St!==ce&&!z&&(o.stencilMask(ce),St=ce)},setFunc:function(ce,cs,bs){(Q!==ce||ot!==cs||Rt!==bs)&&(o.stencilFunc(ce,cs,bs),Q=ce,ot=cs,Rt=bs)},setOp:function(ce,cs,bs){(At!==ce||qt!==cs||ye!==bs)&&(o.stencilOp(ce,cs,bs),At=ce,qt=cs,ye=bs)},setLocked:function(ce){z=ce},setClear:function(ce){Fe!==ce&&(o.clearStencil(ce),Fe=ce)},reset:function(){z=!1,St=null,Q=null,ot=null,Rt=null,At=null,qt=null,ye=null,Fe=null}}}const n=new e,r=new s,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,M=null,A=null,E=null,w=new Dt(0,0,0),T=0,b=!1,S=null,D=null,G=null,k=null,O=null;const $=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,V=0;const F=o.getParameter(o.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=V>=2);let q=null,et={};const mt=o.getParameter(o.SCISSOR_BOX),vt=o.getParameter(o.VIEWPORT),Gt=new Se().fromArray(mt),j=new Se().fromArray(vt);function ct(z,St,Q,ot){const Rt=new Uint8Array(4),At=o.createTexture();o.bindTexture(z,At),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let qt=0;qt<Q;qt++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(St,0,o.RGBA,1,1,ot,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(St+qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return At}const yt={};yt[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(o.DEPTH_TEST),r.setFunc(an),lt(!1),Et(zl),rt(o.CULL_FACE),L(js);function rt(z){h[z]!==!0&&(o.enable(z),h[z]=!0)}function It(z){h[z]!==!1&&(o.disable(z),h[z]=!1)}function K(z,St){return u[z]!==St?(o.bindFramebuffer(z,St),u[z]=St,z===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=St),z===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=St),!0):!1}function Mt(z,St){let Q=f,ot=!1;if(z){Q=d.get(St),Q===void 0&&(Q=[],d.set(St,Q));const Rt=z.textures;if(Q.length!==Rt.length||Q[0]!==o.COLOR_ATTACHMENT0){for(let At=0,qt=Rt.length;At<qt;At++)Q[At]=o.COLOR_ATTACHMENT0+At;Q.length=Rt.length,ot=!0}}else Q[0]!==o.BACK&&(Q[0]=o.BACK,ot=!0);ot&&o.drawBuffers(Q)}function Ot(z){return g!==z?(o.useProgram(z),g=z,!0):!1}const nt={[mi]:o.FUNC_ADD,[md]:o.FUNC_SUBTRACT,[gd]:o.FUNC_REVERSE_SUBTRACT};nt[_d]=o.MIN,nt[vd]=o.MAX;const ht={[Md]:o.ZERO,[xd]:o.ONE,[yd]:o.SRC_COLOR,[Ma]:o.SRC_ALPHA,[Ad]:o.SRC_ALPHA_SATURATE,[Ed]:o.DST_COLOR,[Sd]:o.DST_ALPHA,[wd]:o.ONE_MINUS_SRC_COLOR,[xa]:o.ONE_MINUS_SRC_ALPHA,[Td]:o.ONE_MINUS_DST_COLOR,[bd]:o.ONE_MINUS_DST_ALPHA,[Rd]:o.CONSTANT_COLOR,[Cd]:o.ONE_MINUS_CONSTANT_COLOR,[Pd]:o.CONSTANT_ALPHA,[Dd]:o.ONE_MINUS_CONSTANT_ALPHA};function L(z,St,Q,ot,Rt,At,qt,ye,Fe,ce){if(z===js){v===!0&&(It(o.BLEND),v=!1);return}if(v===!1&&(rt(o.BLEND),v=!0),z!==fd){if(z!==m||ce!==b){if((p!==mi||M!==mi)&&(o.blendEquation(o.FUNC_ADD),p=mi,M=mi),ce)switch(z){case sn:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Hl:o.blendFunc(o.ONE,o.ONE);break;case Vl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Wl:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case sn:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Hl:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Vl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Wl:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,x=null,A=null,E=null,w.set(0,0,0),T=0,m=z,b=ce}return}Rt=Rt||St,At=At||Q,qt=qt||ot,(St!==p||Rt!==M)&&(o.blendEquationSeparate(nt[St],nt[Rt]),p=St,M=Rt),(Q!==y||ot!==x||At!==A||qt!==E)&&(o.blendFuncSeparate(ht[Q],ht[ot],ht[At],ht[qt]),y=Q,x=ot,A=At,E=qt),(ye.equals(w)===!1||Fe!==T)&&(o.blendColor(ye.r,ye.g,ye.b,Fe),w.copy(ye),T=Fe),m=z,b=!1}function kt(z,St){z.side===rs?It(o.CULL_FACE):rt(o.CULL_FACE);let Q=z.side===qe;St&&(Q=!Q),lt(Q),z.blending===sn&&z.transparent===!1?L(js):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),n.setMask(z.colorWrite);const ot=z.stencilWrite;a.setTest(ot),ot&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Wt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):It(o.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){S!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),S=z)}function Et(z){z!==dd?(rt(o.CULL_FACE),z!==D&&(z===zl?o.cullFace(o.BACK):z===pd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):It(o.CULL_FACE),D=z}function gt(z){z!==G&&(B&&o.lineWidth(z),G=z)}function Wt(z,St,Q){z?(rt(o.POLYGON_OFFSET_FILL),(k!==St||O!==Q)&&(o.polygonOffset(St,Q),k=St,O=Q)):It(o.POLYGON_OFFSET_FILL)}function Tt(z){z?rt(o.SCISSOR_TEST):It(o.SCISSOR_TEST)}function I(z){z===void 0&&(z=o.TEXTURE0+$-1),q!==z&&(o.activeTexture(z),q=z)}function R(z,St,Q){Q===void 0&&(q===null?Q=o.TEXTURE0+$-1:Q=q);let ot=et[Q];ot===void 0&&(ot={type:void 0,texture:void 0},et[Q]=ot),(ot.type!==z||ot.texture!==St)&&(q!==Q&&(o.activeTexture(Q),q=Q),o.bindTexture(z,St||yt[z]),ot.type=z,ot.texture=St)}function X(){const z=et[q];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{o.compressedTexImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{o.compressedTexImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{o.texSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{o.texSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{o.texStorage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{o.texStorage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{o.texImage2D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{o.texImage3D.apply(o,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(z){Gt.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),Gt.copy(z))}function Nt(z){j.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function ee(z,St){let Q=c.get(St);Q===void 0&&(Q=new WeakMap,c.set(St,Q));let ot=Q.get(z);ot===void 0&&(ot=o.getUniformBlockIndex(St,z.name),Q.set(z,ot))}function Kt(z,St){const ot=c.get(St).get(z);l.get(St)!==ot&&(o.uniformBlockBinding(St,ot,z.__bindingPointIndex),l.set(St,ot))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},q=null,et={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,M=null,A=null,E=null,w=new Dt(0,0,0),T=0,b=!1,S=null,D=null,G=null,k=null,O=null,Gt.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),n.reset(),r.reset(),a.reset()}return{buffers:{color:n,depth:r,stencil:a},enable:rt,disable:It,bindFramebuffer:K,drawBuffers:Mt,useProgram:Ot,setBlending:L,setMaterial:kt,setFlipSided:lt,setCullFace:Et,setLineWidth:gt,setPolygonOffset:Wt,setScissorTest:Tt,activeTexture:I,bindTexture:R,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:at,texImage2D:Lt,texImage3D:Vt,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:te,texStorage3D:ft,texSubImage2D:it,texSubImage3D:Bt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ct,scissor:$t,viewport:Nt,reset:fe}}function V_(o,t,e,s,i,n,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return f?new OffscreenCanvas(I,R):ir("canvas")}function v(I,R,X){let st=1;const at=Tt(I);if((at.width>X||at.height>X)&&(st=X/Math.max(at.width,at.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const it=Math.floor(st*at.width),Bt=Math.floor(st*at.height);u===void 0&&(u=g(it,Bt));const wt=R?g(it,Bt):u;return wt.width=it,wt.height=Bt,wt.getContext("2d").drawImage(I,0,0,it,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+it+"x"+Bt+")."),wt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){o.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function x(I,R,X,st,at=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let it=R;if(R===o.RED&&(X===o.FLOAT&&(it=o.R32F),X===o.HALF_FLOAT&&(it=o.R16F),X===o.UNSIGNED_BYTE&&(it=o.R8)),R===o.RED_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.R8UI),X===o.UNSIGNED_SHORT&&(it=o.R16UI),X===o.UNSIGNED_INT&&(it=o.R32UI),X===o.BYTE&&(it=o.R8I),X===o.SHORT&&(it=o.R16I),X===o.INT&&(it=o.R32I)),R===o.RG&&(X===o.FLOAT&&(it=o.RG32F),X===o.HALF_FLOAT&&(it=o.RG16F),X===o.UNSIGNED_BYTE&&(it=o.RG8)),R===o.RG_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.RG8UI),X===o.UNSIGNED_SHORT&&(it=o.RG16UI),X===o.UNSIGNED_INT&&(it=o.RG32UI),X===o.BYTE&&(it=o.RG8I),X===o.SHORT&&(it=o.RG16I),X===o.INT&&(it=o.RG32I)),R===o.RGB_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.RGB8UI),X===o.UNSIGNED_SHORT&&(it=o.RGB16UI),X===o.UNSIGNED_INT&&(it=o.RGB32UI),X===o.BYTE&&(it=o.RGB8I),X===o.SHORT&&(it=o.RGB16I),X===o.INT&&(it=o.RGB32I)),R===o.RGBA_INTEGER&&(X===o.UNSIGNED_BYTE&&(it=o.RGBA8UI),X===o.UNSIGNED_SHORT&&(it=o.RGBA16UI),X===o.UNSIGNED_INT&&(it=o.RGBA32UI),X===o.BYTE&&(it=o.RGBA8I),X===o.SHORT&&(it=o.RGBA16I),X===o.INT&&(it=o.RGBA32I)),R===o.RGB&&X===o.UNSIGNED_INT_5_9_9_9_REV&&(it=o.RGB9_E5),R===o.RGBA){const Bt=at?er:ne.getTransfer(st);X===o.FLOAT&&(it=o.RGBA32F),X===o.HALF_FLOAT&&(it=o.RGBA16F),X===o.UNSIGNED_BYTE&&(it=Bt===ue?o.SRGB8_ALPHA8:o.RGBA8),X===o.UNSIGNED_SHORT_4_4_4_4&&(it=o.RGBA4),X===o.UNSIGNED_SHORT_5_5_5_1&&(it=o.RGB5_A1)}return(it===o.R16F||it===o.R32F||it===o.RG16F||it===o.RG32F||it===o.RGBA16F||it===o.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(I,R){let X;return I?R===null||R===xi||R===hn?X=o.DEPTH24_STENCIL8:R===Is?X=o.DEPTH32F_STENCIL8:R===zn&&(X=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===xi||R===hn?X=o.DEPTH_COMPONENT24:R===Is?X=o.DEPTH_COMPONENT32F:R===zn&&(X=o.DEPTH_COMPONENT16),X}function A(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ts&&I.minFilter!==xs?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function E(I){const R=I.target;R.removeEventListener("dispose",E),T(R),R.isVideoTexture&&h.delete(R)}function w(I){const R=I.target;R.removeEventListener("dispose",w),S(R)}function T(I){const R=s.get(I);if(R.__webglInit===void 0)return;const X=I.source,st=d.get(X);if(st){const at=st[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(I),Object.keys(st).length===0&&d.delete(X)}s.remove(I)}function b(I){const R=s.get(I);o.deleteTexture(R.__webglTexture);const X=I.source,st=d.get(X);delete st[R.__cacheKey],r.memory.textures--}function S(I){const R=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(R.__webglFramebuffer[st]))for(let at=0;at<R.__webglFramebuffer[st].length;at++)o.deleteFramebuffer(R.__webglFramebuffer[st][at]);else o.deleteFramebuffer(R.__webglFramebuffer[st]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[st])}else{if(Array.isArray(R.__webglFramebuffer))for(let st=0;st<R.__webglFramebuffer.length;st++)o.deleteFramebuffer(R.__webglFramebuffer[st]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let st=0;st<R.__webglColorRenderbuffer.length;st++)R.__webglColorRenderbuffer[st]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[st]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=I.textures;for(let st=0,at=X.length;st<at;st++){const it=s.get(X[st]);it.__webglTexture&&(o.deleteTexture(it.__webglTexture),r.memory.textures--),s.remove(X[st])}s.remove(I)}let D=0;function G(){D=0}function k(){const I=D;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),D+=1,I}function O(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function $(I,R){const X=s.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){const st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,I,R);return}}e.bindTexture(o.TEXTURE_2D,X.__webglTexture,o.TEXTURE0+R)}function B(I,R){const X=s.get(I);if(I.version>0&&X.__version!==I.version){j(X,I,R);return}e.bindTexture(o.TEXTURE_2D_ARRAY,X.__webglTexture,o.TEXTURE0+R)}function V(I,R){const X=s.get(I);if(I.version>0&&X.__version!==I.version){j(X,I,R);return}e.bindTexture(o.TEXTURE_3D,X.__webglTexture,o.TEXTURE0+R)}function F(I,R){const X=s.get(I);if(I.version>0&&X.__version!==I.version){ct(X,I,R);return}e.bindTexture(o.TEXTURE_CUBE_MAP,X.__webglTexture,o.TEXTURE0+R)}const q={[Pa]:o.REPEAT,[vi]:o.CLAMP_TO_EDGE,[Da]:o.MIRRORED_REPEAT},et={[ts]:o.NEAREST,[Od]:o.NEAREST_MIPMAP_NEAREST,[to]:o.NEAREST_MIPMAP_LINEAR,[xs]:o.LINEAR,[wr]:o.LINEAR_MIPMAP_NEAREST,[Mi]:o.LINEAR_MIPMAP_LINEAR},mt={[Wd]:o.NEVER,[jd]:o.ALWAYS,[$d]:o.LESS,[yu]:o.LEQUAL,[Xd]:o.EQUAL,[Zd]:o.GEQUAL,[Yd]:o.GREATER,[qd]:o.NOTEQUAL};function vt(I,R){if(R.type===Is&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===xs||R.magFilter===wr||R.magFilter===to||R.magFilter===Mi||R.minFilter===xs||R.minFilter===wr||R.minFilter===to||R.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,q[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,q[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,q[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,et[R.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,et[R.minFilter]),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,mt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ts||R.minFilter!==to&&R.minFilter!==Mi||R.type===Is&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Gt(I,R){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",E));const st=R.source;let at=d.get(st);at===void 0&&(at={},d.set(st,at));const it=O(R);if(it!==I.__cacheKey){at[it]===void 0&&(at[it]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,X=!0),at[it].usedTimes++;const Bt=at[I.__cacheKey];Bt!==void 0&&(at[I.__cacheKey].usedTimes--,Bt.usedTimes===0&&b(R)),I.__cacheKey=it,I.__webglTexture=at[it].texture}return X}function j(I,R,X){let st=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(st=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(st=o.TEXTURE_3D);const at=Gt(I,R),it=R.source;e.bindTexture(st,I.__webglTexture,o.TEXTURE0+X);const Bt=s.get(it);if(it.version!==Bt.__version||at===!0){e.activeTexture(o.TEXTURE0+X);const wt=ne.getPrimaries(ne.workingColorSpace),Ct=R.colorSpace===Zs?null:ne.getPrimaries(R.colorSpace),te=R.colorSpace===Zs||wt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ft=v(R.image,!1,i.maxTextureSize);ft=Wt(R,ft);const Lt=n.convert(R.format,R.colorSpace),Vt=n.convert(R.type);let $t=x(R.internalFormat,Lt,Vt,R.colorSpace,R.isVideoTexture);vt(st,R);let Nt;const ee=R.mipmaps,Kt=R.isVideoTexture!==!0,fe=Bt.__version===void 0||at===!0,z=it.dataReady,St=A(R,ft);if(R.isDepthTexture)$t=M(R.format===un,R.type),fe&&(Kt?e.texStorage2D(o.TEXTURE_2D,1,$t,ft.width,ft.height):e.texImage2D(o.TEXTURE_2D,0,$t,ft.width,ft.height,0,Lt,Vt,null));else if(R.isDataTexture)if(ee.length>0){Kt&&fe&&e.texStorage2D(o.TEXTURE_2D,St,$t,ee[0].width,ee[0].height);for(let Q=0,ot=ee.length;Q<ot;Q++)Nt=ee[Q],Kt?z&&e.texSubImage2D(o.TEXTURE_2D,Q,0,0,Nt.width,Nt.height,Lt,Vt,Nt.data):e.texImage2D(o.TEXTURE_2D,Q,$t,Nt.width,Nt.height,0,Lt,Vt,Nt.data);R.generateMipmaps=!1}else Kt?(fe&&e.texStorage2D(o.TEXTURE_2D,St,$t,ft.width,ft.height),z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,ft.width,ft.height,Lt,Vt,ft.data)):e.texImage2D(o.TEXTURE_2D,0,$t,ft.width,ft.height,0,Lt,Vt,ft.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Kt&&fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,St,$t,ee[0].width,ee[0].height,ft.depth);for(let Q=0,ot=ee.length;Q<ot;Q++)if(Nt=ee[Q],R.format!==fs)if(Lt!==null)if(Kt){if(z)if(R.layerUpdates.size>0){const Rt=Sc(Nt.width,Nt.height,R.format,R.type);for(const At of R.layerUpdates){const qt=Nt.data.subarray(At*Rt/Nt.data.BYTES_PER_ELEMENT,(At+1)*Rt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Q,0,0,At,Nt.width,Nt.height,1,Lt,qt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Q,0,0,0,Nt.width,Nt.height,ft.depth,Lt,Nt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Q,$t,Nt.width,Nt.height,ft.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?z&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Q,0,0,0,Nt.width,Nt.height,ft.depth,Lt,Vt,Nt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Q,$t,Nt.width,Nt.height,ft.depth,0,Lt,Vt,Nt.data)}else{Kt&&fe&&e.texStorage2D(o.TEXTURE_2D,St,$t,ee[0].width,ee[0].height);for(let Q=0,ot=ee.length;Q<ot;Q++)Nt=ee[Q],R.format!==fs?Lt!==null?Kt?z&&e.compressedTexSubImage2D(o.TEXTURE_2D,Q,0,0,Nt.width,Nt.height,Lt,Nt.data):e.compressedTexImage2D(o.TEXTURE_2D,Q,$t,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?z&&e.texSubImage2D(o.TEXTURE_2D,Q,0,0,Nt.width,Nt.height,Lt,Vt,Nt.data):e.texImage2D(o.TEXTURE_2D,Q,$t,Nt.width,Nt.height,0,Lt,Vt,Nt.data)}else if(R.isDataArrayTexture)if(Kt){if(fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,St,$t,ft.width,ft.height,ft.depth),z)if(R.layerUpdates.size>0){const Q=Sc(ft.width,ft.height,R.format,R.type);for(const ot of R.layerUpdates){const Rt=ft.data.subarray(ot*Q/ft.data.BYTES_PER_ELEMENT,(ot+1)*Q/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ot,ft.width,ft.height,1,Lt,Vt,Rt)}R.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Vt,ft.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,ft.width,ft.height,ft.depth,0,Lt,Vt,ft.data);else if(R.isData3DTexture)Kt?(fe&&e.texStorage3D(o.TEXTURE_3D,St,$t,ft.width,ft.height,ft.depth),z&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Vt,ft.data)):e.texImage3D(o.TEXTURE_3D,0,$t,ft.width,ft.height,ft.depth,0,Lt,Vt,ft.data);else if(R.isFramebufferTexture){if(fe)if(Kt)e.texStorage2D(o.TEXTURE_2D,St,$t,ft.width,ft.height);else{let Q=ft.width,ot=ft.height;for(let Rt=0;Rt<St;Rt++)e.texImage2D(o.TEXTURE_2D,Rt,$t,Q,ot,0,Lt,Vt,null),Q>>=1,ot>>=1}}else if(ee.length>0){if(Kt&&fe){const Q=Tt(ee[0]);e.texStorage2D(o.TEXTURE_2D,St,$t,Q.width,Q.height)}for(let Q=0,ot=ee.length;Q<ot;Q++)Nt=ee[Q],Kt?z&&e.texSubImage2D(o.TEXTURE_2D,Q,0,0,Lt,Vt,Nt):e.texImage2D(o.TEXTURE_2D,Q,$t,Lt,Vt,Nt);R.generateMipmaps=!1}else if(Kt){if(fe){const Q=Tt(ft);e.texStorage2D(o.TEXTURE_2D,St,$t,Q.width,Q.height)}z&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,Vt,ft)}else e.texImage2D(o.TEXTURE_2D,0,$t,Lt,Vt,ft);m(R)&&p(st),Bt.__version=it.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ct(I,R,X){if(R.image.length!==6)return;const st=Gt(I,R),at=R.source;e.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+X);const it=s.get(at);if(at.version!==it.__version||st===!0){e.activeTexture(o.TEXTURE0+X);const Bt=ne.getPrimaries(ne.workingColorSpace),wt=R.colorSpace===Zs?null:ne.getPrimaries(R.colorSpace),Ct=R.colorSpace===Zs||Bt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const te=R.isCompressedTexture||R.image[0].isCompressedTexture,ft=R.image[0]&&R.image[0].isDataTexture,Lt=[];for(let ot=0;ot<6;ot++)!te&&!ft?Lt[ot]=v(R.image[ot],!0,i.maxCubemapSize):Lt[ot]=ft?R.image[ot].image:R.image[ot],Lt[ot]=Wt(R,Lt[ot]);const Vt=Lt[0],$t=n.convert(R.format,R.colorSpace),Nt=n.convert(R.type),ee=x(R.internalFormat,$t,Nt,R.colorSpace),Kt=R.isVideoTexture!==!0,fe=it.__version===void 0||st===!0,z=at.dataReady;let St=A(R,Vt);vt(o.TEXTURE_CUBE_MAP,R);let Q;if(te){Kt&&fe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,St,ee,Vt.width,Vt.height);for(let ot=0;ot<6;ot++){Q=Lt[ot].mipmaps;for(let Rt=0;Rt<Q.length;Rt++){const At=Q[Rt];R.format!==fs?$t!==null?Kt?z&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,At.width,At.height,$t,At.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,ee,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,At.width,At.height,$t,Nt,At.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,ee,At.width,At.height,0,$t,Nt,At.data)}}}else{if(Q=R.mipmaps,Kt&&fe){Q.length>0&&St++;const ot=Tt(Lt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,St,ee,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ft){Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Lt[ot].width,Lt[ot].height,$t,Nt,Lt[ot].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,Lt[ot].width,Lt[ot].height,0,$t,Nt,Lt[ot].data);for(let Rt=0;Rt<Q.length;Rt++){const qt=Q[Rt].image[ot].image;Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,qt.width,qt.height,$t,Nt,qt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,ee,qt.width,qt.height,0,$t,Nt,qt.data)}}else{Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,$t,Nt,Lt[ot]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,$t,Nt,Lt[ot]);for(let Rt=0;Rt<Q.length;Rt++){const At=Q[Rt];Kt?z&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,$t,Nt,At.image[ot]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,ee,$t,Nt,At.image[ot])}}}m(R)&&p(o.TEXTURE_CUBE_MAP),it.__version=at.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function yt(I,R,X,st,at,it){const Bt=n.convert(X.format,X.colorSpace),wt=n.convert(X.type),Ct=x(X.internalFormat,Bt,wt,X.colorSpace),te=s.get(R),ft=s.get(X);if(ft.__renderTarget=R,!te.__hasExternalTextures){const Lt=Math.max(1,R.width>>it),Vt=Math.max(1,R.height>>it);at===o.TEXTURE_3D||at===o.TEXTURE_2D_ARRAY?e.texImage3D(at,it,Ct,Lt,Vt,R.depth,0,Bt,wt,null):e.texImage2D(at,it,Ct,Lt,Vt,0,Bt,wt,null)}e.bindFramebuffer(o.FRAMEBUFFER,I),Et(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,st,at,ft.__webglTexture,0,lt(R)):(at===o.TEXTURE_2D||at>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,st,at,ft.__webglTexture,it),e.bindFramebuffer(o.FRAMEBUFFER,null)}function rt(I,R,X){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer){const st=R.depthTexture,at=st&&st.isDepthTexture?st.type:null,it=M(R.stencilBuffer,at),Bt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=lt(R);Et(R)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,it,R.width,R.height):X?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,it,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,it,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,I)}else{const st=R.textures;for(let at=0;at<st.length;at++){const it=st[at],Bt=n.convert(it.format,it.colorSpace),wt=n.convert(it.type),Ct=x(it.internalFormat,Bt,wt,it.colorSpace),te=lt(R);X&&Et(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Ct,R.width,R.height):Et(R)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,te,Ct,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Ct,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function It(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=s.get(R.depthTexture);st.__renderTarget=R,(!st.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),$(R.depthTexture,0);const at=st.__webglTexture,it=lt(R);if(R.depthTexture.format===nn)Et(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,at,0,it):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,at,0);else if(R.depthTexture.format===un)Et(R)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,at,0,it):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function K(I){const R=s.get(I),X=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const st=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),st){const at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,st.removeEventListener("dispose",at)};st.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=st}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");It(R.__webglFramebuffer,I)}else if(X){R.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[st]),R.__webglDepthbuffer[st]===void 0)R.__webglDepthbuffer[st]=o.createRenderbuffer(),rt(R.__webglDepthbuffer[st],I,!1);else{const at=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer[st];o.bindRenderbuffer(o.RENDERBUFFER,it),o.framebufferRenderbuffer(o.FRAMEBUFFER,at,o.RENDERBUFFER,it)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),rt(R.__webglDepthbuffer,I,!1);else{const st=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,at=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,at),o.framebufferRenderbuffer(o.FRAMEBUFFER,st,o.RENDERBUFFER,at)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Mt(I,R,X){const st=s.get(I);R!==void 0&&yt(st.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),X!==void 0&&K(I)}function Ot(I){const R=I.texture,X=s.get(I),st=s.get(R);I.addEventListener("dispose",w);const at=I.textures,it=I.isWebGLCubeRenderTarget===!0,Bt=at.length>1;if(Bt||(st.__webglTexture===void 0&&(st.__webglTexture=o.createTexture()),st.__version=R.version,r.memory.textures++),it){X.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[wt]=[];for(let Ct=0;Ct<R.mipmaps.length;Ct++)X.__webglFramebuffer[wt][Ct]=o.createFramebuffer()}else X.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let wt=0;wt<R.mipmaps.length;wt++)X.__webglFramebuffer[wt]=o.createFramebuffer()}else X.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let wt=0,Ct=at.length;wt<Ct;wt++){const te=s.get(at[wt]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),r.memory.textures++)}if(I.samples>0&&Et(I)===!1){X.__webglMultisampledFramebuffer=o.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let wt=0;wt<at.length;wt++){const Ct=at[wt];X.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,X.__webglColorRenderbuffer[wt]);const te=n.convert(Ct.format,Ct.colorSpace),ft=n.convert(Ct.type),Lt=x(Ct.internalFormat,te,ft,Ct.colorSpace,I.isXRRenderTarget===!0),Vt=lt(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Vt,Lt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,X.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=o.createRenderbuffer(),rt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(it){e.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture),vt(o.TEXTURE_CUBE_MAP,R);for(let wt=0;wt<6;wt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ct=0;Ct<R.mipmaps.length;Ct++)yt(X.__webglFramebuffer[wt][Ct],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ct);else yt(X.__webglFramebuffer[wt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(R)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let wt=0,Ct=at.length;wt<Ct;wt++){const te=at[wt],ft=s.get(te);e.bindTexture(o.TEXTURE_2D,ft.__webglTexture),vt(o.TEXTURE_2D,te),yt(X.__webglFramebuffer,I,te,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,0),m(te)&&p(o.TEXTURE_2D)}e.unbindTexture()}else{let wt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(wt,st.__webglTexture),vt(wt,R),R.mipmaps&&R.mipmaps.length>0)for(let Ct=0;Ct<R.mipmaps.length;Ct++)yt(X.__webglFramebuffer[Ct],I,R,o.COLOR_ATTACHMENT0,wt,Ct);else yt(X.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,wt,0);m(R)&&p(wt),e.unbindTexture()}I.depthBuffer&&K(I)}function nt(I){const R=I.textures;for(let X=0,st=R.length;X<st;X++){const at=R[X];if(m(at)){const it=y(I),Bt=s.get(at).__webglTexture;e.bindTexture(it,Bt),p(it),e.unbindTexture()}}}const ht=[],L=[];function kt(I){if(I.samples>0){if(Et(I)===!1){const R=I.textures,X=I.width,st=I.height;let at=o.COLOR_BUFFER_BIT;const it=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=s.get(I),wt=R.length>1;if(wt)for(let Ct=0;Ct<R.length;Ct++)e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ct=0;Ct<R.length;Ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ct]);const te=s.get(R[Ct]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,te,0)}o.blitFramebuffer(0,0,X,st,0,0,X,st,at,o.NEAREST),l===!0&&(ht.length=0,L.length=0,ht.push(o.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ht.push(it),L.push(it),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,L)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Ct=0;Ct<R.length;Ct++){e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ct]);const te=s.get(R[Ct]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.TEXTURE_2D,te,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const R=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function lt(I){return Math.min(i.maxSamples,I.samples)}function Et(I){const R=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function gt(I){const R=r.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Wt(I,R){const X=I.colorSpace,st=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==dn&&X!==Zs&&(ne.getTransfer(X)===ue?(st!==fs||at!==Us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=Mt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Et}function W_(o,t){function e(s,i=Zs){let n;const r=ne.getTransfer(i);if(s===Us)return o.UNSIGNED_BYTE;if(s===_l)return o.UNSIGNED_SHORT_4_4_4_4;if(s===vl)return o.UNSIGNED_SHORT_5_5_5_1;if(s===du)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===hu)return o.BYTE;if(s===uu)return o.SHORT;if(s===zn)return o.UNSIGNED_SHORT;if(s===gl)return o.INT;if(s===xi)return o.UNSIGNED_INT;if(s===Is)return o.FLOAT;if(s===Yn)return o.HALF_FLOAT;if(s===pu)return o.ALPHA;if(s===fu)return o.RGB;if(s===fs)return o.RGBA;if(s===mu)return o.LUMINANCE;if(s===gu)return o.LUMINANCE_ALPHA;if(s===nn)return o.DEPTH_COMPONENT;if(s===un)return o.DEPTH_STENCIL;if(s===_u)return o.RED;if(s===Ml)return o.RED_INTEGER;if(s===vu)return o.RG;if(s===xl)return o.RG_INTEGER;if(s===yl)return o.RGBA_INTEGER;if(s===Yo||s===qo||s===Zo||s===jo)if(r===ue)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(s===Yo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===qo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Zo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===jo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(s===Yo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===qo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Zo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===jo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ga||s===Ia||s===La||s===Na)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(s===Ga)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ia)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===La)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Na)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ua||s===ka||s===Fa)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(s===Ua||s===ka)return r===ue?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(s===Fa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ba||s===Oa||s===za||s===Ha||s===Va||s===Wa||s===$a||s===Xa||s===Ya||s===qa||s===Za||s===ja||s===Ka||s===Ja)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(s===Ba)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Oa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===za)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ha)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Va)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===$a)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Xa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ya)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===qa)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Za)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ja)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ka)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ja)return r===ue?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ko||s===Qa||s===tl)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(s===Ko)return r===ue?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Qa)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===tl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Mu||s===el||s===sl||s===il)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(s===Ko)return n.COMPRESSED_RED_RGTC1_EXT;if(s===el)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===sl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===il)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===hn?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:e}}const $_={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let i=null,n=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,s),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(n=e.getPose(t.gripSpace,s),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,s),i===null&&n!==null&&(i=n),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const s=new tt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}}const X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`;class q_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,s){if(this.texture===null){const i=new Le,n=t.properties.get(i);n.__webglTexture=e.texture,(e.depthNear!==s.depthNear||e.depthFar!==s.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,s=new ti({vertexShader:X_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new he(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z_ extends bi{constructor(t,e){super();const s=this;let i=null,n=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new q_,m=e.getContextAttributes();let p=null,y=null;const x=[],M=[],A=new dt;let E=null;const w=new os;w.viewport=new Se;const T=new os;T.viewport=new Se;const b=[w,T],S=new ff;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=x[j];return ct===void 0&&(ct=new sa,x[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=x[j];return ct===void 0&&(ct=new sa,x[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=x[j];return ct===void 0&&(ct=new sa,x[j]=ct),ct.getHandSpace()};function k(j){const ct=M.indexOf(j.inputSource);if(ct===-1)return;const yt=x[ct];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||r),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",$);for(let j=0;j<x.length;j++){const ct=M[j];ct!==null&&(M[j]=null,x[j].disconnect(ct))}D=null,G=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,Gt.stop(),s.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){n=j,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let yt=null,rt=null,It=null;m.depth&&(It=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?un:nn,rt=m.stencil?hn:xi);const K={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:n};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(K),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new yi(d.textureWidth,d.textureHeight,{format:fs,type:Us,depthTexture:new Iu(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:n};f=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yi(f.framebufferWidth,f.framebufferHeight,{format:fs,type:Us,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Gt.setContext(i),Gt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(j){for(let ct=0;ct<j.removed.length;ct++){const yt=j.removed[ct],rt=M.indexOf(yt);rt>=0&&(M[rt]=null,x[rt].disconnect(yt))}for(let ct=0;ct<j.added.length;ct++){const yt=j.added[ct];let rt=M.indexOf(yt);if(rt===-1){for(let K=0;K<x.length;K++)if(K>=M.length){M.push(yt),rt=K;break}else if(M[K]===null){M[K]=yt,rt=K;break}if(rt===-1)break}const It=x[rt];It&&It.connect(yt)}}const B=new N,V=new N;function F(j,ct,yt){B.setFromMatrixPosition(ct.matrixWorld),V.setFromMatrixPosition(yt.matrixWorld);const rt=B.distanceTo(V),It=ct.projectionMatrix.elements,K=yt.projectionMatrix.elements,Mt=It[14]/(It[10]-1),Ot=It[14]/(It[10]+1),nt=(It[9]+1)/It[5],ht=(It[9]-1)/It[5],L=(It[8]-1)/It[0],kt=(K[8]+1)/K[0],lt=Mt*L,Et=Mt*kt,gt=rt/(-L+kt),Wt=gt*-L;if(ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),It[10]===-1)j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Tt=Mt+gt,I=Ot+gt,R=lt-Wt,X=Et+(rt-Wt),st=nt*Ot/I*Tt,at=ht*Ot/I*Tt;j.projectionMatrix.makePerspective(R,X,st,at,Tt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function q(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ct=j.near,yt=j.far;v.texture!==null&&(v.depthNear>0&&(ct=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),S.near=T.near=w.near=ct,S.far=T.far=w.far=yt,(D!==S.near||G!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,G=S.far),w.layers.mask=j.layers.mask|2,T.layers.mask=j.layers.mask|4,S.layers.mask=w.layers.mask|T.layers.mask;const rt=j.parent,It=S.cameras;q(S,rt);for(let K=0;K<It.length;K++)q(It[K],rt);It.length===2?F(S,w,T):S.projectionMatrix.copy(w.projectionMatrix),et(j,S,rt)};function et(j,ct,yt){yt===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=nl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let mt=null;function vt(j,ct){if(h=ct.getViewerPose(c||r),g=ct,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let rt=!1;yt.length!==S.cameras.length&&(S.cameras.length=0,rt=!0);for(let K=0;K<yt.length;K++){const Mt=yt[K];let Ot=null;if(f!==null)Ot=f.getViewport(Mt);else{const ht=u.getViewSubImage(d,Mt);Ot=ht.viewport,K===0&&(t.setRenderTargetTextures(y,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(y))}let nt=b[K];nt===void 0&&(nt=new os,nt.layers.enable(K),nt.viewport=new Se,b[K]=nt),nt.matrix.fromArray(Mt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Mt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),K===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),rt===!0&&S.cameras.push(nt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const K=u.getDepthInformation(yt[0]);K&&K.isValid&&K.texture&&v.init(t,K,i.renderState)}}for(let yt=0;yt<x.length;yt++){const rt=M[yt],It=x[yt];rt!==null&&It!==void 0&&It.update(rt,ct,c||r)}mt&&mt(j,ct),ct.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ct}),g=null}const Gt=new Vu;Gt.setAnimationLoop(vt),this.setAnimationLoop=function(j){mt=j},this.dispose=function(){}}}const ci=new ws,j_=new ge;function K_(o,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function s(m,p){p.color.getRGB(m.fogColor.value,Cu(o)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(m,p):p.isMeshToonMaterial?(n(m,p),u(m,p)):p.isMeshPhongMaterial?(n(m,p),h(m,p)):p.isMeshStandardMaterial?(n(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(n(m,p),g(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),v(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,M=y.envMapRotation;x&&(m.envMap.value=x,ci.copy(M),ci.x*=-1,ci.y*=-1,ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(ci)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function J_(o,t,e,s){let i={},n={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;s.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));const A=x.program;s.updateUBOMapping(y,A);const E=t.render.frame;n[y.id]!==E&&(d(y),n[y.id]=E)}function h(y){const x=u();y.__bindingPointIndex=x;const M=o.createBuffer(),A=y.__size,E=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,M),o.bufferData(o.UNIFORM_BUFFER,A,E),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],M=y.uniforms,A=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,x);for(let E=0,w=M.length;E<w;E++){const T=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,S=T.length;b<S;b++){const D=T[b];if(f(D,E,b,A)===!0){const G=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let O=0;for(let $=0;$<k.length;$++){const B=k[$],V=v(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,G+O,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,O),O+=V.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,G,D.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(y,x,M,A){const E=y.value,w=x+"_"+M;if(A[w]===void 0)return typeof E=="number"||typeof E=="boolean"?A[w]=E:A[w]=E.clone(),!0;{const T=A[w];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return A[w]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(y){const x=y.uniforms;let M=0;const A=16;for(let w=0,T=x.length;w<T;w++){const b=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,D=b.length;S<D;S++){const G=b[S],k=Array.isArray(G.value)?G.value:[G.value];for(let O=0,$=k.length;O<$;O++){const B=k[O],V=v(B),F=M%A,q=F%V.boundary,et=F+q;M+=q,et!==0&&A-et<V.storage&&(M+=A-et),G.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=V.storage}}}const E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),o.deleteBuffer(i[x.id]),delete i[x.id],delete n[x.id]}function p(){for(const y in i)o.deleteBuffer(i[y]);r=[],i={},n={}}return{bind:l,update:c,dispose:p}}class Q_{constructor(t={}){const{canvas:e=Qd(),context:s=null,depth:i=!0,stencil:n=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=s.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Ks,this.toneMappingExposure=1;const M=this;let A=!1,E=0,w=0,T=null,b=-1,S=null;const D=new Se,G=new Se;let k=null;const O=new Dt(0);let $=0,B=e.width,V=e.height,F=1,q=null,et=null;const mt=new Se(0,0,B,V),vt=new Se(0,0,B,V);let Gt=!1;const j=new bl;let ct=!1,yt=!1;this.transmissionResolutionScale=1;const rt=new ge,It=new ge,K=new N,Mt=new Se,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function ht(){return T===null?F:1}let L=s;function kt(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:n,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",At,!1),L===null){const H="webgl2";if(L=kt(H,C),L===null)throw kt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let lt,Et,gt,Wt,Tt,I,R,X,st,at,it,Bt,wt,Ct,te,ft,Lt,Vt,$t,Nt,ee,Kt,fe,z;function St(){lt=new lg(L),lt.init(),Kt=new W_(L,lt),Et=new sg(L,lt,t,Kt),gt=new H_(L,lt),Et.reverseDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Wt=new ug(L),Tt=new C_,I=new V_(L,lt,gt,Tt,Et,Kt,Wt),R=new ng(M),X=new ag(M),st=new vf(L),fe=new tg(L,st),at=new cg(L,st,Wt,fe),it=new pg(L,at,st,Wt),$t=new dg(L,Et,I),ft=new ig(Tt),Bt=new R_(M,R,X,lt,Et,fe,ft),wt=new K_(M,Tt),Ct=new D_,te=new k_(lt),Vt=new Q0(M,R,X,gt,it,f,l),Lt=new O_(M,it,Et),z=new J_(L,Wt,Et,gt),Nt=new eg(L,lt,Wt),ee=new hg(L,lt,Wt),Wt.programs=Bt.programs,M.capabilities=Et,M.extensions=lt,M.properties=Tt,M.renderLists=Ct,M.shadowMap=Lt,M.state=gt,M.info=Wt}St();const Q=new Z_(M,L);this.xr=Q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const C=lt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=lt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(B,V,!1))},this.getSize=function(C){return C.set(B,V)},this.setSize=function(C,H,Y=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,V=H,e.width=Math.floor(C*F),e.height=Math.floor(H*F),Y===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(B*F,V*F).floor()},this.setDrawingBufferSize=function(C,H,Y){B=C,V=H,F=Y,e.width=Math.floor(C*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,H,Y,Z){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,H,Y,Z),gt.viewport(D.copy(mt).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(vt)},this.setScissor=function(C,H,Y,Z){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,H,Y,Z),gt.scissor(G.copy(vt).multiplyScalar(F).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(C){gt.setScissorTest(Gt=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(C=!0,H=!0,Y=!0){let Z=0;if(C){let W=!1;if(T!==null){const ut=T.texture.format;W=ut===yl||ut===xl||ut===Ml}if(W){const ut=T.texture.type,bt=ut===Us||ut===xi||ut===zn||ut===hn||ut===_l||ut===vl,Pt=Vt.getClearColor(),Ut=Vt.getClearAlpha(),Xt=Pt.r,Yt=Pt.g,zt=Pt.b;bt?(g[0]=Xt,g[1]=Yt,g[2]=zt,g[3]=Ut,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Xt,v[1]=Yt,v[2]=zt,v[3]=Ut,L.clearBufferiv(L.COLOR,0,v))}else Z|=L.COLOR_BUFFER_BIT}H&&(Z|=L.DEPTH_BUFFER_BIT),Y&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Vt.dispose(),Ct.dispose(),te.dispose(),Tt.dispose(),R.dispose(),X.dispose(),it.dispose(),fe.dispose(),z.dispose(),Bt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ll),Q.removeEventListener("sessionend",Nl),si.stop()};function ot(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=Wt.autoReset,H=Lt.enabled,Y=Lt.autoUpdate,Z=Lt.needsUpdate,W=Lt.type;St(),Wt.autoReset=C,Lt.enabled=H,Lt.autoUpdate=Y,Lt.needsUpdate=Z,Lt.type=W}function At(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qt(C){const H=C.target;H.removeEventListener("dispose",qt),ye(H)}function ye(C){Fe(C),Tt.remove(C)}function Fe(C){const H=Tt.get(C).programs;H!==void 0&&(H.forEach(function(Y){Bt.releaseProgram(Y)}),C.isShaderMaterial&&Bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Y,Z,W,ut){H===null&&(H=Ot);const bt=W.isMesh&&W.matrixWorld.determinant()<0,Pt=nd(C,H,Y,Z,W);gt.setMaterial(Z,bt);let Ut=Y.index,Xt=1;if(Z.wireframe===!0){if(Ut=at.getWireframeAttribute(Y),Ut===void 0)return;Xt=2}const Yt=Y.drawRange,zt=Y.attributes.position;let se=Yt.start*Xt,ae=(Yt.start+Yt.count)*Xt;ut!==null&&(se=Math.max(se,ut.start*Xt),ae=Math.min(ae,(ut.start+ut.count)*Xt)),Ut!==null?(se=Math.max(se,0),ae=Math.min(ae,Ut.count)):zt!=null&&(se=Math.max(se,0),ae=Math.min(ae,zt.count));const Te=ae-se;if(Te<0||Te===1/0)return;fe.setup(W,Z,Pt,Y,Ut);let we,ie=Nt;if(Ut!==null&&(we=st.get(Ut),ie=ee,ie.setIndex(we)),W.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*ht()),ie.setMode(L.LINES)):ie.setMode(L.TRIANGLES);else if(W.isLine){let Ht=Z.linewidth;Ht===void 0&&(Ht=1),gt.setLineWidth(Ht*ht()),W.isLineSegments?ie.setMode(L.LINES):W.isLineLoop?ie.setMode(L.LINE_LOOP):ie.setMode(L.LINE_STRIP)}else W.isPoints?ie.setMode(L.POINTS):W.isSprite&&ie.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ie.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ie.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ht=W._multiDrawStarts,ke=W._multiDrawCounts,le=W._multiDrawCount,hs=Ut?st.get(Ut).bytesPerElement:1,Ei=Tt.get(Z).currentProgram.getUniforms();for(let Ze=0;Ze<le;Ze++)Ei.setValue(L,"_gl_DrawID",Ze),ie.render(Ht[Ze]/hs,ke[Ze])}else if(W.isInstancedMesh)ie.renderInstances(se,Te,W.count);else if(Y.isInstancedBufferGeometry){const Ht=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,Ht);ie.renderInstances(se,Te,ke)}else ie.render(se,Te)};function ce(C,H,Y){C.transparent===!0&&C.side===rs&&C.forceSinglePass===!1?(C.side=qe,C.needsUpdate=!0,Qn(C,H,Y),C.side=Js,C.needsUpdate=!0,Qn(C,H,Y),C.side=rs):Qn(C,H,Y)}this.compile=function(C,H,Y=null){Y===null&&(Y=C),p=te.get(Y),p.init(H),x.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==Y&&C.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const Z=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ut=W.material;if(ut)if(Array.isArray(ut))for(let bt=0;bt<ut.length;bt++){const Pt=ut[bt];ce(Pt,Y,W),Z.add(Pt)}else ce(ut,Y,W),Z.add(ut)}),x.pop(),p=null,Z},this.compileAsync=function(C,H,Y=null){const Z=this.compile(C,H,Y);return new Promise(W=>{function ut(){if(Z.forEach(function(bt){Tt.get(bt).currentProgram.isReady()&&Z.delete(bt)}),Z.size===0){W(C);return}setTimeout(ut,10)}lt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let cs=null;function bs(C){cs&&cs(C)}function Ll(){si.stop()}function Nl(){si.start()}const si=new Vu;si.setAnimationLoop(bs),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(C){cs=C,Q.setAnimationLoop(C),C===null?si.stop():si.start()},Q.addEventListener("sessionstart",Ll),Q.addEventListener("sessionend",Nl),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,H,T),p=te.get(C,x.length),p.init(H),x.push(p),It.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),j.setFromProjectionMatrix(It),yt=this.localClippingEnabled,ct=ft.init(this.clippingPlanes,yt),m=Ct.get(C,y.length),m.init(),y.push(m),Q.enabled===!0&&Q.isPresenting===!0){const ut=M.xr.getDepthSensingMesh();ut!==null&&xr(ut,H,-1/0,M.sortObjects)}xr(C,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(q,et),nt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,nt&&Vt.addToRenderList(m,C),this.info.render.frame++,ct===!0&&ft.beginShadows();const Y=p.state.shadowsArray;Lt.render(Y,C,H),ct===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){const ut=H.cameras;if(W.length>0)for(let bt=0,Pt=ut.length;bt<Pt;bt++){const Ut=ut[bt];kl(Z,W,C,Ut)}nt&&Vt.render(C);for(let bt=0,Pt=ut.length;bt<Pt;bt++){const Ut=ut[bt];Ul(m,C,Ut,Ut.viewport)}}else W.length>0&&kl(Z,W,C,H),nt&&Vt.render(C),Ul(m,C,H);T!==null&&w===0&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(M,C,H),fe.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],ct===!0&&ft.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xr(C,H,Y,Z){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){Z&&Mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);const bt=it.update(C),Pt=C.material;Pt.visible&&m.push(C,bt,Pt,Y,Mt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){const bt=it.update(C),Pt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Mt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Mt.copy(bt.boundingSphere.center)),Mt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(Pt)){const Ut=bt.groups;for(let Xt=0,Yt=Ut.length;Xt<Yt;Xt++){const zt=Ut[Xt],se=Pt[zt.materialIndex];se&&se.visible&&m.push(C,bt,se,Y,Mt.z,zt)}}else Pt.visible&&m.push(C,bt,Pt,Y,Mt.z,null)}}const ut=C.children;for(let bt=0,Pt=ut.length;bt<Pt;bt++)xr(ut[bt],H,Y,Z)}function Ul(C,H,Y,Z){const W=C.opaque,ut=C.transmissive,bt=C.transparent;p.setupLightsView(Y),ct===!0&&ft.setGlobalState(M.clippingPlanes,Y),Z&&gt.viewport(D.copy(Z)),W.length>0&&Jn(W,H,Y),ut.length>0&&Jn(ut,H,Y),bt.length>0&&Jn(bt,H,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function kl(C,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new yi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Yn:Us,minFilter:Mi,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ut=p.state.transmissionRenderTarget[Z.id],bt=Z.viewport||D;ut.setSize(bt.z*M.transmissionResolutionScale,bt.w*M.transmissionResolutionScale);const Pt=M.getRenderTarget();M.setRenderTarget(ut),M.getClearColor(O),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),nt&&Vt.render(Y);const Ut=M.toneMapping;M.toneMapping=Ks;const Xt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ct===!0&&ft.setGlobalState(M.clippingPlanes,Z),Jn(C,Y,Z),I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let zt=0,se=H.length;zt<se;zt++){const ae=H[zt],Te=ae.object,we=ae.geometry,ie=ae.material,Ht=ae.group;if(ie.side===rs&&Te.layers.test(Z.layers)){const ke=ie.side;ie.side=qe,ie.needsUpdate=!0,Fl(Te,Y,Z,we,ie,Ht),ie.side=ke,ie.needsUpdate=!0,Yt=!0}}Yt===!0&&(I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut))}M.setRenderTarget(Pt),M.setClearColor(O,$),Xt!==void 0&&(Z.viewport=Xt),M.toneMapping=Ut}function Jn(C,H,Y){const Z=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ut=C.length;W<ut;W++){const bt=C[W],Pt=bt.object,Ut=bt.geometry,Xt=Z===null?bt.material:Z,Yt=bt.group;Pt.layers.test(Y.layers)&&Fl(Pt,H,Y,Ut,Xt,Yt)}}function Fl(C,H,Y,Z,W,ut){C.onBeforeRender(M,H,Y,Z,W,ut),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(M,H,Y,Z,C,ut),W.transparent===!0&&W.side===rs&&W.forceSinglePass===!1?(W.side=qe,W.needsUpdate=!0,M.renderBufferDirect(Y,H,Z,W,C,ut),W.side=Js,W.needsUpdate=!0,M.renderBufferDirect(Y,H,Z,W,C,ut),W.side=rs):M.renderBufferDirect(Y,H,Z,W,C,ut),C.onAfterRender(M,H,Y,Z,W,ut)}function Qn(C,H,Y){H.isScene!==!0&&(H=Ot);const Z=Tt.get(C),W=p.state.lights,ut=p.state.shadowsArray,bt=W.state.version,Pt=Bt.getParameters(C,W.state,ut,H,Y),Ut=Bt.getProgramCacheKey(Pt);let Xt=Z.programs;Z.environment=C.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(C.isMeshStandardMaterial?X:R).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",qt),Xt=new Map,Z.programs=Xt);let Yt=Xt.get(Ut);if(Yt!==void 0){if(Z.currentProgram===Yt&&Z.lightsStateVersion===bt)return Ol(C,Pt),Yt}else Pt.uniforms=Bt.getUniforms(C),C.onBeforeCompile(Pt,M),Yt=Bt.acquireProgram(Pt,Ut),Xt.set(Ut,Yt),Z.uniforms=Pt.uniforms;const zt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=ft.uniform),Ol(C,Pt),Z.needsLights=rd(C),Z.lightsStateVersion=bt,Z.needsLights&&(zt.ambientLightColor.value=W.state.ambient,zt.lightProbe.value=W.state.probe,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.directionalShadowMap.value=W.state.directionalShadowMap,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotShadowMap.value=W.state.spotShadowMap,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMap.value=W.state.pointShadowMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Yt,Z.uniformsList=null,Yt}function Bl(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=Jo.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Ol(C,H){const Y=Tt.get(C);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function nd(C,H,Y,Z,W){H.isScene!==!0&&(H=Ot),I.resetTextureUnits();const ut=H.fog,bt=Z.isMeshStandardMaterial?H.environment:null,Pt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:dn,Ut=(Z.isMeshStandardMaterial?X:R).get(Z.envMap||bt),Xt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Yt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,ae=!!Y.morphAttributes.color;let Te=Ks;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Te=M.toneMapping);const we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ie=we!==void 0?we.length:0,Ht=Tt.get(Z),ke=p.state.lights;if(ct===!0&&(yt===!0||C!==S)){const ze=C===S&&Z.id===b;ft.setState(Z,C,ze)}let le=!1;Z.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==ke.state.version||Ht.outputColorSpace!==Pt||W.isBatchedMesh&&Ht.batching===!1||!W.isBatchedMesh&&Ht.batching===!0||W.isBatchedMesh&&Ht.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ht.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ht.instancing===!1||!W.isInstancedMesh&&Ht.instancing===!0||W.isSkinnedMesh&&Ht.skinning===!1||!W.isSkinnedMesh&&Ht.skinning===!0||W.isInstancedMesh&&Ht.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ht.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ht.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ht.instancingMorph===!1&&W.morphTexture!==null||Ht.envMap!==Ut||Z.fog===!0&&Ht.fog!==ut||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Xt||Ht.vertexTangents!==Yt||Ht.morphTargets!==zt||Ht.morphNormals!==se||Ht.morphColors!==ae||Ht.toneMapping!==Te||Ht.morphTargetsCount!==ie)&&(le=!0):(le=!0,Ht.__version=Z.version);let hs=Ht.currentProgram;le===!0&&(hs=Qn(Z,H,W));let Ei=!1,Ze=!1,Mn=!1;const me=hs.getUniforms(),es=Ht.uniforms;if(gt.useProgram(hs.program)&&(Ei=!0,Ze=!0,Mn=!0),Z.id!==b&&(b=Z.id,Ze=!0),Ei||S!==C){gt.buffers.depth.getReversed()?(rt.copy(C.projectionMatrix),ep(rt),sp(rt),me.setValue(L,"projectionMatrix",rt)):me.setValue(L,"projectionMatrix",C.projectionMatrix),me.setValue(L,"viewMatrix",C.matrixWorldInverse);const We=me.map.cameraPosition;We!==void 0&&We.setValue(L,K.setFromMatrixPosition(C.matrixWorld)),Et.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&me.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Ze=!0,Mn=!0)}if(W.isSkinnedMesh){me.setOptional(L,W,"bindMatrix"),me.setOptional(L,W,"bindMatrixInverse");const ze=W.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),me.setValue(L,"boneTexture",ze.boneTexture,I))}W.isBatchedMesh&&(me.setOptional(L,W,"batchingTexture"),me.setValue(L,"batchingTexture",W._matricesTexture,I),me.setOptional(L,W,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",W._indirectTexture,I),me.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",W._colorsTexture,I));const ss=Y.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&$t.update(W,Y,hs),(Ze||Ht.receiveShadow!==W.receiveShadow)&&(Ht.receiveShadow=W.receiveShadow,me.setValue(L,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(es.envMap.value=Ut,es.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(es.envMapIntensity.value=H.environmentIntensity),Ze&&(me.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&od(es,Mn),ut&&Z.fog===!0&&wt.refreshFogUniforms(es,ut),wt.refreshMaterialUniforms(es,Z,F,V,p.state.transmissionRenderTarget[C.id]),Jo.upload(L,Bl(Ht),es,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Jo.upload(L,Bl(Ht),es,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&me.setValue(L,"center",W.center),me.setValue(L,"modelViewMatrix",W.modelViewMatrix),me.setValue(L,"normalMatrix",W.normalMatrix),me.setValue(L,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const ze=Z.uniformsGroups;for(let We=0,yr=ze.length;We<yr;We++){const ii=ze[We];z.update(ii,hs),z.bind(ii,hs)}}return hs}function od(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function rd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,H,Y){Tt.get(C.texture).__webglTexture=H,Tt.get(C.depthTexture).__webglTexture=Y;const Z=Tt.get(C);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){const Y=Tt.get(C);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const ad=L.createFramebuffer();this.setRenderTarget=function(C,H=0,Y=0){T=C,E=H,w=Y;let Z=!0,W=null,ut=!1,bt=!1;if(C){const Ut=Tt.get(C);if(Ut.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Ut.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Ut.__hasExternalTextures)I.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const zt=C.depthTexture;if(Ut.__boundDepthTexture!==zt){if(zt!==null&&Tt.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const Yt=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?W=Yt[H][Y]:W=Yt[H],ut=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?W=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?W=Yt[Y]:W=Yt,D.copy(C.viewport),G.copy(C.scissor),k=C.scissorTest}else D.copy(mt).multiplyScalar(F).floor(),G.copy(vt).multiplyScalar(F).floor(),k=Gt;if(Y!==0&&(W=ad),gt.bindFramebuffer(L.FRAMEBUFFER,W)&&Z&&gt.drawBuffers(C,W),gt.viewport(D),gt.scissor(G),gt.setScissorTest(k),ut){const Ut=Tt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ut.__webglTexture,Y)}else if(bt){const Ut=Tt.get(C.texture),Xt=H;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.__webglTexture,Y,Xt)}else if(C!==null&&Y!==0){const Ut=Tt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ut.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(C,H,Y,Z,W,ut,bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){gt.bindFramebuffer(L.FRAMEBUFFER,Pt);try{const Ut=C.texture,Xt=Ut.format,Yt=Ut.type;if(!Et.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Z&&Y>=0&&Y<=C.height-W&&L.readPixels(H,Y,Z,W,Kt.convert(Xt),Kt.convert(Yt),ut)}finally{const Ut=T!==null?Tt.get(T).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,H,Y,Z,W,ut,bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){const Ut=C.texture,Xt=Ut.format,Yt=Ut.type;if(!Et.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-Z&&Y>=0&&Y<=C.height-W){gt.bindFramebuffer(L.FRAMEBUFFER,Pt);const zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),L.readPixels(H,Y,Z,W,Kt.convert(Xt),Kt.convert(Yt),0);const se=T!==null?Tt.get(T).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,se);const ae=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await tp(L,ae,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.deleteBuffer(zt),L.deleteSync(ae),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,Y=0){C.isTexture!==!0&&(ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);const Z=Math.pow(2,-Y),W=Math.floor(C.image.width*Z),ut=Math.floor(C.image.height*Z),bt=H!==null?H.x:0,Pt=H!==null?H.y:0;I.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,bt,Pt,W,ut),gt.unbindTexture()};const ld=L.createFramebuffer(),cd=L.createFramebuffer();this.copyTextureToTexture=function(C,H,Y=null,Z=null,W=0,ut=null){C.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1],H=arguments[2],ut=arguments[3]||0,Y=null),ut===null&&(W!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=W,W=0):ut=0);let bt,Pt,Ut,Xt,Yt,zt,se,ae,Te;const we=C.isCompressedTexture?C.mipmaps[ut]:C.image;if(Y!==null)bt=Y.max.x-Y.min.x,Pt=Y.max.y-Y.min.y,Ut=Y.isBox3?Y.max.z-Y.min.z:1,Xt=Y.min.x,Yt=Y.min.y,zt=Y.isBox3?Y.min.z:0;else{const ss=Math.pow(2,-W);bt=Math.floor(we.width*ss),Pt=Math.floor(we.height*ss),C.isDataArrayTexture?Ut=we.depth:C.isData3DTexture?Ut=Math.floor(we.depth*ss):Ut=1,Xt=0,Yt=0,zt=0}Z!==null?(se=Z.x,ae=Z.y,Te=Z.z):(se=0,ae=0,Te=0);const ie=Kt.convert(H.format),Ht=Kt.convert(H.type);let ke;H.isData3DTexture?(I.setTexture3D(H,0),ke=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),ke=L.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),ke=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);const le=L.getParameter(L.UNPACK_ROW_LENGTH),hs=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ei=L.getParameter(L.UNPACK_SKIP_PIXELS),Ze=L.getParameter(L.UNPACK_SKIP_ROWS),Mn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);const me=C.isDataArrayTexture||C.isData3DTexture,es=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const ss=Tt.get(C),ze=Tt.get(H),We=Tt.get(ss.__renderTarget),yr=Tt.get(ze.__renderTarget);gt.bindFramebuffer(L.READ_FRAMEBUFFER,We.__webglFramebuffer),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,yr.__webglFramebuffer);for(let ii=0;ii<Ut;ii++)me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,W,zt+ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(H).__webglTexture,ut,Te+ii)),L.blitFramebuffer(Xt,Yt,bt,Pt,se,ae,bt,Pt,L.DEPTH_BUFFER_BIT,L.NEAREST);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||Tt.has(C)){const ss=Tt.get(C),ze=Tt.get(H);gt.bindFramebuffer(L.READ_FRAMEBUFFER,ld),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,cd);for(let We=0;We<Ut;We++)me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ss.__webglTexture,W,zt+We):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ss.__webglTexture,W),es?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,ut,Te+We):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,ut),W!==0?L.blitFramebuffer(Xt,Yt,bt,Pt,se,ae,bt,Pt,L.COLOR_BUFFER_BIT,L.NEAREST):es?L.copyTexSubImage3D(ke,ut,se,ae,Te+We,Xt,Yt,bt,Pt):L.copyTexSubImage2D(ke,ut,se,ae,Xt,Yt,bt,Pt);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else es?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(ke,ut,se,ae,Te,bt,Pt,Ut,ie,Ht,we.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(ke,ut,se,ae,Te,bt,Pt,Ut,ie,we.data):L.texSubImage3D(ke,ut,se,ae,Te,bt,Pt,Ut,ie,Ht,we):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ut,se,ae,bt,Pt,ie,Ht,we.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ut,se,ae,we.width,we.height,ie,we.data):L.texSubImage2D(L.TEXTURE_2D,ut,se,ae,bt,Pt,ie,Ht,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,le),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hs),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ei),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mn),ut===0&&H.generateMipmaps&&L.generateMipmap(ke),gt.unbindTexture()},this.copyTextureToTexture3D=function(C,H,Y=null,Z=null,W=0){return C.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,C=arguments[2],H=arguments[3],W=arguments[4]||0),ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,Y,Z,W)},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){E=0,w=0,T=null,gt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}function Ie(o,t,e){return Math.max(t,Math.min(e,o))}function Ft(o,t,e){return o+(t-o)*e}function Me(o){const t=Ie(o,0,1);return 1-Math.pow(1-t,3)}function Kn(o){const t=Ie(o,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function xe(o,t={}){const e=t.backgroundHex??725536;o.background=new Dt(e),t.fogHex!==void 0&&(o.fog=new Sl(t.fogHex,t.fogNear??22,t.fogFar??75));const s=new tt;s.name="studio-lighting-rig";const i=new pf(13358561,.42);s.add(i);const n=new hf(14870768,1976635,.72);n.position.set(0,18,0),s.add(n);const r=t.keyPosition??[10,18,12],a=new wc(16775149,t.keyIntensity??1.45);a.position.set(r[0],r[1],r[2]),a.castShadow=!0;const l=t.shadowExtent??12;a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=1,a.shadow.camera.far=65,a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.bias=-5e-4,s.add(a);const c=new wc(3718648,.55);return c.position.set(-r[0]*.9,r[1]*.55,-r[2]*.9),s.add(c),o.add(s),s}function J(o,t,e,s,i=3){const r=Math.min(o,t,e)*.45,a=Ie(s,Math.min(.001,r),r),l=1e-5*4,c=Math.max(l,o-a*2),h=Math.max(l,t-a*2),u=Math.max(l,e-a*2),d=new Hn;d.absarc(1e-5,1e-5,1e-5,-Math.PI/2,-Math.PI,!0),d.absarc(1e-5,h,1e-5,Math.PI,Math.PI/2,!0),d.absarc(c,h,1e-5,Math.PI/2,0,!0),d.absarc(c,1e-5,1e-5,0,-Math.PI/2,!0);const f=new mn(d,{depth:u,bevelEnabled:!0,bevelSegments:i,steps:1,bevelSize:a,bevelThickness:a,curveSegments:i});return f.center(),f.computeVertexNormals(),f}const tv=new N(0,1,0),Po=new N,qc=new N,Zc=new Qs;function cr(o,t,e,s){Po.subVectors(e,t);const i=Po.length();if(i<1e-6){o.visible=!1;return}o.visible=!0,qc.addVectors(t,e).multiplyScalar(.5),o.position.copy(qc),Po.normalize(),Zc.setFromUnitVectors(tv,Po),o.quaternion.copy(Zc),o.scale.set(s,i,s)}function pt(o){o.traverse(t=>{var i,n,r;const e=t;e.geometry&&!((i=e.geometry.userData)!=null&&i.shared)&&e.geometry.dispose();const s=e.material;if(Array.isArray(s))for(const a of s)(n=a.userData)!=null&&n.shared||jc(a);else s&&!((r=s.userData)!=null&&r.shared)&&jc(s)})}function jc(o){const t=o;for(const e of Object.values(t))e instanceof Le&&e.dispose();o.dispose()}const qu=new Map;function Ee(o,t){qu.set(o,t)}function ev(o){const t=qu.get(o);return t?t():new sv}class sv{constructor(){_(this,"root",new tt);_(this,"mesh",null)}init(t,e){xe(t);const s=new mr(1.4,1),i=new U({color:3718648,roughness:.3,metalness:.45,wireframe:!0});this.mesh=new P(s,i),this.root.add(this.mesh),t.add(this.root)}applySnapshot(t,e){}update(t){this.mesh&&(this.mesh.rotation.y+=t*.65,this.mesh.rotation.x+=t*.25)}dispose(){pt(this.root),this.root.clear(),this.mesh=null}getCameraPreset(){return{position:[0,2.2,5.2],target:[0,0,0]}}}function Oi(o,t){return`${o},${t}`}function Kc(o){const t=o.walls.map(([s,i])=>`${s},${i}`).join(";"),e=o.targets.map(([s,i])=>`${s},${i}`).join(";");return`${o.rows}x${o.cols}|w:${t}|t:${e}`}function iv(o){switch(o==null?void 0:o.toUpperCase()){case"R":return Math.PI*.5;case"L":return-Math.PI*.5;case"U":return Math.PI;case"D":return 0;default:return null}}class nv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"targetRings",[]);_(this,"targetMats",[]);_(this,"boxVisuals",[]);_(this,"playerGroup",new tt);_(this,"rows",0);_(this,"cols",0);_(this,"boardSignature","");_(this,"wallSet",new Set);_(this,"targetSet",new Set);_(this,"playerFrom",new N);_(this,"playerTo",new N);_(this,"playerYaw",0);_(this,"playerTargetYaw",0);_(this,"bumpOffset",new N);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"isBlockedBump",!1);_(this,"isSolved",!1);_(this,"isDeadlock",!1);_(this,"clockSec",0);_(this,"boxGeom",null);_(this,"crateBraceGeom",null);_(this,"sharedBoxWood",new Dt(14251782));_(this,"sharedBoxGoal",new Dt(1096065));_(this,"sharedBraceWood",new Dt(7877903));_(this,"sharedBraceGoal",new Dt(16498468))}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[9,16,11],shadowExtent:12}),t.add(this.root),this.root.add(this.staticGroup),this.boxGeom=J(.78,.78,.78,.06,3),this.boxGeom.userData.shared=!0,this.crateBraceGeom=new jt(.82,.11,.82),this.crateBraceGeom.userData.shared=!0,this.buildPlayerMesh(),this.root.add(this.playerGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(4,e.rows||7),i=Math.max(4,e.cols||7),n=Math.max(s,i);return{position:[0,n*1.15,n*.95],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}gridToWorld(t,e){const s=e-(this.cols-1)/2,i=t-(this.rows-1)/2;return[s,i]}buildPlayerMesh(){this.playerGroup.clear();const t=new U({color:3718648,roughness:.35,metalness:.15}),e=new P(new re(.24,.3,.48,20),t);e.position.y=.28,e.castShadow=!0,e.receiveShadow=!0,this.playerGroup.add(e);const s=new U({color:16708551,roughness:.4}),i=new P(new Re(.18,20,16),s);i.position.y=.64,i.castShadow=!0,this.playerGroup.add(i);const n=new U({color:16096779,roughness:.25,metalness:.3}),r=new P(new Re(.205,20,12,0,Math.PI*2,0,Math.PI*.55),n);r.position.y=.66,r.castShadow=!0,this.playerGroup.add(r);const a=new P(new jt(.22,.05,.16),n);a.position.set(0,.65,.17),this.playerGroup.add(a)}computeInteriorFloor(t){const e=new Set,s=[[1,0],[-1,0],[0,1],[0,-1]],i=[],n=[t.player,...t.boxes,...t.targets];for(const[r,a]of n){const l=Oi(r,a);!this.wallSet.has(l)&&!e.has(l)&&(e.add(l),i.push([r,a]))}for(;i.length>0;){const r=i.shift();for(const[a,l]of s){const c=r[0]+a,h=r[1]+l;if(c<0||c>=t.rows||h<0||h>=t.cols)continue;const u=Oi(c,h);!this.wallSet.has(u)&&!e.has(u)&&(e.add(u),i.push([c,h]))}}return e}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),this.targetRings=[],this.targetMats=[];for(const y of this.boxVisuals)this.root.remove(y.group),pt(y.group);this.boxVisuals=[];const e=t.state;this.rows=e.rows,this.cols=e.cols,this.boardSignature=Kc(e),this.wallSet=new Set(e.walls.map(([y,x])=>Oi(y,x))),this.targetSet=new Set(e.targets.map(([y,x])=>Oi(y,x)));const s=this.computeInteriorFloor(e),i=J(this.cols+.6,.36,this.rows+.6,.12,2),n=new U({color:988970,roughness:.85,metalness:.1}),r=new P(i,n);r.position.y=-.22,r.receiveShadow=!0,this.staticGroup.add(r);const a=J(.94,.1,.94,.04,2),l=new U({color:1976635,roughness:.78}),c=new U({color:2503753,roughness:.78}),h=J(.94,.88,.94,.06,2),u=J(.86,.14,.86,.04,2),d=new U({color:4674921,roughness:.72,metalness:.08}),f=new U({color:6583435,roughness:.62,metalness:.12});for(let y=0;y<this.rows;y++)for(let x=0;x<this.cols;x++){const M=Oi(y,x),[A,E]=this.gridToWorld(y,x);if(this.wallSet.has(M)){const w=new P(h,d);w.position.set(A,.44,E),w.castShadow=!0,w.receiveShadow=!0,this.staticGroup.add(w);const T=new P(u,f);T.position.set(A,.92,E),T.castShadow=!0,T.receiveShadow=!0,this.staticGroup.add(T)}else if(s.has(M)){const w=new P(a,(y+x)%2===0?l:c);w.position.set(A,-.04,E),w.receiveShadow=!0,this.staticGroup.add(w)}}const g=new re(.32,.36,.04,24),v=new de(.34,.035,10,28);for(const[y,x]of e.targets){const[M,A]=this.gridToWorld(y,x),E=new U({color:366185,emissive:1096065,emissiveIntensity:.55,roughness:.3}),w=new P(g,E);w.position.set(M,.02,A),w.receiveShadow=!0,this.staticGroup.add(w);const T=new U({color:3462041,emissive:3462041,emissiveIntensity:.85,roughness:.2}),b=new P(v,T);b.rotation.x=Math.PI/2,b.position.set(M,.045,A),this.staticGroup.add(b),this.targetRings.push(b),this.targetMats.push(T)}for(const[y,x]of e.boxes)this.createBoxVisual(y,x);const[m,p]=this.gridToWorld(e.player[0],e.player[1]);this.playerFrom.set(m,0,p),this.playerTo.set(m,0,p),this.playerGroup.position.set(m,0,p)}createBoxVisual(t,e){const s=new tt,i=new U({color:this.sharedBoxWood.clone(),roughness:.55,metalness:.08}),n=new U({color:this.sharedBraceWood.clone(),roughness:.65,metalness:.12}),r=new P(this.boxGeom,i);r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new P(this.crateBraceGeom,n);a.position.y=.28,s.add(a);const l=new P(this.crateBraceGeom,n);l.position.y=-.28,s.add(l);const[c,h]=this.gridToWorld(t,e);s.position.set(c,.4,h),this.root.add(s);const u={group:s,bodyMat:i,trimMat:n,fromX:c,fromZ:h,toX:c,toZ:h,row:t,col:e};return this.boxVisuals.push(u),u}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.isSolved=!!i.solved,this.isDeadlock=!!i.deadlock;const a=Kc(s)!==this.boardSignature||s.boxes.length!==this.boxVisuals.length||n.type==="reset";a&&this.rebuildBoard(t);const[l,c]=this.gridToWorld(s.player[0],s.player[1]);if(n.type==="step"&&n.player_from&&e>0){const[m,p]=this.gridToWorld(n.player_from[0],n.player_from[1]);this.playerFrom.set(m,0,p)}else a||e<=0?this.playerFrom.set(l,0,c):this.playerFrom.copy(this.playerGroup.position);this.playerTo.set(l,0,c),this.isBlockedBump=!!n.blocked,this.bumpOffset.set(0,0,0);const h=iv(n.direction);h!==null&&(this.playerTargetYaw=h,this.isBlockedBump&&this.bumpOffset.set(Math.sin(h)*.22,0,Math.cos(h)*.22));const u=s.boxes,d=new Set(u.map((m,p)=>p)),f=new Set(this.boxVisuals.map((m,p)=>p));if(n.type==="step"&&n.pushed&&n.box_from&&n.box_to){const[m,p]=n.box_from,[y,x]=n.box_to,M=this.boxVisuals.findIndex(E=>E.row===m&&E.col===p),A=u.findIndex(([E,w])=>E===y&&w===x);if(M>=0&&A>=0){const E=this.boxVisuals[M],[w,T]=this.gridToWorld(m,p),[b,S]=this.gridToWorld(y,x);E.fromX=w,E.fromZ=T,E.toX=b,E.toZ=S,E.row=y,E.col=x,f.delete(M),d.delete(A)}}for(const m of Array.from(f)){const p=this.boxVisuals[m];for(const y of Array.from(d)){const[x,M]=u[y];if(p.row===x&&p.col===M){const[A,E]=this.gridToWorld(x,M);p.fromX=p.group.position.x,p.fromZ=p.group.position.z,p.toX=A,p.toZ=E,f.delete(m),d.delete(y);break}}}const g=Array.from(f),v=Array.from(d);g.forEach((m,p)=>{const y=v[p];if(y===void 0)return;const x=this.boxVisuals[m],[M,A]=u[y],[E,w]=this.gridToWorld(M,A);x.fromX=x.group.position.x,x.fromZ=x.group.position.z,x.toX=E,x.toZ=w,x.row=M,x.col=A}),this.animElapsed=0,this.animDuration=Math.max(0,e/1e3),this.animDuration===0&&this.syncTransforms(1)}syncTransforms(t){const e=Me(t);if(this.isBlockedBump&&t<1){const s=Math.sin(t*Math.PI);this.playerGroup.position.set(this.playerTo.x+this.bumpOffset.x*s,0,this.playerTo.z+this.bumpOffset.z*s)}else this.playerGroup.position.set(Ft(this.playerFrom.x,this.playerTo.x,e),0,Ft(this.playerFrom.z,this.playerTo.z,e));for(const s of this.boxVisuals)s.group.position.x=Ft(s.fromX,s.toX,e),s.group.position.z=Ft(s.fromZ,s.toZ,e),this.targetSet.has(Oi(s.row,s.col))?(s.bodyMat.color.copy(this.sharedBoxGoal),s.bodyMat.emissive.setHex(1096065),s.bodyMat.emissiveIntensity=this.isSolved?.55:.35,s.trimMat.color.copy(this.sharedBraceGoal),s.trimMat.emissive.setHex(16096779),s.trimMat.emissiveIntensity=.25):(s.bodyMat.color.copy(this.sharedBoxWood),s.bodyMat.emissive.setHex(0),s.bodyMat.emissiveIntensity=0,s.trimMat.color.copy(this.sharedBraceWood),s.trimMat.emissive.setHex(0),s.trimMat.emissiveIntensity=0)}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const i=this.animElapsed/this.animDuration;this.syncTransforms(i)}else this.animDuration>0&&(this.syncTransforms(1),this.animDuration=0);let e=this.playerTargetYaw-this.playerYaw;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;this.playerYaw+=e*Math.min(1,t*14),this.playerGroup.rotation.y=this.playerYaw,this.isSolved?this.playerGroup.position.y=Math.abs(Math.sin(this.clockSec*5))*.16:this.playerGroup.position.y=0;const s=.65+.35*Math.sin(this.clockSec*3.2);for(let i=0;i<this.targetMats.length;i++)this.targetMats[i].emissiveIntensity=this.isDeadlock?.2:s,this.targetMats[i].emissive.setHex(this.isDeadlock?15680580:3462041)}dispose(){var t,e;pt(this.root),this.root.clear(),(t=this.boxGeom)==null||t.dispose(),(e=this.crateBraceGeom)==null||e.dispose(),this.boxGeom=null,this.crateBraceGeom=null,this.boxVisuals=[],this.targetRings=[],this.targetMats=[]}}Ee("sokoban",()=>new nv);const Jc=["U","R","F","D","L","B"],ia={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},ov={U:[0,0,-1],R:[0,1,0],F:[0,1,0],D:[0,0,1],L:[0,1,0],B:[0,1,0]},rv={U:[1,0,0],R:[0,0,-1],F:[1,0,0],D:[1,0,0],L:[0,0,1],B:[-1,0,0]},Qc={U:16317180,R:15680580,F:2278750,D:16436245,L:16347926,B:3900150},av={x:new N(1,0,0),y:new N(0,1,0),z:new N(0,0,1)};class lv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"pivotGroup",new tt);_(this,"cubies",[]);_(this,"size",0);_(this,"cubieGeom",null);_(this,"stickerGeom",null);_(this,"bodyMat",null);_(this,"activeAxis",null);_(this,"startAngle",0);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"solved",!1);_(this,"clockSec",0)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[7,11,9],shadowExtent:7}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.pivotGroup),this.bodyMat=new U({color:1120295,roughness:.32,metalness:.25}),this.bodyMat.userData.shared=!0,this.rebuildCubies(e),this.applySnapshot(e,0)}getCameraPreset(t){const i=(t.state.size||3)===2?5.2:6.8;return{position:[i*.72,i*.58,i*.85],target:[0,0,0],fov:42,maxPolarAngle:Math.PI}}rebuildCubies(t){var i,n;this.detachPivotToStatic(),pt(this.staticGroup),this.staticGroup.clear(),this.cubies=[],(i=this.cubieGeom)==null||i.dispose(),(n=this.stickerGeom)==null||n.dispose();const e=t.state;this.size=e.size===2?2:3;const s=(this.size-1)/2;this.cubieGeom=J(.93,.93,.93,.08,3),this.stickerGeom=J(.76,.76,.04,.06,2);for(let r=0;r<this.size;r++)for(let a=0;a<this.size;a++)for(let l=0;l<this.size;l++){const c=r-s,h=a-s,u=l-s,d=new tt;d.position.set(c,h,u);const f=new P(this.cubieGeom,this.bodyMat);f.castShadow=!0,f.receiveShadow=!0,d.add(f);const g={};for(const v of Jc){const[m,p,y]=ia[v];if(!(m!==0&&Math.abs(c-m*s)<1e-4||p!==0&&Math.abs(h-p*s)<1e-4||y!==0&&Math.abs(u-y*s)<1e-4))continue;const M=new U({color:Qc[v],roughness:.16,metalness:.06}),A=new P(this.stickerGeom,M);A.position.set(m*.47,p*.47,y*.47),A.lookAt(m*2,p*2,y*2),d.add(A),g[v]=M}this.staticGroup.add(d),this.cubies.push({gx:c,gy:h,gz:u,group:d,stickers:g})}}detachPivotToStatic(){for(;this.pivotGroup.children.length>0;){const t=this.pivotGroup.children[0];this.pivotGroup.remove(t),this.staticGroup.add(t)}this.pivotGroup.quaternion.identity(),this.activeAxis=null}paintStickers(t){const e=(this.size-1)/2,s=[];for(let i=0;i<this.size;i++)s.push(i-e);for(const i of Jc){const n=t[i];if(!Array.isArray(n)||n.length!==this.size*this.size)continue;const r=ia[i],a=ov[i],l=rv[i];for(let c=0;c<this.size;c++){const h=s[this.size-1-c];for(let u=0;u<this.size;u++){const d=s[u],f=r[0]*e+a[0]*h+l[0]*d,g=r[1]*e+a[1]*h+l[1]*d,v=r[2]*e+a[2]*h+l[2]*d,m=this.cubies.find(y=>Math.abs(y.gx-f)<1e-4&&Math.abs(y.gy-g)<1e-4&&Math.abs(y.gz-v)<1e-4),p=m==null?void 0:m.stickers[i];if(p){const y=n[c*this.size+u];p.color.setHex(Qc[y]??9741240)}}}}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};if(this.solved=!!i.solved,(s.size!==this.size||this.cubies.length===0)&&this.rebuildCubies(t),this.detachPivotToStatic(),this.paintStickers(s.faces),n.type==="rotate_face"&&n.face&&n.axis&&typeof n.quarters=="number"&&n.quarters!==0&&e>0){const r=ia[n.face],a=n.axis,l=a==="x"?0:a==="y"?1:2,c=(this.size-1)/2,h=r[l]*c;for(const u of this.cubies){const d=l===0?u.gx:l===1?u.gy:u.gz;Math.abs(d-h)<1e-4&&(this.staticGroup.remove(u.group),this.pivotGroup.add(u.group))}this.activeAxis=av[a],this.startAngle=-n.quarters*(Math.PI/2),this.pivotGroup.quaternion.setFromAxisAngle(this.activeAxis,this.startAngle),this.animElapsed=0,this.animDuration=Math.max(.05,e/1e3)}else this.animElapsed=0,this.animDuration=0}update(t){if(this.clockSec+=t,this.activeAxis&&this.animDuration>0){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=Kn(this.animElapsed/this.animDuration),s=this.startAngle*(1-e);this.pivotGroup.quaternion.setFromAxisAngle(this.activeAxis,s),this.animElapsed>=this.animDuration&&(this.detachPivotToStatic(),this.animDuration=0)}this.solved?(this.root.position.y=Math.sin(this.clockSec*2.8)*.08,this.root.rotation.y+=t*.35):(this.root.position.y=0,this.root.rotation.y=0)}dispose(){var t,e,s;this.detachPivotToStatic(),pt(this.root),this.root.clear(),(t=this.cubieGeom)==null||t.dispose(),(e=this.stickerGeom)==null||e.dispose(),(s=this.bodyMat)==null||s.dispose(),this.cubieGeom=null,this.stickerGeom=null,this.bodyMat=null,this.cubies=[]}}Ee("cube",()=>new lv);const gs=.85;function cv(o,t,e){var n,r;if(o.stress_ratio>1+1e-6)return!0;const s=!t.passed||(e==null?void 0:e.type)==="fail",i=(r=(n=t.first_failure)==null?void 0:n.limit)==null?void 0:r.id;return!!(s&&i&&o.id===i)}function hv(o){const t=o.build_bounds,e=t?`${t.minX_m},${t.maxX_m},${t.minY_m},${t.maxY_m}`:"none",s=(o.keepout_rects||[]).map(r=>`${r.id}:${r.kind}:${r.minX_m},${r.maxX_m},${r.minY_m},${r.maxY_m}`).join(";"),i=(o.docks||[]).map(r=>`${r.id}:${r.x_m},${r.y_m}`).join(";"),n=t?(t.minX_m+t.maxX_m)*.5:(o.span_m||12)*.5;return`${o.kind}|${o.span_m}|${o.deck_y}|${o.water_y}|${n}|bb:${e}|k:${s}|d:${i}`}function uv(o,t,e){return e||o>1+1e-6?15680580:!t&&o<=1e-6?6333946:o>.85?16347926:o>.5?15381256:2278750}function dv(o,t,e){if(e)return .13;switch(o.toUpperCase()){case"C":return t?.11:.1;case"H":return .095;case"P":return .11;case"L":default:return .065}}class pv{constructor(){_(this,"root",new tt);_(this,"envGroup",new tt);_(this,"dynamicGroup",new tt);_(this,"waterMesh",null);_(this,"unitCylinder",new re(1,1,1,12));_(this,"nodeGeom",new Re(.16,14,12));_(this,"wheelGeom",new re(.32,.32,.24,16));_(this,"deckBoxGeom",new jt(1,.16,gs*2.15));_(this,"centerX",6);_(this,"spanM",12);_(this,"waterY",-4);_(this,"envSignature","");_(this,"topoSignature","");_(this,"prevNodePos",new Map);_(this,"curNodePos",new Map);_(this,"lastSnapshot",null);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"hasNodeMotion",!1);_(this,"clockSec",0)}init(t,e){this.unitCylinder.userData.shared=!0,this.nodeGeom.userData.shared=!0,this.wheelGeom.userData.shared=!0,this.deckBoxGeom.userData.shared=!0;const s=e.state;this.spanM=Math.max(6,s.span_m||12),this.centerX=this.computeCenterX(s),xe(t,{backgroundHex:594207,fogHex:594207,fogNear:32,fogFar:95,keyPosition:[14,22,18],shadowExtent:Math.max(16,this.spanM*.9)}),t.add(this.root),this.root.add(this.envGroup),this.root.add(this.dynamicGroup),this.rebuildEnvironment(s),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(8,e.span_m||12),i=s*1.15;return{position:[i*.18,s*.28+2.5,i],target:[0,(e.deck_y??0)*.5,0],fov:44,maxPolarAngle:Math.PI*.62}}computeCenterX(t){if(t.nodes&&t.nodes.length>0){let e=1/0,s=-1/0;for(const i of t.nodes)e=Math.min(e,i.x_m),s=Math.max(s,i.x_m);if(Number.isFinite(e)&&Number.isFinite(s))return(e+s)*.5}return(t.span_m||12)*.5}toWorldX(t){return t-this.centerX}rebuildEnvironment(t){var T,b;const e=hv(t);if(e===this.envSignature)return!1;this.envSignature=e,pt(this.envGroup),this.envGroup.clear(),this.waterMesh=null,this.spanM=Math.max(6,t.span_m||12),this.centerX=this.computeCenterX(t),this.waterY=Number.isFinite(t.water_y)?t.water_y:-4;const s=((T=t.build_bounds)==null?void 0:T.minX_m)??0,i=((b=t.build_bounds)==null?void 0:b.maxX_m)??this.spanM,n=this.toWorldX(s),r=this.toWorldX(i),a=t.deck_y??0,l=Math.max(6,a-this.waterY+4),c=new U({color:3359061,roughness:.9,metalness:.05}),h=new U({color:1976635,roughness:.78}),u=14,d=J(u,l,7.5,.25,2),f=new P(d,c);f.position.set(n-u/2+.15,a-l/2,0),f.receiveShadow=!0,this.envGroup.add(f);const g=new P(d,c);g.position.set(r+u/2-.15,a-l/2,0),g.receiveShadow=!0,this.envGroup.add(g);const v=new jt(u,.18,gs*2.2),m=new P(v,h);m.position.set(n-u/2+.15,a+.04,0),m.receiveShadow=!0,this.envGroup.add(m);const p=new P(v,h);p.position.set(r+u/2-.15,a+.04,0),p.receiveShadow=!0,this.envGroup.add(p);const y=new he(this.spanM+40,22),x=new U({color:988970,roughness:.95}),M=new P(y,x);M.rotation.x=-Math.PI/2,M.position.set(0,this.waterY-2.2,0),this.envGroup.add(M);const A=new he(this.spanM+36,18,24,12),E=new ms({color:165063,emissive:481669,emissiveIntensity:.28,roughness:.18,metalness:.1,transparent:!0,opacity:.56}),w=new P(A,E);w.rotation.x=-Math.PI/2,w.position.set(0,this.waterY,0),this.envGroup.add(w),this.waterMesh=w;for(const S of t.keepout_rects||[]){const D=Math.max(.2,S.maxX_m-S.minX_m),G=Math.max(.2,S.maxY_m-S.minY_m),k=this.toWorldX((S.minX_m+S.maxX_m)*.5),O=(S.minY_m+S.maxY_m)*.5,$=S.kind==="boat",B=$?440020:16096779,V=new jt(D,G,gs*2.5),F=new wi({color:B,transparent:!0,opacity:$?.08:.1,depthWrite:!1}),q=new P(V,F);q.position.set(k,O,0),this.envGroup.add(q);const et=new Rl(V),mt=new fn({color:B,transparent:!0,opacity:.55}),vt=new dr(et,mt);vt.position.set(k,O,0),this.envGroup.add(vt)}for(const S of t.docks||[]){const D=this.toWorldX(S.x_m),G=S.y_m,k=J(2.6,.28,gs*2.6,.06,2),O=new U({color:1096065,emissive:366185,emissiveIntensity:.35,roughness:.35}),$=new P(k,O);$.position.set(D+1.1,G-.14,0),$.castShadow=!0,$.receiveShadow=!0,this.envGroup.add($)}return!0}applySnapshot(t,e){const s=t.state,i=t.anim_hint??{},n=this.rebuildEnvironment(s),r=(s.nodes||[]).map(c=>`${c.id}:${c.role}:${c.leaf??""}`).join("|"),a=n||i.type==="idle"||r!==this.topoSignature||e<=0;this.topoSignature=r,this.prevNodePos=a?new Map:new Map(this.curNodePos);const l=new Map;for(const c of s.nodes||[])l.set(c.id,[c.x_m,c.y_m]);if(this.curNodePos=l,this.lastSnapshot=t,this.hasNodeMotion=!1,!a&&e>0&&this.prevNodePos.size>0)for(const[c,h]of l.entries()){const u=this.prevNodePos.get(c);if(u&&(Math.abs(u[0]-h[0])>.001||Math.abs(u[1]-h[1])>.001)){this.hasNodeMotion=!0;break}}this.animElapsed=0,this.animDuration=this.hasNodeMotion?Math.max(0,e/1e3):0,this.rebuildDynamicGeometry(t,this.animDuration===0?1:0)}getInterpolatedNode(t,e){const s=this.curNodePos.get(t);if(!s)return null;const i=this.prevNodePos.get(t);return!i||e>=1?s:[Ft(i[0],s[0],e),Ft(i[1],s[1],e)]}rebuildDynamicGeometry(t,e){pt(this.dynamicGroup),this.dynamicGroup.clear();const s=t.state,i=t.anim_hint??{},n=i.phase==="sweep"||i.phase==="verdict"||i.type==="load_sweep"||i.type==="pass"||i.type==="fail",r=new Map;for(const x of s.nodes||[]){const M=this.getInterpolatedNode(x.id,e);M&&r.set(x.id,M)}const a=new U({color:14870768,roughness:.4,metalness:.4}),l=new U({color:3718648,roughness:.35,metalness:.4}),c=new U({color:16096779,roughness:.4,metalness:.5});for(const x of s.nodes||[]){const M=r.get(x.id);if(!M)continue;const A=this.toWorldX(M[0]),E=M[1],w=x.role==="anchor"?c:x.role==="added"?l:a;for(const b of[-1,1]){const S=new P(this.nodeGeom,w);S.position.set(A,E,b*gs),S.castShadow=!0,this.dynamicGroup.add(S)}const T=new P(this.unitCylinder,new U({color:4674921,roughness:.6,metalness:.35}));cr(T,new N(A,E,-gs),new N(A,E,gs),.055),this.dynamicGroup.add(T)}const h=new U({color:9741240,roughness:.5,metalness:.35});for(const x of s.supports||[]){const M=r.get(x.node);if(!M)continue;const A=this.toWorldX(M[0]),E=M[1];for(const w of[-1,1]){const T=new P(new Zn(.28,.48,x.x&&x.y?4:16),h);T.position.set(A,E-.26,w*gs),this.dynamicGroup.add(T)}}const u=new Set((s.nodes||[]).filter(x=>x.role==="deck").map(x=>x.id)),d=new U({color:1976635,roughness:.8,metalness:.1}),f=(x,M)=>{const A=r.get(x.a),E=r.get(x.b);if(!A||!E)return;const w=this.toWorldX(A[0]),T=A[1],b=this.toWorldX(E[0]),S=E[1],D=cv(x,s,i),G=x.is_hydraulic?D?15680580:16096779:uv(x.stress_ratio,n,D),k=new U({color:G,emissive:D?15680580:0,emissiveIntensity:D?.55:0,roughness:x.is_hydraulic?.22:.45,metalness:x.is_hydraulic?.72:.35}),O=dv(x.profile,M,!!x.is_hydraulic);for(const $ of[-1,1]){const B=new P(this.unitCylinder,k);cr(B,new N(w,T,$*gs),new N(b,S,$*gs),O),B.castShadow=!0,this.dynamicGroup.add(B)}if(M&&u.has(x.a)&&u.has(x.b)){const $=b-w,B=S-T,V=Math.hypot($,B);if(V>1e-4){const F=new P(this.deckBoxGeom,d);F.position.set((w+b)*.5,(T+S)*.5+.04,0),F.rotation.z=Math.atan2(B,$),F.scale.set(V,1,1),F.receiveShadow=!0,this.dynamicGroup.add(F)}}};for(const x of s.fixed_members||[])f(x,!0);for(const x of s.submitted_members||[])f(x,!1);const g=[];for(const x of s.fixed_members||[]){if(!u.has(x.a)||!u.has(x.b))continue;const M=r.get(x.a),A=r.get(x.b);if(!M||!A)continue;const[E,w]=M[0]<=A[0]?M:A,[T,b]=M[0]<=A[0]?A:M;g.push({x0:E,y0:w,x1:T,y1:b})}const v=x=>{for(const M of g)if(x>=M.x0-.15&&x<=M.x1+.15&&M.x1-M.x0>1e-4){const A=Math.max(0,Math.min(1,(x-M.x0)/(M.x1-M.x0)));return Ft(M.y0,M.y1,A)}return s.deck_y??0},m=new U({color:16007006,roughness:.35,metalness:.25}),p=new U({color:14870768,roughness:.3,metalness:.3}),y=new U({color:988970,roughness:.85});for(const x of s.vehicle_positions||[]){const M=x.axle_xs&&x.axle_xs.length>0?x.axle_xs:[x.front_m],A=Math.max(...M),E=Math.min(...M),w=v(A),T=v(E),b=this.toWorldX((A+E)*.5),S=(w+T)*.5,D=Math.abs(A-E)>.1?Math.atan2(w-T,A-E):0,G=new tt;G.position.set(b,S+.12,0),G.rotation.z=D;const k=Math.max(2.1,A-E+1),O=new P(J(k*.72,.82,1.1,.06,2),m);O.position.set(-k*.14,.74,0),O.castShadow=!0,G.add(O);const $=new P(J(k*.32,.72,1.04,.06,2),p);$.position.set(k*.36,.68,0),$.castShadow=!0,G.add($);const B=(A+E)*.5;for(const V of M){const F=V-B;for(const q of[-1,1]){const et=new P(this.wheelGeom,y);et.rotation.x=Math.PI/2,et.position.set(F,.32,q*.52),G.add(et)}}this.dynamicGroup.add(G)}}update(t){if(this.clockSec+=t,this.lastSnapshot&&this.animDuration>0&&this.animElapsed<this.animDuration){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=Me(this.animElapsed/this.animDuration);this.rebuildDynamicGeometry(this.lastSnapshot,e),this.animElapsed>=this.animDuration&&(this.animDuration=0)}this.waterMesh&&(this.waterMesh.position.y=this.waterY+Math.sin(this.clockSec*1.4)*.04)}dispose(){pt(this.root),this.root.clear(),this.unitCylinder.dispose(),this.nodeGeom.dispose(),this.wheelGeom.dispose(),this.deckBoxGeom.dispose(),this.prevNodePos.clear(),this.curNodePos.clear(),this.lastSnapshot=null}}Ee("bridge_lab",()=>new pv);function _e(o,t,e){if(typeof document>"u"){const r=new Tp(new Uint8Array([255,255,255,255]),1,1);return r.needsUpdate=!0,r}const s=document.createElement("canvas");s.width=o,s.height=t;const i=s.getContext("2d");i&&(i.clearRect(0,0,o,t),e(i,o,t));const n=new Pp(s);return n.colorSpace=Je,n.anisotropy=4,n.needsUpdate=!0,n}function be(o){for(const t of o.values()){const e=t;for(const s of Object.values(e))s instanceof Le&&s.dispose();t.dispose()}o.clear()}const cl=1.02,hl=.14,th=.24,eh=.19,hi=.08;function sh(o){return(Array.isArray(o.givens)?o.givens:[]).map(e=>Array.isArray(e)?e.join(","):"").join(";")}function ih(o,t){const e=Math.floor(t/3)-1,s=Math.floor(o/3)-1;return[(t-4)*cl+e*hl,(o-4)*cl+s*hl]}function Do(o,t){return`${o},${t}`}class fv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"dynamicGroup",new tt);_(this,"cells",[]);_(this,"boardSignature","");_(this,"solved",!1);_(this,"conflictKeys",new Set);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"givenTileGeom",null);_(this,"playerTileGeom",null);_(this,"digitPlaneGeom",null);_(this,"conflictRingGeom",null);_(this,"digitMaterials",new Map);_(this,"colorGiven",new Dt(1976635));_(this,"colorPlayer",new Dt(947344));_(this,"colorPlayerSolved",new Dt(292951));_(this,"colorConflict",new Dt(10033947))}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[10,18,12],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dynamicGroup),this.givenTileGeom=J(.84,th,.84,.06,2),this.givenTileGeom.userData.shared=!0,this.playerTileGeom=J(.82,eh,.82,.06,2),this.playerTileGeom.userData.shared=!0,this.digitPlaneGeom=new he(.7,.7),this.digitPlaneGeom.userData.shared=!0,this.conflictRingGeom=new jn(.42,.48,4),this.conflictRingGeom.rotateZ(Math.PI/4),this.conflictRingGeom.rotateX(-Math.PI/2),this.conflictRingGeom.userData.shared=!0,this.buildDigitMaterials(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,12.2,7.6],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}buildDigitMaterials(){for(let t=1;t<=9;t++){const e=_e(128,128,(r,a,l)=>{r.fillStyle="#fde68a",r.font="700 84px ui-sans-serif, system-ui, -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2+4)}),s=new U({map:e,transparent:!0,roughness:.35,metalness:.15,depthWrite:!1});s.userData.shared=!0,this.digitMaterials.set(`given:${t}`,s);const i=_e(128,128,(r,a,l)=>{r.fillStyle="#e0f2fe",r.font="700 84px ui-sans-serif, system-ui, -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(56, 189, 248, 0.65)",r.shadowBlur=10,r.fillText(String(t),a/2,l/2+4)}),n=new U({map:i,emissive:3718648,emissiveMap:i,emissiveIntensity:.45,transparent:!0,roughness:.2,depthWrite:!1});n.userData.shared=!0,this.digitMaterials.set(`player:${t}`,n)}}rebuildBoard(t){var w;pt(this.staticGroup),this.staticGroup.clear(),pt(this.dynamicGroup),this.dynamicGroup.clear(),this.cells=[];const e=t.state;this.boardSignature=sh(e);const s=J(10.8,.44,10.8,.18,2),i=new U({color:988970,roughness:.78,metalness:.18}),n=new P(s,i);n.position.y=-.22,n.receiveShadow=!0,this.staticGroup.add(n);const r=J(10.05,.16,10.05,.1,2),a=new U({color:14870768,roughness:.34,metalness:.04}),l=new P(r,a);l.position.y=0,l.receiveShadow=!0,l.castShadow=!0,this.staticGroup.add(l);const c=J(.92,.03,.92,.03,1),h=new U({color:16317180,roughness:.28}),u=new U({color:13358561,roughness:.36});for(let T=0;T<9;T++)for(let b=0;b<9;b++){const[S,D]=ih(T,b),G=(Math.floor(T/3)+Math.floor(b/3))%2,k=new P(c,G===0?h:u);k.position.set(S,hi-.005,D),k.receiveShadow=!0,this.staticGroup.add(k)}const d=new U({color:9741240,roughness:.28,metalness:.74}),f=9.52,g=f+.16,v=f/2,m=9.32,p=1.5*cl+.5*hl,y=J(g,.16,.16,.03,1),x=J(.16,.16,g,.03,1);for(const T of[-1,1]){const b=new P(y,d);b.position.set(0,hi+.06,T*v),b.castShadow=!0,b.receiveShadow=!0,this.staticGroup.add(b);const S=new P(x,d);S.position.set(T*v,hi+.06,0),S.castShadow=!0,S.receiveShadow=!0,this.staticGroup.add(S)}const M=J(m,.14,.09,.02,1),A=J(.09,.14,m,.02,1);for(const T of[-1,1]){const b=new P(M,d);b.position.set(0,hi+.065,T*p),b.castShadow=!0,this.staticGroup.add(b);const S=new P(A,d);S.position.set(T*p,hi+.065,0),S.castShadow=!0,this.staticGroup.add(S)}const E=e.givens??[];for(let T=0;T<9;T++){const b=[];for(let S=0;S<9;S++){const[D,G]=ih(T,S),k=((w=E[T])==null?void 0:w[S])??0,O=k!==0,$=O?th:eh,B=hi+$*.5,V=new tt;V.position.set(D,B,G);const F=new U({color:O?this.colorGiven.clone():this.colorPlayer.clone(),roughness:O?.42:.2,metalness:O?.16:.25,emissive:O?0:561586,emissiveIntensity:O?0:.24}),q=new P(O?this.givenTileGeom:this.playerTileGeom,F);q.castShadow=!0,q.receiveShadow=!0,V.add(q);const et=this.digitMaterials.get(`${O?"given":"player"}:${k||1}`),mt=new P(this.digitPlaneGeom,et);mt.rotation.x=-Math.PI/2,mt.position.y=$*.5+.004,V.add(mt);const vt=new U({color:15680580,emissive:15680580,emissiveIntensity:.9,roughness:.25,side:rs}),Gt=new P(this.conflictRingGeom,vt);Gt.position.set(D,hi+.016,G),Gt.visible=!1,this.dynamicGroup.add(V),this.dynamicGroup.add(Gt),b.push({r:T,c:S,isGiven:O,value:k,prevValue:k,tileGroup:V,tileMesh:q,tileMat:F,digitMesh:mt,conflictFrame:Gt,conflictMat:vt,baseY:B,animKind:"none"})}this.cells.push(b)}}applySnapshot(t,e){var u;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=sh(s)!==this.boardSignature||this.cells.length!==9;a&&this.rebuildBoard(t),this.conflictKeys=new Set((s.conflicts??[]).map(([d,f])=>Do(d,f)));const l=new Set,c=new Set;if(!a&&e>0){if(n.type==="set_cells"&&Array.isArray(n.cells))for(const d of n.cells)l.add(Do(d.r,d.c));else if(n.type==="clear_cells"&&Array.isArray(n.cells))for(const d of n.cells)c.add(Do(d.r,d.c))}const h=s.board??[];for(let d=0;d<9;d++)for(let f=0;f<9;f++){const g=this.cells[d][f],v=((u=h[d])==null?void 0:u[f])??0,m=Do(d,f),p=v!==g.value;g.prevValue=g.value,g.value=v,!a&&e>0&&(l.has(m)||p&&v!==0)?g.animKind="drop":!a&&e>0&&(c.has(m)||p&&v===0)?g.animKind=g.prevValue!==0?"clear":"none":g.animKind="none";const y=g.animKind==="clear"?g.prevValue:v;if(y>=1&&y<=9){const M=g.isGiven?"given":"player";g.digitMesh.material=this.digitMaterials.get(`${M}:${y}`),g.tileGroup.visible=!0}else g.tileGroup.visible=!1;const x=this.conflictKeys.has(m);g.conflictFrame.visible=x&&v!==0,x&&v!==0?(g.tileMat.color.copy(this.colorConflict),g.tileMat.emissive.setHex(15680580),g.tileMat.emissiveIntensity=.65):g.isGiven?(g.tileMat.color.copy(this.colorGiven),g.tileMat.emissive.setHex(0),g.tileMat.emissiveIntensity=0):(g.tileMat.color.copy(this.solved?this.colorPlayerSolved:this.colorPlayer),g.tileMat.emissive.setHex(this.solved?1096065:561586),g.tileMat.emissiveIntensity=this.solved?.5:.25)}this.animElapsed=0,this.animDuration=!a&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t);for(let s=0;s<9;s++)for(let i=0;i<9;i++){const n=this.cells[s][i];if(n.animKind==="drop"){n.tileGroup.position.y=Ft(n.baseY+.58,n.baseY,e);const r=Ft(.78,1,e);n.tileGroup.scale.set(r,r,r),t>=1&&(n.animKind="none")}else if(n.animKind==="clear")if(t>=1)n.tileGroup.visible=!1,n.tileGroup.scale.set(1,1,1),n.tileGroup.position.y=n.baseY,n.animKind="none";else{const r=Ft(1,.05,e);n.tileGroup.position.y=Ft(n.baseY,n.baseY+.35,e),n.tileGroup.scale.set(r,r,r)}else n.tileGroup.position.y=n.baseY,n.tileGroup.scale.set(1,1,1)}}update(t){var e;if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.conflictKeys.size>0){const s=.55+.45*Math.sin(this.clockSec*5.2);for(const i of this.conflictKeys){const[n,r]=i.split(","),a=(e=this.cells[Number(n)])==null?void 0:e[Number(r)];a&&a.conflictFrame.visible&&(a.conflictMat.emissiveIntensity=s,a.tileMat.emissiveIntensity=.35+.4*s)}}if(this.solved&&this.animDuration===0)for(let s=0;s<9;s++)for(let i=0;i<9;i++){const n=this.cells[s][i];if(!n.isGiven&&n.value!==0){const r=Math.sin(this.clockSec*3.4-(s+i)*.45)*.035;n.tileGroup.position.y=n.baseY+Math.max(0,r)}}}dispose(){var t,e,s,i;pt(this.root),this.root.clear(),(t=this.givenTileGeom)==null||t.dispose(),(e=this.playerTileGeom)==null||e.dispose(),(s=this.digitPlaneGeom)==null||s.dispose(),(i=this.conflictRingGeom)==null||i.dispose(),this.givenTileGeom=null,this.playerTileGeom=null,this.digitPlaneGeom=null,this.conflictRingGeom=null,be(this.digitMaterials),this.cells=[]}}Ee("sudoku",()=>new fv);const mv={1:"#1d4ed8",2:"#15803d",3:"#dc2626",4:"#1e3a8a",5:"#7f1d1d",6:"#0f766e",7:"#111827",8:"#4b5563"},Go=.14,nh=-.06,gv=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,1,1],[-1,1,1],[1,-1,1],[-1,-1,1],[1,1,-1],[-1,1,-1],[1,-1,-1],[-1,-1,-1]];function oh(o){return`${o.rows||8}x${o.cols||8}|m:${o.mine_count??0}`}function zi(o,t){return`${o},${t}`}class _v{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"dynamicGroup",new tt);_(this,"cells",[]);_(this,"blastRing",null);_(this,"blastMat",null);_(this,"rows",0);_(this,"cols",0);_(this,"boardSignature","");_(this,"solved",!1);_(this,"failed",!1);_(this,"hitMinePos",null);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"coverGeom",null);_(this,"digitPlaneGeom",null);_(this,"poleGeom",null);_(this,"flagBaseGeom",null);_(this,"pennantGeom",null);_(this,"mineSphereGeom",null);_(this,"mineSpikeGeom",null);_(this,"poleMat",null);_(this,"pennantMat",null);_(this,"mineBodyMat",null);_(this,"mineHitMat",null);_(this,"clueMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(8,s.rows||8,s.cols||8);xe(t,{backgroundHex:725536,keyPosition:[i*.9,i*1.4,i*1],shadowExtent:i*.78}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dynamicGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(6,e.rows||8,e.cols||8);return{position:[0,s*1.18,s*.94],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}initSharedAssets(){this.coverGeom=J(.88,.24,.88,.05,2),this.coverGeom.userData.shared=!0,this.digitPlaneGeom=new he(.76,.76),this.digitPlaneGeom.userData.shared=!0,this.poleGeom=new re(.025,.03,.46,10),this.poleGeom.userData.shared=!0,this.flagBaseGeom=new re(.11,.14,.04,14),this.flagBaseGeom.userData.shared=!0;const t=new Hn;t.moveTo(0,.12),t.lineTo(.28,.02),t.lineTo(0,-.09),t.closePath(),this.pennantGeom=new mn(t,{depth:.024,bevelEnabled:!1}),this.pennantGeom.translate(0,0,-.012),this.pennantGeom.userData.shared=!0,this.mineSphereGeom=new Re(.23,18,14),this.mineSphereGeom.userData.shared=!0,this.mineSpikeGeom=new Zn(.045,.16,8),this.mineSpikeGeom.userData.shared=!0,this.poleMat=new U({color:14870768,metalness:.75,roughness:.25}),this.poleMat.userData.shared=!0,this.pennantMat=new U({color:15680580,emissive:10033947,emissiveIntensity:.35,roughness:.35}),this.pennantMat.userData.shared=!0,this.mineBodyMat=new U({color:1120295,metalness:.82,roughness:.18}),this.mineBodyMat.userData.shared=!0,this.mineHitMat=new U({color:8330525,emissive:15680580,emissiveIntensity:.95,metalness:.55,roughness:.22}),this.mineHitMat.userData.shared=!0;for(let e=1;e<=8;e++){const s=_e(128,128,(n,r,a)=>{n.fillStyle=mv[e]??"#111827",n.font="800 88px ui-sans-serif, system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(e),r/2,a/2+4)}),i=new U({map:s,transparent:!0,roughness:.4,depthWrite:!1});i.userData.shared=!0,this.clueMaterials.set(`clue:${e}`,i)}}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}createMineMeshGroup(t){const e=new tt,s=t?this.mineHitMat:this.mineBodyMat,i=new P(this.mineSphereGeom,s);i.castShadow=!0,e.add(i);const n=new N(0,1,0),r=new N;for(const[a,l,c]of gv){r.set(a,l,c).normalize();const h=new P(this.mineSpikeGeom,s);h.position.copy(r).multiplyScalar(.24),h.quaternion.setFromUnitVectors(n,r),e.add(h)}return e}setMineMaterial(t,e){const s=e?this.mineHitMat:this.mineBodyMat;for(const i of t.children)i instanceof P&&(i.material=s)}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.dynamicGroup),this.dynamicGroup.clear(),this.cells=[],this.blastRing=null,this.blastMat=null;const e=t.state;this.rows=Math.max(1,e.rows||8),this.cols=Math.max(1,e.cols||8),this.boardSignature=oh(e);const s=J(this.cols+.72,.38,this.rows+.72,.16,2),i=new U({color:988970,roughness:.82,metalness:.14}),n=new P(s,i);n.position.y=-.22,n.receiveShadow=!0,this.staticGroup.add(n);const r=J(.92,.08,.92,.03,1),a=new U({color:14870768,roughness:.72}),l=new U({color:13819112,roughness:.72});for(let c=0;c<this.rows;c++){const h=[];for(let u=0;u<this.cols;u++){const[d,f]=this.gridToWorld(c,u),g=(c+u)%2===0,v=new P(r,g?a:l);v.position.set(d,-.02,f),v.receiveShadow=!0,this.staticGroup.add(v);const m=new P(this.digitPlaneGeom,this.clueMaterials.get("clue:1"));m.rotation.x=-Math.PI/2,m.position.set(d,.026,f),m.visible=!1,this.dynamicGroup.add(m);const p=g?3112271:2583363,y=new U({color:p,roughness:.56,metalness:.06}),x=new P(this.coverGeom,y);x.position.set(d,Go,f),x.castShadow=!0,x.receiveShadow=!0,this.dynamicGroup.add(x);const M=new tt;M.position.set(d,Go+.12,f);const A=new P(this.flagBaseGeom,this.poleMat);A.position.y=.02,M.add(A);const E=new P(this.poleGeom,this.poleMat);E.position.y=.24,E.castShadow=!0,M.add(E);const w=new P(this.pennantGeom,this.pennantMat);w.position.set(.01,.35,0),w.castShadow=!0,M.add(w),M.visible=!1,this.dynamicGroup.add(M);const T=this.createMineMeshGroup(!1);T.position.set(d,.22,f),T.visible=!1,this.dynamicGroup.add(T),h.push({r:c,c:u,revealed:!1,flagged:!1,hasMine:!1,isHitMine:!1,coverMesh:x,coverMat:y,digitMesh:m,flagGroup:M,mineGroup:T,revealDelayNorm:0,animType:"none",baseCoverColor:p})}this.cells.push(h)}this.blastMat=new U({color:15680580,emissive:16347926,emissiveIntensity:1.1,transparent:!0,opacity:.85,roughness:.2}),this.blastRing=new P(new de(.45,.045,10,32),this.blastMat),this.blastRing.rotation.x=Math.PI/2,this.blastRing.visible=!1,this.dynamicGroup.add(this.blastRing)}applySnapshot(t,e){var f,g;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!(i.failed||s.hit_mine!==null),this.hitMinePos=s.hit_mine??null;const a=oh(s)!==this.boardSignature||this.cells.length!==s.rows;a&&this.rebuildBoard(t);const l=s.visible??[],c=new Set((s.flags??[]).map(([v,m])=>zi(v,m))),h=new Set;if(Array.isArray(s.mines))for(const[v,m]of s.mines)h.add(zi(v,m));s.hit_mine&&h.add(zi(s.hit_mine[0],s.hit_mine[1]));let u=a||e<=0;if(!u)for(let v=0;v<this.rows;v++){for(let m=0;m<this.cols;m++){const p=((f=l[v])==null?void 0:f[m])??null;if(this.cells[v][m].revealed&&p===null){u=!0;break}}if(u)break}const d=new Map;if(n.type==="reveal"&&Array.isArray(n.cells)){const v=n.cells,m=Math.max(1,v.length);v.forEach((p,y)=>{typeof p=="object"&&p!==null&&"r"in p&&"c"in p&&d.set(zi(p.r,p.c),y/m)})}else if(n.type==="explode"&&Array.isArray(n.revealed)){const v=Math.max(1,n.revealed.length);n.revealed.forEach((m,p)=>{d.set(zi(m.r,m.c),p/v)})}for(let v=0;v<this.rows;v++)for(let m=0;m<this.cols;m++){const p=this.cells[v][m],y=zi(v,m),x=((g=l[v])==null?void 0:g[m])??null,M=x!==null,A=!M&&c.has(y),E=h.has(y),w=s.hit_mine!==null&&s.hit_mine[0]===v&&s.hit_mine[1]===m,T=p.revealed,b=p.flagged;p.revealed=M,p.flagged=A,p.hasMine=E,p.isHitMine=w,M&&x>=1&&x<=8?(p.digitMesh.material=this.clueMaterials.get(`clue:${x}`),p.digitMesh.visible=!0):p.digitMesh.visible=!1,E?(this.setMineMaterial(p.mineGroup,w),p.mineGroup.visible=!0,p.mineGroup.position.y=w?.25:.34):p.mineGroup.visible=!1,w?p.coverMesh.visible=!1:E&&!M?(p.coverMesh.visible=!0,p.coverMat.transparent=!0,p.coverMat.opacity=.36,p.coverMat.color.setHex(4674921),p.coverMat.emissive.setHex(15680580),p.coverMat.emissiveIntensity=.18):(p.coverMat.transparent=!1,p.coverMat.opacity=1,p.coverMat.color.setHex(this.solved&&!M?1096065:p.baseCoverColor),p.coverMat.emissive.setHex(0),p.coverMat.emissiveIntensity=0),!u&&!T&&M?(p.animType="reveal",p.revealDelayNorm=(d.get(y)??0)*.55):!u&&!b&&A?(p.animType="flag_in",p.revealDelayNorm=0):!u&&b&&!A?(p.animType="flag_out",p.revealDelayNorm=0):(p.animType="none",p.revealDelayNorm=0)}if(this.blastRing&&s.hit_mine){const[v,m]=this.gridToWorld(s.hit_mine[0],s.hit_mine[1]);this.blastRing.position.set(v,.08,m),this.blastRing.visible=!0}else this.blastRing&&(this.blastRing.visible=!1);this.animElapsed=0,this.animDuration=!u&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){for(let e=0;e<this.rows;e++)for(let s=0;s<this.cols;s++){const i=this.cells[e][s];if(i.isHitMine){i.coverMesh.visible=!1,i.flagGroup.visible=!1;continue}if(i.animType==="reveal"){const n=Ie((t-i.revealDelayNorm)/(1-i.revealDelayNorm+1e-4),0,1),r=Me(n);if(n>=1)i.coverMesh.visible=!1,i.coverMesh.scale.set(1,1,1),i.coverMesh.position.y=nh,i.animType="none";else{i.coverMesh.visible=!0,i.coverMesh.position.y=Ft(Go,nh,r);const a=Ft(1,.1,r),l=Ft(1,.72,r);i.coverMesh.scale.set(l,a,l)}}else i.coverMesh.visible=!i.revealed,i.coverMesh.position.y=Go,i.coverMesh.scale.set(1,1,1);if(i.animType==="flag_in"){const n=Me(t);i.flagGroup.visible=!0;const r=Ft(.1,1,n);i.flagGroup.scale.set(r,r,r),t>=1&&(i.animType="none")}else if(i.animType==="flag_out")if(t>=1)i.flagGroup.visible=!1,i.flagGroup.scale.set(1,1,1),i.animType="none";else{const n=Ft(1,.05,Me(t));i.flagGroup.visible=!0,i.flagGroup.scale.set(n,n,n)}else i.flagGroup.visible=i.flagged,i.flagGroup.scale.set(1,1,1)}}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.failed&&this.hitMinePos&&this.blastRing&&this.blastMat){const e=this.clockSec*1.6%1,s=.65+e*1.45;this.blastRing.visible=!0,this.blastRing.scale.set(s,s,1),this.blastMat.opacity=(1-e)*.9,this.mineHitMat&&(this.mineHitMat.emissiveIntensity=.65+.55*Math.sin(this.clockSec*7))}}dispose(){var t,e,s,i,n,r,a,l,c,h,u;pt(this.root),this.root.clear(),(t=this.coverGeom)==null||t.dispose(),(e=this.digitPlaneGeom)==null||e.dispose(),(s=this.poleGeom)==null||s.dispose(),(i=this.flagBaseGeom)==null||i.dispose(),(n=this.pennantGeom)==null||n.dispose(),(r=this.mineSphereGeom)==null||r.dispose(),(a=this.mineSpikeGeom)==null||a.dispose(),(l=this.poleMat)==null||l.dispose(),(c=this.pennantMat)==null||c.dispose(),(h=this.mineBodyMat)==null||h.dispose(),(u=this.mineHitMat)==null||u.dispose(),this.coverGeom=null,this.digitPlaneGeom=null,this.poleGeom=null,this.flagBaseGeom=null,this.pennantGeom=null,this.mineSphereGeom=null,this.mineSpikeGeom=null,this.poleMat=null,this.pennantMat=null,this.mineBodyMat=null,this.mineHitMat=null,this.blastRing=null,this.blastMat=null,be(this.clueMaterials),this.cells=[]}}Ee("minesweeper",()=>new _v);const vv=1.18,Vs=-3.05,na=-1.25,rh=.9,ah=.028,lh=1.28;function ch(o){var t;return`r:${o.max_rank||13}|cols:${((t=o.columns)==null?void 0:t.length)??8}`}function Hi(o){return(o-3.5)*vv}function Mv(o){const t=o.slice(-1).toUpperCase();return{rank:o.slice(0,-1).toUpperCase(),suitChar:t,isRed:t==="H"||t==="D"}}function oa(o,t,e,s,i){const n=i*.5;if(o.save(),o.translate(e,s),o.beginPath(),t==="D")o.moveTo(0,-n),o.lineTo(n*.78,0),o.lineTo(0,n),o.lineTo(-n*.78,0),o.closePath(),o.fill();else if(t==="H")o.moveTo(0,n*.92),o.bezierCurveTo(-n*1.15,n*.2,-n*1.12,-n*.85,-n*.46,-n*.88),o.bezierCurveTo(-n*.14,-n*.9,0,-n*.56,0,-n*.36),o.bezierCurveTo(0,-n*.56,n*.14,-n*.9,n*.46,-n*.88),o.bezierCurveTo(n*1.12,-n*.85,n*1.15,n*.2,0,n*.92),o.closePath(),o.fill();else if(t==="S")o.moveTo(0,-n*.95),o.bezierCurveTo(n*1.08,-n*.12,n*1.05,n*.68,n*.42,n*.62),o.bezierCurveTo(n*.18,n*.6,n*.08,n*.45,n*.06,n*.34),o.lineTo(n*.3,n*.95),o.lineTo(-n*.3,n*.95),o.lineTo(-n*.06,n*.34),o.bezierCurveTo(-n*.08,n*.45,-n*.18,n*.6,-n*.42,n*.62),o.bezierCurveTo(-n*1.05,n*.68,-n*1.08,-n*.12,0,-n*.95),o.closePath(),o.fill();else if(t==="C"){const r=n*.4;o.arc(0,-n*.44,r,0,Math.PI*2),o.arc(-n*.46,n*.14,r,0,Math.PI*2),o.arc(n*.46,n*.14,r,0,Math.PI*2),o.fill(),o.beginPath(),o.moveTo(0,-n*.08),o.lineTo(n*.3,n*.95),o.lineTo(-n*.3,n*.95),o.closePath(),o.fill()}else o.font=`700 ${Math.round(i)}px ui-sans-serif, system-ui, -apple-system, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(t,0,0);o.restore()}class xv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"cardsGroup",new tt);_(this,"cards",new Map);_(this,"foundationFrames",[]);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"cardBodyGeom",null);_(this,"cardFaceGeom",null);_(this,"cardSideMat",null);_(this,"cardFaceMaterials",new Map);_(this,"labelMaterials",new Map)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[9,17,12],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cardsGroup),this.cardBodyGeom=J(rh,ah,lh,.045,2),this.cardBodyGeom.userData.shared=!0,this.cardFaceGeom=new he(rh-.04,lh-.04),this.cardFaceGeom.userData.shared=!0,this.cardSideMat=new U({color:15857145,roughness:.36,metalness:.04}),this.cardSideMat.userData.shared=!0,this.buildTable(),this.boardSignature=ch(e.state),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,11.4,8.8],target:[0,0,.3],fov:42,maxPolarAngle:Math.PI*.46}}getSlotLabelMaterial(t,e){const s=`${t}:${e}`,i=this.labelMaterials.get(s);if(i)return i;const n=_e(128,128,(a,l,c)=>{a.fillStyle=e,a.font="700 44px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2)}),r=new U({map:n,transparent:!0,roughness:.5,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(s,r),r}getCardFaceMaterial(t){const e=this.cardFaceMaterials.get(t);if(e)return e;const{rank:s,suitChar:i,isRed:n}=Mv(t),r=n?"#dc2626":"#0f172a",a=_e(256,358,(c,h,u)=>{c.fillStyle="#f8fafc",c.fillRect(0,0,h,u),c.strokeStyle="#cbd5e1",c.lineWidth=6,c.strokeRect(6,6,h-12,u-12),c.fillStyle=r,c.font="800 54px ui-sans-serif, system-ui, -apple-system, sans-serif",c.textAlign="left",c.textBaseline="top",c.fillText(s,20,16),oa(c,i,h-44,42,46),oa(c,i,h/2,u/2+12,114),c.font="700 38px ui-sans-serif, system-ui, -apple-system, sans-serif",c.textAlign="right",c.textBaseline="bottom",c.fillText(s,h-54,u-16),oa(c,i,h-32,u-36,30)}),l=new U({map:a,roughness:.42,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return l.userData.shared=!0,this.cardFaceMaterials.set(t,l),l}buildTable(){pt(this.staticGroup),this.staticGroup.clear(),this.foundationFrames=[];const t=J(11.4,.44,10.2,.24,3),e=new U({color:4858384,roughness:.46,metalness:.08}),s=new P(t,e);s.position.set(0,-.2,.35),s.receiveShadow=!0,this.staticGroup.add(s);const i=J(10.5,.14,9.3,.14,2),n=new U({color:1003826,roughness:.92,metalness:.02}),r=new P(i,n);r.position.set(0,.01,.35),r.receiveShadow=!0,this.staticGroup.add(r);const a=J(.98,.04,1.36,.06,2),l=new he(.65,.65),c=new U({color:1976635,roughness:.5,metalness:.35}),h=new U({color:9741240,roughness:.3,metalness:.65}),u=J(1.04,.03,1.42,.06,2);for(let g=0;g<4;g++){const v=Hi(g),m=new P(u,h);m.position.set(v,.085,Vs),this.staticGroup.add(m);const p=new P(a,c);p.position.set(v,.095,Vs),p.receiveShadow=!0,this.staticGroup.add(p);const y=new P(l,this.getSlotLabelMaterial(`F${g}`,"#cbd5e1"));y.rotation.x=-Math.PI/2,y.position.set(v,.118,Vs),this.staticGroup.add(y)}const d=new U({color:413243,roughness:.65,metalness:.15});for(let g=0;g<4;g++){const v=Hi(4+g),m=new U({color:16096779,emissive:14251782,emissiveIntensity:.15,roughness:.26,metalness:.72});this.foundationFrames.push(m);const p=new P(u,m);p.position.set(v,.085,Vs),this.staticGroup.add(p);const y=new P(a,d);y.position.set(v,.095,Vs),y.receiveShadow=!0,this.staticGroup.add(y);const x=new P(l,this.getSlotLabelMaterial(`H${g}`,"#fde68a"));x.rotation.x=-Math.PI/2,x.position.set(v,.118,Vs),this.staticGroup.add(x)}const f=new U({color:671014,roughness:.85});for(let g=0;g<8;g++){const v=Hi(g),m=new P(a,f);m.position.set(v,.075,na),m.receiveShadow=!0,this.staticGroup.add(m);const p=new P(l,this.getSlotLabelMaterial(`C${g}`,"#6ee7b7"));p.rotation.x=-Math.PI/2,p.position.set(v,.098,na),this.staticGroup.add(p)}}getOrCreateCard(t,e){const s=this.cards.get(t);if(s)return s;const i=new tt,n=new P(this.cardBodyGeom,this.cardSideMat);n.castShadow=!0,n.receiveShadow=!0,i.add(n);const r=new P(this.cardFaceGeom,this.getCardFaceMaterial(t));r.rotation.x=-Math.PI/2,r.position.y=ah*.5+.003,i.add(r),i.position.set(e.x,e.y,e.z),this.cardsGroup.add(i);const a={code:t,group:i,fromPos:new N(e.x,e.y,e.z),toPos:new N(e.x,e.y,e.z),arcHeight:0};return this.cards.set(t,a),a}computeTargetPoses(t,e){const s=new Map,i=Array.isArray(e.cards)?e.cards:[],n=new Map;return i.forEach((r,a)=>n.set(r,a+1)),(t.freecells??[]).forEach((r,a)=>{r&&s.set(r,{x:Hi(a),y:.132,z:Vs,arcOrder:n.get(r)??0})}),(t.foundations??[]).forEach((r,a)=>{(r??[]).forEach((l,c)=>{s.set(l,{x:Hi(4+a),y:.132+c*.012,z:Vs,arcOrder:n.get(l)??0})})}),(t.columns??[]).forEach((r,a)=>{const l=(r==null?void 0:r.length)??0,c=Math.min(.45,5.1/Math.max(1,l));(r??[]).forEach((h,u)=>{s.set(h,{x:Hi(a),y:.115+u*.036,z:na+u*c,arcOrder:n.get(h)??0})})}),s}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const r=ch(s),a=r!==this.boardSignature;this.boardSignature=r;const l=this.computeTargetPoses(s,n);let c=a||this.cards.size===0;if(!c){for(const u of this.cards.keys())if(!l.has(u)){c=!0;break}}if(!c){for(const u of l.keys())if(!this.cards.has(u)){c=!0;break}}for(const[u,d]of Array.from(this.cards.entries()))l.has(u)||(this.cardsGroup.remove(d.group),pt(d.group),this.cards.delete(u));const h=c||e<=0;for(const[u,d]of l.entries()){const f=this.getOrCreateCard(u,d);if(h)f.fromPos.set(d.x,d.y,d.z),f.toPos.set(d.x,d.y,d.z),f.arcHeight=0,f.group.position.copy(f.toPos);else{f.fromPos.copy(f.group.position),f.toPos.set(d.x,d.y,d.z);const g=f.fromPos.distanceTo(f.toPos);f.arcHeight=g>.05?d.arcOrder>0?.72+(d.arcOrder-1)*.08:.35:0}}this.animElapsed=0,this.animDuration=h?0:Math.max(.08,e/1e3),this.animDuration===0&&this.syncCards(1)}syncCards(t){const e=Kn(t),s=Math.sin(t*Math.PI);for(const i of this.cards.values()){const n=Ft(i.fromPos.x,i.toPos.x,e),r=Ft(i.fromPos.z,i.toPos.z,e),a=Ft(i.fromPos.y,i.toPos.y,e)+s*i.arcHeight;i.group.position.set(n,a,r)}}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncCards(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));for(const e of this.foundationFrames)e.emissiveIntensity=this.solved?.45+.35*Math.sin(this.clockSec*4):.15}dispose(){var t,e,s;pt(this.root),this.root.clear(),(t=this.cardBodyGeom)==null||t.dispose(),(e=this.cardFaceGeom)==null||e.dispose(),(s=this.cardSideMat)==null||s.dispose(),this.cardBodyGeom=null,this.cardFaceGeom=null,this.cardSideMat=null,be(this.cardFaceMaterials),be(this.labelMaterials),this.cards.clear(),this.foundationFrames=[]}}Ee("freecell",()=>new xv);const ra=.06;function hh(o){const t=[...o.pieces??[]].sort((e,s)=>e.id.localeCompare(s.id)).map(e=>`${e.id}:${e.h}x${e.w}:${e.kind}`).join(";");return`${o.rows||5}x${o.cols||4}|${t}`}function Io(o,t,e,s,i,n){const r=t+(s-1)*.5-(n-1)*.5,a=o+(e-1)*.5-(i-1)*.5;return[r,a]}function yv(o){switch(o){case"caocao":return{color:10033947,trimColor:16096779,height:.54,textColor:"#fef08a"};case"vertical":return{color:7158554,trimColor:4531214,height:.42,textColor:"#fef3c7"};case"horizontal":return{color:11561004,trimColor:7881761,height:.42,textColor:"#fffbeb"};case"soldier":default:return{color:14262105,trimColor:9592360,height:.38,textColor:"#271406"}}}class wv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"blocksGroup",new tt);_(this,"blocks",new Map);_(this,"exitThresholdMat",null);_(this,"rows",5);_(this,"cols",4);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"labelMaterials",new Map)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[6,12,8],shadowExtent:6}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.blocksGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){return{position:[0,7.6,5.4],target:[0,0,.15],fov:40,maxPolarAngle:Math.PI*.47}}getIdBadgeMaterial(t,e){const s=`${t}:${e}`,i=this.labelMaterials.get(s);if(i)return i;const n=_e(128,128,(a,l,c)=>{a.fillStyle=e,a.font=t.length>1?"800 54px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2+2)}),r=new U({map:n,transparent:!0,roughness:.35,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(s,r),r}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.blocksGroup),this.blocksGroup.clear(),this.blocks.clear(),this.exitThresholdMat=null;const e=t.state;this.rows=e.rows||5,this.cols=e.cols||4,this.boardSignature=hh(e);const s=J(this.cols+.16,.16,this.rows+.16,.06,2),i=new U({color:2495500,roughness:.72,metalness:.06}),n=new P(s,i);n.position.y=-.02,n.receiveShadow=!0,this.staticGroup.add(n);const r=J(.92,.02,.92,.03,1),a=new U({color:3349265,roughness:.78}),l=new U({color:2889486,roughness:.78});for(let x=0;x<this.rows;x++)for(let M=0;M<this.cols;M++){const[A,E]=Io(x,M,1,1,this.rows,this.cols),w=new P(r,(x+M)%2===0?a:l);w.position.set(A,ra-.005,E),w.receiveShadow=!0,this.staticGroup.add(w)}const c=new U({color:6038052,roughness:.44,metalness:.08}),h=.48,u=.34,d=this.cols*.5,f=this.rows*.5,g=new P(J(this.cols+u*2,h,u,.05,2),c);g.position.set(0,h*.5-.06,-(f+u*.5)),g.castShadow=!0,g.receiveShadow=!0,this.staticGroup.add(g);const v=J(u,h,this.rows+u*2,.05,2);for(const x of[-1,1]){const M=new P(v,c);M.position.set(x*(d+u*.5),h*.5-.06,0),M.castShadow=!0,M.receiveShadow=!0,this.staticGroup.add(M)}const m=1+u,p=J(m,h,u,.05,2);for(const x of[-1,1]){const M=new P(p,c);M.position.set(x*(1+m*.5),h*.5-.06,f+u*.5),M.castShadow=!0,M.receiveShadow=!0,this.staticGroup.add(M)}this.exitThresholdMat=new U({color:16096779,emissive:16096779,emissiveIntensity:.72,roughness:.25,metalness:.4});const y=new P(J(1.94,.05,.3,.02,1),this.exitThresholdMat);y.position.set(0,ra-.015,f+.16),this.staticGroup.add(y);for(const x of e.pieces??[]){const M=yv(x.kind),A=x.w-.08,E=x.h-.08,w=M.height,T=new tt,b=J(A,w,E,.06,2),S=new U({color:M.color,roughness:.36,metalness:x.kind==="caocao"?.16:.06}),D=new P(b,S);D.castShadow=!0,D.receiveShadow=!0,T.add(D);const G=J(A-.1,.035,E-.1,.03,1),k=new U({color:M.trimColor,roughness:x.kind==="caocao"?.24:.55,metalness:x.kind==="caocao"?.65:.08}),O=new P(G,k);O.position.y=w*.5+.005,T.add(O);const $=new he(Math.min(A,E)*.68,Math.min(A,E)*.68),B=new P($,this.getIdBadgeMaterial(x.id,M.textColor));B.rotation.x=-Math.PI/2,B.position.y=w*.5+.026,T.add(B);const[V,F]=Io(x.r,x.c,x.h,x.w,this.rows,this.cols),q=ra+w*.5;T.position.set(V,q,F),this.blocksGroup.add(T),this.blocks.set(x.id,{id:x.id,kind:x.kind,h:x.h,w:x.w,baseY:q,group:T,fromX:V,fromZ:F,toX:V,toZ:F})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=hh(s)!==this.boardSignature||this.blocks.size===0;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";for(const c of s.pieces??[]){const h=this.blocks.get(c.id);if(!h)continue;const[u,d]=Io(c.r,c.c,c.h,c.w,this.rows,this.cols);if(l)h.fromX=u,h.fromZ=d;else if(n.type==="slide"&&n.piece===c.id&&n.from){const[f,g]=Io(n.from[0],n.from[1],c.h,c.w,this.rows,this.cols);h.fromX=f,h.fromZ=g}else h.fromX=h.group.position.x,h.fromZ=h.group.position.z;h.toX=u,h.toZ=d}this.animElapsed=0,this.animDuration=l?0:Math.max(.05,e/1e3),this.animDuration===0&&this.syncBlocks(1)}syncBlocks(t){const e=Me(t);for(const s of this.blocks.values())s.group.position.x=Ft(s.fromX,s.toX,e),s.group.position.z=Ft(s.fromZ,s.toZ,e)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncBlocks(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.exitThresholdMat&&(this.solved?(this.exitThresholdMat.color.setHex(1096065),this.exitThresholdMat.emissive.setHex(3462041),this.exitThresholdMat.emissiveIntensity=.85+.4*Math.sin(this.clockSec*5)):(this.exitThresholdMat.color.setHex(16096779),this.exitThresholdMat.emissive.setHex(16096779),this.exitThresholdMat.emissiveIntensity=.55+.2*Math.sin(this.clockSec*2.5)));const e=this.blocks.get("C");e&&(e.group.position.y=this.solved?e.baseY+Math.abs(Math.sin(this.clockSec*4.5))*.1:e.baseY)}dispose(){pt(this.root),this.root.clear(),be(this.labelMaterials),this.blocks.clear(),this.exitThresholdMat=null}}Ee("klotski",()=>new wv);const uh={LT1:15680580,LT2:3900150,MT:1096065,ST1:16096779,ST2:11032055,SQ:440020,PL:15485081},dh=.16,aa=.055;function ph(o){const t=(o.target_xy??[]).map(([s,i])=>`${Number(s).toFixed(4)},${Number(i).toFixed(4)}`).join(";"),e=(o.required_pieces??[]).join(",");return`t:${t}|r:${e}`}function la(o){if(!o||o.length===0)return{centerX:0,centerY:0,spanX:4,spanY:4};let t=1/0,e=-1/0,s=1/0,i=-1/0;for(const[n,r]of o)t=Math.min(t,n),e=Math.max(e,n),s=Math.min(s,r),i=Math.max(i,r);return{centerX:(t+e)*.5,centerY:(s+i)*.5,spanX:Math.max(1.5,e-t),spanY:Math.max(1.5,i-s)}}function fh(o){if(o.length===0)return[0,0];let t=0,e=0;for(const[s,i]of o)t+=s,e+=i;return[t/o.length,e/o.length]}class Sv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"piecesGroup",new tt);_(this,"pieces",new Map);_(this,"targetSilMat",null);_(this,"targetOutlineMat",null);_(this,"centerX",0);_(this,"centerY",0);_(this,"boardSignature","");_(this,"solved",!1);_(this,"failed",!1);_(this,"submitFailFlash",0);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"badgeGeom",null);_(this,"badgeMaterials",new Map)}init(t,e){const s=e.state,i=la(s.target_xy??[]),n=Math.max(4,i.spanX,i.spanY);xe(t,{backgroundHex:725536,keyPosition:[n*1.1,n*1.7,n*1.2],shadowExtent:Math.max(7,n*.9)}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.piecesGroup),this.badgeGeom=new he(.62,.62),this.badgeGeom.userData.shared=!0,this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=la(e.target_xy??[]),i=Math.max(4.2,s.spanX,s.spanY);return{position:[0,i*1.42,i*.86],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}getBadgeMaterial(t){const e=this.badgeMaterials.get(t);if(e)return e;const s=_e(128,128,(n,r,a)=>{n.fillStyle="rgba(255, 255, 255, 0.94)",n.font="800 42px ui-sans-serif, system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(15, 23, 42, 0.75)",n.shadowBlur=6,n.fillText(t,r/2,a/2)}),i=new U({map:s,transparent:!0,roughness:.3,depthWrite:!1});return i.userData.shared=!0,this.badgeMaterials.set(t,i),i}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.piecesGroup),this.piecesGroup.clear(),this.pieces.clear(),this.targetSilMat=null,this.targetOutlineMat=null;const e=t.state;this.boardSignature=ph(e);const s=e.target_xy??[],i=la(s);this.centerX=i.centerX,this.centerY=i.centerY;const n=i.spanX+2.8,r=i.spanY+2.8,a=J(n,.24,r,.14,2),l=new U({color:1976635,roughness:.56,metalness:.34}),c=new P(a,l);c.position.y=-.12,c.receiveShadow=!0,this.staticGroup.add(c);const h=J(n+.26,.16,r+.26,.16,2),u=new U({color:988970,roughness:.72,metalness:.24}),d=new P(h,u);if(d.position.y=-.18,d.receiveShadow=!0,this.staticGroup.add(d),s.length>=3){const f=new Hn;s.forEach(([x,M],A)=>{const E=x-this.centerX,w=M-this.centerY;A===0?f.moveTo(E,w):f.lineTo(E,w)}),f.closePath();const g=new mn(f,{depth:.05,bevelEnabled:!1});this.targetSilMat=new U({color:988970,emissive:959977,emissiveIntensity:.28,roughness:.35,metalness:.15,transparent:!0,opacity:.78});const v=new P(g,this.targetSilMat);v.rotation.x=-Math.PI/2,v.position.y=.004,v.receiveShadow=!0,this.staticGroup.add(v);const m=s.map(([x,M])=>new N(x-this.centerX,aa+.012,-(M-this.centerY))),p=new Ue().setFromPoints(m);this.targetOutlineMat=new fn({color:3718648,transparent:!0,opacity:.92});const y=new Cp(p,this.targetOutlineMat);this.staticGroup.add(y)}}buildPieceVisual(t,e){const s=t.vertices_xy??[],[i,n]=fh(s),r=i-this.centerX,a=-(n-this.centerY),l=aa+.01+e*.005,c=new tt,h=new Hn;s.forEach(([x,M],A)=>{const E=x-i,w=M-n;A===0?h.moveTo(E,w):h.lineTo(E,w)}),s.length>=3&&h.closePath();const u=new mn(h,{depth:dh,bevelEnabled:!0,bevelThickness:.02,bevelSize:.018,bevelSegments:2});u.computeVertexNormals();const d=uh[t.id]??9741240,f=new ms({color:d,roughness:.14,metalness:.06,clearcoat:.72,clearcoatRoughness:.12,transparent:!0,opacity:.92}),g=new P(u,f);g.rotation.x=-Math.PI/2,g.castShadow=!0,g.receiveShadow=!0,c.add(g);const v=new Rl(u,24),m=new fn({color:16317180,transparent:!0,opacity:.55}),p=new dr(v,m);p.rotation.x=-Math.PI/2,c.add(p);const y=new P(this.badgeGeom,this.getBadgeMaterial(t.id));return y.rotation.x=-Math.PI/2,y.position.y=dh+.024,c.add(y),c.position.set(r,l,a),this.piecesGroup.add(c),{id:t.id,poseSig:`${t.angle}|${t.flipped}|${s.map(x=>x.map(M=>M.toFixed(3)).join(",")).join(";")}`,group:c,bodyMat:f,outlineMat:m,fromPos:new N(r,l,a),toPos:new N(r,l,a),isNewDrop:!1}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed,n.type==="submit_fail"&&e>0&&(this.submitFailFlash=1);const a=ph(s)!==this.boardSignature;a&&this.rebuildBoard(t);const l=s.placed??[],c=new Set(l.map(d=>d.id));for(const[d,f]of Array.from(this.pieces.entries()))c.has(d)||(this.piecesGroup.remove(f.group),pt(f.group),this.pieces.delete(d));const h=new Set(Array.isArray(n.pieces)?n.pieces:[]),u=a||e<=0;l.forEach((d,f)=>{const g=d.vertices_xy??[];if(g.length<3)return;const[v,m]=fh(g),p=v-this.centerX,y=-(m-this.centerY),x=aa+.01+f*.005,M=`${d.angle}|${d.flipped}|${g.map(w=>w.map(T=>T.toFixed(3)).join(",")).join(";")}`;let A=this.pieces.get(d.id),E=!1;(!A||A.poseSig!==M)&&(A&&(this.piecesGroup.remove(A.group),pt(A.group),this.pieces.delete(d.id)),A=this.buildPieceVisual(d,f),this.pieces.set(d.id,A),E=!0),u?(A.fromPos.set(p,x,y),A.toPos.set(p,x,y),A.isNewDrop=!1,A.group.position.set(p,x,y)):E||h.has(d.id)?(A.fromPos.set(p,x+.65,y),A.toPos.set(p,x,y),A.isNewDrop=!0,A.group.position.copy(A.fromPos)):(A.fromPos.copy(A.group.position),A.toPos.set(p,x,y),A.isNewDrop=!1),d.overlaps?(A.outlineMat.color.setHex(15680580),A.outlineMat.opacity=1,A.bodyMat.emissive.setHex(10033947),A.bodyMat.emissiveIntensity=.45):d.out_of_bounds?(A.outlineMat.color.setHex(16096779),A.outlineMat.opacity=.95,A.bodyMat.emissive.setHex(9584654),A.bodyMat.emissiveIntensity=.35):(A.outlineMat.color.setHex(16317180),A.outlineMat.opacity=.55,A.bodyMat.emissive.setHex(this.solved?uh[d.id]??1096065:0),A.bodyMat.emissiveIntensity=this.solved?.25:0)}),this.animElapsed=0,this.animDuration=u?0:Math.max(.06,e/1e3),this.animDuration===0&&this.syncPieces(1)}syncPieces(t){const e=Me(t);for(const s of this.pieces.values())if(s.group.position.set(Ft(s.fromPos.x,s.toPos.x,e),Ft(s.fromPos.y,s.toPos.y,e),Ft(s.fromPos.z,s.toPos.z,e)),s.isNewDrop){const i=Ft(.85,1,e);s.group.scale.set(i,i,i)}else s.group.scale.set(1,1,1)}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncPieces(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.submitFailFlash>0&&(this.submitFailFlash=Math.max(0,this.submitFailFlash-t*1.8)),this.targetSilMat&&this.targetOutlineMat)if(this.solved){const e=.55+.4*Math.sin(this.clockSec*4.2);this.targetSilMat.emissive.setHex(16498468),this.targetSilMat.emissiveIntensity=e*.7,this.targetOutlineMat.color.setHex(16638023)}else this.submitFailFlash>0||this.failed?(this.targetSilMat.emissive.setHex(15680580),this.targetSilMat.emissiveIntensity=this.failed?.45:.28+.5*this.submitFailFlash,this.targetOutlineMat.color.setHex(16281969)):(this.targetSilMat.emissive.setHex(959977),this.targetSilMat.emissiveIntensity=.24+.1*Math.sin(this.clockSec*2.2),this.targetOutlineMat.color.setHex(3718648))}dispose(){var t;pt(this.root),this.root.clear(),(t=this.badgeGeom)==null||t.dispose(),this.badgeGeom=null,be(this.badgeMaterials),this.pieces.clear(),this.targetSilMat=null,this.targetOutlineMat=null}}Ee("tangram",()=>new Sv);const mh=[3718648,3462041,10980346,16020150,16436245,6333946,3003583,16486972,12616956,10741301],gh=["#7dd3fc","#6ee7b7","#c4b5fd","#f9a8d4","#fde047","#93c5fd","#5eead4","#fdba74","#d8b4fe","#bef264"],Vi=.28,Lo=.56;function _h(o){return`${o.rows||5}x${o.cols||5}|a:${o.atom_count??0}|m:${o.max_rays??0}`}function bv(o){const t=Math.max(0,(o??1)-1);return mh[t%mh.length]}function Ev(o){const t=Math.max(0,(o??1)-1);return gh[t%gh.length]}function vh(o,t){return o==="HIT"?15680580:o==="REFLECT"?16096779:bv(t)}class Tv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"portsGroup",new tt);_(this,"guessesGroup",new tt);_(this,"secretGroup",new tt);_(this,"raysGroup",new tt);_(this,"portVisuals",new Map);_(this,"guessMeshes",new Map);_(this,"atomMeshes",[]);_(this,"laserPaths",[]);_(this,"rows",5);_(this,"cols",5);_(this,"boardSignature","");_(this,"prevRayCount",0);_(this,"prevRayPathKeys",new Set);_(this,"solved",!1);_(this,"failed",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"portHousingGeom",null);_(this,"portEmitterGeom",null);_(this,"portLabelPlaneGeom",null);_(this,"badgePlaneGeom",null);_(this,"guessOctGeom",null);_(this,"guessRingGeom",null);_(this,"submittedRingGeom",null);_(this,"atomCoreGeom",null);_(this,"atomHaloGeom",null);_(this,"unitCylinderGeom",null);_(this,"laserJointGeom",null);_(this,"photonGeom",null);_(this,"guessCoreMat",null);_(this,"guessRingMat",null);_(this,"submittedPassMat",null);_(this,"submittedFailMat",null);_(this,"atomCoreMat",null);_(this,"atomCoreSolvedMat",null);_(this,"atomHaloMat",null);_(this,"photonMat",null);_(this,"portLabelMaterials",new Map);_(this,"badgeMaterials",new Map);_(this,"laserMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(5,s.rows||5,s.cols||5);xe(t,{backgroundHex:462104,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.portsGroup),this.root.add(this.guessesGroup),this.root.add(this.secretGroup),this.root.add(this.raysGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||5,e.cols||5);return{position:[0,s*1.24+.8,s*.98+.6],target:[0,.1,0],fov:42,maxPolarAngle:Math.PI*.47}}initSharedAssets(){this.portHousingGeom=J(.46,.24,.34,.04,2),this.portHousingGeom.userData.shared=!0,this.portEmitterGeom=new re(.11,.13,.18,16),this.portEmitterGeom.userData.shared=!0,this.portLabelPlaneGeom=new he(.56,.56),this.portLabelPlaneGeom.userData.shared=!0,this.badgePlaneGeom=new he(.42,.42),this.badgePlaneGeom.userData.shared=!0,this.guessOctGeom=new mr(.2,0),this.guessOctGeom.userData.shared=!0,this.guessRingGeom=new de(.28,.032,10,24),this.guessRingGeom.rotateX(Math.PI/2),this.guessRingGeom.userData.shared=!0,this.submittedRingGeom=new de(.36,.036,10,28),this.submittedRingGeom.rotateX(Math.PI/2),this.submittedRingGeom.userData.shared=!0,this.atomCoreGeom=new Re(.25,20,16),this.atomCoreGeom.userData.shared=!0,this.atomHaloGeom=new de(.34,.024,10,28),this.atomHaloGeom.userData.shared=!0,this.unitCylinderGeom=new re(1,1,1,12),this.unitCylinderGeom.userData.shared=!0,this.laserJointGeom=new Re(.055,12,10),this.laserJointGeom.userData.shared=!0,this.photonGeom=new Re(.088,14,10),this.photonGeom.userData.shared=!0,this.guessCoreMat=new U({color:3718648,emissive:959977,emissiveIntensity:.72,roughness:.2,metalness:.3,transparent:!0,opacity:.88}),this.guessCoreMat.userData.shared=!0,this.guessRingMat=new U({color:8246268,emissive:3718648,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.8}),this.guessRingMat.userData.shared=!0,this.submittedPassMat=new U({color:1096065,emissive:3462041,emissiveIntensity:.85,roughness:.2,metalness:.35}),this.submittedPassMat.userData.shared=!0,this.submittedFailMat=new U({color:16347926,emissive:15680580,emissiveIntensity:.85,roughness:.25,metalness:.3}),this.submittedFailMat.userData.shared=!0,this.atomCoreMat=new U({color:9133302,emissive:1096065,emissiveIntensity:.9,roughness:.14,metalness:.35}),this.atomCoreMat.userData.shared=!0,this.atomCoreSolvedMat=new U({color:1096065,emissive:3462041,emissiveIntensity:1.05,roughness:.14,metalness:.35}),this.atomCoreSolvedMat.userData.shared=!0,this.atomHaloMat=new U({color:10980346,emissive:9133302,emissiveIntensity:.85,roughness:.2,transparent:!0,opacity:.85}),this.atomHaloMat.userData.shared=!0,this.photonMat=new U({color:16777215,emissive:16777215,emissiveIntensity:1.35,roughness:.1}),this.photonMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}portWorldInfo(t){const e=t[0],s=Number(t.slice(1)),i=this.cols/2,n=this.rows/2;if(e==="T"){const a=s-(this.cols-1)/2;return{wx:a,wz:-n-.22,lx:a,lz:-n-.66,rotY:0,nozzleX:a,nozzleZ:-n-.04}}if(e==="B"){const a=s-(this.cols-1)/2;return{wx:a,wz:n+.22,lx:a,lz:n+.66,rotY:0,nozzleX:a,nozzleZ:n+.04}}if(e==="L"){const a=s-(this.rows-1)/2;return{wx:-i-.22,wz:a,lx:-i-.66,lz:a,rotY:Math.PI/2,nozzleX:-i-.04,nozzleZ:a}}const r=s-(this.rows-1)/2;return{wx:i+.22,wz:r,lx:i+.66,lz:r,rotY:Math.PI/2,nozzleX:i+.04,nozzleZ:r}}getPortIdMaterial(t){const e=this.portLabelMaterials.get(t);if(e)return e;const s=_e(96,96,(n,r,a)=>{n.fillStyle="#94a3b8",n.font="700 38px ui-monospace, SFMono-Regular, Menlo, monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(t,r/2,a/2)}),i=new U({map:s,transparent:!0,roughness:.4,depthWrite:!1});return i.userData.shared=!0,this.portLabelMaterials.set(t,i),i}getOutcomeBadgeMaterial(t,e,s){const i=`${t}|${e}|${s??""}`,n=this.badgeMaterials.get(i);if(n)return n;let r="#f8fafc",a="rgba(15, 23, 42, 0.9)",l="#64748b";e==="HIT"?(r="#fecaca",a="rgba(153, 27, 27, 0.92)",l="#f87171"):e==="REFLECT"?(r="#fef3c7",a="rgba(146, 64, 14, 0.92)",l="#fbbf24"):(r=Ev(s),a="rgba(15, 23, 42, 0.92)",l=r);const c=_e(128,128,(u,d,f)=>{u.beginPath(),u.arc(d/2,f/2,54,0,Math.PI*2),u.fillStyle=a,u.fill(),u.lineWidth=6,u.strokeStyle=l,u.stroke(),u.fillStyle=r,u.font=t.length>1?"800 54px ui-sans-serif, system-ui, sans-serif":"800 66px ui-sans-serif, system-ui, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText(t,d/2,f/2+2)}),h=new U({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.45,transparent:!0,roughness:.25,depthWrite:!1});return h.userData.shared=!0,this.badgeMaterials.set(i,h),h}getLaserMaterial(t){const e=`laser:${t}`,s=this.laserMaterials.get(e);if(s)return s;const i=new U({color:t,emissive:t,emissiveIntensity:1.05,roughness:.16,metalness:.2,transparent:!0,opacity:.94});return i.userData.shared=!0,this.laserMaterials.set(e,i),i}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.portsGroup),this.portsGroup.clear(),pt(this.guessesGroup),this.guessesGroup.clear(),pt(this.secretGroup),this.secretGroup.clear(),pt(this.raysGroup),this.raysGroup.clear(),this.portVisuals.clear(),this.guessMeshes.clear(),this.atomMeshes=[],this.laserPaths=[],this.prevRayPathKeys.clear();const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5),this.boardSignature=_h(e);const s=J(this.cols+2.1,.26,this.rows+2.1,.2,2),i=new U({color:988970,roughness:.55,metalness:.42}),n=new P(s,i);n.position.y=-.15,n.receiveShadow=!0,this.staticGroup.add(n);const r=new U({color:6583435,roughness:.28,metalness:.82}),a=.14,l=.16,c=J(this.cols+l*2,a,l,.03,1),h=J(l,a,this.rows+l*2,.03,1);for(const M of[-1,1]){const A=new P(c,r);A.position.set(0,.04,M*(this.rows/2+l/2)),A.castShadow=!0,A.receiveShadow=!0,this.staticGroup.add(A);const E=new P(h,r);E.position.set(M*(this.cols/2+l/2),.04,0),E.castShadow=!0,E.receiveShadow=!0,this.staticGroup.add(E)}const u=J(.92,.04,.92,.03,1),d=new U({color:1120295,roughness:.62,metalness:.2}),f=new U({color:725536,roughness:.62,metalness:.2});for(let M=0;M<this.rows;M++)for(let A=0;A<this.cols;A++){const[E,w]=this.gridToWorld(M,A),T=new P(u,(M+A)%2===0?d:f);T.position.set(E,0,w),T.receiveShadow=!0,this.staticGroup.add(T)}const g=J(this.cols+.04,Lo,this.rows+.04,.06,2),v=new ms({color:988970,roughness:.14,metalness:.1,transmission:.25,transparent:!0,opacity:.28,depthWrite:!1,clearcoat:.85,clearcoatRoughness:.12}),m=new P(g,v);m.position.y=Lo*.5+.02,this.staticGroup.add(m);const p=new jt(this.cols+.04,Lo,this.rows+.04),y=new dr(new Rl(p),new fn({color:3718648,transparent:!0,opacity:.35}));p.dispose(),y.position.y=Lo*.5+.02,this.staticGroup.add(y);const x=[];for(let M=0;M<this.cols;M++)x.push(`T${M}`);for(let M=0;M<this.cols;M++)x.push(`B${M}`);for(let M=0;M<this.rows;M++)x.push(`L${M}`);for(let M=0;M<this.rows;M++)x.push(`R${M}`);for(const M of x){const A=this.portWorldInfo(M),E=new U({color:3359061,roughness:.35,metalness:.72}),w=new P(this.portHousingGeom,E);w.position.set(A.wx,.12,A.wz),w.rotation.y=A.rotY,w.castShadow=!0,w.receiveShadow=!0,this.portsGroup.add(w);const T=new U({color:1976635,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.45}),b=new P(this.portEmitterGeom,T);b.position.set(A.wx,.24,A.wz),this.portsGroup.add(b);const S=new P(this.badgePlaneGeom,this.getOutcomeBadgeMaterial(".","IDLE",null));S.rotation.x=-Math.PI/2,S.position.set(A.wx,.34,A.wz),S.visible=!1,this.portsGroup.add(S);const D=new P(this.portLabelPlaneGeom,this.getPortIdMaterial(M));D.rotation.x=-Math.PI/2,D.position.set(A.lx,.01,A.lz),this.portsGroup.add(D),this.portVisuals.set(M,{port:M,housingMat:E,emitterMat:T,badgeMesh:S,worldX:A.wx,worldZ:A.wz})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed;const a=_h(s)!==this.boardSignature||this.portVisuals.size===0;a&&this.rebuildBoard(t);const l=s.rays??[],c=a||e<=0||l.length<this.prevRayCount||(i.total_steps??0)===0;this.prevRayCount=l.length;const h=s.ports??{};for(const[d,f]of this.portVisuals.entries()){const g=h[d];if(!g){f.housingMat.color.setHex(3359061),f.emitterMat.color.setHex(1976635),f.emitterMat.emissive.setHex(0),f.emitterMat.emissiveIntensity=0,f.badgeMesh.visible=!1;continue}const v=vh(g.outcome,g.detour_id);f.housingMat.color.setHex(4674921),f.emitterMat.color.setHex(v),f.emitterMat.emissive.setHex(v),f.emitterMat.emissiveIntensity=n.type==="fire"&&(n.port===d||n.exit_port===d)?1.25:.78,f.badgeMesh.material=this.getOutcomeBadgeMaterial(g.label,g.outcome,g.detour_id),f.badgeMesh.visible=!0}pt(this.guessesGroup),this.guessesGroup.clear(),this.guessMeshes.clear();for(const[d,f]of s.guesses??[]){const[g,v]=this.gridToWorld(d,f),m=new tt;m.position.set(g,.25,v);const p=new P(this.guessOctGeom,this.guessCoreMat);p.castShadow=!0,m.add(p);const y=new P(this.guessRingGeom,this.guessRingMat);y.position.y=-.14,m.add(y),this.guessesGroup.add(m),this.guessMeshes.set(`${d},${f}`,m)}if(Array.isArray(s.submitted_atoms)){const d=this.solved?this.submittedPassMat:this.submittedFailMat;for(const[f,g]of s.submitted_atoms){const[v,m]=this.gridToWorld(f,g),p=new P(this.submittedRingGeom,d);p.position.set(v,.06,m),this.guessesGroup.add(p)}}if(pt(this.secretGroup),this.secretGroup.clear(),this.atomMeshes=[],Array.isArray(s.atoms)){const d=this.solved?this.atomCoreSolvedMat:this.atomCoreMat;for(const[f,g]of s.atoms){const[v,m]=this.gridToWorld(f,g),p=new tt;p.position.set(v,.3,m);const y=new P(this.atomCoreGeom,d);y.castShadow=!0,p.add(y);const x=new P(this.atomHaloGeom,this.atomHaloMat);x.rotation.x=Math.PI/3,p.add(x);const M=new P(this.atomHaloGeom,this.atomHaloMat);M.rotation.x=-Math.PI/3,M.rotation.y=Math.PI/4,p.add(M),this.secretGroup.add(p),this.atomMeshes.push(p)}}pt(this.raysGroup),this.raysGroup.clear(),this.laserPaths=[];const u=new Set;Array.isArray(s.ray_paths)&&s.ray_paths.forEach((d,f)=>{u.add(d.port);const g=!c&&!this.prevRayPathKeys.has(d.port),v=this.buildLaserPathVisual(d,f,g);v&&(this.raysGroup.add(v.group),this.laserPaths.push(v))}),this.prevRayPathKeys=u,this.animElapsed=0,this.animDuration=!c&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}buildLaserPathVisual(t,e,s){const i=t.path??[];if(i.length===0)return null;const n=vh(t.result,t.detour_id),r=this.getLaserMaterial(n),a=new tt,l=[];if(i.length===1){const f=this.portWorldInfo(t.port),g=new N(f.wx,Vi,f.wz),v=new N(f.nozzleX,Vi+.08,f.nozzleZ),m=new N(f.wx,Vi+.02,f.wz);l.push(g,v,m)}else i.forEach(([f,g],v)=>{const[m,p]=this.gridToWorld(f,g);if(v===0){const y=this.portWorldInfo(t.port);l.push(new N(y.wx,Vi,y.wz))}else if(v===i.length-1&&t.exit_port){const y=this.portWorldInfo(t.exit_port);l.push(new N(y.wx,Vi,y.wz))}else l.push(new N(m,Vi,p))});const c=[0];let h=0;for(let f=0;f<l.length-1;f++){const g=new P(this.unitCylinderGeom,r);cr(g,l[f],l[f+1],.042),a.add(g);const v=new P(this.laserJointGeom,r);v.position.copy(l[f]),a.add(v),h+=l[f].distanceTo(l[f+1]),c.push(h)}const u=new P(this.laserJointGeom,r);u.position.copy(l[l.length-1]),a.add(u);const d=new P(this.photonGeom,this.photonMat);return d.position.copy(l[0]),a.add(d),{group:a,points:l,cumLen:c,totalLen:Math.max(.01,h),photonMesh:d,speed:2.8,phaseOffset:e*.37,isNew:s}}samplePathPoint(t,e){const s=Ie(e,0,1)*t.totalLen,{points:i,cumLen:n}=t;for(let r=0;r<i.length-1;r++)if(s<=n[r+1]+1e-6){const a=Math.max(1e-6,n[r+1]-n[r]),l=Ie((s-n[r])/a,0,1);return new N().lerpVectors(i[r],i[r+1],l)}return i[i.length-1].clone()}syncAnimation(t){const e=Me(t);for(const s of this.laserPaths)if(s.isNew&&t<1){const i=Ft(.15,1,e);s.group.scale.set(i,1,i)}else s.group.scale.set(1,1,1)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));let e=0;for(const s of this.guessMeshes.values())s.position.y=.25+Math.sin(this.clockSec*2.6+e*.7)*.035,s.rotation.y=this.clockSec*1.1+e*.5,e++;this.atomMeshes.forEach((s,i)=>{s.rotation.y=this.clockSec*1.4+i;const n=1+.06*Math.sin(this.clockSec*4+i);s.scale.set(n,n,n)});for(const s of this.laserPaths){const i=(this.clockSec*s.speed/s.totalLen+s.phaseOffset)%1,n=this.samplePathPoint(s,i);s.photonMesh.position.copy(n)}if(this.failed)for(const s of this.portVisuals.values())s.badgeMesh.visible&&(s.emitterMat.emissiveIntensity=.65+.25*Math.sin(this.clockSec*5))}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,f,g,v,m,p,y,x,M;pt(this.root),this.root.clear(),(t=this.portHousingGeom)==null||t.dispose(),(e=this.portEmitterGeom)==null||e.dispose(),(s=this.portLabelPlaneGeom)==null||s.dispose(),(i=this.badgePlaneGeom)==null||i.dispose(),(n=this.guessOctGeom)==null||n.dispose(),(r=this.guessRingGeom)==null||r.dispose(),(a=this.submittedRingGeom)==null||a.dispose(),(l=this.atomCoreGeom)==null||l.dispose(),(c=this.atomHaloGeom)==null||c.dispose(),(h=this.unitCylinderGeom)==null||h.dispose(),(u=this.laserJointGeom)==null||u.dispose(),(d=this.photonGeom)==null||d.dispose(),(f=this.guessCoreMat)==null||f.dispose(),(g=this.guessRingMat)==null||g.dispose(),(v=this.submittedPassMat)==null||v.dispose(),(m=this.submittedFailMat)==null||m.dispose(),(p=this.atomCoreMat)==null||p.dispose(),(y=this.atomCoreSolvedMat)==null||y.dispose(),(x=this.atomHaloMat)==null||x.dispose(),(M=this.photonMat)==null||M.dispose(),this.portHousingGeom=null,this.portEmitterGeom=null,this.portLabelPlaneGeom=null,this.badgePlaneGeom=null,this.guessOctGeom=null,this.guessRingGeom=null,this.submittedRingGeom=null,this.atomCoreGeom=null,this.atomHaloGeom=null,this.unitCylinderGeom=null,this.laserJointGeom=null,this.photonGeom=null,this.guessCoreMat=null,this.guessRingMat=null,this.submittedPassMat=null,this.submittedFailMat=null,this.atomCoreMat=null,this.atomCoreSolvedMat=null,this.atomHaloMat=null,this.photonMat=null,be(this.portLabelMaterials),be(this.badgeMaterials),be(this.laserMaterials),this.portVisuals.clear(),this.guessMeshes.clear(),this.atomMeshes=[],this.laserPaths=[]}}Ee("blackbox",()=>new Tv);const Mh=[3718648,16020150,16436245,10980346,3003583,16486972,6333946,10741301],Av=.24,No=.16;function xh(o){const t=[...o.islands??[]].sort((e,s)=>e.r-s.r||e.c-s.c).map(e=>`${e.r},${e.c}:${e.target}`).join(";");return`${o.rows||7}x${o.cols||7}|${t}`}function yh(o,t,e,s){return`${o},${t}-${e},${s}`}class Rv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"islandsGroup",new tt);_(this,"bridgesGroup",new tt);_(this,"waterMesh",null);_(this,"islandVisuals",new Map);_(this,"bridgeVisuals",new Map);_(this,"prevBridgeCounts",new Map);_(this,"rows",7);_(this,"cols",7);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"reefGeom",null);_(this,"islandGeom",null);_(this,"ringGeom",null);_(this,"digitDiscGeom",null);_(this,"unitBeamGeom",null);_(this,"unitCableGeom",null);_(this,"pierPostGeom",null);_(this,"reefMat",null);_(this,"steelCableMat",null);_(this,"digitMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(7,s.rows||7,s.cols||7);xe(t,{backgroundHex:463910,fogHex:463910,fogNear:28,fogFar:88,keyPosition:[i*.9,i*1.4,i*1],shadowExtent:i*.85}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.islandsGroup),this.root.add(this.bridgesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(6,e.rows||7,e.cols||7);return{position:[0,s*1.15+.8,s*.88+.6],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.reefGeom=new re(.41,.48,.18,22),this.reefGeom.userData.shared=!0,this.islandGeom=new re(.35,.4,.24,24),this.islandGeom.userData.shared=!0,this.ringGeom=new de(.44,.026,10,28),this.ringGeom.rotateX(Math.PI/2),this.ringGeom.userData.shared=!0,this.digitDiscGeom=new he(.54,.54),this.digitDiscGeom.userData.shared=!0,this.unitBeamGeom=new jt(1,.075,.14),this.unitBeamGeom.userData.shared=!0,this.unitCableGeom=new re(1,1,1,10),this.unitCableGeom.userData.shared=!0,this.pierPostGeom=new re(.032,.038,.22,10),this.pierPostGeom.userData.shared=!0,this.reefMat=new U({color:3359061,roughness:.86,metalness:.08}),this.reefMat.userData.shared=!0,this.steelCableMat=new U({color:9741240,roughness:.28,metalness:.78}),this.steelCableMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}getDegreeDigitMaterial(t,e){const s=`${t}:${e}`,i=this.digitMaterials.get(s);if(i)return i;let n="rgba(241, 232, 212, 0.92)",r="#1e293b",a="#94a3b8",l=0,c=0;e==="solved"||e==="satisfied"?(n="rgba(6, 78, 59, 0.95)",r="#6ee7b7",a="#10b981",l=1096065,c=e==="solved"?.65:.48):e==="over"&&(n="rgba(127, 29, 29, 0.95)",r="#fecaca",a="#ef4444",l=15680580,c=.65);const h=_e(128,128,(d,f,g)=>{d.beginPath(),d.arc(f/2,g/2,54,0,Math.PI*2),d.fillStyle=n,d.fill(),d.lineWidth=7,d.strokeStyle=a,d.stroke(),d.fillStyle=r,d.font="800 68px ui-sans-serif, system-ui, -apple-system, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(String(t),f/2,g/2+2)}),u=new U({map:h,emissive:l,emissiveMap:l?h:null,emissiveIntensity:c,transparent:!0,roughness:.3,depthWrite:!1});return u.userData.shared=!0,this.digitMaterials.set(s,u),u}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.islandsGroup),this.islandsGroup.clear(),pt(this.bridgesGroup),this.bridgesGroup.clear(),this.waterMesh=null,this.islandVisuals.clear(),this.bridgeVisuals.clear(),this.prevBridgeCounts.clear();const e=t.state;this.rows=Math.max(2,e.rows||7),this.cols=Math.max(2,e.cols||7),this.boardSignature=xh(e);const s=this.cols+1.8,i=this.rows+1.8,n=new P(J(s+.36,.24,i+.36,.2,2),new U({color:400692,roughness:.85,metalness:.14}));n.position.y=-.22,n.receiveShadow=!0,this.staticGroup.add(n);const r=new ms({color:165063,emissive:805486,emissiveIntensity:.32,roughness:.16,metalness:.08,clearcoat:.85,clearcoatRoughness:.14,transparent:!0,opacity:.78});this.waterMesh=new P(J(s,.12,i,.14,2),r),this.waterMesh.position.y=-.06,this.waterMesh.receiveShadow=!0,this.staticGroup.add(this.waterMesh);const a=new mf(Math.max(this.rows,this.cols),Math.max(this.rows,this.cols),959977,481669);a.position.y=-.02;const l=a.material;l.transparent=!0,l.opacity=.22,this.staticGroup.add(a);for(const c of e.islands??[]){const[h,u]=this.gridToWorld(c.r,c.c),d=new tt;d.position.set(h,0,u);const f=new P(this.reefGeom,this.reefMat);f.position.y=.02,f.receiveShadow=!0,d.add(f);const g=new U({color:14074789,roughness:.65,metalness:.05}),v=new P(this.islandGeom,g);v.position.y=.12,v.castShadow=!0,v.receiveShadow=!0,d.add(v);const m=new U({color:4674921,emissive:0,emissiveIntensity:0,roughness:.3,metalness:.35}),p=new P(this.ringGeom,m);p.position.y=.02,d.add(p);const y=new P(this.digitDiscGeom,this.getDegreeDigitMaterial(c.target,"normal"));y.rotation.x=-Math.PI/2,y.position.y=Av+.008,d.add(y),this.islandsGroup.add(d),this.islandVisuals.set(c.id,{id:c.id,r:c.r,c:c.c,target:c.target,badgeMesh:y,ringMat:m,islandBodyMat:g})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=xh(s)!==this.boardSignature||this.islandVisuals.size===0;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";for(const h of s.islands??[]){const u=this.islandVisuals.get(h.id);if(!u)continue;let d="normal";if(this.solved?d="solved":h.current>h.target?d="over":h.current===h.target&&(d="satisfied"),u.badgeMesh.material=this.getDegreeDigitMaterial(h.target,d),this.solved)u.ringMat.color.setHex(1096065),u.ringMat.emissive.setHex(3462041),u.ringMat.emissiveIntensity=.8,u.islandBodyMat.color.setHex(14870768);else if(h.current>h.target)u.ringMat.color.setHex(15680580),u.ringMat.emissive.setHex(15680580),u.ringMat.emissiveIntensity=.85,u.islandBodyMat.color.setHex(16557477);else if(h.current>0){const f=Mh[h.component%Mh.length];u.ringMat.color.setHex(f),u.ringMat.emissive.setHex(f),u.ringMat.emissiveIntensity=h.current===h.target?.62:.4,u.islandBodyMat.color.setHex(14074789)}else u.ringMat.color.setHex(4674921),u.ringMat.emissive.setHex(0),u.ringMat.emissiveIntensity=0,u.islandBodyMat.color.setHex(14074789)}pt(this.bridgesGroup),this.bridgesGroup.clear(),this.bridgeVisuals.clear();const c=new Map;for(const h of s.bridges??[]){const u=yh(h.r1,h.c1,h.r2,h.c2);c.set(u,h.count);const d=this.prevBridgeCounts.get(u)??0,f=!l&&h.count>d,g=this.createBridgeVisual(h,f);this.bridgesGroup.add(g.group),this.bridgeVisuals.set(u,g)}this.prevBridgeCounts=c,this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}createBridgeVisual(t,e){const[s,i]=this.gridToWorld(t.r1,t.c1),[n,r]=this.gridToWorld(t.r2,t.c2),a=t.r1===t.r2,l=Math.hypot(n-s,r-i),c=Math.max(.24,l-.56),h=new tt;h.position.set((s+n)*.5,No,(i+r)*.5),a||(h.rotation.y=Math.PI/2);const u=new U({color:this.solved?1096065:e?3718648:12750428,emissive:this.solved?366185:e?165063:0,emissiveIntensity:this.solved?.35:e?.45:0,roughness:.42,metalness:.16}),d=t.count>=2?[-.13,.13]:[0];for(const f of d){const g=new P(this.unitBeamGeom,u);g.position.set(0,0,f),g.scale.set(c,1,1),g.castShadow=!0,g.receiveShadow=!0,h.add(g);const v=c*.44,m=new P(this.pierPostGeom,this.steelCableMat);m.position.set(-v,.06,f),h.add(m);const p=new P(this.pierPostGeom,this.steelCableMat);p.position.set(v,.06,f),h.add(p);const y=new P(this.unitCableGeom,this.steelCableMat);cr(y,new N(-v,.15,f),new N(v,.15,f),.02),h.add(y)}return{key:yh(t.r1,t.c1,t.r2,t.c2),group:h,count:t.count,isNew:e,beamMat:u}}syncAnimation(t){const e=Me(t);for(const s of this.bridgeVisuals.values())if(s.isNew&&t<1){const i=Ft(.08,1,e);s.group.scale.set(i,Ft(.5,1,e),1),s.group.position.y=Ft(No+.18,No,e)}else s.group.scale.set(1,1,1),s.group.position.y=No}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.waterMesh&&(this.waterMesh.position.y=-.06+Math.sin(this.clockSec*1.4)*.012),this.solved){const e=.25+.25*Math.sin(this.clockSec*3.8);for(const s of this.bridgeVisuals.values())s.beamMat.emissiveIntensity=e}}dispose(){var t,e,s,i,n,r,a,l,c;pt(this.root),this.root.clear(),(t=this.reefGeom)==null||t.dispose(),(e=this.islandGeom)==null||e.dispose(),(s=this.ringGeom)==null||s.dispose(),(i=this.digitDiscGeom)==null||i.dispose(),(n=this.unitBeamGeom)==null||n.dispose(),(r=this.unitCableGeom)==null||r.dispose(),(a=this.pierPostGeom)==null||a.dispose(),(l=this.reefMat)==null||l.dispose(),(c=this.steelCableMat)==null||c.dispose(),this.reefGeom=null,this.islandGeom=null,this.ringGeom=null,this.digitDiscGeom=null,this.unitBeamGeom=null,this.unitCableGeom=null,this.pierPostGeom=null,this.reefMat=null,this.steelCableMat=null,this.waterMesh=null,be(this.digitMaterials),this.islandVisuals.clear(),this.bridgeVisuals.clear()}}Ee("bridges",()=>new Rv);const Wi=.06;function wh(o){const t=(o.clues??[]).map(e=>(e??[]).map(s=>s==null?".":String(s)).join("")).join("/");return`${o.rows||5}x${o.cols||5}|${t}`}function Uo(o,t){return`${o},${t}`}class Cv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"cluesGroup",new tt);_(this,"edgesGroup",new tt);_(this,"verticesGroup",new tt);_(this,"clueVisuals",[]);_(this,"hEdgeVisuals",[]);_(this,"vEdgeVisuals",[]);_(this,"vertexVisuals",[]);_(this,"rows",5);_(this,"cols",5);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"pillarGeom",null);_(this,"digitPlaneGeom",null);_(this,"edgeTubeGeom",null);_(this,"offBarGeom",null);_(this,"vertexGeom",null);_(this,"errRingGeom",null);_(this,"offMat",null);_(this,"errRingMat",null);_(this,"clueDigitMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(5,s.rows||5,s.cols||5);xe(t,{backgroundHex:593693,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.85}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.edgesGroup),this.root.add(this.verticesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||5,e.cols||5);return{position:[0,s*1.18+.7,s*.84+.5],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.pillarGeom=J(.66,.16,.66,.05,2),this.pillarGeom.userData.shared=!0,this.digitPlaneGeom=new he(.54,.54),this.digitPlaneGeom.userData.shared=!0,this.edgeTubeGeom=new re(.055,.055,.88,12),this.edgeTubeGeom.userData.shared=!0,this.offBarGeom=new jt(.24,.03,.045),this.offBarGeom.userData.shared=!0,this.vertexGeom=new Re(.088,14,10),this.vertexGeom.userData.shared=!0,this.errRingGeom=new de(.16,.024,8,20),this.errRingGeom.rotateX(Math.PI/2),this.errRingGeom.userData.shared=!0,this.offMat=new U({color:11817737,emissive:9584654,emissiveIntensity:.45,roughness:.38}),this.offMat.userData.shared=!0,this.errRingMat=new U({color:15680580,emissive:15680580,emissiveIntensity:1,roughness:.2}),this.errRingMat.userData.shared=!0}getClueDigitMaterial(t,e){const s=`${t}:${e}`,i=this.clueDigitMaterials.get(s);if(i)return i;let n="#e2e8f0",r=3718648,a=.2;e==="satisfied"?(n="#6ee7b7",r=1096065,a=.65):e==="invalid"&&(n="#fecaca",r=15680580,a=.85);const l=_e(128,128,(h,u,d)=>{h.fillStyle=n,h.font="800 84px ui-sans-serif, system-ui, -apple-system, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(String(t),u/2,d/2+4)}),c=new U({map:l,emissive:r,emissiveMap:l,emissiveIntensity:a,transparent:!0,roughness:.25,depthWrite:!1});return c.userData.shared=!0,this.clueDigitMaterials.set(s,c),c}vertexWorldXZ(t,e){return[e-this.cols/2,t-this.rows/2]}cellWorldXZ(t,e){return[e+.5-this.cols/2,t+.5-this.rows/2]}rebuildBoard(t){var l;pt(this.staticGroup),this.staticGroup.clear(),pt(this.cluesGroup),this.cluesGroup.clear(),pt(this.edgesGroup),this.edgesGroup.clear(),pt(this.verticesGroup),this.verticesGroup.clear(),this.clueVisuals=[],this.hEdgeVisuals=[],this.vEdgeVisuals=[],this.vertexVisuals=[];const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5),this.boardSignature=wh(e);const s=new P(J(this.cols+1.2,.26,this.rows+1.2,.14,2),new U({color:988970,roughness:.72,metalness:.24}));s.position.y=-.1,s.receiveShadow=!0,this.staticGroup.add(s);const i=J(.92,.04,.92,.03,1),n=new U({color:1976635,roughness:.65}),r=new U({color:1515827,roughness:.65}),a=e.clues??[];for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.cellWorldXZ(c,h),f=new P(i,(c+h)%2===0?n:r);f.position.set(u,.03,d),f.receiveShadow=!0,this.staticGroup.add(f);const g=(l=a[c])==null?void 0:l[h];if(g!=null){const v=new U({color:3359061,emissive:988970,emissiveIntensity:.15,roughness:.28,metalness:.22}),m=new P(this.pillarGeom,v);m.position.set(u,Wi+.08,d),m.castShadow=!0,m.receiveShadow=!0,this.cluesGroup.add(m);const p=new P(this.digitPlaneGeom,this.getClueDigitMaterial(g,"normal"));p.rotation.x=-Math.PI/2,p.position.set(u,Wi+.165,d),this.cluesGroup.add(p),this.clueVisuals.push({r:c,c:h,clue:g,pillarMat:v,digitMesh:p})}}for(let c=0;c<=this.rows;c++){const h=[];for(let u=0;u<this.cols;u++){const d=u+.5-this.cols/2,f=c-this.rows/2;h.push(this.createEdgeVisual(`h:${c},${u}`,"h",d,f))}this.hEdgeVisuals.push(h)}for(let c=0;c<this.rows;c++){const h=[];for(let u=0;u<=this.cols;u++){const d=u-this.cols/2,f=c+.5-this.rows/2;h.push(this.createEdgeVisual(`v:${c},${u}`,"v",d,f))}this.vEdgeVisuals.push(h)}for(let c=0;c<=this.rows;c++){const h=[];for(let u=0;u<=this.cols;u++){const[d,f]=this.vertexWorldXZ(c,u),g=new U({color:4674921,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.65}),v=new P(this.vertexGeom,g);v.position.set(d,Wi+.06,f),v.castShadow=!0,this.verticesGroup.add(v);const m=new P(this.errRingGeom,this.errRingMat);m.position.set(d,Wi+.03,f),m.visible=!1,this.verticesGroup.add(m),h.push({vr:c,vc:u,sphereMesh:v,mat:g,errRing:m,isInvalid:!1,onDeg:0})}this.vertexVisuals.push(h)}}createEdgeVisual(t,e,s,i){const n=new U({color:3718648,emissive:959977,emissiveIntensity:.85,roughness:.16,metalness:.25}),r=new P(this.edgeTubeGeom,n);r.position.set(s,Wi+.06,i),e==="h"?r.rotation.z=Math.PI/2:r.rotation.x=Math.PI/2,r.castShadow=!0,r.visible=!1,this.edgesGroup.add(r);const a=new tt;a.position.set(s,Wi+.025,i);const l=new P(this.offBarGeom,this.offMat);l.rotation.y=Math.PI/4,a.add(l);const c=new P(this.offBarGeom,this.offMat);return c.rotation.y=-Math.PI/4,a.add(c),a.visible=!1,this.edgesGroup.add(a),{key:t,orientation:e,state:"clear",tubeMesh:r,tubeMat:n,offGroup:a,isNewOn:!1}}applySnapshot(t,e){var f,g,v,m,p,y,x,M,A,E;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=wh(s)!==this.boardSignature||this.vertexVisuals.length===0;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=s.h_edges??[],h=s.v_edges??[];for(let w=0;w<=this.rows;w++)for(let T=0;T<this.cols;T++){const b=this.hEdgeVisuals[w][T],S=((f=c[w])==null?void 0:f[T])??"clear";b.isNewOn=!l&&b.state!=="on"&&S==="on",b.state=S,b.tubeMesh.visible=S==="on",b.offGroup.visible=S==="off",S==="on"&&(b.tubeMat.color.setHex(this.solved?16498468:3718648),b.tubeMat.emissive.setHex(this.solved?3718648:959977)),b.tubeMat.emissiveIntensity=.85}for(let w=0;w<this.rows;w++)for(let T=0;T<=this.cols;T++){const b=this.vEdgeVisuals[w][T],S=((g=h[w])==null?void 0:g[T])??"clear";b.isNewOn=!l&&b.state!=="on"&&S==="on",b.state=S,b.tubeMesh.visible=S==="on",b.offGroup.visible=S==="off",S==="on"&&(b.tubeMat.color.setHex(this.solved?16498468:3718648),b.tubeMat.emissive.setHex(this.solved?3718648:959977)),b.tubeMat.emissiveIntensity=.85}const u=new Set((s.invalid_cells??[]).map(([w,T])=>Uo(w,T)));for(const w of this.clueVisuals){const T=u.has(Uo(w.r,w.c));let b=0;((v=c[w.r])==null?void 0:v[w.c])==="on"&&b++,((m=c[w.r+1])==null?void 0:m[w.c])==="on"&&b++,((p=h[w.r])==null?void 0:p[w.c])==="on"&&b++,((y=h[w.r])==null?void 0:y[w.c+1])==="on"&&b++,T?(w.pillarMat.color.setHex(8330525),w.pillarMat.emissive.setHex(15680580),w.pillarMat.emissiveIntensity=.55,w.digitMesh.material=this.getClueDigitMaterial(w.clue,"invalid")):b===w.clue?(w.pillarMat.color.setHex(413243),w.pillarMat.emissive.setHex(1096065),w.pillarMat.emissiveIntensity=.4,w.digitMesh.material=this.getClueDigitMaterial(w.clue,"satisfied")):(w.pillarMat.color.setHex(3359061),w.pillarMat.emissive.setHex(988970),w.pillarMat.emissiveIntensity=.15,w.digitMesh.material=this.getClueDigitMaterial(w.clue,"normal"))}const d=new Set((s.invalid_vertices??[]).map(([w,T])=>Uo(w,T)));for(let w=0;w<=this.rows;w++)for(let T=0;T<=this.cols;T++){const b=this.vertexVisuals[w][T];let S=0;T>0&&((x=c[w])==null?void 0:x[T-1])==="on"&&S++,T<this.cols&&((M=c[w])==null?void 0:M[T])==="on"&&S++,w>0&&((A=h[w-1])==null?void 0:A[T])==="on"&&S++,w<this.rows&&((E=h[w])==null?void 0:E[T])==="on"&&S++;const D=d.has(Uo(w,T));b.isInvalid=D,b.onDeg=S,b.errRing.visible=D,D||b.errRing.scale.set(1,1,1),D?(b.mat.color.setHex(15680580),b.mat.emissive.setHex(15680580),b.mat.emissiveIntensity=.95):S>0?(b.mat.color.setHex(this.solved?16498468:8246268),b.mat.emissive.setHex(this.solved?16096779:3718648),b.mat.emissiveIntensity=.72):(b.mat.color.setHex(4674921),b.mat.emissive.setHex(0),b.mat.emissiveIntensity=0)}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t),s=i=>{if(i.isNewOn&&t<1){const n=Ft(.08,1,e);i.tubeMesh.scale.set(1.25,n,1.25)}else i.tubeMesh.scale.set(1,1,1)};for(const i of this.hEdgeVisuals)for(const n of i)s(n);for(const i of this.vEdgeVisuals)for(const n of i)s(n)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.55+.45*Math.sin(this.clockSec*5.6);for(const s of this.vertexVisuals)for(const i of s)if(i.isInvalid){i.mat.emissiveIntensity=.65+.5*e;const n=.88+.35*e;i.errRing.scale.set(n,1,n)}else this.solved&&i.onDeg>0&&(i.mat.emissiveIntensity=.6+.4*Math.sin(this.clockSec*3.8+i.vr+i.vc));if(this.solved){const s=(i,n)=>{i.state==="on"&&(i.tubeMat.emissiveIntensity=.65+.45*Math.sin(this.clockSec*4.2+n))};this.hEdgeVisuals.forEach((i,n)=>i.forEach((r,a)=>s(r,n*.45+a*.35))),this.vEdgeVisuals.forEach((i,n)=>i.forEach((r,a)=>s(r,n*.45+a*.35+.2)))}}dispose(){var t,e,s,i,n,r,a,l;pt(this.root),this.root.clear(),(t=this.pillarGeom)==null||t.dispose(),(e=this.digitPlaneGeom)==null||e.dispose(),(s=this.edgeTubeGeom)==null||s.dispose(),(i=this.offBarGeom)==null||i.dispose(),(n=this.vertexGeom)==null||n.dispose(),(r=this.errRingGeom)==null||r.dispose(),(a=this.offMat)==null||a.dispose(),(l=this.errRingMat)==null||l.dispose(),this.pillarGeom=null,this.digitPlaneGeom=null,this.edgeTubeGeom=null,this.offBarGeom=null,this.vertexGeom=null,this.errRingGeom=null,this.offMat=null,this.errRingMat=null,be(this.clueDigitMaterials),this.clueVisuals=[],this.hEdgeVisuals=[],this.vEdgeVisuals=[],this.vertexVisuals=[]}}Ee("loopy",()=>new Cv);const ul=.04,Ki=.2,Sh=ul+Ki*.5+.01;function bh(o){const t=(o.grid??[]).map(e=>(e??[]).join(",")).join(";");return`${o.rows||4}x${o.cols||5}|n:${o.max_pip??3}|${t}`}function Eh(o,t,e,s){return`${o},${t}-${e},${s}`}class Pv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"dominoesGroup",new tt);_(this,"dominoVisuals",[]);_(this,"prevKeys",new Set);_(this,"rows",4);_(this,"cols",5);_(this,"gridData",[]);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"basePipPlaneGeom",null);_(this,"tilePipPlaneGeom",null);_(this,"hDominoGeom",null);_(this,"vDominoGeom",null);_(this,"hDividerGeom",null);_(this,"vDividerGeom",null);_(this,"hWarnRimGeom",null);_(this,"vWarnRimGeom",null);_(this,"dividerMat",null);_(this,"engravedMaterials",new Map);_(this,"tilePipMaterials",new Map)}init(t,e){const s=e.state,i=Math.max(5,s.rows||4,s.cols||5);xe(t,{backgroundHex:1182986,keyPosition:[i*.9,i*1.45,i*1],shadowExtent:i*.88}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.dominoesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||4,e.cols||5);return{position:[0,s*1.15+.7,s*.85+.5],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.basePipPlaneGeom=new he(.68,.68),this.basePipPlaneGeom.userData.shared=!0,this.tilePipPlaneGeom=new he(.66,.66),this.tilePipPlaneGeom.userData.shared=!0,this.hDominoGeom=J(1.88,Ki,.88,.06,2),this.hDominoGeom.userData.shared=!0,this.vDominoGeom=J(.88,Ki,1.88,.06,2),this.vDominoGeom.userData.shared=!0,this.hDividerGeom=J(.05,.03,.72,.01,1),this.hDividerGeom.userData.shared=!0,this.vDividerGeom=J(.72,.03,.05,.01,1),this.vDividerGeom.userData.shared=!0,this.hWarnRimGeom=J(1.98,.08,.98,.06,1),this.hWarnRimGeom.userData.shared=!0,this.vWarnRimGeom=J(.98,.08,1.98,.06,1),this.vWarnRimGeom.userData.shared=!0,this.dividerMat=new U({color:6583435,roughness:.25,metalness:.82}),this.dividerMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}getEngravedMaterial(t){const e=`engraved:${t}`,s=this.engravedMaterials.get(e);if(s)return s;const i=_e(128,128,(r,a,l)=>{r.fillStyle="#e6c79c",r.font="700 78px ui-serif, Georgia, Cambria, serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2+2)}),n=new U({map:i,transparent:!0,roughness:.55,depthWrite:!1});return n.userData.shared=!0,this.engravedMaterials.set(e,n),n}getTilePipMaterial(t,e){const s=`${t}:${e}`,i=this.tilePipMaterials.get(s);if(i)return i;let n="#1e293b";e==="duplicate"?n="#991b1b":e==="solved"&&(n="#065f46");const r=_e(128,128,(l,c,h)=>{l.fillStyle=n,l.font="800 76px ui-sans-serif, system-ui, -apple-system, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(t),c/2,h/2+2)}),a=new U({map:r,transparent:!0,roughness:.28,depthWrite:!1});return a.userData.shared=!0,this.tilePipMaterials.set(s,a),a}rebuildBoard(t){var l;pt(this.staticGroup),this.staticGroup.clear(),pt(this.dominoesGroup),this.dominoesGroup.clear(),this.dominoVisuals=[],this.prevKeys.clear();const e=t.state;this.rows=Math.max(2,e.rows||4),this.cols=Math.max(2,e.cols||5),this.gridData=(e.grid??[]).map(c=>[...c]),this.boardSignature=bh(e);const s=new P(J(this.cols+.9,.34,this.rows+.9,.14,2),new U({color:3875092,roughness:.56,metalness:.08}));s.position.y=-.14,s.receiveShadow=!0,this.staticGroup.add(s);const i=new P(J(this.cols+.24,.1,this.rows+.24,.06,2),new U({color:2364170,roughness:.72,metalness:.05}));i.position.y=-.02,i.receiveShadow=!0,this.staticGroup.add(i);const n=J(.92,.04,.92,.03,1),r=new U({color:3415056,roughness:.68}),a=new U({color:2889485,roughness:.68});for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.gridToWorld(c,h),f=new P(n,(c+h)%2===0?r:a);f.position.set(u,ul-.015,d),f.receiveShadow=!0,this.staticGroup.add(f);const g=((l=this.gridData[c])==null?void 0:l[h])??0,v=new P(this.basePipPlaneGeom,this.getEngravedMaterial(g));v.rotation.x=-Math.PI/2,v.position.set(u,ul+.008,d),this.staticGroup.add(v)}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=bh(s)!==this.boardSignature||this.gridData.length!==this.rows;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";pt(this.dominoesGroup),this.dominoesGroup.clear(),this.dominoVisuals=[];const c=new Set;for(const h of s.dominoes??[]){const u=Eh(h.r1,h.c1,h.r2,h.c2);c.add(u);const d=!l&&!this.prevKeys.has(u),f=this.createDominoVisual(h,d);this.dominoesGroup.add(f.group),this.dominoVisuals.push(f)}this.prevKeys=c,this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}createDominoVisual(t,e){var M,A;const[s,i]=this.gridToWorld(t.r1,t.c1),[n,r]=this.gridToWorld(t.r2,t.c2),a=(s+n)*.5,l=(i+r)*.5,c=t.r1===t.r2,h=new tt;h.position.set(a,Sh,l);const u=new ms({color:t.duplicate?16708338:this.solved?15531509:16117990,emissive:t.duplicate?10033947:this.solved?1096065:0,emissiveIntensity:t.duplicate?.25:this.solved?.16:0,roughness:.18,metalness:.04,clearcoat:.72,clearcoatRoughness:.15}),d=new P(c?this.hDominoGeom:this.vDominoGeom,u);d.castShadow=!0,d.receiveShadow=!0,h.add(d);const f=new P(c?this.hDividerGeom:this.vDividerGeom,this.dividerMat);f.position.y=Ki*.5+.008,h.add(f);const g=t.duplicate?"duplicate":this.solved?"solved":"normal",v=((M=this.gridData[t.r1])==null?void 0:M[t.c1])??t.pair[0],m=new P(this.tilePipPlaneGeom,this.getTilePipMaterial(v,g));m.rotation.x=-Math.PI/2,m.position.set(s-a,Ki*.5+.008,i-l),h.add(m);const p=((A=this.gridData[t.r2])==null?void 0:A[t.c2])??t.pair[1],y=new P(this.tilePipPlaneGeom,this.getTilePipMaterial(p,g));y.rotation.x=-Math.PI/2,y.position.set(n-a,Ki*.5+.008,r-l),h.add(y);let x=null;if(t.duplicate){x=new U({color:16096779,emissive:15680580,emissiveIntensity:.9,roughness:.24,transparent:!0,opacity:.85});const E=new P(c?this.hWarnRimGeom:this.vWarnRimGeom,x);E.position.y=-.05,h.add(E)}return{key:Eh(t.r1,t.c1,t.r2,t.c2),group:h,bodyMat:u,rimMat:x,duplicate:t.duplicate,isNew:e,baseY:Sh}}syncAnimation(t){const e=Me(t);for(const s of this.dominoVisuals)if(s.isNew&&t<1){s.group.position.y=Ft(s.baseY+.58,s.baseY,e);const i=Ft(.84,1,e);s.group.scale.set(i,i,i)}else s.group.position.y=s.baseY,s.group.scale.set(1,1,1)}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.55+.45*Math.sin(this.clockSec*5.2);for(const s of this.dominoVisuals)s.duplicate&&s.rimMat?(s.rimMat.emissiveIntensity=.6+.55*e,s.bodyMat.emissiveIntensity=.16+.18*e):this.solved&&this.animDuration===0&&(s.bodyMat.emissiveIntensity=.14+.12*Math.sin(this.clockSec*3.4))}dispose(){var t,e,s,i,n,r,a,l,c;pt(this.root),this.root.clear(),(t=this.basePipPlaneGeom)==null||t.dispose(),(e=this.tilePipPlaneGeom)==null||e.dispose(),(s=this.hDominoGeom)==null||s.dispose(),(i=this.vDominoGeom)==null||i.dispose(),(n=this.hDividerGeom)==null||n.dispose(),(r=this.vDividerGeom)==null||r.dispose(),(a=this.hWarnRimGeom)==null||a.dispose(),(l=this.vWarnRimGeom)==null||l.dispose(),(c=this.dividerMat)==null||c.dispose(),this.basePipPlaneGeom=null,this.tilePipPlaneGeom=null,this.hDominoGeom=null,this.vDominoGeom=null,this.hDividerGeom=null,this.vDividerGeom=null,this.hWarnRimGeom=null,this.vWarnRimGeom=null,this.dividerMat=null,be(this.engravedMaterials),be(this.tilePipMaterials),this.dominoVisuals=[]}}Ee("dominosa",()=>new Pv);const Dv={R:15680580,G:2278750,B:3900150,Y:16436245,O:16347926,P:11032055,C:440020,W:16317180},Th=.86,ca=.78,Xe=.11;function Ah(o){const t=(o.colors??[]).join(",");return`l:${o.length||4}|g:${o.max_guesses||10}|d:${o.allow_duplicates?1:0}|c:${t}`}class Gv{constructor(){_(this,"root",new tt);_(this,"rackPivot",new tt);_(this,"staticGroup",new tt);_(this,"rowsGroup",new tt);_(this,"secretPegsGroup",new tt);_(this,"rowVisuals",[]);_(this,"shieldGroup",null);_(this,"shieldMat",null);_(this,"shieldBasePos",new N(0,.36,0));_(this,"shieldFromOpen",0);_(this,"shieldToOpen",0);_(this,"prevShieldRevealed",!1);_(this,"length",4);_(this,"maxGuesses",10);_(this,"boardSignature","");_(this,"prevHistoryLen",0);_(this,"solved",!1);_(this,"failed",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"socketRingGeom",null);_(this,"pegSphereGeom",null);_(this,"pegStemGeom",null);_(this,"pinCollarGeom",null);_(this,"pinHeadGeom",null);_(this,"rowBadgeGeom",null);_(this,"shieldQuestionGeom",null);_(this,"socketRingMat",null);_(this,"pinBlackMat",null);_(this,"pinWhiteMat",null);_(this,"pinCollarMat",null);_(this,"pegMaterials",new Map);_(this,"rowBadgeMaterials",new Map);_(this,"shieldQuestionMat",null)}init(t,e){const s=e.state,i=Math.max(8,(s.max_guesses||10)*.95);xe(t,{backgroundHex:854800,keyPosition:[i*.85,i*1.3,i*.95],shadowExtent:i*.85}),this.rackPivot.rotation.x=.14,t.add(this.root),this.root.add(this.rackPivot),this.rackPivot.add(this.staticGroup),this.rackPivot.add(this.rowsGroup),this.rackPivot.add(this.secretPegsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=e.length||4,i=e.max_guesses||10,n=Math.max(s*1.15+2.5,i*.96+1.5);return{position:[0,n*.92+.5,n*.95+.6],target:[0,.25,-.35],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.socketRingGeom=new de(.22,.03,10,22),this.socketRingGeom.rotateX(Math.PI/2),this.socketRingGeom.userData.shared=!0,this.pegSphereGeom=new Re(.22,20,16),this.pegSphereGeom.userData.shared=!0,this.pegStemGeom=new re(.09,.1,.16,12),this.pegStemGeom.userData.shared=!0,this.pinCollarGeom=new de(.085,.018,8,16),this.pinCollarGeom.rotateX(Math.PI/2),this.pinCollarGeom.userData.shared=!0,this.pinHeadGeom=new Re(.078,14,12),this.pinHeadGeom.userData.shared=!0,this.rowBadgeGeom=new he(.48,.48),this.rowBadgeGeom.userData.shared=!0,this.shieldQuestionGeom=new he(.56,.56),this.shieldQuestionGeom.userData.shared=!0,this.socketRingMat=new U({color:9741240,roughness:.32,metalness:.72}),this.socketRingMat.userData.shared=!0,this.pinBlackMat=new ms({color:593174,roughness:.12,metalness:.2,clearcoat:.9,clearcoatRoughness:.08}),this.pinBlackMat.userData.shared=!0,this.pinWhiteMat=new ms({color:16317180,emissive:14870768,emissiveIntensity:.18,roughness:.14,metalness:.05,clearcoat:.85,clearcoatRoughness:.1}),this.pinWhiteMat.userData.shared=!0,this.pinCollarMat=new U({color:13358561,roughness:.24,metalness:.82}),this.pinCollarMat.userData.shared=!0;const t=_e(128,128,(e,s,i)=>{e.fillStyle="#fbbf24",e.font="800 84px ui-sans-serif, system-ui, -apple-system, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("?",s/2,i/2+4)});this.shieldQuestionMat=new U({map:t,emissive:16096779,emissiveMap:t,emissiveIntensity:.45,transparent:!0,roughness:.25,depthWrite:!1}),this.shieldQuestionMat.userData.shared=!0}getPegMaterial(t){const e=this.pegMaterials.get(t);if(e)return e;const s=Dv[t]??9741240,i=new ms({color:s,emissive:s,emissiveIntensity:.08,roughness:.14,metalness:.05,clearcoat:.92,clearcoatRoughness:.08});return i.userData.shared=!0,this.pegMaterials.set(t,i),i}getRowBadgeMaterial(t){const e=String(t),s=this.rowBadgeMaterials.get(e);if(s)return s;const i=_e(96,96,(r,a,l)=>{r.fillStyle="#d6b88d",r.font="700 44px ui-monospace, SFMono-Regular, Menlo, monospace",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),a/2,l/2)}),n=new U({map:i,transparent:!0,roughness:.45,depthWrite:!1});return n.userData.shared=!0,this.rowBadgeMaterials.set(e,n),n}pegX(t){return(t-(this.length-1)*.5)*ca-.55}rowZ(t){return((this.maxGuesses+1)*.5-t)*Th+.6}secretZ(){return this.rowZ(this.maxGuesses)-1.28}feedbackOriginX(){return this.pegX(this.length-1)+.95}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.rowsGroup),this.rowsGroup.clear(),pt(this.secretPegsGroup),this.secretPegsGroup.clear(),this.rowVisuals=[],this.shieldGroup=null,this.shieldMat=null,this.prevHistoryLen=0,this.prevShieldRevealed=!1,this.shieldFromOpen=0,this.shieldToOpen=0;const e=t.state;this.length=Math.max(2,e.length||4),this.maxGuesses=Math.max(1,e.max_guesses||10),this.boardSignature=Ah(e);const s=Math.ceil(this.length/2),i=this.length*ca+s*.34+2.1,n=(this.maxGuesses+2.2)*Th+.9,r=new U({color:3875092,roughness:.5,metalness:.08}),a=new P(J(i,.26,n,.14,2),r);a.position.set(0,-.02,0),a.receiveShadow=!0,a.castShadow=!0,this.staticGroup.add(a);const l=new P(J(i-.36,.06,n-.38,.08,1),new U({color:1970442,roughness:.78}));l.position.set(0,Xe-.02,.02),l.receiveShadow=!0,this.staticGroup.add(l);const c=this.pegX(0)-.66,h=this.feedbackOriginX();for(let y=1;y<=this.maxGuesses;y++){const x=this.rowZ(y),M=new P(this.rowBadgeGeom,this.getRowBadgeMaterial(y));M.rotation.x=-Math.PI/2,M.position.set(c,Xe+.015,x),this.staticGroup.add(M);for(let w=0;w<this.length;w++){const T=new P(this.socketRingGeom,this.socketRingMat);T.position.set(this.pegX(w),Xe+.015,x),this.staticGroup.add(T)}for(let w=0;w<this.length;w++){const T=Math.floor(w/s),b=w%s,S=h+b*.28,D=x+(T===0?-.14:.14),G=new P(this.pinCollarGeom,this.pinCollarMat);G.position.set(S,Xe+.015,D),this.staticGroup.add(G)}const A=new tt,E=new tt;this.rowsGroup.add(A),this.rowsGroup.add(E),this.rowVisuals.push({row:y,pegsGroup:A,pinsGroup:E,pegMeshes:[],pinMeshes:[],isNew:!1})}const u=this.secretZ(),d=this.length*ca+.6,f=(this.pegX(0)+this.pegX(this.length-1))*.5,g=new P(J(d+.2,.34,.96,.06,2),new U({color:2495500,roughness:.45,metalness:.18}));g.position.set(f,Xe+.12,u),g.castShadow=!0,g.receiveShadow=!0,this.staticGroup.add(g);for(let y=0;y<this.length;y++){const x=new P(this.socketRingGeom,this.socketRingMat);x.position.set(this.pegX(y),Xe+.295,u),this.staticGroup.add(x)}this.shieldGroup=new tt,this.shieldBasePos.set(f,Xe+.44,u),this.shieldGroup.position.copy(this.shieldBasePos),this.shieldMat=new U({color:1976635,emissive:0,emissiveIntensity:0,roughness:.28,metalness:.62,transparent:!0,opacity:.96});const v=new P(J(d+.12,.3,.92,.06,2),this.shieldMat);v.castShadow=!0,this.shieldGroup.add(v);const m=new P(J(d+.18,.05,.98,.02,1),this.socketRingMat);m.position.y=-.14,this.shieldGroup.add(m);const p=new P(this.shieldQuestionGeom,this.shieldQuestionMat);p.rotation.x=-Math.PI/2,p.position.y=.16,this.shieldGroup.add(p),this.staticGroup.add(this.shieldGroup)}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.failed=!!i.failed;const a=Ah(s)!==this.boardSignature||this.rowVisuals.length===0;a&&this.rebuildBoard(t);const l=s.history??[],c=a||e<=0||l.length<this.prevHistoryLen,h=new Map;for(const g of l)h.set(g.row,g);const u=Math.ceil(this.length/2),d=this.feedbackOriginX();for(const g of this.rowVisuals){const v=h.get(g.row),m=g.pegMeshes.length>0;if(pt(g.pegsGroup),g.pegsGroup.clear(),pt(g.pinsGroup),g.pinsGroup.clear(),g.pegMeshes=[],g.pinMeshes=[],!v){g.isNew=!1;continue}g.isNew=!c&&(!m||n.type==="guess"&&n.row===g.row);const p=this.rowZ(g.row);v.code.forEach((x,M)=>{const A=new tt;A.position.set(this.pegX(M),Xe+.22,p);const E=new P(this.pegStemGeom,this.getPegMaterial(x));E.position.y=-.12,A.add(E);const w=new P(this.pegSphereGeom,this.getPegMaterial(x));w.castShadow=!0,w.receiveShadow=!0,A.add(w),g.pegsGroup.add(A),g.pegMeshes.push(A)});const y=Math.min(this.length,v.black+v.white);for(let x=0;x<y;x++){const M=Math.floor(x/u),A=x%u,E=d+A*.28,w=p+(M===0?-.14:.14),T=x<v.black,b=new P(this.pinHeadGeom,T?this.pinBlackMat:this.pinWhiteMat);b.position.set(E,Xe+.085,w),b.castShadow=!0,g.pinsGroup.add(b),g.pinMeshes.push(b)}}this.prevHistoryLen=l.length,pt(this.secretPegsGroup),this.secretPegsGroup.clear();const f=Array.isArray(s.secret_code)&&s.secret_code.length>0;if(f&&s.secret_code){const g=this.secretZ();s.secret_code.forEach((v,m)=>{const p=new tt;p.position.set(this.pegX(m),Xe+.49,g);const y=new P(this.pegStemGeom,this.getPegMaterial(v));y.position.y=-.12,p.add(y);const x=new P(this.pegSphereGeom,this.getPegMaterial(v));x.castShadow=!0,p.add(x),this.secretPegsGroup.add(p)})}e<=0||a?this.shieldFromOpen=f?1:0:this.shieldFromOpen=this.prevShieldRevealed?1:0,this.shieldToOpen=f?1:0,this.prevShieldRevealed=f,!this.failed&&this.shieldMat&&(this.shieldMat.emissive.setHex(0),this.shieldMat.emissiveIntensity=0),this.animElapsed=0,this.animDuration=!c&&e>0?Math.max(.08,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t);for(const s of this.rowVisuals)if(s.isNew&&t<1){const i=Math.max(1,s.pegMeshes.length);s.pegMeshes.forEach((a,l)=>{const c=l/i*.35,h=Ie((t-c)/(1-c+1e-4),0,1),u=Me(h);a.position.y=Ft(Xe+.72,Xe+.22,u);const d=Ft(.25,1,u);a.scale.set(d,d,d)});const n=Ie((t-.35)/.65,0,1),r=Me(n);s.pinMeshes.forEach(a=>{const l=Ft(.05,1,r);a.scale.set(l,l,l)})}else s.pegMeshes.forEach(i=>{i.position.y=Xe+.22,i.scale.set(1,1,1)}),s.pinMeshes.forEach(i=>{i.scale.set(1,1,1)});if(this.shieldGroup&&this.shieldMat){const s=Ft(this.shieldFromOpen,this.shieldToOpen,e);this.shieldGroup.visible=s<.99,this.shieldGroup.position.set(this.shieldBasePos.x,this.shieldBasePos.y+s*.42,this.shieldBasePos.z-s*.55),this.shieldGroup.rotation.x=-s*(Math.PI*.38),this.shieldMat.opacity=Ie(.96*(1-s),0,.96)}}update(t){var e;this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.solved&&this.secretPegsGroup.children.length>0?this.secretPegsGroup.children.forEach((s,i)=>{s.position.y=Xe+.49+Math.max(0,Math.sin(this.clockSec*4.2-i*.5)*.06)}):this.failed&&this.shieldMat&&((e=this.shieldGroup)!=null&&e.visible)&&(this.shieldMat.emissive.setHex(10033947),this.shieldMat.emissiveIntensity=.2+.15*Math.sin(this.clockSec*4.5))}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d;pt(this.root),this.root.clear(),(t=this.socketRingGeom)==null||t.dispose(),(e=this.pegSphereGeom)==null||e.dispose(),(s=this.pegStemGeom)==null||s.dispose(),(i=this.pinCollarGeom)==null||i.dispose(),(n=this.pinHeadGeom)==null||n.dispose(),(r=this.rowBadgeGeom)==null||r.dispose(),(a=this.shieldQuestionGeom)==null||a.dispose(),(l=this.socketRingMat)==null||l.dispose(),(c=this.pinBlackMat)==null||c.dispose(),(h=this.pinWhiteMat)==null||h.dispose(),(u=this.pinCollarMat)==null||u.dispose(),this.shieldQuestionMat&&((d=this.shieldQuestionMat.map)==null||d.dispose(),this.shieldQuestionMat.dispose()),this.socketRingGeom=null,this.pegSphereGeom=null,this.pegStemGeom=null,this.pinCollarGeom=null,this.pinHeadGeom=null,this.rowBadgeGeom=null,this.shieldQuestionGeom=null,this.socketRingMat=null,this.pinBlackMat=null,this.pinWhiteMat=null,this.pinCollarMat=null,this.shieldQuestionMat=null,this.shieldGroup=null,this.shieldMat=null,be(this.pegMaterials),be(this.rowBadgeMaterials),this.rowVisuals=[]}}Ee("guess",()=>new Gv);const ns=.06,Zu=.24,$i=ns+Zu*.5,Tn=.1;function vs(o){return!Array.isArray(o)||o.length===0?[0]:o}function Rh(o){const t=(o.row_clues??[]).map(s=>vs(s).join(",")).join(";"),e=(o.col_clues??[]).map(s=>vs(s).join(",")).join(";");return`${o.rows||5}x${o.cols||5}|r:${t}|c:${e}`}function Ch(o,t){return`${o},${t}`}class Iv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"cluesGroup",new tt);_(this,"cellsGroup",new tt);_(this,"cells",[]);_(this,"rowClueVisuals",[]);_(this,"colClueVisuals",[]);_(this,"rows",5);_(this,"cols",5);_(this,"maxRowClueLen",1);_(this,"maxColClueLen",1);_(this,"rowClueW",1.8);_(this,"colClueH",1.8);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"padGeom",null);_(this,"voxelGeom",null);_(this,"crossBarGeom",null);_(this,"cluePlaneGeom",null);_(this,"padMatA",null);_(this,"padMatB",null);_(this,"emptyMat",null);_(this,"minorLineMat",null);_(this,"majorLineMat",null);_(this,"clueTabletNormMat",null);_(this,"clueTabletSatMat",null);_(this,"clueMaterials",new Map);_(this,"shimmerColorA",new Dt(1013358));_(this,"shimmerColorB",new Dt(292951));_(this,"shimmerEmissiveA",new Dt(1096065));_(this,"shimmerEmissiveB",new Dt(16498468));_(this,"tmpColor",new Dt)}init(t,e){const s=e.state,i=this.computeVisualSpan(s);xe(t,{backgroundHex:725536,keyPosition:[i*.85,i*1.38,i*.95],shadowExtent:i*.78}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.cellsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}computeVisualSpan(t){const e=Math.max(1,t.rows||5),s=Math.max(1,t.cols||5),i=Math.max(1,...(t.row_clues??[]).map(l=>vs(l).length)),n=Math.max(1,...(t.col_clues??[]).map(l=>vs(l).length)),r=Math.max(1.8,Math.min(4.6,i*.58+.45)),a=Math.max(1.8,Math.min(4.6,n*.58+.45));return Math.max(7,e+a+1.2,s+r+1.2)}getCameraPreset(t){const e=t.state,s=this.computeVisualSpan(e);return{position:[0,s*1.12+.75,s*.72+.55],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.padGeom=J(.92,.04,.92,.03,1),this.padGeom.userData.shared=!0,this.voxelGeom=J(.84,Zu,.84,.06,2),this.voxelGeom.userData.shared=!0,this.crossBarGeom=new jt(.52,.024,.085),this.crossBarGeom.userData.shared=!0,this.cluePlaneGeom=new he(1,1),this.cluePlaneGeom.userData.shared=!0,this.padMatA=new U({color:14870768,roughness:.55,metalness:.04}),this.padMatA.userData.shared=!0,this.padMatB=new U({color:14016492,roughness:.58,metalness:.04}),this.padMatB.userData.shared=!0,this.emptyMat=new U({color:6583435,roughness:.48,metalness:.1}),this.emptyMat.userData.shared=!0,this.minorLineMat=new U({color:9741240,roughness:.55,metalness:.15}),this.minorLineMat.userData.shared=!0,this.majorLineMat=new U({color:988970,roughness:.34,metalness:.48}),this.majorLineMat.userData.shared=!0,this.clueTabletNormMat=new U({color:1976635,roughness:.46,metalness:.18}),this.clueTabletNormMat.userData.shared=!0,this.clueTabletSatMat=new U({color:413243,emissive:1096065,emissiveIntensity:.38,roughness:.35,metalness:.2}),this.clueTabletSatMat.userData.shared=!0}getRowClueMaterial(t,e){const s=vs(t),i=`r:${s.join(",")}:len${this.maxRowClueLen}:${e?"sat":"norm"}`,n=this.clueMaterials.get(i);if(n)return n;const r=Math.max(128,this.maxRowClueLen*54+28),a=80,l=s.join(" "),c=e?"#6ee7b7":"#e2e8f0",h=_e(r,a,(d,f,g)=>{d.fillStyle=c;const v=s.length>=6?34:s.length>=4?40:46;d.font=`700 ${v}px ui-sans-serif, system-ui, -apple-system, sans-serif`,d.textAlign="right",d.textBaseline="middle",d.fillText(l,f-14,g/2+2,f-24)}),u=new U({map:h,transparent:!0,roughness:.32,depthWrite:!1,emissive:e?1096065:0,emissiveMap:e?h:null,emissiveIntensity:e?.45:0});return u.userData.shared=!0,this.clueMaterials.set(i,u),u}getColClueMaterial(t,e){const s=vs(t),i=`c:${s.join(",")}:len${this.maxColClueLen}:${e?"sat":"norm"}`,n=this.clueMaterials.get(i);if(n)return n;const r=80,a=Math.max(128,this.maxColClueLen*50+28),l=e?"#6ee7b7":"#e2e8f0",c=_e(r,a,(u,d,f)=>{u.fillStyle=l;const g=s.length,v=Math.min(44,(f-24)/Math.max(1,this.maxColClueLen)),m=g>=6?30:g>=4?34:40;u.font=`700 ${m}px ui-sans-serif, system-ui, -apple-system, sans-serif`,u.textAlign="center",u.textBaseline="middle";for(let p=0;p<g;p++){const y=f-14-v*(g-1-p)-v*.35;u.fillText(String(s[p]),d/2,y)}}),h=new U({map:c,transparent:!0,roughness:.32,depthWrite:!1,emissive:e?1096065:0,emissiveMap:e?c:null,emissiveIntensity:e?.45:0});return h.userData.shared=!0,this.clueMaterials.set(i,h),h}gridOriginXZ(){const t=(this.rowClueW-this.cols)*.5,e=(this.colClueH-this.rows)*.5;return[t,e]}cellWorldXZ(t,e){const[s,i]=this.gridOriginXZ();return[s+e+.5,i+t+.5]}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.cluesGroup),this.cluesGroup.clear(),pt(this.cellsGroup),this.cellsGroup.clear(),this.cells=[],this.rowClueVisuals=[],this.colClueVisuals=[];const e=t.state;this.rows=Math.max(1,e.rows||5),this.cols=Math.max(1,e.cols||5);const s=e.row_clues??[],i=e.col_clues??[];this.maxRowClueLen=Math.max(1,...s.map(E=>vs(E).length)),this.maxColClueLen=Math.max(1,...i.map(E=>vs(E).length)),this.rowClueW=Math.max(1.8,Math.min(4.6,this.maxRowClueLen*.58+.45)),this.colClueH=Math.max(1.8,Math.min(4.6,this.maxColClueLen*.58+.45)),this.boardSignature=Rh(e);const n=this.rowClueW+this.cols,r=this.colClueH+this.rows,[a,l]=this.gridOriginXZ(),c=a+this.cols*.5,h=l+this.rows*.5,u=new P(J(n+.9,.34,r+.9,.16,2),new U({color:988970,roughness:.72,metalness:.2}));u.position.set(0,-.14,0),u.receiveShadow=!0,this.staticGroup.add(u);const d=new P(J(this.cols+.24,.1,this.rows+.24,.05,1),new U({color:13358561,roughness:.65,metalness:.05}));d.position.set(c,0,h),d.receiveShadow=!0,this.staticGroup.add(d);const f=new P(J(this.rowClueW-.16,Tn,this.colClueH-.16,.06,1),new U({color:1450034,roughness:.55,metalness:.28}));f.position.set(-this.cols*.5,ns-.01,-this.rows*.5),f.receiveShadow=!0,this.staticGroup.add(f);const g=new jt(this.cols,.014,.02),v=new jt(.02,.014,this.rows),m=new jt(this.cols+.08,.028,.06),p=new jt(.06,.028,this.rows+.08);for(let E=0;E<=this.rows;E++){const w=E===0||E===this.rows||E%5===0,T=new P(w?m:g,w?this.majorLineMat:this.minorLineMat);T.position.set(c,ns+(w?.012:.004),l+E),this.staticGroup.add(T)}for(let E=0;E<=this.cols;E++){const w=E===0||E===this.cols||E%5===0,T=new P(w?p:v,w?this.majorLineMat:this.minorLineMat);T.position.set(a+E,ns+(w?.012:.004),h),this.staticGroup.add(T)}const y=J(this.rowClueW-.14,Tn,.86,.04,1),x=-this.cols*.5;for(let E=0;E<this.rows;E++){const w=vs(s[E]),T=l+E+.5,b=new P(y,this.clueTabletNormMat);b.position.set(x,ns-.01,T),b.receiveShadow=!0,b.castShadow=!0,this.cluesGroup.add(b);const S=new P(this.cluePlaneGeom,this.getRowClueMaterial(w,!1));S.rotation.x=-Math.PI/2,S.scale.set(this.rowClueW-.2,.78,1),S.position.set(x,ns+Tn*.5-.005,T),this.cluesGroup.add(S),this.rowClueVisuals.push({index:E,clue:w,tabletMesh:b,textMesh:S,satisfied:!1})}const M=J(.86,Tn,this.colClueH-.14,.04,1),A=-this.rows*.5;for(let E=0;E<this.cols;E++){const w=vs(i[E]),T=a+E+.5,b=new P(M,this.clueTabletNormMat);b.position.set(T,ns-.01,A),b.receiveShadow=!0,b.castShadow=!0,this.cluesGroup.add(b);const S=new P(this.cluePlaneGeom,this.getColClueMaterial(w,!1));S.rotation.x=-Math.PI/2,S.scale.set(.78,this.colClueH-.2,1),S.position.set(T,ns+Tn*.5-.005,A),this.cluesGroup.add(S),this.colClueVisuals.push({index:E,clue:w,tabletMesh:b,textMesh:S,satisfied:!1})}for(let E=0;E<this.rows;E++){const w=[];for(let T=0;T<this.cols;T++){const[b,S]=this.cellWorldXZ(E,T),D=(E+T)%2===0?this.padMatA:this.padMatB,G=new P(this.padGeom,D);G.position.set(b,ns-.016,S),G.receiveShadow=!0,this.staticGroup.add(G);const k=new U({color:1976635,emissive:988970,emissiveIntensity:.08,roughness:.24,metalness:.16}),O=new P(this.voxelGeom,k);O.position.set(b,$i,S),O.castShadow=!0,O.receiveShadow=!0,O.visible=!1,this.cellsGroup.add(O);const $=new tt;$.position.set(b,ns+.012,S);const B=new P(this.crossBarGeom,this.emptyMat);B.rotation.y=Math.PI/4,$.add(B);const V=new P(this.crossBarGeom,this.emptyMat);V.rotation.y=-Math.PI/4,$.add(V),$.visible=!1,this.cellsGroup.add($),w.push({r:E,c:T,state:"clear",voxelMesh:O,voxelMat:k,emptyGroup:$,animKind:"none"})}this.cells.push(w)}}applySnapshot(t,e){var f;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Rh(s)!==this.boardSignature||this.cells.length!==(s.rows||5);a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=s.row_satisfied??[];for(const g of this.rowClueVisuals){const v=!!c[g.index];g.satisfied=v,g.tabletMesh.material=v?this.clueTabletSatMat:this.clueTabletNormMat,g.textMesh.material=this.getRowClueMaterial(g.clue,v)}const h=s.col_satisfied??[];for(const g of this.colClueVisuals){const v=!!h[g.index];g.satisfied=v,g.tabletMesh.material=v?this.clueTabletSatMat:this.clueTabletNormMat,g.textMesh.material=this.getColClueMaterial(g.clue,v)}const u=new Map;if(!l&&n.type==="set_cells"&&Array.isArray(n.cells))for(const g of n.cells)u.set(Ch(g.r,g.c),g);const d=s.grid??[];for(let g=0;g<this.rows;g++)for(let v=0;v<this.cols;v++){const m=this.cells[g][v],p=((f=d[g])==null?void 0:f[v])??"clear",y=u.get(Ch(g,v)),x=(y==null?void 0:y.prev_state)??m.state,M=p!==m.state;m.state=p,!l&&(y!==void 0||M)?p==="fill"&&x!=="fill"?m.animKind="fill_pop":p==="empty"&&x!=="empty"?m.animKind="empty_pop":p!=="fill"&&x==="fill"?m.animKind="fill_shrink":m.animKind="none":m.animKind="none",this.solved?(m.voxelMat.color.setHex(1013358),m.voxelMat.emissive.setHex(1096065),m.voxelMat.emissiveIntensity=.35):(m.voxelMat.color.setHex(1976635),m.voxelMat.emissive.setHex(988970),m.voxelMat.emissiveIntensity=.08),m.voxelMesh.visible=p==="fill"||m.animKind==="fill_shrink",m.emptyGroup.visible=p==="empty"}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Me(t);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.cells[s][i];if(n.animKind==="fill_pop"){n.voxelMesh.visible=!0;const r=Ft(.58,1,e),a=Ft(.06,1,e);n.voxelMesh.scale.set(r,a,r),n.voxelMesh.position.y=Ft(ns+.02,$i,e),t>=1&&(n.animKind="none")}else if(n.animKind==="empty_pop"){n.emptyGroup.visible=!0;const r=Ft(.15,1,e);n.emptyGroup.scale.set(r,1,r),t>=1&&(n.animKind="none")}else if(n.animKind==="fill_shrink")if(t>=1)n.voxelMesh.visible=!1,n.voxelMesh.scale.set(1,1,1),n.voxelMesh.position.y=$i,n.animKind="none";else{n.voxelMesh.visible=!0;const r=Ft(1,.06,e);n.voxelMesh.scale.set(r,r,r),n.voxelMesh.position.y=Ft($i,ns+.02,e)}else n.voxelMesh.visible=n.state==="fill",n.voxelMesh.scale.set(1,1,1),n.voxelMesh.position.y=$i,n.emptyGroup.visible=n.state==="empty",n.emptyGroup.scale.set(1,1,1)}}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.solved&&this.animDuration===0)for(let e=0;e<this.rows;e++)for(let s=0;s<this.cols;s++){const i=this.cells[e][s];if(i.state!=="fill")continue;const n=.5+.5*Math.sin(this.clockSec*3.2-(e+s)*.38);this.tmpColor.lerpColors(this.shimmerColorB,this.shimmerColorA,n),i.voxelMat.color.copy(this.tmpColor),this.tmpColor.lerpColors(this.shimmerEmissiveA,this.shimmerEmissiveB,n*.55),i.voxelMat.emissive.copy(this.tmpColor),i.voxelMat.emissiveIntensity=.24+.34*n,i.voxelMesh.position.y=$i+.028*n}}dispose(){var t,e,s,i,n,r,a,l,c,h,u;pt(this.root),this.root.clear(),(t=this.padGeom)==null||t.dispose(),(e=this.voxelGeom)==null||e.dispose(),(s=this.crossBarGeom)==null||s.dispose(),(i=this.cluePlaneGeom)==null||i.dispose(),(n=this.padMatA)==null||n.dispose(),(r=this.padMatB)==null||r.dispose(),(a=this.emptyMat)==null||a.dispose(),(l=this.minorLineMat)==null||l.dispose(),(c=this.majorLineMat)==null||c.dispose(),(h=this.clueTabletNormMat)==null||h.dispose(),(u=this.clueTabletSatMat)==null||u.dispose(),this.padGeom=null,this.voxelGeom=null,this.crossBarGeom=null,this.cluePlaneGeom=null,this.padMatA=null,this.padMatB=null,this.emptyMat=null,this.minorLineMat=null,this.majorLineMat=null,this.clueTabletNormMat=null,this.clueTabletSatMat=null,be(this.clueMaterials),this.cells=[],this.rowClueVisuals=[],this.colClueVisuals=[]}}Ee("pattern",()=>new Iv);const Ph=.04,ha=.24;function Dh(o){const t=o.rows||4,e=o.cols||4,s=o.rule_type||"cross";let i="";return Array.isArray(o.offsets)?i=o.offsets.map(([n,r])=>`${n},${r}`).join(";"):Array.isArray(o.flip_map)&&(i=o.flip_map.map(n=>(n??[]).map(r=>(r??[]).map(([a,l])=>`${a},${l}`).join("+")).join(",")).join("/")),`${t}x${e}|${s}|${i}`}function ua(o,t){return`${o},${t}`}class Lv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"tilesGroup",new tt);_(this,"tiles",[]);_(this,"solvedRimMesh",null);_(this,"solvedRimMat",null);_(this,"rows",4);_(this,"cols",4);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"socketPadGeom",null);_(this,"tileCoreGeom",null);_(this,"tileFaceGeom",null);_(this,"tileInlayGeom",null);_(this,"pressedRingGeom",null);_(this,"socketMatA",null);_(this,"socketMatB",null);_(this,"coreRimMat",null);_(this,"offInlayMat",null);_(this,"onFaceMat",null);_(this,"onInlayMat",null)}init(t,e){const s=e.state,i=Math.max(4,s.rows||4,s.cols||4);xe(t,{backgroundHex:593174,keyPosition:[i*1.1,i*1.6,i*1.15],shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.tilesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(4,e.rows||4,e.cols||4);return{position:[0,s*1.25+.95,s*.92+.65],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.socketPadGeom=J(.92,.04,.92,.04,1),this.socketPadGeom.userData.shared=!0,this.tileCoreGeom=J(.84,.09,.84,.04,2),this.tileCoreGeom.userData.shared=!0,this.tileFaceGeom=J(.75,.036,.75,.03,1),this.tileFaceGeom.userData.shared=!0,this.tileInlayGeom=new de(.18,.022,8,24),this.tileInlayGeom.rotateX(Math.PI/2),this.tileInlayGeom.userData.shared=!0,this.pressedRingGeom=new de(.455,.022,10,32),this.pressedRingGeom.rotateX(Math.PI/2),this.pressedRingGeom.userData.shared=!0,this.socketMatA=new U({color:1252398,roughness:.72,metalness:.22}),this.socketMatA.userData.shared=!0,this.socketMatB=new U({color:988970,roughness:.76,metalness:.22}),this.socketMatB.userData.shared=!0,this.coreRimMat=new U({color:4674921,roughness:.26,metalness:.72}),this.coreRimMat.userData.shared=!0,this.offInlayMat=new U({color:3359061,roughness:.45,metalness:.35}),this.offInlayMat.userData.shared=!0,this.onFaceMat=new U({color:16498468,emissive:16096779,emissiveIntensity:.76,roughness:.18,metalness:.2}),this.onFaceMat.userData.shared=!0,this.onInlayMat=new U({color:16708551,emissive:16639626,emissiveIntensity:.92,roughness:.14,metalness:.15}),this.onInlayMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.tilesGroup),this.tilesGroup.clear(),this.tiles=[],this.solvedRimMesh=null,this.solvedRimMat=null;const e=t.state;this.rows=Math.max(1,e.rows||4),this.cols=Math.max(1,e.cols||4),this.boardSignature=Dh(e);const s=new P(J(this.cols+.9,.24,this.rows+.9,.14,2),new U({color:725280,roughness:.68,metalness:.28}));s.position.y=-.1,s.receiveShadow=!0,this.staticGroup.add(s);const i=new P(J(this.cols+.52,.08,this.rows+.52,.08,1),new U({color:1976635,roughness:.38,metalness:.62}));i.position.y=0,i.receiveShadow=!0,this.staticGroup.add(i),this.solvedRimMat=new U({color:1096065,emissive:1357990,emissiveIntensity:0,roughness:.22,transparent:!0,opacity:.85}),this.solvedRimMesh=new P(J(this.cols+.62,.06,this.rows+.62,.09,1),this.solvedRimMat),this.solvedRimMesh.position.y=.02,this.solvedRimMesh.visible=!1,this.staticGroup.add(this.solvedRimMesh);for(let n=0;n<this.rows;n++){const r=[];for(let a=0;a<this.cols;a++){const[l,c]=this.gridToWorld(n,a),h=new P(this.socketPadGeom,(n+a)%2===0?this.socketMatA:this.socketMatB);h.position.set(l,Ph-.015,c),h.receiveShadow=!0,this.staticGroup.add(h);const u=new U({color:3718648,emissive:959977,emissiveIntensity:.95,roughness:.2,transparent:!0,opacity:.9}),d=new P(this.pressedRingGeom,u);d.position.set(l,Ph+.018,c),d.visible=!1,this.tilesGroup.add(d);const f=new tt;f.position.set(l,ha,c);const g=new P(this.tileCoreGeom,this.coreRimMat);g.castShadow=!0,g.receiveShadow=!0,f.add(g);const v=new U({color:1976635,emissive:0,emissiveIntensity:0,roughness:.42,metalness:.26}),m=new P(this.tileFaceGeom,v);m.position.y=.04,m.castShadow=!0,m.receiveShadow=!0,f.add(m);const p=new P(this.tileInlayGeom,this.offInlayMat);p.position.y=.058,f.add(p);const y=new P(this.tileFaceGeom,this.onFaceMat);y.position.y=-.04,y.castShadow=!0,y.receiveShadow=!0,f.add(y);const x=new P(this.tileInlayGeom,this.onInlayMat);x.position.y=-.058,f.add(x),this.tilesGroup.add(f),r.push({r:n,c:a,value:0,pivotGroup:f,offFaceMat:v,pressedRing:d,pressedMat:u,isPressed:!1,isFlipping:!1,startRotX:0,endRotX:0})}this.tiles.push(r)}}applySnapshot(t,e){var d;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Dh(s)!==this.boardSignature||this.tiles.length!==(s.rows||4);a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=new Set,h=new Set;if(n.type==="press"){if(Array.isArray(n.pressed))for(const[f,g]of n.pressed)c.add(ua(f,g));if(!l&&Array.isArray(n.flipped))for(const[f,g]of n.flipped)h.add(ua(f,g))}this.solvedRimMesh&&this.solvedRimMat&&(this.solvedRimMesh.visible=this.solved,this.solvedRimMat.emissiveIntensity=this.solved?.55:0);const u=s.grid??[];for(let f=0;f<this.rows;f++)for(let g=0;g<this.cols;g++){const v=this.tiles[f][g],m=Number(((d=u[f])==null?void 0:d[g])??0)===1?1:0,p=ua(f,g),y=!l&&(h.has(p)||m!==v.value);v.value=m,v.isPressed=c.has(p),v.pressedRing.visible=v.isPressed,y?(v.isFlipping=!0,v.endRotX=m===1?Math.PI:Math.PI*2,v.startRotX=v.endRotX-Math.PI):(v.isFlipping=!1,v.startRotX=m===1?Math.PI:0,v.endRotX=v.startRotX),this.solved?(v.offFaceMat.color.setHex(998198),v.offFaceMat.emissive.setHex(1096065),v.offFaceMat.emissiveIntensity=.28):(v.offFaceMat.color.setHex(1976635),v.offFaceMat.emissive.setHex(0),v.offFaceMat.emissiveIntensity=0)}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){const e=Kn(t);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.tiles[s][i];n.isFlipping&&t<1?(n.pivotGroup.rotation.x=Ft(n.startRotX,n.endRotX,e),n.pivotGroup.rotation.z=Math.sin(t*Math.PI)*.16,n.pivotGroup.position.y=ha+Math.sin(t*Math.PI)*.34):(n.isFlipping=!1,n.pivotGroup.rotation.x=n.value===1?Math.PI:0,n.pivotGroup.rotation.z=0,n.pivotGroup.position.y=ha)}}update(t){this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const e=.72+.28*Math.sin(this.clockSec*5);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.tiles[s][i];if(n.isPressed&&n.pressedRing.visible&&(n.pressedMat.emissiveIntensity=.65+.5*e),this.solved&&this.animDuration===0){const r=.5+.5*Math.sin(this.clockSec*2.6-(s+i)*.4);n.offFaceMat.emissiveIntensity=.2+.18*r}}this.solved&&this.animDuration===0&&this.solvedRimMat&&(this.solvedRimMat.emissiveIntensity=.45+.25*Math.sin(this.clockSec*2.8))}dispose(){var t,e,s,i,n,r,a,l,c,h,u;pt(this.root),this.root.clear(),(t=this.socketPadGeom)==null||t.dispose(),(e=this.tileCoreGeom)==null||e.dispose(),(s=this.tileFaceGeom)==null||s.dispose(),(i=this.tileInlayGeom)==null||i.dispose(),(n=this.pressedRingGeom)==null||n.dispose(),(r=this.socketMatA)==null||r.dispose(),(a=this.socketMatB)==null||a.dispose(),(l=this.coreRimMat)==null||l.dispose(),(c=this.offInlayMat)==null||c.dispose(),(h=this.onFaceMat)==null||h.dispose(),(u=this.onInlayMat)==null||u.dispose(),this.socketPadGeom=null,this.tileCoreGeom=null,this.tileFaceGeom=null,this.tileInlayGeom=null,this.pressedRingGeom=null,this.socketMatA=null,this.socketMatB=null,this.coreRimMat=null,this.offInlayMat=null,this.onFaceMat=null,this.onInlayMat=null,this.tiles=[],this.solvedRimMesh=null,this.solvedRimMat=null}}Ee("flip",()=>new Lv);const _s=.08,ju=.3,Ps=_s+ju-.045,Nv=.92;function Gh(o){var a,l;const t=o.rows||7,e=o.cols||7,s=o.variant||"custom",i=((a=o.target)==null?void 0:a[0])??0,n=((l=o.target)==null?void 0:l[1])??0,r=(o.grid??[]).map(c=>(c??[]).map(h=>h==="void"?".":"#").join("")).join("/");return`${t}x${e}|${s}|t:${i},${n}|${r}`}function Xi(o,t){return`${o},${t}`}class Uv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"marblesGroup",new tt);_(this,"marbles",[]);_(this,"rimMat",null);_(this,"victoryHalo",null);_(this,"victoryHaloMat",null);_(this,"rows",7);_(this,"cols",7);_(this,"targetRC",[3,3]);_(this,"boardSignature","");_(this,"solved",!1);_(this,"deadlock",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"woodCellGeom",null);_(this,"woodSkirtGeom",null);_(this,"dimpleGeom",null);_(this,"collarGeom",null);_(this,"targetRingGeom",null);_(this,"targetDiscGeom",null);_(this,"rimBarXGeom",null);_(this,"rimBarZGeom",null);_(this,"marbleGeom",null);_(this,"haloGeom",null);_(this,"woodTopMat",null);_(this,"woodSkirtMat",null);_(this,"dimpleMat",null);_(this,"collarMat",null);_(this,"targetBrassMat",null)}init(t,e){const s=e.state,i=Math.max(5,s.rows||5,s.cols||5);xe(t,{backgroundHex:1117193,keyPosition:[i*.95,i*1.48,i*1],shadowExtent:i*.82}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.marblesGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||5,e.cols||5);return{position:[0,s*1.18+.9,s*.88+.6],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.woodCellGeom=J(1.06,.28,1.06,.08,2),this.woodCellGeom.userData.shared=!0,this.woodSkirtGeom=J(1.2,.18,1.2,.1,2),this.woodSkirtGeom.userData.shared=!0,this.dimpleGeom=new re(.32,.21,.055,22),this.dimpleGeom.userData.shared=!0,this.collarGeom=new de(.33,.032,8,24),this.collarGeom.rotateX(Math.PI/2),this.collarGeom.userData.shared=!0,this.targetRingGeom=new de(.39,.042,12,32),this.targetRingGeom.rotateX(Math.PI/2),this.targetRingGeom.userData.shared=!0,this.targetDiscGeom=new re(.16,.16,.012,20),this.targetDiscGeom.userData.shared=!0,this.rimBarXGeom=J(1.14,.1,.09,.025,1),this.rimBarXGeom.userData.shared=!0,this.rimBarZGeom=J(.09,.1,1.14,.025,1),this.rimBarZGeom.userData.shared=!0,this.marbleGeom=new Re(ju,24,18),this.marbleGeom.userData.shared=!0,this.haloGeom=new de(.42,.036,12,32),this.haloGeom.rotateX(Math.PI/2),this.haloGeom.userData.shared=!0,this.woodTopMat=new U({color:4860952,roughness:.48,metalness:.06}),this.woodTopMat.userData.shared=!0,this.woodSkirtMat=new U({color:2758156,roughness:.62,metalness:.08}),this.woodSkirtMat.userData.shared=!0,this.dimpleMat=new U({color:1707270,roughness:.78,metalness:.04}),this.dimpleMat.userData.shared=!0,this.collarMat=new U({color:6043165,roughness:.42,metalness:.08}),this.collarMat.userData.shared=!0,this.targetBrassMat=new U({color:16096779,emissive:7877903,emissiveIntensity:.32,roughness:.2,metalness:.85}),this.targetBrassMat.userData.shared=!0}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){var a,l;pt(this.staticGroup),this.staticGroup.clear(),pt(this.marblesGroup),this.marblesGroup.clear(),this.marbles=[],this.rimMat=null,this.victoryHalo=null,this.victoryHaloMat=null;const e=t.state;this.rows=Math.max(1,e.rows||7),this.cols=Math.max(1,e.cols||7),this.targetRC=[((a=e.target)==null?void 0:a[0])??0,((l=e.target)==null?void 0:l[1])??0],this.boardSignature=Gh(e);const s=e.grid??[],i=(c,h)=>{var u;return c>=0&&c<this.rows&&h>=0&&h<this.cols&&((u=s[c])==null?void 0:u[h])!=="void"};this.rimMat=new U({color:2955277,emissive:0,emissiveIntensity:0,roughness:.42,metalness:.24});for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){if(!i(c,h))continue;const[u,d]=this.gridToWorld(c,h),f=new P(this.woodSkirtGeom,this.woodSkirtMat);f.position.set(u,-.18,d),f.receiveShadow=!0,this.staticGroup.add(f);const g=new P(this.woodCellGeom,this.woodTopMat);g.position.set(u,-.06,d),g.receiveShadow=!0,g.castShadow=!0,this.staticGroup.add(g);const v=new P(this.dimpleGeom,this.dimpleMat);v.position.set(u,_s-.012,d),v.receiveShadow=!0,this.staticGroup.add(v);const m=new P(this.collarGeom,this.collarMat);if(m.position.set(u,_s+.005,d),this.staticGroup.add(m),c===this.targetRC[0]&&h===this.targetRC[1]){const p=new P(this.targetRingGeom,this.targetBrassMat);p.position.set(u,_s+.015,d),this.staticGroup.add(p);const y=new P(this.targetDiscGeom,this.targetBrassMat);y.position.set(u,_s+.018,d),this.staticGroup.add(y)}if(!i(c-1,h)){const p=new P(this.rimBarXGeom,this.rimMat);p.position.set(u,_s-.02,d-.54),this.staticGroup.add(p)}if(!i(c+1,h)){const p=new P(this.rimBarXGeom,this.rimMat);p.position.set(u,_s-.02,d+.54),this.staticGroup.add(p)}if(!i(c,h-1)){const p=new P(this.rimBarZGeom,this.rimMat);p.position.set(u-.54,_s-.02,d),this.staticGroup.add(p)}if(!i(c,h+1)){const p=new P(this.rimBarZGeom,this.rimMat);p.position.set(u+.54,_s-.02,d),this.staticGroup.add(p)}}const[n,r]=this.gridToWorld(this.targetRC[0],this.targetRC[1]);this.victoryHaloMat=new U({color:16638023,emissive:16096779,emissiveIntensity:.95,roughness:.16,metalness:.55}),this.victoryHalo=new P(this.haloGeom,this.victoryHaloMat),this.victoryHalo.position.set(n,Ps+.04,r),this.victoryHalo.visible=!1,this.staticGroup.add(this.victoryHalo)}createMarbleVisual(t,e,s){const[i,n]=this.gridToWorld(t,e),[r,a]=this.gridToWorld(s[0],s[1]),l=s[0]===this.targetRC[0]&&s[1]===this.targetRC[1],c=new ms({color:this.solved&&l?16498468:165063,emissive:this.solved&&l?16096779:this.deadlock?8330525:536393,emissiveIntensity:this.solved&&l?.52:this.deadlock?.24:.12,roughness:.08,metalness:.06,clearcoat:1,clearcoatRoughness:.06}),h=new P(this.marbleGeom,c);return h.position.set(i,Ps,n),h.castShadow=!0,h.receiveShadow=!0,this.marblesGroup.add(h),{mesh:h,mat:c,initX:i,initZ:n,finalRC:s,finalX:r,finalZ:a,jumps:[],captureWindow:null}}applySnapshot(t,e){var d,f,g,v,m,p,y,x,M,A,E;const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved,this.deadlock=!this.solved&&!!i.deadlock;const a=Gh(s)!==this.boardSignature||this.rimMat===null;a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle";this.rimMat&&(this.deadlock?(this.rimMat.color.setHex(8330525),this.rimMat.emissive.setHex(14427686),this.rimMat.emissiveIntensity=.62):this.solved?(this.rimMat.color.setHex(9584654),this.rimMat.emissive.setHex(16096779),this.rimMat.emissiveIntensity=.42):(this.rimMat.color.setHex(2955277),this.rimMat.emissive.setHex(0),this.rimMat.emissiveIntensity=0)),this.victoryHalo&&(this.victoryHalo.visible=!1,this.victoryHalo.scale.set(1,1,1)),pt(this.marblesGroup),this.marblesGroup.clear(),this.marbles=[];const c=s.grid??[],h=!l&&n.type==="jump"&&Array.isArray(n.moves)&&n.moves.length>0?n.moves:[];let u=!1;if(h.length>0){const w=c.map(b=>[...b]);let T=!0;for(let b=h.length-1;b>=0;b--){const S=h[b],D=(d=S==null?void 0:S.from)==null?void 0:d[0],G=(f=S==null?void 0:S.from)==null?void 0:f[1],k=(g=S==null?void 0:S.over)==null?void 0:g[0],O=(v=S==null?void 0:S.over)==null?void 0:v[1],$=(m=S==null?void 0:S.to)==null?void 0:m[0],B=(p=S==null?void 0:S.to)==null?void 0:p[1];if(D===void 0||k===void 0||$===void 0||((y=w[$])==null?void 0:y[B])!=="peg"||((x=w[k])==null?void 0:x[O])!=="empty"||((M=w[D])==null?void 0:M[G])!=="empty"){T=!1;break}w[$][B]="empty",w[k][O]="peg",w[D][G]="peg"}if(T){u=!0;const b=new Map;for(let D=0;D<this.rows;D++)for(let G=0;G<this.cols;G++)if(((A=w[D])==null?void 0:A[G])==="peg"){const k=this.createMarbleVisual(D,G,[D,G]);b.set(Xi(D,G),k),this.marbles.push(k)}const S=h.length;for(let D=0;D<S;D++){const G=h[D],k=D/S,O=(D+1)/S,$=Xi(G.from[0],G.from[1]),B=Xi(G.over[0],G.over[1]),V=Xi(G.to[0],G.to[1]),F=b.get($);if(F){const[et,mt]=this.gridToWorld(G.from[0],G.from[1]),[vt,Gt]=this.gridToWorld(G.to[0],G.to[1]);F.jumps.push({t0:k,t1:O,fromX:et,fromZ:mt,toX:vt,toZ:Gt}),F.finalRC=[G.to[0],G.to[1]],F.finalX=vt,F.finalZ=Gt;const j=G.to[0]===this.targetRC[0]&&G.to[1]===this.targetRC[1];this.solved&&j&&(F.mat.color.setHex(16498468),F.mat.emissive.setHex(16096779),F.mat.emissiveIntensity=.52),b.delete($),b.set(V,F)}const q=b.get(B);q&&(q.captureWindow={t0:k,t1:O},b.delete(B))}}}if(!u){const w=h.length>0?h[h.length-1]:null,T=w?Xi(w.to[0],w.to[1]):null;for(let b=0;b<this.rows;b++)for(let S=0;S<this.cols;S++){if(((E=c[b])==null?void 0:E[S])!=="peg")continue;const D=Xi(b,S);if(w&&D===T){const G=this.createMarbleVisual(w.from[0],w.from[1],[b,S]),[k,O]=this.gridToWorld(w.from[0],w.from[1]),[$,B]=this.gridToWorld(b,S);G.jumps.push({t0:0,t1:1,fromX:k,fromZ:O,toX:$,toZ:B}),this.marbles.push(G)}else this.marbles.push(this.createMarbleVisual(b,S,[b,S]))}if(w){const b=this.createMarbleVisual(w.over[0],w.over[1],[w.over[0],w.over[1]]);b.captureWindow={t0:0,t1:1},this.marbles.push(b)}}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.animDuration===0?this.syncAnimation(1):this.syncAnimation(0)}syncAnimation(t){for(const e of this.marbles){if(e.captureWindow){const{t0:s,t1:i}=e.captureWindow;if(t<s)e.mesh.visible=!0,e.mesh.scale.set(1,1,1),e.mesh.position.set(e.initX,Ps,e.initZ),e.mat.transparent=!1,e.mat.opacity=1;else if(t>=i)e.mesh.visible=!1,e.mesh.scale.set(1,1,1),e.mat.transparent=!1,e.mat.opacity=1;else{const n=(t-s)/Math.max(1e-6,i-s),r=Me(Ie((n-.15)/.78,0,1)),a=Ft(1,.05,r);e.mesh.visible=!0,e.mesh.scale.set(a,a,a),e.mesh.position.set(e.initX,Ft(Ps,_s-.04,r),e.initZ),e.mat.transparent=!0,e.mat.opacity=Ft(1,0,r)}continue}if(e.mesh.visible=!0,e.mesh.scale.set(1,1,1),e.mat.transparent=!1,e.mat.opacity=1,e.jumps.length===0||t>=1)e.mesh.position.set(e.finalX,Ps,e.finalZ);else{let s=!1;for(let i=0;i<e.jumps.length;i++){const n=e.jumps[i];if(t<n.t0){e.mesh.position.set(n.fromX,Ps,n.fromZ),s=!0;break}if(t>=n.t0&&t<n.t1){const r=(t-n.t0)/Math.max(1e-6,n.t1-n.t0),a=Kn(r),l=Ft(n.fromX,n.toX,a),c=Ft(n.fromZ,n.toZ,a),h=Ps+4*Nv*r*(1-r);e.mesh.position.set(l,h,c),s=!0;break}}s||e.mesh.position.set(e.finalX,Ps,e.finalZ)}}this.victoryHalo&&(this.victoryHalo.visible=this.solved&&t>=1,this.victoryHalo.visible||this.victoryHalo.scale.set(1,1,1))}update(t){if(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.deadlock&&this.rimMat){const e=.5+.5*Math.sin(this.clockSec*4.2);this.rimMat.emissiveIntensity=.42+.42*e}if(this.solved&&this.animDuration===0&&this.victoryHalo&&this.victoryHaloMat){this.victoryHalo.visible=!0;const e=.5+.5*Math.sin(this.clockSec*3.4),s=.96+.08*e;this.victoryHalo.scale.set(s,1,s),this.victoryHalo.position.y=Ps+.03+.04*e,this.victoryHaloMat.emissiveIntensity=.72+.45*e}}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,f,g,v;pt(this.root),this.root.clear(),(t=this.woodCellGeom)==null||t.dispose(),(e=this.woodSkirtGeom)==null||e.dispose(),(s=this.dimpleGeom)==null||s.dispose(),(i=this.collarGeom)==null||i.dispose(),(n=this.targetRingGeom)==null||n.dispose(),(r=this.targetDiscGeom)==null||r.dispose(),(a=this.rimBarXGeom)==null||a.dispose(),(l=this.rimBarZGeom)==null||l.dispose(),(c=this.marbleGeom)==null||c.dispose(),(h=this.haloGeom)==null||h.dispose(),(u=this.woodTopMat)==null||u.dispose(),(d=this.woodSkirtMat)==null||d.dispose(),(f=this.dimpleMat)==null||f.dispose(),(g=this.collarMat)==null||g.dispose(),(v=this.targetBrassMat)==null||v.dispose(),this.woodCellGeom=null,this.woodSkirtGeom=null,this.dimpleGeom=null,this.collarGeom=null,this.targetRingGeom=null,this.targetDiscGeom=null,this.rimBarXGeom=null,this.rimBarZGeom=null,this.marbleGeom=null,this.haloGeom=null,this.woodTopMat=null,this.woodSkirtMat=null,this.dimpleMat=null,this.collarMat=null,this.targetBrassMat=null,this.marbles=[],this.rimMat=null,this.victoryHalo=null,this.victoryHaloMat=null}}Ee("pegs",()=>new Uv);const An=1.02,Ws=0,Ih=.22,Yi=.24,Nn=.04,dl=.14,qi=Nn+dl*.5;function ko(o,t){return`${o},${t}`}function da(o,t,e){return`${o}:${t},${e}`}function Un(o){return!o||typeof o.state!="object"||o.state===null?{}:o.state}function Lh(o){const t=Un(o),e=typeof t.rows=="number"&&t.rows>0?t.rows:0,s=typeof t.cols=="number"&&t.cols>0?t.cols:0,n=(Array.isArray(t.cells)?t.cells:[]).map(r=>Array.isArray(r)?r.map(a=>{if(a==null)return"w";const l=typeof a.down=="number"?String(a.down):"",c=typeof a.across=="number"?String(a.across):"";return!l&&!c?"x":`${l}\\${c}`}).join(","):"").join(";");return`${e}x${s}|${n}`}class kv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"cluesGroup",new tt);_(this,"cellsGroup",new tt);_(this,"clueVisuals",[]);_(this,"whiteVisuals",[]);_(this,"whiteByCoord",new Map);_(this,"rows",5);_(this,"cols",5);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"wallGeom",null);_(this,"clueBodyGeom",null);_(this,"clueFaceGeom",null);_(this,"clueGrooveGeom",null);_(this,"trimHGeom",null);_(this,"trimVGeom",null);_(this,"wellGeom",null);_(this,"capGeom",null);_(this,"digitPlaneGeom",null);_(this,"conflictRingGeom",null);_(this,"wallMat",null);_(this,"clueBodyMat",null);_(this,"grooveMat",null);_(this,"wellMat",null);_(this,"trimNormMat",null);_(this,"trimSatMat",null);_(this,"trimConfMat",null);_(this,"clueMaterials",new Map);_(this,"digitMaterials",new Map);_(this,"colorCapNorm",new Dt(16710903));_(this,"colorCapSolvedA",new Dt(15531509));_(this,"colorCapSolvedB",new Dt(13761253));_(this,"colorCapConflict",new Dt(16704226));_(this,"colorEmissiveSolvedA",new Dt(1096065));_(this,"colorEmissiveSolvedB",new Dt(16096779));_(this,"tmpColor",new Dt)}init(t,e){const s=Un(e),i=this.computeVisualSpan(s);xe(t,{backgroundHex:725536,keyPosition:[i*.85,i*1.45,i*.92],shadowExtent:i*.75}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.cluesGroup),this.root.add(this.cellsGroup),this.initSharedAssets(),this.rebuildBoard(e),this.applySnapshot(e,0)}computeVisualSpan(t){const e=typeof t.rows=="number"&&t.rows>0?t.rows:5,s=typeof t.cols=="number"&&t.cols>0?t.cols:5;return Math.max(6.2,Math.max(e,s)*An+1.4)}getCameraPreset(t){const e=Un(t),s=this.computeVisualSpan(e);return{position:[0,s*1.16+.65,s*.68+.45],target:[0,0,0],fov:40,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.wallGeom=J(.94,Ih,.94,.055,2),this.wallGeom.userData.shared=!0,this.clueBodyGeom=J(.94,Yi,.94,.055,2),this.clueBodyGeom.userData.shared=!0,this.clueFaceGeom=new he(.84,.84),this.clueFaceGeom.rotateX(-Math.PI/2),this.clueFaceGeom.userData.shared=!0,this.clueGrooveGeom=new jt(1.06,.014,.028),this.clueGrooveGeom.rotateY(-Math.PI/4),this.clueGrooveGeom.userData.shared=!0,this.trimHGeom=J(.76,.042,.072,.015,1),this.trimHGeom.userData.shared=!0,this.trimVGeom=J(.072,.042,.76,.015,1),this.trimVGeom.userData.shared=!0,this.wellGeom=J(.92,.07,.92,.03,1),this.wellGeom.userData.shared=!0,this.capGeom=J(.82,dl,.82,.055,2),this.capGeom.userData.shared=!0,this.digitPlaneGeom=new he(.68,.68),this.digitPlaneGeom.rotateX(-Math.PI/2),this.digitPlaneGeom.userData.shared=!0,this.conflictRingGeom=new jn(.41,.48,4),this.conflictRingGeom.rotateZ(Math.PI/4),this.conflictRingGeom.rotateX(-Math.PI/2),this.conflictRingGeom.userData.shared=!0,this.wallMat=new U({color:1712946,roughness:.56,metalness:.24}),this.wallMat.userData.shared=!0,this.clueBodyMat=new U({color:2372167,roughness:.46,metalness:.22}),this.clueBodyMat.userData.shared=!0,this.grooveMat=new U({color:725536,roughness:.78,metalness:.12}),this.grooveMat.userData.shared=!0,this.wellMat=new U({color:15328213,roughness:.62,metalness:.02}),this.wellMat.userData.shared=!0,this.trimNormMat=new U({color:3359061,roughness:.52,metalness:.25}),this.trimNormMat.userData.shared=!0,this.trimSatMat=new U({color:1096065,emissive:1096065,emissiveIntensity:.72,roughness:.28,metalness:.12}),this.trimSatMat.userData.shared=!0,this.trimConfMat=new U({color:15680580,emissive:14427686,emissiveIntensity:.65,roughness:.3,metalness:.12}),this.trimConfMat.userData.shared=!0,this.buildDigitMaterials()}buildDigitMaterials(){const t={norm:{fg:"#1e293b",glow:"rgba(15, 23, 42, 0.08)",emissive:0},conflict:{fg:"#991b1b",glow:"rgba(220, 38, 38, 0.32)",emissive:14427686},solved:{fg:"#065f46",glow:"rgba(16, 185, 129, 0.28)",emissive:1096065}};for(let e=1;e<=9;e++)for(const s of["norm","conflict","solved"]){const i=t[s],n=_e(192,192,(a,l,c)=>{a.fillStyle=i.fg,a.font="800 124px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.shadowColor=i.glow,a.shadowBlur=8,a.fillText(String(e),l/2,c/2+5)}),r=new U({map:n,transparent:!0,roughness:.28,metalness:.05,depthWrite:!1,emissive:i.emissive,emissiveMap:s==="norm"?null:n,emissiveIntensity:s==="norm"?0:.28});r.userData.shared=!0,this.digitMaterials.set(`${s}:${e}`,r)}}getClueFaceMaterial(t,e,s,i,n,r){const c=`${t??"-"}|${e??"-"}|${n?"c":s?"s":"n"}|${r?"c":i?"s":"n"}`,h=this.clueMaterials.get(c);if(h)return h;const u=_e(256,256,(f,g,v)=>{f.beginPath(),f.moveTo(0,0),f.lineTo(0,v),f.lineTo(g,v),f.closePath(),f.fillStyle=t===null?"#162030":n?"#4c1d24":s?"#0f3d33":"#1d293b",f.fill(),f.beginPath(),f.moveTo(0,0),f.lineTo(g,0),f.lineTo(g,v),f.closePath(),f.fillStyle=e===null?"#1a2436":r?"#55212a":i?"#13473b":"#273549",f.fill(),f.strokeStyle="#475569",f.lineWidth=6,f.beginPath(),f.moveTo(4,4),f.lineTo(g-4,v-4),f.stroke(),f.strokeStyle="rgba(148, 163, 184, 0.24)",f.lineWidth=5,f.strokeRect(3,3,g-6,v-6),f.textAlign="center",f.textBaseline="middle",t!==null&&(f.fillStyle=n?"#fca5a5":s?"#6ee7b7":"#f1f5f9",f.font=t>=10?"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 78px ui-sans-serif, system-ui, -apple-system, sans-serif",f.fillText(String(t),g*.29,v*.74)),e!==null&&(f.fillStyle=r?"#fca5a5":i?"#6ee7b7":"#f1f5f9",f.font=e>=10?"800 72px ui-sans-serif, system-ui, -apple-system, sans-serif":"800 78px ui-sans-serif, system-ui, -apple-system, sans-serif",f.fillText(String(e),g*.71,v*.29))}),d=new U({map:u,roughness:.36,metalness:.14,emissive:s||i?366185:0,emissiveIntensity:s&&i?.14:s||i?.08:0});return d.userData.shared=!0,this.clueMaterials.set(c,d),d}cellWorldXZ(t,e){const s=(e-(this.cols-1)*.5)*An,i=(t-(this.rows-1)*.5)*An;return[s,i]}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.cluesGroup),this.cluesGroup.clear(),pt(this.cellsGroup),this.cellsGroup.clear(),this.clueVisuals=[],this.whiteVisuals=[],this.whiteByCoord.clear();const e=Un(t);this.rows=typeof e.rows=="number"&&e.rows>0?e.rows:5,this.cols=typeof e.cols=="number"&&e.cols>0?e.cols:5,this.boardSignature=Lh(t);const s=this.cols*An,i=this.rows*An,n=new P(J(s+.86,.38,i+.86,.16,2),new U({color:988970,roughness:.74,metalness:.24}));n.position.set(0,Ws-.19,0),n.receiveShadow=!0,this.staticGroup.add(n);const r=new P(J(s+.34,.1,i+.34,.06,1),new U({color:1976635,roughness:.58,metalness:.28}));r.position.set(0,Ws-.02,0),r.receiveShadow=!0,this.staticGroup.add(r);const a=Array.isArray(e.cells)?e.cells:[];for(let l=0;l<this.rows;l++){const c=Array.isArray(a[l])?a[l]:[];for(let h=0;h<this.cols;h++){const u=c[h]??null,[d,f]=this.cellWorldXZ(l,h);if(u===null){const E=new P(this.wellGeom,this.wellMat);E.position.set(d,Nn-.035,f),E.receiveShadow=!0,this.staticGroup.add(E);const w=new tt;w.position.set(d,qi,f),w.visible=!1;const T=new U({color:this.colorCapNorm.getHex(),roughness:.32,metalness:.04}),b=new P(this.capGeom,T);b.castShadow=!0,b.receiveShadow=!0,w.add(b);const S=this.digitMaterials.get("norm:1"),D=new P(this.digitPlaneGeom,S);D.position.y=dl*.5+.004,w.add(D),this.cellsGroup.add(w);const G=new U({color:15680580,emissive:14427686,emissiveIntensity:.95,roughness:.25,transparent:!0,opacity:.92,side:rs}),k=new P(this.conflictRingGeom,G);k.position.set(d,Nn+.012,f),k.visible=!1,this.cellsGroup.add(k);const O={r:l,c:h,value:0,inConflict:!1,capGroup:w,capMesh:b,capMat:T,digitMesh:D,conflictRing:k,conflictMat:G,animKind:"none"};this.whiteVisuals.push(O),this.whiteByCoord.set(ko(l,h),O);continue}const g=typeof u.down=="number"?u.down:null,v=typeof u.across=="number"?u.across:null;if(g===null&&v===null){const E=new P(this.wallGeom,this.wallMat);E.position.set(d,Ws+Ih*.5,f),E.castShadow=!0,E.receiveShadow=!0,this.staticGroup.add(E);continue}const m=new P(this.clueBodyGeom,this.clueBodyMat);m.position.set(d,Ws+Yi*.5,f),m.castShadow=!0,m.receiveShadow=!0,this.cluesGroup.add(m);const p=this.getClueFaceMaterial(g,v,!1,!1,!1,!1),y=new P(this.clueFaceGeom,p);y.position.set(d,Ws+Yi+.003,f),this.cluesGroup.add(y);const x=new P(this.clueGrooveGeom,this.grooveMat);x.position.set(d,Ws+Yi+.002,f),this.cluesGroup.add(x);let M=null;v!==null&&(M=new P(this.trimVGeom,this.trimNormMat),M.position.set(d+.445,Ws+Yi-.015,f),this.cluesGroup.add(M));let A=null;g!==null&&(A=new P(this.trimHGeom,this.trimNormMat),A.position.set(d,Ws+Yi-.015,f+.445),this.cluesGroup.add(A)),this.clueVisuals.push({r:l,c:h,down:g,across:v,faceMesh:y,acrossTrim:M,downTrim:A,downSat:!1,acrossSat:!1,downConf:!1,acrossConf:!1})}}}applySnapshot(t,e){var f;const s=Un(t),i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved;const a=Lh(t)!==this.boardSignature||this.wallGeom===null;this.wallGeom===null&&this.initSharedAssets(),a&&this.rebuildBoard(t);const l=a||e<=0||n.type==="idle",c=new Map;if(Array.isArray(s.satisfied_runs))for(const g of s.satisfied_runs)g&&typeof g.r=="number"&&typeof g.c=="number"&&c.set(da(g.dir,g.r,g.c),g);for(const g of this.clueVisuals){const v=g.down!==null?c.get(da("down",g.r,g.c)):void 0,m=g.across!==null?c.get(da("across",g.r,g.c)):void 0,p=!!(v!=null&&v.satisfied),y=!!(m!=null&&m.satisfied),x=!!(v!=null&&v.conflict),M=!!(m!=null&&m.conflict);(a||p!==g.downSat||y!==g.acrossSat||x!==g.downConf||M!==g.acrossConf)&&(g.downSat=p,g.acrossSat=y,g.downConf=x,g.acrossConf=M,g.faceMesh.material=this.getClueFaceMaterial(g.down,g.across,p,y,x,M)),g.acrossTrim&&(g.acrossTrim.material=M?this.trimConfMat:y?this.trimSatMat:this.trimNormMat),g.downTrim&&(g.downTrim.material=x?this.trimConfMat:p?this.trimSatMat:this.trimNormMat)}const h=new Set;if(Array.isArray(s.conflicts))for(const g of s.conflicts)Array.isArray(g)&&g.length>=2&&h.add(ko(g[0],g[1]));const u=new Map;if(!l&&(n.type==="set_cells"||n.type==="clear_board"||n.type==="solved")&&Array.isArray(n.cells))for(const g of n.cells)g&&typeof g.r=="number"&&typeof g.c=="number"&&u.set(ko(g.r,g.c),g);const d=Array.isArray(s.grid)?s.grid:[];for(const g of this.whiteVisuals){const v=(f=d[g.r])==null?void 0:f[g.c],m=typeof v=="number"&&v>=1&&v<=9?v:0,p=ko(g.r,g.c),y=u.get(p),x=typeof(y==null?void 0:y.prev)=="number"?y.prev:g.value,M=m!==g.value,A=!this.solved&&h.has(p);if(g.value=m,g.inConflict=A,!l&&(y!==void 0||M)?m>0&&m!==x?g.animKind="pop":m===0&&x>0?g.animKind="shrink":g.animKind="none":g.animKind="none",m>0){const E=this.solved?"solved":A?"conflict":"norm",w=this.digitMaterials.get(`${E}:${m}`);w&&(g.digitMesh.material=w)}this.solved?(g.capMat.color.copy(this.colorCapSolvedA),g.capMat.emissive.copy(this.colorEmissiveSolvedA),g.capMat.emissiveIntensity=.22):A?(g.capMat.color.copy(this.colorCapConflict),g.capMat.emissive.setHex(14427686),g.capMat.emissiveIntensity=.28):(g.capMat.color.copy(this.colorCapNorm),g.capMat.emissive.setHex(0),g.capMat.emissiveIntensity=0),g.conflictRing.visible=A,g.capGroup.visible=m>0||g.animKind==="shrink"}this.animElapsed=0,this.animDuration=!l&&e>0?Math.max(.06,e/1e3):0,this.syncAnimation(this.animDuration===0?1:0)}syncAnimation(t){const e=Me(t),s=t<1?Math.sin(t*Math.PI)*.08:0;for(const i of this.whiteVisuals)if(i.animKind==="pop"){i.capGroup.visible=!0;const n=Ft(.56,1,e)+s,r=Ft(.12,1,e)+s*.6;i.capGroup.scale.set(n,r,n),i.capGroup.position.y=Ft(Nn+.02,qi,e)+s*.45,t>=1&&(i.animKind="none")}else if(i.animKind==="shrink")if(t>=1)i.capGroup.visible=!1,i.capGroup.scale.set(1,1,1),i.capGroup.position.y=qi,i.animKind="none";else{i.capGroup.visible=!0;const n=Ft(1,.08,e);i.capGroup.scale.set(n,n,n),i.capGroup.position.y=Ft(qi,Nn+.01,e)}else i.capGroup.visible=i.value>0,i.capGroup.scale.set(1,1,1),i.capGroup.position.y=qi}update(t){if(!Number.isFinite(t)||t<0||(this.clockSec+=t,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+t),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0)),this.animDuration>0))return;if(this.solved){for(const s of this.whiteVisuals){if(s.value<=0)continue;const i=.5+.5*Math.sin(this.clockSec*3.1-(s.r+s.c)*.42);this.tmpColor.lerpColors(this.colorCapSolvedA,this.colorCapSolvedB,i),s.capMat.color.copy(this.tmpColor),this.tmpColor.lerpColors(this.colorEmissiveSolvedA,this.colorEmissiveSolvedB,i*.35),s.capMat.emissive.copy(this.tmpColor),s.capMat.emissiveIntensity=.14+.24*i,s.capGroup.position.y=qi+.025*i}return}const e=.5+.5*Math.sin(this.clockSec*5.2);for(const s of this.whiteVisuals)s.inConflict&&(s.conflictMat.emissiveIntensity=.55+.65*e,s.conflictMat.opacity=.68+.28*e,s.value>0&&(s.capMat.emissiveIntensity=.18+.22*e))}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,f,g,v,m,p;pt(this.root),this.staticGroup.clear(),this.cluesGroup.clear(),this.cellsGroup.clear(),this.root.clear(),(t=this.wallGeom)==null||t.dispose(),(e=this.clueBodyGeom)==null||e.dispose(),(s=this.clueFaceGeom)==null||s.dispose(),(i=this.clueGrooveGeom)==null||i.dispose(),(n=this.trimHGeom)==null||n.dispose(),(r=this.trimVGeom)==null||r.dispose(),(a=this.wellGeom)==null||a.dispose(),(l=this.capGeom)==null||l.dispose(),(c=this.digitPlaneGeom)==null||c.dispose(),(h=this.conflictRingGeom)==null||h.dispose(),(u=this.wallMat)==null||u.dispose(),(d=this.clueBodyMat)==null||d.dispose(),(f=this.grooveMat)==null||f.dispose(),(g=this.wellMat)==null||g.dispose(),(v=this.trimNormMat)==null||v.dispose(),(m=this.trimSatMat)==null||m.dispose(),(p=this.trimConfMat)==null||p.dispose(),this.wallGeom=null,this.clueBodyGeom=null,this.clueFaceGeom=null,this.clueGrooveGeom=null,this.trimHGeom=null,this.trimVGeom=null,this.wellGeom=null,this.capGeom=null,this.digitPlaneGeom=null,this.conflictRingGeom=null,this.wallMat=null,this.clueBodyMat=null,this.grooveMat=null,this.wellMat=null,this.trimNormMat=null,this.trimSatMat=null,this.trimConfMat=null,be(this.clueMaterials),be(this.digitMaterials),this.clueVisuals=[],this.whiteVisuals=[],this.whiteByCoord.clear(),this.boardSignature="",this.solved=!1,this.animElapsed=0,this.animDuration=0}}Ee("kakuro",()=>new kv);const _i=.08,Ku=.4,fi=.44,Fv=Ku*fi,ui=_i+Fv-.015,Bv=_i+.022,$s=.44,Rn=.24,pa=6;function Qo(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function Nh(o,t){return typeof o=="number"&&Number.isFinite(o)&&o>=1?Math.floor(o):t}function Uh(o,t){return typeof o=="number"&&Number.isFinite(o)&&o>=0?Math.floor(o):t}function pl(o){return o==="W"?"W":o==="B"?"B":"."}function kh(o,t,e){const s=[],i=Array.isArray(o)?o:[];for(let n=0;n<t;n++){const r=i[n],a=[];if(typeof r=="string")for(let l=0;l<e;l++)a.push(pl(r.charAt(l)));else if(Array.isArray(r))for(let l=0;l<e;l++)a.push(pl(r[l]));else for(let l=0;l<e;l++)a.push(".");s.push(a)}return s}function Ov(o,t,e){if(!Array.isArray(o))return[];const s=[];for(const i of o){if(!Array.isArray(i)||i.length<2)continue;const n=i[0],r=i[1];typeof n=="number"&&typeof r=="number"&&Number.isInteger(n)&&Number.isInteger(r)&&n>=0&&n<t-1&&r>=0&&r<e-1&&s.push([n,r])}return s}function zv(o){if(!Array.isArray(o))return[];const t=[];for(const e of o){if(!Qo(e))continue;const s=e.r,i=e.c,n=e.color,r=e.prev;typeof s=="number"&&typeof i=="number"&&Number.isInteger(s)&&Number.isInteger(i)&&typeof n=="string"&&t.push({r:s,c:i,color:n,prev:typeof r=="string"?r:void 0})}return t}function tr(o){const t=Qo(o.state)?o.state:{},e=Qo(o.meta)?o.meta:{},s=Qo(o.anim_hint)?o.anim_hint:{},i=Nh(t.rows,6),n=Nh(t.cols,6),r=kh(t.givens,i,n),a=kh(t.grid,i,n),l=Ov(t.violations_2x2,i,n),c=Uh(t.white_components,0),h=Uh(t.black_components,0),u=e.solved===!0,d=typeof s.type=="string"?s.type:"idle",f=zv(s.cells);return{rows:i,cols:n,givens:r,grid:a,violations:l,whiteComponents:c,blackComponents:h,solved:u,hintType:d,hintCells:f}}function Fh(o){const t=tr(o),e=t.givens.map(s=>s.join("")).join("/");return`${t.rows}x${t.cols}|g:${e}`}function Hv(o){const t=Ie(o,0,1);return t>=1?1:1-Math.exp(-6.2*t)*Math.cos(t*Math.PI*2.5)}function Bh(o,t){return`${o},${t}`}class Vv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"violationsGroup",new tt);_(this,"stonesGroup",new tt);_(this,"statusGroup",new tt);_(this,"cells",[]);_(this,"violationPool",[]);_(this,"activeViolations",0);_(this,"whitePips",[]);_(this,"blackPips",[]);_(this,"trimMat",null);_(this,"rows",6);_(this,"cols",6);_(this,"boardSignature","");_(this,"solved",!1);_(this,"whiteComponents",0);_(this,"blackComponents",0);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"tileGeom",null);_(this,"seatGeom",null);_(this,"stoneGeom",null);_(this,"collarGeom",null);_(this,"violBarHGeom",null);_(this,"violBarVGeom",null);_(this,"violPadGeom",null);_(this,"pipBezelGeom",null);_(this,"pipBulbGeom",null);_(this,"legendDiscGeom",null);_(this,"woodFrameMat",null);_(this,"woodPlinthMat",null);_(this,"groutMat",null);_(this,"tileMatA",null);_(this,"tileMatB",null);_(this,"seatMat",null);_(this,"whiteStoneMat",null);_(this,"blackStoneMat",null);_(this,"collarMat",null);_(this,"pipBezelMat",null)}init(t,e){const s=tr(e),i=Math.max(6,s.rows,s.cols);xe(t,{backgroundHex:988185,keyPosition:[i*.95,i*1.55,i*1.05],keyIntensity:1.5,shadowExtent:i*.9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.violationsGroup),this.root.add(this.stonesGroup),this.root.add(this.statusGroup),this.initSharedAssets(),this.rebuildBoard(s,Fh(e)),this.applySnapshot(e,0)}getCameraPreset(t){const e=tr(t),s=Math.max(6,e.rows,e.cols);return{position:[0,s*1.2+.9,s*.85+.65],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.46}}initSharedAssets(){this.tileGeom=J(.94,.06,.94,.025,1),this.tileGeom.userData.shared=!0,this.seatGeom=new re(.35,.31,.008,24),this.seatGeom.userData.shared=!0,this.stoneGeom=new Re(Ku,28,18),this.stoneGeom.userData.shared=!0,this.collarGeom=new de(.425,.03,10,32),this.collarGeom.rotateX(Math.PI/2),this.collarGeom.userData.shared=!0,this.violBarHGeom=J(2.04,.045,.085,.016,1),this.violBarHGeom.userData.shared=!0,this.violBarVGeom=J(.085,.045,2.04,.016,1),this.violBarVGeom.userData.shared=!0,this.violPadGeom=new he(1.94,1.94),this.violPadGeom.rotateX(-Math.PI/2),this.violPadGeom.userData.shared=!0,this.pipBezelGeom=new de(.105,.02,8,20),this.pipBezelGeom.rotateX(Math.PI/2),this.pipBezelGeom.userData.shared=!0,this.pipBulbGeom=new Re(.088,14,10),this.pipBulbGeom.userData.shared=!0,this.legendDiscGeom=new re(.135,.145,.04,22),this.legendDiscGeom.userData.shared=!0,this.woodFrameMat=new U({color:9067058,roughness:.44,metalness:.05}),this.woodFrameMat.userData.shared=!0,this.woodPlinthMat=new U({color:5387291,roughness:.58,metalness:.06}),this.woodPlinthMat.userData.shared=!0,this.groutMat=new U({color:4608330,roughness:.88,metalness:.04}),this.groutMat.userData.shared=!0,this.tileMatA=new U({color:8293763,roughness:.82,metalness:.03}),this.tileMatA.userData.shared=!0,this.tileMatB=new U({color:7635833,roughness:.84,metalness:.03}),this.tileMatB.userData.shared=!0,this.seatMat=new U({color:6780268,roughness:.9,metalness:.02}),this.seatMat.userData.shared=!0,this.whiteStoneMat=new ms({color:16183782,roughness:.22,metalness:.02,clearcoat:.38,clearcoatRoughness:.2}),this.whiteStoneMat.userData.shared=!0,this.blackStoneMat=new ms({color:1514274,roughness:.24,metalness:.08,clearcoat:.48,clearcoatRoughness:.16}),this.blackStoneMat.userData.shared=!0,this.collarMat=new U({color:13939306,roughness:.24,metalness:.86,emissive:2891784,emissiveIntensity:.12}),this.collarMat.userData.shared=!0,this.pipBezelMat=new U({color:12163934,roughness:.3,metalness:.78}),this.pipBezelMat.userData.shared=!0}cellWorldXZ(t,e){const s=e-(this.cols-1)*.5,i=t-(this.rows-1)*.5;return[s,i]}clearBoardGroups(){pt(this.staticGroup),this.staticGroup.clear(),pt(this.violationsGroup),this.violationsGroup.clear(),pt(this.stonesGroup),this.stonesGroup.clear(),pt(this.statusGroup),this.statusGroup.clear(),this.cells=[],this.violationPool=[],this.activeViolations=0,this.whitePips=[],this.blackPips=[],this.trimMat=null}rebuildBoard(t,e){this.clearBoardGroups(),this.rows=t.rows,this.cols=t.cols,this.boardSignature=e;const s=this.cols,i=this.rows,n=s+$s*2+.12,r=i+$s*2+.12,a=J(n+.22,.22,r+.22,.08,2),l=new P(a,this.woodPlinthMat??void 0);l.position.set(0,-.15,0),l.receiveShadow=!0,this.staticGroup.add(l);const c=new jt(s+.12,.12,i+.12),h=new P(c,this.groutMat??void 0);h.position.set(0,0,0),h.receiveShadow=!0,this.staticGroup.add(h);const u=J(n,Rn,$s,.055,2),d=(i+.12+$s)*.5,f=new P(u,this.woodFrameMat??void 0);f.position.set(0,.06,-d),f.castShadow=!0,f.receiveShadow=!0,this.staticGroup.add(f);const g=new P(J(n,Rn,$s,.055,2),this.woodFrameMat??void 0);g.position.set(0,.06,d),g.castShadow=!0,g.receiveShadow=!0,this.staticGroup.add(g);const v=i+.14,m=(s+.12+$s)*.5,p=new P(J($s,Rn,v,.055,2),this.woodFrameMat??void 0);p.position.set(-m,.06,0),p.castShadow=!0,p.receiveShadow=!0,this.staticGroup.add(p);const y=new P(J($s,Rn,v,.055,2),this.woodFrameMat??void 0);y.position.set(m,.06,0),y.castShadow=!0,y.receiveShadow=!0,this.staticGroup.add(y),this.trimMat=new U({color:12755298,emissive:1096065,emissiveIntensity:0,roughness:.32,metalness:.72});const x=.035,M=.045,A=_i+.01,E=new P(new jt(s+.12,x,M),this.trimMat);E.position.set(0,A,-(i*.5+.06)),this.staticGroup.add(E);const w=new P(new jt(s+.12,x,M),this.trimMat);w.position.set(0,A,i*.5+.06),this.staticGroup.add(w);const T=new P(new jt(M,x,i+.12),this.trimMat);T.position.set(-(s*.5+.06),A,0),this.staticGroup.add(T);const b=new P(new jt(M,x,i+.12),this.trimMat);b.position.set(s*.5+.06,A,0),this.staticGroup.add(b);for(let S=0;S<this.rows;S++){const D=[];for(let G=0;G<this.cols;G++){const[k,O]=this.cellWorldXZ(S,G),$=(S+G)%2===0?this.tileMatA:this.tileMatB,B=new P(this.tileGeom??void 0,$??void 0);B.position.set(k,_i-.03,O),B.receiveShadow=!0,this.staticGroup.add(B);const V=new P(this.seatGeom??void 0,this.seatMat??void 0);V.position.set(k,_i+.002,O),V.receiveShadow=!0,this.staticGroup.add(V);const F=t.givens[S][G]!==".",q=new P(this.collarGeom??void 0,this.collarMat??void 0);q.position.set(k,Bv,O),q.visible=F,q.receiveShadow=!0,this.stonesGroup.add(q);const et=new P(this.stoneGeom??void 0,this.whiteStoneMat??void 0);et.position.set(k,ui,O),et.scale.set(1,fi,1),et.castShadow=!0,et.receiveShadow=!0,et.visible=!1,this.stonesGroup.add(et),D.push({r:S,c:G,isGiven:F,color:".",stoneMesh:et,collarMesh:q,animKind:"none",clearPrevColor:null})}this.cells.push(D)}this.whitePips=this.buildStatusBank(-m,this.whiteStoneMat,"white-status-bank"),this.blackPips=this.buildStatusBank(m,this.blackStoneMat,"black-status-bank")}buildStatusBank(t,e,s){const i=new tt;i.name=s;const n=.06+Rn*.5+.008,r=Math.min(.42,(this.rows-.8)/(pa+1)),a=-(pa*r)*.5,l=new P(this.legendDiscGeom??void 0,e??void 0);l.position.set(t,n+.015,a-r*.45),i.add(l);const c=[];for(let h=0;h<pa;h++){const u=a+(h+.55)*r,d=new P(this.pipBezelGeom??void 0,this.pipBezelMat??void 0);d.position.set(t,n+.004,u),i.add(d);const f=new U({color:2502186,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.15}),g=new P(this.pipBulbGeom??void 0,f);g.position.set(t,n+.01,u),g.scale.set(1,.55,1),i.add(g),c.push({bulbMat:f,active:!1,mode:"off"})}return this.statusGroup.add(i),c}ensureViolationFrame(t){for(;this.violationPool.length<=t;){const e=new tt,s=new U({color:15680580,emissive:14427686,emissiveIntensity:1.05,roughness:.22,metalness:.12}),i=new wi({color:15680580,transparent:!0,opacity:.22,depthWrite:!1}),n=_i+.025,r=new P(this.violBarHGeom??void 0,s);r.position.set(0,n,-.98),e.add(r);const a=new P(this.violBarHGeom??void 0,s);a.position.set(0,n,.98),e.add(a);const l=new P(this.violBarVGeom??void 0,s);l.position.set(-.98,n,0),e.add(l);const c=new P(this.violBarVGeom??void 0,s);c.position.set(.98,n,0),e.add(c);const h=new P(this.violPadGeom??void 0,i);h.position.set(0,_i+.008,0),e.add(h),e.visible=!1,this.violationsGroup.add(e),this.violationPool.push({group:e,barMat:s,padMat:i})}return this.violationPool[t]}syncViolations(t){this.activeViolations=t.length;for(let e=0;e<t.length;e++){const[s,i]=t[e],n=this.ensureViolationFrame(e),[r,a]=this.cellWorldXZ(s,i);n.group.position.set(r+.5,0,a+.5),n.group.visible=!0,n.barMat.emissiveIntensity=1.05,n.padMat.opacity=.22}for(let e=t.length;e<this.violationPool.length;e++)this.violationPool[e].group.visible=!1}syncStatusPips(t,e,s){const i=e>1?Math.min(e,t.length):0;for(let n=0;n<t.length;n++){const r=t[n];s&&n===0?(r.active=!0,r.mode="solved",r.bulbMat.color.setHex(7268279),r.bulbMat.emissive.setHex(1096065),r.bulbMat.emissiveIntensity=.95):e===1&&n===0?(r.active=!0,r.mode="ok",r.bulbMat.color.setHex(3462041),r.bulbMat.emissive.setHex(366185),r.bulbMat.emissiveIntensity=.55):e>1&&n<i?(r.active=!0,r.mode="warn",r.bulbMat.color.setHex(16486972),r.bulbMat.emissive.setHex(15680580),r.bulbMat.emissiveIntensity=.9):(r.active=!1,r.mode="off",r.bulbMat.color.setHex(2502186),r.bulbMat.emissive.setHex(0),r.bulbMat.emissiveIntensity=0)}}materialForColor(t){return(t==="W"?this.whiteStoneMat:this.blackStoneMat)??void 0}applySnapshot(t,e){const s=tr(t),i=Fh(t);i!==this.boardSignature&&this.rebuildBoard(s,i),this.solved=s.solved,this.whiteComponents=s.whiteComponents,this.blackComponents=s.blackComponents;const n=new Map;for(const l of s.hintCells)n.set(Bh(l.r,l.c),l);const r=e>0&&(s.hintType==="set_cells"||s.hintType==="clear_board"||s.hintType==="solved");let a=!1;for(let l=0;l<this.rows;l++)for(let c=0;c<this.cols;c++){const h=this.cells[l][c],u=h.color,d=s.grid[l][c],f=n.get(Bh(l,c)),g=f!=null&&f.prev?pl(f.prev):u;h.isGiven=s.givens[l][c]!==".",h.collarMesh.visible=h.isGiven,h.color=d,h.animKind="none",h.clearPrevColor=null,r&&(f!==void 0||u!==d)&&(d!=="."&&g==="."?(h.animKind="pop_in",a=!0):d!=="."&&g!=="."&&g!==d?(h.animKind="recolor",a=!0):d==="."&&g!=="."&&(h.animKind="clear_out",h.clearPrevColor=g,a=!0)),this.snapCellVisual(h)}this.syncViolations(s.violations),this.syncStatusPips(this.whitePips,this.whiteComponents,this.solved),this.syncStatusPips(this.blackPips,this.blackComponents,this.solved),this.trimMat&&(this.solved?(this.trimMat.color.setHex(7268279),this.trimMat.emissive.setHex(1096065),this.trimMat.emissiveIntensity=.55):(this.trimMat.color.setHex(12755298),this.trimMat.emissive.setHex(1096065),this.trimMat.emissiveIntensity=0)),r&&a?(this.animElapsed=0,this.animDuration=Math.max(.08,e/1e3),this.syncAnimation(0)):(this.animElapsed=0,this.animDuration=0)}snapCellVisual(t){const[e,s]=this.cellWorldXZ(t.r,t.c);if(t.stoneMesh.position.set(e,ui,s),t.stoneMesh.scale.set(1,fi,1),t.color==="W"||t.color==="B"){const i=this.materialForColor(t.color);i&&(t.stoneMesh.material=i),t.stoneMesh.visible=!0}else t.stoneMesh.visible=!1}syncAnimation(t){const e=Ie(t,0,1);for(let s=0;s<this.rows;s++)for(let i=0;i<this.cols;i++){const n=this.cells[s][i];if(n.animKind==="none")continue;const[r,a]=this.cellWorldXZ(s,i);if(n.animKind==="pop_in"&&(n.color==="W"||n.color==="B")){const l=Math.max(.02,Hv(e)),c=(1-Me(e))*.24,h=this.materialForColor(n.color);h&&(n.stoneMesh.material=h),n.stoneMesh.visible=!0,n.stoneMesh.scale.set(l,fi*l,l),n.stoneMesh.position.set(r,ui+c,a)}else if(n.animKind==="recolor"&&(n.color==="W"||n.color==="B")){const l=1+.16*Math.sin(e*Math.PI),c=.2*Math.sin(e*Math.PI),h=this.materialForColor(n.color);h&&(n.stoneMesh.material=h),n.stoneMesh.visible=!0,n.stoneMesh.scale.set(l,fi*l,l),n.stoneMesh.position.set(r,ui+c,a)}else if(n.animKind==="clear_out"){const l=1-Me(e);if(l<=.02||n.clearPrevColor===null)n.stoneMesh.visible=!1,n.stoneMesh.scale.set(1,fi,1),n.stoneMesh.position.set(r,ui,a);else{const c=this.materialForColor(n.clearPrevColor);c&&(n.stoneMesh.material=c),n.stoneMesh.visible=!0,n.stoneMesh.scale.set(l,fi*l,l),n.stoneMesh.position.set(r,ui+(1-l)*.1,a)}}}}update(t){const e=Number.isFinite(t)&&t>0?t:0;if(this.clockSec+=e,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+e),this.syncAnimation(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration)){this.animDuration=0;for(let i=0;i<this.rows;i++)for(let n=0;n<this.cols;n++){const r=this.cells[i][n];r.animKind="none",r.clearPrevColor=null,this.snapCellVisual(r)}}if(this.activeViolations>0){const i=.5+.5*Math.sin(this.clockSec*5.4);for(let n=0;n<this.activeViolations;n++){const r=this.violationPool[n];r.barMat.emissiveIntensity=.7+.7*i,r.padMat.opacity=.14+.16*i}}const s=.5+.5*Math.sin(this.clockSec*4.4);for(const i of[this.whitePips,this.blackPips])for(const n of i)n.mode==="warn"?n.bulbMat.emissiveIntensity=.55+.65*s:n.mode==="solved"&&(n.bulbMat.emissiveIntensity=.75+.35*Math.sin(this.clockSec*2.6));if(this.solved&&this.animDuration===0){this.trimMat&&(this.trimMat.emissiveIntensity=.45+.3*Math.sin(this.clockSec*2.6));for(let i=0;i<this.rows;i++)for(let n=0;n<this.cols;n++){const r=this.cells[i][n];if(!r.stoneMesh.visible)continue;const a=.5+.5*Math.sin(this.clockSec*2.4-(i+n)*.42);r.stoneMesh.position.y=ui+a*.032}}}dispose(){var t,e,s,i,n,r,a,l,c,h,u,d,f,g,v,m,p,y,x,M;this.clearBoardGroups(),this.root.clear(),(t=this.tileGeom)==null||t.dispose(),(e=this.seatGeom)==null||e.dispose(),(s=this.stoneGeom)==null||s.dispose(),(i=this.collarGeom)==null||i.dispose(),(n=this.violBarHGeom)==null||n.dispose(),(r=this.violBarVGeom)==null||r.dispose(),(a=this.violPadGeom)==null||a.dispose(),(l=this.pipBezelGeom)==null||l.dispose(),(c=this.pipBulbGeom)==null||c.dispose(),(h=this.legendDiscGeom)==null||h.dispose(),(u=this.woodFrameMat)==null||u.dispose(),(d=this.woodPlinthMat)==null||d.dispose(),(f=this.groutMat)==null||f.dispose(),(g=this.tileMatA)==null||g.dispose(),(v=this.tileMatB)==null||v.dispose(),(m=this.seatMat)==null||m.dispose(),(p=this.whiteStoneMat)==null||p.dispose(),(y=this.blackStoneMat)==null||y.dispose(),(x=this.collarMat)==null||x.dispose(),(M=this.pipBezelMat)==null||M.dispose(),this.tileGeom=null,this.seatGeom=null,this.stoneGeom=null,this.collarGeom=null,this.violBarHGeom=null,this.violBarVGeom=null,this.violPadGeom=null,this.pipBezelGeom=null,this.pipBulbGeom=null,this.legendDiscGeom=null,this.woodFrameMat=null,this.woodPlinthMat=null,this.groutMat=null,this.tileMatA=null,this.tileMatB=null,this.seatMat=null,this.whiteStoneMat=null,this.blackStoneMat=null,this.collarMat=null,this.pipBezelMat=null,this.boardSignature="",this.solved=!1,this.animElapsed=0,this.animDuration=0}}Ee("yinyang",()=>new Vv);const Ds=1,Cn=.08,fa=.175,Pn=.2,Dn=-.14;function di(o,t,e){return`${o},${t},${e}`}function Oh(o){switch(o){case"N":return[0,0,-1];case"E":return[1,0,0];case"S":return[0,0,1];case"W":return[-1,0,0];case"T":return[0,1,0];case"B":return[0,-1,0];default:return[0,0,0]}}function zh(o){switch(o){case"E":return 0;case"S":return-Math.PI*.5;case"W":return Math.PI;case"N":return Math.PI*.5;default:return 0}}function ma(o,t){const e=Number.isFinite(t)?(Math.round(t/90)*90%360+360)%360:0;return o==="cross"||o==="spacer"?0:o==="straight"?e%180:e}function Hh(o){const t=o.state??{},e=Math.max(1,Number(t.rows)||4),s=Math.max(1,Number(t.cols)||4),i=Math.max(1,Number(t.layers)||3),n=Math.max(1,Number(t.max_momentum)||3),r=t.start?`${t.start.r},${t.start.c},${t.start.z},${t.start.exit_face}`:"none",a=t.goal?`${t.goal.r},${t.goal.c},${t.goal.z},${t.goal.entry_face}`:"none",l=(Array.isArray(t.obstacles)?t.obstacles:[]).map(h=>`${h.r},${h.c},${h.z}`).sort().join(";"),c=(Array.isArray(t.checkpoints)?t.checkpoints:[]).map(h=>`${h.r},${h.c},${h.z}`).sort().join(";");return`${e}x${s}x${i}|m:${n}|s:${r}|g:${a}|o:${l}|cp:${c}`}class Wv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"blocksGroup",new tt);_(this,"checkpointsGroup",new tt);_(this,"trailGroup",new tt);_(this,"blockVisuals",new Map);_(this,"checkpointVisuals",[]);_(this,"labelMaterials",new Map);_(this,"sphereMesh",null);_(this,"sphereMat",null);_(this,"statusRingMesh",null);_(this,"statusRingMat",null);_(this,"goalGlowMat",null);_(this,"padGeom",null);_(this,"labelPlaneGeom",null);_(this,"obstacleGeom",null);_(this,"obstacleBandGeom",null);_(this,"fixedBodyGeom",null);_(this,"spacerGeom",null);_(this,"spacerBandGeom",null);_(this,"straightBaseGeom",null);_(this,"straightWallGeom",null);_(this,"straightGrooveGeom",null);_(this,"straightRailGeom",null);_(this,"turnBaseGeom",null);_(this,"turnArcGeom",null);_(this,"turnOuterXGeom",null);_(this,"turnOuterZGeom",null);_(this,"turnInnerPostGeom",null);_(this,"shellGlassGeom",null);_(this,"dropShaftGeom",null);_(this,"dropFunnelGeom",null);_(this,"dropIntakeGeom",null);_(this,"chevronGeom",null);_(this,"rampChuteGeom",null);_(this,"rampFunnelGeom",null);_(this,"crossUpperTroughGeom",null);_(this,"crossUpperRailGeom",null);_(this,"crossTunnelGeom",null);_(this,"crossCollarGeom",null);_(this,"checkpointRingGeom",null);_(this,"padMatA",null);_(this,"padMatB",null);_(this,"obstacleMat",null);_(this,"obstacleBandMat",null);_(this,"startMat",null);_(this,"startAccentMat",null);_(this,"goalMat",null);_(this,"portDarkMat",null);_(this,"woodMat",null);_(this,"woodTranslucentMat",null);_(this,"crossWoodMat",null);_(this,"spacerMat",null);_(this,"spacerBandMat",null);_(this,"grooveMat",null);_(this,"brassMat",null);_(this,"shaftMat",null);_(this,"dropAccentMat",null);_(this,"rampChuteMat",null);_(this,"rampAccentMat",null);_(this,"crossTunnelMat",null);_(this,"crossCollarMat",null);_(this,"ghostPostMat",null);_(this,"rows",4);_(this,"cols",4);_(this,"layers",3);_(this,"signature","");_(this,"solved",!1);_(this,"lastSimFailed",!1);_(this,"clockSec",0);_(this,"popElapsed",0);_(this,"popDuration",0);_(this,"hasBall",!1);_(this,"ballWaypoints",[]);_(this,"ballCumLengths",[]);_(this,"ballTotalLen",0);_(this,"ballAnimElapsed",0);_(this,"ballAnimDuration",0);_(this,"currentBallWorld",new N);_(this,"lastTrailKey","");_(this,"tmpVec",new N);_(this,"goldColor",new Dt(16498468));_(this,"hitColor",new Dt(3462041));_(this,"failColor",new Dt(15680580));_(this,"solveColor",new Dt(1096065))}init(t,e){const s=e.state??{},i=this.computeSpan(s),n=Math.max(2,Number(s.layers)||3);xe(t,{backgroundHex:791330,fogHex:791330,fogNear:i*3.4,fogFar:i*8.5,keyPosition:[i*1.15,n*1.6+i*1.4,i*1.25],keyIntensity:1.5,shadowExtent:Math.max(8,i+n*.8)}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.blocksGroup),this.root.add(this.checkpointsGroup),this.root.add(this.trailGroup),this.initSharedAssets(),this.initBallAndRing(),this.rebuildStaticBoard(e),this.applySnapshot(e,0)}computeSpan(t){const e=Math.max(2,Number(t.rows)||4),s=Math.max(2,Number(t.cols)||4),i=Math.max(1,Number(t.layers)||3);return Math.max(5.5,e+1.5,s+1.5,i*1.45+1.5)}getCameraPreset(t){const e=t.state??{},s=this.computeSpan(e),i=Math.max(1,Number(e.layers)||3),n=Cn+i*.44;return{position:[s*.92,n+s*.88,s*1.18],target:[0,n,0],fov:40,maxPolarAngle:Math.PI*.48}}voxelToWorld(t,e,s,i){const n=(e-(this.cols-1)*.5)*Ds,r=Cn+(s+.5)*Ds,a=(t-(this.rows-1)*.5)*Ds;return i?i.set(n,r,a):new N(n,r,a)}markShared(t){return t.userData.shared=!0,t}initSharedAssets(){this.padGeom=this.markShared(J(.95,.04,.95,.025,1)),this.labelPlaneGeom=this.markShared(new he(.56,.34)),this.obstacleGeom=this.markShared(J(.94,.96,.94,.055,2)),this.obstacleBandGeom=this.markShared(new jt(.96,.12,.96)),this.fixedBodyGeom=this.markShared(J(.94,.96,.94,.07,2)),this.spacerGeom=this.markShared(J(.9,.94,.9,.06,2)),this.spacerBandGeom=this.markShared(new jt(.92,.08,.92)),this.straightBaseGeom=this.markShared(J(.94,.56,.94,.045,2)),this.straightWallGeom=this.markShared(J(.94,.4,.24,.035,1)),this.straightGrooveGeom=this.markShared(new jt(.95,.08,.44)),this.straightRailGeom=this.markShared(new jt(.94,.035,.04)),this.turnBaseGeom=this.markShared(J(.94,.56,.94,.045,2)),this.turnArcGeom=this.markShared(new de(.47,.095,10,18,Math.PI*.5)),this.turnOuterXGeom=this.markShared(J(.94,.4,.22,.035,1)),this.turnOuterZGeom=this.markShared(J(.22,.4,.72,.035,1)),this.turnInnerPostGeom=this.markShared(J(.22,.4,.22,.04,1)),this.shellGlassGeom=this.markShared(J(.93,.95,.93,.06,2)),this.dropShaftGeom=this.markShared(new re(.21,.21,.96,18)),this.dropFunnelGeom=this.markShared(new de(.24,.05,10,20)),this.dropIntakeGeom=this.markShared(new jt(.5,.22,.34)),this.chevronGeom=this.markShared(new Zn(.11,.22,4));const t=new ol([new N(0,.46,0),new N(.03,.22,0),new N(.2,.04,0),new N(.47,0,0)]);this.rampChuteGeom=this.markShared(new ar(t,14,.145,12,!1)),this.rampFunnelGeom=this.markShared(new de(.21,.042,10,18)),this.crossUpperTroughGeom=this.markShared(new jt(.95,.1,.38)),this.crossUpperRailGeom=this.markShared(new jt(.94,.16,.07)),this.crossTunnelGeom=this.markShared(new re(.16,.16,.95,16)),this.crossCollarGeom=this.markShared(new de(.18,.04,8,16)),this.checkpointRingGeom=this.markShared(new de(.32,.048,12,28)),this.padMatA=this.markShared(new U({color:14071176,roughness:.72,metalness:.04})),this.padMatB=this.markShared(new U({color:13149300,roughness:.76,metalness:.04})),this.obstacleMat=this.markShared(new U({color:2765892,roughness:.85,metalness:.14})),this.obstacleBandMat=this.markShared(new U({color:1712688,roughness:.75,metalness:.22})),this.startMat=this.markShared(new U({color:561586,emissive:440020,emissiveIntensity:.28,roughness:.3,metalness:.32})),this.startAccentMat=this.markShared(new U({color:6809849,emissive:2282478,emissiveIntensity:.55,roughness:.22,metalness:.35})),this.goalMat=this.markShared(new U({color:366185,emissive:1096065,emissiveIntensity:.28,roughness:.3,metalness:.32})),this.portDarkMat=this.markShared(new U({color:593690,roughness:.9,metalness:.1})),this.woodMat=this.markShared(new U({color:14262363,roughness:.52,metalness:.05})),this.woodTranslucentMat=this.markShared(new U({color:14922096,roughness:.36,metalness:.05,transparent:!0,opacity:.62,depthWrite:!1})),this.crossWoodMat=this.markShared(new U({color:15116364,roughness:.32,metalness:.08,transparent:!0,opacity:.52,depthWrite:!1})),this.spacerMat=this.markShared(new U({color:10265519,roughness:.78,metalness:.06})),this.spacerBandMat=this.markShared(new U({color:6583435,roughness:.72,metalness:.14})),this.grooveMat=this.markShared(new U({color:4927001,roughness:.42,metalness:.18})),this.brassMat=this.markShared(new U({color:16096779,roughness:.28,metalness:.65})),this.shaftMat=this.markShared(new U({color:1973038,roughness:.38,metalness:.35})),this.dropAccentMat=this.markShared(new U({color:15235577,emissive:12592851,emissiveIntensity:.45,roughness:.28,metalness:.3})),this.rampChuteMat=this.markShared(new U({color:3900150,emissive:1920728,emissiveIntensity:.25,roughness:.28,metalness:.52})),this.rampAccentMat=this.markShared(new U({color:8246268,emissive:3718648,emissiveIntensity:.45,roughness:.25,metalness:.35})),this.crossTunnelMat=this.markShared(new U({color:7877903,roughness:.35,metalness:.42})),this.crossCollarMat=this.markShared(new U({color:16498468,emissive:14251782,emissiveIntensity:.35,roughness:.26,metalness:.6})),this.ghostPostMat=this.markShared(new U({color:4674921,roughness:.6,metalness:.2,transparent:!0,opacity:.32}))}initBallAndRing(){this.sphereMat=new U({color:15857145,metalness:.94,roughness:.1,emissive:0,emissiveIntensity:0}),this.sphereMesh=new P(new Re(fa,24,18),this.sphereMat),this.sphereMesh.castShadow=!0,this.sphereMesh.visible=!1,this.root.add(this.sphereMesh),this.statusRingMat=new U({color:15680580,emissive:15680580,emissiveIntensity:.85,roughness:.25,transparent:!0,opacity:.9}),this.statusRingMesh=new P(new de(.4,.05,10,28),this.statusRingMat),this.statusRingMesh.rotation.x=Math.PI*.5,this.statusRingMesh.visible=!1,this.root.add(this.statusRingMesh)}getLabelMaterial(t){const e=this.labelMaterials.get(t);if(e)return e;const s=_e(128,72,(n,r,a)=>{n.fillStyle="rgba(15, 23, 42, 0)",n.fillRect(0,0,r,a),n.font="700 36px ui-monospace, SFMono-Regular, Menlo, monospace",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#cbd5e1",n.fillText(t,r*.5,a*.52)}),i=this.markShared(new U({map:s,transparent:!0,roughness:.7,metalness:.05,depthWrite:!1}));return this.labelMaterials.set(t,i),i}rebuildStaticBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.checkpointsGroup),this.checkpointsGroup.clear(),this.checkpointVisuals=[],this.goalGlowMat=null;const e=t.state??{};this.rows=Math.max(1,Number(e.rows)||4),this.cols=Math.max(1,Number(e.cols)||4),this.layers=Math.max(1,Number(e.layers)||3),this.signature=Hh(t);const s=this.cols+1.15,i=this.rows+1.15,n=new P(J(s,.24,i,.08,2),new U({color:1976635,roughness:.65,metalness:.18}));n.position.y=-.08,n.receiveShadow=!0,this.staticGroup.add(n);const r=new P(J(this.cols+.16,.06,this.rows+.16,.03,1),new U({color:8150078,roughness:.7,metalness:.06}));if(r.position.y=.04,r.receiveShadow=!0,this.staticGroup.add(r),this.padGeom&&this.padMatA&&this.padMatB)for(let a=0;a<this.rows;a++)for(let l=0;l<this.cols;l++){const c=new P(this.padGeom,(a+l)%2===0?this.padMatA:this.padMatB),h=(l-(this.cols-1)*.5)*Ds,u=(a-(this.rows-1)*.5)*Ds;c.position.set(h,Cn-.02,u),c.receiveShadow=!0,this.staticGroup.add(c)}if(this.labelPlaneGeom){for(let a=0;a<this.cols;a++){const l=new P(this.labelPlaneGeom,this.getLabelMaterial(`c${a}`));l.rotation.x=-Math.PI*.5,l.position.set((a-(this.cols-1)*.5)*Ds,.048,this.rows*.5+.34),this.staticGroup.add(l)}for(let a=0;a<this.rows;a++){const l=new P(this.labelPlaneGeom,this.getLabelMaterial(`r${a}`));l.rotation.x=-Math.PI*.5,l.position.set(-this.cols*.5-.34,.048,(a-(this.rows-1)*.5)*Ds),this.staticGroup.add(l)}}if(this.ghostPostMat&&this.layers>1){const a=this.layers*Ds,l=new re(.018,.018,a,6),c=new jt(.12,.018,.12),h=this.cols*.5+.06,u=this.rows*.5+.06,d=[[-h,-u],[h,-u],[-h,u],[h,u]];for(const[f,g]of d){const v=new P(l,this.ghostPostMat);v.position.set(f,Cn+a*.5,g),this.staticGroup.add(v);for(let m=1;m<=this.layers;m++){const p=new P(c,this.ghostPostMat);p.position.set(f,Cn+m*Ds,g),this.staticGroup.add(p)}}}if(this.obstacleGeom&&this.obstacleBandGeom&&this.obstacleMat&&this.obstacleBandMat)for(const a of Array.isArray(e.obstacles)?e.obstacles:[]){const l=new tt,c=new P(this.obstacleGeom,this.obstacleMat);c.castShadow=!0,c.receiveShadow=!0,l.add(c);const h=new P(this.obstacleBandGeom,this.obstacleBandMat);l.add(h),this.voxelToWorld(a.r,a.c,a.z,l.position),this.staticGroup.add(l)}if(e.start&&this.fixedBodyGeom&&this.startMat&&this.startAccentMat&&this.portDarkMat){const a=new tt,l=new P(this.fixedBodyGeom,this.startMat);l.castShadow=!0,l.receiveShadow=!0,a.add(l);const c=new tt;c.rotation.y=zh(e.start.exit_face);const h=new P(new re(.22,.22,.14,18),this.portDarkMat);h.rotation.z=Math.PI*.5,h.position.set(.42,.02,0),c.add(h);const u=new P(new de(.24,.045,10,20),this.startAccentMat);if(u.rotation.y=Math.PI*.5,u.position.set(.47,.02,0),c.add(u),this.chevronGeom){const d=new P(this.chevronGeom,this.startAccentMat);d.rotation.z=-Math.PI*.5,d.position.set(.12,.52,0),c.add(d)}a.add(c),this.voxelToWorld(e.start.r,e.start.c,e.start.z,a.position),this.staticGroup.add(a)}if(e.goal&&this.fixedBodyGeom&&this.goalMat&&this.portDarkMat){const a=new tt,l=new P(this.fixedBodyGeom,this.goalMat);if(l.castShadow=!0,l.receiveShadow=!0,a.add(l),this.goalGlowMat=new U({color:7268279,emissive:1096065,emissiveIntensity:.55,roughness:.22,metalness:.4}),e.goal.entry_face==="T"){const c=new P(new re(.24,.24,.14,18),this.portDarkMat);c.position.set(0,.43,0),a.add(c);const h=new P(new de(.28,.055,10,22),this.goalGlowMat);h.rotation.x=Math.PI*.5,h.position.set(0,.48,0),a.add(h)}else{const c=new tt;c.rotation.y=zh(e.goal.entry_face);const h=new P(new re(.24,.24,.14,18),this.portDarkMat);h.rotation.z=Math.PI*.5,h.position.set(.42,.02,0),c.add(h);const u=new P(new de(.27,.055,10,22),this.goalGlowMat);if(u.rotation.y=Math.PI*.5,u.position.set(.47,.02,0),c.add(u),this.chevronGeom){const d=new P(this.chevronGeom,this.goalGlowMat);d.rotation.z=Math.PI*.5,d.position.set(.12,.52,0),c.add(d)}a.add(c)}this.voxelToWorld(e.goal.r,e.goal.c,e.goal.z,a.position),this.staticGroup.add(a)}if(this.checkpointRingGeom)for(const a of Array.isArray(e.checkpoints)?e.checkpoints:[]){const l=new U({color:16498468,emissive:16096779,emissiveIntensity:.72,roughness:.2,metalness:.65}),c=new P(this.checkpointRingGeom,l),h=this.voxelToWorld(a.r,a.c,a.z),u=h.y+.34;c.position.set(h.x,u,h.z),c.rotation.x=Math.PI*.5,this.checkpointsGroup.add(c),this.checkpointVisuals.push({key:di(a.r,a.c,a.z),coord:{r:a.r,c:a.c,z:a.z},ring:c,mat:l,baseY:u,hit:!1})}}buildBlockGroup(t,e){const s=new tt,i=ma(t,e);if(s.rotation.y=-(i*Math.PI)/180,t==="spacer"){if(this.spacerGeom&&this.spacerMat){const n=new P(this.spacerGeom,this.spacerMat);n.castShadow=!0,n.receiveShadow=!0,s.add(n)}if(this.spacerBandGeom&&this.spacerBandMat){const n=new P(this.spacerBandGeom,this.spacerBandMat);n.position.y=.26,s.add(n);const r=new P(this.spacerBandGeom,this.spacerBandMat);r.position.y=-.26,s.add(r)}return s}if(t==="straight"){if(this.straightBaseGeom&&this.woodMat){const n=new P(this.straightBaseGeom,this.woodMat);n.position.y=-.2,n.castShadow=!0,n.receiveShadow=!0,s.add(n)}if(this.straightWallGeom&&this.woodMat){const n=new P(this.straightWallGeom,this.woodMat);n.position.set(0,.27,-.35),n.castShadow=!0,n.receiveShadow=!0,s.add(n);const r=new P(this.straightWallGeom,this.woodMat);r.position.set(0,.27,.35),r.castShadow=!0,r.receiveShadow=!0,s.add(r)}if(this.straightGrooveGeom&&this.grooveMat){const n=new P(this.straightGrooveGeom,this.grooveMat);n.position.y=.08,s.add(n)}if(this.straightRailGeom&&this.brassMat){const n=new P(this.straightRailGeom,this.brassMat);n.position.set(0,.47,-.24),s.add(n);const r=new P(this.straightRailGeom,this.brassMat);r.position.set(0,.47,.24),s.add(r)}return s}if(t==="turn"){if(this.turnBaseGeom&&this.woodMat){const n=new P(this.turnBaseGeom,this.woodMat);n.position.y=-.2,n.castShadow=!0,n.receiveShadow=!0,s.add(n)}if(this.turnOuterXGeom&&this.woodMat){const n=new P(this.turnOuterXGeom,this.woodMat);n.position.set(0,.27,.36),n.castShadow=!0,s.add(n)}if(this.turnOuterZGeom&&this.woodMat){const n=new P(this.turnOuterZGeom,this.woodMat);n.position.set(-.36,.27,-.11),n.castShadow=!0,s.add(n)}if(this.turnInnerPostGeom&&this.woodMat){const n=new P(this.turnInnerPostGeom,this.woodMat);n.position.set(.36,.27,-.36),n.castShadow=!0,s.add(n)}if(this.turnArcGeom&&this.grooveMat){const n=new P(this.turnArcGeom,this.grooveMat);n.rotation.order="YXZ",n.rotation.x=Math.PI*.5,n.rotation.y=-Math.PI*.5,n.position.set(.47,.14,-.47),s.add(n)}if(this.turnArcGeom&&this.brassMat){const n=new P(this.turnArcGeom,this.brassMat);n.rotation.order="YXZ",n.rotation.x=Math.PI*.5,n.rotation.y=-Math.PI*.5,n.scale.set(1,1,.35),n.position.set(.47,.22,-.47),s.add(n)}return s}if(t==="drop"){if(this.dropShaftGeom&&this.shaftMat){const n=new P(this.dropShaftGeom,this.shaftMat);s.add(n)}if(this.dropFunnelGeom&&this.dropAccentMat){const n=new P(this.dropFunnelGeom,this.dropAccentMat);n.rotation.x=Math.PI*.5,n.position.y=.45,s.add(n);const r=new P(this.dropFunnelGeom,this.dropAccentMat);r.rotation.x=Math.PI*.5,r.position.y=-.45,s.add(r)}if(this.dropIntakeGeom&&this.grooveMat){const n=new P(this.dropIntakeGeom,this.grooveMat);n.position.set(-.23,.08,0),s.add(n)}if(this.chevronGeom&&this.dropAccentMat){const n=new P(this.chevronGeom,this.dropAccentMat);n.rotation.z=-Math.PI*.5,n.position.set(-.34,.42,0),s.add(n)}if(this.shellGlassGeom&&this.woodTranslucentMat){const n=new P(this.shellGlassGeom,this.woodTranslucentMat);n.renderOrder=2,s.add(n)}return s}if(t==="ramp"){if(this.rampChuteGeom&&this.rampChuteMat){const n=new P(this.rampChuteGeom,this.rampChuteMat);s.add(n)}if(this.rampFunnelGeom&&this.rampAccentMat){const n=new P(this.rampFunnelGeom,this.rampAccentMat);n.rotation.x=Math.PI*.5,n.position.y=.45,s.add(n)}if(this.chevronGeom&&this.rampAccentMat){const n=new P(this.chevronGeom,this.rampAccentMat);n.rotation.z=-Math.PI*.5,n.position.set(.35,.36,0),s.add(n)}if(this.shellGlassGeom&&this.woodTranslucentMat){const n=new P(this.shellGlassGeom,this.woodTranslucentMat);n.renderOrder=2,s.add(n)}return s}if(this.crossUpperTroughGeom&&this.grooveMat){const n=new P(this.crossUpperTroughGeom,this.grooveMat);n.position.y=Pn,s.add(n)}if(this.crossUpperRailGeom&&this.brassMat){const n=new P(this.crossUpperRailGeom,this.brassMat);n.position.set(0,Pn+.12,-.22),s.add(n);const r=new P(this.crossUpperRailGeom,this.brassMat);r.position.set(0,Pn+.12,.22),s.add(r)}if(this.crossTunnelGeom&&this.crossTunnelMat){const n=new P(this.crossTunnelGeom,this.crossTunnelMat);n.rotation.x=Math.PI*.5,n.position.y=Dn,s.add(n)}if(this.crossCollarGeom&&this.crossCollarMat){const n=new P(this.crossCollarGeom,this.crossCollarMat);n.position.set(0,Dn,-.46),s.add(n);const r=new P(this.crossCollarGeom,this.crossCollarMat);r.position.set(0,Dn,.46),s.add(r)}if(this.shellGlassGeom&&this.crossWoodMat){const n=new P(this.shellGlassGeom,this.crossWoodMat);n.renderOrder=2,s.add(n)}return s}syncBlocks(t,e,s){const i=new Map;for(const r of t)i.set(di(r.r,r.c,r.z),r);for(const[r,a]of Array.from(this.blockVisuals.entries())){const l=i.get(r);(!l||l.kind!==a.kind||ma(l.kind,l.rot)!==a.rot)&&(this.blocksGroup.remove(a.group),pt(a.group),this.blockVisuals.delete(r))}let n=!1;for(const[r,a]of i.entries()){const l=ma(a.kind,a.rot);let c=this.blockVisuals.get(r);if(c)c.popActive=s>0&&e.has(r),c.popActive?(c.group.scale.set(.65,.65,.65),n=!0):c.group.scale.set(1,1,1);else{const h=this.buildBlockGroup(a.kind,l);this.voxelToWorld(a.r,a.c,a.z,h.position);const u=s>0&&e.has(r);u&&(h.scale.set(.2,.2,.2),n=!0),this.blocksGroup.add(h),c={key:r,kind:a.kind,rot:l,coord:{r:a.r,c:a.c,z:a.z},group:h,popActive:u},this.blockVisuals.set(r,c)}}n&&s>0?(this.popElapsed=0,this.popDuration=Math.min(.45,Math.max(.12,s/1e3))):(this.popElapsed=0,this.popDuration=0)}nodeWorldPoint(t,e){const s=this.voxelToWorld(t.r,t.c,t.z),i=e.get(di(t.r,t.c,t.z));if(i==="cross"){const n=t.entry_face??t.exit_face;n==="W"||n==="E"?s.y+=Pn+.08:(n==="N"||n==="S")&&(s.y+=Dn)}else(i==="straight"||i==="turn")&&(s.y+=.2);return s}buildWorldPolyline(t,e,s){const i=[];for(let n=0;n<t.length;n++){const r=t[n],a=this.nodeWorldPoint(r,e);if(n>0&&r.entry_face){const[l,c,h]=Oh(r.entry_face),u=new N(a.x+l*.45,a.y+c*.45,a.z+h*.45);(i.length===0||i[i.length-1].distanceToSquared(u)>1e-4)&&i.push(u)}(i.length===0||i[i.length-1].distanceToSquared(a)>1e-4)&&i.push(a)}if(s==="out_of_bounds"&&t.length>0){const n=t[t.length-1];if(n.exit_face){const[r,a,l]=Oh(n.exit_face),c=i[i.length-1].clone().add(new N(r*.55,a*.55,l*.55));i.push(c)}}return i}syncTrail(t,e,s){const i=t.length===0?"":`${s!=null&&s.ok?"1":"0"}:${(s==null?void 0:s.reason)??""}:${t.map(d=>`${d.r},${d.c},${d.z},${d.exit_face??""}`).join(";")}`;if(i===this.lastTrailKey||(this.lastTrailKey=i,pt(this.trailGroup),this.trailGroup.clear(),t.length<2))return;const n=this.buildWorldPolyline(t,e,s==null?void 0:s.reason);if(n.length<2)return;const r=new ol(n,!1,"catmullrom",.25),a=new ar(r,Math.max(12,n.length*4),.042,8,!1),l=!!(s!=null&&s.ok),c=l?3462041:3718648,h=new U({color:c,emissive:c,emissiveIntensity:l?.65:.45,roughness:.25,transparent:!0,opacity:.82}),u=new P(a,h);u.renderOrder=3,this.trailGroup.add(u)}setBallAnimationPath(t,e){if(t.length===0){this.hasBall=!1,this.sphereMesh&&(this.sphereMesh.visible=!1);return}this.hasBall=!0,this.ballWaypoints=t,this.ballCumLengths=[0];let s=0;for(let i=1;i<t.length;i++)s+=t[i-1].distanceTo(t[i]),this.ballCumLengths.push(s);this.ballTotalLen=s,this.ballAnimElapsed=0,this.ballAnimDuration=s>1e-4?Math.max(0,e):0,this.ballAnimDuration<=0?this.currentBallWorld.copy(t[t.length-1]):this.currentBallWorld.copy(t[0]),this.sphereMesh&&(this.sphereMesh.position.copy(this.currentBallWorld),this.sphereMesh.visible=!0)}sampleBallAt(t,e){const s=this.ballWaypoints;if(s.length===0)return e.set(0,0,0);if(s.length===1||this.ballTotalLen<=1e-6)return e.copy(s[s.length-1]);const i=Ie(t,0,1)*this.ballTotalLen;for(let n=1;n<s.length;n++){const r=this.ballCumLengths[n];if(i<=r||n===s.length-1){const a=this.ballCumLengths[n-1],l=Math.max(1e-6,r-a),c=Ie((i-a)/l,0,1);return e.lerpVectors(s[n-1],s[n],c)}}return e.copy(s[s.length-1])}applySnapshot(t,e){Hh(t)!==this.signature&&(this.rebuildStaticBoard(t),this.lastTrailKey="",this.hasBall=!1);const i=t.state??{},n=t.meta??{},r=t.anim_hint??{},a=Array.isArray(i.blocks)?i.blocks:[],l=new Set;if(r.type==="place"&&Array.isArray(r.changed))for(const p of r.changed)l.add(di(p.r,p.c,p.z));this.syncBlocks(a,l,e);const c=new Map;for(const p of a)c.set(di(p.r,p.c,p.z),p.kind);this.solved=!!(n.solved||r.type==="solved");const h=i.last_sim??null,u=Array.isArray(r.sim_path)&&r.sim_path.length>0?r.sim_path:Array.isArray(h==null?void 0:h.path)?h.path:[];this.lastSimFailed=!!(h&&!h.ok&&u.length>0);const d=new Set;if(h&&Array.isArray(h.checkpoints_hit))for(const p of h.checkpoints_hit)d.add(di(p.r,p.c,p.z));for(const p of this.checkpointVisuals)p.hit=d.has(p.key),p.mat.color.copy(p.hit?this.hitColor:this.goldColor),p.mat.emissive.copy(p.hit?this.hitColor:this.goldColor),p.mat.emissiveIntensity=p.hit?.95:.65;this.syncTrail(u,c,h);const f=i.ball_pos??null;if(!!!(f||(r.type==="simulate"||r.type==="solved")&&u.length>0)){this.hasBall=!1,this.ballWaypoints=[],this.ballAnimDuration=0,this.sphereMesh&&(this.sphereMesh.visible=!1),this.statusRingMesh&&(this.statusRingMesh.visible=!1);return}const v=e>0?Ie(e/1e3,.08,2.4):0,m=u.length>0?this.buildWorldPolyline(u,c,h==null?void 0:h.reason):[];if(f){const p=this.voxelToWorld(f.y,f.x,f.z),y=di(Math.round(f.y),Math.round(f.x),Math.round(f.z)),x=c.get(y);if(x==="straight"||x==="turn")p.y+=.2;else if(x==="cross"&&u.length>0){const M=Ie(Math.round(f.progress*Math.max(0,u.length-1)),0,u.length-1),A=u[M],E=(A==null?void 0:A.entry_face)??(A==null?void 0:A.exit_face);E==="W"||E==="E"?p.y+=Pn+.08:(E==="N"||E==="S")&&(p.y+=Dn)}(h==null?void 0:h.reason)==="out_of_bounds"&&f.progress>=.999&&m.length>0&&p.copy(m[m.length-1]),v>0&&this.hasBall?this.setBallAnimationPath([this.currentBallWorld.clone(),p],v):v>0&&m.length>=2&&f.progress>=.99?this.setBallAnimationPath(m,v):this.setBallAnimationPath([p],0)}else m.length>0&&this.setBallAnimationPath(m,v);if(this.statusRingMesh&&this.statusRingMat){const p=!f||f.progress>=.99;if(this.solved&&p&&i.goal){const y=this.voxelToWorld(i.goal.r,i.goal.c,i.goal.z);this.statusRingMesh.position.set(y.x,y.y+.54,y.z),this.statusRingMat.color.copy(this.solveColor),this.statusRingMat.emissive.copy(this.solveColor),this.statusRingMesh.visible=!0}else if(this.lastSimFailed&&p&&(h!=null&&h.stop_voxel)){const y=h.stop_voxel,x=this.voxelToWorld(y.r,y.c,y.z);this.statusRingMesh.position.set(x.x,x.y+.05,x.z),this.statusRingMat.color.copy(this.failColor),this.statusRingMat.emissive.copy(this.failColor),this.statusRingMesh.visible=!0}else this.statusRingMesh.visible=!1}this.sphereMat&&(this.solved&&(!f||f.progress>=.99)?(this.sphereMat.emissive.copy(this.solveColor),this.sphereMat.emissiveIntensity=.45):this.lastSimFailed&&(!f||f.progress>=.99)?(this.sphereMat.emissive.copy(this.failColor),this.sphereMat.emissiveIntensity=.45):(this.sphereMat.emissive.setHex(0),this.sphereMat.emissiveIntensity=0))}update(t){var s;const e=Math.max(0,Math.min(.25,t));if(this.clockSec+=e,this.popDuration>0){this.popElapsed=Math.min(this.popDuration,this.popElapsed+e);const n=.2+.8*Me(this.popElapsed/this.popDuration);for(const r of this.blockVisuals.values())r.popActive&&(r.group.scale.set(n,n,n),this.popElapsed>=this.popDuration&&(r.group.scale.set(1,1,1),r.popActive=!1));this.popElapsed>=this.popDuration&&(this.popDuration=0)}for(let i=0;i<this.checkpointVisuals.length;i++){const n=this.checkpointVisuals[i],r=this.clockSec*2.6+i*1.1;n.ring.position.y=n.baseY+Math.sin(r)*.045,n.ring.rotation.z=this.clockSec*(n.hit?1.8:.85);const a=n.hit?1.04+.06*Math.sin(r*1.5):1;n.ring.scale.set(a,a,a)}if(this.hasBall&&this.ballAnimDuration>0&&this.sphereMesh){this.ballAnimElapsed=Math.min(this.ballAnimDuration,this.ballAnimElapsed+e);const i=this.ballAnimElapsed/this.ballAnimDuration,n=this.ballWaypoints.length>2?i:Kn(i);this.sampleBallAt(n,this.tmpVec);const r=this.tmpVec.x-this.currentBallWorld.x,a=this.tmpVec.z-this.currentBallWorld.z;this.currentBallWorld.copy(this.tmpVec),this.sphereMesh.position.copy(this.currentBallWorld),this.sphereMesh.rotation.z-=r/fa,this.sphereMesh.rotation.x+=a/fa,this.ballAnimElapsed>=this.ballAnimDuration&&(this.ballAnimDuration=0)}if((s=this.statusRingMesh)!=null&&s.visible&&this.statusRingMat){const i=this.solved?3.5:6,n=.5+.5*Math.sin(this.clockSec*i),r=.92+.22*n;this.statusRingMesh.scale.set(r,r,1),this.statusRingMat.opacity=.45+.5*n,this.statusRingMat.emissiveIntensity=.55+.65*n}if(this.goalGlowMat){const i=.5+.5*Math.sin(this.clockSec*(this.solved?5:2.2));this.goalGlowMat.emissiveIntensity=this.solved?.85+.65*i:.4+.25*i}}dispose(){pt(this.root),this.root.clear(),this.staticGroup.clear(),this.blocksGroup.clear(),this.checkpointsGroup.clear(),this.trailGroup.clear(),this.blockVisuals.clear(),this.checkpointVisuals=[];const t=[this.padGeom,this.labelPlaneGeom,this.obstacleGeom,this.obstacleBandGeom,this.fixedBodyGeom,this.spacerGeom,this.spacerBandGeom,this.straightBaseGeom,this.straightWallGeom,this.straightGrooveGeom,this.straightRailGeom,this.turnBaseGeom,this.turnArcGeom,this.turnOuterXGeom,this.turnOuterZGeom,this.turnInnerPostGeom,this.shellGlassGeom,this.dropShaftGeom,this.dropFunnelGeom,this.dropIntakeGeom,this.chevronGeom,this.rampChuteGeom,this.rampFunnelGeom,this.crossUpperTroughGeom,this.crossUpperRailGeom,this.crossTunnelGeom,this.crossCollarGeom,this.checkpointRingGeom];for(const s of t)s==null||s.dispose();const e=[this.padMatA,this.padMatB,this.obstacleMat,this.obstacleBandMat,this.startMat,this.startAccentMat,this.goalMat,this.portDarkMat,this.woodMat,this.woodTranslucentMat,this.crossWoodMat,this.spacerMat,this.spacerBandMat,this.grooveMat,this.brassMat,this.shaftMat,this.dropAccentMat,this.rampChuteMat,this.rampAccentMat,this.crossTunnelMat,this.crossCollarMat,this.ghostPostMat];for(const s of e)s==null||s.dispose();be(this.labelMaterials),this.padGeom=null,this.labelPlaneGeom=null,this.obstacleGeom=null,this.obstacleBandGeom=null,this.fixedBodyGeom=null,this.spacerGeom=null,this.spacerBandGeom=null,this.straightBaseGeom=null,this.straightWallGeom=null,this.straightGrooveGeom=null,this.straightRailGeom=null,this.turnBaseGeom=null,this.turnArcGeom=null,this.turnOuterXGeom=null,this.turnOuterZGeom=null,this.turnInnerPostGeom=null,this.shellGlassGeom=null,this.dropShaftGeom=null,this.dropFunnelGeom=null,this.dropIntakeGeom=null,this.chevronGeom=null,this.rampChuteGeom=null,this.rampFunnelGeom=null,this.crossUpperTroughGeom=null,this.crossUpperRailGeom=null,this.crossTunnelGeom=null,this.crossCollarGeom=null,this.checkpointRingGeom=null,this.padMatA=null,this.padMatB=null,this.obstacleMat=null,this.obstacleBandMat=null,this.startMat=null,this.startAccentMat=null,this.goalMat=null,this.portDarkMat=null,this.woodMat=null,this.woodTranslucentMat=null,this.crossWoodMat=null,this.spacerMat=null,this.spacerBandMat=null,this.grooveMat=null,this.brassMat=null,this.shaftMat=null,this.dropAccentMat=null,this.rampChuteMat=null,this.rampAccentMat=null,this.crossTunnelMat=null,this.crossCollarMat=null,this.ghostPostMat=null,this.sphereMesh=null,this.sphereMat=null,this.statusRingMesh=null,this.statusRingMat=null,this.goalGlowMat=null,this.ballWaypoints=[],this.ballCumLengths=[],this.hasBall=!1,this.signature="",this.lastTrailKey=""}}Ee("marble_run",()=>new Wv);const Fo={A:{color:16478597,emissive:4982041},B:{color:3718648,emissive:536393},C:{color:16498468,emissive:4528643},D:{color:3462041,emissive:413243}},$v={N:{dx:0,dz:-1,rx:Math.PI*.5,rz:0},S:{dx:0,dz:1,rx:Math.PI*.5,rz:0},E:{dx:1,dz:0,rx:0,rz:Math.PI*.5},W:{dx:-1,dz:0,rx:0,rz:Math.PI*.5}},Xv=.08,Bo=Xv+.34,Oo=.27,ga=.24,zo=.065,Vh=2.5,Yv=2.2,Wh=.75,qv=.05;function $h(o){const t=o.state??{},e=Math.max(1,Number(t.rows)||7),s=Math.max(1,Number(t.cols)||7),i=Array.isArray(t.walls)?t.walls.join("/"):"",n=(Array.isArray(t.target)?t.target:[]).map(r=>`${r.dr},${r.dc},${r.kind},${r.bonds}`).sort().join(";");return`${e}x${s}|w:${i}|t:${n}`}class Zv{constructor(){_(this,"sceneRef",null);_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"piecesGroup",new tt);_(this,"plaqueGroup",new tt);_(this,"plaqueTrimMat",null);_(this,"pieceVisuals",new Map);_(this,"labelMaterials",new Map);_(this,"rows",7);_(this,"cols",7);_(this,"signature","");_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"solved",!1);_(this,"clockSec",0);_(this,"wallGeom",null);_(this,"floorGeom",null);_(this,"sphereGeom",null);_(this,"bondCylGeom",null);_(this,"bondCollarGeom",null);_(this,"badgePlaneGeom",null);_(this,"bondMetalMat",null);_(this,"bondCollarMat",null)}init(t,e){this.sceneRef=t,xe(t,{backgroundHex:725536,keyPosition:[10,17,12],shadowExtent:14}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.piecesGroup),this.root.add(this.plaqueGroup),this.wallGeom=J(.95,.56,.95,.08,2),this.wallGeom.userData.shared=!0,this.floorGeom=J(.94,.16,.94,.025,1),this.floorGeom.userData.shared=!0,this.sphereGeom=new Re(Oo,24,20),this.sphereGeom.userData.shared=!0,this.bondCylGeom=new re(zo,zo,ga,14),this.bondCylGeom.userData.shared=!0,this.bondCollarGeom=new re(zo*1.45,zo*1.45,.045,14),this.bondCollarGeom.userData.shared=!0,this.badgePlaneGeom=new he(.32,.32),this.badgePlaneGeom.userData.shared=!0,this.bondMetalMat=new U({color:14870768,roughness:.22,metalness:.85}),this.bondMetalMat.userData.shared=!0,this.bondCollarMat=new U({color:9741240,roughness:.3,metalness:.8}),this.bondCollarMat.userData.shared=!0,this.rebuildStaticBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state??{},s=Math.max(4,Number(e.rows)||7),i=Math.max(4,Number(e.cols)||7),n=-(i*.5+.25),r=i*.5+Wh+Vh+qv,a=(n+r)*.5,l=Math.max(s+.5,r-n);return{position:[a,l*1.48,l*1.14],target:[a,0,0],fov:42,maxPolarAngle:Math.PI*.47}}gridToWorld(t,e){const s=Number.isFinite(t)?t:0;return[(Number.isFinite(e)?e:0)-(this.cols-1)/2,s-(this.rows-1)/2]}getLabelMaterial(t){const e=this.labelMaterials.get(t);if(e)return e;const s=_e(128,128,(n,r,a)=>{n.fillStyle="rgba(15, 23, 42, 0.78)",n.beginPath(),n.arc(r/2,a/2,54,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(226, 232, 240, 0.85)",n.lineWidth=6,n.stroke(),n.fillStyle="#f8fafc",n.font="bold 52px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,r/2,a/2+2)}),i=new wi({map:s,transparent:!0,depthWrite:!1});return i.userData.shared=!0,this.labelMaterials.set(t,i),i}createBondStubs(t,e=1){const s=new tt;if(!this.bondCylGeom||!this.bondCollarGeom||!this.bondMetalMat||!this.bondCollarMat)return s;const i=(Oo+ga*.36)*e,n=(Oo+ga*.76)*e;for(const r of t){const a=$v[r];if(!a)continue;const l=new P(this.bondCylGeom,this.bondMetalMat);l.position.set(a.dx*i,0,a.dz*i),l.rotation.set(a.rx,0,a.rz),l.scale.setScalar(e),s.add(l);const c=new P(this.bondCollarGeom,this.bondCollarMat);c.position.set(a.dx*n,0,a.dz*n),c.rotation.set(a.rx,0,a.rz),c.scale.setScalar(e),s.add(c)}return s}rebuildStaticBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.plaqueGroup),this.plaqueGroup.clear(),pt(this.piecesGroup),this.piecesGroup.clear(),this.pieceVisuals.clear(),this.plaqueTrimMat=null;const e=t.state??{};this.rows=Math.max(3,Number(e.rows)||7),this.cols=Math.max(3,Number(e.cols)||7);const s=Array.isArray(e.walls)?e.walls:[],i=Array.isArray(e.target)?e.target:[],n=J(this.cols+.5,.24,this.rows+.5,.08,2),r=new U({color:988970,roughness:.72,metalness:.22}),a=new P(n,r);a.position.set(0,-.14,0),a.receiveShadow=!0,this.staticGroup.add(a);const l=new U({color:1976635,roughness:.45,metalness:.18}),c=new U({color:1450034,roughness:.48,metalness:.16}),h=new U({color:3359061,roughness:.52,metalness:.35}),u=new U({color:4674921,roughness:.4,metalness:.42}),d=new jt(.76,.05,.76);d.userData.shared=!0,l.userData.shared=!0,c.userData.shared=!0,h.userData.shared=!0,u.userData.shared=!0,this.staticGroup.userData.ownedGeoms=[d],this.staticGroup.userData.ownedMats=[l,c,h,u];for(let f=0;f<this.rows;f++){const g=s[f]??"";for(let v=0;v<this.cols;v++){const[m,p]=this.gridToWorld(f,v);if((g[v]??"#")==="#"&&this.wallGeom){const x=new P(this.wallGeom,h);x.position.set(m,.28,p),x.castShadow=!0,x.receiveShadow=!0,this.staticGroup.add(x);const M=new P(d,u);M.position.set(m,.565,p),this.staticGroup.add(M)}else if(this.floorGeom){const x=new P(this.floorGeom,(f+v)%2===0?l:c);x.position.set(m,0,p),x.receiveShadow=!0,this.staticGroup.add(x)}}}this.buildTargetPlaque(i),this.signature=$h(t)}buildTargetPlaque(t){const e=t.reduce((y,x)=>Math.max(y,Number(x.dr)||0),0),s=t.reduce((y,x)=>Math.max(y,Number(x.dc)||0),0),i=Math.max(1,e+1),n=Math.max(1,s+1),r=Vh,a=Yv,l=Ie(Math.min((r-.6)/n,(a-.6)/i),.35,.72),c=J(r,.12,a,.08,2),h=new U({color:988970,roughness:.35,metalness:.45,transparent:!0,opacity:.92}),u=new P(c,h);this.plaqueGroup.add(u);const d=J(r+.1,.06,a+.1,.06,1);this.plaqueTrimMat=new U({color:3718648,emissive:165063,emissiveIntensity:.45,roughness:.25,metalness:.5});const f=new P(d,this.plaqueTrimMat);f.position.set(0,-.04,0),this.plaqueGroup.add(f);for(const y of t){if(!this.sphereGeom)break;const x=Fo[y.kind]??Fo.A,M=new tt,A=new U({color:x.color,emissive:x.emissive,emissiveIntensity:.25,roughness:.2,metalness:.25}),E=new P(this.sphereGeom,A);E.scale.setScalar(l*.92),M.add(E);const w=this.createBondStubs(String(y.bonds??""),l*.92);M.add(w);const T=((Number(y.dc)||0)-s/2)*l,b=((Number(y.dr)||0)-e/2)*l;M.position.set(T,.22,b),this.plaqueGroup.add(M)}const g=_e(256,48,(y,x,M)=>{y.fillStyle="rgba(15, 23, 42, 0.85)",y.fillRect(0,0,x,M),y.fillStyle="#38bdf8",y.font="bold 26px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("TARGET",x/2,M/2)}),v=new he(r*.65,.28),m=new wi({map:g,transparent:!0}),p=new P(v,m);p.rotation.x=-Math.PI*.5,p.position.set(0,.068,-a*.5+.2),this.plaqueGroup.add(p),this.plaqueGroup.position.set(this.cols*.5+r*.5+Wh,.85,-this.rows*.5+a*.5+.4),this.plaqueGroup.rotation.x=.28}disposeStaticOwned(){const t=this.staticGroup.userData.ownedGeoms??[];for(const s of t)s.dispose();const e=this.staticGroup.userData.ownedMats??[];for(const s of e)s.dispose();this.staticGroup.userData.ownedGeoms=[],this.staticGroup.userData.ownedMats=[]}ensurePieceVisual(t){const e=this.pieceVisuals.get(t.id);if(e&&e.kind===t.kind&&e.bonds===t.bonds)return e;e&&(this.piecesGroup.remove(e.group),e.sphereMat.dispose(),this.pieceVisuals.delete(t.id));const s=Fo[t.kind]??Fo.A,i=new tt;i.name=`piece-${t.id}`;const n=new U({color:s.color,emissive:s.emissive,emissiveIntensity:.14,roughness:.18,metalness:.25});if(this.sphereGeom){const a=new P(this.sphereGeom,n);a.castShadow=!0,a.receiveShadow=!0,i.add(a)}if(i.add(this.createBondStubs(t.bonds,1)),this.badgePlaneGeom){const a=new P(this.badgePlaneGeom,this.getLabelMaterial(t.id));a.rotation.x=-Math.PI*.5,a.position.set(0,Oo+.03,0),i.add(a)}this.piecesGroup.add(i);const r={id:t.id,kind:t.kind,bonds:t.bonds,group:i,sphereMat:n,fromX:0,fromZ:0,toX:0,toZ:0,animating:!1};return this.pieceVisuals.set(t.id,r),r}applySnapshot(t,e){$h(t)!==this.signature&&(this.disposeStaticOwned(),this.rebuildStaticBoard(t));const i=t.state??{},n=t.meta??{},r=t.anim_hint??{},a=Array.isArray(i.pieces)?i.pieces:[],l=typeof r.type=="string"?r.type:"idle";this.solved=!!n.solved||l==="solved";const c=new Map;if((l==="slide"||l==="solved")&&Array.isArray(r.path))for(const f of r.path)f&&typeof f.id=="string"&&Array.isArray(f.from)&&f.from.length===2&&c.set(f.id,[Number(f.from[0])||0,Number(f.from[1])||0]);const h=Number.isFinite(e)&&e>0?e/1e3:0,u=h>0&&(l==="slide"||l==="solved")&&c.size>0;this.animElapsed=0,this.animDuration=u?h:0;const d=new Set;for(const f of a){d.add(f.id);const g=this.ensurePieceVisual(f),[v,m]=this.gridToWorld(f.r,f.c),p=c.get(f.id);if(u&&p){const[y,x]=this.gridToWorld(p[0],p[1]);g.fromX=y,g.fromZ=x,g.toX=v,g.toZ=m,g.animating=!0,g.group.position.set(y,Bo,x)}else g.fromX=v,g.fromZ=m,g.toX=v,g.toZ=m,g.animating=!1,g.group.position.set(v,Bo,m)}for(const[f,g]of this.pieceVisuals.entries())d.has(f)||(this.piecesGroup.remove(g.group),g.sphereMat.dispose(),this.pieceVisuals.delete(f));if(this.plaqueTrimMat){const f=Number(i.total_pieces)>0&&Number(i.matched_count)===Number(i.total_pieces);this.solved||f?(this.plaqueTrimMat.color.setHex(1096065),this.plaqueTrimMat.emissive.setHex(366185),this.plaqueTrimMat.emissiveIntensity=.9):(this.plaqueTrimMat.color.setHex(3718648),this.plaqueTrimMat.emissive.setHex(165063),this.plaqueTrimMat.emissiveIntensity=.45)}}update(t){if(!(!Number.isFinite(t)||t<=0)){if(this.clockSec+=t,this.animDuration>0){this.animElapsed=Math.min(this.animDuration,this.animElapsed+t);const e=Ie(this.animElapsed/this.animDuration,0,1);for(const s of this.pieceVisuals.values())s.animating&&(s.group.position.x=Ft(s.fromX,s.toX,e),s.group.position.z=Ft(s.fromZ,s.toZ,e),e>=1&&(s.animating=!1));this.animElapsed>=this.animDuration&&(this.animDuration=0)}if(this.solved){const e=.5+.5*Math.sin(this.clockSec*5);for(const s of this.pieceVisuals.values())s.sphereMat.emissiveIntensity=.25+e*.45,s.group.position.y=Bo+e*.05}else for(const e of this.pieceVisuals.values())e.sphereMat.emissiveIntensity=.14,e.group.position.y=Bo}}dispose(){var e,s;this.disposeStaticOwned(),pt(this.root),this.root.clear(),this.staticGroup.clear(),this.piecesGroup.clear(),this.plaqueGroup.clear(),this.pieceVisuals.clear(),this.sceneRef&&this.sceneRef.remove(this.root),this.sceneRef=null;const t=[this.wallGeom,this.floorGeom,this.sphereGeom,this.bondCylGeom,this.bondCollarGeom,this.badgePlaneGeom];for(const i of t)i==null||i.dispose();(e=this.bondMetalMat)==null||e.dispose(),(s=this.bondCollarMat)==null||s.dispose(),be(this.labelMaterials),this.wallGeom=null,this.floorGeom=null,this.sphereGeom=null,this.bondCylGeom=null,this.bondCollarGeom=null,this.badgePlaneGeom=null,this.bondMetalMat=null,this.bondCollarMat=null,this.plaqueTrimMat=null,this.signature=""}}Ee("atomix",()=>new Zv);const Ho=.06,Xh=[{body:165063,cabin:805486,text:"#f0f9ff"},{body:889992,cabin:1265226,text:"#f0fdfa"},{body:14251782,cabin:7877903,text:"#fffbeb"},{body:8141549,cabin:3868516,text:"#f5f3ff"},{body:6660877,cabin:3560212,text:"#f7fee7"},{body:4674921,cabin:1976635,text:"#f8fafc"},{body:561586,cabin:1461859,text:"#ecfeff"},{body:15357964,cabin:8138002,text:"#fff7ed"},{body:5195493,cabin:1973067,text:"#eef2ff"},{body:13273604,cabin:7421714,text:"#fefce8"},{body:366185,cabin:413243,text:"#ecfdf5"},{body:9647082,cabin:3868516,text:"#faf5ff"}];function Yh(o){const t=[...o.vehicles??[]].sort((e,s)=>e.id.localeCompare(s.id)).map(e=>`${e.id}:${e.orient}:${e.length}`).join(";");return`${o.rows||8}x${o.cols||8}:e${o.exit_row??3}|${t}`}function qh(o){return o.orient==="H"?[o.length,1]:[1,o.length]}function Gn(o,t,e,s,i,n){const r=t+(s-1)*.5-(n-1)*.5,a=o+(e-1)*.5-(i-1)*.5;return[r,a]}function jv(o){if(o.id==="X")return{body:14427686,cabin:8330525,text:"#fef08a",metalness:.36,roughness:.2,height:.48};const t=Math.abs(o.id.charCodeAt(0)-65)%Xh.length,e=Xh[t];return{body:e.body,cabin:e.cabin,text:e.text,metalness:o.length===3?.14:.22,roughness:o.length===3?.48:.34,height:o.length===3?.54:.42}}class Kv{constructor(){_(this,"root",new tt);_(this,"staticGroup",new tt);_(this,"vehiclesGroup",new tt);_(this,"vehicles",new Map);_(this,"exitStripMat",null);_(this,"gateBeaconMat",null);_(this,"rows",8);_(this,"cols",8);_(this,"exitRow",3);_(this,"boardSignature","");_(this,"solved",!1);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"clockSec",0);_(this,"labelMaterials",new Map)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[10,16,10],shadowExtent:9}),t.add(this.root),this.root.add(this.staticGroup),this.root.add(this.vehiclesGroup),this.rebuildBoard(e),this.applySnapshot(e,0)}getCameraPreset(t){const e=t.state??{},s=e.rows||8,i=e.cols||8,n=Math.max(s,i);return{position:[n*.26,n*1.18,n*.92],target:[.35,0,-.1],fov:40,maxPolarAngle:Math.PI*.47}}getIdBadgeMaterial(t,e){const s=`${t}:${e}`,i=this.labelMaterials.get(s);if(i)return i;const n=_e(128,128,(a,l,c)=>{a.fillStyle="rgba(15, 23, 42, 0.58)",a.beginPath(),a.arc(l/2,c/2,l*.4,0,Math.PI*2),a.fill(),a.fillStyle=e,a.font="800 72px ui-sans-serif, system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,l/2,c/2+2)}),r=new U({map:n,transparent:!0,roughness:.35,depthWrite:!1});return r.userData.shared=!0,this.labelMaterials.set(s,r),r}rebuildBoard(t){pt(this.staticGroup),this.staticGroup.clear(),pt(this.vehiclesGroup),this.vehiclesGroup.clear(),this.vehicles.clear(),this.exitStripMat=null,this.gateBeaconMat=null;const e=t.state;this.rows=e.rows||8,this.cols=e.cols||8,this.exitRow=typeof e.exit_row=="number"?e.exit_row:3,this.boardSignature=Yh(e);const s=this.cols*.5,i=this.rows*.5,n=J(this.cols+.2,.16,this.rows+.2,.06,2),r=new U({color:1449774,roughness:.86,metalness:.05}),a=new P(n,r);a.position.y=-.02,a.receiveShadow=!0,this.staticGroup.add(a);const l=J(.92,.02,.92,.025,1),c=new U({color:2108221,roughness:.9}),h=new U({color:1844790,roughness:.9}),u=new U({color:2765122,roughness:.82}),d=new jt(.32,.012,.06),f=new U({color:16096779,emissive:9584654,emissiveIntensity:.25,roughness:.5});for(let G=0;G<this.rows;G++)for(let k=0;k<this.cols;k++){const[O,$]=Gn(G,k,1,1,this.rows,this.cols),B=G===this.exitRow,V=new P(l,B?u:(G+k)%2===0?c:h);if(V.position.set(O,Ho-.005,$),V.receiveShadow=!0,this.staticGroup.add(V),B){const F=new P(d,f);F.position.set(O,Ho+.006,$),this.staticGroup.add(F)}}const g=new U({color:4674921,roughness:.62,metalness:.14}),v=.44,m=.32,p=J(this.cols+m*2,v,m,.04,2);for(const G of[-1,1]){const k=new P(p,g);k.position.set(0,v*.5-.06,G*(i+m*.5)),k.castShadow=!0,k.receiveShadow=!0,this.staticGroup.add(k)}const y=new P(J(m,v,this.rows+m*2,.04,2),g);y.position.set(-(s+m*.5),v*.5-.06,0),y.castShadow=!0,y.receiveShadow=!0,this.staticGroup.add(y);const x=this.exitRow,M=this.rows-this.exitRow-1,A=s+m*.5;if(x>0){const G=new P(J(m,v,x+m,.04,2),g);G.position.set(A,v*.5-.06,-i+x*.5-m*.5),G.castShadow=!0,G.receiveShadow=!0,this.staticGroup.add(G)}if(M>0){const G=new P(J(m,v,M+m,.04,2),g);G.position.set(A,v*.5-.06,i-M*.5+m*.5),G.castShadow=!0,G.receiveShadow=!0,this.staticGroup.add(G)}const[,E]=Gn(this.exitRow,this.cols-1,1,1,this.rows,this.cols);this.exitStripMat=new U({color:16096779,emissive:16096779,emissiveIntensity:.72,roughness:.25,metalness:.35});const w=new P(J(.46,.045,.96,.02,1),this.exitStripMat);w.position.set(s+.22,Ho-.012,E),this.staticGroup.add(w);const T=new U({color:3359061,roughness:.38,metalness:.52}),b=J(.24,1.15,.14,.03,1);for(const G of[-1,1]){const k=new P(b,T);k.position.set(s+.22,.52,E+G*.52),k.castShadow=!0,this.staticGroup.add(k)}const S=new P(J(.26,.18,1.24,.03,1),T);S.position.set(s+.22,1.08,E),S.castShadow=!0,this.staticGroup.add(S),this.gateBeaconMat=new U({color:16498468,emissive:16096779,emissiveIntensity:.9,roughness:.2});const D=new P(J(.3,.09,.92,.02,1),this.gateBeaconMat);D.position.set(s+.22,1.08,E),this.staticGroup.add(D);for(const G of e.vehicles??[]){const k=jv(G),[O,$]=qh(G),B=O-.14,V=$-.14,F=k.height,q=new tt;q.name=`vehicle-${G.id}`;const et=J(B,F*.62,V,.07,2),mt=new U({color:k.body,roughness:k.roughness,metalness:k.metalness}),vt=new P(et,mt);vt.position.y=-F*.19,vt.castShadow=!0,vt.receiveShadow=!0,q.add(vt);const Gt=G.orient==="H"?B*.66:B*.84,j=G.orient==="H"?V*.84:V*.66,ct=F*.44,yt=J(Gt,ct,j,.06,2),rt=new U({color:k.cabin,roughness:.28,metalness:.35}),It=new P(yt,rt);It.position.y=F*.24,It.castShadow=!0,q.add(It);const K=Math.min(Gt,j)*.84,Mt=new P(new he(K,K),this.getIdBadgeMaterial(G.id,k.text));if(Mt.rotation.x=-Math.PI/2,Mt.position.y=F*.46+.012,q.add(Mt),G.id==="X"){const L=new jt(.05,.08,V*.68),kt=new U({color:16707722,emissive:16436245,emissiveIntensity:.95,roughness:.15}),lt=new P(L,kt);lt.position.set(B*.5-.01,-F*.14,0),q.add(lt)}const[Ot,nt]=Gn(G.r,G.c,$,O,this.rows,this.cols),ht=Ho+F*.5;q.position.set(Ot,ht,nt),this.vehiclesGroup.add(q),this.vehicles.set(G.id,{id:G.id,orient:G.orient,length:G.length,baseY:ht,group:q,fromX:Ot,fromZ:nt,toX:Ot,toZ:nt})}}applySnapshot(t,e){const s=t.state,i=t.meta??{},n=t.anim_hint??{};this.solved=!!i.solved||n.type==="solved";const a=Yh(s)!==this.boardSignature||this.vehicles.size===0;a&&this.rebuildBoard(t);const l=new Map;if(Array.isArray(n.moves))for(const u of n.moves)u.id&&Array.isArray(u.from)&&u.from.length===2&&l.set(u.id,u.from);else n.piece&&Array.isArray(n.from)&&n.from.length===2&&l.set(n.piece,n.from);const c=Number.isFinite(e)?e:0,h=a||c<=0||n.type==="idle";for(const u of s.vehicles??[]){const d=this.vehicles.get(u.id);if(!d)continue;const[f,g]=qh(u),[v,m]=Gn(u.r,u.c,g,f,this.rows,this.cols),p=l.get(u.id);if(h)d.fromX=v,d.fromZ=m;else if(p){const[y,x]=Gn(p[0],p[1],g,f,this.rows,this.cols);d.fromX=y,d.fromZ=x}else d.fromX=d.group.position.x,d.fromZ=d.group.position.z;d.toX=v,d.toZ=m}this.animElapsed=0,this.animDuration=h?0:Math.max(.05,c/1e3),this.animDuration===0&&this.syncVehicles(1)}syncVehicles(t){const e=Me(t);for(const s of this.vehicles.values())s.group.position.x=Ft(s.fromX,s.toX,e),s.group.position.z=Ft(s.fromZ,s.toZ,e)}update(t){const e=Number.isFinite(t)&&t>0?t:0;this.clockSec+=e,this.animDuration>0&&this.animElapsed<this.animDuration&&(this.animElapsed=Math.min(this.animDuration,this.animElapsed+e),this.syncVehicles(this.animElapsed/this.animDuration),this.animElapsed>=this.animDuration&&(this.animDuration=0));const s=this.solved?.9+.4*Math.sin(this.clockSec*5.2):.55+.2*Math.sin(this.clockSec*2.4);this.exitStripMat&&(this.exitStripMat.color.setHex(this.solved?1096065:16096779),this.exitStripMat.emissive.setHex(this.solved?3462041:16096779),this.exitStripMat.emissiveIntensity=s),this.gateBeaconMat&&(this.gateBeaconMat.color.setHex(this.solved?3462041:16498468),this.gateBeaconMat.emissive.setHex(this.solved?1096065:16096779),this.gateBeaconMat.emissiveIntensity=s+.15);const i=this.vehicles.get("X");i&&(i.group.position.y=this.solved?i.baseY+Math.abs(Math.sin(this.clockSec*4.5))*.08:i.baseY)}dispose(){pt(this.root),this.root.clear(),be(this.labelMaterials),this.vehicles.clear(),this.exitStripMat=null,this.gateBeaconMat=null}}Ee("rush_hour",()=>new Kv);const Jv="#38bdf8",Qv="#f8fafc",tM="#fbbf24";function Ys(o,t){return`${o},${t}`}function eM(o){return`${o.rows}x${o.cols}`}function sM(o,t,e){const s=new Map;for(const r of o){if(r.kind!=="word")continue;const a=Ys(r.r,r.c);let l=s.get(a);l||(l=[],s.set(a,l)),l.push(r)}const i=new Set,n=(r,a,l,c)=>{const h=s.get(Ys(r,a)),u=s.get(Ys(r+l,a+c)),d=s.get(Ys(r+l*2,a+c*2));if(!h||!u||!d)return;const f=h.some(m=>m.role==="noun"),g=u.some(m=>m.role==="is"&&m.name==="IS"),v=d.some(m=>m.role==="prop"||m.role==="noun");f&&g&&v&&(i.add(Ys(r,a)),i.add(Ys(r+l,a+c)),i.add(Ys(r+l*2,a+c*2)))};for(let r=0;r<t;r++)for(let a=0;a<e;a++)a+2<e&&n(r,a,0,1),r+2<t&&n(r,a,1,0);return i}function iM(o){return o==="is"?Qv:o==="prop"?tM:Jv}function nM(o){return o==="is"?3359061:o==="prop"?4333574:805486}function Vo(o){return o==="is"?14870768:o==="prop"?16498468:3718648}class oM{constructor(){_(this,"root",new tt);_(this,"boardGroup",new tt);_(this,"dynamicGroup",new tt);_(this,"fxGroup",new tt);_(this,"rows",0);_(this,"cols",0);_(this,"boardSignature","");_(this,"visuals",[]);_(this,"fxRings",[]);_(this,"wordMatCache",new Map);_(this,"sharedWordTileGeom",null);_(this,"sharedWordRimGeom",null);_(this,"sharedWordTopGeom",null);_(this,"sharedWallGeom",null);_(this,"sharedRockGeom",null);_(this,"sharedLavaGeom",null);_(this,"sharedFxRingGeom",null);_(this,"sharedWallMat",null);_(this,"sharedRockMat",null);_(this,"sharedLavaMat",null);_(this,"sharedAgentMat",null);_(this,"sharedEyeMat",null);_(this,"sharedKeyMat",null);_(this,"sharedDoorMat",null);_(this,"sharedDoorTrimMat",null);_(this,"sharedFlagPoleMat",null);_(this,"sharedFlagClothMat",null);_(this,"animElapsed",0);_(this,"animDuration",0);_(this,"isSolved",!1);_(this,"softLockFlash",0);_(this,"restartFlash",0);_(this,"clockSec",0);_(this,"bumpDir",new dt(0,0));_(this,"isBlocked",!1);_(this,"youNouns",new Set);_(this,"winNouns",new Set)}init(t,e){xe(t,{backgroundHex:725536,keyPosition:[10,18,12],shadowExtent:14}),t.add(this.root),this.root.add(this.boardGroup),this.root.add(this.dynamicGroup),this.root.add(this.fxGroup),this.initSharedAssets(),this.rebuildBoard(e.state),this.applySnapshot(e,0)}initSharedAssets(){this.sharedWordTileGeom=J(.84,.24,.84,.04,2),this.sharedWordTileGeom.userData.shared=!0,this.sharedWordRimGeom=J(.9,.14,.9,.04,2),this.sharedWordRimGeom.userData.shared=!0,this.sharedWordTopGeom=new he(.76,.76),this.sharedWordTopGeom.userData.shared=!0,this.sharedWallGeom=J(.88,.56,.88,.05,2),this.sharedWallGeom.userData.shared=!0,this.sharedRockGeom=new Al(.32,0),this.sharedRockGeom.userData.shared=!0,this.sharedLavaGeom=J(.92,.14,.92,.03,1),this.sharedLavaGeom.userData.shared=!0,this.sharedFxRingGeom=new jn(.28,.44,24),this.sharedFxRingGeom.userData.shared=!0;const t=e=>(e.userData.shared=!0,e);this.sharedWallMat=t(new U({color:3359061,roughness:.72,metalness:.12})),this.sharedRockMat=t(new U({color:14251782,roughness:.82,metalness:.08})),this.sharedLavaMat=t(new U({color:15680580,emissive:14427686,emissiveIntensity:.65,roughness:.35})),this.sharedAgentMat=t(new U({color:16317180,roughness:.32,metalness:.05})),this.sharedEyeMat=t(new U({color:988970,roughness:.4})),this.sharedKeyMat=t(new U({color:16436245,emissive:13273604,emissiveIntensity:.25,roughness:.25,metalness:.78})),this.sharedDoorMat=t(new U({color:9584654,roughness:.55,metalness:.35})),this.sharedDoorTrimMat=t(new U({color:14251782,roughness:.32,metalness:.65})),this.sharedFlagPoleMat=t(new U({color:14870768,roughness:.35,metalness:.7})),this.sharedFlagClothMat=t(new U({color:1096065,emissive:366185,emissiveIntensity:.35,roughness:.45}))}getCameraPreset(t){const e=t.state,s=Math.max(5,e.rows||8),i=Math.max(5,e.cols||10),n=Math.max(s,i);return{position:[0,n*1.56,n*1.22],target:[0,0,0],fov:42,maxPolarAngle:Math.PI*.47}}gridToWorld(t,e){return[e-(this.cols-1)/2,t-(this.rows-1)/2]}rebuildBoard(t){const e=eM(t);if(e===this.boardSignature)return;this.boardSignature=e,this.rows=Math.max(3,t.rows||8),this.cols=Math.max(3,t.cols||10),pt(this.boardGroup),this.boardGroup.clear();const s=this.cols+.55,i=this.rows+.55,n=new P(J(s,.36,i,.08,2),new U({color:988970,roughness:.8,metalness:.2}));n.position.y=-.22,n.receiveShadow=!0,this.boardGroup.add(n);const r=new U({color:1976635,roughness:.78}),a=new U({color:1515571,roughness:.78}),l=new jt(.96,.06,.96);l.userData.shared=!0,r.userData.shared=!0,a.userData.shared=!0;for(let c=0;c<this.rows;c++)for(let h=0;h<this.cols;h++){const[u,d]=this.gridToWorld(c,h),f=new P(l,(c+h)%2===0?r:a);f.position.set(u,-.02,d),f.receiveShadow=!0,this.boardGroup.add(f)}l.userData.shared=!1,r.userData.shared=!1,a.userData.shared=!1}getWordLabelMaterial(t,e,s){const i=`${e}:${t}:${s?1:0}`,n=this.wordMatCache.get(i);if(n)return n;const r=iM(e),a=_e(128,128,(c,h,u)=>{c.fillStyle=e==="is"?"#1e293b":e==="prop"?"#3b1d06":"#082f49",c.fillRect(0,0,h,u),c.strokeStyle=s?"#fef08a":r,c.lineWidth=s?8:5,c.strokeRect(6,6,h-12,u-12),c.fillStyle=r;const d=t.length>=6?24:t.length>=5?28:t.length>=4?32:42;c.font=`bold ${d}px ui-monospace, SFMono-Regular, Menlo, monospace`,c.textAlign="center",c.textBaseline="middle",c.fillText(t,h/2,u/2+2)}),l=new U({map:a,emissive:new Dt(s?Vo(e):0),emissiveIntensity:s?.35:0,roughness:.42,metalness:.1});return l.userData.shared=!0,this.wordMatCache.set(i,l),l}buildWordVisual(t,e){const s=new tt,i=t.role??"noun",n=new U({color:nM(i),roughness:.42,metalness:.16,emissive:e?Vo(i):0,emissiveIntensity:e?.25:0}),r=new P(this.sharedWordTileGeom,n);r.position.y=.16,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new U({color:e?Vo(i):3359061,emissive:e?Vo(i):0,emissiveIntensity:e?.95:0,roughness:.28,metalness:.25}),l=new P(this.sharedWordRimGeom,a);l.position.y=.08,s.add(l);const c=new P(this.sharedWordTopGeom,this.getWordLabelMaterial(t.name,i,e));return c.rotation.x=-Math.PI/2,c.position.y=.292,s.add(c),{group:s,rimMat:a}}buildEntityVisual(t){const e=new tt;switch(t){case"AGENT":{const s=new P(new re(.22,.28,.44,16),this.sharedAgentMat);s.position.y=.24,s.castShadow=!0,e.add(s);const i=new P(new Re(.2,16,12),this.sharedAgentMat);i.position.y=.52,i.castShadow=!0,e.add(i);const n=new P(new Re(.04,10,8),this.sharedEyeMat);n.position.set(-.075,.55,.17);const r=new P(new Re(.04,10,8),this.sharedEyeMat);r.position.set(.075,.55,.17),e.add(n,r);break}case"WALL":{const s=new P(this.sharedWallGeom,this.sharedWallMat);s.position.y=.29,s.castShadow=!0,s.receiveShadow=!0,e.add(s);break}case"ROCK":{const s=new P(this.sharedRockGeom,this.sharedRockMat);s.position.y=.3,s.scale.set(1.08,.85,1),s.castShadow=!0,s.receiveShadow=!0,e.add(s);break}case"KEY":{const s=new P(new de(.14,.045,10,16),this.sharedKeyMat);s.rotation.x=Math.PI/2,s.position.set(-.14,.28,0),s.castShadow=!0;const i=new P(new jt(.36,.07,.08),this.sharedKeyMat);i.position.set(.14,.28,0),i.castShadow=!0;const n=new P(new jt(.07,.07,.14),this.sharedKeyMat);n.position.set(.24,.28,.09),e.add(s,i,n);break}case"DOOR":{const s=new P(new jt(.8,.72,.24),this.sharedDoorTrimMat);s.position.y=.37,s.castShadow=!0;const i=new P(new jt(.62,.58,.28),this.sharedDoorMat);i.position.y=.35,i.castShadow=!0,e.add(s,i);break}case"FLAG":{const s=new P(new re(.035,.045,.76,10),this.sharedFlagPoleMat);s.position.set(-.18,.39,0),s.castShadow=!0;const i=new P(new jt(.46,.28,.06),this.sharedFlagClothMat);i.position.set(.06,.6,0),i.castShadow=!0,e.add(s,i);break}case"LAVA":{const s=new P(this.sharedLavaGeom,this.sharedLavaMat);s.position.y=.08,s.receiveShadow=!0,e.add(s);break}default:{const s=new P(this.sharedRockGeom,this.sharedRockMat);s.position.y=.28,e.add(s);break}}return e}spawnFxRing(t,e,s){const i=new wi({color:s,transparent:!0,opacity:.9,side:rs}),n=new P(this.sharedFxRingGeom,i),[r,a]=this.gridToWorld(t,e);n.rotation.x=-Math.PI/2,n.position.set(r,.36,a),this.fxGroup.add(n),this.fxRings.push({mesh:n,mat:i,age:0,duration:.5})}applySnapshot(t,e){const s=t.state,i=t.anim_hint??{},n=t.meta??{};this.rebuildBoard(s),this.isSolved=!!(n.solved||i.type==="solved"),this.isBlocked=!!i.blocked,this.youNouns.clear(),this.winNouns.clear();for(const h of Array.isArray(s.active_rules)?s.active_rules:[])h.length===3&&h[1]==="IS"&&(h[2]==="YOU"&&this.youNouns.add(h[0]),h[2]==="WIN"&&this.winNouns.add(h[0]));if(this.bumpDir.set(0,0),this.isBlocked&&i.direction)switch(i.direction.toUpperCase()){case"R":this.bumpDir.set(.2,0);break;case"L":this.bumpDir.set(-.2,0);break;case"D":this.bumpDir.set(0,.2);break;case"U":this.bumpDir.set(0,-.2);break}i.type==="soft_lock"&&(this.softLockFlash=.65),i.type==="restart"&&(this.restartFlash=.5);for(const h of i.transformed??[])this.spawnFxRing(h.r,h.c,3718648);for(const h of i.consumed??[])this.spawnFxRing(h.r,h.c,16498468);for(const h of i.defeated??[])this.spawnFxRing(h.r,h.c,15680580);const r=this.visuals.map(h=>({kind:h.kind,name:h.name,x:h.group.position.x,y:h.group.position.y,z:h.group.position.z,used:!1}));pt(this.dynamicGroup),this.dynamicGroup.clear(),this.visuals=[];const a=Array.isArray(s.objects)?s.objects:[],l=sM(a,this.rows,this.cols),c=new Map;for(const h of a){const u=Ys(h.r,h.c);let d=c.get(u);d||(d=[],c.set(u,d)),d.push(h)}for(const[h,u]of c.entries()){const d=u.length,f=l.has(h);for(let g=0;g<d;g++){const v=u[g],[m,p]=this.gridToWorld(v.r,v.c),y=d>1?g/d*Math.PI*2:0,x=d>1?.16:0,M=m+Math.cos(y)*x,A=p+Math.sin(y)*x,E=d>1?g*.08:0,w=d>1?.78:1;let T,b,S=!1;if(v.kind==="word"){S=f;const O=this.buildWordVisual(v,S);T=O.group,b=O.rimMat}else T=this.buildEntityVisual(v.name);let D=M,G=E,k=A;if(e>0&&i.type!=="restart"&&i.type!=="soft_lock"){let O=-1,$=1/0;for(let B=0;B<r.length;B++){const V=r[B];if(V.used||V.kind!==v.kind||V.name!==v.name)continue;const F=Math.hypot(V.x-M,V.z-A);F<$&&F<=2.2&&($=F,O=B)}if(O>=0){const B=r[O];B.used=!0,D=B.x,G=B.y,k=B.z}}T.position.set(D,G,k),T.scale.setScalar(w),this.dynamicGroup.add(T),this.visuals.push({group:T,rimMat:b,fromX:D,fromY:G,fromZ:k,toX:M,toY:E,toZ:A,baseScale:w,kind:v.kind,name:v.name,r:v.r,c:v.c,isActiveWord:S})}}this.animElapsed=0,this.animDuration=Math.max(0,e/1e3),this.animDuration===0&&this.syncVisuals(1)}syncVisuals(t){const e=Me(t),s=this.isBlocked&&t<1?Math.sin(t*Math.PI):0;for(const i of this.visuals){let n=0,r=0;s>0&&i.kind==="entity"&&this.youNouns.has(i.name)&&(n=this.bumpDir.x*s,r=this.bumpDir.y*s),i.group.position.set(Ft(i.fromX,i.toX,e)+n,Ft(i.fromY,i.toY,e),Ft(i.fromZ,i.toZ,e)+r),i.group.scale.setScalar(i.baseScale)}}update(t){const e=Number.isFinite(t)&&t>0?Math.min(t,.25):0;this.clockSec+=e,this.animDuration>0&&this.animElapsed<this.animDuration?(this.animElapsed=Math.min(this.animDuration,this.animElapsed+e),this.syncVisuals(this.animElapsed/this.animDuration)):this.animDuration>0&&(this.syncVisuals(1),this.animDuration=0),this.softLockFlash>0&&(this.softLockFlash=Math.max(0,this.softLockFlash-e)),this.restartFlash>0&&(this.restartFlash=Math.max(0,this.restartFlash-e));const s=.78+.28*Math.sin(this.clockSec*3.6);for(const n of this.visuals)n.isActiveWord&&n.rimMat&&(n.rimMat.emissiveIntensity=s),this.isSolved&&n.kind==="entity"&&this.winNouns.has(n.name)?n.group.position.y=n.toY+Math.abs(Math.sin(this.clockSec*5))*.14:this.softLockFlash>0&&n.kind==="entity"?n.group.position.y=n.toY+Math.sin(this.softLockFlash*24)*.04:this.restartFlash>0&&(n.group.position.y=n.toY+this.restartFlash*.12);const i=[];for(const n of this.fxRings){if(n.age+=e,n.age>=n.duration){this.fxGroup.remove(n.mesh),n.mat.dispose();continue}const r=n.age/n.duration;n.mesh.scale.setScalar(1+r*.9),n.mat.opacity=(1-r)*.9,i.push(n)}this.fxRings=i}dispose(){pt(this.root),be(this.wordMatCache),this.root.clear(),this.boardGroup.clear(),this.dynamicGroup.clear(),this.fxGroup.clear();const t=[this.sharedWordTileGeom,this.sharedWordRimGeom,this.sharedWordTopGeom,this.sharedWallGeom,this.sharedRockGeom,this.sharedLavaGeom,this.sharedFxRingGeom];for(const s of t)s==null||s.dispose();this.sharedWordTileGeom=null,this.sharedWordRimGeom=null,this.sharedWordTopGeom=null,this.sharedWallGeom=null,this.sharedRockGeom=null,this.sharedLavaGeom=null,this.sharedFxRingGeom=null;const e=[this.sharedWallMat,this.sharedRockMat,this.sharedLavaMat,this.sharedAgentMat,this.sharedEyeMat,this.sharedKeyMat,this.sharedDoorMat,this.sharedDoorTrimMat,this.sharedFlagPoleMat,this.sharedFlagClothMat];for(const s of e)s==null||s.dispose();this.sharedWallMat=null,this.sharedRockMat=null,this.sharedLavaMat=null,this.sharedAgentMat=null,this.sharedEyeMat=null,this.sharedKeyMat=null,this.sharedDoorMat=null,this.sharedDoorTrimMat=null,this.sharedFlagPoleMat=null,this.sharedFlagClothMat=null,this.visuals=[],this.fxRings=[],this.youNouns.clear(),this.winNouns.clear(),this.boardSignature=""}}Ee("baba_is_you",()=>new oM);let _a=null,In=null;const Zh=new Map;class Xn extends Error{constructor(t="Static leaderboard data (data/index.json) was not found."){super(t),this.name="StaticDataMissingError"}}function Ju(){return((typeof window<"u"?window.__PGB_DATA_BASE__:void 0)??".").replace(/\/+$/,"")||"."}async function _r(o=!1){return _a&&!o?_a:(In&&!o||(In=(async()=>{const t=await fetch(`${Ju()}/data/index.json`,{cache:"no-cache"});if(t.status===404)throw new Xn;if(!t.ok)throw new Error(`Failed to fetch data/index.json (${t.status} ${t.statusText})`);const e=t.headers.get("content-type")??"";if(!e.includes("json")&&e.includes("text/html"))throw new Xn;const s=await t.json();return _a=s,s})().finally(()=>{In=null})),In)}async function rM(o,t){const e=Zh.get(o);if(e)return e;const s=Ju(),i=t?`${s}/${t.replace(/^\.?\//,"")}`:`${s}/data/replays/${encodeURIComponent(o)}.json`,n=await fetch(i,{cache:"force-cache"});if(!n.ok)throw new Error(`Failed to load replay for ${o} (${n.status})`);const r=await n.json();return Zh.set(o,r),r}const aM=!1;function lM(o){return((typeof window<"u"?window.__PGB_DATA_BASE__:void 0)??".").replace(/\/+$/,"")==="./v1"?"./v2/#/":"../v2/#/"}function cM(o=aM,t){const e=lM();return`
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="#/">
        <span class="brand-mark">PG</span>
        <span>PureGameBenchmark</span>
        <span class="brand-version brand-version-v1">V1</span>
      </a>
      <nav class="nav-links" aria-label="Primary Navigation">${o?`
        <div class="version-switch" role="group" aria-label="Benchmark Version">
          <a class="version-pill version-pill-v1 active" href="#/" aria-current="page">V1</a>
          <a class="version-pill version-pill-v2" href="${e}">V2</a>
        </div>`:""}
        <a class="nav-link" data-route="leaderboard" href="#/">Leaderboard</a>
        <a class="nav-link" data-route="replay" href="#/replay">3-Way Replay</a>
        <a class="nav-link" href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </nav>
    </header>
    <main class="main-content" id="route-host"></main>
    <footer class="site-footer">
      <span>PureGameBenchmark V1 · Pure Reasoning &amp; Efficiency Evaluation</span>
      <a href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">github.com/PureGameBenchmark/PureGameBenchmark</a>
    </footer>
  </div>
`}function ls(o,t){const e=(t??"").trim();if(e==="PGB"||e==="Claude"||e==="Codex")return e;const s=(o??"").trim().toLowerCase();return s==="claude_code_cli"?"Claude":s==="codex_cli"?"Codex":"PGB"}function _t(o){return(o==null?"":String(o)).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Qe(o){if(!Number.isFinite(o)||o<=0)return"0.0s";if(o<1e3)return`${Math.round(o)}ms`;const t=o/1e3;if(t<60)return`${t.toFixed(1)}s`;const e=Math.floor(t/60),s=t-e*60;if(e<60)return`${e}m ${s.toFixed(0)}s`;const i=Math.floor(e/60),n=e%60;return`${i}h ${n}m`}function Ve(o){return!Number.isFinite(o)||o<=0?"0":o>=1e6?`${(o/1e6).toFixed(2)}M`:o>=1e4?`${(o/1e3).toFixed(1)}k`:o.toLocaleString("en-US")}function Dl(o){return Number.isFinite(o)?`${(o*100).toFixed(1)}%`:"0.0%"}function vr(o){const t=(o||"none").toLowerCase();return`<span class="pill ${t!=="none"?"badge-thinking-max":"badge-thinking-none"}">${_t(t)}</span>`}function ei(o,t){const e=ls(t,o);return`<span class="pill ${e==="Claude"?"badge-agent-claude":e==="Codex"?"badge-agent-codex":"badge-agent-pgb"}">${_t(e)}</span>`}function fl(o,t){return`<span class="pill ${t?"badge-pass":"badge-fail"}">${_t(o||(t?"solved":"failed"))}</span>`}function Gl(o){return o===1?'<span class="medal medal-1">#1</span>':o===2?'<span class="medal medal-2">#2</span>':o===3?'<span class="medal medal-3">#3</span>':`<span class="medal medal-n">#${o}</span>`}function hM(o,t,e,s={}){if(t.length===0){o.innerHTML=`
      <div class="empty-state">
        <div class="empty-title">No matching runs in this cohort</div>
        <p class="empty-sub">Run <code>python run.py --ver 1 run --suite official</code> and <code>python run.py --ver 1 leaderboard build</code>, or switch suite/filter controls above.</p>
      </div>
    `;return}const i=t.map(n=>{var h;const r=Object.values(n.games??{}).some(u=>!u.is_complete),a=s.includeIncomplete&&r?'<span class="pill badge-warn">Partial</span>':"",l=n.llm_type??((h=Object.values(n.games??{})[0])==null?void 0:h.llm_type),c=Math.max(0,Math.min(100,n.pass_rate*100));return`
        <tr>
          <td class="col-rank">${Gl(n.rank)}</td>
          <td class="col-agent">${ei(n.agent,l)}</td>
          <td class="col-model">
            <div class="model-cell">
              <span class="model-name">${_t(n.model)}</span>
              ${vr(n.thinking)}
              ${a}
            </div>
          </td>
          <td class="num">
            <div class="rate-wrap">
              <span>${n.passed_count}/${n.total_count} <strong>(${Dl(n.pass_rate)})</strong></span>
              <div class="mini-bar"><span style="width:${c.toFixed(1)}%"></span></div>
            </div>
          </td>
          <td class="num score-cell">
            <strong>${n.weighted_score.toFixed(2)}</strong>
            <span class="muted">/ ${n.max_weighted_score.toFixed(2)}</span>
          </td>
          <td class="num">
            <div><strong>${Ve(n.total_tokens)}</strong></div>
            <div class="sub-metric" title="Input (incl. cache) / Cache Read / Output">
              in ${Ve(n.total_input_tokens)} · cr ${Ve(n.cache_read_tokens)} · out ${Ve(n.total_output_tokens)}
            </div>
          </td>
          <td class="num">${Qe(n.total_duration_ms)}</td>
          <td class="num">${n.total_steps.toLocaleString("en-US")}</td>
        </tr>
      `}).join("");o.innerHTML=`
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Agent</th>
            <th>Model</th>
            <th class="num">Pass Rate</th>
            <th class="num">Score</th>
            <th class="num">Tokens (incl. cache)</th>
            <th class="num">Duration</th>
            <th class="num">Steps</th>
          </tr>
        </thead>
        <tbody>${i}</tbody>
      </table>
    </div>
  `}function uM(o){var t;return o.llm_type??((t=Object.values(o.games??{})[0])==null?void 0:t.llm_type)}function dM(o){const t=Math.max(0,Math.min(1,o));return t>=.85?"rgba(16, 185, 129, 0.38)":t>=.55?"rgba(234, 179, 8, 0.30)":t>0?"rgba(249, 115, 22, 0.28)":"rgba(239, 68, 68, 0.22)"}function pM(o,t,e){if(t.length===0||e.length===0){o.innerHTML="";return}const s=e.map(n=>`<th title="${_t(n.name)} (${_t(n.category)}, phase ${n.phase})">${_t(n.id)}</th>`).join(""),i=t.map(n=>{const r=uM(n),a=ls(r,n.agent),l=e.map(c=>{var f;const h=(f=n.games)==null?void 0:f[c.id];if(!h)return'<td class="hm-cell hm-empty">—</td>';const u=h.total_count>0?h.passed_count/h.total_count:0;return`<td class="hm-cell" style="background:${dM(u)}">
            <a class="hm-link" href="#/runs/${encodeURIComponent(h.run_id)}" title="${_t(n.model)} [${_t(a)}] (${_t(n.thinking)}) · ${_t(c.name)}: ${h.passed_count}/${h.total_count}">
              <strong>${Math.round(u*100)}%</strong>
              <span>${h.passed_count}/${h.total_count}</span>
            </a>
          </td>`}).join("");return`
        <tr>
          <th class="hm-row-head">
            <span>${_t(n.model)}</span>
            ${ei(n.agent,r)}
            <span class="pill badge-neutral">${_t(n.thinking)}</span>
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
              ${s}
            </tr>
          </thead>
          <tbody>${i}</tbody>
        </table>
      </div>
    </div>
  `}function jh(o){const t=new Map,e=[...o].sort((a,l)=>{const c=a.finished_at??"",h=l.finished_at??"";return c!==h?h.localeCompare(c):l.started_at.localeCompare(a.started_at)});for(const a of e){const l=ls(a.llm_type,a.agent),c=`${a.model}\0${a.thinking}\0${l}\0${a.game_id}`;t.has(c)||t.set(c,a)}const s=new Map;for(const a of t.values()){const l=ls(a.llm_type,a.agent),c=`${a.model}\0${a.thinking}\0${l}`,h=s.get(c)??[];h.push(a),s.set(c,h)}const i=[];for(const a of s.values()){const l=a[0],c=ls(l.llm_type,l.agent),h=a.reduce((w,T)=>w+T.passed_count,0),u=a.reduce((w,T)=>w+T.total_count,0),d=Math.round(a.reduce((w,T)=>w+T.weighted_score,0)*1e4)/1e4,f=Math.round(a.reduce((w,T)=>w+T.max_weighted_score,0)*1e4)/1e4,g=a.reduce((w,T)=>w+T.total_input_tokens,0),v=a.reduce((w,T)=>w+T.cache_read_tokens,0),m=a.reduce((w,T)=>w+T.cache_creation_tokens,0),p=a.reduce((w,T)=>w+T.total_output_tokens,0),y=g+p,x=a.reduce((w,T)=>w+T.total_duration_ms,0),M=a.reduce((w,T)=>w+T.total_steps,0),A=a.reduce((w,T)=>w+T.truncated_levels,0),E={};for(const w of a)E[w.game_id]=w;i.push({rank:0,model:l.model,thinking:l.thinking,agent:c,llm_type:l.llm_type,games_completed:a.length,game_ids:a.map(w=>w.game_id).sort(),batch_ids:Array.from(new Set(a.map(w=>w.batch_id))).sort(),passed_count:h,total_count:u,pass_rate:u>0?h/u:0,weighted_score:d,max_weighted_score:f,total_input_tokens:g,cache_read_tokens:v,cache_creation_tokens:m,total_output_tokens:p,total_tokens:y,total_duration_ms:x,total_steps:M,truncated_levels:A,games:E})}i.sort((a,l)=>l.weighted_score-a.weighted_score||a.total_tokens-l.total_tokens||a.total_duration_ms-l.total_duration_ms||a.total_steps-l.total_steps||a.model.localeCompare(l.model)||a.thinking.localeCompare(l.thinking)||ls(a.llm_type,a.agent).localeCompare(ls(l.llm_type,l.agent)));let n=0,r="";return i.forEach((a,l)=>{const c=`${a.weighted_score}|${a.total_tokens}|${a.total_duration_ms}|${a.total_steps}`;a.rank=c===r?n:l+1,n=a.rank,r=c}),i}function Kh(o,t){const e=r=>{const a=[-r.weighted_score,r.total_tokens,r.total_duration_ms,r.total_steps];return t?[-r.games_completed,...a]:a},s=(r,a)=>{for(let l=0;l<r.length;l++)if(r[l]!==a[l])return r[l]-a[l];return 0};o.sort((r,a)=>s(e(r),e(a))||r.model.localeCompare(a.model)||r.thinking.localeCompare(a.thinking)||ls(r.llm_type,r.agent).localeCompare(ls(a.llm_type,a.agent)));let i=0,n=null;o.forEach((r,a)=>{const l=e(r);r.rank=n!==null&&s(l,n)===0?i:a+1,i=r.rank,n=l})}function fM(o,t){const e=[],s=[];for(const i of o){const n=new Set(i.game_ids);(t.every(r=>n.has(r))?e:s).push({...i})}return Kh(e,!1),Kh(s,!0),{full:e,partial:s}}function mM(){return`
    <section class="panel" id="lb-scoring-panel">
      <div class="panel-head">
        <h3>Evaluation &amp; Scoring Criteria</h3>
        <span class="muted">
          Rules v2.0 · Suite v1.3 ·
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
            <li><strong>Cohort Isolation:</strong> Standings are grouped by <code>(rules_version, game_file_hash)</code>; suite bumps that only add opt-in games stay unified.</li>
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
          <p class="scoring-note">Full standings require completing all 12 core games (<code>is_complete = 1</code>). Agents (<code>PGB</code>, <code>Claude</code>, <code>Codex</code>) are ranked independently.</p>
        </div>
      </div>
    </section>
  `}function gM(o,t){var m,p,y;const s=(t.official_groups&&t.official_groups.length>0?t.official_groups:((m=t.official)==null?void 0:m.groups)??[])[0]??null;let i=[],n=[];if(s){const x=new Set(s.suite_versions&&s.suite_versions.length>0?s.suite_versions:[s.suite_version]);i=t.runs.filter(w=>{if(w.suite_type!=="official"||!w.is_complete||!x.has(w.suite_version)||w.rules_version!==s.rules_version||s.suite_manifest_hash&&w.suite_manifest_hash!==s.suite_manifest_hash)return!1;const T=s.game_file_hashes;if(Object.keys(T).length>0){if(!Object.prototype.hasOwnProperty.call(T,w.game_id))return!1;const b=T[w.game_id];if(b&&w.game_file_hash!==b)return!1}return!0});const M=s.required_game_ids??Object.keys(s.game_file_hashes),A=new Set(M),E=A.size>0?i.filter(w=>A.has(w.game_id)):i;s.partial_leaderboard?n=s.leaderboard:n=fM(s.leaderboard??jh(E),M).full}else i=t.runs.filter(x=>x.suite_type==="official"&&x.is_complete),n=jh(i);const r=n[0]??null,a=n.length>0?[...n].sort((x,M)=>M.weighted_score/Math.max(1,M.total_tokens)-x.weighted_score/Math.max(1,x.total_tokens))[0]:null,l=((p=t.official)==null?void 0:p.suite_version)||t.active_suite_version||"v1.3",c=((y=t.official)==null?void 0:y.rules_version)||t.active_rules_version||"2.0",h=x=>{var M;return x.llm_type??((M=Object.values(x.games??{})[0])==null?void 0:M.llm_type)},u=s&&s.required_game_ids&&s.required_game_ids.length>0?new Set(s.required_game_ids):null,d=u?t.games.filter(x=>u.has(x.id)):t.games,f=r?`${_t(r.thinking)} · ${r.weighted_score.toFixed(2)} pts · ${r.passed_count}/${r.total_count} solved`:"No runs yet";o.innerHTML=`
    <div class="page-stack">
      <section class="hero-strip">
        <div>
          <h1>Benchmark Leaderboard</h1>
          <p class="hero-sub">
            Evaluates 12 puzzle games with randomly generated levels, hidden game names, a 10-minute fail limit, and time-weighted scoring.
          </p>
          <p class="hero-note">Note: Astra and Fable APIs are not included due to budget constraints; Sol is evaluated only via its coding agent plan (Codex).</p>
        </div>
        <div class="hero-actions">
          <a class="btn-ghost" href="https://github.com/PureGameBenchmark/PureGameBenchmark" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
          <a class="btn-primary" href="#/replay">Open 3-Way 3D Replay</a>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Active Cohort</span>
          <strong class="kpi-value">${_t((s==null?void 0:s.suite_version)||l)}</strong>
          <span class="kpi-meta">rules ${_t((s==null?void 0:s.rules_version)||c)}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Ranked Models</span>
          <strong class="kpi-value">${n.length}</strong>
          <span class="kpi-meta">${i.length} run record(s) matched</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Top Score Leader</span>
          <div class="kpi-value-row">
            <strong class="kpi-value" title="${r?_t(`${r.model} [${ls(h(r),r.agent)}] (${r.thinking})`):""}">${r?_t(r.model):"—"}</strong>
            ${r?ei(r.agent,h(r)):""}
          </div>
          <span class="kpi-meta">${f}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Best Score / Token</span>
          <div class="kpi-value-row">
            <strong class="kpi-value" title="${a?_t(`${a.model} [${ls(h(a),a.agent)}] (${a.thinking})`):""}">${a?_t(a.model):"—"}</strong>
            ${a?ei(a.agent,h(a)):""}
          </div>
          <span class="kpi-meta">${a?`${_t(a.thinking)} · ${Ve(a.total_tokens)} tok · ${Qe(a.total_duration_ms)}`:"No runs yet"}</span>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h3>Model Standings</h3>
          <span class="muted">Latest run per (model, thinking, agent, game) in cohort</span>
        </div>
        <div id="lb-table-host"></div>
      </section>

      <section id="lb-heatmap-host"></section>

      ${mM()}
    </div>
  `;const g=o.querySelector("#lb-table-host"),v=o.querySelector("#lb-heatmap-host");hM(g,n,d,{includeIncomplete:!1}),pM(v,n,d)}function _M(o){let t=!1,e=null;o.innerHTML='<div class="loading-box">Loading benchmark leaderboard...</div>';const s=()=>{t||!e||gM(o,e)};return _r().then(i=>{t||(e=i,s())}).catch(i=>{t||(i instanceof Xn?o.innerHTML=`
          <div class="empty-state">
            <div class="empty-title">No Static Leaderboard Export Found</div>
            <p class="empty-sub">Export leaderboard data with <code>pgb leaderboard build</code> to populate this site.</p>
          </div>
        `:o.innerHTML=`<div class="error-banner">${_t(i instanceof Error?i.message:String(i))}</div>`)}),{dispose:()=>{t=!0}}}function Jh(o){return{slot:o,model:"",thinking:"none",llm_type:"",status:"idle",games:[],total_levels:0,completed_levels:0,passed_levels:0,weighted_score:0,max_weighted_score:0,model_input_tokens:0,model_cache_read_tokens:0,model_cache_creation_tokens:0,model_output_tokens:0,model_duration_ms:0,model_steps:0,current_level:null,last_finished_level:null}}class vM{constructor(t={}){_(this,"ws",null);_(this,"callbacks");_(this,"state",{schema_version:1,batch:null,slots:{},ranking:[]});_(this,"lastSeq",0);_(this,"status","disconnected");_(this,"closedByUser",!1);_(this,"reconnectTimer",null);_(this,"reconnectAttempt",0);this.callbacks=t}getState(){return this.state}getStatus(){return this.status}connect(){if(this.closedByUser=!1,this.clearReconnectTimer(),this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;const e=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;this.setStatus("connecting");try{const s=new WebSocket(e);this.ws=s,s.addEventListener("open",()=>{this.reconnectAttempt=0,this.setStatus("connected")}),s.addEventListener("message",i=>{if(typeof i.data=="string")try{const n=JSON.parse(i.data);this.handleEnvelope(n)}catch{}}),s.addEventListener("close",()=>{this.ws=null,this.setStatus("disconnected"),this.closedByUser||this.scheduleReconnect()}),s.addEventListener("error",()=>{this.setStatus("disconnected","WebSocket connection failed")})}catch{this.setStatus("disconnected","WebSocket unavailable"),this.closedByUser||this.scheduleReconnect()}}requestSync(){this.ws&&this.ws.readyState===WebSocket.OPEN?this.ws.send(JSON.stringify({type:"request_sync"})):this.connect()}disconnect(){this.closedByUser=!0,this.clearReconnectTimer(),this.ws&&(this.ws.close(),this.ws=null),this.setStatus("disconnected")}setStatus(t,e){var s,i;this.status=t,(i=(s=this.callbacks).onStatusChange)==null||i.call(s,t,e)}clearReconnectTimer(){this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null)}scheduleReconnect(){this.clearReconnectTimer();const t=Math.min(8e3,1e3*Math.pow(1.5,this.reconnectAttempt));this.reconnectAttempt+=1,this.reconnectTimer=window.setTimeout(()=>{this.closedByUser||this.connect()},t)}ingestEnvelope(t){this.handleEnvelope(t)}handleEnvelope(t){var e,s,i,n;if(t.type==="state_sync"){if(t.seq<this.lastSeq)return;const r=t.payload;this.lastSeq=t.seq,this.state={schema_version:r.schema_version??1,batch:r.batch??null,slots:r.slots??{},ranking:Array.isArray(r.ranking)?r.ranking:[]},(s=(e=this.callbacks).onStateChange)==null||s.call(e,this.state,"state_sync");return}typeof t.seq=="number"&&t.seq<=this.lastSeq&&this.lastSeq>0||(typeof t.seq=="number"&&(this.lastSeq=t.seq),this.applyEvent(t.type,t.payload??{}),(n=(i=this.callbacks).onStateChange)==null||n.call(i,this.state,t.type))}getOrCreateSlot(t){const e=String(t);return this.state.slots[e]||(this.state.slots[e]=Jh(t)),this.state.slots[e]}applyEvent(t,e){var r,a,l,c,h,u;if(t==="batch_started"){this.state.batch={batch_id:String(e.batch_id??""),suite_type:String(e.suite_type??"official"),suite_id:String(e.suite_id??""),suite_version:String(e.suite_version??""),games:e.games??[],models:e.models??[],display_concurrency:Number(e.display_concurrency??1),resumed:!!e.resumed,total_levels:Number(e.total_levels??0),status:"running",interrupted:!1,common_level_keys:null,error:null},this.state.ranking=[];return}if(t==="batch_finished"){this.state.batch||(this.state.batch={batch_id:String(e.batch_id??""),suite_type:"official",suite_id:"",suite_version:"",games:[],models:[],display_concurrency:1,resumed:!1,total_levels:0,status:"complete",interrupted:!1,common_level_keys:null,error:null}),this.state.batch.status=String(e.status??"complete"),this.state.batch.interrupted=!!e.interrupted,this.state.batch.common_level_keys=e.common_level_keys??null,this.state.batch.error=e.error!==void 0&&e.error!==null?String(e.error):null,this.state.ranking=Array.isArray(e.ranking)?e.ranking:[];return}if(e.slot===void 0||e.slot===null)return;const s=Number(e.slot),i=this.getOrCreateSlot(s);if(t==="slot_assigned"){const d=Jh(s);d.model=String(e.model??""),d.thinking=String(e.thinking??"none"),d.llm_type=String(e.llm_type??""),d.status="running",this.state.slots[String(s)]=d;return}if(t==="model_started"){i.model=String(e.model??i.model),i.thinking=String(e.thinking??i.thinking),i.llm_type=String(e.llm_type??i.llm_type),i.games=Array.isArray(e.games)?e.games:i.games,i.total_levels=Number(e.total_levels??i.total_levels),e.passed_count!==void 0&&e.passed_count!==null&&(i.passed_levels=Number(e.passed_count)),e.completed_count!==void 0&&e.completed_count!==null&&(i.completed_levels=Number(e.completed_count)),e.weighted_score!==void 0&&e.weighted_score!==null&&(i.weighted_score=Number(e.weighted_score)),e.max_weighted_score!==void 0&&e.max_weighted_score!==null&&(i.max_weighted_score=Number(e.max_weighted_score)),e.total_input_tokens!==void 0&&e.total_input_tokens!==null&&(i.model_input_tokens=Number(e.total_input_tokens)),e.cache_read_tokens!==void 0&&e.cache_read_tokens!==null&&(i.model_cache_read_tokens=Number(e.cache_read_tokens)),e.cache_creation_tokens!==void 0&&e.cache_creation_tokens!==null&&(i.model_cache_creation_tokens=Number(e.cache_creation_tokens)),e.total_output_tokens!==void 0&&e.total_output_tokens!==null&&(i.model_output_tokens=Number(e.total_output_tokens)),e.total_duration_ms!==void 0&&e.total_duration_ms!==null&&(i.model_duration_ms=Number(e.total_duration_ms)),e.total_steps!==void 0&&e.total_steps!==null&&(i.model_steps=Number(e.total_steps)),i.status="running";return}if(t==="level_started"){const d=Number(e.max_steps??0),f=Number(e.max_tool_calls??0),g=e.snapshot??null;i.model=String(e.model??i.model),i.thinking=String(e.thinking??i.thinking),i.current_level={run_id:String(e.run_id??""),attempt_id:String(e.attempt_id??""),game_id:String(e.game_id??""),level_id:String(e.level_id??""),tier:String(e.tier??""),puzzle_hash:String(e.puzzle_hash??""),level_index:Number(e.level_index??0),levels_total:Number(e.levels_total??0),max_steps:d,max_tool_calls:f,max_chances:Number(e.max_chances??1),max_duration_sec:Number(e.max_duration_sec??0),turn_idx:0,steps_in_chance:0,total_steps:0,tool_calls_used:0,chances_used:1,remaining_calls:f,remaining_steps:d,truncated_turns:0,input_tokens:0,output_tokens:0,turn_input_tokens:0,turn_output_tokens:0,query_preview:"",stream_text:"",last_action:"",last_feedback:"",actions:[],ascii:String(e.ascii??""),snapshot:g,recent_frames:g?[g]:[]},(a=(r=this.callbacks).onFramesQueued)==null||a.call(r,s,g?[g]:[],!0);return}const n=i.current_level;if(t==="turn_started"&&n){n.turn_idx=Number(e.turn_idx??n.turn_idx),n.chances_used=Number(e.chances_used??n.chances_used),n.steps_in_chance=Number(e.steps_in_chance??n.steps_in_chance),n.total_steps=Number(e.total_steps??n.total_steps),n.tool_calls_used=Number(e.tool_calls_used??n.tool_calls_used),n.remaining_calls=Number(e.remaining_calls??n.remaining_calls),n.remaining_steps=Number(e.remaining_steps??n.remaining_steps),n.query_preview=String(e.query_preview??""),n.stream_text="";return}if(t==="token_delta"&&n){const d=String(e.delta??"");d&&(n.stream_text=(n.stream_text+d).slice(-4e3));return}if(t==="token_counts"&&n){n.input_tokens=Number(e.input_tokens??n.input_tokens),n.output_tokens=Number(e.output_tokens??n.output_tokens),n.turn_input_tokens=Number(e.turn_input_tokens??n.turn_input_tokens),n.turn_output_tokens=Number(e.turn_output_tokens??n.turn_output_tokens);return}if(t==="turn_truncated"&&n){n.truncated_turns=Number(e.total_truncated_turns??n.truncated_turns);return}if(t==="frame_emitted"&&n){n.steps_in_chance=Number(e.steps_in_chance??n.steps_in_chance),n.total_steps=Number(e.total_steps??n.total_steps),n.tool_calls_used=Number(e.tool_calls_used??n.tool_calls_used),n.chances_used=Number(e.chances_used??n.chances_used);const d=String(e.action_label??e.tool_name??"");if(d){const g=e.valid===!1?"invalid":"ok";n.last_action=d,n.actions=[...n.actions,`${d} [${g}]`].slice(-5)}e.feedback_preview!==void 0&&(n.last_feedback=String(e.feedback_preview??"")),e.ascii!==void 0&&(n.ascii=String(e.ascii??"")),e.snapshot&&typeof e.snapshot=="object"&&(n.snapshot=e.snapshot);const f=Array.isArray(e.frames)?e.frames:n.snapshot?[n.snapshot]:[];f.length>0&&(n.recent_frames=[...n.recent_frames,...f].slice(-32),(c=(l=this.callbacks).onFramesQueued)==null||c.call(l,s,f));return}if(t==="turn_completed"&&n){e.action_label&&(n.last_action=String(e.action_label)),e.result_summary!==void 0&&(n.last_feedback=String(e.result_summary??"")),n.input_tokens=Number(e.total_input_tokens??n.input_tokens),n.output_tokens=Number(e.total_output_tokens??n.output_tokens),n.total_steps=Number(e.steps??n.total_steps),n.tool_calls_used=Number(e.tool_calls??n.tool_calls_used),n.chances_used=Number(e.chances_used??n.chances_used);return}if(t==="level_finished"){const d=!!e.passed;i.completed_levels+=1,d&&(i.passed_levels+=1),i.weighted_score+=Number(e.score??0);const f=Number(e.input_tokens??0),g=Number(e.cache_read_tokens??0),v=Number(e.cache_creation_tokens??0),m=Number(e.output_tokens??0),p=Number(e.duration_ms??0),y=Number(e.steps??0);i.model_input_tokens+=f,i.model_cache_read_tokens+=g,i.model_cache_creation_tokens+=v,i.model_output_tokens+=m,i.model_duration_ms+=p,i.model_steps+=y,n&&(n.input_tokens=0,n.output_tokens=0,n.turn_input_tokens=0,n.turn_output_tokens=0,n.truncated_turns=Number(e.truncated_turns??n.truncated_turns),e.snapshot&&typeof e.snapshot=="object"&&(n.snapshot=e.snapshot),(u=(h=this.callbacks).onFramesQueued)==null||u.call(h,s,n.snapshot?[n.snapshot]:[],!0)),i.last_finished_level={game_id:String(e.game_id??(n==null?void 0:n.game_id)??""),level_id:String(e.level_id??(n==null?void 0:n.level_id)??""),tier:String(e.tier??(n==null?void 0:n.tier)??""),puzzle_hash:String(e.puzzle_hash??(n==null?void 0:n.puzzle_hash)??""),passed:d,score:Number(e.score??0),terminal:String(e.terminal??""),steps:y,duration_ms:p,input_tokens:f,output_tokens:m};return}t==="model_finished"&&(i.status=String(e.status??"complete"),e.passed_count!==void 0&&(i.passed_levels=Number(e.passed_count)),e.completed_count!==void 0&&(i.completed_levels=Number(e.completed_count)),e.weighted_score!==void 0&&(i.weighted_score=Number(e.weighted_score)),e.max_weighted_score!==void 0&&(i.max_weighted_score=Number(e.max_weighted_score)),e.total_input_tokens!==void 0&&(i.model_input_tokens=Number(e.total_input_tokens)),e.cache_read_tokens!==void 0&&e.cache_read_tokens!==null&&(i.model_cache_read_tokens=Number(e.cache_read_tokens)),e.cache_creation_tokens!==void 0&&e.cache_creation_tokens!==null&&(i.model_cache_creation_tokens=Number(e.cache_creation_tokens)),e.total_output_tokens!==void 0&&(i.model_output_tokens=Number(e.total_output_tokens)),e.total_duration_ms!==void 0&&(i.model_duration_ms=Number(e.total_duration_ms)),e.total_steps!==void 0&&(i.model_steps=Number(e.total_steps)),i.current_level&&(i.current_level.input_tokens=0,i.current_level.output_tokens=0))}}function Qu(o){const t=document.createElement("section");return t.className="pane-card",t.dataset.paneId=o.paneId,t.innerHTML=`
    <header class="pane-header">
      <div class="pane-title-wrap">
        <div class="pane-model-row">
          <strong class="pane-model-name">${_t(o.model||"Waiting...")}</strong>
          ${ei(o.agent,o.llmType)}
          ${vr(o.thinking||"none")}
        </div>
        <div class="pane-subtitle">${_t(o.subtitle??"")}</div>
      </div>
      <div class="pane-header-badge"></div>
    </header>
    <div class="pane-stats-bar"></div>
    <div class="pane-viewport" data-pane-overlay="${_t(o.paneId)}">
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
  `,{rootEl:t,overlayEl:t.querySelector(".pane-viewport"),headerBadgeEl:t.querySelector(".pane-header-badge"),statsEl:t.querySelector(".pane-stats-bar"),statusOverlayEl:t.querySelector(".viewport-status-pill"),truthBoxEl:t.querySelector(".viewport-truth-card"),footerActionEl:t.querySelector(".pane-action-line"),footerStreamEl:t.querySelector(".pane-stream-box"),drawerEl:t.querySelector(".pane-drawer"),drawerBodyEl:t.querySelector(".pane-drawer-body")}}function td(o,t){const e=t.inputTokens+t.outputTokens,s=t.truncatedTurns&&t.truncatedTurns>0?`<span class="stat-pill stat-warn">trunc ${t.truncatedTurns}</span>`:"";o.statsEl.innerHTML=`
    <span class="stat-pill"><strong>Steps</strong> ${_t(t.stepsLabel)}</span>
    <span class="stat-pill"><strong>Calls</strong> ${_t(t.callsLabel)}</span>
    <span class="stat-pill"><strong>Time</strong> ${_t(Qe(t.elapsedMs))}</span>
    <span class="stat-pill" title="Input ${Ve(t.inputTokens)} (Cache Read ${Ve(t.cacheReadTokens??0)}) + Output ${Ve(t.outputTokens)}">
      <strong>Tok</strong> ${_t(Ve(e))}
    </span>
    ${s}
  `}const Qh={type:"change"},Il={type:"start"},ed={type:"end"},Wo=new wl,tu=new qs,MM=Math.cos(70*Jd.DEG2RAD),Ce=new N,Ye=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},va=1e-6;class xM extends gf{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:en.ROTATE,MIDDLE:en.DOLLY,RIGHT:en.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Qs,this._lastTargetPosition=new N,this._quat=new Qs().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lr,this._sphericalDelta=new lr,this._scale=1,this._panOffset=new N,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new N,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wM.bind(this),this._onPointerDown=yM.bind(this),this._onPointerUp=SM.bind(this),this._onContextMenu=PM.bind(this),this._onMouseWheel=TM.bind(this),this._onKeyDown=AM.bind(this),this._onTouchStart=RM.bind(this),this._onTouchMove=CM.bind(this),this._onMouseDown=bM.bind(this),this._onMouseMove=EM.bind(this),this._interceptControlDown=DM.bind(this),this._interceptControlUp=GM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qh),this.update(),this.state=pe.NONE}update(t=null){const e=this.object.position;Ce.copy(e).sub(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromVector3(Ce),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(s)&&isFinite(i)&&(s<-Math.PI?s+=Ye:s>Math.PI&&(s-=Ye),i<-Math.PI?i+=Ye:i>Math.PI&&(i-=Ye),s<=i?this._spherical.theta=Math.max(s,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+i)/2?Math.max(s,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),n=r!=this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ce.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),n=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),n=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Wo.origin.copy(this.object.position),Wo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wo.direction))<MM?this.object.lookAt(this.target):(tu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wo.intersectPlane(tu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),n=!0)}return this._scale=1,this._performCursorZoom=!1,n||this._lastPosition.distanceToSquared(this.object.position)>va||8*(1-this._lastQuaternion.dot(this.object.quaternion))>va||this._lastTargetPosition.distanceToSquared(this.target)>va?(this.dispatchEvent(Qh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ce.setFromMatrixColumn(e,0),Ce.multiplyScalar(-t),this._panOffset.add(Ce)}_panUp(t,e){this.screenSpacePanning===!0?Ce.setFromMatrixColumn(e,1):(Ce.setFromMatrixColumn(e,0),Ce.crossVectors(this.object.up,Ce)),Ce.multiplyScalar(t),this._panOffset.add(Ce)}_pan(t,e){const s=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Ce.copy(i).sub(this.target);let n=Ce.length();n*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*n/s.clientHeight,this.object.matrix),this._panUp(2*e*n/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),i=t-s.left,n=e-s.top,r=s.width,a=s.height;this._mouse.x=i/r*2-1,this._mouse.y=-(n/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(s,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(s,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,n=Math.sqrt(s*s+i*i);this._dollyStart.set(0,n)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),i=.5*(t.pageX+s.x),n=.5*(t.pageY+s.y);this._rotateEnd.set(i,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(s,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,i=t.pageY-e.y,n=Math.sqrt(s*s+i*i);this._dollyEnd.set(0,n),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function yM(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function wM(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function SM(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ed),this.state=pe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bM(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case en.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=pe.DOLLY;break;case en.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=pe.ROTATE}break;case en.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Il)}function EM(o){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function TM(o){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(o.preventDefault(),this.dispatchEvent(Il),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(ed))}function AM(o){this.enabled!==!1&&this._handleKeyDown(o)}function RM(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=pe.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=pe.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Il)}function CM(o){switch(this._trackPointer(o),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=pe.NONE}}function PM(o){this.enabled!==!1&&o.preventDefault()}function DM(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function GM(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Zi={position:[0,6,10],target:[0,0,0],fov:45};function IM(o,t){for(let s=0;s<3;s++)if(Math.abs(o.position[s]-t.position[s])>.001||Math.abs(o.target[s]-t.target[s])>.001)return!0;return Math.abs((o.fov??45)-(t.fov??45))>.001||Math.abs((o.maxPolarAngle??Math.PI*.495)-(t.maxPolarAngle??Math.PI*.495))>.001}class sd{constructor(t,e){_(this,"containerEl");_(this,"canvas");_(this,"glRenderer",null);_(this,"panes",[]);_(this,"resizeObserver");_(this,"rafId",null);_(this,"lastTimeMs",0);_(this,"syncCamera",!1);_(this,"isPropagatingSync",!1);_(this,"onFrameTick");_(this,"webglError",!1);_(this,"tempSpherical",new lr);_(this,"tempOffset",new N);_(this,"handleWindowResize",()=>{this.syncRendererSize()});this.containerEl=t,this.onFrameTick=e,this.canvas=document.createElement("canvas"),this.canvas.className="scissor-webgl-canvas",this.canvas.setAttribute("aria-hidden","true"),this.containerEl.prepend(this.canvas);try{this.glRenderer=new Q_({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.glRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.glRenderer.shadowMap.enabled=!0,this.glRenderer.shadowMap.type=ru,this.glRenderer.toneMapping=lu,this.glRenderer.toneMappingExposure=1.08,this.glRenderer.setClearColor(593693,1)}catch{this.webglError=!0,this.glRenderer=null,this.canvas.style.display="none"}this.resizeObserver=new ResizeObserver(()=>{this.syncRendererSize()}),this.resizeObserver.observe(this.containerEl),window.addEventListener("resize",this.handleWindowResize),this.syncRendererSize(),this.startLoop()}isWebGLAvailable(){return!this.webglError&&this.glRenderer!==null}setSyncCamera(t){this.syncCamera=t}getSyncCamera(){return this.syncCamera}setPanes(t){this.clearPanes();for(const e of t){const s=new Ep,i=new os(45,1,.1,250);i.position.set(...Zi.position);const n=new xM(i,e.overlayEl);n.enableDamping=!0,n.dampingFactor=.08,n.minDistance=2,n.maxDistance=110,n.maxPolarAngle=Math.PI*.495,n.target.set(...Zi.target),n.update();const r={id:e.id,overlayEl:e.overlayEl,scene:s,camera:i,controls:n,rendererImpl:null,gameId:null,defaultPreset:{...Zi},baseDistance:new N(...Zi.position).distanceTo(new N(...Zi.target))};n.addEventListener("change",()=>{!this.syncCamera||this.isPropagatingSync||this.propagateCameraFrom(r)}),this.resizeObserver.observe(e.overlayEl),this.panes.push(r),e.initialSnapshot&&this.updatePaneSnapshot(e.id,e.initialSnapshot,0)}this.syncRendererSize()}getPane(t){return this.panes.find(e=>e.id===t)}updatePaneSnapshot(t,e,s=180){var n;const i=this.getPane(t);if(!(!i||!e)){if(i.gameId!==e.game_id||!i.rendererImpl){i.rendererImpl&&i.rendererImpl.dispose(),this.disposeSceneLights(i.scene),i.scene.clear();const r=ev(e.game_id);r.init(i.scene,e),i.rendererImpl=r,i.gameId=e.game_id;const a=((n=r.getCameraPreset)==null?void 0:n.call(r,e))??Zi;this.applyCameraPreset(i,a)}else if(i.rendererImpl.getCameraPreset){const r=i.rendererImpl.getCameraPreset(e);IM(i.defaultPreset,r)&&(s<=0?this.applyCameraPreset(i,r):i.defaultPreset={position:[...r.position],target:[...r.target],fov:r.fov??45,maxPolarAngle:r.maxPolarAngle??Math.PI*.495})}i.rendererImpl.applySnapshot(e,s)}}resetCameras(){this.isPropagatingSync=!0;try{for(const t of this.panes)this.applyCameraPreset(t,t.defaultPreset)}finally{this.isPropagatingSync=!1}}applyCameraPreset(t,e){t.defaultPreset={position:[...e.position],target:[...e.target],fov:e.fov??45,maxPolarAngle:e.maxPolarAngle??Math.PI*.495},t.camera.fov=t.defaultPreset.fov??45,t.controls.maxPolarAngle=t.defaultPreset.maxPolarAngle??Math.PI*.495,t.camera.position.set(...e.position),t.controls.target.set(...e.target),t.baseDistance=Math.max(1,t.camera.position.distanceTo(t.controls.target)),t.camera.updateProjectionMatrix(),t.controls.update()}propagateCameraFrom(t){this.isPropagatingSync=!0;try{this.tempOffset.subVectors(t.camera.position,t.controls.target),this.tempSpherical.setFromVector3(this.tempOffset);const e=this.tempSpherical.radius/Math.max(1,t.baseDistance);for(const s of this.panes){if(s===t)continue;const i=new lr(Math.max(2,e*s.baseDistance),this.tempSpherical.phi,this.tempSpherical.theta);this.tempOffset.setFromSpherical(i),s.camera.position.copy(s.controls.target).add(this.tempOffset),s.camera.lookAt(s.controls.target),s.controls.update()}}finally{this.isPropagatingSync=!1}}syncRendererSize(){if(!this.glRenderer)return;const t=this.containerEl.getBoundingClientRect(),e=Math.max(1,Math.floor(t.width)),s=Math.max(1,Math.floor(t.height));this.glRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.glRenderer.setSize(e,s,!1)}startLoop(){this.lastTimeMs=performance.now();const t=e=>{const s=Math.min(.1,Math.max(0,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.onFrameTick&&this.onFrameTick(s),this.renderFrame(s),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}renderFrame(t){var s;if(!this.glRenderer)return;const e=this.canvas.getBoundingClientRect();if(!(e.width<=0||e.height<=0)){this.glRenderer.setScissorTest(!1),this.glRenderer.clear(!0,!0,!0),this.glRenderer.setScissorTest(!0);for(const i of this.panes){i.controls.update(),(s=i.rendererImpl)==null||s.update(t);const n=i.overlayEl.getBoundingClientRect();if(n.width<=1||n.height<=1||n.bottom<=e.top||n.top>=e.bottom||n.right<=e.left||n.left>=e.right)continue;const r=n.left-e.left,a=n.top-e.top,l=n.width,c=n.height,h=e.height-(a+c),u=l/c;Math.abs(i.camera.aspect-u)>1e-4&&(i.camera.aspect=u,i.camera.updateProjectionMatrix()),this.glRenderer.setViewport(r,h,l,c),this.glRenderer.setScissor(r,h,l,c),this.glRenderer.clearDepth(),this.glRenderer.render(i.scene,i.camera)}}}disposeSceneLights(t){t.traverse(e=>{var i,n,r,a;const s=e;s.shadow&&((n=(i=s.shadow.map)==null?void 0:i.dispose)==null||n.call(i),(a=(r=s.shadow).dispose)==null||a.call(r))})}clearPanes(){var t;for(const e of this.panes)this.resizeObserver.unobserve(e.overlayEl),e.controls.dispose(),(t=e.rendererImpl)==null||t.dispose(),this.disposeSceneLights(e.scene),e.scene.clear();this.panes=[]}dispose(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.clearPanes(),this.resizeObserver.disconnect(),window.removeEventListener("resize",this.handleWindowResize),this.glRenderer&&(this.glRenderer.dispose(),this.glRenderer=null),this.canvas.remove()}}function LM(o){var y,x,M;let t=!1,e=!1,s=!1,i="",n="";const r=new Map;o.innerHTML=`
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
  `;const a=o.querySelector("#live-ws-badge"),l=o.querySelector("#live-batch-meta"),c=o.querySelector("#live-podium-host"),h=o.querySelector("#live-stage"),u=o.querySelector("#live-grid"),d=new sd(h,A=>{for(const E of r.values())if(E.frameQueue.length!==0&&(E.drainCooldownMs-=A*1e3,E.drainCooldownMs<=0)){const w=E.frameQueue.shift(),T=Math.max(45,Math.min(180,320/Math.max(1,E.frameQueue.length+1)));E.drainCooldownMs=T,E.lastAppliedSnap=w,d.updatePaneSnapshot(`slot-${E.slotId}`,w,T*.85)}});if(!d.isWebGLAvailable()){const A=document.createElement("div");A.className="error-banner",A.textContent="WebGL context is unavailable; live text & token telemetry remain active.",h.prepend(A)}const f=(A,E)=>{t||(A==="connected"?(a.textContent="WS Connected",a.className="pill badge-pass"):A==="connecting"?(a.textContent="Connecting...",a.className="pill badge-warn"):(a.textContent=E?`Disconnected (${E})`:"Disconnected",a.className="pill badge-fail"))},g=A=>{var S;const E=A.batch;if(!E||E.status==="running"||s){c.innerHTML="";return}const T=E.status==="interrupted"||E.interrupted?E.common_level_keys!==null?`<div class="podium-notice is-warn">Interrupted (Ctrl+C): ranked fairly across <strong>${E.common_level_keys.length}</strong> common completed level(s).</div>`:`<div class="podium-notice is-warn">Interrupted (Ctrl+C): batch stopped before completion (${_t(E.batch_id)}).</div>`:E.status==="failed"?`<div class="podium-notice is-fail">Batch failed: ${_t(E.error||"Unknown error")}</div>`:`<div class="podium-notice is-pass">Evaluation batch complete (${_t(E.batch_id)}).</div>`,b=A.ranking.map(D=>`
        <div class="podium-card rank-${D.rank}">
          <div class="podium-top">
            ${Gl(D.rank)}
            <div class="model-cell">
              <strong>${_t(D.model)}</strong>
              ${ei(D.agent,D.llm_type)}
              ${vr(D.thinking)}
            </div>
          </div>
          <div class="podium-score">${D.weighted_score.toFixed(2)} <span>/ ${D.max_weighted_score.toFixed(2)} pts</span></div>
          <div class="podium-stats">
            <span>Pass ${D.passed_count}/${D.evaluated_count} (${Dl(D.pass_rate)})</span>
            <span>Tokens ${Ve(D.total_tokens)} (cr ${Ve(D.cache_read_tokens)})</span>
            <span>Time ${Qe(D.total_duration_ms)} · ${D.total_steps} steps</span>
          </div>
        </div>
      `).join("");c.innerHTML=`
      <section class="panel podium-panel">
        <div class="panel-head">
          <h3>Final Standings (#1 / #2 / #3)</h3>
          <button type="button" class="btn-ghost" id="live-dismiss-podium">Hide Podium</button>
        </div>
        ${T}
        <div class="podium-grid">${b||'<div class="muted">No completed results to rank.</div>'}</div>
      </section>
    `,(S=c.querySelector("#live-dismiss-podium"))==null||S.addEventListener("click",()=>{s=!0,c.innerHTML=""})},v=A=>{const E=A.map(w=>`${w.slot}:${w.model}:${w.thinking}:${w.llm_type??""}:${w.agent??""}`).join(",");if(E!==n){if(n=E,r.clear(),u.innerHTML="",A.length===0){d.setPanes([]),u.className="arena-grid cols-1",u.innerHTML='<div class="empty-state">Connected to <code>/ws</code>. Waiting for batch slots to be assigned...</div>';return}u.className=`arena-grid cols-${Math.min(3,A.length)}`;const w=A.map(T=>{var S,D;const b=Qu({paneId:`slot-${T.slot}`,model:T.model||`Slot ${T.slot}`,thinking:T.thinking||"none",agent:T.agent,llmType:T.llm_type,subtitle:T.current_level?`${T.current_level.game_id} · ${T.current_level.level_id}`:"Idle",showDrawer:!1});return u.appendChild(b.rootEl),r.set(T.slot,{slotId:T.slot,hud:b,lastAppliedSnap:((S=T.current_level)==null?void 0:S.snapshot)??null,lastLevelKey:T.current_level?`${T.current_level.run_id}:${T.current_level.attempt_id}:${T.current_level.level_id}`:"",frameQueue:[],drainCooldownMs:0}),{id:`slot-${T.slot}`,overlayEl:b.overlayEl,initialSnapshot:((D=T.current_level)==null?void 0:D.snapshot)??null}});d.setPanes(w)}for(const w of A){const T=r.get(w.slot);if(!T)continue;const{hud:b}=T,S=b.rootEl.querySelector(".pane-model-name");S&&S.textContent!==(w.model||`Slot ${w.slot}`)&&(S.textContent=w.model||`Slot ${w.slot}`);const D=b.rootEl.querySelector(".pane-subtitle"),G=w.current_level;D&&(D.textContent=G?`${G.game_id} · ${G.level_id} (${G.tier}) · Level ${G.level_index}/${G.levels_total}`:w.last_finished_level?`Last: ${w.last_finished_level.level_id} (${w.last_finished_level.terminal})`:"Waiting for puzzle...");const k=w.status==="complete"?"badge-pass":w.status==="interrupted"||w.status==="failed"?"badge-warn":"badge-neutral";b.headerBadgeEl.innerHTML=`
        <span class="pill ${k}">${_t(w.status)}</span>
        <span class="muted">${w.passed_levels}/${w.completed_levels} solved · ${w.weighted_score.toFixed(2)} pts</span>
      `;const O=w.model_input_tokens+((G==null?void 0:G.input_tokens)??0),$=w.model_output_tokens+((G==null?void 0:G.output_tokens)??0);if(td(b,{stepsLabel:G?`${G.total_steps}/${G.max_steps}`:`${w.model_steps}`,callsLabel:G?`${G.tool_calls_used}/${G.max_tool_calls}`:"—",elapsedMs:w.model_duration_ms,inputTokens:O,cacheReadTokens:w.model_cache_read_tokens,outputTokens:$,truncatedTurns:(G==null?void 0:G.truncated_turns)??0}),G){const B=`${G.run_id}:${G.attempt_id}:${G.level_id}`,V=T.lastLevelKey!==B;T.lastLevelKey=B,G.snapshot&&T.frameQueue.length===0&&T.lastAppliedSnap!==G.snapshot&&(T.lastAppliedSnap=G.snapshot,d.updatePaneSnapshot(`slot-${w.slot}`,G.snapshot,V?0:140))}G?(b.footerActionEl.innerHTML=`
          <span class="action-chip">${_t(G.last_action||`turn ${G.turn_idx}`)}</span>
          <span class="feedback-line">${_t(G.last_feedback||"")}</span>
        `,G.stream_text?(b.footerStreamEl.classList.remove("hidden"),b.footerStreamEl.textContent=G.stream_text.slice(-900),b.footerStreamEl.scrollTop=b.footerStreamEl.scrollHeight):b.footerStreamEl.classList.add("hidden")):(b.footerActionEl.innerHTML='<span class="muted">Idle</span>',b.footerStreamEl.classList.add("hidden"))}},m=A=>{if(t)return;const E=A.batch;E?(E.status!==i&&(E.status==="running"&&(s=!1),i=E.status),l.textContent=`Batch ${E.batch_id} · ${E.suite_type} (${E.suite_version||E.suite_id}) · Games: ${E.games.join(", ")} · Status: ${E.status}`):l.textContent="Connected to /ws — awaiting batch_started event...";const w=Object.values(A.slots).sort((T,b)=>T.slot-b.slot);v(w),g(A)},p=new vM({onStatusChange:f,onStateChange:(A,E)=>{if(E==="state_sync")for(const w of r.values())w.frameQueue=[];m(A)},onFramesQueued:(A,E,w=!1)=>{const T=r.get(A);if(T){if(w){if(T.frameQueue=[],T.drainCooldownMs=0,E.length>0){const b=E[0];T.lastAppliedSnap=b,d.updatePaneSnapshot(`slot-${A}`,b,0)}return}E.length!==0&&(T.frameQueue.push(...E),T.frameQueue.length>48&&(T.frameQueue=T.frameQueue.slice(-48)))}}});return(y=o.querySelector("#live-sync-cam"))==null||y.addEventListener("change",A=>{e=A.target.checked,d.setSyncCamera(e)}),(x=o.querySelector("#live-reset-cam"))==null||x.addEventListener("click",()=>{d.resetCameras()}),(M=o.querySelector("#live-resync"))==null||M.addEventListener("click",()=>{p.requestSync()}),p.connect(),{dispose:()=>{t=!0,p.disconnect(),d.dispose()}}}const NM=[1,2,5,10,30];function UM(o,t,e){var a,l,c,h,u,d,f,g,v;const s=NM.map(m=>`<button type="button" class="btn-seg ${t.speed===m?"active":""}" data-speed="${m}">${m}x</button>`).join(""),i=t.hasHiddenTruth?`<label class="toggle-chip">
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
            ${t.idleSavedLabel?`<em class="saved-tag">${_t(t.idleSavedLabel)}</em>`:""}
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
        <span class="scrubber-readout" id="rc-readout">${_t(t.cursorLabel)}</span>
      </div>
    </div>
  `,(a=o.querySelector("#rc-play"))==null||a.addEventListener("click",()=>e.onTogglePlay()),(l=o.querySelector("#rc-restart"))==null||l.addEventListener("click",()=>e.onRestart()),(c=o.querySelector("#rc-prev"))==null||c.addEventListener("click",()=>e.onStepDelta(-1)),(h=o.querySelector("#rc-next"))==null||h.addEventListener("click",()=>e.onStepDelta(1)),(u=o.querySelector("#rc-reset-cam"))==null||u.addEventListener("click",()=>e.onResetCameras()),o.querySelectorAll("[data-axis]").forEach(m=>{m.addEventListener("click",()=>{const p=m.dataset.axis;e.onAxisModeChange(p)})}),o.querySelectorAll("[data-speed]").forEach(m=>{m.addEventListener("click",()=>{e.onSpeedChange(Number(m.dataset.speed??1))})}),(d=o.querySelector("#rc-compress"))==null||d.addEventListener("change",m=>{e.onToggleCompressIdle(m.target.checked)}),(f=o.querySelector("#rc-sync-cam"))==null||f.addEventListener("change",m=>{e.onToggleSyncCamera(m.target.checked)}),(g=o.querySelector("#rc-reveal-truth"))==null||g.addEventListener("change",m=>{const p=m.target;if(!t.hasHiddenTruth){p.checked=!1;return}e.onToggleRevealTruth(p.checked)}),(v=o.querySelector("#rc-scrubber"))==null||v.addEventListener("input",m=>{const p=Number(m.target.value);e.onScrub(p)})}function eu(o,t){return t?o.filter(e=>e.puzzle_hash===t):[]}function kM(o){const t=[...o].sort((r,a)=>{if(r.passed!==a.passed)return r.passed?-1:1;if(r.duration_ms!==a.duration_ms)return r.duration_ms-a.duration_ms;const l=r.steps??0,c=a.steps??0;if(l!==c)return l-c;const h=(r.input_tokens??0)+(r.output_tokens??0),u=(a.input_tokens??0)+(a.output_tokens??0);return h!==u?h-u:r.attempt_id.localeCompare(a.attempt_id)}),e={};let s=0,i=null,n=null;return t.forEach((r,a)=>{const l=i===r.passed&&n===r.duration_ms?s:a+1;s=l,i=r.passed,n=r.duration_ms,e[r.attempt_id]={attempt_id:r.attempt_id,rank:l,label:`#${l}`,passed:r.passed,duration_ms:r.duration_ms}}),e}function FM(o){if(o.length===0)return[];const t=[...o].sort((s,i)=>s.start-i.start||s.end-i.end),e=[{...t[0]}];for(let s=1;s<t.length;s++){const i=t[s],n=e[e.length-1];i.start<=n.end+1e-6?n.end=Math.max(n.end,i.end):e.push({...i})}return e}function BM(o,t){for(const e of t)if(o>=e.start&&o<=e.end)return!0;return!1}function OM(o,t=800,e){const s=[],i=[],n=new Set([0]);o.forEach((m,p)=>{let y=0;for(const T of m)y=Math.max(y,T.t_start_ms,T.t_llm_end_ms,T.t_end_ms);const x=(e==null?void 0:e[p])??0,M=Math.max(0,y,x);s.push(M),n.add(M);const A=[];let E=0;const w=[...m].sort((T,b)=>T.t_start_ms-b.t_start_ms);for(const T of w){const b=Math.max(0,Math.min(M,T.t_start_ms)),S=Math.max(b,Math.min(M,T.t_llm_end_ms)),D=Math.max(S,Math.min(M,T.t_end_ms));b>E+1e-6&&A.push({start:E,end:b}),S>b+1e-6&&A.push({start:b,end:S}),n.add(b),n.add(S),n.add(D),E=Math.max(E,D)}M>E+1e-6&&A.push({start:E,end:M}),i.push(FM(A))});const r=s.reduce((m,p)=>Math.max(m,p),0);if(r<=0)return{segments:[],totalRawMs:0,totalCompressedMs:0,idleSavedMs:0,toCompressedMs:m=>Math.max(0,m),toRawMs:m=>Math.max(0,m)};const a=Array.from(n).filter(m=>Number.isFinite(m)&&m>=0&&m<=r).sort((m,p)=>m-p),l=[];for(const m of a)(l.length===0||m-l[l.length-1]>1e-6)&&l.push(m);l[l.length-1]<r-1e-6&&l.push(r);const c=[];for(let m=0;m<l.length-1;m++){const p=l[m],y=l[m+1];if(y-p<=1e-6)continue;const x=(p+y)/2;let M=0,A=!0;for(let T=0;T<s.length;T++)if(s[T]>=y-1e-6&&(M+=1,!BM(x,i[T]))){A=!1;break}const E=M>0&&A,w=c[c.length-1];w&&w.isCompressedIdle===E?w.rawEndMs=y:c.push({rawStartMs:p,rawEndMs:y,isCompressedIdle:E})}const h=[];let u=0;for(const m of c){const p=m.rawEndMs-m.rawStartMs;let y=p;if(m.isCompressedIdle){const x=t<=0?Math.min(p,1):Math.min(p,t);y=Math.max(Math.min(p,.5),x)}h.push({rawStartMs:m.rawStartMs,rawEndMs:m.rawEndMs,compressedStartMs:u,compressedEndMs:u+y,isCompressedIdle:m.isCompressedIdle}),u+=y}const d=u,f=Math.max(0,r-d);return{segments:h,totalRawMs:r,totalCompressedMs:d,idleSavedMs:f,toCompressedMs:m=>{if(m<=0||h.length===0)return 0;if(m>=r)return d;for(const p of h)if(m<=p.rawEndMs+1e-9){const y=p.rawEndMs-p.rawStartMs,x=y>0?Math.max(0,Math.min(1,(m-p.rawStartMs)/y)):0;return p.compressedStartMs+x*(p.compressedEndMs-p.compressedStartMs)}return d},toRawMs:m=>{if(m<=0||h.length===0)return 0;if(m>=d)return r;for(const p of h)if(m<=p.compressedEndMs+1e-9){const y=p.compressedEndMs-p.compressedStartMs,x=y>0?Math.max(0,Math.min(1,(m-p.compressedStartMs)/y)):0;return p.rawStartMs+x*(p.rawEndMs-p.rawStartMs)}return r}}}function zM(o){let t=1/0,e=-1,s=!1;for(const i of o)for(const n of i)s=!0,t=Math.min(t,n.turn_idx),e=Math.max(e,n.turn_idx);return s?{minTurnIdx:Math.min(0,t),maxStepCursor:e+1}:{minTurnIdx:0,maxStepCursor:0}}function rn(o,t){return o.frames.length>0?o.frames[o.frames.length-1]:t}function HM(o,t,e,s){if(o.length===0)return{snapshot:s>0?e:t,prevSnapshot:t,turn:null,turnIdx:0,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:s>0};const i=[...o].sort((m,p)=>m.turn_idx-p.turn_idx),n=i[0].turn_idx,r=i[i.length-1].turn_idx;if(s<n)return{snapshot:t,prevSnapshot:t,turn:null,turnIdx:Math.floor(s),subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1};if(s>=r+1){const m=i[i.length-1];let p=t;for(let y=0;y<i.length-1;y++)p=rn(i[y],p);return{snapshot:e,prevSnapshot:m.frames.length>0?rn(m,p):p,turn:m,turnIdx:r,subFrameIndex:Math.max(0,m.frames.length-1),subFrameCount:m.frames.length,localProgress:1,finished:!0}}const a=Math.floor(s),l=Math.max(0,Math.min(.999999,s-a));let c=t,h=null;for(const m of i){if(m.turn_idx===a){h=m;break}m.turn_idx<a&&(c=rn(m,c))}if(!h){const m=i.filter(p=>p.turn_idx<a).pop()??null;return{snapshot:c,prevSnapshot:c,turn:m,turnIdx:a,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1}}const u=h.frames;if(u.length===0)return{snapshot:c,prevSnapshot:c,turn:h,turnIdx:a,subFrameIndex:0,subFrameCount:0,localProgress:1,finished:!1};const d=l*u.length,f=Math.min(u.length-1,Math.floor(d)),g=Math.max(0,Math.min(1,d-f)),v=f===0?c:u[f-1];return{snapshot:u[f],prevSnapshot:v,turn:h,turnIdx:a,subFrameIndex:f,subFrameCount:u.length,localProgress:g,finished:!1}}function VM(o,t,e,s,i){const n=[...o].sort((h,u)=>h.turn_idx-u.turn_idx),r=n.reduce((h,u)=>Math.max(h,u.t_end_ms,u.t_llm_end_ms,u.t_start_ms),0),a=Math.max(r,i??0);if(n.length===0){const h=s>=a&&a>0;return{snapshot:h?e:t,prevSnapshot:t,turn:null,turnIdx:0,isThinking:!h,localProgress:1,finished:h}}if(s>=a){const h=n[n.length-1];return{snapshot:e,prevSnapshot:rn(h,t),turn:h,turnIdx:h.turn_idx,isThinking:!1,localProgress:1,finished:!0}}let l=t;for(let h=0;h<n.length;h++){const u=n[h],d=n[h+1];if(s<u.t_llm_end_ms)return{snapshot:l,prevSnapshot:l,turn:u,turnIdx:u.turn_idx,isThinking:s>=u.t_start_ms,localProgress:1,finished:!1};const f=u.frames,g=Math.max(0,u.t_end_ms-u.t_llm_end_ms),v=d?d.t_llm_end_ms:a,m=f.length>0?Math.max(g,Math.min(800,f.length*140)):g,p=Math.max(u.t_end_ms,Math.min(v,u.t_llm_end_ms+m));if(s<p||!d){if(f.length===0)return{snapshot:l,prevSnapshot:l,turn:u,turnIdx:u.turn_idx,isThinking:!1,localProgress:1,finished:!1};const y=Math.max(1,p-u.t_llm_end_ms),M=Math.max(0,Math.min(.999999,(s-u.t_llm_end_ms)/y))*f.length,A=Math.min(f.length-1,Math.floor(M)),E=Math.max(0,Math.min(1,M-A)),w=A===0?l:f[A-1];return{snapshot:f[A],prevSnapshot:w,turn:u,turnIdx:u.turn_idx,isThinking:!1,localProgress:E,finished:!1}}l=rn(u,l)}const c=n[n.length-1];return{snapshot:e,prevSnapshot:rn(c,t),turn:c,turnIdx:c.turn_idx,isThinking:!1,localProgress:1,finished:!0}}const su=["easy","medium","hard"],iu={solved:"#10b981",out_of_steps:"#f59e0b",out_of_calls:"#fb923c",out_of_chances:"#f97316",deadlock:"#f43f5e",failed_final_attempt:"#ef4444",out_of_time:"#eab308",context_overflow:"#a855f7",empty_response_limit:"#94a3b8",api_error:"#dc2626",interrupted:"#64748b"};function id(o){const t=new Map;return o.forEach((e,s)=>{t.set(`${e.run_id}\0${e.level_id}`,s)}),o.filter((e,s)=>t.get(`${e.run_id}\0${e.level_id}`)===s)}function WM(o,t){const e=new Map;for(const s of o)s.run_id===t&&e.set(s.level_id,s);return Array.from(e.values()).sort((s,i)=>s.level_id.localeCompare(i.level_id))}function $M(o,t,e,s={}){const i=t.runs.find(p=>p.run_id===e);if(!i)return o.innerHTML=`
      <div class="empty-state">
        <div class="empty-title">Run not found: ${_t(e)}</div>
        <a class="btn-ghost" href="#/">Back to Leaderboard</a>
      </div>
    `,!1;const n=s.tierFilter??"all",r=s.statusFilter??"all",a=WM(t.attempts_index,e),l=new Map;for(const p of id(t.attempts_index))p.replay_url&&p.puzzle_hash&&l.set(p.puzzle_hash,(l.get(p.puzzle_hash)??0)+1);const c=new Map;for(const p of a)c.set(p.terminal,(c.get(p.terminal)??0)+1);const h=Math.max(1,a.length),u=Array.from(c.entries()).sort((p,y)=>y[1]-p[1]).map(([p,y])=>{const x=y/h*100,M=iu[p]??"#64748b";return`<div class="term-slice" style="width:${x.toFixed(2)}%;background:${M}" title="${_t(p)}: ${y}"></div>`}).join(""),d=Array.from(c.entries()).sort((p,y)=>y[1]-p[1]).map(([p,y])=>`<span class="term-legend-item"><i style="background:${iu[p]??"#64748b"}"></i>${_t(p)} <strong>${y}</strong></span>`).join(""),f=su.map(p=>{const y=a.filter(E=>E.tier===p);if(y.length===0)return"";const x=y.filter(E=>E.passed).length,M=y.reduce((E,w)=>E+w.steps,0)/y.length,A=y.reduce((E,w)=>E+w.input_tokens+w.output_tokens,0)/y.length;return`
      <div class="kpi-card">
        <span class="kpi-label">Tier: ${_t(p)}</span>
        <strong class="kpi-value">${x}/${y.length}</strong>
        <span class="kpi-meta">Avg ${M.toFixed(1)} steps · ${Ve(A)} tok</span>
      </div>
    `}).join(""),g=a.filter(p=>!(n!=="all"&&p.tier!==n||r==="passed"&&!p.passed||r==="failed"&&p.passed)),v=su.map(p=>{const y=g.filter(M=>M.tier===p);if(y.length===0)return"";const x=y.map(M=>{var D,G,k;const A=M.input_tokens+M.output_tokens,E=l.get(M.puzzle_hash)??0,w=typeof((D=M.extra_metrics)==null?void 0:D.base_score)=="number"&&typeof((G=M.extra_metrics)==null?void 0:G.speed_bonus)=="number"?`<span class="stat-pill" title="Base ${Number(M.extra_metrics.base_score).toFixed(2)} + Speed ${Number(M.extra_metrics.speed_bonus).toFixed(2)}">${M.score.toFixed(2)} pts</span>`:`<span class="stat-pill">${M.score.toFixed(2)} pts</span>`,T=typeof((k=M.extra_metrics)==null?void 0:k.cost)=="number"?`<span class="stat-pill">Cost ${Number(M.extra_metrics.cost).toFixed(0)}</span>`:"",b=M.truncated_turns>0?`<span class="stat-pill stat-warn">trunc ${M.truncated_turns}</span>`:"",S=M.replay_url?`<div class="level-actions">
              <a class="btn-xs btn-primary" href="#/replay?hash=${encodeURIComponent(M.puzzle_hash)}&attempts=${encodeURIComponent(M.attempt_id)}">3D Replay</a>
              ${E>1?`<a class="btn-xs btn-ghost" href="#/replay?hash=${encodeURIComponent(M.puzzle_hash)}">Compare (${E})</a>`:""}
            </div>`:'<span class="muted">No replay file</span>';return`
          <article class="level-card ${M.passed?"is-pass":"is-fail"}">
            <div class="level-card-top">
              <div>
                <strong class="level-id">${_t(M.level_id)}</strong>
                <div class="hash-chip" title="Puzzle Hash: ${_t(M.puzzle_hash)}">#${_t(M.puzzle_hash.slice(0,8))}</div>
              </div>
              ${fl(M.terminal,M.passed)}
            </div>
            <div class="level-metrics">
              ${w}
              <span class="stat-pill">${M.steps} steps</span>
              <span class="stat-pill">${M.tool_calls} calls</span>
              <span class="stat-pill">${Qe(M.duration_ms)}</span>
              <span class="stat-pill">${Ve(A)} tok</span>
              ${T}
              ${b}
            </div>
            ${S}
          </article>
        `}).join("");return`
      <div class="tier-section">
        <h4 class="tier-heading">${_t(p.toUpperCase())} (${y.filter(M=>M.passed).length}/${y.length})</h4>
        <div class="level-grid">${x}</div>
      </div>
    `}).join(""),m=i.total_count>0?i.passed_count/i.total_count:0;return o.innerHTML=`
    <div class="page-stack">
      <div class="breadcrumb-row">
        <a class="btn-ghost" href="#/">← Back to Leaderboard</a>
        <span class="muted">Batch: ${_t(i.batch_id)} · Run: ${_t(i.run_id)}</span>
      </div>

      <section class="hero-strip">
        <div>
          <div class="model-cell">
            <h1>${_t(i.model)}</h1>
            ${ei(i.agent,i.llm_type)}
            ${vr(i.thinking)}
            <span class="pill badge-neutral">${_t(i.game_id)}</span>
            <span class="pill ${i.is_complete?"badge-pass":"badge-warn"}">${i.is_complete?"Complete":_t(i.status)}</span>
          </div>
          <p class="hero-sub">
            Agent: <code>${_t(ls(i.llm_type,i.agent))}</code>${i.llm_type?` (<code>${_t(i.llm_type)}</code>)`:""} ·
            Suite: <code>${_t(i.suite_type)}</code> (${_t(i.suite_version||i.suite_id)}) ·
            Rules <code>${_t(i.rules_version)}</code> ·
            Game hash <code>${_t(i.game_file_hash.slice(0,12))}</code>
          </p>
        </div>
        <div class="run-score-hero">
          <div class="big-score">${i.weighted_score.toFixed(2)} <span>/ ${i.max_weighted_score.toFixed(2)}</span></div>
          <div class="muted">${i.passed_count}/${i.total_count} passed (${Dl(m)}) · ${Qe(i.total_duration_ms)} · ${Ve(i.total_tokens)} tok</div>
        </div>
      </section>

      <section class="kpi-grid">${f}</section>

      <section class="panel">
        <div class="panel-head">
          <h3>Terminal Reason Distribution</h3>
          <span class="muted">${a.length} recorded puzzle attempt(s)</span>
        </div>
        <div class="term-bar">${u}</div>
        <div class="term-legend">${d}</div>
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
              <option value="all" ${r==="all"?"selected":""}>All Outcomes</option>
              <option value="passed" ${r==="passed"?"selected":""}>Passed Only</option>
              <option value="failed" ${r==="failed"?"selected":""}>Failed Only</option>
            </select>
          </div>
        </div>
        ${v||'<div class="empty-state">No puzzle attempts match the active filters.</div>'}
      </section>
    </div>
  `,!0}function XM(o,t){let e=!1,s="all",i="all";return o.innerHTML=`<div class="loading-box">Loading run ${_t(t)}...</div>`,_r().then(n=>{if(e)return;const r=()=>{var l,c;e||!$M(o,n,t,{tierFilter:s,statusFilter:i})||((l=o.querySelector("#rd-tier"))==null||l.addEventListener("change",h=>{s=h.target.value,r()}),(c=o.querySelector("#rd-status"))==null||c.addEventListener("change",h=>{i=h.target.value,r()}))};r()}).catch(n=>{e||(o.innerHTML=`<div class="error-banner">${_t(n instanceof Error?n.message:String(n))}</div>`)}),{dispose:()=>{e=!0}}}const YM=new Set(["atoms","ray_paths","secret_code","secret","mines","mine_coords","mine_positions"]);function qM(o,t,e){if(!e){const s=new Set(YM);if(t)for(const r of Object.keys(t))s.add(r);let i=!1;const n={};for(const[r,a]of Object.entries(o.state))s.has(r)?i=!0:n[r]=a;return i?{...o,state:n}:o}if(!t)return o;if(o.game_id==="blackbox"){const s={...o.state};return Array.isArray(t.atoms)&&(s.atoms=t.atoms),Array.isArray(t.ray_paths)&&(s.ray_paths=t.ray_paths),{...o,state:s}}if(o.game_id==="guess"){const s={...o.state};return Array.isArray(t.secret_code)&&(s.secret_code=t.secret_code),{...o,state:s}}return{...o,state:{...o.state,...t}}}function ZM(){const o=window.location.hash||"",t=o.indexOf("?");if(t<0)return{hash:"",attemptIds:[]};const e=new URLSearchParams(o.slice(t+1)),s=e.get("hash")??"",n=(e.get("attempts")??"").split(",").map(r=>r.trim()).filter(Boolean);return{hash:s,attemptIds:n}}function jM(o,t,e,s){if(e)return{input:s.input_tokens,cacheRead:s.cache_read_tokens,output:s.output_tokens,truncated:s.truncated_turns};let i=0,n=0,r=0,a=0;for(const l of o)l.turn_idx<=t&&(i+=l.input_tokens,n+=l.cache_read_tokens,r+=l.output_tokens,a+=l.truncated_before_turn);return{input:i,cacheRead:n,output:r,truncated:a}}function KM(o){let t=!1,e=null,s=null,i="all",n="all",r="",a=[],l="time",c=5,h=!0,u=!1,d=!1,f=!1,g=0,v=[],m=null,p={},y={minTurnIdx:0,maxStepCursor:0},x=null,M=null,A=null;o.innerHTML='<div class="loading-box">Loading replay index...</div>';const E=()=>l==="step"?Math.max(.01,y.maxStepCursor):h&&m?Math.max(1,m.totalCompressedMs):Math.max(1,(m==null?void 0:m.totalRawMs)??1),w=()=>{if(v.length===0)return"—";if(l==="step")return`Turn ${Math.floor(g)} / ${Math.max(0,Math.ceil(y.maxStepCursor)-1)}`;const B=h&&m?m.toRawMs(g):g,V=(m==null?void 0:m.totalRawMs)??0;return`${Qe(B)} / ${Qe(V)}`},T=()=>{if(!x||t)return;const B=v.some(F=>F.replay.secret_truth!==null),V=l==="time"&&h&&m&&m.idleSavedMs>500?`-${Qe(m.idleSavedMs)} idle`:"";UM(x,{playing:f,axisMode:l,speed:c,compressIdle:h,syncCamera:u,revealTruth:d,hasHiddenTruth:B,cursor:g,maxCursor:E(),cursorLabel:w(),idleSavedLabel:V},{onTogglePlay:()=>{g>=E()-1e-4&&(g=l==="step"?y.minTurnIdx:0),f=!f,T()},onRestart:()=>{f=!1,g=l==="step"?y.minTurnIdx:0,S(!0),T()},onStepDelta:F=>{if(f=!1,l==="step")g=Math.max(y.minTurnIdx,Math.min(y.maxStepCursor,Math.floor(g)+F));else{const q=h&&m?m.toRawMs(g):g,et=Math.max(0,Math.min((m==null?void 0:m.totalRawMs)??0,q+F*1e3));g=h&&m?m.toCompressedMs(et):et}S(!1),T()},onScrub:F=>{f=!1,g=F,S(!1),b()},onAxisModeChange:F=>{F!==l&&(f=!1,l=F,g=l==="step"?y.minTurnIdx:0,S(!0),T())},onSpeedChange:F=>{c=F,T()},onToggleCompressIdle:F=>{const q=h&&m?m.toRawMs(g):g;h=F,g=h&&m?m.toCompressedMs(q):q,S(!1),T()},onToggleSyncCamera:F=>{u=F,e==null||e.setSyncCamera(F),T()},onToggleRevealTruth:F=>{d=F,S(!1),T()},onResetCameras:()=>{e==null||e.resetCameras()}})},b=()=>{if(!x)return;const B=x.querySelector("#rc-scrubber"),V=x.querySelector("#rc-readout");B&&(B.value=String(Math.min(E(),Math.max(0,g)))),V&&(V.textContent=w())},S=B=>{var F;if(v.length===0)return;const V=l==="time"?h&&m?m.toRawMs(g):g:0;for(const q of v){const{replay:et,attempt:mt,hud:vt}=q,Gt=p[mt.attempt_id];let j,ct=0,yt=0,rt=!1,It=!1,K=null;if(l==="step"){const Ot=HM(et.turns,et.initial_snapshot,et.final_snapshot,g);j=Ot.snapshot,ct=Ot.turnIdx,yt=Ot.subFrameIndex,rt=Ot.finished,K=Ot.turn}else{const Ot=VM(et.turns,et.initial_snapshot,et.final_snapshot,V,et.duration_ms);j=Ot.snapshot,ct=Ot.turnIdx,rt=Ot.finished,It=Ot.isThinking,K=Ot.turn}const Mt=`${ct}|${yt}|${rt}|${It}|${d}|${((F=j.anim_hint)==null?void 0:F.type)??""}|${JSON.stringify(j.meta??{})}`;if(Mt!==q.lastRenderKey||j!==q.lastAppliedSnap){if(q.lastRenderKey=Mt,q.lastTurnIdx=ct,j!==q.lastAppliedSnap||d!==q.lastAppliedRevealTruth){const lt=j===q.lastAppliedSnap;q.lastAppliedSnap=j,q.lastAppliedRevealTruth=d;const Et=B||lt?0:Math.max(60,Math.round(280/Math.max(1,c*.4))),gt=qM(j,et.secret_truth,d);e==null||e.updatePaneSnapshot(mt.attempt_id,gt,Et)}const Ot=Gt?`${Gl(Gt.rank)} <span class="muted">(${Qe(Gt.duration_ms)})</span>`:"";vt.headerBadgeEl.innerHTML=`${Ot} ${rt?fl(et.terminal,et.passed):""}`;const nt=l==="step"?rt?et.duration_ms:(K==null?void 0:K.t_end_ms)??0:Math.min(et.duration_ms,V),ht=jM(et.turns,ct,rt,et),L=j.meta??{},kt=typeof L.total_steps=="number"?L.total_steps:typeof L.moves_used=="number"?L.moves_used:rt?et.steps:0;if(td(vt,{stepsLabel:`${kt}${rt?` / ${et.steps}`:""}`,callsLabel:rt?`${et.tool_calls}`:`turn ${ct}`,elapsedMs:nt,inputTokens:ht.input,cacheReadTokens:ht.cacheRead,outputTokens:ht.output,truncatedTurns:ht.truncated}),rt?(vt.statusOverlayEl.textContent=et.passed?`SOLVED · ${Qe(et.duration_ms)}`:`${et.terminal.toUpperCase()} · ${Qe(et.duration_ms)}`,vt.statusOverlayEl.className=`viewport-status-pill ${et.passed?"is-pass":"is-fail"}`):It?(vt.statusOverlayEl.textContent=`Turn ${ct} · Thinking...`,vt.statusOverlayEl.className="viewport-status-pill is-thinking"):vt.statusOverlayEl.className="viewport-status-pill hidden",d&&et.secret_truth!==null?(vt.truthBoxEl.innerHTML=`<strong>Secret Truth</strong><pre>${_t(JSON.stringify(et.secret_truth,null,2))}</pre>`,vt.truthBoxEl.classList.remove("hidden")):vt.truthBoxEl.classList.add("hidden"),K){vt.footerActionEl.innerHTML=`
            <span class="action-chip">${_t(K.action_label||"turn")}</span>
            <span class="feedback-line">${_t(K.result_summary||"")}</span>
          `;const lt=K.tool_calls.map(Et=>`${Et.name}(${JSON.stringify(Et.input)}) -> ${Et.result}`).join(`
`);vt.drawerBodyEl.innerHTML=`
            ${K.reasoning_excerpt?`<div class="excerpt-block"><strong>Reasoning Excerpt</strong><pre>${_t(K.reasoning_excerpt)}</pre></div>`:""}
            ${K.assistant_text_excerpt?`<div class="excerpt-block"><strong>Response Excerpt</strong><pre>${_t(K.assistant_text_excerpt)}</pre></div>`:""}
            ${lt?`<div class="excerpt-block"><strong>Tool Calls</strong><pre>${_t(lt)}</pre></div>`:""}
          `}else vt.footerActionEl.innerHTML='<span class="muted">Initial board state</span>',vt.drawerBodyEl.innerHTML='<span class="muted">Select or advance to a turn to inspect excerpts.</span>'}}};let D=0;const G=B=>{if(B.agent||B.llm_type)return{agent:B.agent,llmType:B.llm_type};const V=s==null?void 0:s.runs.find(F=>F.run_id===B.run_id);return{agent:V==null?void 0:V.agent,llmType:V==null?void 0:V.llm_type}},k=async()=>{if(!s||!A||!M)return;const B=++D,V=eu(s.attempts_index,r).filter(q=>!!q.replay_url),F=a.map(q=>V.find(et=>et.attempt_id===q)).filter(q=>!!q).slice(0,3);if(f=!1,v=[],A.innerHTML="",F.length===0){e==null||e.setPanes([]),A.innerHTML='<div class="empty-state">Select 1 to 3 comparable runs above to launch parallel 3D playback.</div>',m=null,T();return}A.innerHTML=`<div class="loading-box">Fetching ${F.length} replay payload(s)...</div>`;try{const q=await Promise.all(F.map(Gt=>rM(Gt.attempt_id,Gt.replay_url)));if(t||!A||B!==D)return;A.innerHTML="",A.className=`arena-grid cols-${F.length}`;const et=F.map((Gt,j)=>{const ct=q[j],yt=G(Gt),rt=Qu({paneId:Gt.attempt_id,model:Gt.model,thinking:Gt.thinking,agent:yt.agent,llmType:yt.llmType,subtitle:`${Gt.suite_id} · ${Gt.level_id} · #${Gt.puzzle_hash.slice(0,8)}`,showDrawer:!0});return A.appendChild(rt.rootEl),v.push({attempt:Gt,replay:ct,hud:rt,lastRenderKey:"",lastAppliedSnap:null,lastAppliedRevealTruth:d,lastTurnIdx:0}),{id:Gt.attempt_id,overlayEl:rt.overlayEl,initialSnapshot:ct.initial_snapshot}}),mt=q.map(Gt=>Gt.turns),vt=q.map(Gt=>Gt.duration_ms);m=OM(mt,800,vt),p=kM(F),y=zM(mt),g=l==="step"?y.minTurnIdx:0,e==null||e.setPanes(et),e==null||e.setSyncCamera(u),S(!0),T()}catch(q){!t&&A&&B===D&&(A.innerHTML=`<div class="error-banner">${_t(q instanceof Error?q.message:String(q))}</div>`)}},O=()=>{var ct,yt,rt,It;if(t||!s)return;const V=id(s.attempts_index).filter(K=>!!K.replay_url&&!!K.puzzle_hash);if(V.length===0){o.innerHTML=`
        <div class="empty-state">
          <div class="empty-title">No Replays Available Yet</div>
          <p class="empty-sub">Run evaluations with <code>pgb run</code> and export via <code>pgb leaderboard build</code> to populate 3D replays.</p>
          <a class="btn-ghost" href="#/">Back to Leaderboard</a>
        </div>
      `;return}const F=V.filter(K=>!(i!=="all"&&K.suite_type!==i||n!=="all"&&K.game_id!==n)),q=new Map;for(const K of F){const Mt=q.get(K.puzzle_hash);Mt?Mt.attempts.push(K):q.set(K.puzzle_hash,{puzzle_hash:K.puzzle_hash,game_id:K.game_id,level_id:K.level_id,tier:K.tier,suite_type:K.suite_type,suite_id:K.suite_id,attempts:[K]})}const et=Array.from(q.values()).sort((K,Mt)=>Mt.attempts.length-K.attempts.length||K.game_id.localeCompare(Mt.game_id)||K.level_id.localeCompare(Mt.level_id));(!r||!q.has(r))&&(r=((ct=et[0])==null?void 0:ct.puzzle_hash)??"",a=[]);const mt=eu(V,r);a.length===0&&mt.length>0?a=mt.slice(0,3).map(K=>K.attempt_id):a=a.filter(K=>mt.some(Mt=>Mt.attempt_id===K));const vt=Array.from(new Set(V.map(K=>K.game_id))).sort(),Gt=et.map(K=>`<option value="${_t(K.puzzle_hash)}" ${K.puzzle_hash===r?"selected":""}>[${_t(K.game_id)}] ${_t(K.level_id)} · ${_t(K.suite_id)} · #${_t(K.puzzle_hash.slice(0,8))} (${K.attempts.length} run${K.attempts.length>1?"s":""})</option>`).join(""),j=mt.map(K=>{const Mt=a.includes(K.attempt_id),Ot=!Mt&&a.length>=3,nt=G(K);return`
          <label class="candidate-chip ${Mt?"is-selected":""} ${Ot?"is-disabled":""}">
            <input type="checkbox" class="pr-attempt-cb" value="${_t(K.attempt_id)}" ${Mt?"checked":""} ${Ot?"disabled":""} />
            <span class="cand-main">
              <strong>${_t(K.model)}</strong>
              ${ei(nt.agent,nt.llmType)}
              <span class="pill badge-neutral">${_t(K.thinking)}</span>
              ${fl(K.terminal,K.passed)}
            </span>
            <span class="cand-sub">${_t(K.suite_id)} · ${Qe(K.duration_ms)} · ${K.steps} steps · ${Ve(K.input_tokens+K.output_tokens)} tok</span>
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
              ${vt.map(K=>`<option value="${_t(K)}" ${n===K?"selected":""}>${_t(K)}</option>`).join("")}
            </select>
            <select id="pr-puzzle" class="select-input select-wide" aria-label="Puzzle selector by puzzle_hash">
              ${Gt}
            </select>
            <span class="hash-pill" title="Exact puzzle_hash: ${_t(r)}">hash: <code>${_t(r.slice(0,12))}</code></span>
          </div>

          <div class="candidate-strip">
            <div class="candidate-label">Comparable Runs (${mt.length} matching <code>${_t(r.slice(0,8))}</code> · pick 1–3):</div>
            <div class="candidate-grid">${j}</div>
          </div>
        </section>

        <section id="pr-controls-host"></section>

        <section class="arena-stage" id="pr-stage">
          <div class="arena-grid cols-1" id="pr-grid"></div>
        </section>
      </div>
    `,x=o.querySelector("#pr-controls-host"),M=o.querySelector("#pr-stage"),A=o.querySelector("#pr-grid"),M&&(e=new sd(M,K=>{if(!f||v.length===0)return;const Mt=E();if(l==="step"){const Ot=Math.max(.4,c*.35);g=Math.min(Mt,g+K*Ot)}else g=Math.min(Mt,g+K*1e3*c);S(!1),b(),g>=Mt&&(f=!1,T())}),!e.isWebGLAvailable())){const K=document.createElement("div");K.className="error-banner",K.textContent="WebGL context is unavailable in this browser/environment; HUD metrics remain active.",M.prepend(K)}(yt=o.querySelector("#pr-suite"))==null||yt.addEventListener("change",K=>{i=K.target.value,r="",a=[],O()}),(rt=o.querySelector("#pr-game"))==null||rt.addEventListener("change",K=>{n=K.target.value,r="",a=[],O()}),(It=o.querySelector("#pr-puzzle"))==null||It.addEventListener("change",K=>{r=K.target.value,a=[],O()}),o.querySelectorAll(".pr-attempt-cb").forEach(K=>{K.addEventListener("change",()=>{const Mt=K.value;K.checked?!a.includes(Mt)&&a.length<3&&(a=[...a,Mt]):a=a.filter(Ot=>Ot!==Mt),O()})}),k()},$=ZM();return _r().then(B=>{if(!t){if(s=B,$.hash&&(r=$.hash),$.attemptIds.length>0){const V=B.attempts_index.find(F=>F.attempt_id===$.attemptIds[0]);V&&!r&&(r=V.puzzle_hash),a=$.attemptIds.slice(0,3)}O()}}).catch(B=>{t||(B instanceof Xn?o.innerHTML=`
          <div class="empty-state">
            <div class="empty-title">Parallel Replay Is Static-Site Only</div>
            <p class="empty-sub">3-way parallel replay runs on exported static leaderboard sites (<code>pgb leaderboard build</code>). For real-time evaluation monitoring, use the Live Arena.</p>
            <div style="margin-top:1rem;"><a class="btn-primary" href="#/live">Open Live Arena</a></div>
          </div>
        `:o.innerHTML=`<div class="error-banner">${_t(B instanceof Error?B.message:String(B))}</div>`)}),{dispose:()=>{t=!0,f=!1,e==null||e.dispose(),e=null}}}const Mr=document.querySelector("#app");if(!Mr)throw new Error("Root #app element not found");Mr.innerHTML=cM();const $o=Mr.querySelector("#route-host"),JM=Array.from(Mr.querySelectorAll(".nav-link"));let Xs=null;function Xo(o){for(const t of JM)t.classList.toggle("active",t.dataset.route===o)}function nu(){Xs==null||Xs.dispose(),Xs=null;const t=(window.location.hash||"#/").slice(1).split("?")[0]||"/";if(t==="/live"){Xo("live"),Xs=LM($o);return}if(t==="/replay"){Xo("replay"),Xs=KM($o);return}if(t.startsWith("/runs/")){const e=decodeURIComponent(t.slice(6));Xo("leaderboard"),Xs=XM($o,e);return}Xo("leaderboard"),Xs=_M($o)}async function QM(){if(!window.location.hash)try{await _r()}catch(o){o instanceof Xn&&(window.location.hash="#/live")}window.addEventListener("hashchange",nu),nu()}QM();
