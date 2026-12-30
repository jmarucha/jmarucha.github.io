(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tl="174",qu=0,zl=1,$u=2,Kh=1,Ju=2,jn=3,Bn=0,nn=1,_n=2,si=0,Ri=1,mo=2,Wl=3,Vl=4,Zh=5,zi=100,Qu=101,ju=102,td=103,Ra=104,ed=200,cr=201,nd=202,id=203,wa=204,Ca=205,sd=206,rd=207,od=208,ad=209,ld=210,cd=211,hd=212,ud=213,dd=214,Pa=0,Ia=1,La=2,Ns=3,Da=4,Na=5,Oa=6,Ua=7,qh=0,fd=1,pd=2,ri=0,$h=1,Jh=2,Qh=3,jh=4,tu=5,eu=6,nu=7,iu=300,Os=301,Us=302,Fa=303,Ba=304,Ao=306,ka=1e3,Xi=1001,Ha=1002,Sn=1003,md=1004,Tr=1005,zn=1006,No=1007,Yi=1008,ci=1009,su=1010,ru=1011,gr=1012,Al=1013,Zi=1014,Wn=1015,oi=1016,yl=1017,bl=1018,Fs=1020,ou=35902,au=1021,lu=1022,On=1023,cu=1024,hu=1025,Cs=1026,Bs=1027,Rl=1028,wl=1029,uu=1030,Cl=1031,Pl=1033,ao=33776,lo=33777,co=33778,ho=33779,Ga=35840,za=35841,Wa=35842,Va=35843,Xa=36196,Ya=37492,Ka=37496,Za=37808,qa=37809,$a=37810,Ja=37811,Qa=37812,ja=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,uo=36492,ll=36494,cl=36495,du=36283,hl=36284,ul=36285,dl=36286,gd=3200,_d=3201,Sd=0,xd=1,yi="",gn="srgb",ks="srgb-linear",go="linear",Se="srgb",ss=7680,Xl=519,Md=512,vd=513,Ed=514,fu=515,Td=516,Ad=517,yd=518,bd=519,Yl=35044,bi=35048,wi="300 es",ni=2e3,_o=2001;class zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oo=Math.PI/180,fl=180/Math.PI;function xr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Rd(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function Ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class re{constructor(t=0,e=0){re.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],p=s[0],g=s[3],_=s[6],x=s[1],S=s[4],M=s[7],R=s[2],A=s[5],y=s[8];return r[0]=o*p+a*x+l*R,r[3]=o*g+a*S+l*A,r[6]=o*_+a*M+l*y,r[1]=c*p+h*x+d*R,r[4]=c*g+h*S+d*A,r[7]=c*_+h*M+d*y,r[2]=u*p+f*x+m*R,r[5]=u*g+f*S+m*A,r[8]=u*_+f*M+m*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/m;return t[0]=d*p,t[1]=(s*c-h*n)*p,t[2]=(a*n-s*o)*p,t[3]=u*p,t[4]=(h*e-s*l)*p,t[5]=(s*r-a*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(o*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new ee;function pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){const i=So("canvas");return i.style.display="block",i}const Kl={};function ki(i){i in Kl||(Kl[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Id(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){const i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?go:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:go,toXYZ:Zl,fromXYZ:ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Zl,fromXYZ:ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const pe=Ld();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rs;class Dd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=So("canvas")),rs.width=t.width,rs.height=t.height;const n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=So("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nd=0;class Il{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bo(s[o].image)):r.push(Bo(s[o]))}else r=Bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Od=0;class sn extends zs{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Xi,s=Xi,r=zn,o=Yi,a=On,l=ci,c=sn.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=xr(),this.name="",this.source=new Il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=iu;sn.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,n=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],p=l[2],g=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+p)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(f+1)/2,R=(_+1)/2,A=(h+u)/4,y=(d+p)/4,P=(m+g)/4;return S>M&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=y/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=y/r,s=P/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-p)*(d-p)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-p)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends zs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Il(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends Ud{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fd extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],m=r[o+2],p=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=p;return}if(d!==p||l!==u||c!==f||h!==m){let g=1-a;const _=l*u+c*f+h*m+d*p,x=_>=0?1:-1,S=1-_*_;if(S>Number.EPSILON){const R=Math.sqrt(S),A=Math.atan2(R,_*x);g=Math.sin(g*A)/R,a=Math.sin(a*A)/R}const M=a*x;if(l=l*g+u*M,c=c*g+f*M,h=h*g+m*M,d=d*g+p*M,g===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new Z,$l=new $i;class hi{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),yr.subVectors(this.max,Zs),os.subVectors(t.a,Zs),as.subVectors(t.b,Zs),ls.subVectors(t.c,Zs),_i.subVectors(as,os),Si.subVectors(ls,as),Ii.subVectors(os,ls);let e=[0,-_i.z,_i.y,0,-Si.z,Si.y,0,-Ii.z,Ii.y,_i.z,0,-_i.x,Si.z,0,-Si.x,Ii.z,0,-Ii.x,-_i.y,_i.x,0,-Si.y,Si.x,0,-Ii.y,Ii.x,0];return!Ho(e,os,as,ls,yr)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,os,as,ls,yr))?!1:(br.crossVectors(_i,Si),e=[br.x,br.y,br.z],Ho(e,os,as,ls,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Kn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Cn=new Z,Ar=new hi,os=new Z,as=new Z,ls=new Z,_i=new Z,Si=new Z,Ii=new Z,Zs=new Z,yr=new Z,br=new Z,Li=new Z;function Ho(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Bd=new hi,qs=new Z,Go=new Z;class ui{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);const e=qs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Go)),this.expandByPoint(qs.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zn=new Z,zo=new Z,Rr=new Z,xi=new Z,Wo=new Z,wr=new Z,Vo=new Z;class gu{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(zo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=xi.dot(this.direction),l=-xi.dot(Rr),c=xi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const p=1/h;d*=p,u*=p,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zo).addScaledVector(Rr,u),f}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){Wo.subVectors(e,t),wr.subVectors(n,t),Vo.crossVectors(Wo,wr);let o=this.direction.dot(Vo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,t);const l=a*this.direction.dot(wr.crossVectors(xi,wr));if(l<0)return null;const c=a*this.direction.dot(Wo.cross(xi));if(c<0||l+c>o)return null;const h=-a*xi.dot(Vo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,p,g){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,p,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,p,g){const _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=m,_[11]=p,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,m=a*h,p=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-p*c,e[9]=-a*l,e[2]=p-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,p=c*d;e[0]=u+p*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=p+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,p=c*d;e[0]=u-p*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=p-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,m=a*h,p=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+p,e[1]=l*d,e[5]=p*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,m=a*l,p=a*c;e[0]=l*h,e[4]=p-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-p*d}else if(t.order==="XZY"){const u=o*l,f=o*c,m=a*l,p=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+p,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=p*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Hd)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Mi.crossVectors(n,pn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Mi.crossVectors(n,pn)),Mi.normalize(),Cr.crossVectors(pn,Mi),s[0]=Mi.x,s[4]=Cr.x,s[8]=pn.x,s[1]=Mi.y,s[5]=Cr.y,s[9]=pn.y,s[2]=Mi.z,s[6]=Cr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],p=n[6],g=n[10],_=n[14],x=n[3],S=n[7],M=n[11],R=n[15],A=s[0],y=s[4],P=s[8],E=s[12],v=s[1],b=s[5],U=s[9],D=s[13],k=s[2],I=s[6],L=s[10],F=s[14],O=s[3],X=s[7],tt=s[11],it=s[15];return r[0]=o*A+a*v+l*k+c*O,r[4]=o*y+a*b+l*I+c*X,r[8]=o*P+a*U+l*L+c*tt,r[12]=o*E+a*D+l*F+c*it,r[1]=h*A+d*v+u*k+f*O,r[5]=h*y+d*b+u*I+f*X,r[9]=h*P+d*U+u*L+f*tt,r[13]=h*E+d*D+u*F+f*it,r[2]=m*A+p*v+g*k+_*O,r[6]=m*y+p*b+g*I+_*X,r[10]=m*P+p*U+g*L+_*tt,r[14]=m*E+p*D+g*F+_*it,r[3]=x*A+S*v+M*k+R*O,r[7]=x*y+S*b+M*I+R*X,r[11]=x*P+S*U+M*L+R*tt,r[15]=x*E+S*D+M*F+R*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],p=t[7],g=t[11],_=t[15];return m*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+p*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+_*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],p=t[13],g=t[14],_=t[15],x=d*g*c-p*u*c+p*l*f-a*g*f-d*l*_+a*u*_,S=m*u*c-h*g*c-m*l*f+o*g*f+h*l*_-o*u*_,M=h*p*c-m*d*c+m*a*f-o*p*f-h*a*_+o*d*_,R=m*d*l-h*p*l-m*a*u+o*p*u+h*a*g-o*d*g,A=e*x+n*S+s*M+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/A;return t[0]=x*y,t[1]=(p*u*r-d*g*r-p*s*f+n*g*f+d*s*_-n*u*_)*y,t[2]=(a*g*r-p*l*r+p*s*c-n*g*c-a*s*_+n*l*_)*y,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*y,t[4]=S*y,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*_+e*u*_)*y,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*_-e*l*_)*y,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*y,t[8]=M*y,t[9]=(m*d*r-h*p*r-m*n*f+e*p*f+h*n*_-e*d*_)*y,t[10]=(o*p*r-m*a*r+m*n*c-e*p*c-o*n*_+e*a*_)*y,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*y,t[12]=R*y,t[13]=(h*p*s-m*d*s+m*n*u-e*p*u-h*n*g+e*d*g)*y,t[14]=(m*a*s-o*p*s-m*n*l+e*p*l+o*n*g-e*a*g)*y,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,p=o*h,g=o*d,_=a*d,x=l*c,S=l*h,M=l*d,R=n.x,A=n.y,y=n.z;return s[0]=(1-(p+_))*R,s[1]=(f+M)*R,s[2]=(m-S)*R,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(u+_))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(m+S)*y,s[9]=(g-x)*y,s[10]=(1-(u+p))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=cs.set(s[0],s[1],s[2]).length();const o=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const c=1/r,h=1/o,d=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ni){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,m;if(a===ni)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===_o)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ni){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h;let m,p;if(a===ni)m=(o+r)*d,p=-2*d;else if(a===_o)m=r*d,p=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=p,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new Z,Pn=new de,kd=new Z(0,0,0),Hd=new Z(1,1,1),Mi=new Z,Cr=new Z,pn=new Z,Jl=new de,Ql=new $i;class Xn{constructor(t=0,e=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class _u{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gd=0;const jl=new Z,hs=new $i,qn=new de,Pr=new Z,$s=new Z,zd=new Z,Wd=new $i,tc=new Z(1,0,0),ec=new Z(0,1,0),nc=new Z(0,0,1),ic={type:"added"},Vd={type:"removed"},us={type:"childadded",child:null},Xo={type:"childremoved",child:null};class dn extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new Z,e=new Xn,n=new $i,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ee}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt($s,Pr,this.up):qn.lookAt(Pr,$s,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(qn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}dn.DEFAULT_UP=new Z(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new Z,$n=new Z,Yo=new Z,Jn=new Z,ds=new Z,fs=new Z,sc=new Z,Ko=new Z,Zo=new Z,qo=new Z,$o=new Ie,Jo=new Ie,Qo=new Ie;class Nn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),$n.subVectors(n,e),Yo.subVectors(t,e);const o=In.dot(In),a=In.dot($n),l=In.dot(Yo),c=$n.dot($n),h=$n.dot(Yo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return $o.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),$o.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector(Qo,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),$n.subVectors(t,e),In.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),In.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ds.subVectors(s,n),fs.subVectors(r,n),Ko.subVectors(t,n);const l=ds.dot(Ko),c=fs.dot(Ko);if(l<=0&&c<=0)return e.copy(n);Zo.subVectors(t,s);const h=ds.dot(Zo),d=fs.dot(Zo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ds,o);qo.subVectors(t,r);const f=ds.dot(qo),m=fs.dot(qo);if(m>=0&&f<=m)return e.copy(r);const p=f*c-l*m;if(p<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(fs,a);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return sc.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(sc,a);const _=1/(g+p+u);return o=p*_,a=u*_,e.copy(n).addScaledVector(ds,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Rd(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jo(o,r,t+1/3),this.g=jo(o,r,t),this.b=jo(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=Su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return pe.fromWorkingColorSpace(Je.copy(this),t),Math.round(he(Je.r*255,0,255))*65536+Math.round(he(Je.g*255,0,255))*256+Math.round(he(Je.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=gn){pe.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Ir);const n=Uo(vi.h,Ir.h,e),s=Uo(vi.s,Ir.s,e),r=Uo(vi.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Wt;Wt.NAMES=Su;let Xd=0;class Mr extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Ri,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ca,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ll extends Mr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new Z,Lr=new re;let Yd=0;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array),r=ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}}class xu extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mu extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ze extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Kd=0;const vn=new de,ta=new dn,ps=new Z,mn=new hi,Js=new hi,ze=new Z;class je extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?Mu:xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(mn.min,Js.min),mn.expandByPoint(ze),ze.addVectors(mn.max,Js.max),mn.expandByPoint(ze)):(mn.expandByPoint(Js.min),mn.expandByPoint(Js.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(t,c),ze.add(ps)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new Z,l[P]=new Z;const c=new Z,h=new Z,d=new Z,u=new re,f=new re,m=new re,p=new Z,g=new Z;function _(P,E,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const b=1/(f.x*m.y-m.x*f.y);isFinite(b)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(b),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(b),a[P].add(p),a[E].add(p),a[v].add(p),l[P].add(g),l[E].add(g),l[v].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,E=x.length;P<E;++P){const v=x[P],b=v.start,U=v.count;for(let D=b,k=b+U;D<k;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const S=new Z,M=new Z,R=new Z,A=new Z;function y(P){R.fromBufferAttribute(s,P),A.copy(R);const E=a[P];S.copy(E),S.sub(R.multiplyScalar(R.dot(E))).normalize(),M.crossVectors(A,E);const b=M.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,b)}for(let P=0,E=x.length;P<E;++P){const v=x[P],b=v.start,U=v.count;for(let D=b,k=b+U;D<k;D+=3)y(t.getX(D+0)),y(t.getX(D+1)),y(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,h=new Z,d=new Z;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),p=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?f=l[p]*a.data.stride+a.offset:f=l[p]*h;for(let _=0;_<h;_++)u[m++]=c[f++]}return new ke(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new de,Di=new gu,Dr=new ui,oc=new Z,Nr=new Z,Or=new Z,Ur=new Z,ea=new Z,Fr=new Z,ac=new Z,Br=new Z;class _t extends dn{constructor(t=new je,e=new Ll){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(ea.fromBufferAttribute(d,t),o?Fr.addScaledVector(ea,h):Fr.addScaledVector(ea.sub(e),h))}e.add(Fr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Dr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Dr,oc)===null||Di.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(rc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,p=u.length;m<p;m++){const g=u[m],_=o[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,R=S;M<R;M+=3){const A=a.getX(M),y=a.getX(M+1),P=a.getX(M+2);s=kr(this,_,t,n,c,h,d,A,y,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),p=Math.min(a.count,f.start+f.count);for(let g=m,_=p;g<_;g+=3){const x=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=kr(this,o,t,n,c,h,d,x,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,p=u.length;m<p;m++){const g=u[m],_=o[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,R=S;M<R;M+=3){const A=M,y=M+1,P=M+2;s=kr(this,_,t,n,c,h,d,A,y,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let g=m,_=p;g<_;g+=3){const x=g,S=g+1,M=g+2;s=kr(this,o,t,n,c,h,d,x,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Zd(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bn,a),l===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Nr),i.getVertexPosition(l,Or),i.getVertexPosition(c,Ur);const h=Zd(i,t,e,n,Nr,Or,Ur,ac);if(h){const d=new Z;Nn.getBarycoord(ac,Nr,Or,Ur,d),s&&(h.uv=Nn.getInterpolatedAttribute(s,a,l,c,d,new re)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,a,l,c,d,new re)),o&&(h.normal=Nn.getInterpolatedAttribute(o,a,l,c,d,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new Z,materialIndex:0};Nn.getNormal(Nr,Or,Ur,u.normal),h.face=u,h.barycoord=d}return h}class vr extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function m(p,g,_,x,S,M,R,A,y,P,E){const v=M/y,b=R/P,U=M/2,D=R/2,k=A/2,I=y+1,L=P+1;let F=0,O=0;const X=new Z;for(let tt=0;tt<L;tt++){const it=tt*b-D;for(let ct=0;ct<I;ct++){const Et=ct*v-U;X[p]=Et*x,X[g]=it*S,X[_]=k,c.push(X.x,X.y,X.z),X[p]=0,X[g]=0,X[_]=A>0?1:-1,h.push(X.x,X.y,X.z),d.push(ct/y),d.push(1-tt/P),F+=1}}for(let tt=0;tt<P;tt++)for(let it=0;it<y;it++){const ct=u+it+I*tt,Et=u+it+I*(tt+1),V=u+(it+1)+I*(tt+1),st=u+(it+1)+I*tt;l.push(ct,Et,st),l.push(Et,V,st),O+=6}a.addGroup(f,O,E),f+=O,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Hs(i[e]);for(const s in n)t[s]=n[s]}return t}function qd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const _r={clone:Hs,merge:tn};var $d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Mr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Eu extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new Z,lc=new re,cc=new re;class yn extends Eu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class Qd extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ms,gs,t,e);s.layers=this.layers,this.add(s);const r=new yn(ms,gs,t,e);r.layers=this.layers,this.add(r);const o=new yn(ms,gs,t,e);o.layers=this.layers,this.add(o);const a=new yn(ms,gs,t,e);a.layers=this.layers,this.add(a);const l=new yn(ms,gs,t,e);l.layers=this.layers,this.add(l);const c=new yn(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Tu extends sn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jd extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vr(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:si});r.uniforms.tEquirect.value=e;const o=new _t(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=zn),new Qd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class _e extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tf={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,n),_=this._getHandJoint(c,p);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class hc extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ef extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,h=Sn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class en extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new de,uc=new de,Hr=[],dc=new hi,nf=new de,Qs=new _t,js=new ui;class fc extends _t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new en(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),dc.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(dc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),js.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),uc.multiplyMatrices(n,_s),Qs.matrixWorld=uc,Qs.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){const l=Hr[o];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new en(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ef(new Float32Array(s*this.count),s,this.count,Rl,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ia=new Z,sf=new Z,rf=new ee;class Hi{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ia.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rf.getNormalMatrix(t),s=this.coplanarPoint(ia).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new ui,Gr=new Z;class Au{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],p=s[10],g=s[11],_=s[12],x=s[13],S=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,g-f,M-_).normalize(),n[1].setComponents(l+r,u+c,g+f,M+_).normalize(),n[2].setComponents(l+o,u+h,g+m,M+x).normalize(),n[3].setComponents(l-o,u-h,g-m,M-x).normalize(),n[4].setComponents(l-a,u-d,g-p,M-S).normalize(),e===ni)n[5].setComponents(l+a,u+d,g+p,M+S).normalize();else if(e===_o)n[5].setComponents(a,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class of extends Mr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pc=new de,pl=new gu,zr=new ui,Wr=new Z;class af extends dn{constructor(t=new je,e=new of){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;pc.copy(s).invert(),pl.copy(t.ray).applyMatrix4(pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,p=f;m<p;m++){const g=c.getX(m);Wr.fromBufferAttribute(d,g),mc(Wr,g,l,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,p=f;m<p;m++)Wr.fromBufferAttribute(d,m),mc(Wr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mc(i,t,e,n,s,r,o){const a=pl.distanceSqToPoint(i);if(a<e){const l=new Z;pl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class yu extends sn{constructor(t,e,n,s,r,o,a,l,c,h=Cs){if(h!==Cs&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cs&&(n=Zi),n===void 0&&h===Bs&&(n=Fs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Er extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],p=[],g=[];for(let _=0;_<h;_++){const x=_*u-o;for(let S=0;S<c;S++){const M=S*d-r;m.push(M,-x,0),p.push(0,0,1),g.push(S/a),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<a;x++){const S=x+c*_,M=x+c*(_+1),R=x+1+c*(_+1),A=x+1+c*_;f.push(S,M,A),f.push(M,R,A)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(p,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.width,t.height,t.widthSegments,t.heightSegments)}}class lf extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cf extends Mr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hf extends Mr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Dl extends Eu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yo extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class uf extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class df{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gc(){return performance.now()}function _c(i,t,e,n){const s=ff(n);switch(e){case au:return i*t;case cu:return i*t;case hu:return i*t*2;case Rl:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case uu:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case lu:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case Xa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uo:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case du:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ff(i){switch(i){case ci:case su:return{byteLength:1,components:1};case gr:case ru:case oi:return{byteLength:2,components:1};case yl:case bl:return{byteLength:2,components:4};case Zi:case Al:case Wn:return{byteLength:4,components:1};case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pf(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],p=d[f];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,d[u]=p)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const p=d[f];i.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bf=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`struct PhysicalMaterial {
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mp=`uniform sampler2D t2D;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`#define DISTANCE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Fp=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,zp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Xp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:_f,alphamap_pars_fragment:Sf,alphatest_fragment:xf,alphatest_pars_fragment:Mf,aomap_fragment:vf,aomap_pars_fragment:Ef,batching_pars_vertex:Tf,batching_vertex:Af,begin_vertex:yf,beginnormal_vertex:bf,bsdfs:Rf,iridescence_fragment:wf,bumpmap_pars_fragment:Cf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:Nf,color_pars_fragment:Of,color_pars_vertex:Uf,color_vertex:Ff,common:Bf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Gf,displacementmap_vertex:zf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Vf,colorspace_fragment:Xf,colorspace_pars_fragment:Yf,envmap_fragment:Kf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:qf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:a0,envmap_vertex:Jf,fog_vertex:Qf,fog_pars_vertex:jf,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:o0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:M0,map_fragment:v0,map_pars_fragment:E0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:b0,morphinstance_vertex:R0,morphcolor_vertex:w0,morphnormal_vertex:C0,morphtarget_pars_vertex:P0,morphtarget_vertex:I0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:O0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:G0,opaque_fragment:z0,packing:W0,premultiplied_alpha_fragment:V0,project_vertex:X0,dithering_fragment:Y0,dithering_pars_fragment:K0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:tp,skinning_pars_vertex:ep,skinning_vertex:np,skinnormal_vertex:ip,specularmap_fragment:sp,specularmap_pars_fragment:rp,tonemapping_fragment:op,tonemapping_pars_fragment:ap,transmission_fragment:lp,transmission_pars_fragment:cp,uv_pars_fragment:hp,uv_pars_vertex:up,uv_vertex:dp,worldpos_vertex:fp,background_vert:pp,background_frag:mp,backgroundCube_vert:gp,backgroundCube_frag:_p,cube_vert:Sp,cube_frag:xp,depth_vert:Mp,depth_frag:vp,distanceRGBA_vert:Ep,distanceRGBA_frag:Tp,equirect_vert:Ap,equirect_frag:yp,linedashed_vert:bp,linedashed_frag:Rp,meshbasic_vert:wp,meshbasic_frag:Cp,meshlambert_vert:Pp,meshlambert_frag:Ip,meshmatcap_vert:Lp,meshmatcap_frag:Dp,meshnormal_vert:Np,meshnormal_frag:Op,meshphong_vert:Up,meshphong_frag:Fp,meshphysical_vert:Bp,meshphysical_frag:kp,meshtoon_vert:Hp,meshtoon_frag:Gp,points_vert:zp,points_frag:Wp,shadow_vert:Vp,shadow_frag:Xp,sprite_vert:Yp,sprite_frag:Kp},Ct={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Gn={basic:{uniforms:tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:tn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:tn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:tn([Ct.points,Ct.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:tn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:tn([Ct.common,Ct.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:tn([Ct.sprite,Ct.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:tn([Ct.common,Ct.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:tn([Ct.lights,Ct.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Gn.physical={uniforms:tn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Vr={r:0,b:0,g:0},Oi=new Xn,Zp=new de;function qp(i,t,e,n,s,r,o){const a=new Wt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function p(S){let M=!1;const R=m(S);R===null?_(a,l):R&&R.isColor&&(_(R,1),M=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){const R=m(M);R&&(R.isCubeTexture||R.mapping===Ao)?(h===void 0&&(h=new _t(new vr(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Hs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,y,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(M.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(Oi)),h.material.toneMapped=pe.getTransfer(R.colorSpace)!==Se,(d!==R||u!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new _t(new Er(2,2),new Le({name:"BackgroundMaterial",uniforms:Hs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=pe.getTransfer(R.colorSpace)!==Se,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=R,u=R.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function _(S,M){S.getRGB(Vr,vu(i)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,M,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,_(a,l)},render:p,addToRenderList:g,dispose:x}}function $p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(v,b,U,D,k){let I=!1;const L=d(D,U,b);r!==L&&(r=L,c(r.object)),I=f(v,D,U,k),I&&m(v,D,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,M(v,b,U,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,b,U){const D=U.wireframe===!0;let k=n[v.id];k===void 0&&(k={},n[v.id]=k);let I=k[b.id];I===void 0&&(I={},k[b.id]=I);let L=I[D];return L===void 0&&(L=u(l()),I[D]=L),L}function u(v){const b=[],U=[],D=[];for(let k=0;k<e;k++)b[k]=0,U[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:U,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,b,U,D){const k=r.attributes,I=b.attributes;let L=0;const F=U.getAttributes();for(const O in F)if(F[O].location>=0){const tt=k[O];let it=I[O];if(it===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function m(v,b,U,D){const k={},I=b.attributes;let L=0;const F=U.getAttributes();for(const O in F)if(F[O].location>=0){let tt=I[O];tt===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor));const it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),k[O]=it,L++}r.attributes=k,r.attributesNum=L,r.index=D}function p(){const v=r.newAttributes;for(let b=0,U=v.length;b<U;b++)v[b]=0}function g(v){_(v,0)}function _(v,b){const U=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;U[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),k[v]!==b&&(i.vertexAttribDivisor(v,b),k[v]=b)}function x(){const v=r.newAttributes,b=r.enabledAttributes;for(let U=0,D=b.length;U<D;U++)b[U]!==v[U]&&(i.disableVertexAttribArray(U),b[U]=0)}function S(v,b,U,D,k,I,L){L===!0?i.vertexAttribIPointer(v,b,U,k,I):i.vertexAttribPointer(v,b,U,D,k,I)}function M(v,b,U,D){p();const k=D.attributes,I=U.getAttributes(),L=b.defaultAttributeValues;for(const F in I){const O=I[F];if(O.location>=0){let X=k[F];if(X===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){const tt=X.normalized,it=X.itemSize,ct=t.get(X);if(ct===void 0)continue;const Et=ct.buffer,V=ct.type,st=ct.bytesPerElement,ot=V===i.INT||V===i.UNSIGNED_INT||X.gpuType===Al;if(X.isInterleavedBufferAttribute){const at=X.data,ut=at.stride,gt=X.offset;if(at.isInstancedInterleavedBuffer){for(let vt=0;vt<O.locationSize;vt++)_(O.location+vt,at.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let vt=0;vt<O.locationSize;vt++)g(O.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let vt=0;vt<O.locationSize;vt++)S(O.location+vt,it/O.locationSize,V,tt,ut*st,(gt+it/O.locationSize*vt)*st,ot)}else{if(X.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)_(O.location+at,X.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let at=0;at<O.locationSize;at++)g(O.location+at);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let at=0;at<O.locationSize;at++)S(O.location+at,it/O.locationSize,V,tt,it*st,it/O.locationSize*at*st,ot)}}else if(L!==void 0){const tt=L[F];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(O.location,tt);break;case 3:i.vertexAttrib3fv(O.location,tt);break;case 4:i.vertexAttrib4fv(O.location,tt);break;default:i.vertexAttrib1fv(O.location,tt)}}}}x()}function R(){P();for(const v in n){const b=n[v];for(const U in b){const D=b[U];for(const k in D)h(D[k].object),delete D[k];delete b[U]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const b=n[v.id];for(const U in b){const D=b[U];for(const k in D)h(D[k].object),delete D[k];delete b[U]}delete n[v.id]}function y(v){for(const b in n){const U=n[b];if(U[v.id]===void 0)continue;const D=U[v.id];for(const k in D)h(D[k].object),delete D[k];delete U[v.id]}}function P(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:y,initAttributes:p,enableAttribute:g,disableUnusedAttributes:x}}function Jp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let p=0;p<d;p++)m+=h[p]*u[p];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==On&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const P=y===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ci&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Wn&&!P)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:R,maxSamples:A}}function jp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Hi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,p=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const x=r?0:n,S=x*4;let M=_.clippingState||null;l.value=M,M=h(m,u,S,f);for(let R=0;R!==S;++R)M[R]=e[R];_.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const p=d!==null?d.length:0;let g=null;if(p!==0){if(g=l.value,m!==!0||g===null){const _=f+p*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<_)&&(g=new Float32Array(_));for(let S=0,M=f;S!==p;++S,M+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function tm(i){let t=new WeakMap;function e(o,a){return a===Fa?o.mapping=Os:a===Ba&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fa||a===Ba)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new jd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Rs=4,Sc=[.125,.215,.35,.446,.526,.582],Wi=20,sa=new Dl,xc=new Wt;let ra=null,oa=0,aa=0,la=!1;const Gi=(1+Math.sqrt(5))/2,Ss=1/Gi,Mc=[new Z(-Gi,Ss,0),new Z(Gi,Ss,0),new Z(-Ss,0,Gi),new Z(Ss,0,Gi),new Z(0,Gi,-Ss),new Z(0,Gi,Ss),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],em=new Z;class vc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=em}=r;ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,oa,aa),this._renderer.xr.enabled=la,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:oi,format:On,colorSpace:ks,depthBuffer:!1},s=Ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ec(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nm(r)),this._blurMaterial=im(r,t,e)}return s}_compileMaterial(t){const e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,sa)}_sceneToCubeUV(t,e,n,s,r){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(xc),d.toneMapping=ri,d.autoClear=!1;const m=new Ll({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),p=new _t(new vr,m);let g=!1;const _=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,g=!0):(m.color.copy(xc),g=!0);for(let x=0;x<6;x++){const S=x%3;S===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):S===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const M=this._cubeSize;Xr(s,S*M,x>2?M:0,M,M),d.setRenderTarget(s),g&&d.render(p,l),d.render(t,l)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Os||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mc[(s-r-1)%Mc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new _t(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),p=r/m,g=isFinite(r)?1+Math.floor(h*p):Wi;g>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wi}`);const _=[];let x=0;for(let y=0;y<Wi;++y){const P=y/p,E=Math.exp(-P*P/2);_.push(E),y===0?x+=E:y<g&&(x+=2*E)}for(let y=0;y<_.length;y++)_[y]=_[y]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=_,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-n;const M=this._sizeLods[s],R=3*M*(s>S-Rs?s-S+Rs:0),A=4*(this._cubeSize-M);Xr(e,R,A,3*M,2*M),l.setRenderTarget(e),l.render(d,sa)}}function nm(i){const t=[],e=[],n=[];let s=i;const r=i-Rs+1+Sc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Rs?l=Sc[o-i+Rs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,p=3,g=2,_=1,x=new Float32Array(p*m*f),S=new Float32Array(g*m*f),M=new Float32Array(_*m*f);for(let A=0;A<f;A++){const y=A%3*2/3-1,P=A>2?0:-1,E=[y,P,0,y+2/3,P,0,y+2/3,P+1,0,y,P,0,y+2/3,P+1,0,y,P+1,0];x.set(E,p*m*A),S.set(u,g*m*A);const v=[A,A,A,A,A,A];M.set(v,_*m*A)}const R=new je;R.setAttribute("position",new ke(x,p)),R.setAttribute("uv",new ke(S,g)),R.setAttribute("faceIndex",new ke(M,_)),t.push(R),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ec(i,t,e){const n=new Fn(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function im(i,t,e){const n=new Float32Array(Wi),s=new Z(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Tc(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ac(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function sm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fa||l===Ba,h=l===Os||l===Us;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new vc(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new vc(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function om(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let p=0;if(f!==null){const x=f.array;p=f.version;for(let S=0,M=x.length;S<M;S+=3){const R=x[S+0],A=x[S+1],y=x[S+2];u.push(R,A,A,y,y,R)}}else if(m!==void 0){const x=m.array;p=m.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const R=S+0,A=S+1,y=S+2;u.push(R,A,A,y,y,R)}}else return;const g=new(pu(u)?Mu:xu)(u,1);g.version=p;const _=r.get(d);_&&t.remove(_),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function am(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let _=0;_<m;_++)g+=f[_];e.update(g,n,1)}function d(u,f,m,p){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<u.length;_++)c(u[_]/o,f[_],p[_]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,p,0,m);let _=0;for(let x=0;x<m;x++)_+=f[x]*p[x];e.update(_,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function lm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cm(i,t,e){const n=new WeakMap,s=new Ie;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let R=a.attributes.position.count*M,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const y=new Float32Array(R*A*4*d),P=new mu(y,R,A,d);P.type=Wn,P.needsUpdate=!0;const E=M*4;for(let b=0;b<d;b++){const U=_[b],D=x[b],k=S[b],I=R*A*4*b;for(let L=0;L<U.count;L++){const F=L*E;m===!0&&(s.fromBufferAttribute(U,L),y[I+F+0]=s.x,y[I+F+1]=s.y,y[I+F+2]=s.z,y[I+F+3]=0),p===!0&&(s.fromBufferAttribute(D,L),y[I+F+4]=s.x,y[I+F+5]=s.y,y[I+F+6]=s.z,y[I+F+7]=0),g===!0&&(s.fromBufferAttribute(k,L),y[I+F+8]=s.x,y[I+F+9]=s.y,y[I+F+10]=s.z,y[I+F+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new re(R,A)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Ru=new sn,yc=new yu(1,1),wu=new mu,Cu=new Fd,Pu=new Tu,bc=[],Rc=[],wc=new Float32Array(16),Cc=new Float32Array(9),Pc=new Float32Array(4);function Ws(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=bc[s];if(r===void 0&&(r=new Float32Array(s),bc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=Rc[t];e===void 0&&(e=new Int32Array(t),Rc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),Ge(e,n)}}function gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),Ge(e,n)}}function _m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;wc.set(n),i.uniformMatrix4fv(this.addr,!1,wc),Ge(e,n)}}function Sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yc.compareFunction=fu,r=yc):r=Ru,e.setTexture2D(t||r,s)}function Rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cu,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pu,s)}function Cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wu,s)}function Pm(i){switch(i){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return _m;case 5124:case 35670:return Sm;case 35667:case 35671:return xm;case 35668:case 35672:return Mm;case 35669:case 35673:return vm;case 5125:return Em;case 36294:return Tm;case 36295:return Am;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Im(i,t){i.uniform1fv(this.addr,t)}function Lm(i,t){const e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Dm(i,t){const e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Nm(i,t){const e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Om(i,t){const e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Um(i,t){const e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fm(i,t){const e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bm(i,t){i.uniform1iv(this.addr,t)}function km(i,t){i.uniform2iv(this.addr,t)}function Hm(i,t){i.uniform3iv(this.addr,t)}function Gm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function Wm(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Xm(i,t){i.uniform4uiv(this.addr,t)}function Ym(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ru,r[o])}function Km(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cu,r[o])}function Zm(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pu,r[o])}function qm(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wu,r[o])}function $m(i){switch(i){case 5126:return Im;case 35664:return Lm;case 35665:return Dm;case 35666:return Nm;case 35674:return Om;case 35675:return Um;case 35676:return Fm;case 5124:case 35670:return Bm;case 35667:case 35671:return km;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return zm;case 36294:return Wm;case 36295:return Vm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return qm}}class Jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pm(e.type)}}class Qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}}class jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function Ic(i,t){i.seq.push(t),i.map[t.id]=t}function tg(i,t,e){const n=i.name,s=n.length;for(ca.lastIndex=0;;){const r=ca.exec(n),o=ca.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ic(e,c===void 0?new Jm(a,i,t):new Qm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new jm(a),Ic(e,d)),e=d}}}class fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);tg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Lc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const eg=37297;let ng=0;function ig(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Dc=new ee;function sg(i){pe._getMatrix(Dc,pe.workingColorSpace,i);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ig(i.getShaderSource(t),o)}else return s}function rg(i,t){const e=sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function og(i,t){let e;switch(t){case $h:e="Linear";break;case Jh:e="Reinhard";break;case Qh:e="Cineon";break;case jh:e="ACESFilmic";break;case eu:e="AgX";break;case nu:e="Neutral";break;case tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new Z;function ag(){pe.getLuminanceCoefficients(Yr);const i=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function cg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hr(i){return i!==""}function Oc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(ug,fg)}const dg=new Map;function fg(i,t){let e=ie[t];if(e===void 0){const n=dg.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ml(e)}const pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(i){return i.replace(pg,mg)}function mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function _g(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Us:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function xg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function Mg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=gg(e),c=_g(e),h=Sg(e),d=xg(e),u=Mg(e),f=lg(e),m=cg(r),p=s.createProgram();let g,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),_.length>0&&(_+=`
`)):(g=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),_=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ie.tonemapping_pars_fragment:"",e.toneMapping!==ri?og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),o=ml(o),o=Oc(o,e),o=Uc(o,e),a=ml(a),a=Oc(a,e),a=Uc(a,e),o=Fc(o),a=Fc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",e.glslVersion===wi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const S=x+g+o,M=x+_+a,R=Lc(s,s.VERTEX_SHADER,S),A=Lc(s,s.FRAGMENT_SHADER,M);s.attachShader(p,R),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(b){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(p).trim(),D=s.getShaderInfoLog(R).trim(),k=s.getShaderInfoLog(A).trim();let I=!0,L=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,R,A);else{const F=Nc(s,R,"vertex"),O=Nc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+F+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||k==="")&&(L=!1);L&&(b.diagnostics={runnable:I,programLog:U,vertexShader:{log:D,prefix:g},fragmentShader:{log:k,prefix:_}})}s.deleteShader(R),s.deleteShader(A),P=new fo(s,p),E=hg(s,p)}let P;this.getUniforms=function(){return P===void 0&&y(this),P};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(p,eg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=A,this}let Eg=0;class Tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ag(t),e.set(t,n)),n}}class Ag{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}}function yg(i,t,e,n,s,r,o){const a=new _u,l=new Tg,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,v,b,U,D){const k=U.fog,I=D.geometry,L=E.isMeshStandardMaterial?U.environment:null,F=(E.isMeshStandardMaterial?e:t).get(E.envMap||L),O=F&&F.mapping===Ao?F.image.height:null,X=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const tt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=tt!==void 0?tt.length:0;let ct=0;I.morphAttributes.position!==void 0&&(ct=1),I.morphAttributes.normal!==void 0&&(ct=2),I.morphAttributes.color!==void 0&&(ct=3);let Et,V,st,ot;if(X){const le=Gn[X];Et=le.vertexShader,V=le.fragmentShader}else Et=E.vertexShader,V=E.fragmentShader,l.update(E),st=l.getVertexShaderID(E),ot=l.getFragmentShaderID(E);const at=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),gt=D.isInstancedMesh===!0,vt=D.isBatchedMesh===!0,dt=!!E.map,xt=!!E.matcap,Tt=!!F,N=!!E.aoMap,Ut=!!E.lightMap,Ot=!!E.bumpMap,Ft=!!E.normalMap,J=!!E.displacementMap,ht=!!E.emissiveMap,Q=!!E.metalnessMap,w=!!E.roughnessMap,T=E.anisotropy>0,B=E.clearcoat>0,z=E.dispersion>0,Y=E.iridescence>0,K=E.sheen>0,yt=E.transmission>0,St=T&&!!E.anisotropyMap,ft=B&&!!E.clearcoatMap,Gt=B&&!!E.clearcoatNormalMap,pt=B&&!!E.clearcoatRoughnessMap,Dt=Y&&!!E.iridescenceMap,zt=Y&&!!E.iridescenceThicknessMap,Vt=K&&!!E.sheenColorMap,It=K&&!!E.sheenRoughnessMap,ne=!!E.specularMap,Zt=!!E.specularColorMap,ue=!!E.specularIntensityMap,H=yt&&!!E.transmissionMap,Rt=yt&&!!E.thicknessMap,et=!!E.gradientMap,lt=!!E.alphaMap,Pt=E.alphaTest>0,bt=!!E.alphaHash,$t=!!E.extensions;let fe=ri;E.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(fe=i.toneMapping);const Te={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:Et,fragmentShader:V,defines:E.defines,customVertexShaderID:st,customFragmentShaderID:ot,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:vt,batchingColor:vt&&D._colorsTexture!==null,instancing:gt,instancingColor:gt&&D.instanceColor!==null,instancingMorph:gt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ks,alphaToCoverage:!!E.alphaToCoverage,map:dt,matcap:xt,envMap:Tt,envMapMode:Tt&&F.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:Ut,bumpMap:Ot,normalMap:Ft,displacementMap:u&&J,emissiveMap:ht,normalMapObjectSpace:Ft&&E.normalMapType===xd,normalMapTangentSpace:Ft&&E.normalMapType===Sd,metalnessMap:Q,roughnessMap:w,anisotropy:T,anisotropyMap:St,clearcoat:B,clearcoatMap:ft,clearcoatNormalMap:Gt,clearcoatRoughnessMap:pt,dispersion:z,iridescence:Y,iridescenceMap:Dt,iridescenceThicknessMap:zt,sheen:K,sheenColorMap:Vt,sheenRoughnessMap:It,specularMap:ne,specularColorMap:Zt,specularIntensityMap:ue,transmission:yt,transmissionMap:H,thicknessMap:Rt,gradientMap:et,opaque:E.transparent===!1&&E.blending===Ri&&E.alphaToCoverage===!1,alphaMap:lt,alphaTest:Pt,alphaHash:bt,combine:E.combine,mapUv:dt&&p(E.map.channel),aoMapUv:N&&p(E.aoMap.channel),lightMapUv:Ut&&p(E.lightMap.channel),bumpMapUv:Ot&&p(E.bumpMap.channel),normalMapUv:Ft&&p(E.normalMap.channel),displacementMapUv:J&&p(E.displacementMap.channel),emissiveMapUv:ht&&p(E.emissiveMap.channel),metalnessMapUv:Q&&p(E.metalnessMap.channel),roughnessMapUv:w&&p(E.roughnessMap.channel),anisotropyMapUv:St&&p(E.anisotropyMap.channel),clearcoatMapUv:ft&&p(E.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&p(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&p(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&p(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&p(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&p(E.sheenColorMap.channel),sheenRoughnessMapUv:It&&p(E.sheenRoughnessMap.channel),specularMapUv:ne&&p(E.specularMap.channel),specularColorMapUv:Zt&&p(E.specularColorMap.channel),specularIntensityMapUv:ue&&p(E.specularIntensityMap.channel),transmissionMapUv:H&&p(E.transmissionMap.channel),thicknessMapUv:Rt&&p(E.thicknessMap.channel),alphaMapUv:lt&&p(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ft||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(dt||lt),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ct,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:dt&&E.map.isVideoTexture===!0&&pe.getTransfer(E.map.colorSpace)===Se,decodeVideoTextureEmissive:ht&&E.emissiveMap.isVideoTexture===!0&&pe.getTransfer(E.emissiveMap.colorSpace)===Se,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_n,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:$t&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&E.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function _(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const b in E.defines)v.push(b),v.push(E.defines[b]);return E.isRawShaderMaterial===!1&&(x(v,E),S(v,E),v.push(i.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function x(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function S(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const v=m[E.type];let b;if(v){const U=Gn[v];b=_r.clone(U.uniforms)}else b=E.uniforms;return b}function R(E,v){let b;for(let U=0,D=h.length;U<D;U++){const k=h[U];if(k.cacheKey===v){b=k,++b.usedTimes;break}}return b===void 0&&(b=new vg(i,v,E,r),h.push(b)),b}function A(E){if(--E.usedTimes===0){const v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function y(E){l.remove(E)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:R,releaseProgram:A,releaseShaderCache:y,programs:h,dispose:P}}function bg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,m,p,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:p,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=f,_.groupOrder=m,_.renderOrder=d.renderOrder,_.z=p,_.group=g),t++,_}function a(d,u,f,m,p,g){const _=o(d,u,f,m,p,g);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):e.push(_)}function l(d,u,f,m,p,g){const _=o(d,u,f,m,p,g);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):e.unshift(_)}function c(d,u){e.length>1&&e.sort(d||Rg),n.length>1&&n.sort(u||kc),s.length>1&&s.sort(u||kc)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function wg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Hc,i.set(n,[o])):s>=r.length?(o=new Hc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Wt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Pg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ig=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){const t=new Cg,e=Pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const s=new Z,r=new de,o=new de;function a(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,p=0,g=0,_=0,x=0,S=0,M=0,R=0,A=0,y=0;c.sort(Lg);for(let E=0,v=c.length;E<v;E++){const b=c[E],U=b.color,D=b.intensity,k=b.distance,I=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=U.r*D,d+=U.g*D,u+=U.b*D;else if(b.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(b.sh.coefficients[L],D);y++}else if(b.isDirectionalLight){const L=t.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const F=b.shadow,O=e.get(b);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=I,n.directionalShadowMatrix[f]=b.shadow.matrix,x++}n.directional[f]=L,f++}else if(b.isSpotLight){const L=t.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(U).multiplyScalar(D),L.distance=k,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,n.spot[p]=L;const F=b.shadow;if(b.map&&(n.spotLightMap[R]=b.map,R++,F.updateMatrices(b),b.castShadow&&A++),n.spotLightMatrix[p]=F.matrix,b.castShadow){const O=e.get(b);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[p]=O,n.spotShadowMap[p]=I,M++}p++}else if(b.isRectAreaLight){const L=t.get(b);L.color.copy(U).multiplyScalar(D),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),n.rectArea[g]=L,g++}else if(b.isPointLight){const L=t.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),L.distance=b.distance,L.decay=b.decay,b.castShadow){const F=b.shadow,O=e.get(b);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=b.shadow.matrix,S++}n.point[m]=L,m++}else if(b.isHemisphereLight){const L=t.get(b);L.skyColor.copy(b.color).multiplyScalar(D),L.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[_]=L,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==p||P.rectAreaLength!==g||P.hemiLength!==_||P.numDirectionalShadows!==x||P.numPointShadows!==S||P.numSpotShadows!==M||P.numSpotMaps!==R||P.numLightProbes!==y)&&(n.directional.length=f,n.spot.length=p,n.rectArea.length=g,n.point.length=m,n.hemi.length=_,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=y,P.directionalLength=f,P.pointLength=m,P.spotLength=p,P.rectAreaLength=g,P.hemiLength=_,P.numDirectionalShadows=x,P.numPointShadows=S,P.numSpotShadows=M,P.numSpotMaps=R,P.numLightProbes=y,n.version=Ig++)}function l(c,h){let d=0,u=0,f=0,m=0,p=0;const g=h.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){const S=c[_];if(S.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const M=n.hemi[p];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Gc(i){const t=new Dg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ng(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Gc(i),t.set(s,[a])):r>=o.length?(a=new Gc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`;function Fg(i,t,e){let n=new Au;const s=new re,r=new re,o=new Ie,a=new cf({depthPacking:_d}),l=new hf,c={},h=e.maxTextureSize,d={[Bn]:nn,[nn]:Bn,[_n]:_n},u=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Og,fragmentShader:Ug}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new je;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new _t(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let _=this.type;this.render=function(A,y,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),v=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),U=i.state;U.setBlending(si),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=_!==jn&&this.type===jn,k=_===jn&&this.type!==jn;for(let I=0,L=A.length;I<L;I++){const F=A[I],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const X=O.getFrameExtents();if(s.multiply(X),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||D===!0||k===!0){const it=this.type!==jn?{minFilter:Sn,magFilter:Sn}:{};O.map!==null&&O.map.dispose(),O.map=new Fn(s.x,s.y,it),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const tt=O.getViewportCount();for(let it=0;it<tt;it++){const ct=O.getViewport(it);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),U.viewport(o),O.updateMatrices(F,it),n=O.getFrustum(),M(y,P,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===jn&&x(O,P),O.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(E,v,b)};function x(A,y){const P=t.update(p);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,P,u,p,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,P,f,p,null)}function S(A,y,P,E){let v=null;const b=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)v=b;else if(v=P.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const U=v.uuid,D=y.uuid;let k=c[U];k===void 0&&(k={},c[U]=k);let I=k[D];I===void 0&&(I=v.clone(),k[D]=I,y.addEventListener("dispose",R)),v=I}if(v.visible=y.visible,v.wireframe=y.wireframe,E===jn?v.side=y.shadowSide!==null?y.shadowSide:y.side:v.side=y.shadowSide!==null?y.shadowSide:d[y.side],v.alphaMap=y.alphaMap,v.alphaTest=y.alphaTest,v.map=y.map,v.clipShadows=y.clipShadows,v.clippingPlanes=y.clippingPlanes,v.clipIntersection=y.clipIntersection,v.displacementMap=y.displacementMap,v.displacementScale=y.displacementScale,v.displacementBias=y.displacementBias,v.wireframeLinewidth=y.wireframeLinewidth,v.linewidth=y.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=i.properties.get(v);U.light=P}return v}function M(A,y,P,E,v){if(A.visible===!1)return;if(A.layers.test(y.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const D=t.update(A),k=A.material;if(Array.isArray(k)){const I=D.groups;for(let L=0,F=I.length;L<F;L++){const O=I[L],X=k[O.materialIndex];if(X&&X.visible){const tt=S(A,X,E,v);A.onBeforeShadow(i,A,y,P,D,tt,O),i.renderBufferDirect(P,null,D,tt,A,O),A.onAfterShadow(i,A,y,P,D,tt,O)}}}else if(k.visible){const I=S(A,k,E,v);A.onBeforeShadow(i,A,y,P,D,I,null),i.renderBufferDirect(P,null,D,I,A,null),A.onAfterShadow(i,A,y,P,D,I,null)}}const U=A.children;for(let D=0,k=U.length;D<k;D++)M(U[D],y,P,E,v)}function R(A){A.target.removeEventListener("dispose",R);for(const P in c){const E=c[P],v=A.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const Bg={[Pa]:Ia,[La]:Oa,[Da]:Ua,[Ns]:Na,[Ia]:Pa,[Oa]:La,[Ua]:Da,[Na]:Ns};function kg(i,t){function e(){let H=!1;const Rt=new Ie;let et=null;const lt=new Ie(0,0,0,0);return{setMask:function(Pt){et!==Pt&&!H&&(i.colorMask(Pt,Pt,Pt,Pt),et=Pt)},setLocked:function(Pt){H=Pt},setClear:function(Pt,bt,$t,fe,Te){Te===!0&&(Pt*=fe,bt*=fe,$t*=fe),Rt.set(Pt,bt,$t,fe),lt.equals(Rt)===!1&&(i.clearColor(Pt,bt,$t,fe),lt.copy(Rt))},reset:function(){H=!1,et=null,lt.set(-1,0,0,0)}}}function n(){let H=!1,Rt=!1,et=null,lt=null,Pt=null;return{setReversed:function(bt){if(Rt!==bt){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const fe=Pt;Pt=null,this.setClear(fe)}Rt=bt},getReversed:function(){return Rt},setTest:function(bt){bt?at(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(bt){et!==bt&&!H&&(i.depthMask(bt),et=bt)},setFunc:function(bt){if(Rt&&(bt=Bg[bt]),lt!==bt){switch(bt){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=bt}},setLocked:function(bt){H=bt},setClear:function(bt){Pt!==bt&&(Rt&&(bt=1-bt),i.clearDepth(bt),Pt=bt)},reset:function(){H=!1,et=null,lt=null,Pt=null,Rt=!1}}}function s(){let H=!1,Rt=null,et=null,lt=null,Pt=null,bt=null,$t=null,fe=null,Te=null;return{setTest:function(le){H||(le?at(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(le){Rt!==le&&!H&&(i.stencilMask(le),Rt=le)},setFunc:function(le,De,Ve){(et!==le||lt!==De||Pt!==Ve)&&(i.stencilFunc(le,De,Ve),et=le,lt=De,Pt=Ve)},setOp:function(le,De,Ve){(bt!==le||$t!==De||fe!==Ve)&&(i.stencilOp(le,De,Ve),bt=le,$t=De,fe=Ve)},setLocked:function(le){H=le},setClear:function(le){Te!==le&&(i.clearStencil(le),Te=le)},reset:function(){H=!1,Rt=null,et=null,lt=null,Pt=null,bt=null,$t=null,fe=null,Te=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,p=!1,g=null,_=null,x=null,S=null,M=null,R=null,A=null,y=new Wt(0,0,0),P=0,E=!1,v=null,b=null,U=null,D=null,k=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,F=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=F>=2);let X=null,tt={};const it=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Et=new Ie().fromArray(it),V=new Ie().fromArray(ct);function st(H,Rt,et,lt){const Pt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(H,bt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<et;$t++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Rt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return bt}const ot={};ot[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Ns),Ot(!1),Ft(zl),at(i.CULL_FACE),N(si);function at(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function ut(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function gt(H,Rt){return d[H]!==Rt?(i.bindFramebuffer(H,Rt),d[H]=Rt,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function vt(H,Rt){let et=f,lt=!1;if(H){et=u.get(Rt),et===void 0&&(et=[],u.set(Rt,et));const Pt=H.textures;if(et.length!==Pt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,$t=Pt.length;bt<$t;bt++)et[bt]=i.COLOR_ATTACHMENT0+bt;et.length=Pt.length,lt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,lt=!0);lt&&i.drawBuffers(et)}function dt(H){return m!==H?(i.useProgram(H),m=H,!0):!1}const xt={[zi]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};xt[td]=i.MIN,xt[Ra]=i.MAX;const Tt={[ed]:i.ZERO,[cr]:i.ONE,[nd]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function N(H,Rt,et,lt,Pt,bt,$t,fe,Te,le){if(H===si){p===!0&&(ut(i.BLEND),p=!1);return}if(p===!1&&(at(i.BLEND),p=!0),H!==Zh){if(H!==g||le!==E){if((_!==zi||M!==zi)&&(i.blendEquation(i.FUNC_ADD),_=zi,M=zi),le)switch(H){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mo:i.blendFunc(i.ONE,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,S=null,R=null,A=null,y.set(0,0,0),P=0,g=H,E=le}return}Pt=Pt||Rt,bt=bt||et,$t=$t||lt,(Rt!==_||Pt!==M)&&(i.blendEquationSeparate(xt[Rt],xt[Pt]),_=Rt,M=Pt),(et!==x||lt!==S||bt!==R||$t!==A)&&(i.blendFuncSeparate(Tt[et],Tt[lt],Tt[bt],Tt[$t]),x=et,S=lt,R=bt,A=$t),(fe.equals(y)===!1||Te!==P)&&(i.blendColor(fe.r,fe.g,fe.b,Te),y.copy(fe),P=Te),g=H,E=!1}function Ut(H,Rt){H.side===_n?ut(i.CULL_FACE):at(i.CULL_FACE);let et=H.side===nn;Rt&&(et=!et),Ot(et),H.blending===Ri&&H.transparent===!1?N(si):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const lt=H.stencilWrite;a.setTest(lt),lt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(H){v!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),v=H)}function Ft(H){H!==qu?(at(i.CULL_FACE),H!==b&&(H===zl?i.cullFace(i.BACK):H===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),b=H}function J(H){H!==U&&(L&&i.lineWidth(H),U=H)}function ht(H,Rt,et){H?(at(i.POLYGON_OFFSET_FILL),(D!==Rt||k!==et)&&(i.polygonOffset(Rt,et),D=Rt,k=et)):ut(i.POLYGON_OFFSET_FILL)}function Q(H){H?at(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function w(H){H===void 0&&(H=i.TEXTURE0+I-1),X!==H&&(i.activeTexture(H),X=H)}function T(H,Rt,et){et===void 0&&(X===null?et=i.TEXTURE0+I-1:et=X);let lt=tt[et];lt===void 0&&(lt={type:void 0,texture:void 0},tt[et]=lt),(lt.type!==H||lt.texture!==Rt)&&(X!==et&&(i.activeTexture(et),X=et),i.bindTexture(H,Rt||ot[H]),lt.type=H,lt.texture=Rt)}function B(){const H=tt[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function z(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Gt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(H){Et.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function It(H){V.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),V.copy(H))}function ne(H,Rt){let et=c.get(Rt);et===void 0&&(et=new WeakMap,c.set(Rt,et));let lt=et.get(H);lt===void 0&&(lt=i.getUniformBlockIndex(Rt,H.name),et.set(H,lt))}function Zt(H,Rt){const lt=c.get(Rt).get(H);l.get(Rt)!==lt&&(i.uniformBlockBinding(Rt,lt,H.__bindingPointIndex),l.set(Rt,lt))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,tt={},d={},u=new WeakMap,f=[],m=null,p=!1,g=null,_=null,x=null,S=null,M=null,R=null,A=null,y=new Wt(0,0,0),P=0,E=!1,v=null,b=null,U=null,D=null,k=null,Et.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:ut,bindFramebuffer:gt,drawBuffers:vt,useProgram:dt,setBlending:N,setMaterial:Ut,setFlipSided:Ot,setCullFace:Ft,setLineWidth:J,setPolygonOffset:ht,setScissorTest:Q,activeTexture:w,bindTexture:T,unbindTexture:B,compressedTexImage2D:z,compressedTexImage3D:Y,texImage2D:Dt,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:Gt,texStorage3D:pt,texSubImage2D:K,texSubImage3D:yt,compressedTexSubImage2D:St,compressedTexSubImage3D:ft,scissor:Vt,viewport:It,reset:ue}}function Hg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,T){return f?new OffscreenCanvas(w,T):So("canvas")}function p(w,T,B){let z=1;const Y=Q(w);if((Y.width>B||Y.height>B)&&(z=B/Math.max(Y.width,Y.height)),z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const K=Math.floor(z*Y.width),yt=Math.floor(z*Y.height);d===void 0&&(d=m(K,yt));const St=T?m(K,yt):d;return St.width=K,St.height=yt,St.getContext("2d").drawImage(w,0,0,K,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+K+"x"+yt+")."),St}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function g(w){return w.generateMipmaps}function _(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,T,B,z,Y=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K=T;if(T===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),T===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),T===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.RGBA){const yt=Y?go:pe.getTransfer(z);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=yt===Se?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(w,T){let B;return w?T===null||T===Zi||T===Fs?B=i.DEPTH24_STENCIL8:T===Wn?B=i.DEPTH32F_STENCIL8:T===gr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===Fs?B=i.DEPTH_COMPONENT24:T===Wn?B=i.DEPTH_COMPONENT32F:T===gr&&(B=i.DEPTH_COMPONENT16),B}function R(w,T){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Sn&&w.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function A(w){const T=w.target;T.removeEventListener("dispose",A),P(T),T.isVideoTexture&&h.delete(T)}function y(w){const T=w.target;T.removeEventListener("dispose",y),v(T)}function P(w){const T=n.get(w);if(T.__webglInit===void 0)return;const B=w.source,z=u.get(B);if(z){const Y=z[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&E(w),Object.keys(z).length===0&&u.delete(B)}n.remove(w)}function E(w){const T=n.get(w);i.deleteTexture(T.__webglTexture);const B=w.source,z=u.get(B);delete z[T.__cacheKey],o.memory.textures--}function v(w){const T=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(T.__webglFramebuffer[z]))for(let Y=0;Y<T.__webglFramebuffer[z].length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[z][Y]);else i.deleteFramebuffer(T.__webglFramebuffer[z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[z])}else{if(Array.isArray(T.__webglFramebuffer))for(let z=0;z<T.__webglFramebuffer.length;z++)i.deleteFramebuffer(T.__webglFramebuffer[z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let z=0;z<T.__webglColorRenderbuffer.length;z++)T.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const B=w.textures;for(let z=0,Y=B.length;z<Y;z++){const K=n.get(B[z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(B[z])}n.remove(w)}let b=0;function U(){b=0}function D(){const w=b;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),b+=1,w}function k(w){const T=[];return T.push(w.wrapS),T.push(w.wrapT),T.push(w.wrapR||0),T.push(w.magFilter),T.push(w.minFilter),T.push(w.anisotropy),T.push(w.internalFormat),T.push(w.format),T.push(w.type),T.push(w.generateMipmaps),T.push(w.premultiplyAlpha),T.push(w.flipY),T.push(w.unpackAlignment),T.push(w.colorSpace),T.join()}function I(w,T){const B=n.get(w);if(w.isVideoTexture&&J(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){const z=w.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(B,w,T);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+T)}function L(w,T){const B=n.get(w);if(w.version>0&&B.__version!==w.version){V(B,w,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+T)}function F(w,T){const B=n.get(w);if(w.version>0&&B.__version!==w.version){V(B,w,T);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+T)}function O(w,T){const B=n.get(w);if(w.version>0&&B.__version!==w.version){st(B,w,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+T)}const X={[ka]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},tt={[Sn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},it={[Md]:i.NEVER,[bd]:i.ALWAYS,[vd]:i.LESS,[fu]:i.LEQUAL,[Ed]:i.EQUAL,[yd]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function ct(w,T){if(T.type===Wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===No||T.magFilter===Tr||T.magFilter===Yi||T.minFilter===zn||T.minFilter===No||T.minFilter===Tr||T.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,X[T.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,X[T.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,X[T.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,tt[T.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,it[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Tr&&T.minFilter!==Yi||T.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Et(w,T){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",A));const z=T.source;let Y=u.get(z);Y===void 0&&(Y={},u.set(z,Y));const K=k(T);if(K!==w.__cacheKey){Y[K]===void 0&&(Y[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Y[K].usedTimes++;const yt=Y[w.__cacheKey];yt!==void 0&&(Y[w.__cacheKey].usedTimes--,yt.usedTimes===0&&E(T)),w.__cacheKey=K,w.__webglTexture=Y[K].texture}return B}function V(w,T,B){let z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(z=i.TEXTURE_3D);const Y=Et(w,T),K=T.source;e.bindTexture(z,w.__webglTexture,i.TEXTURE0+B);const yt=n.get(K);if(K.version!==yt.__version||Y===!0){e.activeTexture(i.TEXTURE0+B);const St=pe.getPrimaries(pe.workingColorSpace),ft=T.colorSpace===yi?null:pe.getPrimaries(T.colorSpace),Gt=T.colorSpace===yi||St===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let pt=p(T.image,!1,s.maxTextureSize);pt=ht(T,pt);const Dt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type);let Vt=S(T.internalFormat,Dt,zt,T.colorSpace,T.isVideoTexture);ct(z,T);let It;const ne=T.mipmaps,Zt=T.isVideoTexture!==!0,ue=yt.__version===void 0||Y===!0,H=K.dataReady,Rt=R(T,pt);if(T.isDepthTexture)Vt=M(T.format===Bs,T.type),ue&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Vt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,Dt,zt,null));else if(T.isDataTexture)if(ne.length>0){Zt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Vt,ne[0].width,ne[0].height);for(let et=0,lt=ne.length;et<lt;et++)It=ne[et],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,It.width,It.height,Dt,zt,It.data):e.texImage2D(i.TEXTURE_2D,et,Vt,It.width,It.height,0,Dt,zt,It.data);T.generateMipmaps=!1}else Zt?(ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Vt,pt.width,pt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Dt,zt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,Dt,zt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Zt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Vt,ne[0].width,ne[0].height,pt.depth);for(let et=0,lt=ne.length;et<lt;et++)if(It=ne[et],T.format!==On)if(Dt!==null)if(Zt){if(H)if(T.layerUpdates.size>0){const Pt=_c(It.width,It.height,T.format,T.type);for(const bt of T.layerUpdates){const $t=It.data.subarray(bt*Pt/It.data.BYTES_PER_ELEMENT,(bt+1)*Pt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,bt,It.width,It.height,1,Dt,$t)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,It.width,It.height,pt.depth,Dt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Vt,It.width,It.height,pt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,It.width,It.height,pt.depth,Dt,zt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Vt,It.width,It.height,pt.depth,0,Dt,zt,It.data)}else{Zt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Vt,ne[0].width,ne[0].height);for(let et=0,lt=ne.length;et<lt;et++)It=ne[et],T.format!==On?Dt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,It.width,It.height,Dt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Vt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,It.width,It.height,Dt,zt,It.data):e.texImage2D(i.TEXTURE_2D,et,Vt,It.width,It.height,0,Dt,zt,It.data)}else if(T.isDataArrayTexture)if(Zt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Vt,pt.width,pt.height,pt.depth),H)if(T.layerUpdates.size>0){const et=_c(pt.width,pt.height,T.format,T.type);for(const lt of T.layerUpdates){const Pt=pt.data.subarray(lt*et/pt.data.BYTES_PER_ELEMENT,(lt+1)*et/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,pt.width,pt.height,1,Dt,zt,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Dt,zt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,pt.width,pt.height,pt.depth,0,Dt,zt,pt.data);else if(T.isData3DTexture)Zt?(ue&&e.texStorage3D(i.TEXTURE_3D,Rt,Vt,pt.width,pt.height,pt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Dt,zt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,pt.width,pt.height,pt.depth,0,Dt,zt,pt.data);else if(T.isFramebufferTexture){if(ue)if(Zt)e.texStorage2D(i.TEXTURE_2D,Rt,Vt,pt.width,pt.height);else{let et=pt.width,lt=pt.height;for(let Pt=0;Pt<Rt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Vt,et,lt,0,Dt,zt,null),et>>=1,lt>>=1}}else if(ne.length>0){if(Zt&&ue){const et=Q(ne[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Vt,et.width,et.height)}for(let et=0,lt=ne.length;et<lt;et++)It=ne[et],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt,zt,It):e.texImage2D(i.TEXTURE_2D,et,Vt,Dt,zt,It);T.generateMipmaps=!1}else if(Zt){if(ue){const et=Q(pt);e.texStorage2D(i.TEXTURE_2D,Rt,Vt,et.width,et.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,zt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Dt,zt,pt);g(T)&&_(z),yt.__version=K.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function st(w,T,B){if(T.image.length!==6)return;const z=Et(w,T),Y=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);const K=n.get(Y);if(Y.version!==K.__version||z===!0){e.activeTexture(i.TEXTURE0+B);const yt=pe.getPrimaries(pe.workingColorSpace),St=T.colorSpace===yi?null:pe.getPrimaries(T.colorSpace),ft=T.colorSpace===yi||yt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Gt=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,Dt=[];for(let lt=0;lt<6;lt++)!Gt&&!pt?Dt[lt]=p(T.image[lt],!0,s.maxCubemapSize):Dt[lt]=pt?T.image[lt].image:T.image[lt],Dt[lt]=ht(T,Dt[lt]);const zt=Dt[0],Vt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),ne=S(T.internalFormat,Vt,It,T.colorSpace),Zt=T.isVideoTexture!==!0,ue=K.__version===void 0||z===!0,H=Y.dataReady;let Rt=R(T,zt);ct(i.TEXTURE_CUBE_MAP,T);let et;if(Gt){Zt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ne,zt.width,zt.height);for(let lt=0;lt<6;lt++){et=Dt[lt].mipmaps;for(let Pt=0;Pt<et.length;Pt++){const bt=et[Pt];T.format!==On?Vt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,0,0,bt.width,bt.height,Vt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,ne,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,0,0,bt.width,bt.height,Vt,It,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt,ne,bt.width,bt.height,0,Vt,It,bt.data)}}}else{if(et=T.mipmaps,Zt&&ue){et.length>0&&Rt++;const lt=Q(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ne,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(pt){Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Dt[lt].width,Dt[lt].height,Vt,It,Dt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ne,Dt[lt].width,Dt[lt].height,0,Vt,It,Dt[lt].data);for(let Pt=0;Pt<et.length;Pt++){const $t=et[Pt].image[lt].image;Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,0,0,$t.width,$t.height,Vt,It,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,ne,$t.width,$t.height,0,Vt,It,$t.data)}}else{Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Vt,It,Dt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ne,Vt,It,Dt[lt]);for(let Pt=0;Pt<et.length;Pt++){const bt=et[Pt];Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,0,0,Vt,It,bt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt+1,ne,Vt,It,bt.image[lt])}}}g(T)&&_(i.TEXTURE_CUBE_MAP),K.__version=Y.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function ot(w,T,B,z,Y,K){const yt=r.convert(B.format,B.colorSpace),St=r.convert(B.type),ft=S(B.internalFormat,yt,St,B.colorSpace),Gt=n.get(T),pt=n.get(B);if(pt.__renderTarget=T,!Gt.__hasExternalTextures){const Dt=Math.max(1,T.width>>K),zt=Math.max(1,T.height>>K);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,K,ft,Dt,zt,T.depth,0,yt,St,null):e.texImage2D(Y,K,ft,Dt,zt,0,yt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,Y,pt.__webglTexture,0,Ot(T)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,Y,pt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(w,T,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),T.depthBuffer){const z=T.depthTexture,Y=z&&z.isDepthTexture?z.type:null,K=M(T.stencilBuffer,Y),yt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=Ot(T);Ft(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,K,T.width,T.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,w)}else{const z=T.textures;for(let Y=0;Y<z.length;Y++){const K=z[Y],yt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),ft=S(K.internalFormat,yt,St,K.colorSpace),Gt=Ot(T);B&&Ft(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,ft,T.width,T.height):Ft(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=n.get(T.depthTexture);z.__renderTarget=T,(!z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),I(T.depthTexture,0);const Y=z.__webglTexture,K=Ot(T);if(T.depthTexture.format===Cs)Ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(T.depthTexture.format===Bs)Ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function gt(w){const T=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==w.depthTexture){const z=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),z){const Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,z.removeEventListener("dispose",Y)};z.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=z}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ut(T.__webglFramebuffer,w)}else if(B){T.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[z]),T.__webglDepthbuffer[z]===void 0)T.__webglDepthbuffer[z]=i.createRenderbuffer(),at(T.__webglDepthbuffer[z],w,!1);else{const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),at(T.__webglDepthbuffer,w,!1);else{const z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,Y)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(w,T,B){const z=n.get(w);T!==void 0&&ot(z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&gt(w)}function dt(w){const T=w.texture,B=n.get(w),z=n.get(T);w.addEventListener("dispose",y);const Y=w.textures,K=w.isWebGLCubeRenderTarget===!0,yt=Y.length>1;if(yt||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=T.version,o.memory.textures++),K){B.__webglFramebuffer=[];for(let St=0;St<6;St++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[St]=[];for(let ft=0;ft<T.mipmaps.length;ft++)B.__webglFramebuffer[St][ft]=i.createFramebuffer()}else B.__webglFramebuffer[St]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let St=0;St<T.mipmaps.length;St++)B.__webglFramebuffer[St]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(yt)for(let St=0,ft=Y.length;St<ft;St++){const Gt=n.get(Y[St]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Ft(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let St=0;St<Y.length;St++){const ft=Y[St];B.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[St]);const Gt=r.convert(ft.format,ft.colorSpace),pt=r.convert(ft.type),Dt=S(ft.internalFormat,Gt,pt,ft.colorSpace,w.isXRRenderTarget===!0),zt=Ot(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Dt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,B.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),at(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),ct(i.TEXTURE_CUBE_MAP,T);for(let St=0;St<6;St++)if(T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)ot(B.__webglFramebuffer[St][ft],w,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ft);else ot(B.__webglFramebuffer[St],w,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(T)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let St=0,ft=Y.length;St<ft;St++){const Gt=Y[St],pt=n.get(Gt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),ct(i.TEXTURE_2D,Gt),ot(B.__webglFramebuffer,w,Gt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g(Gt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(St=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,z.__webglTexture),ct(St,T),T.mipmaps&&T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)ot(B.__webglFramebuffer[ft],w,T,i.COLOR_ATTACHMENT0,St,ft);else ot(B.__webglFramebuffer,w,T,i.COLOR_ATTACHMENT0,St,0);g(T)&&_(St),e.unbindTexture()}w.depthBuffer&&gt(w)}function xt(w){const T=w.textures;for(let B=0,z=T.length;B<z;B++){const Y=T[B];if(g(Y)){const K=x(w),yt=n.get(Y).__webglTexture;e.bindTexture(K,yt),_(K),e.unbindTexture()}}}const Tt=[],N=[];function Ut(w){if(w.samples>0){if(Ft(w)===!1){const T=w.textures,B=w.width,z=w.height;let Y=i.COLOR_BUFFER_BIT;const K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(w),St=T.length>1;if(St)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Gt=n.get(T[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,B,z,0,0,B,z,Y,i.NEAREST),l===!0&&(Tt.length=0,N.length=0,Tt.push(i.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Tt.push(K),N.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Gt=n.get(T[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const T=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ot(w){return Math.min(s.maxSamples,w.samples)}function Ft(w){const T=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function J(w){const T=o.render.frame;h.get(w)!==T&&(h.set(w,T),w.update())}function ht(w,T){const B=w.colorSpace,z=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==ks&&B!==yi&&(pe.getTransfer(B)===Se?(z!==On||Y!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=O,this.rebindTextures=vt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Ft}function Gg(i,t){function e(n,s=yi){let r;const o=pe.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===lu)return i.RGB;if(n===On)return i.RGBA;if(n===cu)return i.LUMINANCE;if(n===hu)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===uu)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===ho)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===za||n===Wa||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===Ya||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===Ya)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===qa||n===$a||n===Ja||n===Qa||n===ja||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===hl||n===ul||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`;class Vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:zg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new Er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends zs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const p=new Vg,g=e.getContextAttributes();let _=null,x=null;const S=[],M=[],R=new re;let A=null;const y=new yn;y.viewport=new Ie;const P=new yn;P.viewport=new Ie;const E=[y,P],v=new uf;let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=S[V];return st===void 0&&(st=new na,S[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=S[V];return st===void 0&&(st=new na,S[V]=st),st.getGripSpace()},this.getHand=function(V){let st=S[V];return st===void 0&&(st=new na,S[V]=st),st.getHandSpace()};function D(V){const st=M.indexOf(V.inputSource);if(st===-1)return;const ot=S[st];ot!==void 0&&(ot.update(V.inputSource,V.frame,c||o),ot.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",I);for(let V=0;V<S.length;V++){const st=M[V];st!==null&&(M[V]=null,S[V].disconnect(st))}b=null,U=null,p.reset(),t.setRenderTarget(_),f=null,u=null,d=null,s=null,x=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,at=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?Bs:Cs,at=g.stencil?Fs:Zi);const gt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Fn(u.textureWidth,u.textureHeight,{format:On,type:ci,depthTexture:new yu(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Fn(f.framebufferWidth,f.framebufferHeight,{format:On,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(V){for(let st=0;st<V.removed.length;st++){const ot=V.removed[st],at=M.indexOf(ot);at>=0&&(M[at]=null,S[at].disconnect(ot))}for(let st=0;st<V.added.length;st++){const ot=V.added[st];let at=M.indexOf(ot);if(at===-1){for(let gt=0;gt<S.length;gt++)if(gt>=M.length){M.push(ot),at=gt;break}else if(M[gt]===null){M[gt]=ot,at=gt;break}if(at===-1)break}const ut=S[at];ut&&ut.connect(ot)}}const L=new Z,F=new Z;function O(V,st,ot){L.setFromMatrixPosition(st.matrixWorld),F.setFromMatrixPosition(ot.matrixWorld);const at=L.distanceTo(F),ut=st.projectionMatrix.elements,gt=ot.projectionMatrix.elements,vt=ut[14]/(ut[10]-1),dt=ut[14]/(ut[10]+1),xt=(ut[9]+1)/ut[5],Tt=(ut[9]-1)/ut[5],N=(ut[8]-1)/ut[0],Ut=(gt[8]+1)/gt[0],Ot=vt*N,Ft=vt*Ut,J=at/(-N+Ut),ht=J*-N;if(st.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ht),V.translateZ(J),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ut[10]===-1)V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Q=vt+J,w=dt+J,T=Ot-ht,B=Ft+(at-ht),z=xt*dt/w*Q,Y=Tt*dt/w*Q;V.projectionMatrix.makePerspective(T,B,z,Y,Q,w),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function X(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let st=V.near,ot=V.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(ot=p.depthFar)),v.near=P.near=y.near=st,v.far=P.far=y.far=ot,(b!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,U=v.far),y.layers.mask=V.layers.mask|2,P.layers.mask=V.layers.mask|4,v.layers.mask=y.layers.mask|P.layers.mask;const at=V.parent,ut=v.cameras;X(v,at);for(let gt=0;gt<ut.length;gt++)X(ut[gt],at);ut.length===2?O(v,y,P):v.projectionMatrix.copy(y.projectionMatrix),tt(V,v,at)};function tt(V,st,ot){ot===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(ot.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=fl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(v)};let it=null;function ct(V,st){if(h=st.getViewerPose(c||o),m=st,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let at=!1;ot.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let vt=0;vt<ot.length;vt++){const dt=ot[vt];let xt=null;if(f!==null)xt=f.getViewport(dt);else{const N=d.getViewSubImage(u,dt);xt=N.viewport,vt===0&&(t.setRenderTargetTextures(x,N.colorTexture,u.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(x))}let Tt=E[vt];Tt===void 0&&(Tt=new yn,Tt.layers.enable(vt),Tt.viewport=new Ie,E[vt]=Tt),Tt.matrix.fromArray(dt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(dt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(xt.x,xt.y,xt.width,xt.height),vt===0&&(v.matrix.copy(Tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(Tt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const vt=d.getDepthInformation(ot[0]);vt&&vt.isValid&&vt.texture&&p.init(t,vt,s.renderState)}}for(let ot=0;ot<S.length;ot++){const at=M[ot],ut=S[ot];at!==null&&ut!==void 0&&ut.update(at,st,c||o)}it&&it(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const Et=new bu;Et.setAnimationLoop(ct),this.setAnimationLoop=function(V){it=V},this.dispose=function(){}}}const Ui=new Xn,Yg=new de;function Kg(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,vu(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,x,S,M){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(g,_):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,M)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),p(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?l(g,_,x,S):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===nn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===nn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);const x=t.get(_),S=x.envMap,M=x.envMapRotation;S&&(g.envMap.value=S,Ui.copy(M),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),g.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(Ui)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,x,S){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*x,g.scale.value=S*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,x){g.ior.value=_.ior,_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===nn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function p(g,_){const x=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const M=S.program;n.uniformBlockBinding(x,M)}function c(x,S){let M=s[x.id];M===void 0&&(m(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));const R=S.program;n.updateUBOMapping(x,R);const A=t.render.frame;r[x.id]!==A&&(u(x),r[x.id]=A)}function h(x){const S=d();x.__bindingPointIndex=S;const M=i.createBuffer(),R=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const S=s[x.id],M=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,y=M.length;A<y;A++){const P=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,v=P.length;E<v;E++){const b=P[E];if(f(b,A,E,R)===!0){const U=b.__offset,D=Array.isArray(b.value)?b.value:[b.value];let k=0;for(let I=0;I<D.length;I++){const L=D[I],F=p(L);typeof L=="number"||typeof L=="boolean"?(b.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,U+k,b.__data)):L.isMatrix3?(b.__data[0]=L.elements[0],b.__data[1]=L.elements[1],b.__data[2]=L.elements[2],b.__data[3]=0,b.__data[4]=L.elements[3],b.__data[5]=L.elements[4],b.__data[6]=L.elements[5],b.__data[7]=0,b.__data[8]=L.elements[6],b.__data[9]=L.elements[7],b.__data[10]=L.elements[8],b.__data[11]=0):(L.toArray(b.__data,k),k+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,S,M,R){const A=x.value,y=S+"_"+M;if(R[y]===void 0)return typeof A=="number"||typeof A=="boolean"?R[y]=A:R[y]=A.clone(),!0;{const P=R[y];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[y]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(x){const S=x.uniforms;let M=0;const R=16;for(let y=0,P=S.length;y<P;y++){const E=Array.isArray(S[y])?S[y]:[S[y]];for(let v=0,b=E.length;v<b;v++){const U=E[v],D=Array.isArray(U.value)?U.value:[U.value];for(let k=0,I=D.length;k<I;k++){const L=D[k],F=p(L),O=M%R,X=O%F.boundary,tt=O+X;M+=X,tt!==0&&R-tt<F.storage&&(M+=R-tt),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=F.storage}}}const A=M%R;return A>0&&(M+=R-A),x.__size=M,x.__cache={},this}function p(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function g(x){const S=x.target;S.removeEventListener("dispose",g);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:_}}class qg{constructor(t={}){const{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),p=new Int32Array(4);let g=null,_=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=ri,this.toneMappingExposure=1;const M=this;let R=!1,A=0,y=0,P=null,E=-1,v=null;const b=new Ie,U=new Ie;let D=null;const k=new Wt(0);let I=0,L=e.width,F=e.height,O=1,X=null,tt=null;const it=new Ie(0,0,L,F),ct=new Ie(0,0,L,F);let Et=!1;const V=new Au;let st=!1,ot=!1;this.transmissionResolutionScale=1;const at=new de,ut=new de,gt=new Z,vt=new Ie,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Tt(){return P===null?O:1}let N=n;function Ut(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){const G="webgl2";if(N=Ut(G,C),N===null)throw Ut(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ot,Ft,J,ht,Q,w,T,B,z,Y,K,yt,St,ft,Gt,pt,Dt,zt,Vt,It,ne,Zt,ue,H;function Rt(){Ot=new rm(N),Ot.init(),Zt=new Gg(N,Ot),Ft=new Qp(N,Ot,t,Zt),J=new kg(N,Ot),Ft.reverseDepthBuffer&&u&&J.buffers.depth.setReversed(!0),ht=new lm(N),Q=new bg,w=new Hg(N,Ot,J,Q,Ft,Zt,ht),T=new tm(M),B=new sm(M),z=new pf(N),ue=new $p(N,z),Y=new om(N,z,ht,ue),K=new hm(N,Y,z,ht),Vt=new cm(N,Ft,w),pt=new jp(Q),yt=new yg(M,T,B,Ot,Ft,ue,pt),St=new Kg(M,Q),ft=new wg,Gt=new Ng(Ot),zt=new qp(M,T,B,J,K,f,l),Dt=new Fg(M,K,Ft),H=new Zg(N,ht,Ft,J),It=new Jp(N,Ot,ht),ne=new am(N,Ot,ht),ht.programs=yt.programs,M.capabilities=Ft,M.extensions=Ot,M.properties=Q,M.renderLists=ft,M.shadowMap=Dt,M.state=J,M.info=ht}Rt();const et=new Xg(M,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=Ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(L,F,!1))},this.getSize=function(C){return C.set(L,F)},this.setSize=function(C,G,$=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,F=G,e.width=Math.floor(C*O),e.height=Math.floor(G*O),$===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(L*O,F*O).floor()},this.setDrawingBufferSize=function(C,G,$){L=C,F=G,O=$,e.width=Math.floor(C*$),e.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(it)},this.setViewport=function(C,G,$,j){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,G,$,j),J.viewport(b.copy(it).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(ct)},this.setScissor=function(C,G,$,j){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,G,$,j),J.scissor(U.copy(ct).multiplyScalar(O).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(C){J.setScissorTest(Et=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,$=!0){let j=0;if(C){let W=!1;if(P!==null){const mt=P.texture.format;W=mt===Pl||mt===Cl||mt===wl}if(W){const mt=P.texture.type,wt=mt===ci||mt===Zi||mt===gr||mt===Fs||mt===yl||mt===bl,Lt=zt.getClearColor(),Nt=zt.getClearAlpha(),Xt=Lt.r,qt=Lt.g,Bt=Lt.b;wt?(m[0]=Xt,m[1]=qt,m[2]=Bt,m[3]=Nt,N.clearBufferuiv(N.COLOR,0,m)):(p[0]=Xt,p[1]=qt,p[2]=Bt,p[3]=Nt,N.clearBufferiv(N.COLOR,0,p))}else j|=N.COLOR_BUFFER_BIT}G&&(j|=N.DEPTH_BUFFER_BIT),$&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),zt.dispose(),ft.dispose(),Gt.dispose(),Q.dispose(),T.dispose(),B.dispose(),K.dispose(),ue.dispose(),H.dispose(),yt.dispose(),et.dispose(),et.removeEventListener("sessionstart",di),et.removeEventListener("sessionend",Qi),Rn.stop()};function lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const C=ht.autoReset,G=Dt.enabled,$=Dt.autoUpdate,j=Dt.needsUpdate,W=Dt.type;Rt(),ht.autoReset=C,Dt.enabled=G,Dt.autoUpdate=$,Dt.needsUpdate=j,Dt.type=W}function bt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const G=C.target;G.removeEventListener("dispose",$t),fe(G)}function fe(C){Te(C),Q.remove(C)}function Te(C){const G=Q.get(C).programs;G!==void 0&&(G.forEach(function($){yt.releaseProgram($)}),C.isShaderMaterial&&yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,$,j,W,mt){G===null&&(G=dt);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Lt=kn(C,G,$,j,W);J.setMaterial(j,wt);let Nt=$.index,Xt=1;if(j.wireframe===!0){if(Nt=Y.getWireframeAttribute($),Nt===void 0)return;Xt=2}const qt=$.drawRange,Bt=$.attributes.position;let te=qt.start*Xt,me=(qt.start+qt.count)*Xt;mt!==null&&(te=Math.max(te,mt.start*Xt),me=Math.min(me,(mt.start+mt.count)*Xt)),Nt!==null?(te=Math.max(te,0),me=Math.min(me,Nt.count)):Bt!=null&&(te=Math.max(te,0),me=Math.min(me,Bt.count));const Re=me-te;if(Re<0||Re===1/0)return;ue.setup(W,j,Lt,$,Nt);let ve,ce=It;if(Nt!==null&&(ve=z.get(Nt),ce=ne,ce.setIndex(ve)),W.isMesh)j.wireframe===!0?(J.setLineWidth(j.wireframeLinewidth*Tt()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(W.isLine){let kt=j.linewidth;kt===void 0&&(kt=1),J.setLineWidth(kt*Tt()),W.isLineSegments?ce.setMode(N.LINES):W.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else W.isPoints?ce.setMode(N.POINTS):W.isSprite&&ce.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const kt=W._multiDrawStarts,Ne=W._multiDrawCounts,ge=W._multiDrawCount,rn=Nt?z.get(Nt).bytesPerElement:1,Yn=Q.get(j).currentProgram.getUniforms();for(let Fe=0;Fe<ge;Fe++)Yn.setValue(N,"_gl_DrawID",Fe),ce.render(kt[Fe]/rn,Ne[Fe])}else if(W.isInstancedMesh)ce.renderInstances(te,Re,W.count);else if($.isInstancedBufferGeometry){const kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ne=Math.min($.instanceCount,kt);ce.renderInstances(te,Re,Ne)}else ce.render(te,Re)};function le(C,G,$){C.transparent===!0&&C.side===_n&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,pi(C,G,$),C.side=Bn,C.needsUpdate=!0,pi(C,G,$),C.side=_n):pi(C,G,$)}this.compile=function(C,G,$=null){$===null&&($=C),_=Gt.get($),_.init(G),S.push(_),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights();const j=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){const Lt=mt[wt];le(Lt,$,W),j.add(Lt)}else le(mt,$,W),j.add(mt)}),_=S.pop(),j},this.compileAsync=function(C,G,$=null){const j=this.compile(C,G,$);return new Promise(W=>{function mt(){if(j.forEach(function(wt){Q.get(wt).currentProgram.isReady()&&j.delete(wt)}),j.size===0){W(C);return}setTimeout(mt,10)}Ot.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let De=null;function Ve(C){De&&De(C)}function di(){Rn.stop()}function Qi(){Rn.start()}const Rn=new bu;Rn.setAnimationLoop(Ve),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(C){De=C,et.setAnimationLoop(C),C===null?Rn.stop():Rn.start()},et.addEventListener("sessionstart",di),et.addEventListener("sessionend",Qi),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(G),G=et.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,G,P),_=Gt.get(C,S.length),_.init(G),S.push(_),ut.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V.setFromProjectionMatrix(ut),ot=this.localClippingEnabled,st=pt.init(this.clippingPlanes,ot),g=ft.get(C,x.length),g.init(),x.push(g),et.enabled===!0&&et.isPresenting===!0){const mt=M.xr.getDepthSensingMesh();mt!==null&&Pi(mt,G,-1/0,M.sortObjects)}Pi(C,G,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(X,tt),xt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,xt&&zt.addToRenderList(g,C),this.info.render.frame++,st===!0&&pt.beginShadows();const $=_.state.shadowsArray;Dt.render($,C,G),st===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,W=g.transmissive;if(_.setupLights(),G.isArrayCamera){const mt=G.cameras;if(W.length>0)for(let wt=0,Lt=mt.length;wt<Lt;wt++){const Nt=mt[wt];ts(j,W,C,Nt)}xt&&zt.render(C);for(let wt=0,Lt=mt.length;wt<Lt;wt++){const Nt=mt[wt];ji(g,C,Nt,Nt.viewport)}}else W.length>0&&ts(j,W,C,G),xt&&zt.render(C),ji(g,C,G);P!==null&&y===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(M,C,G),ue.resetDefaultState(),E=-1,v=null,S.pop(),S.length>0?(_=S[S.length-1],st===!0&&pt.setGlobalState(M.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Pi(C,G,$,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||V.intersectsSprite(C)){j&&vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const wt=K.update(C),Lt=C.material;Lt.visible&&g.push(C,wt,Lt,$,vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||V.intersectsObject(C))){const wt=K.update(C),Lt=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),vt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),vt.copy(wt.boundingSphere.center)),vt.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Lt)){const Nt=wt.groups;for(let Xt=0,qt=Nt.length;Xt<qt;Xt++){const Bt=Nt[Xt],te=Lt[Bt.materialIndex];te&&te.visible&&g.push(C,wt,te,$,vt.z,Bt)}}else Lt.visible&&g.push(C,wt,Lt,$,vt.z,null)}}const mt=C.children;for(let wt=0,Lt=mt.length;wt<Lt;wt++)Pi(mt[wt],G,$,j)}function ji(C,G,$,j){const W=C.opaque,mt=C.transmissive,wt=C.transparent;_.setupLightsView($),st===!0&&pt.setGlobalState(M.clippingPlanes,$),j&&J.viewport(b.copy(j)),W.length>0&&fi(W,G,$),mt.length>0&&fi(mt,G,$),wt.length>0&&fi(wt,G,$),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function ts(C,G,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[j.id]===void 0&&(_.state.transmissionRenderTarget[j.id]=new Fn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?oi:ci,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const mt=_.state.transmissionRenderTarget[j.id],wt=j.viewport||b;mt.setSize(wt.z*M.transmissionResolutionScale,wt.w*M.transmissionResolutionScale);const Lt=M.getRenderTarget();M.setRenderTarget(mt),M.getClearColor(k),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),xt&&zt.render($);const Nt=M.toneMapping;M.toneMapping=ri;const Xt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),_.setupLightsView(j),st===!0&&pt.setGlobalState(M.clippingPlanes,j),fi(C,$,j),w.updateMultisampleRenderTarget(mt),w.updateRenderTargetMipmap(mt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Bt=0,te=G.length;Bt<te;Bt++){const me=G[Bt],Re=me.object,ve=me.geometry,ce=me.material,kt=me.group;if(ce.side===_n&&Re.layers.test(j.layers)){const Ne=ce.side;ce.side=nn,ce.needsUpdate=!0,es(Re,$,j,ve,ce,kt),ce.side=Ne,ce.needsUpdate=!0,qt=!0}}qt===!0&&(w.updateMultisampleRenderTarget(mt),w.updateRenderTargetMipmap(mt))}M.setRenderTarget(Lt),M.setClearColor(k,I),Xt!==void 0&&(j.viewport=Xt),M.toneMapping=Nt}function fi(C,G,$){const j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,mt=C.length;W<mt;W++){const wt=C[W],Lt=wt.object,Nt=wt.geometry,Xt=j===null?wt.material:j,qt=wt.group;Lt.layers.test($.layers)&&es(Lt,G,$,Nt,Xt,qt)}}function es(C,G,$,j,W,mt){C.onBeforeRender(M,G,$,j,W,mt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(M,G,$,j,C,mt),W.transparent===!0&&W.side===_n&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,M.renderBufferDirect($,G,j,W,C,mt),W.side=Bn,W.needsUpdate=!0,M.renderBufferDirect($,G,j,W,C,mt),W.side=_n):M.renderBufferDirect($,G,j,W,C,mt),C.onAfterRender(M,G,$,j,W,mt)}function pi(C,G,$){G.isScene!==!0&&(G=dt);const j=Q.get(C),W=_.state.lights,mt=_.state.shadowsArray,wt=W.state.version,Lt=yt.getParameters(C,W.state,mt,G,$),Nt=yt.getProgramCacheKey(Lt);let Xt=j.programs;j.environment=C.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(C.isMeshStandardMaterial?B:T).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",$t),Xt=new Map,j.programs=Xt);let qt=Xt.get(Nt);if(qt!==void 0){if(j.currentProgram===qt&&j.lightsStateVersion===wt)return gi(C,Lt),qt}else Lt.uniforms=yt.getUniforms(C),C.onBeforeCompile(Lt,M),qt=yt.acquireProgram(Lt,Nt),Xt.set(Nt,qt),j.uniforms=Lt.uniforms;const Bt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=pt.uniform),gi(C,Lt),j.needsLights=Po(C),j.lightsStateVersion=wt,j.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=qt,j.uniformsList=null,qt}function mi(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=fo.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function gi(C,G){const $=Q.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function kn(C,G,$,j,W){G.isScene!==!0&&(G=dt),w.resetTextureUnits();const mt=G.fog,wt=j.isMeshStandardMaterial?G.environment:null,Lt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ks,Nt=(j.isMeshStandardMaterial?B:T).get(j.envMap||wt),Xt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Bt=!!$.morphAttributes.position,te=!!$.morphAttributes.normal,me=!!$.morphAttributes.color;let Re=ri;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Re=M.toneMapping);const ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ce=ve!==void 0?ve.length:0,kt=Q.get(j),Ne=_.state.lights;if(st===!0&&(ot===!0||C!==v)){const Xe=C===v&&j.id===E;pt.setState(j,C,Xe)}let ge=!1;j.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ne.state.version||kt.outputColorSpace!==Lt||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==Nt||j.fog===!0&&kt.fog!==mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==pt.numPlanes||kt.numIntersection!==pt.numIntersection)||kt.vertexAlphas!==Xt||kt.vertexTangents!==qt||kt.morphTargets!==Bt||kt.morphNormals!==te||kt.morphColors!==me||kt.toneMapping!==Re||kt.morphTargetsCount!==ce)&&(ge=!0):(ge=!0,kt.__version=j.version);let rn=kt.currentProgram;ge===!0&&(rn=pi(j,G,W));let Yn=!1,Fe=!1,ns=!1;const xe=rn.getUniforms(),on=kt.uniforms;if(J.useProgram(rn.program)&&(Yn=!0,Fe=!0,ns=!0),j.id!==E&&(E=j.id,Fe=!0),Yn||v!==C){J.buffers.depth.getReversed()?(at.copy(C.projectionMatrix),Pd(at),Id(at),xe.setValue(N,"projectionMatrix",at)):xe.setValue(N,"projectionMatrix",C.projectionMatrix),xe.setValue(N,"viewMatrix",C.matrixWorldInverse);const qe=xe.map.cameraPosition;qe!==void 0&&qe.setValue(N,gt.setFromMatrixPosition(C.matrixWorld)),Ft.logarithmicDepthBuffer&&xe.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&xe.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Fe=!0,ns=!0)}if(W.isSkinnedMesh){xe.setOptional(N,W,"bindMatrix"),xe.setOptional(N,W,"bindMatrixInverse");const Xe=W.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),xe.setValue(N,"boneTexture",Xe.boneTexture,w))}W.isBatchedMesh&&(xe.setOptional(N,W,"batchingTexture"),xe.setValue(N,"batchingTexture",W._matricesTexture,w),xe.setOptional(N,W,"batchingIdTexture"),xe.setValue(N,"batchingIdTexture",W._indirectTexture,w),xe.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&xe.setValue(N,"batchingColorTexture",W._colorsTexture,w));const an=$.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Vt.update(W,$,rn),(Fe||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,xe.setValue(N,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(on.envMap.value=Nt,on.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),Fe&&(xe.setValue(N,"toneMappingExposure",M.toneMappingExposure),kt.needsLights&&Co(on,ns),mt&&j.fog===!0&&St.refreshFogUniforms(on,mt),St.refreshMaterialUniforms(on,j,O,F,_.state.transmissionRenderTarget[C.id]),fo.upload(N,mi(kt),on,w)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(fo.upload(N,mi(kt),on,w),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&xe.setValue(N,"center",W.center),xe.setValue(N,"modelViewMatrix",W.modelViewMatrix),xe.setValue(N,"normalMatrix",W.normalMatrix),xe.setValue(N,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Xe=j.uniformsGroups;for(let qe=0,is=Xe.length;qe<is;qe++){const Hn=Xe[qe];H.update(Hn,rn),H.bind(Hn,rn)}}return rn}function Co(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Po(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,G,$){Q.get(C.texture).__webglTexture=G,Q.get(C.depthTexture).__webglTexture=$;const j=Q.get(C);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const $=Q.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const Io=N.createFramebuffer();this.setRenderTarget=function(C,G=0,$=0){P=C,A=G,y=$;let j=!0,W=null,mt=!1,wt=!1;if(C){const Nt=Q.get(C);if(Nt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Nt.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(Nt.__hasExternalTextures)w.rebindTextures(C,Q.get(C.texture).__webglTexture,Q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Nt.__boundDepthTexture!==Bt){if(Bt!==null&&Q.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(wt=!0);const qt=Q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?W=qt[G][$]:W=qt[G],mt=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?W=Q.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[$]:W=qt,b.copy(C.viewport),U.copy(C.scissor),D=C.scissorTest}else b.copy(it).multiplyScalar(O).floor(),U.copy(ct).multiplyScalar(O).floor(),D=Et;if($!==0&&(W=Io),J.bindFramebuffer(N.FRAMEBUFFER,W)&&j&&J.drawBuffers(C,W),J.viewport(b),J.scissor(U),J.setScissorTest(D),mt){const Nt=Q.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Nt.__webglTexture,$)}else if(wt){const Nt=Q.get(C.texture),Xt=G;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.__webglTexture,$,Xt)}else if(C!==null&&$!==0){const Nt=Q.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(C,G,$,j,W,mt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){J.bindFramebuffer(N.FRAMEBUFFER,Lt);try{const Nt=C.texture,Xt=Nt.format,qt=Nt.type;if(!Ft.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&$>=0&&$<=C.height-W&&N.readPixels(G,$,j,W,Zt.convert(Xt),Zt.convert(qt),mt)}finally{const Nt=P!==null?Q.get(P).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,j,W,mt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){const Nt=C.texture,Xt=Nt.format,qt=Nt.type;if(!Ft.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-j&&$>=0&&$<=C.height-W){J.bindFramebuffer(N.FRAMEBUFFER,Lt);const Bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(G,$,j,W,Zt.convert(Xt),Zt.convert(qt),0);const te=P!==null?Q.get(P).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,te);const me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Cd(N,me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.deleteBuffer(Bt),N.deleteSync(me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,$=0){C.isTexture!==!0&&(ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const j=Math.pow(2,-$),W=Math.floor(C.image.width*j),mt=Math.floor(C.image.height*j),wt=G!==null?G.x:0,Lt=G!==null?G.y:0;w.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,wt,Lt,W,mt),J.unbindTexture()};const Lo=N.createFramebuffer(),Do=N.createFramebuffer();this.copyTextureToTexture=function(C,G,$=null,j=null,W=0,mt=null){C.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1],G=arguments[2],mt=arguments[3]||0,$=null),mt===null&&(W!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=W,W=0):mt=0);let wt,Lt,Nt,Xt,qt,Bt,te,me,Re;const ve=C.isCompressedTexture?C.mipmaps[mt]:C.image;if($!==null)wt=$.max.x-$.min.x,Lt=$.max.y-$.min.y,Nt=$.isBox3?$.max.z-$.min.z:1,Xt=$.min.x,qt=$.min.y,Bt=$.isBox3?$.min.z:0;else{const an=Math.pow(2,-W);wt=Math.floor(ve.width*an),Lt=Math.floor(ve.height*an),C.isDataArrayTexture?Nt=ve.depth:C.isData3DTexture?Nt=Math.floor(ve.depth*an):Nt=1,Xt=0,qt=0,Bt=0}j!==null?(te=j.x,me=j.y,Re=j.z):(te=0,me=0,Re=0);const ce=Zt.convert(G.format),kt=Zt.convert(G.type);let Ne;G.isData3DTexture?(w.setTexture3D(G,0),Ne=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(w.setTexture2DArray(G,0),Ne=N.TEXTURE_2D_ARRAY):(w.setTexture2D(G,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const ge=N.getParameter(N.UNPACK_ROW_LENGTH),rn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Yn=N.getParameter(N.UNPACK_SKIP_PIXELS),Fe=N.getParameter(N.UNPACK_SKIP_ROWS),ns=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt);const xe=C.isDataArrayTexture||C.isData3DTexture,on=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){const an=Q.get(C),Xe=Q.get(G),qe=Q.get(an.__renderTarget),is=Q.get(Xe.__renderTarget);J.bindFramebuffer(N.READ_FRAMEBUFFER,qe.__webglFramebuffer),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let Hn=0;Hn<Nt;Hn++)xe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Q.get(C).__webglTexture,W,Bt+Hn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Q.get(G).__webglTexture,mt,Re+Hn)),N.blitFramebuffer(Xt,qt,wt,Lt,te,me,wt,Lt,N.DEPTH_BUFFER_BIT,N.NEAREST);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||Q.has(C)){const an=Q.get(C),Xe=Q.get(G);J.bindFramebuffer(N.READ_FRAMEBUFFER,Lo),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,Do);for(let qe=0;qe<Nt;qe++)xe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,W,Bt+qe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,W),on?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.__webglTexture,mt,Re+qe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xe.__webglTexture,mt),W!==0?N.blitFramebuffer(Xt,qt,wt,Lt,te,me,wt,Lt,N.COLOR_BUFFER_BIT,N.NEAREST):on?N.copyTexSubImage3D(Ne,mt,te,me,Re+qe,Xt,qt,wt,Lt):N.copyTexSubImage2D(Ne,mt,te,me,Xt,qt,wt,Lt);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else on?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Ne,mt,te,me,Re,wt,Lt,Nt,ce,kt,ve.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,mt,te,me,Re,wt,Lt,Nt,ce,ve.data):N.texSubImage3D(Ne,mt,te,me,Re,wt,Lt,Nt,ce,kt,ve):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,te,me,wt,Lt,ce,kt,ve.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,te,me,ve.width,ve.height,ce,ve.data):N.texSubImage2D(N.TEXTURE_2D,mt,te,me,wt,Lt,ce,kt,ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,ge),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,rn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Yn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ns),mt===0&&G.generateMipmaps&&N.generateMipmap(Ne),J.unbindTexture()},this.copyTextureToTexture3D=function(C,G,$=null,j=null,W=0){return C.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0),ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,$,j,W)},this.initRenderTarget=function(C){Q.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){A=0,y=0,P=null,J.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const li={MAX_DPR:1.5,MAX_DT:.05,MAX_BLOOD_PARTICLES:1200,MAX_DEBRIS_PIECES:160,MAX_UI_STROKES:4096},Kt={LANE_WIDTH:3.4,CURB_X:8.3,SIDEWALK_OUTER_X:11.6,LANE_CENTERS:[-5.1,-1.7,1.7,5.1],START_LANE_X:5.1,SEGMENT_LENGTH:12},Yt={NARROW_1X1:{id:"NARROW_1X1",curbX:4.2,sidewalkOuterX:7.4,buildingX:8,asphaltHalfWidth:3.4,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:null,rightParkingX:null,roadClass:1,hasDashedLaneDividers:!1},WIDE_PARKING:{id:"WIDE_PARKING",curbX:6,sidewalkOuterX:9.4,buildingX:10,asphaltHalfWidth:6,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:-4.82,rightParkingX:4.82,roadClass:2,hasDashedLaneDividers:!1},WIDE_2X2:{id:"WIDE_2X2",curbX:8.3,sidewalkOuterX:11.6,buildingX:12.2,asphaltHalfWidth:6.8,oncomingLaneXs:[-5.1,-1.7],forwardLaneXs:[1.7,5.1],leftParkingX:null,rightParkingX:null,roadClass:2,hasDashedLaneDividers:!0}},Ht={PLAYER_HALF_WIDTH:.86,PLAYER_HALF_LENGTH:1.92,MAX_SPEED_MS:140/3.6,NPC_MAX_SPEED_MS:50/3.6,BRAKE_DECEL_MS2:20.5,BICYCLE:{MASS_KG:1085,LF_M:1.03,LR_M:1.42,IZ_KGM2:1580,CG_HEIGHT_M:.54,MU_FRONT:1.02,MU_REAR:1.09,PACEJKA_B_FRONT:10.2,PACEJKA_B_REAR:15.8,PACEJKA_C:1.32,WHEEL_RADIUS_M:.305,MAX_YAW_RAD:.42,DRIFT_MAX_YAW_RAD:.84,AUTO_STRAIGHT_KD:.55},GEARS:[{maxKmh:28,accelMs2:3.9},{maxKmh:56,accelMs2:3.1},{maxKmh:86,accelMs2:2.45},{maxKmh:114,accelMs2:1.9},{maxKmh:140,accelMs2:1.55}],SHIFT_PAUSE_SEC:.46},Un={FOG_DENSITY_BASE:.0085,FOG_DENSITY_KICK_DROP:.0024,WIREFRAME_THICKNESS:1.35,TECHNO_BPM:142},ei={SEGMENTS:7,INITIAL:3/7,DRAIN_PER_SEC:1/7,GAIN_PER_POINT:1/7,CRITICAL_THRESHOLD:1/7,LOW_THRESHOLD:2/7,MED_THRESHOLD:4/7},q={WHITE:15923199,HEADLIGHT:16774064,METAL_POLE:9348286,SIGNAL_RED:16720448,SIGNAL_RED_CRUISE:12064816,SIGNAL_RED_DIM:3869716,SIGNAL_RED_GLOW_FILL:11012640,REFLECTOR_RED:8722474,SIGNAL_AMBER:16763938,SIGNAL_AMBER_DIM:3812874,SIGNAL_AMBER_GLOW_FILL:9400330,SIGNAL_GREEN:2293606,SIGNAL_GREEN_DIM:669720,SIGNAL_GREEN_GLOW_FILL:753714,SWIFT_GREEN:2293606,SWIFT_GRILLE:1920308,SWIFT_GLASS:5822719,SWIFT_L_BLUE:2002175,SWIFT_WHITE:15923199,SWIFT_WHEEL:15003644,SWIFT_HEADLIGHT:16774064,SWIFT_PLATE:12767456,NPC_GLASS:4754088,NPC_PLATE_WHITE:9083568,NPC_PLATE_BLUE:2910392,TRAIN_BODY_BLUE:2652392,TRAIN_YELLOW:16763938,TRAIN_BOGIE:9348286,ZABKA_GREEN:1363032,ZABKA_YELLOW:16763938,POCZTA_RED:16720448,POCZTA_YELLOW:16763938,COURIER_UBER:1488986,COURIER_PYSZNE:16742436,COURIER_WOLT:2271487,FOOD_CRUST:16751164,FOOD_CHEESE:16768307,FOOD_RED:16720448,FOOD_LETTUCE:2293606,FOOD_MEAT:12869168,FOOD_RICE:15923199,FOOD_SALMON:16739146,FOOD_NORI:2013300,BLOOD_BRIGHT:16716344,BLOOD_DARK:12060196},gl=7,_l=[{id:"ARCADE",name:"NOCNY ARCADE",curb:3501192,sideRoad:4611194,lineSolid:15134714,busZigzag:16763938,cityKamienica:[3560060,4087692,3100788],cityPrl:[2437984,2899310,2240342],npcCars:[6590650,8030392,5936294,9216184,7110836,9873598],npcWheel:8361132,kukuShirt:[16727438,16742436,16765994,16730698,16753190,16737973,16446184],kukuPants:[9076082,13612164,7235704,10127510,11049868],kukuAccent:[16446184,16742436,16765994,16727438,16732754],kukuScooter:[16769126,16749645,16737955,15919324,13950182],uiWhite:15923199,uiCyan:5822719,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"VECTREX",name:"NEO-VECTREX",curb:8161174,sideRoad:5463145,lineSolid:15923199,busZigzag:16763938,cityKamienica:[5660782,6582400,5002852],cityPrl:[3554632,4212822,3028288],npcCars:[13292770,11977426,14410992,11056324,12766683,15002871],npcWheel:9477291,kukuShirt:[16763938,16750874,16769101,16742164,16757794,16766520,16446694],kukuPants:[7239040,8752537,6054766,10002605,8028815],kukuAccent:[16763938,16750874,16769101,15923199,16742164],kukuScooter:[16763938,16750874,16769101,14476526,15923199],uiWhite:16054783,uiCyan:13688040,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"SODIUM_NIGHT",name:"SODOWE LATARNIE",curb:10252862,sideRoad:7034946,lineSolid:16773334,busZigzag:16758835,cityKamienica:[8017456,9200696,7097386],cityPrl:[5129016,6049602,4471344],npcCars:[11450048,10134704,12765908,9213604,11976392,13686494],npcWheel:8818328,kukuShirt:[2155775,16726200,3713279,13127167,6090495,16735446,15398655],kukuPants:[5073817,5927052,4611456,7110560,5273236],kukuAccent:[2155775,16726200,3713279,15398655,13127167],kukuScooter:[2418431,16729282,5027071,13919999,15135999],uiWhite:16774372,uiCyan:2417919,uiGreen:2293606,uiRed:16721986,uiAmber:16758835}];let Ol=0;function xo(){return Ol}function Ci(){return _l[Ol]??_l[0]}function $g(i){const t=_l.length;return Ol=(i%t+t)%t,Ci()}const Iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Vs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Jg=new Dl(-1,1,1,-1,0,1);class Qg extends je{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}}const jg=new Qg;class Ul{constructor(t){this._mesh=new _t(jg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class t_ extends Vs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_r.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ul(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zc extends Vs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class e_ extends Vs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class n_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new re);this._width=n.width,this._height=n.height,e=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new t_(Iu),this.copyPass.material.blending=si,this.clock=new df}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zc!==void 0&&(o instanceof zc?n=!0:o instanceof e_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class i_ extends Vs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Wt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const s_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Gs extends Vs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new re(t.x,t.y):new re(256,256),this.clearColor=new Wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(r,o,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Fn(r,o,{type:oi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Fn(r,o,{type:oi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=s_;this.highPassUniforms=_r.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Iu;this.copyUniforms=_r.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Wt,this.oldClearAlpha=1,this.basic=new Ll,this.fsQuad=new Ul(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Gs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Gs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Gs.BlurDirectionX=new re(1,0);Gs.BlurDirectionY=new re(0,1);const r_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class o_ extends Vs{constructor(){super();const t=r_;this.uniforms=_r.clone(t.uniforms),this.material=new lf({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ul(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class a_{renderer;scene;camera;uiScene;uiCamera;container;composer;bloomPass;postConfig={enabled:!1,bloomStrength:.35,bloomRadius:.25,bloomThreshold:.85};width=1;height=1;uiHalfH=50;uiHalfW=88.89;aspect=16/9;onResizeCallback=null;constructor(t){this.container=t,this.renderer=new qg({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(0,1),this.renderer.autoClear=!1,this.renderer.outputColorSpace=gn,this.renderer.toneMapping=ri,t.appendChild(this.renderer.domElement),this.scene=new hc,this.scene.background=new Wt(0),this.camera=new yn(54,16/9,.1,245),this.uiScene=new hc,this.uiCamera=new Dl(-88.89,88.89,50,-50,-100,100),this.uiCamera.position.set(0,0,10),this.composer=new n_(this.renderer);const e=new i_(this.scene,this.camera);this.composer.addPass(e),this.bloomPass=new Gs(new re(320,180),this.postConfig.bloomStrength,this.postConfig.bloomRadius,this.postConfig.bloomThreshold),this.bloomPass.enabled=!1,this.composer.addPass(this.bloomPass);const n=new o_;this.composer.addPass(n),window.addEventListener("resize",this.handleResize),this.handleResize()}setResizeCallback(t){this.onResizeCallback=t,t(this.uiHalfW,this.uiHalfH,this.aspect)}setPostProcessing(t){this.postConfig.enabled=t,this.bloomPass.enabled=t}isPostProcessingEnabled(){return this.postConfig.enabled}render(){this.postConfig.enabled?(this.renderer.autoClear=!0,this.composer.render(),this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera)):(this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera))}getDrawCallCount(){return this.renderer.info.render.calls}dispose(){window.removeEventListener("resize",this.handleResize),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}handleResize=()=>{const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&e===this.height)return;this.width=t,this.height=e,this.aspect=t/e;const n=Math.min(window.devicePixelRatio||1,li.MAX_DPR);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix(),this.uiHalfH=50,this.uiHalfW=this.uiHalfH*this.aspect,this.uiCamera.left=-this.uiHalfW,this.uiCamera.right=this.uiHalfW,this.uiCamera.top=this.uiHalfH,this.uiCamera.bottom=-this.uiHalfH,this.uiCamera.updateProjectionMatrix(),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.setSize(Math.max(1,Math.floor(t*.5)),Math.max(1,Math.floor(e*.5))),this.onResizeCallback&&this.onResizeCallback(this.uiHalfW,this.uiHalfH,this.aspect)}}class l_{target;keysDown=new Set;activeTouches=new Map;uiButtons=[];buttonCount=0;clickedButtons=[];pressedKeysQueue=[];uiHalfW=88.89;uiHalfH=50;isTouchMode;hasBrakeZone=!1;brakeZoneRect={id:"brake",cx:0,cy:0,width:0,height:0};anyGestureCallback=null;snapshot={steer:0,braking:!1,isTouchMode:!1};constructor(t){this.target=t,this.isTouchMode=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0),this.snapshot.isTouchMode=this.isTouchMode,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),this.target.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}setGestureUnlockCallback(t){this.anyGestureCallback=t}setUiBounds(t,e){this.uiHalfW=t,this.uiHalfH=e}clearButtons(){this.buttonCount=0}registerButton(t,e,n,s,r){const o=this.uiButtons[this.buttonCount];o?(o.id=t,o.cx=e,o.cy=n,o.width=s,o.height=r):this.uiButtons.push({id:t,cx:e,cy:n,width:s,height:r}),this.buttonCount++}setBrakeZoneRect(t,e,n,s){this.brakeZoneRect.cx=t,this.brakeZoneRect.cy=e,this.brakeZoneRect.width=n,this.brakeZoneRect.height=s,this.hasBrakeZone=!0}clearBrakeZone(){this.hasBrakeZone=!1}update(){let t=0;(this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"))&&(t-=1),(this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"))&&(t+=1);let e=this.keysDown.has("Space");if(this.activeTouches.size>0){let n=0;for(const s of this.activeTouches.values())s.isBrake?e=!0:n+=s.uiX<0?-1:1;t===0&&n!==0&&(t=n<0?-1:1)}return this.snapshot.steer=t,this.snapshot.braking=e,this.snapshot.isTouchMode=this.isTouchMode,this.snapshot}consumeKey(t){const e=this.pressedKeysQueue.indexOf(t);return e!==-1?(this.pressedKeysQueue.splice(e,1),!0):!1}consumeButton(t){const e=this.clickedButtons.indexOf(t);return e!==-1?(this.clickedButtons.splice(e,1),!0):!1}endFrame(){this.pressedKeysQueue.length=0,this.clickedButtons.length=0}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}clientToUi(t,e){const n=this.target.getBoundingClientRect(),s=Math.max(1,n.width),r=Math.max(1,n.height),o=(t-n.left)/s*2-1,a=1-(e-n.top)/r*2;return{uiX:o*this.uiHalfW,uiY:a*this.uiHalfH}}hitTest(t,e,n){return Math.abs(e-t.cx)<=t.width*.5&&Math.abs(n-t.cy)<=t.height*.5}onKeyDown=t=>{this.anyGestureCallback&&this.anyGestureCallback(),(t.code==="Space"||t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp"||t.code==="ArrowDown")&&t.preventDefault(),this.keysDown.has(t.code)||this.pressedKeysQueue.push(t.code),this.keysDown.add(t.code)};onKeyUp=t=>{this.keysDown.delete(t.code)};onBlur=()=>{this.keysDown.clear(),this.activeTouches.clear()};onPointerDown=t=>{this.anyGestureCallback&&this.anyGestureCallback(),t.pointerType==="touch"&&(this.isTouchMode=!0);const{uiX:e,uiY:n}=this.clientToUi(t.clientX,t.clientY);for(let r=0;r<this.buttonCount;r++){const o=this.uiButtons[r];if(o&&o.id!=="brake"&&this.hitTest(o,e,n)){this.clickedButtons.push(o.id);return}}const s=this.hasBrakeZone&&this.hitTest(this.brakeZoneRect,e,n);(t.pointerType==="touch"||s)&&this.activeTouches.set(t.pointerId,{uiX:e,uiY:n,isBrake:s})};onPointerMove=t=>{const e=this.activeTouches.get(t.pointerId);if(!e)return;const{uiX:n,uiY:s}=this.clientToUi(t.clientX,t.clientY);e.uiX=n,e.uiY=s,this.hasBrakeZone&&(e.isBrake=this.hitTest(this.brakeZoneRect,n,s))};onPointerUp=t=>{this.activeTouches.delete(t.pointerId)}}function Wc(i){const e=new Float32Array(1024),n=Math.max(1,i),s=Math.PI/180;for(let r=0;r<1024;r++){const o=r*2/1024-1;e[r]=(3+n)*o*20*s/(Math.PI+n*Math.abs(o))}return e}function xn(i,t,e,n,s,r,o,a,l){const c=i.createBufferSource();c.buffer=t;const h=i.createBiquadFilter();h.type=o,h.frequency.setValueAtTime(r,n),h.Q.setValueAtTime(a,n);const d=i.createGain(),u=Math.max(.008,s);d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(l,n+Math.min(.004,u*.25)),d.gain.exponentialRampToValueAtTime(1e-4,n+u),d.gain.linearRampToValueAtTime(0,n+u+.005),c.connect(h),h.connect(d),d.connect(e);const f=Math.max(0,t.duration-u-.05);c.start(n,Math.random()*f,u+.015)}function bn(i,t,e,n,s,r){const o=i.createOscillator(),a=i.createGain(),l=Math.max(.015,s);o.type="sine",o.frequency.setValueAtTime(n,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(r,e+.002),a.gain.exponentialRampToValueAtTime(1e-4,e+l),a.gain.linearRampToValueAtTime(0,e+l+.005),o.connect(a),a.connect(t),o.start(e),o.stop(e+l+.012)}function c_(i,t,e){const n=i.currentTime+.002;bn(i,t,n,2350,.032,.22),xn(i,e,t,n,.018,4200,"highpass",1.2,.16);const s=n+.024;bn(i,t,s,3950,.042,.3),bn(i,t,s,1420,.035,.18),xn(i,e,t,s,.024,5200,"bandpass",2.4,.26)}function h_(i,t,e){const n=i.currentTime+.005,s=4,r=.125;for(let d=0;d<s;d++){const u=n+d*r,f=i.createOscillator(),m=i.createBiquadFilter(),p=i.createGain();f.type="sawtooth";const g=78+d*7;f.frequency.setValueAtTime(g,u),f.frequency.exponentialRampToValueAtTime(g*1.48,u+.055),f.frequency.exponentialRampToValueAtTime(g*.92,u+.105),m.type="bandpass",m.frequency.setValueAtTime(420+d*55,u),m.Q.setValueAtTime(2.6,u),p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(.24,u+.018),p.gain.exponentialRampToValueAtTime(1e-4,u+.108),p.gain.linearRampToValueAtTime(0,u+.114),f.connect(m),m.connect(p),p.connect(t),f.start(u),f.stop(u+.12),xn(i,e,t,u,.085,1650+d*90,"bandpass",3.5,.1)}const o=n+s*r-.02,a=i.createOscillator(),l=i.createOscillator(),c=i.createBiquadFilter(),h=i.createGain();a.type="sawtooth",a.frequency.setValueAtTime(52,o),a.frequency.exponentialRampToValueAtTime(112,o+.14),a.frequency.exponentialRampToValueAtTime(42,o+.42),l.type="triangle",l.frequency.setValueAtTime(34,o),l.frequency.exponentialRampToValueAtTime(64,o+.14),l.frequency.exponentialRampToValueAtTime(30,o+.42),c.type="lowpass",c.frequency.setValueAtTime(260,o),c.frequency.exponentialRampToValueAtTime(920,o+.13),c.frequency.exponentialRampToValueAtTime(240,o+.42),c.Q.setValueAtTime(2.2,o),h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(.32,o+.06),h.gain.exponentialRampToValueAtTime(1e-4,o+.43),h.gain.linearRampToValueAtTime(0,o+.45),a.connect(c),l.connect(c),c.connect(h),h.connect(t),a.start(o),l.start(o),a.stop(o+.46),l.stop(o+.46)}function u_(i,t,e){const n=i.currentTime+.002,s=i.createOscillator(),r=i.createGain();s.type="sine",s.frequency.setValueAtTime(210,n),s.frequency.exponentialRampToValueAtTime(52,n+.11),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.52,n+.005),r.gain.exponentialRampToValueAtTime(1e-4,n+.14),r.gain.linearRampToValueAtTime(0,n+.15),s.connect(r),r.connect(t),s.start(n),s.stop(n+.16);const o=i.createBufferSource();o.buffer=e;const a=i.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1450,n),a.frequency.exponentialRampToValueAtTime(340,n+.09),a.Q.setValueAtTime(2.8,n);const l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.55,n+.004),l.gain.exponentialRampToValueAtTime(1e-4,n+.11),l.gain.linearRampToValueAtTime(0,n+.12),o.connect(a),a.connect(l),l.connect(t),o.start(n,Math.random()*.5,.13);const c=n+.014;xn(i,e,t,c,.18,2800,"bandpass",1.8,.36);const h=[740,1290,2180,3420];for(let d=0;d<h.length;d++){const u=h[d]??1200,f=c+d*.019;bn(i,t,f,u,.09+d*.015,.15)}}function d_(i,t,e,n){const s=Math.max(.18,Math.min(1,n)),r=i.currentTime+.002,o=i.createOscillator(),a=i.createGain();o.type="triangle",o.frequency.setValueAtTime(165+s*45,r),o.frequency.exponentialRampToValueAtTime(62,r+.075),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.32*s,r+.004),a.gain.exponentialRampToValueAtTime(1e-4,r+.09),a.gain.linearRampToValueAtTime(0,r+.096),o.connect(a),a.connect(t),o.start(r),o.stop(r+.1),xn(i,e,t,r+.008,.075,1900,"bandpass",2.2,.16*s),bn(i,t,r+.01,980+Math.random()*260,.055,.12*s),bn(i,t,r+.032,1680+Math.random()*340,.048,.09*s)}function f_(i,t,e,n,s,r){const o=i.currentTime+.002,a=i.createOscillator(),l=i.createGain();a.type="sine",a.frequency.setValueAtTime(r?92:135,o),a.frequency.exponentialRampToValueAtTime(r?24:34,o+(r?.65:.36)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(r?.9:.72,o+.006),l.gain.exponentialRampToValueAtTime(1e-4,o+(r?.75:.42)),l.gain.linearRampToValueAtTime(0,o+(r?.78:.44)),a.connect(l),l.connect(t),a.start(o),a.stop(o+(r?.8:.46));const c=i.createBufferSource();c.buffer=e;const h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(3400,o),h.frequency.exponentialRampToValueAtTime(380,o+(r?.72:.48)),h.Q.setValueAtTime(1.5,o);const d=i.createWaveShaper();d.curve=s;const u=i.createGain(),f=r?.76:.5;u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(r?.72:.58,o+.008),u.gain.exponentialRampToValueAtTime(1e-4,o+f),u.gain.linearRampToValueAtTime(0,o+f+.02),c.connect(h),h.connect(d),d.connect(u),u.connect(t),c.start(o,0,f+.04);const m=[4100,5350,6200,4800,7100,5900];for(let p=0;p<m.length;p++){const g=m[p]??5e3,_=o+.02+p*.032;bn(i,t,_,g,.075,.11),xn(i,e,t,_,.045,g,"bandpass",5,.14)}if(r){const p=o+.06,g=.85,_=[110,138.59,164.81],x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(760,p),x.frequency.exponentialRampToValueAtTime(340,p+g),x.Q.setValueAtTime(2,p);const S=i.createWaveShaper();S.curve=n;const M=i.createGain();M.gain.setValueAtTime(1e-4,p),M.gain.linearRampToValueAtTime(.32,p+.045),M.gain.setValueAtTime(.28,p+g*.65),M.gain.exponentialRampToValueAtTime(1e-4,p+g),M.gain.linearRampToValueAtTime(0,p+g+.02),x.connect(S),S.connect(M),M.connect(t);for(const R of _){const A=i.createOscillator();A.type="sawtooth",A.frequency.setValueAtTime(R,p),A.frequency.linearRampToValueAtTime(R*.965,p+g),A.connect(x),A.start(p),A.stop(p+g+.03)}}}function p_(i,t,e){const n=i.currentTime+.002;xn(i,e,t,n,.065,1350,"bandpass",1.6,.56),xn(i,e,t,n+.018,.05,2900,"bandpass",2.2,.34);const s=i.createOscillator(),r=i.createGain();s.type="triangle",s.frequency.setValueAtTime(420,n),s.frequency.exponentialRampToValueAtTime(115,n+.075),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.42,n+.003),r.gain.exponentialRampToValueAtTime(1e-4,n+.09),r.gain.linearRampToValueAtTime(0,n+.1),s.connect(r),r.connect(t),s.start(n),s.stop(n+.11),bn(i,t,n+.01,960,.16,.22),bn(i,t,n+.015,1840,.12,.14)}function m_(i,t,e){const n=i.currentTime+.002,s=[{freq:880,gain:.24,decay:.44},{freq:1765,gain:.15,decay:.34},{freq:2435,gain:.11,decay:.24},{freq:3290,gain:.07,decay:.16}];for(const r of s)bn(i,t,n,r.freq,r.decay,r.gain);xn(i,e,t,n,.014,4800,"highpass",1,.12)}function g_(i,t,e){const n=i.currentTime+.005,s=.68,r=[174.61,206.5],o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(640,n),o.frequency.exponentialRampToValueAtTime(420,n+s),o.Q.setValueAtTime(1.4,n);const a=i.createWaveShaper();a.curve=e;const l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.22,n+.012),l.gain.setValueAtTime(.19,n+s*.45),l.gain.exponentialRampToValueAtTime(1e-4,n+s),l.gain.linearRampToValueAtTime(0,n+s+.02),o.connect(a),a.connect(l),l.connect(t);for(const c of r){const h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(c,n),h.frequency.linearRampToValueAtTime(c*.985,n+s),h.connect(o),h.start(n),h.stop(n+s+.03)}}const Lu=[0,43.65,43.65,51.91,0,43.65,65.41,43.65,0,43.65,58.27,43.65,0,51.91,43.65,38.89],__=[0,43.65,0,51.91,43.65,0,65.41,58.27,0,43.65,51.91,0,43.65,65.41,58.27,43.65],S_=[0,38.89,38.89,38.89,0,46.25,38.89,51.91,0,38.89,38.89,46.25,0,51.91,46.25,34.65],x_=[Lu,__,S_],Du=[174.61,0,207.65,174.61,261.63,174.61,0,311.13,174.61,207.65,233.08,0,261.63,207.65,174.61,155.56],M_=[207.65,174.61,0,261.63,207.65,0,311.13,261.63,233.08,174.61,261.63,0,311.13,261.63,207.65,174.61],v_=[155.56,0,155.56,185,233.08,0,155.56,277.18,155.56,185,0,233.08,277.18,233.08,185,138.59],E_=[Du,M_,v_],T_=[1,.55,.75,.65,1,.55,.7,.9,.8,.6,.95,.6,.85,.7,.75,.9],A_=[.35,.55,0,.75,.35,.5,0,.8,.35,.55,0,.7,.35,.6,0,.85],Vc=[[174.61,207.65,261.63,311.13],[138.59,174.61,207.65,261.63],[155.56,196,233.08,311.13],[130.81,155.56,196,233.08]];function y_(i,t,e){const{ctx:n,noiseBuffer:s,stem0Gain:r,stem1Gain:o,stem2Gain:a,kickDrive:l,stepDurationSec:c,speedKmh:h,district:d,phase:u,tension:f,loopLevel:m,fireTransitionSweep:p,firePeakFill:g}=i,_=t%16,x=Math.floor(t/16)%4,S=Math.max(0,Math.min(1,f)),M=u==="RELIEF",R=u==="BUILDUP",A=u==="PEAK";if(p&&_===0&&o!==null&&s!==null&&L_(n,s,o,e),r!==null){if(_%4===0)b_(n,s,l??r,r,e);else if(_%4===2||_%4===3){const y=_%4===2?.28:.18,P=d===2?38.89:43.65,E=d===2?34.65:38.89,v=x===3&&_>=12?E:P;R_(n,r,e,c,v,y)}}if(o!==null&&(h>.5||o.gain.value>.005)){const y=A_[_]??0;if(y>0&&s!==null){const v=(d===1?1.15:1)*(A?1.12:M?.8:1);Xc(n,s,o,e,!1,y*.24*v)}if(_%4===2&&s!==null&&Xc(n,s,o,e,!0,M?.2:.28),s!==null&&(_===4||_===12)&&(d===1||A||m>0)&&I_(n,s,o,e,A?.24:.17),s!==null&&(R&&x===3&&_>=8||g&&_>=10)){const v=(_-7)/9;xn(n,s,o,e,.032,1800+v*2200,"bandpass",2.6,.08+v*.18)}const E=(x_[d]??Lu)[_]??0;E>0&&w_(n,o,e,c,E*(x===2?.8909:1),_%2===1,S)}if(a!==null&&(h>=42||a.gain.value>.005)){if(_%2===0&&s!==null&&!(M&&x%2===0)){const b=(_%4===2?.22:.11)*(A?1.18:1);D_(n,s,a,e,b)}d===2&&(R||A)&&(_===6||_===14)&&bn(n,a,e,_===6?2680:3120,.085,.11);const P=(E_[d]??Du)[_]??0,E=T_[_]??0;if(P>0&&E>0&&C_(n,a,e,c,P,E*(M?.72:1),x,S,d),_===0||!M&&(_===6||_===11)||A&&_===14||x%2===1&&_===14){const b=Vc[x]??Vc[0];if(b!==void 0){const U=d===2?.8909:1,D=(_===0?.24:.17)*(A?1.15:M?.78:1);P_(n,a,e,b,D,U)}}}}function b_(i,t,e,n,s){const r=i.createOscillator(),o=i.createGain();r.type="sine",r.frequency.setValueAtTime(165,s),r.frequency.exponentialRampToValueAtTime(52,s+.042),r.frequency.exponentialRampToValueAtTime(41,s+.24),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.95,s+.003),o.gain.exponentialRampToValueAtTime(.32,s+.085),o.gain.exponentialRampToValueAtTime(1e-4,s+.29),o.gain.linearRampToValueAtTime(0,s+.305),r.connect(o),o.connect(e),r.start(s),r.stop(s+.315),t!==null&&xn(i,t,n,s,.011,2100,"bandpass",1.8,.24)}function R_(i,t,e,n,s,r){const o=i.createOscillator(),a=i.createBiquadFilter(),l=i.createGain();o.type="triangle",o.frequency.setValueAtTime(s,e),a.type="lowpass",a.frequency.setValueAtTime(115,e),a.Q.setValueAtTime(1.2,e);const c=n*.95;l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(r,e+.014),l.gain.exponentialRampToValueAtTime(1e-4,e+c),l.gain.linearRampToValueAtTime(0,e+c+.008),o.connect(a),a.connect(l),l.connect(t),o.start(e),o.stop(e+c+.015)}function Xc(i,t,e,n,s,r){const o=i.createBufferSource();o.buffer=t;const a=i.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(s?6800:8800,n),a.Q.setValueAtTime(s?1.4:.9,n);const l=i.createGain(),c=s?.145:.038;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(r,n+.002),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.005),o.connect(a),a.connect(l),l.connect(e),o.start(n,Math.random()*1.2,c+.015)}function w_(i,t,e,n,s,r,o){const a=i.createOscillator(),l=i.createBiquadFilter(),c=i.createGain();a.type="sawtooth",a.frequency.setValueAtTime(s,e);const h=.8+o*.45;l.type="lowpass",l.Q.setValueAtTime(r?5.2+o*1.4:3.2,e),l.frequency.setValueAtTime((r?980:620)*h,e),l.frequency.exponentialRampToValueAtTime(140,e+n*.88);const d=n*.9,u=r?.34:.24;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(u,e+.006),c.gain.exponentialRampToValueAtTime(1e-4,e+d),c.gain.linearRampToValueAtTime(0,e+d+.006),a.connect(l),l.connect(c),c.connect(t),a.start(e),a.stop(e+d+.012)}function C_(i,t,e,n,s,r,o,a,l){const c=i.createOscillator(),h=i.createBiquadFilter(),d=i.createGain();c.type=l===1?"square":"sawtooth",c.frequency.setValueAtTime(s,e);const u=1+o*.14,f=.72+a*.65,m=(920+r*1650)*u*f;h.type="lowpass",h.Q.setValueAtTime(l===1?10:8.5,e),h.frequency.setValueAtTime(Math.min(5400,m),e),h.frequency.exponentialRampToValueAtTime(240,e+n*.85);const p=n*.88;d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.16*r,e+.005),d.gain.exponentialRampToValueAtTime(1e-4,e+p),d.gain.linearRampToValueAtTime(0,e+p+.005),c.connect(h),h.connect(d),d.connect(t),c.start(e),c.stop(e+p+.012)}function P_(i,t,e,n,s,r=1){const o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1450,e),o.frequency.exponentialRampToValueAtTime(360,e+.19),o.Q.setValueAtTime(2.4,e);const a=i.createGain(),l=.21;a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.007),a.gain.exponentialRampToValueAtTime(1e-4,e+l),a.gain.linearRampToValueAtTime(0,e+l+.01),o.connect(a),a.connect(t);for(let c=0;c<n.length;c++){const h=(n[c]??174.61)*r,d=i.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(h,e),d.detune.setValueAtTime((c-1.5)*6,e),d.connect(o),d.start(e),d.stop(e+l+.018)}}function I_(i,t,e,n,s){xn(i,t,e,n,.025,1350,"bandpass",1.8,s*.75),xn(i,t,e,n+.012,.085,1650,"bandpass",1.4,s)}function L_(i,t,e,n){const s=i.createBufferSource();s.buffer=t;const r=i.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(4200,n),r.frequency.exponentialRampToValueAtTime(1400,n+.72),r.Q.setValueAtTime(1.2,n);const o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.24,n+.015),o.gain.exponentialRampToValueAtTime(1e-4,n+.78),o.gain.linearRampToValueAtTime(0,n+.8),s.connect(r),r.connect(o),o.connect(e),s.start(n,Math.random()*.8,.82)}function D_(i,t,e,n,s){const r=i.createBufferSource();r.buffer=t;const o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(7600,n),o.Q.setValueAtTime(2.6,n);const a=i.createGain(),l=.15;a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(s,n+.003),a.gain.exponentialRampToValueAtTime(1e-4,n+l),a.gain.linearRampToValueAtTime(0,n+l+.005),r.connect(o),o.connect(a),a.connect(e),r.start(n,Math.random()*1.2,l+.012),bn(i,e,n,5420,.09,s*.25)}const N_=25,O_=.12,Yc=.85,Kc=.78,U_=Ht.GEARS.map(i=>i.maxKmh);class F_{ctx=null;masterGain=null;compressor=null;musicBus=null;musicUpperFilter=null;stem0Gain=null;stem1Gain=null;stem2Gain=null;kickDrive=null;ownedIntermediateNodes=[];engineBus=null;sfxBus=null;engineSaw=null;engineTri=null;engineSub=null;engineFilter=null;engineOutGain=null;brakeNoiseSrc=null;brakeMainFilter=null;brakeSquealFilter=null;brakeGain=null;noiseBuffer=null;softDriveCurve=Wc(18);hardDriveCurve=Wc(65);bpm=Un.TECHNO_BPM;beatDurationSec=60/Un.TECHNO_BPM;stepDurationSec=60/Un.TECHNO_BPM/4;disposed=!1;muted=!1;musicActive=!1;schedulerTimer=null;schedulerRunning=!1;musicStartTime=0;nextStepTime=0;currentStep=0;beatIndexOffset=0;fallbackElapsed=0;hasTriggeredFirstBeat=!1;kickEnergy=0;beatIndex=0;barIndex=0;beatPhase=0;beatState={kickEnergy:0,beatIndex:0,barIndex:0,beatPhase:0,bpm:Un.TECHNO_BPM};lastSpeedKmh=0;lastHitSfxTime=-1;lastBumpSfxTime=-1;lastStem0Target=-1;lastStem1Target=-1;lastStem2Target=-1;lastUpperCutoff=-1;visibilityBound=!1;appliedDistrict=0;pendingDistrict=0;directorPhase="CRUISE";directorTension=.25;directorLoopLevel=0;lastTransitionSeq=0;pendingTransitionSweep=!1;lastPeakSeq=0;pendingPeakFill=!1;onVisibilityChange=()=>{this.disposed||this.ctx===null||typeof document>"u"||(document.hidden?(this.stopScheduler(),this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})):this.ctx.state!=="running"&&this.ctx.resume().then(()=>{!this.disposed&&this.musicActive&&!this.schedulerRunning&&this.startScheduler()}).catch(()=>{}))};unlock(){if(this.disposed||typeof window>"u")return;if(!this.visibilityBound&&typeof document<"u"&&(document.addEventListener("visibilitychange",this.onVisibilityChange),this.visibilityBound=!0),this.ctx===null){const e=window,n=window.AudioContext??e.webkitAudioContext;if(!n)return;try{this.ctx=new n}catch{return}this.buildAudioGraph(this.ctx)}const t=this.ctx;t.state!=="running"?t.resume().then(()=>{this.disposed||this.musicActive&&!this.schedulerRunning&&this.startScheduler()}).catch(()=>{}):this.musicActive&&!this.schedulerRunning&&this.startScheduler()}setMusicActive(t){if(!(this.disposed||this.musicActive===t)){if(this.musicActive=t,t){if(this.hasTriggeredFirstBeat=!1,this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(Kc,e,.06),this.ctx.state==="running"&&this.startScheduler()}}else if(this.stopScheduler(),this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(0,e,.08)}}}setMuted(t){if(this.muted=t,this.ctx!==null&&this.masterGain!==null){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(t?0:Yc,e,.025)}}isMuted(){return this.muted}update(t,e,n,s,r,o,a=0){if(this.disposed)return;const l=Math.max(0,Math.min(t,.1)),c=Math.max(0,e);this.lastSpeedKmh=c,this.updateBeatClock(l);const h=this.ctx;if(h===null||h.state!=="running")return;this.musicActive&&(this.schedulerRunning?this.scheduleAhead():this.startScheduler());const d=h.currentTime;this.updateMusicStems(d,c),this.updateEngineSound(d,c,n,s,o),this.updateBrakeSound(d,c,r,a)}setDirectorState(t){this.pendingDistrict=t.district,this.directorPhase=t.phase,this.directorTension=t.tension,this.directorLoopLevel=t.loopLevel,t.transitionSeq!==this.lastTransitionSeq&&(this.lastTransitionSeq=t.transitionSeq,t.transitionSeq>0?this.pendingTransitionSweep=!0:(this.appliedDistrict=t.district,this.pendingTransitionSweep=!1)),t.peakSeq!==this.lastPeakSeq&&(this.lastPeakSeq=t.peakSeq,t.peakSeq>0?this.pendingPeakFill=!0:this.pendingPeakFill=!1)}getBeatState(){return this.beatState.kickEnergy=this.kickEnergy,this.beatState.beatIndex=this.beatIndex,this.beatState.barIndex=this.barIndex,this.beatState.beatPhase=this.beatPhase,this.beatState.bpm=this.bpm,this.beatState}playSeatbeltClick(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||c_(t,this.sfxBus,this.noiseBuffer)}playIgnitionStart(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||h_(t,this.sfxBus,this.noiseBuffer)}playKukuriniarzHit(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||t.currentTime-this.lastHitSfxTime<.04||(this.lastHitSfxTime=t.currentTime,u_(t,this.sfxBus,this.noiseBuffer))}playKukuriniarzBump(t=.6){const e=this.getReadyContext();e===null||this.sfxBus===null||this.noiseBuffer===null||e.currentTime-this.lastBumpSfxTime<.04||(this.lastBumpSfxTime=e.currentTime,d_(e,this.sfxBus,this.noiseBuffer,t))}playCrash(t=!1){const e=this.getReadyContext();e===null||this.sfxBus===null||this.noiseBuffer===null||f_(e,this.sfxBus,this.noiseBuffer,this.softDriveCurve,this.hardDriveCurve,t)}playPatienceHorn(){const t=this.getReadyContext();t===null||this.sfxBus===null||g_(t,this.sfxBus,this.softDriveCurve)}playBarrierSnap(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||p_(t,this.sfxBus,this.noiseBuffer)}playRailwayPing(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||m_(t,this.sfxBus,this.noiseBuffer)}dispose(){if(this.disposed)return;this.disposed=!0,this.musicActive=!1,this.stopScheduler();const t=[this.engineSaw,this.engineTri,this.engineSub,this.brakeNoiseSrc];for(const n of t)if(n!==null){try{n.stop()}catch{}try{n.disconnect()}catch{}}this.visibilityBound&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.onVisibilityChange),this.visibilityBound=!1);const e=[this.engineFilter,this.engineOutGain,this.brakeMainFilter,this.brakeSquealFilter,this.brakeGain,this.kickDrive,this.stem0Gain,this.stem1Gain,this.stem2Gain,this.musicUpperFilter,this.musicBus,this.engineBus,this.sfxBus,this.compressor,this.masterGain,...this.ownedIntermediateNodes];this.ownedIntermediateNodes.length=0;for(const n of e)if(n!==null)try{n.disconnect()}catch{}if(this.ctx!==null){const n=this.ctx;this.ctx=null,n.close().catch(()=>{})}this.engineSaw=null,this.engineTri=null,this.engineSub=null,this.engineFilter=null,this.engineOutGain=null,this.brakeNoiseSrc=null,this.brakeMainFilter=null,this.brakeSquealFilter=null,this.brakeGain=null,this.kickDrive=null,this.stem0Gain=null,this.stem1Gain=null,this.stem2Gain=null,this.musicUpperFilter=null,this.musicBus=null,this.engineBus=null,this.sfxBus=null,this.compressor=null,this.masterGain=null,this.noiseBuffer=null}buildAudioGraph(t){const e=Math.floor(t.sampleRate*2),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let D=0;D<e;D++)s[D]=Math.random()*2-1;this.noiseBuffer=n;const r=t.createGain();r.gain.value=this.muted?0:Yc;const o=t.createDynamicsCompressor();o.threshold.value=-10,o.knee.value=12,o.ratio.value=6,o.attack.value=.004,o.release.value=.14,r.connect(o),o.connect(t.destination),this.masterGain=r,this.compressor=o;const a=t.createGain();a.gain.value=this.musicActive?Kc:0,a.connect(r);const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=16e3,l.Q.value=.85,l.connect(a);const c=t.createGain();c.gain.value=.92,c.connect(a);const h=t.createGain();h.gain.value=0,h.connect(l);const d=t.createGain();d.gain.value=0,d.connect(l),this.musicBus=a,this.musicUpperFilter=l,this.stem0Gain=c,this.stem1Gain=h,this.stem2Gain=d;const u=t.createGain();u.gain.value=.85,u.connect(r),this.engineBus=u;const f=t.createGain();f.gain.value=.95,f.connect(r),this.sfxBus=f;const m=t.createOscillator();m.type="sawtooth",m.frequency.value=30;const p=t.createGain();p.gain.value=.36;const g=t.createOscillator();g.type="triangle",g.frequency.value=60;const _=t.createGain();_.gain.value=.44;const x=t.createOscillator();x.type="sine",x.frequency.value=18;const S=t.createGain();S.gain.value=.42;const M=t.createBiquadFilter();M.type="lowpass",M.frequency.value=210,M.Q.value=2.4;const R=t.createWaveShaper();R.curve=this.softDriveCurve,R.oversample="2x";const A=t.createGain();if(A.gain.value=0,m.connect(p),g.connect(_),x.connect(S),p.connect(M),_.connect(M),S.connect(M),M.connect(R),R.connect(A),A.connect(u),m.start(),g.start(),x.start(),this.engineSaw=m,this.engineTri=g,this.engineSub=x,this.engineFilter=M,this.engineOutGain=A,this.stem0Gain!==null){const D=t.createWaveShaper();D.curve=this.softDriveCurve,D.connect(this.stem0Gain),this.kickDrive=D}const y=t.createBufferSource();y.buffer=n,y.loop=!0;const P=t.createBiquadFilter();P.type="bandpass",P.frequency.value=1150,P.Q.value=1.4;const E=t.createGain();E.gain.value=.72;const v=t.createBiquadFilter();v.type="bandpass",v.frequency.value=3150,v.Q.value=11;const b=t.createGain();b.gain.value=.28;const U=t.createGain();U.gain.value=0,y.connect(P),P.connect(E),E.connect(U),y.connect(v),v.connect(b),b.connect(U),U.connect(u),y.start(),this.brakeNoiseSrc=y,this.brakeMainFilter=P,this.brakeSquealFilter=v,this.brakeGain=U,this.ownedIntermediateNodes.push(p,_,S,R,E,b)}getReadyContext(){return this.disposed||this.ctx===null?null:this.ctx.state!=="running"?(this.ctx.resume().catch(()=>{}),null):this.ctx}startScheduler(){if(this.disposed||this.ctx===null||this.schedulerRunning)return;const t=this.ctx.currentTime;this.beatIndexOffset=this.beatIndex+(this.hasTriggeredFirstBeat?1:0),this.musicStartTime=t+.03,this.nextStepTime=this.musicStartTime,this.currentStep=0,this.schedulerRunning=!0,this.scheduleAhead(),typeof window<"u"&&this.schedulerTimer===null&&(this.schedulerTimer=window.setInterval(()=>{this.scheduleAhead()},N_))}stopScheduler(){this.schedulerRunning=!1,this.schedulerTimer!==null&&typeof window<"u"&&(window.clearInterval(this.schedulerTimer),this.schedulerTimer=null)}scheduleAhead(){const t=this.ctx;if(this.disposed||!this.musicActive||!this.schedulerRunning||t===null||t.state!=="running")return;const e=t.currentTime;for(this.nextStepTime<e-.25&&(this.beatIndexOffset=this.beatIndex+1,this.musicStartTime=e+.02,this.nextStepTime=this.musicStartTime,this.currentStep=0);this.nextStepTime<e+O_;)this.scheduleStep(t,this.currentStep,this.nextStepTime),this.nextStepTime+=this.stepDurationSec,this.currentStep++}scheduleStep(t,e,n){const s=e%16;let r=!1;s===0&&(this.pendingDistrict!==this.appliedDistrict&&(this.appliedDistrict=this.pendingDistrict),this.pendingTransitionSweep&&(r=!0,this.pendingTransitionSweep=!1));const o=this.pendingPeakFill;this.pendingPeakFill&&s===15&&(this.pendingPeakFill=!1),y_({ctx:t,noiseBuffer:this.noiseBuffer,stem0Gain:this.stem0Gain,stem1Gain:this.stem1Gain,stem2Gain:this.stem2Gain,kickDrive:this.kickDrive,stepDurationSec:this.stepDurationSec,speedKmh:this.lastSpeedKmh,district:this.appliedDistrict,phase:this.directorPhase,tension:this.directorTension,loopLevel:this.directorLoopLevel,fireTransitionSweep:r,firePeakFill:o},e,n)}updateBeatClock(t){if(!this.musicActive){this.kickEnergy*=Math.exp(-t*14),this.kickEnergy<5e-4&&(this.kickEnergy=0);return}const e=this.ctx;if(e!==null&&e.state==="running"&&this.schedulerRunning){const o=e.currentTime-this.musicStartTime;if(o<0){this.kickEnergy*=Math.exp(-t*13.5);return}const a=o/this.beatDurationSec,l=Math.floor(a),c=this.beatIndexOffset+l,h=a-l;!this.hasTriggeredFirstBeat||c>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,c),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,h));return}this.fallbackElapsed+=t;const n=this.fallbackElapsed/this.beatDurationSec,s=Math.floor(n),r=n-s;!this.hasTriggeredFirstBeat||s>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,s),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,r))}updateMusicStems(t,e){if(this.stem0Gain===null||this.stem1Gain===null||this.stem2Gain===null)return;const n=this.musicActive?.92:0,s=this.musicActive&&e>1?.85:0,r=this.musicActive&&e>=50?.78:0;if(n!==this.lastStem0Target&&(this.lastStem0Target=n,this.stem0Gain.gain.setTargetAtTime(n,t,.12)),s!==this.lastStem1Target&&(this.lastStem1Target=s,this.stem1Gain.gain.setTargetAtTime(s,t,.35)),r!==this.lastStem2Target&&(this.lastStem2Target=r,this.stem2Gain.gain.setTargetAtTime(r,t,.45)),this.musicUpperFilter!==null){const o=this.directorPhase==="RELIEF"?2800+this.directorTension*3200:this.directorPhase==="PEAK"?17500:6500+this.directorTension*10500;Math.abs(o-this.lastUpperCutoff)>80&&(this.lastUpperCutoff=o,this.musicUpperFilter.frequency.setTargetAtTime(o,t,.28))}}updateEngineSound(t,e,n,s,r){if(this.engineSaw===null||this.engineTri===null||this.engineSub===null||this.engineFilter===null||this.engineOutGain===null)return;if(!r){this.engineOutGain.gain.setTargetAtTime(0,t,.08);return}const o=Math.max(1,Math.min(5,Math.round(n))),a=U_[o-1]??140,l=Math.max(0,Math.min(1.06,e/a)),c=880,h=5520,d=s?.86:1,u=(c+(l*.78+l*l*.22)*h)*d,f=Math.max(24,u/60*2),m=s?.075:.045;this.engineSaw.frequency.setTargetAtTime(f,t,m),this.engineTri.frequency.setTargetAtTime(f*2,t,m),this.engineSub.frequency.setTargetAtTime(f*.5,t,m);const p=Math.min(1,(u-c)/h),g=190+p*1180,_=s?g*.52:g;this.engineFilter.frequency.setTargetAtTime(_,t,.05);const x=.14+p*.12,S=s?x*.32:x;this.engineOutGain.gain.setTargetAtTime(S,t,s?.025:.06)}updateBrakeSound(t,e,n,s){if(this.brakeGain===null||this.brakeMainFilter===null||this.brakeSquealFilter===null)return;const r=Math.max(0,Math.min(1,s)),o=n&&e>8,a=r>.08&&e>18;if(o||a){const l=Math.min(1,Math.max(0,(e-8)/85)),c=o?.035+l*.11:0,h=a?r*(.04+l*.065):0,d=Math.max(c,h),u=o?850+l*950:1250+l*800,f=o?2650+l*1100:2950+r*750;this.brakeMainFilter.frequency.setTargetAtTime(u,t,.06),this.brakeSquealFilter.frequency.setTargetAtTime(f,t,.06),this.brakeGain.gain.setTargetAtTime(d,t,.05)}else this.brakeGain.gain.setTargetAtTime(0,t,.045)}}const Ro=`
vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}
`,B_=`
in vec3 a_edgeMask;

#if defined(WIREFRAME_INSTANCED) && !defined(USE_INSTANCING)
in mat4 instanceMatrix;
#endif

#if defined(WIREFRAME_INSTANCED_COLOR) && !defined(USE_INSTANCING_COLOR)
in vec3 instanceColor;
#endif

out vec3 v_bary;
flat out vec3 v_edgeMask;
out float v_dist;

#if defined(WIREFRAME_INSTANCED_COLOR) || defined(USE_INSTANCING_COLOR)
out vec3 v_instanceColor;
#endif

void main() {
  int vid = gl_VertexID % 3;
  v_bary = vec3(
    vid == 0 ? 1.0 : 0.0,
    vid == 1 ? 1.0 : 0.0,
    vid == 2 ? 1.0 : 0.0
  );
  v_edgeMask = a_edgeMask;

  #if defined(WIREFRAME_INSTANCED) || defined(USE_INSTANCING)
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  #else
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  #endif

  #if defined(WIREFRAME_INSTANCED_COLOR) || defined(USE_INSTANCING_COLOR)
    v_instanceColor = instanceColor;
  #endif

  v_dist = length(mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`,k_=`
uniform float u_kickPulse;
uniform float u_fogDensity;
uniform float u_thickness;
uniform vec3 u_color;
uniform float u_kickWeight;
uniform float u_thicknessScale;

in vec3 v_bary;
flat in vec3 v_edgeMask;
in float v_dist;

#if defined(WIREFRAME_INSTANCED_COLOR) || defined(USE_INSTANCING_COLOR)
in vec3 v_instanceColor;
#endif

out vec4 fragColor;
${Ro}
void main() {
  float kickFactor = clamp(u_kickPulse, 0.0, 1.0) * u_kickWeight;

  // Screen-space AA wireframe thickness pulsing subtly on the techno kick + gentle distance taper.
  // Packed a_edgeMask: bit 0 (+1) hides opposite edge; bit 1 (+2) suppresses vertex miter cap.
  vec3 fw = max(fwidth(v_bary), vec3(1e-5));
  float distThin = mix(1.0, 0.65, smoothstep(28.0, 130.0, v_dist));
  float thickness = u_thickness * u_thicknessScale * (1.0 + kickFactor * 0.28) * distThin;
  vec3 eDist = v_bary / fw;
  vec3 oppDist = (1.0 - v_bary) / fw;
  vec3 vDist = vec3(
    max(max(eDist.y, eDist.z), oppDist.x),
    max(max(eDist.x, eDist.z), oppDist.y),
    max(max(eDist.x, eDist.y), oppDist.z)
  );
  vec3 edgeHidden = step(0.5, mod(v_edgeMask, 2.0));
  vec3 vertHidden = step(1.5, v_edgeMask);
  vec3 dEdge = eDist + edgeHidden * 1000.0;
  vec3 dVert = vDist + vertHidden * 1000.0;
  float minEdge = min(min(dEdge.x, dEdge.y), dEdge.z);
  float minVert = min(min(dVert.x, dVert.y), dVert.z);
  float edgeFactor = max(
    1.0 - smoothstep(max(0.0, thickness - 0.85), thickness + 0.45, minEdge),
    1.0 - smoothstep(max(0.0, thickness * 0.55 - 0.55), thickness * 0.55 + 0.45, minVert)
  );
  // Distance LOD: fade only genuinely tiny 2D detail triangles far away (keeps road lines, curbs & limbs 100% bright)
  float minFw = min(fw.x, min(fw.y, fw.z));
  float farMask = smoothstep(35.0, 75.0, v_dist);
  float detailLod = 1.0 - farMask * smoothstep(0.22, 0.48, minFw);
  edgeFactor *= detailLod;

  // Base line color (multiplied by per-instance color when enabled) + beat boost
  vec3 baseLineColor = u_color;
  #if defined(WIREFRAME_INSTANCED_COLOR) || defined(USE_INSTANCING_COLOR)
    baseLineColor *= v_instanceColor;
  #endif
  vec3 lineColor = baseLineColor * (1.0 + kickFactor * 0.35);

  // 1-pass pure black occlusion + perceptual exponential black fog
  vec3 surfaceColor = lineColor * edgeFactor;
  float fogFactor = exp(-u_fogDensity * v_dist);
  vec3 finalSrgb = clamp(linearToSrgb(surfaceColor), 0.0, 1.0) * fogFactor;

  fragColor = vec4(finalSrgb, 1.0);
}
`;function H_(){return{u_kickPulse:{value:0},u_fogDensity:{value:Un.FOG_DENSITY_BASE},u_thickness:{value:Un.WIREFRAME_THICKNESS},u_resolution:{value:new re(1280,720)}}}function G_(i,t){i.u_kickPulse.value=t,i.u_fogDensity.value=Math.max(.004,Un.FOG_DENSITY_BASE-t*Un.FOG_DENSITY_KICK_DROP)}function Sl(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r=e?.instanced??!1,o=e?.instancedColor??!1,a=e?.doubleSide??!1,l={};r&&(l.WIREFRAME_INSTANCED=1),o&&(l.WIREFRAME_INSTANCED_COLOR=1);const c=new Le({glslVersion:wi,vertexShader:B_,fragmentShader:k_,defines:l,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_color:{value:new Wt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s}},side:a?_n:Bn,transparent:!1,depthTest:!0,depthWrite:!0});return c.uniforms.u_kickPulse=t.u_kickPulse,c.uniforms.u_fogDensity=t.u_fogDensity,c.uniforms.u_thickness=t.u_thickness,c}const z_=`
out float v_dist;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  v_dist = length(mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`,W_=`
uniform float u_fogDensity;
uniform vec3 u_fillColor;
uniform float u_useFill;

in float v_dist;
out vec4 fragColor;
${Ro}
void main() {
  if (u_useFill < 0.5) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  float fogFactor = exp(-u_fogDensity * v_dist);
  vec3 finalSrgb = clamp(linearToSrgb(u_fillColor), 0.0, 1.0) * fogFactor;
  fragColor = vec4(finalSrgb, 1.0);
}
`,V_=`
in vec3 a_p0;
in vec3 a_p1;
#ifdef SDF_PER_INSTANCE_COLOR
in vec3 a_color;
in float a_thicknessScale;
in float a_maxDist;
flat out vec3 v_color;
flat out float v_maxDist;
#endif
#ifdef SDF_PER_INSTANCE_FACE_NORMAL
in vec3 a_faceNormal;
#endif

uniform float u_kickPulse;
uniform float u_thickness;
uniform float u_kickWeight;
uniform float u_thicknessScale;
uniform float u_maxDist;
uniform vec2 u_resolution;
#ifdef SDF_FACE_Z
uniform float u_faceZ;
#endif

flat out vec2 v_s0Px;
flat out vec2 v_dir;
flat out float v_segLenPx;
flat out float v_baseHalfW;
out vec3 v_mvPos;

void main() {
  vec4 mv0 = modelViewMatrix * vec4(a_p0, 1.0);
  vec4 mv1 = modelViewMatrix * vec4(a_p1, 1.0);

  #ifdef SDF_PER_INSTANCE_FACE_NORMAL
  // Cull planar edges (signs, lamps, crossbucks) using baked per-edge outward normal (zero = no culling)
  if (dot(a_faceNormal, a_faceNormal) > 0.25) {
    vec3 faceNormV = normalize((modelViewMatrix * vec4(a_faceNormal, 0.0)).xyz);
    vec3 midV = 0.5 * (mv0.xyz + mv1.xyz);
    if (dot(faceNormV, -midV) <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      v_s0Px = vec2(0.0);
      v_dir = vec2(1.0, 0.0);
      v_segLenPx = 0.0;
      v_baseHalfW = 0.0;
      v_mvPos = vec3(0.0);
      #ifdef SDF_PER_INSTANCE_COLOR
      v_color = vec3(0.0);
      v_maxDist = 0.0;
      #endif
      return;
    }
  }
  #elif defined(SDF_FACE_Z)
  // Cull planar edges (signs, lamps, crossbucks) when camera is on the opposite side of local Z
  vec3 faceNormV = normalize((modelViewMatrix * vec4(0.0, 0.0, u_faceZ, 0.0)).xyz);
  vec3 midV = 0.5 * (mv0.xyz + mv1.xyz);
  if (dot(faceNormV, -midV) <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    v_s0Px = vec2(0.0);
    v_dir = vec2(1.0, 0.0);
    v_segLenPx = 0.0;
    v_baseHalfW = 0.0;
    v_mvPos = vec3(0.0);
    #ifdef SDF_PER_INSTANCE_COLOR
    v_color = vec3(0.0);
    v_maxDist = 0.0;
    #endif
    return;
  }
  #endif

  // Pull edges slightly closer along the view ray (capped at 2.5cm) so screen-space line width
  // is never clipped by adjacent sloped fill polygons, without jumping through thin occluders
  // (like road sign plates in front of poles) at medium/far distance
  float len0 = length(mv0.xyz);
  float len1 = length(mv1.xyz);
  if (len0 > 1e-4) mv0.xyz *= (len0 - min(len0 * 0.0035, 0.025)) / len0;
  if (len1 > 1e-4) mv1.xyz *= (len1 - min(len1 * 0.0035, 0.025)) / len1;

  // Clip segment against camera near plane (-0.12) to prevent projection inversion
  const float nearZ = -0.12;
  if (mv0.z > nearZ && mv1.z > nearZ) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    v_s0Px = vec2(0.0);
    v_dir = vec2(1.0, 0.0);
    v_segLenPx = 0.0;
    v_baseHalfW = 0.0;
    v_mvPos = vec3(0.0);
    #ifdef SDF_PER_INSTANCE_COLOR
    v_color = vec3(0.0);
    v_maxDist = 0.0;
    #endif
    return;
  }
  if (mv0.z > nearZ) {
    float tClip = (nearZ - mv0.z) / (mv1.z - mv0.z);
    mv0 = mix(mv0, mv1, tClip);
  } else if (mv1.z > nearZ) {
    float tClip = (nearZ - mv1.z) / (mv0.z - mv1.z);
    mv1 = mix(mv1, mv0, tClip);
  }

  vec4 c0 = projectionMatrix * mv0;
  vec4 c1 = projectionMatrix * mv1;

  vec2 ndc0 = c0.xy / c0.w;
  vec2 ndc1 = c1.xy / c1.w;

  vec2 halfRes = max(u_resolution * 0.5, vec2(1.0));
  vec2 s0 = ndc0 * halfRes;
  vec2 s1 = ndc1 * halfRes;

  vec2 delta = s1 - s0;
  float segLenPx = length(delta);
  vec2 dir = segLenPx > 1e-4 ? (delta / segLenPx) : vec2(1.0, 0.0);
  vec2 perp = vec2(-dir.y, dir.x);

  float kickFactor = clamp(u_kickPulse, 0.0, 1.0) * u_kickWeight;
  #ifdef SDF_PER_INSTANCE_COLOR
  float thickScale = u_thicknessScale * a_thicknessScale;
  v_color = a_color;
  v_maxDist = a_maxDist > 0.5 ? a_maxDist : u_maxDist;
  #else
  float thickScale = u_thicknessScale;
  #endif
  float baseHalfW = u_thickness * thickScale * (1.0 + kickFactor * 0.28) * 0.65;
  float minDist = min(length(mv0.xyz), length(mv1.xyz));
  float maxDistThin = mix(1.0, 0.65, smoothstep(28.0, 130.0, minDist));
  float maxHalfW = max(0.48, baseHalfW * maxDistThin);
  float pad = maxHalfW + 1.35;

  // position.x is u in {0, 1}, position.y is v in {-1, 1}
  float u = position.x;
  float v = position.y;

  float alongPx = mix(-pad, segLenPx + pad, u);
  float acrossPx = v * pad;

  vec2 screenPos = s0 + dir * alongPx + perp * acrossPx;
  vec2 finalNdc = screenPos / halfRes;

  // Extrapolate 1/w, z/w, and mv/w linearly across the +/-pad screen overhang so perspective-correct
  // interpolation hits exact c0/mv0 at s0 and exact c1/mv1 at s1 (zero depth shift on long segments)
  float fPad = pad / max(segLenPx, 1e-4);
  float invW0 = 1.0 / c0.w;
  float invW1 = 1.0 / c1.w;
  float minInvW = min(invW0, invW1);
  float invWStart = mix(invW0, invW1, -fPad);
  float invWEnd = mix(invW0, invW1, 1.0 + fPad);
  bool canExtrapolate =
    invWStart >= minInvW * 0.25 && invWStart <= 12.5 &&
    invWEnd >= minInvW * 0.25 && invWEnd <= 12.5;
  float f = alongPx / max(segLenPx, 1e-4);
  float tDepth = canExtrapolate ? f : clamp(f, 0.0, 1.0);
  float invW = mix(invW0, invW1, tDepth);
  float wVert = 1.0 / invW;
  float zNdc = mix(c0.z * invW0, c1.z * invW1, tDepth);
  vec3 mvVert = mix(mv0.xyz * invW0, mv1.xyz * invW1, tDepth) * wVert;

  v_s0Px = s0 + halfRes;
  v_dir = dir;
  v_segLenPx = segLenPx;
  v_baseHalfW = baseHalfW;
  v_mvPos = mvVert;

  gl_Position = vec4(finalNdc * wVert, zNdc * wVert, wVert);
}
`,X_=`
uniform float u_kickPulse;
uniform float u_fogDensity;
uniform vec3 u_color;
uniform float u_kickWeight;
uniform float u_maxDist;

flat in vec2 v_s0Px;
flat in vec2 v_dir;
flat in float v_segLenPx;
flat in float v_baseHalfW;
in vec3 v_mvPos;
#ifdef SDF_PER_INSTANCE_COLOR
flat in vec3 v_color;
flat in float v_maxDist;
#endif

out vec4 fragColor;
${Ro}
void main() {
  float dist = length(v_mvPos);

  // Distance & screen-size LOD: dissolve tiny sub-8px detail edges before they clump into blobs
  float maxDist =
    #ifdef SDF_PER_INSTANCE_COLOR
    v_maxDist;
    #else
    u_maxDist;
    #endif
  float distFade = maxDist > 0.5 ? (1.0 - smoothstep(maxDist * 0.58, maxDist, dist)) : 1.0;
  float lenFade = smoothstep(1.2, 3.8, v_segLenPx);
  float lod = distFade * lenFade;
  if (lod < 0.02) discard;

  // Exact perspective-free pixel distance to segment in drawing-buffer pixel coordinates
  vec2 rel = gl_FragCoord.xy - v_s0Px;
  float alongPx = dot(rel, v_dir);
  float clampedX = clamp(alongPx, 0.0, v_segLenPx);
  float distPx = length(rel - v_dir * clampedX);

  // Per-fragment distance thinning ensures identical thickness across abutting segments of any length
  float distThin = mix(1.0, 0.65, smoothstep(28.0, 130.0, dist));
  float halfW = max(0.48, v_baseHalfW * distThin);

  float alpha = (1.0 - smoothstep(max(0.0, halfW - 0.55), halfW + 0.65, distPx)) * lod;
  if (alpha < 0.015) discard;

  float kickFactor = clamp(u_kickPulse, 0.0, 1.0) * u_kickWeight;
  #ifdef SDF_PER_INSTANCE_COLOR
  vec3 baseColor = v_color;
  #else
  vec3 baseColor = u_color;
  #endif
  vec3 lineColor = baseColor * (1.0 + kickFactor * 0.35);
  float fogFactor = exp(-u_fogDensity * dist);
  vec3 finalSrgb = clamp(linearToSrgb(lineColor), 0.0, 1.0) * fogFactor;

  #ifdef SDF_BLEND_MAX
  fragColor = vec4(finalSrgb * alpha, 1.0);
  #else
  fragColor = vec4(finalSrgb, alpha);
  #endif
}
`;function fn(i,t,e=!1,n=!1){const s=new Le({glslVersion:wi,vertexShader:z_,fragmentShader:W_,uniforms:{u_fogDensity:t.u_fogDensity,u_fillColor:{value:new Wt(i)},u_useFill:{value:n?1:0}},side:e?_n:Bn,transparent:!1,depthTest:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:3});return s.uniforms.u_fogDensity=t.u_fogDensity,s}function Ue(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r=e?.maxDist??0,o={};e?.perInstanceColor&&(o.SDF_PER_INSTANCE_COLOR=1),e?.perInstanceFaceNormal?o.SDF_PER_INSTANCE_FACE_NORMAL=1:e?.faceZ!==void 0&&(o.SDF_FACE_Z=1),e?.blendMax&&(o.SDF_BLEND_MAX=1);const a=new Le({glslVersion:wi,vertexShader:V_,fragmentShader:X_,defines:o,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Wt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s},u_maxDist:{value:r},u_faceZ:{value:e?.faceZ??1}},side:_n,transparent:!0,depthTest:!0,depthWrite:!1});return e?.blendMax&&(a.blending=Zh,a.blendEquation=Ra,a.blendSrc=cr,a.blendDst=cr,a.blendEquationAlpha=Ra,a.blendSrcAlpha=cr,a.blendDstAlpha=cr),a.uniforms.u_kickPulse=t.u_kickPulse,a.uniforms.u_fogDensity=t.u_fogDensity,a.uniforms.u_thickness=t.u_thickness,a.uniforms.u_resolution=t.u_resolution,a}const Y_=`
#ifdef HULL_PER_VERTEX_COLOR
in vec3 a_color;
out vec3 v_color;
#endif

uniform float u_kickPulse;
uniform float u_thickness;
uniform float u_kickWeight;
uniform float u_thicknessScale;
uniform vec2 u_resolution;

out float v_dist;

void main() {
  #ifdef HULL_PER_VERTEX_COLOR
  v_color = a_color;
  #endif
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec3 vNorm = normalize(normalMatrix * normal);

  // Push back-face silhouette slightly deeper than front fills so it NEVER bleeds
  // over front-facing panels (windshield/rear glass), peeking out ONLY at true silhouettes
  mvPos.xyz *= 1.004;

  vec4 clipPos = projectionMatrix * mvPos;
  vec4 clipNext = projectionMatrix * vec4(mvPos.xyz + vNorm * 0.02, 1.0);

  vec2 halfRes = max(u_resolution * 0.5, vec2(1.0));
  vec2 ndc0 = clipPos.xy / max(abs(clipPos.w), 1e-4);
  vec2 ndc1 = clipNext.xy / max(abs(clipNext.w), 1e-4);
  vec2 screenDelta = (ndc1 - ndc0) * halfRes;
  float len = length(screenDelta);
  vec2 screenDir = len > 1e-4 ? (screenDelta / len) : vec2(0.0);

  float kickFactor = clamp(u_kickPulse, 0.0, 1.0) * u_kickWeight;
  v_dist = length(mvPos.xyz);
  float distThin = mix(1.0, 0.68, smoothstep(28.0, 130.0, v_dist));
  float outlinePx = max(0.8, u_thickness * u_thicknessScale * (1.0 + kickFactor * 0.28) * 0.95 * distThin);

  clipPos.xy += (screenDir * outlinePx / halfRes) * clipPos.w;
  gl_Position = clipPos;
}
`,K_=`
uniform float u_kickPulse;
uniform float u_fogDensity;
uniform vec3 u_color;
uniform float u_kickWeight;

in float v_dist;
#ifdef HULL_PER_VERTEX_COLOR
in vec3 v_color;
#endif
out vec4 fragColor;
${Ro}
void main() {
  float kickFactor = clamp(u_kickPulse, 0.0, 1.0) * u_kickWeight;
  #ifdef HULL_PER_VERTEX_COLOR
  vec3 baseColor = v_color;
  #else
  vec3 baseColor = u_color;
  #endif
  vec3 lineColor = baseColor * (1.0 + kickFactor * 0.35);
  float fogFactor = exp(-u_fogDensity * v_dist);
  vec3 finalSrgb = clamp(linearToSrgb(lineColor), 0.0, 1.0) * fogFactor;
  fragColor = vec4(finalSrgb, 1.0);
}
`;function Fl(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r={};e?.perVertexColor&&(r.HULL_PER_VERTEX_COLOR=1);const o=new Le({glslVersion:wi,vertexShader:Y_,fragmentShader:K_,defines:r,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Wt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s}},side:nn,transparent:!1,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:6});return o.uniforms.u_kickPulse=t.u_kickPulse,o.uniforms.u_fogDensity=t.u_fogDensity,o.uniforms.u_thickness=t.u_thickness,o.uniforms.u_resolution=t.u_resolution,o}const Z_=-24,Kr=.03,q_=.36,Zc=.64,$_=.45,J_=72,Q_=.8,j_=.65,t1=`
in float aLife;
in float aSize;
in float aStyle;
in vec3 aColor;

uniform float u_viewportHeight;

out float v_style;
out float v_dist;
out float v_pointSizePx;
out vec3 v_color;

void main() {
  if (aLife <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_style = 0.0;
    v_dist = 0.0;
    v_pointSizePx = 0.0;
    v_color = vec3(0.0);
    return;
  }

  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  float depth = -mvPosition.z;

  if (depth <= 0.1) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_style = 0.0;
    v_dist = 0.0;
    v_pointSizePx = 0.0;
    v_color = vec3(0.0);
    return;
  }

  // Crisp Vectrex shrink-out near end of life instead of ghostly alpha fade
  float lifeScale = smoothstep(0.0, 0.25, aLife);
  float projectedPx = (aSize * lifeScale * projectionMatrix[1][1] * u_viewportHeight * 0.5) / depth;
  float pointPx = clamp(projectedPx, 2.0, 26.0);

  v_style = aStyle;
  v_dist = length(mvPosition.xyz);
  v_pointSizePx = pointPx;
  v_color = aColor;

  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = pointPx;
}
`,e1=`
uniform float u_fogDensity;
uniform float u_kickPulse;
uniform float u_thickness;

in float v_style;
in float v_dist;
in float v_pointSizePx;
in vec3 v_color;

out vec4 fragColor;

vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}

void main() {
  // Unpack style: positive = hollow 7-gon with black occlusion center; negative = solid 7-gon dot;
  // magnitude = per-particle rotation angle in radians
  bool isHollow = v_style >= 0.0;
  float rot = abs(v_style);
  float cs = cos(rot);
  float sn = sin(rot);

  vec2 p0 = gl_PointCoord - vec2(0.5);
  vec2 p = vec2(p0.x * cs - p0.y * sn, p0.x * sn + p0.y * cs);

  // Exact regular 7-gon (heptagon) SDF: inradius 0.445 -> circumradius 0.494 < 0.50 (zero corner clip)
  const float SECTOR = 0.897597901; // 2*PI / 7
  const float INRADIUS = 0.445;
  float ang = atan(p.y, p.x);
  float da = mod(ang + SECTOR * 0.5, SECTOR) - SECTOR * 0.5;
  float d7 = length(p) * cos(da);

  // Convert radial distance to exact screen-space pixels (constant Vectrex line width!)
  float outsidePx = (d7 - INRADIUS) * v_pointSizePx;
  float outerAlpha = 1.0 - smoothstep(-0.6, 0.55, outsidePx);
  if (outerAlpha <= 0.01) {
    discard;
  }

  float kickFactor = clamp(u_kickPulse, 0.0, 1.0);
  float distThin = mix(1.0, 0.65, smoothstep(28.0, 130.0, v_dist));
  float strokePx = max(0.85, u_thickness * (1.0 + kickFactor * 0.28) * 1.05 * distThin);

  float edgeFactor = 1.0;
  if (isHollow) {
    // Crisp neon outer border + solid #000000 black occlusion center
    float insidePx = (INRADIUS - d7) * v_pointSizePx;
    edgeFactor = 1.0 - smoothstep(max(0.0, strokePx - 0.55), strokePx + 0.55, insidePx);
  }

  vec3 lineColor = v_color * (1.0 + kickFactor * 0.35);
  float fogFactor = exp(-u_fogDensity * v_dist);
  vec3 neonSrgb = clamp(linearToSrgb(lineColor), 0.0, 1.0) * fogFactor;
  // Solid #000000 center occludes background, neon border matches wireframeShader.ts
  vec3 finalRgb = neonSrgb * edgeFactor;

  fragColor = vec4(finalRgb, outerAlpha);
}
`;function qc(){if(typeof window>"u")return 720;const i=Math.min(window.devicePixelRatio||1,li.MAX_DPR);return Math.max(240,window.innerHeight*i)}class n1{points;maxParticles;geometry;material;positions;velocities;lifeSec;invMaxLife;lifeNorm;sizes;styles;colors;posAttr;lifeAttr;sizeAttr;styleAttr;colorAttr;viewportHeightUniform;brightR;brightG;brightB;darkR;darkG;darkB;writeCursor=0;hasActiveParticles=!1;handleResize=()=>{this.viewportHeightUniform.value=qc()};constructor(t,e=li.MAX_BLOOD_PARTICLES){this.maxParticles=Math.max(1,e);const n=new Wt(q.BLOOD_BRIGHT),s=new Wt(q.BLOOD_DARK);this.brightR=n.r,this.brightG=n.g,this.brightB=n.b,this.darkR=s.r,this.darkG=s.g,this.darkB=s.b,this.positions=new Float32Array(this.maxParticles*3),this.velocities=new Float32Array(this.maxParticles*3),this.lifeSec=new Float32Array(this.maxParticles),this.invMaxLife=new Float32Array(this.maxParticles),this.lifeNorm=new Float32Array(this.maxParticles),this.sizes=new Float32Array(this.maxParticles),this.styles=new Float32Array(this.maxParticles),this.colors=new Float32Array(this.maxParticles*3),this.posAttr=new ke(this.positions,3),this.lifeAttr=new ke(this.lifeNorm,1),this.sizeAttr=new ke(this.sizes,1),this.styleAttr=new ke(this.styles,1),this.colorAttr=new ke(this.colors,3),this.posAttr.setUsage(bi),this.lifeAttr.setUsage(bi),this.sizeAttr.setUsage(bi),this.styleAttr.setUsage(bi),this.colorAttr.setUsage(bi),this.geometry=new je,this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("aLife",this.lifeAttr),this.geometry.setAttribute("aSize",this.sizeAttr),this.geometry.setAttribute("aStyle",this.styleAttr),this.geometry.setAttribute("aColor",this.colorAttr),this.viewportHeightUniform={value:qc()},this.material=new Le({glslVersion:wi,vertexShader:t1,fragmentShader:e1,uniforms:{u_fogDensity:t.u_fogDensity,u_kickPulse:t.u_kickPulse,u_thickness:t.u_thickness,u_viewportHeight:this.viewportHeightUniform},depthTest:!0,depthWrite:!1,transparent:!0}),this.material.uniforms.u_fogDensity=t.u_fogDensity,this.material.uniforms.u_kickPulse=t.u_kickPulse,this.material.uniforms.u_thickness=t.u_thickness,this.material.uniforms.u_viewportHeight=this.viewportHeightUniform,this.points=new af(this.geometry,this.material),this.points.frustumCulled=!1,this.points.visible=!1,typeof window<"u"&&window.addEventListener("resize",this.handleResize,{passive:!0})}spawnSpray(t,e,n,s,r,o,a=J_){const l=Math.min(Math.max(0,a|0),this.maxParticles);if(l===0)return;const c=Math.hypot(r,o),h=c>1e-4?r/c:0,d=c>1e-4?o/c:-1,u=-d,f=h,m=Math.max(4,Math.min(s,42)),p=3.8+m*.68,g=2.8+m*.28,_=this.maxParticles;for(let x=0;x<l;x++){const S=this.writeCursor;this.writeCursor=S+1>=_?0:S+1;const M=S*3,R=(Math.random()-.5)*.48+h*.15,A=(Math.random()-.35)*.55,y=(Math.random()-.5)*.48+d*.15,P=e+A;this.positions[M]=t+R,this.positions[M+1]=P<Kr?Kr:P,this.positions[M+2]=n+y;let E,v,b;if(Math.random()<.78){const k=(Math.random()-.5+(Math.random()-.5))*1.15,I=Math.cos(k),L=Math.sin(k),F=p*(.48+Math.random()*.92);E=(h*I+u*L)*F,b=(d*I+f*L)*F,v=2.4+Math.random()*(5.4+m*.2)}else{const k=Math.random()*Math.PI*2,I=g*(.35+Math.random()*.85),L=m*(.28+Math.random()*.25);E=Math.cos(k)*I+h*L,b=Math.sin(k)*I+d*L,v=2.8+Math.random()*(6+m*.16)}this.velocities[M]=E,this.velocities[M+1]=v,this.velocities[M+2]=b;const U=.65+Math.random()*.95;this.lifeSec[S]=U,this.invMaxLife[S]=1/U,this.lifeNorm[S]=1,this.sizes[S]=.06+Math.random()*.13;const D=.05+Math.random()*.85;this.styles[S]=Math.random()<Q_?D:-D,Math.random()<j_?(this.colors[M]=this.brightR,this.colors[M+1]=this.brightG,this.colors[M+2]=this.brightB):(this.colors[M]=this.darkR,this.colors[M+1]=this.darkG,this.colors[M+2]=this.darkB)}this.hasActiveParticles=!0,this.points.visible=!0,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.styleAttr.needsUpdate=!0,this.colorAttr.needsUpdate=!0}update(t,e){if(!this.hasActiveParticles||t<=0)return;const n=t>li.MAX_DT?li.MAX_DT:t,s=Math.exp(-1.15*n),r=Z_*n,o=this.maxParticles,a=this.positions,l=this.velocities,c=this.lifeSec,h=this.invMaxLife,d=this.lifeNorm;let u=!1;for(let f=0;f<o;f++){const m=c[f];if(m===void 0||m<=0)continue;const p=m-n;if(p<=0){c[f]=0,d[f]=0;continue}u=!0,c[f]=p,d[f]=p*(h[f]??1);const g=f*3;let _=(l[g]??0)*s,x=((l[g+1]??0)+r)*s,S=(l[g+2]??0)*s;const M=(a[g]??0)+_*n;let R=(a[g+1]??0)+x*n;const A=(a[g+2]??0)+(S+e)*n;R<Kr&&(R=Kr,x<0&&(x=-x*q_,x<$_&&(x=0)),_*=Zc,S*=Zc),a[g]=M,a[g+1]=R,a[g+2]=A,l[g]=_,l[g+1]=x,l[g+2]=S}this.hasActiveParticles=u,this.points.visible=u,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0}clear(){this.lifeSec.fill(0),this.lifeNorm.fill(0),this.writeCursor=0,this.hasActiveParticles=!1,this.points.visible=!1,this.lifeAttr.needsUpdate=!0}dispose(){typeof window<"u"&&window.removeEventListener("resize",this.handleResize),this.geometry.dispose(),this.material.dispose()}}const ha=-24,i1=-13,s1=.38;class r1{root=new _e;shared;matCache=new Map;dummyGeo=new je;sdfFillMat;sdfEdgeMat;pieces=[];cursor=0;constructor(t){this.shared=t,this.sdfFillMat=fn(0,t,!0),this.sdfEdgeMat=Ue(16777215,t,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1.25});for(let e=0;e<li.MAX_DEBRIS_PIECES;e++){const n=new _t(this.dummyGeo,this.sdfFillMat);n.visible=!1,this.root.add(n);const s=new _e,r=new _t(this.dummyGeo,this.sdfFillMat);r.renderOrder=0;const o=new _t(this.dummyGeo,this.sdfEdgeMat);o.renderOrder=2,o.frustumCulled=!1,s.add(r,o),s.visible=!1,this.root.add(s),this.pieces.push({active:!1,mode:"none",activeObj:null,wireMesh:n,sdfGroup:s,sdfFillMesh:r,sdfEdgeMesh:o,detachedObj:null,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,avx:0,avy:0,avz:0,gravity:ha,dragRate:0,life:0})}}getMaterial(t){const e=this.matCache.get(t);if(e)return e;const n=Sl(t,this.shared,{kickWeight:.5,thicknessScale:1.15});return this.matCache.set(t,n),n}spawnDebris(t,e,n,s,r,o,a=0){const l=Math.hypot(s,r),c=l>1e-4?s/l:0,h=l>1e-4?r/l:-1,d=-h,u=c,f=Math.max(6,Math.min(n,42));for(let m=0;m<o.length;m++){const p=o[m];if(!p)continue;const g=this.claimSlot();let _;p.sdfAsset!==void 0?(g.sdfFillMesh.geometry=p.sdfAsset.fill,g.sdfEdgeMesh.geometry=p.sdfAsset.edges,g.sdfGroup.visible=!0,g.mode="sdf",_=g.sdfGroup):(g.wireMesh.geometry=p.geometry,g.wireMesh.material=this.getMaterial(p.color),g.wireMesh.visible=!0,g.mode="wire",_=g.wireMesh),_.position.set(t+p.offsetX,p.offsetY,e+p.offsetZ);const x=p.isFood===!0,M=Math.random()<.16?(Math.random()-.5)*2:(Math.random()-.5+(Math.random()-.5))*1.05,R=Math.cos(M),A=Math.sin(M),y=p.offsetX*(x?3.2:3.4)+(Math.random()-.5)*(x?2.2:2),P=p.offsetZ*(x?2.4:3.4)+(Math.random()-.5)*(x?1.8:2);if(g.active=!0,g.activeObj=_,g.x=t+p.offsetX,g.y=Math.max(.15,p.offsetY),g.z=e+p.offsetZ,x){const E=3.5+Math.random()*5.2;g.vx=(c*R+d*A)*E+y,g.vy=3.4+Math.random()*2.4,g.vz=a+(h*R+u*A)*E+P,g.rx=Math.random()*Math.PI*2,g.ry=Math.random()*Math.PI*2,g.rz=Math.random()*Math.PI*2,g.avx=h*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,g.avy=(Math.random()-.5)*3.4,g.avz=-c*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,g.gravity=i1,g.dragRate=s1,g.life=3.8+Math.random()*1.2}else{const E=4.2+f*(.46+Math.random()*.44),v=Math.max(0,p.offsetY)*1.1;g.vx=(c*R+d*A)*E+y,g.vy=3.8+v+Math.random()*(5.2+f*.12),g.vz=(h*R+u*A)*E+P,g.rx=Math.random()*Math.PI*2,g.ry=Math.random()*Math.PI*2,g.rz=Math.random()*Math.PI*2,g.avx=h*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,g.avy=(Math.random()-.5)*9.5,g.avz=-c*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,g.gravity=ha,g.dragRate=.25,g.life=2.6+Math.random()*1.1}}}launchDetachedObject(t,e,n,s,r,o,a){const l=this.claimSlot();t.position.set(e,n,s),this.root.add(t),l.active=!0,l.mode="detached",l.detachedObj=t,l.activeObj=t,l.x=e,l.y=n,l.z=s,l.vx=r,l.vy=o,l.vz=a,l.rx=t.rotation.x,l.ry=t.rotation.y,l.rz=t.rotation.z,l.avx=(Math.random()-.5)*8,l.avy=(Math.random()-.5)*10,l.avz=(Math.random()-.5)*9,l.gravity=ha,l.dragRate=0,l.life=2.8}update(t,e){for(let n=0;n<this.pieces.length;n++){const s=this.pieces[n];if(!(!s||!s.active||!s.activeObj)){if(s.life-=t,s.life<=0||s.z>14){this.releaseSlot(s);continue}if(s.dragRate>0){const r=Math.exp(-s.dragRate*t);s.vx*=r,s.vz*=r}s.vy+=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=(s.vz+e)*t,s.y<.12&&(s.y=.12,s.vy=-s.vy*.42,s.vx*=.76,s.vz*=.76,s.avx*=.8,s.avy*=.8,s.avz*=.8),s.rx+=s.avx*t,s.ry+=s.avy*t,s.rz+=s.avz*t,s.activeObj.position.set(s.x,s.y,s.z),s.activeObj.rotation.set(s.rx,s.ry,s.rz)}}}clear(){for(let t=0;t<this.pieces.length;t++){const e=this.pieces[t];e&&e.active&&this.releaseSlot(e)}this.cursor=0}dispose(){this.clear(),this.dummyGeo.dispose(),this.sdfFillMat.dispose(),this.sdfEdgeMat.dispose();for(const t of this.matCache.values())t.dispose();this.matCache.clear()}claimSlot(){const t=this.pieces[this.cursor];return this.cursor=(this.cursor+1)%this.pieces.length,t.active&&this.releaseSlot(t),t}releaseSlot(t){t.mode==="wire"?t.wireMesh.visible=!1:t.mode==="sdf"?t.sdfGroup.visible=!1:t.mode==="detached"&&t.detachedObj&&(t.detachedObj.parent===this.root&&this.root.remove(t.detachedObj),t.detachedObj=null),t.mode="none",t.activeObj=null,t.active=!1}}class rt{pos=[];mask=[];addPoly(t,e){const n=t.length;if(n<3)return this;const s=t[0];if(!s)return this;for(let r=1;r<n-1;r++){const o=s,a=t[r],l=t[r+1];if(!a||!l)continue;const c=e?.[r]===!1?1:0,h=r===n-2?e?.[n-1]===!1?1:0:1,d=r===1?e?.[0]===!1?1:0:1;this.pos.push(o[0],o[1],o[2],a[0],a[1],a[2],l[0],l[1],l[2]),this.mask.push(c,h,d,c,h,d,c,h,d)}return this}addBox(t,e,n,s,r,o){const a=s*.5,l=r*.5,c=o*.5,h=[t-a,e-l,n+c],d=[t+a,e-l,n+c],u=[t+a,e+l,n+c],f=[t-a,e+l,n+c],m=[t-a,e-l,n-c],p=[t+a,e-l,n-c],g=[t+a,e+l,n-c],_=[t-a,e+l,n-c];return this.addPoly([h,d,u,f]),this.addPoly([p,m,_,g]),this.addPoly([d,p,g,u]),this.addPoly([m,h,f,_]),this.addPoly([f,u,g,_]),this.addPoly([m,p,d,h]),this}addCylinderX(t,e,n,s,r,o=12){const a=r*.5,l=[],c=[];for(let h=0;h<o;h++){const d=h/o*Math.PI*2,u=e+Math.cos(d)*s,f=n+Math.sin(d)*s;l.push([t-a,u,f]),c.push([t+a,u,f])}for(let h=0;h<o;h++){const d=(h+1)%o,u=l[h],f=c[h],m=c[d],p=l[d];u&&f&&m&&p&&this.addPoly([u,f,m,p])}return this.addPoly(c),this.addPoly([...l].reverse()),this}addCylinderY(t,e,n,s,r,o,a=10){const l=o*.5,c=[],h=[];for(let d=0;d<a;d++){const u=d/a*Math.PI*2,f=Math.cos(u),m=Math.sin(u);c.push([t+f*r,e-l,n+m*r]),h.push([t+f*s,e+l,n+m*s])}for(let d=0;d<a;d++){const u=(d+1)%a,f=c[d],m=c[u],p=h[u],g=h[d];f&&m&&p&&g&&this.addPoly([f,m,p,g])}return this.addPoly(h),this.addPoly([...c].reverse()),this}addDomeY(t,e,n,s,r,o,a=4,l=12,c=1.12){const h=[];for(let u=0;u<=a;u++){const m=u/a*Math.PI*.5,p=u===0?c:1,g=Math.cos(m)*p,_=e+Math.sin(m)*r,x=[];for(let S=0;S<l;S++){const M=S/l*Math.PI*2;x.push([t+Math.cos(M)*s*g,_,n+Math.sin(M)*o*g])}h.push(x)}for(let u=0;u<a;u++){const f=h[u],m=h[u+1];if(!(!f||!m))for(let p=0;p<l;p++){const g=(p+1)%l,_=f[p],x=f[g],S=m[g],M=m[p];_&&x&&S&&M&&this.addPoly([_,x,S,M])}}const d=h[0];return d&&this.addPoly([...d].reverse()),this}addSymmetricLoftZ(t,e){const n=t.map(l=>{const c=[];for(let h=0;h<l.pts.length;h++){const d=l.pts[h];d&&c.push([d[0],d[1],l.z])}for(let h=l.pts.length-2;h>=1;h--){const d=l.pts[h];d&&c.push([-d[0],d[1],l.z])}return c}),s=new Set,r=n[0]?.length??0;if(e&&r>0)for(const l of e)s.add(l),l>0&&l<r&&s.add((r-l)%r);for(let l=0;l<n.length-1;l++){const c=n[l],h=n[l+1];if(!c||!h)continue;const d=c.length;for(let u=0;u<d;u++){const f=(u+1)%d,m=c[u],p=c[f],g=h[f],_=h[u];if(m&&p&&g&&_){const x=Math.abs(p[0])<1e-4&&Math.abs(g[0])<1e-4||s.has(f),S=Math.abs(m[0])<1e-4&&Math.abs(_[0])<1e-4||s.has(u);this.addPoly([m,p,g,_],[!0,!x,!0,!S])}}}const o=n[0],a=n[n.length-1];return o&&this.addPoly([...o].reverse()),a&&this.addPoly(a),this}build(){const t=this.pos.length/9,e=l=>{const c=Math.round((this.pos[l]??0)*1e4),h=Math.round((this.pos[l+1]??0)*1e4),d=Math.round((this.pos[l+2]??0)*1e4);return`${c},${h},${d}`},n=new Set;for(let l=0;l<t;l++){const c=l*9,h=l*9,d=this.mask[h]??0,u=this.mask[h+1]??0,f=this.mask[h+2]??0;d<.5&&(n.add(e(c+3)),n.add(e(c+6))),u<.5&&(n.add(e(c+6)),n.add(e(c))),f<.5&&(n.add(e(c)),n.add(e(c+3)))}const s=new Float32Array(this.mask.length),r=new Map;for(let l=0;l<t;l++){const c=l*9,h=l*9,d=(this.mask[h]??0)>.5?1:0,u=(this.mask[h+1]??0)>.5?1:0,f=(this.mask[h+2]??0)>.5?1:0,m=e(c),p=e(c+3),g=e(c+6),_=n.has(m)?0:2,x=n.has(p)?0:2,S=n.has(g)?0:2,M=d+_,R=u+x,A=f+S;s[h]=M,s[h+1]=R,s[h+2]=A,s[h+3]=M,s[h+4]=R,s[h+5]=A,s[h+6]=M,s[h+7]=R,s[h+8]=A;const y=this.pos[c]??0,P=this.pos[c+1]??0,E=this.pos[c+2]??0,v=this.pos[c+3]??0,b=this.pos[c+4]??0,U=this.pos[c+5]??0,D=this.pos[c+6]??0,k=this.pos[c+7]??0,I=this.pos[c+8]??0,L=v-y,F=b-P,O=U-E,X=D-y,tt=k-P,it=I-E,ct=F*it-O*tt,Et=O*X-L*it,V=L*tt-F*X;for(const st of[m,p,g]){const ot=r.get(st);ot?(ot[0]+=ct,ot[1]+=Et,ot[2]+=V):r.set(st,[ct,Et,V])}}const o=new Float32Array(this.pos.length);for(let l=0;l<this.pos.length;l+=3){const c=r.get(e(l));if(c){const h=Math.hypot(c[0],c[1],c[2])||1;o[l]=c[0]/h,o[l+1]=c[1]/h,o[l+2]=c[2]/h}else o[l+1]=1}const a=new je;return a.setAttribute("position",new Ze(this.pos,3)),a.setAttribute("normal",new ke(o,3)),a.setAttribute("a_edgeMask",new ke(s,3)),a.computeBoundingSphere(),a}buildEdges(){const t=this.pos.length/9,e=d=>{const u=Math.round((this.pos[d]??0)*1e4),f=Math.round((this.pos[d+1]??0)*1e4),m=Math.round((this.pos[d+2]??0)*1e4);return`${u},${f},${m}`},n=new Set,s=[],r=[],o=(d,u)=>{const f=e(d),m=e(u);if(f===m)return;const p=f<m?`${f}|${m}`:`${m}|${f}`;n.has(p)||(n.add(p),s.push(this.pos[d]??0,this.pos[d+1]??0,this.pos[d+2]??0),r.push(this.pos[u]??0,this.pos[u+1]??0,this.pos[u+2]??0))};for(let d=0;d<t;d++){const u=d*9,f=d*9;(this.mask[f]??0)<.5&&o(u+3,u+6),(this.mask[f+1]??0)<.5&&o(u+6,u),(this.mask[f+2]??0)<.5&&o(u,u+3)}const a=s.length/3,l=new yo;l.setAttribute("position",new Ze([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("a_p0",new en(new Float32Array(s),3)),l.setAttribute("a_p1",new en(new Float32Array(r),3)),l.instanceCount=a;const c=new hi,h=new Z;for(let d=0;d<s.length;d+=3)h.set(s[d]??0,s[d+1]??0,s[d+2]??0),c.expandByPoint(h),h.set(r[d]??0,r[d+1]??0,r[d+2]??0),c.expandByPoint(h);return l.boundingSphere=new ui,c.isEmpty()||c.getBoundingSphere(l.boundingSphere),l}getRawBuffers(){return{pos:this.pos,mask:this.mask}}}function oe(i){const t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[];let d=!1;for(let _=0;_<i.length;_++)if(i[_]?.faceZ!==void 0){d=!0;break}const u=new Wt,f=new ee;for(let _=0;_<i.length;_++){const x=i[_];if(!x)continue;const{pos:S,mask:M}=x.builder.getRawBuffers(),R=S.length/9;if(R===0)continue;u.setHex(x.colorHex);const A=u.r,y=u.g,P=u.b,E=x.thicknessScale??1,v=x.maxDist??0,b=x.matrix?.elements;let U=0,D=0,k=0;if(x.faceZ!==void 0)if(b){const O=b[8]*x.faceZ,X=b[9]*x.faceZ,tt=b[10]*x.faceZ,it=Math.hypot(O,X,tt)||1;U=O/it,D=X/it,k=tt/it}else k=x.faceZ;if(b){const O=b[0],X=b[1],tt=b[2],it=b[4],ct=b[5],Et=b[6],V=b[8],st=b[9],ot=b[10],at=b[12],ut=b[13],gt=b[14];for(let vt=0;vt<S.length;vt+=3){const dt=S[vt]??0,xt=S[vt+1]??0,Tt=S[vt+2]??0;t.push(O*dt+it*xt+V*Tt+at,X*dt+ct*xt+st*Tt+ut,tt*dt+Et*xt+ot*Tt+gt)}}else for(let O=0;O<S.length;O++)t.push(S[O]??0);const I=O=>{const X=Math.round((S[O]??0)*1e4),tt=Math.round((S[O+1]??0)*1e4),it=Math.round((S[O+2]??0)*1e4);return`${X},${tt},${it}`},L=new Set,F=(O,X)=>{const tt=I(O),it=I(X);if(tt===it)return;const ct=tt<it?`${tt}|${it}`:`${it}|${tt}`;if(L.has(ct))return;L.add(ct);const Et=S[O]??0,V=S[O+1]??0,st=S[O+2]??0,ot=S[X]??0,at=S[X+1]??0,ut=S[X+2]??0;b?(r.push(b[0]*Et+b[4]*V+b[8]*st+b[12],b[1]*Et+b[5]*V+b[9]*st+b[13],b[2]*Et+b[6]*V+b[10]*st+b[14]),o.push(b[0]*ot+b[4]*at+b[8]*ut+b[12],b[1]*ot+b[5]*at+b[9]*ut+b[13],b[2]*ot+b[6]*at+b[10]*ut+b[14])):(r.push(Et,V,st),o.push(ot,at,ut)),a.push(A,y,P),l.push(E),c.push(v),d&&h.push(U,D,k)};for(let O=0;O<R;O++){const X=O*9,tt=O*9;(M[tt]??0)<.5&&F(X+3,X+6),(M[tt+1]??0)<.5&&F(X+6,X),(M[tt+2]??0)<.5&&F(X,X+3)}if(x.silhouette){u.setHex(x.silhouetteColorHex??x.colorHex);const O=u.r,X=u.g,tt=u.b,it=new Map;for(let Et=0;Et<R;Et++){const V=Et*9,st=S[V]??0,ot=S[V+1]??0,at=S[V+2]??0,ut=S[V+3]??0,gt=S[V+4]??0,vt=S[V+5]??0,dt=S[V+6]??0,xt=S[V+7]??0,Tt=S[V+8]??0,N=ut-st,Ut=gt-ot,Ot=vt-at,Ft=dt-st,J=xt-ot,ht=Tt-at,Q=Ut*ht-Ot*J,w=Ot*Ft-N*ht,T=N*J-Ut*Ft;for(const B of[0,3,6]){const z=I(V+B),Y=it.get(z);Y?(Y[0]+=Q,Y[1]+=w,Y[2]+=T):it.set(z,[Q,w,T])}}const ct=x.matrix?f.getNormalMatrix(x.matrix).elements:null;for(let Et=0;Et<S.length;Et+=3){const V=S[Et]??0,st=S[Et+1]??0,ot=S[Et+2]??0;b?e.push(b[0]*V+b[4]*st+b[8]*ot+b[12],b[1]*V+b[5]*st+b[9]*ot+b[13],b[2]*V+b[6]*st+b[10]*ot+b[14]):e.push(V,st,ot);const at=it.get(I(Et));if(at){let ut=at[0],gt=at[1],vt=at[2];if(ct){const xt=ct[0]*ut+ct[3]*gt+ct[6]*vt,Tt=ct[1]*ut+ct[4]*gt+ct[7]*vt,N=ct[2]*ut+ct[5]*gt+ct[8]*vt;ut=xt,gt=Tt,vt=N}const dt=Math.hypot(ut,gt,vt)||1;n.push(ut/dt,gt/dt,vt/dt)}else n.push(0,1,0);s.push(O,X,tt)}}}const m=new je;m.setAttribute("position",new Ze(t,3)),m.computeBoundingSphere();let p=null;e.length>0&&(p=new je,p.setAttribute("position",new Ze(e,3)),p.setAttribute("normal",new Ze(n,3)),p.setAttribute("a_color",new Ze(s,3)),p.computeBoundingSphere());const g=new yo;return g.setAttribute("position",new Ze([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("a_p0",new en(new Float32Array(r),3)),g.setAttribute("a_p1",new en(new Float32Array(o),3)),g.setAttribute("a_color",new en(new Float32Array(a),3)),g.setAttribute("a_thicknessScale",new en(new Float32Array(l),1)),g.setAttribute("a_maxDist",new en(new Float32Array(c),1)),d&&g.setAttribute("a_faceNormal",new en(new Float32Array(h),3)),g.instanceCount=r.length/3,g.boundingSphere=m.boundingSphere?m.boundingSphere.clone():new ui,{fill:m,hull:p,edges:g,dispose(){m.dispose(),p?.dispose(),g.dispose()}}}function po(i,t,e,n,s,r){t.addBox(-.26+.068*.5,r,s,.068,.114,.016),i.addBox(.26-.448*.5,r,s,.448,.114,.016),t.addBox(.26-.068*.5,n,e,.068,.114,.016),i.addBox(-.26+.448*.5,n,e,.448,.114,.016)}function Ki(i){return[-i[0],i[1],i[2]]}function Mt(i,t,e,n,s,r){i.addPoly([t,e,n,s],r);const o=r?[r[2],r[1],r[0],r[3]]:void 0;i.addPoly([Ki(s),Ki(n),Ki(e),Ki(t)],o)}function Ee(i,t,e,n,s){i.addPoly([t,e,n],s);const r=s?[s[1],s[0],s[2]]:void 0;i.addPoly([Ki(n),Ki(e),Ki(t)],r)}function o1(i,t){const e=new rt;e.addCylinderX(0,0,0,i,t,15),e.addCylinderX(0,0,0,i*.28,t+.014,10);const n=i*.29,s=i*.88,r=.022,o=(t+.016)*.5;for(let a=0;a<5;a++){const l=a/5*Math.PI*2,c=Math.cos(l),h=Math.sin(l),d=-h*r,u=c*r,f=c*n-d,m=h*n-u,p=c*n+d,g=h*n+u,_=c*s+d,x=h*s+u,S=c*s-d,M=h*s-u,R=[o,f,m],A=[o,p,g],y=[o,_,x],P=[o,S,M],E=[-o,f,m],v=[-o,p,g],b=[-o,_,x],U=[-o,S,M];e.addPoly([R,A,y,P]),e.addPoly([U,b,v,E]),e.addPoly([E,v,A,R]),e.addPoly([v,b,y,A]),e.addPoly([b,U,P,y]),e.addPoly([U,E,R,P])}return e}function $c(i,t,e,n,s,r,o,a,l){const c=(x,S)=>[x,t+n*S+r*a,e+s*S+o*a],g=x=>l?x:-x,_=(x,S,M,R,A)=>{const y=c(g(x),M),P=c(g(S),M),E=c(g(S),R),v=c(g(x),R);i.addPoly([y,P,E,v],A)};_(-.076,-.026,.055,.105,[!0,!1,!1,!0]),_(-.076,-.026,.105,.265,[!1,!0,!0,!0]),_(-.026,.076,.055,.105,[!0,!0,!0,!1])}function a1(i){const t=new _e,e=new _e;t.add(e);const n=[],s=[],r=At=>(n.push(At),At),o=At=>(s.push(At),At),a=new rt,l=new rt,c=new rt,h=new rt,d=new rt,u=new rt,f=new rt,m=new rt,p=new rt,g=new rt,_=[[0,.7,-1.894],[.34,.695,-1.864],[.51,.72,-1.785],[.765,.805,-1.46]],x=[[0,.875,-1.43],[.38,.87,-1.4],[.64,.855,-1.335],[.835,.845,-1.21]],S=[[0,.96,-.96],[.38,.955,-.935],[.66,.94,-.865],[.848,.905,-.82]],M=[[0,1.44,-.26],[.3,1.43,-.23],[.51,1.4,-.165],[.575,1.385,-.135]],R=[[0,1.48,.24],[.31,1.468,.24],[.505,1.432,.24],[.565,1.415,.24]],A=[[0,1.455,.9],[.3,1.445,.885],[.485,1.412,.86],[.542,1.392,.85]],y=[[0,1.405,1.29],[.28,1.395,1.265],[.46,1.365,1.21],[.515,1.35,1.175]],P=[[0,1.03,1.72],[.32,1.025,1.695],[.555,1.015,1.62],[.73,1.005,1.535]];for(let At=0;At<3;At++){const Jt=x[At],ae=x[At+1],be=_[At],Ae=_[At+1],wn=At===2;Jt&&ae&&be&&Ae&&Mt(a,Jt,ae,Ae,be,[!1,wn,!wn,!1]);const we=S[At],Mn=S[At+1];we&&Mn&&Jt&&ae&&Mt(a,we,Mn,ae,Jt,[wn,wn,!1,!1])}Mt(l,M[0],M[1],S[1],S[0],[!1,!1,!0,!1]),Mt(l,M[1],M[2],S[2],S[1],[!1,!0,!0,!1]),Mt(a,M[2],M[3],S[3],S[2],[!0,!0,!0,!1]);const E=[M,R,A,y];for(let At=0;At<E.length-1;At++){const Jt=E[At],ae=E[At+1];if(!Jt||!ae)continue;const be=At===0,Ae=At===E.length-2;Mt(a,ae[0],ae[1],Jt[1],Jt[0],[Ae,!1,be,!1]),Mt(a,ae[1],ae[2],Jt[2],Jt[1],[Ae,!0,be,!1])}Mt(l,P[0],P[1],y[1],y[0],[!0,!1,!1,!1]),Mt(l,P[1],P[2],y[2],y[1],[!0,!0,!1,!1]),Mt(a,P[2],P[3],y[3],y[2],[!0,!0,!0,!1]);const v=[M[3],[.573,1.392,-.04],R[3],[.562,1.412,.34],A[3],[.535,1.38,.96],[.522,1.36,1.11],y[3]],b=[S[3],[.854,.912,-.69],[.862,.946,.24],[.864,.954,.34],[.865,.995,.94],[.856,1.005,1.04],[.785,1.012,1.41],P[3]];Ee(a,M[2],v[1],v[0],[!1,!0,!0]),Mt(a,R[2],v[2],v[1],M[2],[!1,!0,!1,!0]),Ee(a,R[2],v[3],v[2],[!1,!0,!1]),Mt(a,A[2],v[4],v[3],R[2],[!1,!0,!1,!0]),Ee(a,A[2],v[5],v[4],[!1,!0,!1]),Ee(a,A[2],v[6],v[5],[!1,!0,!1]),Mt(a,y[2],v[7],v[6],A[2],[!0,!0,!1,!0]);const U=[!1,!0,!1,!0,!1,!0,!1];for(let At=0;At<7;At++){const Jt=b[At],ae=b[At+1],be=v[At],Ae=v[At+1];if(!(!Jt||!ae||!be||!Ae))if(U[At])Mt(l,ae,Jt,be,Ae,[!0,!0,!1,!0]);else{const wn=At>0&&U[At-1]===!0,we=At<6&&U[At+1]===!0;Mt(a,ae,Jt,be,Ae,[!0,!wn,!0,!we])}}const D=-1.132,k=1.318,I=.61,L=[[.838,.195,-1.48],[.858,.472,-1.445],[.865,.634,-1.265],[.865,.634,-.999],[.858,.472,-.819],[.828,.16,-.785]],F=[[.828,.16,.97],[.858,.472,1.005],[.865,.634,1.185],[.865,.634,1.451],[.858,.472,1.631],[.83,.22,1.665]],O=(At,Jt)=>{const ae=At.map(we=>[I,we[1],we[2]]);for(let we=0;we<At.length-1;we++){const Mn=At[we],Ys=At[we+1],Hl=ae[we],Gl=ae[we+1];Mn&&Ys&&Hl&&Gl&&Mt(c,Mn,Ys,Gl,Hl)}const be=[I,.305,Jt];for(let we=0;we<ae.length-1;we++){const Mn=ae[we],Ys=ae[we+1];Mn&&Ys&&Ee(c,be,Mn,Ys,[!1,!0,!1])}const Ae=ae[ae.length-1],wn=ae[0];Ae&&wn&&Ee(c,be,Ae,wn,[!1,!0,!1])};O(L,D),O(F,k);const X=[0,.65,-1.912],tt=[.34,.645,-1.878],it=[.51,.61,-1.805],ct=[.745,.63,-1.625],Et=[.835,.65,-1.43],V=[0,.505,-1.922],st=[.44,.505,-1.858],ot=[.555,.505,-1.805],at=[.77,.495,-1.615],ut=[0,.34,-1.91],gt=[.345,.345,-1.874],vt=[.53,.345,-1.805],dt=[.755,.34,-1.62],xt=[0,.275,-1.895],Tt=[.44,.275,-1.835],N=[.735,.275,-1.63],Ut=[0,.18,-1.855],Ot=[.44,.18,-1.805],Ft=[.72,.185,-1.625];Mt(a,_[0],_[1],tt,X,[!0,!1,!0,!1]),Mt(a,_[1],_[2],it,tt,[!0,!1,!0,!1]),Mt(h,_[2],_[3],ct,it),Mt(a,_[3],x[3],Et,ct,[!0,!0,!0,!1]),Mt(c,X,tt,st,V,[!0,!0,!1,!1]),Mt(a,tt,it,ot,st,[!1,!1,!1,!1]),Mt(a,it,ct,at,ot,[!1,!0,!1,!1]),Mt(a,ct,Et,L[1],at,[!0,!0,!0,!1]),Mt(c,V,st,gt,ut,[!1,!0,!0,!1]),Mt(a,st,ot,vt,gt,[!1,!1,!1,!1]),Mt(a,ot,at,dt,vt,[!1,!0,!1,!1]),Mt(a,at,L[1],L[0],dt,[!1,!0,!0,!1]),Mt(a,ut,gt,Tt,xt,[!1,!1,!0,!1]),Ee(a,gt,vt,Tt,[!1,!1,!1]),Mt(a,vt,dt,N,Tt,[!1,!0,!0,!1]),Ee(a,dt,L[0],N,[!1,!0,!1]),Mt(c,xt,Tt,Ot,Ut,[!0,!0,!0,!1]),Mt(a,Tt,N,Ft,Ot,[!0,!0,!0,!1]),Ee(a,N,L[0],Ft,[!1,!0,!0]);const J=[0,.725,1.86],ht=[.32,.725,1.852],Q=[.535,.725,1.825],w=[.775,.725,1.73],T=[.855,.74,1.555],B=[.825,.96,1.445],z=[0,.56,1.922],Y=[.34,.56,1.912],K=[.56,.56,1.878],yt=[.79,.555,1.745],St=[0,.23,1.882],ft=[.435,.235,1.86],Gt=[.64,.24,1.815],pt=[.78,.235,1.725],Dt=[0,.535,1.872],zt=[.31,.535,1.865],Vt=[0,.25,1.84],It=[.395,.25,1.825];Mt(a,J,ht,P[1],P[0],[!0,!1,!1,!1]),Mt(a,ht,Q,P[2],P[1],[!0,!1,!1,!1]),Mt(d,Q,w,P[3],P[2]),Mt(d,w,T,B,P[3]),Mt(a,z,Y,ht,J,[!0,!1,!0,!1]),Mt(a,Y,K,Q,ht,[!0,!1,!0,!1]),Mt(a,K,yt,w,Q,[!0,!0,!1,!1]),Mt(a,yt,F[4],T,w,[!0,!0,!1,!1]),Mt(a,Vt,It,zt,Dt,[!0,!0,!0,!1]),Mt(a,Dt,zt,Y,z,[!0,!0,!0,!1]),Mt(a,St,ft,It,Vt,[!0,!0,!0,!1]),Mt(a,It,ft,Y,zt,[!0,!0,!0,!0]),Mt(a,ft,Gt,K,Y,[!0,!1,!0,!0]),Mt(a,Gt,pt,yt,K,[!0,!0,!0,!1]),Mt(a,pt,F[5],F[4],yt,[!0,!0,!0,!1]),Mt(a,L[2],L[1],Et,x[3],[!0,!0,!0,!1]),Mt(a,L[3],L[2],x[3],b[0],[!0,!1,!0,!1]),Mt(a,L[4],L[3],b[0],b[1],[!0,!1,!0,!0]);const ne=[.867,.65,-.69],Zt=[.867,.67,.24],ue=[.867,.68,.34],H=[.867,.7,.94],Rt=[.818,.16,-.69],et=[.818,.16,.24],lt=[.818,.16,.34],Pt=[.818,.16,.94];Ee(a,ne,L[4],b[1],[!1,!1,!0]),Mt(a,Rt,L[5],L[4],ne,[!0,!0,!1,!0]),Mt(a,Zt,ne,b[1],b[2],[!0,!0,!1,!0]),Mt(a,ue,Zt,b[2],b[3],[!0,!1,!0,!1]),Mt(a,H,ue,b[3],b[4],[!0,!1,!1,!0]),Mt(a,et,Rt,ne,Zt,[!0,!0,!0,!0]),Mt(a,lt,et,Zt,ue,[!0,!1,!0,!1]),Mt(a,Pt,lt,ue,H,[!0,!1,!0,!0]),Mt(a,F[0],Pt,H,F[1],[!0,!0,!1,!0]);const bt=[.866,.722,1.26];Mt(a,F[2],F[1],H,bt,[!0,!1,!0,!1]),Mt(a,F[3],F[2],bt,T,[!0,!1,!0,!1]),Ee(a,F[4],F[3],T,[!0,!1,!0]),Mt(a,bt,H,b[4],b[5],[!0,!0,!0,!1]),Ee(a,bt,b[5],b[6],[!1,!1,!1]),Mt(a,T,bt,b[6],B,[!0,!1,!0,!1]),Ee(a,B,b[6],b[7],[!1,!0,!0]);for(const At of[-1,1])a.addBox(At*.885,.94,-.68,.065,.032,.052),a.addBox(At*.965,.975,-.655,.13,.088,.105);f.addPoly([[-.072,.256,1.845],[.072,.256,1.845],[.072,.292,1.849],[-.072,.292,1.849]]);const $t=(At,Jt)=>{const ae=(1-At)*(1-Jt)*ft[0]+At*(1-Jt)*Gt[0]+At*Jt*K[0]+(1-At)*Jt*Y[0],be=(1-At)*(1-Jt)*ft[1]+At*(1-Jt)*Gt[1]+At*Jt*K[1]+(1-At)*Jt*Y[1],Ae=(1-At)*(1-Jt)*ft[2]+At*(1-Jt)*Gt[2]+At*Jt*K[2]+(1-At)*Jt*Y[2];return[ae,be,Ae+.004]};Mt(f,$t(.32,.28),$t(.95,.28),$t(.95,.36),$t(.32,.36)),u.addBox(0,1.388,1.318,.24,.028,.018),po(m,p,-1.93,.425,1.872,.42);const fe=.1,Te=1.48,le=1.8,De=.165,Ve=.085,di=.03,Qi=[-De,Te,fe+Ve],Rn=[De,Te,fe+Ve],Pi=[De,Te,fe-Ve],ji=[-De,Te,fe-Ve],ts=[-De,le,fe+di],fi=[De,le,fe+di],es=[De,le,fe-di],pi=[-De,le,fe-di];p.addPoly([Qi,Rn,fi,ts]),p.addPoly([Pi,ji,pi,es]),p.addPoly([Rn,Pi,es,fi]),p.addPoly([ji,Qi,ts,pi]),p.addPoly([ts,fi,es,pi]),p.addPoly([ji,Pi,Rn,Qi]);const mi=le-Te,gi=Ve-di,kn=Math.hypot(mi,gi),Co=mi/kn,Po=-gi/kn,Io=gi/kn,Lo=mi/kn,Do=mi/kn,C=gi/kn,G=gi/kn,$=-mi/kn,j=.008;$c(g,Te,fe+Ve,Co,Po,Io,Lo,j,!0),$c(g,Te,fe-Ve,Do,C,G,$,j,!1);const W=[0,.165,-1.48],mt=[I,.165,-1.48],wt=[0,.16,-.785],Lt=[I,.16,-.785],Nt=[0,.16,.97],Xt=[I,.16,.97],qt=[0,.215,1.665],Bt=[I,.215,1.665];Mt(a,Ut,Ot,mt,W),Ee(a,Ot,Ft,mt),Ee(a,Ft,L[0],mt),Mt(a,W,mt,Lt,wt),Mt(a,wt,Lt,Xt,Nt),Mt(a,Lt,L[5],F[0],Xt),Mt(a,Nt,Xt,Bt,qt),Mt(a,qt,Bt,ft,St),Ee(a,Bt,Gt,ft),Ee(a,Bt,pt,Gt),Ee(a,Bt,F[5],pt);const te=oe([{builder:a,colorHex:q.SWIFT_GREEN,thicknessScale:1.05,silhouette:!0},{builder:l,colorHex:q.SWIFT_GLASS,thicknessScale:1,silhouette:!0,silhouetteColorHex:q.SWIFT_GREEN},{builder:c,colorHex:q.SWIFT_GRILLE,thicknessScale:.95,maxDist:28},{builder:h,colorHex:q.SWIFT_HEADLIGHT,thicknessScale:1.15},{builder:f,colorHex:q.REFLECTOR_RED,thicknessScale:.85,maxDist:22},{builder:m,colorHex:q.SWIFT_PLATE,thicknessScale:.88,maxDist:26},{builder:p,colorHex:q.SWIFT_L_BLUE,thicknessScale:1.1},{builder:g,colorHex:q.SWIFT_WHITE,thicknessScale:1.15}]);r(te.fill),te.hull&&r(te.hull),r(te.edges);const me=o(fn(0,i,!1));if(e.add(new _t(te.fill,me)),te.hull){const At=o(Fl(16777215,i,{thicknessScale:1.02,perVertexColor:!0})),Jt=new _t(te.hull,At);Jt.renderOrder=1,e.add(Jt)}const Re=o(Ue(16777215,i,{perInstanceColor:!0})),ve=new _t(te.edges,Re);ve.renderOrder=2,ve.frustumCulled=!1,e.add(ve);const ce=(At,Jt,ae)=>{const be=r(At.build()),Ae=o(fn(0,i,!1,!0));e.add(new _t(be,Ae));const wn=r(At.buildEdges()),we=o(Ue(Jt,i,ae)),Mn=new _t(wn,we);return Mn.renderOrder=2,Mn.frustumCulled=!1,e.add(Mn),{fillMat:Ae,edgeMat:we}},kt=ce(d,q.SIGNAL_RED_CRUISE,{thicknessScale:1.05}),Ne=ce(u,q.SIGNAL_RED_DIM,{kickWeight:.2,thicknessScale:.8}),ge=kt.edgeMat;let rn=null;const Yn=At=>{if(At===rn)return;rn=At;const Jt=kt.edgeMat.uniforms.u_color;Jt!==void 0&&Jt.value instanceof Wt&&Jt.value.setHex(At?q.SIGNAL_RED:q.SIGNAL_RED_CRUISE);const ae=kt.edgeMat.uniforms.u_thicknessScale;ae!==void 0&&(ae.value=At?1.55:1.05);const be=Ne.edgeMat.uniforms.u_color;be!==void 0&&be.value instanceof Wt&&be.value.setHex(At?q.SIGNAL_RED:q.SIGNAL_RED_DIM);const Ae=Ne.edgeMat.uniforms.u_thicknessScale;Ae!==void 0&&(Ae.value=At?1.45:.8)};Yn(!1);const Fe=.305,xe=o1(Fe,.195),on=r(xe.build()),an=o(fn(197896,i,!0)),Xe=r(xe.buildEdges()),qe=o(Ue(q.SWIFT_WHEEL,i,{kickWeight:.35,thicknessScale:.88})),is=[[-.76,Fe,D],[.76,Fe,D],[-.76,Fe,k],[.76,Fe,k]],Hn=[],Ku=new _e,Zu=new _e,kl=[Ku,Zu];for(let At=0;At<is.length;At++){const Jt=is[At];if(!Jt)continue;const ae=new _t(on,an),be=new _t(Xe,qe);if(be.frustumCulled=!1,ae.add(be),At<2){const Ae=kl[At];Ae.position.set(Jt[0],Jt[1],Jt[2]),Ae.add(ae),t.add(Ae)}else ae.position.set(Jt[0],Jt[1],Jt[2]),t.add(ae);Hn.push(ae)}return{root:t,bodyGroup:e,wheels:Hn,frontWheelPivots:kl,taillightMaterial:ge,setBraking:Yn,dispose(){for(const At of n)At.dispose();for(const At of s)At.dispose()}}}const Nu={0:{halfWidth:.85,halfLength:1.9,wheelRadius:.32,wheelWidth:.19,wheelX:.72,frontAxleZ:-1.18,rearAxleZ:1.18},1:{halfWidth:.9,halfLength:2.28,wheelRadius:.33,wheelWidth:.19,wheelX:.76,frontAxleZ:-1.36,rearAxleZ:1.34},2:{halfWidth:.96,halfLength:2.5,wheelRadius:.35,wheelWidth:.21,wheelX:.81,frontAxleZ:-1.48,rearAxleZ:1.44}},Jc={0:null,1:null,2:null},xl=new WeakMap;function Bl(i,t){const e=i.length,n=i[0],s=i[e-1];if(!n||!s)return[];if(t<=n.z)return n.pts.map(r=>[r[0],r[1]]);if(t>=s.z)return s.pts.map(r=>[r[0],r[1]]);for(let r=0;r<e-1;r++){const o=i[r],a=i[r+1];if(!(!o||!a)&&t>=o.z&&t<=a.z){const l=a.z-o.z,c=l>1e-6?(t-o.z)/l:0,h=Math.min(o.pts.length,a.pts.length),d=[];for(let u=0;u<h;u++){const f=o.pts[u],m=a.pts[u];f&&m&&d.push([f[0]+(m[0]-f[0])*c,f[1]+(m[1]-f[1])*c])}return d}}return s.pts.map(r=>[r[0],r[1]])}function Ou(i){let t=0,e=-1;for(let n=0;n<i.length;n++){const s=i[n];s&&s[0]>=e&&(e=s[0],t=n)}return t}function Zr(i,t,e){const n=Bl(i,t);if(n.length===0)return 0;const s=Ou(n),r=n[n.length-1],o=n[s];if(!r||!o)return 0;if(e<=1e-5)return r[1];if(e>=o[0])return o[1];for(let a=s;a<n.length-1;a++){const l=n[a],c=n[a+1];if(!(!l||!c)&&e<=l[0]+1e-6&&e>=c[0]-1e-6){const h=l[0]-c[0],d=h>1e-6?(l[0]-e)/h:0;return l[1]+(c[1]-l[1])*d}}return r[1]}function qr(i,t,e){const n=Bl(i,t);if(n.length===0)return 0;for(let r=0;r<n.length-1;r++){const o=n[r],a=n[r+1];if(!o||!a)continue;const l=Math.min(o[1],a[1]),c=Math.max(o[1],a[1]);if(e>=l-1e-6&&e<=c+1e-6){const h=a[1]-o[1],d=Math.abs(h)>1e-6?(e-o[1])/h:0;return o[0]+(a[0]-o[0])*Math.max(0,Math.min(1,d))}}const s=n[Ou(n)];return s?s[0]:0}function tr(i,t,e,n,s,r,o,a=.026,l=4){const c=Zr(t,e,0),h=Zr(t,s,0),d=s-e,u=h-c,f=o?d:-d,m=o?-u:u,p=Math.hypot(f,m)||1,g=f/p*a,_=m/p*a,x=[],S=[];for(let M=0;M<=l;M++){const R=-1+2*M/l,A=R*n,y=R*r,P=Zr(t,e,Math.abs(A)),E=Zr(t,s,Math.abs(y));x.push([A,P+g,e+_]),S.push([y,E+g,s+_])}for(let M=0;M<l;M++){const R=x[M],A=x[M+1],y=S[M],P=S[M+1];!R||!A||!y||!P||(o?i.addPoly([A,R,y,P],[!0,M===0,!0,M===l-1]):i.addPoly([R,A,P,y],[!0,M===l-1,!0,M===0]))}}function xs(i,t,e,n,s,r,o,a,l,c,h=.022){const d=qr(t,e,o)+h,u=qr(t,s,a)+h,f=qr(t,n,l)+h,m=qr(t,r,c)+h;i.addPoly([[u,a,s],[d,o,e],[f,l,n],[m,c,r]]),i.addPoly([[-d,o,e],[-u,a,s],[-m,c,r],[-f,l,n]])}function l1(i,t,e=10){const n=new rt;n.addCylinderX(0,0,0,i,t,e);const s=t*.5+.004,r=i*.58,o=i*.18,a=i*.07;for(const l of[-1,1]){const c=l*s,h=[];for(let d=0;d<8;d++){const u=d/8*Math.PI*2;h.push([c,Math.cos(u)*o,Math.sin(u)*o])}n.addPoly(l===1?h:[...h].reverse());for(let d=0;d<8;d++){const u=d/8*Math.PI*2,f=(d+1)/8*Math.PI*2,m=[c,Math.cos(u)*r,Math.sin(u)*r],p=[c,Math.cos(f)*r,Math.sin(f)*r],g=[c,Math.cos(f)*(r-.028),Math.sin(f)*(r-.028)],_=[c,Math.cos(u)*(r-.028),Math.sin(u)*(r-.028)];l===1?n.addPoly([m,p,g,_],[!0,!1,!1,!1]):n.addPoly([_,g,p,m],[!1,!1,!0,!1])}for(let d=0;d<4;d++){const u=d/4*Math.PI*2,f=Math.cos(u),m=Math.sin(u),p=-m*a,g=f*a,_=[c,f*o-p,m*o-g],x=[c,f*o+p,m*o+g],S=[c,f*r+p,m*r+g],M=[c,f*r-p,m*r-g];n.addPoly(l===1?[_,x,S,M]:[M,S,x,_])}}return n}function ua(i,t,e,n,s,r){const o=t[0],a=t[t.length-1],l=o.z,c=a.z,h=dt=>{const Tt=Bl(t,dt)[3]??[n,.9];return[Tt[0],Tt[1],dt]};for(let dt=0;dt<t.length-1;dt++){const xt=t[dt],Tt=t[dt+1],N=xt.pts.length;for(let Ut=3;Ut<N-1;Ut++){const Ot=xt.pts[Ut],Ft=xt.pts[Ut+1],J=Tt.pts[Ut],ht=Tt.pts[Ut+1],Q=[Ot[0],Ot[1],xt.z],w=[Ft[0],Ft[1],xt.z],T=[ht[0],ht[1],Tt.z],B=[J[0],J[1],Tt.z],z=Math.abs(w[0])<1e-4&&Math.abs(T[0])<1e-4;Mt(i,Q,w,T,B,[!0,!z,!0,!0])}}const d=e.wheelRadius+.048,u=e.wheelX-e.wheelWidth*.5-.065,f=dt=>[[n,s,dt-d],[n,e.wheelRadius+d*.44,dt-d*.89],[n,e.wheelRadius+d*.94,dt-d*.34],[n,e.wheelRadius+d*.94,dt+d*.34],[n,e.wheelRadius+d*.44,dt+d*.89],[n,s,dt+d]],m=f(e.frontAxleZ),p=f(e.rearAxleZ),g=(dt,xt)=>{const Tt=dt.map(Ut=>[u,Ut[1],Ut[2]]);for(let Ut=0;Ut<dt.length-1;Ut++)Mt(i,dt[Ut],dt[Ut+1],Tt[Ut+1],Tt[Ut],[!0,!1,!1,!1]);const N=[u,e.wheelRadius,xt];for(let Ut=0;Ut<Tt.length-1;Ut++)Ee(i,N,Tt[Ut],Tt[Ut+1],[!1,!0,!1]);Ee(i,N,Tt[Tt.length-1],Tt[0],[!1,!0,!1])};g(m,e.frontAxleZ),g(p,e.rearAxleZ);const _=[o.pts[1][0],o.pts[1][1],l],x=[o.pts[3][0],o.pts[3][1],l],S=[a.pts[1][0],a.pts[1][1],c],M=[a.pts[3][0],a.pts[3][1],c],R=h(m[0][2]),A=h(m[2][2]),y=h(m[3][2]),P=h(m[5][2]),E=h(p[0][2]),v=h(p[2][2]),b=h(p[3][2]),U=h(p[5][2]);Mt(i,m[0],_,x,R,[!0,!0,!0,!1]),Ee(i,m[1],m[0],R,[!0,!1,!1]),Mt(i,m[2],m[1],R,A,[!0,!1,!0,!1]),Mt(i,m[3],m[2],A,y,[!0,!1,!0,!1]),Mt(i,m[4],m[3],y,P,[!0,!1,!0,!1]),Ee(i,m[5],m[4],P,[!0,!1,!1]);const D=[n,s,r],k=h(r);Mt(i,D,m[5],P,k,[!0,!1,!0,!0]),Mt(i,p[0],D,k,E,[!0,!0,!0,!1]),Ee(i,p[1],p[0],E,[!0,!1,!1]),Mt(i,p[2],p[1],E,v,[!0,!1,!0,!1]),Mt(i,p[3],p[2],v,b,[!0,!1,!0,!1]),Mt(i,p[4],p[3],b,U,[!0,!1,!0,!1]),Ee(i,p[5],p[4],U,[!0,!1,!1]),Mt(i,S,p[5],U,M,[!0,!1,!0,!0]);const I=[0,o.pts[0][1],l],L=[0,o.pts[3][1],l],F=[0,o.pts[o.pts.length-1][1],l],O=[o.pts[4][0],o.pts[4][1],l];Mt(i,L,x,_,I,[!1,!0,!0,!1]),Mt(i,F,O,x,L,[!0,!0,!1,!1]);const X=[0,a.pts[0][1],c],tt=[0,a.pts[3][1],c],it=[0,a.pts[a.pts.length-1][1],c],ct=[a.pts[4][0],a.pts[4][1],c];Mt(i,X,S,M,tt,[!0,!0,!1,!1]),Mt(i,tt,M,ct,it,[!1,!0,!0,!1]);const Et=[0,s,m[0][2]],V=[u,s,m[0][2]],st=[0,s,m[5][2]],ot=[u,s,m[5][2]],at=[0,s,p[0][2]],ut=[u,s,p[0][2]],gt=[0,s,p[5][2]],vt=[u,s,p[5][2]];Mt(i,I,_,V,Et,[!1,!0,!1,!1]),Ee(i,_,m[0],V,[!0,!1,!1]),Mt(i,Et,V,ot,st,[!1,!1,!1,!1]),Mt(i,st,ot,ut,at,[!1,!1,!1,!1]),Mt(i,ot,m[5],p[0],ut,[!1,!0,!1,!1]),Mt(i,at,ut,vt,gt,[!1,!1,!1,!1]),Mt(i,gt,vt,S,X,[!1,!0,!1,!1]),Ee(i,vt,p[5],S,[!1,!0,!1])}function c1(i){const t=Nu[i],e=new rt,n=new rt,s=new rt,r=new rt,o=new rt,a=new rt;if(i===0){const x=[{z:-1.88,pts:[[0,.24],[.58,.25],[.74,.5],[.72,.72],[.56,.8],[0,.82]]},{z:-1.66,pts:[[0,.22],[.76,.23],[.81,.54],[.8,.82],[.7,.89],[0,.91]]},{z:-1.04,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.9],[.74,.96],[0,.98]]},{z:-.32,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.92],[.62,1.42],[0,1.46]]},{z:1.18,pts:[[0,.22],[.79,.23],[.82,.57],[.82,.96],[.6,1.38],[0,1.42]]},{z:1.72,pts:[[0,.24],[.75,.25],[.8,.58],[.79,.94],[.66,1],[0,1.02]]},{z:1.88,pts:[[0,.26],[.6,.27],[.74,.56],[.7,.82],[.58,.88],[0,.9]]}];ua(e,x,t,.83,.23,.22),e.addBox(0,.52,-1.902,.74,.16,.024),e.addBox(-.9,.96,-.6,.12,.08,.1),e.addBox(.9,.96,-.6,.12,.08,.1),tr(n,x,-.98,.62,-.4,.5,!0,.012,4),tr(n,x,1.66,.56,1.26,.46,!1,.012,4),xs(n,x,-.86,-.26,.18,.18,.95,.97,1.33,1.32,.012),xs(n,x,.26,.26,1.14,1.04,.97,.99,1.32,1.3,.012),s.addBox(-.54,.64,-1.9,.22,.11,.022),s.addBox(.54,.64,-1.9,.22,.11,.022),r.addBox(-.55,.72,1.9,.22,.14,.022),r.addBox(.55,.72,1.9,.22,.14,.022),po(o,a,-1.924,.4,1.918,.52)}else if(i===1){const x=[{z:-2.26,pts:[[0,.24],[.64,.25],[.78,.52],[.76,.74],[.6,.82],[0,.84]]},{z:-2,pts:[[0,.22],[.8,.23],[.86,.54],[.85,.84],[.74,.91],[0,.93]]},{z:-1.1,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.91],[.78,.97],[0,.99]]},{z:-.34,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.93],[.66,1.4],[0,1.44]]},{z:.72,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.95],[.64,1.39],[0,1.43]]},{z:1.48,pts:[[0,.23],[.82,.24],[.86,.58],[.86,.97],[.76,1],[0,1.02]]},{z:2.1,pts:[[0,.25],[.76,.26],[.82,.6],[.82,.93],[.7,.96],[0,.98]]},{z:2.26,pts:[[0,.27],[.64,.28],[.76,.58],[.74,.84],[.62,.9],[0,.92]]}];ua(e,x,t,.87,.23,.26),e.addBox(0,.54,-2.282,.84,.16,.024),e.addBox(-.95,.97,-.68,.13,.08,.1),e.addBox(.95,.97,-.68,.13,.08,.1),tr(n,x,-1.04,.66,-.42,.54,!0,.012,4),tr(n,x,1.42,.63,.8,.52,!1,.012,4),xs(n,x,-.9,-.28,.22,.22,.95,.96,1.31,1.32,.012),xs(n,x,.3,.3,1.22,.78,.96,.98,1.32,1.3,.012),s.addBox(-.58,.66,-2.28,.26,.11,.022),s.addBox(.58,.66,-2.28,.26,.11,.022),r.addBox(-.58,.74,2.28,.26,.13,.022),r.addBox(.58,.74,2.28,.26,.13,.022),po(o,a,-2.304,.4,2.298,.54)}else{const x=[{z:-2.48,pts:[[0,.26],[.72,.27],[.84,.56],[.84,.86],[.74,.96],[0,.98]]},{z:-2.22,pts:[[0,.24],[.86,.25],[.91,.58],[.91,.96],[.82,1.06],[0,1.08]]},{z:-1.52,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.06],[.86,1.14],[0,1.16]]},{z:-.92,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.1],[.82,1.92],[0,1.98]]},{z:2.34,pts:[[0,.25],[.89,.26],[.93,.62],[.94,1.12],[.82,1.94],[0,1.98]]},{z:2.48,pts:[[0,.28],[.78,.29],[.88,.62],[.88,1.1],[.78,1.88],[0,1.92]]}];ua(e,x,t,.93,.25,-.05),e.addBox(0,.62,-2.502,.96,.22,.024),e.addBox(-1.02,1.24,-1.16,.14,.2,.1),e.addBox(1.02,1.24,-1.16,.14,.2,.1),tr(n,x,-1.46,.72,-.98,.68,!0,.012,4);const S=2.488,M=.46,R=1.84,A=.73;e.addPoly([[-A,M,S],[0,M,S],[0,R,S],[-A,R,S]]),e.addPoly([[0,M,S],[A,M,S],[A,R,S],[0,R,S]]),e.addBox(.085,1.02,2.502,.036,.14,.024);for(const y of[-1,1])e.addBox(y*.75,.68,2.498,.055,.075,.024),e.addBox(y*.75,1.62,2.498,.055,.075,.024);n.addPoly([[-.65,1.22,2.494],[-.075,1.22,2.494],[-.075,1.75,2.494],[-.63,1.75,2.494]]),n.addPoly([[.075,1.22,2.494],[.65,1.22,2.494],[.63,1.75,2.494],[.075,1.75,2.494]]),xs(n,x,-1.36,-.88,-.18,-.18,1.12,1.14,1.78,1.8,.012),xs(n,x,.08,.08,2.1,2.1,1.18,1.18,1.78,1.78,.012),s.addBox(-.64,.72,-2.5,.24,.14,.022),s.addBox(.64,.72,-2.5,.24,.14,.022),r.addBox(-.72,.9,2.5,.16,.34,.022),r.addBox(.72,.9,2.5,.16,.34,.022),po(o,a,-2.524,.44,2.518,.37)}const l=l1(t.wheelRadius,t.wheelWidth,10),c=oe([{builder:n,colorHex:q.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:s,colorHex:q.HEADLIGHT,thicknessScale:1.45},{builder:r,colorHex:q.SIGNAL_RED,thicknessScale:1.45},{builder:o,colorHex:q.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:a,colorHex:q.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]),h=oe([{builder:n,colorHex:q.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:s,colorHex:7767705,thicknessScale:.92,maxDist:65},{builder:r,colorHex:8004658,thicknessScale:.92,maxDist:65},{builder:o,colorHex:q.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:a,colorHex:q.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]),d=e.build(),u=d.getAttribute("position").array,f=c.fill.getAttribute("position").array,m=new Float32Array(u.length+f.length);m.set(u,0),m.set(f,u.length);const p=new je;p.setAttribute("position",new ke(m,3)),p.computeBoundingSphere(),c.fill.dispose(),c.hull?.dispose(),h.fill.dispose(),h.hull?.dispose();const g=[{builder:l,colorHex:16777215,matrix:new de().makeTranslation(-t.wheelX,t.wheelRadius,t.frontAxleZ)},{builder:l,colorHex:16777215,matrix:new de().makeTranslation(t.wheelX,t.wheelRadius,t.frontAxleZ)},{builder:l,colorHex:16777215,matrix:new de().makeTranslation(-t.wheelX,t.wheelRadius,t.rearAxleZ)},{builder:l,colorHex:16777215,matrix:new de().makeTranslation(t.wheelX,t.wheelRadius,t.rearAxleZ)}],_=oe(g);return _.hull?.dispose(),{bodyFill:d,bodyAndTrimFill:p,bodyEdges:e.buildEdges(),trimEdges:c.edges,trimLightsOffEdges:h.edges,wheelFill:l.build(),wheelEdges:l.buildEdges(),parkedWheelsFill:_.fill,parkedWheelsEdges:_.edges}}function h1(i){const t=Jc[i];if(t!==null)return t;const e=c1(i);return Jc[i]=e,e}function u1(i){const t=xl.get(i);if(t!==void 0)return t;const e=Ci(),n=e.npcCars.map(r=>({hull:Fl(r,i,{kickWeight:.35,thicknessScale:.8}),edges:Ue(r,i,{kickWeight:.35,thicknessScale:.78})})),s={blackFill:fn(0,i,!1),blackFillDouble:fn(0,i,!0),trimEdges:Ue(16777215,i,{perInstanceColor:!0}),wheelEdges:Ue(e.npcWheel,i,{kickWeight:.2,thicknessScale:.7,maxDist:44}),bodyBySlot:n};return xl.set(i,s),s}function d1(i,t){const e=xl.get(i);if(e===void 0)return;for(let s=0;s<e.bodyBySlot.length;s++){const r=e.bodyBySlot[s],o=t.npcCars[s]??t.npcCars[0];if(!r)continue;const a=r.hull.uniforms.u_color;a!==void 0&&a.value instanceof Wt&&a.value.setHex(o);const l=r.edges.uniforms.u_color;l!==void 0&&l.value instanceof Wt&&l.value.setHex(o)}const n=e.wheelEdges.uniforms.u_color;n!==void 0&&n.value instanceof Wt&&n.value.setHex(t.npcWheel)}function Is(i,t,e,n=!1){const s=Nu[i],r=h1(i),o=u1(e),a=(t%o.bodyBySlot.length+o.bodyBySlot.length)%o.bodyBySlot.length,l=o.bodyBySlot[a],c=n?r.trimLightsOffEdges:r.trimEdges,h=new _e,d=new _e;h.add(d),d.add(new _t(r.bodyAndTrimFill,o.blackFill));const u=new _t(r.bodyFill,l.hull);u.renderOrder=1,d.add(u);const f=new _t(r.bodyEdges,l.edges);f.renderOrder=2,f.frustumCulled=!1,d.add(f);const m=new _t(c,o.trimEdges);m.renderOrder=2,m.frustumCulled=!1,d.add(m);const p=[],g=new _e,_=new _e,x=[g,_];if(n){d.add(new _t(r.parkedWheelsFill,o.blackFillDouble));const R=new _t(r.parkedWheelsEdges,o.wheelEdges);R.renderOrder=2,R.frustumCulled=!1,d.add(R)}else{const R=[[-s.wheelX,s.wheelRadius,s.frontAxleZ],[s.wheelX,s.wheelRadius,s.frontAxleZ],[-s.wheelX,s.wheelRadius,s.rearAxleZ],[s.wheelX,s.wheelRadius,s.rearAxleZ]];for(let A=0;A<R.length;A++){const y=R[A];if(!y)continue;const P=new _t(r.wheelFill,o.blackFillDouble),E=new _t(r.wheelEdges,o.wheelEdges);if(E.renderOrder=2,E.frustumCulled=!1,P.add(E),A<2){const v=x[A];v.position.set(y[0],y[1],y[2]),v.add(P),h.add(v)}else P.position.set(y[0],y[1],y[2]),h.add(P);p.push(P)}}const S=Math.abs(s.frontAxleZ),M=Math.abs(s.rearAxleZ);return{root:h,bodyGroup:d,wheels:p,frontWheelPivots:x,halfWidth:s.halfWidth,halfLength:s.halfLength,lf:S,lr:M,wheelbase:S+M,wheelRadius:s.wheelRadius}}const da=9.81,Qc=4;function An(i,t,e){return i<t?t:i>e?e:i}function Ms(i,t,e){const n=An((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Ml(i,t,e,n,s,r,o,a,l){const c=r-i,h=o,d=Math.abs(t),u=Math.abs(e);return!(Math.abs(c)>=a+n*d+s*u||Math.abs(h)>=l+n*u+s*d||Math.abs(c*t+h*e)>=n+a*d+l*u||Math.abs(c*e-h*t)>=s+a*u+l*d)}function jc(i,t,e,n,s,r,o,a,l,c,h,d){const u=o-i,f=a-t,m=Math.abs(e*l+n*c),p=Math.abs(n*l-e*c);return!(Math.abs(u*e+f*n)>=s+h*m+d*p||Math.abs(u*n-f*e)>=r+h*p+d*m||Math.abs(u*l+f*c)>=h+s*m+r*p||Math.abs(u*c-f*l)>=d+s*p+r*m)}class f1{state={x:Kt.START_LANE_X,yaw:0,vx:0,vy:0,yawRate:0,steerAngle:0,visualSteerAngle:0,worldVx:0,worldForwardSpeed:0,travelDelta:0,gear:1,shiftTimer:0,isShifting:!1,ax:0,ay:0,bodyRoll:0,bodyPitch:0,tireSlip:0,wheelSpin:0,cosYaw:1,sinYaw:0};rollVel=0;pitchVel=0;steerHoldTime=0;lastSteerDir=0;launchPhase=0;clutchLurchTimer=0;mass=Ht.BICYCLE.MASS_KG;lf=Ht.BICYCLE.LF_M;lr=Ht.BICYCLE.LR_M;wheelbase=Ht.BICYCLE.LF_M+Ht.BICYCLE.LR_M;iz=Ht.BICYCLE.IZ_KGM2;cgHeight=Ht.BICYCLE.CG_HEIGHT_M;weightN=Ht.BICYCLE.MASS_KG*da;fzFrontStatic=Ht.BICYCLE.MASS_KG*da*(Ht.BICYCLE.LR_M/(Ht.BICYCLE.LF_M+Ht.BICYCLE.LR_M));fzRearStatic=Ht.BICYCLE.MASS_KG*da*(Ht.BICYCLE.LF_M/(Ht.BICYCLE.LF_M+Ht.BICYCLE.LR_M));reset(t=Kt.START_LANE_X){const e=this.state;e.x=t,e.yaw=0,e.vx=0,e.vy=0,e.yawRate=0,e.steerAngle=0,e.visualSteerAngle=0,e.worldVx=0,e.worldForwardSpeed=0,e.travelDelta=0,e.gear=1,e.shiftTimer=0,e.isShifting=!1,e.ax=0,e.ay=0,e.bodyRoll=0,e.bodyPitch=0,e.tireSlip=0,e.wheelSpin=0,e.cosYaw=1,e.sinYaw=0,this.rollVel=0,this.pitchVel=0,this.steerHoldTime=0,this.lastSteerDir=0,this.launchPhase=0,this.clutchLurchTimer=0}stopImmediately(){const t=this.state;t.vx=0,t.vy=0,t.yawRate=0,t.worldVx=0,t.worldForwardSpeed=0,t.travelDelta=0,t.ax=0,t.ay=0,t.tireSlip=0}step(t,e,n){const s=this.state,r=Math.max(1e-4,Math.min(t,.05)),o=r/Qc,a=Ht.BICYCLE.MU_FRONT,l=Ht.BICYCLE.MU_REAR,c=Ht.BICYCLE.PACEJKA_B_FRONT,h=Ht.BICYCLE.PACEJKA_B_REAR,d=Ht.BICYCLE.PACEJKA_C,u=Ht.BICYCLE.MAX_YAW_RAD,f=Ht.BICYCLE.DRIFT_MAX_YAW_RAD,m=e>0?1:e<0?-1:0;m!==0&&m===this.lastSteerDir&&s.vx>8?this.steerHoldTime=Math.min(1.2,this.steerHoldTime+r):m!==0?(this.steerHoldTime=0,this.lastSteerDir=m):(this.steerHoldTime=Math.max(0,this.steerHoldTime-r*2.5),this.steerHoldTime===0&&(this.lastSteerDir=0));const p=Ms(.24,.62,this.steerHoldTime),g=n&&m!==0&&s.vx>10?.85:0,_=Math.max(p,g),x=u+(f-u)*Math.max(_,s.tireSlip);let S=0,M=0,R=0,A=0;for(let O=0;O<Qc;O++){const X=s.vx;let tt=0;if(n){s.shiftTimer=0,this.clutchLurchTimer=0;const J=Ht.BRAKE_DECEL_MS2;s.vx=Math.max(0,s.vx-J*o),tt=s.vx>.01?-J:0,s.vx<.2&&(this.launchPhase=0);const ht=s.vx*3.6;let Q=1;for(let w=0;w<Ht.GEARS.length;w++){const T=Ht.GEARS[w];T&&ht>T.maxKmh*.85&&w<Ht.GEARS.length-1&&(Q=w+2)}s.gear=Q}else{const J=38e-5*s.vx*s.vx+(s.vx>.1?.14:0);if(s.shiftTimer>0)s.shiftTimer=Math.max(0,s.shiftTimer-o),tt=-(J+1.25),s.vx=Math.max(0,s.vx+tt*o),s.shiftTimer===0&&(this.clutchLurchTimer=.15,this.pitchVel+=.14);else{const ht=Ht.GEARS[s.gear-1]??Ht.GEARS[Ht.GEARS.length-1];let Q=ht.accelMs2;if(s.gear===1&&s.vx<3.6){this.launchPhase+=o;const T=1-Ms(1.2,3.6,s.vx),B=.78+.34*Math.sin(this.launchPhase*18);Q*=1+(B-1)*T}if(this.clutchLurchTimer>0&&(this.clutchLurchTimer=Math.max(0,this.clutchLurchTimer-o),Q*=1.18),tt=Q-J,s.vx=Math.min(Ht.MAX_SPEED_MS,Math.max(0,s.vx+tt*o)),s.vx*3.6>=ht.maxKmh&&s.gear<Ht.GEARS.length){s.gear++;const T=(Math.random()-.35)*.1;s.shiftTimer=Ht.SHIFT_PAUSE_SEC+T}}}const it=(s.vx-X)/o;M=it;const ct=An(24/(s.vx*s.vx+56)+.022,.037,.44),Et=Math.min(.46,ct*(1+.58*_)),V=Math.min(.52,Math.max(Et*2.2,.18));let st=0,ot=Et*7.8;if(e!==0){const J=e*s.yaw<0&&Math.abs(s.yaw)>.03;let ht=1;if(e*s.yaw>0){const w=Math.abs(s.yaw);w>x*.7&&(ht=An(1-(w-x*.7)/(x*.3),0,1))}const Q=J?Math.min(V,Et*1.45):Et;st=e*Q*ht,e*s.steerAngle<0&&(ot=Q*13.5)}else{const J=Ms(.6,3.2,s.vx);if(J>.001){const ht=Math.max(s.vx,7.5),w=(this.wheelbase+.0022*s.vx*s.vx)/ht*(-2.4*s.yaw-Ht.BICYCLE.AUTO_STRAIGHT_KD*s.yawRate),T=Math.min(V,Et*.7);st=An(w,-T,T)*J}ot=Math.max(Et*8.5,.5)}const at=ot*o,ut=st-s.steerAngle;Math.abs(ut)<=at?s.steerAngle=st:s.steerAngle+=Math.sign(ut)*at,s.steerAngle=An(s.steerAngle,-V,V);const gt=s.vx/this.wheelbase*Math.tan(s.steerAngle),vt=gt*this.lr,dt=Ms(2,5.5,s.vx);let xt=0;if(dt>1e-4){const J=Math.max(s.vx,3.5),ht=s.steerAngle-Math.atan2(s.vy+this.lf*s.yawRate,J),Q=-Math.atan2(s.vy-this.lr*s.yawRate,J),w=An(it,-8.5,6),T=this.mass*this.cgHeight/this.wheelbase*w,B=An(this.fzFrontStatic-T,.28*this.weightN,.76*this.weightN),z=An(this.fzRearStatic+T,.24*this.weightN,.72*this.weightN),Y=n&&s.vx>2.5?.9:1,K=n&&s.vx>2.5?.86:1,yt=1-.15*_,St=a*Y*B*Math.sin(d*Math.atan(c*ht)),ft=l*K*yt*z*Math.sin(d*Math.atan(h*Q)),Gt=Math.cos(s.steerAngle);xt=(St*Gt+ft)/this.mass;const Dt=xt-s.vx*s.yawRate,zt=(this.lf*St*Gt-this.lr*ft)/this.iz,Vt=s.vy+Dt*o,It=s.yawRate+zt*o,ne=Math.abs(St*Math.sin(s.steerAngle))/this.mass;!n&&s.vx>2&&(s.vx=Math.max(0,s.vx-ne*o)),s.vy=vt+(Vt-vt)*dt,s.yawRate=gt+(It-gt)*dt;const Zt=Math.max(Math.abs(ht),Math.abs(Q)),ue=Ms(.048,.135,Zt)*dt;ue>A&&(A=ue)}else s.vy=vt,s.yawRate=gt,xt=s.vx*gt;R=xt,s.yaw+=s.yawRate*o;const Tt=f+.1;s.yaw>Tt?(s.yaw=Tt,s.yawRate>0&&(s.yawRate*=.5)):s.yaw<-Tt&&(s.yaw=-Tt,s.yawRate<0&&(s.yawRate*=.5));const N=Math.cos(s.yaw),Ut=Math.sin(s.yaw),Ot=s.vx*Ut+s.vy*N,Ft=Math.max(0,s.vx*N-s.vy*Ut);s.x+=Ot*o,S+=Ft*o,s.cosYaw=N,s.sinYaw=Ut,s.worldVx=Ot,s.worldForwardSpeed=Ft}s.travelDelta=S,s.isShifting=s.shiftTimer>0,s.wheelSpin+=s.vx/Ht.BICYCLE.WHEEL_RADIUS_M*r;const y=1+.75*Ms(10,35,s.vx);s.visualSteerAngle=An(s.steerAngle*y,-.52,.52);const P=1-Math.exp(-r*14);s.ax+=(M-s.ax)*P,s.ay+=(R-s.ay)*P,s.tireSlip+=(A-s.tireSlip)*(1-Math.exp(-r*10));const E=An(s.ay*.0125,-.145,.145),v=7.6,U=v*v*(E-s.bodyRoll)-2*.56*v*this.rollVel;this.rollVel+=U*r,s.bodyRoll+=this.rollVel*r;const D=An(s.ax,-14,6.5),k=An(D*.0054,-.072,.036),I=8,F=I*I*(k-s.bodyPitch)-2*.58*I*this.pitchVel;return this.pitchVel+=F*r,s.bodyPitch+=this.pitchVel*r,s}}function p1(i,t,e){return i<t?t:i>e?e:i}function m1(i,t,e){return i+(t-i)*e}function g1(i,t){return i+Math.random()*(t-i)}function _1(){return Math.random()*2147483647|0}function th(i,t){return t==="S"||t==="N"?!0:t==="W"?i.W!==null:i.E!==null}function eh(i){return i==="WIDE_2X2"?7.6:i==="WIDE_PARKING"?6.8:4.6}function S1(i){const t=i.directive??"AUTO",e=i.district??0,n=i.isTutorialHazard?M1(i.armS):x1(i.armS,i.armN,i.lastConnectorKind,i.intensity,t)??v1(i.armS,i.armN,i.lastConnectorKind,i.intensity);return E1(n,i.id,i.cursorDist,i.intensity,e)}function x1(i,t,e,n,s){if(s==="AUTO")return null;if(s==="RAILWAY_CLOSING")return e==="RAILWAY"?null:{connectorKind:"RAILWAY",arms:{S:i,N:i,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:"closing"};if(s==="AMBER_TRAP"){const r=i==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null,forceFlashingAmber:!0,forceSubordinateBackup:!0}}if(s==="CROSSWALK_SIGNAL"){const r=i==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null,forceFlashingAmber:!1,forceCrosswalk:!0}}if(s==="EQUAL_RIGHT_HAND"&&i==="NARROW_1X1"&&t==="NARROW_1X1")return{connectorKind:Math.random()<.6?"JUNCTION_PLUS":"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:Math.random()<.6?"NARROW_1X1":null,E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s==="BREATHER_PRIORITY"){if((i==="WIDE_2X2"&&t==="WIDE_PARKING"||i==="WIDE_PARKING"&&t==="WIDE_2X2")&&Math.random()<.45)return{connectorKind:"SEAMLESS_PARKING",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};const r=i==="NARROW_1X1"?"NARROW_1X1":"WIDE_PARKING",o=Math.random(),a=o<.45?"JUNCTION_PLUS":o<.72?"JUNCTION_T_LEFT":"JUNCTION_T_RIGHT";return{connectorKind:a,arms:{S:i,N:t,W:a==="JUNCTION_T_RIGHT"?null:r,E:a==="JUNCTION_T_LEFT"?null:r},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return null}function M1(i){if(Math.random()<.5)return{connectorKind:"RAILWAY",arms:{S:i,N:i,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:"closing"};const t=i==="WIDE_2X2"&&Math.random()<.35?"WIDE_PARKING":i;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}}function v1(i,t,e,n){const s=Math.random();if(i==="WIDE_PARKING"&&t==="NARROW_1X1")return s<.34?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.62?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"NARROW_1X1",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.78?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"WIDE_2X2",E:null},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.9?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null};if(i==="NARROW_1X1"&&t!=="NARROW_1X1")return s<.72?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}:s<.86?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(i==="NARROW_1X1"&&t==="NARROW_1X1"){if(s<.28){const r=Math.random();return r<.55?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:r<.8?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.58){const r=Math.random()<.55?"WIDE_2X2":"WIDE_PARKING";return{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:r,E:r},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.55?"stop":"yield",railwayInitialState:null}}if(s<.88){const r=Math.random();return r<.4?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return e!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:fa(n)}:{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(i==="WIDE_2X2"&&t==="WIDE_PARKING"||i==="WIDE_PARKING"&&t==="WIDE_2X2"){if(s<.42&&e!=="SEAMLESS_PARKING")return{connectorKind:"SEAMLESS_PARKING",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s<.68){const r=Math.random()<.5?"WIDE_2X2":"WIDE_PARKING",o=Math.random()<.45?"NARROW_1X1":r;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:o},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.88){const r=Math.random();return r<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_PARKING",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}if(i==="WIDE_PARKING"&&t==="WIDE_PARKING"){if(s<.28)return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_PARKING",E:"WIDE_PARKING"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s<.56){const r=Math.random();return r<.34?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.68?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"NARROW_1X1",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.74){const r=Math.random()<.5;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r?"NARROW_1X1":"WIDE_2X2",E:r?"WIDE_2X2":"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:r?["S","E"]:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}}return s<.9||e==="RAILWAY"?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.6?"stop":"yield",railwayInitialState:null}:{connectorKind:"RAILWAY",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:fa(n)}}if(s<.36){const r=Math.random()<.65?"WIDE_2X2":"WIDE_PARKING",o=Math.random()<.25?"NARROW_1X1":r;return{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:r,E:o},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.68){const r=Math.random();return r<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"NARROW_1X1",E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return s<.84&&e!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:fa(n)}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}function fa(i){const t=Math.random(),e=m1(.55,.78,i);return t>e?"open":Math.random()<.65?"closing":"closed"}function E1(i,t,e,n,s){const r=i.connectorKind;let o=i.arms;r==="JUNCTION_PLUS"?(o.W===null||o.E===null)&&(o={S:o.S,N:o.N,W:o.W??"NARROW_1X1",E:o.E??"NARROW_1X1"}):r==="JUNCTION_T_LEFT"?(o.W===null||o.E!==null)&&(o={S:o.S,N:o.N,W:o.W??"NARROW_1X1",E:null}):r==="JUNCTION_T_RIGHT"?(o.W!==null||o.E===null)&&(o={S:o.S,N:o.N,W:null,E:o.E??"NARROW_1X1"}):(o.W!==null||o.E!==null)&&(o={S:o.S,N:o.N,W:null,E:null});let a=i.control,l=i.priorityPair,c=r==="RAILWAY"?i.railwayInitialState??"closing":null;r==="RAILWAY"||r==="SEAMLESS_PARKING"?(a="NONE",l=null):a==="NONE"?(a="PRIORITY_PAIR",l=["S","N"]):a==="EQUAL_RIGHT_HAND"?o.S==="NARROW_1X1"&&o.N==="NARROW_1X1"&&(o.W===null||o.W==="NARROW_1X1")&&(o.E===null||o.E==="NARROW_1X1")?l=null:(a="PRIORITY_PAIR",l=["S","N"]):a==="SIGNALIZED"?l=null:(l===null||l[0]===l[1]||!th(o,l[0])||!th(o,l[1]))&&(l=["S","N"]);let h=null,d=!1,u=!1,f=!1;if(a==="SIGNALIZED"){const D=s===2?.42:.24;f=i.forceFlashingAmber!==void 0?i.forceFlashingAmber:Math.random()<D;const k=Math.max(Yt[o.S].roadClass,Yt[o.N].roadClass),I=Math.max(o.W!==null?Yt[o.W].roadClass:0,o.E!==null?Yt[o.E].roadClass:0);if(l=(i.forceSubordinateBackup?!1:k>I?!0:I>k?!1:Math.random()<.5)||o.W===null||o.E===null?["S","N"]:["W","E"],f){const F=l[0]==="S"||l[1]==="S";h=F?null:"yield",d=!F&&o.W!==null,u=!F&&o.E!==null}}else if(a==="NONE")h=null,d=!1,u=!1;else if(a==="EQUAL_RIGHT_HAND")h=null,d=!1,u=o.E!==null;else if(l!==null){const D=l[0],k=l[1];D==="S"||k==="S"?(h=null,d=!1,u=D==="E"||k==="E"):(h=i.preferredSubordinateSign,d=o.W!==null&&(D==="W"||k==="W"),u=o.E!==null&&(D==="E"||k==="E"))}let m,p=!1,g=!1,_,x;if(r==="RAILWAY")m=3.8,p=!1,g=!1,_=6,x=4;else if(r==="SEAMLESS_PARKING")m=3,p=!1,g=!1,_=3,x=3;else{const D=o.W!==null?eh(o.W):0,k=o.E!==null?eh(o.E):0;m=Math.max(D,k,4.6);const I=a==="SIGNALIZED"?.85:s===1?.62:.45;p=i.forceCrosswalk?!0:Math.random()<I,g=i.forceCrosswalk?!0:Math.random()<I,_=p?12.5:3,x=g?12.5:3}const S=_+m*2+x,M=-(_+m),R=e,A=R+S;let y=0;if(r!=="RAILWAY"&&r!=="SEAMLESS_PARKING"){const D=1+n*2.15+g1(-.25,.35);y=p1(Math.round(D),1,3)}const P=n<.35?12:n<.72?10:8,E=a==="PRIORITY_PAIR"&&l!==null&&!(l[0]==="S"&&l[1]==="N"||l[0]==="N"&&l[1]==="S"||l[0]==="W"&&l[1]==="E"||l[0]==="E"&&l[1]==="W"),v=a==="PRIORITY_PAIR"&&l!==null&&(E||Math.random()<.28);let b=0;return r==="RAILWAY"&&(b=Math.random()<.45?3:0),{kind:"connector",id:t,connectorKind:r,arms:o,control:a,priorityPair:l,playerSubordinateSign:h,yieldToWest:d,yieldToEast:u,crosswalkSouth:p,crosswalkNorth:g,showT6Plate:v,railwayInitialState:c,railwayTracks:1,railwayG1Count:b,isBrakeHazard:c!==null&&c!=="open"||h!==null||u||d,crossTrafficCount:y,signalCycleBeats:P,signalFlashingAmber:f,startDist:R,endDist:A,length:S,southApron:_,northApron:x,crossHalfZ:m,centerLocalZ:M,seed:_1()}}function cn(i,t,e){return i<t?t:i>e?e:i}function vs(i,t,e){return i+(t-i)*e}class Uu{difficulty={intensity:0,tier:1,wave:.45,district:0,loopLevel:0,phase:"CRUISE",activeSetPiece:"NONE",maxMovingCars:5,carSpawnRate:.85,formationChance:.14,oncomingCarBias:.46,maxKukuriniarze:3,kukSpawnRate:1,oncomingKukChance:.12,kukSpeedScale:1};musicState={district:0,phase:"CRUISE",tension:.2,loopLevel:0,transitionSeq:0,peakSeq:0};scenarioOrder={kind:"NONE",targetRouteDist:0};phase="CRUISE";phaseStartDist=0;phaseTargetDist=210;stress=.2;smoothTension=.2;activeSetPiece="NONE";lastSetPiece="NONE";setPieceConnectorIssued=!1;setPieceRoadIssued=!1;timeSinceLastHit=0;droughtCooldown=0;leftLaneSeconds=0;hardBrakeReliefDist=0;wasSlowAfterBrake=!1;streakCount=0;streakTimer=0;lastScore=0;lastTravelDist=0;districtOffset=0;lastConnectorWasHardHazard=!1;pendingRailwayBaitRouteDist=-1;reset(){this.phase="CRUISE",this.phaseStartDist=0,this.phaseTargetDist=210,this.stress=.18,this.smoothTension=.18,this.activeSetPiece="NONE",this.lastSetPiece="NONE",this.setPieceConnectorIssued=!1,this.setPieceRoadIssued=!1,this.timeSinceLastHit=0,this.droughtCooldown=0,this.leftLaneSeconds=0,this.hardBrakeReliefDist=0,this.wasSlowAfterBrake=!1,this.streakCount=0,this.streakTimer=0,this.lastScore=0,this.lastTravelDist=0,this.districtOffset=0,this.lastConnectorWasHardHazard=!1,this.pendingRailwayBaitRouteDist=-1,this.difficulty.district=0,this.difficulty.loopLevel=0,this.difficulty.phase="CRUISE",this.difficulty.activeSetPiece="NONE",this.musicState.district=0,this.musicState.phase="CRUISE",this.musicState.tension=.18,this.musicState.loopLevel=0,this.musicState.transitionSeq=0,this.musicState.peakSeq=0,this.recomputeDifficulty(0,0)}update(t,e,n,s,r,o){this.lastTravelDist=e,this.lastScore=n;const a=Math.floor(n/gl),l=(a+this.districtOffset)%3,c=Math.floor(a/3);l!==this.musicState.district&&(this.musicState.district=l,this.musicState.transitionSeq++,this.phase==="PEAK"&&this.enterPhase("RELIEF",e)),this.musicState.loopLevel=c,this.difficulty.district=l,this.difficulty.loopLevel=c,this.timeSinceLastHit+=t,this.droughtCooldown>0&&(this.droughtCooldown=Math.max(0,this.droughtCooldown-t)),this.streakTimer>0&&(this.streakTimer=Math.max(0,this.streakTimer-t),this.streakTimer===0&&(this.streakCount=0)),o<-.35&&s>25?this.leftLaneSeconds=Math.min(12,this.leftLaneSeconds+t):this.leftLaneSeconds=Math.max(0,this.leftLaneSeconds-t*1.8),r&&s<38?this.wasSlowAfterBrake=!0:this.wasSlowAfterBrake&&!r&&s>18&&(this.wasSlowAfterBrake=!1,this.hardBrakeReliefDist=Math.max(this.hardBrakeReliefDist,e+115),this.phase==="PEAK"&&this.enterPhase("RELIEF",e));const h=e-this.phaseStartDist,d=cn((s-45)/95,0,1);this.phase==="CRUISE"?(this.stress=cn(this.stress+t*(.035+d*.03),.12,.52),h>=this.phaseTargetDist&&e>120&&this.enterPhase("BUILDUP",e)):this.phase==="BUILDUP"?(this.stress=cn(this.stress+t*(.065+d*.045),.38,.85),h>=this.phaseTargetDist&&this.enterPhase("PEAK",e)):this.phase==="PEAK"?(this.stress=cn(this.stress+t*.05,.72,1),h>=this.phaseTargetDist&&this.enterPhase("RELIEF",e)):(this.stress=cn(this.stress-t*.16,.15,.55),h>=this.phaseTargetDist&&this.enterPhase("CRUISE",e));const u=this.computeTargetTension(d);this.smoothTension+=(u-this.smoothTension)*(1-Math.exp(-t*2.6)),this.musicState.tension=cn(this.smoothTension,0,1),this.musicState.phase=this.phase,this.recomputeDifficulty(e,n)}onPlayerHitKukuriniarz(t){this.timeSinceLastHit=0,this.streakCount=Math.min(10,this.streakCount+t),this.streakTimer=9,(this.phase==="CRUISE"||this.phase==="BUILDUP")&&(this.stress=cn(this.stress+.05,0,.92))}onConnectorSpawned(t){const e=t.connectorKind==="RAILWAY"&&t.railwayInitialState!=="open"||t.playerSubordinateSign!==null||t.control==="SIGNALIZED"&&t.signalFlashingAmber&&(t.yieldToWest||t.yieldToEast);this.lastConnectorWasHardHazard=e,this.activeSetPiece==="BAIT_BEFORE_RAILWAY"&&t.connectorKind==="RAILWAY"&&t.railwayInitialState!=="open"&&(this.pendingRailwayBaitRouteDist=t.startDist-42)}cycleDistrict(){this.districtOffset=(this.districtOffset+1)%3;const e=(Math.floor(this.lastScore/gl)+this.districtOffset)%3;return this.difficulty.district=e,this.musicState.district=e,this.musicState.transitionSeq++,e}getDifficulty(){return this.difficulty}getMusicState(){return this.musicState}pickNextProfile(t){if(this.phase==="PEAK"){if(this.activeSetPiece==="ROLLING_CHICANE")return t==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";if(this.activeSetPiece==="NARROW_SQUEEZE")return t==="WIDE_2X2"?"WIDE_PARKING":"NARROW_1X1"}if(this.phase==="RELIEF"&&this.activeSetPiece==="HARVEST_PACK")return t==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";const e=Math.random(),n=this.difficulty.district;return n===0?t==="WIDE_2X2"?e<.66?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.62?"WIDE_2X2":e<.86?"WIDE_PARKING":"NARROW_1X1":e<.55?"WIDE_PARKING":"WIDE_2X2":n===1?t==="WIDE_2X2"?e<.28?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.46?"NARROW_1X1":e<.82?"WIDE_PARKING":"WIDE_2X2":e<.44?"NARROW_1X1":e<.84?"WIDE_PARKING":"WIDE_2X2":t==="WIDE_2X2"?e<.42?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.38?"NARROW_1X1":e<.72?"WIDE_2X2":"WIDE_PARKING":e<.36?"NARROW_1X1":e<.72?"WIDE_PARKING":"WIDE_2X2"}pickConnectorDirective(t){if(t<this.hardBrakeReliefDist||this.phase==="RELIEF"||this.lastConnectorWasHardHazard)return"BREATHER_PRIORITY";if(this.phase==="PEAK"&&!this.setPieceConnectorIssued){if(this.activeSetPiece==="BAIT_BEFORE_RAILWAY")return this.setPieceConnectorIssued=!0,"RAILWAY_CLOSING";if(this.activeSetPiece==="AMBER_TRAP")return this.setPieceConnectorIssued=!0,"AMBER_TRAP";if(this.activeSetPiece==="CROSSWALK_GAUNTLET")return this.setPieceConnectorIssued=!0,"CROSSWALK_SIGNAL"}const e=this.difficulty.district,n=Math.random();if(e===1&&n<.24)return"EQUAL_RIGHT_HAND";if(e===2){if(n<.22)return"RAILWAY_CLOSING";if(n<.42)return"AMBER_TRAP"}return"AUTO"}pickKukuriniarzVariant(){const t=Math.random(),e=this.difficulty.district,n=this.streakCount>=3;return e===1?t<(n?.36:.44)?"broccoli":t<.72?"drunk_duo":"courier":e===2?t<(n?.4:.48)?"broccoli":t<.78?"drunk_duo":"courier":t<(n?.46:.56)?"broccoli":t<.76?"drunk_duo":"courier"}consumeRoadScenario(t,e){if(this.scenarioOrder.kind="NONE",this.scenarioOrder.targetRouteDist=0,this.pendingRailwayBaitRouteDist>0){const n=t-this.pendingRailwayBaitRouteDist;if(n>=-170&&n<=-105)return this.scenarioOrder.kind="BAIT_BEFORE_RAILWAY",this.scenarioOrder.targetRouteDist=this.pendingRailwayBaitRouteDist,this.pendingRailwayBaitRouteDist=-1,this.scenarioOrder;n>-40&&(this.pendingRailwayBaitRouteDist=-1)}if(this.phase==="RELIEF"&&this.activeSetPiece==="HARVEST_PACK"&&!this.setPieceRoadIssued)return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="HARVEST_PACK",this.scenarioOrder;if(this.phase==="PEAK"&&!this.setPieceRoadIssued){if(this.activeSetPiece==="ROLLING_CHICANE")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="ROLLING_CHICANE",this.scenarioOrder;if(this.activeSetPiece==="NARROW_SQUEEZE")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="NARROW_SQUEEZE",this.scenarioOrder}return this.timeSinceLastHit>7.5&&this.droughtCooldown<=0&&e<2&&t>60?(this.droughtCooldown=5,this.scenarioOrder.kind="DROUGHT_RELIEF",this.scenarioOrder):this.scenarioOrder}enterPhase(t,e){this.phase=t,this.phaseStartDist=e,this.setPieceConnectorIssued=!1,this.setPieceRoadIssued=!1;const n=Math.max(.76,1-this.difficulty.loopLevel*.05);t==="CRUISE"?(this.activeSetPiece="NONE",this.phaseTargetDist=(175+Math.random()*80)*n):t==="BUILDUP"?(this.activeSetPiece="NONE",this.phaseTargetDist=(145+Math.random()*65)*n):t==="PEAK"?(this.activeSetPiece=this.pickPeakSetPiece(),this.lastSetPiece=this.activeSetPiece,this.phaseTargetDist=(150+Math.random()*55)*n,this.musicState.peakSeq++):(this.activeSetPiece=Math.random()<.78?"HARVEST_PACK":"NONE",this.phaseTargetDist=(135+Math.random()*45)*n),this.difficulty.phase=this.phase,this.difficulty.activeSetPiece=this.activeSetPiece}pickPeakSetPiece(){const t=this.difficulty.district;let e;t===0?e=["ROLLING_CHICANE","CROSSWALK_GAUNTLET","BAIT_BEFORE_RAILWAY","AMBER_TRAP"]:t===1?e=["NARROW_SQUEEZE","CROSSWALK_GAUNTLET","AMBER_TRAP","ROLLING_CHICANE"]:e=["BAIT_BEFORE_RAILWAY","AMBER_TRAP","NARROW_SQUEEZE","CROSSWALK_GAUNTLET"];for(let n=0;n<4;n++){const s=e[Math.floor(Math.random()*e.length)]??"ROLLING_CHICANE";if(s!==this.lastSetPiece)return s}return e[0]??"ROLLING_CHICANE"}computeTargetTension(t){const e=this.phase==="CRUISE"?.28:this.phase==="BUILDUP"?.62:this.phase==="PEAK"?.94:.16,n=Math.min(.12,this.difficulty.loopLevel*.04);return cn(e*.78+t*.22+n,.08,1)}recomputeDifficulty(t,e){const n=cn(e/42*.7+t/3600*.3,0,1),s=Math.min(.28,this.difficulty.loopLevel*.06),r=this.phase==="RELIEF"?.18:this.phase==="CRUISE"?.48:this.phase==="BUILDUP"?.78:1,o=cn((n+s)*(.68+.32*r),0,1),a=Math.min(7,Math.floor(n*5)+1+this.difficulty.loopLevel),l=this.phase==="RELIEF"?.62:1,c=this.phase==="PEAK"?1.16:1,h=cn((this.leftLaneSeconds-2.5)*.055,0,.26),d=this.difficulty.district===2?.08:0,u=this.difficulty;u.intensity=o,u.tier=a,u.wave=r,u.phase=this.phase,u.activeSetPiece=this.activeSetPiece,u.maxMovingCars=Math.max(3,Math.round(vs(5,11,o)*l)),u.carSpawnRate=vs(.82,1.72,o)*l*c,u.formationChance=cn(vs(.14,.72,o)*l,.05,.8),u.oncomingCarBias=cn(.45+h+d,.35,.76),u.maxKukuriniarze=Math.round(vs(3,6,o)+(this.phase==="RELIEF"?1:0)),u.kukSpawnRate=(this.phase==="RELIEF"?1.45:this.phase==="PEAK"?1.05:1)+(this.timeSinceLastHit>6?.35:0),u.oncomingKukChance=cn(vs(.12,.36,o)+(this.difficulty.district===2?.08:0),.08,.48),u.kukSpeedScale=vs(1,1.35,o),this.lastScore,this.lastTravelDist}}const nh=-36,$r=96,ih=260,T1=38,Es=6,er=22,sh=12,A1=14,y1=.08;function b1(i,t,e){return i<t?t:i>e?e:i}function pa(i,t,e){return i+(t-i)*e}function Fi(i,t){return i+Math.random()*(t-i)}function nr(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rh(){return Math.random()*2147483647|0}function R1(i,t,e){for(let n=0;n<t.length;n++){const s=t[n];if(s!==void 0&&Math.abs(i-s)<e)return!1}return!0}function En(i,t,e,n,s,r,o,a,l){const c=(o-r)*.5,h=(l-a)*.5;return c<=0||h<=0?!1:Ml(i,t,e,n,s,(r+o)*.5,(a+l)*.5,c,h)}class w1{pieces=[];director;nextId=1;cursorDist=$r;currentProfile="WIDE_2X2";nextIsConnector=!0;tutorialHazardSpawned=!1;lastRoadHadMidblockCrosswalk=!1;lastConnectorKind=null;spawnedBuf=[];removedIdsBuf=[];updateResult;constructor(t){this.director=t??new Uu,this.updateResult={spawned:this.spawnedBuf,removedIds:this.removedIdsBuf},this.reset()}reset(){this.pieces.length=0,this.spawnedBuf.length=0,this.removedIdsBuf.length=0,this.nextId=1,this.cursorDist=$r,this.currentProfile="WIDE_2X2",this.nextIsConnector=!0,this.tutorialHazardSpawned=!1,this.lastRoadHadMidblockCrosswalk=!1,this.lastConnectorKind=null,this.director.reset();const t={kind:"road",id:this.nextId++,profile:"WIDE_2X2",centerLineStyle:"double_solid",startDist:nh,endDist:$r,length:$r-nh,midblockCrosswalkLocalZs:[],parkedCars:[],seed:rh()};for(this.pieces.push(t);this.cursorDist<ih;){const e=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(e),this.nextIsConnector=!this.nextIsConnector}}update(t){this.spawnedBuf.length=0,this.removedIdsBuf.length=0;let e=0;for(;e<this.pieces.length;){const s=this.pieces[e];if(!s||t-s.endDist<=T1)break;this.removedIdsBuf.push(s.id),e++}e>0&&this.pieces.splice(0,e);const n=t+ih;for(;this.cursorDist<n;){const s=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(s),this.spawnedBuf.push(s),this.nextIsConnector=!this.nextIsConnector}return this.updateResult}getDifficulty(){return this.director.getDifficulty()}queryRoadAt(t,e,n){const s=e-t,r=this.findPieceAtRouteDist(s);if(!r){const f=Yt.WIDE_2X2;return n.pieceId=0,n.pieceKind="road",n.profile="WIDE_2X2",n.leftCurbX=-8.3,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}if(n.pieceId=r.id,n.pieceKind=r.kind,r.kind==="road"){const f=Yt[r.profile];return n.profile=r.profile,n.leftCurbX=-f.curbX,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}const o=s-r.startDist,a=r.southApron+r.crossHalfZ*2;if(o<r.southApron){const f=Yt[r.arms.S];return n.profile=r.arms.S,n.leftCurbX=-f.curbX,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}if(o>a){const f=Yt[r.arms.N];return n.profile=r.arms.N,n.leftCurbX=-f.curbX,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}const l=Yt[r.arms.S],c=Yt[r.arms.N],h=Math.max(l.curbX,c.curbX),d=o<r.southApron+r.crossHalfZ?r.arms.S:r.arms.N,u=Yt[d];return n.profile=d,n.leftCurbX=-h,n.rightCurbX=h,n.openLeft=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_LEFT",n.openRight=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_RIGHT",n.oncomingLaneXs=u.oncomingLaneXs,n.forwardLaneXs=u.forwardLaneXs,n}checkCurbCollision(t,e,n,s,r,o){if(Math.abs(e)>=er)return!0;for(let a=0;a<this.pieces.length;a++){const l=this.pieces[a];if(!l)continue;const c=t-l.startDist;if(c<-Es)break;const h=t-l.endDist;if(!(h>Es)){if(l.kind==="road"){const d=Yt[l.profile];if(En(e,n,s,r,o,-d.sidewalkOuterX,-d.curbX,h,c)||En(e,n,s,r,o,d.curbX,d.sidewalkOuterX,h,c))return!0;continue}if(this.checkConnectorCurbCollision(l,t,e,n,s,r,o))return!0}}return!1}checkConnectorCurbCollision(t,e,n,s,r,o,a){const l=Yt[t.arms.S],c=Yt[t.arms.N],h=Math.max(l.curbX,c.curbX),d=Math.max(l.sidewalkOuterX,c.sidewalkOuterX),u=e-t.startDist,f=e-(t.startDist+t.southApron),m=e-(t.startDist+t.southApron+t.crossHalfZ*2),p=e-t.endDist;if(f<=Es&&u>=-Es){const x=Math.max(l.sidewalkOuterX,h);if(En(n,s,r,o,a,-x,-l.curbX,f,u)||En(n,s,r,o,a,l.curbX,x,f,u))return!0}if(p<=Es&&m>=-Es){const x=Math.max(c.sidewalkOuterX,h);if(En(n,s,r,o,a,-x,-c.curbX,p,m)||En(n,s,r,o,a,c.curbX,x,p,m))return!0}const g=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_LEFT",_=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_RIGHT";if(g){if(t.arms.W!==null&&(En(n,s,r,o,a,-er,-c.curbX,p,m)||En(n,s,r,o,a,-er,-l.curbX,f,u)))return!0}else if(En(n,s,r,o,a,-d,-h,m,f))return!0;if(_){if(t.arms.E!==null&&(En(n,s,r,o,a,c.curbX,er,p,m)||En(n,s,r,o,a,l.curbX,er,f,u)))return!0}else if(En(n,s,r,o,a,h,d,m,f))return!0;return!1}findPieceAtRouteDist(t){const e=this.pieces.length;if(e===0)return null;let n=0,s=e-1;for(;n<=s;){const o=n+s>>>1,a=this.pieces[o];if(!a)break;if(t<a.startDist)s=o-1;else if(t>a.endDist)n=o+1;else return a}const r=this.pieces[0];return r&&t<r.startDist?r:this.pieces[e-1]??null}pickNextProfile(t){return this.director.pickNextProfile(t)}spawnRoadSegment(){const t=this.cursorDist,e=Kt.SEGMENT_LENGTH,n=this.director.getDifficulty(),s=n.tier,r=n.intensity;let o;if(s<=1)o=nr(9,13);else if(n.phase==="RELIEF")o=nr(9,12);else{const p=Math.round(pa(11,8,r));o=nr(6,Math.max(6,p))}const a=o*e,l=t+a;this.cursorDist=l;const c=[],h=n.district===1?.62:.48;if(a>=96&&!this.lastRoadHadMidblockCrosswalk&&Math.random()<h){const m=Fi(.45,.58);c.push(-a*m),this.lastRoadHadMidblockCrosswalk=!0}else this.lastRoadHadMidblockCrosswalk=!1;const d=this.pickCenterLineStyle(this.currentProfile),u=d!=="double_solid",f=this.currentProfile==="WIDE_PARKING"?this.generateParkedCars(a,c,u):[];return{kind:"road",id:this.nextId++,profile:this.currentProfile,centerLineStyle:d,startDist:t,endDist:l,length:a,midblockCrosswalkLocalZs:c,parkedCars:f,seed:rh()}}pickCenterLineStyle(t){if(t==="WIDE_2X2")return"double_solid";const e=Math.random();return t==="WIDE_PARKING"?e<.44?"double_solid":e<.82?"dashed":"none":e<.35?"double_solid":e<.8?"dashed":"none"}generateParkedCars(t,e,n){const s=[],r=Yt.WIDE_PARKING,o=r.leftParkingX,a=r.rightParkingX,l=r.curbX-.96,c=-(t-sh),h=-sh;if(c>=h)return s;const d=this.director.getDifficulty().intensity,u=pa(12.5,10,d),f=pa(22,16.5,d),m=[-1,1];for(let p=0;p<m.length;p++){const g=m[p];if(g===void 0)continue;const _=g===-1?o:a,x=g===-1?Math.PI:0;let S=h-Fi(0,6.5);for(;S>=c;){const M=Math.random(),R=M<.32?1:M<.7+d*.1?2:3;for(let A=0;A<R&&S>=c;A++){if(R1(S,e,A1)){const y=nr(0,2),P=y===0?0:y===1?1:2,E=Math.random()<.18,v=E?Fi(-.34,.22)*g:Fi(-.24,.22),b=b1(_+v,-l,l),U=E?.145:.082,D=n&&Math.random()<y1?Math.PI:0;s.push({localZ:S,x:b,yaw:x+D+Fi(-U,U),side:g,variant:P,colorSlot:nr(0,5)})}A<R-1&&(S-=Fi(5.4,9.2))}S-=Fi(u,f)}}return s}spawnConnectorSegment(){const t=this.currentProfile,e=!this.tutorialHazardSpawned;e&&(this.tutorialHazardSpawned=!0);const n=this.director.getDifficulty(),s=e?"AUTO":this.director.pickConnectorDirective(this.cursorDist),r=e?t:this.pickNextProfile(t),o=S1({armS:t,armN:r,isTutorialHazard:e,lastConnectorKind:this.lastConnectorKind,intensity:n.intensity,district:n.district,directive:s,cursorDist:this.cursorDist,id:this.nextId++});return this.director.onConnectorSpawned(o),this.currentProfile=o.arms.N,this.lastConnectorKind=o.connectorKind,this.cursorDist=o.endDist,o}}const C1=.68,P1=.26,I1=1.58;function se(i){const t=[];for(let e=0;e<i.length-1;e++){const n=i[e],s=i[e+1];n!==void 0&&s!==void 0&&t.push([n[0],n[1],s[0],s[1]])}return t}function Ce(...i){const t=[];for(let e=0;e<i.length;e++){const n=i[e];if(n!==void 0)for(let s=0;s<n.length;s++){const r=n[s];r!==void 0&&t.push(r)}}return t}const oh=Ce(se([[0,0],[.5,1],[1,0]]),[[.18,.36,.82,.36]]),ah=se([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.76,0],[1,.18]]),lh=Ce(se([[1,1],[0,1],[0,0],[1,0]]),[[0,.52,.78,.52]]),ch=se([[0,1],[0,0],[1,0]]),hh=se([[0,0],[0,1],[1,0],[1,1]]),Jr=se([[.24,1],[.76,1],[1,.78],[1,.22],[.76,0],[.24,0],[0,.22],[0,.78],[.24,1]]),uh=se([[1,.84],[.76,1],[.22,1],[0,.82],[0,.62],[.22,.52],[.78,.48],[1,.36],[1,.18],[.76,0],[.22,0],[0,.16]]),ma=se([[0,1],[1,1],[0,0],[1,0]]),ir=[[.42,1.12,.74,1.32]],L1=[[.45,1.18,.55,1.24],[.55,1.18,.45,1.24]],ga={A:{width:1,strokes:oh},B:{width:1,strokes:Ce(se([[0,0],[0,1],[.74,1],[.96,.84],[.96,.66],[.74,.52],[0,.52]]),se([[.74,.52],[1,.36],[1,.16],[.76,0],[0,0]]))},C:{width:1,strokes:ah},D:{width:1,strokes:se([[0,0],[0,1],[.68,1],[1,.74],[1,.26],[.68,0],[0,0]])},E:{width:1,strokes:lh},F:{width:.92,strokes:Ce(se([[0,0],[0,1],[.92,1]]),[[0,.52,.72,.52]])},G:{width:1,strokes:se([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.8,0],[1,.2],[1,.48],[.54,.48]])},H:{width:1,strokes:[[0,0,0,1],[1,0,1,1],[0,.52,1,.52]]},I:{width:.56,strokes:[[.04,1,.52,1],[.28,1,.28,0],[.04,0,.52,0]]},J:{width:.92,strokes:se([[.92,1],[.92,.22],[.68,0],[.22,0],[0,.22]])},K:{width:1,strokes:[[0,0,0,1],[1,1,0,.46],[.28,.62,1,0]]},L:{width:.92,strokes:ch},M:{width:1.12,strokes:se([[0,0],[0,1],[.56,.36],[1.12,1],[1.12,0]])},N:{width:1,strokes:hh},O:{width:1,strokes:Jr},P:{width:1,strokes:se([[0,0],[0,1],[.76,1],[1,.82],[1,.62],[.76,.46],[0,.46]])},Q:{width:1,strokes:Ce(Jr,[[.62,.28,1.04,-.06]])},R:{width:1,strokes:Ce(se([[0,0],[0,1],[.76,1],[1,.82],[1,.64],[.76,.48],[0,.48]]),[[.58,.48,1,0]])},S:{width:1,strokes:uh},T:{width:1,strokes:[[0,1,1,1],[.5,1,.5,0]]},U:{width:1,strokes:se([[0,1],[0,.22],[.24,0],[.76,0],[1,.22],[1,1]])},V:{width:1,strokes:se([[0,1],[.5,0],[1,1]])},W:{width:1.16,strokes:se([[0,1],[.24,0],[.58,.62],[.92,0],[1.16,1]])},X:{width:1,strokes:[[0,1,1,0],[1,1,0,0]]},Y:{width:1,strokes:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},Z:{width:1,strokes:ma},Ą:{width:1,strokes:Ce(oh,se([[.94,0],[.82,-.18],[1.04,-.22]]))},Ć:{width:1,strokes:Ce(ah,ir)},Ę:{width:1,strokes:Ce(lh,se([[.76,0],[.64,-.18],[.9,-.22]]))},Ł:{width:.94,strokes:Ce(ch,[[-.1,.36,.56,.72]])},Ń:{width:1,strokes:Ce(hh,ir)},Ó:{width:1,strokes:Ce(Jr,ir)},Ś:{width:1,strokes:Ce(uh,ir)},Ź:{width:1,strokes:Ce(ma,ir)},Ż:{width:1,strokes:Ce(ma,L1)},0:{width:1,strokes:Ce(Jr,[[.18,.18,.82,.82]])},1:{width:.72,strokes:Ce(se([[.12,.78],[.42,1],[.42,0]]),[[.08,0,.72,0]])},2:{width:1,strokes:se([[.02,.78],[.24,1],[.76,1],[1,.78],[1,.58],[0,0],[1,0]])},3:{width:1,strokes:Ce(se([[.04,.86],[.26,1],[.78,1],[1,.8],[1,.64],[.74,.52],[.34,.52]]),se([[.74,.52],[1,.36],[1,.18],[.76,0],[.24,0],[.02,.16]]))},4:{width:1,strokes:Ce(se([[.78,0],[.78,1],[0,.34],[1,.34]]))},5:{width:1,strokes:se([[.98,1],[.04,1],[.04,.56],[.76,.56],[1,.38],[1,.18],[.76,0],[.22,0],[0,.16]])},6:{width:1,strokes:se([[.92,.86],[.72,1],[.26,1],[0,.76],[0,.2],[.24,0],[.76,0],[1,.2],[1,.42],[.76,.56],[0,.56]])},7:{width:1,strokes:se([[0,1],[1,1],[.32,0]])},8:{width:1,strokes:Ce(se([[.24,.52],[.04,.68],[.04,.84],[.26,1],[.74,1],[.96,.84],[.96,.68],[.76,.52],[.24,.52],[0,.36],[0,.18],[.24,0],[.76,0],[1,.18],[1,.36],[.76,.52]]))},9:{width:1,strokes:se([[1,.46],[.24,.46],[0,.62],[0,.82],[.24,1],[.76,1],[1,.8],[1,.22],[.76,0],[.24,0],[.06,.14]])}," ":{width:.62,strokes:[]},".":{width:.28,strokes:[[.1,0,.2,.08],[.1,.08,.2,0]]},",":{width:.32,strokes:[[.2,.1,.06,-.14]]},"!":{width:.34,strokes:[[.17,1,.17,.28],[.17,.1,.17,0]]},"?":{width:.92,strokes:Ce(se([[.08,.78],[.28,1],[.74,1],[.92,.82],[.92,.64],[.46,.42],[.46,.28]]),[[.46,.1,.46,0]])},"*":{width:.72,strokes:[[.36,.54,.36,.98],[.14,.64,.58,.88],[.58,.64,.14,.88]]},":":{width:.3,strokes:[[.15,.72,.15,.64],[.15,.24,.15,.16]]},"/":{width:.72,strokes:[[.06,0,.66,1]]},"-":{width:.72,strokes:[[.08,.5,.64,.5]]},"+":{width:.76,strokes:[[.06,.5,.7,.5],[.38,.18,.38,.82]]},"[":{width:.48,strokes:se([[.42,1.04],[.1,1.04],[.1,-.04],[.42,-.04]])},"]":{width:.48,strokes:se([[.06,1.04],[.38,1.04],[.38,-.04],[.06,-.04]])},"(":{width:.48,strokes:se([[.42,1.04],[.16,.72],[.16,.28],[.42,-.04]])},")":{width:.48,strokes:se([[.06,1.04],[.32,.72],[.32,.28],[.06,-.04]])},"%":{width:1,strokes:Ce([[.06,0,.94,1]],se([[.06,.94],[.3,.94],[.3,.7],[.06,.7],[.06,.94]]),se([[.7,.3],[.94,.3],[.94,.06],[.7,.06],[.7,.3]]))},"'":{width:.26,strokes:[[.13,1,.13,.74]]},'"':{width:.5,strokes:[[.12,1,.12,.76],[.38,1,.38,.76]]}},D1=`
in vec3 aStart;
in vec3 aEnd;
in vec4 aColor;

uniform float uLineWidth;
uniform float uGlow;

out vec2 vLocalPos;
out float vSegLen;
out vec4 vColor;
out float vDist;

void main() {
  vec2 delta = aEnd.xy - aStart.xy;
  float segLen = length(delta);
  vec2 dir = segLen > 1e-5 ? delta / segLen : vec2(1.0, 0.0);
  vec2 perp = vec2(-dir.y, dir.x);

  // Quad padding >= lineWidth + glowRadius so SDF halo is never clipped
  float pad = uLineWidth * (2.6 + uGlow * 2.2) + 0.03;
  float along = position.x * (segLen + pad * 2.0) + segLen * 0.5;
  float across = position.y * (pad * 2.0);

  vec3 localPos = vec3(
    aStart.x + dir.x * along + perp.x * across,
    aStart.y + dir.y * along + perp.y * across,
    mix(aStart.z, aEnd.z, clamp(along / max(segLen, 1e-5), 0.0, 1.0))
  );

  vLocalPos = vec2(along, across);
  vSegLen = segLen;
  vColor = aColor;

  vec4 mvPosition = modelViewMatrix * vec4(localPos, 1.0);
  vDist = length(mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`,N1=`
uniform float uTime;
uniform float uLineWidth;
uniform float uGlow;
uniform float uFogDensity;
uniform float uKickPulse;

in vec2 vLocalPos;
in float vSegLen;
in vec4 vColor;
in float vDist;

out vec4 fragColor;

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  float d = sdSegment(vLocalPos, vec2(0.0, 0.0), vec2(vSegLen, 0.0));
  float aa = max(fwidth(d), 0.0015);

  float lw = uLineWidth * (1.0 + uKickPulse * 0.14);
  float core = 1.0 - smoothstep(lw - aa, lw + aa, d);
  float halo = exp(-d / max(lw * 2.1 + 0.008, 0.008)) * 0.42 * uGlow;

  float shimmer = 0.96 + 0.04 * sin(uTime * 6.0);
  float kickShift = clamp(uKickPulse * vColor.a, 0.0, 1.0);
  vec3 hotYellow = vec3(1.0, 0.95, 0.24);
  vec3 baseCol = mix(vColor.rgb, hotYellow, kickShift);
  float boost = 1.0 + uKickPulse * (0.22 + 0.34 * vColor.a);

  #ifdef STROKE_NORMAL_BLEND
  vec3 col = baseCol * 1.15 * shimmer * boost;
  #else
  vec3 col = baseCol * (core * 1.15 + halo) * shimmer * boost;
  #endif
  float alpha = clamp(core + halo * 0.85, 0.0, 1.0);

  if (uFogDensity > 0.0) {
    float fog = exp(-uFogDensity * vDist);
    col *= fog;
    alpha *= fog;
  }

  if (alpha < 0.005) discard;
  fragColor = vec4(col, alpha);
}
`,O1={ą:"Ą",ć:"Ć",ę:"Ę",ł:"Ł",ń:"Ń",ó:"Ó",ś:"Ś",ź:"Ź",ż:"Ż"};function dh(i){const t=i.charCodeAt(0);return t>=97&&t<=122?String.fromCharCode(t-32):O1[i]??i}const U1=[[-.08,.56],[.08,.56],[.08,.28],[.22,.12],[.22,-.52],[-.22,-.52],[-.22,.12],[-.08,.28],[-.08,.56]],F1=[[-.68,.26],[-.32,.26],[.06,.64],[.06,-.64],[-.32,-.26],[-.68,-.26],[-.68,.26]],ws=-.26,fh=[[0,.78,.09],[-.48,.66,.08],[.48,.66,.08],[-1.02,.5,.07],[1.02,.5,.07],[-1.58,.3,.05],[1.58,.3,.05]].map(([i,t,e])=>{const n=Math.sin(i),s=Math.cos(i),r=s,o=-n,a=n*t,l=ws+s*t,c=n*(t*.48),h=ws+s*(t*.48);return[[0,ws],[c-r*e,h-o*e],[a,l],[c+r*e,h+o*e],[0,ws]]});class wo{mesh;maxStrokes;instGeo;material;aStart;aEnd;aColor;startAttr;endAttr;colorAttr;tmpColor=new Wt;scratchLineWidths=new Float32Array(32);scratchMetrics={width:0,height:0};count=0;kickToYellow=0;constructor(t,e){this.maxStrokes=Math.max(16,t);const n=new Er(1,1);this.instGeo=new yo,this.instGeo.index=n.index,this.instGeo.attributes.position=n.attributes.position,n.dispose(),this.aStart=new Float32Array(this.maxStrokes*3),this.aEnd=new Float32Array(this.maxStrokes*3),this.aColor=new Float32Array(this.maxStrokes*4),this.startAttr=new en(this.aStart,3),this.endAttr=new en(this.aEnd,3),this.colorAttr=new en(this.aColor,4),this.startAttr.setUsage(bi),this.endAttr.setUsage(bi),this.colorAttr.setUsage(bi),this.instGeo.setAttribute("aStart",this.startAttr),this.instGeo.setAttribute("aEnd",this.endAttr),this.instGeo.setAttribute("aColor",this.colorAttr),this.instGeo.instanceCount=0;const s=e?.blending??mo,r={};s===Ri&&(r.STROKE_NORMAL_BLEND=1),this.material=new Le({glslVersion:wi,defines:r,uniforms:{uTime:{value:0},uLineWidth:{value:e?.lineWidth??.16},uGlow:{value:e?.glow??.9},uFogDensity:{value:e?.fogDensity??0},uKickPulse:{value:0}},vertexShader:D1,fragmentShader:N1,transparent:!0,depthWrite:!1,depthTest:e?.depthTest??!1,blending:s,side:e?.frontOnly?Bn:_n}),this.mesh=new _t(this.instGeo,this.material),this.mesh.frustumCulled=!1}begin(){this.count=0,this.kickToYellow=0}setKickToYellow(t){this.kickToYellow=Math.max(0,Math.min(1,t))}addSegment(t,e,n,s,r,o,a){this.count>=this.maxStrokes||(this.tmpColor.setHex(a),this.addSegmentRgb(t,e,n,s,r,o,this.tmpColor.r,this.tmpColor.g,this.tmpColor.b))}addSegmentRgb(t,e,n,s,r,o,a,l,c){if(this.count>=this.maxStrokes)return;const h=this.count*3,d=this.count*4;this.aStart[h]=t,this.aStart[h+1]=e,this.aStart[h+2]=n,this.aEnd[h]=s,this.aEnd[h+1]=r,this.aEnd[h+2]=o,this.aColor[d]=a,this.aColor[d+1]=l,this.aColor[d+2]=c,this.aColor[d+3]=this.kickToYellow,this.count++}addBox(t,e,n,s,r,o=0){const a=n*.5,l=s*.5,c=t-a,h=t+a,d=e-l,u=e+l;this.tmpColor.setHex(r);const f=this.tmpColor.r,m=this.tmpColor.g,p=this.tmpColor.b;this.addSegmentRgb(c,u,o,h,u,o,f,m,p),this.addSegmentRgb(h,u,o,h,d,o,f,m,p),this.addSegmentRgb(h,d,o,c,d,o,f,m,p),this.addSegmentRgb(c,d,o,c,u,o,f,m,p)}addText(t,e){const n=e.scale,s=n*C1,r=n*P1,o=n*(e.lineSpacing??I1),a=e.align??"left",l=e.z??0;let c=0,h=0,d=0,u=0;const f=t.length,m=ga[" "];for(let P=0;P<=f;P++)if(P===f||t.charCodeAt(P)===10)h<this.scratchLineWidths.length&&(this.scratchLineWidths[h]=d),d>c&&(c=d),h++,d=0,u=0;else{const v=ga[dh(t[P])]??m;u>0&&(d+=r),d+=v.width*s,u++}const p=(h-1)*o+n,g=e.y+p*.5-n;this.tmpColor.setHex(e.color);const _=this.tmpColor.r,x=this.tmpColor.g,S=this.tmpColor.b;let M=0,R=this.scratchLineWidths[0]??0,A=a==="center"?e.x-R*.5:a==="right"?e.x-R:e.x,y=g;for(let P=0;P<f;P++){if(t.charCodeAt(P)===10){M++,R=M<this.scratchLineWidths.length?this.scratchLineWidths[M]??0:0,A=a==="center"?e.x-R*.5:a==="right"?e.x-R:e.x,y=g-M*o;continue}const E=ga[dh(t[P])]??m,v=E.strokes;for(let b=0;b<v.length;b++){const U=v[b];U&&this.addSegmentRgb(A+U[0]*s,y+U[1]*n,l,A+U[2]*s,y+U[3]*n,l,_,x,S)}A+=E.width*s+r}return this.scratchMetrics.width=c,this.scratchMetrics.height=p,this.scratchMetrics}addIcon(t){const{icon:e,x:n,y:s,scale:r,color:o}=t,a=t.z??0,l=t.secondaryColor??o;if(e==="prohibition_bottle"){this.drawCircle(n,s,a,r*.92,14,l),this.drawPolyline(U1,n,s,a,r,o),this.addSegment(n-.16*r,s-.06*r,a,n+.16*r,s-.06*r,a,o),this.addSegment(n-.16*r,s-.28*r,a,n+.16*r,s-.28*r,a,o),this.drawProhibitionSlash(n,s,a,r,l);return}if(e==="prohibition_leaf"){this.drawCircle(n,s,a,r*.92,14,l),this.addSegment(n,s+(ws-.24)*r,a,n,s+ws*r,a,o);for(let c=0;c<fh.length;c++){const h=fh[c];h&&this.drawPolyline(h,n,s,a,r,o)}this.drawProhibitionSlash(n,s,a,r,l);return}if(e==="brake_pedal"){this.drawCircle(n,s,a,r*.62,18,o),this.drawArc(n,s,a,r*.88,-.82,.82,7,l),this.drawArc(n,s,a,r*.88,Math.PI-.82,Math.PI+.82,7,l),this.addSegment(n,s+.32*r,a,n,s-.06*r,a,o),this.addSegment(n,s-.22*r,a,n,s-.3*r,a,o);return}if(e==="arrow_down_right"){this.addSegment(n-.7*r,s+.7*r,a,n+.65*r,s-.65*r,a,o),this.addSegment(n+.65*r,s-.65*r,a,n+.1*r,s-.65*r,a,o),this.addSegment(n+.65*r,s-.65*r,a,n+.65*r,s-.1*r,a,o);return}(e==="sound_on"||e==="sound_off")&&(this.drawPolyline(F1,n,s,a,r,o),e==="sound_on"?(this.drawArc(n+.08*r,s,a,.36*r,-.68,.68,5,o),this.drawArc(n+.08*r,s,a,.66*r,-.68,.68,6,o)):(this.addSegment(n+.26*r,s+.26*r,a,n+.74*r,s-.26*r,a,o),this.addSegment(n+.26*r,s-.26*r,a,n+.74*r,s+.26*r,a,o)))}commit(){if(this.instGeo.instanceCount=this.count,this.count>0){const t=this.count*3;this.startAttr.clearUpdateRanges(),this.startAttr.addUpdateRange(0,t),this.startAttr.needsUpdate=!0,this.endAttr.clearUpdateRanges(),this.endAttr.addUpdateRange(0,t),this.endAttr.needsUpdate=!0,this.colorAttr.clearUpdateRanges(),this.colorAttr.addUpdateRange(0,this.count*4),this.colorAttr.needsUpdate=!0}}updateUniforms(t,e){const n=this.material.uniforms.uTime,s=this.material.uniforms.uKickPulse;n&&(n.value=t),s&&(s.value=e)}dispose(){this.instGeo.dispose(),this.material.dispose()}drawPolyline(t,e,n,s,r,o){this.tmpColor.setHex(o);const a=this.tmpColor.r,l=this.tmpColor.g,c=this.tmpColor.b;for(let h=0;h<t.length-1;h++){const d=t[h],u=t[h+1];!d||!u||this.addSegmentRgb(e+d[0]*r,n+d[1]*r,s,e+u[0]*r,n+u[1]*r,s,a,l,c)}}drawCircle(t,e,n,s,r,o){this.tmpColor.setHex(o);const a=this.tmpColor.r,l=this.tmpColor.g,c=this.tmpColor.b;for(let h=0;h<r;h++){const d=h/r*Math.PI*2,u=(h+1)/r*Math.PI*2;this.addSegmentRgb(t+Math.cos(d)*s,e+Math.sin(d)*s,n,t+Math.cos(u)*s,e+Math.sin(u)*s,n,a,l,c)}}drawArc(t,e,n,s,r,o,a,l){this.tmpColor.setHex(l);const c=this.tmpColor.r,h=this.tmpColor.g,d=this.tmpColor.b;for(let u=0;u<a;u++){const f=r+(o-r)*u/a,m=r+(o-r)*(u+1)/a;this.addSegmentRgb(t+Math.cos(f)*s,e+Math.sin(f)*s,n,t+Math.cos(m)*s,e+Math.sin(m)*s,n,c,h,d)}}drawProhibitionSlash(t,e,n,s,r){const o=11*Math.PI/14,a=s*.92*Math.cos(Math.PI/14),l=Math.cos(o)*a,c=Math.sin(o)*a;this.addSegment(t+l,e+c,n,t-l,e-c,n,r)}}function B1(i,t,e,n){const s=oe(t);s.hull?.dispose();const r=fn(0,e,n?.doubleSide??!1);i.add(new _t(s.fill,r));const o=Ue(16777215,e,{kickWeight:n?.kickWeight??.6,perInstanceColor:!0}),a=new _t(s.edges,o);a.renderOrder=2,a.frustumCulled=!1,i.add(a)}function k1(i,t,e,n,s=192){const r=new wo(s,{lineWidth:n,glow:.75,depthTest:!0,fogDensity:Un.FOG_DENSITY_BASE});return r.begin(),r.addText(i,{x:0,y:0,z:0,scale:e,color:t,align:"center"}),r.commit(),r.mesh}function H1(){const i=new rt;i.addBox(0,.42,0,1,.84,1),i.addBox(0,.86,0,1.05,.05,1.05);const t=[-.5,.88,.5],e=[.5,.88,.5],n=[.5,.88,-.5],s=[-.5,.88,-.5],r=[-.26,1,.48],o=[.26,1,.48],a=[.26,1,-.48],l=[-.26,1,-.48];i.addPoly([t,e,o,r]),i.addPoly([n,s,l,a]),i.addPoly([e,n,a,o]),i.addPoly([s,t,r,l]),i.addPoly([r,o,a,l]);for(const m of[-1,1]){const p=m*.51;for(let g=0;g<3;g++){const _=.22+g*.24;for(const x of[-.28,0,.28])i.addBox(p,_,x,.02,.13,.14)}}const c=new rt;c.addBox(0,.5,0,1,1,1),c.addBox(0,1.045,-.15,.38,.09,.2),c.addBox(0,1.045,.22,.38,.09,.2);for(const m of[-1,1]){const p=m*.53;for(let g=0;g<4;g++){const _=.2+g*.21;for(const x of[-.34,-.11,.11,.34])c.addBox(p,_,x,.07,.08,.15)}}const h=new rt;h.addBox(0,.45,0,1,.9,1),h.addBox(0,.94,0,1.08,.08,1.08);const d=i.build(),u=c.build(),f=h.build();return{kamienica:d,prlBlock:u,cornerShopShell:f,dispose(){d.dispose(),u.dispose(),f.dispose()}}}function ph(i,t,e){const n=new _e,s=i==="zabka",r=s?q.ZABKA_GREEN:q.POCZTA_RED,o=s?q.ZABKA_YELLOW:q.POCZTA_YELLOW,a=s?"ŻABKA":"POCZTA POLSKA",l=new rt;l.addBox(0,1.9,0,6.2,3.8,.4);const c=new rt;c.addBox(0,3.35,.33,6.3,.95,.24),c.addBox(-1.45,1.45,.24,2.2,1.95,.06),c.addBox(1.55,1.2,.24,1.35,2.3,.06),B1(n,[{builder:l,colorHex:r,thicknessScale:1.1},{builder:c,colorHex:o,thicknessScale:1.2}],e,{kickWeight:.65});const d=k1(a,r,s?.62:.42,.055,256);return d.position.set(0,3.35,.49),n.add(d),n.rotation.y=t===-1?Math.PI*.42:-Math.PI*.42,n}function Sr(i,t,e,n){const s=new de;return s.makeRotationY(n),s.setPosition(i,t,e),s}function Ls(i,t){return t==="S"?i.S:t==="N"?i.N:t==="W"?i.W:i.E}function Pe(i,t,e,n,s,r,o){const a=s*.5,l=r*.5,c=[[t-a,e-l,n],[t+a,e-l,n],[t+a,e+l,n],[t-a,e+l,n]];i.addPoly(c,o)}function Qr(i,t,e,n,s){const r=[[t,e-s,n],[t+s,e,n],[t,e+s,n],[t-s,e,n]];i.addPoly(r)}function Vn(i,t,e,n,s,r,o){const a=[];for(let l=0;l<r;l++){const c=o+l/r*Math.PI*2;a.push([t+Math.cos(c)*s,e+Math.sin(c)*s,n])}i.addPoly(a)}function ii(i,t,e,n,s,r,o,a,l=1){const c=a?[[0,-o],[s,r],[-s,r]]:[[-s,-o],[s,-o],[0,r]],h=c[0],d=c[1],u=c[2],f=(h[0]+d[0]+u[0])/3,m=(h[1]+d[1]+u[1])/3,p=[[t+f+(h[0]-f)*l,e+m+(h[1]-m)*l,n],[t+f+(d[0]-f)*l,e+m+(d[1]-m)*l,n],[t+f+(u[0]-f)*l,e+m+(u[1]-m)*l,n]];i.addPoly(p)}function G1(i,t,e,n,s,r,o,a){const l=Math.cos(o),c=Math.sin(o),h=r/c,d=r/l,u=[t+h,e,n],f=[t,e+d,n],m=[t-h,e,n],p=[t,e-d,n];i.addPoly([p,u,f,m],[!1,!1,!1,!1]);const _=[[u,f,l,c],[f,m,-l,c],[m,p,-l,-c],[p,u,l,-c]];for(let x=0;x<_.length;x++){const S=_[x];if(!S)continue;const[M,R,A,y]=S,P=-y,E=A,v=(b,U)=>[t+A*(s*b)+P*(U*r),e+y*(s*b)+E*(U*r),n];{const b=v(1,-1),U=v(1,1);i.addPoly([M,b,U,R],[!0,!0,!0,!1])}}}function z1(i){const t=fn(0,i,!1,!1);return t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!1,t}const mh=new WeakMap;function Qn(i){return i.userData.shared=!0,i}function Xs(i){const t=mh.get(i);if(t!==void 0)return t;const e=fn(0,i,!0);e.polygonOffset=!1;const n={opaqueFill:Qn(fn(0,i,!1)),doublePlateFill:Qn(e),orderedFill:Qn(z1(i)),poleEdges:Qn(Ue(q.METAL_POLE,i,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1})),trackEdges:Qn(Ue(q.WHITE,i,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1})),armEdges:Qn(Ue(q.WHITE,i,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1})),signFrontEdges:Qn(Ue(q.WHITE,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.55,thicknessScale:1})),signBackEdges:Qn(Ue(q.METAL_POLE,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.25,thicknessScale:1.05})),g1RedEdges:Qn(Ue(q.SIGNAL_RED,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.85,thicknessScale:1.35}))};return mh.set(i,n),n}function Ln(i,t,e,n){const s=fn(e,n,!1,!0);s.polygonOffset=!1;const r=Ue(t,n,{perInstanceFaceNormal:!0,kickWeight:0,thicknessScale:1.25});return{fillMat:s,edgeMat:r,brightHex:i,dimHex:t,glowHex:e,fillMeshes:[]}}function Ds(i,t){const e=i.fillMat.uniforms.u_useFill;e&&(e.value=t?1:0);const n=i.fillMat.uniforms.u_fillColor;n&&n.value instanceof Wt&&n.value.setHex(i.glowHex);const s=i.edgeMat.uniforms.u_color;s&&s.value instanceof Wt&&s.value.setHex(t?i.brightHex:i.dimHex);const r=i.edgeMat.uniforms.u_kickWeight;r&&(r.value=t?.85:0);for(let o=0;o<i.fillMeshes.length;o++){const a=i.fillMeshes[o];a&&(a.visible=t)}}const W1=["S","N","W","E"],sr=["S","W","N","E"];function Fu(){return{baseFill:new rt,backOutline:new rt,layer0:[],layer1:[],layer2:[],stopSignY:null}}function V1(i){const t=sr.indexOf(i),e=t>=0?t:0;return{down:sr[e%4],left:sr[(e+1)%4],up:sr[(e+2)%4],right:sr[(e+3)%4]}}function dr(i,t){Qr(i.baseFill,0,t,.095,.44),Qr(i.backOutline,0,t,.078,.44);const s=new rt;Qr(s,0,t,.105,.44),i.layer0.push({builder:s,colorHex:q.WHITE,thicknessScale:1.25});const r=new rt;Qr(r,0,t,.116,.3),i.layer1.push({builder:r,colorHex:q.SIGNAL_AMBER,thicknessScale:1.3})}function vl(i,t){dr(i,t);const e=.285,n=.055,s=Math.SQRT1_2,r=[[(-e+n)*s,t+(-e-n)*s,.128],[(e+n)*s,t+(e-n)*s,.128],[(e-n)*s,t+(e+n)*s,.128],[(-e-n)*s,t+(-e+n)*s,.128]],o=new rt;o.addPoly(r),i.layer2.push({builder:o,colorHex:q.SIGNAL_RED,thicknessScale:1.35})}function ur(i,t){const s=Math.PI/8;Vn(i.baseFill,0,t,.095,.44,8,s),Vn(i.backOutline,0,t,.078,.44,8,s);const r=new rt;Vn(r,0,t,.105,.44,8,s),i.layer0.push({builder:r,colorHex:q.SIGNAL_RED,thicknessScale:1.35});const o=new rt;Vn(o,0,t,.114,.395,8,s),i.layer0.push({builder:o,colorHex:q.WHITE,thicknessScale:.9}),i.stopSignY=t}function bs(i,t){ii(i.baseFill,0,t,.095,.44,.342,.42,!0,1),ii(i.backOutline,0,t,.078,.44,.342,.42,!0,1);const r=new rt;ii(r,0,t,.105,.44,.342,.42,!0,1),i.layer0.push({builder:r,colorHex:q.SIGNAL_RED,thicknessScale:1.35});const o=new rt;ii(o,0,t,.116,.44,.342,.42,!0,.68),i.layer1.push({builder:o,colorHex:q.SIGNAL_AMBER,thicknessScale:1.2})}function X1(i,t){ii(i.baseFill,0,t,.095,.44,.42,.342,!1,1),ii(i.backOutline,0,t,.078,.44,.42,.342,!1,1);const r=new rt;ii(r,0,t,.105,.44,.42,.342,!1,1),i.layer0.push({builder:r,colorHex:q.SIGNAL_RED,thicknessScale:1.35});const o=new rt;ii(o,0,t,.116,.44,.42,.342,!1,.7),i.layer1.push({builder:o,colorHex:q.SIGNAL_AMBER,thicknessScale:1.15});const a=new rt;G1(a,0,t-.088,.128,.155,.032,Math.PI*.25),i.layer2.push({builder:a,colorHex:q.WHITE,thicknessScale:1.35})}function _a(i,t,e,n,s){Pe(i.baseFill,0,t,.095,.62,.62),Pe(i.backOutline,0,t,.078,.62,.62);const o=new rt;Pe(o,0,t,.105,.62,.62),i.layer0.push({builder:o,colorHex:q.SIGNAL_AMBER,thicknessScale:1.2});const a=V1(e),[l,c]=s,h=P=>{const E=a[P];return E===l||E===c},d=P=>Ls(n,a[P])!==null,u=new rt,f=.026,m=.22;let p=!1;d("down")&&!h("down")&&(Pe(u,0,t-m*.5,.115,f*2,m),p=!0),d("up")&&!h("up")&&(Pe(u,0,t+m*.5,.115,f*2,m),p=!0),d("left")&&!h("left")&&(Pe(u,-m*.5,t,.115,m,f*2),p=!0),d("right")&&!h("right")&&(Pe(u,m*.5,t,.115,m,f*2),p=!0),p&&i.layer1.push({builder:u,colorHex:q.METAL_POLE,thicknessScale:.95});const g=h("down"),_=h("up"),x=h("left"),S=h("right"),M=new rt,R=.064,A=.235,y=.128;if(Pe(M,0,t,y,R*2,R*2,[!g,!S,!_,!x]),g){const P=A-R;Pe(M,0,t-R-P*.5,y,R*2,P,[!0,!0,!1,!0])}if(_){const P=A-R;Pe(M,0,t+R+P*.5,y,R*2,P,[!1,!0,!0,!0])}if(x){const P=A-R;Pe(M,-R-P*.5,t,y,P,R*2,[!0,!1,!0,!0])}if(S){const P=A-R;Pe(M,R+P*.5,t,y,P,R*2,[!0,!0,!0,!1])}i.layer2.push({builder:M,colorHex:q.WHITE,thicknessScale:1.35})}function Bu(i,t,e){if(t==="S")return i.playerSubordinateSign??"yield";const n=Ls(i.arms,t);if(!n||!i.priorityPair)return"yield";const[s,r]=i.priorityPair,o=Ls(i.arms,s)??i.arms.S,a=Ls(i.arms,r)??i.arms.S,l=Math.max(Yt[o].curbX,Yt[a].curbX);return Yt[n].curbX<l||i.playerSubordinateSign==="stop"||(i.seed*1103515245+e*12345>>>16&3)===0?"stop":"yield"}function Y1(i){const t=-i.southApron,e=-(i.southApron+i.crossHalfZ*2),n=Yt[i.arms.S].curbX,s=Yt[i.arms.N].curbX,r=Math.max(n,s),o=.95,a=i.control==="SIGNALIZED",l=a?i.crosswalkSouth?9.8:.4:1.4,c=a?i.crosswalkNorth?9.8:.4:1.4,h=a?9.8:1.4,d=[{arm:"S",x:n+o,z:Math.min(-.6,t+l),rotY:0},{arm:"N",x:-(s+o),z:Math.max(-i.length+.6,e-c),rotY:Math.PI}];return i.arms.W!==null&&d.push({arm:"W",x:-(r+h),z:Math.min(-.4,t+o),rotY:-Math.PI*.5}),i.arms.E!==null&&d.push({arm:"E",x:r+h,z:Math.max(-i.length+.4,e-o),rotY:Math.PI*.5}),d}function K1(i,t){const e=new _e;if(i.connectorKind==="RAILWAY"||i.connectorKind==="SEAMLESS_PARKING"||i.control!=="PRIORITY_PAIR"&&i.control!=="EQUAL_RIGHT_HAND"&&i.control!=="SIGNALIZED"||i.control==="SIGNALIZED"&&!i.signalFlashingAmber&&(i.seed&255)>=218)return e;const n=i.priorityPair!==null?i.priorityPair[0]==="S"||i.priorityPair[1]==="S":Math.max(Yt[i.arms.S].roadClass,Yt[i.arms.N].roadClass)>=Math.max(i.arms.W!==null?Yt[i.arms.W].roadClass:0,i.arms.E!==null?Yt[i.arms.E].roadClass:0),s=Y1(i),r=Xs(t),o=[],a=[],l=[],c=[],h=[],d=[];for(let u=0;u<s.length;u++){const f=s[u];if(!f)continue;const m=f.arm,p=Ls(i.arms,m);if(!p)continue;const g=Fu();let _=3.18;if(i.control==="EQUAL_RIGHT_HAND")X1(g,3.15),_=3.2;else if(i.control==="SIGNALIZED"){const A=m==="S"||m==="N";(n?A:!A)?dr(g,2.65):bs(g,2.65),_=0}else if(i.control==="PRIORITY_PAIR"&&i.priorityPair!==null){const[A,y]=i.priorityPair;if(m===A||m===y)i.showT6Plate?(dr(g,3.65),_a(g,2.75,m,i.arms,i.priorityPair),_=3.7):(dr(g,3.15),_=3.2);else{const E=W1.indexOf(m),v=Bu(i,m,E>=0?E:0);m==="S"||m==="N"&&(A==="W"&&y==="E"||A==="E"&&y==="W")||Yt[p].roadClass===2?i.showT6Plate?(vl(g,4.58),v==="stop"?ur(g,3.62):bs(g,3.62),_a(g,2.75,m,i.arms,i.priorityPair),_=4.64):(vl(g,4.02),v==="stop"?ur(g,2.98):bs(g,2.98),_=4.08):i.showT6Plate?(v==="stop"?ur(g,3.65):bs(g,3.65),_a(g,2.75,m,i.arms,i.priorityPair),_=3.7):(v==="stop"?ur(g,3.15):bs(g,3.15),_=3.2)}}const x=_<=0?.12:0,S=f.x+Math.sin(f.rotY)*x,M=f.z+Math.cos(f.rotY)*x,R=Sr(S,0,M,f.rotY);if(_>0){const A=new rt;A.addCylinderY(0,_*.5,0,.042,.046,_,8),o.push({builder:A,colorHex:m==="S"?q.METAL_POLE:4608608,thicknessScale:m==="S"?.95:.85,matrix:R})}a.push({builder:g.baseFill,colorHex:0,matrix:R}),g.backOutline.getRawBuffers().pos.length>0&&l.push({builder:g.backOutline,colorHex:q.METAL_POLE,thicknessScale:1,matrix:R,faceZ:-1});for(let A=0;A<g.layer0.length;A++){const y=g.layer0[A];y&&c.push({...y,matrix:R,faceZ:1})}for(let A=0;A<g.layer1.length;A++){const y=g.layer1[A];y&&h.push({...y,matrix:R,faceZ:1})}for(let A=0;A<g.layer2.length;A++){const y=g.layer2[A];y&&d.push({...y,matrix:R,faceZ:1})}if(g.stopSignY!==null){const A=new wo(36,{lineWidth:.022,glow:.7,depthTest:!0,fogDensity:Un.FOG_DENSITY_BASE,frontOnly:!0});A.begin(),A.addText("STOP",{x:0,y:g.stopSignY,z:.132,scale:.185,color:q.WHITE,align:"center"}),A.commit(),A.mesh.position.set(S,0,M),A.mesh.rotation.y=f.rotY,A.mesh.renderOrder=6,e.add(A.mesh)}}if(o.length>0){const u=oe(o);u.hull?.dispose(),e.add(new _t(u.fill,r.opaqueFill),new _t(u.edges,r.poleEdges))}if(a.length>0){const u=oe(a);u.edges.dispose(),u.hull?.dispose(),e.add(new _t(u.fill,r.doublePlateFill))}if(l.length>0){const u=oe(l);u.fill.dispose(),u.hull?.dispose();const f=new _t(u.edges,r.signBackEdges);f.renderOrder=1,e.add(f)}if(c.length>0){const u=oe(c);u.fill.dispose(),u.hull?.dispose();const f=new _t(u.edges,r.signFrontEdges);f.renderOrder=1,e.add(f)}if(h.length>0){const u=oe(h);u.hull?.dispose();const f=new _t(u.fill,r.orderedFill);f.renderOrder=2;const m=new _t(u.edges,r.signFrontEdges);m.renderOrder=3,e.add(f,m)}if(d.length>0){const u=oe(d);u.hull?.dispose();const f=new _t(u.fill,r.orderedFill);f.renderOrder=4;const m=new _t(u.edges,r.signFrontEdges);m.renderOrder=5,e.add(f,m)}return e}function Z1(i,t,e,n){const s=e-.21;Pe(t,-.115,s,n,.052,.034),Pe(t,0,s,n,.052,.034),Pe(t,.115,s,n,.052,.034),Vn(i,0,e+.105,n,.034,6,0),Pe(i,0,e-.005,n,.056,.095),i.addPoly([[-.072,e-.165,n],[-.038,e-.165,n],[-.006,e-.055,n],[-.034,e-.055,n]]),i.addPoly([[.036,e-.165,n],[.07,e-.165,n],[.034,e-.055,n],[.006,e-.055,n]])}function gh(i,t){const e=new _e;if(i.length===0)return e;const n=.72,s=2.8,r=3.16,o=Xs(t),a=[],l=[],c=[],h=[];for(let d=0;d<i.length;d++){const u=i[d];if(!u)continue;const f=Sr(u.x,0,u.z,u.rotY),m=new rt;m.addCylinderY(0,r*.5,0,.042,.046,r,8),a.push({builder:m,colorHex:u.isPlayerFacing?q.METAL_POLE:4608608,thicknessScale:u.isPlayerFacing?.95:.85,matrix:f});const p=new rt;Pe(p,0,s,.095,n,n),l.push({builder:p,colorHex:0,matrix:f});const g=new rt;Pe(g,0,s,.078,n,n),c.push({builder:g,colorHex:q.METAL_POLE,thicknessScale:1,matrix:f,faceZ:-1});const _=new rt;Pe(_,0,s,.106,n,n);const x=new rt;ii(x,0,s,.114,.29,.26,.27,!1,1);const S=new rt,M=new rt;Z1(S,M,s,.12),h.push({builder:_,colorHex:q.SWIFT_L_BLUE,thicknessScale:1.35,matrix:f,faceZ:1},{builder:x,colorHex:q.WHITE,thicknessScale:1.15,matrix:f,faceZ:1},{builder:S,colorHex:q.WHITE,thicknessScale:1.1,matrix:f,faceZ:1},{builder:M,colorHex:q.SWIFT_L_BLUE,thicknessScale:1.15,matrix:f,faceZ:1})}if(a.length>0){const d=oe(a);d.hull?.dispose(),e.add(new _t(d.fill,o.opaqueFill),new _t(d.edges,o.poleEdges))}if(l.length>0){const d=oe(l);d.edges.dispose(),d.hull?.dispose(),e.add(new _t(d.fill,o.doublePlateFill))}if(c.length>0){const d=oe(c);d.fill.dispose(),d.hull?.dispose();const u=new _t(d.edges,o.signBackEdges);u.renderOrder=1,e.add(u)}if(h.length>0){const d=oe(h);d.fill.dispose(),d.hull?.dispose();const u=new _t(d.edges,o.signFrontEdges);u.renderOrder=2,e.add(u)}return e}function jr(i,t){const e=new _e,n=Xs(t),s=Fu(),r=2.25,o=2.3;i==="priority"?dr(s,r):i==="end_priority"?vl(s,r):i==="stop"?ur(s,r):bs(s,r);const a=new rt;a.addCylinderY(0,o*.5,0,.042,.046,o,8);const l=oe([{builder:a,colorHex:q.METAL_POLE,thicknessScale:.95}]);l.hull?.dispose(),e.add(new _t(l.fill,n.opaqueFill),new _t(l.edges,n.poleEdges));const c=oe([{builder:s.baseFill,colorHex:0}]);c.edges.dispose(),c.hull?.dispose(),e.add(new _t(c.fill,n.doublePlateFill));const h=oe([{builder:s.backOutline,colorHex:q.METAL_POLE,thicknessScale:1,faceZ:-1}]);h.fill.dispose(),h.hull?.dispose();const d=new _t(h.edges,n.signBackEdges);if(d.renderOrder=1,e.add(d),s.layer0.length>0){const u=oe(s.layer0.map(m=>({...m,faceZ:1})));u.fill.dispose(),u.hull?.dispose();const f=new _t(u.edges,n.signFrontEdges);f.renderOrder=1,e.add(f)}if(s.layer1.length>0){const u=oe(s.layer1.map(p=>({...p,faceZ:1})));u.hull?.dispose();const f=new _t(u.fill,n.orderedFill);f.renderOrder=2;const m=new _t(u.edges,n.signFrontEdges);m.renderOrder=3,e.add(f,m)}if(s.layer2.length>0){const u=oe(s.layer2.map(p=>({...p,faceZ:1})));u.hull?.dispose();const f=new _t(u.fill,n.orderedFill);f.renderOrder=4;const m=new _t(u.edges,n.signFrontEdges);m.renderOrder=5,e.add(f,m)}if(s.stopSignY!==null){const u=new wo(36,{lineWidth:.022,glow:.7,depthTest:!0,fogDensity:Un.FOG_DENSITY_BASE,frontOnly:!0});u.begin(),u.addText("STOP",{x:0,y:s.stopSignY,z:.132,scale:.185,color:q.WHITE,align:"center"}),u.commit(),u.mesh.renderOrder=6,e.add(u.mesh)}return e}function fr(i,t,e,n,s,r,o,a,l,c,h){i.addBox(s,r,o,a,l,c);const u=o+c*.5+.025,f=l*.29;Vn(t,s,r+f,u,h,10,0),Vn(e,s,r,u,h,10,0),Vn(n,s,r-f,u,h,10,0)}function q1(i,t){const e=new _e,n=-i.southApron,s=-(i.southApron+i.crossHalfZ*2),r=Yt[i.arms.S].curbX,o=Yt[i.arms.N].curbX,a=Math.max(r,o),l=i.crosswalkSouth?9.8:.4,c=i.crosswalkNorth?9.8:.4,h=9.8,d=.95,u=[{arm:"S",axis:"NS",x:r+d,z:Math.min(-.5,n+l),rotY:0},{arm:"N",axis:"NS",x:-(o+d),z:Math.max(-i.length+.5,s-c),rotY:Math.PI}];i.arms.W!==null&&u.push({arm:"W",axis:"WE",x:-(a+h),z:n+d,rotY:-Math.PI*.5}),i.arms.E!==null&&u.push({arm:"E",axis:"WE",x:a+h,z:s-d,rotY:Math.PI*.5});const f=Ln(q.SIGNAL_RED,q.SIGNAL_RED_DIM,q.SIGNAL_RED_GLOW_FILL,t),m=Ln(q.SIGNAL_AMBER,q.SIGNAL_AMBER_DIM,q.SIGNAL_AMBER_GLOW_FILL,t),p=Ln(q.SIGNAL_GREEN,q.SIGNAL_GREEN_DIM,q.SIGNAL_GREEN_GLOW_FILL,t),g=Ln(q.SIGNAL_RED,q.SIGNAL_RED_DIM,q.SIGNAL_RED_GLOW_FILL,t),_=Ln(q.SIGNAL_AMBER,q.SIGNAL_AMBER_DIM,q.SIGNAL_AMBER_GLOW_FILL,t),x=Ln(q.SIGNAL_GREEN,q.SIGNAL_GREEN_DIM,q.SIGNAL_GREEN_GLOW_FILL,t),S=Xs(t),M=[],R=[],A=[],y=[],P=[],E=[],v=[];for(let k=0;k<u.length;k++){const I=u[k];if(!I)continue;const L=Ls(i.arms,I.arm);if(!L)continue;const F=Yt[L],O=new rt,X=new rt,tt=new rt,it=new rt;if(F.roadClass===2){O.addCylinderY(0,3.22,0,.14,.18,6.45,8);const Et=-Math.min(F.curbX*.54+.4,4),V=Math.abs(Et)+.85;O.addBox(Et*.5,6.2,0,V,.22,.22),fr(O,X,tt,it,Et,5.4,.18,.64,1.56,.42,.21),fr(O,X,tt,it,0,3.95,.24,.52,1.32,.36,.17)}else O.addCylinderY(0,2.35,0,.09,.11,4.7,8),fr(O,X,tt,it,0,3.95,.28,.52,1.32,.36,.17);const ct=Sr(I.x,0,I.z,I.rotY);M.push({builder:O,colorHex:q.METAL_POLE,thicknessScale:.95,matrix:ct}),I.axis==="NS"?(R.push({builder:X,colorHex:q.WHITE,matrix:ct,faceZ:1}),A.push({builder:tt,colorHex:q.WHITE,matrix:ct,faceZ:1}),y.push({builder:it,colorHex:q.WHITE,matrix:ct,faceZ:1})):(P.push({builder:X,colorHex:q.WHITE,matrix:ct,faceZ:1}),E.push({builder:tt,colorHex:q.WHITE,matrix:ct,faceZ:1}),v.push({builder:it,colorHex:q.WHITE,matrix:ct,faceZ:1}))}const b=(k,I)=>{if(k.length===0)return;const L=oe(k);L.hull?.dispose();const F=new _t(L.fill,I.fillMat),O=new _t(L.edges,I.edgeMat);O.renderOrder=2,I.fillMeshes.push(F),e.add(F,O)};if(b(R,f),b(A,m),b(y,p),b(P,g),b(E,_),b(v,x),M.length>0){const k=oe(M);k.hull?.dispose(),e.add(new _t(k.fill,S.opaqueFill),new _t(k.edges,S.poleEdges))}const U=(k,I,L,F)=>{Ds(I,k==="red"||k==="red_yellow"),Ds(L,k==="red_yellow"||k==="yellow"),Ds(F,k==="green")},D=(k,I)=>{U(k,f,m,p),U(I,g,_,x)};return D("green","red"),{root:e,setPhases:D}}function $1(i){const t=new _e,e=Xs(i),n=new rt,s=new rt,r=new rt,o=new rt,a=2,l=-1.6;n.addCylinderY(a,3.22,0,.14,.18,6.45,8),n.addBox((a+l)*.5,6.2,0,a-l+.85,.22,.22),fr(n,s,r,o,l,5.4,.18,.64,1.56,.42,.21),fr(n,s,r,o,a,3.95,.24,.52,1.32,.36,.17);const c=oe([{builder:n,colorHex:q.METAL_POLE,thicknessScale:.95}]);c.hull?.dispose(),t.add(new _t(c.fill,e.opaqueFill),new _t(c.edges,e.poleEdges));const h=Ln(q.SIGNAL_RED,q.SIGNAL_RED_DIM,q.SIGNAL_RED_GLOW_FILL,i),d=Ln(q.SIGNAL_AMBER,q.SIGNAL_AMBER_DIM,q.SIGNAL_AMBER_GLOW_FILL,i),u=Ln(q.SIGNAL_GREEN,q.SIGNAL_GREEN_DIM,q.SIGNAL_GREEN_GLOW_FILL,i),f=(m,p,g)=>{const _=oe([{builder:m,colorHex:q.WHITE,faceZ:1}]);_.hull?.dispose();const x=new _t(_.fill,p.fillMat),S=new _t(_.edges,p.edgeMat);S.renderOrder=2,p.fillMeshes.push(x),t.add(x,S),Ds(p,g)};return f(s,h,!1),f(r,d,!1),f(o,u,!0),t}const _h=new Map;function J1(i,t){const e=[],s=new rt;s.addBox(-t*(.44*.5),0,0,.44,.14,.08),e.push({builder:s,colorHex:q.METAL_POLE,thicknessScale:1});const o=Math.max(2,Math.round(i/.65)),a=i/o,l=.11,c=.06;for(let h=0;h<o;h++){const d=new rt,u=t*(h+.5)*a;d.addBox(u,0,0,a,l,c),e.push({builder:d,colorHex:h%2===0?q.SIGNAL_RED:q.WHITE,thicknessScale:1.25})}return oe(e)}function Sh(i,t){const e=`${i.toFixed(2)}:${t}`,n=_h.get(e);if(n!==void 0)return n;const s=J1(i,t);return s.hull?.dispose(),s.fill.userData.shared=!0,s.edges.userData.shared=!0,_h.set(e,s),s}function Q1(i,t,e,n){if(i<=0)return null;const s=new _e,r=[[e+22,1],[e+44,2],[e+66,3]],o=t+.65,a=.34,l=1.02,c=1.52,h=2.02,d=[],u=[],f=new rt,m=new rt,p=new rt;for(let E=0;E<i;E++){const v=r[E];if(!v)continue;const[b,U]=v,D=new rt;D.addCylinderY(o,h*.5,b,.042,.046,h,8),d.push({builder:D,colorHex:q.METAL_POLE,thicknessScale:.95});const k=new rt;Pe(k,o,c,b+.095,a,l),u.push({builder:k,colorHex:0}),Pe(p,o,c,b+.078,a,l),Pe(f,o,c,b+.105,a,l);const I=a*.5-.025,L=.11,F=.13,O=c+l*.5-.18,X=.25;for(let tt=0;tt<U;tt++){const it=O-tt*X;m.addPoly([[o-I,it-F-L*.5,b+.118],[o+I,it+F-L*.5,b+.118],[o+I,it+F+L*.5,b+.118],[o-I,it-F+L*.5,b+.118]])}}const g=oe(d);g.hull?.dispose(),s.add(new _t(g.fill,n.opaqueFill),new _t(g.edges,n.poleEdges));const _=oe(u);_.edges.dispose(),_.hull?.dispose(),s.add(new _t(_.fill,n.doublePlateFill));const x=oe([{builder:p,colorHex:q.METAL_POLE,thicknessScale:1,faceZ:-1}]);x.fill.dispose(),x.hull?.dispose();const S=new _t(x.edges,n.signBackEdges);S.renderOrder=1,s.add(S);const M=oe([{builder:f,colorHex:q.WHITE,thicknessScale:1.15,faceZ:1}]);M.fill.dispose(),M.hull?.dispose();const R=new _t(M.edges,n.signFrontEdges);R.renderOrder=2,s.add(R);const A=oe([{builder:m,colorHex:q.SIGNAL_RED,thicknessScale:1,faceZ:1}]);A.hull?.dispose();const y=new _t(A.fill,n.orderedFill);y.renderOrder=3;const P=new _t(A.edges,n.g1RedEdges);return P.renderOrder=4,s.add(y,P),s}function ku(i,t,e,n=0,s=i){const r=new _e,o=Xs(e),a=t===2,l=a?[-1.9,1.9]:[0],c=a?6.1:4.2,h=-c,d=c-.35,u=i+1.05,f=[],m=new rt,p=new rt;for(let ot=0;ot<l.length;ot++){const at=l[ot];if(at!==void 0){m.addBox(0,.055,at-.78,76,.09,.09),m.addBox(0,.055,at+.78,76,.09,.09);for(let ut=-36;ut<=36;ut+=1.6)p.addBox(ut,.02,at,.24,.04,2.24)}}f.push({builder:m,colorHex:q.WHITE,thicknessScale:1.15},{builder:p,colorHex:q.METAL_POLE,thicknessScale:.75,maxDist:56});const g=oe(f);g.hull?.dispose(),r.add(new _t(g.fill,o.opaqueFill),new _t(g.edges,o.trackEdges));const _=[],x=[],S=[],M=Ln(q.SIGNAL_RED,q.REFLECTOR_RED,q.SIGNAL_RED_GLOW_FILL,e),R=Ln(q.SIGNAL_RED,q.REFLECTOR_RED,q.SIGNAL_RED_GLOW_FILL,e),A=[[d,0],[-d,Math.PI]],y=[-u,u],P=3.05;for(let ot=0;ot<A.length;ot++){const at=A[ot];if(!at)continue;const[ut,gt]=at,vt=new rt,dt=new rt,xt=Sr(0,0,ut,gt);for(let Tt=0;Tt<y.length;Tt++){const N=y[Tt];if(N===void 0)continue;const Ut=gt===0?N:-N,Ot=Sr(N,0,ut,gt),Ft=new rt;Ft.addCylinderY(0,P*.5,0,.11,.14,P,8),Ft.addBox(0,.62,.35,.55,1.24,.55),Ft.addBox(0,2.68,.14,1.06,.48,.06),_.push({builder:Ft,colorHex:q.METAL_POLE,thicknessScale:1,matrix:Ot}),Vn(vt,Ut-.3,2.68,.195,.185,10,0),Vn(dt,Ut+.3,2.68,.195,.185,10,0)}x.push({builder:vt,colorHex:q.WHITE,matrix:xt,faceZ:1}),S.push({builder:dt,colorHex:q.WHITE,matrix:xt,faceZ:1})}const E=oe(x);E.hull?.dispose();const v=new _t(E.fill,M.fillMat),b=new _t(E.edges,M.edgeMat);b.renderOrder=2,M.fillMeshes.push(v);const U=oe(S);U.hull?.dispose();const D=new _t(U.fill,R.fillMat),k=new _t(U.edges,R.edgeMat);if(k.renderOrder=2,R.fillMeshes.push(D),r.add(v,b,D,k),_.length>0){const ot=oe(_);ot.hull?.dispose(),r.add(new _t(ot.fill,o.opaqueFill),new _t(ot.edges,o.poleEdges))}const I=u+.15,L=Sh(I,1),F=Sh(I,-1),O=(ot,at,ut)=>{const gt=new _e;return gt.position.set(ot,1.08,at),gt.add(new _t(ut.fill,o.opaqueFill),new _t(ut.edges,o.armEdges)),r.add(gt),gt},X=O(-u,c,L),tt=O(u,c,F),it=O(-u,h,L),ct=O(u,h,F),Et=Q1(n,s,d,o);Et&&r.add(Et);const V=(ot,at)=>{Ds(M,ot),Ds(R,at)},st=ot=>{X.rotation.z=ot,tt.rotation.z=-ot,it.rotation.z=ot,ct.rotation.z=-ot};return V(!1,!1),st(Math.PI*.48),{root:r,curbX:i,trackCount:t,southGateLocalZ:c,northGateLocalZ:h,southLeftGatePivot:X,southRightGatePivot:tt,northLeftGatePivot:it,northRightGatePivot:ct,setLamps:V,setAllGateAngles:st}}const Qe=.008,nt=.22,Qt=.014,Me=.015,un=.022,ye=42,to=16,Ye=.24,j1=.24,rr=.5,xh=.5,Mh=10,vh=12,Ke=2,tS=.6,Tn=Ke+tS;function eS(i){let t=(i|0)^2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sa(i,t){const e=i.uniforms.u_color;e!==void 0&&e.value instanceof Wt&&e.value.setHex(t)}function Eh(i){const t=i.length,e=new Float32Array(t*3),n=new Float32Array(t*3),s=new hi,r=new Z;for(let a=0;a<t;a++){const l=i[a];if(!l)continue;const c=l[0],h=l[1];e[a*3]=c[0],e[a*3+1]=c[1],e[a*3+2]=c[2],n[a*3]=h[0],n[a*3+1]=h[1],n[a*3+2]=h[2],r.set(c[0],c[1],c[2]),s.expandByPoint(r),r.set(h[0],h[1],h[2]),s.expandByPoint(r)}const o=new yo;return o.setAttribute("position",new Ze([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("a_p0",new en(e,3)),o.setAttribute("a_p1",new en(n,3)),o.instanceCount=t,o.boundingSphere=new ui,s.isEmpty()||s.getBoundingSphere(o.boundingSphere),o}function jt(i,t,e,n=Kt.SEGMENT_LENGTH){const s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=Math.hypot(s,r,o);if(a<1e-4)return;const l=Math.max(1,Math.ceil(a/n));for(let c=0;c<l;c++){const h=c/l,d=(c+1)/l;i.push([[t[0]+s*h,t[1]+r*h,t[2]+o*h],[t[0]+s*d,t[1]+r*d,t[2]+o*d]])}}function Be(i,t,e){if(t-i<.05)return[];let n=[[i,t]];for(let s=0;s<e.length;s++){const r=e[s];if(!r)continue;const o=Math.min(r[0],r[1]),a=Math.max(r[0],r[1]),l=[];for(let c=0;c<n.length;c++){const h=n[c];if(!h)continue;const d=h[0],u=h[1];a<=d||o>=u?l.push(h):(o-d>.12&&l.push([d,o]),u-a>.12&&l.push([a,u]))}n=l}return n}function Mo(i,t,e,n,s,r=Me,o=!0,a=!0){const l=n-s;if(l<.05)return;const c=e*.5,h=Math.max(1,Math.ceil(l/24));for(let d=0;d<h;d++){const u=n-l*d/h,f=n-l*(d+1)/h;i.addPoly([[t-c,r,u],[t+c,r,u],[t+c,r,f],[t-c,r,f]],[o&&d===0,!0,a&&d===h-1,!0])}}function ti(i,t,e,n,s,r=Me,o=!0,a=!0){if(s-n<.05)return;const l=e*.5;i.addPoly([[n,r,t+l],[s,r,t+l],[s,r,t-l],[n,r,t-l]],[!0,a,!0,o])}function nS(i,t,e,n,s=Me){const r=n-e-2*xh;if(r<rr)return;const o=rr+xh,a=Math.floor((r-rr)/o)+1,l=(a-1)*o+rr,c=(e+n)*.5-l*.5,h=j1*.5;for(let d=0;d<t.length;d++){const u=t[d];if(u!==void 0)for(let f=0;f<a;f++){const m=c+f*o,p=m+rr;i.addPoly([[u-h,s,p],[u+h,s,p],[u+h,s,m],[u-h,s,m]])}}}function Th(i,t,e){const n=[];for(let r=0;r<i.length;r++){const o=i[r];if(!o)continue;const a=Math.max(t,Math.min(o[0],o[1])),l=Math.min(e,Math.max(o[0],o[1]));l-a>.05&&n.push([a,l])}if(n.length<=1)return n;n.sort((r,o)=>r[0]-o[0]);const s=[n[0]];for(let r=1;r<n.length;r++){const o=n[r],a=s[s.length-1];o[0]<=a[1]+.05?o[1]>a[1]&&(a[1]=o[1]):s.push([o[0],o[1]])}return s}function or(i){return Yt[i].asphaltHalfWidth-.5}function eo(i){return i==="WIDE_2X2"?[.26,6.6]:i==="WIDE_PARKING"?[.26,3.25]:[.26,3.3]}function xa(i,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,h=(e+n)*.5-c*.5,d=.5*.5,u=t+2,f=t-2;for(let m=0;m<l;m++){const p=h+m*1;i.addPoly([[p-d,Me,u],[p+d,Me,u],[p+d,Me,f],[p-d,Me,f]])}}function Ah(i,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,h=(e+n)*.5-c*.5,d=.5*.5,u=t-2,f=t+2;for(let m=0;m<l;m++){const p=h+m*1;i.addPoly([[u,Me,p+d],[f,Me,p+d],[f,Me,p-d],[u,Me,p-d]])}}function yh(i,t,e,n,s,r,o=Me){const a=t+.25,l=t-.25,c=[e,n];for(let u=0;u<r.length;u++){const f=r[u];if(!f)continue;const m=Math.max(e,f[0]),p=Math.min(n,f[1]);p-m>.005&&c.push(m,p)}c.sort((u,f)=>u-f);const h=[c[0]];for(let u=1;u<c.length;u++){const f=c[u];f-h[h.length-1]>.004&&h.push(f)}const d=h.length-1;for(let u=0;u<d;u++){const f=h[u],m=h[u+1],p=(f+m)*.5;let g=!1;for(let R=0;R<r.length;R++){const A=r[R];if(A&&p>=A[0]-.002&&p<=A[1]+.002){g=!0;break}}const _=!(g&&s===1),x=!(g&&s===-1),S=u===d-1,M=u===0;i.addPoly([[f,o,a],[m,o,a],[m,o,l],[f,o,l]],[_,S,x,M])}}function bh(i,t,e,n,s,r,o=Me){const a=t-.25,l=t+.25,c=[e,n];for(let u=0;u<r.length;u++){const f=r[u];if(!f)continue;const m=Math.max(e,f[0]),p=Math.min(n,f[1]);p-m>.005&&c.push(m,p)}c.sort((u,f)=>u-f);const h=[c[0]];for(let u=1;u<c.length;u++){const f=c[u];f-h[h.length-1]>.004&&h.push(f)}const d=h.length-1;for(let u=0;u<d;u++){const f=h[u],m=h[u+1],p=(f+m)*.5;let g=!1;for(let R=0;R<r.length;R++){const A=r[R];if(A&&p>=A[0]-.002&&p<=A[1]+.002){g=!0;break}}const _=!(g&&s===-1),x=!(g&&s===1),S=u===d-1,M=u===0;i.addPoly([[a,o,m],[l,o,m],[l,o,f],[a,o,f]],[S,x,M,_])}}function Ti(i,t,e,n,s,r,o=[]){const a=s-n;if(a<.5)return;if(t==="P12"){yh(i,e,n,s,r,o,Me);return}if(t==="P13"){const g=Math.max(1,Math.floor((a-.5)/.72)+1),_=(g-1)*.72,x=(n+s)*.5-_*.5;for(let S=0;S<g;S++){const M=x+S*.72;r===1?i.addPoly([[M,un,e+.3],[M+.5*.5,un,e-.3],[M-.5*.5,un,e-.3]]):i.addPoly([[M,un,e-.3],[M-.5*.5,un,e+.3],[M+.5*.5,un,e+.3]])}return}const l=.5,c=1;if(o.length>0){const f=Math.max(1,Math.floor((a-l)/c)+1),m=r===1?n:s-l,p=r===1?1:-1;for(let g=0;g<f;g++){const _=m+g*p*c,x=_+l;yh(i,e,Math.min(_,x),Math.max(_,x),r,o,Me)}return}const h=Math.max(1,Math.floor((a-l)/c)+1),d=(h-1)*c,u=(n+s)*.5-d*.5;for(let f=0;f<h;f++){const m=u+f*c;ti(i,e,l,m-l*.5,m+l*.5,un)}}function no(i,t,e,n,s,r,o=[]){const a=s-n;if(a<.5)return;if(t==="P12"){bh(i,e,n,s,r,o,Me);return}if(t==="P13"){const g=Math.max(1,Math.floor((a-.5)/.72)+1),_=(g-1)*.72,x=(n+s)*.5-_*.5;for(let S=0;S<g;S++){const M=x+S*.72;r===-1?i.addPoly([[e-.3,un,M],[e+.3,un,M+.5*.5],[e+.3,un,M-.5*.5]]):i.addPoly([[e+.3,un,M],[e-.3,un,M-.5*.5],[e-.3,un,M+.5*.5]])}return}const l=.5,c=1;if(o.length>0){const f=Math.max(1,Math.floor((a-l)/c)+1),m=r===-1?n:s-l,p=r===-1?1:-1;for(let g=0;g<f;g++){const _=m+g*p*c,x=_+l;bh(i,e,Math.min(_,x),Math.max(_,x),r,o,Me)}return}const h=Math.max(1,Math.floor((a-l)/c)+1),d=(h-1)*c,u=(n+s)*.5-d*.5;for(let f=0;f<h;f++){const m=u+f*c;Mo(i,e,l,m+l*.5,m-l*.5,un)}}function Rh(i,t,e,n,s,r=4.6,o=Kt.SEGMENT_LENGTH){const a=Math.floor(-n/o),l=Math.ceil(-e/o);for(let c=a;c<=l;c++){const h=-(c*o+o*.5),d=Math.min(n,h+r*.5),u=Math.max(e,h-r*.5);if(d-u<.8)continue;let f=!1;for(let m=0;m<s.length;m++){const p=s[m];if(p&&d>p[0]-.4&&u<p[1]+.4){f=!0;break}}if(!f)for(let m=0;m<t.length;m++){const p=t[m];p!==void 0&&Mo(i,p,.1,d,u)}}}function ar(i,t,e){i.traverse(n=>{if(n instanceof _t)if(n.geometry&&!n.geometry.userData.shared&&t.add(n.geometry),Array.isArray(n.material))for(let s=0;s<n.material.length;s++){const r=n.material[s];r&&!r.userData.shared&&e.add(r)}else n.material&&!n.material.userData.shared&&e.add(n.material)})}function Ts(i,t,e,n,s,r,o){n-s<.01||(i.addPoly([[t,nt,n],[e,nt,n],[e,nt,s],[t,nt,s]]),i.addPoly([[e,Qe,n],[e,Qe,s],[e,nt,s],[e,nt,n]]),i.addPoly([[t,Qe,s],[t,Qe,n],[t,nt,n],[t,nt,s]]),r&&i.addPoly([[t,Qe,n],[e,Qe,n],[e,nt,n],[t,nt,n]]),o&&i.addPoly([[e,Qe,s],[t,Qe,s],[t,nt,s],[e,nt,s]]))}function wh(i,t,e,n,s,r,o){n-o<.01||(i.addPoly([[t,nt,n],[e,nt,n],[r,nt,o],[s,nt,o]]),i.addPoly([[e,Qe,n],[r,Qe,o],[r,nt,o],[e,nt,n]]),i.addPoly([[s,Qe,o],[t,Qe,n],[t,nt,n],[s,nt,o]]))}function io(i,t,e,n,s){e-t<.01||s-n<.01||(i.addPoly([[t,nt,s],[e,nt,s],[e,nt,n],[t,nt,n]]),i.addPoly([[t,Qe,s],[e,Qe,s],[e,nt,s],[t,nt,s]]),i.addPoly([[e,Qe,n],[t,Qe,n],[t,nt,n],[e,nt,n]]))}class iS{shared;buildingGeos;curbFillMat;curbEdgeMat;solidLineMat;sideRoadMat;kamienicaMat;prlMat;tmpColor=new Wt;constructor(t){this.shared=t,this.buildingGeos=H1();const e=Ci();this.curbFillMat=fn(0,t,!1),this.curbEdgeMat=Ue(e.curb,t,{kickWeight:.45,thicknessScale:1.05}),this.solidLineMat=Ue(e.lineSolid,t,{kickWeight:.45,thicknessScale:1,blendMax:!0}),this.sideRoadMat=Ue(e.sideRoad,t,{kickWeight:.28,thicknessScale:.9,blendMax:!0}),this.kamienicaMat=Sl(16777215,t,{kickWeight:.5,thicknessScale:.9,instanced:!0,instancedColor:!0}),this.prlMat=Sl(16777215,t,{kickWeight:.45,thicknessScale:.85,instanced:!0,instancedColor:!0})}applyTheme(t){Sa(this.curbEdgeMat,t.curb),Sa(this.solidLineMat,t.lineSolid),Sa(this.sideRoadMat,t.sideRoad)}createChunk(t){return t.kind==="road"?this.createRoadChunk(t):this.createConnectorChunk(t)}dispose(){this.buildingGeos.dispose(),this.curbFillMat.dispose(),this.curbEdgeMat.dispose(),this.solidLineMat.dispose(),this.sideRoadMat.dispose(),this.kamienicaMat.dispose(),this.prlMat.dispose()}createRoadChunk(t){const e=new _e,n=new Set,s=new Set,r=[],o=Yt[t.profile],a=o.curbX,l=o.sidewalkOuterX,c=o.asphaltHalfWidth,h=t.length,d=new rt;Ts(d,-l,-a,0,-h,!1,!1),Ts(d,a,l,0,-h,!1,!1);const u=d.build();n.add(u),e.add(new _t(u,this.curbFillMat));const f=[],m=[[-l,nt],[-a,nt],[-a,Qt],[a,Qt],[a,nt],[l,nt]];for(let I=0;I<m.length;I++){const L=m[I];L&&jt(f,[L[0],L[1],0],[L[0],L[1],-h],Kt.SEGMENT_LENGTH)}for(let I=0;I>-h+.5;I-=Kt.SEGMENT_LENGTH)f.push([[-l,nt,I],[-a,nt,I]]),f.push([[-a,Qt,I],[-a,nt,I]]),f.push([[a,nt,I],[l,nt,I]]),f.push([[a,Qt,I],[a,nt,I]]);const p=Eh(f);n.add(p);const g=new _t(p,this.curbEdgeMat);g.renderOrder=2,g.frustumCulled=!1,e.add(g);const _=[],x=[[-to,0],[-h,-h+to]];for(let I=0;I<t.midblockCrosswalkLocalZs.length;I++){const L=t.midblockCrosswalkLocalZs[I];L!==void 0&&(_.push([L-Tn,L+Tn]),x.push([L-Tn-to,L+Tn+to]))}const S=Th(x,-h,0),M=[..._,...S],R=new rt,A=(I,L,F,O)=>{Mo(R,I,L,F,O,Me,F<-.02,O>-h+.02)};if(t.centerLineStyle==="double_solid"){const I=Be(-h,0,_);for(let L=0;L<I.length;L++){const F=I[L];F&&(A(-.13,.09,F[1],F[0]),A(.13,.09,F[1],F[0]))}}else for(let I=0;I<S.length;I++){const L=S[I];if(!L)continue;const F=Be(L[0],L[1],_);for(let O=0;O<F.length;O++){const X=F[O];X&&(A(-.13,.09,X[1],X[0]),A(.13,.09,X[1],X[0]))}}if(t.profile==="WIDE_2X2")for(let I=0;I<S.length;I++){const L=S[I];if(!L)continue;const F=Be(L[0],L[1],_);for(let O=0;O<F.length;O++){const X=F[O];X&&(A(-3.4,.1,X[1],X[0]),A(Kt.LANE_WIDTH,.1,X[1],X[0]))}}(t.profile==="WIDE_2X2"||t.profile==="NARROW_1X1")&&(A(-c,.1,0,-h),A(c,.1,0,-h));let y=[];if(t.profile==="WIDE_PARKING"){const I=[[-Mh,0],[-h,-h+Mh]];for(let F=0;F<t.midblockCrosswalkLocalZs.length;F++){const O=t.midblockCrosswalkLocalZs[F];O!==void 0&&I.push([O-vh,O+vh])}const L=Th(I,-h,0);for(let F=0;F<L.length;F++){const O=L[F];if(!O)continue;const X=Be(O[0],O[1],_);for(let tt=0;tt<X.length;tt++){const it=X[tt];it&&(A(-3.4,Ye,it[1],it[0]),A(Kt.LANE_WIDTH,Ye,it[1],it[0]))}}y=Be(-h,0,L)}const P=[];if(t.midblockCrosswalkLocalZs.length>0){const[I,L]=eo(t.profile),F=or(t.profile);for(let O=0;O<t.midblockCrosswalkLocalZs.length;O++){const X=t.midblockCrosswalkLocalZs[O];if(X===void 0)continue;xa(R,X,-F,F);const tt=Math.min(-.4,X+Ke+2),it=Math.max(-h+.4,X-Ke-2);Ti(R,"P14",tt,I,L,1),Ti(R,"P14",it,-L,-I,-1),P.push({x:a+.9,z:X+Ke+.5,rotY:0,isPlayerFacing:!0},{x:-(a+.9),z:X-Ke-.5,rotY:Math.PI,isPlayerFacing:!1})}}if(t.centerLineStyle==="dashed"&&Rh(R,[0],-h,0,M,3.6,10),t.profile==="WIDE_2X2")Rh(R,[-3.4,Kt.LANE_WIDTH],-h,0,M);else if(t.profile==="WIDE_PARKING")for(let I=0;I<y.length;I++){const L=y[I];L&&nS(R,[-3.4,Kt.LANE_WIDTH],L[0],L[1])}if(R.getRawBuffers().pos.length>0){const I=R.buildEdges();n.add(I);const L=new _t(I,this.solidLineMat);L.renderOrder=1,L.frustumCulled=!1,e.add(L)}if(P.length>0){const I=gh(P,this.shared);ar(I,n,s),e.add(I)}const{kamRecords:E,prlRecords:v}=this.generateRoadBuildings(t),b=Ci();let U=null;if(E.length>0){U=new fc(this.buildingGeos.kamienica,this.kamienicaMat,E.length),U.frustumCulled=!1;for(let I=0;I<E.length;I++){const L=E[I];L&&(U.setMatrixAt(I,L.matrix),this.tmpColor.setHex(b.cityKamienica[L.colorSlot]),U.setColorAt(I,this.tmpColor))}U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0),e.add(U),r.push(U)}let D=null;if(v.length>0){D=new fc(this.buildingGeos.prlBlock,this.prlMat,v.length),D.frustumCulled=!1;for(let I=0;I<v.length;I++){const L=v[I];L&&(D.setMatrixAt(I,L.matrix),this.tmpColor.setHex(b.cityPrl[L.colorSlot]),D.setColorAt(I,this.tmpColor))}D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),e.add(D),r.push(D)}const k=this.tmpColor;return{id:t.id,spec:t,group:e,applyTheme(I){if(U){for(let L=0;L<E.length;L++){const F=E[L];F&&(k.setHex(I.cityKamienica[F.colorSlot]),U.setColorAt(L,k))}U.instanceColor&&(U.instanceColor.needsUpdate=!0)}if(D){for(let L=0;L<v.length;L++){const F=v[L];F&&(k.setHex(I.cityPrl[F.colorSlot]),D.setColorAt(L,k))}D.instanceColor&&(D.instanceColor.needsUpdate=!0)}},dispose(){for(const I of n)I.dispose();for(const I of s)I.dispose();for(let I=0;I<r.length;I++)r[I]?.dispose()}}}generateRoadBuildings(t){const e=eS(t.seed^t.id*2654435761),s=Yt[t.profile].buildingX,r=2.6,o=-t.length+r,a=-r,l=[],c=[],h=new Z,d=new $i,u=new Z,f=()=>{const m=Math.floor(e()*3);return m===0?0:m===1?1:2};for(const m of[-1,1]){let p=a,g=t.profile!=="NARROW_1X1"&&e()<.45,_=g?1:2+Math.floor(e()*2);for(;p>o+7.5;){const x=p-o;if(t.profile!=="NARROW_1X1"&&g&&x>=21){const M=Math.min(x,21+e()*12),R=9+e()*3,A=16.5+e()*11.5,y=.6+e()*1.6,P=m*(s+y+R*.5),E=p-M*.5,v=new de;h.set(P,0,E),u.set(R,A,M),v.compose(h,d,u),c.push({matrix:v,colorSlot:f()}),p-=M+3.2+e()*3.2}else{const M=t.profile==="NARROW_1X1",R=Math.min(x,M?8.5+e()*5:9.5+e()*5.5),A=M?7.2+e()*2.6:8.2+e()*3.2,y=M?11.5+e()*6.5:13+e()*9,P=M?e()*.45:.2+e()*.9,E=m*(s+P+A*.5),v=p-R*.5,b=new de;h.set(E,0,v),u.set(A,y,R),b.compose(h,d,u),l.push({matrix:b,colorSlot:f()});const U=M?.35+e()*1:.6+e()*1.6;p-=R+U}_--,_<=0&&t.profile!=="NARROW_1X1"&&(g=!g,_=g?1:2+Math.floor(e()*2))}}return{kamRecords:l,prlRecords:c}}createConnectorChunk(t){const e=new _e,n=new Set,s=new Set,r=Yt[t.arms.S],o=Yt[t.arms.N],a=r.curbX,l=r.sidewalkOuterX,c=o.curbX,h=o.sidewalkOuterX,d=Math.max(a,c),u=t.length,f=-t.southApron,m=-(t.southApron+t.crossHalfZ*2),p=t.centerLocalZ,g=t.arms.W!==null,_=t.arms.E!==null,x=new rt,S=[],M=l-a,R=h-c;if(Ts(x,-l,-a,0,f,!1,g),Ts(x,-h,-c,m,-u,g,!1),g){const J=Math.min(0,f+M),ht=Math.max(-u,m-R);io(x,-ye,-l,f,J),io(x,-ye,-h,ht,m),jt(S,[-a,nt,0],[-a,nt,f]),jt(S,[-a,Qt,0],[-a,Qt,f]),J<-.05&&jt(S,[-l,nt,0],[-l,nt,J]),S.push([[-a,Qt,f],[-a,nt,f]]),jt(S,[-a,nt,f],[-ye,nt,f]),jt(S,[-a,Qt,f],[-ye,Qt,f]),jt(S,[-l,nt,J],[-ye,nt,J]),jt(S,[-c,nt,m],[-c,nt,-u]),jt(S,[-c,Qt,m],[-c,Qt,-u]),ht>-u+.05&&jt(S,[-h,nt,ht],[-h,nt,-u]),S.push([[-c,Qt,m],[-c,nt,m]]),jt(S,[-c,nt,m],[-ye,nt,m]),jt(S,[-c,Qt,m],[-ye,Qt,m]),jt(S,[-h,nt,ht],[-ye,nt,ht]);for(let Q=-l-Kt.SEGMENT_LENGTH;Q>-ye+1;Q-=Kt.SEGMENT_LENGTH)S.push([[Q,nt,f],[Q,nt,J]]),S.push([[Q,Qt,f],[Q,nt,f]]);for(let Q=-h-Kt.SEGMENT_LENGTH;Q>-ye+1;Q-=Kt.SEGMENT_LENGTH)S.push([[Q,nt,m],[Q,nt,ht]]),S.push([[Q,Qt,m],[Q,nt,m]])}else wh(x,-l,-a,f,-h,-c,m),jt(S,[-l,nt,0],[-l,nt,f]),jt(S,[-a,nt,0],[-a,nt,f]),jt(S,[-a,Qt,0],[-a,Qt,f]),jt(S,[-l,nt,f],[-h,nt,m]),jt(S,[-a,nt,f],[-c,nt,m]),jt(S,[-a,Qt,f],[-c,Qt,m]),jt(S,[-h,nt,m],[-h,nt,-u]),jt(S,[-c,nt,m],[-c,nt,-u]),jt(S,[-c,Qt,m],[-c,Qt,-u]),S.push([[-l,nt,f],[-a,nt,f]]),S.push([[-a,Qt,f],[-a,nt,f]]),S.push([[-h,nt,m],[-c,nt,m]]),S.push([[-c,Qt,m],[-c,nt,m]]);if(Ts(x,a,l,0,f,!1,_),Ts(x,c,h,m,-u,_,!1),_){const J=Math.min(0,f+M),ht=Math.max(-u,m-R);io(x,l,ye,f,J),io(x,h,ye,ht,m),jt(S,[a,nt,0],[a,nt,f]),jt(S,[a,Qt,0],[a,Qt,f]),J<-.05&&jt(S,[l,nt,0],[l,nt,J]),S.push([[a,Qt,f],[a,nt,f]]),jt(S,[a,nt,f],[ye,nt,f]),jt(S,[a,Qt,f],[ye,Qt,f]),jt(S,[l,nt,J],[ye,nt,J]),jt(S,[c,nt,m],[c,nt,-u]),jt(S,[c,Qt,m],[c,Qt,-u]),ht>-u+.05&&jt(S,[h,nt,ht],[h,nt,-u]),S.push([[c,Qt,m],[c,nt,m]]),jt(S,[c,nt,m],[ye,nt,m]),jt(S,[c,Qt,m],[ye,Qt,m]),jt(S,[h,nt,ht],[ye,nt,ht]);for(let Q=l+Kt.SEGMENT_LENGTH;Q<ye-1;Q+=Kt.SEGMENT_LENGTH)S.push([[Q,nt,f],[Q,nt,J]]),S.push([[Q,Qt,f],[Q,nt,f]]);for(let Q=h+Kt.SEGMENT_LENGTH;Q<ye-1;Q+=Kt.SEGMENT_LENGTH)S.push([[Q,nt,m],[Q,nt,ht]]),S.push([[Q,Qt,m],[Q,nt,m]])}else wh(x,a,l,f,c,h,m),jt(S,[l,nt,0],[l,nt,f]),jt(S,[a,nt,0],[a,nt,f]),jt(S,[a,Qt,0],[a,Qt,f]),jt(S,[l,nt,f],[h,nt,m]),jt(S,[a,nt,f],[c,nt,m]),jt(S,[a,Qt,f],[c,Qt,m]),jt(S,[h,nt,m],[h,nt,-u]),jt(S,[c,nt,m],[c,nt,-u]),jt(S,[c,Qt,m],[c,Qt,-u]),S.push([[a,nt,f],[l,nt,f]]),S.push([[a,Qt,f],[a,nt,f]]),S.push([[c,nt,m],[h,nt,m]]),S.push([[c,Qt,m],[c,nt,m]]);S.push([[-l,nt,0],[-a,nt,0]]),S.push([[-a,Qt,0],[-a,nt,0]]),S.push([[a,nt,0],[l,nt,0]]),S.push([[a,Qt,0],[a,nt,0]]);const A=x.build();n.add(A),e.add(new _t(A,this.curbFillMat));const y=Eh(S);n.add(y);const P=new _t(y,this.curbEdgeMat);P.renderOrder=2,P.frustumCulled=!1,e.add(P);const E=new rt,v=new rt,b=6.5,U=f+b,D=m-b,k=t.crosswalkSouth?[[U-Tn,U+Tn]]:[],I=t.crosswalkNorth?[[D-Tn,D+Tn]]:[],L=t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"&&(t.control==="SIGNALIZED"||t.crosswalkSouth||t.crosswalkNorth),F=-(d+b),O=d+b,X=(J,ht)=>{if(t.connectorKind==="RAILWAY"||t.connectorKind==="SEAMLESS_PARKING")return null;if(t.control==="SIGNALIZED")return"P14";if(t.control==="PRIORITY_PAIR"&&t.priorityPair!==null){const[Q,w]=t.priorityPair;if(!(J===Q||J===w))return Bu(t,J,ht)==="stop"?"P12":"P13"}return null},tt=X("S",0),it=X("N",1),ct=t.arms.W!==null?X("W",2):null,Et=t.arms.E!==null?X("E",3):null,V=tt==="P14"&&t.crosswalkSouth?Math.min(-.4,U+Ke+2):f+1.1,st=it==="P14"&&t.crosswalkNorth?Math.max(-u+.4,D-Ke-2):m-1.1,ot=ct==="P14"&&L?F-Ke-2:-(d+1.1),at=Et==="P14"&&L?O+Ke+2:d+1.1,ut=Math.min(-.4,U+Ke+2),gt=Math.max(-u+.4,D-Ke-2),vt=F-Ke-2,dt=O+Ke+2,xt=(J,ht,Q,w,T=!1,B=!1)=>{Mo(E,J,ht,Q,w,Me,!T&&Q<-.02,!B&&w>-u+.02)};if(t.connectorKind==="SEAMLESS_PARKING"){const J=[...k,...I],ht=Be(-u,0,J);for(let Q=0;Q<ht.length;Q++){const w=ht[Q];w&&(xt(-.13,.09,w[1],w[0]),xt(.13,.09,w[1],w[0]))}if(t.arms.S==="WIDE_2X2")xt(-3.4,.1,0,p),xt(Kt.LANE_WIDTH,.1,0,p),xt(-r.asphaltHalfWidth,.1,0,f),xt(r.asphaltHalfWidth,.1,0,f);else if(t.arms.S==="WIDE_PARKING"){const Q=Be(p,0,k);for(let w=0;w<Q.length;w++){const T=Q[w];T&&(xt(-3.4,Ye,T[1],T[0]),xt(Kt.LANE_WIDTH,Ye,T[1],T[0]))}}if(t.arms.N==="WIDE_2X2")xt(-3.4,.1,p,-u),xt(Kt.LANE_WIDTH,.1,p,-u),xt(-o.asphaltHalfWidth,.1,m,-u),xt(o.asphaltHalfWidth,.1,m,-u);else if(t.arms.N==="WIDE_PARKING"){const Q=Be(-u,p,I);for(let w=0;w<Q.length;w++){const T=Q[w];T&&(xt(-3.4,Ye,T[1],T[0]),xt(Kt.LANE_WIDTH,Ye,T[1],T[0]))}}}else if(t.connectorKind==="RAILWAY"){const J=t.railwayTracks===2?3.4:1.6,ht=[...k,...I,[p-J,p+J]],Q=Be(-u,0,ht);for(let St=0;St<Q.length;St++){const ft=Q[St];ft&&(xt(-.13,.09,ft[1],ft[0]),xt(.13,.09,ft[1],ft[0]),t.arms.S==="WIDE_2X2"&&t.arms.N==="WIDE_2X2"?(xt(-3.4,.1,ft[1],ft[0]),xt(Kt.LANE_WIDTH,.1,ft[1],ft[0])):t.arms.S==="WIDE_PARKING"&&t.arms.N==="WIDE_PARKING"&&(xt(-3.4,Ye,ft[1],ft[0]),xt(Kt.LANE_WIDTH,Ye,ft[1],ft[0])),t.arms.S===t.arms.N&&(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")&&(xt(-r.asphaltHalfWidth,.1,ft[1],ft[0]),xt(r.asphaltHalfWidth,.1,ft[1],ft[0])))}const w=t.railwayTracks===2?6.1:4.2,[T,B]=eo(t.arms.S),[z,Y]=eo(t.arms.N),K=Math.min(-.4,p+w+2),yt=Math.max(-u+.4,p-w-2);Ti(E,"P14",K,T,B,1),Ti(E,"P14",yt,-Y,-z,-1)}else{const J=tt==="P12",ht=J?V+.25:tt==="P13"?V-.3:f,Q=Be(ht,0,k);for(let z=0;z<Q.length;z++){const Y=Q[z];if(!Y)continue;const K=J&&Math.abs(Y[0]-(V+.25))<.02;xt(-.13,.09,Y[1],Y[0],!1,K),xt(.13,.09,Y[1],Y[0],!1,K),t.arms.S==="WIDE_2X2"&&xt(Kt.LANE_WIDTH,.1,Y[1],Y[0],!1,K)}if(t.arms.S==="WIDE_2X2"){const z=Be(f,0,k);for(let Y=0;Y<z.length;Y++){const K=z[Y];K&&xt(-3.4,.1,K[1],K[0])}}const w=it==="P12",T=w?st-.25:it==="P13"?st+.3:m,B=Be(-u,T,I);for(let z=0;z<B.length;z++){const Y=B[z];if(!Y)continue;const K=w&&Math.abs(Y[1]-(st-.25))<.02;xt(-.13,.09,Y[1],Y[0],K,!1),xt(.13,.09,Y[1],Y[0],K,!1),t.arms.N==="WIDE_2X2"&&xt(-3.4,.1,Y[1],Y[0],K,!1)}if(t.arms.N==="WIDE_2X2"){const z=Be(-u,m,I);for(let Y=0;Y<z.length;Y++){const K=z[Y];K&&xt(Kt.LANE_WIDTH,.1,K[1],K[0])}}if(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")xt(-r.asphaltHalfWidth,.1,0,f),xt(r.asphaltHalfWidth,.1,0,f);else if(t.arms.S==="WIDE_PARKING"){const z=Be(f,0,k);for(let Y=0;Y<z.length;Y++){const K=z[Y];K&&(xt(-3.4,Ye,K[1],K[0]),xt(Kt.LANE_WIDTH,Ye,K[1],K[0]))}}if(t.arms.N==="WIDE_2X2"||t.arms.N==="NARROW_1X1")xt(-o.asphaltHalfWidth,.1,m,-u),xt(o.asphaltHalfWidth,.1,m,-u);else if(t.arms.N==="WIDE_PARKING"){const z=Be(-u,m,I);for(let Y=0;Y<z.length;Y++){const K=z[Y];K&&(xt(-3.4,Ye,K[1],K[0]),xt(Kt.LANE_WIDTH,Ye,K[1],K[0]))}}}if(t.arms.W!==null){const J=ct==="P12",ht=J?ot-.25:ct==="P13"?ot+.3:-d,Q=L?[[F-Tn,F+Tn]]:[],w=Be(-ye,ht,Q);for(let T=0;T<w.length;T++){const B=w[T];if(!B)continue;const z=J&&Math.abs(B[1]-ht)<.02;ti(v,p-.13,.09,B[0],B[1],Me,!0,!z),ti(v,p+.13,.09,B[0],B[1],Me,!0,!z)}if(t.arms.W==="WIDE_PARKING"){const T=Be(-ye,-d,Q);for(let B=0;B<T.length;B++){const z=T[B];z&&(ti(v,p-Kt.LANE_WIDTH,Ye,z[0],z[1],Me),ti(v,p+Kt.LANE_WIDTH,Ye,z[0],z[1],Me))}}}if(t.arms.E!==null){const J=Et==="P12",ht=J?at+.25:Et==="P13"?at-.3:d,Q=L?[[O-Tn,O+Tn]]:[],w=Be(ht,ye,Q);for(let T=0;T<w.length;T++){const B=w[T];if(!B)continue;const z=J&&Math.abs(B[0]-ht)<.02;ti(v,p-.13,.09,B[0],B[1],Me,!z,!0),ti(v,p+.13,.09,B[0],B[1],Me,!z,!0)}if(t.arms.E==="WIDE_PARKING"){const T=Be(d,ye,Q);for(let B=0;B<T.length;B++){const z=T[B];z&&(ti(v,p-Kt.LANE_WIDTH,Ye,z[0],z[1],Me),ti(v,p+Kt.LANE_WIDTH,Ye,z[0],z[1],Me))}}}const Tt=t.control!=="SIGNALIZED",N=[];if(t.crosswalkSouth){const J=or(t.arms.S);xa(E,U,-J,J),Tt&&N.push({x:a+.9,z:Math.min(-.5,U+Ke+.5),rotY:0,isPlayerFacing:!0})}if(t.crosswalkNorth){const J=or(t.arms.N);xa(E,D,-J,J),Tt&&N.push({x:-(c+.9),z:Math.max(-u+.5,D-Ke-.5),rotY:Math.PI,isPlayerFacing:!1})}if(L&&t.arms.W!==null){const J=Math.min(or(t.arms.W),t.crossHalfZ-.5);Ah(v,F,p-J,p+J),Tt&&N.push({x:F-Ke-.5,z:f+.9,rotY:-Math.PI*.5,isPlayerFacing:!1})}if(L&&t.arms.E!==null){const J=Math.min(or(t.arms.E),t.crossHalfZ-.5);Ah(v,O,p-J,p+J),Tt&&N.push({x:O+Ke+.5,z:m-.9,rotY:Math.PI*.5,isPlayerFacing:!1})}if(t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"){const J=[["S",tt,t.crosswalkSouth],["N",it,t.crosswalkNorth],["W",ct,L],["E",Et,L]];for(let ht=0;ht<J.length;ht++){const Q=J[ht];if(!Q)continue;const[w,T,B]=Q,z=w==="S"?t.arms.S:w==="N"?t.arms.N:w==="W"?t.arms.W:t.arms.E;if(z===null)continue;const[Y,K]=eo(z);if(B&&T!=="P14")if(w==="S")Ti(E,"P14",ut,Y,K,1);else if(w==="N")Ti(E,"P14",gt,-K,-Y,-1);else if(w==="W"){const St=Math.min(K,t.crossHalfZ-.2);no(v,"P14",vt,p+Y,p+St,-1)}else{const St=Math.min(K,t.crossHalfZ-.2);no(v,"P14",dt,p-St,p-Y,1)}if(T===null)continue;const yt=T==="P12";if(w==="S"){const St=yt?-.175:Y,ft=T==="P12"?z==="WIDE_PARKING"?Kt.LANE_WIDTH-Ye*.5:Yt[z].asphaltHalfWidth-.05:K,Gt=yt?[[-.175,-.085],[.085,.175]]:[];yt&&z==="WIDE_2X2"&&Gt.push([Kt.LANE_WIDTH-.05,Kt.LANE_WIDTH+.05]),Ti(E,T,V,St,ft,1,Gt)}else if(w==="N"){const St=yt?.175:-Y,ft=T==="P12"?z==="WIDE_PARKING"?-3.28:-(Yt[z].asphaltHalfWidth-.05):-K,Gt=yt?[[-.175,-.085],[.085,.175]]:[];yt&&z==="WIDE_2X2"&&Gt.push([-3.4499999999999997,-3.35]),Ti(E,T,st,ft,St,-1,Gt)}else if(w==="W"){const St=Math.min(K,t.crossHalfZ-.2),ft=yt?p-.175:p+Y,Gt=p+St,pt=yt?[[p-.175,p-.085],[p+.085,p+.175]]:[];no(v,T,ot,ft,Gt,-1,pt)}else{const St=Math.min(K,t.crossHalfZ-.2),ft=p-St,Gt=yt?p+.175:p-Y,pt=yt?[[p-.175,p-.085],[p+.085,p+.175]]:[];no(v,T,at,ft,Gt,1,pt)}}}if(E.getRawBuffers().pos.length>0){const J=E.buildEdges();n.add(J);const ht=new _t(J,this.solidLineMat);ht.renderOrder=1,ht.frustumCulled=!1,e.add(ht)}if(v.getRawBuffers().pos.length>0){const J=v.buildEdges();n.add(J);const ht=new _t(J,this.sideRoadMat);ht.renderOrder=1,ht.frustumCulled=!1,e.add(ht)}if(t.control==="PRIORITY_PAIR"||t.control==="EQUAL_RIGHT_HAND"||t.control==="SIGNALIZED"){const J=K1(t,this.shared);ar(J,n,s),e.add(J)}if(N.length>0){const J=gh(N,this.shared);ar(J,n,s),e.add(J)}let Ut;t.control==="SIGNALIZED"&&(Ut=q1(t,this.shared),ar(Ut.root,n,s),e.add(Ut.root));let Ot;return t.connectorKind==="RAILWAY"&&(Ot=ku(d,t.railwayTracks,this.shared,t.railwayG1Count,a),Ot.root.position.set(0,0,p),t.railwayInitialState==="closed"&&Ot.setAllGateAngles(0),ar(Ot.root,n,s),e.add(Ot.root)),{id:t.id,spec:t,group:e,...Ut!==void 0?{lightRig:Ut}:{},...Ot!==void 0?{railwayRig:Ot}:{},applyTheme(J){},dispose(){for(const J of n)J.dispose();for(const J of s)J.dispose()}}}}class sS{root=new _e;factory;chunkMap=new Map;chunkList=[];constructor(t){this.factory=new iS(t)}reset(t,e=0){for(let n=0;n<this.chunkList.length;n++){const s=this.chunkList[n];s&&(s.group.parent===this.root&&this.root.remove(s.group),s.dispose())}this.chunkList.length=0,this.chunkMap.clear();for(let n=0;n<t.length;n++){const s=t[n];s&&this.addChunk(s,e)}}syncAndUpdate(t,e,n){for(let s=0;s<n.length;s++){const r=n[s];r!==void 0&&this.removeChunk(r)}for(let s=0;s<e.length;s++){const r=e[s];r&&this.addChunk(r,t)}for(let s=0;s<this.chunkList.length;s++){const r=this.chunkList[s];r&&(r.group.position.z=t-r.spec.startDist)}}getChunk(t){return this.chunkMap.get(t)}applyTheme(t){this.factory.applyTheme(t);for(let e=0;e<this.chunkList.length;e++)this.chunkList[e]?.applyTheme(t)}dispose(){for(let t=0;t<this.chunkList.length;t++){const e=this.chunkList[t];e&&(e.group.parent===this.root&&this.root.remove(e.group),e.dispose())}this.chunkList.length=0,this.chunkMap.clear(),this.factory.dispose()}addChunk(t,e){if(this.chunkMap.has(t.id))return;const n=this.factory.createChunk(t);n.group.position.z=e-t.startDist,this.root.add(n.group),this.chunkMap.set(t.id,n),this.chunkList.push(n)}removeChunk(t){const e=this.chunkMap.get(t);if(!e)return;this.chunkMap.delete(t);const n=this.chunkList.indexOf(e);n!==-1&&this.chunkList.splice(n,1),e.group.parent===this.root&&this.root.remove(e.group),e.dispose()}}function Ch(i,t){const e=t.map(r=>{const o=[];for(let a=0;a<r.pts.length;a++){const l=r.pts[a];l&&o.push([r.x,l[1],l[0]])}for(let a=r.pts.length-2;a>=1;a--){const l=r.pts[a];l&&o.push([r.x,l[1],-l[0]])}return o});for(let r=0;r<e.length-1;r++){const o=e[r],a=e[r+1];if(!o||!a)continue;const l=o.length;for(let c=0;c<l;c++){const h=(c+1)%l,d=o[c],u=o[h],f=a[h],m=a[c];if(d&&u&&f&&m){const p=Math.abs(d[2])<1e-4&&Math.abs(m[2])<1e-4,g=Math.abs(f[2])<1e-4&&Math.abs(u[2])<1e-4;i.addPoly([d,m,f,u],[!p,!0,!g,!0])}}}const n=e[0],s=e[e.length-1];n&&i.addPoly(n),s&&i.addPoly([...s].reverse())}function Ma(i,t,e,n,s,r,o=10){const a=r*.5,l=[],c=[];for(let h=0;h<o;h++){const d=h/o*Math.PI*2,u=t+Math.cos(d)*s,f=e+Math.sin(d)*s;l.push([u,f,n-a]),c.push([u,f,n+a])}for(let h=0;h<o;h++){const d=(h+1)%o,u=l[h],f=l[d],m=c[d],p=c[h];u&&f&&m&&p&&i.addPoly([u,f,m,p])}i.addPoly(c),i.addPoly([...l].reverse())}function so(i,t){i.addBox(t,.54,-.78-.14,3.1,.28,.14),i.addBox(t,.54,.78+.14,3.1,.28,.14),i.addBox(t,.62,0,.9,.22,.78*2+.14);for(const o of[-1.12,1.12]){const a=t+o;Ma(i,a,.46,-.78,.46,.16,10),Ma(i,a,.46,.78,.46,.16,10),Ma(i,a,.46,0,.11,.78*2,6)}}function rS(i,t,e,n){const a=n-2.6,l=a/7,c=e-a*.5+l*.5;for(let h=0;h<7;h++){const d=c+h*l;i.addBox(d,2.66,1.525,1.24,.9,.02),i.addBox(d,2.66,-1.525,1.24,.9,.02)}for(const h of[-n*.34,n*.34]){const d=e+h;t.addBox(d,2.02,1.548,1.04,2.18,.02),t.addBox(d,2.02,-1.548,1.04,2.18,.02)}}function Hu(i){const n=new _e,s=[],r=[],o=y=>(s.push(y),y),a=y=>(r.push(y),y),l=new rt,c=new rt,h=new rt,d=new rt,u=new rt,f=new rt,m=new rt;Ch(l,[{x:8,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:19.6,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:21.1,pts:[[0,.82],[1.4,.86],[1.46,2.04],[1.32,3.24],[1.02,3.74],[0,3.82]]},{x:22,pts:[[0,.86],[1.26,.92],[1.34,1.88],[1.16,2.3],[.92,2.46],[0,2.5]]}]),c.addBox(13.6,1.54,1.525,10.6,.34,.02),c.addBox(13.6,1.54,-1.525,10.6,.34,.02),c.addBox(21.74,.72,0,.58,.34,2.44),c.addBox(14.2,4.13,0,8.6,.22,1.8),h.addBox(21.66,1.66,0,.76,.56,2.74),h.addBox(19.9,1.66,1.535,1.8,.54,.02),h.addBox(19.9,1.66,-1.535,1.8,.54,.02),d.addPoly([[21.88,2.48,1.06],[21.88,2.48,-1.06],[20.96,3.54,-1.08],[20.96,3.54,1.08]]),d.addBox(19.6,2.86,1.525,1.8,.86,.02),d.addBox(19.6,2.86,-1.525,1.8,.86,.02);for(const y of[10.4,12.4,14.4,16.4])d.addBox(y,2.74,1.525,1.15,.68,.02),d.addBox(y,2.74,-1.525,1.15,.68,.02);u.addBox(22.06,1.48,-.82,.12,.3,.3),u.addBox(22.06,1.48,.82,.12,.3,.3),u.addBox(20.98,3.74,0,.22,.26,.36);const g=13.6;c.addBox(g,4.3,0,1.6,.08,1.24);for(const y of[-.46,.46])c.addPoly([[g+.55,4.35,y-.04],[g+.55,4.35,y+.04],[g-.65,4.82,y+.04],[g-.65,4.82,y-.04]]),c.addPoly([[g-.65,4.82,y-.04],[g-.65,4.82,y+.04],[g+.35,5.26,y+.04],[g+.35,5.26,y-.04]]);c.addBox(g-.65,4.82,0,.09,.09,1.02),h.addBox(g+.35,5.31,0,.22,.08,1.92),h.addBox(g+.35,5.22,-.98,.14,.14,.12),h.addBox(g+.35,5.22,.98,.14,.14,.12),so(m,11.2),so(m,18.4),m.addBox(7.7,2.34,0,.56,2.74,2.26),m.addBox(-7.3,2.34,0,.56,2.74,2.26);const _=[.2,-14.8],x=14.4;for(const y of _){const P=x*.5,E=[{x:y-P,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:y+P,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]}];Ch(l,E),c.addBox(y,1.54,1.525,x-.16,.34,.02),c.addBox(y,1.54,-1.525,x-.16,.34,.02),c.addBox(y,3.46,1.495,x-.16,.22,.02),c.addBox(y,3.46,-1.495,x-.16,.22,.02),c.addBox(y-3.6,4.13,0,2.8,.22,1.66),c.addBox(y+3.6,4.13,0,2.8,.22,1.66),rS(d,h,y,x),so(m,y-4.8),so(m,y+4.8)}f.addBox(-22.06,1.52,-.84,.08,.24,.24),f.addBox(-22.06,1.52,.84,.08,.24,.24),h.addBox(-22.05,1.06,0,.06,.36,2.66);const S=oe([{builder:l,colorHex:q.TRAIN_BODY_BLUE,thicknessScale:1.2,silhouette:!0},{builder:c,colorHex:q.WHITE,thicknessScale:1.15,maxDist:70},{builder:h,colorHex:q.TRAIN_YELLOW,thicknessScale:1.25},{builder:d,colorHex:q.SWIFT_GLASS,thicknessScale:1.1,maxDist:75},{builder:u,colorHex:q.HEADLIGHT,thicknessScale:1.45},{builder:f,colorHex:q.SIGNAL_RED,thicknessScale:1.3},{builder:m,colorHex:q.TRAIN_BOGIE,thicknessScale:1,maxDist:42}]);o(S.fill),S.hull&&o(S.hull),o(S.edges);const M=a(fn(0,i,!0));if(n.add(new _t(S.fill,M)),S.hull){const y=a(Fl(16777215,i,{thicknessScale:1.1,perVertexColor:!0})),P=new _t(S.hull,y);P.renderOrder=1,n.add(P)}const R=a(Ue(16777215,i,{perInstanceColor:!0})),A=new _t(S.edges,R);return A.renderOrder=2,A.frustumCulled=!1,n.add(A),{root:n,halfLength:22,halfWidth:1.5,dispose(){for(const y of s)y.dispose();for(const y of r)y.dispose()}}}class oS{root=new _e;shared;audio;debris;connectors=[];connectorMap=new Map;crosswalks=[];tutorialCompleted=!1;crosswalkSpawnBuf=[];updateResult;constructor(t,e,n){this.shared=t,this.audio=e,this.debris=n,this.updateResult={crashReason:null,showBrakeTutorial:!1,crosswalkSpawnZs:this.crosswalkSpawnBuf}}reset(t,e){for(let n=0;n<this.connectors.length;n++){const s=this.connectors[n];s&&this.cleanupConnector(s)}this.connectors.length=0,this.connectorMap.clear(),this.crosswalks.length=0,this.crosswalkSpawnBuf.length=0,this.tutorialCompleted=!1;for(let n=0;n<t.length;n++){const s=t[n];s&&this.registerPiece(s,e)}}markBrakeTutorialDone(){this.tutorialCompleted=!0}getNpcStopLineZ(t,e){let n=null;for(let s=0;s<this.connectors.length;s++){const r=this.connectors[s];if(!r)continue;const o=r.spec;let a=!1,l=-o.southApron+1.5;if(o.control==="SIGNALIZED"&&!o.signalFlashingAmber&&r.nsPhase!=="green"?(a=!0,l=o.crosswalkSouth?-o.southApron+10.5:-o.southApron+1.8):o.connectorKind==="RAILWAY"&&(r.railwayState==="closing"||r.railwayState==="closed")&&(a=!0,l=o.centerLocalZ+6.5),!a)continue;const c=e-o.startDist+l;c<t-1&&c>t-42&&(n===null||c>n)&&(n=c)}return n}update(t,e,n,s,r,o,a,l,c,h){this.updateResult.crashReason=null,this.updateResult.showBrakeTutorial=!1,this.crosswalkSpawnBuf.length=0;for(let d=0;d<s.length;d++){const u=s[d];u!==void 0&&this.unregisterPiece(u)}for(let d=0;d<n.length;d++){const u=n[d];u&&this.registerPiece(u,r)}for(let d=0;d<this.crosswalks.length;d++){const u=this.crosswalks[d];if(!u||u.triggered)continue;const f=e-u.routeDist;f>-115&&f<-12&&(u.triggered=!0,this.crosswalkSpawnBuf.push(f))}for(let d=0;d<this.connectors.length;d++){const u=this.connectors[d];if(!u)continue;const f=u.spec,m=e-f.startDist+f.centerLocalZ;if(u.group.position.z=m,!this.tutorialCompleted&&f.isBrakeHazard&&m>-84&&m<-6&&(this.updateResult.showBrakeTutorial=!0),f.control==="SIGNALIZED"&&u.lightRig)if(f.signalFlashingAmber){const _=(h.beatIndex&1)===0?"yellow":"off";(u.nsPhase!==_||u.wePhase!==_)&&(u.nsPhase=_,u.wePhase=_,u.lightRig.setPhases(_,_)),this.updatePriorityIntersection(u,m,o,c)}else this.updateTrafficLights(u,m,h);else f.control==="PRIORITY_PAIR"||f.control==="EQUAL_RIGHT_HAND"?this.updatePriorityIntersection(u,m,o,c):f.connectorKind==="RAILWAY"&&this.updateRailway(u,m,t,o,a,l,c,h);const p=Math.max(Yt[f.arms.S].curbX,Yt[f.arms.N].curbX),g=f.crosswalkSouth||f.crosswalkNorth?12.1:3.2;for(let _=0;_<u.crossCars.length;_++){const x=u.crossCars[_];if(!x||!x.active)continue;if(!x.waiting){let M=x.targetSpeedMs;if(f.control==="SIGNALIZED"&&!f.signalFlashingAmber&&u.wePhase!=="green"&&u.wePhase!=="red_yellow"){const v=(-x.dir*(p+g)-x.x)*x.dir;v>-.5&&v<16&&(M=Math.max(0,Math.min(M,Math.max(0,v-.8)*1.15)))}for(let E=0;E<u.crossCars.length;E++){if(E===_)continue;const v=u.crossCars[E];if(!v||!v.active||v.dir!==x.dir||Math.abs(v.laneOffsetZ-x.laneOffsetZ)>.5)continue;const b=(v.x-x.x)*x.dir;b>0&&b<12&&(M=Math.min(M,Math.max(0,(b-5.8)*1.4)))}const R=x.speedMs,A=M<x.speedMs?11:4.2;x.speedMs+=(M-x.speedMs)*Math.min(1,t*A),x.speedMs<.02&&M<.02&&(x.speedMs=0);const y=(x.speedMs-R)/Math.max(t,.001),P=Math.max(-.06,Math.min(.032,y*.0052));x.bodyPitch+=(P-x.bodyPitch)*(1-Math.exp(-t*9)),x.rig.bodyGroup.rotation.x=x.bodyPitch,x.x+=x.dir*x.speedMs*t,x.rig.root.position.set(x.x,0,x.laneOffsetZ),x.wheelSpin+=x.speedMs/x.rig.wheelRadius*t;for(let E=0;E<x.rig.wheels.length;E++){const v=x.rig.wheels[E];v&&(v.rotation.x=-x.wheelSpin)}if(x.x*x.dir>56){x.active=!1,x.rig.root.parent===u.group&&u.group.remove(x.rig.root);continue}}const S=m+x.laneOffsetZ;if(Ml(o,a,l,Ht.PLAYER_HALF_WIDTH-.1,Ht.PLAYER_HALF_LENGTH-.14,x.x,S,x.rig.halfLength-.05,x.rig.halfWidth-.04)){const M=!x.waiting&&(f.playerSubordinateSign!==null||f.yieldToWest||f.yieldToEast);this.updateResult.crashReason=M?"CROSS_TRAFFIC":"CAR"}}}return this.updateResult}registerPiece(t,e){if(t.kind==="road"){this.registerRoadCrosswalks(t);return}const n=-t.southApron,s=-(t.southApron+t.crossHalfZ*2);if(t.crosswalkSouth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(n+6.5),triggered:!1}),t.crosswalkNorth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(s-6.5),triggered:!1}),t.connectorKind==="SEAMLESS_PARKING")return;const r=e.getChunk(t.id),o=new _e;this.root.add(o);const a=t.railwayInitialState??"open",l=a==="closed"?0:Math.PI*.48,c=r?.railwayRig?.curbX??Math.max(Yt[t.arms.S].curbX,Yt[t.arms.N].curbX);let h;const d=Math.random()<.5?1:-1,u=-d*95,f=26+Math.random()*9;t.connectorKind==="RAILWAY"&&a!=="open"&&(h=Hu(this.shared),h.root.position.set(u,0,0),o.add(h.root));const m={spec:t,group:o,lightRig:r?.lightRig,nsPhase:"green",wePhase:"red",lightPhaseOffset:Math.floor(Math.random()*t.signalCycleBeats),railwayRig:r?.railwayRig,railwayCurbX:c,railwayState:a,gateAngle:l,southLeftGateBroken:!1,southRightGateBroken:!1,northLeftGateBroken:!1,northRightGateBroken:!1,trainRig:h,trainX:u,trainDir:d,trainSpeedMs:f,lastPingBeat:-1,crossCars:[],crossSpawned:!1};this.spawnSubordinateWaitingCars(m),this.connectors.push(m),this.connectorMap.set(t.id,m)}registerRoadCrosswalks(t){for(let e=0;e<t.midblockCrosswalkLocalZs.length;e++){const n=t.midblockCrosswalkLocalZs[e];n!==void 0&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-n,triggered:!1})}}unregisterPiece(t){for(let s=this.crosswalks.length-1;s>=0;s--)this.crosswalks[s]?.pieceId===t&&this.crosswalks.splice(s,1);const e=this.connectorMap.get(t);if(!e)return;this.connectorMap.delete(t);const n=this.connectors.indexOf(e);n!==-1&&this.connectors.splice(n,1),this.cleanupConnector(e)}spawnSubordinateWaitingCars(t){const e=t.spec;if(e.control!=="PRIORITY_PAIR"&&e.control!=="EQUAL_RIGHT_HAND"&&!(e.control==="SIGNALIZED"&&e.signalFlashingAmber))return;const n=Math.max(Yt[e.arms.S].curbX,Yt[e.arms.N].curbX),r=e.crosswalkSouth||e.crosswalkNorth?12.7:3.6;if(e.arms.W!==null&&!e.yieldToWest&&Math.random()<.52){const o=this.makeCrossCar(1,-(n+r+Math.random()*1.4),0,1.7,!0);t.group.add(o.rig.root),t.crossCars.push(o)}if(e.arms.E!==null&&!e.yieldToEast&&Math.random()<.52){const o=this.makeCrossCar(-1,n+r+Math.random()*1.4,0,-1.7,!0);t.group.add(o.rig.root),t.crossCars.push(o)}}updateTrafficLights(t,e,n){if(!t.lightRig)return;const s=Math.max(8,t.spec.signalCycleBeats),r=Math.floor(s*.5),o=(n.beatIndex+t.lightPhaseOffset)%s;let a="green",l="red";if(o<r-2?(a="green",l="red"):o===r-2?(a="yellow",l="red"):o===r-1?(a="red",l="red_yellow"):o<s-2?(a="red",l="green"):o===s-2?(a="red",l="yellow"):(a="red_yellow",l="red"),(t.nsPhase!==a||t.wePhase!==l)&&(t.nsPhase=a,t.wePhase=l,t.lightRig.setPhases(a,l)),(l==="green"||l==="red_yellow")&&!t.crossSpawned&&e>-84&&e<-18){t.crossSpawned=!0;const c=t.spec,h=c.arms.W!==null,d=c.arms.E!==null;if(!h&&!d)return;const u=Math.max(1,c.crossTrafficCount);for(let f=0;f<u;f++){let m;h&&d?m=f===0?Math.random()<.5?1:-1:f%2===1?-1:1:m=h?1:-1;const p=10.5+Math.random()*3,g=-m*(19+f*(11.5+Math.random()*6.5)),_=m===1?1.7:-1.7,x=this.makeCrossCar(m,g,p,_,!1);t.group.add(x.rig.root),t.crossCars.push(x)}}}updatePriorityIntersection(t,e,n,s){const r=t.spec;if(!(t.crossSpawned||!r.yieldToWest&&!r.yieldToEast)&&e>-68&&e<-22){t.crossSpawned=!0;const o=Math.max(Yt[r.arms.S].curbX,Yt[r.arms.N].curbX),a=r.yieldToWest&&r.yieldToEast?Math.random()<.5?1:-1:r.yieldToWest?1:-1,l=Math.max(1,r.crossTrafficCount),c=Math.max(s,14.5),h=Math.abs(e)/c;for(let d=0;d<l;d++){let u=a;d>0&&r.yieldToWest&&r.yieldToEast&&Math.random()<.45&&(u=-a);const f=Ht.NPC_MAX_SPEED_MS*(.8+Math.random()*.2),m=u===1?1.7:-1.7;let p;if(d===0){const _=n-u*f*h,x=o+3;p=u===1?Math.min(-x,_):Math.max(x,_)}else{const _=11+d*(10.5+Math.random()*7),x=n-u*(f*h+_),S=o+6.5;p=u===1?Math.min(-S,x):Math.max(S,x)}const g=this.makeCrossCar(u,p,f,m,!1);t.group.add(g.rig.root),t.crossCars.push(g)}}}updateRailway(t,e,n,s,r,o,a,l){const c=t.railwayRig;if(!c)return;if(t.railwayState==="closing"||t.railwayState==="closed"){const d=l.beatIndex%2===0;c.setLamps(d,!d),e>-72&&e<5&&t.lastPingBeat!==l.beatIndex&&(t.lastPingBeat=l.beatIndex,l.beatIndex%2===0&&this.audio.playRailwayPing())}else c.setLamps(!1,!1);if(t.railwayState==="closing"&&e>-128&&(t.gateAngle=Math.max(0,t.gateAngle-n*.72),this.applyUnbrokenGateAngle(t,t.gateAngle),t.gateAngle<=.01&&(t.railwayState="closed")),a>1.5){let d=!1;const u=t.railwayCurbX+.55,f=e+c.southGateLocalZ,m=e+c.northGateLocalZ,p=(g,_,x,S)=>g||Math.abs(x)>Ht.PLAYER_HALF_LENGTH+.65?g:this.doesSwiftHitBarrierArm(_,t.railwayCurbX,t.gateAngle,x,s,r,o)?(d=!0,c.root.remove(S),this.debris.launchDetachedObject(S,-_*u,1.08,x,-_*(4.5+Math.random()*5),6.5+Math.random()*3.5,-a*.72),!0):!1;t.southLeftGateBroken=p(t.southLeftGateBroken,1,f,c.southLeftGatePivot),t.southRightGateBroken=p(t.southRightGateBroken,-1,f,c.southRightGatePivot),t.northLeftGateBroken=p(t.northLeftGateBroken,1,m,c.northLeftGatePivot),t.northRightGateBroken=p(t.northRightGateBroken,-1,m,c.northRightGatePivot),d&&this.audio.playBarrierSnap()}t.trainRig&&e>-108&&(t.trainX+=t.trainDir*t.trainSpeedMs*n,t.trainRig.root.position.x=t.trainX,Math.abs(t.trainX)>74&&t.trainX*t.trainDir>0&&(t.railwayState="open",t.gateAngle=Math.min(Math.PI*.48,t.gateAngle+n*1.1),this.applyUnbrokenGateAngle(t,t.gateAngle)),Ml(s,r,o,Ht.PLAYER_HALF_WIDTH-.1,Ht.PLAYER_HALF_LENGTH-.12,t.trainX,e,t.trainRig.halfLength-.05,t.trainRig.halfWidth-.03)&&(this.updateResult.crashReason="TRAIN"))}applyUnbrokenGateAngle(t,e){const n=t.railwayRig;n&&(t.southLeftGateBroken||(n.southLeftGatePivot.rotation.z=e),t.southRightGateBroken||(n.southRightGatePivot.rotation.z=-e),t.northLeftGateBroken||(n.northLeftGatePivot.rotation.z=e),t.northRightGateBroken||(n.northRightGatePivot.rotation.z=-e))}doesSwiftHitBarrierArm(t,e,n,s,r,o,a){const l=Math.cos(n),c=Math.sin(n),h=-t*(e+.55),d=1.08,u=e+.2,f=.07,m=t===1?h:h-u*l,p=t===1?h+u*l:h;return this.doesBoxSliceHitArm(t,h,d,u,f,m,p,l,c,s,r,o,a,.17,-.22,.02,1.8)||this.doesBoxSliceHitArm(t,h,d,u,f,m,p,l,c,s,r,o,a,.8,-1.55,.95,1.48)||this.doesBoxSliceHitArm(t,h,d,u,f,m,p,l,c,s,r,o,a,.86,-1.92,1.92,1.04)}doesBoxSliceHitArm(t,e,n,s,r,o,a,l,c,h,d,u,f,m,p,g,_){const S=p-.06,M=g+.06;let R=(-m-h*f)/u,A=(m-h*f)/u;if(Math.abs(f)<1e-4){const U=-h*u;if(U<S||U>M)return!1}else if(f>0){const U=(S+h*u)/f,D=(M+h*u)/f;U>R&&(R=U),D<A&&(A=D)}else{const U=(M+h*u)/f,D=(S+h*u)/f;U>R&&(R=U),D<A&&(A=D)}if(R>A)return!1;const y=Math.max(o,d+R),P=Math.min(a,d+A);if(y>P)return!1;const v=Math.max(0,Math.min(s,t*((t===1?y:P)-e)/Math.max(l,.001)));return n+v*c-r<=_}makeCrossCar(t,e,n,s,r){const o=Math.floor(Math.random()*3),a=Math.floor(Math.random()*6),l=Is(o,a,this.shared);return l.root.rotation.y=t===1?-Math.PI*.5:Math.PI*.5,l.root.position.set(e,0,s),{rig:l,x:e,dir:t,targetSpeedMs:n,speedMs:n,laneOffsetZ:s,active:!0,waiting:r,bodyPitch:0,wheelSpin:0}}cleanupConnector(t){t.group.parent===this.root&&this.root.remove(t.group),t.trainRig&&t.trainRig.dispose()}}const aS=1.15;function Ji(i,t=aS){const e=new de().makeScale(t,t,t),n=i.map(r=>({...r,matrix:r.matrix?e.clone().multiply(r.matrix):e})),s=oe(n);return s.hull?.dispose(),{fill:s.fill,edges:s.edges}}function lS(){const i=new rt,t=.013,e=[0,t,-.165],n=[0,-t,-.165],s=[-.128,t,.118],r=[-.044,t,.136],o=[.044,t,.136],a=[.128,t,.118],l=[-.128,-t,.118],c=[-.044,-t,.136],h=[.044,-t,.136],d=[.128,-t,.118];i.addPoly([e,s,r,o,a]).addPoly([n,d,h,c,l]).addPoly([n,l,s,e]).addPoly([d,n,e,a]);const u=new rt,f=[[-.136,.122],[-.048,.146],[.048,.146],[.136,.122]],m=[[-.144,.158],[-.052,.184],[.052,.184],[.144,.158]],p=.026;for(let S=0;S<3;S++){const M=f[S],R=f[S+1],A=m[S],y=m[S+1],P=[M[0],p,M[1]],E=[R[0],p,R[1]],v=[y[0],p,y[1]],b=[A[0],p,A[1]],U=[M[0],-p,M[1]],D=[R[0],-p,R[1]],k=[y[0],-p,y[1]],I=[A[0],-p,A[1]];u.addPoly([P,b,v,E]).addPoly([U,D,k,I]).addPoly([I,k,v,b]).addPoly([U,P,E,D]),S===0&&u.addPoly([U,I,b,P]),S===2&&u.addPoly([D,E,v,k])}const g=new rt().addCylinderY(0,.022,-.062,.032,.032,.016,8).addCylinderY(-.048,.022,.034,.035,.035,.016,8).addCylinderY(.048,.022,.042,.034,.034,.016,8).addCylinderY(-.004,.022,.092,.032,.032,.016,8),_=new rt,x=(S,M,R)=>{_.addPoly([[S,.028,M-R],[S-R*.65,.028,M],[S,.028,M+R],[S+R*.65,.028,M]]).addPoly([[S,.028-.006,M-R],[S+R*.65,.028-.006,M],[S,.028-.006,M+R],[S-R*.65,.028-.006,M]])};return x(.028,-.005,.024),x(-.056,.095,.022),Ji([{builder:i,colorHex:q.FOOD_CHEESE,thicknessScale:1.35},{builder:u,colorHex:q.FOOD_CRUST,thicknessScale:1.5},{builder:g,colorHex:q.FOOD_RED,thicknessScale:1.55},{builder:_,colorHex:q.FOOD_LETTUCE,thicknessScale:1.35}])}function cS(){const i=new rt().addCylinderY(0,-.072,0,.118,.108,.042,8).addDomeY(0,.044,0,.122,.078,.122,2,8,1),t=new rt().addCylinderY(0,-.028,0,.128,.128,.044,8),e=new rt,n=.168,s=.009,r=-.005,o=[n,s,0],a=[0,s,-n],l=[-n,s,0],c=[0,s,n],h=[n,r,0],d=[0,r,-n],u=[-n,r,0],f=[0,r,n];e.addPoly([o,a,l,c]).addPoly([f,u,d,h]).addPoly([h,d,a,o]).addPoly([d,u,l,a]).addPoly([u,f,c,l]).addPoly([f,h,o,c]);const m=new rt,p=.024,g=.012,_=12,x=[],S=[];for(let A=0;A<_;A++){const y=A/_*Math.PI*2,P=A%2===0?.146:.106;x.push([Math.cos(y)*P,p,Math.sin(y)*P]),S.push([Math.cos(y)*P,g,Math.sin(y)*P])}for(let A=0;A<_;A++){const y=(A+1)%_;m.addPoly([S[y],S[A],x[A],x[y]])}for(let A=0;A<_;A++){const y=(A+1)%_;m.addPoly([[0,p,0],x[y],x[A]],[!1,!0,!1]),m.addPoly([[0,g,0],S[A],S[y]],[!1,!0,!1])}const M=new rt().addCylinderY(0,.034,0,.118,.118,.018,8),R=new rt().addBox(0,.124,0,.018,.008,.028).addBox(-.048,.112,-.028,.018,.008,.026).addBox(.048,.112,-.026,.018,.008,.026).addBox(-.042,.11,.038,.018,.008,.026).addBox(.044,.11,.036,.018,.008,.026);return Ji([{builder:i,colorHex:q.FOOD_CRUST,thicknessScale:1.4},{builder:t,colorHex:q.FOOD_MEAT,thicknessScale:1.45},{builder:e,colorHex:q.FOOD_CHEESE,thicknessScale:1.6},{builder:m,colorHex:q.FOOD_LETTUCE,thicknessScale:1.45},{builder:M,colorHex:q.FOOD_RED,thicknessScale:1.4},{builder:R,colorHex:q.FOOD_RICE,thicknessScale:1.35}])}function hS(){const i=new rt,t=.064,e=.036,n=.094,s=.05,r=-.115,o=.042,a=.072,l=[-t,r,e],c=[t,r,e],h=[t,r,-e],d=[-t,r,-e],u=[-n,o,s],f=[n,o,s],m=[n,a,-s],p=[-n,a,-s];i.addPoly([l,c,f,u]).addPoly([h,d,p,m]).addPoly([c,h,m,f]).addPoly([d,l,u,p]).addPoly([d,h,c,l]);const g=new rt().addBox(-.064,.088,-.014,.022,.14,.022).addBox(-.04,.11,.014,.022,.175,.022).addBox(-.014,.122,-.016,.022,.195,.022).addBox(.012,.118,.015,.022,.19,.022).addBox(.038,.105,-.012,.022,.17,.022).addBox(.062,.086,.012,.022,.135,.022).addPoly([[0,-.005,.048],[-.028,-.038,.045],[0,-.072,.042],[.028,-.038,.045]]);return Ji([{builder:i,colorHex:q.FOOD_RED,thicknessScale:1.5},{builder:g,colorHex:q.FOOD_CHEESE,thicknessScale:1.4}])}function uS(){const i=new rt().addBox(-.042,0,-.01,.026,.21,.026).addBox(-.012,.018,.024,.026,.23,.026).addBox(.022,-.012,-.022,.026,.19,.026).addBox(.046,.01,.014,.026,.2,.026);return Ji([{builder:i,colorHex:q.FOOD_CHEESE,thicknessScale:1.45}])}function dS(){const i=new rt().addCylinderY(0,0,0,.112,.112,.112,8),t=new rt().addCylinderY(0,0,0,.098,.098,.122,8),e=new rt().addBox(-.018,0,0,.046,.134,.056),n=new rt().addBox(.026,0,.008,.038,.134,.044);return Ji([{builder:i,colorHex:q.FOOD_NORI,thicknessScale:1.5},{builder:t,colorHex:q.FOOD_RICE,thicknessScale:1.4},{builder:e,colorHex:q.FOOD_SALMON,thicknessScale:1.6},{builder:n,colorHex:q.FOOD_LETTUCE,thicknessScale:1.5}],1.25)}function fS(){const i=new rt().addBox(0,-.026,0,.094,.062,.185),t=new rt,e=.058,n=[[-.125,-.012],[-.088,.024],[0,.036],[.088,.024],[.125,-.012]],s=.022;for(let a=0;a<n.length-1;a++){const l=n[a],c=n[a+1],h=[-e,l[1]+s,l[0]],d=[e,l[1]+s,l[0]],u=[e,c[1]+s,c[0]],f=[-e,c[1]+s,c[0]],m=[-e,l[1],l[0]],p=[e,l[1],l[0]],g=[e,c[1],c[0]],_=[-e,c[1],c[0]];t.addPoly([h,f,u,d]).addPoly([m,p,g,_]).addPoly([m,_,f,h]).addPoly([p,d,u,g]),a===0&&t.addPoly([m,h,d,p]),a===n.length-2&&t.addPoly([_,g,u,f])}const r=new rt;for(const a of[-.068,0,.068]){const l=a===0?.06:.051;r.addPoly([[-e*.85,l,a-.018],[e*.85,l,a+.014],[e*.85,l,a+.024],[-e*.85,l,a-.008]])}const o=new rt().addBox(0,.002,0,.128,.126,.036);return Ji([{builder:i,colorHex:q.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:q.FOOD_SALMON,thicknessScale:1.55},{builder:r,colorHex:q.FOOD_RICE,thicknessScale:1.35},{builder:o,colorHex:q.FOOD_NORI,thicknessScale:1.5}],1.25)}function pS(){const i=new rt().addCylinderY(0,-.085,0,.086,.072,.155,8),t=new rt().addCylinderY(0,.065,0,.094,.084,.15,8),e=new rt().addBox(-.024,.16,-.018,.058,.068,.056).addBox(.028,.152,.022,.052,.058,.048),n=new rt().addBox(.026,.172,-.022,.058,.072,.054).addBox(-.036,.155,.028,.05,.062,.048),s=new rt().addBox(0,.175,.012,.048,.046,.046);return Ji([{builder:i,colorHex:q.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:q.FOOD_CRUST,thicknessScale:1.45},{builder:e,colorHex:q.FOOD_MEAT,thicknessScale:1.45},{builder:n,colorHex:q.FOOD_LETTUCE,thicknessScale:1.45},{builder:s,colorHex:q.FOOD_RED,thicknessScale:1.45}])}const mS=[{skin:16767943,hairOptions:[15914364,13211228,8213304,14706740]},{skin:16040607,hairOptions:[15254632,11895118,7227184,13916972]},{skin:14460284,hairOptions:[9724478,6504750,4932431]},{skin:12748378,hairOptions:[7227443,5716780,4669773]},{skin:10052160,hairOptions:[5848109,4603980]},{skin:8014898,hairOptions:[5388330,4538443]}],gS=[q.COURIER_UBER,q.COURIER_PYSZNE,q.COURIER_WOLT],Ph=["mohawk","cap","buzz","parted"],_S=["pizza","burger_fries","sushi","kebab"],SS=new Z(0,-1,0),Gu=new Z(1,1,1),vo=new Z,Ih=new Xn,pr=new $i,va=new Z,Lh=new Z,zu=.52;let Ea=null;const Dh=new WeakMap;function xS(i){const t=Dh.get(i);if(t!==void 0)return t;const e={fill:fn(0,i,!0),edges:Ue(16777215,i,{perInstanceColor:!0,thicknessScale:1.25,kickWeight:1.15})};return Dh.set(i,e),e}function We(i){return{builder:i,geometry:i.build()}}function Dn(i){const t=Math.floor(Math.random()*i.length);return i[t]??i[0]}function MS(i){const t=Math.floor(Math.random()*i.length),e=1+Math.floor(Math.random()*(i.length-1)),n=(t+e)%i.length;return[i[t]??i[0],i[n]??i[1]]}function ro(){const i=Ci(),t=Dn(mS);return{skinColor:t.skin,hairColor:Dn(t.hairOptions),shirtColor:Dn(i.kukuShirt),pantsColor:Dn(i.kukuPants),shoeColor:Dn(i.kukuAccent),capColor:Dn(i.kukuAccent)}}function vS(){return new rt().addBox(0,0,0,.24,.055,.88).addBox(0,.055,.43,.11,.045,.17).addBox(0,.055,-.43,.11,.11,.13)}function ES(){return new rt().addCylinderY(0,0,0,.025,.032,.92,8).addCylinderX(0,.455,0,.02,.52,8).addCylinderX(-.22,.455,0,.03,.12,8).addCylinderX(.22,.455,0,.03,.12,8).addBox(0,.48,-.02,.085,.032,.058)}function TS(){return new rt().addCylinderX(0,0,0,.105,.062,10)}function AS(){return new rt().addBox(0,0,0,.072,.052,.06)}function yS(){return new rt().addBox(0,0,0,.13,.66,.14)}function bS(){return new rt().addBox(0,0,0,.115,.095,.23)}function RS(){return new rt().addBox(0,.02,0,.4,.46,.22).addBox(0,-.23,0,.34,.1,.195).addBox(0,.265,.02,.2,.06,.16)}function wS(){return new rt().addBox(0,0,0,.095,zu,.095).addBox(0,-.3,0,.078,.072,.078)}function qi(i,t,e,n,s,r,o,a=!1){const c=o*.5,h=[],d=[];for(let u=0;u<7;u++){const f=Math.PI*.5-u/7*Math.PI*2,m=Math.cos(f),p=Math.sin(f);h.push([t+m*r,e-c,n+p*r]),d.push([t+m*s,e+c,n+p*s])}for(let u=0;u<7;u++){const f=(u+1)%7;i.addPoly([h[u],h[f],d[f],d[u]],[!0,!0,!a,!0])}a||i.addPoly(d),i.addPoly([...h].reverse())}function Wu(i,t,e,n,s,r,o,a=3,l=!1){const h=[];for(let d=0;d<=a;d++){const f=d/a*Math.PI*.47,m=Math.cos(f),p=e+Math.sin(f)*r,g=[];for(let _=0;_<7;_++){const x=Math.PI*.5-_/7*Math.PI*2;g.push([t+Math.cos(x)*s*m,p,n+Math.sin(x)*o*m])}h.push(g)}for(let d=0;d<a;d++){const u=h[d],f=h[d+1],m=d===0&&!l,p=d===a-1;for(let g=0;g<7;g++){const _=(g+1)%7;i.addPoly([u[g],u[_],f[_],f[g]],[m,!0,p,!0])}}i.addPoly(h[a])}function CS(){const i=new rt;return qi(i,0,-.14,0,.056,.062,.08),qi(i,0,0,0,.118,.1,.22),i.addBox(0,-.01,-.108,.032,.044,.034),i}function PS(){const i=new rt;return qi(i,0,-.14,0,.056,.062,.08),qi(i,0,-.025,0,.113,.1,.17,!0),i.addBox(0,-.01,-.108,.032,.044,.034),i}function IS(){const i=new rt;qi(i,0,-.14,0,.052,.058,.08);const t=7,e=-.105,n=.082,s=.078,r=.094,o=[],a=[];for(let l=0;l<t;l++){const c=Math.PI*.5-l/t*Math.PI*2,h=Math.cos(c),d=Math.sin(c);o.push([h*s,e,d*s]),a.push([h*r,n,d*r])}for(let l=0;l<t;l++){const c=(l+1)%t,h=l===3||l===4,d=c===3||c===4;i.addPoly([o[l],o[c],a[c],a[l]],[!0,d,!1,h])}return i.addPoly([...o].reverse()),i.addBox(0,-.02,-.092,.03,.042,.032),i}function LS(){const i=new rt,t=.132,e=.105,n=.142,s=-.008,r=-.01,o=12,a=[[.82,-.14],[1.06,.06],[1.04,.42],[.78,.78],[.36,.96]],l=[];for(let _=0;_<a.length;_++){const[x,S]=a[_],M=s+S*e,R=[];for(let A=0;A<o;A++){const y=A/o*Math.PI*2;R.push([Math.cos(y)*t*x,M,r+Math.sin(y)*n*x])}l.push(R)}for(let _=0;_<l.length-1;_++){const x=l[_],S=l[_+1];for(let M=0;M<o;M++){const R=(M+1)%o;i.addPoly([x[M],x[R],S[R],S[M]])}}const c=l[l.length-1];i.addPoly(c),i.addPoly([...l[0]].reverse());const h=.103,d=.096,u=-.02,f=-.112,m=[4,5,6,0,1,2,3],p=[],g=[];for(let _=0;_<m.length;_++){const x=m[_],S=Math.PI*.5-x/7*Math.PI*2,M=Math.cos(S),R=Math.sin(S),A=_===0||_===m.length-1?.022:0;p.push([M*d,f+A,.01+R*d]),g.push([M*h,u,.01+R*h])}for(let _=0;_<m.length-1;_++)i.addPoly([p[_],p[_+1],g[_+1],g[_]]);return i}function DS(){return new rt().addBox(0,.03,0,.064,.036,.21).addCylinderY(0,.095,-.08,.012,.034,.13,6).addCylinderY(0,.11,-.015,.012,.038,.155,6).addCylinderY(0,.1,.05,.012,.036,.14,6).addCylinderY(0,.075,.1,.012,.03,.1,6)}function NS(){const i=new rt,t=.129,e=-.042,n=.014;return qi(i,0,(e+n)*.5,0,t,t-.002,n-e,!0),Wu(i,0,n,0,t,.092,t,3,!0),i.addBox(0,e+.012,-.178,.19,.018,.12),i.addBox(0,n+.098,0,.026,.016,.026),i}function OS(){const i=new rt,t=.127,e=-.042,n=.008;return qi(i,0,(e+n)*.5,0,t,t-.003,n-e,!0),Wu(i,0,n,0,t,.076,t,3,!0),i}function US(){return new rt().addBox(-.072,.02,.005,.112,.095,.25).addBox(.072,.01,.005,.112,.085,.25).addBox(0,-.055,.112,.225,.15,.068).addBox(-.045,.01,-.115,.115,.07,.055)}function FS(){return new rt().addBox(0,0,0,.3,.38,.15).addBox(0,-.07,.09,.24,.17,.055).addBox(0,.205,0,.1,.04,.04)}function BS(){const i=new rt().addBox(0,0,0,.46,.5,.42).addBox(0,.245,0,.48,.048,.44).addBox(-.24,-.08,0,.03,.2,.22).addBox(.24,-.08,0,.03,.2,.22),t=.216;return i.addPoly([[0,-.11,t],[.11,0,t],[0,.11,t],[-.11,0,t]]),i}function kS(){return Ea===null&&(Ea={scooterDeck:We(vS()),scooterHandlebar:We(ES()),scooterWheel:We(TS()),scooterLamp:We(AS()),leg:We(yS()),shoe:We(bS()),torso:We(RS()),arm:We(wS()),headStandard:We(CS()),headCapped:We(PS()),headBroccoli:We(IS()),hairBroccoli:We(LS()),hairMohawk:We(DS()),hairCap:We(NS()),hairBuzz:We(OS()),hairParted:We(US()),backpackCasual:We(FS()),backpackThermal:We(BS()),foodPizzaSlice:lS(),foodBurger:cS(),foodFriesBox:hS(),foodFryCluster:uS(),foodSushiMaki:dS(),foodSushiNigiri:fS(),foodKebabRollo:pS()}),Ea}function hn(i,t,e,n=0,s=0,r=0){return vo.set(i,t,e),Ih.set(n,s,r),pr.setFromEuler(Ih),new de().compose(vo,pr,Gu)}function Nh(i,t,e,n){const s=n[0]-i,r=n[1]-t,o=n[2]-e,a=Math.hypot(s,r,o);return vo.set((i+n[0])*.5,(t+n[1])*.5,(e+n[2])*.5),a>1e-4?(Lh.set(s/a,r/a,o/a),pr.setFromUnitVectors(SS,Lh),va.set(1,a/zu,1)):(pr.identity(),va.copy(Gu)),new de().compose(vo,pr,va)}function HS(i,t){switch(t){case"broccoli":return i.hairBroccoli;case"mohawk":return i.hairMohawk;case"cap":return i.hairCap;case"buzz":return i.hairBuzz;case"parted":return i.hairParted}}function oo(i,t,e,n){const{appearance:s,xOffset:r,zOffset:o,torsoPitch:a,torsoRoll:l,hairStyle:c}=n,h=r-.088,d=o-.045,u=r+.088,f=o+.055,m=.55,p=.212;i.push({builder:t.leg.builder,colorHex:s.pantsColor,matrix:hn(h,m,d)},{builder:t.leg.builder,colorHex:s.pantsColor,matrix:hn(u,m,f)},{builder:t.shoe.builder,colorHex:s.shoeColor,matrix:hn(h,p,d-.04)},{builder:t.shoe.builder,colorHex:s.shoeColor,matrix:hn(u,p,f-.04)}),e.push({geometry:t.leg.geometry,color:s.pantsColor,offsetX:h,offsetY:m,offsetZ:d},{geometry:t.leg.geometry,color:s.pantsColor,offsetX:u,offsetY:m,offsetZ:f});const g=1.155;i.push({builder:t.torso.builder,colorHex:s.shirtColor,matrix:hn(r,g,o,a,0,l)}),e.push({geometry:t.torso.geometry,color:s.shirtColor,offsetX:r,offsetY:g,offsetZ:o});const _=Math.sin(a)*.22,x=-Math.sin(l)*.22,S=g+.21;i.push({builder:t.arm.builder,colorHex:s.shirtColor,matrix:Nh(r-.225+x,S,o+_,n.leftHandTarget)},{builder:t.arm.builder,colorHex:s.shirtColor,matrix:Nh(r+.225+x,S,o+_,n.rightHandTarget)});const M=c==="broccoli"?t.headBroccoli:c==="mohawk"?t.headStandard:t.headCapped,R=r-Math.sin(l)*.36,A=1.575,y=o+Math.sin(a)*.36;i.push({builder:M.builder,colorHex:s.skinColor,matrix:hn(R,A,y,a*.5,0,l*.5)}),e.push({geometry:M.geometry,color:s.skinColor,offsetX:R,offsetY:A,offsetZ:y});const P=HS(t,c),E=c==="cap"?s.capColor:s.hairColor,v=c==="broccoli"?A+.085:A+.09,b=c==="broccoli"?y-.01:y;if(i.push({builder:P.builder,colorHex:E,matrix:hn(R,v,b,a*.5,0,l*.5)}),e.push({geometry:P.geometry,color:E,offsetX:R,offsetY:v,offsetZ:b}),n.casualBackpackColor!==void 0){const D=o+.195+Math.sin(a)*.08;i.push({builder:t.backpackCasual.builder,colorHex:n.casualBackpackColor,matrix:hn(r,1.18,D,a,0,l)}),e.push({geometry:t.backpackCasual.geometry,color:n.casualBackpackColor,offsetX:r,offsetY:1.18,offsetZ:D})}if(n.thermalBackpackColor!==void 0){const D=o+.33+Math.sin(a)*.1;i.push({builder:t.backpackThermal.builder,colorHex:n.thermalBackpackColor,matrix:hn(r,1.24,D,a,0,l)}),e.push({geometry:t.backpackThermal.geometry,color:n.thermalBackpackColor,offsetX:r,offsetY:1.24,offsetZ:D})}}function GS(i,t,e,n,s){const r=(o,a,l,c)=>{i.push({geometry:o.fill,color:q.FOOD_CHEESE,offsetX:a,offsetY:l,offsetZ:c,isFood:!0,sdfAsset:o})};switch(e){case"pizza":{for(let o=0;o<6;o++){const a=o/6*Math.PI*2;r(t.foodPizzaSlice,Math.cos(a)*.18,n+(o%3-1)*.12,s+Math.sin(a)*.16)}break}case"burger_fries":{r(t.foodBurger,-.16,n+.12,s-.08),r(t.foodBurger,.16,n-.08,s+.08),r(t.foodFriesBox,.05,n+.15,s+.06),r(t.foodFriesBox,-.14,n-.1,s+.06),r(t.foodFryCluster,.18,n+.06,s-.08),r(t.foodFryCluster,-.06,n+.02,s-.12);break}case"sushi":{for(let o=0;o<3;o++)r(t.foodSushiMaki,(o-1)*.16,n+.1,s-.08+o*.08);for(let o=0;o<3;o++)r(t.foodSushiNigiri,(1-o)*.16,n-.08,s+.1-o*.06);break}case"kebab":{for(let o=0;o<5;o++){const a=o/5*Math.PI*2;r(t.foodKebabRollo,Math.cos(a)*.18,n+(o%3-1)*.11,s+Math.sin(a)*.15)}break}}}function mr(i,t){const e=kS(),n=xS(t),s=new _e,r=[],o=[],a=Ci(),l=Dn(a.kukuScooter),c=a.npcWheel,h=[0,.135,.03],d=[0,.62,-.42],u=[0,.105,-.48],f=[0,.105,.5];r.push({builder:e.scooterDeck.builder,colorHex:l,matrix:hn(h[0],h[1],h[2])},{builder:e.scooterHandlebar.builder,colorHex:l,matrix:hn(d[0],d[1],d[2],.14,0,0)},{builder:e.scooterLamp.builder,colorHex:q.HEADLIGHT,matrix:hn(0,.99,-.405)},{builder:e.scooterWheel.builder,colorHex:c,matrix:hn(u[0],u[1],u[2])},{builder:e.scooterWheel.builder,colorHex:c,matrix:hn(f[0],f[1],f[2])}),o.push({geometry:e.scooterDeck.geometry,color:l,offsetX:h[0],offsetY:h[1],offsetZ:h[2]},{geometry:e.scooterHandlebar.geometry,color:l,offsetX:d[0],offsetY:d[1],offsetZ:d[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:u[0],offsetY:u[1],offsetZ:u[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:f[0],offsetY:f[1],offsetZ:f[2]});const m=[-.22,1.07,-.355],p=[.22,1.07,-.355];let g=1,_;if(i==="broccoli"){const R=Math.random()<.45;oo(r,e,o,{xOffset:0,zOffset:.04,torsoPitch:-.07,torsoRoll:0,hairStyle:"broccoli",appearance:ro(),leftHandTarget:m,rightHandTarget:p,...R?{casualBackpackColor:Dn(a.kukuAccent)}:{}})}else if(i==="drunk_duo"){g=2;const[R,A]=MS(Ph),y=Math.random()<.5?-1:1,P=Math.random()<.5,E=-.09;oo(r,e,o,{xOffset:-.02*y,zOffset:E,torsoPitch:-.08,torsoRoll:.05*y,hairStyle:R,appearance:ro(),leftHandTarget:m,rightHandTarget:p});const v=P?1.35:1.03,b=P?.21:.18,U=[-b,v,E+.05],D=[b,v,E+.05];oo(r,e,o,{xOffset:.03*y,zOffset:.34,torsoPitch:P?-.1:.11,torsoRoll:-.1*y,hairStyle:A,appearance:ro(),leftHandTarget:U,rightHandTarget:D})}else{const R=Dn(gS);_=Dn(_S);const A=.02;oo(r,e,o,{xOffset:0,zOffset:A,torsoPitch:-.08,torsoRoll:0,hairStyle:Dn(Ph),appearance:ro(),leftHandTarget:m,rightHandTarget:p,thermalBackpackColor:R}),GS(o,e,_,1.24,A+.33)}const x=oe(r),S=new _t(x.fill,n.fill);S.renderOrder=0,s.add(S);const M=new _t(x.edges,n.edges);return M.renderOrder=2,M.frustumCulled=!1,s.add(M),{root:s,variant:i,scoreValue:g,debrisSpecs:o,..._!==void 0?{foodType:_}:{},dispose(){x.dispose()}}}const Eo=[-3.4,0,3.4],To=Kt.CURB_X-.65,As=25/3.6,El=2.4;function Bi(i,t,e){return i<t?t:i>e?e:i}function Oh(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Ta(i,t){for(let e=0;e<i.length;e++){const n=i[e];if(n!==void 0&&Math.abs(n-t)<.5)return!0}return!1}const Uh=2,ys=.55,zS=2.1,Fh=.52,Bh=4.8,WS=.56,VS=13.5,XS=.015,kh=.105,YS=.0052,KS=-.062,ZS=.032,qS=1.45;function $S(i,t,e,n){const s=i.oncoming?-1:1,r=i.oncoming?Math.PI:0,o=i.rig.wheelbase,a=i.rig.lr,l=t/Uh;let c=0,h=0,d=i.oncoming?i.speedMs:-i.speedMs;for(let g=0;g<Uh;g++){const _=Oh(i.yaw-r),x=(i.targetX-i.x)*s;let S=i.steerAngle;if(i.speedMs>.25){const D=Bi(Bh+WS*i.speedMs,Bh,VS),k=Oh(Math.atan2(x,D)-_);S=Bi(Math.atan(2*o*Math.sin(k)/D),-ys,ys)}const M=zS*l,R=S-i.steerAngle;Math.abs(R)<=M?i.steerAngle=S:i.steerAngle+=Math.sign(R)*M,i.steerAngle=Bi(i.steerAngle,-ys,ys);const A=Math.tan(i.steerAngle),y=Math.atan(a/o*A),P=i.speedMs/o*Math.cos(y)*A,E=i.yaw+y,v=i.speedMs*Math.sin(E),b=-i.speedMs*Math.cos(E);i.x+=v*l,i.z+=(n+b)*l;const U=Bi(_+P*l,-Fh,Fh);i.yaw=r+U,c=P,h=v,d=b}i.headingRate=c,i.worldVx=h,i.worldVz=d,i.cosYaw=Math.cos(i.yaw),i.sinYaw=Math.sin(i.yaw),i.rig.root.position.set(i.x,0,i.z),i.rig.root.rotation.y=-i.yaw;const u=i.speedMs*i.headingRate,f=Bi(u*XS,-kh,kh),m=Bi(e*YS,KS,ZS);i.bodyRoll+=(f-i.bodyRoll)*(1-Math.exp(-t*9.5)),i.bodyPitch+=(m-i.bodyPitch)*(1-Math.exp(-t*9)),i.rig.bodyGroup.rotation.z=i.bodyRoll,i.rig.bodyGroup.rotation.x=i.bodyPitch;const p=Bi(i.steerAngle*qS,-ys,ys);i.rig.frontWheelPivots[0].rotation.y=-p,i.rig.frontWheelPivots[1].rotation.y=-p,i.wheelSpin+=i.speedMs/i.rig.wheelRadius*t;for(let g=0;g<i.rig.wheels.length;g++){const _=i.rig.wheels[g];_&&(_.rotation.x=-i.wheelSpin)}}function JS(i,t,e,n,s){if(Math.abs(s-n)<2.4){const r=t.oncoming?42:24;if(t.z>-r)return!1}for(let r=0;r<i.length;r++){if(r===e)continue;const o=i[r];if(!o||o.oncoming!==t.oncoming||!(Math.abs(o.x-n)<2.2||Math.abs(o.targetX-n)<1.2))continue;const l=t.oncoming?o.z-t.z:t.z-o.z;if(l>=0&&l<22||l<0&&-l<18)return!1}return!0}const Vu=-120,Xu=4;function QS(i,t,e,n){const s=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs,r=Math.max(2.4,Math.min(To,n));let o=null,a=1/0,l=!1;for(let f=0;f<t.length;f++){const m=t[f];if(!m)continue;const p=m.z-i.z,_=m.worldVz-s,x=m.rig.halfLength+1.5;let S=1/0,M=!1;if(Math.abs(p)<=x)S=0,M=!0;else if(Math.abs(_)>.35){const y=-p/_;y>0&&y<1.85&&(S=y)}if(S===1/0)continue;const R=Math.abs(i.x-m.x),A=m.rig.halfWidth+(M?.88:1.05);R<A&&S<a&&(a=S,o=m,l=M)}if(o!==null){if(o.id!==i.lastThreatCarId){i.lastThreatCarId=o.id;const m=i.z>Vu&&i.z<Xu,p=i.rig.variant==="drunk_duo"?.22:.12;i.botchThreat=m&&Math.random()<p,i.dodgeClearance=.6+Math.random()*.28,i.dodgeDir=tx(i,t,o,a,i.dodgeClearance,r)}const f=i.botchThreat?.22:i.reactionTtc;if(l||a<=f){const m=i.dodgeDir!==0?i.dodgeDir:i.x>=o.x?1:-1;if(i.botchThreat){const p=a<.14?-m:m,g=2.4;i.x+=p*g*e,i.baseX=i.x}else{const g=Math.max(-r,Math.min(r,o.x+m*(o.rig.halfWidth+i.dodgeClearance)))-i.x,_=a<.32||l?14:10.2,x=Math.max(-_*e,Math.min(_*e,g));i.x+=x,i.baseX=i.x,i.maneuverTargetX=i.x;const S=i.baseForwardSpeedMs*1.18;i.forwardSpeedMs+=(S-i.forwardSpeedMs)*Math.min(1,e*6)}i.botchThreat||ex(i,t,o.id,e),i.x=Math.max(-r,Math.min(r,i.x));return}}i.maneuverTimer-=e,i.maneuverTimer<=0&&(i.maneuverTimer=1.35+Math.random()*1.9,i.maneuverTargetX=nx(i,r)),i.maneuverTargetX=Math.max(-r,Math.min(r,i.maneuverTargetX));const c=i.rig.variant==="drunk_duo"?3.8:2.9,h=i.maneuverTargetX-i.baseX;i.baseX+=Math.max(-c*e,Math.min(c*e,h));const d=Math.max(-r,Math.min(r,i.baseX+Math.sin(i.weavePhase)*i.weaveAmp)),u=Math.min(1,e*7.5);i.x+=(d-i.x)*u,i.forwardSpeedMs+=(i.baseForwardSpeedMs-i.forwardSpeedMs)*Math.min(1,e*3),i.x=Math.max(-r,Math.min(r,i.x))}function jS(i,t,e){let n=null,s=1/0,r=.25;for(let l=0;l<t.length;l++){const c=t[l];if(!c)continue;const h=c.worldVz;if(Math.abs(h)<.6)continue;const d=(i.z-c.z)/h,u=(c.rig.halfLength+.7)/Math.max(c.speedMs,2);if(d+u<-.05||d-u>1.45)continue;const f=Math.max(0,d-u),m=Math.max(0,d+u),p=i.x+i.crossDir*i.baseCrossSpeedMs*f,g=i.x+i.crossDir*i.baseCrossSpeedMs*m,_=Math.min(p,g),x=Math.max(p,g),S=c.x-c.rig.halfWidth-.72,M=c.x+c.rig.halfWidth+.72;x>=S&&_<=M&&d<s&&(s=d,n=c,r=u)}let o=i.baseCrossSpeedMs;if(n!==null){if(n.id!==i.lastThreatCarId){i.lastThreatCarId=n.id;const l=i.z>Vu&&i.z<Xu,c=i.rig.variant==="drunk_duo"?.22:.12;if(i.botchThreat=l&&Math.random()<c,i.botchThreat)i.crossAction="normal";else{const d=(n.x+i.crossDir*(n.rig.halfWidth+.68)-i.x)*i.crossDir,f=(n.x-i.crossDir*(n.rig.halfWidth+.75)-i.x)*i.crossDir,m=Math.max(.05,s-r);d<=10.8*m||f<-.15?i.crossAction="dash":i.crossAction="yield"}}if(i.crossAction==="dash")o=11.2;else if(i.crossAction==="yield"){const c=(n.x-i.crossDir*(n.rig.halfWidth+.78)-i.x)*i.crossDir;o=c<=.15?0:Math.min(i.baseCrossSpeedMs,c*3.8)}}else i.crossAction="normal";const a=o<i.crossSpeedMs?16:9.5;i.crossSpeedMs+=(o-i.crossSpeedMs)*Math.min(1,e*a)}function tx(i,t,e,n,s,r){const o=e.x-(e.rig.halfWidth+s),a=e.x+(e.rig.halfWidth+s),l=Hh(i,t,o,e.id,n,r),c=Hh(i,t,a,e.id,n,r);return l>=c?-1:1}function Hh(i,t,e,n,s,r){if(Math.abs(e)>r)return-1e3;let o=-Math.abs(e-i.x)*2;i.oncoming&&e>-.55&&(o-=35);const a=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs,l=i.z+a*s;for(let c=0;c<t.length;c++){const h=t[c];if(!h||h.id===n)continue;const d=h.worldVz,u=h.z+d*s,f=Math.abs(h.z-i.z)<h.rig.halfLength+2.2,m=Math.abs(u-l)<h.rig.halfLength+2.8;if(f||m){const p=Math.abs(e-h.x);p<h.rig.halfWidth+.52?o-=300:p<h.rig.halfWidth+.85&&(o-=8)}}return o}function ex(i,t,e,n){for(let s=0;s<t.length;s++){const r=t[s];if(!(!r||r.id===e)&&Math.abs(r.z-i.z)<r.rig.halfLength+1.35){const o=r.rig.halfWidth+.56,a=i.x-r.x;if(Math.abs(a)<o){const l=a>=0?1:-1;i.x+=l*Math.min(11*n,o-Math.abs(a))}}}}function nx(i,t){if(i.oncoming){const n=Math.max(-t+.25,Math.min(-.85,i.homeLaneX)),s=(Math.random()-.5)*.9;return Math.max(-t+.25,Math.min(-.85,n+s))}const e=Math.random();if(e<.36){const n=Eo[Math.floor(Math.random()*Eo.length)]??0;return Math.max(-t,Math.min(t,n+(Math.random()-.5)*.7))}if(e<.74){const s=(Math.random()<.5?-1:1)*(2+Math.random()*2.2);return Math.max(-t+.3,Math.min(t-.3,i.x+s))}return .8+Math.random()*Math.max(.6,t-1.1)}const ix=4.2,sx=.72,Gh=25/3.6,rx=.2,zh=.18,ox=.42,ax=21,Wh=.82;function Aa(i,t,e,n,s,r,o,a,l,c,h,d,u,f){const m=i.x-t,p=i.z-e,g=o+a+.5;if(Math.abs(m)>g||Math.abs(p)>g)return!1;const _=m*n+p*s,x=m*s-p*n,S=Math.min(ox,r*.55,o*.35),M=r-S,R=o-S,A=S+a,y=Math.max(-M,Math.min(M,_)),P=Math.max(-R,Math.min(R,x)),E=_-y,v=x-P,b=Math.hypot(E,v);if(b>=A)return!1;let U,D,k;if(b>1e-4)U=E/b,D=v/b,k=Math.max(.18,A-b+.08);else{const ct=M-Math.abs(_),Et=R-Math.abs(x);ct<=Et?(U=_>=0?1:-1,D=0,k=ct+A+.08):(U=0,D=x>=0?1:-1,k=Et+A+.08)}const I=U*n+D*s,L=U*s-D*n,F=l-h,O=c-u,X=Math.max(0,F*I+O*L),tt=Math.abs(-F*L+O*I),it=Math.hypot(X,tt*rx,Math.abs(d)*.35);return f.worldNx=I,f.worldNz=L,f.pushDist=k,f.normalSpeed=X,f.tangentSpeed=tt,f.effectiveImpact=it,!0}function Vh(i,t,e,n){if(i.fallen)return!1;const{worldNx:s,worldNz:r,pushDist:o,normalSpeed:a,effectiveImpact:l}=n;if(Math.abs(s)<sx||a>=El||l>=ix)return!1;const c=Math.max(2.4,Math.min(To,e)),h=i.x+s*(o+.14);return Math.abs(h)>=c-.08&&s*i.x>0?!1:(i.x=Math.max(-c,Math.min(c,h)),i.z+=r*o,i.baseX=i.x,i.maneuverTargetX=Math.max(-c,Math.min(c,i.x+Math.sign(s)*(.9+a*.18))),i.maneuverTimer=Math.max(i.maneuverTimer,.75),i.latVel+=s*(5.2+a*.85),i.mode==="road"&&i.oncoming?(i.rotZ=Math.max(-.42,Math.min(.42,i.latVel*.06)),i.rotY=Math.PI+Math.max(-.34,Math.min(.34,i.latVel*.045))):(i.rotZ=Math.max(-.42,Math.min(.42,-i.latVel*.06)),i.mode==="road"&&(i.rotY=Math.max(-.34,Math.min(.34,-i.latVel*.045)))),i.hitCooldown=.18,i.lastHitById=t,!0)}function lx(i){if(!i.fallen){i.fallen=!0,i.y=Wh;for(let t=0;t<i.rig.root.children.length;t++){const e=i.rig.root.children[t];e&&(e.position.y=-Wh)}}}function ya(i,t,e,n,s){lx(i);const{worldNx:r,worldNz:o,pushDist:a,normalSpeed:l,tangentSpeed:c}=s;i.x+=r*a,i.z+=o*a;const h=Math.max((1+.72)*l,4.2);i.vx+=r*h,i.vz+=o*h;const d=-o,u=r,f=(e-i.vx)*d+(n-i.vz)*u;i.vx+=d*f*.14,i.vz+=u*f*.14,i.vy=Math.max(i.vy,1.3+l*.28+c*.03);const m=3.8+l*.42+c*.1;i.angVz-=r*m,i.angVx+=o*m,i.angVy+=(Math.random()-.5)*(3.5+l*.38+c*.12),i.hitCooldown=.14,i.lastHitById=t}function cx(i,t,e,n,s,r,o){i.vy-=ax*t;const a=Math.exp(-.2*t);if(i.vx*=a,i.vz*=a,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=(i.vz+e)*t,i.rotX+=i.angVx*t,i.rotY+=i.angVy*t,i.rotZ+=i.angVz*t,Math.abs(i.x)>n){const h=Math.abs(i.vx),d=Math.hypot(i.vy,i.vz),u=Math.hypot(h,d*zh);if(i.x=Math.sign(i.x)*n,u>=Gh)return Xh(i,u,s,r,o),!0;i.vx=-i.vx*.62,i.vy=Math.max(i.vy,1.6),i.angVz+=Math.sign(i.vx)*4.5,h>2.2&&i.z>-100&&i.z<12&&(o.bumpIntensity=Math.max(o.bumpIntensity,Math.min(.75,.22+h*.055)))}const l=Math.abs(Math.cos(i.rotX)*Math.cos(i.rotZ)-Math.sin(i.rotX)*Math.sin(i.rotY)*Math.sin(i.rotZ)),c=.24+.58*l;if(i.y<=c)if(i.y=c,i.vy<-.65){const h=-i.vy,d=Math.hypot(i.vx,i.vz),u=Math.hypot(h,d*zh);if(u>=Gh)return Xh(i,u,s,r,o),!0;i.vy=h*.56,i.vx*=.8,i.vz*=.8,i.angVx*=.72,i.angVy*=.76,i.angVz*=.72,h>2&&i.z>-100&&i.z<12&&(o.bumpIntensity=Math.max(o.bumpIntensity,Math.min(.75,.2+h*.075)))}else{i.vy=0;const h=Math.exp(-2.8*t);i.vx*=h,i.vz*=h;const d=Math.exp(-5*t);if(i.angVx*=d,i.angVy*=d,i.angVz*=d,l>.14){const u=i.rotZ>=0?Math.PI*.5:-Math.PI*.5;i.rotZ+=(u-i.rotZ)*Math.min(1,t*6.5)}}return!1}function Xh(i,t,e,n,s){i.z>-125&&i.z<12&&(s.npcHitKukuriniarz=!0);const r=Math.hypot(i.vx,i.vz),o=r>.4?i.vx/r:0,a=r>.4?i.vz/r:-1,l=Math.max(.28,i.y),c=Math.max(t,11);e.spawnSpray(i.x,l,i.z,c,o,a,60),n.spawnDebris(i.x,i.z,c,o,a,i.rig.debrisSpecs,i.vz*.65)}function ba(i,t,e,n,s,r,o,a,l,c,h,d,u,f){const m=a-c,p=l-h,g=Math.hypot(m,p),_=g>.5?m/g:0,x=g>.5?p/g:-1,S=i.x-t,M=i.z-e,R=S*n+M*s,A=S*s-M*n,y=Math.abs(R)/Math.max(r,.5),P=Math.abs(A)/Math.max(o,.5),E=Math.atan2(y,P)/(Math.PI*.5),v=R>=0?1:-1,b=n*v,U=s*v,D=E*.9,k=1-D;let I=_*k+b*D,L=x*k+U*D;const F=Math.hypot(I,L);F>1e-4?(I/=F,L/=F):(I=b,L=U);const O=Math.max(g,10),X=Math.max(Math.abs(m)+7.5+g*.22,10),tt=O*(1-E)+X*E,it=l*(1-E*.85),ct=i.fallen?Math.max(.28,i.y):.9;u.spawnSpray(i.x,ct,i.z,tt,I,L,d),f.spawnDebris(i.x,i.z,tt,I,L,i.rig.debrisSpecs,it)}const hx=18,lr=36;class ux{root=new _e;shared;blood;debris;cars=[];parkedCars=[];kukuriniarze=[];kukPool={broccoli:[],drunk_duo:[],courier:[]};kukPoolThemeIndex;nextCarId=1;carSpawnTimer=1.6;kukSpawnTimer=.7;tmpQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:Kt.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Yt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Yt.WIDE_2X2.forwardLaneXs};tmpLookQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:Kt.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Yt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Yt.WIDE_2X2.forwardLaneXs};tmpMidQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:Kt.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Yt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Yt.WIDE_2X2.forwardLaneXs};result={pointsEarned:0,playerHitKukuriniarz:!1,npcHitKukuriniarz:!1,playerBumpedKukuriniarz:!1,bumpIntensity:0,playerCrashedCar:!1};contact={worldNx:0,worldNz:-1,pushDist:0,normalSpeed:0,tangentSpeed:0,effectiveImpact:0};constructor(t,e,n){this.shared=t,this.blood=e,this.debris=n,this.kukPoolThemeIndex=xo(),this.prewarmKukuriniarzPool()}onThemeChanged(){const t=xo();t!==this.kukPoolThemeIndex&&(this.kukPoolThemeIndex=t,this.disposeIdlePool(),this.prewarmKukuriniarzPool())}prewarmKukuriniarzPool(){const t=[["broccoli",6],["drunk_duo",3],["courier",4]];for(let e=0;e<t.length;e++){const n=t[e];if(!n)continue;const[s,r]=n,o=this.kukPool[s];for(;o.length<r;)o.push(mr(s,this.shared))}}disposeIdlePool(){const t=["broccoli","drunk_duo","courier"];for(let e=0;e<t.length;e++){const n=this.kukPool[t[e]];for(let s=0;s<n.length;s++)n[s]?.dispose();n.length=0}}acquireKukuriniarz(t){const e=this.kukPool[t];if(e.length>0){const n=Math.floor(Math.random()*e.length),s=e[n],r=e.pop();return n<e.length&&(e[n]=r),s}return mr(t,this.shared)}releaseKukuriniarz(t,e){if(t.root.parent===this.root&&this.root.remove(t.root),e!==this.kukPoolThemeIndex){t.dispose();return}t.root.position.set(0,0,0),t.root.rotation.set(0,0,0);for(let r=0;r<t.root.children.length;r++){const o=t.root.children[r];o&&(o.position.y=0)}const n=this.kukPool[t.variant],s=t.variant==="broccoli"?6:t.variant==="courier"?4:3;n.length<s?n.push(t):t.dispose()}reset(t,e=0){for(let n=0;n<this.cars.length;n++){const s=this.cars[n];s&&s.rig.root.parent===this.root&&this.root.remove(s.rig.root)}this.cars.length=0;for(let n=0;n<this.parkedCars.length;n++){const s=this.parkedCars[n];s&&s.rig.root.parent===this.root&&this.root.remove(s.rig.root)}this.parkedCars.length=0;for(let n=0;n<this.kukuriniarze.length;n++){const s=this.kukuriniarze[n];s&&this.releaseKukuriniarz(s.rig,s.themeIndex)}if(this.kukuriniarze.length=0,this.carSpawnTimer=2,this.kukSpawnTimer=1.8,t)for(let n=0;n<t.length;n++){const s=t[n];s&&this.spawnParkedCarsForPiece(s,e)}}spawnOpeningKukuriniarz(){this.spawnRoadKukuriniarz(-56,Kt.START_LANE_X-.5,"broccoli",!1,1,Kt.CURB_X-.65)}spawnCrosswalkRiders(t,e,n){const s=n.getDifficulty();if(this.kukuriniarze.length>=s.maxKukuriniarze+1)return;const r=n.queryRoadAt(t,e,this.tmpQuery),o=Math.max(Math.abs(r.leftCurbX),Math.abs(r.rightCurbX)),a=s.activeSetPiece==="CROSSWALK_GAUNTLET",l=a?2:Math.random()<.72-s.intensity*.18?1:2,c=Math.random()<.5?1:-1;for(let h=0;h<l;h++){const d=a&&h===1?c===1?-1:1:Math.random()<.5?1:-1,u=-d*(o+1.2+h*3.4),f=n.director.pickKukuriniarzVariant(),m=this.acquireKukuriniarz(f);m.root.rotation.y=d===1?-Math.PI*.5:Math.PI*.5;const p=(h-.5)*1.1;m.root.position.set(u,0,t+p),this.root.add(m.root);const g=(4.8+Math.random()*2.2)*s.kukSpeedScale;this.kukuriniarze.push({rig:m,themeIndex:this.kukPoolThemeIndex,x:u,y:0,z:t+p,mode:"crosswalk",oncoming:!1,homeLaneX:u,fallen:!1,vx:d*g,vy:0,vz:0,rotX:0,rotY:m.root.rotation.y,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:0,baseForwardSpeedMs:0,crossDir:d,crossSpeedMs:g,baseCrossSpeedMs:g,weavePhase:Math.random()*Math.PI*2,weaveFreq:3,weaveAmp:.15,baseX:u,maneuverTargetX:u,maneuverTimer:0,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.72,reactionTtc:.85,crossAction:"normal"})}}update(t,e,n,s,r,o,a,l,c,h,d,u){this.result.pointsEarned=0,this.result.playerHitKukuriniarz=!1,this.result.npcHitKukuriniarz=!1,this.result.playerBumpedKukuriniarz=!1,this.result.bumpIntensity=0,this.result.playerCrashedCar=!1;const f=r.getDifficulty();for(let m=0;m<s.length;m++){const p=s[m];p!==void 0&&this.removeParkedCarsForPiece(p)}for(let m=0;m<n.length;m++){const p=n[m];p&&this.spawnParkedCarsForPiece(p,e)}if(u){const m=r.director.consumeRoadScenario(e,this.kukuriniarze.length);if(m.kind!=="NONE"&&this.executeDirectorScenario(m.kind,m.targetRouteDist,e,r,f.kukSpeedScale,f.maxMovingCars),this.carSpawnTimer-=t*(.55+h/30)*f.carSpawnRate,this.carSpawnTimer<=0&&this.cars.length<f.maxMovingCars&&(Math.random()<f.formationChance&&this.cars.length<=f.maxMovingCars-2?(this.spawnNpcFormation(e,r,f.maxMovingCars),this.carSpawnTimer=2+Math.random()*1.5):(this.spawnNpcCar(e,r,f.oncomingCarBias),this.carSpawnTimer=1.45+Math.random()*1.5)),this.kukSpawnTimer-=t*(.45+h/34)*(.9+f.intensity*.35)*f.kukSpawnRate,this.kukSpawnTimer<=0&&this.kukuriniarze.length<f.maxKukuriniarze){const p=Math.random()<f.oncomingKukChance,g=p?-178-Math.random()*26:-140-Math.random()*35;let _=!1;for(let x=0;x<this.kukuriniarze.length;x++){const S=this.kukuriniarze[x];if(S&&Math.abs(S.z-g)<26){_=!0;break}}if(_)this.kukSpawnTimer=.6;else{const x=r.queryRoadAt(g,e,this.tmpQuery),S=x.profile==="WIDE_PARKING"?3.35:Math.max(2.6,Math.min(Math.abs(x.leftCurbX),Math.abs(x.rightCurbX))-.65);this.spawnRoadKukuriniarz(g,void 0,r.director.pickKukuriniarzVariant(),p,f.kukSpeedScale,S),this.kukSpawnTimer=2.2-f.intensity*.55+Math.random()*1.9}}}for(let m=0;m<this.parkedCars.length;m++){const p=this.parkedCars[m];p&&(p.z=e-p.pieceStartDist+p.localZ,p.rig.root.position.set(p.x,0,p.z),Math.abs(p.z)<6.5&&jc(o,0,a,l,Ht.PLAYER_HALF_WIDTH-.1,Ht.PLAYER_HALF_LENGTH-.14,p.x,p.z,p.cosYaw,p.sinYaw,p.rig.halfWidth-.04,p.rig.halfLength-.04)&&(this.result.playerCrashedCar=!0))}for(let m=this.cars.length-1;m>=0;m--){const p=this.cars[m];if(!p)continue;const g=p.oncoming?1:-1,_=r.queryRoadAt(p.z,e,this.tmpQuery),x=r.queryRoadAt(p.z+g*hx,e,this.tmpMidQuery),S=r.queryRoadAt(p.z+g*lr,e,this.tmpLookQuery),M=p.oncoming?_.oncomingLaneXs:_.forwardLaneXs,R=p.oncoming?x.oncomingLaneXs:x.forwardLaneXs,A=p.oncoming?S.oncomingLaneXs:S.forwardLaneXs,y=Ta(M,p.targetX),P=Ta(R,p.targetX),E=Ta(A,p.targetX);if(!E||!P||!y){const F=!E&&A.length>0?A:!P&&R.length>0?R:M;F.length>0&&(p.targetX=p.oncoming?F[F.length-1]??-1.7:F[0]??1.7,p.laneChangeCooldown=Math.max(p.laneChangeCooldown,2.6))}let v=p.targetSpeedMs,b=1/0,U=!1;if(!p.oncoming){const F=d.getNpcStopLineZ(p.z,e);if(F!==null){const O=p.z-F;b=O,O<18&&(v=Math.max(0,Math.min(v,(O-1.5)*.9)))}}for(let F=0;F<this.cars.length;F++){if(m===F)continue;const O=this.cars[F];if(!O||O.oncoming!==p.oncoming)continue;const X=p.oncoming?O.z-p.z:p.z-O.z;X<=0||X>=28||!(Math.abs(O.x-p.x)<1.85||Math.abs(O.targetX-p.targetX)<1&&Math.abs(O.x-p.targetX)<2.6)||(O.speedMs<p.targetSpeedMs-.85&&(U=!0),X<15&&(v=Math.min(v,Math.max(0,(X-6)*1.4))))}if(p.laneChangeCooldown=Math.max(0,p.laneChangeCooldown-t),p.laneChangeCooldown<=0&&Math.abs(p.targetX-p.x)<.24&&p.speedMs>4.2&&p.z>-165&&p.z<-10&&b>28&&_.pieceKind==="road"&&_.profile==="WIDE_2X2"&&x.pieceKind==="road"&&x.profile==="WIDE_2X2"&&S.pieceKind==="road"&&S.profile==="WIDE_2X2"&&M.length===2){const F=M[0],O=M[1],X=Math.abs(F-p.targetX)<.5?O:F,tt=Math.abs(X)>Math.abs(p.targetX);U||Math.random()<(tt?.42:.22)?JS(this.cars,p,m,X,o)?(p.targetX=X,p.laneChangeCooldown=3.2+Math.random()*2.8):p.laneChangeCooldown=.65:p.laneChangeCooldown=1.5+Math.random()*1.4}const D=p.speedMs,k=Math.min(Ht.NPC_MAX_SPEED_MS,Math.max(0,v)),I=k<p.speedMs?12:4.5;p.speedMs+=(k-p.speedMs)*Math.min(1,t*I),p.speedMs<.02&&k<.02&&(p.speedMs=0);const L=(p.speedMs-D)/Math.max(t,.001);if($S(p,t,L,h),p.z>24||p.z<-235){p.rig.root.parent===this.root&&this.root.remove(p.rig.root),this.cars.splice(m,1);continue}Math.abs(p.z)<6.5&&jc(o,0,a,l,Ht.PLAYER_HALF_WIDTH-.1,Ht.PLAYER_HALF_LENGTH-.14,p.x,p.z,p.cosYaw,p.sinYaw,p.rig.halfWidth-.04,p.rig.halfLength-.04)&&(this.result.playerCrashedCar=!0)}for(let m=this.kukuriniarze.length-1;m>=0;m--){const p=this.kukuriniarze[m];if(!p)continue;p.hitCooldown>0&&(p.hitCooldown=Math.max(0,p.hitCooldown-t));let g=0,_=0,x=0;const S=r.queryRoadAt(p.z,e,this.tmpQuery),M=S.profile==="WIDE_PARKING"?3.45:Math.max(2.6,Math.min(Math.abs(S.leftCurbX),Math.abs(S.rightCurbX))-.55);if(p.fallen){const E=Math.max(3.5,Math.min(Math.abs(S.leftCurbX),Math.abs(S.rightCurbX))-.42);if(cx(p,t,h,E,this.blood,this.debris,this.result)){this.removeKukuriniarz(m);continue}g=p.vx,_=p.vy,x=p.vz,p.rig.root.position.set(p.x,p.y,p.z),p.rig.root.rotation.set(p.rotX,p.rotY,p.rotZ)}else{if(p.weavePhase+=t*p.weaveFreq,p.mode==="road"){const E=p.x;QS(p,this.cars,t,M),x=p.oncoming?p.forwardSpeedMs:-p.forwardSpeedMs,p.z+=(h+x)*t,g=(p.x-E)/Math.max(t,.001),p.latVel+=(g-p.latVel)*Math.min(1,t*12),p.rotX=0,p.oncoming?(p.rotZ=Math.max(-.36,Math.min(.36,p.latVel*.055)),p.rotY=Math.PI+Math.max(-.32,Math.min(.32,p.latVel*.042))):(p.rotZ=Math.max(-.36,Math.min(.36,-p.latVel*.055)),p.rotY=Math.max(-.32,Math.min(.32,-p.latVel*.042)))}else{jS(p,this.cars,t),g=p.crossDir*p.crossSpeedMs,x=0,p.x+=g*t,p.z+=h*t;const E=p.baseCrossSpeedMs>.1?p.crossSpeedMs/p.baseCrossSpeedMs:1;p.rotX=0,p.rotZ=Math.sin(p.weavePhase)*.09*Math.min(1.4,E)}p.vx=g,p.vy=0,p.vz=x,p.rig.root.position.set(p.x,p.y,p.z),p.rig.root.rotation.set(p.rotX,p.rotY,p.rotZ)}if(p.z>16||p.z<-230||Math.abs(p.x)>Kt.SIDEWALK_OUTER_X+6){this.removeKukuriniarz(m);continue}if(p.fallen&&p.y>1.65)continue;const R=p.hitCooldown>0&&p.lastHitById===0,A=p.fallen?.46:.34;if(!R&&Aa(p,o,0,a,l,Ht.PLAYER_HALF_WIDTH,Ht.PLAYER_HALF_LENGTH,A,c,-h,g,_,x,this.contact))if(this.contact.effectiveImpact>=As){this.result.pointsEarned+=p.rig.scoreValue,this.result.playerHitKukuriniarz=!0,ba(p,o,0,a,l,Ht.PLAYER_HALF_WIDTH,Ht.PLAYER_HALF_LENGTH,c,-h,g,x,p.rig.variant==="drunk_duo"?145:95,this.blood,this.debris),this.removeKukuriniarz(m);continue}else Vh(p,0,M,this.contact)?(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.4,.18+this.contact.normalSpeed/El*.2)),p.rig.root.position.set(p.x,p.y,p.z),p.rig.root.rotation.set(p.rotX,p.rotY,p.rotZ)):(ya(p,0,c,-h,this.contact),this.result.playerBumpedKukuriniarz=!0,this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(1,.28+this.contact.effectiveImpact/As*.7)),p.rig.root.position.set(p.x,p.y,p.z),p.rig.root.rotation.set(p.rotX,p.rotY,p.rotZ));let y=!1;for(let E=0;E<this.cars.length;E++){const v=this.cars[E];if(v&&!(p.hitCooldown>0&&p.lastHitById===v.id)&&Aa(p,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,A,v.worldVx,v.worldVz,p.vx,p.vy,p.vz,this.contact)){this.contact.effectiveImpact>=As?(y=!0,p.z>-125&&p.z<12&&(this.result.npcHitKukuriniarz=!0),ba(p,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,v.worldVx,v.worldVz,p.vx,p.vz,60,this.blood,this.debris)):Vh(p,v.id,M,this.contact)?(p.z>-100&&p.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.35,.15+this.contact.normalSpeed/El*.18))),p.rig.root.position.set(p.x,p.y,p.z),p.rig.root.rotation.set(p.rotX,p.rotY,p.rotZ)):(ya(p,v.id,v.worldVx,v.worldVz,this.contact),p.z>-100&&p.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.85,.22+this.contact.effectiveImpact/As*.55))),p.rig.root.position.set(p.x,p.y,p.z),p.rig.root.rotation.set(p.rotX,p.rotY,p.rotZ));break}}if(y){this.removeKukuriniarz(m);continue}let P=!1;for(let E=0;E<this.parkedCars.length;E++){const v=this.parkedCars[E];if(v&&!(Math.abs(v.z-p.z)>4.2)&&!(p.hitCooldown>0&&p.lastHitById===v.id)&&Aa(p,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,A,0,0,p.vx,p.vy,p.vz,this.contact)){this.contact.effectiveImpact>=As?(P=!0,p.z>-125&&p.z<12&&(this.result.npcHitKukuriniarz=!0),ba(p,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,0,0,p.vx,p.vz,60,this.blood,this.debris)):(ya(p,v.id,0,0,this.contact),p.z>-100&&p.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.75,.2+this.contact.effectiveImpact/As*.5))),p.rig.root.position.set(p.x,p.y,p.z),p.rig.root.rotation.set(p.rotX,p.rotY,p.rotZ));break}}P&&this.removeKukuriniarz(m)}return this.result}removeKukuriniarz(t){const e=this.kukuriniarze[t];e&&this.releaseKukuriniarz(e.rig,e.themeIndex),this.kukuriniarze.splice(t,1)}spawnParkedCarsForPiece(t,e){if(!(t.kind!=="road"||t.parkedCars.length===0))for(let n=0;n<t.parkedCars.length;n++){const s=t.parkedCars[n];if(!s)continue;const r=Is(s.variant,s.colorSlot,this.shared,!0),o=e-t.startDist+s.localZ;r.root.rotation.y=s.yaw,r.root.position.set(s.x,0,o),this.root.add(r.root),this.parkedCars.push({id:this.nextCarId++,pieceId:t.id,pieceStartDist:t.startDist,localZ:s.localZ,rig:r,x:s.x,z:o,cosYaw:Math.cos(s.yaw),sinYaw:-Math.sin(s.yaw)})}}removeParkedCarsForPiece(t){for(let e=this.parkedCars.length-1;e>=0;e--){const n=this.parkedCars[e];n&&n.pieceId===t&&(n.rig.root.parent===this.root&&this.root.remove(n.rig.root),this.parkedCars.splice(e,1))}}trySpawnSingleCarAt(t,e,n,s){for(let d=0;d<this.cars.length;d++){const u=this.cars[d];if(u&&Math.abs(u.x-t)<1.8&&Math.abs(u.z-n)<22)return!1}const r=Math.floor(Math.random()*3),o=Math.floor(Math.random()*6),a=Is(r,o,this.shared),l=e?Math.PI:0;a.root.rotation.y=-l,a.root.position.set(t,0,n),this.root.add(a.root);const c=s??.74+Math.random()*.26,h=Ht.NPC_MAX_SPEED_MS*Math.min(1,Math.max(.65,c));return this.cars.push({id:this.nextCarId++,rig:a,targetX:t,x:t,z:n,oncoming:e,targetSpeedMs:h,speedMs:h,yaw:l,cosYaw:e?-1:1,sinYaw:0,steerAngle:0,headingRate:0,worldVx:0,worldVz:e?h:-h,bodyRoll:0,bodyPitch:0,wheelSpin:0,laneChangeCooldown:.7+Math.random()*1.9}),!0}executeDirectorScenario(t,e,n,s,r,o){if(t==="BAIT_BEFORE_RAILWAY"){const d=Math.max(-185,Math.min(-95,n-e)),u=s.queryRoadAt(d,n,this.tmpQuery),f=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.7),m=Math.random()<.62?"drunk_duo":"courier",p=u.forwardLaneXs[0]??1.7;this.spawnRoadKukuriniarz(d,p,m,!1,r*.92,f);return}if(t==="HARVEST_PACK"){const d=[-122,-148,-174];for(let u=0;u<d.length;u++){const f=d[u],m=s.queryRoadAt(f,n,this.tmpQuery),p=m.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(m.leftCurbX),Math.abs(m.rightCurbX))-.75),g=u===1?m.forwardLaneXs[m.forwardLaneXs.length-1]??1.7:m.forwardLaneXs[0]??1.7,_=u===0?-.4:u===1?.55:-.25,x=u===2?"drunk_duo":s.director.pickKukuriniarzVariant();this.spawnRoadKukuriniarz(f,Math.max(-p+.3,Math.min(p-.3,g+_)),x,!1,r*.95,p)}this.kukSpawnTimer=Math.max(this.kukSpawnTimer,2.8);return}if(t==="ROLLING_CHICANE"){const u=s.queryRoadAt(-172,n,this.tmpQuery),f=u.forwardLaneXs,m=u.oncomingLaneXs,p=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.75),g=f[f.length-1]??1.7,_=f.length>1?f[0]??1.7:m[m.length-1]??-1.7,x=f.length<=1;this.cars.length<o&&this.trySpawnSingleCarAt(g,!1,-172,.8),this.cars.length<o&&this.trySpawnSingleCarAt(_,x,-200,.82);const S=(g+_)*.5,M=Math.random()<.55?"courier":"drunk_duo";this.spawnRoadKukuriniarz(-186,S,M,!1,r,p),this.carSpawnTimer=Math.max(this.carSpawnTimer,2.4);return}if(t==="NARROW_SQUEEZE"){const u=s.queryRoadAt(-168,n,this.tmpQuery),f=u.oncomingLaneXs[u.oncomingLaneXs.length-1]??-1.7,m=u.forwardLaneXs[0]??1.7,p=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.65);this.cars.length<o&&this.trySpawnSingleCarAt(f,!0,-186,.84),this.spawnRoadKukuriniarz(-168,m,s.director.pickKukuriniarzVariant(),!1,r,p),this.carSpawnTimer=Math.max(this.carSpawnTimer,2);return}const a=-126,l=s.queryRoadAt(a,n,this.tmpQuery),c=l.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(l.leftCurbX),Math.abs(l.rightCurbX))-.7),h=l.forwardLaneXs[Math.floor(Math.random()*l.forwardLaneXs.length)]??1.7;this.spawnRoadKukuriniarz(a,h,s.director.pickKukuriniarzVariant(),!1,r,c)}spawnNpcCar(t,e,n=.48){const s=-195-Math.random()*25,r=Math.random()<n,o=e.queryRoadAt(s,t,this.tmpQuery),a=e.queryRoadAt(s+(r?lr:-lr),t,this.tmpLookQuery);if(o.profile==="WIDE_2X2"&&a.profile==="NARROW_1X1")return;const l=r?o.oncomingLaneXs:o.forwardLaneXs,c=r?a.oncomingLaneXs:a.forwardLaneXs,h=c.length<l.length?c:l,d=h[Math.floor(Math.random()*h.length)];d!==void 0&&this.trySpawnSingleCarAt(d,r,s)}spawnNpcFormation(t,e,n){const s=-190-Math.random()*20,r=e.queryRoadAt(s,t,this.tmpQuery),o=e.queryRoadAt(s-lr,t,this.tmpLookQuery),a=e.queryRoadAt(s+lr,t,this.tmpMidQuery),l=o.forwardLaneXs.length<r.forwardLaneXs.length?o.forwardLaneXs:r.forwardLaneXs,c=a.oncomingLaneXs.length<r.oncomingLaneXs.length?a.oncomingLaneXs:r.oncomingLaneXs,h=Math.random();if(h<.4){const d=Math.random()<.55?2:3;if(l.length===0)return;const u=l[Math.floor(Math.random()*l.length)]??1.7;let f=s;for(let m=0;m<d&&this.cars.length<n;m++){const g=l.length>1&&m===1&&Math.random()<.35?l.find(_=>_!==u)??u:u;this.trySpawnSingleCarAt(g,!1,f,.72+Math.random()*.24),f-=15+Math.random()*13}}else if(h<.74){const d=l[Math.floor(Math.random()*l.length)]??1.7,u=c[Math.floor(Math.random()*c.length)]??-1.7,f=14+Math.random()*14,m=Math.random()<.5;this.trySpawnSingleCarAt(d,!1,m?s:s-f,.76+Math.random()*.22),this.cars.length<n&&this.trySpawnSingleCarAt(u,!0,m?s-f:s,.78+Math.random()*.22)}else{if(c.length===0)return;const d=c[Math.floor(Math.random()*c.length)]??-1.7,u=c.length>1&&Math.random()<.55?c.find(f=>f!==d)??d:d;this.trySpawnSingleCarAt(d,!0,s,.78+Math.random()*.22),this.cars.length<n&&this.trySpawnSingleCarAt(u,!0,s-(16+Math.random()*14),.75+Math.random()*.23)}}pickKukuriniarzVariant(){const t=Math.random();return t<.56?"broccoli":t<.78?"drunk_duo":"courier"}spawnRoadKukuriniarz(t,e,n,s=!1,r=1,o=To){const a=n??this.pickKukuriniarzVariant(),l=this.acquireKukuriniarz(a),c=Math.max(2.4,Math.min(To,o));let h;if(e!==void 0)h=Math.max(-c,Math.min(c,e));else if(s){const x=c>5&&Math.random()<.65?Kt.LANE_CENTERS[0]-.35+Math.random()*.7:Kt.LANE_CENTERS[1]+(Math.random()-.5)*.6;h=Math.max(-c+.25,Math.min(-.8,x))}else h=Math.random()<.72?.65+Math.random()*Math.max(.8,c-.85):-c+.6+Math.random()*Math.max(.8,c-.9);if(e===void 0)for(let _=0;_<4;_++){let x=!1;for(let S=0;S<this.cars.length;S++){const M=this.cars[S];if(M&&Math.abs(M.z-t)<22&&Math.abs(M.x-h)<M.rig.halfWidth+1.1){x=!0;break}}if(!x)break;if(s)h=Math.max(-c+.25,_%2===0?-c+.5:-2.6);else{const S=Eo[_%Eo.length]??0;h=Math.max(-c,Math.min(c,S+(Math.random()-.5)*.7))}}const d=a==="drunk_duo",u=c<4.2?.58:1,f=(s?d?.5+Math.random()*.35:.16+Math.random()*.22:d?1.55+Math.random()*1.15:.45+Math.random()*.85)*u,m=d?2.4+Math.random()*1:1.5+Math.random()*.9,p=(5.8+Math.random()*2.8)*r,g=s?Math.PI:0;l.root.position.set(h,0,t),l.root.rotation.y=g,this.root.add(l.root),this.kukuriniarze.push({rig:l,themeIndex:this.kukPoolThemeIndex,x:h,y:0,z:t,mode:"road",oncoming:s,homeLaneX:h,fallen:!1,vx:0,vy:0,vz:s?p:-p,rotX:0,rotY:g,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:p,baseForwardSpeedMs:p,crossDir:1,crossSpeedMs:0,baseCrossSpeedMs:0,weavePhase:Math.random()*Math.PI*2,weaveFreq:m,weaveAmp:f,baseX:h,maneuverTargetX:h,maneuverTimer:s?1.8+Math.random()*2.2:1+Math.random()*1.8,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.62+Math.random()*.28,reactionTtc:d?.85+Math.random()*.3:.68+Math.random()*.3,crossAction:"normal"})}}const dx={CAR:"ZDERZENIE Z POJAZDEM",SIDEWALK:"WJAZD NA CHODNIK",TRAIN:"ZDERZENIE Z POCIĄGIEM",CROSS_TRAFFIC:"WYMUSZENIE PIERWSZEŃSTWA",PATIENCE:"WRACAMY NA PLACYK"};class fx{strokes;halfW=88.89;halfH=50;aspect=16/9;dirty=!0;lastPhase=null;lastMode=null;lastSpeedInt=-1;lastScore=-1;lastBestScore=-1;lastScorePopActive=!1;lastPatienceSteps=-1;lastPatienceGainActive=!1;lastIsTouchMode=!1;lastIsBraking=!1;lastIsMuted=!1;lastShowBrakeTutorial=!1;lastTutBlink=!1;lastCrashReason=null;lastShowcaseLabel=null;lastThemeId="";constructor(){this.strokes=new wo(li.MAX_UI_STROKES,{lineWidth:.19,glow:.72,depthTest:!1,fogDensity:0,blending:Ri})}setBounds(t,e,n){this.halfW=t,this.halfH=e,this.aspect=n,this.dirty=!0}update(t,e){const n=this.strokes;n.updateUniforms(t.timeSec,t.kickEnergy);const s=Math.max(0,Math.min(999,Math.round(t.speedKmh))),r=t.scorePopTimer>0,o=Math.round(Math.max(0,Math.min(1,t.patience))*160),a=t.patienceGainTimer>0,l=t.showBrakeTutorial&&Math.floor(t.timeSec*6)%2===0;if(!(this.dirty||r||this.lastScorePopActive||t.phase!==this.lastPhase||t.mode!==this.lastMode||t.phase!=="DISCLAIMER"&&t.phase!=="MENU"&&s!==this.lastSpeedInt||t.phase!=="DISCLAIMER"&&t.phase!=="MENU"&&t.mode==="STANDARD"&&(o!==this.lastPatienceSteps||a!==this.lastPatienceGainActive)||t.score!==this.lastScore||t.bestScore!==this.lastBestScore||t.isTouchMode!==this.lastIsTouchMode||t.isBraking!==this.lastIsBraking||t.isMuted!==this.lastIsMuted||t.showBrakeTutorial!==this.lastShowBrakeTutorial||l!==this.lastTutBlink||t.crashReason!==this.lastCrashReason||t.showcaseLabel!==this.lastShowcaseLabel||t.theme.id!==this.lastThemeId))return;this.dirty=!1,this.lastPhase=t.phase,this.lastMode=t.mode,this.lastSpeedInt=s,this.lastScore=t.score,this.lastBestScore=t.bestScore,this.lastScorePopActive=r,this.lastPatienceSteps=o,this.lastPatienceGainActive=a,this.lastIsTouchMode=t.isTouchMode,this.lastIsBraking=t.isBraking,this.lastIsMuted=t.isMuted,this.lastShowBrakeTutorial=t.showBrakeTutorial,this.lastTutBlink=l,this.lastCrashReason=t.crashReason,this.lastShowcaseLabel=t.showcaseLabel,this.lastThemeId=t.theme.id,n.begin(),e.clearButtons(),e.clearBrakeZone();const h=Math.min(1,this.aspect/1.05),d=Math.max(4,this.halfW*.06),u=5.5;t.phase==="DISCLAIMER"?this.renderDisclaimer(t.theme,h,e):t.phase==="MENU"?this.renderMenu(t,h,d,u,e):t.phase==="PRE_SEATBELT"?(this.renderHudCorners(t,h,d,u),this.renderPreStartPrompt(t.theme,t.isTouchMode?"ZAPNIJ PASY":"NACIŚNIJ [B] BY ZAPIĄĆ PASY",t.isTouchMode,"btn_seatbelt",h,e)):t.phase==="PRE_IGNITION"?(this.renderHudCorners(t,h,d,u),this.renderPreStartPrompt(t.theme,t.isTouchMode?"URUCHOM SILNIK":"NACIŚNIJ [ENTER] BY URUCHOMIĆ SILNIK",t.isTouchMode,"btn_ignition",h,e)):t.phase==="DRIVING"?(this.renderHudCorners(t,h,d,u),this.renderMobileBrakeAndTutorial(t,h,d,u,e)):t.phase==="GAME_OVER"&&(this.renderHudCorners(t,h,d,u),this.renderGameOver(t,h,e)),n.commit()}dispose(){this.strokes.dispose()}renderDisclaimer(t,e,n){const s=this.strokes,r=t.uiWhite,o=t.uiRed,a=10.5*e,l=15*e;s.addIcon({icon:"prohibition_bottle",x:-l,y:22,scale:a,color:r,secondaryColor:o}),s.addIcon({icon:"prohibition_leaf",x:l,y:22,scale:a,color:r,secondaryColor:o});const c=this.aspect<1.15?`NIE JEŹDZIJ PO ALKOHOLU
I NARKOTYKACH, OKEJ?*`:"NIE JEŹDZIJ PO ALKOHOLU I NARKOTYKACH, OKEJ?*";s.addText(c,{x:0,y:1.5,scale:3.1*e,color:r,align:"center",lineSpacing:1.5});const h=this.aspect<1.15?`*W PRAWDZIWYM ŻYCIU.
W TO MOŻESZ GRAĆ JAK CHCESZ`:"*W PRAWDZIWYM ŻYCIU. W TO MOŻESZ GRAĆ JAK CHCESZ";s.addText(h,{x:0,y:-10.5,scale:1.85*e,color:r,align:"center",lineSpacing:1.6}),this.drawButton("btn_ok","OK.",0,-26,3.4*e,r,r,e,n,24*e)}renderMenu(t,e,n,s,r){const o=this.strokes,a=t.theme;o.addText("SZKOŁA JAZDY",{x:0,y:35,scale:5.8*e,color:a.uiGreen,align:"center"});const l=t.isMuted?a.uiRed:a.uiCyan,c=t.isMuted?"sound_off":"sound_on";if(t.isTouchMode){const h=9.5*e,d=this.halfW-n-h*.5,u=this.halfH-s-h*.35;o.addBox(d,u,h,h,l),o.addIcon({icon:c,x:d,y:u,scale:h*.34,color:l}),r.registerButton("btn_mute",d,u,h+6,h+6)}else{const h=this.halfW-n,d=this.halfH-s-1*e,u=o.addText("[M]",{x:h,y:d,scale:2.1*e,color:l,align:"right"}),f=2.5*e,m=1.6*e,p=h-u.width-m-f*.78;o.addIcon({icon:c,x:p,y:d,scale:f,color:l});const g=u.width+m+f*1.56;r.registerButton("btn_mute",h-g*.5,d,g+6*e,8*e)}t.showcaseLabel&&o.addText(t.showcaseLabel,{x:this.halfW-n,y:-this.halfH+s,scale:1.95*e,color:a.uiAmber,align:"right"}),this.drawButton("btn_start","ROZPOCZNIJ GRĘ",0,-29,2.9*e,a.uiWhite,a.uiWhite,e,r,44*e),this.drawButton("btn_start_zen","TRYB ZEN",0,-40.8,2.3*e,a.uiCyan,a.uiCyan,e,r,34*e)}renderHudCorners(t,e,n,s){const r=this.strokes,o=t.theme,a=this.halfH-s-1.5,l=Math.max(0,Math.min(999,Math.round(t.speedKmh))),c=`${String(l).padStart(3,"0")} KM/H`;r.addText(c,{x:-this.halfW+n,y:a,scale:3.4*e,color:t.isBraking?o.uiRed:o.uiWhite,align:"left"});const h=String(t.score).padStart(3,"0"),d=t.scorePopTimer>0?1+t.scorePopTimer*1.1:1,u=t.scorePopTimer>0?o.uiRed:o.uiGreen;r.addText(h,{x:this.halfW-n,y:a,scale:3.6*e*d,color:u,align:"right"}),t.mode==="STANDARD"&&this.renderPatienceBar(t,e,a)}renderPatienceBar(t,e,n){const s=this.strokes,r=t.theme,o=Math.max(0,Math.min(1,t.patience)),a=t.phase==="DRIVING",l=o<=ei.CRITICAL_THRESHOLD+1e-4,c=o<=ei.LOW_THRESHOLD+1e-4,h=o<ei.MED_THRESHOLD,d=a&&t.isBraking,u=t.patienceGainTimer>0,f=this.aspect<1.05,m=f?n-6.6*e:n,p=(f?1.65:1.9)*e,g=ei.SEGMENTS,_=(f?2.1:2.35)*e,x=(f?2.45:2.8)*e,S=(f?.72:.85)*e,M=g*_+(g-1)*S,R=2.2*e,A=9.4*p,E=-(A+R+M)*.5+A,v=E+R,b=16735754,U=16744982,k=u?r.uiGreen:l&&a?b:(d||c)&&a?U:r.uiWhite,I=!u&&a?l?.9:c?.35:0:0;s.setKickToYellow(I),s.addText("CIERPLIWOŚĆ",{x:E,y:m,scale:p,color:k,align:"right"});const L=u?r.uiGreen:l?b:h?U:r.uiGreen,F=!u&&a?l?1:c?.35:0:0;s.setKickToYellow(F);const O=_*.5,X=x*.5,tt=o*g,it=Math.floor(tt),ct=tt-it;for(let Et=0;Et<it;Et++){const V=v+O+Et*(_+S);this.drawOctagon(V,m,O,X,L,1)}if(ct>.015&&it<g){const Et=v+O+it*(_+S);this.drawOctagon(Et,m,O,X,L,ct)}s.setKickToYellow(0)}drawOctagon(t,e,n,s,r,o){const a=this.strokes,l=Math.min(n,s)*.55,c=n-l,h=s-l;if(o>=.999){a.addSegment(t-c,e+s,0,t+c,e+s,0,r),a.addSegment(t+c,e+s,0,t+n,e+h,0,r),a.addSegment(t+n,e+h,0,t+n,e-h,0,r),a.addSegment(t+n,e-h,0,t+c,e-s,0,r),a.addSegment(t+c,e-s,0,t-c,e-s,0,r),a.addSegment(t-c,e-s,0,t-n,e-h,0,r),a.addSegment(t-n,e-h,0,t-n,e+h,0,r),a.addSegment(t-n,e+h,0,t-c,e+s,0,r);return}const d=l*Math.SQRT2,u=c*2,f=h+d+u+d+h;let m=o*f;m=this.drawMirrorEdge(t,e,-n,0,-n,h,h,m,r),!(m<=0)&&(m=this.drawMirrorEdge(t,e,-n,h,-c,s,d,m,r),!(m<=0)&&(m=this.drawMirrorEdge(t,e,-c,s,c,s,u,m,r),!(m<=0)&&(m=this.drawMirrorEdge(t,e,c,s,n,h,d,m,r),!(m<=0)&&this.drawMirrorEdge(t,e,n,h,n,0,h,m,r))))}drawMirrorEdge(t,e,n,s,r,o,a,l,c){if(l<=0||a<=1e-6)return 0;const h=l>=a?1:l/a,d=n+(r-n)*h,u=s+(o-s)*h,f=this.strokes;return f.addSegment(t+n,e+s,0,t+d,e+u,0,c),f.addSegment(t+n,e-s,0,t+d,e-u,0,c),l-a}renderPreStartPrompt(t,e,n,s,r,o){const a=(this.aspect<1.1?2.5:3.2)*r;this.drawButton(s,e,0,18,a,n?t.uiGreen:t.uiCyan,t.uiWhite,r,o,34*r)}renderMobileBrakeAndTutorial(t,e,n,s,r){const o=this.strokes,a=t.theme,l=16*e,c=this.halfW-n-l*.52,h=-this.halfH+s+l*.52;if(t.isTouchMode){const d=t.isBraking?a.uiRed:a.uiWhite;o.addBox(c,h,l,l,d),o.addIcon({icon:"brake_pedal",x:c,y:h,scale:l*.42,color:d,secondaryColor:a.uiRed}),r.setBrakeZoneRect(c,h,l+6,l+6)}if(t.showBrakeTutorial){const u=Math.floor(t.timeSec*6)%2===0?a.uiAmber:a.uiRed;t.isTouchMode?(o.addText("JEB PO HEBLACH",{x:c-18*e,y:h+18*e,scale:3*e,color:u,align:"center"}),o.addIcon({icon:"arrow_down_right",x:c-11*e,y:h+10*e,scale:6.5*e,color:u})):o.addText("[SPACJA] JEB PO HEBLACH",{x:0,y:22,scale:3.6*e,color:u,align:"center"})}}renderGameOver(t,e,n){const s=this.strokes,r=t.theme,o=t.crashReason?dx[t.crashReason]:"EGZAMIN OBLANY",a=t.crashReason==="PATIENCE"?16742932:r.uiRed;s.addText(o,{x:0,y:22,scale:4*e,color:a,align:"center"});const l=t.mode==="ZEN"?"REKORD (ZEN)":"REKORD";s.addText(`KUKURINIARZE: ${t.score}
${l}: ${t.bestScore}`,{x:0,y:4,scale:2.9*e,color:r.uiWhite,align:"center",lineSpacing:1.65});const c=t.isTouchMode?"JEDŹ PONOWNIE":"JEDŹ PONOWNIE [ENTER]";this.drawButton("btn_restart",c,0,-17,2.8*e,r.uiGreen,r.uiGreen,e,n,44*e);const h=t.isTouchMode?"MENU":"MENU [ESC]";this.drawButton("btn_menu",h,0,-29.5,2.25*e,r.uiWhite,r.uiWhite,e,n,28*e)}drawButton(t,e,n,s,r,o,a,l,c,h=0){const d=this.strokes,u=d.addText(e,{x:n,y:s,scale:r,color:a,align:"center"}),f=5*l,m=3.6*l,p=Math.max(u.width+f*2,h),g=u.height+m*2;d.addBox(n,s,p,g,o),c.registerButton(t,n,s,p+6,g+5)}}function Ai(i){const t=new Set,e=new Set;i.traverse(n=>{if(n instanceof _t)if(n.geometry&&!n.geometry.userData.shared&&t.add(n.geometry),Array.isArray(n.material))for(let s=0;s<n.material.length;s++){const r=n.material[s];r&&!r.userData.shared&&e.add(r)}else n.material&&!n.material.userData.shared&&e.add(n.material)});for(const n of t)n.dispose();for(const n of e)n.dispose()}const Vi=[{id:"SWIFT-L",framing:{camY:2.05,camZ:5.75,targetY:.82}},{id:"NPC-HATCH",framing:{camY:2.05,camZ:5.8,targetY:.82},build:i=>({root:Is(0,0,i).root})},{id:"NPC-SEDAN",framing:{camY:2.15,camZ:6.4,targetY:.82},build:i=>({root:Is(1,1,i).root})},{id:"NPC-VAN",framing:{camY:2.55,camZ:7.4,targetY:1.05},build:i=>({root:Is(2,3,i).root})},{id:"KUKU-BROCCOLI",framing:{camY:1.45,camZ:3.3,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=mr("broccoli",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-DUO",framing:{camY:1.5,camZ:3.6,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=mr("drunk_duo",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-COURIER",framing:{camY:1.45,camZ:3.4,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=mr("courier",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"TRAIN",framing:{camY:8.5,camZ:34,targetY:2.2},build:i=>{const t=Hu(i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"SHOP-ZABKA",framing:{camY:2.6,camZ:9.2,targetY:2},build:i=>{const t=ph("zabka",1,i);return t.rotation.y=0,{root:t,dispose:()=>Ai(t)}}},{id:"SHOP-POCZTA",framing:{camY:2.6,camZ:9.2,targetY:2},build:i=>{const t=ph("poczta",-1,i);return t.rotation.y=0,{root:t,dispose:()=>Ai(t)}}},{id:"SIGN-PRIORITY",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=jr("priority",i);return{root:t,dispose:()=>Ai(t)}}},{id:"SIGN-END-PRIORITY",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=jr("end_priority",i);return{root:t,dispose:()=>Ai(t)}}},{id:"SIGN-STOP",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=jr("stop",i);return{root:t,dispose:()=>Ai(t)}}},{id:"SIGN-YIELD",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=jr("yield",i);return{root:t,dispose:()=>Ai(t)}}},{id:"TRAFFIC-LIGHT",framing:{camY:3.6,camZ:12.5,targetY:3.1},build:i=>{const t=$1(i);return{root:t,dispose:()=>Ai(t)}}},{id:"RAILWAY",framing:{camY:5.5,camZ:20,targetY:1.8},build:i=>{const t=ku(4.2,1,i);return t.setLamps(!0,!1),t.setAllGateAngles(.18),{root:t.root,dispose:()=>Ai(t.root)}}}],px=Vi.map((i,t)=>{const e=String(t+1).padStart(2,"0"),n=String(Vi.length).padStart(2,"0");return`ID: ${i.id} [${e}/${n}]`});class mx{root=new _e;shared;cache=new Map;index=0;active=!1;hasCycled=!1;constructor(t){this.shared=t,this.root.visible=!1}setActive(t){this.active=t,t?this.syncVisibility():(this.root.visible=!1,this.disposeCached())}cycle(t){const e=Vi.length;this.index=(this.index+t+e)%e,this.hasCycled=!0,this.syncVisibility()}onThemeChanged(){for(let t=0;t<Vi.length;t++){if(!Vi[t]?.rebuildOnTheme)continue;const n=this.cache.get(t);n&&(this.root.remove(n.root),n.dispose?.(),this.cache.delete(t))}this.active&&this.syncVisibility()}isShowingSwift(){return this.index===0}getFraming(){return Vi[this.index].framing}getLabel(){return!this.active||!this.hasCycled?null:px[this.index]??null}setSpin(t,e){!this.active||this.index===0||(this.root.rotation.y=t,this.root.position.y=e)}disposeCached(){for(const t of this.cache.values())t.root.parent===this.root&&this.root.remove(t.root),t.dispose?.();this.cache.clear()}hideAllCached(){for(const t of this.cache.values())t.root.visible=!1}syncVisibility(){if(this.hideAllCached(),!this.active||this.index===0){this.root.visible=!1;return}let t=this.cache.get(this.index);if(!t){const e=Vi[this.index];e?.build&&(t=e.build(this.shared),this.cache.set(this.index,t),this.root.add(t.root))}t&&(t.root.visible=!0,this.root.visible=!0)}}const gx="szkola_jazdy_best_score_v1",_x="szkola_jazdy_best_score_zen_v1";function Yu(i){return i==="ZEN"?_x:gx}function Yh(i){try{const t=localStorage.getItem(Yu(i)),e=t?Number.parseInt(t,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Sx(i,t){try{localStorage.setItem(Yu(i),String(t))}catch{}}function xx(){const i=document.getElementById("app");if(!i)return;const t=new a_(i),e=new l_(t.renderer.domElement),n=new F_,s=H_(),r=new Uu,o=new w1(r),a=new sS(s),l=new n1(s,li.MAX_BLOOD_PARTICLES),c=new r1(s),h=a1(s),d=new f1,u=new oS(s,n,c),f=new ux(s,l,c),m=new mx(s),p=new fx;t.scene.add(a.root,u.root,f.root,h.root,m.root,c.root,l.points),t.uiScene.add(p.strokes.mesh),t.setResizeCallback((ut,gt,vt)=>{e.setUiBounds(ut,gt),p.setBounds(ut,gt,vt),t.renderer.getDrawingBufferSize(s.u_resolution.value)}),e.setGestureUnlockCallback(()=>{n.unlock()});let g="DISCLAIMER",_="STANDARD",x=null,S=0,M=Yh("STANDARD"),R=Yh("ZEN"),A=0,y=ei.INITIAL,P=0;function E(ut){return ut==="ZEN"?R:M}function v(ut,gt){ut==="ZEN"?R=gt:M=gt,Sx(ut,gt)}let b=0,U=Kt.START_LANE_X,D=0,k=0,I=0,L=0,F=!1,O=0,X=0;function tt(ut){const gt=$g(ut);a.applyTheme(gt),d1(s,gt),f.onThemeChanged(),m.onThemeChanged()}const it=new Z,ct={phase:g,mode:_,speedKmh:0,score:0,bestScore:M,scorePopTimer:0,patience:ei.INITIAL,patienceGainTimer:0,isTouchMode:!1,isBraking:!1,isMuted:!1,showBrakeTutorial:!1,crashReason:null,timeSec:0,kickEnergy:0,showcaseLabel:null,theme:Ci()};function Et(){g="MENU",x=null,d.reset(0),U=0,D=0,L=.55,F=!1,a.root.visible=!1,o.reset(),n.setDirectorState(r.getMusicState()),a.reset(o.pieces,0),u.reset(o.pieces,a),f.reset(o.pieces,0),l.clear(),c.clear(),m.setActive(!0),h.root.visible=m.isShowingSwift(),h.root.position.set(0,0,0),h.bodyGroup.position.set(0,0,0),h.bodyGroup.rotation.set(0,0,0),h.frontWheelPivots[0].rotation.y=0,h.frontWheelPivots[1].rotation.y=0,n.unlock(),n.setMusicActive(!0)}function V(ut,gt=!1){_=ut,x=null,S=0,A=0,y=ei.INITIAL,P=0,X=0,b=0,d.reset(Kt.START_LANE_X),U=Kt.START_LANE_X,D=0,k=0,F=!1,a.root.visible=!0,o.reset(),xo()!==0&&tt(0),n.setDirectorState(r.getMusicState()),a.reset(o.pieces,0),u.reset(o.pieces,a),f.reset(o.pieces,0),l.clear(),c.clear(),m.setActive(!1),h.root.visible=!0,h.root.rotation.set(0,0,0),h.root.position.set(d.state.x,0,0),h.bodyGroup.position.set(0,0,0),h.bodyGroup.rotation.set(0,0,0),h.frontWheelPivots[0].rotation.y=0,h.frontWheelPivots[1].rotation.y=0,n.unlock(),n.setMusicActive(!0),gt?(g="DRIVING",n.playIgnitionStart(),f.spawnOpeningKukuriniarz()):g="PRE_SEATBELT"}function st(ut){g!=="GAME_OVER"&&(g="GAME_OVER",x=ut,ut!=="PATIENCE"&&(k=.85),F=!1,d.stopImmediately(),S>E(_)&&v(_,S),ut==="PATIENCE"?n.playPatienceHorn():n.playCrash(ut==="TRAIN"))}a.root.visible=!1,h.root.visible=!1;let ot=performance.now();function at(ut){requestAnimationFrame(at);const gt=Math.min(Math.max((ut-ot)/1e3,.001),li.MAX_DT);ot=ut,O+=gt;const vt=e.update();if((e.consumeKey("KeyM")||e.consumeButton("btn_mute"))&&n.setMuted(!n.isMuted()),e.consumeKey("KeyC")&&(I=(I+1)%3),e.consumeKey("KeyP")&&t.setPostProcessing(!t.isPostProcessingEnabled()),e.consumeKey("KeyQ")){const ht=r.cycleDistrict();tt(ht),n.setDirectorState(r.getMusicState())}g==="DISCLAIMER"?(e.consumeButton("btn_ok")||e.consumeKey("Enter")||e.consumeKey("Space"))&&Et():g==="MENU"?((e.consumeKey("ArrowLeft")||e.consumeKey("KeyA"))&&(m.cycle(-1),h.root.visible=m.isShowingSwift()),(e.consumeKey("ArrowRight")||e.consumeKey("KeyD"))&&(m.cycle(1),h.root.visible=m.isShowingSwift()),L+=gt*.55,h.root.rotation.y=L,e.consumeButton("btn_start_zen")?V("ZEN",!1):(e.consumeButton("btn_start")||e.consumeKey("Enter")||e.consumeKey("Space"))&&V("STANDARD",!1)):g==="PRE_SEATBELT"?(e.consumeKey("KeyB")||e.consumeButton("btn_seatbelt"))&&(n.playSeatbeltClick(),g="PRE_IGNITION"):g==="PRE_IGNITION"?(e.consumeKey("Enter")||e.consumeButton("btn_ignition"))&&(n.playIgnitionStart(),g="DRIVING",f.spawnOpeningKukuriniarz()):g==="GAME_OVER"&&(e.consumeButton("btn_menu")||e.consumeKey("Escape")?Et():(e.consumeButton("btn_restart")||e.consumeKey("Enter")||e.consumeKey("Space"))&&V(_,!0));const dt=d.state,xt=dt.vx*3.6,Tt=g==="DRIVING";g==="DRIVING"&&r.update(gt,b,S,xt,vt.braking,dt.x),n.setDirectorState(r.getMusicState()),n.update(gt,xt,dt.gear,dt.isShifting,vt.braking&&g==="DRIVING",Tt,g==="DRIVING"?dt.tireSlip:0);const N=n.getBeatState(),Ut=N.kickEnergy;if(G_(s,Ut),g==="DRIVING"){vt.braking&&(u.markBrakeTutorialDone(),_==="STANDARD"&&(y=Math.max(0,y-ei.DRAIN_PER_SEC*gt))),d.step(gt,vt.steer,vt.braking),b+=dt.travelDelta;const{spawned:ht,removedIds:Q}=o.update(b);a.syncAndUpdate(b,ht,Q),o.checkCurbCollision(b,dt.x,dt.cosYaw,dt.sinYaw,Ht.PLAYER_HALF_WIDTH-.04,Ht.PLAYER_HALF_LENGTH-.16)&&st("SIDEWALK");const w=dt.worldForwardSpeed,T=u.update(gt,b,ht,Q,a,dt.x,dt.cosYaw,dt.sinYaw,w,N);F=T.showBrakeTutorial;for(let z=0;z<T.crosswalkSpawnZs.length;z++){const Y=T.crosswalkSpawnZs[z];Y!==void 0&&f.spawnCrosswalkRiders(Y,b,o)}T.crashReason!==null&&st(T.crashReason);const B=f.update(gt,b,ht,Q,o,dt.x,dt.cosYaw,dt.sinYaw,dt.worldVx,w,u,g==="DRIVING");if(B.pointsEarned>0){S+=B.pointsEarned,A=.25,k=Math.max(k,.38),r.onPlayerHitKukuriniarz(B.pointsEarned),n.playKukuriniarzHit(),_==="STANDARD"&&(y=Math.min(1,y+B.pointsEarned*ei.GAIN_PER_POINT),P=.3);const z=Math.floor(S/gl);z>X&&(X=z,tt((xo()+1)%3))}else B.npcHitKukuriniarz?n.playKukuriniarzHit():B.bumpIntensity>0&&(B.playerBumpedKukuriniarz&&(k=Math.max(k,.14)),n.playKukuriniarzBump(B.bumpIntensity));B.playerCrashedCar?st("CAR"):_==="STANDARD"&&y<=0&&st("PATIENCE")}const Ot=g==="DRIVING"?dt.worldForwardSpeed:0;if(l.update(gt,Ot),c.update(gt,Ot),A>0&&(A=Math.max(0,A-gt)),P>0&&(P=Math.max(0,P-gt)),k>0&&(k=Math.max(0,k-gt*1.9)),g==="MENU")h.bodyGroup.position.y=Ut*.06,h.setBraking(!1),m.setSpin(L,Ut*.04);else if(g!=="DISCLAIMER"){h.root.position.set(dt.x,0,0),h.root.rotation.y=-dt.yaw,h.bodyGroup.position.y=Ut*.055,h.bodyGroup.rotation.z=dt.bodyRoll,h.bodyGroup.rotation.x=dt.bodyPitch,h.setBraking(vt.braking&&g==="DRIVING"),h.frontWheelPivots[0].rotation.y=-dt.visualSteerAngle,h.frontWheelPivots[1].rotation.y=-dt.visualSteerAngle;for(let ht=0;ht<h.wheels.length;ht++){const Q=h.wheels[ht];Q&&(Q.rotation.x=-dt.wheelSpin)}}const Ft=(Math.random()-.5)*k,J=(Math.random()-.5)*k;if(g==="MENU"){const ht=m.getFraming();t.camera.position.set(0,ht.camY,ht.camZ),it.set(0,ht.targetY,0),t.camera.lookAt(it)}else if(g!=="DISCLAIMER"){const ht=1-Math.exp(-gt*8),Q=1-Math.exp(-gt*5.8);U+=(dt.x-U)*ht,D+=(dt.yaw*.52-D)*Q;const w=Math.sin(D),T=Math.cos(D),B=Math.min(1,dt.vx/Ht.MAX_SPEED_MS);if(I===0){const z=6.2+B*.72;t.camera.position.set(U*.88-w*4.5+Ft,2.76-B*.14+J,z*T),it.set(U*.92+w*15,1.05,-16*T)}else I===1?(t.camera.position.set(dt.x+dt.sinYaw*1.55+Ft*.4,1.12+J*.4,-dt.cosYaw*1.55),it.set(dt.x+dt.sinYaw*26,.95,-dt.cosYaw*26)):(t.camera.position.set(U+4.9-w*3+Ft,2.4+J,4.1*T),it.set(U*.84+w*10,.95,-10*T));t.camera.lookAt(it)}ct.phase=g,ct.mode=_,ct.speedKmh=dt.vx*3.6,ct.score=S,ct.bestScore=E(_),ct.scorePopTimer=A,ct.patience=y,ct.patienceGainTimer=P,ct.isTouchMode=vt.isTouchMode,ct.isBraking=vt.braking&&g==="DRIVING",ct.isMuted=n.isMuted(),ct.showBrakeTutorial=F,ct.crashReason=x,ct.timeSec=O,ct.kickEnergy=Ut,ct.showcaseLabel=g==="MENU"?m.getLabel():null,ct.theme=Ci(),p.update(ct,e),t.render(),e.endFrame()}requestAnimationFrame(at)}xx();
