(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sr="170",lc=0,$r=1,cc=2,fl=1,uc=2,mn=3,zt=0,Dt=1,Bt=2,kn=0,_i=1,Zr=2,Jr=3,Qr=4,dc=5,Gn=100,hc=101,fc=102,pc=103,mc=104,gc=200,_c=201,vc=202,xc=203,ks=204,Ds=205,Mc=206,bc=207,yc=208,Sc=209,Ec=210,Tc=211,Ac=212,wc=213,Rc=214,Ls=0,Is=1,Us=2,yi=3,Ns=4,Fs=5,Os=6,Bs=7,pl=0,Cc=1,Pc=2,xn=0,kc=1,Dc=2,Lc=3,Ic=4,Uc=5,Nc=6,Fc=7,ml=300,Si=301,Ei=302,zs=303,Hs=304,Wa=306,Ki=1e3,Xn=1001,Gs=1002,nn=1003,Oc=1004,oa=1005,Wt=1006,Ja=1007,qn=1008,bn=1009,gl=1010,_l=1011,$i=1012,Er=1013,Yn=1014,_n=1015,ea=1016,Tr=1017,Ar=1018,Ti=1020,vl=35902,xl=1021,Ml=1022,tn=1023,bl=1024,yl=1025,vi=1026,Ai=1027,Sl=1028,wr=1029,El=1030,Rr=1031,Cr=1033,ka=33776,Da=33777,La=33778,Ia=33779,Vs=35840,Ws=35841,Xs=35842,qs=35843,js=36196,Ys=37492,Ks=37496,$s=37808,Zs=37809,Js=37810,Qs=37811,er=37812,tr=37813,nr=37814,ir=37815,ar=37816,sr=37817,rr=37818,or=37819,lr=37820,cr=37821,Ua=36492,ur=36494,dr=36495,Tl=36283,hr=36284,fr=36285,pr=36286,Bc=3200,zc=3201,Al=0,Hc=1,Pn="",Rt="srgb",Ri="srgb-linear",Xa="linear",tt="srgb",Qn=7680,eo=519,Gc=512,Vc=513,Wc=514,wl=515,Xc=516,qc=517,jc=518,Yc=519,to=35044,no="300 es",vn=2e3,Ba=2001;class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qa=Math.PI/180,mr=180/Math.PI;function ta(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function Kc(i,e){return(i%e+e)%e}function es(i,e,t){return(1-t)*i+t*e}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,a,s,r,o,l,u){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,u)}set(e,t,n,a,s,r,o,l,u){const d=this.elements;return d[0]=e,d[1]=a,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],d=n[4],c=n[7],f=n[2],p=n[5],g=n[8],_=a[0],m=a[3],h=a[6],S=a[1],E=a[4],M=a[7],L=a[2],A=a[5],w=a[8];return s[0]=r*_+o*S+l*L,s[3]=r*m+o*E+l*A,s[6]=r*h+o*M+l*w,s[1]=u*_+d*S+c*L,s[4]=u*m+d*E+c*A,s[7]=u*h+d*M+c*w,s[2]=f*_+p*S+g*L,s[5]=f*m+p*E+g*A,s[8]=f*h+p*M+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return t*r*d-t*o*u-n*s*d+n*o*l+a*s*u-a*r*l}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],c=d*r-o*u,f=o*l-d*s,p=u*s-r*l,g=t*c+n*f+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=c*_,e[1]=(a*u-d*n)*_,e[2]=(o*n-a*r)*_,e[3]=f*_,e[4]=(d*t-a*l)*_,e[5]=(a*s-o*t)*_,e[6]=p*_,e[7]=(n*l-u*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-a*u,a*l,-a*(-u*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ts.makeScale(e,t)),this}rotate(e){return this.premultiply(ts.makeRotation(-e)),this}translate(e,t){return this.premultiply(ts.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ts=new Ge;function Rl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $c(){const i=Zi("canvas");return i.style.display="block",i}const io={};function Vi(i){i in io||(io[i]=!0,console.warn(i))}function Zc(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Jc(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qc(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const $e={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(i.r=Mn(i.r),i.g=Mn(i.g),i.b=Mn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?Xa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ao=[.64,.33,.3,.6,.15,.06],so=[.2126,.7152,.0722],ro=[.3127,.329],oo=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lo=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[Ri]:{primaries:ao,whitePoint:ro,transfer:Xa,toXYZ:oo,fromXYZ:lo,luminanceCoefficients:so,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:ao,whitePoint:ro,transfer:tt,toXYZ:oo,fromXYZ:lo,luminanceCoefficients:so,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}});let ei;class eu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ei===void 0&&(ei=Zi("canvas")),ei.width=e.width,ei.height=e.height;const n=ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Mn(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mn(t[n]/255)*255):t[n]=Mn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tu=0;class Cl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(ns(a[r].image)):s.push(ns(a[r]))}else s=ns(a);n.url=s}return t||(e.images[this.uuid]=n),n}}function ns(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nu=0;class Ct extends Ci{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=Xn,a=Xn,s=Wt,r=qn,o=tn,l=bn,u=Ct.DEFAULT_ANISOTROPY,d=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=ta(),this.name="",this.source=new Cl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=ml;Ct.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,n=0,a=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s;const l=e.elements,u=l[0],d=l[4],c=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(d-f)<.01&&Math.abs(c-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(c+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,M=(p+1)/2,L=(h+1)/2,A=(d+f)/4,w=(c+_)/4,C=(g+m)/4;return E>M&&E>L?E<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(E),a=A/n,s=w/n):M>L?M<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(M),n=A/a,s=C/a):L<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(L),n=w/s,a=C/s),this.set(n,a,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(c-_)*(c-_)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(c-_)/S,this.z=(f-d)/S,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iu extends Ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);const a={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ct(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Cl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends iu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Pl extends Ct{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class au extends Ct{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pi{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let l=n[a+0],u=n[a+1],d=n[a+2],c=n[a+3];const f=s[r+0],p=s[r+1],g=s[r+2],_=s[r+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=d,e[t+3]=c;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(c!==_||l!==f||u!==p||d!==g){let m=1-o;const h=l*f+u*p+d*g+c*_,S=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const L=Math.sqrt(E),A=Math.atan2(L,h*S);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}const M=o*S;if(l=l*m+f*M,u=u*m+p*M,d=d*m+g*M,c=c*m+_*M,m===1-o){const L=1/Math.sqrt(l*l+u*u+d*d+c*c);l*=L,u*=L,d*=L,c*=L}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,a,s,r){const o=n[a],l=n[a+1],u=n[a+2],d=n[a+3],c=s[r],f=s[r+1],p=s[r+2],g=s[r+3];return e[t]=o*g+d*c+l*p-u*f,e[t+1]=l*g+d*f+u*c-o*p,e[t+2]=u*g+d*p+o*f-l*c,e[t+3]=d*g-o*c-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),d=o(a/2),c=o(s/2),f=l(n/2),p=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=f*d*c+u*p*g,this._y=u*p*c-f*d*g,this._z=u*d*g+f*p*c,this._w=u*d*c-f*p*g;break;case"YXZ":this._x=f*d*c+u*p*g,this._y=u*p*c-f*d*g,this._z=u*d*g-f*p*c,this._w=u*d*c+f*p*g;break;case"ZXY":this._x=f*d*c-u*p*g,this._y=u*p*c+f*d*g,this._z=u*d*g+f*p*c,this._w=u*d*c-f*p*g;break;case"ZYX":this._x=f*d*c-u*p*g,this._y=u*p*c+f*d*g,this._z=u*d*g-f*p*c,this._w=u*d*c+f*p*g;break;case"YZX":this._x=f*d*c+u*p*g,this._y=u*p*c+f*d*g,this._z=u*d*g-f*p*c,this._w=u*d*c-f*p*g;break;case"XZY":this._x=f*d*c-u*p*g,this._y=u*p*c-f*d*g,this._z=u*d*g+f*p*c,this._w=u*d*c+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],u=t[2],d=t[6],c=t[10],f=n+o+c;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-u)*p,this._z=(r-a)*p}else if(n>o&&n>c){const p=2*Math.sqrt(1+n-o-c);this._w=(d-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+u)/p}else if(o>c){const p=2*Math.sqrt(1+o-n-c);this._w=(s-u)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+c-n-o);this._w=(r-a)/p,this._x=(s+u)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,u=t._z,d=t._w;return this._x=n*d+r*o+a*u-s*l,this._y=a*d+r*l+s*o-n*u,this._z=s*d+r*u+n*l-a*o,this._w=r*d-n*o-a*l-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,a=this._y,s=this._z,r=this._w;let o=r*e._w+n*e._x+a*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*r+t*this._w,this._x=p*n+t*this._x,this._y=p*a+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const u=Math.sqrt(l),d=Math.atan2(u,o),c=Math.sin((1-t)*d)/u,f=Math.sin(t*d)/u;return this._w=r*c+this._w*f,this._x=n*c+this._x*f,this._y=a*c+this._y*f,this._z=s*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(co.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(co.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*a-o*n),d=2*(o*t-s*a),c=2*(s*n-r*t);return this.x=t+l*u+r*c-o*d,this.y=n+l*d+o*u-s*c,this.z=a+l*c+s*d-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return is.copy(this).projectOnVector(e),this.sub(is)}reflect(e){return this.sub(is.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const is=new k,co=new Pi;class na{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,$t):$t.fromBufferAttribute(s,r),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oi),ca.subVectors(this.max,Oi),ti.subVectors(e.a,Oi),ni.subVectors(e.b,Oi),ii.subVectors(e.c,Oi),En.subVectors(ni,ti),Tn.subVectors(ii,ni),In.subVectors(ti,ii);let t=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-In.z,In.y,En.z,0,-En.x,Tn.z,0,-Tn.x,In.z,0,-In.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-In.y,In.x,0];return!as(t,ti,ni,ii,ca)||(t=[1,0,0,0,1,0,0,0,1],!as(t,ti,ni,ii,ca))?!1:(ua.crossVectors(En,Tn),t=[ua.x,ua.y,ua.z],as(t,ti,ni,ii,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const un=[new k,new k,new k,new k,new k,new k,new k,new k],$t=new k,la=new na,ti=new k,ni=new k,ii=new k,En=new k,Tn=new k,In=new k,Oi=new k,ca=new k,ua=new k,Un=new k;function as(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){Un.fromArray(i,s);const o=a.x*Math.abs(Un.x)+a.y*Math.abs(Un.y)+a.z*Math.abs(Un.z),l=e.dot(Un),u=t.dot(Un),d=n.dot(Un);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}const su=new na,Bi=new k,ss=new k;class qa{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):su.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bi.subVectors(e,this.center);const t=Bi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Bi,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bi.copy(e.center).add(ss)),this.expandByPoint(Bi.copy(e.center).sub(ss))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new k,rs=new k,da=new k,An=new k,os=new k,ha=new k,ls=new k;class Pr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dn.copy(this.origin).addScaledVector(this.direction,t),dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){rs.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),An.copy(this.origin).sub(rs);const s=e.distanceTo(t)*.5,r=-this.direction.dot(da),o=An.dot(this.direction),l=-An.dot(da),u=An.lengthSq(),d=Math.abs(1-r*r);let c,f,p,g;if(d>0)if(c=r*l-o,f=r*o-l,g=s*d,c>=0)if(f>=-g)if(f<=g){const _=1/d;c*=_,f*=_,p=c*(c+r*f+2*o)+f*(r*c+f+2*l)+u}else f=s,c=Math.max(0,-(r*f+o)),p=-c*c+f*(f+2*l)+u;else f=-s,c=Math.max(0,-(r*f+o)),p=-c*c+f*(f+2*l)+u;else f<=-g?(c=Math.max(0,-(-r*s+o)),f=c>0?-s:Math.min(Math.max(-s,-l),s),p=-c*c+f*(f+2*l)+u):f<=g?(c=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(c=Math.max(0,-(r*s+o)),f=c>0?s:Math.min(Math.max(-s,-l),s),p=-c*c+f*(f+2*l)+u);else f=r>0?-s:s,c=Math.max(0,-(r*f+o)),p=-c*c+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),a&&a.copy(rs).addScaledVector(da,f),p}intersectSphere(e,t){dn.subVectors(e.center,this.origin);const n=dn.dot(this.direction),a=dn.dot(dn)-n*n,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,l;const u=1/this.direction.x,d=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,a=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,a=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,dn)!==null}intersectTriangle(e,t,n,a,s){os.subVectors(t,e),ha.subVectors(n,e),ls.crossVectors(os,ha);let r=this.direction.dot(ls),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;An.subVectors(this.origin,e);const l=o*this.direction.dot(ha.crossVectors(An,ha));if(l<0)return null;const u=o*this.direction.dot(os.cross(An));if(u<0||l+u>r)return null;const d=-o*An.dot(ls);return d<0?null:this.at(d/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,a,s,r,o,l,u,d,c,f,p,g,_,m){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,u,d,c,f,p,g,_,m)}set(e,t,n,a,s,r,o,l,u,d,c,f,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=a,h[1]=s,h[5]=r,h[9]=o,h[13]=l,h[2]=u,h[6]=d,h[10]=c,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,a=1/ai.setFromMatrixColumn(e,0).length(),s=1/ai.setFromMatrixColumn(e,1).length(),r=1/ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),u=Math.sin(a),d=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const f=r*d,p=r*c,g=o*d,_=o*c;t[0]=l*d,t[4]=-l*c,t[8]=u,t[1]=p+g*u,t[5]=f-_*u,t[9]=-o*l,t[2]=_-f*u,t[6]=g+p*u,t[10]=r*l}else if(e.order==="YXZ"){const f=l*d,p=l*c,g=u*d,_=u*c;t[0]=f+_*o,t[4]=g*o-p,t[8]=r*u,t[1]=r*c,t[5]=r*d,t[9]=-o,t[2]=p*o-g,t[6]=_+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*d,p=l*c,g=u*d,_=u*c;t[0]=f-_*o,t[4]=-r*c,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*d,t[9]=_-f*o,t[2]=-r*u,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*d,p=r*c,g=o*d,_=o*c;t[0]=l*d,t[4]=g*u-p,t[8]=f*u+_,t[1]=l*c,t[5]=_*u+f,t[9]=p*u-g,t[2]=-u,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,p=r*u,g=o*l,_=o*u;t[0]=l*d,t[4]=_-f*c,t[8]=g*c+p,t[1]=c,t[5]=r*d,t[9]=-o*d,t[2]=-u*d,t[6]=p*c+g,t[10]=f-_*c}else if(e.order==="XZY"){const f=r*l,p=r*u,g=o*l,_=o*u;t[0]=l*d,t[4]=-c,t[8]=u*d,t[1]=f*c+_,t[5]=r*d,t[9]=p*c-g,t[2]=g*c-p,t[6]=o*d,t[10]=_*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ru,e,ou)}lookAt(e,t,n){const a=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),wn.crossVectors(n,Gt),wn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),wn.crossVectors(n,Gt)),wn.normalize(),fa.crossVectors(Gt,wn),a[0]=wn.x,a[4]=fa.x,a[8]=Gt.x,a[1]=wn.y,a[5]=fa.y,a[9]=Gt.y,a[2]=wn.z,a[6]=fa.z,a[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],d=n[1],c=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],h=n[14],S=n[3],E=n[7],M=n[11],L=n[15],A=a[0],w=a[4],C=a[8],y=a[12],x=a[1],R=a[5],B=a[9],O=a[13],j=a[2],Y=a[6],q=a[10],Q=a[14],G=a[3],re=a[7],ie=a[11],pe=a[15];return s[0]=r*A+o*x+l*j+u*G,s[4]=r*w+o*R+l*Y+u*re,s[8]=r*C+o*B+l*q+u*ie,s[12]=r*y+o*O+l*Q+u*pe,s[1]=d*A+c*x+f*j+p*G,s[5]=d*w+c*R+f*Y+p*re,s[9]=d*C+c*B+f*q+p*ie,s[13]=d*y+c*O+f*Q+p*pe,s[2]=g*A+_*x+m*j+h*G,s[6]=g*w+_*R+m*Y+h*re,s[10]=g*C+_*B+m*q+h*ie,s[14]=g*y+_*O+m*Q+h*pe,s[3]=S*A+E*x+M*j+L*G,s[7]=S*w+E*R+M*Y+L*re,s[11]=S*C+E*B+M*q+L*ie,s[15]=S*y+E*O+M*Q+L*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],d=e[2],c=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+s*l*c-a*u*c-s*o*f+n*u*f+a*o*p-n*l*p)+_*(+t*l*p-t*u*f+s*r*f-a*r*p+a*u*d-s*l*d)+m*(+t*u*c-t*o*p-s*r*c+n*r*p+s*o*d-n*u*d)+h*(-a*o*d-t*l*c+t*o*f+a*r*c-n*r*f+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],c=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],S=c*m*u-_*f*u+_*l*p-o*m*p-c*l*h+o*f*h,E=g*f*u-d*m*u-g*l*p+r*m*p+d*l*h-r*f*h,M=d*_*u-g*c*u+g*o*p-r*_*p-d*o*h+r*c*h,L=g*c*l-d*_*l-g*o*f+r*_*f+d*o*m-r*c*m,A=t*S+n*E+a*M+s*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=S*w,e[1]=(_*f*s-c*m*s-_*a*p+n*m*p+c*a*h-n*f*h)*w,e[2]=(o*m*s-_*l*s+_*a*u-n*m*u-o*a*h+n*l*h)*w,e[3]=(c*l*s-o*f*s-c*a*u+n*f*u+o*a*p-n*l*p)*w,e[4]=E*w,e[5]=(d*m*s-g*f*s+g*a*p-t*m*p-d*a*h+t*f*h)*w,e[6]=(g*l*s-r*m*s-g*a*u+t*m*u+r*a*h-t*l*h)*w,e[7]=(r*f*s-d*l*s+d*a*u-t*f*u-r*a*p+t*l*p)*w,e[8]=M*w,e[9]=(g*c*s-d*_*s-g*n*p+t*_*p+d*n*h-t*c*h)*w,e[10]=(r*_*s-g*o*s+g*n*u-t*_*u-r*n*h+t*o*h)*w,e[11]=(d*o*s-r*c*s-d*n*u+t*c*u+r*n*p-t*o*p)*w,e[12]=L*w,e[13]=(d*_*a-g*c*a+g*n*f-t*_*f-d*n*m+t*c*m)*w,e[14]=(g*o*a-r*_*a-g*n*l+t*_*l+r*n*m-t*o*m)*w,e[15]=(r*c*a-d*o*a+d*n*l-t*c*l-r*n*f+t*o*f)*w,this}scale(e){const t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,d=s*o;return this.set(u*r+n,u*o-a*l,u*l+a*o,0,u*o+a*l,d*o+n,d*l-a*r,0,u*l-a*o,d*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,u=s+s,d=r+r,c=o+o,f=s*u,p=s*d,g=s*c,_=r*d,m=r*c,h=o*c,S=l*u,E=l*d,M=l*c,L=n.x,A=n.y,w=n.z;return a[0]=(1-(_+h))*L,a[1]=(p+M)*L,a[2]=(g-E)*L,a[3]=0,a[4]=(p-M)*A,a[5]=(1-(f+h))*A,a[6]=(m+S)*A,a[7]=0,a[8]=(g+E)*w,a[9]=(m-S)*w,a[10]=(1-(f+_))*w,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;let s=ai.set(a[0],a[1],a[2]).length();const r=ai.set(a[4],a[5],a[6]).length(),o=ai.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),e.x=a[12],e.y=a[13],e.z=a[14],Zt.copy(this);const u=1/s,d=1/r,c=1/o;return Zt.elements[0]*=u,Zt.elements[1]*=u,Zt.elements[2]*=u,Zt.elements[4]*=d,Zt.elements[5]*=d,Zt.elements[6]*=d,Zt.elements[8]*=c,Zt.elements[9]*=c,Zt.elements[10]*=c,t.setFromRotationMatrix(Zt),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,a,s,r,o=vn){const l=this.elements,u=2*s/(t-e),d=2*s/(n-a),c=(t+e)/(t-e),f=(n+a)/(n-a);let p,g;if(o===vn)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Ba)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=vn){const l=this.elements,u=1/(t-e),d=1/(n-a),c=1/(r-s),f=(t+e)*u,p=(n+a)*d;let g,_;if(o===vn)g=(r+s)*c,_=-2*c;else if(o===Ba)g=s*c,_=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ai=new k,Zt=new ut,ru=new k(0,0,0),ou=new k(1,1,1),wn=new k,fa=new k,Gt=new k,uo=new ut,ho=new Pi;class ln{constructor(e=0,t=0,n=0,a=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],u=a[5],d=a[9],c=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class kr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lu=0;const fo=new k,si=new Pi,hn=new ut,pa=new k,zi=new k,cu=new k,uu=new Pi,po=new k(1,0,0),mo=new k(0,1,0),go=new k(0,0,1),_o={type:"added"},du={type:"removed"},ri={type:"childadded",child:null},cs={type:"childremoved",child:null};class St extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new k,t=new ln,n=new Pi,a=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ge}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(po,e)}rotateY(e){return this.rotateOnAxis(mo,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return fo.copy(e).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(po,e)}translateY(e){return this.translateOnAxis(mo,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(zi,pa,this.up):hn.lookAt(pa,zi,this.up),this.quaternion.setFromRotationMatrix(hn),a&&(hn.extractRotation(a.matrixWorld),si.setFromRotationMatrix(hn),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_o),ri.child=e,this.dispatchEvent(ri),ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(du),cs.child=e,this.dispatchEvent(cs),cs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_o),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,e,cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,uu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const c=l[u];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),u=r(e.textures),d=r(e.images),c=r(e.shapes),f=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=a,n;function r(o){const l=[];for(const u in o){const d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}}St.DEFAULT_UP=new k(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new k,fn=new k,us=new k,pn=new k,oi=new k,li=new k,vo=new k,ds=new k,hs=new k,fs=new k,ps=new ht,ms=new ht,gs=new ht;class Qt{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Jt.subVectors(e,t),a.cross(Jt);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Jt.subVectors(a,t),fn.subVectors(n,t),us.subVectors(e,t);const r=Jt.dot(Jt),o=Jt.dot(fn),l=Jt.dot(us),u=fn.dot(fn),d=fn.dot(us),c=r*u-o*o;if(c===0)return s.set(0,0,0),null;const f=1/c,p=(u*l-o*d)*f,g=(r*d-o*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,n,a,s,r,o,l){return this.getBarycoord(e,t,n,a,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pn.x),l.addScaledVector(r,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(e,t,n,a,s,r){return ps.setScalar(0),ms.setScalar(0),gs.setScalar(0),ps.fromBufferAttribute(e,t),ms.fromBufferAttribute(e,n),gs.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(ps,s.x),r.addScaledVector(ms,s.y),r.addScaledVector(gs,s.z),r}static isFrontFacing(e,t,n,a){return Jt.subVectors(n,t),fn.subVectors(e,t),Jt.cross(fn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Jt.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return Qt.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return Qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,s=this.c;let r,o;oi.subVectors(a,n),li.subVectors(s,n),ds.subVectors(e,n);const l=oi.dot(ds),u=li.dot(ds);if(l<=0&&u<=0)return t.copy(n);hs.subVectors(e,a);const d=oi.dot(hs),c=li.dot(hs);if(d>=0&&c<=d)return t.copy(a);const f=l*c-d*u;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),t.copy(n).addScaledVector(oi,r);fs.subVectors(e,s);const p=oi.dot(fs),g=li.dot(fs);if(g>=0&&p<=g)return t.copy(s);const _=p*u-l*g;if(_<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(n).addScaledVector(li,o);const m=d*g-p*c;if(m<=0&&c-d>=0&&p-g>=0)return vo.subVectors(s,a),o=(c-d)/(c-d+(p-g)),t.copy(a).addScaledVector(vo,o);const h=1/(m+_+f);return r=_*h,o=f*h,t.copy(n).addScaledVector(oi,r).addScaledVector(li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},ma={h:0,s:0,l:0};function _s(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,a=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,a),this}setHSL(e,t,n,a=$e.workingColorSpace){if(e=Kc(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=_s(r,s,e+1/3),this.g=_s(r,s,e),this.b=_s(r,s,e-1/3)}return $e.toWorkingColorSpace(this,a),this}setStyle(e,t=Rt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){const n=kl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return $e.fromWorkingColorSpace(At.copy(this),e),Math.round(Ot(At.r*255,0,255))*65536+Math.round(Ot(At.g*255,0,255))*256+Math.round(Ot(At.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(At.copy(this),t);const n=At.r,a=At.g,s=At.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,u;const d=(o+r)/2;if(o===r)l=0,u=0;else{const c=r-o;switch(u=d<=.5?c/(r+o):c/(2-r-o),r){case n:l=(a-s)/c+(a<s?6:0);break;case a:l=(s-n)/c+2;break;case s:l=(n-a)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Rt){$e.fromWorkingColorSpace(At.copy(this),e);const t=At.r,n=At.g,a=At.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(ma);const n=es(Rn.h,ma.h,t),a=es(Rn.s,ma.s,t),s=es(Rn.l,ma.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new Ke;Ke.NAMES=kl;let hu=0;class ki extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=ta(),this.name="",this.blending=_i,this.side=zt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ks,this.blendDst=Ds,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==zt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ks&&(n.blendSrc=this.blendSrc),this.blendDst!==Ds&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ft extends ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new k,ga=new qe;class on{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=to,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),a=Ut(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),a=Ut(a,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==to&&(e.usage=this.usage),e}}class Dl extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ll extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}}let fu=0;const qt=new ut,vs=new St,ci=new k,Vt=new na,Hi=new na,yt=new k;class Lt extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rl(e)?Ll:Dl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{for(let n=0,a=t.count;n<a;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const s=t[n];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Hi.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Vt.min,Hi.min),Vt.expandByPoint(yt),yt.addVectors(Vt.max,Hi.max),Vt.expandByPoint(yt)):(Vt.expandByPoint(Hi.min),Vt.expandByPoint(Hi.max))}Vt.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)yt.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(yt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)yt.fromBufferAttribute(o,u),l&&(ci.fromBufferAttribute(e,u),yt.add(ci)),a=Math.max(a,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;const u=new k,d=new k,c=new k,f=new qe,p=new qe,g=new qe,_=new k,m=new k;function h(C,y,x){u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),d.sub(u),c.sub(u),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(c,-p.y).multiplyScalar(R),m.copy(c).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(R),o[C].add(_),o[y].add(_),o[x].add(_),l[C].add(m),l[y].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,y=S.length;C<y;++C){const x=S[C],R=x.start,B=x.count;for(let O=R,j=R+B;O<j;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const E=new k,M=new k,L=new k,A=new k;function w(C){L.fromBufferAttribute(a,C),A.copy(L);const y=o[C];E.copy(y),E.sub(L.multiplyScalar(L.dot(y))).normalize(),M.crossVectors(A,y);const R=M.dot(l[C])<0?-1:1;r.setXYZW(C,E.x,E.y,E.z,R)}for(let C=0,y=S.length;C<y;++C){const x=S[C],R=x.start,B=x.count;for(let O=R,j=R+B;O<j;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const a=new k,s=new k,r=new k,o=new k,l=new k,u=new k,d=new k,c=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),d.subVectors(r,s),c.subVectors(a,s),d.cross(c),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),o.add(d),l.add(d),u.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),d.subVectors(r,s),c.subVectors(a,s),d.cross(c),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,l){const u=o.array,d=o.itemSize,c=o.normalized,f=new u.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let h=0;h<d;h++)f[g++]=u[p++]}return new on(f,d,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],u=e(l,n);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let d=0,c=u.length;d<c;d++){const f=u[d],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const u=r[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const u=n[l];e.data.attributes[l]=u.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let c=0,f=u.length;c<f;c++){const p=u[c];d.push(p.toJSON(e.data))}d.length>0&&(a[l]=d,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const a=e.attributes;for(const u in a){const d=a[u];this.setAttribute(u,d.clone(t))}const s=e.morphAttributes;for(const u in s){const d=[],c=s[u];for(let f=0,p=c.length;f<p;f++)d.push(c[f].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,d=r.length;u<d;u++){const c=r[u];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xo=new ut,Nn=new Pr,_a=new qa,Mo=new k,va=new k,xa=new k,Ma=new k,xs=new k,ba=new k,bo=new k,ya=new k;class Le extends St{constructor(e=new Lt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){ba.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=o[l],c=s[l];d!==0&&(xs.fromBufferAttribute(c,e),r?ba.addScaledVector(xs,d):ba.addScaledVector(xs.sub(t),d))}t.add(ba)}return t}raycast(e,t){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),Nn.copy(e.ray).recast(e.near),!(_a.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(_a,Mo)===null||Nn.origin.distanceToSquared(Mo)>(e.far-e.near)**2))&&(xo.copy(s).invert(),Nn.copy(e.ray).applyMatrix4(xo),!(n.boundingBox!==null&&Nn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Nn)))}_computeIntersections(e,t,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,c=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=r[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,L=E;M<L;M+=3){const A=o.getX(M),w=o.getX(M+1),C=o.getX(M+2);a=Sa(this,h,e,n,u,d,c,A,w,C),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const S=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);a=Sa(this,r,e,n,u,d,c,S,E,M),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=r[m.materialIndex],S=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,L=E;M<L;M+=3){const A=M,w=M+1,C=M+2;a=Sa(this,h,e,n,u,d,c,A,w,C),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const S=m,E=m+1,M=m+2;a=Sa(this,r,e,n,u,d,c,S,E,M),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function pu(i,e,t,n,a,s,r,o){let l;if(e.side===Dt?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,e.side===zt,o),l===null)return null;ya.copy(o),ya.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(ya);return u<t.near||u>t.far?null:{distance:u,point:ya.clone(),object:i}}function Sa(i,e,t,n,a,s,r,o,l,u){i.getVertexPosition(o,va),i.getVertexPosition(l,xa),i.getVertexPosition(u,Ma);const d=pu(i,e,t,n,va,xa,Ma,bo);if(d){const c=new k;Qt.getBarycoord(bo,va,xa,Ma,c),a&&(d.uv=Qt.getInterpolatedAttribute(a,o,l,u,c,new qe)),s&&(d.uv1=Qt.getInterpolatedAttribute(s,o,l,u,c,new qe)),r&&(d.normal=Qt.getInterpolatedAttribute(r,o,l,u,c,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new k,materialIndex:0};Qt.getNormal(va,xa,Ma,f.normal),d.face=f,d.barycoord=c}return d}class $n extends Lt{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],u=[],d=[],c=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,a,r,2),g("x","z","y",1,-1,e,n,-t,a,r,3),g("x","y","z",1,-1,e,t,n,a,s,4),g("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(c,2));function g(_,m,h,S,E,M,L,A,w,C,y){const x=M/w,R=L/C,B=M/2,O=L/2,j=A/2,Y=w+1,q=C+1;let Q=0,G=0;const re=new k;for(let ie=0;ie<q;ie++){const pe=ie*R-O;for(let ye=0;ye<Y;ye++){const Pe=ye*x-B;re[_]=Pe*S,re[m]=pe*E,re[h]=j,u.push(re.x,re.y,re.z),re[_]=0,re[m]=0,re[h]=A>0?1:-1,d.push(re.x,re.y,re.z),c.push(ye/w),c.push(1-ie/C),Q+=1}}for(let ie=0;ie<C;ie++)for(let pe=0;pe<w;pe++){const ye=f+pe+Y*ie,Pe=f+pe+Y*(ie+1),X=f+(pe+1)+Y*(ie+1),ae=f+(pe+1)+Y*ie;l.push(ye,Pe,ae),l.push(Pe,X,ae),G+=6}o.addGroup(p,G,y),p+=G,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function kt(i){const e={};for(let t=0;t<i.length;t++){const n=wi(i[t]);for(const a in n)e[a]=n[a]}return e}function mu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Il(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const gu={clone:wi,merge:kt};var _u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_u,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ul extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new k,yo=new qe,So=new qe;class jt extends Ul{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z)}getViewSize(e,t){return this.getViewBounds(e,yo,So),t.subVectors(So,yo)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qa*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*n/u,a*=r.width/l,n*=r.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ui=-90,di=1;class xu extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new jt(ui,di,e,t);a.layers=this.layers,this.add(a);const s=new jt(ui,di,e,t);s.layers=this.layers,this.add(s);const r=new jt(ui,di,e,t);r.layers=this.layers,this.add(r);const o=new jt(ui,di,e,t);o.layers=this.layers,this.add(o);const l=new jt(ui,di,e,t);l.layers=this.layers,this.add(l);const u=new jt(ui,di,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,l]=t;for(const u of t)this.remove(u);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,u,d]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,s),e.setRenderTarget(n,1,a),e.render(t,r),e.setRenderTarget(n,2,a),e.render(t,o),e.setRenderTarget(n,3,a),e.render(t,l),e.setRenderTarget(n,4,a),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,a),e.render(t,d),e.setRenderTarget(c,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Nl extends Ct{constructor(e,t,n,a,s,r,o,l,u,d){e=e!==void 0?e:[],t=t!==void 0?t:Si,super(e,t,n,a,s,r,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mu extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Nl(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new $n(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:kn});s.uniforms.tEquirect.value=t;const r=new Le(a,s),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=Wt),new xu(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,a){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}}const Ms=new k,bu=new k,yu=new Ge;class zn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=Ms.subVectors(n,t).cross(bu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ms),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yu.getNormalMatrix(e),a=this.coplanarPoint(Ms).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fn=new qa,Ea=new k;class Dr{constructor(e=new zn,t=new zn,n=new zn,a=new zn,s=new zn,r=new zn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn){const n=this.planes,a=e.elements,s=a[0],r=a[1],o=a[2],l=a[3],u=a[4],d=a[5],c=a[6],f=a[7],p=a[8],g=a[9],_=a[10],m=a[11],h=a[12],S=a[13],E=a[14],M=a[15];if(n[0].setComponents(l-s,f-u,m-p,M-h).normalize(),n[1].setComponents(l+s,f+u,m+p,M+h).normalize(),n[2].setComponents(l+r,f+d,m+g,M+S).normalize(),n[3].setComponents(l-r,f-d,m-g,M-S).normalize(),n[4].setComponents(l-o,f-c,m-_,M-E).normalize(),t===vn)n[5].setComponents(l+o,f+c,m+_,M+E).normalize();else if(t===Ba)n[5].setComponents(o,c,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(e){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Ea.x=a.normal.x>0?e.max.x:e.min.x,Ea.y=a.normal.y>0?e.max.y:e.min.y,Ea.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fl(){let i=null,e=!1,t=null,n=null;function a(s,r){t(s,r),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Su(i){const e=new WeakMap;function t(o,l){const u=o.array,d=o.usage,c=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,d),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,l,u){const d=l.array,c=l.updateRanges;if(i.bindBuffer(u,o),c.length===0)i.bufferSubData(u,0,d);else{c.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<c.length;p++){const g=c[f],_=c[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,c[f]=_)}c.length=f+1;for(let p=0,g=c.length;p<g;p++){const _=c[p];i.bufferSubData(u,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:a,remove:s,update:r}}class en extends Lt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(a),u=o+1,d=l+1,c=e/o,f=t/l,p=[],g=[],_=[],m=[];for(let h=0;h<d;h++){const S=h*f-r;for(let E=0;E<u;E++){const M=E*c-s;g.push(M,-S,0),_.push(0,0,1),m.push(E/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<o;S++){const E=S+u*h,M=S+u*(h+1),L=S+1+u*(h+1),A=S+1+u*h;p.push(E,M,A),p.push(M,L,A)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.widthSegments,e.heightSegments)}}var Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,Au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ju=`#define PI 3.141592653589793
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
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dd=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,md=`uniform bool receiveShadow;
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
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,_d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bd=`PhysicalMaterial material;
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
#endif`,yd=`struct PhysicalMaterial {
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
}`,Sd=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ld=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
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
#endif`,jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,th=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ih=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ah=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lh=`float getShadowMask() {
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
}`,ch=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uh=`#ifdef USE_SKINNING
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
#endif`,dh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hh=`#ifdef USE_SKINNING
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
#endif`,fh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ph=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_h=`#ifdef USE_TRANSMISSION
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
#endif`,vh=`#ifdef USE_TRANSMISSION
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
#endif`,xh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eh=`uniform sampler2D t2D;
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
}`,Th=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ah=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ch=`#include <common>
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
}`,Ph=`#if DEPTH_PACKING == 3200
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
}`,kh=`#define DISTANCE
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
}`,Dh=`#define DISTANCE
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
}`,Lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ih=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uh=`uniform float scale;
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
}`,Nh=`uniform vec3 diffuse;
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
}`,Fh=`#include <common>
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
}`,Oh=`uniform vec3 diffuse;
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
}`,Bh=`#define LAMBERT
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
}`,zh=`#define LAMBERT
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
}`,Hh=`#define MATCAP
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
}`,Gh=`#define MATCAP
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
}`,Vh=`#define NORMAL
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
}`,Wh=`#define NORMAL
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
}`,Xh=`#define PHONG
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
}`,qh=`#define PHONG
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
}`,jh=`#define STANDARD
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
}`,Yh=`#define STANDARD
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
}`,Kh=`#define TOON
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
}`,$h=`#define TOON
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
}`,Zh=`uniform float size;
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
}`,Jh=`uniform vec3 diffuse;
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
}`,Qh=`#include <common>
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
}`,ef=`uniform vec3 color;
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
}`,tf=`uniform float rotation;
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
}`,nf=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:Au,alphamap_pars_fragment:wu,alphatest_fragment:Ru,alphatest_pars_fragment:Cu,aomap_fragment:Pu,aomap_pars_fragment:ku,batching_pars_vertex:Du,batching_vertex:Lu,begin_vertex:Iu,beginnormal_vertex:Uu,bsdfs:Nu,iridescence_fragment:Fu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:Bu,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Gu,color_fragment:Vu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:qu,common:ju,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:Ku,displacementmap_pars_vertex:$u,displacementmap_vertex:Zu,emissivemap_fragment:Ju,emissivemap_pars_fragment:Qu,colorspace_fragment:ed,colorspace_pars_fragment:td,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:ad,envmap_pars_vertex:sd,envmap_physical_pars_fragment:gd,envmap_vertex:rd,fog_vertex:od,fog_pars_vertex:ld,fog_fragment:cd,fog_pars_fragment:ud,gradientmap_pars_fragment:dd,lightmap_pars_fragment:hd,lights_lambert_fragment:fd,lights_lambert_pars_fragment:pd,lights_pars_begin:md,lights_toon_fragment:_d,lights_toon_pars_fragment:vd,lights_phong_fragment:xd,lights_phong_pars_fragment:Md,lights_physical_fragment:bd,lights_physical_pars_fragment:yd,lights_fragment_begin:Sd,lights_fragment_maps:Ed,lights_fragment_end:Td,logdepthbuf_fragment:Ad,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Cd,map_fragment:Pd,map_pars_fragment:kd,map_particle_fragment:Dd,map_particle_pars_fragment:Ld,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Ud,morphinstance_vertex:Nd,morphcolor_vertex:Fd,morphnormal_vertex:Od,morphtarget_pars_vertex:Bd,morphtarget_vertex:zd,normal_fragment_begin:Hd,normal_fragment_maps:Gd,normal_pars_fragment:Vd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:jd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:Kd,iridescence_pars_fragment:$d,opaque_fragment:Zd,packing:Jd,premultiplied_alpha_fragment:Qd,project_vertex:eh,dithering_fragment:th,dithering_pars_fragment:nh,roughnessmap_fragment:ih,roughnessmap_pars_fragment:ah,shadowmap_pars_fragment:sh,shadowmap_pars_vertex:rh,shadowmap_vertex:oh,shadowmask_pars_fragment:lh,skinbase_vertex:ch,skinning_pars_vertex:uh,skinning_vertex:dh,skinnormal_vertex:hh,specularmap_fragment:fh,specularmap_pars_fragment:ph,tonemapping_fragment:mh,tonemapping_pars_fragment:gh,transmission_fragment:_h,transmission_pars_fragment:vh,uv_pars_fragment:xh,uv_pars_vertex:Mh,uv_vertex:bh,worldpos_vertex:yh,background_vert:Sh,background_frag:Eh,backgroundCube_vert:Th,backgroundCube_frag:Ah,cube_vert:wh,cube_frag:Rh,depth_vert:Ch,depth_frag:Ph,distanceRGBA_vert:kh,distanceRGBA_frag:Dh,equirect_vert:Lh,equirect_frag:Ih,linedashed_vert:Uh,linedashed_frag:Nh,meshbasic_vert:Fh,meshbasic_frag:Oh,meshlambert_vert:Bh,meshlambert_frag:zh,meshmatcap_vert:Hh,meshmatcap_frag:Gh,meshnormal_vert:Vh,meshnormal_frag:Wh,meshphong_vert:Xh,meshphong_frag:qh,meshphysical_vert:jh,meshphysical_frag:Yh,meshtoon_vert:Kh,meshtoon_frag:$h,points_vert:Zh,points_frag:Jh,shadow_vert:Qh,shadow_frag:ef,sprite_vert:tf,sprite_frag:nf},fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},rn={basic:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:kt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:kt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:kt([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:kt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:kt([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:kt([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:kt([fe.common,fe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:kt([fe.lights,fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};rn.physical={uniforms:kt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ta={r:0,b:0,g:0},On=new ln,af=new ut;function sf(i,e,t,n,a,s,r){const o=new Ke(0);let l=s===!0?0:1,u,d,c=null,f=0,p=null;function g(S){let E=S.isScene===!0?S.background:null;return E&&E.isTexture&&(E=(S.backgroundBlurriness>0?t:e).get(E)),E}function _(S){let E=!1;const M=g(S);M===null?h(o,l):M&&M.isColor&&(h(M,1),E=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,E){const M=g(E);M&&(M.isCubeTexture||M.mapping===Wa)?(d===void 0&&(d=new Le(new $n(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:wi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(d)),On.copy(E.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(af.makeRotationFromEuler(On)),d.material.toneMapped=$e.getTransfer(M.colorSpace)!==tt,(c!==M||f!==M.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,c=M,f=M.version,p=i.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Le(new en(2,2),new Dn({name:"BackgroundMaterial",uniforms:wi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=$e.getTransfer(M.colorSpace)!==tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||f!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,c=M,f=M.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null))}function h(S,E){S.getRGB(Ta,Il(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,E,r)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),l=E,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,h(o,l)},render:_,addToRenderList:m}}function rf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=f(null);let s=a,r=!1;function o(x,R,B,O,j){let Y=!1;const q=c(O,B,R);s!==q&&(s=q,u(s.object)),Y=p(x,O,B,j),Y&&g(x,O,B,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,M(x,R,B,O),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function u(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function c(x,R,B){const O=B.wireframe===!0;let j=n[x.id];j===void 0&&(j={},n[x.id]=j);let Y=j[R.id];Y===void 0&&(Y={},j[R.id]=Y);let q=Y[O];return q===void 0&&(q=f(l()),Y[O]=q),q}function f(x){const R=[],B=[],O=[];for(let j=0;j<t;j++)R[j]=0,B[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:O,object:x,attributes:{},index:null}}function p(x,R,B,O){const j=s.attributes,Y=R.attributes;let q=0;const Q=B.getAttributes();for(const G in Q)if(Q[G].location>=0){const ie=j[G];let pe=Y[G];if(pe===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(pe=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(pe=x.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;q++}return s.attributesNum!==q||s.index!==O}function g(x,R,B,O){const j={},Y=R.attributes;let q=0;const Q=B.getAttributes();for(const G in Q)if(Q[G].location>=0){let ie=Y[G];ie===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor));const pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),j[G]=pe,q++}s.attributes=j,s.attributesNum=q,s.index=O}function _(){const x=s.newAttributes;for(let R=0,B=x.length;R<B;R++)x[R]=0}function m(x){h(x,0)}function h(x,R){const B=s.newAttributes,O=s.enabledAttributes,j=s.attributeDivisors;B[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),j[x]!==R&&(i.vertexAttribDivisor(x,R),j[x]=R)}function S(){const x=s.newAttributes,R=s.enabledAttributes;for(let B=0,O=R.length;B<O;B++)R[B]!==x[B]&&(i.disableVertexAttribArray(B),R[B]=0)}function E(x,R,B,O,j,Y,q){q===!0?i.vertexAttribIPointer(x,R,B,j,Y):i.vertexAttribPointer(x,R,B,O,j,Y)}function M(x,R,B,O){_();const j=O.attributes,Y=B.getAttributes(),q=R.defaultAttributeValues;for(const Q in Y){const G=Y[Q];if(G.location>=0){let re=j[Q];if(re===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(re=x.instanceColor)),re!==void 0){const ie=re.normalized,pe=re.itemSize,ye=e.get(re);if(ye===void 0)continue;const Pe=ye.buffer,X=ye.type,ae=ye.bytesPerElement,_e=X===i.INT||X===i.UNSIGNED_INT||re.gpuType===Er;if(re.isInterleavedBufferAttribute){const ce=re.data,ke=ce.stride,De=re.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<G.locationSize;Oe++)h(G.location+Oe,ce.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<G.locationSize;Oe++)m(G.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Oe=0;Oe<G.locationSize;Oe++)E(G.location+Oe,pe/G.locationSize,X,ie,ke*ae,(De+pe/G.locationSize*Oe)*ae,_e)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)h(G.location+ce,re.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ce=0;ce<G.locationSize;ce++)E(G.location+ce,pe/G.locationSize,X,ie,pe*ae,pe/G.locationSize*ce*ae,_e)}}else if(q!==void 0){const ie=q[Q];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(G.location,ie);break;case 3:i.vertexAttrib3fv(G.location,ie);break;case 4:i.vertexAttrib4fv(G.location,ie);break;default:i.vertexAttrib1fv(G.location,ie)}}}}S()}function L(){C();for(const x in n){const R=n[x];for(const B in R){const O=R[B];for(const j in O)d(O[j].object),delete O[j];delete R[B]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const B in R){const O=R[B];for(const j in O)d(O[j].object),delete O[j];delete R[B]}delete n[x.id]}function w(x){for(const R in n){const B=n[R];if(B[x.id]===void 0)continue;const O=B[x.id];for(const j in O)d(O[j].object),delete O[j];delete B[x.id]}}function C(){y(),r=!0,s!==a&&(s=a,u(s.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function of(i,e,t){let n;function a(u){n=u}function s(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function r(u,d,c){c!==0&&(i.drawArraysInstanced(n,u,d,c),t.update(d,n,c))}function o(u,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,c);let p=0;for(let g=0;g<c;g++)p+=d[g];t.update(p,n,1)}function l(u,d,c,f){if(c===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u.length;g++)r(u[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,d,0,f,0,c);let g=0;for(let _=0;_<c;_++)g+=d[_]*f[_];t.update(g,n,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lf(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(w){return!(w!==tn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const C=w===ea&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==_n&&!C)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const c=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:L,maxSamples:A}}function cf(i){const e=this;let t=null,n=0,a=!1,s=!1;const r=new zn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){const p=c.length!==0||f||n!==0||a;return a=f,n=c.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,f){t=d(c,f,0)},this.setState=function(c,f,p){const g=c.clippingPlanes,_=c.clipIntersection,m=c.clipShadows,h=i.get(c);if(!a||g===null||g.length===0||s&&!m)s?d(null):u();else{const S=s?0:n,E=S*4;let M=h.clippingState||null;l.value=M,M=d(g,f,E,p);for(let L=0;L!==E;++L)M[L]=t[L];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(c,f,p,g){const _=c!==null?c.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const h=p+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let E=0,M=p;E!==_;++E,M+=4)r.copy(c[E]).applyMatrix4(S,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function uf(i){let e=new WeakMap;function t(r,o){return o===zs?r.mapping=Si:o===Hs&&(r.mapping=Ei),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===zs||o===Hs)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const u=new Mu(l.height);return u.fromEquirectangularTexture(i,r),e.set(r,u),r.addEventListener("dispose",a),t(u.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class Ol extends Ul{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const pi=4,Eo=[.125,.215,.35,.446,.526,.582],Vn=20,bs=new Ol,To=new Ke;let ys=null,Ss=0,Es=0,Ts=!1;const Hn=(1+Math.sqrt(5))/2,hi=1/Hn,Ao=[new k(-Hn,hi,0),new k(Hn,hi,0),new k(-hi,0,Hn),new k(hi,0,Hn),new k(0,Hn,-hi),new k(0,Hn,hi),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class wo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100){ys=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Es=this._renderer.getActiveMipmapLevel(),Ts=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,a,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Po(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Co(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ys,Ss,Es),this._renderer.xr.enabled=Ts,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===Ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ys=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Es=this._renderer.getActiveMipmapLevel(),Ts=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:ea,format:tn,colorSpace:Ri,depthBuffer:!1},a=Ro(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ro(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=df(s)),this._blurMaterial=hf(s,e,t)}return a}_compileMaterial(e){const t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,bs)}_sceneToCubeUV(e,t,n,a){const o=new jt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(To),d.toneMapping=xn,d.autoClear=!1;const p=new Ft({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new Le(new $n,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(To),_=!0);for(let h=0;h<6;h++){const S=h%3;S===0?(o.up.set(0,l[h],0),o.lookAt(u[h],0,0)):S===1?(o.up.set(0,0,l[h]),o.lookAt(0,u[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,u[h]));const E=this._cubeSize;Aa(a,S*E,h>2?E:0,E,E),d.setRenderTarget(a),_&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=c,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===Si||e.mapping===Ei;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Po()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Co());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Le(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,bs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ao[(a-s-1)%Ao.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,a,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,a,"latitudinal",s),this._halfBlur(r,e,n,n,a,"longitudinal",s)}_halfBlur(e,t,n,a,s,r,o){const l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,c=new Le(this._lodPlanes[a],u),f=u.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Vn-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):Vn;m>Vn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vn}`);const h=[];let S=0;for(let w=0;w<Vn;++w){const C=w/_,y=Math.exp(-C*C/2);h.push(y),w===0?S+=y:w<m&&(S+=2*y)}for(let w=0;w<h.length;w++)h[w]=h[w]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const M=this._sizeLods[a],L=3*M*(a>E-pi?a-E+pi:0),A=4*(this._cubeSize-M);Aa(t,L,A,3*M,2*M),l.setRenderTarget(t),l.render(c,bs)}}function df(i){const e=[],t=[],n=[];let a=i;const s=i-pi+1+Eo.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);t.push(o);let l=1/o;r>i-pi?l=Eo[r-i+pi-1]:r===0&&(l=0),n.push(l);const u=1/(o-2),d=-u,c=1+u,f=[d,d,c,d,c,c,d,d,c,c,d,c],p=6,g=6,_=3,m=2,h=1,S=new Float32Array(_*g*p),E=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let A=0;A<p;A++){const w=A%3*2/3-1,C=A>2?0:-1,y=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];S.set(y,_*g*A),E.set(f,m*g*A);const x=[A,A,A,A,A,A];M.set(x,h*g*A)}const L=new Lt;L.setAttribute("position",new on(S,_)),L.setAttribute("uv",new on(E,m)),L.setAttribute("faceIndex",new on(M,h)),e.push(L),a>pi&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ro(i,e,t){const n=new Kn(i,e,t);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function hf(i,e,t){const n=new Float32Array(Vn),a=new k(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Co(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Po(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Lr(){return`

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
	`}function ff(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,u=l===zs||l===Hs,d=l===Si||l===Ei;if(u||d){let c=e.get(o);const f=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new wo(i)),c=u?t.fromEquirectangular(o,c):t.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),c.texture;if(c!==void 0)return c.texture;{const p=o.image;return u&&p&&p.height>0||d&&p&&a(p)?(t===null&&(t=new wo(i)),c=u?t.fromEquirectangular(o):t.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),o.addEventListener("dispose",s),c.texture):null}}}return o}function a(o){let l=0;const u=6;for(let d=0;d<u;d++)o[d]!==void 0&&l++;return l===u}function s(o){const l=o.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function pf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Vi("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function mf(i,e,t,n){const a={},s=new WeakMap;function r(c){const f=c.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,h=_.length;m<h;m++)e.remove(_[m])}f.removeEventListener("dispose",r),delete a[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(c,f){return a[f.id]===!0||(f.addEventListener("dispose",r),a[f.id]=!0,t.memory.geometries++),f}function l(c){const f=c.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const p=c.morphAttributes;for(const g in p){const _=p[g];for(let m=0,h=_.length;m<h;m++)e.update(_[m],i.ARRAY_BUFFER)}}function u(c){const f=[],p=c.index,g=c.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let E=0,M=S.length;E<M;E+=3){const L=S[E+0],A=S[E+1],w=S[E+2];f.push(L,A,A,w,w,L)}}else if(g!==void 0){const S=g.array;_=g.version;for(let E=0,M=S.length/3-1;E<M;E+=3){const L=E+0,A=E+1,w=E+2;f.push(L,A,A,w,w,L)}}else return;const m=new(Rl(f)?Ll:Dl)(f,1);m.version=_;const h=s.get(c);h&&e.remove(h),s.set(c,m)}function d(c){const f=s.get(c);if(f){const p=c.index;p!==null&&f.version<p.version&&u(c)}else u(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:d}}function gf(i,e,t){let n;function a(f){n=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*r),t.update(p,n,1)}function u(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*r,g),t.update(p,n,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function c(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)u(f[h]/r,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,_,0,g);let h=0;for(let S=0;S<g;S++)h+=p[S]*_[S];t.update(h,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=c}function _f(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function vf(i,e,t){const n=new WeakMap,a=new ht;function s(r,o,l){const u=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==c){let x=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var p=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let L=o.attributes.position.count*M,A=1;L>e.maxTextureSize&&(A=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const w=new Float32Array(L*A*4*c),C=new Pl(w,L,A,c);C.type=_n,C.needsUpdate=!0;const y=M*4;for(let R=0;R<c;R++){const B=h[R],O=S[R],j=E[R],Y=L*A*4*R;for(let q=0;q<B.count;q++){const Q=q*y;g===!0&&(a.fromBufferAttribute(B,q),w[Y+Q+0]=a.x,w[Y+Q+1]=a.y,w[Y+Q+2]=a.z,w[Y+Q+3]=0),_===!0&&(a.fromBufferAttribute(O,q),w[Y+Q+4]=a.x,w[Y+Q+5]=a.y,w[Y+Q+6]=a.z,w[Y+Q+7]=0),m===!0&&(a.fromBufferAttribute(j,q),w[Y+Q+8]=a.x,w[Y+Q+9]=a.y,w[Y+Q+10]=a.z,w[Y+Q+11]=j.itemSize===4?a.w:1)}}f={count:c,texture:C,size:new qe(L,A)},n.set(o,f),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function xf(i,e,t,n){let a=new WeakMap;function s(l){const u=n.render.frame,d=l.geometry,c=e.get(l,d);if(a.get(c)!==u&&(e.update(c),a.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return c}function r(){a=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:r}}class Bl extends Ct{constructor(e,t,n,a,s,r,o,l,u,d=vi){if(d!==vi&&d!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===vi&&(n=Yn),n===void 0&&d===Ai&&(n=Ti),super(null,a,s,r,o,l,d,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const zl=new Ct,ko=new Bl(1,1),Hl=new Pl,Gl=new au,Vl=new Nl,Do=[],Lo=[],Io=new Float32Array(16),Uo=new Float32Array(9),No=new Float32Array(4);function Di(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let s=Do[a];if(s===void 0&&(s=new Float32Array(a),Do[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ja(i,e){let t=Lo[e];t===void 0&&(t=new Int32Array(e),Lo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Sf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Ef(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,n))return;No.set(n),i.uniformMatrix2fv(this.addr,!1,No),xt(t,n)}}function Tf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,n))return;Uo.set(n),i.uniformMatrix3fv(this.addr,!1,Uo),xt(t,n)}}function Af(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,n))return;Io.set(n),i.uniformMatrix4fv(this.addr,!1,Io),xt(t,n)}}function wf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function Cf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function Pf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function kf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Df(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function Lf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function If(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function Uf(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(ko.compareFunction=wl,s=ko):s=zl,t.setTexture2D(e||s,a)}function Nf(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Gl,a)}function Ff(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Vl,a)}function Of(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Hl,a)}function Bf(i){switch(i){case 5126:return Mf;case 35664:return bf;case 35665:return yf;case 35666:return Sf;case 35674:return Ef;case 35675:return Tf;case 35676:return Af;case 5124:case 35670:return wf;case 35667:case 35671:return Rf;case 35668:case 35672:return Cf;case 35669:case 35673:return Pf;case 5125:return kf;case 36294:return Df;case 36295:return Lf;case 36296:return If;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return Ff;case 36289:case 36303:case 36311:case 36292:return Of}}function zf(i,e){i.uniform1fv(this.addr,e)}function Hf(i,e){const t=Di(e,this.size,2);i.uniform2fv(this.addr,t)}function Gf(i,e){const t=Di(e,this.size,3);i.uniform3fv(this.addr,t)}function Vf(i,e){const t=Di(e,this.size,4);i.uniform4fv(this.addr,t)}function Wf(i,e){const t=Di(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xf(i,e){const t=Di(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qf(i,e){const t=Di(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jf(i,e){i.uniform1iv(this.addr,e)}function Yf(i,e){i.uniform2iv(this.addr,e)}function Kf(i,e){i.uniform3iv(this.addr,e)}function $f(i,e){i.uniform4iv(this.addr,e)}function Zf(i,e){i.uniform1uiv(this.addr,e)}function Jf(i,e){i.uniform2uiv(this.addr,e)}function Qf(i,e){i.uniform3uiv(this.addr,e)}function ep(i,e){i.uniform4uiv(this.addr,e)}function tp(i,e,t){const n=this.cache,a=e.length,s=ja(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let r=0;r!==a;++r)t.setTexture2D(e[r]||zl,s[r])}function np(i,e,t){const n=this.cache,a=e.length,s=ja(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Gl,s[r])}function ip(i,e,t){const n=this.cache,a=e.length,s=ja(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||Vl,s[r])}function ap(i,e,t){const n=this.cache,a=e.length,s=ja(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Hl,s[r])}function sp(i){switch(i){case 5126:return zf;case 35664:return Hf;case 35665:return Gf;case 35666:return Vf;case 35674:return Wf;case 35675:return Xf;case 35676:return qf;case 5124:case 35670:return jf;case 35667:case 35671:return Yf;case 35668:case 35672:return Kf;case 35669:case 35673:return $f;case 5125:return Zf;case 36294:return Jf;case 36295:return Qf;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return ap}}class rp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bf(t.type)}}class op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sp(t.type)}}class lp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],n)}}}const As=/(\w+)(\])?(\[|\.)?/g;function Fo(i,e){i.seq.push(e),i.map[e.id]=e}function cp(i,e,t){const n=i.name,a=n.length;for(As.lastIndex=0;;){const s=As.exec(n),r=As.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===a){Fo(t,u===void 0?new rp(o,i,e):new op(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new lp(o),Fo(t,c)),t=c}}}class Na{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=e.getActiveUniform(t,a),r=e.getUniformLocation(t,s.name);cp(s,r,this)}}setValue(e,t,n,a){const s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&n.push(r)}return n}}function Oo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const up=37297;let dp=0;function hp(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Bo=new Ge;function fp(i){$e._getMatrix(Bo,$e.workingColorSpace,i);const e=`mat3( ${Bo.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case Xa:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=i.getShaderInfoLog(e).trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+hp(i.getShaderSource(e),r)}else return a}function pp(i,e){const t=fp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mp(i,e){let t;switch(e){case kc:t="Linear";break;case Dc:t="Reinhard";break;case Lc:t="Cineon";break;case Ic:t="ACESFilmic";break;case Nc:t="AgX";break;case Fc:t="Neutral";break;case Uc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wa=new k;function gp(){$e.getLuminanceCoefficients(wa);const i=wa.x.toFixed(4),e=wa.y.toFixed(4),t=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _p(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wi).join(`
`)}function vp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(e,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Wi(i){return i!==""}function Ho(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Go(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function gr(i){return i.replace(Mp,yp)}const bp=new Map;function yp(i,e){let t=Xe[e];if(t===void 0){const n=bp.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gr(t)}const Sp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vo(i){return i.replace(Sp,Ep)}function Ep(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Wo(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ap(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Si:case Ei:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ei:e="ENVMAP_MODE_REFRACTION";break}return e}function Rp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pl:e="ENVMAP_BLENDING_MULTIPLY";break;case Cc:e="ENVMAP_BLENDING_MIX";break;case Pc:e="ENVMAP_BLENDING_ADD";break}return e}function Cp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pp(i,e,t,n){const a=i.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Tp(t),u=Ap(t),d=wp(t),c=Rp(t),f=Cp(t),p=_p(t),g=vp(s),_=a.createProgram();let m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wi).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wi).join(`
`),h.length>0&&(h+=`
`)):(m=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),h=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xn?"#define TONE_MAPPING":"",t.toneMapping!==xn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==xn?mp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,pp("linearToOutputTexel",t.outputColorSpace),gp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wi).join(`
`)),r=gr(r),r=Ho(r,t),r=Go(r,t),o=gr(o),o=Ho(o,t),o=Go(o,t),r=Vo(r),o=Vo(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===no?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===no?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=S+m+r,M=S+h+o,L=Oo(a,a.VERTEX_SHADER,E),A=Oo(a,a.FRAGMENT_SHADER,M);a.attachShader(_,L),a.attachShader(_,A),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function w(R){if(i.debug.checkShaderErrors){const B=a.getProgramInfoLog(_).trim(),O=a.getShaderInfoLog(L).trim(),j=a.getShaderInfoLog(A).trim();let Y=!0,q=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,L,A);else{const Q=zo(a,L,"vertex"),G=zo(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Q+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||j==="")&&(q=!1);q&&(R.diagnostics={runnable:Y,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:j,prefix:h}})}a.deleteShader(L),a.deleteShader(A),C=new Na(a,_),y=xp(a,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=a.getProgramParameter(_,up)),x},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}let kp=0;class Dp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lp(e),t.set(e,n)),n}}class Lp{constructor(e){this.id=kp++,this.code=e,this.usedTimes=0}}function Ip(i,e,t,n,a,s,r){const o=new kr,l=new Dp,u=new Set,d=[],c=a.logarithmicDepthBuffer,f=a.vertexTextures;let p=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return u.add(y),y===0?"uv":`uv${y}`}function m(y,x,R,B,O){const j=B.fog,Y=O.geometry,q=y.isMeshStandardMaterial?B.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||q),G=Q&&Q.mapping===Wa?Q.image.height:null,re=g[y.type];y.precision!==null&&(p=a.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pe=ie!==void 0?ie.length:0;let ye=0;Y.morphAttributes.position!==void 0&&(ye=1),Y.morphAttributes.normal!==void 0&&(ye=2),Y.morphAttributes.color!==void 0&&(ye=3);let Pe,X,ae,_e;if(re){const We=rn[re];Pe=We.vertexShader,X=We.fragmentShader}else Pe=y.vertexShader,X=y.fragmentShader,l.update(y),ae=l.getVertexShaderID(y),_e=l.getFragmentShaderID(y);const ce=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),De=O.isInstancedMesh===!0,Oe=O.isBatchedMesh===!0,Je=!!y.map,Ue=!!y.matcap,rt=!!Q,D=!!y.aoMap,Mt=!!y.lightMap,Ve=!!y.bumpMap,Re=!!y.normalMap,xe=!!y.displacementMap,nt=!!y.emissiveMap,be=!!y.metalnessMap,T=!!y.roughnessMap,v=y.anisotropy>0,F=y.clearcoat>0,$=y.dispersion>0,te=y.iridescence>0,K=y.sheen>0,Me=y.transmission>0,he=v&&!!y.anisotropyMap,ve=F&&!!y.clearcoatMap,Ye=F&&!!y.clearcoatNormalMap,N=F&&!!y.clearcoatRoughnessMap,W=te&&!!y.iridescenceMap,se=te&&!!y.iridescenceThicknessMap,le=K&&!!y.sheenColorMap,ue=K&&!!y.sheenRoughnessMap,Ae=!!y.specularMap,Ce=!!y.specularColorMap,je=!!y.specularIntensityMap,P=Me&&!!y.transmissionMap,de=Me&&!!y.thicknessMap,V=!!y.gradientMap,Z=!!y.alphaMap,ne=y.alphaTest>0,J=!!y.alphaHash,ge=!!y.extensions;let ze=xn;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ze=i.toneMapping);const ot={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:X,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:_e,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&O._colorsTexture!==null,instancing:De,instancingColor:De&&O.instanceColor!==null,instancingMorph:De&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ri,alphaToCoverage:!!y.alphaToCoverage,map:Je,matcap:Ue,envMap:rt,envMapMode:rt&&Q.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Mt,bumpMap:Ve,normalMap:Re,displacementMap:f&&xe,emissiveMap:nt,normalMapObjectSpace:Re&&y.normalMapType===Hc,normalMapTangentSpace:Re&&y.normalMapType===Al,metalnessMap:be,roughnessMap:T,anisotropy:v,anisotropyMap:he,clearcoat:F,clearcoatMap:ve,clearcoatNormalMap:Ye,clearcoatRoughnessMap:N,dispersion:$,iridescence:te,iridescenceMap:W,iridescenceThicknessMap:se,sheen:K,sheenColorMap:le,sheenRoughnessMap:ue,specularMap:Ae,specularColorMap:Ce,specularIntensityMap:je,transmission:Me,transmissionMap:P,thicknessMap:de,gradientMap:V,opaque:y.transparent===!1&&y.blending===_i&&y.alphaToCoverage===!1,alphaMap:Z,alphaTest:ne,alphaHash:J,combine:y.combine,mapUv:Je&&_(y.map.channel),aoMapUv:D&&_(y.aoMap.channel),lightMapUv:Mt&&_(y.lightMap.channel),bumpMapUv:Ve&&_(y.bumpMap.channel),normalMapUv:Re&&_(y.normalMap.channel),displacementMapUv:xe&&_(y.displacementMap.channel),emissiveMapUv:nt&&_(y.emissiveMap.channel),metalnessMapUv:be&&_(y.metalnessMap.channel),roughnessMapUv:T&&_(y.roughnessMap.channel),anisotropyMapUv:he&&_(y.anisotropyMap.channel),clearcoatMapUv:ve&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:le&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:ue&&_(y.sheenRoughnessMap.channel),specularMapUv:Ae&&_(y.specularMap.channel),specularColorMapUv:Ce&&_(y.specularColorMap.channel),specularIntensityMapUv:je&&_(y.specularIntensityMap.channel),transmissionMapUv:P&&_(y.transmissionMap.channel),thicknessMapUv:de&&_(y.thicknessMap.channel),alphaMapUv:Z&&_(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Re||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(Je||Z),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:ke,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ye,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:Je&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===tt,decodeVideoTextureEmissive:nt&&y.emissiveMap.isVideoTexture===!0&&$e.getTransfer(y.emissiveMap.colorSpace)===tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===Dt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ge&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&y.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=u.has(1),ot.vertexUv2s=u.has(2),ot.vertexUv3s=u.has(3),u.clear(),ot}function h(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)x.push(R),x.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(S(x,y),E(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function S(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function E(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const x=g[y.type];let R;if(x){const B=rn[x];R=gu.clone(B.uniforms)}else R=y.uniforms;return R}function L(y,x){let R;for(let B=0,O=d.length;B<O;B++){const j=d[B];if(j.cacheKey===x){R=j,++R.usedTimes;break}}return R===void 0&&(R=new Pp(i,x,y,s),d.push(R)),R}function A(y){if(--y.usedTimes===0){const x=d.indexOf(y);d[x]=d[d.length-1],d.pop(),y.destroy()}}function w(y){l.remove(y)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:L,releaseProgram:A,releaseShaderCache:w,programs:d,dispose:C}}function Up(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function Np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qo(){const i=[];let e=0;const t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(c,f,p,g,_,m){let h=i[e];return h===void 0?(h={id:c.id,object:c,geometry:f,material:p,groupOrder:g,renderOrder:c.renderOrder,z:_,group:m},i[e]=h):(h.id=c.id,h.object=c,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=c.renderOrder,h.z=_,h.group=m),e++,h}function o(c,f,p,g,_,m){const h=r(c,f,p,g,_,m);p.transmission>0?n.push(h):p.transparent===!0?a.push(h):t.push(h)}function l(c,f,p,g,_,m){const h=r(c,f,p,g,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?a.unshift(h):t.unshift(h)}function u(c,f){t.length>1&&t.sort(c||Np),n.length>1&&n.sort(f||Xo),a.length>1&&a.sort(f||Xo)}function d(){for(let c=e,f=i.length;c<f;c++){const p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:o,unshift:l,finish:d,sort:u}}function Fp(){let i=new WeakMap;function e(n,a){const s=i.get(n);let r;return s===void 0?(r=new qo,i.set(n,[r])):a>=s.length?(r=new qo,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Op(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ke};break;case"SpotLight":t={position:new k,direction:new k,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Bp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zp=0;function Hp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gp(i){const e=new Op,t=Bp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new k);const a=new k,s=new ut,r=new ut;function o(u){let d=0,c=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,S=0,E=0,M=0,L=0,A=0,w=0;u.sort(Hp);for(let y=0,x=u.length;y<x;y++){const R=u[y],B=R.color,O=R.intensity,j=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=B.r*O,c+=B.g*O,f+=B.b*O;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],O);w++}else if(R.isDirectionalLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,G=t.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=R.shadow.matrix,S++}n.directional[p]=q,p++}else if(R.isSpotLight){const q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(B).multiplyScalar(O),q.distance=j,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[_]=q;const Q=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,Q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=Q.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Y,M++}_++}else if(R.isRectAreaLight){const q=e.get(R);q.color.copy(B).multiplyScalar(O),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const Q=R.shadow,G=t.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,E++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(O),q.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[h]=q,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=c,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==h||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==M||C.numSpotMaps!==L||C.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=h,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=M,C.numSpotMaps=L,C.numLightProbes=w,n.version=zp++)}function l(u,d){let c=0,f=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let h=0,S=u.length;h<S;h++){const E=u[h];if(E.isDirectionalLight){const M=n.directional[c];M.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),c++}else if(E.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),r.identity(),s.copy(E.matrixWorld),s.premultiply(m),r.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function jo(i){const e=new Gp(i),t=[],n=[];function a(d){u.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Vp(i){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new jo(i),e.set(a,[o])):s>=r.length?(o=new jo(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Wp extends ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xp extends ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jp=`uniform sampler2D shadow_pass;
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
}`;function Yp(i,e,t){let n=new Dr;const a=new qe,s=new qe,r=new ht,o=new Wp({depthPacking:zc}),l=new Xp,u={},d=t.maxTextureSize,c={[zt]:Dt,[Dt]:zt,[Bt]:Bt},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:qp,fragmentShader:jp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let h=this.type;this.render=function(A,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(kn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=h!==mn&&this.type===mn,j=h===mn&&this.type!==mn;for(let Y=0,q=A.length;Y<q;Y++){const Q=A[Y],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const re=G.getFrameExtents();if(a.multiply(re),s.copy(G.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/re.x),a.x=s.x*re.x,G.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/re.y),a.y=s.y*re.y,G.mapSize.y=s.y)),G.map===null||O===!0||j===!0){const pe=this.type!==mn?{minFilter:nn,magFilter:nn}:{};G.map!==null&&G.map.dispose(),G.map=new Kn(a.x,a.y,pe),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ie=G.getViewportCount();for(let pe=0;pe<ie;pe++){const ye=G.getViewport(pe);r.set(s.x*ye.x,s.y*ye.y,s.x*ye.z,s.y*ye.w),B.viewport(r),G.updateMatrices(Q,pe),n=G.getFrustum(),M(w,C,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===mn&&S(G,C),G.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(y,x,R)};function S(A,w){const C=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Kn(a.x,a.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,C,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,C,p,_,null)}function E(A,w,C,y){let x=null;const R=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=x.uuid,O=w.uuid;let j=u[B];j===void 0&&(j={},u[B]=j);let Y=j[O];Y===void 0&&(Y=x.clone(),j[O]=Y,w.addEventListener("dispose",L)),x=Y}if(x.visible=w.visible,x.wireframe=w.wireframe,y===mn?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:c[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const B=i.properties.get(x);B.light=C}return x}function M(A,w,C,y,x){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===mn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const O=e.update(A),j=A.material;if(Array.isArray(j)){const Y=O.groups;for(let q=0,Q=Y.length;q<Q;q++){const G=Y[q],re=j[G.materialIndex];if(re&&re.visible){const ie=E(A,re,y,x);A.onBeforeShadow(i,A,w,C,O,ie,G),i.renderBufferDirect(C,null,O,ie,A,G),A.onAfterShadow(i,A,w,C,O,ie,G)}}}else if(j.visible){const Y=E(A,j,y,x);A.onBeforeShadow(i,A,w,C,O,Y,null),i.renderBufferDirect(C,null,O,Y,A,null),A.onAfterShadow(i,A,w,C,O,Y,null)}}const B=A.children;for(let O=0,j=B.length;O<j;O++)M(B[O],w,C,y,x)}function L(A){A.target.removeEventListener("dispose",L);for(const C in u){const y=u[C],x=A.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Kp={[Ls]:Is,[Us]:Os,[Ns]:Bs,[yi]:Fs,[Is]:Ls,[Os]:Us,[Bs]:Ns,[Fs]:yi};function $p(i,e){function t(){let P=!1;const de=new ht;let V=null;const Z=new ht(0,0,0,0);return{setMask:function(ne){V!==ne&&!P&&(i.colorMask(ne,ne,ne,ne),V=ne)},setLocked:function(ne){P=ne},setClear:function(ne,J,ge,ze,ot){ot===!0&&(ne*=ze,J*=ze,ge*=ze),de.set(ne,J,ge,ze),Z.equals(de)===!1&&(i.clearColor(ne,J,ge,ze),Z.copy(de))},reset:function(){P=!1,V=null,Z.set(-1,0,0,0)}}}function n(){let P=!1,de=!1,V=null,Z=null,ne=null;return{setReversed:function(J){if(de!==J){const ge=e.get("EXT_clip_control");de?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT);const ze=ne;ne=null,this.setClear(ze)}de=J},getReversed:function(){return de},setTest:function(J){J?ce(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(J){V!==J&&!P&&(i.depthMask(J),V=J)},setFunc:function(J){if(de&&(J=Kp[J]),Z!==J){switch(J){case Ls:i.depthFunc(i.NEVER);break;case Is:i.depthFunc(i.ALWAYS);break;case Us:i.depthFunc(i.LESS);break;case yi:i.depthFunc(i.LEQUAL);break;case Ns:i.depthFunc(i.EQUAL);break;case Fs:i.depthFunc(i.GEQUAL);break;case Os:i.depthFunc(i.GREATER);break;case Bs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=J}},setLocked:function(J){P=J},setClear:function(J){ne!==J&&(de&&(J=1-J),i.clearDepth(J),ne=J)},reset:function(){P=!1,V=null,Z=null,ne=null,de=!1}}}function a(){let P=!1,de=null,V=null,Z=null,ne=null,J=null,ge=null,ze=null,ot=null;return{setTest:function(We){P||(We?ce(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(We){de!==We&&!P&&(i.stencilMask(We),de=We)},setFunc:function(We,bt,Pt){(V!==We||Z!==bt||ne!==Pt)&&(i.stencilFunc(We,bt,Pt),V=We,Z=bt,ne=Pt)},setOp:function(We,bt,Pt){(J!==We||ge!==bt||ze!==Pt)&&(i.stencilOp(We,bt,Pt),J=We,ge=bt,ze=Pt)},setLocked:function(We){P=We},setClear:function(We){ot!==We&&(i.clearStencil(We),ot=We)},reset:function(){P=!1,de=null,V=null,Z=null,ne=null,J=null,ge=null,ze=null,ot=null}}}const s=new t,r=new n,o=new a,l=new WeakMap,u=new WeakMap;let d={},c={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,S=null,E=null,M=null,L=null,A=null,w=new Ke(0,0,0),C=0,y=!1,x=null,R=null,B=null,O=null,j=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=Q>=2);let re=null,ie={};const pe=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Pe=new ht().fromArray(pe),X=new ht().fromArray(ye);function ae(P,de,V,Z){const ne=new Uint8Array(4),J=i.createTexture();i.bindTexture(P,J),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<V;ge++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(de+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return J}const _e={};_e[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),r.setFunc(yi),Ve(!1),Re($r),ce(i.CULL_FACE),D(kn);function ce(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function ke(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function De(P,de){return c[P]!==de?(i.bindFramebuffer(P,de),c[P]=de,P===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=de),P===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Oe(P,de){let V=p,Z=!1;if(P){V=f.get(de),V===void 0&&(V=[],f.set(de,V));const ne=P.textures;if(V.length!==ne.length||V[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ge=ne.length;J<ge;J++)V[J]=i.COLOR_ATTACHMENT0+J;V.length=ne.length,Z=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,Z=!0);Z&&i.drawBuffers(V)}function Je(P){return g!==P?(i.useProgram(P),g=P,!0):!1}const Ue={[Gn]:i.FUNC_ADD,[hc]:i.FUNC_SUBTRACT,[fc]:i.FUNC_REVERSE_SUBTRACT};Ue[pc]=i.MIN,Ue[mc]=i.MAX;const rt={[gc]:i.ZERO,[_c]:i.ONE,[vc]:i.SRC_COLOR,[ks]:i.SRC_ALPHA,[Ec]:i.SRC_ALPHA_SATURATE,[yc]:i.DST_COLOR,[Mc]:i.DST_ALPHA,[xc]:i.ONE_MINUS_SRC_COLOR,[Ds]:i.ONE_MINUS_SRC_ALPHA,[Sc]:i.ONE_MINUS_DST_COLOR,[bc]:i.ONE_MINUS_DST_ALPHA,[Tc]:i.CONSTANT_COLOR,[Ac]:i.ONE_MINUS_CONSTANT_COLOR,[wc]:i.CONSTANT_ALPHA,[Rc]:i.ONE_MINUS_CONSTANT_ALPHA};function D(P,de,V,Z,ne,J,ge,ze,ot,We){if(P===kn){_===!0&&(ke(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),P!==dc){if(P!==m||We!==y){if((h!==Gn||M!==Gn)&&(i.blendEquation(i.FUNC_ADD),h=Gn,M=Gn),We)switch(P){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case Jr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qr:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qr:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}S=null,E=null,L=null,A=null,w.set(0,0,0),C=0,m=P,y=We}return}ne=ne||de,J=J||V,ge=ge||Z,(de!==h||ne!==M)&&(i.blendEquationSeparate(Ue[de],Ue[ne]),h=de,M=ne),(V!==S||Z!==E||J!==L||ge!==A)&&(i.blendFuncSeparate(rt[V],rt[Z],rt[J],rt[ge]),S=V,E=Z,L=J,A=ge),(ze.equals(w)===!1||ot!==C)&&(i.blendColor(ze.r,ze.g,ze.b,ot),w.copy(ze),C=ot),m=P,y=!1}function Mt(P,de){P.side===Bt?ke(i.CULL_FACE):ce(i.CULL_FACE);let V=P.side===Dt;de&&(V=!V),Ve(V),P.blending===_i&&P.transparent===!1?D(kn):D(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),s.setMask(P.colorWrite);const Z=P.stencilWrite;o.setTest(Z),Z&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),nt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(P){x!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),x=P)}function Re(P){P!==lc?(ce(i.CULL_FACE),P!==R&&(P===$r?i.cullFace(i.BACK):P===cc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),R=P}function xe(P){P!==B&&(q&&i.lineWidth(P),B=P)}function nt(P,de,V){P?(ce(i.POLYGON_OFFSET_FILL),(O!==de||j!==V)&&(i.polygonOffset(de,V),O=de,j=V)):ke(i.POLYGON_OFFSET_FILL)}function be(P){P?ce(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function T(P){P===void 0&&(P=i.TEXTURE0+Y-1),re!==P&&(i.activeTexture(P),re=P)}function v(P,de,V){V===void 0&&(re===null?V=i.TEXTURE0+Y-1:V=re);let Z=ie[V];Z===void 0&&(Z={type:void 0,texture:void 0},ie[V]=Z),(Z.type!==P||Z.texture!==de)&&(re!==V&&(i.activeTexture(V),re=V),i.bindTexture(P,de||_e[P]),Z.type=P,Z.texture=de)}function F(){const P=ie[re];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function N(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function W(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(P){Pe.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Pe.copy(P))}function ue(P){X.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function Ae(P,de){let V=u.get(de);V===void 0&&(V=new WeakMap,u.set(de,V));let Z=V.get(P);Z===void 0&&(Z=i.getUniformBlockIndex(de,P.name),V.set(P,Z))}function Ce(P,de){const Z=u.get(de).get(P);l.get(de)!==Z&&(i.uniformBlockBinding(de,Z,P.__bindingPointIndex),l.set(de,Z))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},re=null,ie={},c={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,S=null,E=null,M=null,L=null,A=null,w=new Ke(0,0,0),C=0,y=!1,x=null,R=null,B=null,O=null,j=null,Pe.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ce,disable:ke,bindFramebuffer:De,drawBuffers:Oe,useProgram:Je,setBlending:D,setMaterial:Mt,setFlipSided:Ve,setCullFace:Re,setLineWidth:xe,setPolygonOffset:nt,setScissorTest:be,activeTexture:T,bindTexture:v,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:te,texImage2D:W,texImage3D:se,updateUBOMapping:Ae,uniformBlockBinding:Ce,texStorage2D:Ye,texStorage3D:N,texSubImage2D:K,texSubImage3D:Me,compressedTexSubImage2D:he,compressedTexSubImage3D:ve,scissor:le,viewport:ue,reset:je}}function Yo(i,e,t,n){const a=Zp(n);switch(t){case xl:return i*e;case bl:return i*e;case yl:return i*e*2;case Sl:return i*e/a.components*a.byteLength;case wr:return i*e/a.components*a.byteLength;case El:return i*e*2/a.components*a.byteLength;case Rr:return i*e*2/a.components*a.byteLength;case Ml:return i*e*3/a.components*a.byteLength;case tn:return i*e*4/a.components*a.byteLength;case Cr:return i*e*4/a.components*a.byteLength;case ka:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ws:case qs:return Math.max(i,16)*Math.max(e,8)/4;case Vs:case Xs:return Math.max(i,8)*Math.max(e,8)/2;case js:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Js:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case er:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ir:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ar:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case or:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ua:case ur:case dr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tl:case hr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fr:case pr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zp(i){switch(i){case bn:case gl:return{byteLength:1,components:1};case $i:case _l:case ea:return{byteLength:2,components:1};case Tr:case Ar:return{byteLength:2,components:4};case Yn:case Er:case _n:return{byteLength:4,components:1};case vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Jp(i,e,t,n,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qe,d=new WeakMap;let c;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):Zi("canvas")}function _(T,v,F){let $=1;const te=be(T);if((te.width>F||te.height>F)&&($=F/Math.max(te.width,te.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor($*te.width),Me=Math.floor($*te.height);c===void 0&&(c=g(K,Me));const he=v?g(K,Me):c;return he.width=K,he.height=Me,he.getContext("2d").drawImage(T,0,0,K,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Me+")."),he}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),T;return T}function m(T){return T.generateMipmaps}function h(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,v,F,$,te=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=v;if(v===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),v===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),v===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),v===i.RGBA){const Me=te?Xa:$e.getTransfer($);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=Me===tt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(T,v){let F;return T?v===null||v===Yn||v===Ti?F=i.DEPTH24_STENCIL8:v===_n?F=i.DEPTH32F_STENCIL8:v===$i&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Yn||v===Ti?F=i.DEPTH_COMPONENT24:v===_n?F=i.DEPTH_COMPONENT32F:v===$i&&(F=i.DEPTH_COMPONENT16),F}function L(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==nn&&T.minFilter!==Wt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){const v=T.target;v.removeEventListener("dispose",A),C(v),v.isVideoTexture&&d.delete(v)}function w(T){const v=T.target;v.removeEventListener("dispose",w),x(v)}function C(T){const v=n.get(T);if(v.__webglInit===void 0)return;const F=T.source,$=f.get(F);if($){const te=$[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&y(T),Object.keys($).length===0&&f.delete(F)}n.remove(T)}function y(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const F=T.source,$=f.get(F);delete $[v.__cacheKey],r.memory.textures--}function x(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let te=0;te<v.__webglFramebuffer[$].length;te++)i.deleteFramebuffer(v.__webglFramebuffer[$][te]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=T.textures;for(let $=0,te=F.length;$<te;$++){const K=n.get(F[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(F[$])}n.remove(T)}let R=0;function B(){R=0}function O(){const T=R;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),R+=1,T}function j(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Y(T,v){const F=n.get(T);if(T.isVideoTexture&&xe(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,T,v);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function q(T,v){const F=n.get(T);if(T.version>0&&F.__version!==T.version){X(F,T,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function Q(T,v){const F=n.get(T);if(T.version>0&&F.__version!==T.version){X(F,T,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function G(T,v){const F=n.get(T);if(T.version>0&&F.__version!==T.version){ae(F,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}const re={[Ki]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Gs]:i.MIRRORED_REPEAT},ie={[nn]:i.NEAREST,[Oc]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},pe={[Gc]:i.NEVER,[Yc]:i.ALWAYS,[Vc]:i.LESS,[wl]:i.LEQUAL,[Wc]:i.EQUAL,[jc]:i.GEQUAL,[Xc]:i.GREATER,[qc]:i.NOTEQUAL};function ye(T,v){if(v.type===_n&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Wt||v.magFilter===Ja||v.magFilter===oa||v.magFilter===qn||v.minFilter===Wt||v.minFilter===Ja||v.minFilter===oa||v.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,re[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,re[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,re[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ie[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ie[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===nn||v.minFilter!==oa&&v.minFilter!==qn||v.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Pe(T,v){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));const $=v.source;let te=f.get($);te===void 0&&(te={},f.set($,te));const K=j(v);if(K!==T.__cacheKey){te[K]===void 0&&(te[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,F=!0),te[K].usedTimes++;const Me=te[T.__cacheKey];Me!==void 0&&(te[T.__cacheKey].usedTimes--,Me.usedTimes===0&&y(v)),T.__cacheKey=K,T.__webglTexture=te[K].texture}return F}function X(T,v,F){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);const te=Pe(T,v),K=v.source;t.bindTexture($,T.__webglTexture,i.TEXTURE0+F);const Me=n.get(K);if(K.version!==Me.__version||te===!0){t.activeTexture(i.TEXTURE0+F);const he=$e.getPrimaries($e.workingColorSpace),ve=v.colorSpace===Pn?null:$e.getPrimaries(v.colorSpace),Ye=v.colorSpace===Pn||he===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let N=_(v.image,!1,a.maxTextureSize);N=nt(v,N);const W=s.convert(v.format,v.colorSpace),se=s.convert(v.type);let le=E(v.internalFormat,W,se,v.colorSpace,v.isVideoTexture);ye($,v);let ue;const Ae=v.mipmaps,Ce=v.isVideoTexture!==!0,je=Me.__version===void 0||te===!0,P=K.dataReady,de=L(v,N);if(v.isDepthTexture)le=M(v.format===Ai,v.type),je&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,le,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,le,N.width,N.height,0,W,se,null));else if(v.isDataTexture)if(Ae.length>0){Ce&&je&&t.texStorage2D(i.TEXTURE_2D,de,le,Ae[0].width,Ae[0].height);for(let V=0,Z=Ae.length;V<Z;V++)ue=Ae[V],Ce?P&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,ue.width,ue.height,W,se,ue.data):t.texImage2D(i.TEXTURE_2D,V,le,ue.width,ue.height,0,W,se,ue.data);v.generateMipmaps=!1}else Ce?(je&&t.texStorage2D(i.TEXTURE_2D,de,le,N.width,N.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,W,se,N.data)):t.texImage2D(i.TEXTURE_2D,0,le,N.width,N.height,0,W,se,N.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ce&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,le,Ae[0].width,Ae[0].height,N.depth);for(let V=0,Z=Ae.length;V<Z;V++)if(ue=Ae[V],v.format!==tn)if(W!==null)if(Ce){if(P)if(v.layerUpdates.size>0){const ne=Yo(ue.width,ue.height,v.format,v.type);for(const J of v.layerUpdates){const ge=ue.data.subarray(J*ne/ue.data.BYTES_PER_ELEMENT,(J+1)*ne/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,J,ue.width,ue.height,1,W,ge)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,ue.width,ue.height,N.depth,W,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,le,ue.width,ue.height,N.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,ue.width,ue.height,N.depth,W,se,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,le,ue.width,ue.height,N.depth,0,W,se,ue.data)}else{Ce&&je&&t.texStorage2D(i.TEXTURE_2D,de,le,Ae[0].width,Ae[0].height);for(let V=0,Z=Ae.length;V<Z;V++)ue=Ae[V],v.format!==tn?W!==null?Ce?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,ue.width,ue.height,W,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,V,le,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?P&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,ue.width,ue.height,W,se,ue.data):t.texImage2D(i.TEXTURE_2D,V,le,ue.width,ue.height,0,W,se,ue.data)}else if(v.isDataArrayTexture)if(Ce){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,le,N.width,N.height,N.depth),P)if(v.layerUpdates.size>0){const V=Yo(N.width,N.height,v.format,v.type);for(const Z of v.layerUpdates){const ne=N.data.subarray(Z*V/N.data.BYTES_PER_ELEMENT,(Z+1)*V/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,N.width,N.height,1,W,se,ne)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,W,se,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,N.width,N.height,N.depth,0,W,se,N.data);else if(v.isData3DTexture)Ce?(je&&t.texStorage3D(i.TEXTURE_3D,de,le,N.width,N.height,N.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,W,se,N.data)):t.texImage3D(i.TEXTURE_3D,0,le,N.width,N.height,N.depth,0,W,se,N.data);else if(v.isFramebufferTexture){if(je)if(Ce)t.texStorage2D(i.TEXTURE_2D,de,le,N.width,N.height);else{let V=N.width,Z=N.height;for(let ne=0;ne<de;ne++)t.texImage2D(i.TEXTURE_2D,ne,le,V,Z,0,W,se,null),V>>=1,Z>>=1}}else if(Ae.length>0){if(Ce&&je){const V=be(Ae[0]);t.texStorage2D(i.TEXTURE_2D,de,le,V.width,V.height)}for(let V=0,Z=Ae.length;V<Z;V++)ue=Ae[V],Ce?P&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,W,se,ue):t.texImage2D(i.TEXTURE_2D,V,le,W,se,ue);v.generateMipmaps=!1}else if(Ce){if(je){const V=be(N);t.texStorage2D(i.TEXTURE_2D,de,le,V.width,V.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W,se,N)}else t.texImage2D(i.TEXTURE_2D,0,le,W,se,N);m(v)&&h($),Me.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ae(T,v,F){if(v.image.length!==6)return;const $=Pe(T,v),te=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);const K=n.get(te);if(te.version!==K.__version||$===!0){t.activeTexture(i.TEXTURE0+F);const Me=$e.getPrimaries($e.workingColorSpace),he=v.colorSpace===Pn?null:$e.getPrimaries(v.colorSpace),ve=v.colorSpace===Pn||Me===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ye=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,W=[];for(let Z=0;Z<6;Z++)!Ye&&!N?W[Z]=_(v.image[Z],!0,a.maxCubemapSize):W[Z]=N?v.image[Z].image:v.image[Z],W[Z]=nt(v,W[Z]);const se=W[0],le=s.convert(v.format,v.colorSpace),ue=s.convert(v.type),Ae=E(v.internalFormat,le,ue,v.colorSpace),Ce=v.isVideoTexture!==!0,je=K.__version===void 0||$===!0,P=te.dataReady;let de=L(v,se);ye(i.TEXTURE_CUBE_MAP,v);let V;if(Ye){Ce&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ae,se.width,se.height);for(let Z=0;Z<6;Z++){V=W[Z].mipmaps;for(let ne=0;ne<V.length;ne++){const J=V[ne];v.format!==tn?le!==null?Ce?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne,0,0,J.width,J.height,le,J.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne,Ae,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne,0,0,J.width,J.height,le,ue,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne,Ae,J.width,J.height,0,le,ue,J.data)}}}else{if(V=v.mipmaps,Ce&&je){V.length>0&&de++;const Z=be(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ae,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(N){Ce?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,W[Z].width,W[Z].height,le,ue,W[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ae,W[Z].width,W[Z].height,0,le,ue,W[Z].data);for(let ne=0;ne<V.length;ne++){const ge=V[ne].image[Z].image;Ce?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne+1,0,0,ge.width,ge.height,le,ue,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne+1,Ae,ge.width,ge.height,0,le,ue,ge.data)}}else{Ce?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,le,ue,W[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ae,le,ue,W[Z]);for(let ne=0;ne<V.length;ne++){const J=V[ne];Ce?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne+1,0,0,le,ue,J.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ne+1,Ae,le,ue,J.image[Z])}}}m(v)&&h(i.TEXTURE_CUBE_MAP),K.__version=te.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function _e(T,v,F,$,te,K){const Me=s.convert(F.format,F.colorSpace),he=s.convert(F.type),ve=E(F.internalFormat,Me,he,F.colorSpace),Ye=n.get(v),N=n.get(F);if(N.__renderTarget=v,!Ye.__hasExternalTextures){const W=Math.max(1,v.width>>K),se=Math.max(1,v.height>>K);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,K,ve,W,se,v.depth,0,Me,he,null):t.texImage2D(te,K,ve,W,se,0,Me,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,te,N.__webglTexture,0,Ve(v)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,te,N.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(T,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const $=v.depthTexture,te=$&&$.isDepthTexture?$.type:null,K=M(v.stencilBuffer,te),Me=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=Ve(v);Re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,K,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,T)}else{const $=v.textures;for(let te=0;te<$.length;te++){const K=$[te],Me=s.convert(K.format,K.colorSpace),he=s.convert(K.type),ve=E(K.internalFormat,Me,he,K.colorSpace),Ye=Ve(v);F&&Re(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,ve,v.width,v.height):Re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye,ve,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ve,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);const te=$.__webglTexture,K=Ve(v);if(v.depthTexture.format===vi)Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(v.depthTexture.format===Ai)Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function De(T){const v=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){const te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",te)};$.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=$}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ke(v.__webglFramebuffer,T)}else if(F){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),ce(v.__webglDepthbuffer[$],T,!1);else{const te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ce(v.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(T,v,F){const $=n.get(T);v!==void 0&&_e($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&De(T)}function Je(T){const v=T.texture,F=n.get(T),$=n.get(v);T.addEventListener("dispose",w);const te=T.textures,K=T.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,r.memory.textures++),K){F.__webglFramebuffer=[];for(let he=0;he<6;he++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[he]=[];for(let ve=0;ve<v.mipmaps.length;ve++)F.__webglFramebuffer[he][ve]=i.createFramebuffer()}else F.__webglFramebuffer[he]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)F.__webglFramebuffer[he]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Me)for(let he=0,ve=te.length;he<ve;he++){const Ye=n.get(te[he]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),r.memory.textures++)}if(T.samples>0&&Re(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let he=0;he<te.length;he++){const ve=te[he];F.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[he]);const Ye=s.convert(ve.format,ve.colorSpace),N=s.convert(ve.type),W=E(ve.internalFormat,Ye,N,ve.colorSpace,T.isXRRenderTarget===!0),se=Ve(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,W,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,F.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),ye(i.TEXTURE_CUBE_MAP,v);for(let he=0;he<6;he++)if(v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)_e(F.__webglFramebuffer[he][ve],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve);else _e(F.__webglFramebuffer[he],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(v)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let he=0,ve=te.length;he<ve;he++){const Ye=te[he],N=n.get(Ye);t.bindTexture(i.TEXTURE_2D,N.__webglTexture),ye(i.TEXTURE_2D,Ye),_e(F.__webglFramebuffer,T,Ye,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m(Ye)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(he=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,$.__webglTexture),ye(he,v),v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)_e(F.__webglFramebuffer[ve],T,v,i.COLOR_ATTACHMENT0,he,ve);else _e(F.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,he,0);m(v)&&h(he),t.unbindTexture()}T.depthBuffer&&De(T)}function Ue(T){const v=T.textures;for(let F=0,$=v.length;F<$;F++){const te=v[F];if(m(te)){const K=S(T),Me=n.get(te).__webglTexture;t.bindTexture(K,Me),h(K),t.unbindTexture()}}}const rt=[],D=[];function Mt(T){if(T.samples>0){if(Re(T)===!1){const v=T.textures,F=T.width,$=T.height;let te=i.COLOR_BUFFER_BIT;const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(T),he=v.length>1;if(he)for(let ve=0;ve<v.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<v.length;ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const Ye=n.get(v[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,F,$,0,0,F,$,te,i.NEAREST),l===!0&&(rt.length=0,D.length=0,rt.push(i.COLOR_ATTACHMENT0+ve),T.depthBuffer&&T.resolveDepthBuffer===!1&&(rt.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let ve=0;ve<v.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const Ye=n.get(v[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ve(T){return Math.min(a.maxSamples,T.samples)}function Re(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function xe(T){const v=r.render.frame;d.get(T)!==v&&(d.set(T,v),T.update())}function nt(T,v){const F=T.colorSpace,$=T.format,te=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Ri&&F!==Pn&&($e.getTransfer(F)===tt?($!==tn||te!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Oe,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Re}function Qp(i,e){function t(n,a=Pn){let s;const r=$e.getTransfer(a);if(n===bn)return i.UNSIGNED_BYTE;if(n===Tr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ar)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return i.BYTE;if(n===_l)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===Er)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===ea)return i.HALF_FLOAT;if(n===xl)return i.ALPHA;if(n===Ml)return i.RGB;if(n===tn)return i.RGBA;if(n===bl)return i.LUMINANCE;if(n===yl)return i.LUMINANCE_ALPHA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===wr)return i.RED_INTEGER;if(n===El)return i.RG;if(n===Rr)return i.RG_INTEGER;if(n===Cr)return i.RGBA_INTEGER;if(n===ka||n===Da||n===La||n===Ia)if(r===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vs||n===Ws||n===Xs||n===qs)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ws)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===js||n===Ys||n===Ks)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===js||n===Ys)return r===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ks)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$s||n===Zs||n===Js||n===Qs||n===er||n===tr||n===nr||n===ir||n===ar||n===sr||n===rr||n===or||n===lr||n===cr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$s)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zs)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Js)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qs)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===er)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ir)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ar)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===or)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===ur||n===dr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ua)return r===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ur)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===hr||n===fr||n===pr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ua)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class em extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class ws{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),h=this._getHandJoint(u,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const d=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],f=d.position.distanceTo(c.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,im=`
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

}`;class am{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const a=new Ct,s=e.properties.get(a);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dn({vertexShader:nm,fragmentShader:im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sm extends Ci{constructor(e,t){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,u=null,d=null,c=null,f=null,p=null,g=null;const _=new am,m=t.getContextAttributes();let h=null,S=null;const E=[],M=[],L=new qe;let A=null;const w=new jt;w.viewport=new ht;const C=new jt;C.viewport=new ht;const y=[w,C],x=new em;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ae=E[X];return ae===void 0&&(ae=new ws,E[X]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(X){let ae=E[X];return ae===void 0&&(ae=new ws,E[X]=ae),ae.getGripSpace()},this.getHand=function(X){let ae=E[X];return ae===void 0&&(ae=new ws,E[X]=ae),ae.getHandSpace()};function O(X){const ae=M.indexOf(X.inputSource);if(ae===-1)return;const _e=E[ae];_e!==void 0&&(_e.update(X.inputSource,X.frame,u||r),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){a.removeEventListener("select",O),a.removeEventListener("selectstart",O),a.removeEventListener("selectend",O),a.removeEventListener("squeeze",O),a.removeEventListener("squeezestart",O),a.removeEventListener("squeezeend",O),a.removeEventListener("end",j),a.removeEventListener("inputsourceschange",Y);for(let X=0;X<E.length;X++){const ae=M[X];ae!==null&&(M[X]=null,E[X].disconnect(ae))}R=null,B=null,_.reset(),e.setRenderTarget(h),p=null,f=null,c=null,a=null,S=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(h=e.getRenderTarget(),a.addEventListener("select",O),a.addEventListener("selectstart",O),a.addEventListener("selectend",O),a.addEventListener("squeeze",O),a.addEventListener("squeezestart",O),a.addEventListener("squeezeend",O),a.addEventListener("end",j),a.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),a.renderState.layers===void 0){const ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Kn(p.framebufferWidth,p.framebufferHeight,{format:tn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,_e=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?Ai:vi,_e=m.stencil?Ti:Yn);const ke={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};c=new XRWebGLBinding(a,t),f=c.createProjectionLayer(ke),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Kn(f.textureWidth,f.textureHeight,{format:tn,type:bn,depthTexture:new Bl(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await a.requestReferenceSpace(o),Pe.setContext(a),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(X){for(let ae=0;ae<X.removed.length;ae++){const _e=X.removed[ae],ce=M.indexOf(_e);ce>=0&&(M[ce]=null,E[ce].disconnect(_e))}for(let ae=0;ae<X.added.length;ae++){const _e=X.added[ae];let ce=M.indexOf(_e);if(ce===-1){for(let De=0;De<E.length;De++)if(De>=M.length){M.push(_e),ce=De;break}else if(M[De]===null){M[De]=_e,ce=De;break}if(ce===-1)break}const ke=E[ce];ke&&ke.connect(_e)}}const q=new k,Q=new k;function G(X,ae,_e){q.setFromMatrixPosition(ae.matrixWorld),Q.setFromMatrixPosition(_e.matrixWorld);const ce=q.distanceTo(Q),ke=ae.projectionMatrix.elements,De=_e.projectionMatrix.elements,Oe=ke[14]/(ke[10]-1),Je=ke[14]/(ke[10]+1),Ue=(ke[9]+1)/ke[5],rt=(ke[9]-1)/ke[5],D=(ke[8]-1)/ke[0],Mt=(De[8]+1)/De[0],Ve=Oe*D,Re=Oe*Mt,xe=ce/(-D+Mt),nt=xe*-D;if(ae.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(nt),X.translateZ(xe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ke[10]===-1)X.projectionMatrix.copy(ae.projectionMatrix),X.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const be=Oe+xe,T=Je+xe,v=Ve-nt,F=Re+(ce-nt),$=Ue*Je/T*be,te=rt*Je/T*be;X.projectionMatrix.makePerspective(v,F,$,te,be,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,ae){ae===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ae.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let ae=X.near,_e=X.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(_e=_.depthFar)),x.near=C.near=w.near=ae,x.far=C.far=w.far=_e,(R!==x.near||B!==x.far)&&(a.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,B=x.far),w.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,x.layers.mask=w.layers.mask|C.layers.mask;const ce=X.parent,ke=x.cameras;re(x,ce);for(let De=0;De<ke.length;De++)re(ke[De],ce);ke.length===2?G(x,w,C):x.projectionMatrix.copy(w.projectionMatrix),ie(X,x,ce)};function ie(X,ae,_e){_e===null?X.matrix.copy(ae.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(ae.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ae.projectionMatrix),X.projectionMatrixInverse.copy(ae.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=mr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let pe=null;function ye(X,ae){if(d=ae.getViewerPose(u||r),g=ae,d!==null){const _e=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ce=!1;_e.length!==x.cameras.length&&(x.cameras.length=0,ce=!0);for(let De=0;De<_e.length;De++){const Oe=_e[De];let Je=null;if(p!==null)Je=p.getViewport(Oe);else{const rt=c.getViewSubImage(f,Oe);Je=rt.viewport,De===0&&(e.setRenderTargetTextures(S,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(S))}let Ue=y[De];Ue===void 0&&(Ue=new jt,Ue.layers.enable(De),Ue.viewport=new ht,y[De]=Ue),Ue.matrix.fromArray(Oe.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Oe.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Je.x,Je.y,Je.width,Je.height),De===0&&(x.matrix.copy(Ue.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ce===!0&&x.cameras.push(Ue)}const ke=a.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const De=c.getDepthInformation(_e[0]);De&&De.isValid&&De.texture&&_.init(e,De,a.renderState)}}for(let _e=0;_e<E.length;_e++){const ce=M[_e],ke=E[_e];ce!==null&&ke!==void 0&&ke.update(ce,ae,u||r)}pe&&pe(X,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}const Pe=new Fl;Pe.setAnimationLoop(ye),this.setAnimationLoop=function(X){pe=X},this.dispose=function(){}}}const Bn=new ln,rm=new ut;function om(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Il(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function a(m,h,S,E,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),c(m,h)):h.isMeshPhongMaterial?(s(m,h),d(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,S,E):h.isSpriteMaterial?u(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Dt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Dt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const S=e.get(h),E=S.envMap,M=S.envMapRotation;E&&(m.envMap.value=E,Bn.copy(M),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),m.envMapRotation.value.setFromMatrix4(rm.makeRotationFromEuler(Bn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,S,E){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=E*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function c(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Dt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function lm(i,e,t,n){let a={},s={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){const M=E.program;n.uniformBlockBinding(S,M)}function u(S,E){let M=a[S.id];M===void 0&&(g(S),M=d(S),a[S.id]=M,S.addEventListener("dispose",m));const L=E.program;n.updateUBOMapping(S,L);const A=e.render.frame;s[S.id]!==A&&(f(S),s[S.id]=A)}function d(S){const E=c();S.__bindingPointIndex=E;const M=i.createBuffer(),L=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function c(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const E=a[S.id],M=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,w=M.length;A<w;A++){const C=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,x=C.length;y<x;y++){const R=C[y];if(p(R,A,y,L)===!0){const B=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let j=0;for(let Y=0;Y<O.length;Y++){const q=O[Y],Q=_(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,B+j,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,j),j+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,E,M,L){const A=S.value,w=E+"_"+M;if(L[w]===void 0)return typeof A=="number"||typeof A=="boolean"?L[w]=A:L[w]=A.clone(),!0;{const C=L[w];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return L[w]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(S){const E=S.uniforms;let M=0;const L=16;for(let w=0,C=E.length;w<C;w++){const y=Array.isArray(E[w])?E[w]:[E[w]];for(let x=0,R=y.length;x<R;x++){const B=y[x],O=Array.isArray(B.value)?B.value:[B.value];for(let j=0,Y=O.length;j<Y;j++){const q=O[j],Q=_(q),G=M%L,re=G%Q.boundary,ie=G+re;M+=re,ie!==0&&L-ie<Q.storage&&(M+=L-ie),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=Q.storage}}}const A=M%L;return A>0&&(M+=L-A),S.__size=M,S.__cache={},this}function _(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){const E=S.target;E.removeEventListener("dispose",m);const M=r.indexOf(E.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(a[E.id]),delete a[E.id],delete s[E.id]}function h(){for(const S in a)i.deleteBuffer(a[S]);r=[],a={},s={}}return{bind:l,update:u,dispose:h}}class cm{constructor(e={}){const{canvas:t=$c(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=xn,this.toneMappingExposure=1;const M=this;let L=!1,A=0,w=0,C=null,y=-1,x=null;const R=new ht,B=new ht;let O=null;const j=new Ke(0);let Y=0,q=t.width,Q=t.height,G=1,re=null,ie=null;const pe=new ht(0,0,q,Q),ye=new ht(0,0,q,Q);let Pe=!1;const X=new Dr;let ae=!1,_e=!1;const ce=new ut,ke=new ut,De=new k,Oe=new ht,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function rt(){return C===null?G:1}let D=n;function Mt(b,I){return t.getContext(b,I)}try{const b={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sr}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",J,!1),D===null){const I="webgl2";if(D=Mt(I,b),D===null)throw Mt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Re,xe,nt,be,T,v,F,$,te,K,Me,he,ve,Ye,N,W,se,le,ue,Ae,Ce,je,P;function de(){Ve=new pf(D),Ve.init(),Ce=new Qp(D,Ve),Re=new lf(D,Ve,e,Ce),xe=new $p(D,Ve),Re.reverseDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),nt=new _f(D),be=new Up,T=new Jp(D,Ve,xe,be,Re,Ce,nt),v=new uf(M),F=new ff(M),$=new Su(D),je=new rf(D,$),te=new mf(D,$,nt,je),K=new xf(D,te,$,nt),le=new vf(D,Re,T),N=new cf(be),Me=new Ip(M,v,F,Ve,Re,je,N),he=new om(M,be),ve=new Fp,Ye=new Vp(Ve),se=new sf(M,v,F,xe,K,p,l),W=new Yp(M,K,Re),P=new lm(D,nt,Re,xe),ue=new of(D,Ve,nt),Ae=new gf(D,Ve,nt),nt.programs=Me.programs,M.capabilities=Re,M.extensions=Ve,M.properties=be,M.renderLists=ve,M.shadowMap=W,M.state=xe,M.info=nt}de();const V=new sm(M,D);this.xr=V,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(q,Q,!1))},this.getSize=function(b){return b.set(q,Q)},this.setSize=function(b,I,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Q=I,t.width=Math.floor(b*G),t.height=Math.floor(I*G),z===!0&&(t.style.width=b+"px",t.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(q*G,Q*G).floor()},this.setDrawingBufferSize=function(b,I,z){q=b,Q=I,G=z,t.width=Math.floor(b*z),t.height=Math.floor(I*z),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(pe)},this.setViewport=function(b,I,z,H){b.isVector4?pe.set(b.x,b.y,b.z,b.w):pe.set(b,I,z,H),xe.viewport(R.copy(pe).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(ye)},this.setScissor=function(b,I,z,H){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,I,z,H),xe.scissor(B.copy(ye).multiplyScalar(G).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(b){xe.setScissorTest(Pe=b)},this.setOpaqueSort=function(b){re=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(b=!0,I=!0,z=!0){let H=0;if(b){let U=!1;if(C!==null){const oe=C.texture.format;U=oe===Cr||oe===Rr||oe===wr}if(U){const oe=C.texture.type,me=oe===bn||oe===Yn||oe===$i||oe===Ti||oe===Tr||oe===Ar,Se=se.getClearColor(),Ee=se.getClearAlpha(),Fe=Se.r,He=Se.g,Te=Se.b;me?(g[0]=Fe,g[1]=He,g[2]=Te,g[3]=Ee,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Fe,_[1]=He,_[2]=Te,_[3]=Ee,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}I&&(H|=D.DEPTH_BUFFER_BIT),z&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",J,!1),ve.dispose(),Ye.dispose(),be.dispose(),v.dispose(),F.dispose(),K.dispose(),je.dispose(),P.dispose(),Me.dispose(),V.dispose(),V.removeEventListener("sessionstart",Li),V.removeEventListener("sessionend",Ii),Ln.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ne(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const b=nt.autoReset,I=W.enabled,z=W.autoUpdate,H=W.needsUpdate,U=W.type;de(),nt.autoReset=b,W.enabled=I,W.autoUpdate=z,W.needsUpdate=H,W.type=U}function J(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ge(b){const I=b.target;I.removeEventListener("dispose",ge),ze(I)}function ze(b){ot(b),be.remove(b)}function ot(b){const I=be.get(b).programs;I!==void 0&&(I.forEach(function(z){Me.releaseProgram(z)}),b.isShaderMaterial&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,z,H,U,oe){I===null&&(I=Je);const me=U.isMesh&&U.matrixWorld.determinant()<0,Se=sc(b,I,z,H,U);xe.setMaterial(H,me);let Ee=z.index,Fe=1;if(H.wireframe===!0){if(Ee=te.getWireframeAttribute(z),Ee===void 0)return;Fe=2}const He=z.drawRange,Te=z.attributes.position;let Ze=He.start*Fe,at=(He.start+He.count)*Fe;oe!==null&&(Ze=Math.max(Ze,oe.start*Fe),at=Math.min(at,(oe.start+oe.count)*Fe)),Ee!==null?(Ze=Math.max(Ze,0),at=Math.min(at,Ee.count)):Te!=null&&(Ze=Math.max(Ze,0),at=Math.min(at,Te.count));const lt=at-Ze;if(lt<0||lt===1/0)return;je.setup(U,H,Se,z,Ee);let It,Qe=ue;if(Ee!==null&&(It=$.get(Ee),Qe=Ae,Qe.setIndex(It)),U.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*rt()),Qe.setMode(D.LINES)):Qe.setMode(D.TRIANGLES);else if(U.isLine){let we=H.linewidth;we===void 0&&(we=1),xe.setLineWidth(we*rt()),U.isLineSegments?Qe.setMode(D.LINES):U.isLineLoop?Qe.setMode(D.LINE_LOOP):Qe.setMode(D.LINE_STRIP)}else U.isPoints?Qe.setMode(D.POINTS):U.isSprite&&Qe.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Qe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const we=U._multiDrawStarts,cn=U._multiDrawCounts,et=U._multiDrawCount,Kt=Ee?$.get(Ee).bytesPerElement:1,Jn=be.get(H).currentProgram.getUniforms();for(let Ht=0;Ht<et;Ht++)Jn.setValue(D,"_gl_DrawID",Ht),Qe.render(we[Ht]/Kt,cn[Ht])}else if(U.isInstancedMesh)Qe.renderInstances(Ze,lt,U.count);else if(z.isInstancedBufferGeometry){const we=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,cn=Math.min(z.instanceCount,we);Qe.renderInstances(Ze,lt,cn)}else Qe.render(Ze,lt)};function We(b,I,z){b.transparent===!0&&b.side===Bt&&b.forceSinglePass===!1?(b.side=Dt,b.needsUpdate=!0,ra(b,I,z),b.side=zt,b.needsUpdate=!0,ra(b,I,z),b.side=Bt):ra(b,I,z)}this.compile=function(b,I,z=null){z===null&&(z=b),h=Ye.get(z),h.init(I),E.push(h),z.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),b!==z&&b.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),h.setupLights();const H=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const oe=U.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){const Se=oe[me];We(Se,z,U),H.add(Se)}else We(oe,z,U),H.add(oe)}),E.pop(),h=null,H},this.compileAsync=function(b,I,z=null){const H=this.compile(b,I,z);return new Promise(U=>{function oe(){if(H.forEach(function(me){be.get(me).currentProgram.isReady()&&H.delete(me)}),H.size===0){U(b);return}setTimeout(oe,10)}Ve.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let bt=null;function Pt(b){bt&&bt(b)}function Li(){Ln.stop()}function Ii(){Ln.start()}const Ln=new Fl;Ln.setAnimationLoop(Pt),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(b){bt=b,V.setAnimationLoop(b),b===null?Ln.stop():Ln.start()},V.addEventListener("sessionstart",Li),V.addEventListener("sessionend",Ii),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(I),I=V.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,I,C),h=Ye.get(b,E.length),h.init(I),E.push(h),ke.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),X.setFromProjectionMatrix(ke),_e=this.localClippingEnabled,ae=N.init(this.clippingPlanes,_e),m=ve.get(b,S.length),m.init(),S.push(m),V.enabled===!0&&V.isPresenting===!0){const oe=M.xr.getDepthSensingMesh();oe!==null&&Za(oe,I,-1/0,M.sortObjects)}Za(b,I,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(re,ie),Ue=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ue&&se.addToRenderList(m,b),this.info.render.frame++,ae===!0&&N.beginShadows();const z=h.state.shadowsArray;W.render(z,b,I),ae===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,U=m.transmissive;if(h.setupLights(),I.isArrayCamera){const oe=I.cameras;if(U.length>0)for(let me=0,Se=oe.length;me<Se;me++){const Ee=oe[me];Xr(H,U,b,Ee)}Ue&&se.render(b);for(let me=0,Se=oe.length;me<Se;me++){const Ee=oe[me];Wr(m,b,Ee,Ee.viewport)}}else U.length>0&&Xr(H,U,b,I),Ue&&se.render(b),Wr(m,b,I);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(M,b,I),je.resetDefaultState(),y=-1,x=null,E.pop(),E.length>0?(h=E[E.length-1],ae===!0&&N.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Za(b,I,z,H){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){H&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ke);const me=K.update(b),Se=b.material;Se.visible&&m.push(b,me,Se,z,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){const me=K.update(b),Se=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Oe.copy(me.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(ke)),Array.isArray(Se)){const Ee=me.groups;for(let Fe=0,He=Ee.length;Fe<He;Fe++){const Te=Ee[Fe],Ze=Se[Te.materialIndex];Ze&&Ze.visible&&m.push(b,me,Ze,z,Oe.z,Te)}}else Se.visible&&m.push(b,me,Se,z,Oe.z,null)}}const oe=b.children;for(let me=0,Se=oe.length;me<Se;me++)Za(oe[me],I,z,H)}function Wr(b,I,z,H){const U=b.opaque,oe=b.transmissive,me=b.transparent;h.setupLightsView(z),ae===!0&&N.setGlobalState(M.clippingPlanes,z),H&&xe.viewport(R.copy(H)),U.length>0&&sa(U,I,z),oe.length>0&&sa(oe,I,z),me.length>0&&sa(me,I,z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Xr(b,I,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new Kn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?ea:bn,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const oe=h.state.transmissionRenderTarget[H.id],me=H.viewport||R;oe.setSize(me.z,me.w);const Se=M.getRenderTarget();M.setRenderTarget(oe),M.getClearColor(j),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&se.render(z);const Ee=M.toneMapping;M.toneMapping=xn;const Fe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),ae===!0&&N.setGlobalState(M.clippingPlanes,H),sa(b,z,H),T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Te=0,Ze=I.length;Te<Ze;Te++){const at=I[Te],lt=at.object,It=at.geometry,Qe=at.material,we=at.group;if(Qe.side===Bt&&lt.layers.test(H.layers)){const cn=Qe.side;Qe.side=Dt,Qe.needsUpdate=!0,qr(lt,z,H,It,Qe,we),Qe.side=cn,Qe.needsUpdate=!0,He=!0}}He===!0&&(T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe))}M.setRenderTarget(Se),M.setClearColor(j,Y),Fe!==void 0&&(H.viewport=Fe),M.toneMapping=Ee}function sa(b,I,z){const H=I.isScene===!0?I.overrideMaterial:null;for(let U=0,oe=b.length;U<oe;U++){const me=b[U],Se=me.object,Ee=me.geometry,Fe=H===null?me.material:H,He=me.group;Se.layers.test(z.layers)&&qr(Se,I,z,Ee,Fe,He)}}function qr(b,I,z,H,U,oe){b.onBeforeRender(M,I,z,H,U,oe),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(M,I,z,H,b,oe),U.transparent===!0&&U.side===Bt&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,M.renderBufferDirect(z,I,H,U,b,oe),U.side=zt,U.needsUpdate=!0,M.renderBufferDirect(z,I,H,U,b,oe),U.side=Bt):M.renderBufferDirect(z,I,H,U,b,oe),b.onAfterRender(M,I,z,H,U,oe)}function ra(b,I,z){I.isScene!==!0&&(I=Je);const H=be.get(b),U=h.state.lights,oe=h.state.shadowsArray,me=U.state.version,Se=Me.getParameters(b,U.state,oe,I,z),Ee=Me.getProgramCacheKey(Se);let Fe=H.programs;H.environment=b.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(b.isMeshStandardMaterial?F:v).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",ge),Fe=new Map,H.programs=Fe);let He=Fe.get(Ee);if(He!==void 0){if(H.currentProgram===He&&H.lightsStateVersion===me)return Yr(b,Se),He}else Se.uniforms=Me.getUniforms(b),b.onBeforeCompile(Se,M),He=Me.acquireProgram(Se,Ee),Fe.set(Ee,He),H.uniforms=Se.uniforms;const Te=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=N.uniform),Yr(b,Se),H.needsLights=oc(b),H.lightsStateVersion=me,H.needsLights&&(Te.ambientLightColor.value=U.state.ambient,Te.lightProbe.value=U.state.probe,Te.directionalLights.value=U.state.directional,Te.directionalLightShadows.value=U.state.directionalShadow,Te.spotLights.value=U.state.spot,Te.spotLightShadows.value=U.state.spotShadow,Te.rectAreaLights.value=U.state.rectArea,Te.ltc_1.value=U.state.rectAreaLTC1,Te.ltc_2.value=U.state.rectAreaLTC2,Te.pointLights.value=U.state.point,Te.pointLightShadows.value=U.state.pointShadow,Te.hemisphereLights.value=U.state.hemi,Te.directionalShadowMap.value=U.state.directionalShadowMap,Te.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Te.spotShadowMap.value=U.state.spotShadowMap,Te.spotLightMatrix.value=U.state.spotLightMatrix,Te.spotLightMap.value=U.state.spotLightMap,Te.pointShadowMap.value=U.state.pointShadowMap,Te.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=He,H.uniformsList=null,He}function jr(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=Na.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Yr(b,I){const z=be.get(b);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function sc(b,I,z,H,U){I.isScene!==!0&&(I=Je),T.resetTextureUnits();const oe=I.fog,me=H.isMeshStandardMaterial?I.environment:null,Se=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ri,Ee=(H.isMeshStandardMaterial?F:v).get(H.envMap||me),Fe=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,He=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Te=!!z.morphAttributes.position,Ze=!!z.morphAttributes.normal,at=!!z.morphAttributes.color;let lt=xn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(lt=M.toneMapping);const It=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Qe=It!==void 0?It.length:0,we=be.get(H),cn=h.state.lights;if(ae===!0&&(_e===!0||b!==x)){const Xt=b===x&&H.id===y;N.setState(H,b,Xt)}let et=!1;H.version===we.__version?(we.needsLights&&we.lightsStateVersion!==cn.state.version||we.outputColorSpace!==Se||U.isBatchedMesh&&we.batching===!1||!U.isBatchedMesh&&we.batching===!0||U.isBatchedMesh&&we.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&we.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&we.instancing===!1||!U.isInstancedMesh&&we.instancing===!0||U.isSkinnedMesh&&we.skinning===!1||!U.isSkinnedMesh&&we.skinning===!0||U.isInstancedMesh&&we.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&we.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&we.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&we.instancingMorph===!1&&U.morphTexture!==null||we.envMap!==Ee||H.fog===!0&&we.fog!==oe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==N.numPlanes||we.numIntersection!==N.numIntersection)||we.vertexAlphas!==Fe||we.vertexTangents!==He||we.morphTargets!==Te||we.morphNormals!==Ze||we.morphColors!==at||we.toneMapping!==lt||we.morphTargetsCount!==Qe)&&(et=!0):(et=!0,we.__version=H.version);let Kt=we.currentProgram;et===!0&&(Kt=ra(H,I,U));let Jn=!1,Ht=!1,Ui=!1;const ct=Kt.getUniforms(),an=we.uniforms;if(xe.useProgram(Kt.program)&&(Jn=!0,Ht=!0,Ui=!0),H.id!==y&&(y=H.id,Ht=!0),Jn||x!==b){xe.buffers.depth.getReversed()?(ce.copy(b.projectionMatrix),Jc(ce),Qc(ce),ct.setValue(D,"projectionMatrix",ce)):ct.setValue(D,"projectionMatrix",b.projectionMatrix),ct.setValue(D,"viewMatrix",b.matrixWorldInverse);const yn=ct.map.cameraPosition;yn!==void 0&&yn.setValue(D,De.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&ct.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Ht=!0,Ui=!0)}if(U.isSkinnedMesh){ct.setOptional(D,U,"bindMatrix"),ct.setOptional(D,U,"bindMatrixInverse");const Xt=U.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ct.setValue(D,"boneTexture",Xt.boneTexture,T))}U.isBatchedMesh&&(ct.setOptional(D,U,"batchingTexture"),ct.setValue(D,"batchingTexture",U._matricesTexture,T),ct.setOptional(D,U,"batchingIdTexture"),ct.setValue(D,"batchingIdTexture",U._indirectTexture,T),ct.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&ct.setValue(D,"batchingColorTexture",U._colorsTexture,T));const Ni=z.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&le.update(U,z,Kt),(Ht||we.receiveShadow!==U.receiveShadow)&&(we.receiveShadow=U.receiveShadow,ct.setValue(D,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(an.envMap.value=Ee,an.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(an.envMapIntensity.value=I.environmentIntensity),Ht&&(ct.setValue(D,"toneMappingExposure",M.toneMappingExposure),we.needsLights&&rc(an,Ui),oe&&H.fog===!0&&he.refreshFogUniforms(an,oe),he.refreshMaterialUniforms(an,H,G,Q,h.state.transmissionRenderTarget[b.id]),Na.upload(D,jr(we),an,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Na.upload(D,jr(we),an,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(D,"center",U.center),ct.setValue(D,"modelViewMatrix",U.modelViewMatrix),ct.setValue(D,"normalMatrix",U.normalMatrix),ct.setValue(D,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Xt=H.uniformsGroups;for(let yn=0,Sn=Xt.length;yn<Sn;yn++){const Kr=Xt[yn];P.update(Kr,Kt),P.bind(Kr,Kt)}}return Kt}function rc(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function oc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,I,z){be.get(b.texture).__webglTexture=I,be.get(b.depthTexture).__webglTexture=z;const H=be.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){const z=be.get(b);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,z=0){C=b,A=I,w=z;let H=!0,U=null,oe=!1,me=!1;if(b){const Ee=be.get(b);if(Ee.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Ee.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Ee.__hasExternalTextures)T.rebindTextures(b,be.get(b.texture).__webglTexture,be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Te=b.depthTexture;if(Ee.__boundDepthTexture!==Te){if(Te!==null&&be.has(Te)&&(b.width!==Te.image.width||b.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(me=!0);const He=be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[I])?U=He[I][z]:U=He[I],oe=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?U=be.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?U=He[z]:U=He,R.copy(b.viewport),B.copy(b.scissor),O=b.scissorTest}else R.copy(pe).multiplyScalar(G).floor(),B.copy(ye).multiplyScalar(G).floor(),O=Pe;if(xe.bindFramebuffer(D.FRAMEBUFFER,U)&&H&&xe.drawBuffers(b,U),xe.viewport(R),xe.scissor(B),xe.setScissorTest(O),oe){const Ee=be.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ee.__webglTexture,z)}else if(me){const Ee=be.get(b.texture),Fe=I||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.__webglTexture,z||0,Fe)}y=-1},this.readRenderTargetPixels=function(b,I,z,H,U,oe,me){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){xe.bindFramebuffer(D.FRAMEBUFFER,Se);try{const Ee=b.texture,Fe=Ee.format,He=Ee.type;if(!Re.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-H&&z>=0&&z<=b.height-U&&D.readPixels(I,z,H,U,Ce.convert(Fe),Ce.convert(He),oe)}finally{const Ee=C!==null?be.get(C).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,I,z,H,U,oe,me){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){const Ee=b.texture,Fe=Ee.format,He=Ee.type;if(!Re.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-H&&z>=0&&z<=b.height-U){xe.bindFramebuffer(D.FRAMEBUFFER,Se);const Te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Te),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(I,z,H,U,Ce.convert(Fe),Ce.convert(He),0);const Ze=C!==null?be.get(C).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Ze);const at=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zc(D,at,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer(Te),D.deleteSync(at),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,z=0){b.isTexture!==!0&&(Vi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);const H=Math.pow(2,-z),U=Math.floor(b.image.width*H),oe=Math.floor(b.image.height*H),me=I!==null?I.x:0,Se=I!==null?I.y:0;T.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,me,Se,U,oe),xe.unbindTexture()},this.copyTextureToTexture=function(b,I,z=null,H=null,U=0){b.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],I=arguments[2],U=arguments[3]||0,z=null);let oe,me,Se,Ee,Fe,He,Te,Ze,at;const lt=b.isCompressedTexture?b.mipmaps[U]:b.image;z!==null?(oe=z.max.x-z.min.x,me=z.max.y-z.min.y,Se=z.isBox3?z.max.z-z.min.z:1,Ee=z.min.x,Fe=z.min.y,He=z.isBox3?z.min.z:0):(oe=lt.width,me=lt.height,Se=lt.depth||1,Ee=0,Fe=0,He=0),H!==null?(Te=H.x,Ze=H.y,at=H.z):(Te=0,Ze=0,at=0);const It=Ce.convert(I.format),Qe=Ce.convert(I.type);let we;I.isData3DTexture?(T.setTexture3D(I,0),we=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(T.setTexture2DArray(I,0),we=D.TEXTURE_2D_ARRAY):(T.setTexture2D(I,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const cn=D.getParameter(D.UNPACK_ROW_LENGTH),et=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Kt=D.getParameter(D.UNPACK_SKIP_PIXELS),Jn=D.getParameter(D.UNPACK_SKIP_ROWS),Ht=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ee),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,He);const Ui=b.isDataArrayTexture||b.isData3DTexture,ct=I.isDataArrayTexture||I.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const an=be.get(b),Ni=be.get(I),Xt=be.get(an.__renderTarget),yn=be.get(Ni.__renderTarget);xe.bindFramebuffer(D.READ_FRAMEBUFFER,Xt.__webglFramebuffer),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Sn=0;Sn<Se;Sn++)Ui&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(b).__webglTexture,U,He+Sn),b.isDepthTexture?(ct&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(I).__webglTexture,U,at+Sn),D.blitFramebuffer(Ee,Fe,oe,me,Te,Ze,oe,me,D.DEPTH_BUFFER_BIT,D.NEAREST)):ct?D.copyTexSubImage3D(we,U,Te,Ze,at+Sn,Ee,Fe,oe,me):D.copyTexSubImage2D(we,U,Te,Ze,at+Sn,Ee,Fe,oe,me);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ct?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(we,U,Te,Ze,at,oe,me,Se,It,Qe,lt.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(we,U,Te,Ze,at,oe,me,Se,It,lt.data):D.texSubImage3D(we,U,Te,Ze,at,oe,me,Se,It,Qe,lt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,U,Te,Ze,oe,me,It,Qe,lt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,U,Te,Ze,lt.width,lt.height,It,lt.data):D.texSubImage2D(D.TEXTURE_2D,U,Te,Ze,oe,me,It,Qe,lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,cn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,et),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Jn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht),U===0&&I.generateMipmaps&&D.generateMipmap(we),xe.unbindTexture()},this.copyTextureToTexture3D=function(b,I,z=null,H=null,U=0){return b.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,b=arguments[2],I=arguments[3],U=arguments[4]||0),Vi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,I,z,H,U)},this.initRenderTarget=function(b){be.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){A=0,w=0,C=null,xe.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}class Ir{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Ir(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class um extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wl extends ki{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const za=new k,Ha=new k,Ko=new ut,Gi=new Pr,Ra=new qa,Rs=new k,$o=new k;class Xl extends St{constructor(e=new Lt,t=new Wl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let a=1,s=t.count;a<s;a++)za.fromBufferAttribute(t,a-1),Ha.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=za.distanceTo(Ha);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(a),Ra.radius+=s,e.ray.intersectsSphere(Ra)===!1)return;Ko.copy(a).invert(),Gi.copy(e.ray).applyMatrix4(Ko);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=u){const h=d.getX(_),S=d.getX(_+1),E=Ca(this,e,Gi,l,h,S);E&&t.push(E)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(p),h=Ca(this,e,Gi,l,_,m);h&&t.push(h)}}else{const p=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=u){const h=Ca(this,e,Gi,l,_,_+1);h&&t.push(h)}if(this.isLineLoop){const _=Ca(this,e,Gi,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ca(i,e,t,n,a,s){const r=i.geometry.attributes.position;if(za.fromBufferAttribute(r,a),Ha.fromBufferAttribute(r,s),t.distanceSqToSegment(za,Ha,Rs,$o)>n)return;Rs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Rs);if(!(l<e.near||l>e.far))return{distance:l,point:$o.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class ql extends Ct{constructor(e,t,n,a,s,r,o,l,u){super(e,t,n,a,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Lt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);const s=[],r=[],o=[],l=[],u=new k,d=new qe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,f=3;c<=t;c++,f+=3){const p=n+c/t*a;u.x=e*Math.cos(p),u.y=e*Math.sin(p),r.push(u.x,u.y,u.z),o.push(0,0,1),d.x=(r[f]/e+1)/2,d.y=(r[f+1]/e+1)/2,l.push(d.x,d.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends Lt{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const u=this;a=Math.floor(a),s=Math.floor(s);const d=[],c=[],f=[],p=[];let g=0;const _=[],m=n/2;let h=0;S(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function S(){const M=new k,L=new k;let A=0;const w=(t-e)/n;for(let C=0;C<=s;C++){const y=[],x=C/s,R=x*(t-e)+e;for(let B=0;B<=a;B++){const O=B/a,j=O*l+o,Y=Math.sin(j),q=Math.cos(j);L.x=R*Y,L.y=-x*n+m,L.z=R*q,c.push(L.x,L.y,L.z),M.set(Y,w,q).normalize(),f.push(M.x,M.y,M.z),p.push(O,1-x),y.push(g++)}_.push(y)}for(let C=0;C<a;C++)for(let y=0;y<s;y++){const x=_[y][C],R=_[y+1][C],B=_[y+1][C+1],O=_[y][C+1];(e>0||y!==0)&&(d.push(x,R,O),A+=3),(t>0||y!==s-1)&&(d.push(R,B,O),A+=3)}u.addGroup(h,A,0),h+=A}function E(M){const L=g,A=new qe,w=new k;let C=0;const y=M===!0?e:t,x=M===!0?1:-1;for(let B=1;B<=a;B++)c.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;const R=g;for(let B=0;B<=a;B++){const j=B/a*l+o,Y=Math.cos(j),q=Math.sin(j);w.x=y*q,w.y=m*x,w.z=y*Y,c.push(w.x,w.y,w.z),f.push(0,x,0),A.x=Y*.5+.5,A.y=q*.5*x+.5,p.push(A.x,A.y),g++}for(let B=0;B<a;B++){const O=L+B,j=R+B;M===!0?d.push(j,j+1,O):d.push(j+1,j,O),C+=3}u.addGroup(h,C,M===!0?1:2),h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ur extends Et{constructor(e=1,t=1,n=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Ur(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ya extends Lt{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};const s=[],r=[];o(a),u(n),d(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new k,M=new k,L=new k;for(let A=0;A<t.length;A+=3)p(t[A+0],E),p(t[A+1],M),p(t[A+2],L),l(E,M,L,S)}function l(S,E,M,L){const A=L+1,w=[];for(let C=0;C<=A;C++){w[C]=[];const y=S.clone().lerp(M,C/A),x=E.clone().lerp(M,C/A),R=A-C;for(let B=0;B<=R;B++)B===0&&C===A?w[C][B]=y:w[C][B]=y.clone().lerp(x,B/R)}for(let C=0;C<A;C++)for(let y=0;y<2*(A-C)-1;y++){const x=Math.floor(y/2);y%2===0?(f(w[C][x+1]),f(w[C+1][x]),f(w[C][x])):(f(w[C][x+1]),f(w[C+1][x+1]),f(w[C+1][x]))}}function u(S){const E=new k;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(S),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function d(){const S=new k;for(let E=0;E<s.length;E+=3){S.x=s[E+0],S.y=s[E+1],S.z=s[E+2];const M=m(S)/2/Math.PI+.5,L=h(S)/Math.PI+.5;r.push(M,1-L)}g(),c()}function c(){for(let S=0;S<r.length;S+=6){const E=r[S+0],M=r[S+2],L=r[S+4],A=Math.max(E,M,L),w=Math.min(E,M,L);A>.9&&w<.1&&(E<.2&&(r[S+0]+=1),M<.2&&(r[S+2]+=1),L<.2&&(r[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function p(S,E){const M=S*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){const S=new k,E=new k,M=new k,L=new k,A=new qe,w=new qe,C=new qe;for(let y=0,x=0;y<s.length;y+=9,x+=6){S.set(s[y+0],s[y+1],s[y+2]),E.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),A.set(r[x+0],r[x+1]),w.set(r[x+2],r[x+3]),C.set(r[x+4],r[x+5]),L.copy(S).add(E).add(M).divideScalar(3);const R=m(L);_(A,x+0,S,R),_(w,x+2,E,R),_(C,x+4,M,R)}}function _(S,E,M,L){L<0&&S.x===1&&(r[E]=S.x-1),M.x===0&&M.z===0&&(r[E]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.vertices,e.indices,e.radius,e.details)}}class mi extends Ya{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,a=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-n,0,-a,n,0,a,-n,0,a,n,-a,-n,0,-a,n,0,a,-n,0,a,n,0,-n,0,-a,n,0,-a,-n,0,a,n,0,a],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mi(e.radius,e.detail)}}class Nr extends Ya{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,a,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nr(e.radius,e.detail)}}class Wn extends Lt{constructor(e=.5,t=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);const o=[],l=[],u=[],d=[];let c=e;const f=(t-e)/a,p=new k,g=new qe;for(let _=0;_<=a;_++){for(let m=0;m<=n;m++){const h=s+m/n*r;p.x=c*Math.cos(h),p.y=c*Math.sin(h),l.push(p.x,p.y,p.z),u.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}c+=f}for(let _=0;_<a;_++){const m=_*(n+1);for(let h=0;h<n;h++){const S=h+m,E=S,M=S+n+1,L=S+n+2,A=S+1;o.push(E,M,A),o.push(M,L,A)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ji extends Lt{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let u=0;const d=[],c=new k,f=new k,p=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){const S=[],E=h/n;let M=0;h===0&&r===0?M=.5/t:h===n&&l===Math.PI&&(M=-.5/t);for(let L=0;L<=t;L++){const A=L/t;c.x=-e*Math.cos(a+A*s)*Math.sin(r+E*o),c.y=e*Math.cos(r+E*o),c.z=e*Math.sin(a+A*s)*Math.sin(r+E*o),g.push(c.x,c.y,c.z),f.copy(c).normalize(),_.push(f.x,f.y,f.z),m.push(A+M,1-E),S.push(u++)}d.push(S)}for(let h=0;h<n;h++)for(let S=0;S<t;S++){const E=d[h][S+1],M=d[h][S],L=d[h+1][S],A=d[h+1][S+1];(h!==0||r>0)&&p.push(E,M,A),(h!==n-1||l<Math.PI)&&p.push(M,L,A)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fr extends Lt{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s},n=Math.floor(n),a=Math.floor(a);const r=[],o=[],l=[],u=[],d=new k,c=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=a;g++){const _=g/a*s,m=p/n*Math.PI*2;c.x=(e+t*Math.cos(m))*Math.cos(_),c.y=(e+t*Math.cos(m))*Math.sin(_),c.z=t*Math.sin(m),o.push(c.x,c.y,c.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(c,d).normalize(),l.push(f.x,f.y,f.z),u.push(g/a),u.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=a;g++){const _=(a+1)*p+g-1,m=(a+1)*(p-1)+g-1,h=(a+1)*(p-1)+g,S=(a+1)*p+g;r.push(_,m,S),r.push(m,h,S)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nt extends ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Zo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class dm{constructor(e,t,n){const a=this;let s=!1,r=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,s===!1&&a.onStart!==void 0&&a.onStart(d,r,o),s=!0},this.itemEnd=function(d){r++,a.onProgress!==void 0&&a.onProgress(d,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(d){a.onError!==void 0&&a.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,c){return u.push(d,c),this},this.removeHandler=function(d){const c=u.indexOf(d);return c!==-1&&u.splice(c,2),this},this.getHandler=function(d){for(let c=0,f=u.length;c<f;c+=2){const p=u[c],g=u[c+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const hm=new dm;class Or{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Or.DEFAULT_MATERIAL_NAME="__DEFAULT";class fm extends Or{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=Zo.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const o=Zi("img");function l(){d(),Zo.add(e,this),t&&t(this),s.manager.itemEnd(e)}function u(c){d(),a&&a(c),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class pm extends Or{constructor(e){super(e)}load(e,t,n,a){const s=new Ct,r=new fm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}}class jl extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class mm extends jl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Cs=new ut,Jo=new k,Qo=new k;class gm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),Cs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _m extends gm{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class el extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new _m}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class vm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=tl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function tl(){return performance.now()}const nl=new ut;class xm{constructor(e,t,n=0,a=1/0){this.ray=new Pr(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nl),this}intersectObject(e,t=!0,n=[]){return _r(e,this,n,t),n.sort(il),n}intersectObjects(e,t=!0,n=[]){for(let a=0,s=e.length;a<s;a++)_r(e[a],this,n,t);return n.sort(il),n}}function il(i,e){return i.distance-e.distance}function _r(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){const s=i.children;for(let r=0,o=s.length;r<o;r++)_r(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sr);const Ie={paper:"#F6F1E3",sage:"#8FB996",moss:"#5D8A66",amber:"#E9B44C",honey:"#FFD166",turquoise:"#4EA8B5",timber:"#C9A87C",stone:"#DDD5C5",charcoal:"#2B3A32",skyTop:"#DCEFE8",mint:"#3D9970",coral:"#D96B52"},Br=[{id:"robo",name:"ROBO-EVO",role:"Robot Pemandu Diorama Tengah",stationId:null,position:{x:1.8,z:2.3},portrait:"./assets/portrait-robo.png",sprite:"./assets/npc-robo.png",greetingPages:["Selamat datang di Kebun Laboratorium Evolusi! Saya ROBO-EVO, pemandu diorama tengah Anda.","Anda dapat memutar atau mengurai lapisan panggung diorama di tengah, lalu berdiskusi atau mengetuk lantai menuju empat stasiun penelitian untuk mengumpulkan 4 Kunci Evolusi."],topics:[{id:"robo-definisi-evolusi",title:"Apa itu evolusi biologis?",keywords:["evolusi","definisi","pengertian","perubahan","populasi","generasi"],pages:["Evolusi biologis adalah perubahan frekuensi alel atau sifat terwariskan dalam suatu populasi dari generasi ke generasi sepanjang waktu panjang.","Individu tidak berevolusi selama hidupnya; populasinyalah yang berubah komposisi genetiknya akibat seleksi, mutasi, migrasi, atau hanyutan genetik."]},{id:"robo-cara-diorama",title:"Cara kerja panggung diorama tengah",keywords:["diorama","panggung","putar","urai","explode","tengah"],pages:["Panggung diorama di tengah memuat empat lapisan konsep evolusi: Teori Seleksi, Lapisan Fosil, Populasi Alel, dan Kepulauan Spesiasi.","Tekan tombol Putar Diorama atau Urai Lapisan pada panel panggung untuk memisahkan keempat tingkat diorama secara visual."]},{id:"robo-mikro-makro",title:"Beda mikroevolusi dan makroevolusi",keywords:["mikroevolusi","makroevolusi","skala","perbedaan","spesies"],pages:["Mikroevolusi adalah perubahan kecil frekuensi alel dalam satu populasi selama beberapa generasi, misalnya perubahan warna ngengat.","Makroevolusi adalah pola perubahan besar di atas tingkat spesies dalam skala waktu geologis, seperti munculnya kelompok tetrapoda atau burung."]},{id:"robo-peran-mutasi",title:"Peran mutasi dalam evolusi",keywords:["mutasi","alel","variasi","sumber","genetik"],pages:["Mutasi adalah perubahan acak pada urutan DNA yang menciptakan alel baru sebagai bahan baku utama variasi genetik.","Mutasi terjadi secara acak tanpa memikirkan kebutuhan organisme; seleksi alamlah yang menyaring apakah sifat mutan itu menguntungkan di lingkungan tertentu."]},{id:"robo-empat-stasiun",title:"Peta empat stasiun penelitian",keywords:["stasiun","peta","kunci","misi","quest","empat"],pages:["Ada empat stasiun: Stasiun 1 Teori Evolusi (Prof. Darma), Stasiun 2 Bukti Fosil & DNA (Dr. Raka), Stasiun 3 Hardy-Weinberg (Bu Nia), dan Stasiun 4 Spesiasi (Pak Adi).","Selesaikan tiga skenario eksperimen ubah variabel di setiap stasiun untuk meraih seluruh Kunci Evolusi."]},{id:"robo-kontrol-perangkat",title:"Kontrol PC, HP, dan VR",keywords:["kontrol","jalan","gerak","vr","webxr","kamera","joystick"],pages:["Di PC atau HP, ketuk lantai tanah di mana saja untuk berjalan meluncur mulus. Seret layar untuk menoleh dan ketuk NPC atau papan untuk berinteraksi.","Di mode WebXR VR, dorong joystick ke depan untuk berjalan atau arahkan sinar kontroler ke lantai lalu tekan pelatuk."]},{id:"robo-tujuan-belajar",title:"Tujuan pembelajaran Kelas 12",keywords:["tujuan","belajar","materi","sma","kelas","kompetensi"],pages:["Permainan ini melatih penalaran ilmiah pada materi Evolusi SMA Kelas 12 melalui uji coba parameter secara langsung.","Anda akan menganalisis seleksi alam, mengevaluasi bukti fosil dan DNA, menghitung keseimbangan Hardy-Weinberg, serta memodelkan proses spesiasi."]},{id:"robo-tips-eksperimen",title:"Tips menyelesaikan tantangan",keywords:["tips","bantuan","salah","eksperimen","simulasi","variabel"],pages:["Ubah parameter eksperimen dan baca perubahan data secara cermat sebelum memilih kesimpulan logis.","Jangan takut mencoba: bila jawaban keliru tiga kali, tombol Bantuan Guru akan terbuka untuk membahas penalarannya bersama Anda."]}]},{id:"darma",name:"Prof. Darma",role:"Ahli Sejarah Teori & Seleksi Alam",stationId:"stasiun-teori",position:{x:0,z:-7.6},portrait:"./assets/portrait-darma.png",sprite:"./assets/npc-darma.png",greetingPages:["Salam ilmiah! Saya Prof. Darma di Stasiun 1: Teori Evolusi dan Seleksi Alam.","Mari kita uji bagaimana variasi genetik dan tekanan lingkungan menggerakkan evolusi, serta meluruskan perbedaan gagasan Darwin dan Lamarck."],topics:[{id:"darma-darwin",title:"Prinsip seleksi alam Darwin",keywords:["darwin","seleksi alam","charles","adaptasi","bertahan"],pages:["Charles Darwin menjelaskan bahwa individu dalam populasi memiliki variasi terwariskan. Sumber daya terbatas memicu persaingan bertahan hidup.","Individu dengan sifat paling sesuai terhadap lingkungannya lebih berpeluang hidup dan bereproduksi, sehingga sifat tersebut makin umum pada generasi berikutnya."]},{id:"darma-lamarck",title:"Teori Use and Disuse Lamarck",keywords:["lamarck","use","disuse","perolehan","peregangan"],pages:["Jean-Baptiste Lamarck berpendapat organ yang sering dipakai berkembang makin kuat, sedangkan yang jarang dipakai menyusut.","Lamarck keliru mengira sifat perolehan semasa hidup—seperti leher yang dipanjangkan karena sering meraih daun tinggi—dapat diwariskan langsung ke keturunannya."]},{id:"darma-jerapah",title:"Perbandingan jerapah Darwin vs Lamarck",keywords:["jerapah","leher","daun","perbandingan","beda"],pages:["Menurut Lamarck, semua nenek moyang jerapah berleher pendek lalu meregangkan lehernya dan mewariskan leher panjang itu.","Menurut Darwin, variasi panjang leher sudah ada sejak awal. Saat daun rendah habis, jerapah berleher panjang lebih mampu makan, selamat, dan mewariskan gennya."]},{id:"darma-weismann",title:"Percobaan ekor tikus Weismann",keywords:["weismann","tikus","ekor","somatik","gamet"],pages:["August Weismann memotong ekor tikus hingga 20 generasi dan menyilangkannya. Semua anak tikus tetap lahir berekor panjang.","Hal ini membuktikan perubahan sel tubuh (somatik) akibat lingkungan tidak mengubah informasi genetik di sel kelamin (gamet)."]},{id:"darma-biston",title:"Kasus ngengat Biston betularia",keywords:["biston","ngengat","jelaga","polusi","industri","kamuflase"],pages:["Sebelum revolusi industri Inggris, kulit pohon berlumut terang membuat ngengat bersayap cerah tersamar dari predator burung.","Ketika jelaga pabrik menghitamkan batang pohon, ngengat gelap lebih tersamar sehingga proporsinya meningkat tajam akibat seleksi alam oleh predator."]},{id:"darma-fitness",title:"Arti fitness dalam biologi evolusi",keywords:["fitness","reproduksi","keberhasilan","keturunan","kuat"],pages:["Dalam biologi evolusi, fitness bukan berarti paling kuat bertarung atau paling besar ototnya.","Fitness adalah ukuran keberhasilan reproduktif relatif: seberapa banyak keturunan fertil yang berhasil diwariskan individu ke generasi berikutnya."]},{id:"darma-miskonsepsi-tujuan",title:"Miskonsepsi: evolusi punya tujuan?",keywords:["miskonsepsi","tujuan","rencana","sadar","kehendak","kemauan"],pages:['Organisme tidak berevolusi karena "berusaha" atau "menginginkan" organ baru saat lingkungan berubah.',"Variasi muncul secara acak oleh mutasi dan rekombinasi; lingkungan hanya bertindak sebagai penyaring terhadap variasi yang sudah tersedia."]},{id:"darma-resistensi",title:"Resistensi antibiotik & pestisida",keywords:["resistensi","antibiotik","pestisida","bakteri","kebal"],pages:["Antibiotik atau pestisida tidak menciptakan mutasi kebal pada bakteri atau serangga.","Sebagian kecil individu sudah memiliki alel resisten sebelumnya. Ketika racun membunuh individu rentan, individu resisten bertahan dan mendominasi generasi baru."]}]},{id:"raka",name:"Dr. Raka",role:"Ahli Fosil & Anatomi Perbandingan",stationId:"stasiun-fosil",position:{x:7.6,z:0},portrait:"./assets/portrait-raka.png",sprite:"./assets/npc-raka.png",greetingPages:["Halo peneliti muda! Saya Dr. Raka di Stasiun 2: Bukti-Bukti Evolusi.","Di sini kita membaca catatan lapisan batuan fosil, struktur tulang homolog, perkembangan embrio, serta kedekatan molekul DNA antarspecies."],topics:[{id:"raka-fosil-stratigrafi",title:"Fosil dan prinsip stratigrafi",keywords:["fosil","stratigrafi","lapisan","batuan","sedimen","umur"],pages:["Fosil adalah sisa atau jejak organisme masa lampau yang terawetkan di batuan sedimen.","Pada lapisan batuan tak terganggu, lapisan lebih dalam berumur lebih tua dan umumnya memuat bentuk organisme yang lebih sederhana dibanding lapisan atasnya."]},{id:"raka-fosil-transisi",title:"Fosil transisi dan kekerabatan",keywords:["transisi","archaeopteryx","tiktaalik","peralihan","antara"],pages:["Fosil transisi memperlihatkan gabungan ciri kelompok leluhur dan kelompok turunannya.","Contohnya Archaeopteryx memiliki bulu dan sayap seperti burung, namun tetap punya gigi, cakar sayap, dan ekor bertulang seperti reptil theropoda."]},{id:"raka-homologi",title:"Struktur homolog dan evolusi divergen",keywords:["homolog","homologi","divergen","leluhur","tungkai","tulang"],pages:["Homologi adalah kemiripan struktur dasar anatomi karena berasal dari leluhur bersama, meskipun fungsinya kini berbeda.","Contohnya susunan tulang tungkai depan manusia, sayap kelelawar, dan sirip paus memiliki pola tulang yang sama akibat evolusi divergen."]},{id:"raka-analogi",title:"Struktur analog dan evolusi konvergen",keywords:["analog","analogi","konvergen","fungsi","serupa"],pages:["Analogi adalah organ dengan fungsi serupa pada organisme yang tidak berkerabat dekat, misalnya sayap burung dan sayap kupu-kupu.","Kemiripan fungsi ini muncul karena adaptasi independen terhadap tekanan lingkungan serupa, disebut evolusi konvergen."]},{id:"raka-vestigial",title:"Organ vestigial (sisa evolusi)",keywords:["vestigial","sisa","umbai cacing","tulang ekor","panggul paus"],pages:["Organ vestigial adalah struktur yang menyusut dan kehilangan sebagian besar fungsi asalnya, namun masih ada karena diwariskan dari leluhur.","Contohnya sisa tulang panggul pada paus dan ular piton, serta tulang ekor dan otot penggerak telinga pada manusia."]},{id:"raka-embriologi",title:"Embriologi perbandingan vertebrata",keywords:["embrio","embriologi","faring","perkembangan","vertebrata"],pages:["Pada tahap awal perkembangan embrio, berbagai kelas vertebrata—ikan, amfibi, burung, dan mamalia—memperlihatkan ciri serupa seperti celah faring dan ekor pasca-anus.","Kemiripan jalur perkembangan awal ini menunjukkan bahwa kelompok vertebrata berbagi rencana tubuh dasar dari leluhur bersama."]},{id:"raka-biokimia-dna",title:"Bukti biokimia dan jam molekuler",keywords:["dna","biokimia","protein","sitokrom","asam amino","molekuler"],pages:["Seluruh makhluk hidup memakai kode genetik dan molekul energi ATP yang sama. Makin dekat kekerabatan dua spesies, makin sedikit perbedaan urutan DNA dan proteinnya.","Perbandingan protein seperti sitokrom c atau hemoglobin memungkinkan ilmuwan memperkirakan waktu divergensi leluhur."]},{id:"raka-miskonsepsi-fosil",title:"Miskonsepsi kelengkapan fosil",keywords:["lengkap","celah","hilang","langka","fosilisasi"],pages:["Fosilisasi memerlukan kondisi sangat khusus seperti penguburan cepat di sedimen bebas oksigen, sehingga tidak semua individu menjadi fosil.","Ketidakhadiran beberapa bentuk antara tidak membatalkan evolusi, karena bukti anatomi, embriologi, dan DNA saling menguatkan."]}]},{id:"nia",name:"Bu Nia",role:"Ahli Genetika Populasi & Hardy-Weinberg",stationId:"stasiun-genetika",position:{x:0,z:7.6},portrait:"./assets/portrait-nia.png",sprite:"./assets/npc-nia.png",greetingPages:["Selamat datang di Laboratorium Populasi! Saya Bu Nia di Stasiun 3: Genetika Populasi.","Mari kita amati keseimbangan alel Hardy-Weinberg dan faktor apa saja—seperti genetic drift dan migrasi—yang menggeser frekuensi gen."],topics:[{id:"nia-rumus-hw",title:"Persamaan Hukum Hardy-Weinberg",keywords:["hardy","weinberg","rumus","persamaan","frekuensi","2pq"],pages:["Untuk dua alel (A dominan berfrekuensi p, a resesif berfrekuensi q), berlaku p + q = 1.","Frekuensi genotipe dalam kesetimbangan adalah p^2 (homozigot dominan AA) + 2pq (heterozigot Aa) + q^2 (homozigot resesif aa) = 1."]},{id:"nia-syarat-hw",title:"Lima syarat kesetimbangan populasi",keywords:["syarat","ideal","kesetimbangan","acak","besar"],pages:["Populasi berada dalam kesetimbangan Hardy-Weinberg jika: (1) ukuran populasi sangat besar, (2) perkawinan acak, (3) tidak ada mutasi.","Syarat ke-(4) tidak ada aliran gen atau migrasi, dan (5) tidak ada seleksi alam. Jika satu syarat dilanggar, evolusi terjadi."]},{id:"nia-hitung-carrier",title:"Menghitung frekuensi pembawa sifat",keywords:["carrier","pembawa","heterozigot","hitung","resesif"],pages:["Bila diketahui frekuensi penderita sifat resesif aa adalah q^2 (misal 0,04 atau 4%), ambil akar kuadrat untuk mendapat q = 0,2.","Selanjutnya hitung p = 1 - q = 0,8, lalu frekuensi individu pembawa sifat (heterozigot Aa) adalah 2pq = 2 x 0,8 x 0,2 = 0,32 (32%)."]},{id:"nia-genetic-drift",title:"Pergeseran genetik (Genetic Drift)",keywords:["drift","hanyutan","pergeseran","acak","kecil"],pages:["Genetic drift adalah perubahan frekuensi alel secara acak akibat faktor kebetulan, bukan karena keunggulan adaptif.","Dampak genetic drift paling kuat pada populasi berukuran kecil karena satu peristiwa acak dapat menghilangkan atau mematenkan suatu alel."]},{id:"nia-bottleneck",title:"Efek leher botol dan efek pendiri",keywords:["botol","bottleneck","pendiri","founder","bencana"],pages:["Efek leher botol terjadi saat bencana atau perburuan drastis menyusutkan populasi sehingga keragaman genetik penyintas berkurang tajam.","Efek pendiri terjadi ketika segelintir individu memisah dan membentuk koloni baru dengan komposisi alel berbeda dari populasi asal."]},{id:"nia-gene-flow",title:"Aliran gen (Gene Flow / Migrasi)",keywords:["migrasi","aliran","gene flow","imigrasi","emigrasi"],pages:["Aliran gen terjadi ketika individu atau gamet berpindah masuk maupun keluar antarpopulasi dan ikut kawin.","Aliran gen cenderung memperkecil perbedaan genetik antarpopulasi yang bertetangga sehingga menghambat pemisahan menjadi spesies berbeda."]},{id:"nia-resesif-bertahan",title:"Mengapa alel resesif sulit hilang?",keywords:["resesif","hilang","tersembunyi","heterozigot","seleksi"],pages:["Meskipun genotipe resesif aa mengalami seleksi negatif, alel a tetap bertahan di dalam individu heterozigot Aa yang berfenotipe normal.","Pada frekuensi q yang kecil, hampir seluruh alel a tersembunyi di heterozigot sehingga seleksi terhadap aa menjadi sangat lambat."]},{id:"nia-perkawinan-tidak-acak",title:"Dampak perkawinan tidak acak",keywords:["perkawinan","inbreeding","kerabat","asortatif","homozigot"],pages:["Perkawinan sekerabat (inbreeding) atau pemilihan pasangan berpola tertentu mengubah proporsi genotipe tanpa langsung mengubah frekuensi alel.","Perkawinan sekerabat meningkatkan proporsi homozigot (AA dan aa) serta menurunkan proporsi heterozigot (Aa), sehingga sifat resesif lebih sering muncul."]}]},{id:"adi",name:"Pak Adi",role:"Ahli Ekologi Evolusioner & Spesiasi",stationId:"stasiun-spesiasi",position:{x:-7.6,z:0},portrait:"./assets/portrait-adi.png",sprite:"./assets/npc-adi.png",greetingPages:["Salam alam! Saya Pak Adi di Stasiun 4: Spesiasi dan Radiasi Adaptif.","Di sini kita menguji bagaimana penghalang geografis, isolasi perilaku kawin, dan relung pakan melahirkan spesies baru."],topics:[{id:"adi-konsep-spesies",title:"Konsep spesies biologis",keywords:["spesies","biologis","mayr","fertil","kawin"],pages:["Menurut konsep spesies biologis Ernst Mayr, spesies adalah kelompok populasi yang berpotensi saling kawin di alam dan menghasilkan keturunan fertil.","Spesiasi terjadi ketika dua populasi terisolasi secara reproduktif sehingga tidak lagi dapat bertukar gen meski bertemu kembali."]},{id:"adi-alopatrik",title:"Spesiasi alopatrik (isolasi geografis)",keywords:["alopatrik","geografis","penghalang","ngarai","pulau","sungai"],pages:["Spesiasi alopatrik terjadi saat populasi awal terbelah oleh penghalang fisik seperti laut, pegunungan, atau ngarai.","Karena aliran gen terhenti, masing-masing kelompok mengalami mutasi, seleksi alam, dan genetic drift berbeda hingga menjadi spesies terpisah."]},{id:"adi-simpatrik",title:"Spesiasi simpatrik tanpa penghalang fisik",keywords:["simpatrik","poliploidi","habitat","tanpa batas","tumbuhan"],pages:["Spesiasi simpatrik muncul pada populasi yang tinggal di wilayah geografis sama tanpa pemisah fisik.","Mekanismenya antara lain mutasi poliploidi pada tumbuhan (penggandaan set kromosom) atau spesialisasi pakan dan musim kawin yang berbeda."]},{id:"adi-prazigotik",title:"Mekanisme isolasi prazigotik",keywords:["prazigotik","perilaku","kicau","musim","mekanik","gamet"],pages:["Isolasi prazigotik mencegah pembuahan sebelum zigot terbentuk. Bentuknya meliputi isolasi habitat, isolasi waktu (musim kawin), dan isolasi perilaku (tarian/kicau).","Ada pula isolasi mekanik akibat ketidakcocokan struktur alat reproduksi dan isolasi gamet saat sperma gagal membuahi ovum spesies lain."]},{id:"adi-pascazigotik",title:"Mekanisme isolasi pascazigotik",keywords:["pascazigotik","hibrida","steril","bagal","zigot"],pages:["Isolasi pascazigotik terjadi setelah pembuahan berlangsung, sehingga embrio hibrida gagal tumbuh sehat atau dewasa menjadi mandul.","Contoh klasik adalah bagal (persilangan kuda dan keledai) yang kuat namun steril karena jumlah dan pasangan kromosomnya tidak serasi saat meiosis."]},{id:"adi-radiasi-adaptif",title:"Radiasi adaptif burung Finch",keywords:["radiasi","adaptif","finch","galapagos","paruh","relung"],pages:["Radiasi adaptif adalah diversifikasi cepat satu garis keturunan menjadi banyak spesies baru untuk mengisi beragam relung ekologi kosong.","Contohnya burung Finch di Kepulauan Galapagos yang bentuk paruhnya bervariasi sesuai jenis pakan: biji keras, serangga, atau nektar kaktus."]},{id:"adi-kontak-sekunder",title:"Apa yang terjadi saat kontak sekunder?",keywords:["kontak","sekunder","bertemu","kembali","penguatan"],pages:["Jika penghalang geografis lenyap dan dua populasi bertemu lagi, ada dua kemungkinan utama.","Bila isolasi reproduktif belum sempurna, mereka kawin campur lagi. Bila hibridanya kurang adaptif, seleksi memperkuat perbedaan perilaku kawin hingga spesiasi tuntas."]},{id:"adi-miskonsepsi-spesiasi",title:"Miskonsepsi: spesiasi terjadi seketika?",keywords:["seketika","cepat","langsung","miskonsepsi","bertahap"],pages:["Selain kasus poliploidi pada tumbuhan, pemisahan dua populasi hewan menjadi spesies baru umumnya berlangsung bertahap selama ribuan generasi.","Dua kelompok tidak otomatis menjadi spesies baru hanya karena terpisah pagar selama satu atau dua musim."]}]}],Mi=[{id:"stasiun-teori",order:1,title:"Stasiun 1: Teori & Seleksi Alam",shortName:"Teori & Seleksi",npcId:"darma",landmark:"./assets/landmark-teori.png",position:{x:0,z:-9.8},keyName:"Kunci Seleksi Alam",levels:[{id:"teori-lvl-1",title:"Skenario 1: Ngengat Biston & Jelaga",parameters:[{key:"soot",label:"Warna Batang Pohon",options:[{value:"light",label:"Lumut Terang"},{value:"dark",label:"Jelaga Pekat"}]},{key:"predator",label:"Intensitas Predator Burung",options:[{value:"low",label:"Rendah"},{value:"high",label:"Tinggi"}]}],simulate(i){return i.soot==="dark"&&i.predator==="high"?{pages:["Hasil Uji (Batang Gelap + Predator Tinggi): Setelah 10 generasi, ngengat gelap meningkat dari 10% menjadi 88%, sedangkan ngengat terang turun ke 12%.","Ngengat gelap tersamar di batang berjelaga sehingga jauh lebih sering lolos dari burung pemangsa."],metrics:{lightPct:12,darkPct:88,label:"Populasi Gelap Dominan (88%)"}}:i.soot==="light"&&i.predator==="high"?{pages:["Hasil Uji (Batang Terang + Predator Tinggi): Ngengat terang tersamar baik sehingga mendominasi 90%, sedangkan ngengat gelap mudah dimangsa (10%)."],metrics:{lightPct:90,darkPct:10,label:"Populasi Terang Dominan (90%)"}}:{pages:["Hasil Uji (Predator Rendah): Tanpa tekanan predator kuat, proporsi ngengat terang (60%) dan gelap (40%) berubah sangat lambat.","Coba atur batang Jelaga Pekat dan Predator Tinggi untuk melihat seleksi terarah."],metrics:{lightPct:60,darkPct:40,label:"Seleksi Lemah (60% / 40%)"}}},question:"Berdasarkan uji parameter di atas, mengapa proporsi ngengat gelap melonjak saat hutan menghitam oleh jelaga?",options:[{id:"a",label:"Ngengat terang mengubah warna sayapnya demi bertahan hidup",correct:!1,feedback:"Kurang tepat. Individu tidak bisa mengubah gen warna sayapnya secara sadar karena jelaga."},{id:"b",label:"Predator memangsa ngengat mencolok sehingga ngengat gelap lebih banyak mewariskan gennya",correct:!0,feedback:"Tepat! Seleksi alam bekerja melalui perbedaan kelangsungan hidup dan reproduksi akibat kamuflase."},{id:"c",label:"Jelaga pabrik langsung memicu mutasi terarah menjadi hitam",correct:!1,feedback:"Kurang tepat. Variasi gelap sudah ada sebelumnya; lingkungan hanya menyaring yang paling adaptif."}],teacherHelp:["Pembahasan Guru: Pada batang gelap dengan predator tinggi, ngengat gelap memiliki kamuflase lebih baik sehingga peluang bertahan dan bereproduksi lebih tinggi.","Inilah inti seleksi alam Darwin: bukan individu berubah saat hidup, melainkan frekuensi alel di populasi bergeser antargenerasi."]},{id:"teori-lvl-2",title:"Skenario 2: Darwin vs Lamarck (Jerapah)",parameters:[{key:"variation",label:"Variasi Leher Awal",options:[{value:"uniform",label:"Seragam Pendek"},{value:"diverse",label:"Beragam (Pendek-Panjang)"}]},{key:"canopy",label:"Ketinggian Daun Pohon",options:[{value:"low",label:"Rendah (Semua Terjangkau)"},{value:"high",label:"Tinggi (Kekeringan)"}]}],simulate(i){return i.variation==="uniform"&&i.canopy==="high"?{pages:["Hasil Uji (Seragam Pendek + Daun Tinggi): Meski berupaya meregangkan leher, tidak ada variasi alel leher panjang yang diwariskan. Populasi menyusut menuju kepunahan!"],metrics:{survival:8,avgNeck:1,label:"Kritis / Terancam Punah"}}:i.variation==="diverse"&&i.canopy==="high"?{pages:["Hasil Uji (Beragam + Daun Tinggi): Individu berleher panjang berhasil menjangkau tajuk tinggi, bertahan hidup, dan menurunkan alel leher panjang ke generasi berikutnya."],metrics:{survival:82,avgNeck:2.4,label:"Seleksi Leher Panjang Berhasil"}}:{pages:["Hasil Uji (Daun Rendah): Semua variasi leher mudah mendapat makanan sehingga rata-rata panjang leher populasi tidak bergeser signifikan."],metrics:{survival:92,avgNeck:1.5,label:"Tanpa Tekanan Seleksi Tajuk"}}},question:"Apa kesimpulan eksperimen yang membedakan mekanisme Darwin dari gagasan Lamarck?",options:[{id:"a",label:"Peregangan otot leher selama hidup langsung mengubah DNA sel kelamin",correct:!1,feedback:"Itu adalah gagasan Lamarck yang telah dibantah percobaan Weismann tentang sel somatik dan gamet."},{id:"b",label:"Seleksi alam memerlukan variasi genetik yang sudah ada sebelum tekanan muncul",correct:!0,feedback:"Benar! Tanpa variasi awal yang terwariskan, peregangan fisik saja tidak menyelamatkan populasi."},{id:"c",label:"Ketinggian pohon menciptakan alel baru secara otomatis di tiap individu",correct:!1,feedback:"Kurang tepat. Lingkungan hanya menyeleksi variasi yang tersedia, bukan mencetak gen baru sesuai kebutuhan."}],teacherHelp:["Pembahasan Guru: Bandingkan uji Seragam Pendek vs Beragam saat daun tinggi. Populasi seragam gagal beradaptasi karena usaha fisik individu tidak diwariskan ke gamet.","Seleksi alam hanya efektif bila populasi memiliki variasi genetik awal."]},{id:"teori-lvl-3",title:"Skenario 3: Evolusi Resistensi Pestisida",parameters:[{key:"dose",label:"Dosis Penyemprotan",options:[{value:"none",label:"Tanpa Pestisida"},{value:"intense",label:"Intensif Rutin"}]},{key:"initialRes",label:"Alel Resisten Awal",options:[{value:"zero",label:"0% (Tidak Ada)"},{value:"rare",label:"2% (Langka)"}]}],simulate(i){return i.dose==="intense"&&i.initialRes==="rare"?{pages:["Hasil Uji (Pestisida Intensif + 2% Resisten Awal): 98% hama rentan mati. Namun 2% individu resisten berkembang biak cepat hingga generasi ke-6 menjadi 91% resisten!"],metrics:{resistantPct:91,totalPop:75,label:"Ledakan Hama Resisten (91%)"}}:i.dose==="intense"&&i.initialRes==="zero"?{pages:["Hasil Uji (Pestisida Intensif + 0% Resisten Awal): Seluruh populasi hama tersapu bersih karena tidak ada satu pun varian kebal yang lolos seleksi."],metrics:{resistantPct:0,totalPop:0,label:"Populasi Punah Total"}}:{pages:["Hasil Uji (Tanpa Pestisida): Individu rentan dan resisten bersaing normal; frekuensi alel resisten tetap rendah (~2%)."],metrics:{resistantPct:2,totalPop:100,label:"Frekuensi Resisten Stabil (2%)"}}},question:"Mengapa hama menjadi kebal setelah penyemprotan pestisida intensif selama beberapa generasi?",options:[{id:"a",label:"Pestisida membunuh hama rentan lalu menyisakan varian resisten yang sudah ada untuk berbiak",correct:!0,feedback:"Tepat! Pestisida bertindak sebagai agen seleksi terhadap variasi alel resisten yang telah ada."},{id:"b",label:"Hama belajar menguraikan racun lalu mengajarkan cara itu ke anaknya",correct:!1,feedback:"Kurang tepat. Resistensi diwariskan lewat alel genetik, bukan perilaku belajar."},{id:"c",label:"Semakin tinggi dosis racun, makin banyak hama bermutasi persis menjadi kebal",correct:!1,feedback:"Kurang tepat. Pestisida tidak mengarahkan mutasi menjadi sifat kebal secara spesifik."}],teacherHelp:["Pembahasan Guru: Pada uji 0% resisten vs 2% resisten, terlihat jelas pestisida tidak menciptakan kekebalan.","Alel resisten sudah hadir dalam jumlah kecil (2%), lalu mendominasi setelah individu rentan tersingkir."]}]},{id:"stasiun-fosil",order:2,title:"Stasiun 2: Bukti-Bukti Evolusi",shortName:"Bukti Evolusi",npcId:"raka",landmark:"./assets/landmark-fosil.png",position:{x:9.8,z:0},keyName:"Kunci Fosil & DNA",levels:[{id:"fosil-lvl-1",title:"Skenario 1: Stratigrafi Lapisan Batuan",parameters:[{key:"stratum",label:"Kedalaman Lapisan Sedimen",options:[{value:"deep",label:"Lapisan Dalam (~400 jt thn)"},{value:"mid",label:"Lapisan Tengah (~150 jt thn)"},{value:"top",label:"Lapisan Atas (~20 jt thn)"}]},{key:"disturbed",label:"Kondisi Geologi Tebing",options:[{value:"intact",label:"Utuh (Tak Terlipat)"},{value:"folded",label:"Terlipat Sesar"}]}],simulate(i){return i.disturbed==="folded"?{pages:["Hasil Uji (Tebing Terlipat): Posisi lapisan berbalik akibat sesar tektonik; penanggalan radiometrik diperlukan agar urutan umur fosil tidak tertukar."],metrics:{reliability:"Perlu Radiometrik",label:"Stratigrafi Terganggu Sesar"}}:i.stratum==="deep"?{pages:["Hasil Uji (Lapisan Dalam Utuh): Ditemukan trilobita dan ikan berahang awal tanpa fosil mamalia modern. Lapisan bawah menyimpan organisme purba lebih sederhana."],metrics:{age:"400 Juta Tahun",label:"Fauna Purba (Ikan Awal)"}}:i.stratum==="mid"?{pages:["Hasil Uji (Lapisan Tengah Utuh): Ditemukan fosil transisi Archaeopteryx berbulu sekaligus bergigi, di atas lapisan ikan purba dan di bawah mamalia modern."],metrics:{age:"150 Juta Tahun",label:"Fosil Transisi Reptil-Burung"}}:{pages:["Hasil Uji (Lapisan Atas Utuh): Ditemukan fosil mamalia darat dan burung modern. Lapisan atas lebih muda dibanding lapisan di bawahnya."],metrics:{age:"20 Juta Tahun",label:"Fauna Modern Awal"}}},question:"Mengapa fosil ikan purba ditemukan di lapisan utuh lebih dalam dibanding fosil burung dan mamalia?",options:[{id:"a",label:"Ikan lebih berat sehingga tenggelam menembus batu ke lapisan terbawah",correct:!1,feedback:"Kurang tepat. Sedimen mengendap lapis demi lapis dari waktu ke waktu."},{id:"b",label:"Ikan purba hidup lebih awal dalam sejarah Bumi sehingga terkubur pada sedimen yang lebih tua",correct:!0,feedback:"Tepat! Prinsip superposisi stratigrafi menunjukkan urutan kemunculan makhluk hidup sepanjang waktu geologis."},{id:"c",label:"Semua spesies muncul serentak lalu sebagian bersembunyi di lapisan dalam",correct:!1,feedback:"Kurang tepat. Urutan lapisan fosil menunjukkan suksesi kelompok organisme secara bertahap."}],teacherHelp:["Pembahasan Guru: Pada batuan sedimen utuh, lapisan bawah terbentuk lebih dulu sehingga menyimpan fosil organisme yang muncul lebih awal.","Fosil transisi seperti Archaeopteryx selalu berada di antara kelompok leluhur dan turunannya."]},{id:"fosil-lvl-2",title:"Skenario 2: Homologi vs Analogi Organ",parameters:[{key:"pair",label:"Pasangan Organ Uji",options:[{value:"bat-whale",label:"Sayap Kelelawar & Sirip Paus"},{value:"bird-butterfly",label:"Sayap Burung & Sayap Kupu-kupu"}]},{key:"basis",label:"Fokus Pemeriksaan",options:[{value:"bones",label:"Pola Tulang & Embrio"},{value:"function",label:"Fungsi Gerak Luar"}]}],simulate(i){return i.pair==="bat-whale"?{pages:["Hasil Uji (Kelelawar & Paus): Pola tulang humerus-radius-ulna-falanges sama persis meski fungsinya berbeda (terbang vs berenang). Keduanya mamalia berleluhur sama!"],metrics:{relation:"Homolog",pattern:"Evolusi Divergen"}}:{pages:["Hasil Uji (Burung & Kupu-kupu): Keduanya berfungsi untuk terbang, tetapi sayap burung bertulang belakang sedangkan sayap kupu-kupu berupa selaput kitin tanpa tulang."],metrics:{relation:"Analog",pattern:"Evolusi Konvergen"}}},question:"Pasangan manakah yang menjadi bukti kekerabatan leluhur bersama (evolusi divergen) dan apa alasannya?",options:[{id:"a",label:"Sayap burung dan kupu-kupu, karena keduanya sama-sama bisa terbang",correct:!1,feedback:"Kesamaan fungsi dengan struktur asal berbeda disebut analogi (konvergen), bukan bukti leluhur dekat."},{id:"b",label:"Sayap kelelawar dan sirip paus, karena struktur dasar tulang dan asal embriologisnya sama",correct:!0,feedback:"Benar! Struktur homolog menunjukkan modifikasi organ dasar yang diwarisi dari leluhur bersama."},{id:"c",label:"Keduanya tidak menunjukkan kekerabatan karena habitatnya berbeda",correct:!1,feedback:"Kurang tepat. Perbedaan habitat justru memicu modifikasi fungsi dari struktur dasar yang sama."}],teacherHelp:["Pembahasan Guru: Jangan tertukar antara homologi dan analogi. Homologi dilihat dari kesamaan struktur anatomi & asal embrio (kelelawar–paus), walau fungsinya beda.","Analogi hanya mirip fungsi luar karena lingkungan (burung–kupu-kupu)."]},{id:"fosil-lvl-3",title:"Skenario 3: Jam Molekuler Sitokrom c",parameters:[{key:"species",label:"Bandingkan dengan Manusia",options:[{value:"chimp",label:"Simpanse (0 beda asam amino)"},{value:"dog",label:"Anjing (11 beda asam amino)"},{value:"tuna",label:"Ikan Tuna (21 beda asam amino)"}]},{key:"locus",label:"Penanda Molekuler",options:[{value:"cytc",label:"Protein Sitokrom c"},{value:"dna",label:"Urutan Basa DNA Mitokondria"}]}],simulate(i){return i.species==="chimp"?{pages:["Hasil Uji (Manusia vs Simpanse): Perbedaan asam amino sitokrom c = 0 (identik) dan DNA sangat mirip (>98%), menandakan waktu divergensi paling baru."],metrics:{diff:0,divergence:"Paling Dekat"}}:i.species==="dog"?{pages:["Hasil Uji (Manusia vs Anjing): Terdapat 11 perbedaan asam amino sitokrom c, menunjukkan keduanya sesama mamalia yang berpisah lebih awal daripada primata."],metrics:{diff:11,divergence:"Menengah (Sesama Mamalia)"}}:{pages:["Hasil Uji (Manusia vs Tuna): Terdapat 21 perbedaan asam amino sitokrom c; divergensi antara kelompok ikan dan garis mamalia terjadi sangat purba."],metrics:{diff:21,divergence:"Jauh (Divergensi Purba)"}}},question:"Bagaimana prinsip jam molekuler menentukan tingkat kekerabatan evolusioner dua spesies?",options:[{id:"a",label:"Makin sedikit perbedaan urutan DNA atau asam amino, makin baru kedua spesies berbagi leluhur",correct:!0,feedback:"Tepat! Mutasi netral terakumulasi bertahap seiring waktu sejak dua garis keturunan berpisah."},{id:"b",label:"Makin banyak perbedaan asam amino, makin dekat hubungan kekerabatannya",correct:!1,feedback:"Kebalikannya: banyak perbedaan berarti dua garis keturunan telah berpisah sangat lama."},{id:"c",label:"Protein sitokrom c hanya dimiliki oleh manusia dan primata saja",correct:!1,feedback:"Kurang tepat. Sitokrom c dimiliki hampir semua organisme aerob sebagai bukti kesatuan biokimia."}],teacherHelp:["Pembahasan Guru: Setelah bercabang dari leluhur bersama, setiap garis keturunan menumpuk mutasi netral seiring waktu.","Karena itu perbedaan molekul terkecil (0 pada simpanse vs 21 pada tuna) menandakan kekerabatan paling dekat."]}]},{id:"stasiun-genetika",order:3,title:"Stasiun 3: Genetika Populasi",shortName:"Hardy-Weinberg",npcId:"nia",landmark:"./assets/landmark-genetika.png",position:{x:0,z:9.8},keyName:"Kunci Genetika Populasi",levels:[{id:"gen-lvl-1",title:"Skenario 1: Kesetimbangan Hardy-Weinberg",parameters:[{key:"p",label:"Frekuensi Alel Dominan (p)",options:[{value:.8,label:"p = 0,8 (q = 0,2)"},{value:.6,label:"p = 0,6 (q = 0,4)"},{value:.5,label:"p = 0,5 (q = 0,5)"}]},{key:"mating",label:"Pola Perkawinan",options:[{value:"random",label:"Acak & Populasi Besar"},{value:"inbreed",label:"Sekerabat (Inbreeding)"}]}],simulate(i){const e=Number(i.p),t=Number((1-e).toFixed(2)),n=Number((e*e).toFixed(2)),a=Number((2*e*t).toFixed(2)),s=Number((t*t).toFixed(2));return i.mating==="inbreed"?{pages:[`Hasil Uji (Inbreeding, p=${e}, q=${t}): Proporsi heterozigot turun di bawah ${Math.round(a*100)}%, sedangkan homozigot meningkat. Syarat kawin acak dilanggar!`],metrics:{p2:n,pq2:a,q2:s,stable:!1}}:{pages:[`Hasil Uji (Setimbang, p=${e}, q=${t}): AA (p^2)=${Math.round(n*100)}%, Aa (2pq)=${Math.round(a*100)}%, aa (q^2)=${Math.round(s*100)}%.`,"Nilai frekuensi alel dan genotipe tetap konstan dari generasi ke generasi selama 5 syarat terpenuhi."],metrics:{p2:n,pq2:a,q2:s,stable:!0}}},question:"Jika frekuensi fenotipe resesif aa (q^2) pada populasi setimbang adalah 16% (0,16), berapakah persentase pembawa sifat heterozigot Aa?",options:[{id:"a",label:"32% (karena 2 x 0,16 = 0,32)",correct:!1,feedback:"Hati-hati! 0,16 adalah q^2, bukan q. Cari akar kuadratnya dulu (q = 0,4)."},{id:"b",label:"48% (q = 0,4; p = 0,6; sehingga 2pq = 2 x 0,6 x 0,4 = 0,48)",correct:!0,feedback:"Brilian! Dari q^2 = 0,16 diperoleh q = 0,4 dan p = 0,6, sehingga 2pq = 0,48 atau 48%."},{id:"c",label:"84% (karena 100% - 16% = 84%)",correct:!1,feedback:"84% adalah gabungan AA + Aa (p^2 + 2pq), bukan heterozigot Aa saja."}],teacherHelp:["Pembahasan Guru: Langkah hitung selalu dimulai dari q^2 = 0,16 -> q = akar(0,16) = 0,4.","Karena p + q = 1, maka p = 0,6. Frekuensi heterozigot Aa = 2pq = 2 x 0,6 x 0,4 = 0,48 (48%)."]},{id:"gen-lvl-2",title:"Skenario 2: Efek Leher Botol (Genetic Drift)",parameters:[{key:"popSize",label:"Ukuran Populasi Penyintas (N)",options:[{value:1e3,label:"N = 1000 (Populasi Besar)"},{value:12,label:"N = 12 (Pasca Bencana)"}]},{key:"selection",label:"Seleksi Alam",options:[{value:"none",label:"Netral (Tanpa Seleksi)"},{value:"active",label:"Seleksi Aktif"}]}],simulate(i){return i.popSize===12&&i.selection==="none"?{pages:["Hasil Uji (N=12, Tanpa Seleksi): Dari p=0,50 sebelum bencana, penyintas acak mengubah p menjadi 0,83 dan keragaman genetik anjlok tajam hanya karena kebetulan!"],metrics:{pAfter:.83,diversity:"Rendah (Drift Kuat)"}}:i.popSize===1e3&&i.selection==="none"?{pages:["Hasil Uji (N=1000, Tanpa Seleksi): Frekuensi alel hanya berfluktuasi tipis (0,49–0,51) karena ukuran besar meredam kesalahan sampling acak."],metrics:{pAfter:.5,diversity:"Tinggi (Stabil)"}}:{pages:["Hasil Uji (Seleksi Aktif): Seleksi mendorong alel adaptif naik, namun pada N=12 faktor acak tetap dapat menggagalkan alel menguntungkan."],metrics:{pAfter:.68,diversity:"Campuran Seleksi & Drift"}}},question:"Apa pelajaran utama dari efek leher botol pada populasi kecil tanpa seleksi?",options:[{id:"a",label:"Faktor acak (genetic drift) dapat menggeser frekuensi alel secara drastis dan menurunkan variasi genetik",correct:!0,feedback:"Tepat! Efek leher botol mengurangi ukuran populasi sehingga penyintas tidak lagi mewakili keragaman genetik awal."},{id:"b",label:"Populasi kecil selalu melahirkan alel paling adaptif setelah bencana",correct:!1,feedback:"Kurang tepat. Genetic drift bersifat acak sehingga bahkan alel bermanfaat pun bisa hilang."},{id:"c",label:"Genetic drift hanya terjadi bila populasi sangat besar (N > 1000)",correct:!1,feedback:"Sebaliknya, dampak genetic drift paling terasa pada populasi berukuran kecil."}],teacherHelp:["Pembahasan Guru: Bandingkan N=1000 dan N=12 tanpa seleksi. Pada N=12, sampel penyintas terlalu kecil sehingga peluang acak menggeser p drastis.","Inilah alasan spesies langka rentan kehilangan variasi genetik."]},{id:"gen-lvl-3",title:"Skenario 3: Aliran Gen & Alel Resesif",parameters:[{key:"migration",label:"Aliran Gen (Migrasi)",options:[{value:"none",label:"Terisolasi (0%)"},{value:"high",label:"Terbuka (25% / gen)"}]},{key:"recessiveSel",label:"Seleksi Terhadap Homozigot aa",options:[{value:"lethal",label:"Kuat (aa tersingkir)"},{value:"neutral",label:"Netral"}]}],simulate(i){return i.migration==="high"?{pages:["Hasil Uji (Migrasi 25%): Alel baru masuk terus-menerus sehingga kesetimbangan terganggu dan perbedaan genetik antardua populasi cepat menyatu."],metrics:{divergence:"Menurun",alleleA:"Stabil Tersuplai"}}:i.recessiveSel==="lethal"?{pages:["Hasil Uji (Terisolasi + Seleksi Kuat pada aa): Frekuensi alel a turun cepat di awal, tetapi melambat drastis saat q < 0,1 karena tersimpan dalam heterozigot Aa!"],metrics:{qAfter20Gen:.04,hiddenInAa:"96% alel a"}}:{pages:["Hasil Uji (Terisolasi + Netral): Tanpa migrasi dan seleksi, frekuensi alel tetap mengikuti rasio Hardy-Weinberg."],metrics:{qAfter20Gen:.3,hiddenInAa:"Stabil"}}},question:"Mengapa alel resesif berbahaya (a) hampir tidak pernah hilang 100% walaupun homozigot aa selalu gagal hidup?",options:[{id:"a",label:"Karena alel a terlindungi di dalam individu heterozigot Aa yang berfenotipe normal",correct:!0,feedback:"Benar! Heterozigot Aa tidak terkena seleksi terhadap fenotipe resesif sehingga terus mewariskan alel a."},{id:"b",label:"Karena Hukum Hardy-Weinberg melarang alel apa pun berkurang",correct:!1,feedback:"Hukum Hardy-Weinberg berlaku hanya jika tidak ada seleksi; saat ada seleksi, frekuensi tetap turun tetapi tidak mudah nol."},{id:"c",label:"Karena alel dominan A selalu berubah menjadi resesif a di tiap generasi",correct:!1,feedback:"Mutasi balik memang terjadi sangat jarang, namun penyebab utama bertahannya alel a adalah perlindungan pada heterozigot."}],teacherHelp:["Pembahasan Guru: Saat q = 0,04, p = 0,96. Peluang aa (q^2) hanya 0,0016 (0,16%), sedangkan heterozigot Aa (2pq) mencapai ~7,7%!","Artinya mayoritas alel a bersembunyi aman di dalam individu heterozigot Aa."]}]},{id:"stasiun-spesiasi",order:4,title:"Stasiun 4: Spesiasi & Radiasi",shortName:"Spesiasi",npcId:"adi",landmark:"./assets/landmark-spesiasi.png",position:{x:-9.8,z:0},keyName:"Kunci Spesiasi",levels:[{id:"spes-lvl-1",title:"Skenario 1: Isolasi Geografis (Alopatrik)",parameters:[{key:"barrier",label:"Penghalang Geografis (Laut/Ngarai)",options:[{value:"open",label:"Terbuka (Terhubung)"},{value:"closed",label:"Tertutup (Terpisah Total)"}]},{key:"generations",label:"Durasi Isolasi",options:[{value:"short",label:"5 Generasi"},{value:"long",label:"5.000 Generasi"}]}],simulate(i){return i.barrier==="closed"&&i.generations==="long"?{pages:["Hasil Uji (Penghalang Tertutup + 5.000 Generasi): Aliran gen = 0. Perbedaan mutasi, drift, dan seleksi membuat kedua populasi tidak lagi saling kawin saat dipertemukan!"],metrics:{geneFlow:0,status:"Spesiasi Alopatrik Selesai"}}:i.barrier==="closed"&&i.generations==="short"?{pages:["Hasil Uji (Terpisah 5 Generasi): Aliran gen terhenti sementara, namun perbedaan genetik masih terlalu sedikit untuk membentuk spesies baru."],metrics:{geneFlow:0,status:"Belum Terjadi Spesiasi"}}:{pages:["Hasil Uji (Terbuka): Individu bebas melintas dan kawin campur sehingga aliran gen menyatukan kembali komposisi genetik kedua kelompok."],metrics:{geneFlow:"Tinggi",status:"Tetap Satu Spesies"}}},question:"Syarat kunci apakah yang memicu spesiasi alopatrik pada uji parameter di atas?",options:[{id:"a",label:"Terhentinya aliran gen oleh penghalang geografis dalam waktu cukup lama hingga muncul isolasi reproduktif",correct:!0,feedback:"Tepat! Tanpa penghalang aliran gen dan waktu divergensi yang cukup, dua populasi tetap menyatu."},{id:"b",label:"Pemisahan selama lima generasi sudah langsung menghasilkan dua spesies berbeda",correct:!1,feedback:"Kurang tepat. Divergensi genetik menuju isolasi reproduktif memerlukan waktu panjang."},{id:"c",label:"Aliran gen yang tinggi antarpulau mempercepat pembentukan spesies baru",correct:!1,feedback:"Sebaliknya, aliran gen tinggi justru menyamakan kembali susunan gen kedua populasi."}],teacherHelp:["Pembahasan Guru: Lihat perbedaan hasil saat penghalang terbuka vs tertutup selama 5.000 generasi.","Penghalang fisik menghentikan aliran gen; waktu panjang memberi kesempatan akumulasi perbedaan genetik hingga terisolasi reproduktif."]},{id:"spes-lvl-2",title:"Skenario 2: Isolasi Prazigotik vs Pascazigotik",parameters:[{key:"songShift",label:"Perbedaan Kicau / Musim Kawin",options:[{value:"same",label:"Identik (Saling Mengenali)"},{value:"diverged",label:"Berbeda Jauh"}]},{key:"hybridViability",label:"Kesuburan Hibrida Jika Kawin",options:[{value:"fertile",label:"Fertil"},{value:"sterile",label:"Steril (Mandul)"}]}],simulate(i){return i.songShift==="diverged"?{pages:["Hasil Uji (Kicau/Musim Berbeda Jauh): Meski hidup di pulau yang sama, betina menolak pejantan kelompok lain. Perkawinan dicegah sebelum zigot terbentuk (Isolasi Prazigotik)!"],metrics:{barrierType:"Prazigotik",hybrids:"0%"}}:i.hybridViability==="sterile"?{pages:["Hasil Uji (Kicau Sama + Hibrida Steril): Perkawinan dan pembuahan masih terjadi, tetapi keturunan hibrida mandul (Isolasi Pascazigotik)."],metrics:{barrierType:"Pascazigotik",hybrids:"Mandul"}}:{pages:["Hasil Uji (Kicau Identik + Hibrida Fertil): Kedua kelompok saling kawin dan menghasilkan anak subur, artinya keduanya masih satu spesies biologis."],metrics:{barrierType:"Tidak Ada Isolasi",hybrids:"Fertil"}}},question:"Jika dua populasi burung di satu hutan tidak kawin karena beda musim berbiak dan pola kicauan, jenis isolasi apakah itu?",options:[{id:"a",label:"Isolasi prazigotik (waktu dan perilaku), karena mencegah pembuahan sejak awal",correct:!0,feedback:"Tepat! Perbedaan waktu kawin dan sinyal perilaku mencegah terbentuknya zigot hibrida."},{id:"b",label:"Isolasi pascazigotik, karena terjadi setelah embrio terbentuk",correct:!1,feedback:"Kurang tepat. Pascazigotik terjadi sesudah pembuahan (misalnya hibrida mati atau steril)."},{id:"c",label:"Isolasi geografis, karena kicauan adalah bentang alam fisik",correct:!1,feedback:"Kurang tepat. Keduanya sudah berada di hutan yang sama; pemisahnya adalah sinyal perilaku dan waktu."}],teacherHelp:["Pembahasan Guru: Prazigotik = sebelum zigot (habitat, waktu, perilaku, mekanik, gamet). Pascazigotik = sesudah zigot (hibrida lemah/steril).","Perbedaan kicau dan musim kawin bekerja sebelum pembuahan terjadi."]},{id:"spes-lvl-3",title:"Skenario 3: Radiasi Adaptif Burung Finch",parameters:[{key:"niches",label:"Keragaman Relung Pakan Pulau",options:[{value:"single",label:"1 Jenis Pakan (Homogen)"},{value:"multi",label:"3 Jenis Pakan (Biji, Serangga, Nektar)"}]},{key:"competition",label:"Persaingan Antarindividu",options:[{value:"low",label:"Rendah"},{value:"high",label:"Tinggi"}]}],simulate(i){return i.niches==="multi"&&i.competition==="high"?{pages:["Hasil Uji (3 Relung Pakan + Kompetisi Tinggi): Satu spesies leluhur bercabang menjadi tiga bentuk paruh spesialis (tebal pemecah biji, runcing pemakan serangga, panjang pengisap nektar)!"],metrics:{speciesCount:3,pattern:"Radiasi Adaptif"}}:i.niches==="single"?{pages:["Hasil Uji (1 Jenis Pakan Homogen): Seleksi menstabilkan satu bentuk paruh saja; tidak ada dorongan percabangan ke relung ekologi lain."],metrics:{speciesCount:1,pattern:"Seleksi Menstabilkan"}}:{pages:["Hasil Uji (3 Relung + Kompetisi Rendah): Populasi masih bertahan dengan satu paruh generalis sedang tanpa spesialisasi tajam."],metrics:{speciesCount:1,pattern:"Generalis Awal"}}},question:"Kondisi ekologi apa yang paling kuat mendorong terjadinya radiasi adaptif dari satu spesies leluhur?",options:[{id:"a",label:"Tersedianya beragam relung ekologi kosong disertai persaingan sumber daya",correct:!0,feedback:"Benar! Kompetisi di kepulauan beragam pakan menyeleksi spesialisasi struktur (seperti bentuk paruh) menjadi banyak spesies baru."},{id:"b",label:"Lingkungan dengan satu jenis pakan saja dan tanpa persaingan",correct:!1,feedback:"Lingkungan homogen tidak menyediakan relung berbeda untuk percabangan adaptif."},{id:"c",label:"Burung Finch mengganti bentuk paruhnya sesuai kehendak saat mencari makan",correct:!1,feedback:"Kurang tepat. Spesialisasi paruh muncul lewat seleksi alam atas variasi genetik antargenerasi."}],teacherHelp:["Pembahasan Guru: Radiasi adaptif terjadi cepat ketika satu leluhur memasuki area dengan banyak relung kosong (misalnya kepulauan baru).","Tekanan kompetisi mendorong subpopulasi beradaptasi pada pakan spesifik hingga memisah menjadi spesies baru."]}]}];function Mm(){const i={};for(const d of Mi){const c=d.levels[0],f={};for(const p of c.parameters)f[p.key]=p.options[0].value;i[d.id]={currentLevelIndex:0,completedLevels:[!1,!1,!1],attemptsOnCurrent:0,params:f,simResult:c.simulate(f),feedback:null,teacherHelpOpen:!1}}const e={phase:"cover",activePanelMode:null,activeNpcId:null,activeStationId:null,dialogPages:[],dialogPageIndex:0,dialogTitle:"",dialogSubtitle:"",dialogPortrait:null,dialogTopicButtons:[],qaFeedbackText:null,dioramaAutoRotate:!0,dioramaAngle:0,dioramaExploded:!1,dioramaExplodeFactor:0,dioramaFocusIndex:0,unlockedKeys:new Set,stationProgress:i,muted:!1,vrSupported:!1,inVR:!1},t=new Set;function n(){for(const d of t)d(e)}function a(d){return t.add(d),()=>t.delete(d)}function s(d){return Mi.find(c=>c.id===d)||null}function r(d,c){const f=s(d);if(!f)return;const p=e.stationProgress[d],g=Math.max(0,Math.min(f.levels.length-1,c)),_=f.levels[g],m={};for(const h of _.parameters)m[h.key]=h.options[0].value;p.currentLevelIndex=g,p.attemptsOnCurrent=0,p.params=m,p.simResult=_.simulate(m),p.feedback=null,p.teacherHelpOpen=!1,n()}function o(d,c,f){const p=s(d);if(!p)return;const g=e.stationProgress[d],_=p.levels[g.currentLevelIndex];g.params={...g.params,[c]:f},g.simResult=_.simulate(g.params),g.feedback=null,n()}function l(d,c){const f=s(d);if(!f)return{correct:!1};const p=e.stationProgress[d],_=f.levels[p.currentLevelIndex].options.find(m=>m.id===c);return _?_.correct?(p.completedLevels[p.currentLevelIndex]=!0,p.feedback={correct:!0,text:_.feedback},p.teacherHelpOpen=!1,p.completedLevels.every(Boolean)&&e.unlockedKeys.add(d),n(),{correct:!0,stationCompleted:p.completedLevels.every(Boolean),allKeys:e.unlockedKeys.size===Mi.length}):(p.attemptsOnCurrent+=1,p.feedback={correct:!1,text:_.feedback},p.attemptsOnCurrent>=3&&(p.teacherHelpOpen=!0),n(),{correct:!1,attempts:p.attemptsOnCurrent,teacherHelpAvailable:p.attemptsOnCurrent>=3}):{correct:!1}}function u(d){if(!s(d))return;const f=e.stationProgress[d];f.completedLevels[f.currentLevelIndex]=!0,f.teacherHelpOpen=!1,f.feedback={correct:!0,text:"Pembahasan guru selesai! Lanjutkan ke skenario berikutnya atau klaim kunci stasiun."},f.completedLevels.every(Boolean)&&e.unlockedKeys.add(d),n()}return{state:e,subscribe:a,notify:n,selectLevel:r,setParameter:o,submitAnswer:l,passWithTeacherHelp:u}}class bm{constructor(){this.ctx=null,this.muted=!1,this.hasGesture=!1,this.lastFootstepTime=0,this.stepIndex=0,this._noiseBuffer=null}unlock(){if(this.hasGesture=!0,!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=!!e}isMuted(){return this.muted}_canPlay(){return this.hasGesture&&!this.muted&&this.ctx&&this.ctx.state==="running"}_getNoiseBuffer(){if(this._noiseBuffer||!this.ctx)return this._noiseBuffer;const e=this.ctx.sampleRate,t=Math.floor(e*.14),n=this.ctx.createBuffer(1,t,e),a=n.getChannelData(0);for(let s=0;s<t;s++)a[s]=Math.random()*2-1;return this._noiseBuffer=n,this._noiseBuffer}_scheduleTone({type:e="sine",freqStart:t,freqEnd:n=null,startTime:a,duration:s,peakGain:r=.1,attack:o=.004}){const l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,a),n!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(20,n),a+s*.85),u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(r,a+o),u.gain.exponentialRampToValueAtTime(1e-4,a+s),l.connect(u),u.connect(this.ctx.destination),l.start(a),l.stop(a+s+.015)}playClick(){if(!this._canPlay())return;const e=this.ctx.currentTime;this._scheduleTone({type:"triangle",freqStart:660,freqEnd:980,startTime:e,duration:.055,peakGain:.11,attack:.003}),this._scheduleTone({type:"sine",freqStart:1320,freqEnd:1560,startTime:e,duration:.035,peakGain:.04,attack:.002})}playFootstep(e){if(!this._canPlay()||e-this.lastFootstepTime<305)return;this.lastFootstepTime=e;const t=this.stepIndex%2===0;this.stepIndex+=1;const n=this.ctx.currentTime,a=this._getNoiseBuffer();if(a){const s=this.ctx.createBufferSource();s.buffer=a;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(t?740:860,n),r.Q.setValueAtTime(1.6,n);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.038,n+.008),o.gain.exponentialRampToValueAtTime(1e-4,n+.075),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(n),s.stop(n+.085)}this._scheduleTone({type:"sine",freqStart:t?118:128,freqEnd:58,startTime:n,duration:.075,peakGain:.036,attack:.004})}playDioramaShift(){if(!this._canPlay())return;const e=this.ctx.currentTime,t=this._getNoiseBuffer();if(t){const a=this.ctx.createBufferSource();a.buffer=t;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(280,e),s.frequency.exponentialRampToValueAtTime(620,e+.11),s.Q.setValueAtTime(2.2,e);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.028,e+.015),r.gain.exponentialRampToValueAtTime(1e-4,e+.12),a.connect(s),s.connect(r),r.connect(this.ctx.destination),a.start(e),a.stop(e+.13)}[392,523.25].forEach((a,s)=>{this._scheduleTone({type:"sine",freqStart:a,startTime:e+s*.06,duration:.16,peakGain:.075,attack:.005})})}playSuccess(){if(!this._canPlay())return;const e=this.ctx.currentTime,t=[523.25,659.25,783.99,1046.5];t.forEach((n,a)=>{this._scheduleTone({type:"triangle",freqStart:n,startTime:e+a*.07,duration:a===t.length-1?.3:.2,peakGain:a===t.length-1?.095:.105,attack:.005})})}playGentleWrong(){if(!this._canPlay())return;const e=this.ctx.currentTime;[329.63,261.63].forEach((n,a)=>{this._scheduleTone({type:"sine",freqStart:n,startTime:e+a*.11,duration:.17,peakGain:.072,attack:.008})})}playVictoryFanfare(){if(!this._canPlay())return;const e=this.ctx.currentTime,t=[523.25,659.25,783.99,1046.5];t.forEach((a,s)=>{this._scheduleTone({type:"triangle",freqStart:a,startTime:e+s*.11,duration:s===t.length-1?.52:.32,peakGain:.115,attack:.006})});const n=e+.33;[659.25,783.99].forEach(a=>{this._scheduleTone({type:"sine",freqStart:a,startTime:n,duration:.48,peakGain:.055,attack:.015})})}}class ym{constructor(e=2,t=1.5){this.width3D=e,this.height3D=t,this.canvasWidth=1024,this.canvasHeight=768,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvasWidth,this.canvas.height=this.canvasHeight,this.ctx=this.canvas.getContext("2d"),this.texture=new ql(this.canvas),this.texture.colorSpace=Rt,this.texture.minFilter=Wt,this.texture.magFilter=Wt,this.geometry=new en(this.width3D,this.height3D),this.material=new Ft({map:this.texture,transparent:!0,side:zt,depthWrite:!0}),this.mesh=new Le(this.geometry,this.material),this.mesh.name="Panel3D_UI",this.mesh.visible=!1,this.mesh.renderOrder=10,this.buttons=[],this.hoveredButtonId=null,this.pressedButtonId=null,this._pressTimer=null,this.overflowDetected=!1,this.bgImage=null,this.portraitImages=new Map,this.lastRenderConfig=null,this.currentMode="general",this.targetDist=2.6}setBackgroundImage(e){this.bgImage=e,this.lastRenderConfig&&this.render(this.lastRenderConfig)}setPortraitImage(e,t){this.portraitImages.set(e,t),this.lastRenderConfig&&this.render(this.lastRenderConfig)}show(){this.mesh.visible=!0}hide(){this.mesh.visible=!1,this.hoveredButtonId=null,this.pressedButtonId=null,this._pressTimer&&(clearTimeout(this._pressTimer),this._pressTimer=null)}isVisible(){return this.mesh.visible}fitToView(e,t=!1,n=0){const a=e.fov*Math.PI/180,s=2*Math.atan(Math.tan(a/2)*e.aspect),r=Math.tan(a/2),o=Math.tan(s/2),l=this.height3D/2/(r*.88),u=this.width3D/2/(o*.88);let d=2;if(n>0){const f=Math.tan(n*Math.PI/180),p=r*.9-f;p>.08?d=this.height3D/2/p:d=3.4}const c=t?Math.max(2,u*.92):Math.max(2,l,u,d);return this.targetDist=c,c}placeInFrontOfCamera(e,t=!1,n={}){const{dropDegrees:a=0}=n,s=this.fitToView(e,t,a),r=new k,o=new Pi;e.getWorldPosition(r),e.getWorldQuaternion(o);const l=new k(0,0,-1).applyQuaternion(o),u=new k(l.x,0,l.z);u.lengthSq()<1e-4?u.set(0,0,-1):u.normalize();const d=a>0?s*Math.tan(a*Math.PI/180):0,c=r.clone().addScaledVector(u,s);return c.y=r.y-d,this.mesh.position.copy(c),this.mesh.lookAt(r),s}render(e){this.lastRenderConfig=e;const{title:t="",subtitle:n="",badge:a="",portraitKey:s=null,bodyPages:r=[],pageIndex:o=0,metrics:l=null,buttons:u=[],statusBanner:d=null}=e,c=this.ctx,f=this.canvasWidth,p=this.canvasHeight;this.overflowDetected=!1,c.clearRect(0,0,f,p),this._roundRect(c,8,8,f-16,p-16,30),c.fillStyle=Ie.paper,c.fill(),this.bgImage&&(c.save(),this._roundRect(c,8,8,f-16,p-16,30),c.clip(),c.globalAlpha=.28,c.drawImage(this.bgImage,0,0,f,p),c.restore()),this._roundRect(c,8,8,f-16,p-16,30),c.lineWidth=8,c.strokeStyle=Ie.moss,c.stroke();const g=115;c.save(),this._roundRect(c,14,14,f-28,g-18,22),c.fillStyle="#EAE2CE",c.fill(),c.restore();let _=38;if(s&&this.portraitImages.has(s)){const ie=this.portraitImages.get(s),pe=28,ye=21,Pe=78;c.save(),c.beginPath(),c.arc(pe+Pe/2,ye+Pe/2,Pe/2,0,Math.PI*2),c.closePath(),c.clip(),c.drawImage(ie,pe,ye,Pe,Pe),c.restore(),c.beginPath(),c.arc(pe+Pe/2,ye+Pe/2,Pe/2,0,Math.PI*2),c.lineWidth=4,c.strokeStyle=Ie.amber,c.stroke(),_=124}let m=0;if(a){c.font='bold 20px "Segoe UI", system-ui, sans-serif';const ie=Math.min(260,c.measureText(a).width+32);m=ie+16;const pe=f-32-ie,ye=28;this._roundRect(c,pe,ye,ie,42,14),c.fillStyle=Ie.turquoise,c.fill(),c.fillStyle="#FFFFFF",c.textAlign="center",c.textBaseline="middle",c.fillText(this._fitSingleLine(c,a,ie-16),pe+ie/2,ye+21)}const h=f-_-36-m;c.textAlign="left",c.textBaseline="top",c.fillStyle=Ie.charcoal,c.font='bold 31px "Segoe UI", system-ui, sans-serif',c.fillText(this._fitSingleLine(c,t,h),_,24),n&&(c.fillStyle=Ie.moss,c.font='600 20px "Segoe UI", system-ui, sans-serif',c.fillText(this._fitSingleLine(c,n,h),_,66));const S=124,E=568,M=38,L=f-76;let A=S+10;if(d){const ie=!!d.correct,pe=66;this._roundRect(c,M,A,L,pe,14),c.fillStyle=ie?"#E3F3EA":"#FCEAE5",c.fill(),c.lineWidth=3,c.strokeStyle=ie?Ie.mint:Ie.coral,c.stroke(),c.fillStyle=ie?"#1E5B3E":"#8F3321",c.font='bold 21px "Segoe UI", system-ui, sans-serif',this._wrapLines(c,d.text,L-28,2).forEach((Pe,X)=>{c.fillText(Pe,M+14,A+10+X*24)}),A+=pe+14}const w=Array.isArray(r)&&r.length>0&&r[Math.min(o,r.length-1)]||"",y=E-(l?118:0)-10;c.fillStyle=Ie.charcoal;let x=27,R=38,B=[];for(const ie of[27,24,21])if(x=ie,R=Math.round(ie*1.42),c.font=`500 ${x}px "Segoe UI", system-ui, sans-serif`,B=this._wrapLines(c,w,L-8),A+B.length*R<=y)break;if(B.forEach(ie=>{A+R<=y+6?(c.fillText(ie,M+4,A),A+=R):this.overflowDetected=!0}),l){const ie=E-106;this._roundRect(c,M,ie,L,96,16),c.fillStyle="#EFE8D5",c.fill(),c.lineWidth=2.5,c.strokeStyle=Ie.timber,c.stroke(),c.fillStyle=Ie.charcoal,c.font='bold 21px "Segoe UI", system-ui, sans-serif';const pe=l.title||"Data Pengamatan Empiris:";if(c.fillText(this._fitSingleLine(c,pe,L-32),M+16,ie+12),typeof l.barLeft=="number"&&typeof l.barRight=="number"){const ye=M+16,Pe=ie+46,X=L-32,ae=30,_e=Math.max(8,Math.round(X*l.barLeft/100));this._roundRect(c,ye,Pe,X,ae,10),c.fillStyle=l.rightColor||Ie.charcoal,c.fill(),c.save(),this._roundRect(c,ye,Pe,X,ae,10),c.clip(),c.fillStyle=l.leftColor||Ie.amber,c.fillRect(ye,Pe,_e,ae),c.restore(),c.fillStyle="#FFFFFF",c.font='bold 17px "Segoe UI", system-ui, sans-serif',c.fillText(l.barText||"",ye+12,Pe+6)}else c.fillStyle=Ie.moss,c.font='bold 23px "Segoe UI", system-ui, sans-serif',c.fillText(this._fitSingleLine(c,l.summary||"",L-32),M+16,ie+50)}const O=580,Y=p-24-O,q=32,Q=14,G=12;this.buttons=[];const re=Array.isArray(u)?u.slice(0,6):[];if(re.length>0){const ie=re.length>3?2:1,pe=ie===1?re.length:Math.ceil(re.length/2),ye=ie===1?0:re.length-pe,Pe=ie===1?Math.min(84,Y-12):Math.floor((Y-G)/2),X=ie===1?O+(Y-Pe)/2:O,ae=(_e,ce,ke)=>{const De=_e.length,Je=(f-q*2-Q*(De-1))/De;_e.forEach((Ue,rt)=>{const D=q+rt*(Je+Q),Mt=ke;this._drawButton(c,Ue,D,Mt,Je,Pe),this.buttons.push({...Ue,rect:{x:D,y:Mt,w:Je,h:Pe},uvRect:{uMin:D/f,uMax:(D+Je)/f,vMin:1-(Mt+Pe)/p,vMax:1-Mt/p}})})};ae(re.slice(0,pe),0,X),ye>0&&ae(re.slice(pe),1,X+Pe+G)}this.texture.needsUpdate=!0}_drawButton(e,t,n,a,s,r){const o=this.hoveredButtonId===t.id,l=this.pressedButtonId===t.id,u=l?4:0,d=r-5;let c="#FFFFFF",f=Ie.moss,p=Ie.charcoal;t.variant==="primary"?(c=Ie.moss,f="#42664A",p="#FFFFFF"):t.variant==="accent"?(c=Ie.amber,f="#C28E28",p=Ie.charcoal):t.variant==="teal"?(c=Ie.turquoise,f="#35808B",p="#FFFFFF"):t.variant==="danger"?(c=Ie.coral,f="#A84833",p="#FFFFFF"):t.active&&(c="#DCEEE0",f=Ie.mint,p=Ie.charcoal),o&&!t.disabled&&(c=Ie.honey,f="#B8841E",p=Ie.charcoal),t.disabled&&(c="#E5DFCF",f="#C6BFA9",p="#8D897C"),o&&!t.disabled&&(e.save(),this._roundRect(e,n-3,a+u-3,s+6,d+6,19),e.lineWidth=6,e.strokeStyle="rgba(255, 209, 102, 0.55)",e.stroke(),e.restore()),!l&&!t.disabled&&(this._roundRect(e,n,a+4,s,d,16),e.fillStyle=f,e.fill()),this._roundRect(e,n,a+u,s,d,16),e.fillStyle=c,e.fill(),e.lineWidth=3.5,e.strokeStyle=f,e.stroke();const g=s-20;let _=20,m=[];for(const M of[20,17,15])if(_=M,e.font=`bold ${M}px "Segoe UI", system-ui, sans-serif`,m=this._wrapLines(e,t.label,g),m.length<=2)break;m.length>2&&(m=[m[0],this._fitSingleLine(e,m.slice(1).join(" "),g)]),e.fillStyle=p,e.textAlign="center",e.textBaseline="middle";const h=_+4,S=m.length*h,E=a+u+d/2-S/2+h/2;m.forEach((M,L)=>{e.measureText(M).width>g+2&&(this.overflowDetected=!0),e.fillText(M,n+s/2,E+L*h)})}getButtonAtUV(e){if(!e)return null;for(const t of this.buttons){if(t.disabled)continue;const{uMin:n,uMax:a,vMin:s,vMax:r}=t.uvRect;if(e.x>=n&&e.x<=a&&e.y>=s&&e.y<=r)return t}return null}setHoveredButton(e){this.hoveredButtonId!==e&&(this.hoveredButtonId=e,this.lastRenderConfig&&this.render(this.lastRenderConfig))}setPressedButton(e){this.pressedButtonId!==e&&(this.pressedButtonId=e,this.lastRenderConfig&&this.isVisible()&&this.render(this.lastRenderConfig))}triggerPressEffect(e){this._pressTimer&&clearTimeout(this._pressTimer),this.pressedButtonId=e,this.lastRenderConfig&&this.render(this.lastRenderConfig),this._pressTimer=setTimeout(()=>{this._pressTimer=null,this.pressedButtonId=null,this.lastRenderConfig&&this.isVisible()&&this.render(this.lastRenderConfig)},140)}getPanelLayout(e){if(!this.mesh.visible)return{visible:!1,overflow:!1,marginMin:1};this.mesh.updateMatrixWorld(!0);const t=this.width3D/2,n=this.height3D/2,a=[new k(-t,-n,0),new k(t,-n,0),new k(t,n,0),new k(-t,n,0)];let s=1/0,r=-1/0,o=1/0,l=-1/0;for(const _ of a){_.applyMatrix4(this.mesh.matrixWorld),_.project(e);const m=(_.x+1)*.5,h=(1-_.y)*.5;s=Math.min(s,m),r=Math.max(r,m),o=Math.min(o,h),l=Math.max(l,h)}const u=s,d=1-r,c=o,f=1-l,p=Math.min(u,d,c,f),g=this.buttons.map(_=>{const m=(_.uvRect.uMin+_.uvRect.uMax)*.5,h=(_.uvRect.vMin+_.uvRect.vMax)*.5,S=new k((m-.5)*this.width3D,(h-.5)*this.height3D,0);return S.applyMatrix4(this.mesh.matrixWorld),S.project(e),{id:_.id,label:_.label,nx:(S.x+1)*.5,ny:(1-S.y)*.5}});return{visible:!0,overflow:this.overflowDetected||p<0,marginLeft:u,marginRight:d,marginTop:c,marginBottom:f,marginMin:p,bounds:{minX:s,maxX:r,minY:o,maxY:l},buttons:g}}_fitSingleLine(e,t,n){let a=String(t||"");if(e.measureText(a).width<=n)return a;for(;a.length>3&&e.measureText(a+"…").width>n;)a=a.slice(0,-1);return a+"…"}_wrapLines(e,t,n,a=20){const s=String(t||"").split(/\s+/).filter(Boolean),r=[];let o="";for(const l of s){const u=o?`${o} ${l}`:l;if(e.measureText(u).width<=n)o=u;else if(o&&r.push(o),o=l,r.length>=a)break}return o&&r.length<a&&r.push(o),r}_roundRect(e,t,n,a,s,r){e.beginPath(),e.moveTo(t+r,n),e.arcTo(t+a,n,t+a,n+s,r),e.arcTo(t+a,n+s,t,n+s,r),e.arcTo(t,n+s,t,n,r),e.arcTo(t,n,t+a,n,r),e.closePath()}}function Ps(i,e="",t={}){const n=t.widthPx||512,a=t.heightPx||160,s=t.width3D||1.5,r=t.height3D||.47,o=document.createElement("canvas");o.width=n,o.height=a;const l=o.getContext("2d"),u=new ql(o);u.colorSpace=Rt,u.minFilter=Wt;function d(g,_,m="",h=!1){l.clearRect(0,0,n,a);const S=24;if(l.beginPath(),l.moveTo(S+4,4),l.arcTo(n-4,4,n-4,a-4,S),l.arcTo(n-4,a-4,4,a-4,S),l.arcTo(4,a-4,4,4,S),l.arcTo(4,4,n-4,4,S),l.closePath(),l.fillStyle=h?"#E3F3EA":Ie.paper,l.fill(),l.lineWidth=6,l.strokeStyle=h?Ie.mint:Ie.moss,l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle=Ie.charcoal,l.font='bold 34px "Segoe UI", system-ui, sans-serif',l.fillText(g,n/2,_?a*.36:a*.5,n-36),_){l.fillStyle=h?Ie.mint:Ie.moss,l.font='600 22px "Segoe UI", system-ui, sans-serif';const E=m?`${_} • ${m}`:_;l.fillText(E,n/2,a*.72,n-36)}u.needsUpdate=!0}d(i,e,t.badge||"",t.completed||!1);const c=new en(s,r),f=new Ft({map:u,transparent:!0,side:zt}),p=new Le(c,f);return p.userData.redraw=d,p}function Sm(i,e){const t=[],n=[],a=new Map,s=new Map,r=[],o=new mm("#FFFDF7","#A5B89A",1.22);o.position.set(0,20,0),i.add(o);const l=new el("#FFF2D6",1.14);l.position.set(14,22,12),i.add(l);const u=new el("#E8F6F2",.48);u.position.set(-12,10,-10),i.add(u),i.background=new Ke(Ie.skyTop),i.fog=new Ir("#E4F0E9",.0085);const d=(N,W=1,se=1)=>{const le=e.load(N);return le.colorSpace=Rt,(W>1||se>1)&&(le.wrapS=Ki,le.wrapT=Ki,le.repeat.set(W,se)),le},c=new Et(48,48,36,40,1,!0),f=new Ft({map:d("./assets/sky.png"),side:Dt,fog:!1}),p=new Le(c,f);p.position.y=11,p.name="Sky_Dome",i.add(p);const g=new qi(32,48),_=new Nt({map:d("./assets/ground-main.png",10,10),color:"#FFFFFF",roughness:.92,metalness:.02}),m=new Le(g,_);m.rotation.x=-Math.PI/2,m.position.y=0,m.name="Ground_Main",i.add(m),t.push(m),n.push(m);const h=new qi(4.6,40),S=new Nt({map:d("./assets/ground-diorama.png",1,1),color:"#FFFFFF",roughness:.86,metalness:.04}),E=new Le(h,S);E.rotation.x=-Math.PI/2,E.position.y=.012,E.name="Ground_Diorama",i.add(E),t.push(E),n.push(E);const M=d("./assets/ground-path.png",1,4),L=[{name:"Ground_Path_North",x:0,z:-6.8,rotY:0},{name:"Ground_Path_East",x:6.8,z:0,rotY:Math.PI/2},{name:"Ground_Path_South",x:0,z:6.8,rotY:0},{name:"Ground_Path_West",x:-6.8,z:0,rotY:Math.PI/2}];for(const N of L){const W=new en(2.2,6.2),se=new Nt({map:M,roughness:.88,metalness:.02}),le=new Le(W,se);le.rotation.x=-Math.PI/2,le.rotation.z=N.rotY,le.position.set(N.x,.015,N.z),le.name=N.name,i.add(le),t.push(le),n.push(le)}const A=new wt;A.name="Diorama_Center_Stage",A.position.set(0,0,0),i.add(A);const w=new Nt({color:Ie.timber,roughness:.82,metalness:.04}),C=new Nt({color:Ie.stone,roughness:.86,metalness:.02}),y=new Nt({color:Ie.paper,roughness:.84,metalness:.02}),x=new Nt({color:Ie.moss,roughness:.85,metalness:.02}),R=new Nt({color:Ie.sage,roughness:.85,metalness:.02}),B=new Nt({color:Ie.amber,roughness:.78,metalness:.05}),O=new Nt({color:Ie.turquoise,roughness:.76,metalness:.05}),j=new Le(new Wn(2.02,2.16,48),new Ft({color:Ie.honey,transparent:!0,opacity:.48,side:Bt,depthWrite:!1}));j.rotation.x=-Math.PI/2,j.position.y=.018,j.name="Zone_Ring_Diorama",A.add(j);const Y=new Le(new Et(1.75,1.95,.45,32),C);Y.position.y=.225,Y.userData.interactType="diorama",A.add(Y),n.push(Y);const q=new Le(new Et(1.62,1.68,.14,32),w);q.position.y=.52,q.userData.interactType="diorama",A.add(q),n.push(q);const Q=new wt;Q.name="Diorama_Rotor",Q.position.y=.6,A.add(Q);const G=[],re=new wt;re.userData.baseY=0;const ie=new Le(new Et(1.38,1.44,.24,24),new Nt({color:"#B79C78",roughness:.9}));ie.position.y=.12;const pe=new Le(new Et(1.22,1.32,.22,24),new Nt({color:"#D3BE9E",roughness:.9}));pe.position.y=.34,re.add(ie,pe);for(let N=0;N<4;N++){const W=N*Math.PI/2,se=new Le(new Fr(.14,.05,8,16),B);se.position.set(Math.cos(W)*.9,.34,Math.sin(W)*.9),se.rotation.x=Math.PI/2,re.add(se)}Q.add(re),G.push(re);const ye=new wt;ye.userData.baseY=.48;const Pe=new Le(new Et(1.12,1.18,.14,24),R);Pe.position.y=.07,ye.add(Pe);for(let N=0;N<3;N++){const W=N*Math.PI*2/3+.4,se=new Le(new Et(.06,.09,.35,8),w);se.position.set(Math.cos(W)*.58,.28,Math.sin(W)*.58);const le=new Le(new mi(.24,0),x);le.position.set(Math.cos(W)*.58,.52,Math.sin(W)*.58),ye.add(se,le)}Q.add(ye),G.push(ye);const X=new wt;X.userData.baseY=1.02;const ae=new Le(new Et(.88,.92,.1,24),y);ae.position.y=.05,X.add(ae);const _e=[];for(let N=0;N<8;N++){const W=N*.65,se=.18+N*.065,le=new Le(new ji(.065,10,10),O);le.position.set(Math.cos(W)*.32,se,Math.sin(W)*.32);const ue=new Le(new ji(.065,10,10),B);ue.position.set(Math.cos(W+Math.PI)*.32,se,Math.sin(W+Math.PI)*.32),X.add(le,ue),_e.push({mesh:le,baseY:se,phase:N*.55}),_e.push({mesh:ue,baseY:se,phase:N*.55+Math.PI})}Q.add(X),G.push(X);const ce=new wt;ce.userData.baseY=1.68;const ke=new Le(new Et(.76,.78,.09,24),O);ke.position.y=.045,ce.add(ke);for(let N=0;N<3;N++){const W=N*Math.PI*2/3,se=new Le(new Ur(.22,.28,7),R);se.position.set(Math.cos(W)*.38,.2,Math.sin(W)*.38),ce.add(se)}const De=new Le(new Nr(.16,0),B);De.position.y=.44,ce.add(De),Q.add(ce),G.push(ce);const Oe=new wt;Oe.position.set(-1.7,0,2.15),i.add(Oe);const Je=new Le(new Et(.07,.09,1.15,12),w);Je.position.y=.575,Oe.add(Je);const Ue=Ps("Panggung Diorama","Ketuk untuk Putar / Urai","Mode B");Ue.position.set(0,1.32,0),Ue.name="Diorama_Control_Board",Ue.userData.interactType="diorama",Oe.add(Ue),n.push(Ue),r.push(Ue);const rt=d("./assets/icon-quest.png"),D=d("./assets/icon-key.png");for(const N of Mi){const W=new wt;W.name=`Station_${N.id}`,W.position.set(N.position.x,0,N.position.z);const se=Math.atan2(-N.position.x,-N.position.z);W.rotation.y=se,i.add(W);const le=new Le(new Et(2.35,2.5,.16,24),C);le.position.y=.08,W.add(le);const ue=new Ft({color:Ie.honey,transparent:!0,opacity:.36,side:Bt,depthWrite:!1}),Ae=new Le(new Wn(2.54,2.74,40),ue);Ae.rotation.x=-Math.PI/2,Ae.position.y=.02,Ae.name=`Zone_Ring_${N.id}`,W.add(Ae);const Ce=new Nt({color:N.order%2===1?Ie.amber:Ie.coral,roughness:.85,metalness:.02});[-1.95,1.95].forEach((ot,We)=>{const bt=new Le(new mi(.28,0),We===0?x:R);bt.position.set(ot,.24,-.55);const Pt=new Le(new ji(.11,8,8),Ce);Pt.position.set(ot*.96,.48,-.48),W.add(bt,Pt)});const je=new Le(new Et(.1,.11,2.8,10),w);je.position.set(-1.55,1.45,-.75);const P=new Le(new Et(.1,.11,2.8,10),w);P.position.set(1.55,1.45,-.75);const de=new Le(new $n(3.5,.22,.32),x);de.position.set(0,2.88,-.75),W.add(je,P,de);const V=new en(2.5,2.1),Z=new Nt({map:d(N.landmark),roughness:.85,metalness:.02,side:zt}),ne=new Le(V,Z);ne.position.set(0,1.48,-.78),ne.name=`Landmark_${N.id}`,ne.userData.interactType="station",ne.userData.stationId=N.id,W.add(ne),n.push(ne);const J=new Le(new $n(1.75,.72,.65),w);J.position.set(0,.44,.28),J.name=`Bench_${N.id}`,J.userData.interactType="station",J.userData.stationId=N.id,W.add(J),n.push(J);const ge=Ps(N.shortName,`Stasiun ${N.order}`,"0/3 Uji");ge.position.set(0,3.22,-.58),ge.name=`Nameplate_${N.id}`,W.add(ge);const ze=new Le(new en(.62,.62),new Ft({map:D,transparent:!0,side:zt,opacity:.45}));ze.position.set(1.55,2.35,.15),ze.name=`KeyBadge_${N.id}`,W.add(ze),r.push(ze),s.set(N.id,{station:N,group:W,nameplate:ge,keyBadge:ze,zoneRing:Ae,zoneRingMat:ue})}for(const N of Br){const W=new wt;W.name=`NPC_${N.id}`,W.position.set(N.position.x,0,N.position.z),i.add(W);const se=new Le(new qi(.5,20),new Ft({color:"#6E8F72",transparent:!0,opacity:.35}));se.rotation.x=-Math.PI/2,se.position.y=.025,W.add(se);const le=new en(1.25,1.85),ue=new Ft({map:d(N.sprite),transparent:!0,alphaTest:.12,side:zt}),Ae=new Le(le,ue);Ae.position.y=.94,Ae.name=`NPC_Sprite_${N.id}`,Ae.userData.interactType="npc",Ae.userData.npcId=N.id,W.add(Ae),n.push(Ae),r.push(Ae);const Ce=Ps(N.name,N.stationId?"Ketuk untuk Bicara / Uji":"Pemandu Utama","");Ce.scale.set(.75,.75,1),Ce.position.set(0,2.15,0),W.add(Ce),r.push(Ce);const je=new Le(new en(.45,.45),new Ft({map:rt,transparent:!0,side:zt}));je.position.set(0,2.55,0),je.name=`QuestMarker_${N.id}`,W.add(je),r.push(je),a.set(N.id,{npc:N,group:W,spriteMesh:Ae,nameplate:Ce,questMarker:je,phaseOffset:Math.random()*Math.PI*2})}[[-14,-14],[14,-14],[-14,14],[14,14],[-16,-6],[-16,6],[16,-6],[16,6],[-6,-16],[6,-16],[-6,16],[6,16]].forEach(([N,W],se)=>{const le=new wt;le.position.set(N,0,W);const ue=new Le(new Et(.24,.34,1.8,8),w);ue.position.y=.9;const Ae=new Le(new mi(1.15,0),se%2===0?x:R);Ae.position.y=2.35;const Ce=new Le(new mi(.75,0),R);Ce.position.set(.45,1.95,.25),le.add(ue,Ae,Ce),i.add(le)});const Ve=new Ft({color:Ie.honey,transparent:!0,opacity:0,side:Bt,depthWrite:!1}),Re=new Le(new Wn(.56,.72,32),Ve);Re.rotation.x=-Math.PI/2,Re.position.y=.032,Re.visible=!1,Re.renderOrder=4,Re.name="Hover_Halo",i.add(Re);let xe=null;function nt(N){xe=N||null}const be=new wt;be.position.y=.035,be.visible=!1,be.name="Tap_Ripple",i.add(be);const T=new Ft({color:Ie.honey,side:Bt,transparent:!0,opacity:0,depthWrite:!1}),v=new Le(new Wn(.26,.36,36),T);v.rotation.x=-Math.PI/2,v.renderOrder=5;const F=new Ft({color:"#FFF7D6",side:Bt,transparent:!0,opacity:0,depthWrite:!1}),$=new Le(new Wn(.12,.19,32),F);$.rotation.x=-Math.PI/2,$.renderOrder=5,be.add(v,$);let te=-1;function K(N,W){be.position.set(N,.035,W),v.scale.set(.8,.8,1),$.scale.set(.6,.6,1),T.opacity=.95,F.opacity=.95,be.visible=!0,te=0}let Me=.35;const he=[0,0,0,0];function ve(N,W,se,le){var V,Z;const ue=se.dioramaAutoRotate?.36:0;Me+=(ue-Me)*Math.min(1,N*6),se.dioramaAngle+=N*Me,Q.rotation.y=se.dioramaAngle;const Ae=se.dioramaExploded?1:0;se.dioramaExplodeFactor+=(Ae-se.dioramaExplodeFactor)*Math.min(1,N*5.2),G.forEach((ne,J)=>{const ze=se.dioramaExploded&&J===se.dioramaFocusIndex?1:0;he[J]+=(ze-he[J])*Math.min(1,N*6);const ot=ne.userData.baseY+J*.72*se.dioramaExplodeFactor+he[J]*(.08+Math.sin(W*2.6)*.04);ne.position.y=ot;const We=1+he[J]*.035;ne.scale.set(We,We,We),ne.rotation.y=se.dioramaExplodeFactor*Math.sin(W*.7+J*1.1)*.08}),De.rotation.y=W*1.1,De.position.y=.44+Math.sin(W*2.2)*.035;for(const ne of _e)ne.mesh.position.y=ne.baseY+Math.sin(W*2.4+ne.phase)*.018;const Ce=((V=xe==null?void 0:xe.userData)==null?void 0:V.interactType)==="npc"?xe.userData.npcId:null;for(const[ne,J]of a.entries()){const ge=J.phaseOffset,ze=1+Math.sin(W*2.1+ge)*.022,ot=Ce===ne,We=ot?1.045:1,bt=J.spriteMesh.scale.x+(We-J.spriteMesh.scale.x)*Math.min(1,N*10);J.spriteMesh.scale.set(bt,ze*bt,1),J.spriteMesh.position.y=.925*ze*bt+.015,J.spriteMesh.material.color.set(ot?"#FFF8DC":"#FFFFFF");const Pt=Math.sin(W*2.8+ge);J.questMarker.position.y=2.55+Pt*.085;const Li=1+Pt*.05;J.questMarker.scale.set(Li,Li,1);const Ii=J.npc.stationId;Ii&&se.unlockedKeys.has(Ii)?J.questMarker.visible=!1:J.questMarker.visible=!0}const P=xe===Ue?1.055:1,de=Ue.scale.x+(P-Ue.scale.x)*Math.min(1,N*10);if(Ue.scale.set(de,de,1),xe&&((Z=xe.userData)!=null&&Z.interactType)){const ne=xe.userData.interactType,J=new k;if(ne==="npc"){const ge=a.get(xe.userData.npcId);if(ge){Re.position.set(ge.group.position.x,.032,ge.group.position.z);const ze=1+Math.sin(W*4.5)*.06;Re.scale.set(ze,ze,1),Re.visible=!0,Ve.opacity=.78}}else if(ne==="diorama")xe===Ue?(Ue.getWorldPosition(J),Re.position.set(J.x,.032,J.z),Re.scale.set(.85,.85,1)):(Re.position.set(0,.032,0),Re.scale.set(3.2,3.2,1)),Re.visible=!0,Ve.opacity=.65+Math.sin(W*4.5)*.12;else if(ne==="station"){const ge=s.get(xe.userData.stationId);if(ge){Re.position.set(ge.group.position.x,.032,ge.group.position.z);const ze=3.8+Math.sin(W*4)*.08;Re.scale.set(ze,ze,1),Re.visible=!0,Ve.opacity=.52}}}else Re.visible=!1,Ve.opacity=0;if(le){const ne=new k(le.x,0,le.z);for(const J of r){const ge=new k;J.getWorldPosition(ge),ne.y=ge.y,J.lookAt(ne)}}if(te>=0){te+=N;const ne=te/.72;if(ne>=1)te=-1,be.visible=!1;else{const ge=.8+(1-Math.pow(1-ne,2))*2.2;v.scale.set(ge,ge,1),T.opacity=Math.pow(1-ne,1.3)*.92;const ze=Math.min(1,ne*1.15),We=.6+(1-Math.pow(1-ze,2))*1.7;$.scale.set(We,We,1),F.opacity=Math.pow(1-ze,1.2)*.85}}for(const[ne,J]of s.entries()){const ge=se.unlockedKeys.has(ne);J.keyBadge.material.opacity=ge?1:.42,J.keyBadge.position.y=2.35+(ge?Math.sin(W*2.5)*.08:0),J.zoneRingMat.color.set(ge?Ie.mint:Ie.honey),J.zoneRingMat.opacity=ge?.68:.32+Math.sin(W*1.8)*.06}}function Ye(N){for(const[W,se]of s.entries()){const ue=N.stationProgress[W].completedLevels.filter(Boolean).length,Ae=N.unlockedKeys.has(W);se.nameplate.userData.redraw(se.station.shortName,`Stasiun ${se.station.order}`,Ae?"Kunci Diraih":`${ue}/3 Uji`,Ae)}}return{floorMeshes:t,interactiveObjects:n,npcEntries:a,stationEntries:s,dioramaStage:A,setHoveredTarget:nt,triggerTapRipple:K,updateWorld:ve,refreshStationNameplates:Ye}}function Yl(i){return String(i||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ").trim()}function al(i){const e=Yl(i);return e?e.split(" ").filter(Boolean):[]}function Em(i,e){const t=al(e),n=Array.isArray(i==null?void 0:i.topics)?i.topics:[];if(t.length===0||n.length===0)return rl(i,e);let a=null,s=0;for(const r of n){let o=0;const l=new Set;for(const d of r.keywords||[]){const c=Yl(d);c&&(c.includes(" ")?c.split(" ").filter(Boolean).every(g=>sl(t,g))&&(o+=3.5,l.add(c)):sl(t,c)&&(o+=c.length<=3?2.2:2.5,l.add(c)))}const u=al(r.title);for(const d of u)d.length>=4&&t.some(c=>c===d||c.length>=4&&(c.includes(d)||d.includes(c)))&&(o+=.8);l.size>=2&&(o+=1.5),o>s&&(s=o,a=r)}return a&&s>=2?{matched:!0,topic:a,score:s,pages:a.pages,recommendations:Tm(n,a.id)}:rl(i,e)}function sl(i,e){for(const t of i)if(e.length<=3){if(t===e)return!0}else if(t===e||t.length>=4&&(t.includes(e)||e.includes(t)))return!0;return!1}function Tm(i,e=null){return i.filter(t=>t.id!==e).slice(0,3)}function rl(i,e){const n=(Array.isArray(i==null?void 0:i.topics)?i.topics:[]).slice(0,3),a=String(e||"").trim();return{matched:!1,topic:null,score:0,pages:[`${a?`Pertanyaan "${a.slice(0,40)}" berada di luar materi stasiun ${(i==null?void 0:i.name)||"ini"}.`:`Topik tersebut belum ada di catatan stasiun ${(i==null?void 0:i.name)||"ini"}.`} Saya hanya menjawab materi Evolusi SMA Kelas 12 sesuai data laboratorium. Pilih salah satu rekomendasi topik di bawah ini.`],recommendations:n}}const Kl=new URLSearchParams(window.location.search);Kl.get("test");const Zn=Kl.get("vrlayout")==="1",Yt=document.getElementById("app-canvas"),Am=document.getElementById("cover-screen"),Xi=document.getElementById("vr-hardware-status"),wm=document.getElementById("btn-start-game"),Fa=document.getElementById("btn-enter-vr"),ia=document.getElementById("qa-input-modal"),Rm=document.getElementById("qa-modal-title"),Ga=document.getElementById("qa-question-input"),Cm=document.getElementById("qa-cancel-btn"),$l=document.getElementById("qa-send-btn"),mt=new cm({canvas:Yt,antialias:!0,powerPreference:"high-performance"});mt.setPixelRatio(Math.min(window.devicePixelRatio||1,2));mt.setSize(window.innerWidth,window.innerHeight);mt.outputColorSpace=Rt;mt.toneMapping=xn;mt.xr.enabled=!0;const aa=new um,Pm=Zn?90:60,gt=new jt(Pm,window.innerWidth/window.innerHeight,.1,100);gt.position.set(0,1.6,0);const it=new wt;it.name="Player_Dolly";it.position.set(0,0,4.6);it.add(gt);aa.add(it);const zr=mt.xr.getController(0),Hr=mt.xr.getController(1),Zl=new Lt().setFromPoints([new k(0,0,0),new k(0,0,-8)]),Jl=new Wl({color:Ie.honey});zr.add(new Xl(Zl,Jl));Hr.add(new Xl(Zl,Jl));it.add(zr,Hr);const{state:ee,selectLevel:ol,setParameter:km,submitAnswer:Dm,passWithTeacherHelp:Lm}=Mm(),Be=new bm,Im=new pm,_t=Sm(aa,Im),Ne=new ym(2,1.5);aa.add(Ne.mesh);const Ql=(i,e)=>{const t=new Image;t.onload=()=>e(t),t.src=i};Ql("./assets/panel-paper.png",i=>Ne.setBackgroundImage(i));for(const i of Br)Ql(i.portrait,e=>Ne.setPortraitImage(i.id,e));async function Um(){if(!navigator.xr){ee.vrSupported=!1,Xi.textContent="WebXR belum tersedia di browser ini (Mode PC/HP Aktif)",Fa.textContent="🥽 MODE WEBXR VR (Butuh Browser/Headset VR)";return}try{const i=await navigator.xr.isSessionSupported("immersive-vr");ee.vrSupported=i,i?(Xi.textContent="WebXR VR Siap! Headset terdeteksi",Fa.disabled=!1):(Xi.textContent="Perangkat tanpa headset VR (Mode Layar Biasa Siap)",Fa.textContent="🥽 MASUK MODE WEBXR VR (Preview / Headset)")}catch{ee.vrSupported=!1,Xi.textContent="WebXR siap diuji pada perangkat VR kompatibel"}}Um();const ec=3.6,pt={active:!1,startX:0,startZ:0,targetX:0,targetZ:0,elapsed:0,duration:0};function vr(i,e){const n=Math.hypot(i,e);let a=i,s=e;if(n>21.5){const o=21.5/n;a*=o,s*=o}const r=Math.hypot(a,s);if(r<2.25)if(r<.01)s=2.35;else{const o=2.25/r;a*=o,s*=o}return{x:a,z:s}}function Gr(i,e,t=!0){const n=vr(i,e),a=n.x-it.position.x,s=n.z-it.position.z,r=Math.hypot(a,s);r<.12||(pt.active=!0,pt.startX=it.position.x,pt.startZ=it.position.z,pt.targetX=n.x,pt.targetZ=n.z,pt.elapsed=0,pt.duration=Math.max(.25,r/ec),t&&_t.triggerTapRipple(n.x,n.z))}function ll(i){return i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2}let Oa=-.05;function Ka(i,e){const t=i-it.position.x,n=e-it.position.z;Math.hypot(t,n)<.01||(it.rotation.y=Math.atan2(-t,-n),!ee.inVR&&!mt.xr.isPresenting&&(Oa=0,gt.rotation.x=0))}const cl=[{name:"Lapisan 1: Strata Fosil",desc:"Lapisan sedimen bawah menyimpan fosil purba sederhana, sedangkan lapisan atas dan tengah menyimpan fosil transisi hingga modern.",stationId:"stasiun-fosil"},{name:"Lapisan 2: Taman Seleksi Alam",desc:"Variasi genetik alami disaring oleh lingkungan; individu adaptif bertahan hidup dan mewariskan alelnya.",stationId:"stasiun-teori"},{name:"Lapisan 3: Heliks Genetika Populasi",desc:"Kesetimbangan Hardy-Weinberg menjaga frekuensi alel tetap stabil kecuali digeser seleksi, drift, mutasi, atau migrasi.",stationId:"stasiun-genetika"},{name:"Lapisan 4: Kepulauan Spesiasi",desc:"Penghalang geografis dan isolasi reproduktif memisahkan garis keturunan hingga melahirkan keanekaragaman spesies baru.",stationId:"stasiun-spesiasi"}];function $a(i){return Br.find(e=>e.id===i)||null}function xr(i){return Mi.find(e=>e.id===i)||null}function gn(){ee.activePanelMode=null,Ne.hide(),_t.setHoveredTarget(null),gi=!1,Yt.style.cursor="grab"}function Ji(){ee.activePanelMode="diorama",ee.activeNpcId=null,ee.activeStationId=null,_t.setHoveredTarget(null),Ka(0,0),dt(),Ne.show(),Ne.placeInFrontOfCamera(gt,Zn||mt.xr.isPresenting,{dropDegrees:14})}function tc(i){const e=$a(i);e&&(ee.activePanelMode="npc",ee.activeNpcId=e.id,ee.activeStationId=e.stationId,ee.dialogTitle=e.name,ee.dialogSubtitle=e.role,ee.dialogPortrait=e.id,ee.dialogPages=e.greetingPages,ee.dialogPageIndex=0,ee.dialogTopicButtons=e.topics.slice(0,3),ee.qaFeedbackText=null,_t.setHoveredTarget(null),Ka(e.position.x,e.position.z),dt(),Ne.show(),Ne.placeInFrontOfCamera(gt,Zn||mt.xr.isPresenting,{dropDegrees:14}))}function Vr(i){const e=xr(i);if(!e)return;ee.activePanelMode="challenge",ee.activeStationId=e.id,ee.activeNpcId=e.npcId,_t.setHoveredTarget(null);const t=$a(e.npcId);t&&Ka(t.position.x,t.position.z),dt(),Ne.show(),Ne.placeInFrontOfCamera(gt,Zn||mt.xr.isPresenting,{dropDegrees:14})}function ul(){ee.phase="completed",ee.activePanelMode="victory",_t.setHoveredTarget(null),Be.playVictoryFanfare(),dt(),Ne.show(),Ne.placeInFrontOfCamera(gt,Zn||mt.xr.isPresenting,{dropDegrees:10})}function nc(i,e){const t=$a(i);if(!t)return null;const n=Em(t,e);return ee.activePanelMode="npc",ee.activeNpcId=t.id,ee.activeStationId=t.stationId,ee.dialogTitle=n.matched?`${t.name}: ${n.topic.title}`:`${t.name} (Di Luar Materi)`,ee.dialogSubtitle=n.matched?"Jawaban Materi Evolusi":"Rekomendasi Topik Terdekat",ee.dialogPortrait=t.id,ee.dialogPages=n.pages,ee.dialogPageIndex=0,ee.dialogTopicButtons=n.recommendations,dt(),Ne.show(),Ne.placeInFrontOfCamera(gt,Zn||mt.xr.isPresenting,{dropDegrees:14}),n}function dt(){if(!ee.activePanelMode)return;const i=`Kunci: ${ee.unlockedKeys.size}/4`;if(ee.activePanelMode==="diorama"){const e=cl[ee.dioramaFocusIndex]||cl[0],t=[{id:"diorama-rotate",label:ee.dioramaAutoRotate?"Jeda Putar":"Putar Diorama",variant:"teal",onClick:()=>{Be.playDioramaShift(),ee.dioramaAutoRotate=!ee.dioramaAutoRotate,dt()}},{id:"diorama-explode",label:ee.dioramaExploded?"Satukan Lapisan":"Urai Lapisan",variant:"accent",onClick:()=>{Be.playDioramaShift(),ee.dioramaExploded=!ee.dioramaExploded,dt()}},{id:"diorama-next-layer",label:`Fokus Lapisan (${ee.dioramaFocusIndex+1}/4)`,variant:"default",onClick:()=>{Be.playClick(),ee.dioramaFocusIndex=(ee.dioramaFocusIndex+1)%4,ee.dioramaExploded=!0,dt()}},{id:"diorama-goto-station",label:"Menuju Stasiun Ini",variant:"primary",onClick:()=>{Be.playClick();const n=xr(e.stationId);if(gn(),n){const a=new k(n.position.x,0,n.position.z).normalize();Gr(n.position.x-a.x*3.1,n.position.z-a.z*3.1)}}},{id:"toggle-mute",label:ee.muted?"Suara: Bisukan":"Suara: Aktif",variant:"default",onClick:()=>{ee.muted=!ee.muted,Be.setMuted(ee.muted),Be.playClick(),dt()}},{id:"close-panel",label:"Tutup Panel",variant:"danger",onClick:()=>{Be.playClick(),gn()}}];Ne.render({title:"Panggung Diorama Evolusi (Mode B)",subtitle:e.name,badge:i,portraitKey:"robo",bodyPages:[e.desc],pageIndex:0,metrics:{title:`Status Panggung: ${ee.dioramaExploded?"Lapisan Terurai":"Diorama Utuh"}`,summary:`Rotasi ${ee.dioramaAutoRotate?"Aktif":"Jeda"} • Fokus: ${e.name}`},buttons:t});return}if(ee.activePanelMode==="npc"){const e=$a(ee.activeNpcId);if(!e)return;const t=ee.dialogPages.length,n=[];t>1&&n.push({id:"npc-next-page",label:`Halaman (${ee.dialogPageIndex+1}/${t})`,variant:"default",onClick:()=>{Be.playClick(),ee.dialogPageIndex=(ee.dialogPageIndex+1)%t,dt()}}),ee.dialogTopicButtons.slice(0,t>1?2:3).forEach((s,r)=>{n.push({id:`npc-topic-${r}`,label:s.title,variant:"default",onClick:()=>{Be.playClick(),ee.dialogTitle=`${e.name}: ${s.title}`,ee.dialogSubtitle="Topik Materi Evolusi",ee.dialogPages=s.pages,ee.dialogPageIndex=0;const o=e.topics.filter(l=>l.id!==s.id).slice(0,3);ee.dialogTopicButtons=o,dt()}})}),n.push({id:"npc-ask-free",label:"Tanya Bebas",variant:"teal",onClick:()=>{Be.playClick(),Rm.textContent=`Tanya ${e.name} (${e.role})`,Ga.value="",ia.classList.add("open"),setTimeout(()=>Ga.focus(),40)}}),e.stationId?n.push({id:"npc-start-challenge",label:"Uji Eksperimen Stasiun",variant:"accent",onClick:()=>{Be.playClick(),Vr(e.stationId)}}):n.push({id:"npc-open-diorama",label:"Kendali Diorama Tengah",variant:"accent",onClick:()=>{Be.playClick(),Ji()}}),n.push({id:"close-panel",label:"Tutup",variant:"danger",onClick:()=>{Be.playClick(),gn()}}),Ne.render({title:ee.dialogTitle,subtitle:ee.dialogSubtitle,badge:i,portraitKey:e.id,bodyPages:ee.dialogPages,pageIndex:ee.dialogPageIndex,buttons:n});return}if(ee.activePanelMode==="challenge"){const e=xr(ee.activeStationId);if(!e)return;const t=ee.stationProgress[e.id],n=e.levels[t.currentLevelIndex],a=t.simResult,s=t.completedLevels[t.currentLevelIndex];if(t.teacherHelpOpen){const l=Math.min(ee.dialogPageIndex,n.teacherHelp.length-1),u=[];n.teacherHelp.length>1&&u.push({id:"help-next-page",label:`Halaman (${l+1}/${n.teacherHelp.length})`,variant:"default",onClick:()=>{Be.playClick(),ee.dialogPageIndex=(l+1)%n.teacherHelp.length,dt()}}),u.push({id:"help-understand",label:"Saya Paham & Lanjutkan",variant:"primary",onClick:()=>{Be.playSuccess(),Lm(e.id),_t.refreshStationNameplates(ee),ee.unlockedKeys.size===Mi.length?ul():dt()}}),u.push({id:"close-panel",label:"Tutup",variant:"danger",onClick:()=>{Be.playClick(),gn()}}),Ne.render({title:`Bantuan Guru: ${n.title}`,subtitle:e.title,badge:i,portraitKey:e.npcId,bodyPages:n.teacherHelp,pageIndex:l,buttons:u});return}if((t.subView||"experiment")==="experiment"){const l=[];n.parameters.forEach((c,f)=>{const p=t.params[c.key],g=c.options.findIndex(m=>m.value===p),_=c.options[Math.max(0,g)];l.push({id:`param-cycle-${f}`,label:`${c.label}: ${_.label}`,variant:"teal",onClick:()=>{Be.playDioramaShift();const m=(g+1)%c.options.length;km(e.id,c.key,c.options[m].value),dt()}})});const u=(a==null?void 0:a.pages)||[];u.length>1&&l.push({id:"sim-next-page",label:`Info (${ee.dialogPageIndex%u.length+1}/${u.length})`,variant:"default",onClick:()=>{Be.playClick(),ee.dialogPageIndex=(ee.dialogPageIndex+1)%u.length,dt()}}),l.push({id:"goto-reasoning",label:"Jawab Penalaran ->",variant:"accent",onClick:()=>{Be.playClick(),t.subView="answer",ee.dialogPageIndex=0,dt()}}),l.push({id:"switch-level",label:`Level ${t.currentLevelIndex+1}/3`,variant:"default",onClick:()=>{Be.playClick();const c=(t.currentLevelIndex+1)%3;t.subView="experiment",ol(e.id,c),dt()}}),l.push({id:"close-panel",label:"Tutup",variant:"danger",onClick:()=>{Be.playClick(),gn()}});const d=Nm(a==null?void 0:a.metrics);Ne.render({title:`${e.title} (${t.currentLevelIndex+1}/3)`,subtitle:`${n.title}${s?" ✓ Selesai":""}`,badge:i,portraitKey:e.npcId,bodyPages:u,pageIndex:ee.dialogPageIndex%Math.max(1,u.length),metrics:d,buttons:l});return}const o=n.options.map(l=>({id:`opt-${l.id}`,label:l.label,variant:s&&l.correct?"primary":"default",onClick:()=>{const u=Dm(e.id,l.id);if(_t.refreshStationNameplates(ee),u.correct){if(Be.playSuccess(),u.allKeys){ul();return}}else Be.playGentleWrong();dt()}}));s&&t.currentLevelIndex<2?o.push({id:"next-level-btn",label:`Lanjut Level ${t.currentLevelIndex+2} ->`,variant:"primary",onClick:()=>{Be.playClick(),t.subView="experiment",ol(e.id,t.currentLevelIndex+1),dt()}}):t.attemptsOnCurrent>=3&&o.push({id:"open-teacher-help",label:"Bantuan Guru",variant:"accent",onClick:()=>{Be.playClick(),t.teacherHelpOpen=!0,ee.dialogPageIndex=0,dt()}}),o.push({id:"back-to-experiment",label:"<- Ubah Parameter",variant:"teal",onClick:()=>{Be.playClick(),t.subView="experiment",dt()}}),o.push({id:"close-panel",label:"Tutup",variant:"danger",onClick:()=>{Be.playClick(),gn()}}),Ne.render({title:`Penalaran: ${n.title}`,subtitle:`${e.title} • Percobaan salah: ${t.attemptsOnCurrent}/3`,badge:i,portraitKey:e.npcId,statusBanner:t.feedback,bodyPages:[n.question],pageIndex:0,buttons:o});return}ee.activePanelMode==="victory"&&Ne.render({title:"Selamat! 4 Kunci Evolusi Terkumpul!",subtitle:"Peneliti Evolusi Kehidupan SMA Kelas 12",badge:"4/4 Kunci",portraitKey:"robo",bodyPages:["Luar biasa! Anda telah menuntaskan seluruh 12 eksperimen parameter dari Teori Seleksi Alam, Bukti Fosil & DNA, Genetika Populasi Hardy-Weinberg, hingga Spesiasi."],metrics:{title:"Status Kelulusan Kebun Laboratorium Evolusi:",summary:"4/4 Stasiun Tuntas • Siap Menjelajah Bebas"},buttons:[{id:"victory-explore",label:"Jelajah Bebas & Diorama",variant:"primary",onClick:()=>{Be.playClick(),gn()}},{id:"victory-diorama",label:"Urai Diorama Tengah",variant:"accent",onClick:()=>{Be.playDioramaShift(),ee.dioramaExploded=!0,Ji()}}]})}function Nm(i){if(!i)return null;if(typeof i.lightPct=="number"&&typeof i.darkPct=="number")return{title:i.label,barLeft:i.lightPct,barRight:i.darkPct,leftColor:Ie.amber,rightColor:Ie.charcoal,barText:`Terang ${i.lightPct}% | Gelap ${i.darkPct}%`};const e=Object.entries(i).filter(([t])=>t!=="label").map(([t,n])=>`${t}: ${n}`);return{title:i.label||"Hasil Pengamatan Parameter:",summary:e.join(" • ")||"Amati hasil eksperimen di atas."}}const jn=new xm,bi=new qe;let gi=!1;function Mr(i,e,t){const n=Yt.getBoundingClientRect();return bi.x=(i-n.left)/n.width*2-1,bi.y=-((e-n.top)/n.height)*2+1,jn.setFromCamera(bi,gt),jn.intersectObjects(t,!1)}function ic(i){if(Ne.isVisible()){const a=i.intersectObject(Ne.mesh,!1);if(a.length>0){const s=Ne.getButtonAtUV(a[0].uv);return s&&typeof s.onClick=="function"&&(Ne.triggerPressEffect(s.id),s.onClick()),!0}}const e=i.intersectObjects(_t.interactiveObjects,!1);if(e.length===0)return!1;const t=e[0],n=t.object;return n.userData.interactType==="diorama"?(Be.playClick(),Ji(),!0):n.userData.interactType==="npc"?(Be.playClick(),tc(n.userData.npcId),!0):n.userData.interactType==="station"?(Be.playClick(),Vr(n.userData.stationId),!0):_t.floorMeshes.includes(n)?(Ne.isVisible()&&gn(),Gr(t.point.x,t.point.z,!0),!0):!1}let Qi=!1,Va=0,br=0,yr=0;Yt.addEventListener("pointerdown",i=>{if(ee.phase!=="cover"&&(Be.unlock(),Qi=!0,Va=0,br=i.clientX,yr=i.clientY,Ne.isVisible())){const e=Mr(i.clientX,i.clientY,[Ne.mesh]);if(e.length>0){const t=Ne.getButtonAtUV(e[0].uv);Ne.setPressedButton(t?t.id:null)}}});Yt.addEventListener("pointermove",i=>{var a;if(ee.phase==="cover")return;if(Qi){const s=i.clientX-br,r=i.clientY-yr;Va+=Math.hypot(s,r),br=i.clientX,yr=i.clientY,Va>=6&&!mt.xr.isPresenting&&(Ne.setPressedButton(null),it.rotation.y+=s*.0042,Oa=Math.max(-.6,Math.min(.55,Oa+r*.0035)),gt.rotation.x=Oa);return}if(Ne.isVisible()){const s=Mr(i.clientX,i.clientY,[Ne.mesh]);if(s.length>0){const r=Ne.getButtonAtUV(s[0].uv);Ne.setHoveredButton(r?r.id:null),_t.setHoveredTarget(null),gi=!!r,Yt.style.cursor=gi?"pointer":"grab";return}Ne.setHoveredButton(null)}const e=Mr(i.clientX,i.clientY,_t.interactiveObjects),t=e.length>0?e[0].object:null,n=(a=t==null?void 0:t.userData)==null?void 0:a.interactType;n==="npc"||n==="diorama"||n==="station"?(_t.setHoveredTarget(t),gi=!0,Yt.style.cursor="pointer"):(_t.setHoveredTarget(null),gi=!1,Yt.style.cursor="grab")});Yt.addEventListener("pointerup",i=>{if(!(ee.phase==="cover"||!Qi)&&(Qi=!1,Ne.setPressedButton(null),Va<8)){const e=Yt.getBoundingClientRect();bi.x=(i.clientX-e.left)/e.width*2-1,bi.y=-((i.clientY-e.top)/e.height)*2+1,jn.setFromCamera(bi,gt),ic(jn)}});const ac=()=>{Qi=!1,Ne.setPressedButton(null),Ne.setHoveredButton(null),_t.setHoveredTarget(null),gi=!1};Yt.addEventListener("pointerleave",ac);Yt.addEventListener("pointercancel",ac);const sn=new Set;window.addEventListener("keydown",i=>{ia.classList.contains("open")||(ee.phase==="playing"&&Be.unlock(),sn.add(i.code),i.code==="KeyM"&&(ee.muted=!ee.muted,Be.setMuted(ee.muted),ee.muted||Be.playClick(),Ne.isVisible()&&ee.activePanelMode==="diorama"&&dt()))});window.addEventListener("keyup",i=>{sn.delete(i.code)});function Yi(){Be.unlock(),Be.playClick(),ee.phase="playing",Am.classList.add("hidden"),Ka(0,0),Ji()}wm.addEventListener("click",Yi);Fa.addEventListener("click",async()=>{if(Be.unlock(),!navigator.xr){Yi();return}try{const i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});ee.inVR=!0,await mt.xr.setSession(i),Yi(),i.addEventListener("select",e=>{var a;Be.unlock();const t=((a=e.inputSource)==null?void 0:a.handedness)==="left"?Hr:zr,n=new ut().identity().extractRotation(t.matrixWorld);jn.ray.origin.setFromMatrixPosition(t.matrixWorld),jn.ray.direction.set(0,0,-1).applyMatrix4(n),ic(jn)}),i.addEventListener("end",()=>{ee.inVR=!1})}catch{Xi.textContent="Headset VR belum tersambung — masuk ke Mode Layar Biasa",Yi()}});Cm.addEventListener("click",()=>{ia.classList.remove("open")});$l.addEventListener("click",()=>{const i=Ga.value.trim();ia.classList.remove("open"),ee.activeNpcId&&nc(ee.activeNpcId,i)});Ga.addEventListener("keydown",i=>{i.key==="Enter"&&$l.click()});window.addEventListener("resize",()=>{if(gt.aspect=window.innerWidth/window.innerHeight,gt.updateProjectionMatrix(),mt.setSize(window.innerWidth,window.innerHeight),Ne.isVisible()){const i=ee.activePanelMode==="victory"?10:14;Ne.placeInFrontOfCamera(gt,Zn||mt.xr.isPresenting,{dropDegrees:i})}});const dl=new vm,fi=new k,hl=new k,Fm=new k(0,1,0);let Pa=0;mt.setAnimationLoop(()=>{var u;const i=Math.min(dl.getDelta(),.05),e=dl.elapsedTime,t=performance.now();if(pt.active){pt.elapsed+=i;const d=Math.min(1,pt.elapsed/pt.duration),c=ll(d);it.position.x=pt.startX+(pt.targetX-pt.startX)*c,it.position.z=pt.startZ+(pt.targetZ-pt.startZ)*c,Be.playFootstep(t),d>=1&&(pt.active=!1)}let n=!1,a=0,s=0;ee.phase==="playing"&&!ia.classList.contains("open")&&((sn.has("KeyW")||sn.has("ArrowUp"))&&(a-=1),(sn.has("KeyS")||sn.has("ArrowDown"))&&(a+=1),(sn.has("KeyA")||sn.has("ArrowLeft"))&&(s-=1),(sn.has("KeyD")||sn.has("ArrowRight"))&&(s+=1),(s!==0||a!==0)&&(n=!0));let r=0;const o=mt.xr.getSession();if(o&&o.inputSources)for(const d of o.inputSources){const c=(u=d.gamepad)==null?void 0:u.axes;if(!c||c.length<2)continue;const f=c.length>=4?c[3]:c[1];if(f<-.45||f>.45){r=f<-.45?1:-1,n=!0;break}}if(Pa+=((n?1:0)-Pa)*Math.min(1,i*8.5),n&&Pa>.01){pt.active=!1;const d=ec*ll(Math.min(1,Pa));if(s!==0||a!==0){const c=new k(s,0,a).normalize().applyAxisAngle(Fm,it.rotation.y),f=vr(it.position.x+c.x*d*i,it.position.z+c.z*d*i);it.position.x=f.x,it.position.z=f.z}else if(r!==0&&(gt.getWorldDirection(fi),fi.y=0,fi.lengthSq()>1e-4)){fi.normalize();const c=vr(it.position.x+fi.x*r*d*i,it.position.z+fi.z*r*d*i);it.position.x=c.x,it.position.z=c.z}Be.playFootstep(t)}gt.getWorldPosition(hl),_t.updateWorld(i,e,ee,hl),mt.render(aa,gt)});window.__EVO_GAME__={getState:()=>({phase:ee.phase,activePanelMode:ee.activePanelMode,activeNpcId:ee.activeNpcId,activeStationId:ee.activeStationId,dioramaAutoRotate:ee.dioramaAutoRotate,dioramaExploded:ee.dioramaExploded,unlockedKeys:Array.from(ee.unlockedKeys),dollyPosition:{x:it.position.x,y:it.position.y,z:it.position.z},cameraFov:gt.fov,locomotionActive:pt.active}),getPanelLayout:()=>Ne.getPanelLayout(gt),getWorldAudit:()=>{var e;const i=[];return aa.traverse(t=>{t.scale&&t.scale.x<0&&i.push(t.name||"unnamed")}),{floorMeshCount:_t.floorMeshes.length,floorNames:_t.floorMeshes.map(t=>t.name),interactiveCount:_t.interactiveObjects.length,cameraParentName:((e=gt.parent)==null?void 0:e.name)||null,mirroredObjects:i,panelVisible:Ne.isVisible(),panelDist:Ne.targetDist}},startGame:()=>Yi(),openDiorama:()=>Ji(),openNpc:i=>tc(i),openStation:i=>Vr(i),closePanel:()=>gn(),askNpc:(i,e)=>nc(i,e),moveTo:(i,e)=>Gr(i,e,!0),clickPanelButton:i=>{const e=Ne.buttons.find(t=>t.id===i);return e&&typeof e.onClick=="function"?(e.onClick(),!0):!1}};
