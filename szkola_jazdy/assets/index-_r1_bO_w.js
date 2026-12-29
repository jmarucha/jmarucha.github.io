(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ul="174",bh=0,Pl=1,wh=2,Cu=1,Rh=2,qn=3,Dn=0,en=1,gn=2,Qn=0,Es=1,ho=2,Il=3,Ll=4,Pu=5,Bi=100,Ch=101,Ph=102,Ih=103,_a=104,Lh=200,er=201,Dh=202,Nh=203,xa=204,Ma=205,Oh=206,Uh=207,Fh=208,Bh=209,kh=210,Hh=211,Gh=212,zh=213,Wh=214,va=0,Sa=1,Ea=2,ws=3,Ta=4,ya=5,Aa=6,ba=7,Iu=0,Vh=1,Xh=2,ti=0,Lu=1,Du=2,Nu=3,Ou=4,Uu=5,Fu=6,Bu=7,ku=300,Rs=301,Cs=302,wa=303,Ra=304,Mo=306,Ca=1e3,Hi=1001,Pa=1002,_n=1003,Yh=1004,pr=1005,Bn=1006,wo=1007,Gi=1008,ri=1009,Hu=1010,Gu=1011,ar=1012,hl=1013,Vi=1014,kn=1015,ei=1016,dl=1017,fl=1018,Ps=1020,zu=35902,Wu=1021,Vu=1022,In=1023,Xu=1024,Yu=1025,Ts=1026,Is=1027,pl=1028,ml=1029,Ku=1030,gl=1031,_l=1033,io=33776,so=33777,ro=33778,oo=33779,Ia=35840,La=35841,Da=35842,Na=35843,Oa=36196,Ua=37492,Fa=37496,Ba=37808,ka=37809,Ha=37810,Ga=37811,za=37812,Wa=37813,Va=37814,Xa=37815,Ya=37816,Ka=37817,Za=37818,qa=37819,$a=37820,Ja=37821,ao=36492,ja=36494,Qa=36495,Zu=36283,tl=36284,el=36285,nl=36286,Kh=3200,Zh=3201,qh=0,$h=1,Ei="",mn="srgb",Ls="srgb-linear",fo="linear",xe="srgb",ts=7680,Dl=519,Jh=512,jh=513,Qh=514,qu=515,td=516,ed=517,nd=518,id=519,Nl=35044,Ti=35048,yi="300 es",Jn=2e3,po=2001;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ro=Math.PI/180,il=180/Math.PI;function ur(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function sd(s,t){return(s%t+t)%t}function Co(s,t,e){return(1-e)*s+e*t}function ks(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function an(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class re{constructor(t=0,e=0){re.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,i,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],m=n[8],f=i[0],_=i[3],g=i[6],S=i[1],x=i[4],M=i[7],b=i[2],y=i[5],T=i[8];return r[0]=o*f+a*S+l*b,r[3]=o*_+a*x+l*y,r[6]=o*g+a*M+l*T,r[1]=c*f+u*S+d*b,r[4]=c*_+u*x+d*y,r[7]=c*g+u*M+d*T,r[2]=h*f+p*S+m*b,r[5]=h*_+p*x+m*y,r[8]=h*g+p*M+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,p=c*r-o*l,m=e*d+n*h+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/m;return t[0]=d*f,t[1]=(i*c-u*n)*f,t[2]=(a*n-i*o)*f,t[3]=h*f,t[4]=(u*e-i*l)*f,t[5]=(i*r-a*e)*f,t[6]=p*f,t[7]=(n*l-c*e)*f,t[8]=(o*e-n*r)*f,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Po.makeScale(t,e)),this}rotate(t){return this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Po=new ee;function $u(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rd(){const s=mo("canvas");return s.style.display="block",s}const Ol={};function Oi(s){s in Ol||(Ol[s]=!0,console.warn(s))}function od(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ad(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ld(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ul=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){const s={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?fo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ls]:{primaries:t,whitePoint:n,transfer:fo,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),s}const fe=cd();function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let es;class ud{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=mo("canvas")),es.width=t.width,es.height=t.height;const n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hd=0;class xl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Io(i[o].image)):r.push(Io(i[o]))}else r=Io(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ud.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dd=0;class nn extends Os{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=Hi,i=Hi,r=Bn,o=Gi,a=In,l=ri,c=nn.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ur(),this.name="",this.source=new xl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ca:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ca:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ku;nn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,i=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],m=l[9],f=l[2],_=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-f)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+f)<.1&&Math.abs(m+_)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(p+1)/2,b=(g+1)/2,y=(u+h)/4,T=(d+f)/4,w=(m+_)/4;return x>M&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=y/n,r=T/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=y/i,r=w/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=T/r,i=w/r),this.set(n,i,r,e),this}let S=Math.sqrt((_-m)*(_-m)+(d-f)*(d-f)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(_-m)/S,this.y=(d-f)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fd extends Os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new nn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new xl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends fd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ju extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pd extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const h=r[o+0],p=r[o+1],m=r[o+2],f=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=m,t[e+3]=f;return}if(d!==f||l!==h||c!==p||u!==m){let _=1-a;const g=l*h+c*p+u*m+d*f,S=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const b=Math.sqrt(x),y=Math.atan2(b,g*S);_=Math.sin(_*y)/b,a=Math.sin(a*y)/b}const M=a*S;if(l=l*_+h*M,c=c*_+p*M,u=u*_+m*M,d=d*_+f*M,_===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+u*d+l*p-c*h,t[e+1]=l*m+u*h+c*d-a*p,t[e+2]=c*m+u*p+a*h-l*d,t[e+3]=u*m-a*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),p=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"YZX":this._x=h*u*d+c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d-h*p*m;break;case"XZY":this._x=h*u*d-c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d+h*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lo=new Z,Bl=new Yi;class oi{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),gr.subVectors(this.max,Hs),ns.subVectors(t.a,Hs),is.subVectors(t.b,Hs),ss.subVectors(t.c,Hs),fi.subVectors(is,ns),pi.subVectors(ss,is),wi.subVectors(ns,ss);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-wi.z,wi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,wi.z,0,-wi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-wi.y,wi.x,0];return!Do(e,ns,is,ss,gr)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,ns,is,ss,gr))?!1:(_r.crossVectors(fi,pi),e=[_r.x,_r.y,_r.z],Do(e,ns,is,ss,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],bn=new Z,mr=new oi,ns=new Z,is=new Z,ss=new Z,fi=new Z,pi=new Z,wi=new Z,Hs=new Z,gr=new Z,_r=new Z,Ri=new Z;function Do(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ri.fromArray(s,r);const a=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const md=new oi,Gs=new Z,No=new Z;class ai{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(No)),this.expandByPoint(Gs.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new Z,Oo=new Z,xr=new Z,mi=new Z,Uo=new Z,Mr=new Z,Fo=new Z;class ju{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Oo.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(xr),a=mi.dot(this.direction),l=-mi.dot(xr),c=mi.lengthSq(),u=Math.abs(1-o*o);let d,h,p,m;if(u>0)if(d=o*l-a,h=o*a-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const f=1/u;d*=f,h*=f,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Oo).addScaledVector(xr,h),p}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,r){Uo.subVectors(e,t),Mr.subVectors(n,t),Fo.crossVectors(Uo,Mr);let o=this.direction.dot(Fo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);const l=a*this.direction.dot(Mr.crossVectors(mi,Mr));if(l<0)return null;const c=a*this.direction.dot(Uo.cross(mi));if(c<0||l+c>o)return null;const u=-a*mi.dot(Fo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,i,r,o,a,l,c,u,d,h,p,m,f,_){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,d,h,p,m,f,_)}set(t,e,n,i,r,o,a,l,c,u,d,h,p,m,f,_){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=p,g[7]=m,g[11]=f,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=o*u,p=o*d,m=a*u,f=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=h-f*c,e[9]=-a*l,e[2]=f-h*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,p=l*d,m=c*u,f=c*d;e[0]=h+f*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-m,e[6]=f+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,p=l*d,m=c*u,f=c*d;e[0]=h-f*a,e[4]=-o*d,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*u,e[9]=f-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,p=o*d,m=a*u,f=a*d;e[0]=l*u,e[4]=m*c-p,e[8]=h*c+f,e[1]=l*d,e[5]=f*c+h,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,p=o*c,m=a*l,f=a*c;e[0]=l*u,e[4]=f-h*d,e[8]=m*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*d+m,e[10]=h-f*d}else if(t.order==="XZY"){const h=o*l,p=o*c,m=a*l,f=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+f,e[5]=o*u,e[9]=p*d-m,e[2]=m*d-p,e[6]=a*u,e[10]=f*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,_d)}lookAt(t,e,n){const i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),gi.crossVectors(n,fn),gi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),gi.crossVectors(n,fn)),gi.normalize(),vr.crossVectors(fn,gi),i[0]=gi.x,i[4]=vr.x,i[8]=fn.x,i[1]=gi.y,i[5]=vr.y,i[9]=fn.y,i[2]=gi.z,i[6]=vr.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],m=n[2],f=n[6],_=n[10],g=n[14],S=n[3],x=n[7],M=n[11],b=n[15],y=i[0],T=i[4],w=i[8],E=i[12],v=i[1],P=i[5],O=i[9],L=i[13],B=i[2],I=i[6],D=i[10],F=i[14],U=i[3],X=i[7],$=i[11],nt=i[15];return r[0]=o*y+a*v+l*B+c*U,r[4]=o*T+a*P+l*I+c*X,r[8]=o*w+a*O+l*D+c*$,r[12]=o*E+a*L+l*F+c*nt,r[1]=u*y+d*v+h*B+p*U,r[5]=u*T+d*P+h*I+p*X,r[9]=u*w+d*O+h*D+p*$,r[13]=u*E+d*L+h*F+p*nt,r[2]=m*y+f*v+_*B+g*U,r[6]=m*T+f*P+_*I+g*X,r[10]=m*w+f*O+_*D+g*$,r[14]=m*E+f*L+_*F+g*nt,r[3]=S*y+x*v+M*B+b*U,r[7]=S*T+x*P+M*I+b*X,r[11]=S*w+x*O+M*D+b*$,r[15]=S*E+x*L+M*F+b*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],m=t[3],f=t[7],_=t[11],g=t[15];return m*(+r*l*d-i*c*d-r*a*h+n*c*h+i*a*p-n*l*p)+f*(+e*l*p-e*c*h+r*o*h-i*o*p+i*c*u-r*l*u)+_*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*u-n*c*u)+g*(-i*a*u-e*l*d+e*a*h+i*o*d-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],m=t[12],f=t[13],_=t[14],g=t[15],S=d*_*c-f*h*c+f*l*p-a*_*p-d*l*g+a*h*g,x=m*h*c-u*_*c-m*l*p+o*_*p+u*l*g-o*h*g,M=u*f*c-m*d*c+m*a*p-o*f*p-u*a*g+o*d*g,b=m*d*l-u*f*l-m*a*h+o*f*h+u*a*_-o*d*_,y=e*S+n*x+i*M+r*b;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/y;return t[0]=S*T,t[1]=(f*h*r-d*_*r-f*i*p+n*_*p+d*i*g-n*h*g)*T,t[2]=(a*_*r-f*l*r+f*i*c-n*_*c-a*i*g+n*l*g)*T,t[3]=(d*l*r-a*h*r-d*i*c+n*h*c+a*i*p-n*l*p)*T,t[4]=x*T,t[5]=(u*_*r-m*h*r+m*i*p-e*_*p-u*i*g+e*h*g)*T,t[6]=(m*l*r-o*_*r-m*i*c+e*_*c+o*i*g-e*l*g)*T,t[7]=(o*h*r-u*l*r+u*i*c-e*h*c-o*i*p+e*l*p)*T,t[8]=M*T,t[9]=(m*d*r-u*f*r-m*n*p+e*f*p+u*n*g-e*d*g)*T,t[10]=(o*f*r-m*a*r+m*n*c-e*f*c-o*n*g+e*a*g)*T,t[11]=(u*a*r-o*d*r-u*n*c+e*d*c+o*n*p-e*a*p)*T,t[12]=b*T,t[13]=(u*f*i-m*d*i+m*n*h-e*f*h-u*n*_+e*d*_)*T,t[14]=(m*a*i-o*f*i-m*n*l+e*f*l+o*n*_-e*a*_)*T,t[15]=(o*d*i-u*a*i+u*n*l-e*d*l-o*n*h+e*a*h)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,p=r*u,m=r*d,f=o*u,_=o*d,g=a*d,S=l*c,x=l*u,M=l*d,b=n.x,y=n.y,T=n.z;return i[0]=(1-(f+g))*b,i[1]=(p+M)*b,i[2]=(m-x)*b,i[3]=0,i[4]=(p-M)*y,i[5]=(1-(h+g))*y,i[6]=(_+S)*y,i[7]=0,i[8]=(m+x)*T,i[9]=(_-S)*T,i[10]=(1-(h+f))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=rs.set(i[0],i[1],i[2]).length();const o=rs.set(i[4],i[5],i[6]).length(),a=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const c=1/r,u=1/o,d=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Jn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i);let p,m;if(a===Jn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===po)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Jn){const l=this.elements,c=1/(e-t),u=1/(n-i),d=1/(o-r),h=(e+t)*c,p=(n+i)*u;let m,f;if(a===Jn)m=(o+r)*d,f=-2*d;else if(a===po)m=r*d,f=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=f,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rs=new Z,wn=new _e,gd=new Z(0,0,0),_d=new Z(1,1,1),gi=new Z,vr=new Z,fn=new Z,kl=new _e,Hl=new Yi;class Gn{constructor(t=0,e=0,n=0,i=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xd=0;const Gl=new Z,os=new Yi,Xn=new _e,Sr=new Z,zs=new Z,Md=new Z,vd=new Yi,zl=new Z(1,0,0),Wl=new Z(0,1,0),Vl=new Z(0,0,1),Xl={type:"added"},Sd={type:"removed"},as={type:"childadded",child:null},Bo={type:"childremoved",child:null};class hn extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const t=new Z,e=new Gn,n=new Yi,i=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new ee}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(zs,Sr,this.up):Xn.lookAt(Sr,zs,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Xn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xl),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xl),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}hn.DEFAULT_UP=new Z(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new Z,Yn=new Z,ko=new Z,Kn=new Z,ls=new Z,cs=new Z,Yl=new Z,Ho=new Z,Go=new Z,zo=new Z,Wo=new De,Vo=new De,Xo=new De;class Pn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),Yn.subVectors(n,e),ko.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot(Yn),l=Rn.dot(ko),c=Yn.dot(Yn),u=Yn.dot(ko),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Wo.setScalar(0),Vo.setScalar(0),Xo.setScalar(0),Wo.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(Vo,r.y),o.addScaledVector(Xo,r.z),o}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),Yn.subVectors(t,e),Rn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ls.subVectors(i,n),cs.subVectors(r,n),Ho.subVectors(t,n);const l=ls.dot(Ho),c=cs.dot(Ho);if(l<=0&&c<=0)return e.copy(n);Go.subVectors(t,i);const u=ls.dot(Go),d=cs.dot(Go);if(u>=0&&d<=u)return e.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ls,o);zo.subVectors(t,r);const p=ls.dot(zo),m=cs.dot(zo);if(m>=0&&p<=m)return e.copy(r);const f=p*c-l*m;if(f<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(cs,a);const _=u*m-p*d;if(_<=0&&d-u>=0&&p-m>=0)return Yl.subVectors(r,i),a=(d-u)/(d-u+(p-m)),e.copy(i).addScaledVector(Yl,a);const g=1/(_+f+h);return o=f*g,a=h*g,e.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=sd(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yo(o,r,t+1/3),this.g=Yo(o,r,t),this.b=Yo(o,r,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return fe.fromWorkingColorSpace(je.copy(this),t),Math.round(ue(je.r*255,0,255))*65536+Math.round(ue(je.g*255,0,255))*256+Math.round(ue(je.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(je.copy(this),e);const n=je.r,i=je.g,r=je.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=mn){fe.fromWorkingColorSpace(je.copy(this),t);const e=je.r,n=je.g,i=je.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Er);const n=Co(_i.h,Er.h,e),i=Co(_i.s,Er.s,e),r=Co(_i.l,Er.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Wt;Wt.NAMES=th;let Ed=0;class hr extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=Es,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=Ma,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ml extends hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new Z,Tr=new re;let Td=0;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),i=an(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}}class eh extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nh extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qe extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yd=0;const Mn=new _e,Ko=new hn,us=new Z,pn=new oi,Ws=new oi,ze=new Z;class dn extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?nh:eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(pn.min,Ws.min),pn.expandByPoint(ze),ze.addVectors(pn.max,Ws.max),pn.expandByPoint(ze)):(pn.expandByPoint(Ws.min),pn.expandByPoint(Ws.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ze.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(t,c),ze.add(us)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new Z,l[w]=new Z;const c=new Z,u=new Z,d=new Z,h=new re,p=new re,m=new re,f=new Z,_=new Z;function g(w,E,v){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,v),h.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),u.sub(c),d.sub(c),p.sub(h),m.sub(h);const P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(f.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(P),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(P),a[w].add(f),a[E].add(f),a[v].add(f),l[w].add(_),l[E].add(_),l[v].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,E=S.length;w<E;++w){const v=S[w],P=v.start,O=v.count;for(let L=P,B=P+O;L<B;L+=3)g(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const x=new Z,M=new Z,b=new Z,y=new Z;function T(w){b.fromBufferAttribute(i,w),y.copy(b);const E=a[w];x.copy(E),x.sub(b.multiplyScalar(b.dot(E))).normalize(),M.crossVectors(y,E);const P=M.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,P)}for(let w=0,E=S.length;w<E;++w){const v=S[w],P=v.start,O=v.count;for(let L=P,B=P+O;L<B;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(t)for(let h=0,p=t.count;h<p;h+=3){const m=t.getX(h+0),f=t.getX(h+1),_=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,f),o.fromBufferAttribute(e,_),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,_),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let p=0,m=0;for(let f=0,_=l.length;f<_;f++){a.isInterleavedBufferAttribute?p=l[f]*a.data.stride+a.offset:p=l[f]*u;for(let g=0;g<u;g++)h[m++]=c[p++]}return new Ve(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new dn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kl=new _e,Ci=new ju,yr=new ai,Zl=new Z,Ar=new Z,br=new Z,wr=new Z,Zo=new Z,Rr=new Z,ql=new Z,Cr=new Z;class xt extends hn{constructor(t=new dn,e=new Ml){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(Zo.fromBufferAttribute(d,t),o?Rr.addScaledVector(Zo,u):Rr.addScaledVector(Zo.sub(e),u))}e.add(Rr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(yr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(yr,Zl)===null||Ci.origin.distanceToSquared(Zl)>(t.far-t.near)**2))&&(Kl.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,f=h.length;m<f;m++){const _=h[m],g=o[_.materialIndex],S=Math.max(_.start,p.start),x=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let M=S,b=x;M<b;M+=3){const y=a.getX(M),T=a.getX(M+1),w=a.getX(M+2);i=Pr(this,g,t,n,c,u,d,y,T,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{const m=Math.max(0,p.start),f=Math.min(a.count,p.start+p.count);for(let _=m,g=f;_<g;_+=3){const S=a.getX(_),x=a.getX(_+1),M=a.getX(_+2);i=Pr(this,o,t,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,f=h.length;m<f;m++){const _=h[m],g=o[_.materialIndex],S=Math.max(_.start,p.start),x=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=S,b=x;M<b;M+=3){const y=M,T=M+1,w=M+2;i=Pr(this,g,t,n,c,u,d,y,T,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{const m=Math.max(0,p.start),f=Math.min(l.count,p.start+p.count);for(let _=m,g=f;_<g;_+=3){const S=_,x=_+1,M=_+2;i=Pr(this,o,t,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}}function Ad(s,t,e,n,i,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Dn,a),l===null)return null;Cr.copy(a),Cr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:s}}function Pr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ar),s.getVertexPosition(l,br),s.getVertexPosition(c,wr);const u=Ad(s,t,e,n,Ar,br,wr,ql);if(u){const d=new Z;Pn.getBarycoord(ql,Ar,br,wr,d),i&&(u.uv=Pn.getInterpolatedAttribute(i,a,l,c,d,new re)),r&&(u.uv1=Pn.getInterpolatedAttribute(r,a,l,c,d,new re)),o&&(u.normal=Pn.getInterpolatedAttribute(o,a,l,c,d,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new Z,materialIndex:0};Pn.getNormal(Ar,br,wr,h.normal),u.face=h,u.barycoord=d}return u}class dr extends dn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function m(f,_,g,S,x,M,b,y,T,w,E){const v=M/T,P=b/w,O=M/2,L=b/2,B=y/2,I=T+1,D=w+1;let F=0,U=0;const X=new Z;for(let $=0;$<D;$++){const nt=$*P-L;for(let at=0;at<I;at++){const mt=at*v-O;X[f]=mt*S,X[_]=nt*x,X[g]=B,c.push(X.x,X.y,X.z),X[f]=0,X[_]=0,X[g]=y>0?1:-1,u.push(X.x,X.y,X.z),d.push(at/T),d.push(1-$/w),F+=1}}for(let $=0;$<w;$++)for(let nt=0;nt<T;nt++){const at=h+nt+I*$,mt=h+nt+I*($+1),H=h+(nt+1)+I*($+1),rt=h+(nt+1)+I*$;l.push(at,mt,rt),l.push(mt,H,rt),U+=6}a.addGroup(p,U,E),p+=U,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ds(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function tn(s){const t={};for(let e=0;e<s.length;e++){const n=Ds(s[e]);for(const i in n)t[i]=n[i]}return t}function bd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ih(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const lr={clone:Ds,merge:tn};var wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ne extends hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sh extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new Z,$l=new re,Jl=new re;class Tn extends sh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,$l,Jl),e.subVectors(Jl,$l)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,ds=1;class Cd extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Tn(hs,ds,t,e);i.layers=this.layers,this.add(i);const r=new Tn(hs,ds,t,e);r.layers=this.layers,this.add(r);const o=new Tn(hs,ds,t,e);o.layers=this.layers,this.add(o);const a=new Tn(hs,ds,t,e);a.layers=this.layers,this.add(a);const l=new Tn(hs,ds,t,e);l.layers=this.layers,this.add(l);const c=new Tn(hs,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=f,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class rh extends nn{constructor(t,e,n,i,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pd extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dr(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Qn});r.uniforms.tEquirect.value=e;const o=new xt(i,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Bn),new Cd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class oe extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Id={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const f of t.hand.values()){const _=e.getJointPose(f,n),g=this._getHandJoint(c,f);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class jl extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ld extends nn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=_n,u=_n,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class un extends Ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const fs=new _e,Ql=new _e,Ir=[],tc=new oi,Dd=new _e,Vs=new xt,Xs=new ai;class ec extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),tc.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(tc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Xs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fs),Ql.multiplyMatrices(n,fs),Vs.matrixWorld=Ql,Vs.raycast(t,Ir);for(let o=0,a=Ir.length;o<a;o++){const l=Ir[o];l.instanceId=r,l.object=this,e.push(l)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ld(new Float32Array(i*this.count),i,this.count,pl,kn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $o=new Z,Nd=new Z,Od=new ee;class Ui{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$o.subVectors(n,e).cross(Nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),i=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new ai,Lr=new Z;class oh{constructor(t=new Ui,e=new Ui,n=new Ui,i=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],d=i[6],h=i[7],p=i[8],m=i[9],f=i[10],_=i[11],g=i[12],S=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-r,h-c,_-p,M-g).normalize(),n[1].setComponents(l+r,h+c,_+p,M+g).normalize(),n[2].setComponents(l+o,h+u,_+m,M+S).normalize(),n[3].setComponents(l-o,h-u,_-m,M-S).normalize(),n[4].setComponents(l-a,h-d,_-f,M-x).normalize(),e===Jn)n[5].setComponents(l+a,h+d,_+f,M+x).normalize();else if(e===po)n[5].setComponents(a,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Lr.x=i.normal.x>0?t.max.x:t.min.x,Lr.y=i.normal.y>0?t.max.y:t.min.y,Lr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ud extends hr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nc=new _e,sl=new ju,Dr=new ai,Nr=new Z;class Fd extends hn{constructor(t=new dn,e=new Ud){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(i),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;nc.copy(i).invert(),sl.copy(t.ray).applyMatrix4(nc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=h,f=p;m<f;m++){const _=c.getX(m);Nr.fromBufferAttribute(d,_),ic(Nr,_,l,i,t,e,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=h,f=p;m<f;m++)Nr.fromBufferAttribute(d,m),ic(Nr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ic(s,t,e,n,i,r,o){const a=sl.distanceSqToPoint(s);if(a<e){const l=new Z;sl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ah extends nn{constructor(t,e,n,i,r,o,a,l,c,u=Ts){if(u!==Ts&&u!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ts&&(n=Vi),n===void 0&&u===Is&&(n=Ps),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class fr extends dn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,p=[],m=[],f=[],_=[];for(let g=0;g<u;g++){const S=g*h-o;for(let x=0;x<c;x++){const M=x*d-r;m.push(M,-S,0),f.push(0,0,1),_.push(x/a),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){const x=S+c*g,M=S+c*(g+1),b=S+1+c*(g+1),y=S+1+c*g;p.push(x,M,y),p.push(M,b,y)}this.setIndex(p),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bd extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kd extends hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hd extends hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vl extends sh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vo extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Gd extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class zd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=sc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function sc(){return performance.now()}function rc(s,t,e,n){const i=Wd(n);switch(e){case Wu:return s*t;case Xu:return s*t;case Yu:return s*t*2;case pl:return s*t/i.components*i.byteLength;case ml:return s*t/i.components*i.byteLength;case Ku:return s*t*2/i.components*i.byteLength;case gl:return s*t*2/i.components*i.byteLength;case Vu:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case _l:return s*t*4/i.components*i.byteLength;case io:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case La:case Na:return Math.max(s,16)*Math.max(t,8)/4;case Ia:case Da:return Math.max(s,8)*Math.max(t,8)/2;case Oa:case Ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ao:case ja:case Qa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zu:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case el:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wd(s){switch(s){case ri:case Hu:return{byteLength:1,components:1};case ar:case Gu:case ei:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Vi:case hl:case kn:return{byteLength:4,components:1};case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vd(s){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<d.length;p++){const m=d[h],f=d[p];f.start<=m.start+m.count+1?m.count=Math.max(m.count,f.start+f.count-m.start):(++h,d[h]=f)}d.length=h+1;for(let p=0,m=d.length;p<m;p++){const f=d[p];s.bufferSubData(c,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wf=`PhysicalMaterial material;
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
#endif`,Vf=`struct PhysicalMaterial {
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
}`,Xf=`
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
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
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,tp=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`uniform float scale;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,ap=`#define LAMBERT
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define MATCAP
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
}`,up=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,dp=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,pp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,_p=`#define TOON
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
}`,xp=`#define TOON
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
}`,Mp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,Ep=`uniform vec3 color;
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
}`,Tp=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Xd,alphahash_pars_fragment:Yd,alphamap_fragment:Kd,alphamap_pars_fragment:Zd,alphatest_fragment:qd,alphatest_pars_fragment:$d,aomap_fragment:Jd,aomap_pars_fragment:jd,batching_pars_vertex:Qd,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:uf,color_fragment:hf,color_pars_fragment:df,color_pars_vertex:ff,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:_f,displacementmap_pars_vertex:xf,displacementmap_vertex:Mf,emissivemap_fragment:vf,emissivemap_pars_fragment:Sf,colorspace_fragment:Ef,colorspace_pars_fragment:Tf,envmap_fragment:yf,envmap_common_pars_fragment:Af,envmap_pars_fragment:bf,envmap_pars_vertex:wf,envmap_physical_pars_fragment:Bf,envmap_vertex:Rf,fog_vertex:Cf,fog_pars_vertex:Pf,fog_fragment:If,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Nf,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Uf,lights_pars_begin:Ff,lights_toon_fragment:kf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Gf,lights_phong_pars_fragment:zf,lights_physical_fragment:Wf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Xf,lights_fragment_maps:Yf,lights_fragment_end:Kf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Jf,map_fragment:jf,map_pars_fragment:Qf,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:u0,normal_pars_fragment:h0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:x0,opaque_fragment:M0,packing:v0,premultiplied_alpha_fragment:S0,project_vertex:E0,dithering_fragment:T0,dithering_pars_fragment:y0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:P0,skinbase_vertex:I0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:N0,specularmap_fragment:O0,specularmap_pars_fragment:U0,tonemapping_fragment:F0,tonemapping_pars_fragment:B0,transmission_fragment:k0,transmission_pars_fragment:H0,uv_pars_fragment:G0,uv_pars_vertex:z0,uv_vertex:W0,worldpos_vertex:V0,background_vert:X0,background_frag:Y0,backgroundCube_vert:K0,backgroundCube_frag:Z0,cube_vert:q0,cube_frag:$0,depth_vert:J0,depth_frag:j0,distanceRGBA_vert:Q0,distanceRGBA_frag:tp,equirect_vert:ep,equirect_frag:np,linedashed_vert:ip,linedashed_frag:sp,meshbasic_vert:rp,meshbasic_frag:op,meshlambert_vert:ap,meshlambert_frag:lp,meshmatcap_vert:cp,meshmatcap_frag:up,meshnormal_vert:hp,meshnormal_frag:dp,meshphong_vert:fp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:_p,meshtoon_frag:xp,points_vert:Mp,points_frag:vp,shadow_vert:Sp,shadow_frag:Ep,sprite_vert:Tp,sprite_frag:yp},bt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Fn={basic:{uniforms:tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:tn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:tn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:tn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:tn([bt.points,bt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:tn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:tn([bt.common,bt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:tn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:tn([bt.sprite,bt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:tn([bt.common,bt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:tn([bt.lights,bt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Fn.physical={uniforms:tn([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Or={r:0,b:0,g:0},Ii=new Gn,Ap=new _e;function bp(s,t,e,n,i,r,o){const a=new Wt(0);let l=r===!0?0:1,c,u,d=null,h=0,p=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function f(x){let M=!1;const b=m(x);b===null?g(a,l):b&&b.isColor&&(g(b,1),M=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,M){const b=m(M);b&&(b.isCubeTexture||b.mapping===Mo)?(u===void 0&&(u=new xt(new dr(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Ds(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ii.copy(M.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ap.makeRotationFromEuler(Ii)),u.material.toneMapped=fe.getTransfer(b.colorSpace)!==xe,(d!==b||h!==b.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=b,h=b.version,p=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new xt(new fr(2,2),new Ne({name:"BackgroundMaterial",uniforms:Ds(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=fe.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,p=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,M){x.getRGB(Or,ih(s)),n.buffers.color.setClear(Or.r,Or.g,Or.b,M,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(a,l)},render:f,addToRenderList:_,dispose:S}}function wp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(v,P,O,L,B){let I=!1;const D=d(L,O,P);r!==D&&(r=D,c(r.object)),I=p(v,L,O,B),I&&m(v,L,O,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,M(v,P,O,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function u(v){return s.deleteVertexArray(v)}function d(v,P,O){const L=O.wireframe===!0;let B=n[v.id];B===void 0&&(B={},n[v.id]=B);let I=B[P.id];I===void 0&&(I={},B[P.id]=I);let D=I[L];return D===void 0&&(D=h(l()),I[L]=D),D}function h(v){const P=[],O=[],L=[];for(let B=0;B<e;B++)P[B]=0,O[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:L,object:v,attributes:{},index:null}}function p(v,P,O,L){const B=r.attributes,I=P.attributes;let D=0;const F=O.getAttributes();for(const U in F)if(F[U].location>=0){const $=B[U];let nt=I[U];if(nt===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),$===void 0||$.attribute!==nt||nt&&$.data!==nt.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function m(v,P,O,L){const B={},I=P.attributes;let D=0;const F=O.getAttributes();for(const U in F)if(F[U].location>=0){let $=I[U];$===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&($=v.instanceColor));const nt={};nt.attribute=$,$&&$.data&&(nt.data=$.data),B[U]=nt,D++}r.attributes=B,r.attributesNum=D,r.index=L}function f(){const v=r.newAttributes;for(let P=0,O=v.length;P<O;P++)v[P]=0}function _(v){g(v,0)}function g(v,P){const O=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;O[v]=1,L[v]===0&&(s.enableVertexAttribArray(v),L[v]=1),B[v]!==P&&(s.vertexAttribDivisor(v,P),B[v]=P)}function S(){const v=r.newAttributes,P=r.enabledAttributes;for(let O=0,L=P.length;O<L;O++)P[O]!==v[O]&&(s.disableVertexAttribArray(O),P[O]=0)}function x(v,P,O,L,B,I,D){D===!0?s.vertexAttribIPointer(v,P,O,B,I):s.vertexAttribPointer(v,P,O,L,B,I)}function M(v,P,O,L){f();const B=L.attributes,I=O.getAttributes(),D=P.defaultAttributeValues;for(const F in I){const U=I[F];if(U.location>=0){let X=B[F];if(X===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){const $=X.normalized,nt=X.itemSize,at=t.get(X);if(at===void 0)continue;const mt=at.buffer,H=at.type,rt=at.bytesPerElement,ht=H===s.INT||H===s.UNSIGNED_INT||X.gpuType===hl;if(X.isInterleavedBufferAttribute){const ut=X.data,vt=ut.stride,Ft=X.offset;if(ut.isInstancedInterleavedBuffer){for(let Rt=0;Rt<U.locationSize;Rt++)g(U.location+Rt,ut.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Rt=0;Rt<U.locationSize;Rt++)_(U.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Rt=0;Rt<U.locationSize;Rt++)x(U.location+Rt,nt/U.locationSize,H,$,vt*rt,(Ft+nt/U.locationSize*Rt)*rt,ht)}else{if(X.isInstancedBufferAttribute){for(let ut=0;ut<U.locationSize;ut++)g(U.location+ut,X.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<U.locationSize;ut++)_(U.location+ut);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let ut=0;ut<U.locationSize;ut++)x(U.location+ut,nt/U.locationSize,H,$,nt*rt,nt/U.locationSize*ut*rt,ht)}}else if(D!==void 0){const $=D[F];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(U.location,$);break;case 3:s.vertexAttrib3fv(U.location,$);break;case 4:s.vertexAttrib4fv(U.location,$);break;default:s.vertexAttrib1fv(U.location,$)}}}}S()}function b(){w();for(const v in n){const P=n[v];for(const O in P){const L=P[O];for(const B in L)u(L[B].object),delete L[B];delete P[O]}delete n[v]}}function y(v){if(n[v.id]===void 0)return;const P=n[v.id];for(const O in P){const L=P[O];for(const B in L)u(L[B].object),delete L[B];delete P[O]}delete n[v.id]}function T(v){for(const P in n){const O=n[P];if(O[v.id]===void 0)continue;const L=O[v.id];for(const B in L)u(L[B].object),delete L[B];delete O[v.id]}}function w(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:f,enableAttribute:_,disableUnusedAttributes:S}}function Rp(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(s.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];e.update(p,n,1)}function l(c,u,d,h){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],u[m],h[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let m=0;for(let f=0;f<d;f++)m+=u[f]*h[f];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==In&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const w=T===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ri&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==kn&&!w)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:f,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:b,maxSamples:y}}function Pp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ui,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||i;return i=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){const m=d.clippingPlanes,f=d.clipIntersection,_=d.clipShadows,g=s.get(d);if(!i||m===null||m.length===0||r&&!_)r?u(null):c();else{const S=r?0:n,x=S*4;let M=g.clippingState||null;l.value=M,M=u(m,h,x,p);for(let b=0;b!==x;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,m){const f=d!==null?d.length:0;let _=null;if(f!==0){if(_=l.value,m!==!0||_===null){const g=p+f*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(_===null||_.length<g)&&(_=new Float32Array(g));for(let x=0,M=p;x!==f;++x,M+=4)o.copy(d[x]).applyMatrix4(S,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,_}}function Ip(s){let t=new WeakMap;function e(o,a){return a===wa?o.mapping=Rs:a===Ra&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===wa||a===Ra)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Pd(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ss=4,oc=[.125,.215,.35,.446,.526,.582],ki=20,Jo=new vl,ac=new Wt;let jo=null,Qo=0,ta=0,ea=!1;const Fi=(1+Math.sqrt(5))/2,ps=1/Fi,lc=[new Z(-Fi,ps,0),new Z(Fi,ps,0),new Z(-ps,0,Fi),new Z(ps,0,Fi),new Z(0,Fi,-ps),new Z(0,Fi,ps),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Lp=new Z;class cc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Lp}=r;jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Qo,ta),this._renderer.xr.enabled=ea,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:ei,format:In,colorSpace:Ls,depthBuffer:!1},i=uc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dp(r)),this._blurMaterial=Np(r,t,e)}return i}_compileMaterial(t){const e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,n,i,r){const l=new Tn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(ac),d.toneMapping=ti,d.autoClear=!1;const m=new Ml({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),f=new xt(new dr,m);let _=!1;const g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,_=!0):(m.color.copy(ac),_=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));const M=this._cubeSize;Ur(i,x*M,S>2?M:0,M,M),d.setRenderTarget(i),_&&d.render(f,l),d.render(t,l)}f.geometry.dispose(),f.material.dispose(),d.toneMapping=p,d.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Rs||t.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Jo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lc[(i-r-1)%lc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new xt(this._lodPlanes[i],c),h=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),f=r/m,_=isFinite(r)?1+Math.floor(u*f):ki;_>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ki}`);const g=[];let S=0;for(let T=0;T<ki;++T){const w=T/f,E=Math.exp(-w*w/2);g.push(E),T===0?S+=E:T<_&&(S+=2*E)}for(let T=0;T<g.length;T++)g[T]=g[T]/S;h.envMap.value=t.texture,h.samples.value=_,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=m,h.mipInt.value=x-n;const M=this._sizeLods[i],b=3*M*(i>x-Ss?i-x+Ss:0),y=4*(this._cubeSize-M);Ur(e,b,y,3*M,2*M),l.setRenderTarget(e),l.render(d,Jo)}}function Dp(s){const t=[],e=[],n=[];let i=s;const r=s-Ss+1+oc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ss?l=oc[o-s+Ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,m=6,f=3,_=2,g=1,S=new Float32Array(f*m*p),x=new Float32Array(_*m*p),M=new Float32Array(g*m*p);for(let y=0;y<p;y++){const T=y%3*2/3-1,w=y>2?0:-1,E=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];S.set(E,f*m*y),x.set(h,_*m*y);const v=[y,y,y,y,y,y];M.set(v,g*m*y)}const b=new dn;b.setAttribute("position",new Ve(S,f)),b.setAttribute("uv",new Ve(x,_)),b.setAttribute("faceIndex",new Ve(M,g)),t.push(b),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uc(s,t,e){const n=new Ln(s,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Np(s,t,e){const n=new Float32Array(ki),i=new Z(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function hc(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function dc(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function Op(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===wa||l===Ra,u=l===Rs||l===Cs;if(c||u){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new cc(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(e===null&&(e=new cc(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Up(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Oi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fp(s,t,e,n){const i={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete i[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)t.update(h[p],s.ARRAY_BUFFER)}function c(d){const h=[],p=d.index,m=d.attributes.position;let f=0;if(p!==null){const S=p.array;f=p.version;for(let x=0,M=S.length;x<M;x+=3){const b=S[x+0],y=S[x+1],T=S[x+2];h.push(b,y,y,T,T,b)}}else if(m!==void 0){const S=m.array;f=m.version;for(let x=0,M=S.length/3-1;x<M;x+=3){const b=x+0,y=x+1,T=x+2;h.push(b,y,y,T,T,b)}}else return;const _=new($u(h)?nh:eh)(h,1);_.version=f;const g=r.get(d);g&&t.remove(g),r.set(d,_)}function u(d){const h=r.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Bp(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){s.drawElements(n,p,r,h*o),e.update(p,n,1)}function c(h,p,m){m!==0&&(s.drawElementsInstanced(n,p,r,h*o,m),e.update(p,n,m))}function u(h,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,m);let _=0;for(let g=0;g<m;g++)_+=p[g];e.update(_,n,1)}function d(h,p,m,f){if(m===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<h.length;g++)c(h[g]/o,p[g],f[g]);else{_.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,f,0,m);let g=0;for(let S=0;S<m;S++)g+=p[S]*f[S];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function kp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Hp(s,t,e){const n=new WeakMap,i=new De;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let v=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var p=v;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),f===!0&&(M=2),_===!0&&(M=3);let b=a.attributes.position.count*M,y=1;b>t.maxTextureSize&&(y=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const T=new Float32Array(b*y*4*d),w=new Ju(T,b,y,d);w.type=kn,w.needsUpdate=!0;const E=M*4;for(let P=0;P<d;P++){const O=g[P],L=S[P],B=x[P],I=b*y*4*P;for(let D=0;D<O.count;D++){const F=D*E;m===!0&&(i.fromBufferAttribute(O,D),T[I+F+0]=i.x,T[I+F+1]=i.y,T[I+F+2]=i.z,T[I+F+3]=0),f===!0&&(i.fromBufferAttribute(L,D),T[I+F+4]=i.x,T[I+F+5]=i.y,T[I+F+6]=i.z,T[I+F+7]=0),_===!0&&(i.fromBufferAttribute(B,D),T[I+F+8]=i.x,T[I+F+9]=i.y,T[I+F+10]=i.z,T[I+F+11]=B.itemSize===4?i.w:1)}}h={count:d,texture:w,size:new re(b,y)},n.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const f=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Gp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const ch=new nn,fc=new ah(1,1),uh=new Ju,hh=new pd,dh=new rh,pc=[],mc=[],gc=new Float32Array(16),_c=new Float32Array(9),xc=new Float32Array(4);function Us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=pc[i];if(r===void 0&&(r=new Float32Array(i),pc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function So(s,t){let e=mc[t];e===void 0&&(e=new Int32Array(t),mc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function zp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function Yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;xc.set(n),s.uniformMatrix2fv(this.addr,!1,xc),Ge(e,n)}}function Kp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;_c.set(n),s.uniformMatrix3fv(this.addr,!1,_c),Ge(e,n)}}function Zp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;gc.set(n),s.uniformMatrix4fv(this.addr,!1,gc),Ge(e,n)}}function qp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function Jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function Qp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(fc.compareFunction=qu,r=fc):r=ch,e.setTexture2D(t||r,i)}function sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hh,i)}function rm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||dh,i)}function om(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||uh,i)}function am(s){switch(s){case 5126:return zp;case 35664:return Wp;case 35665:return Vp;case 35666:return Xp;case 35674:return Yp;case 35675:return Kp;case 35676:return Zp;case 5124:case 35670:return qp;case 35667:case 35671:return $p;case 35668:case 35672:return Jp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}function lm(s,t){s.uniform1fv(this.addr,t)}function cm(s,t){const e=Us(t,this.size,2);s.uniform2fv(this.addr,e)}function um(s,t){const e=Us(t,this.size,3);s.uniform3fv(this.addr,e)}function hm(s,t){const e=Us(t,this.size,4);s.uniform4fv(this.addr,e)}function dm(s,t){const e=Us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fm(s,t){const e=Us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function pm(s,t){const e=Us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function mm(s,t){s.uniform1iv(this.addr,t)}function gm(s,t){s.uniform2iv(this.addr,t)}function _m(s,t){s.uniform3iv(this.addr,t)}function xm(s,t){s.uniform4iv(this.addr,t)}function Mm(s,t){s.uniform1uiv(this.addr,t)}function vm(s,t){s.uniform2uiv(this.addr,t)}function Sm(s,t){s.uniform3uiv(this.addr,t)}function Em(s,t){s.uniform4uiv(this.addr,t)}function Tm(s,t,e){const n=this.cache,i=t.length,r=So(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ch,r[o])}function ym(s,t,e){const n=this.cache,i=t.length,r=So(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||hh,r[o])}function Am(s,t,e){const n=this.cache,i=t.length,r=So(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||dh,r[o])}function bm(s,t,e){const n=this.cache,i=t.length,r=So(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||uh,r[o])}function wm(s){switch(s){case 5126:return lm;case 35664:return cm;case 35665:return um;case 35666:return hm;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return Mm;case 36294:return vm;case 36295:return Sm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return bm}}class Rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wm(e.type)}}class Pm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Mc(s,t){s.seq.push(t),s.map[t.id]=t}function Im(s,t,e){const n=s.name,i=n.length;for(na.lastIndex=0;;){const r=na.exec(n),o=na.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Mc(e,c===void 0?new Rm(a,s,t):new Cm(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Pm(a),Mc(e,d)),e=d}}}class lo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Im(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function vc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Lm=37297;let Dm=0;function Nm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Sc=new ee;function Om(s){fe._getMatrix(Sc,fe.workingColorSpace,s);const t=`mat3( ${Sc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case fo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ec(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Nm(s.getShaderSource(t),o)}else return i}function Um(s,t){const e=Om(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(s,t){let e;switch(t){case Lu:e="Linear";break;case Du:e="Reinhard";break;case Nu:e="Cineon";break;case Ou:e="ACESFilmic";break;case Fu:e="AgX";break;case Bu:e="Neutral";break;case Uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fr=new Z;function Bm(){fe.getLuminanceCoefficients(Fr);const s=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Hm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function nr(s){return s!==""}function Tc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(s){return s.replace(zm,Vm)}const Wm=new Map;function Vm(s,t){let e=ie[t];if(e===void 0){const n=Wm.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}const Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ac(s){return s.replace(Xm,Ym)}function Ym(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Km(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function $m(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Iu:t="ENVMAP_BLENDING_MULTIPLY";break;case Vh:t="ENVMAP_BLENDING_MIX";break;case Xh:t="ENVMAP_BLENDING_ADD";break}return t}function Jm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Km(e),c=Zm(e),u=qm(e),d=$m(e),h=Jm(e),p=km(e),m=Hm(r),f=i.createProgram();let _,g,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),g.length>0&&(g+=`
`)):(_=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),g=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?ie.tonemapping_pars_fragment:"",e.toneMapping!==ti?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Um("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=rl(o),o=Tc(o,e),o=yc(o,e),a=rl(a),a=Tc(a,e),a=yc(a,e),o=Ac(o),a=Ac(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===yi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=S+_+o,M=S+g+a,b=vc(i,i.VERTEX_SHADER,x),y=vc(i,i.FRAGMENT_SHADER,M);i.attachShader(f,b),i.attachShader(f,y),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function T(P){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(f).trim(),L=i.getShaderInfoLog(b).trim(),B=i.getShaderInfoLog(y).trim();let I=!0,D=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,b,y);else{const F=Ec(i,b,"vertex"),U=Ec(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+F+`
`+U)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(L===""||B==="")&&(D=!1);D&&(P.diagnostics={runnable:I,programLog:O,vertexShader:{log:L,prefix:_},fragmentShader:{log:B,prefix:g}})}i.deleteShader(b),i.deleteShader(y),w=new lo(i,f),E=Gm(i,f)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(f,Lm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=y,this}let Qm=0;class tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new eg(t),e.set(t,n)),n}}class eg{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}}function ng(s,t,e,n,i,r,o){const a=new Qu,l=new tg,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(E){return c.add(E),E===0?"uv":`uv${E}`}function _(E,v,P,O,L){const B=O.fog,I=L.geometry,D=E.isMeshStandardMaterial?O.environment:null,F=(E.isMeshStandardMaterial?e:t).get(E.envMap||D),U=F&&F.mapping===Mo?F.image.height:null,X=m[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=$!==void 0?$.length:0;let at=0;I.morphAttributes.position!==void 0&&(at=1),I.morphAttributes.normal!==void 0&&(at=2),I.morphAttributes.color!==void 0&&(at=3);let mt,H,rt,ht;if(X){const le=Fn[X];mt=le.vertexShader,H=le.fragmentShader}else mt=E.vertexShader,H=E.fragmentShader,l.update(E),rt=l.getVertexShaderID(E),ht=l.getFragmentShaderID(E);const ut=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,Rt=L.isBatchedMesh===!0,Ot=!!E.map,ct=!!E.matcap,Mt=!!F,N=!!E.aoMap,Dt=!!E.lightMap,Lt=!!E.bumpMap,Ut=!!E.normalMap,j=!!E.displacementMap,gt=!!E.emissiveMap,tt=!!E.metalnessMap,C=!!E.roughnessMap,A=E.anisotropy>0,k=E.clearcoat>0,Y=E.dispersion>0,q=E.iridescence>0,K=E.sheen>0,Et=E.transmission>0,pt=A&&!!E.anisotropyMap,lt=k&&!!E.clearcoatMap,zt=k&&!!E.clearcoatNormalMap,dt=k&&!!E.clearcoatRoughnessMap,It=q&&!!E.iridescenceMap,Vt=q&&!!E.iridescenceThicknessMap,Xt=K&&!!E.sheenColorMap,Ct=K&&!!E.sheenRoughnessMap,ne=!!E.specularMap,Zt=!!E.specularColorMap,he=!!E.specularIntensityMap,G=Et&&!!E.transmissionMap,yt=Et&&!!E.thicknessMap,it=!!E.gradientMap,ot=!!E.alphaMap,wt=E.alphaTest>0,Tt=!!E.alphaHash,$t=!!E.extensions;let de=ti;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(de=s.toneMapping);const Te={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:mt,fragmentShader:H,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:ht,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Rt,batchingColor:Rt&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ls,alphaToCoverage:!!E.alphaToCoverage,map:Ot,matcap:ct,envMap:Mt,envMapMode:Mt&&F.mapping,envMapCubeUVHeight:U,aoMap:N,lightMap:Dt,bumpMap:Lt,normalMap:Ut,displacementMap:h&&j,emissiveMap:gt,normalMapObjectSpace:Ut&&E.normalMapType===$h,normalMapTangentSpace:Ut&&E.normalMapType===qh,metalnessMap:tt,roughnessMap:C,anisotropy:A,anisotropyMap:pt,clearcoat:k,clearcoatMap:lt,clearcoatNormalMap:zt,clearcoatRoughnessMap:dt,dispersion:Y,iridescence:q,iridescenceMap:It,iridescenceThicknessMap:Vt,sheen:K,sheenColorMap:Xt,sheenRoughnessMap:Ct,specularMap:ne,specularColorMap:Zt,specularIntensityMap:he,transmission:Et,transmissionMap:G,thicknessMap:yt,gradientMap:it,opaque:E.transparent===!1&&E.blending===Es&&E.alphaToCoverage===!1,alphaMap:ot,alphaTest:wt,alphaHash:Tt,combine:E.combine,mapUv:Ot&&f(E.map.channel),aoMapUv:N&&f(E.aoMap.channel),lightMapUv:Dt&&f(E.lightMap.channel),bumpMapUv:Lt&&f(E.bumpMap.channel),normalMapUv:Ut&&f(E.normalMap.channel),displacementMapUv:j&&f(E.displacementMap.channel),emissiveMapUv:gt&&f(E.emissiveMap.channel),metalnessMapUv:tt&&f(E.metalnessMap.channel),roughnessMapUv:C&&f(E.roughnessMap.channel),anisotropyMapUv:pt&&f(E.anisotropyMap.channel),clearcoatMapUv:lt&&f(E.clearcoatMap.channel),clearcoatNormalMapUv:zt&&f(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&f(E.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&f(E.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&f(E.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&f(E.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&f(E.sheenRoughnessMap.channel),specularMapUv:ne&&f(E.specularMap.channel),specularColorMapUv:Zt&&f(E.specularColorMap.channel),specularIntensityMapUv:he&&f(E.specularIntensityMap.channel),transmissionMapUv:G&&f(E.transmissionMap.channel),thicknessMapUv:yt&&f(E.thicknessMap.channel),alphaMapUv:ot&&f(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ut||A),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ot||ot),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:at,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Ot&&E.map.isVideoTexture===!0&&fe.getTransfer(E.map.colorSpace)===xe,decodeVideoTextureEmissive:gt&&E.emissiveMap.isVideoTexture===!0&&fe.getTransfer(E.emissiveMap.colorSpace)===xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===gn,flipSided:E.side===en,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:$t&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&E.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function g(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)v.push(P),v.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(S(v,E),x(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function S(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function x(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const v=m[E.type];let P;if(v){const O=Fn[v];P=lr.clone(O.uniforms)}else P=E.uniforms;return P}function b(E,v){let P;for(let O=0,L=u.length;O<L;O++){const B=u[O];if(B.cacheKey===v){P=B,++P.usedTimes;break}}return P===void 0&&(P=new jm(s,v,E,r),u.push(P)),P}function y(E){if(--E.usedTimes===0){const v=u.indexOf(E);u[v]=u[u.length-1],u.pop(),E.destroy()}}function T(E){l.remove(E)}function w(){l.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:M,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:u,dispose:w}}function ig(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function sg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function wc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,h,p,m,f,_){let g=s[t];return g===void 0?(g={id:d.id,object:d,geometry:h,material:p,groupOrder:m,renderOrder:d.renderOrder,z:f,group:_},s[t]=g):(g.id=d.id,g.object=d,g.geometry=h,g.material=p,g.groupOrder=m,g.renderOrder=d.renderOrder,g.z=f,g.group=_),t++,g}function a(d,h,p,m,f,_){const g=o(d,h,p,m,f,_);p.transmission>0?n.push(g):p.transparent===!0?i.push(g):e.push(g)}function l(d,h,p,m,f,_){const g=o(d,h,p,m,f,_);p.transmission>0?n.unshift(g):p.transparent===!0?i.unshift(g):e.unshift(g)}function c(d,h){e.length>1&&e.sort(d||sg),n.length>1&&n.sort(h||wc),i.length>1&&i.sort(h||wc)}function u(){for(let d=t,h=s.length;d<h;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function rg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Rc,s.set(n,[o])):i>=r.length?(o=new Rc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function og(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Wt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[t.id]=e,e}}}function ag(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let lg=0;function cg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ug(s){const t=new og,e=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const i=new Z,r=new _e,o=new _e;function a(c){let u=0,d=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,m=0,f=0,_=0,g=0,S=0,x=0,M=0,b=0,y=0,T=0;c.sort(cg);for(let E=0,v=c.length;E<v;E++){const P=c[E],O=P.color,L=P.intensity,B=P.distance,I=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*L,d+=O.g*L,h+=O.b*L;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],L);T++}else if(P.isDirectionalLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,U=e.get(P);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=P.shadow.matrix,S++}n.directional[p]=D,p++}else if(P.isSpotLight){const D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(O).multiplyScalar(L),D.distance=B,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[f]=D;const F=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,F.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[f]=F.matrix,P.castShadow){const U=e.get(P);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.spotShadow[f]=U,n.spotShadowMap[f]=I,M++}f++}else if(P.isRectAreaLight){const D=t.get(P);D.color.copy(O).multiplyScalar(L),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=D,_++}else if(P.isPointLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){const F=P.shadow,U=e.get(P);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,U.shadowCameraNear=F.camera.near,U.shadowCameraFar=F.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=D,m++}else if(P.isHemisphereLight){const D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(L),D.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[g]=D,g++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const w=n.hash;(w.directionalLength!==p||w.pointLength!==m||w.spotLength!==f||w.rectAreaLength!==_||w.hemiLength!==g||w.numDirectionalShadows!==S||w.numPointShadows!==x||w.numSpotShadows!==M||w.numSpotMaps!==b||w.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=f,n.rectArea.length=_,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+b-y,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=T,w.directionalLength=p,w.pointLength=m,w.spotLength=f,w.rectAreaLength=_,w.hemiLength=g,w.numDirectionalShadows=S,w.numPointShadows=x,w.numSpotShadows=M,w.numSpotMaps=b,w.numLightProbes=T,n.version=lg++)}function l(c,u){let d=0,h=0,p=0,m=0,f=0;const _=u.matrixWorldInverse;for(let g=0,S=c.length;g<S;g++){const x=c[g];if(x.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),d++}else if(x.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),p++}else if(x.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(_),o.identity(),r.copy(x.matrixWorld),r.premultiply(_),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const M=n.point[h];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(_),h++}else if(x.isHemisphereLight){const M=n.hemi[f];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(_),f++}}}return{setup:a,setupView:l,state:n}}function Cc(s){const t=new ug(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Cc(s),t.set(i,[a])):r>=o.length?(a=new Cc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function pg(s,t,e){let n=new oh;const i=new re,r=new re,o=new De,a=new kd({depthPacking:Zh}),l=new Hd,c={},u=e.maxTextureSize,d={[Dn]:en,[en]:Dn,[gn]:gn},h=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new dn;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const f=new xt(m,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let g=this.type;this.render=function(y,T,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||y.length===0)return;const E=s.getRenderTarget(),v=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Qn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const L=g!==qn&&this.type===qn,B=g===qn&&this.type!==qn;for(let I=0,D=y.length;I<D;I++){const F=y[I],U=F.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const X=U.getFrameExtents();if(i.multiply(X),r.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,U.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,U.mapSize.y=r.y)),U.map===null||L===!0||B===!0){const nt=this.type!==qn?{minFilter:_n,magFilter:_n}:{};U.map!==null&&U.map.dispose(),U.map=new Ln(i.x,i.y,nt),U.map.texture.name=F.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const $=U.getViewportCount();for(let nt=0;nt<$;nt++){const at=U.getViewport(nt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),O.viewport(o),U.updateMatrices(F,nt),n=U.getFrustum(),M(T,w,U.camera,F,this.type)}U.isPointLightShadow!==!0&&this.type===qn&&S(U,w),U.needsUpdate=!1}g=this.type,_.needsUpdate=!1,s.setRenderTarget(E,v,P)};function S(y,T){const w=t.update(f);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Ln(i.x,i.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(T,null,w,h,f,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(T,null,w,p,f,null)}function x(y,T,w,E){let v=null;const P=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)v=P;else if(v=w.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=v.uuid,L=T.uuid;let B=c[O];B===void 0&&(B={},c[O]=B);let I=B[L];I===void 0&&(I=v.clone(),B[L]=I,T.addEventListener("dispose",b)),v=I}if(v.visible=T.visible,v.wireframe=T.wireframe,E===qn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const O=s.properties.get(v);O.light=w}return v}function M(y,T,w,E,v){if(y.visible===!1)return;if(y.layers.test(T.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&v===qn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);const L=t.update(y),B=y.material;if(Array.isArray(B)){const I=L.groups;for(let D=0,F=I.length;D<F;D++){const U=I[D],X=B[U.materialIndex];if(X&&X.visible){const $=x(y,X,E,v);y.onBeforeShadow(s,y,T,w,L,$,U),s.renderBufferDirect(w,null,L,$,y,U),y.onAfterShadow(s,y,T,w,L,$,U)}}}else if(B.visible){const I=x(y,B,E,v);y.onBeforeShadow(s,y,T,w,L,I,null),s.renderBufferDirect(w,null,L,I,y,null),y.onAfterShadow(s,y,T,w,L,I,null)}}const O=y.children;for(let L=0,B=O.length;L<B;L++)M(O[L],T,w,E,v)}function b(y){y.target.removeEventListener("dispose",b);for(const w in c){const E=c[w],v=y.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const mg={[va]:Sa,[Ea]:Aa,[Ta]:ba,[ws]:ya,[Sa]:va,[Aa]:Ea,[ba]:Ta,[ya]:ws};function gg(s,t){function e(){let G=!1;const yt=new De;let it=null;const ot=new De(0,0,0,0);return{setMask:function(wt){it!==wt&&!G&&(s.colorMask(wt,wt,wt,wt),it=wt)},setLocked:function(wt){G=wt},setClear:function(wt,Tt,$t,de,Te){Te===!0&&(wt*=de,Tt*=de,$t*=de),yt.set(wt,Tt,$t,de),ot.equals(yt)===!1&&(s.clearColor(wt,Tt,$t,de),ot.copy(yt))},reset:function(){G=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let G=!1,yt=!1,it=null,ot=null,wt=null;return{setReversed:function(Tt){if(yt!==Tt){const $t=t.get("EXT_clip_control");yt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const de=wt;wt=null,this.setClear(de)}yt=Tt},getReversed:function(){return yt},setTest:function(Tt){Tt?ut(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(Tt){it!==Tt&&!G&&(s.depthMask(Tt),it=Tt)},setFunc:function(Tt){if(yt&&(Tt=mg[Tt]),ot!==Tt){switch(Tt){case va:s.depthFunc(s.NEVER);break;case Sa:s.depthFunc(s.ALWAYS);break;case Ea:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case Ta:s.depthFunc(s.EQUAL);break;case ya:s.depthFunc(s.GEQUAL);break;case Aa:s.depthFunc(s.GREATER);break;case ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=Tt}},setLocked:function(Tt){G=Tt},setClear:function(Tt){wt!==Tt&&(yt&&(Tt=1-Tt),s.clearDepth(Tt),wt=Tt)},reset:function(){G=!1,it=null,ot=null,wt=null,yt=!1}}}function i(){let G=!1,yt=null,it=null,ot=null,wt=null,Tt=null,$t=null,de=null,Te=null;return{setTest:function(le){G||(le?ut(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(le){yt!==le&&!G&&(s.stencilMask(le),yt=le)},setFunc:function(le,Oe,Xe){(it!==le||ot!==Oe||wt!==Xe)&&(s.stencilFunc(le,Oe,Xe),it=le,ot=Oe,wt=Xe)},setOp:function(le,Oe,Xe){(Tt!==le||$t!==Oe||de!==Xe)&&(s.stencilOp(le,Oe,Xe),Tt=le,$t=Oe,de=Xe)},setLocked:function(le){G=le},setClear:function(le){Te!==le&&(s.clearStencil(le),Te=le)},reset:function(){G=!1,yt=null,it=null,ot=null,wt=null,Tt=null,$t=null,de=null,Te=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,p=[],m=null,f=!1,_=null,g=null,S=null,x=null,M=null,b=null,y=null,T=new Wt(0,0,0),w=0,E=!1,v=null,P=null,O=null,L=null,B=null;const I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,F=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=F>=2);let X=null,$={};const nt=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),mt=new De().fromArray(nt),H=new De().fromArray(at);function rt(G,yt,it,ot){const wt=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(G,Tt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<it;$t++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(yt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return Tt}const ht={};ht[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(ws),Lt(!1),Ut(Pl),ut(s.CULL_FACE),N(Qn);function ut(G){u[G]!==!0&&(s.enable(G),u[G]=!0)}function vt(G){u[G]!==!1&&(s.disable(G),u[G]=!1)}function Ft(G,yt){return d[G]!==yt?(s.bindFramebuffer(G,yt),d[G]=yt,G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=yt),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Rt(G,yt){let it=p,ot=!1;if(G){it=h.get(yt),it===void 0&&(it=[],h.set(yt,it));const wt=G.textures;if(it.length!==wt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,$t=wt.length;Tt<$t;Tt++)it[Tt]=s.COLOR_ATTACHMENT0+Tt;it.length=wt.length,ot=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,ot=!0);ot&&s.drawBuffers(it)}function Ot(G){return m!==G?(s.useProgram(G),m=G,!0):!1}const ct={[Bi]:s.FUNC_ADD,[Ch]:s.FUNC_SUBTRACT,[Ph]:s.FUNC_REVERSE_SUBTRACT};ct[Ih]=s.MIN,ct[_a]=s.MAX;const Mt={[Lh]:s.ZERO,[er]:s.ONE,[Dh]:s.SRC_COLOR,[xa]:s.SRC_ALPHA,[kh]:s.SRC_ALPHA_SATURATE,[Fh]:s.DST_COLOR,[Oh]:s.DST_ALPHA,[Nh]:s.ONE_MINUS_SRC_COLOR,[Ma]:s.ONE_MINUS_SRC_ALPHA,[Bh]:s.ONE_MINUS_DST_COLOR,[Uh]:s.ONE_MINUS_DST_ALPHA,[Hh]:s.CONSTANT_COLOR,[Gh]:s.ONE_MINUS_CONSTANT_COLOR,[zh]:s.CONSTANT_ALPHA,[Wh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(G,yt,it,ot,wt,Tt,$t,de,Te,le){if(G===Qn){f===!0&&(vt(s.BLEND),f=!1);return}if(f===!1&&(ut(s.BLEND),f=!0),G!==Pu){if(G!==_||le!==E){if((g!==Bi||M!==Bi)&&(s.blendEquation(s.FUNC_ADD),g=Bi,M=Bi),le)switch(G){case Es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFunc(s.ONE,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ho:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,x=null,b=null,y=null,T.set(0,0,0),w=0,_=G,E=le}return}wt=wt||yt,Tt=Tt||it,$t=$t||ot,(yt!==g||wt!==M)&&(s.blendEquationSeparate(ct[yt],ct[wt]),g=yt,M=wt),(it!==S||ot!==x||Tt!==b||$t!==y)&&(s.blendFuncSeparate(Mt[it],Mt[ot],Mt[Tt],Mt[$t]),S=it,x=ot,b=Tt,y=$t),(de.equals(T)===!1||Te!==w)&&(s.blendColor(de.r,de.g,de.b,Te),T.copy(de),w=Te),_=G,E=!1}function Dt(G,yt){G.side===gn?vt(s.CULL_FACE):ut(s.CULL_FACE);let it=G.side===en;yt&&(it=!it),Lt(it),G.blending===Es&&G.transparent===!1?N(Qn):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const ot=G.stencilWrite;a.setTest(ot),ot&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(G){v!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),v=G)}function Ut(G){G!==bh?(ut(s.CULL_FACE),G!==P&&(G===Pl?s.cullFace(s.BACK):G===wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),P=G}function j(G){G!==O&&(D&&s.lineWidth(G),O=G)}function gt(G,yt,it){G?(ut(s.POLYGON_OFFSET_FILL),(L!==yt||B!==it)&&(s.polygonOffset(yt,it),L=yt,B=it)):vt(s.POLYGON_OFFSET_FILL)}function tt(G){G?ut(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function C(G){G===void 0&&(G=s.TEXTURE0+I-1),X!==G&&(s.activeTexture(G),X=G)}function A(G,yt,it){it===void 0&&(X===null?it=s.TEXTURE0+I-1:it=X);let ot=$[it];ot===void 0&&(ot={type:void 0,texture:void 0},$[it]=ot),(ot.type!==G||ot.texture!==yt)&&(X!==it&&(s.activeTexture(it),X=it),s.bindTexture(G,yt||ht[G]),ot.type=G,ot.texture=yt)}function k(){const G=$[X];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Y(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(G){mt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),mt.copy(G))}function Ct(G){H.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),H.copy(G))}function ne(G,yt){let it=c.get(yt);it===void 0&&(it=new WeakMap,c.set(yt,it));let ot=it.get(G);ot===void 0&&(ot=s.getUniformBlockIndex(yt,G.name),it.set(G,ot))}function Zt(G,yt){const ot=c.get(yt).get(G);l.get(yt)!==ot&&(s.uniformBlockBinding(yt,ot,G.__bindingPointIndex),l.set(yt,ot))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},X=null,$={},d={},h=new WeakMap,p=[],m=null,f=!1,_=null,g=null,S=null,x=null,M=null,b=null,y=null,T=new Wt(0,0,0),w=0,E=!1,v=null,P=null,O=null,L=null,B=null,mt.set(0,0,s.canvas.width,s.canvas.height),H.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:vt,bindFramebuffer:Ft,drawBuffers:Rt,useProgram:Ot,setBlending:N,setMaterial:Dt,setFlipSided:Lt,setCullFace:Ut,setLineWidth:j,setPolygonOffset:gt,setScissorTest:tt,activeTexture:C,bindTexture:A,unbindTexture:k,compressedTexImage2D:Y,compressedTexImage3D:q,texImage2D:It,texImage3D:Vt,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:zt,texStorage3D:dt,texSubImage2D:K,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:lt,scissor:Xt,viewport:Ct,reset:he}}function _g(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,A){return p?new OffscreenCanvas(C,A):mo("canvas")}function f(C,A,k){let Y=1;const q=tt(C);if((q.width>k||q.height>k)&&(Y=k/Math.max(q.width,q.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(Y*q.width),Et=Math.floor(Y*q.height);d===void 0&&(d=m(K,Et));const pt=A?m(K,Et):d;return pt.width=K,pt.height=Et,pt.getContext("2d").drawImage(C,0,0,K,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+K+"x"+Et+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function _(C){return C.generateMipmaps}function g(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,A,k,Y,q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=A;if(A===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8)),A===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),A===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8)),A===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),A===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),A===s.RGBA){const Et=q?fo:fe.getTransfer(Y);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=Et===xe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(C,A){let k;return C?A===null||A===Vi||A===Ps?k=s.DEPTH24_STENCIL8:A===kn?k=s.DEPTH32F_STENCIL8:A===ar&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===Ps?k=s.DEPTH_COMPONENT24:A===kn?k=s.DEPTH_COMPONENT32F:A===ar&&(k=s.DEPTH_COMPONENT16),k}function b(C,A){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==Bn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function y(C){const A=C.target;A.removeEventListener("dispose",y),w(A),A.isVideoTexture&&u.delete(A)}function T(C){const A=C.target;A.removeEventListener("dispose",T),v(A)}function w(C){const A=n.get(C);if(A.__webglInit===void 0)return;const k=C.source,Y=h.get(k);if(Y){const q=Y[A.__cacheKey];q.usedTimes--,q.usedTimes===0&&E(C),Object.keys(Y).length===0&&h.delete(k)}n.remove(C)}function E(C){const A=n.get(C);s.deleteTexture(A.__webglTexture);const k=C.source,Y=h.get(k);delete Y[A.__cacheKey],o.memory.textures--}function v(C){const A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let q=0;q<A.__webglFramebuffer[Y].length;q++)s.deleteFramebuffer(A.__webglFramebuffer[Y][q]);else s.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)s.deleteFramebuffer(A.__webglFramebuffer[Y]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const k=C.textures;for(let Y=0,q=k.length;Y<q;Y++){const K=n.get(k[Y]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[Y])}n.remove(C)}let P=0;function O(){P=0}function L(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function B(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function I(C,A){const k=n.get(C);if(C.isVideoTexture&&j(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){const Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(k,C,A);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+A)}function D(C,A){const k=n.get(C);if(C.version>0&&k.__version!==C.version){H(k,C,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+A)}function F(C,A){const k=n.get(C);if(C.version>0&&k.__version!==C.version){H(k,C,A);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+A)}function U(C,A){const k=n.get(C);if(C.version>0&&k.__version!==C.version){rt(k,C,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+A)}const X={[Ca]:s.REPEAT,[Hi]:s.CLAMP_TO_EDGE,[Pa]:s.MIRRORED_REPEAT},$={[_n]:s.NEAREST,[Yh]:s.NEAREST_MIPMAP_NEAREST,[pr]:s.NEAREST_MIPMAP_LINEAR,[Bn]:s.LINEAR,[wo]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},nt={[Jh]:s.NEVER,[id]:s.ALWAYS,[jh]:s.LESS,[qu]:s.LEQUAL,[Qh]:s.EQUAL,[nd]:s.GEQUAL,[td]:s.GREATER,[ed]:s.NOTEQUAL};function at(C,A){if(A.type===kn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Bn||A.magFilter===wo||A.magFilter===pr||A.magFilter===Gi||A.minFilter===Bn||A.minFilter===wo||A.minFilter===pr||A.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,X[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,X[A.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,X[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,$[A.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,nt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_n||A.minFilter!==pr&&A.minFilter!==Gi||A.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function mt(C,A){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",y));const Y=A.source;let q=h.get(Y);q===void 0&&(q={},h.set(Y,q));const K=B(A);if(K!==C.__cacheKey){q[K]===void 0&&(q[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),q[K].usedTimes++;const Et=q[C.__cacheKey];Et!==void 0&&(q[C.__cacheKey].usedTimes--,Et.usedTimes===0&&E(A)),C.__cacheKey=K,C.__webglTexture=q[K].texture}return k}function H(C,A,k){let Y=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=s.TEXTURE_3D);const q=mt(C,A),K=A.source;e.bindTexture(Y,C.__webglTexture,s.TEXTURE0+k);const Et=n.get(K);if(K.version!==Et.__version||q===!0){e.activeTexture(s.TEXTURE0+k);const pt=fe.getPrimaries(fe.workingColorSpace),lt=A.colorSpace===Ei?null:fe.getPrimaries(A.colorSpace),zt=A.colorSpace===Ei||pt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let dt=f(A.image,!1,i.maxTextureSize);dt=gt(A,dt);const It=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type);let Xt=x(A.internalFormat,It,Vt,A.colorSpace,A.isVideoTexture);at(Y,A);let Ct;const ne=A.mipmaps,Zt=A.isVideoTexture!==!0,he=Et.__version===void 0||q===!0,G=K.dataReady,yt=b(A,dt);if(A.isDepthTexture)Xt=M(A.format===Is,A.type),he&&(Zt?e.texStorage2D(s.TEXTURE_2D,1,Xt,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,Xt,dt.width,dt.height,0,It,Vt,null));else if(A.isDataTexture)if(ne.length>0){Zt&&he&&e.texStorage2D(s.TEXTURE_2D,yt,Xt,ne[0].width,ne[0].height);for(let it=0,ot=ne.length;it<ot;it++)Ct=ne[it],Zt?G&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Ct.width,Ct.height,It,Vt,Ct.data):e.texImage2D(s.TEXTURE_2D,it,Xt,Ct.width,Ct.height,0,It,Vt,Ct.data);A.generateMipmaps=!1}else Zt?(he&&e.texStorage2D(s.TEXTURE_2D,yt,Xt,dt.width,dt.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt.width,dt.height,It,Vt,dt.data)):e.texImage2D(s.TEXTURE_2D,0,Xt,dt.width,dt.height,0,It,Vt,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Zt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Xt,ne[0].width,ne[0].height,dt.depth);for(let it=0,ot=ne.length;it<ot;it++)if(Ct=ne[it],A.format!==In)if(It!==null)if(Zt){if(G)if(A.layerUpdates.size>0){const wt=rc(Ct.width,Ct.height,A.format,A.type);for(const Tt of A.layerUpdates){const $t=Ct.data.subarray(Tt*wt/Ct.data.BYTES_PER_ELEMENT,(Tt+1)*wt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Tt,Ct.width,Ct.height,1,It,$t)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Ct.width,Ct.height,dt.depth,It,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,Xt,Ct.width,Ct.height,dt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Ct.width,Ct.height,dt.depth,It,Vt,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,Xt,Ct.width,Ct.height,dt.depth,0,It,Vt,Ct.data)}else{Zt&&he&&e.texStorage2D(s.TEXTURE_2D,yt,Xt,ne[0].width,ne[0].height);for(let it=0,ot=ne.length;it<ot;it++)Ct=ne[it],A.format!==In?It!==null?Zt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Ct.width,Ct.height,It,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,it,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?G&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Ct.width,Ct.height,It,Vt,Ct.data):e.texImage2D(s.TEXTURE_2D,it,Xt,Ct.width,Ct.height,0,It,Vt,Ct.data)}else if(A.isDataArrayTexture)if(Zt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Xt,dt.width,dt.height,dt.depth),G)if(A.layerUpdates.size>0){const it=rc(dt.width,dt.height,A.format,A.type);for(const ot of A.layerUpdates){const wt=dt.data.subarray(ot*it/dt.data.BYTES_PER_ELEMENT,(ot+1)*it/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,It,Vt,wt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,It,Vt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Xt,dt.width,dt.height,dt.depth,0,It,Vt,dt.data);else if(A.isData3DTexture)Zt?(he&&e.texStorage3D(s.TEXTURE_3D,yt,Xt,dt.width,dt.height,dt.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,It,Vt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,Xt,dt.width,dt.height,dt.depth,0,It,Vt,dt.data);else if(A.isFramebufferTexture){if(he)if(Zt)e.texStorage2D(s.TEXTURE_2D,yt,Xt,dt.width,dt.height);else{let it=dt.width,ot=dt.height;for(let wt=0;wt<yt;wt++)e.texImage2D(s.TEXTURE_2D,wt,Xt,it,ot,0,It,Vt,null),it>>=1,ot>>=1}}else if(ne.length>0){if(Zt&&he){const it=tt(ne[0]);e.texStorage2D(s.TEXTURE_2D,yt,Xt,it.width,it.height)}for(let it=0,ot=ne.length;it<ot;it++)Ct=ne[it],Zt?G&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,It,Vt,Ct):e.texImage2D(s.TEXTURE_2D,it,Xt,It,Vt,Ct);A.generateMipmaps=!1}else if(Zt){if(he){const it=tt(dt);e.texStorage2D(s.TEXTURE_2D,yt,Xt,it.width,it.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,It,Vt,dt)}else e.texImage2D(s.TEXTURE_2D,0,Xt,It,Vt,dt);_(A)&&g(Y),Et.__version=K.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function rt(C,A,k){if(A.image.length!==6)return;const Y=mt(C,A),q=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+k);const K=n.get(q);if(q.version!==K.__version||Y===!0){e.activeTexture(s.TEXTURE0+k);const Et=fe.getPrimaries(fe.workingColorSpace),pt=A.colorSpace===Ei?null:fe.getPrimaries(A.colorSpace),lt=A.colorSpace===Ei||Et===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const zt=A.isCompressedTexture||A.image[0].isCompressedTexture,dt=A.image[0]&&A.image[0].isDataTexture,It=[];for(let ot=0;ot<6;ot++)!zt&&!dt?It[ot]=f(A.image[ot],!0,i.maxCubemapSize):It[ot]=dt?A.image[ot].image:A.image[ot],It[ot]=gt(A,It[ot]);const Vt=It[0],Xt=r.convert(A.format,A.colorSpace),Ct=r.convert(A.type),ne=x(A.internalFormat,Xt,Ct,A.colorSpace),Zt=A.isVideoTexture!==!0,he=K.__version===void 0||Y===!0,G=q.dataReady;let yt=b(A,Vt);at(s.TEXTURE_CUBE_MAP,A);let it;if(zt){Zt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ne,Vt.width,Vt.height);for(let ot=0;ot<6;ot++){it=It[ot].mipmaps;for(let wt=0;wt<it.length;wt++){const Tt=it[wt];A.format!==In?Xt!==null?Zt?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,Tt.width,Tt.height,Xt,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,ne,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,Tt.width,Tt.height,Xt,Ct,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,ne,Tt.width,Tt.height,0,Xt,Ct,Tt.data)}}}else{if(it=A.mipmaps,Zt&&he){it.length>0&&yt++;const ot=tt(It[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,It[ot].width,It[ot].height,Xt,Ct,It[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,It[ot].width,It[ot].height,0,Xt,Ct,It[ot].data);for(let wt=0;wt<it.length;wt++){const $t=it[wt].image[ot].image;Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,$t.width,$t.height,Xt,Ct,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,ne,$t.width,$t.height,0,Xt,Ct,$t.data)}}else{Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Xt,Ct,It[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Xt,Ct,It[ot]);for(let wt=0;wt<it.length;wt++){const Tt=it[wt];Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Xt,Ct,Tt.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,ne,Xt,Ct,Tt.image[ot])}}}_(A)&&g(s.TEXTURE_CUBE_MAP),K.__version=q.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ht(C,A,k,Y,q,K){const Et=r.convert(k.format,k.colorSpace),pt=r.convert(k.type),lt=x(k.internalFormat,Et,pt,k.colorSpace),zt=n.get(A),dt=n.get(k);if(dt.__renderTarget=A,!zt.__hasExternalTextures){const It=Math.max(1,A.width>>K),Vt=Math.max(1,A.height>>K);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?e.texImage3D(q,K,lt,It,Vt,A.depth,0,Et,pt,null):e.texImage2D(q,K,lt,It,Vt,0,Et,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Ut(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,q,dt.__webglTexture,0,Lt(A)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,q,dt.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(C,A,k){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){const Y=A.depthTexture,q=Y&&Y.isDepthTexture?Y.type:null,K=M(A.stencilBuffer,q),Et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=Lt(A);Ut(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,K,A.width,A.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,K,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,C)}else{const Y=A.textures;for(let q=0;q<Y.length;q++){const K=Y[q],Et=r.convert(K.format,K.colorSpace),pt=r.convert(K.type),lt=x(K.internalFormat,Et,pt,K.colorSpace),zt=Lt(A);k&&Ut(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,lt,A.width,A.height):Ut(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt,lt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,lt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(A.depthTexture);Y.__renderTarget=A,(!Y.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),I(A.depthTexture,0);const q=Y.__webglTexture,K=Lt(A);if(A.depthTexture.format===Ts)Ut(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(A.depthTexture.format===Is)Ut(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ft(C){const A=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){const q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",q)};Y.addEventListener("dispose",q),A.__depthDisposeCallback=q}A.__boundDepthTexture=Y}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");vt(A.__webglFramebuffer,C)}else if(k){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=s.createRenderbuffer(),ut(A.__webglDepthbuffer[Y],C,!1);else{const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ut(A.__webglDepthbuffer,C,!1);else{const Y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(C,A,k){const Y=n.get(C);A!==void 0&&ht(Y.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ft(C)}function Ot(C){const A=C.texture,k=n.get(C),Y=n.get(A);C.addEventListener("dispose",T);const q=C.textures,K=C.isWebGLCubeRenderTarget===!0,Et=q.length>1;if(Et||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=A.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[pt]=[];for(let lt=0;lt<A.mipmaps.length;lt++)k.__webglFramebuffer[pt][lt]=s.createFramebuffer()}else k.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)k.__webglFramebuffer[pt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Et)for(let pt=0,lt=q.length;pt<lt;pt++){const zt=n.get(q[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Ut(C)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pt=0;pt<q.length;pt++){const lt=q[pt];k.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[pt]);const zt=r.convert(lt.format,lt.colorSpace),dt=r.convert(lt.type),It=x(lt.internalFormat,zt,dt,lt.colorSpace,C.isXRRenderTarget===!0),Vt=Lt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,It,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,k.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),at(s.TEXTURE_CUBE_MAP,A);for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)ht(k.__webglFramebuffer[pt][lt],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,lt);else ht(k.__webglFramebuffer[pt],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(A)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let pt=0,lt=q.length;pt<lt;pt++){const zt=q[pt],dt=n.get(zt);e.bindTexture(s.TEXTURE_2D,dt.__webglTexture),at(s.TEXTURE_2D,zt),ht(k.__webglFramebuffer,C,zt,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),_(zt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,Y.__webglTexture),at(pt,A),A.mipmaps&&A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)ht(k.__webglFramebuffer[lt],C,A,s.COLOR_ATTACHMENT0,pt,lt);else ht(k.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,pt,0);_(A)&&g(pt),e.unbindTexture()}C.depthBuffer&&Ft(C)}function ct(C){const A=C.textures;for(let k=0,Y=A.length;k<Y;k++){const q=A[k];if(_(q)){const K=S(C),Et=n.get(q).__webglTexture;e.bindTexture(K,Et),g(K),e.unbindTexture()}}}const Mt=[],N=[];function Dt(C){if(C.samples>0){if(Ut(C)===!1){const A=C.textures,k=C.width,Y=C.height;let q=s.COLOR_BUFFER_BIT;const K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(C),pt=A.length>1;if(pt)for(let lt=0;lt<A.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let lt=0;lt<A.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[lt]);const zt=n.get(A[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,zt,0)}s.blitFramebuffer(0,0,k,Y,0,0,k,Y,q,s.NEAREST),l===!0&&(Mt.length=0,N.length=0,Mt.push(s.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Mt.push(K),N.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let lt=0;lt<A.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[lt]);const zt=n.get(A[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Lt(C){return Math.min(i.maxSamples,C.samples)}function Ut(C){const A=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function j(C){const A=o.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function gt(C,A){const k=C.colorSpace,Y=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Ls&&k!==Ei&&(fe.getTransfer(k)===xe?(Y!==In||q!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=O,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=U,this.rebindTextures=Rt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Ut}function xg(s,t){function e(n,i=Ei){let r;const o=fe.getTransfer(i);if(n===ri)return s.UNSIGNED_BYTE;if(n===dl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return s.BYTE;if(n===Gu)return s.SHORT;if(n===ar)return s.UNSIGNED_SHORT;if(n===hl)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===kn)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===Wu)return s.ALPHA;if(n===Vu)return s.RGB;if(n===In)return s.RGBA;if(n===Xu)return s.LUMINANCE;if(n===Yu)return s.LUMINANCE_ALPHA;if(n===Ts)return s.DEPTH_COMPONENT;if(n===Is)return s.DEPTH_STENCIL;if(n===pl)return s.RED;if(n===ml)return s.RED_INTEGER;if(n===Ku)return s.RG;if(n===gl)return s.RG_INTEGER;if(n===_l)return s.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===La||n===Da||n===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Ua||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===Ua)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===ka||n===Ha||n===Ga||n===za||n===Wa||n===Va||n===Xa||n===Ya||n===Ka||n===Za||n===qa||n===$a||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===ja||n===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zu||n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class Sg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new nn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ne({vertexShader:Mg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eg extends Os{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,m=null;const f=new Sg,_=e.getContextAttributes();let g=null,S=null;const x=[],M=[],b=new re;let y=null;const T=new Tn;T.viewport=new De;const w=new Tn;w.viewport=new De;const E=[T,w],v=new Gd;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let rt=x[H];return rt===void 0&&(rt=new qo,x[H]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(H){let rt=x[H];return rt===void 0&&(rt=new qo,x[H]=rt),rt.getGripSpace()},this.getHand=function(H){let rt=x[H];return rt===void 0&&(rt=new qo,x[H]=rt),rt.getHandSpace()};function L(H){const rt=M.indexOf(H.inputSource);if(rt===-1)return;const ht=x[rt];ht!==void 0&&(ht.update(H.inputSource,H.frame,c||o),ht.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",I);for(let H=0;H<x.length;H++){const rt=M[H];rt!==null&&(M[H]=null,x[H].disconnect(rt))}P=null,O=null,f.reset(),t.setRenderTarget(g),p=null,h=null,d=null,i=null,S=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",B),i.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,ut=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=_.stencil?Is:Ts,ut=_.stencil?Ps:Vi);const Ft={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(Ft),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Ln(h.textureWidth,h.textureHeight,{format:In,type:ri,depthTexture:new ah(h.textureWidth,h.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ht={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ln(p.framebufferWidth,p.framebufferHeight,{format:In,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function I(H){for(let rt=0;rt<H.removed.length;rt++){const ht=H.removed[rt],ut=M.indexOf(ht);ut>=0&&(M[ut]=null,x[ut].disconnect(ht))}for(let rt=0;rt<H.added.length;rt++){const ht=H.added[rt];let ut=M.indexOf(ht);if(ut===-1){for(let Ft=0;Ft<x.length;Ft++)if(Ft>=M.length){M.push(ht),ut=Ft;break}else if(M[Ft]===null){M[Ft]=ht,ut=Ft;break}if(ut===-1)break}const vt=x[ut];vt&&vt.connect(ht)}}const D=new Z,F=new Z;function U(H,rt,ht){D.setFromMatrixPosition(rt.matrixWorld),F.setFromMatrixPosition(ht.matrixWorld);const ut=D.distanceTo(F),vt=rt.projectionMatrix.elements,Ft=ht.projectionMatrix.elements,Rt=vt[14]/(vt[10]-1),Ot=vt[14]/(vt[10]+1),ct=(vt[9]+1)/vt[5],Mt=(vt[9]-1)/vt[5],N=(vt[8]-1)/vt[0],Dt=(Ft[8]+1)/Ft[0],Lt=Rt*N,Ut=Rt*Dt,j=ut/(-N+Dt),gt=j*-N;if(rt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(gt),H.translateZ(j),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),vt[10]===-1)H.projectionMatrix.copy(rt.projectionMatrix),H.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const tt=Rt+j,C=Ot+j,A=Lt-gt,k=Ut+(ut-gt),Y=ct*Ot/C*tt,q=Mt*Ot/C*tt;H.projectionMatrix.makePerspective(A,k,Y,q,tt,C),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function X(H,rt){rt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(rt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let rt=H.near,ht=H.far;f.texture!==null&&(f.depthNear>0&&(rt=f.depthNear),f.depthFar>0&&(ht=f.depthFar)),v.near=w.near=T.near=rt,v.far=w.far=T.far=ht,(P!==v.near||O!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,O=v.far),T.layers.mask=H.layers.mask|2,w.layers.mask=H.layers.mask|4,v.layers.mask=T.layers.mask|w.layers.mask;const ut=H.parent,vt=v.cameras;X(v,ut);for(let Ft=0;Ft<vt.length;Ft++)X(vt[Ft],ut);vt.length===2?U(v,T,w):v.projectionMatrix.copy(T.projectionMatrix),$(H,v,ut)};function $(H,rt,ht){ht===null?H.matrix.copy(rt.matrixWorld):(H.matrix.copy(ht.matrixWorld),H.matrix.invert(),H.matrix.multiply(rt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(rt.projectionMatrix),H.projectionMatrixInverse.copy(rt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=il*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(v)};let nt=null;function at(H,rt){if(u=rt.getViewerPose(c||o),m=rt,u!==null){const ht=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let ut=!1;ht.length!==v.cameras.length&&(v.cameras.length=0,ut=!0);for(let Rt=0;Rt<ht.length;Rt++){const Ot=ht[Rt];let ct=null;if(p!==null)ct=p.getViewport(Ot);else{const N=d.getViewSubImage(h,Ot);ct=N.viewport,Rt===0&&(t.setRenderTargetTextures(S,N.colorTexture,h.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(S))}let Mt=E[Rt];Mt===void 0&&(Mt=new Tn,Mt.layers.enable(Rt),Mt.viewport=new De,E[Rt]=Mt),Mt.matrix.fromArray(Ot.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(Ot.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(ct.x,ct.y,ct.width,ct.height),Rt===0&&(v.matrix.copy(Mt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ut===!0&&v.cameras.push(Mt)}const vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const Rt=d.getDepthInformation(ht[0]);Rt&&Rt.isValid&&Rt.texture&&f.init(t,Rt,i.renderState)}}for(let ht=0;ht<x.length;ht++){const ut=M[ht],vt=x[ht];ut!==null&&vt!==void 0&&vt.update(ut,rt,c||o)}nt&&nt(H,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const mt=new lh;mt.setAnimationLoop(at),this.setAnimationLoop=function(H){nt=H},this.dispose=function(){}}}const Li=new Gn,Tg=new _e;function yg(s,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,ih(s)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function i(_,g,S,x,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(_,g):g.isMeshToonMaterial?(r(_,g),d(_,g)):g.isMeshPhongMaterial?(r(_,g),u(_,g)):g.isMeshStandardMaterial?(r(_,g),h(_,g),g.isMeshPhysicalMaterial&&p(_,g,M)):g.isMeshMatcapMaterial?(r(_,g),m(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),f(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?l(_,g,S,x):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===en&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===en&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);const S=t.get(g),x=S.envMap,M=S.envMapRotation;x&&(_.envMap.value=x,Li.copy(M),Li.x*=-1,Li.y*=-1,Li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),_.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(Li)),_.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,S,x){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*S,_.scale.value=x*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function u(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function d(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function h(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function p(_,g,S){_.ior.value=g.ior,g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,g){g.matcap&&(_.matcap.value=g.matcap)}function f(_,g){const S=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ag(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const M=x.program;n.uniformBlockBinding(S,M)}function c(S,x){let M=i[S.id];M===void 0&&(m(S),M=u(S),i[S.id]=M,S.addEventListener("dispose",_));const b=x.program;n.updateUBOMapping(S,b);const y=t.render.frame;r[S.id]!==y&&(h(S),r[S.id]=y)}function u(S){const x=d();S.__bindingPointIndex=x;const M=s.createBuffer(),b=S.__size,y=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const x=i[S.id],M=S.uniforms,b=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let y=0,T=M.length;y<T;y++){const w=Array.isArray(M[y])?M[y]:[M[y]];for(let E=0,v=w.length;E<v;E++){const P=w[E];if(p(P,y,E,b)===!0){const O=P.__offset,L=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let I=0;I<L.length;I++){const D=L[I],F=f(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,O+B,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,B),B+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(S,x,M,b){const y=S.value,T=x+"_"+M;if(b[T]===void 0)return typeof y=="number"||typeof y=="boolean"?b[T]=y:b[T]=y.clone(),!0;{const w=b[T];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[T]=y,!0}else if(w.equals(y)===!1)return w.copy(y),!0}return!1}function m(S){const x=S.uniforms;let M=0;const b=16;for(let T=0,w=x.length;T<w;T++){const E=Array.isArray(x[T])?x[T]:[x[T]];for(let v=0,P=E.length;v<P;v++){const O=E[v],L=Array.isArray(O.value)?O.value:[O.value];for(let B=0,I=L.length;B<I;B++){const D=L[B],F=f(D),U=M%b,X=U%F.boundary,$=U+X;M+=X,$!==0&&b-$<F.storage&&(M+=b-$),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=F.storage}}}const y=M%b;return y>0&&(M+=b-y),S.__size=M,S.__cache={},this}function f(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function _(S){const x=S.target;x.removeEventListener("dispose",_);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}class bg{constructor(t={}){const{canvas:e=rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),f=new Int32Array(4);let _=null,g=null;const S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=ti,this.toneMappingExposure=1;const M=this;let b=!1,y=0,T=0,w=null,E=-1,v=null;const P=new De,O=new De;let L=null;const B=new Wt(0);let I=0,D=e.width,F=e.height,U=1,X=null,$=null;const nt=new De(0,0,D,F),at=new De(0,0,D,F);let mt=!1;const H=new oh;let rt=!1,ht=!1;this.transmissionResolutionScale=1;const ut=new _e,vt=new _e,Ft=new Z,Rt=new De,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Mt(){return w===null?U:1}let N=n;function Dt(R,z){return e.getContext(R,z)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ul}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),N===null){const z="webgl2";if(N=Dt(z,R),N===null)throw Dt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Lt,Ut,j,gt,tt,C,A,k,Y,q,K,Et,pt,lt,zt,dt,It,Vt,Xt,Ct,ne,Zt,he,G;function yt(){Lt=new Up(N),Lt.init(),Zt=new xg(N,Lt),Ut=new Cp(N,Lt,t,Zt),j=new gg(N,Lt),Ut.reverseDepthBuffer&&h&&j.buffers.depth.setReversed(!0),gt=new kp(N),tt=new ig,C=new _g(N,Lt,j,tt,Ut,Zt,gt),A=new Ip(M),k=new Op(M),Y=new Vd(N),he=new wp(N,Y),q=new Fp(N,Y,gt,he),K=new Gp(N,q,Y,gt),Xt=new Hp(N,Ut,C),dt=new Pp(tt),Et=new ng(M,A,k,Lt,Ut,he,dt),pt=new yg(M,tt),lt=new rg,zt=new hg(Lt),Vt=new bp(M,A,k,j,K,p,l),It=new pg(M,K,Ut),G=new Ag(N,gt,Ut,j),Ct=new Rp(N,Lt,gt),ne=new Bp(N,Lt,gt),gt.programs=Et.programs,M.capabilities=Ut,M.extensions=Lt,M.properties=tt,M.renderLists=lt,M.shadowMap=It,M.state=j,M.info=gt}yt();const it=new Eg(M,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(D,F,!1))},this.getSize=function(R){return R.set(D,F)},this.setSize=function(R,z,J=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,F=z,e.width=Math.floor(R*U),e.height=Math.floor(z*U),J===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(D*U,F*U).floor()},this.setDrawingBufferSize=function(R,z,J){D=R,F=z,U=J,e.width=Math.floor(R*J),e.height=Math.floor(z*J),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(nt)},this.setViewport=function(R,z,J,Q){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,z,J,Q),j.viewport(P.copy(nt).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(at)},this.setScissor=function(R,z,J,Q){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,z,J,Q),j.scissor(O.copy(at).multiplyScalar(U).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(R){j.setScissorTest(mt=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,J=!0){let Q=0;if(R){let W=!1;if(w!==null){const ft=w.texture.format;W=ft===_l||ft===gl||ft===ml}if(W){const ft=w.texture.type,At=ft===ri||ft===Vi||ft===ar||ft===Ps||ft===dl||ft===fl,Pt=Vt.getClearColor(),Nt=Vt.getClearAlpha(),Yt=Pt.r,qt=Pt.g,Bt=Pt.b;At?(m[0]=Yt,m[1]=qt,m[2]=Bt,m[3]=Nt,N.clearBufferuiv(N.COLOR,0,m)):(f[0]=Yt,f[1]=qt,f[2]=Bt,f[3]=Nt,N.clearBufferiv(N.COLOR,0,f))}else Q|=N.COLOR_BUFFER_BIT}z&&(Q|=N.DEPTH_BUFFER_BIT),J&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Vt.dispose(),lt.dispose(),zt.dispose(),tt.dispose(),A.dispose(),k.dispose(),K.dispose(),he.dispose(),G.dispose(),Et.dispose(),it.dispose(),it.removeEventListener("sessionstart",li),it.removeEventListener("sessionend",Zi),yn.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=gt.autoReset,z=It.enabled,J=It.autoUpdate,Q=It.needsUpdate,W=It.type;yt(),gt.autoReset=R,It.enabled=z,It.autoUpdate=J,It.needsUpdate=Q,It.type=W}function Tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $t(R){const z=R.target;z.removeEventListener("dispose",$t),de(z)}function de(R){Te(R),tt.remove(R)}function Te(R){const z=tt.get(R).programs;z!==void 0&&(z.forEach(function(J){Et.releaseProgram(J)}),R.isShaderMaterial&&Et.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,J,Q,W,ft){z===null&&(z=Ot);const At=W.isMesh&&W.matrixWorld.determinant()<0,Pt=Nn(R,z,J,Q,W);j.setMaterial(Q,At);let Nt=J.index,Yt=1;if(Q.wireframe===!0){if(Nt=q.getWireframeAttribute(J),Nt===void 0)return;Yt=2}const qt=J.drawRange,Bt=J.attributes.position;let te=qt.start*Yt,pe=(qt.start+qt.count)*Yt;ft!==null&&(te=Math.max(te,ft.start*Yt),pe=Math.min(pe,(ft.start+ft.count)*Yt)),Nt!==null?(te=Math.max(te,0),pe=Math.min(pe,Nt.count)):Bt!=null&&(te=Math.max(te,0),pe=Math.min(pe,Bt.count));const Re=pe-te;if(Re<0||Re===1/0)return;he.setup(W,Q,Pt,J,Nt);let Se,ce=Ct;if(Nt!==null&&(Se=Y.get(Nt),ce=ne,ce.setIndex(Se)),W.isMesh)Q.wireframe===!0?(j.setLineWidth(Q.wireframeLinewidth*Mt()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(W.isLine){let Gt=Q.linewidth;Gt===void 0&&(Gt=1),j.setLineWidth(Gt*Mt()),W.isLineSegments?ce.setMode(N.LINES):W.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else W.isPoints?ce.setMode(N.POINTS):W.isSprite&&ce.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Oi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Gt=W._multiDrawStarts,Ue=W._multiDrawCounts,me=W._multiDrawCount,sn=Nt?Y.get(Nt).bytesPerElement:1,zn=tt.get(Q).currentProgram.getUniforms();for(let Be=0;Be<me;Be++)zn.setValue(N,"_gl_DrawID",Be),ce.render(Gt[Be]/sn,Ue[Be])}else if(W.isInstancedMesh)ce.renderInstances(te,Re,W.count);else if(J.isInstancedBufferGeometry){const Gt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ue=Math.min(J.instanceCount,Gt);ce.renderInstances(te,Re,Ue)}else ce.render(te,Re)};function le(R,z,J){R.transparent===!0&&R.side===gn&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,ui(R,z,J),R.side=Dn,R.needsUpdate=!0,ui(R,z,J),R.side=gn):ui(R,z,J)}this.compile=function(R,z,J=null){J===null&&(J=R),g=zt.get(J),g.init(z),x.push(g),J.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),R!==J&&R.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();const Q=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ft=W.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){const Pt=ft[At];le(Pt,J,W),Q.add(Pt)}else le(ft,J,W),Q.add(ft)}),g=x.pop(),Q},this.compileAsync=function(R,z,J=null){const Q=this.compile(R,z,J);return new Promise(W=>{function ft(){if(Q.forEach(function(At){tt.get(At).currentProgram.isReady()&&Q.delete(At)}),Q.size===0){W(R);return}setTimeout(ft,10)}Lt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Oe=null;function Xe(R){Oe&&Oe(R)}function li(){yn.stop()}function Zi(){yn.start()}const yn=new lh;yn.setAnimationLoop(Xe),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(R){Oe=R,it.setAnimationLoop(R),R===null?yn.stop():yn.start()},it.addEventListener("sessionstart",li),it.addEventListener("sessionend",Zi),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,z,w),g=zt.get(R,x.length),g.init(z),x.push(g),vt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H.setFromProjectionMatrix(vt),ht=this.localClippingEnabled,rt=dt.init(this.clippingPlanes,ht),_=lt.get(R,S.length),_.init(),S.push(_),it.enabled===!0&&it.isPresenting===!0){const ft=M.xr.getDepthSensingMesh();ft!==null&&bi(ft,z,-1/0,M.sortObjects)}bi(R,z,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(X,$),ct=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ct&&Vt.addToRenderList(_,R),this.info.render.frame++,rt===!0&&dt.beginShadows();const J=g.state.shadowsArray;It.render(J,R,z),rt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=_.opaque,W=_.transmissive;if(g.setupLights(),z.isArrayCamera){const ft=z.cameras;if(W.length>0)for(let At=0,Pt=ft.length;At<Pt;At++){const Nt=ft[At];$i(Q,W,R,Nt)}ct&&Vt.render(R);for(let At=0,Pt=ft.length;At<Pt;At++){const Nt=ft[At];qi(_,R,Nt,Nt.viewport)}}else W.length>0&&$i(Q,W,R,z),ct&&Vt.render(R),qi(_,R,z);w!==null&&T===0&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(M,R,z),he.resetDefaultState(),E=-1,v=null,x.pop(),x.length>0?(g=x[x.length-1],rt===!0&&dt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,S.pop(),S.length>0?_=S[S.length-1]:_=null};function bi(R,z,J,Q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||H.intersectsSprite(R)){Q&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);const At=K.update(R),Pt=R.material;Pt.visible&&_.push(R,At,Pt,J,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||H.intersectsObject(R))){const At=K.update(R),Pt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Rt.copy(At.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Pt)){const Nt=At.groups;for(let Yt=0,qt=Nt.length;Yt<qt;Yt++){const Bt=Nt[Yt],te=Pt[Bt.materialIndex];te&&te.visible&&_.push(R,At,te,J,Rt.z,Bt)}}else Pt.visible&&_.push(R,At,Pt,J,Rt.z,null)}}const ft=R.children;for(let At=0,Pt=ft.length;At<Pt;At++)bi(ft[At],z,J,Q)}function qi(R,z,J,Q){const W=R.opaque,ft=R.transmissive,At=R.transparent;g.setupLightsView(J),rt===!0&&dt.setGlobalState(M.clippingPlanes,J),Q&&j.viewport(P.copy(Q)),W.length>0&&ci(W,z,J),ft.length>0&&ci(ft,z,J),At.length>0&&ci(At,z,J),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function $i(R,z,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new Ln(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?ei:ri,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const ft=g.state.transmissionRenderTarget[Q.id],At=Q.viewport||P;ft.setSize(At.z*M.transmissionResolutionScale,At.w*M.transmissionResolutionScale);const Pt=M.getRenderTarget();M.setRenderTarget(ft),M.getClearColor(B),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),ct&&Vt.render(J);const Nt=M.toneMapping;M.toneMapping=ti;const Yt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),rt===!0&&dt.setGlobalState(M.clippingPlanes,Q),ci(R,J,Q),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Bt=0,te=z.length;Bt<te;Bt++){const pe=z[Bt],Re=pe.object,Se=pe.geometry,ce=pe.material,Gt=pe.group;if(ce.side===gn&&Re.layers.test(Q.layers)){const Ue=ce.side;ce.side=en,ce.needsUpdate=!0,Ji(Re,J,Q,Se,ce,Gt),ce.side=Ue,ce.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}M.setRenderTarget(Pt),M.setClearColor(B,I),Yt!==void 0&&(Q.viewport=Yt),M.toneMapping=Nt}function ci(R,z,J){const Q=z.isScene===!0?z.overrideMaterial:null;for(let W=0,ft=R.length;W<ft;W++){const At=R[W],Pt=At.object,Nt=At.geometry,Yt=Q===null?At.material:Q,qt=At.group;Pt.layers.test(J.layers)&&Ji(Pt,z,J,Nt,Yt,qt)}}function Ji(R,z,J,Q,W,ft){R.onBeforeRender(M,z,J,Q,W,ft),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(M,z,J,Q,R,ft),W.transparent===!0&&W.side===gn&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,M.renderBufferDirect(J,z,Q,W,R,ft),W.side=Dn,W.needsUpdate=!0,M.renderBufferDirect(J,z,Q,W,R,ft),W.side=gn):M.renderBufferDirect(J,z,Q,W,R,ft),R.onAfterRender(M,z,J,Q,W,ft)}function ui(R,z,J){z.isScene!==!0&&(z=Ot);const Q=tt.get(R),W=g.state.lights,ft=g.state.shadowsArray,At=W.state.version,Pt=Et.getParameters(R,W.state,ft,z,J),Nt=Et.getProgramCacheKey(Pt);let Yt=Q.programs;Q.environment=R.isMeshStandardMaterial?z.environment:null,Q.fog=z.fog,Q.envMap=(R.isMeshStandardMaterial?k:A).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",$t),Yt=new Map,Q.programs=Yt);let qt=Yt.get(Nt);if(qt!==void 0){if(Q.currentProgram===qt&&Q.lightsStateVersion===At)return di(R,Pt),qt}else Pt.uniforms=Et.getUniforms(R),R.onBeforeCompile(Pt,M),qt=Et.acquireProgram(Pt,Nt),Yt.set(Nt,qt),Q.uniforms=Pt.uniforms;const Bt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=dt.uniform),di(R,Pt),Q.needsLights=To(R),Q.lightsStateVersion=At,Q.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=qt,Q.uniformsList=null,qt}function hi(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=lo.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function di(R,z){const J=tt.get(R);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Nn(R,z,J,Q,W){z.isScene!==!0&&(z=Ot),C.resetTextureUnits();const ft=z.fog,At=Q.isMeshStandardMaterial?z.environment:null,Pt=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ls,Nt=(Q.isMeshStandardMaterial?k:A).get(Q.envMap||At),Yt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qt=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!J.morphAttributes.position,te=!!J.morphAttributes.normal,pe=!!J.morphAttributes.color;let Re=ti;Q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Re=M.toneMapping);const Se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ce=Se!==void 0?Se.length:0,Gt=tt.get(Q),Ue=g.state.lights;if(rt===!0&&(ht===!0||R!==v)){const Ye=R===v&&Q.id===E;dt.setState(Q,R,Ye)}let me=!1;Q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ue.state.version||Gt.outputColorSpace!==Pt||W.isBatchedMesh&&Gt.batching===!1||!W.isBatchedMesh&&Gt.batching===!0||W.isBatchedMesh&&Gt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Gt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Gt.instancing===!1||!W.isInstancedMesh&&Gt.instancing===!0||W.isSkinnedMesh&&Gt.skinning===!1||!W.isSkinnedMesh&&Gt.skinning===!0||W.isInstancedMesh&&Gt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Gt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Gt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Gt.instancingMorph===!1&&W.morphTexture!==null||Gt.envMap!==Nt||Q.fog===!0&&Gt.fog!==ft||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==Yt||Gt.vertexTangents!==qt||Gt.morphTargets!==Bt||Gt.morphNormals!==te||Gt.morphColors!==pe||Gt.toneMapping!==Re||Gt.morphTargetsCount!==ce)&&(me=!0):(me=!0,Gt.__version=Q.version);let sn=Gt.currentProgram;me===!0&&(sn=ui(Q,z,W));let zn=!1,Be=!1,ji=!1;const Me=sn.getUniforms(),rn=Gt.uniforms;if(j.useProgram(sn.program)&&(zn=!0,Be=!0,ji=!0),Q.id!==E&&(E=Q.id,Be=!0),zn||v!==R){j.buffers.depth.getReversed()?(ut.copy(R.projectionMatrix),ad(ut),ld(ut),Me.setValue(N,"projectionMatrix",ut)):Me.setValue(N,"projectionMatrix",R.projectionMatrix),Me.setValue(N,"viewMatrix",R.matrixWorldInverse);const $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(N,Ft.setFromMatrixPosition(R.matrixWorld)),Ut.logarithmicDepthBuffer&&Me.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Be=!0,ji=!0)}if(W.isSkinnedMesh){Me.setOptional(N,W,"bindMatrix"),Me.setOptional(N,W,"bindMatrixInverse");const Ye=W.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Me.setValue(N,"boneTexture",Ye.boneTexture,C))}W.isBatchedMesh&&(Me.setOptional(N,W,"batchingTexture"),Me.setValue(N,"batchingTexture",W._matricesTexture,C),Me.setOptional(N,W,"batchingIdTexture"),Me.setValue(N,"batchingIdTexture",W._indirectTexture,C),Me.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Me.setValue(N,"batchingColorTexture",W._colorsTexture,C));const on=J.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Xt.update(W,J,sn),(Be||Gt.receiveShadow!==W.receiveShadow)&&(Gt.receiveShadow=W.receiveShadow,Me.setValue(N,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(rn.envMap.value=Nt,rn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&z.environment!==null&&(rn.envMapIntensity.value=z.environmentIntensity),Be&&(Me.setValue(N,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&Eo(rn,ji),ft&&Q.fog===!0&&pt.refreshFogUniforms(rn,ft),pt.refreshMaterialUniforms(rn,Q,U,F,g.state.transmissionRenderTarget[R.id]),lo.upload(N,hi(Gt),rn,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(lo.upload(N,hi(Gt),rn,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(N,"center",W.center),Me.setValue(N,"modelViewMatrix",W.modelViewMatrix),Me.setValue(N,"normalMatrix",W.normalMatrix),Me.setValue(N,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Ye=Q.uniformsGroups;for(let $e=0,Qi=Ye.length;$e<Qi;$e++){const On=Ye[$e];G.update(On,sn),G.bind(On,sn)}}return sn}function Eo(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function To(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,z,J){tt.get(R.texture).__webglTexture=z,tt.get(R.depthTexture).__webglTexture=J;const Q=tt.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){const J=tt.get(R);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0};const yo=N.createFramebuffer();this.setRenderTarget=function(R,z=0,J=0){w=R,y=z,T=J;let Q=!0,W=null,ft=!1,At=!1;if(R){const Nt=tt.get(R);if(Nt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Nt.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if(Nt.__hasExternalTextures)C.rebindTextures(R,tt.get(R.texture).__webglTexture,tt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Bt=R.depthTexture;if(Nt.__boundDepthTexture!==Bt){if(Bt!==null&&tt.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}const Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(At=!0);const qt=tt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?W=qt[z][J]:W=qt[z],ft=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?W=tt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[J]:W=qt,P.copy(R.viewport),O.copy(R.scissor),L=R.scissorTest}else P.copy(nt).multiplyScalar(U).floor(),O.copy(at).multiplyScalar(U).floor(),L=mt;if(J!==0&&(W=yo),j.bindFramebuffer(N.FRAMEBUFFER,W)&&Q&&j.drawBuffers(R,W),j.viewport(P),j.scissor(O),j.setScissorTest(L),ft){const Nt=tt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Nt.__webglTexture,J)}else if(At){const Nt=tt.get(R.texture),Yt=z;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.__webglTexture,J,Yt)}else if(R!==null&&J!==0){const Nt=tt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,J)}E=-1},this.readRenderTargetPixels=function(R,z,J,Q,W,ft,At){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){j.bindFramebuffer(N.FRAMEBUFFER,Pt);try{const Nt=R.texture,Yt=Nt.format,qt=Nt.type;if(!Ut.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Q&&J>=0&&J<=R.height-W&&N.readPixels(z,J,Q,W,Zt.convert(Yt),Zt.convert(qt),ft)}finally{const Nt=w!==null?tt.get(w).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(R,z,J,Q,W,ft,At){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){const Nt=R.texture,Yt=Nt.format,qt=Nt.type;if(!Ut.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-Q&&J>=0&&J<=R.height-W){j.bindFramebuffer(N.FRAMEBUFFER,Pt);const Bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(z,J,Q,W,Zt.convert(Yt),Zt.convert(qt),0);const te=w!==null?tt.get(w).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,te);const pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await od(N,pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.deleteBuffer(Bt),N.deleteSync(pe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,J=0){R.isTexture!==!0&&(Oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);const Q=Math.pow(2,-J),W=Math.floor(R.image.width*Q),ft=Math.floor(R.image.height*Q),At=z!==null?z.x:0,Pt=z!==null?z.y:0;C.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,At,Pt,W,ft),j.unbindTexture()};const Ao=N.createFramebuffer(),bo=N.createFramebuffer();this.copyTextureToTexture=function(R,z,J=null,Q=null,W=0,ft=null){R.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],z=arguments[2],ft=arguments[3]||0,J=null),ft===null&&(W!==0?(Oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=W,W=0):ft=0);let At,Pt,Nt,Yt,qt,Bt,te,pe,Re;const Se=R.isCompressedTexture?R.mipmaps[ft]:R.image;if(J!==null)At=J.max.x-J.min.x,Pt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Yt=J.min.x,qt=J.min.y,Bt=J.isBox3?J.min.z:0;else{const on=Math.pow(2,-W);At=Math.floor(Se.width*on),Pt=Math.floor(Se.height*on),R.isDataArrayTexture?Nt=Se.depth:R.isData3DTexture?Nt=Math.floor(Se.depth*on):Nt=1,Yt=0,qt=0,Bt=0}Q!==null?(te=Q.x,pe=Q.y,Re=Q.z):(te=0,pe=0,Re=0);const ce=Zt.convert(z.format),Gt=Zt.convert(z.type);let Ue;z.isData3DTexture?(C.setTexture3D(z,0),Ue=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Ue=N.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Ue=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);const me=N.getParameter(N.UNPACK_ROW_LENGTH),sn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),zn=N.getParameter(N.UNPACK_SKIP_PIXELS),Be=N.getParameter(N.UNPACK_SKIP_ROWS),ji=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Yt),N.pixelStorei(N.UNPACK_SKIP_ROWS,qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt);const Me=R.isDataArrayTexture||R.isData3DTexture,rn=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){const on=tt.get(R),Ye=tt.get(z),$e=tt.get(on.__renderTarget),Qi=tt.get(Ye.__renderTarget);j.bindFramebuffer(N.READ_FRAMEBUFFER,$e.__webglFramebuffer),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let On=0;On<Nt;On++)Me&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(R).__webglTexture,W,Bt+On),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(z).__webglTexture,ft,Re+On)),N.blitFramebuffer(Yt,qt,At,Pt,te,pe,At,Pt,N.DEPTH_BUFFER_BIT,N.NEAREST);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||tt.has(R)){const on=tt.get(R),Ye=tt.get(z);j.bindFramebuffer(N.READ_FRAMEBUFFER,Ao),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,bo);for(let $e=0;$e<Nt;$e++)Me?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,on.__webglTexture,W,Bt+$e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,on.__webglTexture,W),rn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ye.__webglTexture,ft,Re+$e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ye.__webglTexture,ft),W!==0?N.blitFramebuffer(Yt,qt,At,Pt,te,pe,At,Pt,N.COLOR_BUFFER_BIT,N.NEAREST):rn?N.copyTexSubImage3D(Ue,ft,te,pe,Re+$e,Yt,qt,At,Pt):N.copyTexSubImage2D(Ue,ft,te,pe,Yt,qt,At,Pt);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else rn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ue,ft,te,pe,Re,At,Pt,Nt,ce,Gt,Se.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,ft,te,pe,Re,At,Pt,Nt,ce,Se.data):N.texSubImage3D(Ue,ft,te,pe,Re,At,Pt,Nt,ce,Gt,Se):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,te,pe,At,Pt,ce,Gt,Se.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,te,pe,Se.width,Se.height,ce,Se.data):N.texSubImage2D(N.TEXTURE_2D,ft,te,pe,At,Pt,ce,Gt,Se);N.pixelStorei(N.UNPACK_ROW_LENGTH,me),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,sn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Be),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ji),ft===0&&z.generateMipmaps&&N.generateMipmap(Ue),j.unbindTexture()},this.copyTextureToTexture3D=function(R,z,J=null,Q=null,W=0){return R.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],z=arguments[3],W=arguments[4]||0),Oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,J,Q,W)},this.initRenderTarget=function(R){tt.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),j.unbindTexture()},this.resetState=function(){y=0,T=0,w=null,j.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const ii={MAX_DPR:1.5,MAX_DT:.05,MAX_BLOOD_PARTICLES:1200,MAX_DEBRIS_PIECES:160,MAX_UI_STROKES:4096},Ht={LANE_WIDTH:3.4,CURB_X:8.3,SIDEWALK_OUTER_X:11.6,LANE_CENTERS:[-5.1,-1.7,1.7,5.1],START_LANE_X:5.1,SEGMENT_LENGTH:12},Kt={NARROW_1X1:{id:"NARROW_1X1",curbX:4.2,sidewalkOuterX:7.4,buildingX:8,asphaltHalfWidth:3.4,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:null,rightParkingX:null,roadClass:1,hasDashedLaneDividers:!1},WIDE_PARKING:{id:"WIDE_PARKING",curbX:6,sidewalkOuterX:9.4,buildingX:10,asphaltHalfWidth:6,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:-4.82,rightParkingX:4.82,roadClass:2,hasDashedLaneDividers:!1},WIDE_2X2:{id:"WIDE_2X2",curbX:8.3,sidewalkOuterX:11.6,buildingX:12.2,asphaltHalfWidth:6.8,oncomingLaneXs:[-5.1,-1.7],forwardLaneXs:[1.7,5.1],leftParkingX:null,rightParkingX:null,roadClass:2,hasDashedLaneDividers:!0}},kt={PLAYER_HALF_WIDTH:.86,PLAYER_HALF_LENGTH:1.92,MAX_SPEED_MS:140/3.6,NPC_MAX_SPEED_MS:50/3.6,BRAKE_DECEL_MS2:20.5,BICYCLE:{MASS_KG:1085,LF_M:1.03,LR_M:1.42,IZ_KGM2:1580,CG_HEIGHT_M:.54,MU_FRONT:1.02,MU_REAR:1.09,PACEJKA_B_FRONT:10.2,PACEJKA_B_REAR:15.8,PACEJKA_C:1.32,WHEEL_RADIUS_M:.305,MAX_YAW_RAD:.42,DRIFT_MAX_YAW_RAD:.84,AUTO_STRAIGHT_KD:.55},GEARS:[{maxKmh:28,accelMs2:3.9},{maxKmh:56,accelMs2:3.1},{maxKmh:86,accelMs2:2.45},{maxKmh:114,accelMs2:1.9},{maxKmh:140,accelMs2:1.55}],SHIFT_PAUSE_SEC:.46},si={FOG_DENSITY_BASE:.0085,FOG_DENSITY_KICK_DROP:.0024,WIREFRAME_THICKNESS:1.35,TECHNO_BPM:142},V={WHITE:15923199,HEADLIGHT:16774064,METAL_POLE:9348286,SIGNAL_RED:16720448,SIGNAL_RED_CRUISE:12064816,SIGNAL_RED_DIM:3869716,SIGNAL_RED_GLOW_FILL:11012640,REFLECTOR_RED:8722474,SIGNAL_AMBER:16763938,SIGNAL_AMBER_DIM:3812874,SIGNAL_AMBER_GLOW_FILL:9400330,SIGNAL_GREEN:2293606,SIGNAL_GREEN_DIM:669720,SIGNAL_GREEN_GLOW_FILL:753714,SWIFT_GREEN:2293606,SWIFT_GRILLE:1920308,SWIFT_GLASS:5822719,SWIFT_L_BLUE:2002175,SWIFT_WHITE:15923199,SWIFT_WHEEL:15003644,SWIFT_HEADLIGHT:16774064,SWIFT_PLATE:12767456,NPC_GLASS:4754088,NPC_PLATE_WHITE:9083568,NPC_PLATE_BLUE:2910392,TRAIN_BODY_BLUE:2652392,TRAIN_YELLOW:16763938,TRAIN_BOGIE:9348286,ZABKA_GREEN:1363032,ZABKA_YELLOW:16763938,POCZTA_RED:16720448,POCZTA_YELLOW:16763938,COURIER_UBER:1488986,COURIER_PYSZNE:16742436,COURIER_WOLT:2271487,FOOD_CRUST:16751164,FOOD_CHEESE:16768307,FOOD_RED:16720448,FOOD_LETTUCE:2293606,FOOD_MEAT:12869168,FOOD_RICE:15923199,FOOD_SALMON:16739146,FOOD_NORI:2013300,BLOOD_BRIGHT:16716344,BLOOD_DARK:12060196},wg=10,ol=[{id:"ARCADE",name:"NOCNY ARCADE",curb:3501192,sideRoad:4611194,lineSolid:15134714,busZigzag:16763938,cityKamienica:[3560060,4087692,3100788],cityPrl:[2437984,2899310,2240342],npcCars:[6590650,8030392,5936294,9216184,7110836,9873598],npcWheel:8361132,kukuShirt:[16727438,16742436,16765994,16730698,16753190,16737973,16446184],kukuPants:[9076082,13612164,7235704,10127510,11049868],kukuAccent:[16446184,16742436,16765994,16727438,16732754],kukuScooter:[16769126,16749645,16737955,15919324,13950182],uiWhite:15923199,uiCyan:5822719,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"VECTREX",name:"NEO-VECTREX",curb:8161174,sideRoad:5463145,lineSolid:15923199,busZigzag:16763938,cityKamienica:[5660782,6582400,5002852],cityPrl:[3554632,4212822,3028288],npcCars:[13292770,11977426,14410992,11056324,12766683,15002871],npcWheel:9477291,kukuShirt:[16763938,16750874,16769101,16742164,16757794,16766520,16446694],kukuPants:[7239040,8752537,6054766,10002605,8028815],kukuAccent:[16763938,16750874,16769101,15923199,16742164],kukuScooter:[16763938,16750874,16769101,14476526,15923199],uiWhite:16054783,uiCyan:13688040,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"SODIUM_NIGHT",name:"SODOWE LATARNIE",curb:10252862,sideRoad:7034946,lineSolid:16773334,busZigzag:16758835,cityKamienica:[8017456,9200696,7097386],cityPrl:[5129016,6049602,4471344],npcCars:[11450048,10134704,12765908,9213604,11976392,13686494],npcWheel:8818328,kukuShirt:[2155775,16726200,3713279,13127167,6090495,16735446,15398655],kukuPants:[5073817,5927052,4611456,7110560,5273236],kukuAccent:[2155775,16726200,3713279,15398655,13127167],kukuScooter:[2418431,16729282,5027071,13919999,15135999],uiWhite:16774372,uiCyan:2417919,uiGreen:2293606,uiRed:16721986,uiAmber:16758835}];let El=0;function Rg(){return El}function Ai(){return ol[El]??ol[0]}function Cg(s){const t=ol.length;return El=(s%t+t)%t,Ai()}const fh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Pg=new vl(-1,1,1,-1,0,1);class Ig extends dn{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}}const Lg=new Ig;class Tl{constructor(t){this._mesh=new xt(Lg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Pg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Dg extends Fs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=lr.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Tl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Pc extends Fs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Ng extends Fs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Og{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new re);this._width=n.width,this._height=n.height,e=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dg(fh),this.copyPass.material.blending=Qn,this.clock=new zd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pc!==void 0&&(o instanceof Pc?n=!0:o instanceof Ng&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ug extends Fs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Wt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Fg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ns extends Fs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new re(t.x,t.y):new re(256,256),this.clearColor=new Wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new Ln(r,o,{type:ei});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const p=new Ln(r,o,{type:ei});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=Fg;this.highPassUniforms=lr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=fh;this.copyUniforms=lr.clone(u.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ho,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Wt,this.oldClearAlpha=1,this.basic=new Ml,this.fsQuad=new Tl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ns.BlurDirectionX=new re(1,0);Ns.BlurDirectionY=new re(0,1);const Bg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class kg extends Fs{constructor(){super();const t=Bg;this.uniforms=lr.clone(t.uniforms),this.material=new Bd({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Tl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Uu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Hg{renderer;scene;camera;uiScene;uiCamera;container;composer;bloomPass;postConfig={enabled:!1,bloomStrength:.35,bloomRadius:.25,bloomThreshold:.85};width=1;height=1;uiHalfH=50;uiHalfW=88.89;aspect=16/9;onResizeCallback=null;constructor(t){this.container=t,this.renderer=new bg({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(0,1),this.renderer.autoClear=!1,this.renderer.outputColorSpace=mn,this.renderer.toneMapping=ti,t.appendChild(this.renderer.domElement),this.scene=new jl,this.scene.background=new Wt(0),this.camera=new Tn(54,16/9,.1,245),this.uiScene=new jl,this.uiCamera=new vl(-88.89,88.89,50,-50,-100,100),this.uiCamera.position.set(0,0,10),this.composer=new Og(this.renderer);const e=new Ug(this.scene,this.camera);this.composer.addPass(e),this.bloomPass=new Ns(new re(320,180),this.postConfig.bloomStrength,this.postConfig.bloomRadius,this.postConfig.bloomThreshold),this.bloomPass.enabled=!1,this.composer.addPass(this.bloomPass);const n=new kg;this.composer.addPass(n),window.addEventListener("resize",this.handleResize),this.handleResize()}setResizeCallback(t){this.onResizeCallback=t,t(this.uiHalfW,this.uiHalfH,this.aspect)}setPostProcessing(t){this.postConfig.enabled=t,this.bloomPass.enabled=t}isPostProcessingEnabled(){return this.postConfig.enabled}render(){this.postConfig.enabled?(this.renderer.autoClear=!0,this.composer.render(),this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera)):(this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera))}getDrawCallCount(){return this.renderer.info.render.calls}dispose(){window.removeEventListener("resize",this.handleResize),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}handleResize=()=>{const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&e===this.height)return;this.width=t,this.height=e,this.aspect=t/e;const n=Math.min(window.devicePixelRatio||1,ii.MAX_DPR);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix(),this.uiHalfH=50,this.uiHalfW=this.uiHalfH*this.aspect,this.uiCamera.left=-this.uiHalfW,this.uiCamera.right=this.uiHalfW,this.uiCamera.top=this.uiHalfH,this.uiCamera.bottom=-this.uiHalfH,this.uiCamera.updateProjectionMatrix(),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.setSize(Math.max(1,Math.floor(t*.5)),Math.max(1,Math.floor(e*.5))),this.onResizeCallback&&this.onResizeCallback(this.uiHalfW,this.uiHalfH,this.aspect)}}class Gg{target;keysDown=new Set;activeTouches=new Map;uiButtons=[];clickedButtons=[];pressedKeysQueue=[];uiHalfW=88.89;uiHalfH=50;isTouchMode;brakeZone=null;anyGestureCallback=null;snapshot={steer:0,braking:!1,isTouchMode:!1};constructor(t){this.target=t,this.isTouchMode=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0),this.snapshot.isTouchMode=this.isTouchMode,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),this.target.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}setGestureUnlockCallback(t){this.anyGestureCallback=t}setUiBounds(t,e){this.uiHalfW=t,this.uiHalfH=e}clearButtons(){this.uiButtons.length=0}registerButton(t,e,n,i,r){this.uiButtons.push({id:t,cx:e,cy:n,width:i,height:r})}setBrakeZone(t){this.brakeZone=t}update(){let t=0;(this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"))&&(t-=1),(this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"))&&(t+=1);let e=this.keysDown.has("Space");if(this.activeTouches.size>0){let n=0;for(const i of this.activeTouches.values())i.isBrake?e=!0:n+=i.uiX<0?-1:1;t===0&&n!==0&&(t=n<0?-1:1)}return this.snapshot.steer=t,this.snapshot.braking=e,this.snapshot.isTouchMode=this.isTouchMode,this.snapshot}consumeKey(t){const e=this.pressedKeysQueue.indexOf(t);return e!==-1?(this.pressedKeysQueue.splice(e,1),!0):!1}consumeButton(t){const e=this.clickedButtons.indexOf(t);return e!==-1?(this.clickedButtons.splice(e,1),!0):!1}endFrame(){this.pressedKeysQueue.length=0,this.clickedButtons.length=0}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}clientToUi(t,e){const n=this.target.getBoundingClientRect(),i=Math.max(1,n.width),r=Math.max(1,n.height),o=(t-n.left)/i*2-1,a=1-(e-n.top)/r*2;return{uiX:o*this.uiHalfW,uiY:a*this.uiHalfH}}hitTest(t,e,n){return Math.abs(e-t.cx)<=t.width*.5&&Math.abs(n-t.cy)<=t.height*.5}onKeyDown=t=>{this.anyGestureCallback&&this.anyGestureCallback(),(t.code==="Space"||t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp"||t.code==="ArrowDown")&&t.preventDefault(),this.keysDown.has(t.code)||this.pressedKeysQueue.push(t.code),this.keysDown.add(t.code)};onKeyUp=t=>{this.keysDown.delete(t.code)};onBlur=()=>{this.keysDown.clear(),this.activeTouches.clear()};onPointerDown=t=>{this.anyGestureCallback&&this.anyGestureCallback(),t.pointerType==="touch"&&(this.isTouchMode=!0);const{uiX:e,uiY:n}=this.clientToUi(t.clientX,t.clientY);for(let r=0;r<this.uiButtons.length;r++){const o=this.uiButtons[r];if(o&&this.hitTest(o,e,n)){this.clickedButtons.push(o.id);return}}const i=this.brakeZone!==null&&this.hitTest(this.brakeZone,e,n);(t.pointerType==="touch"||i)&&this.activeTouches.set(t.pointerId,{uiX:e,uiY:n,isBrake:i})};onPointerMove=t=>{const e=this.activeTouches.get(t.pointerId);if(!e)return;const{uiX:n,uiY:i}=this.clientToUi(t.clientX,t.clientY);e.uiX=n,e.uiY=i,this.brakeZone!==null&&(e.isBrake=this.hitTest(this.brakeZone,n,i))};onPointerUp=t=>{this.activeTouches.delete(t.pointerId)}}const zg=25,Wg=.12,Ic=.85,Lc=.78,Vg=kt.GEARS.map(s=>s.maxKmh),Xg=[0,43.65,43.65,51.91,0,43.65,65.41,43.65,0,43.65,58.27,43.65,0,51.91,43.65,38.89],Yg=[174.61,0,207.65,174.61,261.63,174.61,0,311.13,174.61,207.65,233.08,0,261.63,207.65,174.61,155.56],Kg=[1,0,.75,.6,1,.55,0,.9,.8,.6,.95,0,.85,.65,.7,.85],Zg=[.35,.55,0,.75,.35,.5,0,.8,.35,.55,0,.7,.35,.6,0,.85],Dc=[[174.61,207.65,261.63,311.13],[138.59,174.61,207.65,261.63],[155.56,196,233.08,311.13],[130.81,155.56,196,233.08]];function Nc(s){const e=new Float32Array(1024),n=Math.max(1,s),i=Math.PI/180;for(let r=0;r<1024;r++){const o=r*2/1024-1;e[r]=(3+n)*o*20*i/(Math.PI+n*Math.abs(o))}return e}class qg{ctx=null;masterGain=null;compressor=null;musicBus=null;stem0Gain=null;stem1Gain=null;stem2Gain=null;engineBus=null;sfxBus=null;engineSaw=null;engineTri=null;engineSub=null;engineFilter=null;engineOutGain=null;brakeNoiseSrc=null;brakeMainFilter=null;brakeSquealFilter=null;brakeGain=null;noiseBuffer=null;softDriveCurve=Nc(18);hardDriveCurve=Nc(65);bpm=si.TECHNO_BPM;beatDurationSec=60/si.TECHNO_BPM;stepDurationSec=60/si.TECHNO_BPM/4;disposed=!1;muted=!1;musicActive=!1;schedulerTimer=null;schedulerRunning=!1;musicStartTime=0;nextStepTime=0;currentStep=0;beatIndexOffset=0;fallbackElapsed=0;hasTriggeredFirstBeat=!1;kickEnergy=0;beatIndex=0;barIndex=0;beatPhase=0;lastSpeedKmh=0;unlock(){if(this.disposed||typeof window>"u")return;if(this.ctx===null){const e=window,n=window.AudioContext??e.webkitAudioContext;if(!n)return;try{this.ctx=new n}catch{return}this.buildAudioGraph(this.ctx)}const t=this.ctx;t.state==="suspended"?t.resume().then(()=>{this.disposed||this.musicActive&&!this.schedulerRunning&&this.startScheduler()}).catch(()=>{}):this.musicActive&&!this.schedulerRunning&&this.startScheduler()}setMusicActive(t){if(!(this.disposed||this.musicActive===t)){if(this.musicActive=t,t){if(this.hasTriggeredFirstBeat=!1,this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(Lc,e,.06),this.ctx.state==="running"&&this.startScheduler()}}else if(this.stopScheduler(),this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(0,e,.08)}}}setMuted(t){if(this.muted=t,this.ctx!==null&&this.masterGain!==null){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(t?0:Ic,e,.025)}}isMuted(){return this.muted}update(t,e,n,i,r,o,a=0){if(this.disposed)return;const l=Math.max(0,Math.min(t,.1)),c=Math.max(0,e);this.lastSpeedKmh=c,this.updateBeatClock(l);const u=this.ctx;if(u===null||u.state!=="running")return;this.musicActive&&(this.schedulerRunning?this.scheduleAhead():this.startScheduler());const d=u.currentTime;this.updateMusicStems(d,c),this.updateEngineSound(d,c,n,i,o),this.updateBrakeSound(d,c,r,a)}getBeatState(){return{kickEnergy:this.kickEnergy,beatIndex:this.beatIndex,barIndex:this.barIndex,beatPhase:this.beatPhase,bpm:this.bpm}}playSeatbeltClick(){const t=this.getReadyContext();if(t===null||this.sfxBus===null||this.noiseBuffer===null)return;const e=t.currentTime+.002;this.triggerMetallicPing(t,this.sfxBus,e,2350,.032,.22),this.triggerNoiseBurst(t,this.sfxBus,e,.018,4200,"highpass",1.2,.16);const n=e+.024;this.triggerMetallicPing(t,this.sfxBus,n,3950,.042,.3),this.triggerMetallicPing(t,this.sfxBus,n,1420,.035,.18),this.triggerNoiseBurst(t,this.sfxBus,n,.024,5200,"bandpass",2.4,.26)}playIgnitionStart(){const t=this.getReadyContext();if(t===null||this.sfxBus===null||this.noiseBuffer===null)return;const e=t.currentTime+.005,n=4,i=.125;for(let u=0;u<n;u++){const d=e+u*i,h=t.createOscillator(),p=t.createBiquadFilter(),m=t.createGain();h.type="sawtooth";const f=78+u*7;h.frequency.setValueAtTime(f,d),h.frequency.exponentialRampToValueAtTime(f*1.48,d+.055),h.frequency.exponentialRampToValueAtTime(f*.92,d+.105),p.type="bandpass",p.frequency.setValueAtTime(420+u*55,d),p.Q.setValueAtTime(2.6,d),m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(.24,d+.018),m.gain.exponentialRampToValueAtTime(1e-4,d+.108),m.gain.linearRampToValueAtTime(0,d+.114),h.connect(p),p.connect(m),m.connect(this.sfxBus),h.start(d),h.stop(d+.12),this.triggerNoiseBurst(t,this.sfxBus,d,.085,1650+u*90,"bandpass",3.5,.1)}const r=e+n*i-.02,o=t.createOscillator(),a=t.createOscillator(),l=t.createBiquadFilter(),c=t.createGain();o.type="sawtooth",o.frequency.setValueAtTime(52,r),o.frequency.exponentialRampToValueAtTime(112,r+.14),o.frequency.exponentialRampToValueAtTime(42,r+.42),a.type="triangle",a.frequency.setValueAtTime(34,r),a.frequency.exponentialRampToValueAtTime(64,r+.14),a.frequency.exponentialRampToValueAtTime(30,r+.42),l.type="lowpass",l.frequency.setValueAtTime(260,r),l.frequency.exponentialRampToValueAtTime(920,r+.13),l.frequency.exponentialRampToValueAtTime(240,r+.42),l.Q.setValueAtTime(2.2,r),c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(.32,r+.06),c.gain.exponentialRampToValueAtTime(1e-4,r+.43),c.gain.linearRampToValueAtTime(0,r+.45),o.connect(l),a.connect(l),l.connect(c),c.connect(this.sfxBus),o.start(r),a.start(r),o.stop(r+.46),a.stop(r+.46)}playKukuriniarzHit(){const t=this.getReadyContext();if(t===null||this.sfxBus===null||this.noiseBuffer===null)return;const e=t.currentTime+.002,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(210,e),n.frequency.exponentialRampToValueAtTime(52,e+.11),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.52,e+.005),i.gain.exponentialRampToValueAtTime(1e-4,e+.14),i.gain.linearRampToValueAtTime(0,e+.15),n.connect(i),i.connect(this.sfxBus),n.start(e),n.stop(e+.16);const r=t.createBufferSource();r.buffer=this.noiseBuffer;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1450,e),o.frequency.exponentialRampToValueAtTime(340,e+.09),o.Q.setValueAtTime(2.8,e);const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.55,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+.11),a.gain.linearRampToValueAtTime(0,e+.12),r.connect(o),o.connect(a),a.connect(this.sfxBus),r.start(e,Math.random()*.5,.13);const l=e+.014;this.triggerNoiseBurst(t,this.sfxBus,l,.18,2800,"bandpass",1.8,.36);const c=[740,1290,2180,3420];for(let u=0;u<c.length;u++){const d=c[u]??1200,h=l+u*.019;this.triggerMetallicPing(t,this.sfxBus,h,d,.09+u*.015,.15)}}playKukuriniarzBump(t=.6){const e=this.getReadyContext();if(e===null||this.sfxBus===null||this.noiseBuffer===null)return;const n=Math.max(.18,Math.min(1,t)),i=e.currentTime+.002,r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.setValueAtTime(165+n*45,i),r.frequency.exponentialRampToValueAtTime(62,i+.075),o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(.32*n,i+.004),o.gain.exponentialRampToValueAtTime(1e-4,i+.09),o.gain.linearRampToValueAtTime(0,i+.096),r.connect(o),o.connect(this.sfxBus),r.start(i),r.stop(i+.1),this.triggerNoiseBurst(e,this.sfxBus,i+.008,.075,1900,"bandpass",2.2,.16*n),this.triggerMetallicPing(e,this.sfxBus,i+.01,980+Math.random()*260,.055,.12*n),this.triggerMetallicPing(e,this.sfxBus,i+.032,1680+Math.random()*340,.048,.09*n)}playCrash(t=!1){const e=this.getReadyContext();if(e===null||this.sfxBus===null||this.noiseBuffer===null)return;const n=e.currentTime+.002,i=e.createOscillator(),r=e.createGain();i.type="sine",i.frequency.setValueAtTime(t?92:135,n),i.frequency.exponentialRampToValueAtTime(t?24:34,n+(t?.65:.36)),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(t?.9:.72,n+.006),r.gain.exponentialRampToValueAtTime(1e-4,n+(t?.75:.42)),r.gain.linearRampToValueAtTime(0,n+(t?.78:.44)),i.connect(r),r.connect(this.sfxBus),i.start(n),i.stop(n+(t?.8:.46));const o=e.createBufferSource();o.buffer=this.noiseBuffer;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(3400,n),a.frequency.exponentialRampToValueAtTime(380,n+(t?.72:.48)),a.Q.setValueAtTime(1.5,n);const l=e.createWaveShaper();l.curve=this.hardDriveCurve;const c=e.createGain(),u=t?.76:.5;c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(t?.72:.58,n+.008),c.gain.exponentialRampToValueAtTime(1e-4,n+u),c.gain.linearRampToValueAtTime(0,n+u+.02),o.connect(a),a.connect(l),l.connect(c),c.connect(this.sfxBus),o.start(n,0,u+.04);const d=[4100,5350,6200,4800,7100,5900];for(let h=0;h<d.length;h++){const p=d[h]??5e3,m=n+.02+h*.032;this.triggerMetallicPing(e,this.sfxBus,m,p,.075,.11),this.triggerNoiseBurst(e,this.sfxBus,m,.045,p,"bandpass",5,.14)}if(t){const h=n+.06,p=.85,m=[110,138.59,164.81],f=e.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(760,h),f.frequency.exponentialRampToValueAtTime(340,h+p),f.Q.setValueAtTime(2,h);const _=e.createWaveShaper();_.curve=this.softDriveCurve;const g=e.createGain();g.gain.setValueAtTime(1e-4,h),g.gain.linearRampToValueAtTime(.32,h+.045),g.gain.setValueAtTime(.28,h+p*.65),g.gain.exponentialRampToValueAtTime(1e-4,h+p),g.gain.linearRampToValueAtTime(0,h+p+.02),f.connect(_),_.connect(g),g.connect(this.sfxBus);for(const S of m){const x=e.createOscillator();x.type="sawtooth",x.frequency.setValueAtTime(S,h),x.frequency.linearRampToValueAtTime(S*.965,h+p),x.connect(f),x.start(h),x.stop(h+p+.03)}}}playBarrierSnap(){const t=this.getReadyContext();if(t===null||this.sfxBus===null||this.noiseBuffer===null)return;const e=t.currentTime+.002;this.triggerNoiseBurst(t,this.sfxBus,e,.065,1350,"bandpass",1.6,.56),this.triggerNoiseBurst(t,this.sfxBus,e+.018,.05,2900,"bandpass",2.2,.34);const n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(115,e+.075),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.42,e+.003),i.gain.exponentialRampToValueAtTime(1e-4,e+.09),i.gain.linearRampToValueAtTime(0,e+.1),n.connect(i),i.connect(this.sfxBus),n.start(e),n.stop(e+.11),this.triggerMetallicPing(t,this.sfxBus,e+.01,960,.16,.22),this.triggerMetallicPing(t,this.sfxBus,e+.015,1840,.12,.14)}playRailwayPing(){const t=this.getReadyContext();if(t===null||this.sfxBus===null||this.noiseBuffer===null)return;const e=t.currentTime+.002,n=[{freq:880,gain:.24,decay:.44},{freq:1765,gain:.15,decay:.34},{freq:2435,gain:.11,decay:.24},{freq:3290,gain:.07,decay:.16}];for(const i of n)this.triggerMetallicPing(t,this.sfxBus,e,i.freq,i.decay,i.gain);this.triggerNoiseBurst(t,this.sfxBus,e,.014,4800,"highpass",1,.12)}dispose(){if(this.disposed)return;this.disposed=!0,this.musicActive=!1,this.stopScheduler();const t=[this.engineSaw,this.engineTri,this.engineSub,this.brakeNoiseSrc];for(const n of t)if(n!==null){try{n.stop()}catch{}try{n.disconnect()}catch{}}const e=[this.engineFilter,this.engineOutGain,this.brakeMainFilter,this.brakeSquealFilter,this.brakeGain,this.stem0Gain,this.stem1Gain,this.stem2Gain,this.musicBus,this.engineBus,this.sfxBus,this.compressor,this.masterGain];for(const n of e)if(n!==null)try{n.disconnect()}catch{}if(this.ctx!==null){const n=this.ctx;this.ctx=null,n.close().catch(()=>{})}this.engineSaw=null,this.engineTri=null,this.engineSub=null,this.engineFilter=null,this.engineOutGain=null,this.brakeNoiseSrc=null,this.brakeMainFilter=null,this.brakeSquealFilter=null,this.brakeGain=null,this.stem0Gain=null,this.stem1Gain=null,this.stem2Gain=null,this.musicBus=null,this.engineBus=null,this.sfxBus=null,this.compressor=null,this.masterGain=null,this.noiseBuffer=null}buildAudioGraph(t){const e=Math.floor(t.sampleRate*2),n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let O=0;O<e;O++)i[O]=Math.random()*2-1;this.noiseBuffer=n;const r=t.createGain();r.gain.value=this.muted?0:Ic;const o=t.createDynamicsCompressor();o.threshold.value=-10,o.knee.value=12,o.ratio.value=6,o.attack.value=.004,o.release.value=.14,r.connect(o),o.connect(t.destination),this.masterGain=r,this.compressor=o;const a=t.createGain();a.gain.value=this.musicActive?Lc:0,a.connect(r);const l=t.createGain();l.gain.value=.92,l.connect(a);const c=t.createGain();c.gain.value=0,c.connect(a);const u=t.createGain();u.gain.value=0,u.connect(a),this.musicBus=a,this.stem0Gain=l,this.stem1Gain=c,this.stem2Gain=u;const d=t.createGain();d.gain.value=.85,d.connect(r),this.engineBus=d;const h=t.createGain();h.gain.value=.95,h.connect(r),this.sfxBus=h;const p=t.createOscillator();p.type="sawtooth",p.frequency.value=30;const m=t.createGain();m.gain.value=.36;const f=t.createOscillator();f.type="triangle",f.frequency.value=60;const _=t.createGain();_.gain.value=.44;const g=t.createOscillator();g.type="sine",g.frequency.value=18;const S=t.createGain();S.gain.value=.42;const x=t.createBiquadFilter();x.type="lowpass",x.frequency.value=210,x.Q.value=2.4;const M=t.createWaveShaper();M.curve=this.softDriveCurve,M.oversample="2x";const b=t.createGain();b.gain.value=0,p.connect(m),f.connect(_),g.connect(S),m.connect(x),_.connect(x),S.connect(x),x.connect(M),M.connect(b),b.connect(d),p.start(),f.start(),g.start(),this.engineSaw=p,this.engineTri=f,this.engineSub=g,this.engineFilter=x,this.engineOutGain=b;const y=t.createBufferSource();y.buffer=n,y.loop=!0;const T=t.createBiquadFilter();T.type="bandpass",T.frequency.value=1150,T.Q.value=1.4;const w=t.createGain();w.gain.value=.72;const E=t.createBiquadFilter();E.type="bandpass",E.frequency.value=3150,E.Q.value=11;const v=t.createGain();v.gain.value=.28;const P=t.createGain();P.gain.value=0,y.connect(T),T.connect(w),w.connect(P),y.connect(E),E.connect(v),v.connect(P),P.connect(d),y.start(),this.brakeNoiseSrc=y,this.brakeMainFilter=T,this.brakeSquealFilter=E,this.brakeGain=P}getReadyContext(){return this.disposed||this.ctx===null?null:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx)}startScheduler(){if(this.disposed||this.ctx===null||this.schedulerRunning)return;const t=this.ctx.currentTime;this.beatIndexOffset=this.beatIndex+(this.hasTriggeredFirstBeat?1:0),this.musicStartTime=t+.03,this.nextStepTime=this.musicStartTime,this.currentStep=0,this.schedulerRunning=!0,this.scheduleAhead(),typeof window<"u"&&this.schedulerTimer===null&&(this.schedulerTimer=window.setInterval(()=>{this.scheduleAhead()},zg))}stopScheduler(){this.schedulerRunning=!1,this.schedulerTimer!==null&&typeof window<"u"&&(window.clearInterval(this.schedulerTimer),this.schedulerTimer=null)}scheduleAhead(){const t=this.ctx;if(this.disposed||!this.musicActive||!this.schedulerRunning||t===null||t.state!=="running")return;const e=t.currentTime;for(this.nextStepTime<e-.25&&(this.beatIndexOffset=this.beatIndex+1,this.musicStartTime=e+.02,this.nextStepTime=this.musicStartTime,this.currentStep=0);this.nextStepTime<e+Wg;)this.scheduleStep(t,this.currentStep,this.nextStepTime),this.nextStepTime+=this.stepDurationSec,this.currentStep++}scheduleStep(t,e,n){const i=e%16,r=Math.floor(e/16)%4;if(this.stem0Gain!==null){if(i%4===0)this.triggerKick(t,this.stem0Gain,n);else if(i%4===2||i%4===3){const o=i%4===2?.28:.18,a=r===3&&i>=12?38.89:43.65;this.triggerSubRumble(t,this.stem0Gain,n,a,o)}}if(this.stem1Gain!==null&&(this.lastSpeedKmh>.5||this.stem1Gain.gain.value>.005)){const o=Zg[i]??0;o>0&&this.triggerHiHat(t,this.stem1Gain,n,!1,o*.24),i%4===2&&this.triggerHiHat(t,this.stem1Gain,n,!0,.28);const a=Xg[i]??0;if(a>0){const l=r===2?.8909:1;this.triggerBassPulse(t,this.stem1Gain,n,a*l,i%2===1)}}if(this.stem2Gain!==null&&(this.lastSpeedKmh>=42||this.stem2Gain.gain.value>.005)){if(i%2===0){const c=i%4===2?.22:.11;this.triggerRide(t,this.stem2Gain,n,c)}const o=Yg[i]??0,a=Kg[i]??0;if(o>0&&a>0&&this.triggerAcidArp(t,this.stem2Gain,n,o,a,r),i===0||i===6||i===11||r%2===1&&i===14){const c=Dc[r]??Dc[0];c!==void 0&&this.triggerChordStab(t,this.stem2Gain,n,c,i===0?.24:.17)}}}triggerKick(t,e,n){const i=t.createOscillator(),r=t.createGain(),o=t.createWaveShaper();o.curve=this.softDriveCurve,i.type="sine",i.frequency.setValueAtTime(165,n),i.frequency.exponentialRampToValueAtTime(52,n+.042),i.frequency.exponentialRampToValueAtTime(41,n+.24),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.95,n+.003),r.gain.exponentialRampToValueAtTime(.32,n+.085),r.gain.exponentialRampToValueAtTime(1e-4,n+.29),r.gain.linearRampToValueAtTime(0,n+.305),i.connect(o),o.connect(r),r.connect(e),i.start(n),i.stop(n+.315),this.noiseBuffer!==null&&this.triggerNoiseBurst(t,e,n,.011,2100,"bandpass",1.8,.24)}triggerSubRumble(t,e,n,i,r){const o=t.createOscillator(),a=t.createBiquadFilter(),l=t.createGain();o.type="triangle",o.frequency.setValueAtTime(i,n),a.type="lowpass",a.frequency.setValueAtTime(115,n),a.Q.setValueAtTime(1.2,n);const c=this.stepDurationSec*.95;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(r,n+.014),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.008),o.connect(a),a.connect(l),l.connect(e),o.start(n),o.stop(n+c+.015)}triggerHiHat(t,e,n,i,r){if(this.noiseBuffer===null)return;const o=t.createBufferSource();o.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(i?6800:8800,n),a.Q.setValueAtTime(i?1.4:.9,n);const l=t.createGain(),c=i?.145:.038;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(r,n+.002),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.005),o.connect(a),a.connect(l),l.connect(e),o.start(n,Math.random()*1.2,c+.015)}triggerBassPulse(t,e,n,i,r){const o=t.createOscillator(),a=t.createBiquadFilter(),l=t.createGain();o.type="sawtooth",o.frequency.setValueAtTime(i,n),a.type="lowpass",a.Q.setValueAtTime(r?5.2:3.2,n),a.frequency.setValueAtTime(r?980:620,n),a.frequency.exponentialRampToValueAtTime(140,n+this.stepDurationSec*.88);const c=this.stepDurationSec*.9,u=r?.34:.24;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(u,n+.006),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.006),o.connect(a),a.connect(l),l.connect(e),o.start(n),o.stop(n+c+.012)}triggerAcidArp(t,e,n,i,r,o){const a=t.createOscillator(),l=t.createBiquadFilter(),c=t.createGain();a.type="sawtooth",a.frequency.setValueAtTime(i,n);const u=1+o*.14,d=(950+r*1650)*u;l.type="lowpass",l.Q.setValueAtTime(8.5,n),l.frequency.setValueAtTime(Math.min(4800,d),n),l.frequency.exponentialRampToValueAtTime(240,n+this.stepDurationSec*.85);const h=this.stepDurationSec*.88;c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(.16*r,n+.005),c.gain.exponentialRampToValueAtTime(1e-4,n+h),c.gain.linearRampToValueAtTime(0,n+h+.005),a.connect(l),l.connect(c),c.connect(e),a.start(n),a.stop(n+h+.012)}triggerChordStab(t,e,n,i,r){const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1450,n),o.frequency.exponentialRampToValueAtTime(360,n+.19),o.Q.setValueAtTime(2.4,n);const a=t.createGain(),l=.21;a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(r,n+.007),a.gain.exponentialRampToValueAtTime(1e-4,n+l),a.gain.linearRampToValueAtTime(0,n+l+.01),o.connect(a),a.connect(e);for(let c=0;c<i.length;c++){const u=i[c]??174.61,d=t.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(u,n),d.detune.setValueAtTime((c-1.5)*6,n),d.connect(o),d.start(n),d.stop(n+l+.018)}}triggerRide(t,e,n,i){if(this.noiseBuffer===null)return;const r=t.createBufferSource();r.buffer=this.noiseBuffer;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(7600,n),o.Q.setValueAtTime(2.6,n);const a=t.createGain(),l=.15;a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(i,n+.003),a.gain.exponentialRampToValueAtTime(1e-4,n+l),a.gain.linearRampToValueAtTime(0,n+l+.005),r.connect(o),o.connect(a),a.connect(e),r.start(n,Math.random()*1.2,l+.012),this.triggerMetallicPing(t,e,n,5420,.09,i*.25)}triggerNoiseBurst(t,e,n,i,r,o,a,l){if(this.noiseBuffer===null)return;const c=t.createBufferSource();c.buffer=this.noiseBuffer;const u=t.createBiquadFilter();u.type=o,u.frequency.setValueAtTime(r,n),u.Q.setValueAtTime(a,n);const d=t.createGain(),h=Math.max(.008,i);d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(l,n+Math.min(.004,h*.25)),d.gain.exponentialRampToValueAtTime(1e-4,n+h),d.gain.linearRampToValueAtTime(0,n+h+.005),c.connect(u),u.connect(d),d.connect(e);const p=Math.max(0,this.noiseBuffer.duration-h-.05);c.start(n,Math.random()*p,h+.015)}triggerMetallicPing(t,e,n,i,r,o){const a=t.createOscillator(),l=t.createGain(),c=Math.max(.015,r);a.type="sine",a.frequency.setValueAtTime(i,n),l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(o,n+.002),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.005),a.connect(l),l.connect(e),a.start(n),a.stop(n+c+.012)}updateBeatClock(t){if(!this.musicActive){this.kickEnergy*=Math.exp(-t*14),this.kickEnergy<5e-4&&(this.kickEnergy=0);return}const e=this.ctx;if(e!==null&&e.state==="running"&&this.schedulerRunning){const o=e.currentTime-this.musicStartTime;if(o>=0){const a=o/this.beatDurationSec,l=Math.floor(a),c=this.beatIndexOffset+l,u=a-l;!this.hasTriggeredFirstBeat||c>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,c),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,u));return}}this.fallbackElapsed+=t;const n=this.fallbackElapsed/this.beatDurationSec,i=Math.floor(n),r=n-i;!this.hasTriggeredFirstBeat||i>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,i),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,r))}updateMusicStems(t,e){if(this.stem0Gain===null||this.stem1Gain===null||this.stem2Gain===null)return;const n=this.musicActive?.92:0,i=this.musicActive&&e>1?.85:0,r=this.musicActive&&e>=50?.78:0;this.stem0Gain.gain.setTargetAtTime(n,t,.12),this.stem1Gain.gain.setTargetAtTime(i,t,.35),this.stem2Gain.gain.setTargetAtTime(r,t,.45)}updateEngineSound(t,e,n,i,r){if(this.engineSaw===null||this.engineTri===null||this.engineSub===null||this.engineFilter===null||this.engineOutGain===null)return;if(!r){this.engineOutGain.gain.setTargetAtTime(0,t,.08);return}const o=Math.max(1,Math.min(5,Math.round(n))),a=Vg[o-1]??140,l=Math.max(0,Math.min(1.06,e/a)),c=880,u=5520,d=i?.86:1,h=(c+(l*.78+l*l*.22)*u)*d,p=Math.max(24,h/60*2),m=i?.075:.045;this.engineSaw.frequency.setTargetAtTime(p,t,m),this.engineTri.frequency.setTargetAtTime(p*2,t,m),this.engineSub.frequency.setTargetAtTime(p*.5,t,m);const f=Math.min(1,(h-c)/u),_=190+f*1180,g=i?_*.52:_;this.engineFilter.frequency.setTargetAtTime(g,t,.05);const S=.14+f*.12,x=i?S*.32:S;this.engineOutGain.gain.setTargetAtTime(x,t,i?.025:.06)}updateBrakeSound(t,e,n,i){if(this.brakeGain===null||this.brakeMainFilter===null||this.brakeSquealFilter===null)return;const r=Math.max(0,Math.min(1,i)),o=n&&e>8,a=r>.08&&e>18;if(o||a){const l=Math.min(1,Math.max(0,(e-8)/85)),c=o?.035+l*.11:0,u=a?r*(.04+l*.065):0,d=Math.max(c,u),h=o?850+l*950:1250+l*800,p=o?2650+l*1100:2950+r*750;this.brakeMainFilter.frequency.setTargetAtTime(h,t,.06),this.brakeSquealFilter.frequency.setTargetAtTime(p,t,.06),this.brakeGain.gain.setTargetAtTime(d,t,.05)}else this.brakeGain.gain.setTargetAtTime(0,t,.045)}}const $g=`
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
`,Jg=`
uniform float u_kickPulse;
uniform float u_fogDensity;
uniform float u_thickness;
uniform vec3 u_color;
uniform vec3 u_fillColor;
uniform float u_kickWeight;
uniform float u_thicknessScale;

in vec3 v_bary;
flat in vec3 v_edgeMask;
in float v_dist;

#if defined(WIREFRAME_INSTANCED_COLOR) || defined(USE_INSTANCING_COLOR)
in vec3 v_instanceColor;
#endif

out vec4 fragColor;

vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}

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
`;function jg(){return{u_kickPulse:{value:0},u_fogDensity:{value:si.FOG_DENSITY_BASE},u_thickness:{value:si.WIREFRAME_THICKNESS},u_resolution:{value:new re(1280,720)}}}function Qg(s,t){s.u_kickPulse.value=t,s.u_fogDensity.value=Math.max(.004,si.FOG_DENSITY_BASE-t*si.FOG_DENSITY_KICK_DROP)}function al(s,t,e){const n=e?.fillColor??0,i=e?.kickWeight??1,r=e?.thicknessScale??1,o=e?.instanced??!1,a=e?.instancedColor??!1,l=e?.doubleSide??!1,c={};o&&(c.WIREFRAME_INSTANCED=1),a&&(c.WIREFRAME_INSTANCED_COLOR=1);const u=new Ne({glslVersion:yi,vertexShader:$g,fragmentShader:Jg,defines:c,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_color:{value:new Wt(s)},u_fillColor:{value:new Wt(n)},u_kickWeight:{value:i},u_thicknessScale:{value:r}},side:l?gn:Dn,transparent:!1,depthTest:!0,depthWrite:!0});return u.uniforms.u_kickPulse=t.u_kickPulse,u.uniforms.u_fogDensity=t.u_fogDensity,u.uniforms.u_thickness=t.u_thickness,u}const t_=`
out float v_dist;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  v_dist = length(mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`,e_=`
uniform float u_fogDensity;
uniform vec3 u_fillColor;
uniform float u_useFill;

in float v_dist;
out vec4 fragColor;

vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}

void main() {
  if (u_useFill < 0.5) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  float fogFactor = exp(-u_fogDensity * v_dist);
  vec3 finalSrgb = clamp(linearToSrgb(u_fillColor), 0.0, 1.0) * fogFactor;
  fragColor = vec4(finalSrgb, 1.0);
}
`,n_=`
in vec3 a_p0;
in vec3 a_p1;
#ifdef SDF_PER_INSTANCE_COLOR
in vec3 a_color;
in float a_thicknessScale;
in float a_maxDist;
flat out vec3 v_color;
flat out float v_maxDist;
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

  #ifdef SDF_FACE_Z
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
`,i_=`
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

vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}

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
`;function be(s,t,e=!1,n=!1){const i=new Ne({glslVersion:yi,vertexShader:t_,fragmentShader:e_,uniforms:{u_fogDensity:t.u_fogDensity,u_fillColor:{value:new Wt(s)},u_useFill:{value:n?1:0}},side:e?gn:Dn,transparent:!1,depthTest:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:3});return i.uniforms.u_fogDensity=t.u_fogDensity,i}function ge(s,t,e){const n=e?.kickWeight??1,i=e?.thicknessScale??1,r=e?.maxDist??0,o={};e?.perInstanceColor&&(o.SDF_PER_INSTANCE_COLOR=1),e?.faceZ!==void 0&&(o.SDF_FACE_Z=1),e?.blendMax&&(o.SDF_BLEND_MAX=1);const a=new Ne({glslVersion:yi,vertexShader:n_,fragmentShader:i_,defines:o,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Wt(s)},u_kickWeight:{value:n},u_thicknessScale:{value:i},u_maxDist:{value:r},u_faceZ:{value:e?.faceZ??1}},side:gn,transparent:!0,depthTest:!0,depthWrite:!1});return e?.blendMax&&(a.blending=Pu,a.blendEquation=_a,a.blendSrc=er,a.blendDst=er,a.blendEquationAlpha=_a,a.blendSrcAlpha=er,a.blendDstAlpha=er),a.uniforms.u_kickPulse=t.u_kickPulse,a.uniforms.u_fogDensity=t.u_fogDensity,a.uniforms.u_thickness=t.u_thickness,a.uniforms.u_resolution=t.u_resolution,a}const s_=`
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
`,r_=`
uniform float u_kickPulse;
uniform float u_fogDensity;
uniform vec3 u_color;
uniform float u_kickWeight;

in float v_dist;
#ifdef HULL_PER_VERTEX_COLOR
in vec3 v_color;
#endif
out vec4 fragColor;

vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}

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
`;function yl(s,t,e){const n=e?.kickWeight??1,i=e?.thicknessScale??1,r={};e?.perVertexColor&&(r.HULL_PER_VERTEX_COLOR=1);const o=new Ne({glslVersion:yi,vertexShader:s_,fragmentShader:r_,defines:r,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Wt(s)},u_kickWeight:{value:n},u_thicknessScale:{value:i}},side:en,transparent:!1,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:6});return o.uniforms.u_kickPulse=t.u_kickPulse,o.uniforms.u_fogDensity=t.u_fogDensity,o.uniforms.u_thickness=t.u_thickness,o.uniforms.u_resolution=t.u_resolution,o}const o_=-24,Br=.03,a_=.36,Oc=.64,l_=.45,c_=72,u_=.8,h_=.65,d_=`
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
`,f_=`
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
`;function Uc(){if(typeof window>"u")return 720;const s=Math.min(window.devicePixelRatio||1,ii.MAX_DPR);return Math.max(240,window.innerHeight*s)}class p_{points;maxParticles;geometry;material;positions;velocities;lifeSec;invMaxLife;lifeNorm;sizes;styles;colors;posAttr;lifeAttr;sizeAttr;styleAttr;colorAttr;viewportHeightUniform;brightR;brightG;brightB;darkR;darkG;darkB;writeCursor=0;hasActiveParticles=!1;handleResize=()=>{this.viewportHeightUniform.value=Uc()};constructor(t,e=ii.MAX_BLOOD_PARTICLES){this.maxParticles=Math.max(1,e);const n=new Wt(V.BLOOD_BRIGHT),i=new Wt(V.BLOOD_DARK);this.brightR=n.r,this.brightG=n.g,this.brightB=n.b,this.darkR=i.r,this.darkG=i.g,this.darkB=i.b,this.positions=new Float32Array(this.maxParticles*3),this.velocities=new Float32Array(this.maxParticles*3),this.lifeSec=new Float32Array(this.maxParticles),this.invMaxLife=new Float32Array(this.maxParticles),this.lifeNorm=new Float32Array(this.maxParticles),this.sizes=new Float32Array(this.maxParticles),this.styles=new Float32Array(this.maxParticles),this.colors=new Float32Array(this.maxParticles*3),this.posAttr=new Ve(this.positions,3),this.lifeAttr=new Ve(this.lifeNorm,1),this.sizeAttr=new Ve(this.sizes,1),this.styleAttr=new Ve(this.styles,1),this.colorAttr=new Ve(this.colors,3),this.posAttr.setUsage(Ti),this.lifeAttr.setUsage(Ti),this.sizeAttr.setUsage(Ti),this.styleAttr.setUsage(Ti),this.colorAttr.setUsage(Ti),this.geometry=new dn,this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("aLife",this.lifeAttr),this.geometry.setAttribute("aSize",this.sizeAttr),this.geometry.setAttribute("aStyle",this.styleAttr),this.geometry.setAttribute("aColor",this.colorAttr),this.viewportHeightUniform={value:Uc()},this.material=new Ne({glslVersion:yi,vertexShader:d_,fragmentShader:f_,uniforms:{u_fogDensity:t.u_fogDensity,u_kickPulse:t.u_kickPulse,u_thickness:t.u_thickness,u_viewportHeight:this.viewportHeightUniform},depthTest:!0,depthWrite:!1,transparent:!0}),this.material.uniforms.u_fogDensity=t.u_fogDensity,this.material.uniforms.u_kickPulse=t.u_kickPulse,this.material.uniforms.u_thickness=t.u_thickness,this.material.uniforms.u_viewportHeight=this.viewportHeightUniform,this.points=new Fd(this.geometry,this.material),this.points.frustumCulled=!1,typeof window<"u"&&window.addEventListener("resize",this.handleResize,{passive:!0})}spawnSpray(t,e,n,i,r,o,a=c_){const l=Math.min(Math.max(0,a|0),this.maxParticles);if(l===0)return;const c=Math.hypot(r,o),u=c>1e-4?r/c:0,d=c>1e-4?o/c:-1,h=-d,p=u,m=Math.max(4,Math.min(i,42)),f=3.8+m*.68,_=2.8+m*.28,g=this.maxParticles;for(let S=0;S<l;S++){const x=this.writeCursor;this.writeCursor=x+1>=g?0:x+1;const M=x*3,b=(Math.random()-.5)*.48+u*.15,y=(Math.random()-.35)*.55,T=(Math.random()-.5)*.48+d*.15,w=e+y;this.positions[M]=t+b,this.positions[M+1]=w<Br?Br:w,this.positions[M+2]=n+T;let E,v,P;if(Math.random()<.78){const B=(Math.random()-.5+(Math.random()-.5))*1.15,I=Math.cos(B),D=Math.sin(B),F=f*(.48+Math.random()*.92);E=(u*I+h*D)*F,P=(d*I+p*D)*F,v=2.4+Math.random()*(5.4+m*.2)}else{const B=Math.random()*Math.PI*2,I=_*(.35+Math.random()*.85),D=m*(.28+Math.random()*.25);E=Math.cos(B)*I+u*D,P=Math.sin(B)*I+d*D,v=2.8+Math.random()*(6+m*.16)}this.velocities[M]=E,this.velocities[M+1]=v,this.velocities[M+2]=P;const O=.65+Math.random()*.95;this.lifeSec[x]=O,this.invMaxLife[x]=1/O,this.lifeNorm[x]=1,this.sizes[x]=.06+Math.random()*.13;const L=.05+Math.random()*.85;this.styles[x]=Math.random()<u_?L:-L,Math.random()<h_?(this.colors[M]=this.brightR,this.colors[M+1]=this.brightG,this.colors[M+2]=this.brightB):(this.colors[M]=this.darkR,this.colors[M+1]=this.darkG,this.colors[M+2]=this.darkB)}this.hasActiveParticles=!0,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.styleAttr.needsUpdate=!0,this.colorAttr.needsUpdate=!0}update(t,e){if(!this.hasActiveParticles||t<=0)return;const n=t>ii.MAX_DT?ii.MAX_DT:t,i=Math.exp(-1.15*n),r=o_*n,o=this.maxParticles,a=this.positions,l=this.velocities,c=this.lifeSec,u=this.invMaxLife,d=this.lifeNorm;let h=!1;for(let p=0;p<o;p++){const m=c[p];if(m===void 0||m<=0)continue;const f=m-n;if(f<=0){c[p]=0,d[p]=0;continue}h=!0,c[p]=f,d[p]=f*(u[p]??1);const _=p*3;let g=(l[_]??0)*i,S=((l[_+1]??0)+r)*i,x=(l[_+2]??0)*i;const M=(a[_]??0)+g*n;let b=(a[_+1]??0)+S*n;const y=(a[_+2]??0)+(x+e)*n;b<Br&&(b=Br,S<0&&(S=-S*a_,S<l_&&(S=0)),g*=Oc,x*=Oc),a[_]=M,a[_+1]=b,a[_+2]=y,l[_]=g,l[_+1]=S,l[_+2]=x}this.hasActiveParticles=h,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0}clear(){this.lifeSec.fill(0),this.lifeNorm.fill(0),this.writeCursor=0,this.hasActiveParticles=!1,this.lifeAttr.needsUpdate=!0}dispose(){typeof window<"u"&&window.removeEventListener("resize",this.handleResize),this.geometry.dispose(),this.material.dispose()}}const ia=-24,m_=-13,g_=.38;class __{root=new oe;shared;matCache=new Map;sdfFillMat;sdfEdgeMat;pieces=[];cursor=0;constructor(t){this.shared=t,this.sdfFillMat=be(0,t,!0),this.sdfEdgeMat=ge(16777215,t,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1.25});for(let e=0;e<ii.MAX_DEBRIS_PIECES;e++)this.pieces.push({active:!1,mesh:null,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,avx:0,avy:0,avz:0,gravity:ia,dragRate:0,life:0,ownsMesh:!0})}getMaterial(t){const e=this.matCache.get(t);if(e)return e;const n=al(t,this.shared,{kickWeight:.5,thicknessScale:1.15});return this.matCache.set(t,n),n}spawnDebris(t,e,n,i,r,o,a=0){const l=Math.hypot(i,r),c=l>1e-4?i/l:0,u=l>1e-4?r/l:-1,d=-u,h=c,p=Math.max(6,Math.min(n,42));for(let m=0;m<o.length;m++){const f=o[m];if(!f)continue;const _=this.claimSlot();let g;if(f.sdfAsset!==void 0){const E=new oe,v=new xt(f.sdfAsset.fill,this.sdfFillMat);v.renderOrder=0;const P=new xt(f.sdfAsset.edges,this.sdfEdgeMat);P.renderOrder=2,P.frustumCulled=!1,E.add(v,P),g=E}else g=new xt(f.geometry,this.getMaterial(f.color));g.position.set(t+f.offsetX,f.offsetY,e+f.offsetZ),this.root.add(g);const S=f.isFood===!0,M=Math.random()<.16?(Math.random()-.5)*2:(Math.random()-.5+(Math.random()-.5))*1.05,b=Math.cos(M),y=Math.sin(M),T=f.offsetX*(S?3.2:3.4)+(Math.random()-.5)*(S?2.2:2),w=f.offsetZ*(S?2.4:3.4)+(Math.random()-.5)*(S?1.8:2);if(_.active=!0,_.mesh=g,_.ownsMesh=!0,_.x=t+f.offsetX,_.y=Math.max(.15,f.offsetY),_.z=e+f.offsetZ,S){const E=3.5+Math.random()*5.2;_.vx=(c*b+d*y)*E+T,_.vy=3.4+Math.random()*2.4,_.vz=a+(u*b+h*y)*E+w,_.rx=Math.random()*Math.PI*2,_.ry=Math.random()*Math.PI*2,_.rz=Math.random()*Math.PI*2,_.avx=u*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,_.avy=(Math.random()-.5)*3.4,_.avz=-c*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,_.gravity=m_,_.dragRate=g_,_.life=3.8+Math.random()*1.2}else{const E=4.2+p*(.46+Math.random()*.44),v=Math.max(0,f.offsetY)*1.1;_.vx=(c*b+d*y)*E+T,_.vy=3.8+v+Math.random()*(5.2+p*.12),_.vz=(u*b+h*y)*E+w,_.rx=Math.random()*Math.PI*2,_.ry=Math.random()*Math.PI*2,_.rz=Math.random()*Math.PI*2,_.avx=u*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,_.avy=(Math.random()-.5)*9.5,_.avz=-c*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,_.gravity=ia,_.dragRate=.25,_.life=2.6+Math.random()*1.1}}}launchDetachedObject(t,e,n,i,r,o,a){const l=this.claimSlot();t.position.set(e,n,i),this.root.add(t),l.active=!0,l.mesh=t,l.ownsMesh=!1,l.x=e,l.y=n,l.z=i,l.vx=r,l.vy=o,l.vz=a,l.rx=t.rotation.x,l.ry=t.rotation.y,l.rz=t.rotation.z,l.avx=(Math.random()-.5)*8,l.avy=(Math.random()-.5)*10,l.avz=(Math.random()-.5)*9,l.gravity=ia,l.dragRate=0,l.life=2.8}update(t,e){for(let n=0;n<this.pieces.length;n++){const i=this.pieces[n];if(!(!i||!i.active||!i.mesh)){if(i.life-=t,i.life<=0||i.z>14){this.releaseSlot(i);continue}if(i.dragRate>0){const r=Math.exp(-i.dragRate*t);i.vx*=r,i.vz*=r}i.vy+=i.gravity*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=(i.vz+e)*t,i.y<.12&&(i.y=.12,i.vy=-i.vy*.42,i.vx*=.76,i.vz*=.76,i.avx*=.8,i.avy*=.8,i.avz*=.8),i.rx+=i.avx*t,i.ry+=i.avy*t,i.rz+=i.avz*t,i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.set(i.rx,i.ry,i.rz)}}}clear(){for(let t=0;t<this.pieces.length;t++){const e=this.pieces[t];e&&e.active&&this.releaseSlot(e)}this.cursor=0}dispose(){this.clear(),this.sdfFillMat.dispose(),this.sdfEdgeMat.dispose();for(const t of this.matCache.values())t.dispose();this.matCache.clear()}claimSlot(){const t=this.pieces[this.cursor];return this.cursor=(this.cursor+1)%this.pieces.length,t.active&&this.releaseSlot(t),t}releaseSlot(t){t.mesh&&t.mesh.parent===this.root&&this.root.remove(t.mesh),t.mesh=null,t.active=!1}}class et{pos=[];mask=[];addPoly(t,e){const n=t.length;if(n<3)return this;const i=t[0];if(!i)return this;for(let r=1;r<n-1;r++){const o=i,a=t[r],l=t[r+1];if(!a||!l)continue;const c=e?.[r]===!1?1:0,u=r===n-2?e?.[n-1]===!1?1:0:1,d=r===1?e?.[0]===!1?1:0:1;this.pos.push(o[0],o[1],o[2],a[0],a[1],a[2],l[0],l[1],l[2]),this.mask.push(c,u,d,c,u,d,c,u,d)}return this}addBox(t,e,n,i,r,o){const a=i*.5,l=r*.5,c=o*.5,u=[t-a,e-l,n+c],d=[t+a,e-l,n+c],h=[t+a,e+l,n+c],p=[t-a,e+l,n+c],m=[t-a,e-l,n-c],f=[t+a,e-l,n-c],_=[t+a,e+l,n-c],g=[t-a,e+l,n-c];return this.addPoly([u,d,h,p]),this.addPoly([f,m,g,_]),this.addPoly([d,f,_,h]),this.addPoly([m,u,p,g]),this.addPoly([p,h,_,g]),this.addPoly([m,f,d,u]),this}addCylinderX(t,e,n,i,r,o=12){const a=r*.5,l=[],c=[];for(let u=0;u<o;u++){const d=u/o*Math.PI*2,h=e+Math.cos(d)*i,p=n+Math.sin(d)*i;l.push([t-a,h,p]),c.push([t+a,h,p])}for(let u=0;u<o;u++){const d=(u+1)%o,h=l[u],p=c[u],m=c[d],f=l[d];h&&p&&m&&f&&this.addPoly([h,p,m,f])}return this.addPoly(c),this.addPoly([...l].reverse()),this}addCylinderY(t,e,n,i,r,o,a=10){const l=o*.5,c=[],u=[];for(let d=0;d<a;d++){const h=d/a*Math.PI*2,p=Math.cos(h),m=Math.sin(h);c.push([t+p*r,e-l,n+m*r]),u.push([t+p*i,e+l,n+m*i])}for(let d=0;d<a;d++){const h=(d+1)%a,p=c[d],m=c[h],f=u[h],_=u[d];p&&m&&f&&_&&this.addPoly([p,m,f,_])}return this.addPoly(u),this.addPoly([...c].reverse()),this}addDomeY(t,e,n,i,r,o,a=4,l=12,c=1.12){const u=[];for(let h=0;h<=a;h++){const m=h/a*Math.PI*.5,f=h===0?c:1,_=Math.cos(m)*f,g=e+Math.sin(m)*r,S=[];for(let x=0;x<l;x++){const M=x/l*Math.PI*2;S.push([t+Math.cos(M)*i*_,g,n+Math.sin(M)*o*_])}u.push(S)}for(let h=0;h<a;h++){const p=u[h],m=u[h+1];if(!(!p||!m))for(let f=0;f<l;f++){const _=(f+1)%l,g=p[f],S=p[_],x=m[_],M=m[f];g&&S&&x&&M&&this.addPoly([g,S,x,M])}}const d=u[0];return d&&this.addPoly([...d].reverse()),this}addSymmetricLoftZ(t,e){const n=t.map(l=>{const c=[];for(let u=0;u<l.pts.length;u++){const d=l.pts[u];d&&c.push([d[0],d[1],l.z])}for(let u=l.pts.length-2;u>=1;u--){const d=l.pts[u];d&&c.push([-d[0],d[1],l.z])}return c}),i=new Set,r=n[0]?.length??0;if(e&&r>0)for(const l of e)i.add(l),l>0&&l<r&&i.add((r-l)%r);for(let l=0;l<n.length-1;l++){const c=n[l],u=n[l+1];if(!c||!u)continue;const d=c.length;for(let h=0;h<d;h++){const p=(h+1)%d,m=c[h],f=c[p],_=u[p],g=u[h];if(m&&f&&_&&g){const S=Math.abs(f[0])<1e-4&&Math.abs(_[0])<1e-4||i.has(p),x=Math.abs(m[0])<1e-4&&Math.abs(g[0])<1e-4||i.has(h);this.addPoly([m,f,_,g],[!0,!S,!0,!x])}}}const o=n[0],a=n[n.length-1];return o&&this.addPoly([...o].reverse()),a&&this.addPoly(a),this}build(){const t=this.pos.length/9,e=l=>{const c=Math.round((this.pos[l]??0)*1e4),u=Math.round((this.pos[l+1]??0)*1e4),d=Math.round((this.pos[l+2]??0)*1e4);return`${c},${u},${d}`},n=new Set;for(let l=0;l<t;l++){const c=l*9,u=l*9,d=this.mask[u]??0,h=this.mask[u+1]??0,p=this.mask[u+2]??0;d<.5&&(n.add(e(c+3)),n.add(e(c+6))),h<.5&&(n.add(e(c+6)),n.add(e(c))),p<.5&&(n.add(e(c)),n.add(e(c+3)))}const i=new Float32Array(this.mask.length),r=new Map;for(let l=0;l<t;l++){const c=l*9,u=l*9,d=(this.mask[u]??0)>.5?1:0,h=(this.mask[u+1]??0)>.5?1:0,p=(this.mask[u+2]??0)>.5?1:0,m=e(c),f=e(c+3),_=e(c+6),g=n.has(m)?0:2,S=n.has(f)?0:2,x=n.has(_)?0:2,M=d+g,b=h+S,y=p+x;i[u]=M,i[u+1]=b,i[u+2]=y,i[u+3]=M,i[u+4]=b,i[u+5]=y,i[u+6]=M,i[u+7]=b,i[u+8]=y;const T=this.pos[c]??0,w=this.pos[c+1]??0,E=this.pos[c+2]??0,v=this.pos[c+3]??0,P=this.pos[c+4]??0,O=this.pos[c+5]??0,L=this.pos[c+6]??0,B=this.pos[c+7]??0,I=this.pos[c+8]??0,D=v-T,F=P-w,U=O-E,X=L-T,$=B-w,nt=I-E,at=F*nt-U*$,mt=U*X-D*nt,H=D*$-F*X;for(const rt of[m,f,_]){const ht=r.get(rt);ht?(ht[0]+=at,ht[1]+=mt,ht[2]+=H):r.set(rt,[at,mt,H])}}const o=new Float32Array(this.pos.length);for(let l=0;l<this.pos.length;l+=3){const c=r.get(e(l));if(c){const u=Math.hypot(c[0],c[1],c[2])||1;o[l]=c[0]/u,o[l+1]=c[1]/u,o[l+2]=c[2]/u}else o[l+1]=1}const a=new dn;return a.setAttribute("position",new qe(this.pos,3)),a.setAttribute("normal",new Ve(o,3)),a.setAttribute("a_edgeMask",new Ve(i,3)),a.computeBoundingSphere(),a}buildEdges(){const t=this.pos.length/9,e=d=>{const h=Math.round((this.pos[d]??0)*1e4),p=Math.round((this.pos[d+1]??0)*1e4),m=Math.round((this.pos[d+2]??0)*1e4);return`${h},${p},${m}`},n=new Set,i=[],r=[],o=(d,h)=>{const p=e(d),m=e(h);if(p===m)return;const f=p<m?`${p}|${m}`:`${m}|${p}`;n.has(f)||(n.add(f),i.push(this.pos[d]??0,this.pos[d+1]??0,this.pos[d+2]??0),r.push(this.pos[h]??0,this.pos[h+1]??0,this.pos[h+2]??0))};for(let d=0;d<t;d++){const h=d*9,p=d*9;(this.mask[p]??0)<.5&&o(h+3,h+6),(this.mask[p+1]??0)<.5&&o(h+6,h),(this.mask[p+2]??0)<.5&&o(h,h+3)}const a=i.length/3,l=new vo;l.setAttribute("position",new qe([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("a_p0",new un(new Float32Array(i),3)),l.setAttribute("a_p1",new un(new Float32Array(r),3)),l.instanceCount=a;const c=new oi,u=new Z;for(let d=0;d<i.length;d+=3)u.set(i[d]??0,i[d+1]??0,i[d+2]??0),c.expandByPoint(u),u.set(r[d]??0,r[d+1]??0,r[d+2]??0),c.expandByPoint(u);return l.boundingSphere=new ai,c.isEmpty()||c.getBoundingSphere(l.boundingSphere),l}getRawBuffers(){return{pos:this.pos,mask:this.mask}}}function Le(s){const t=[],e=[],n=[],i=[],r=[],o=[],a=[],l=[],c=[],u=new Wt,d=new ee;for(let f=0;f<s.length;f++){const _=s[f];if(!_)continue;const{pos:g,mask:S}=_.builder.getRawBuffers(),x=g.length/9;if(x===0)continue;u.setHex(_.colorHex);const M=u.r,b=u.g,y=u.b,T=_.thicknessScale??1,w=_.maxDist??0,E=_.matrix?.elements;if(E){const L=E[0],B=E[1],I=E[2],D=E[4],F=E[5],U=E[6],X=E[8],$=E[9],nt=E[10],at=E[12],mt=E[13],H=E[14];for(let rt=0;rt<g.length;rt+=3){const ht=g[rt]??0,ut=g[rt+1]??0,vt=g[rt+2]??0;t.push(L*ht+D*ut+X*vt+at,B*ht+F*ut+$*vt+mt,I*ht+U*ut+nt*vt+H)}}else for(let L=0;L<g.length;L++)t.push(g[L]??0);const v=L=>{const B=Math.round((g[L]??0)*1e4),I=Math.round((g[L+1]??0)*1e4),D=Math.round((g[L+2]??0)*1e4);return`${B},${I},${D}`},P=new Set,O=(L,B)=>{const I=v(L),D=v(B);if(I===D)return;const F=I<D?`${I}|${D}`:`${D}|${I}`;if(P.has(F))return;P.add(F);const U=g[L]??0,X=g[L+1]??0,$=g[L+2]??0,nt=g[B]??0,at=g[B+1]??0,mt=g[B+2]??0;E?(r.push(E[0]*U+E[4]*X+E[8]*$+E[12],E[1]*U+E[5]*X+E[9]*$+E[13],E[2]*U+E[6]*X+E[10]*$+E[14]),o.push(E[0]*nt+E[4]*at+E[8]*mt+E[12],E[1]*nt+E[5]*at+E[9]*mt+E[13],E[2]*nt+E[6]*at+E[10]*mt+E[14])):(r.push(U,X,$),o.push(nt,at,mt)),a.push(M,b,y),l.push(T),c.push(w)};for(let L=0;L<x;L++){const B=L*9,I=L*9;(S[I]??0)<.5&&O(B+3,B+6),(S[I+1]??0)<.5&&O(B+6,B),(S[I+2]??0)<.5&&O(B,B+3)}if(_.silhouette){u.setHex(_.silhouetteColorHex??_.colorHex);const L=u.r,B=u.g,I=u.b,D=new Map;for(let U=0;U<x;U++){const X=U*9,$=g[X]??0,nt=g[X+1]??0,at=g[X+2]??0,mt=g[X+3]??0,H=g[X+4]??0,rt=g[X+5]??0,ht=g[X+6]??0,ut=g[X+7]??0,vt=g[X+8]??0,Ft=mt-$,Rt=H-nt,Ot=rt-at,ct=ht-$,Mt=ut-nt,N=vt-at,Dt=Rt*N-Ot*Mt,Lt=Ot*ct-Ft*N,Ut=Ft*Mt-Rt*ct;for(const j of[0,3,6]){const gt=v(X+j),tt=D.get(gt);tt?(tt[0]+=Dt,tt[1]+=Lt,tt[2]+=Ut):D.set(gt,[Dt,Lt,Ut])}}const F=_.matrix?d.getNormalMatrix(_.matrix).elements:null;for(let U=0;U<g.length;U+=3){const X=g[U]??0,$=g[U+1]??0,nt=g[U+2]??0;E?e.push(E[0]*X+E[4]*$+E[8]*nt+E[12],E[1]*X+E[5]*$+E[9]*nt+E[13],E[2]*X+E[6]*$+E[10]*nt+E[14]):e.push(X,$,nt);const at=D.get(v(U));if(at){let mt=at[0],H=at[1],rt=at[2];if(F){const ut=F[0]*mt+F[3]*H+F[6]*rt,vt=F[1]*mt+F[4]*H+F[7]*rt,Ft=F[2]*mt+F[5]*H+F[8]*rt;mt=ut,H=vt,rt=Ft}const ht=Math.hypot(mt,H,rt)||1;n.push(mt/ht,H/ht,rt/ht)}else n.push(0,1,0);i.push(L,B,I)}}}const h=new dn;h.setAttribute("position",new qe(t,3)),h.computeBoundingSphere();let p=null;e.length>0&&(p=new dn,p.setAttribute("position",new qe(e,3)),p.setAttribute("normal",new qe(n,3)),p.setAttribute("a_color",new qe(i,3)),p.computeBoundingSphere());const m=new vo;return m.setAttribute("position",new qe([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("a_p0",new un(new Float32Array(r),3)),m.setAttribute("a_p1",new un(new Float32Array(o),3)),m.setAttribute("a_color",new un(new Float32Array(a),3)),m.setAttribute("a_thicknessScale",new un(new Float32Array(l),1)),m.setAttribute("a_maxDist",new un(new Float32Array(c),1)),m.instanceCount=r.length/3,m.boundingSphere=h.boundingSphere?h.boundingSphere.clone():new ai,{fill:h,hull:p,edges:m,dispose(){h.dispose(),p?.dispose(),m.dispose()}}}const ph={0:{halfWidth:.85,halfLength:1.9,wheelRadius:.32,wheelWidth:.19,wheelX:.72,frontAxleZ:-1.18,rearAxleZ:1.18},1:{halfWidth:.9,halfLength:2.28,wheelRadius:.33,wheelWidth:.19,wheelX:.76,frontAxleZ:-1.36,rearAxleZ:1.34},2:{halfWidth:.96,halfLength:2.5,wheelRadius:.35,wheelWidth:.21,wheelX:.81,frontAxleZ:-1.48,rearAxleZ:1.44}},Fc={0:null,1:null,2:null},ll=new WeakMap;function Al(s,t){const e=s.length,n=s[0],i=s[e-1];if(!n||!i)return[];if(t<=n.z)return n.pts.map(r=>[r[0],r[1]]);if(t>=i.z)return i.pts.map(r=>[r[0],r[1]]);for(let r=0;r<e-1;r++){const o=s[r],a=s[r+1];if(!(!o||!a)&&t>=o.z&&t<=a.z){const l=a.z-o.z,c=l>1e-6?(t-o.z)/l:0,u=Math.min(o.pts.length,a.pts.length),d=[];for(let h=0;h<u;h++){const p=o.pts[h],m=a.pts[h];p&&m&&d.push([p[0]+(m[0]-p[0])*c,p[1]+(m[1]-p[1])*c])}return d}}return i.pts.map(r=>[r[0],r[1]])}function mh(s){let t=0,e=-1;for(let n=0;n<s.length;n++){const i=s[n];i&&i[0]>=e&&(e=i[0],t=n)}return t}function kr(s,t,e){const n=Al(s,t);if(n.length===0)return 0;const i=mh(n),r=n[n.length-1],o=n[i];if(!r||!o)return 0;if(e<=1e-5)return r[1];if(e>=o[0])return o[1];for(let a=i;a<n.length-1;a++){const l=n[a],c=n[a+1];if(!(!l||!c)&&e<=l[0]+1e-6&&e>=c[0]-1e-6){const u=l[0]-c[0],d=u>1e-6?(l[0]-e)/u:0;return l[1]+(c[1]-l[1])*d}}return r[1]}function Hr(s,t,e){const n=Al(s,t);if(n.length===0)return 0;for(let r=0;r<n.length-1;r++){const o=n[r],a=n[r+1];if(!o||!a)continue;const l=Math.min(o[1],a[1]),c=Math.max(o[1],a[1]);if(e>=l-1e-6&&e<=c+1e-6){const u=a[1]-o[1],d=Math.abs(u)>1e-6?(e-o[1])/u:0;return o[0]+(a[0]-o[0])*Math.max(0,Math.min(1,d))}}const i=n[mh(n)];return i?i[0]:0}function Ys(s,t,e,n,i,r,o,a=.026,l=4){const c=kr(t,e,0),u=kr(t,i,0),d=i-e,h=u-c,p=o?d:-d,m=o?-h:h,f=Math.hypot(p,m)||1,_=p/f*a,g=m/f*a,S=[],x=[];for(let M=0;M<=l;M++){const b=-1+2*M/l,y=b*n,T=b*r,w=kr(t,e,Math.abs(y)),E=kr(t,i,Math.abs(T));S.push([y,w+_,e+g]),x.push([T,E+_,i+g])}for(let M=0;M<l;M++){const b=S[M],y=S[M+1],T=x[M],w=x[M+1];!b||!y||!T||!w||(o?s.addPoly([y,b,T,w],[!0,M===0,!0,M===l-1]):s.addPoly([b,y,w,T],[!0,M===l-1,!0,M===0]))}}function ms(s,t,e,n,i,r,o,a,l,c,u=.022){const d=Hr(t,e,o)+u,h=Hr(t,i,a)+u,p=Hr(t,n,l)+u,m=Hr(t,r,c)+u;s.addPoly([[h,a,i],[d,o,e],[p,l,n],[m,c,r]]),s.addPoly([[-d,o,e],[-h,a,i],[-m,c,r],[-p,l,n]])}function x_(s,t,e=10){const n=new et;n.addCylinderX(0,0,0,s,t,e);const i=t*.5+.004,r=s*.58,o=s*.18,a=s*.07;for(const l of[-1,1]){const c=l*i,u=[];for(let d=0;d<8;d++){const h=d/8*Math.PI*2;u.push([c,Math.cos(h)*o,Math.sin(h)*o])}n.addPoly(l===1?u:[...u].reverse());for(let d=0;d<8;d++){const h=d/8*Math.PI*2,p=(d+1)/8*Math.PI*2,m=[c,Math.cos(h)*r,Math.sin(h)*r],f=[c,Math.cos(p)*r,Math.sin(p)*r],_=[c,Math.cos(p)*(r-.028),Math.sin(p)*(r-.028)],g=[c,Math.cos(h)*(r-.028),Math.sin(h)*(r-.028)];l===1?n.addPoly([m,f,_,g],[!0,!1,!1,!1]):n.addPoly([g,_,f,m],[!1,!1,!0,!1])}for(let d=0;d<4;d++){const h=d/4*Math.PI*2,p=Math.cos(h),m=Math.sin(h),f=-m*a,_=p*a,g=[c,p*o-f,m*o-_],S=[c,p*o+f,m*o+_],x=[c,p*r+f,m*r+_],M=[c,p*r-f,m*r-_];n.addPoly(l===1?[g,S,x,M]:[M,x,S,g])}}return n}function Bc(s,t){const e=t.map(r=>{const o=[];for(let a=0;a<r.pts.length;a++){const l=r.pts[a];l&&o.push([r.x,l[1],l[0]])}for(let a=r.pts.length-2;a>=1;a--){const l=r.pts[a];l&&o.push([r.x,l[1],-l[0]])}return o});for(let r=0;r<e.length-1;r++){const o=e[r],a=e[r+1];if(!o||!a)continue;const l=o.length;for(let c=0;c<l;c++){const u=(c+1)%l,d=o[c],h=o[u],p=a[u],m=a[c];if(d&&h&&p&&m){const f=Math.abs(d[2])<1e-4&&Math.abs(m[2])<1e-4,_=Math.abs(p[2])<1e-4&&Math.abs(h[2])<1e-4;s.addPoly([d,m,p,h],[!f,!0,!_,!0])}}}const n=e[0],i=e[e.length-1];n&&s.addPoly(n),i&&s.addPoly([...i].reverse())}function sa(s,t,e,n,i,r,o=10){const a=r*.5,l=[],c=[];for(let u=0;u<o;u++){const d=u/o*Math.PI*2,h=t+Math.cos(d)*i,p=e+Math.sin(d)*i;l.push([h,p,n-a]),c.push([h,p,n+a])}for(let u=0;u<o;u++){const d=(u+1)%o,h=l[u],p=l[d],m=c[d],f=c[u];h&&p&&m&&f&&s.addPoly([h,p,m,f])}s.addPoly(c),s.addPoly([...l].reverse())}function co(s,t,e,n,i,r){t.addBox(-.26+.068*.5,r,i,.068,.114,.016),s.addBox(.26-.448*.5,r,i,.448,.114,.016),t.addBox(.26-.068*.5,n,e,.068,.114,.016),s.addBox(-.26+.448*.5,n,e,.448,.114,.016)}function zi(s){return[-s[0],s[1],s[2]]}function _t(s,t,e,n,i,r){s.addPoly([t,e,n,i],r);const o=r?[r[2],r[1],r[0],r[3]]:void 0;s.addPoly([zi(i),zi(n),zi(e),zi(t)],o)}function Ee(s,t,e,n,i){s.addPoly([t,e,n],i);const r=i?[i[1],i[0],i[2]]:void 0;s.addPoly([zi(n),zi(e),zi(t)],r)}function M_(s,t){const e=new et;e.addCylinderX(0,0,0,s,t,15),e.addCylinderX(0,0,0,s*.28,t+.014,10);const n=s*.29,i=s*.88,r=.022,o=(t+.016)*.5;for(let a=0;a<5;a++){const l=a/5*Math.PI*2,c=Math.cos(l),u=Math.sin(l),d=-u*r,h=c*r,p=c*n-d,m=u*n-h,f=c*n+d,_=u*n+h,g=c*i+d,S=u*i+h,x=c*i-d,M=u*i-h,b=[o,p,m],y=[o,f,_],T=[o,g,S],w=[o,x,M],E=[-o,p,m],v=[-o,f,_],P=[-o,g,S],O=[-o,x,M];e.addPoly([b,y,T,w]),e.addPoly([O,P,v,E]),e.addPoly([E,v,y,b]),e.addPoly([v,P,T,y]),e.addPoly([P,O,w,T]),e.addPoly([O,E,b,w])}return e}function kc(s,t,e,n,i,r,o,a,l){const c=(S,x)=>[S,t+n*x+r*a,e+i*x+o*a],_=S=>l?S:-S,g=(S,x,M,b,y)=>{const T=c(_(S),M),w=c(_(x),M),E=c(_(x),b),v=c(_(S),b);s.addPoly([T,w,E,v],y)};g(-.076,-.026,.055,.105,[!0,!1,!1,!0]),g(-.076,-.026,.105,.265,[!1,!0,!0,!0]),g(-.026,.076,.055,.105,[!0,!0,!0,!1])}function v_(s){const t=new oe,e=new oe;t.add(e);const n=[],i=[],r=St=>(n.push(St),St),o=St=>(i.push(St),St),a=new et,l=new et,c=new et,u=new et,d=new et,h=new et,p=new et,m=new et,f=new et,_=new et,g=[[0,.7,-1.894],[.34,.695,-1.864],[.51,.72,-1.785],[.765,.805,-1.46]],S=[[0,.875,-1.43],[.38,.87,-1.4],[.64,.855,-1.335],[.835,.845,-1.21]],x=[[0,.96,-.96],[.38,.955,-.935],[.66,.94,-.865],[.848,.905,-.82]],M=[[0,1.44,-.26],[.3,1.43,-.23],[.51,1.4,-.165],[.575,1.385,-.135]],b=[[0,1.48,.24],[.31,1.468,.24],[.505,1.432,.24],[.565,1.415,.24]],y=[[0,1.455,.9],[.3,1.445,.885],[.485,1.412,.86],[.542,1.392,.85]],T=[[0,1.405,1.29],[.28,1.395,1.265],[.46,1.365,1.21],[.515,1.35,1.175]],w=[[0,1.03,1.72],[.32,1.025,1.695],[.555,1.015,1.62],[.73,1.005,1.535]];for(let St=0;St<3;St++){const Jt=S[St],ae=S[St+1],we=g[St],ye=g[St+1],An=St===2;Jt&&ae&&we&&ye&&_t(a,Jt,ae,ye,we,[!1,An,!An,!1]);const Ce=x[St],xn=x[St+1];Ce&&xn&&Jt&&ae&&_t(a,Ce,xn,ae,Jt,[An,An,!1,!1])}_t(l,M[0],M[1],x[1],x[0],[!1,!1,!0,!1]),_t(l,M[1],M[2],x[2],x[1],[!1,!0,!0,!1]),_t(a,M[2],M[3],x[3],x[2],[!0,!0,!0,!1]);const E=[M,b,y,T];for(let St=0;St<E.length-1;St++){const Jt=E[St],ae=E[St+1];if(!Jt||!ae)continue;const we=St===0,ye=St===E.length-2;_t(a,ae[0],ae[1],Jt[1],Jt[0],[ye,!1,we,!1]),_t(a,ae[1],ae[2],Jt[2],Jt[1],[ye,!0,we,!1])}_t(l,w[0],w[1],T[1],T[0],[!0,!1,!1,!1]),_t(l,w[1],w[2],T[2],T[1],[!0,!0,!1,!1]),_t(a,w[2],w[3],T[3],T[2],[!0,!0,!0,!1]);const v=[M[3],[.573,1.392,-.04],b[3],[.562,1.412,.34],y[3],[.535,1.38,.96],[.522,1.36,1.11],T[3]],P=[x[3],[.854,.912,-.69],[.862,.946,.24],[.864,.954,.34],[.865,.995,.94],[.856,1.005,1.04],[.785,1.012,1.41],w[3]];Ee(a,M[2],v[1],v[0],[!1,!0,!0]),_t(a,b[2],v[2],v[1],M[2],[!1,!0,!1,!0]),Ee(a,b[2],v[3],v[2],[!1,!0,!1]),_t(a,y[2],v[4],v[3],b[2],[!1,!0,!1,!0]),Ee(a,y[2],v[5],v[4],[!1,!0,!1]),Ee(a,y[2],v[6],v[5],[!1,!0,!1]),_t(a,T[2],v[7],v[6],y[2],[!0,!0,!1,!0]);const O=[!1,!0,!1,!0,!1,!0,!1];for(let St=0;St<7;St++){const Jt=P[St],ae=P[St+1],we=v[St],ye=v[St+1];if(!(!Jt||!ae||!we||!ye))if(O[St])_t(l,ae,Jt,we,ye,[!0,!0,!1,!0]);else{const An=St>0&&O[St-1]===!0,Ce=St<6&&O[St+1]===!0;_t(a,ae,Jt,we,ye,[!0,!An,!0,!Ce])}}const L=-1.132,B=1.318,I=.61,D=[[.838,.195,-1.48],[.858,.472,-1.445],[.865,.634,-1.265],[.865,.634,-.999],[.858,.472,-.819],[.828,.16,-.785]],F=[[.828,.16,.97],[.858,.472,1.005],[.865,.634,1.185],[.865,.634,1.451],[.858,.472,1.631],[.83,.22,1.665]],U=(St,Jt)=>{const ae=St.map(Ce=>[I,Ce[1],Ce[2]]);for(let Ce=0;Ce<St.length-1;Ce++){const xn=St[Ce],Bs=St[Ce+1],Rl=ae[Ce],Cl=ae[Ce+1];xn&&Bs&&Rl&&Cl&&_t(c,xn,Bs,Cl,Rl)}const we=[I,.305,Jt];for(let Ce=0;Ce<ae.length-1;Ce++){const xn=ae[Ce],Bs=ae[Ce+1];xn&&Bs&&Ee(c,we,xn,Bs,[!1,!0,!1])}const ye=ae[ae.length-1],An=ae[0];ye&&An&&Ee(c,we,ye,An,[!1,!0,!1])};U(D,L),U(F,B);const X=[0,.65,-1.912],$=[.34,.645,-1.878],nt=[.51,.61,-1.805],at=[.745,.63,-1.625],mt=[.835,.65,-1.43],H=[0,.505,-1.922],rt=[.44,.505,-1.858],ht=[.555,.505,-1.805],ut=[.77,.495,-1.615],vt=[0,.34,-1.91],Ft=[.345,.345,-1.874],Rt=[.53,.345,-1.805],Ot=[.755,.34,-1.62],ct=[0,.275,-1.895],Mt=[.44,.275,-1.835],N=[.735,.275,-1.63],Dt=[0,.18,-1.855],Lt=[.44,.18,-1.805],Ut=[.72,.185,-1.625];_t(a,g[0],g[1],$,X,[!0,!1,!0,!1]),_t(a,g[1],g[2],nt,$,[!0,!1,!0,!1]),_t(u,g[2],g[3],at,nt),_t(a,g[3],S[3],mt,at,[!0,!0,!0,!1]),_t(c,X,$,rt,H,[!0,!0,!1,!1]),_t(a,$,nt,ht,rt,[!1,!1,!1,!1]),_t(a,nt,at,ut,ht,[!1,!0,!1,!1]),_t(a,at,mt,D[1],ut,[!0,!0,!0,!1]),_t(c,H,rt,Ft,vt,[!1,!0,!0,!1]),_t(a,rt,ht,Rt,Ft,[!1,!1,!1,!1]),_t(a,ht,ut,Ot,Rt,[!1,!0,!1,!1]),_t(a,ut,D[1],D[0],Ot,[!1,!0,!0,!1]),_t(a,vt,Ft,Mt,ct,[!1,!1,!0,!1]),Ee(a,Ft,Rt,Mt,[!1,!1,!1]),_t(a,Rt,Ot,N,Mt,[!1,!0,!0,!1]),Ee(a,Ot,D[0],N,[!1,!0,!1]),_t(c,ct,Mt,Lt,Dt,[!0,!0,!0,!1]),_t(a,Mt,N,Ut,Lt,[!0,!0,!0,!1]),Ee(a,N,D[0],Ut,[!1,!0,!0]);const j=[0,.725,1.86],gt=[.32,.725,1.852],tt=[.535,.725,1.825],C=[.775,.725,1.73],A=[.855,.74,1.555],k=[.825,.96,1.445],Y=[0,.56,1.922],q=[.34,.56,1.912],K=[.56,.56,1.878],Et=[.79,.555,1.745],pt=[0,.23,1.882],lt=[.435,.235,1.86],zt=[.64,.24,1.815],dt=[.78,.235,1.725],It=[0,.535,1.872],Vt=[.31,.535,1.865],Xt=[0,.25,1.84],Ct=[.395,.25,1.825];_t(a,j,gt,w[1],w[0],[!0,!1,!1,!1]),_t(a,gt,tt,w[2],w[1],[!0,!1,!1,!1]),_t(d,tt,C,w[3],w[2]),_t(d,C,A,k,w[3]),_t(a,Y,q,gt,j,[!0,!1,!0,!1]),_t(a,q,K,tt,gt,[!0,!1,!0,!1]),_t(a,K,Et,C,tt,[!0,!0,!1,!1]),_t(a,Et,F[4],A,C,[!0,!0,!1,!1]),_t(a,Xt,Ct,Vt,It,[!0,!0,!0,!1]),_t(a,It,Vt,q,Y,[!0,!0,!0,!1]),_t(a,pt,lt,Ct,Xt,[!0,!0,!0,!1]),_t(a,Ct,lt,q,Vt,[!0,!0,!0,!0]),_t(a,lt,zt,K,q,[!0,!1,!0,!0]),_t(a,zt,dt,Et,K,[!0,!0,!0,!1]),_t(a,dt,F[5],F[4],Et,[!0,!0,!0,!1]),_t(a,D[2],D[1],mt,S[3],[!0,!0,!0,!1]),_t(a,D[3],D[2],S[3],P[0],[!0,!1,!0,!1]),_t(a,D[4],D[3],P[0],P[1],[!0,!1,!0,!0]);const ne=[.867,.65,-.69],Zt=[.867,.67,.24],he=[.867,.68,.34],G=[.867,.7,.94],yt=[.818,.16,-.69],it=[.818,.16,.24],ot=[.818,.16,.34],wt=[.818,.16,.94];Ee(a,ne,D[4],P[1],[!1,!1,!0]),_t(a,yt,D[5],D[4],ne,[!0,!0,!1,!0]),_t(a,Zt,ne,P[1],P[2],[!0,!0,!1,!0]),_t(a,he,Zt,P[2],P[3],[!0,!1,!0,!1]),_t(a,G,he,P[3],P[4],[!0,!1,!1,!0]),_t(a,it,yt,ne,Zt,[!0,!0,!0,!0]),_t(a,ot,it,Zt,he,[!0,!1,!0,!1]),_t(a,wt,ot,he,G,[!0,!1,!0,!0]),_t(a,F[0],wt,G,F[1],[!0,!0,!1,!0]);const Tt=[.866,.722,1.26];_t(a,F[2],F[1],G,Tt,[!0,!1,!0,!1]),_t(a,F[3],F[2],Tt,A,[!0,!1,!0,!1]),Ee(a,F[4],F[3],A,[!0,!1,!0]),_t(a,Tt,G,P[4],P[5],[!0,!0,!0,!1]),Ee(a,Tt,P[5],P[6],[!1,!1,!1]),_t(a,A,Tt,P[6],k,[!0,!1,!0,!1]),Ee(a,k,P[6],P[7],[!1,!0,!0]);for(const St of[-1,1])a.addBox(St*.885,.94,-.68,.065,.032,.052),a.addBox(St*.965,.975,-.655,.13,.088,.105);p.addPoly([[-.072,.256,1.845],[.072,.256,1.845],[.072,.292,1.849],[-.072,.292,1.849]]);const $t=(St,Jt)=>{const ae=(1-St)*(1-Jt)*lt[0]+St*(1-Jt)*zt[0]+St*Jt*K[0]+(1-St)*Jt*q[0],we=(1-St)*(1-Jt)*lt[1]+St*(1-Jt)*zt[1]+St*Jt*K[1]+(1-St)*Jt*q[1],ye=(1-St)*(1-Jt)*lt[2]+St*(1-Jt)*zt[2]+St*Jt*K[2]+(1-St)*Jt*q[2];return[ae,we,ye+.004]};_t(p,$t(.32,.28),$t(.95,.28),$t(.95,.36),$t(.32,.36)),h.addBox(0,1.388,1.318,.24,.028,.018),co(m,f,-1.93,.425,1.872,.42);const de=.1,Te=1.48,le=1.8,Oe=.165,Xe=.085,li=.03,Zi=[-Oe,Te,de+Xe],yn=[Oe,Te,de+Xe],bi=[Oe,Te,de-Xe],qi=[-Oe,Te,de-Xe],$i=[-Oe,le,de+li],ci=[Oe,le,de+li],Ji=[Oe,le,de-li],ui=[-Oe,le,de-li];f.addPoly([Zi,yn,ci,$i]),f.addPoly([bi,qi,ui,Ji]),f.addPoly([yn,bi,Ji,ci]),f.addPoly([qi,Zi,$i,ui]),f.addPoly([$i,ci,Ji,ui]),f.addPoly([qi,bi,yn,Zi]);const hi=le-Te,di=Xe-li,Nn=Math.hypot(hi,di),Eo=hi/Nn,To=-di/Nn,yo=di/Nn,Ao=hi/Nn,bo=hi/Nn,R=di/Nn,z=di/Nn,J=-hi/Nn,Q=.008;kc(_,Te,de+Xe,Eo,To,yo,Ao,Q,!0),kc(_,Te,de-Xe,bo,R,z,J,Q,!1);const W=[0,.165,-1.48],ft=[I,.165,-1.48],At=[0,.16,-.785],Pt=[I,.16,-.785],Nt=[0,.16,.97],Yt=[I,.16,.97],qt=[0,.215,1.665],Bt=[I,.215,1.665];_t(a,Dt,Lt,ft,W),Ee(a,Lt,Ut,ft),Ee(a,Ut,D[0],ft),_t(a,W,ft,Pt,At),_t(a,At,Pt,Yt,Nt),_t(a,Pt,D[5],F[0],Yt),_t(a,Nt,Yt,Bt,qt),_t(a,qt,Bt,lt,pt),Ee(a,Bt,zt,lt),Ee(a,Bt,dt,zt),Ee(a,Bt,F[5],dt);const te=Le([{builder:a,colorHex:V.SWIFT_GREEN,thicknessScale:1.05,silhouette:!0},{builder:l,colorHex:V.SWIFT_GLASS,thicknessScale:1,silhouette:!0,silhouetteColorHex:V.SWIFT_GREEN},{builder:c,colorHex:V.SWIFT_GRILLE,thicknessScale:.95,maxDist:28},{builder:u,colorHex:V.SWIFT_HEADLIGHT,thicknessScale:1.15},{builder:p,colorHex:V.REFLECTOR_RED,thicknessScale:.85,maxDist:22},{builder:m,colorHex:V.SWIFT_PLATE,thicknessScale:.88,maxDist:26},{builder:f,colorHex:V.SWIFT_L_BLUE,thicknessScale:1.1},{builder:_,colorHex:V.SWIFT_WHITE,thicknessScale:1.15}]);r(te.fill),te.hull&&r(te.hull),r(te.edges);const pe=o(be(0,s,!1));if(e.add(new xt(te.fill,pe)),te.hull){const St=o(yl(16777215,s,{thicknessScale:1.02,perVertexColor:!0})),Jt=new xt(te.hull,St);Jt.renderOrder=1,e.add(Jt)}const Re=o(ge(16777215,s,{perInstanceColor:!0})),Se=new xt(te.edges,Re);Se.renderOrder=2,Se.frustumCulled=!1,e.add(Se);const ce=(St,Jt,ae)=>{const we=r(St.build()),ye=o(be(0,s,!1,!0));e.add(new xt(we,ye));const An=r(St.buildEdges()),Ce=o(ge(Jt,s,ae)),xn=new xt(An,Ce);return xn.renderOrder=2,xn.frustumCulled=!1,e.add(xn),{fillMat:ye,edgeMat:Ce}},Gt=ce(d,V.SIGNAL_RED_CRUISE,{thicknessScale:1.05}),Ue=ce(h,V.SIGNAL_RED_DIM,{kickWeight:.2,thicknessScale:.8}),me=Gt.edgeMat;let sn=null;const zn=St=>{if(St===sn)return;sn=St;const Jt=Gt.edgeMat.uniforms.u_color;Jt!==void 0&&Jt.value instanceof Wt&&Jt.value.setHex(St?V.SIGNAL_RED:V.SIGNAL_RED_CRUISE);const ae=Gt.edgeMat.uniforms.u_thicknessScale;ae!==void 0&&(ae.value=St?1.55:1.05);const we=Ue.edgeMat.uniforms.u_color;we!==void 0&&we.value instanceof Wt&&we.value.setHex(St?V.SIGNAL_RED:V.SIGNAL_RED_DIM);const ye=Ue.edgeMat.uniforms.u_thicknessScale;ye!==void 0&&(ye.value=St?1.45:.8)};zn(!1);const Be=.305,Me=M_(Be,.195),rn=r(Me.build()),on=o(be(197896,s,!0)),Ye=r(Me.buildEdges()),$e=o(ge(V.SWIFT_WHEEL,s,{kickWeight:.35,thicknessScale:.88})),Qi=[[-.76,Be,L],[.76,Be,L],[-.76,Be,B],[.76,Be,B]],On=[],yh=new oe,Ah=new oe,wl=[yh,Ah];for(let St=0;St<Qi.length;St++){const Jt=Qi[St];if(!Jt)continue;const ae=new xt(rn,on),we=new xt(Ye,$e);if(we.frustumCulled=!1,ae.add(we),St<2){const ye=wl[St];ye.position.set(Jt[0],Jt[1],Jt[2]),ye.add(ae),t.add(ye)}else ae.position.set(Jt[0],Jt[1],Jt[2]),t.add(ae);On.push(ae)}return{root:t,bodyGroup:e,wheels:On,frontWheelPivots:wl,taillightMaterial:me,setBraking:zn,dispose(){for(const St of n)St.dispose();for(const St of i)St.dispose()}}}function ra(s,t,e,n,i,r){const o=t[0],a=t[t.length-1],l=o.z,c=a.z,u=Ot=>{const Mt=Al(t,Ot)[3]??[n,.9];return[Mt[0],Mt[1],Ot]};for(let Ot=0;Ot<t.length-1;Ot++){const ct=t[Ot],Mt=t[Ot+1],N=ct.pts.length;for(let Dt=3;Dt<N-1;Dt++){const Lt=ct.pts[Dt],Ut=ct.pts[Dt+1],j=Mt.pts[Dt],gt=Mt.pts[Dt+1],tt=[Lt[0],Lt[1],ct.z],C=[Ut[0],Ut[1],ct.z],A=[gt[0],gt[1],Mt.z],k=[j[0],j[1],Mt.z],Y=Math.abs(C[0])<1e-4&&Math.abs(A[0])<1e-4;_t(s,tt,C,A,k,[!0,!Y,!0,!0])}}const d=e.wheelRadius+.048,h=e.wheelX-e.wheelWidth*.5-.065,p=Ot=>[[n,i,Ot-d],[n,e.wheelRadius+d*.44,Ot-d*.89],[n,e.wheelRadius+d*.94,Ot-d*.34],[n,e.wheelRadius+d*.94,Ot+d*.34],[n,e.wheelRadius+d*.44,Ot+d*.89],[n,i,Ot+d]],m=p(e.frontAxleZ),f=p(e.rearAxleZ),_=(Ot,ct)=>{const Mt=Ot.map(Dt=>[h,Dt[1],Dt[2]]);for(let Dt=0;Dt<Ot.length-1;Dt++)_t(s,Ot[Dt],Ot[Dt+1],Mt[Dt+1],Mt[Dt],[!0,!1,!1,!1]);const N=[h,e.wheelRadius,ct];for(let Dt=0;Dt<Mt.length-1;Dt++)Ee(s,N,Mt[Dt],Mt[Dt+1],[!1,!0,!1]);Ee(s,N,Mt[Mt.length-1],Mt[0],[!1,!0,!1])};_(m,e.frontAxleZ),_(f,e.rearAxleZ);const g=[o.pts[1][0],o.pts[1][1],l],S=[o.pts[3][0],o.pts[3][1],l],x=[a.pts[1][0],a.pts[1][1],c],M=[a.pts[3][0],a.pts[3][1],c],b=u(m[0][2]),y=u(m[2][2]),T=u(m[3][2]),w=u(m[5][2]),E=u(f[0][2]),v=u(f[2][2]),P=u(f[3][2]),O=u(f[5][2]);_t(s,m[0],g,S,b,[!0,!0,!0,!1]),Ee(s,m[1],m[0],b,[!0,!1,!1]),_t(s,m[2],m[1],b,y,[!0,!1,!0,!1]),_t(s,m[3],m[2],y,T,[!0,!1,!0,!1]),_t(s,m[4],m[3],T,w,[!0,!1,!0,!1]),Ee(s,m[5],m[4],w,[!0,!1,!1]);const L=[n,i,r],B=u(r);_t(s,L,m[5],w,B,[!0,!1,!0,!0]),_t(s,f[0],L,B,E,[!0,!0,!0,!1]),Ee(s,f[1],f[0],E,[!0,!1,!1]),_t(s,f[2],f[1],E,v,[!0,!1,!0,!1]),_t(s,f[3],f[2],v,P,[!0,!1,!0,!1]),_t(s,f[4],f[3],P,O,[!0,!1,!0,!1]),Ee(s,f[5],f[4],O,[!0,!1,!1]),_t(s,x,f[5],O,M,[!0,!1,!0,!0]);const I=[0,o.pts[0][1],l],D=[0,o.pts[3][1],l],F=[0,o.pts[o.pts.length-1][1],l],U=[o.pts[4][0],o.pts[4][1],l];_t(s,D,S,g,I,[!1,!0,!0,!1]),_t(s,F,U,S,D,[!0,!0,!1,!1]);const X=[0,a.pts[0][1],c],$=[0,a.pts[3][1],c],nt=[0,a.pts[a.pts.length-1][1],c],at=[a.pts[4][0],a.pts[4][1],c];_t(s,X,x,M,$,[!0,!0,!1,!1]),_t(s,$,M,at,nt,[!1,!0,!0,!1]);const mt=[0,i,m[0][2]],H=[h,i,m[0][2]],rt=[0,i,m[5][2]],ht=[h,i,m[5][2]],ut=[0,i,f[0][2]],vt=[h,i,f[0][2]],Ft=[0,i,f[5][2]],Rt=[h,i,f[5][2]];_t(s,I,g,H,mt,[!1,!0,!1,!1]),Ee(s,g,m[0],H,[!0,!1,!1]),_t(s,mt,H,ht,rt,[!1,!1,!1,!1]),_t(s,rt,ht,vt,ut,[!1,!1,!1,!1]),_t(s,ht,m[5],f[0],vt,[!1,!0,!1,!1]),_t(s,ut,vt,Rt,Ft,[!1,!1,!1,!1]),_t(s,Ft,Rt,x,X,[!1,!0,!1,!1]),Ee(s,Rt,f[5],x,[!1,!0,!1])}function S_(s){const t=ph[s],e=new et,n=new et,i=new et,r=new et,o=new et,a=new et;if(s===0){const d=[{z:-1.88,pts:[[0,.24],[.58,.25],[.74,.5],[.72,.72],[.56,.8],[0,.82]]},{z:-1.66,pts:[[0,.22],[.76,.23],[.81,.54],[.8,.82],[.7,.89],[0,.91]]},{z:-1.04,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.9],[.74,.96],[0,.98]]},{z:-.32,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.92],[.62,1.42],[0,1.46]]},{z:1.18,pts:[[0,.22],[.79,.23],[.82,.57],[.82,.96],[.6,1.38],[0,1.42]]},{z:1.72,pts:[[0,.24],[.75,.25],[.8,.58],[.79,.94],[.66,1],[0,1.02]]},{z:1.88,pts:[[0,.26],[.6,.27],[.74,.56],[.7,.82],[.58,.88],[0,.9]]}];ra(e,d,t,.83,.23,.22),e.addBox(0,.52,-1.902,.74,.16,.024),e.addBox(-.9,.96,-.6,.12,.08,.1),e.addBox(.9,.96,-.6,.12,.08,.1),Ys(n,d,-.98,.62,-.4,.5,!0,.012,4),Ys(n,d,1.66,.56,1.26,.46,!1,.012,4),ms(n,d,-.86,-.26,.18,.18,.95,.97,1.33,1.32,.012),ms(n,d,.26,.26,1.14,1.04,.97,.99,1.32,1.3,.012),i.addBox(-.54,.64,-1.9,.22,.11,.022),i.addBox(.54,.64,-1.9,.22,.11,.022),r.addBox(-.55,.72,1.9,.22,.14,.022),r.addBox(.55,.72,1.9,.22,.14,.022),co(o,a,-1.924,.4,1.918,.52)}else if(s===1){const d=[{z:-2.26,pts:[[0,.24],[.64,.25],[.78,.52],[.76,.74],[.6,.82],[0,.84]]},{z:-2,pts:[[0,.22],[.8,.23],[.86,.54],[.85,.84],[.74,.91],[0,.93]]},{z:-1.1,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.91],[.78,.97],[0,.99]]},{z:-.34,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.93],[.66,1.4],[0,1.44]]},{z:.72,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.95],[.64,1.39],[0,1.43]]},{z:1.48,pts:[[0,.23],[.82,.24],[.86,.58],[.86,.97],[.76,1],[0,1.02]]},{z:2.1,pts:[[0,.25],[.76,.26],[.82,.6],[.82,.93],[.7,.96],[0,.98]]},{z:2.26,pts:[[0,.27],[.64,.28],[.76,.58],[.74,.84],[.62,.9],[0,.92]]}];ra(e,d,t,.87,.23,.26),e.addBox(0,.54,-2.282,.84,.16,.024),e.addBox(-.95,.97,-.68,.13,.08,.1),e.addBox(.95,.97,-.68,.13,.08,.1),Ys(n,d,-1.04,.66,-.42,.54,!0,.012,4),Ys(n,d,1.42,.63,.8,.52,!1,.012,4),ms(n,d,-.9,-.28,.22,.22,.95,.96,1.31,1.32,.012),ms(n,d,.3,.3,1.22,.78,.96,.98,1.32,1.3,.012),i.addBox(-.58,.66,-2.28,.26,.11,.022),i.addBox(.58,.66,-2.28,.26,.11,.022),r.addBox(-.58,.74,2.28,.26,.13,.022),r.addBox(.58,.74,2.28,.26,.13,.022),co(o,a,-2.304,.4,2.298,.54)}else{const d=[{z:-2.48,pts:[[0,.26],[.72,.27],[.84,.56],[.84,.86],[.74,.96],[0,.98]]},{z:-2.22,pts:[[0,.24],[.86,.25],[.91,.58],[.91,.96],[.82,1.06],[0,1.08]]},{z:-1.52,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.06],[.86,1.14],[0,1.16]]},{z:-.92,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.1],[.82,1.92],[0,1.98]]},{z:2.34,pts:[[0,.25],[.89,.26],[.93,.62],[.94,1.12],[.82,1.94],[0,1.98]]},{z:2.48,pts:[[0,.28],[.78,.29],[.88,.62],[.88,1.1],[.78,1.88],[0,1.92]]}];ra(e,d,t,.93,.25,-.05),e.addBox(0,.62,-2.502,.96,.22,.024),e.addBox(-1.02,1.24,-1.16,.14,.2,.1),e.addBox(1.02,1.24,-1.16,.14,.2,.1),Ys(n,d,-1.46,.72,-.98,.68,!0,.012,4);const h=2.488,p=.46,m=1.84,f=.73;e.addPoly([[-f,p,h],[0,p,h],[0,m,h],[-f,m,h]]),e.addPoly([[0,p,h],[f,p,h],[f,m,h],[0,m,h]]),e.addBox(.085,1.02,2.502,.036,.14,.024);for(const _ of[-1,1])e.addBox(_*.75,.68,2.498,.055,.075,.024),e.addBox(_*.75,1.62,2.498,.055,.075,.024);n.addPoly([[-.65,1.22,2.494],[-.075,1.22,2.494],[-.075,1.75,2.494],[-.63,1.75,2.494]]),n.addPoly([[.075,1.22,2.494],[.65,1.22,2.494],[.63,1.75,2.494],[.075,1.75,2.494]]),ms(n,d,-1.36,-.88,-.18,-.18,1.12,1.14,1.78,1.8,.012),ms(n,d,.08,.08,2.1,2.1,1.18,1.18,1.78,1.78,.012),i.addBox(-.64,.72,-2.5,.24,.14,.022),i.addBox(.64,.72,-2.5,.24,.14,.022),r.addBox(-.72,.9,2.5,.16,.34,.022),r.addBox(.72,.9,2.5,.16,.34,.022),co(o,a,-2.524,.44,2.518,.37)}const l=x_(t.wheelRadius,t.wheelWidth,10),c=Le([{builder:n,colorHex:V.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:i,colorHex:V.HEADLIGHT,thicknessScale:1.45},{builder:r,colorHex:V.SIGNAL_RED,thicknessScale:1.45},{builder:o,colorHex:V.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:a,colorHex:V.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]),u=Le([{builder:n,colorHex:V.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:i,colorHex:7767705,thicknessScale:.92,maxDist:65},{builder:r,colorHex:8004658,thicknessScale:.92,maxDist:65},{builder:o,colorHex:V.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:a,colorHex:V.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]);return{bodyFill:e.build(),bodyEdges:e.buildEdges(),trim:c,trimLightsOff:u,wheelFill:l.build(),wheelEdges:l.buildEdges()}}function E_(s){const t=Fc[s];if(t!==null)return t;const e=S_(s);return Fc[s]=e,e}function T_(s){const t=ll.get(s);if(t!==void 0)return t;const e=Ai(),n=e.npcCars.map(r=>({hull:yl(r,s,{kickWeight:.35,thicknessScale:.8}),edges:ge(r,s,{kickWeight:.35,thicknessScale:.78})})),i={blackFill:be(0,s,!1),blackFillDouble:be(0,s,!0),trimEdges:ge(16777215,s,{perInstanceColor:!0}),wheelEdges:ge(e.npcWheel,s,{kickWeight:.2,thicknessScale:.7,maxDist:44}),bodyBySlot:n};return ll.set(s,i),i}function y_(s,t){const e=ll.get(s);if(e===void 0)return;for(let i=0;i<e.bodyBySlot.length;i++){const r=e.bodyBySlot[i],o=t.npcCars[i]??t.npcCars[0];if(!r)continue;const a=r.hull.uniforms.u_color;a!==void 0&&a.value instanceof Wt&&a.value.setHex(o);const l=r.edges.uniforms.u_color;l!==void 0&&l.value instanceof Wt&&l.value.setHex(o)}const n=e.wheelEdges.uniforms.u_color;n!==void 0&&n.value instanceof Wt&&n.value.setHex(t.npcWheel)}function As(s,t,e,n=!1){const i=ph[s],r=E_(s),o=T_(e),a=(t%o.bodyBySlot.length+o.bodyBySlot.length)%o.bodyBySlot.length,l=o.bodyBySlot[a],c=n?r.trimLightsOff:r.trim,u=new oe,d=new oe;u.add(d),d.add(new xt(r.bodyFill,o.blackFill)),d.add(new xt(c.fill,o.blackFill));const h=new xt(r.bodyFill,l.hull);h.renderOrder=1,d.add(h);const p=new xt(r.bodyEdges,l.edges);p.renderOrder=2,p.frustumCulled=!1,d.add(p);const m=new xt(c.edges,o.trimEdges);m.renderOrder=2,m.frustumCulled=!1,d.add(m);const f=[[-i.wheelX,i.wheelRadius,i.frontAxleZ],[i.wheelX,i.wheelRadius,i.frontAxleZ],[-i.wheelX,i.wheelRadius,i.rearAxleZ],[i.wheelX,i.wheelRadius,i.rearAxleZ]],_=[],g=new oe,S=new oe,x=[g,S];for(let y=0;y<f.length;y++){const T=f[y];if(!T)continue;const w=new xt(r.wheelFill,o.blackFillDouble),E=new xt(r.wheelEdges,o.wheelEdges);if(E.renderOrder=2,E.frustumCulled=!1,w.add(E),y<2){const v=x[y];v.position.set(T[0],T[1],T[2]),v.add(w),u.add(v)}else w.position.set(T[0],T[1],T[2]),u.add(w);_.push(w)}const M=Math.abs(i.frontAxleZ),b=Math.abs(i.rearAxleZ);return{root:u,bodyGroup:d,wheels:_,frontWheelPivots:x,halfWidth:i.halfWidth,halfLength:i.halfLength,lf:M,lr:b,wheelbase:M+b,wheelRadius:i.wheelRadius}}function Gr(s,t){s.addBox(t,.54,-.78-.14,3.1,.28,.14),s.addBox(t,.54,.78+.14,3.1,.28,.14),s.addBox(t,.62,0,.9,.22,.78*2+.14);for(const o of[-1.12,1.12]){const a=t+o;sa(s,a,.46,-.78,.46,.16,10),sa(s,a,.46,.78,.46,.16,10),sa(s,a,.46,0,.11,.78*2,6)}}function A_(s,t,e,n){const a=n-2.6,l=a/7,c=e-a*.5+l*.5;for(let u=0;u<7;u++){const d=c+u*l;s.addBox(d,2.66,1.525,1.24,.9,.02),s.addBox(d,2.66,-1.525,1.24,.9,.02)}for(const u of[-n*.34,n*.34]){const d=e+u;t.addBox(d,2.02,1.548,1.04,2.18,.02),t.addBox(d,2.02,-1.548,1.04,2.18,.02)}}function gh(s){const n=new oe,i=[],r=[],o=T=>(i.push(T),T),a=T=>(r.push(T),T),l=new et,c=new et,u=new et,d=new et,h=new et,p=new et,m=new et;Bc(l,[{x:8,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:19.6,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:21.1,pts:[[0,.82],[1.4,.86],[1.46,2.04],[1.32,3.24],[1.02,3.74],[0,3.82]]},{x:22,pts:[[0,.86],[1.26,.92],[1.34,1.88],[1.16,2.3],[.92,2.46],[0,2.5]]}]),c.addBox(13.6,1.54,1.525,10.6,.34,.02),c.addBox(13.6,1.54,-1.525,10.6,.34,.02),c.addBox(21.74,.72,0,.58,.34,2.44),c.addBox(14.2,4.13,0,8.6,.22,1.8),u.addBox(21.66,1.66,0,.76,.56,2.74),u.addBox(19.9,1.66,1.535,1.8,.54,.02),u.addBox(19.9,1.66,-1.535,1.8,.54,.02),d.addPoly([[21.88,2.48,1.06],[21.88,2.48,-1.06],[20.96,3.54,-1.08],[20.96,3.54,1.08]]),d.addBox(19.6,2.86,1.525,1.8,.86,.02),d.addBox(19.6,2.86,-1.525,1.8,.86,.02);for(const T of[10.4,12.4,14.4,16.4])d.addBox(T,2.74,1.525,1.15,.68,.02),d.addBox(T,2.74,-1.525,1.15,.68,.02);h.addBox(22.06,1.48,-.82,.12,.3,.3),h.addBox(22.06,1.48,.82,.12,.3,.3),h.addBox(20.98,3.74,0,.22,.26,.36);const _=13.6;c.addBox(_,4.3,0,1.6,.08,1.24);for(const T of[-.46,.46])c.addPoly([[_+.55,4.35,T-.04],[_+.55,4.35,T+.04],[_-.65,4.82,T+.04],[_-.65,4.82,T-.04]]),c.addPoly([[_-.65,4.82,T-.04],[_-.65,4.82,T+.04],[_+.35,5.26,T+.04],[_+.35,5.26,T-.04]]);c.addBox(_-.65,4.82,0,.09,.09,1.02),u.addBox(_+.35,5.31,0,.22,.08,1.92),u.addBox(_+.35,5.22,-.98,.14,.14,.12),u.addBox(_+.35,5.22,.98,.14,.14,.12),Gr(m,11.2),Gr(m,18.4),m.addBox(7.7,2.34,0,.56,2.74,2.26),m.addBox(-7.3,2.34,0,.56,2.74,2.26);const g=[.2,-14.8],S=14.4;for(const T of g){const w=S*.5,E=[{x:T-w,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:T+w,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]}];Bc(l,E),c.addBox(T,1.54,1.525,S-.16,.34,.02),c.addBox(T,1.54,-1.525,S-.16,.34,.02),c.addBox(T,3.46,1.495,S-.16,.22,.02),c.addBox(T,3.46,-1.495,S-.16,.22,.02),c.addBox(T-3.6,4.13,0,2.8,.22,1.66),c.addBox(T+3.6,4.13,0,2.8,.22,1.66),A_(d,u,T,S),Gr(m,T-4.8),Gr(m,T+4.8)}p.addBox(-22.06,1.52,-.84,.08,.24,.24),p.addBox(-22.06,1.52,.84,.08,.24,.24),u.addBox(-22.05,1.06,0,.06,.36,2.66);const x=Le([{builder:l,colorHex:V.TRAIN_BODY_BLUE,thicknessScale:1.2,silhouette:!0},{builder:c,colorHex:V.WHITE,thicknessScale:1.15,maxDist:70},{builder:u,colorHex:V.TRAIN_YELLOW,thicknessScale:1.25},{builder:d,colorHex:V.SWIFT_GLASS,thicknessScale:1.1,maxDist:75},{builder:h,colorHex:V.HEADLIGHT,thicknessScale:1.45},{builder:p,colorHex:V.SIGNAL_RED,thicknessScale:1.3},{builder:m,colorHex:V.TRAIN_BOGIE,thicknessScale:1,maxDist:42}]);o(x.fill),x.hull&&o(x.hull),o(x.edges);const M=a(be(0,s,!0));if(n.add(new xt(x.fill,M)),x.hull){const T=a(yl(16777215,s,{thicknessScale:1.1,perVertexColor:!0})),w=new xt(x.hull,T);w.renderOrder=1,n.add(w)}const b=a(ge(16777215,s,{perInstanceColor:!0})),y=new xt(x.edges,b);return y.renderOrder=2,y.frustumCulled=!1,n.add(y),{root:n,halfLength:22,halfWidth:1.5,dispose(){for(const T of i)T.dispose();for(const T of r)T.dispose()}}}const oa=9.81,Hc=4;function En(s,t,e){return s<t?t:s>e?e:s}function gs(s,t,e){const n=En((e-s)/(t-s),0,1);return n*n*(3-2*n)}function cl(s,t,e,n,i,r,o,a,l){const c=r-s,u=o,d=Math.abs(t),h=Math.abs(e);return!(Math.abs(c)>=a+n*d+i*h||Math.abs(u)>=l+n*h+i*d||Math.abs(c*t+u*e)>=n+a*d+l*h||Math.abs(c*e-u*t)>=i+a*h+l*d)}function Gc(s,t,e,n,i,r,o,a,l,c,u,d){const h=o-s,p=a-t,m=Math.abs(e*l+n*c),f=Math.abs(n*l-e*c);return!(Math.abs(h*e+p*n)>=i+u*m+d*f||Math.abs(h*n-p*e)>=r+u*f+d*m||Math.abs(h*l+p*c)>=u+i*m+r*f||Math.abs(h*c-p*l)>=d+i*f+r*m)}class b_{state={x:Ht.START_LANE_X,yaw:0,vx:0,vy:0,yawRate:0,steerAngle:0,visualSteerAngle:0,worldVx:0,worldForwardSpeed:0,travelDelta:0,gear:1,shiftTimer:0,isShifting:!1,ax:0,ay:0,bodyRoll:0,bodyPitch:0,tireSlip:0,wheelSpin:0,cosYaw:1,sinYaw:0};rollVel=0;pitchVel=0;steerHoldTime=0;lastSteerDir=0;launchPhase=0;clutchLurchTimer=0;mass=kt.BICYCLE.MASS_KG;lf=kt.BICYCLE.LF_M;lr=kt.BICYCLE.LR_M;wheelbase=kt.BICYCLE.LF_M+kt.BICYCLE.LR_M;iz=kt.BICYCLE.IZ_KGM2;cgHeight=kt.BICYCLE.CG_HEIGHT_M;weightN=kt.BICYCLE.MASS_KG*oa;fzFrontStatic=kt.BICYCLE.MASS_KG*oa*(kt.BICYCLE.LR_M/(kt.BICYCLE.LF_M+kt.BICYCLE.LR_M));fzRearStatic=kt.BICYCLE.MASS_KG*oa*(kt.BICYCLE.LF_M/(kt.BICYCLE.LF_M+kt.BICYCLE.LR_M));reset(t=Ht.START_LANE_X){const e=this.state;e.x=t,e.yaw=0,e.vx=0,e.vy=0,e.yawRate=0,e.steerAngle=0,e.visualSteerAngle=0,e.worldVx=0,e.worldForwardSpeed=0,e.travelDelta=0,e.gear=1,e.shiftTimer=0,e.isShifting=!1,e.ax=0,e.ay=0,e.bodyRoll=0,e.bodyPitch=0,e.tireSlip=0,e.wheelSpin=0,e.cosYaw=1,e.sinYaw=0,this.rollVel=0,this.pitchVel=0,this.steerHoldTime=0,this.lastSteerDir=0,this.launchPhase=0,this.clutchLurchTimer=0}stopImmediately(){const t=this.state;t.vx=0,t.vy=0,t.yawRate=0,t.worldVx=0,t.worldForwardSpeed=0,t.travelDelta=0,t.ax=0,t.ay=0,t.tireSlip=0}step(t,e,n){const i=this.state,r=Math.max(1e-4,Math.min(t,.05)),o=r/Hc,a=kt.BICYCLE.MU_FRONT,l=kt.BICYCLE.MU_REAR,c=kt.BICYCLE.PACEJKA_B_FRONT,u=kt.BICYCLE.PACEJKA_B_REAR,d=kt.BICYCLE.PACEJKA_C,h=kt.BICYCLE.MAX_YAW_RAD,p=kt.BICYCLE.DRIFT_MAX_YAW_RAD,m=e>0?1:e<0?-1:0;m!==0&&m===this.lastSteerDir&&i.vx>8?this.steerHoldTime=Math.min(1.2,this.steerHoldTime+r):m!==0?(this.steerHoldTime=0,this.lastSteerDir=m):(this.steerHoldTime=Math.max(0,this.steerHoldTime-r*2.5),this.steerHoldTime===0&&(this.lastSteerDir=0));const f=gs(.24,.62,this.steerHoldTime),_=n&&m!==0&&i.vx>10?.85:0,g=Math.max(f,_),S=h+(p-h)*Math.max(g,i.tireSlip);let x=0,M=0,b=0,y=0;for(let U=0;U<Hc;U++){const X=i.vx;let $=0;if(n){i.shiftTimer=0,this.clutchLurchTimer=0;const j=kt.BRAKE_DECEL_MS2;i.vx=Math.max(0,i.vx-j*o),$=i.vx>.01?-j:0,i.vx<.2&&(this.launchPhase=0);const gt=i.vx*3.6;let tt=1;for(let C=0;C<kt.GEARS.length;C++){const A=kt.GEARS[C];A&&gt>A.maxKmh*.85&&C<kt.GEARS.length-1&&(tt=C+2)}i.gear=tt}else{const j=38e-5*i.vx*i.vx+(i.vx>.1?.14:0);if(i.shiftTimer>0)i.shiftTimer=Math.max(0,i.shiftTimer-o),$=-(j+1.25),i.vx=Math.max(0,i.vx+$*o),i.shiftTimer===0&&(this.clutchLurchTimer=.15,this.pitchVel+=.14);else{const gt=kt.GEARS[i.gear-1]??kt.GEARS[kt.GEARS.length-1];let tt=gt.accelMs2;if(i.gear===1&&i.vx<3.6){this.launchPhase+=o;const A=1-gs(1.2,3.6,i.vx),k=.78+.34*Math.sin(this.launchPhase*18);tt*=1+(k-1)*A}if(this.clutchLurchTimer>0&&(this.clutchLurchTimer=Math.max(0,this.clutchLurchTimer-o),tt*=1.18),$=tt-j,i.vx=Math.min(kt.MAX_SPEED_MS,Math.max(0,i.vx+$*o)),i.vx*3.6>=gt.maxKmh&&i.gear<kt.GEARS.length){i.gear++;const A=(Math.random()-.35)*.1;i.shiftTimer=kt.SHIFT_PAUSE_SEC+A}}}const nt=(i.vx-X)/o;M=nt;const at=En(24/(i.vx*i.vx+56)+.022,.037,.44),mt=Math.min(.46,at*(1+.58*g)),H=Math.min(.52,Math.max(mt*2.2,.18));let rt=0,ht=mt*7.8;if(e!==0){const j=e*i.yaw<0&&Math.abs(i.yaw)>.03;let gt=1;if(e*i.yaw>0){const C=Math.abs(i.yaw);C>S*.7&&(gt=En(1-(C-S*.7)/(S*.3),0,1))}const tt=j?Math.min(H,mt*1.45):mt;rt=e*tt*gt,e*i.steerAngle<0&&(ht=tt*13.5)}else{const j=gs(.6,3.2,i.vx);if(j>.001){const gt=Math.max(i.vx,7.5),C=(this.wheelbase+.0022*i.vx*i.vx)/gt*(-2.4*i.yaw-kt.BICYCLE.AUTO_STRAIGHT_KD*i.yawRate),A=Math.min(H,mt*.7);rt=En(C,-A,A)*j}ht=Math.max(mt*8.5,.5)}const ut=ht*o,vt=rt-i.steerAngle;Math.abs(vt)<=ut?i.steerAngle=rt:i.steerAngle+=Math.sign(vt)*ut,i.steerAngle=En(i.steerAngle,-H,H);const Ft=i.vx/this.wheelbase*Math.tan(i.steerAngle),Rt=Ft*this.lr,Ot=gs(2,5.5,i.vx);let ct=0;if(Ot>1e-4){const j=Math.max(i.vx,3.5),gt=i.steerAngle-Math.atan2(i.vy+this.lf*i.yawRate,j),tt=-Math.atan2(i.vy-this.lr*i.yawRate,j),C=En(nt,-8.5,6),A=this.mass*this.cgHeight/this.wheelbase*C,k=En(this.fzFrontStatic-A,.28*this.weightN,.76*this.weightN),Y=En(this.fzRearStatic+A,.24*this.weightN,.72*this.weightN),q=n&&i.vx>2.5?.9:1,K=n&&i.vx>2.5?.86:1,Et=1-.15*g,pt=a*q*k*Math.sin(d*Math.atan(c*gt)),lt=l*K*Et*Y*Math.sin(d*Math.atan(u*tt)),zt=Math.cos(i.steerAngle);ct=(pt*zt+lt)/this.mass;const It=ct-i.vx*i.yawRate,Vt=(this.lf*pt*zt-this.lr*lt)/this.iz,Xt=i.vy+It*o,Ct=i.yawRate+Vt*o,ne=Math.abs(pt*Math.sin(i.steerAngle))/this.mass;!n&&i.vx>2&&(i.vx=Math.max(0,i.vx-ne*o)),i.vy=Rt+(Xt-Rt)*Ot,i.yawRate=Ft+(Ct-Ft)*Ot;const Zt=Math.max(Math.abs(gt),Math.abs(tt)),he=gs(.048,.135,Zt)*Ot;he>y&&(y=he)}else i.vy=Rt,i.yawRate=Ft,ct=i.vx*Ft;b=ct,i.yaw+=i.yawRate*o;const Mt=p+.1;i.yaw>Mt?(i.yaw=Mt,i.yawRate>0&&(i.yawRate*=.5)):i.yaw<-Mt&&(i.yaw=-Mt,i.yawRate<0&&(i.yawRate*=.5));const N=Math.cos(i.yaw),Dt=Math.sin(i.yaw),Lt=i.vx*Dt+i.vy*N,Ut=Math.max(0,i.vx*N-i.vy*Dt);i.x+=Lt*o,x+=Ut*o,i.cosYaw=N,i.sinYaw=Dt,i.worldVx=Lt,i.worldForwardSpeed=Ut}i.travelDelta=x,i.isShifting=i.shiftTimer>0,i.wheelSpin+=i.vx/kt.BICYCLE.WHEEL_RADIUS_M*r;const T=1+.75*gs(10,35,i.vx);i.visualSteerAngle=En(i.steerAngle*T,-.52,.52);const w=1-Math.exp(-r*14);i.ax+=(M-i.ax)*w,i.ay+=(b-i.ay)*w,i.tireSlip+=(y-i.tireSlip)*(1-Math.exp(-r*10));const E=En(i.ay*.0125,-.145,.145),v=7.6,O=v*v*(E-i.bodyRoll)-2*.56*v*this.rollVel;this.rollVel+=O*r,i.bodyRoll+=this.rollVel*r;const L=En(i.ax,-14,6.5),B=En(L*.0054,-.072,.036),I=8,F=I*I*(B-i.bodyPitch)-2*.58*I*this.pitchVel;return this.pitchVel+=F*r,i.bodyPitch+=this.pitchVel*r,i}}const zc=-36,zr=96,Wc=260,w_=38,_s=6,Ks=22,Vc=12,R_=14,C_=.08;function Wr(s,t,e){return s<t?t:s>e?e:s}function Un(s,t,e){return s+(t-s)*e}function Mi(s,t){return s+Math.random()*(t-s)}function Vr(s,t){return s+Math.floor(Math.random()*(t-s+1))}function aa(){return Math.random()*2147483647|0}function Xc(s,t){return t==="S"||t==="N"?!0:t==="W"?s.W!==null:s.E!==null}function Yc(s){return s==="WIDE_2X2"?7.6:s==="WIDE_PARKING"?6.8:4.6}function P_(s,t,e){for(let n=0;n<t.length;n++){const i=t[n];if(i!==void 0&&Math.abs(s-i)<e)return!1}return!0}function vn(s,t,e,n,i,r,o,a,l){const c=(o-r)*.5,u=(l-a)*.5;return c<=0||u<=0?!1:cl(s,t,e,n,i,(r+o)*.5,(a+l)*.5,c,u)}class I_{pieces=[];nextId=1;cursorDist=zr;currentProfile="WIDE_2X2";nextIsConnector=!0;tutorialHazardSpawned=!1;lastRoadHadMidblockCrosswalk=!1;lastConnectorKind=null;spawnedBuf=[];removedIdsBuf=[];updateResult;difficulty={intensity:0,tier:1,wave:.5,maxMovingCars:5,carSpawnRate:.85,formationChance:.12,maxKukuriniarze:3,oncomingKukChance:.12,kukSpeedScale:1};constructor(){this.updateResult={spawned:this.spawnedBuf,removedIds:this.removedIdsBuf},this.reset()}reset(){this.pieces.length=0,this.spawnedBuf.length=0,this.removedIdsBuf.length=0,this.nextId=1,this.cursorDist=zr,this.currentProfile="WIDE_2X2",this.nextIsConnector=!0,this.tutorialHazardSpawned=!1,this.lastRoadHadMidblockCrosswalk=!1,this.lastConnectorKind=null,this.updateDifficulty(0,0);const t={kind:"road",id:this.nextId++,profile:"WIDE_2X2",centerLineStyle:"double_solid",startDist:zc,endDist:zr,length:zr-zc,midblockCrosswalkLocalZs:[],parkedCars:[],seed:aa()};for(this.pieces.push(t);this.cursorDist<Wc;){const e=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(e),this.nextIsConnector=!this.nextIsConnector}}update(t,e){this.spawnedBuf.length=0,this.removedIdsBuf.length=0,this.updateDifficulty(t,e);let n=0;for(;n<this.pieces.length;){const r=this.pieces[n];if(!r||t-r.endDist<=w_)break;this.removedIdsBuf.push(r.id),n++}n>0&&this.pieces.splice(0,n);const i=t+Wc;for(;this.cursorDist<i;){const r=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(r),this.spawnedBuf.push(r),this.nextIsConnector=!this.nextIsConnector}return this.updateResult}getDifficulty(){return this.difficulty}queryRoadAt(t,e,n){const i=e-t,r=this.findPieceAtRouteDist(i);if(!r){const p=Kt.WIDE_2X2;return n.pieceId=0,n.pieceKind="road",n.profile="WIDE_2X2",n.leftCurbX=-8.3,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}if(n.pieceId=r.id,n.pieceKind=r.kind,r.kind==="road"){const p=Kt[r.profile];return n.profile=r.profile,n.leftCurbX=-p.curbX,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}const o=i-r.startDist,a=r.southApron+r.crossHalfZ*2;if(o<r.southApron){const p=Kt[r.arms.S];return n.profile=r.arms.S,n.leftCurbX=-p.curbX,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}if(o>a){const p=Kt[r.arms.N];return n.profile=r.arms.N,n.leftCurbX=-p.curbX,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}const l=Kt[r.arms.S],c=Kt[r.arms.N],u=Math.max(l.curbX,c.curbX),d=o<r.southApron+r.crossHalfZ?r.arms.S:r.arms.N,h=Kt[d];return n.profile=d,n.leftCurbX=-u,n.rightCurbX=u,n.openLeft=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_LEFT",n.openRight=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_RIGHT",n.oncomingLaneXs=h.oncomingLaneXs,n.forwardLaneXs=h.forwardLaneXs,n}checkCurbCollision(t,e,n,i,r,o){if(Math.abs(e)>=Ks)return!0;for(let a=0;a<this.pieces.length;a++){const l=this.pieces[a];if(!l)continue;const c=t-l.startDist;if(c<-_s)break;const u=t-l.endDist;if(!(u>_s)){if(l.kind==="road"){const d=Kt[l.profile];if(vn(e,n,i,r,o,-d.sidewalkOuterX,-d.curbX,u,c)||vn(e,n,i,r,o,d.curbX,d.sidewalkOuterX,u,c))return!0;continue}if(this.checkConnectorCurbCollision(l,t,e,n,i,r,o))return!0}}return!1}checkConnectorCurbCollision(t,e,n,i,r,o,a){const l=Kt[t.arms.S],c=Kt[t.arms.N],u=Math.max(l.curbX,c.curbX),d=Math.max(l.sidewalkOuterX,c.sidewalkOuterX),h=e-t.startDist,p=e-(t.startDist+t.southApron),m=e-(t.startDist+t.southApron+t.crossHalfZ*2),f=e-t.endDist;if(p<=_s&&h>=-_s){const S=Math.max(l.sidewalkOuterX,u);if(vn(n,i,r,o,a,-S,-l.curbX,p,h)||vn(n,i,r,o,a,l.curbX,S,p,h))return!0}if(f<=_s&&m>=-_s){const S=Math.max(c.sidewalkOuterX,u);if(vn(n,i,r,o,a,-S,-c.curbX,f,m)||vn(n,i,r,o,a,c.curbX,S,f,m))return!0}const _=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_LEFT",g=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_RIGHT";if(_){if(t.arms.W!==null&&(vn(n,i,r,o,a,-Ks,-c.curbX,f,m)||vn(n,i,r,o,a,-Ks,-l.curbX,p,h)))return!0}else if(vn(n,i,r,o,a,-d,-u,m,p))return!0;if(g){if(t.arms.E!==null&&(vn(n,i,r,o,a,c.curbX,Ks,f,m)||vn(n,i,r,o,a,l.curbX,Ks,p,h)))return!0}else if(vn(n,i,r,o,a,u,d,m,p))return!0;return!1}findPieceAtRouteDist(t){const e=this.pieces.length;if(e===0)return null;let n=0,i=e-1;for(;n<=i;){const o=n+i>>>1,a=this.pieces[o];if(!a)break;if(t<a.startDist)i=o-1;else if(t>a.endDist)n=o+1;else return a}const r=this.pieces[0];return r&&t<r.startDist?r:this.pieces[e-1]??null}updateDifficulty(t,e){const n=Wr(e/45*.72+t/3800*.28,0,1),i=.5+.5*Math.sin(t*.0042-.8),r=Wr(n*(.76+.24*i),0,1),o=Math.min(5,Math.floor(n*5)+1),a=this.difficulty;a.intensity=r,a.tier=o,a.wave=i,a.maxMovingCars=Math.round(Un(5,10,r)),a.carSpawnRate=Un(.85,1.65,r),a.formationChance=Un(.12,.68,r),a.maxKukuriniarze=Math.round(Un(3,6,r)),a.oncomingKukChance=Un(.12,.34,r),a.kukSpeedScale=Un(1,1.32,r)}pickNextProfile(t){const e=Math.random(),n=this.difficulty.tier>=2;if(t==="WIDE_2X2")return e<(n?.44:.62)?"WIDE_2X2":"WIDE_PARKING";if(t==="WIDE_PARKING"){const o=n?.44:.2,a=n?.34:.55;return e<o?"NARROW_1X1":e<o+a?"WIDE_2X2":"WIDE_PARKING"}const i=n?.36:.2,r=n?.32:.4;return e<i?"NARROW_1X1":e<i+r?"WIDE_PARKING":"WIDE_2X2"}spawnRoadSegment(){const t=this.cursorDist,e=Ht.SEGMENT_LENGTH,n=this.difficulty.tier,i=this.difficulty.intensity;let r;if(n<=1)r=Vr(9,13);else{const p=Math.round(Un(11,9,i));r=Vr(6,Math.max(6,p))}const o=r*e,a=t+o;this.cursorDist=a;const l=[];if(o>=96&&!this.lastRoadHadMidblockCrosswalk&&Math.random()<.52){const h=Mi(.45,.58);l.push(-o*h),this.lastRoadHadMidblockCrosswalk=!0}else this.lastRoadHadMidblockCrosswalk=!1;const c=this.pickCenterLineStyle(this.currentProfile),u=c!=="double_solid",d=this.currentProfile==="WIDE_PARKING"?this.generateParkedCars(o,l,u):[];return{kind:"road",id:this.nextId++,profile:this.currentProfile,centerLineStyle:c,startDist:t,endDist:a,length:o,midblockCrosswalkLocalZs:l,parkedCars:d,seed:aa()}}pickCenterLineStyle(t){if(t==="WIDE_2X2")return"double_solid";const e=Math.random();return t==="WIDE_PARKING"?e<.44?"double_solid":e<.82?"dashed":"none":e<.35?"double_solid":e<.8?"dashed":"none"}generateParkedCars(t,e,n){const i=[],r=Kt.WIDE_PARKING,o=r.leftParkingX,a=r.rightParkingX,l=r.curbX-.96,c=-(t-Vc),u=-Vc;if(c>=u)return i;const d=this.difficulty.intensity,h=Un(12.5,10,d),p=Un(22,16.5,d),m=[-1,1];for(let f=0;f<m.length;f++){const _=m[f];if(_===void 0)continue;const g=_===-1?o:a,S=_===-1?Math.PI:0;let x=u-Mi(0,6.5);for(;x>=c;){const M=Math.random(),b=M<.32?1:M<.7+d*.1?2:3;for(let y=0;y<b&&x>=c;y++){if(P_(x,e,R_)){const T=Vr(0,2),w=T===0?0:T===1?1:2,E=Math.random()<.18,v=E?Mi(-.34,.22)*_:Mi(-.24,.22),P=Wr(g+v,-l,l),O=E?.145:.082,L=n&&Math.random()<C_?Math.PI:0;i.push({localZ:x,x:P,yaw:S+L+Mi(-O,O),side:_,variant:w,colorSlot:Vr(0,5)})}y<b-1&&(x-=Mi(5.4,9.2))}x-=Mi(h,p)}}return i}spawnConnectorSegment(){const t=this.currentProfile;let e;if(!this.tutorialHazardSpawned)this.tutorialHazardSpawned=!0,e=this.buildTutorialHazardCandidate(t);else{const i=this.pickNextProfile(t);e=this.buildConnectorCandidate(t,i)}const n=this.validateAndFinalizeConnector(e);return this.currentProfile=n.arms.N,this.lastConnectorKind=n.connectorKind,this.cursorDist=n.endDist,n}buildTutorialHazardCandidate(t){if(Math.random()<.5)return{connectorKind:"RAILWAY",arms:{S:t,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:"closing"};const e=t==="WIDE_2X2"&&Math.random()<.35?"WIDE_PARKING":t;return{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}}buildConnectorCandidate(t,e){const n=Math.random();if(t==="WIDE_PARKING"&&e==="NARROW_1X1")return n<.34?{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:n<.62?{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"NARROW_1X1",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null}:n<.78?{connectorKind:"JUNCTION_T_LEFT",arms:{S:t,N:e,W:"WIDE_2X2",E:null},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:n<.9?{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:t,N:e,W:null,E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null};if(t==="NARROW_1X1"&&e!=="NARROW_1X1")return n<.72?{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}:n<.86?{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"WIDE_2X2"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(t==="NARROW_1X1"&&e==="NARROW_1X1"){if(n<.28){const i=Math.random();return i<.55?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:i<.8?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(n<.58){const i=Math.random()<.55?"WIDE_2X2":"WIDE_PARKING";return{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:i,E:i},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.55?"stop":"yield",railwayInitialState:null}}if(n<.88){const i=Math.random();return i<.4?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:i<.7?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return this.lastConnectorKind!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:this.pickRailwayState()}:{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(t==="WIDE_2X2"&&e==="WIDE_PARKING"||t==="WIDE_PARKING"&&e==="WIDE_2X2"){if(n<.42&&this.lastConnectorKind!=="SEAMLESS_PARKING")return{connectorKind:"SEAMLESS_PARKING",arms:{S:t,N:e,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(n<.68){const i=Math.random()<.5?"WIDE_2X2":"WIDE_PARKING",r=Math.random()<.45?"NARROW_1X1":i;return{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:i,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(n<.88){const i=Math.random();return i<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:t,N:e,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:i<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:t,N:e,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_PARKING",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}if(t==="WIDE_PARKING"&&e==="WIDE_PARKING"){if(n<.28)return{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_PARKING",E:"WIDE_PARKING"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(n<.56){const i=Math.random();return i<.34?{connectorKind:"JUNCTION_T_LEFT",arms:{S:t,N:e,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:i<.68?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:t,N:e,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"NARROW_1X1",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}if(n<.74){const i=Math.random()<.5;return{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:i?"NARROW_1X1":"WIDE_2X2",E:i?"WIDE_2X2":"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:i?["S","E"]:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}}return n<.9||this.lastConnectorKind==="RAILWAY"?{connectorKind:"JUNCTION_PLUS",arms:{S:t,N:e,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.6?"stop":"yield",railwayInitialState:null}:{connectorKind:"RAILWAY",arms:{S:t,N:e,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:this.pickRailwayState()}}if(n<.36){const i=Math.random()<.65?"WIDE_2X2":"WIDE_PARKING",r=Math.random()<.25?"NARROW_1X1":i;return{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:i,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(n<.68){const i=Math.random();return i<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:i<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"NARROW_1X1",E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return n<.84&&this.lastConnectorKind!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:this.pickRailwayState()}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}pickRailwayState(){const t=Math.random(),e=Un(.55,.78,this.difficulty.intensity);return t>e?"open":Math.random()<.65?"closing":"closed"}validateAndFinalizeConnector(t){const e=t.connectorKind;let n=t.arms;e==="JUNCTION_PLUS"?(n.W===null||n.E===null)&&(n={S:n.S,N:n.N,W:n.W??"NARROW_1X1",E:n.E??"NARROW_1X1"}):e==="JUNCTION_T_LEFT"?(n.W===null||n.E!==null)&&(n={S:n.S,N:n.N,W:n.W??"NARROW_1X1",E:null}):e==="JUNCTION_T_RIGHT"?(n.W!==null||n.E===null)&&(n={S:n.S,N:n.N,W:null,E:n.E??"NARROW_1X1"}):(n.W!==null||n.E!==null)&&(n={S:n.S,N:n.N,W:null,E:null});let i=t.control,r=t.priorityPair,o=e==="RAILWAY"?t.railwayInitialState??"closing":null;e==="RAILWAY"||e==="SEAMLESS_PARKING"?(i="NONE",r=null):i==="NONE"?(i="PRIORITY_PAIR",r=["S","N"]):i==="EQUAL_RIGHT_HAND"?n.S==="NARROW_1X1"&&n.N==="NARROW_1X1"&&(n.W===null||n.W==="NARROW_1X1")&&(n.E===null||n.E==="NARROW_1X1")?r=null:(i="PRIORITY_PAIR",r=["S","N"]):i==="SIGNALIZED"?r=null:(r===null||r[0]===r[1]||!Xc(n,r[0])||!Xc(n,r[1]))&&(r=["S","N"]);let a=null,l=!1,c=!1,u=!1;if(i==="SIGNALIZED"){u=Math.random()<.28;const P=Math.max(Kt[n.S].roadClass,Kt[n.N].roadClass),O=Math.max(n.W!==null?Kt[n.W].roadClass:0,n.E!==null?Kt[n.E].roadClass:0);if(r=(P>O?!0:O>P?!1:Math.random()<.5)||n.W===null||n.E===null?["S","N"]:["W","E"],u){const B=r[0]==="S"||r[1]==="S";a=B?null:"yield",l=!B&&n.W!==null,c=!B&&n.E!==null}}else if(i==="NONE")a=null,l=!1,c=!1;else if(i==="EQUAL_RIGHT_HAND")a=null,l=!1,c=n.E!==null;else if(r!==null){const P=r[0],O=r[1];P==="S"||O==="S"?(a=null,l=!1,c=P==="E"||O==="E"):(a=t.preferredSubordinateSign,l=n.W!==null&&(P==="W"||O==="W"),c=n.E!==null&&(P==="E"||O==="E"))}let d,h=!1,p=!1,m,f;if(e==="RAILWAY")d=3.8,h=!1,p=!1,m=6,f=4;else if(e==="SEAMLESS_PARKING")d=3,h=!1,p=!1,m=3,f=3;else{const P=n.W!==null?Yc(n.W):0,O=n.E!==null?Yc(n.E):0;d=Math.max(P,O,4.6);const L=i==="SIGNALIZED"?.85:.45;h=Math.random()<L,p=Math.random()<L,m=h?12.5:3,f=p?12.5:3}const _=m+d*2+f,g=-(m+d),S=this.cursorDist,x=S+_,M=this.difficulty.intensity;let b=0;if(e!=="RAILWAY"&&e!=="SEAMLESS_PARKING"){const P=1+M*2.15+Mi(-.25,.35);b=Wr(Math.round(P),1,3)}const y=M<.35?12:M<.72?10:8,T=i==="PRIORITY_PAIR"&&r!==null&&!(r[0]==="S"&&r[1]==="N"||r[0]==="N"&&r[1]==="S"||r[0]==="W"&&r[1]==="E"||r[0]==="E"&&r[1]==="W"),w=i==="PRIORITY_PAIR"&&r!==null&&(T||Math.random()<.28);let E=0;e==="RAILWAY"&&(E=Math.random()<.45?3:0);const v=o!==null&&o!=="open"||a!==null||c||l;return{kind:"connector",id:this.nextId++,connectorKind:e,arms:n,control:i,priorityPair:r,playerSubordinateSign:a,yieldToWest:l,yieldToEast:c,crosswalkSouth:h,crosswalkNorth:p,showT6Plate:w,railwayInitialState:o,railwayTracks:1,railwayG1Count:E,isBrakeHazard:v,crossTrafficCount:b,signalCycleBeats:y,signalFlashingAmber:u,startDist:S,endDist:x,length:_,southApron:m,northApron:f,crossHalfZ:d,centerLocalZ:g,seed:aa()}}}const L_=.68,D_=.26,N_=1.58;function se(s){const t=[];for(let e=0;e<s.length-1;e++){const n=s[e],i=s[e+1];n!==void 0&&i!==void 0&&t.push([n[0],n[1],i[0],i[1]])}return t}function Pe(...s){const t=[];for(let e=0;e<s.length;e++){const n=s[e];if(n!==void 0)for(let i=0;i<n.length;i++){const r=n[i];r!==void 0&&t.push(r)}}return t}const Kc=Pe(se([[0,0],[.5,1],[1,0]]),[[.18,.36,.82,.36]]),Zc=se([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.76,0],[1,.18]]),qc=Pe(se([[1,1],[0,1],[0,0],[1,0]]),[[0,.52,.78,.52]]),$c=se([[0,1],[0,0],[1,0]]),Jc=se([[0,0],[0,1],[1,0],[1,1]]),Xr=se([[.24,1],[.76,1],[1,.78],[1,.22],[.76,0],[.24,0],[0,.22],[0,.78],[.24,1]]),jc=se([[1,.84],[.76,1],[.22,1],[0,.82],[0,.62],[.22,.52],[.78,.48],[1,.36],[1,.18],[.76,0],[.22,0],[0,.16]]),la=se([[0,1],[1,1],[0,0],[1,0]]),Zs=[[.42,1.12,.74,1.32]],O_=[[.45,1.18,.55,1.24],[.55,1.18,.45,1.24]],Yr={A:{width:1,strokes:Kc},B:{width:1,strokes:Pe(se([[0,0],[0,1],[.74,1],[.96,.84],[.96,.66],[.74,.52],[0,.52]]),se([[.74,.52],[1,.36],[1,.16],[.76,0],[0,0]]))},C:{width:1,strokes:Zc},D:{width:1,strokes:se([[0,0],[0,1],[.68,1],[1,.74],[1,.26],[.68,0],[0,0]])},E:{width:1,strokes:qc},F:{width:.92,strokes:Pe(se([[0,0],[0,1],[.92,1]]),[[0,.52,.72,.52]])},G:{width:1,strokes:se([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.8,0],[1,.2],[1,.48],[.54,.48]])},H:{width:1,strokes:[[0,0,0,1],[1,0,1,1],[0,.52,1,.52]]},I:{width:.56,strokes:[[.04,1,.52,1],[.28,1,.28,0],[.04,0,.52,0]]},J:{width:.92,strokes:se([[.92,1],[.92,.22],[.68,0],[.22,0],[0,.22]])},K:{width:1,strokes:[[0,0,0,1],[1,1,0,.46],[.28,.62,1,0]]},L:{width:.92,strokes:$c},M:{width:1.12,strokes:se([[0,0],[0,1],[.56,.36],[1.12,1],[1.12,0]])},N:{width:1,strokes:Jc},O:{width:1,strokes:Xr},P:{width:1,strokes:se([[0,0],[0,1],[.76,1],[1,.82],[1,.62],[.76,.46],[0,.46]])},Q:{width:1,strokes:Pe(Xr,[[.62,.28,1.04,-.06]])},R:{width:1,strokes:Pe(se([[0,0],[0,1],[.76,1],[1,.82],[1,.64],[.76,.48],[0,.48]]),[[.58,.48,1,0]])},S:{width:1,strokes:jc},T:{width:1,strokes:[[0,1,1,1],[.5,1,.5,0]]},U:{width:1,strokes:se([[0,1],[0,.22],[.24,0],[.76,0],[1,.22],[1,1]])},V:{width:1,strokes:se([[0,1],[.5,0],[1,1]])},W:{width:1.16,strokes:se([[0,1],[.24,0],[.58,.62],[.92,0],[1.16,1]])},X:{width:1,strokes:[[0,1,1,0],[1,1,0,0]]},Y:{width:1,strokes:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},Z:{width:1,strokes:la},Ą:{width:1,strokes:Pe(Kc,se([[.94,0],[.82,-.18],[1.04,-.22]]))},Ć:{width:1,strokes:Pe(Zc,Zs)},Ę:{width:1,strokes:Pe(qc,se([[.76,0],[.64,-.18],[.9,-.22]]))},Ł:{width:.94,strokes:Pe($c,[[-.1,.36,.56,.72]])},Ń:{width:1,strokes:Pe(Jc,Zs)},Ó:{width:1,strokes:Pe(Xr,Zs)},Ś:{width:1,strokes:Pe(jc,Zs)},Ź:{width:1,strokes:Pe(la,Zs)},Ż:{width:1,strokes:Pe(la,O_)},0:{width:1,strokes:Pe(Xr,[[.18,.18,.82,.82]])},1:{width:.72,strokes:Pe(se([[.12,.78],[.42,1],[.42,0]]),[[.08,0,.72,0]])},2:{width:1,strokes:se([[.02,.78],[.24,1],[.76,1],[1,.78],[1,.58],[0,0],[1,0]])},3:{width:1,strokes:Pe(se([[.04,.86],[.26,1],[.78,1],[1,.8],[1,.64],[.74,.52],[.34,.52]]),se([[.74,.52],[1,.36],[1,.18],[.76,0],[.24,0],[.02,.16]]))},4:{width:1,strokes:Pe(se([[.78,0],[.78,1],[0,.34],[1,.34]]))},5:{width:1,strokes:se([[.98,1],[.04,1],[.04,.56],[.76,.56],[1,.38],[1,.18],[.76,0],[.22,0],[0,.16]])},6:{width:1,strokes:se([[.92,.86],[.72,1],[.26,1],[0,.76],[0,.2],[.24,0],[.76,0],[1,.2],[1,.42],[.76,.56],[0,.56]])},7:{width:1,strokes:se([[0,1],[1,1],[.32,0]])},8:{width:1,strokes:Pe(se([[.24,.52],[.04,.68],[.04,.84],[.26,1],[.74,1],[.96,.84],[.96,.68],[.76,.52],[.24,.52],[0,.36],[0,.18],[.24,0],[.76,0],[1,.18],[1,.36],[.76,.52]]))},9:{width:1,strokes:se([[1,.46],[.24,.46],[0,.62],[0,.82],[.24,1],[.76,1],[1,.8],[1,.22],[.76,0],[.24,0],[.06,.14]])}," ":{width:.62,strokes:[]},".":{width:.28,strokes:[[.1,0,.2,.08],[.1,.08,.2,0]]},",":{width:.32,strokes:[[.2,.1,.06,-.14]]},"!":{width:.34,strokes:[[.17,1,.17,.28],[.17,.1,.17,0]]},"?":{width:.92,strokes:Pe(se([[.08,.78],[.28,1],[.74,1],[.92,.82],[.92,.64],[.46,.42],[.46,.28]]),[[.46,.1,.46,0]])},"*":{width:.72,strokes:[[.36,.54,.36,.98],[.14,.64,.58,.88],[.58,.64,.14,.88]]},":":{width:.3,strokes:[[.15,.72,.15,.64],[.15,.24,.15,.16]]},"/":{width:.72,strokes:[[.06,0,.66,1]]},"-":{width:.72,strokes:[[.08,.5,.64,.5]]},"+":{width:.76,strokes:[[.06,.5,.7,.5],[.38,.18,.38,.82]]},"[":{width:.48,strokes:se([[.42,1.04],[.1,1.04],[.1,-.04],[.42,-.04]])},"]":{width:.48,strokes:se([[.06,1.04],[.38,1.04],[.38,-.04],[.06,-.04]])},"(":{width:.48,strokes:se([[.42,1.04],[.16,.72],[.16,.28],[.42,-.04]])},")":{width:.48,strokes:se([[.06,1.04],[.32,.72],[.32,.28],[.06,-.04]])},"%":{width:1,strokes:Pe([[.06,0,.94,1]],se([[.06,.94],[.3,.94],[.3,.7],[.06,.7],[.06,.94]]),se([[.7,.3],[.94,.3],[.94,.06],[.7,.06],[.7,.3]]))},"'":{width:.26,strokes:[[.13,1,.13,.74]]},'"':{width:.5,strokes:[[.12,1,.12,.76],[.38,1,.38,.76]]}},U_=`
in vec3 aStart;
in vec3 aEnd;
in vec3 aColor;

uniform float uLineWidth;
uniform float uGlow;

out vec2 vLocalPos;
out float vSegLen;
out vec3 vColor;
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
`,F_=`
uniform float uTime;
uniform float uLineWidth;
uniform float uGlow;
uniform float uFogDensity;
uniform float uKickPulse;

in vec2 vLocalPos;
in float vSegLen;
in vec3 vColor;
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
  float boost = 1.0 + uKickPulse * 0.22;

  vec3 col = vColor * (core * 1.15 + halo) * shimmer * boost;
  float alpha = clamp(core + halo * 0.85, 0.0, 1.0);

  if (uFogDensity > 0.0) {
    float fog = exp(-uFogDensity * vDist);
    col *= fog;
    alpha *= fog;
  }

  if (alpha < 0.005) discard;
  fragColor = vec4(col, alpha);
}
`;class bl{mesh;maxStrokes;instGeo;material;aStart;aEnd;aColor;startAttr;endAttr;colorAttr;tmpColor=new Wt;count=0;constructor(t,e){this.maxStrokes=Math.max(16,t);const n=new fr(1,1);this.instGeo=new vo,this.instGeo.index=n.index,this.instGeo.attributes.position=n.attributes.position,this.instGeo.attributes.uv=n.attributes.uv,n.dispose(),this.aStart=new Float32Array(this.maxStrokes*3),this.aEnd=new Float32Array(this.maxStrokes*3),this.aColor=new Float32Array(this.maxStrokes*3),this.startAttr=new un(this.aStart,3),this.endAttr=new un(this.aEnd,3),this.colorAttr=new un(this.aColor,3),this.startAttr.setUsage(Ti),this.endAttr.setUsage(Ti),this.colorAttr.setUsage(Ti),this.instGeo.setAttribute("aStart",this.startAttr),this.instGeo.setAttribute("aEnd",this.endAttr),this.instGeo.setAttribute("aColor",this.colorAttr),this.instGeo.instanceCount=0,this.material=new Ne({glslVersion:yi,uniforms:{uTime:{value:0},uLineWidth:{value:e?.lineWidth??.16},uGlow:{value:e?.glow??.9},uFogDensity:{value:e?.fogDensity??0},uKickPulse:{value:0}},vertexShader:U_,fragmentShader:F_,transparent:!0,depthWrite:!1,depthTest:e?.depthTest??!1,blending:ho,side:e?.frontOnly?Dn:gn}),this.mesh=new xt(this.instGeo,this.material),this.mesh.frustumCulled=!1}begin(){this.count=0}addSegment(t,e,n,i,r,o,a){if(this.count>=this.maxStrokes)return;this.tmpColor.setHex(a);const l=this.count*3;this.aStart[l]=t,this.aStart[l+1]=e,this.aStart[l+2]=n,this.aEnd[l]=i,this.aEnd[l+1]=r,this.aEnd[l+2]=o,this.aColor[l]=this.tmpColor.r,this.aColor[l+1]=this.tmpColor.g,this.aColor[l+2]=this.tmpColor.b,this.count++}addBox(t,e,n,i,r,o=0){const a=n*.5,l=i*.5,c=t-a,u=t+a,d=e-l,h=e+l;this.addSegment(c,h,o,u,h,o,r),this.addSegment(u,h,o,u,d,o,r),this.addSegment(u,d,o,c,d,o,r),this.addSegment(c,d,o,c,h,o,r)}addText(t,e){const i=t.toLocaleUpperCase("pl-PL").split(`
`),r=e.scale,o=r*L_,a=r*D_,l=r*(e.lineSpacing??N_),c=e.align??"left",u=e.z??0;let d=0;const h=[];for(let f=0;f<i.length;f++){const _=i[f]??"";let g=0;for(let S=0;S<_.length;S++){const x=_[S]??" ",M=Yr[x]??Yr[" "];g+=M.width*o,S<_.length-1&&(g+=a)}h.push(g),g>d&&(d=g)}const p=(i.length-1)*l+r,m=e.y+p*.5-r;for(let f=0;f<i.length;f++){const _=i[f]??"",g=h[f]??0;let S=e.x;c==="center"?S=e.x-g*.5:c==="right"&&(S=e.x-g);const x=m-f*l;for(let M=0;M<_.length;M++){const b=_[M]??" ",y=Yr[b]??Yr[" "],T=y.strokes;for(let w=0;w<T.length;w++){const E=T[w];E&&this.addSegment(S+E[0]*o,x+E[1]*r,u,S+E[2]*o,x+E[3]*r,u,e.color)}S+=y.width*o+a}}return{width:d,height:p}}addIcon(t){const{icon:e,x:n,y:i,scale:r,color:o}=t,a=t.z??0,l=t.secondaryColor??o;if(e==="prohibition_bottle"){this.drawProhibitionCircle(n,i,a,r,l);const c=[[-.08,.56],[.08,.56],[.08,.28],[.22,.12],[.22,-.52],[-.22,-.52],[-.22,.12],[-.08,.28],[-.08,.56]];this.drawPolyline(c,n,i,a,r,o),this.addSegment(n-.16*r,i-.06*r,a,n+.16*r,i-.06*r,a,o),this.addSegment(n-.16*r,i-.28*r,a,n+.16*r,i-.28*r,a,o);return}if(e==="prohibition_leaf"){this.drawProhibitionCircle(n,i,a,r,l);const c=-.26;this.addSegment(n,i+(c-.24)*r,a,n,i+c*r,a,o);const u=[[0,.78,.09],[-.48,.66,.08],[.48,.66,.08],[-1.02,.5,.07],[1.02,.5,.07],[-1.58,.3,.05],[1.58,.3,.05]];for(let d=0;d<u.length;d++){const h=u[d];if(!h)continue;const p=h[0],m=h[1],f=h[2],_=Math.sin(p),g=Math.cos(p),S=g,x=-_,M=_*m,b=c+g*m,y=_*(m*.48),T=c+g*(m*.48);this.drawPolyline([[0,c],[y-S*f,T-x*f],[M,b],[y+S*f,T+x*f],[0,c]],n,i,a,r,o)}return}if(e==="brake_pedal"){this.drawCircle(n,i,a,r*.62,18,o),this.drawArc(n,i,a,r*.88,-.82,.82,7,l),this.drawArc(n,i,a,r*.88,Math.PI-.82,Math.PI+.82,7,l),this.addSegment(n,i+.32*r,a,n,i-.06*r,a,o),this.addSegment(n,i-.22*r,a,n,i-.3*r,a,o);return}e==="arrow_down_right"&&(this.addSegment(n-.7*r,i+.7*r,a,n+.65*r,i-.65*r,a,o),this.addSegment(n+.65*r,i-.65*r,a,n+.1*r,i-.65*r,a,o),this.addSegment(n+.65*r,i-.65*r,a,n+.65*r,i-.1*r,a,o))}commit(){this.instGeo.instanceCount=this.count,this.startAttr.needsUpdate=!0,this.endAttr.needsUpdate=!0,this.colorAttr.needsUpdate=!0}updateUniforms(t,e){const n=this.material.uniforms.uTime,i=this.material.uniforms.uKickPulse;n&&(n.value=t),i&&(i.value=e)}setFogDensity(t){const e=this.material.uniforms.uFogDensity;e&&(e.value=t)}setLineWidth(t){const e=this.material.uniforms.uLineWidth;e&&(e.value=t)}dispose(){this.instGeo.dispose(),this.material.dispose()}drawPolyline(t,e,n,i,r,o){for(let a=0;a<t.length-1;a++){const l=t[a],c=t[a+1];!l||!c||this.addSegment(e+l[0]*r,n+l[1]*r,i,e+c[0]*r,n+c[1]*r,i,o)}}drawCircle(t,e,n,i,r,o){for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=(a+1)/r*Math.PI*2;this.addSegment(t+Math.cos(l)*i,e+Math.sin(l)*i,n,t+Math.cos(c)*i,e+Math.sin(c)*i,n,o)}}drawArc(t,e,n,i,r,o,a,l){for(let c=0;c<a;c++){const u=r+(o-r)*c/a,d=r+(o-r)*(c+1)/a;this.addSegment(t+Math.cos(u)*i,e+Math.sin(u)*i,n,t+Math.cos(d)*i,e+Math.sin(d)*i,n,l)}}drawProhibitionCircle(t,e,n,i,r){this.drawCircle(t,e,n,i*.92,20,r);const o=i*.92*Math.SQRT1_2;this.addSegment(t-o,e+o,n,t+o,e-o,n,r)}}function Wi(s,t,e,n,i,r,o,a=0){const l=[];for(let c=0;c<o;c++){const u=a+c/o*Math.PI*2;l.push([t+Math.cos(u)*i,e+Math.sin(u)*r,n])}s.addPoly(l)}function ir(s,t,e,n,i){const r=t.uniforms.u_color;r!==void 0&&r.value instanceof Wt&&r.value.setHex(e);const o=s.uniforms.u_fillColor;o!==void 0&&o.value instanceof Wt&&o.value.setHex(n);const a=t.uniforms.u_kickWeight;a!==void 0&&(a.value=i)}function go(s,t,e,n){const i=Le(t),r=be(0,e,n?.doubleSide??!1);s.add(new xt(i.fill,r));const o=ge(16777215,e,{kickWeight:n?.kickWeight??.6,perInstanceColor:!0}),a=new xt(i.edges,o);a.renderOrder=2,a.frustumCulled=!1,s.add(a)}function _h(s,t,e,n,i=192){const r=new bl(i,{lineWidth:n,glow:.75,depthTest:!0,fogDensity:si.FOG_DENSITY_BASE});return r.begin(),r.addText(s,{x:0,y:0,z:0,scale:e,color:t,align:"center"}),r.commit(),r.mesh}function B_(){const s=new et;s.addBox(0,.42,0,1,.84,1),s.addBox(0,.86,0,1.05,.05,1.05);const t=[-.5,.88,.5],e=[.5,.88,.5],n=[.5,.88,-.5],i=[-.5,.88,-.5],r=[-.26,1,.48],o=[.26,1,.48],a=[.26,1,-.48],l=[-.26,1,-.48];s.addPoly([t,e,o,r]),s.addPoly([n,i,l,a]),s.addPoly([e,n,a,o]),s.addPoly([i,t,r,l]),s.addPoly([r,o,a,l]);for(const m of[-1,1]){const f=m*.51;for(let _=0;_<3;_++){const g=.22+_*.24;for(const S of[-.28,0,.28])s.addBox(f,g,S,.02,.13,.14)}}const c=new et;c.addBox(0,.5,0,1,1,1),c.addBox(0,1.045,-.15,.38,.09,.2),c.addBox(0,1.045,.22,.38,.09,.2);for(const m of[-1,1]){const f=m*.53;for(let _=0;_<4;_++){const g=.2+_*.21;for(const S of[-.34,-.11,.11,.34])c.addBox(f,g,S,.07,.08,.15)}}const u=new et;u.addBox(0,.45,0,1,.9,1),u.addBox(0,.94,0,1.08,.08,1.08);const d=s.build(),h=c.build(),p=u.build();return{kamienica:d,prlBlock:h,cornerShopShell:p,dispose(){d.dispose(),h.dispose(),p.dispose()}}}function Qc(s,t,e){const n=new oe,i=s==="zabka",r=i?V.ZABKA_GREEN:V.POCZTA_RED,o=i?V.ZABKA_YELLOW:V.POCZTA_YELLOW,a=i?"ŻABKA":"POCZTA POLSKA",l=new et;l.addBox(0,1.9,0,6.2,3.8,.4);const c=new et;c.addBox(0,3.35,.33,6.3,.95,.24),c.addBox(-1.45,1.45,.24,2.2,1.95,.06),c.addBox(1.55,1.2,.24,1.35,2.3,.06),go(n,[{builder:l,colorHex:r,thicknessScale:1.1},{builder:c,colorHex:o,thicknessScale:1.2}],e,{kickWeight:.65});const d=_h(a,r,i?.62:.42,.055,256);return d.position.set(0,3.35,.49),n.add(d),n.rotation.y=t===-1?Math.PI*.42:-Math.PI*.42,n}function Kr(s,t){const e=new oe,n=(l,c,u,d)=>{const h=be(0,t,d?.doubleSide??!0);d?.orderedOcclusion&&(h.transparent=!0);const p=new xt(l.build(),h);p.renderOrder=u,e.add(p);const m=ge(c,t,{kickWeight:d?.kickWeight??.75,thicknessScale:d?.thicknessScale??1.2}),f=new xt(l.buildEdges(),m);f.renderOrder=u+1,f.frustumCulled=!1,e.add(f)},i=2.54,r=new et;if(r.addCylinderY(0,i*.5,0,.05,.06,i,8),n(r,V.METAL_POLE,0,{doubleSide:!1,thicknessScale:.95,kickWeight:.35}),s==="priority"||s==="end_priority"){const l=new et;Wi(l,0,3.1,.085,.62,.62,4,0),n(l,V.WHITE,2,{thicknessScale:1.2});const c=new et;if(Wi(c,0,3.1,.105,.44,.44,4,0),n(c,V.SIGNAL_AMBER,4,{thicknessScale:1.3,orderedOcclusion:!0}),s==="end_priority"){const u=new et,d=.36,h=.065;u.addPoly([[-d-h,3.1-d+h,.125],[-d+h,3.1-d-h,.125],[d+h,3.1+d-h,.125],[d-h,3.1+d+h,.125]]),n(u,V.SIGNAL_RED,6,{thicknessScale:1.25,kickWeight:.9,orderedOcclusion:!0})}return e}if(s==="stop"){const l=new et;Wi(l,0,3.1,.085,.62,.62,8,Math.PI/8),n(l,V.SIGNAL_RED,2,{thicknessScale:1.35,kickWeight:.85});const c=_h("STOP",V.WHITE,.28,.032,96);return c.position.set(0,3.1,.12),c.renderOrder=4,e.add(c),e}const o=new et;o.addPoly([[0,3.1-.56,.085],[.62,3.1+.48,.085],[-.62,3.1+.48,.085]]),n(o,V.SIGNAL_RED,2,{thicknessScale:1.35,kickWeight:.85});const a=new et;return a.addPoly([[0,3.1-.34,.105],[.42,3.1+.34,.105],[-.42,3.1+.34,.105]]),n(a,V.SIGNAL_AMBER,4,{thicknessScale:1.15,kickWeight:.8}),e}function k_(s){const t=new oe,e=new et;e.addCylinderY(Ht.CURB_X+.6,3.1,0,.14,.18,6.2,8),e.addBox(Ht.CURB_X-2.6,5.95,0,6.6,.22,.22),e.addBox(3.4,5.15,.18,.64,1.56,.42),e.addBox(Ht.CURB_X+.1,3.4,.18,.52,1.32,.36),go(t,[{builder:e,colorHex:V.METAL_POLE,thicknessScale:1}],s,{kickWeight:.3});const n=(l,c,u,d)=>{const h=new et;Wi(h,3.4,l,.42,.21,.21,10),Wi(h,Ht.CURB_X+.1,c,.39,.17,.17,10);const p=be(d,s,!0,!0);t.add(new xt(h.build(),p));const m=ge(u,s,{kickWeight:.8,thicknessScale:1.35}),f=new xt(h.buildEdges(),m);return f.renderOrder=2,f.frustumCulled=!1,t.add(f),{fillMat:p,edgeMat:m}},i=n(5.6,3.78,V.SIGNAL_RED,0),r=n(5.15,3.4,V.SIGNAL_AMBER,0),o=n(4.7,3.02,V.SIGNAL_GREEN,0),a=l=>{ir(i.fillMat,i.edgeMat,l==="red"?V.SIGNAL_RED:V.SIGNAL_RED_DIM,l==="red"?V.SIGNAL_RED_GLOW_FILL:0,l==="red"?1:.1),ir(r.fillMat,r.edgeMat,l==="yellow"?V.SIGNAL_AMBER:V.SIGNAL_AMBER_DIM,l==="yellow"?V.SIGNAL_AMBER_GLOW_FILL:0,l==="yellow"?1:.1),ir(o.fillMat,o.edgeMat,l==="green"?V.SIGNAL_GREEN:V.SIGNAL_GREEN_DIM,l==="green"?V.SIGNAL_GREEN_GLOW_FILL:0,l==="green"?1:.1)};return a("green"),{root:t,redMat:i.edgeMat,yellowMat:r.edgeMat,greenMat:o.edgeMat,setLight:a}}function H_(s){const t=new oe,e=new et;e.addBox(0,.04,-.78,64,.08,.14),e.addBox(0,.04,.78,64,.08,.14);for(let M=-30;M<=30;M+=1.6)e.addBox(M,.015,0,.28,.03,2.35);const n=new et,i=new et,r=3.2;for(const M of[-1,1]){const b=M*(Ht.CURB_X+.55);n.addCylinderY(b,2.1,r,.11,.14,4.2,8),n.addBox(b,.62,r+.35,.55,1.24,.55);const y=b,T=3.65,w=r+.14;i.addPoly([[y-.65,T+.38,w],[y-.52,T+.5,w],[y+.65,T-.38,w],[y+.52,T-.5,w]]),i.addPoly([[y-.65,T-.38,w],[y-.52,T-.5,w],[y+.65,T+.38,w],[y+.52,T+.5,w]])}go(t,[{builder:e,colorHex:V.METAL_POLE,thicknessScale:1.05},{builder:n,colorHex:V.METAL_POLE,thicknessScale:1.05},{builder:i,colorHex:V.SIGNAL_RED,thicknessScale:1.3}],s,{doubleSide:!0,kickWeight:.55});const o=new et,a=new et;for(const M of[-1,1]){const b=M*(Ht.CURB_X+.55);Wi(o,b-.34,2.68,r+.18,.2,.2,10),Wi(a,b+.34,2.68,r+.18,.2,.2,10)}const l=be(0,s,!0,!0),c=ge(V.SIGNAL_RED,s,{kickWeight:1,thicknessScale:1.4});t.add(new xt(o.build(),l));const u=new xt(o.buildEdges(),c);u.renderOrder=2,u.frustumCulled=!1,t.add(u);const d=be(0,s,!0,!0),h=ge(V.SIGNAL_RED,s,{kickWeight:1,thicknessScale:1.4});t.add(new xt(a.build(),d));const p=new xt(a.buildEdges(),h);p.renderOrder=2,p.frustumCulled=!1,t.add(p);const m=Ht.CURB_X+.2,f=M=>{const b=new oe;b.position.set(-M*(Ht.CURB_X+.55),1.08,r+.35);const y=new et,T=new et,w=8,E=m/w;for(let v=0;v<w;v++){const P=M*((v+.5)*E);(v%2===0?y:T).addBox(P,0,0,E-.02,.14,.1)}return go(b,[{builder:y,colorHex:V.SIGNAL_RED,thicknessScale:1.2},{builder:T,colorHex:V.WHITE,thicknessScale:1.1}],s,{kickWeight:.65}),b},_=f(1),g=f(-1);t.add(_),t.add(g);const S=(M,b)=>{ir(l,c,M?V.SIGNAL_RED:V.SIGNAL_RED_DIM,M?V.SIGNAL_RED_GLOW_FILL:0,M?1.15:.1),ir(d,h,b?V.SIGNAL_RED:V.SIGNAL_RED_DIM,b?V.SIGNAL_RED_GLOW_FILL:0,b?1.15:.1)},x=M=>{_.rotation.z=M,g.rotation.z=-M};return S(!1,!1),x(Math.PI*.48),{root:t,leftGatePivot:_,rightGatePivot:g,lampLeftMat:c,lampRightMat:h,setLamps:S,setGateAngle:x}}const G_=["S","N","W","E"],qs=["S","W","N","E"];function cr(s,t,e,n){const i=new _e;return i.makeRotationY(n),i.setPosition(s,t,e),i}function bs(s,t){return t==="S"?s.S:t==="N"?s.N:t==="W"?s.W:s.E}function Ie(s,t,e,n,i,r,o){const a=i*.5,l=r*.5,c=[[t-a,e-l,n],[t+a,e-l,n],[t+a,e+l,n],[t-a,e+l,n]];s.addPoly(c,o)}function Zr(s,t,e,n,i){const r=[[t,e-i,n],[t+i,e,n],[t,e+i,n],[t-i,e,n]];s.addPoly(r)}function Hn(s,t,e,n,i,r,o){const a=[];for(let l=0;l<r;l++){const c=o+l/r*Math.PI*2;a.push([t+Math.cos(c)*i,e+Math.sin(c)*i,n])}s.addPoly(a)}function jn(s,t,e,n,i,r,o,a,l=1){const c=a?[[0,-o],[i,r],[-i,r]]:[[-i,-o],[i,-o],[0,r]],u=c[0],d=c[1],h=c[2],p=(u[0]+d[0]+h[0])/3,m=(u[1]+d[1]+h[1])/3,f=[[t+p+(u[0]-p)*l,e+m+(u[1]-m)*l,n],[t+p+(d[0]-p)*l,e+m+(d[1]-m)*l,n],[t+p+(h[0]-p)*l,e+m+(h[1]-m)*l,n]];s.addPoly(f)}function z_(s,t,e,n,i,r,o,a){const l=Math.cos(o),c=Math.sin(o),u=r/c,d=r/l,h=[t+u,e,n],p=[t,e+d,n],m=[t-u,e,n],f=[t,e-d,n];s.addPoly([f,h,p,m],[!1,!1,!1,!1]);const g=[[h,p,l,c],[p,m,-l,c],[m,f,-l,-c],[f,h,l,-c]];for(let S=0;S<g.length;S++){const x=g[S];if(!x)continue;const[M,b,y,T]=x,w=-T,E=y,v=(P,O)=>[t+y*(i*P)+w*(O*r),e+T*(i*P)+E*(O*r),n];{const P=v(1,-1),O=v(1,1);s.addPoly([M,P,O,b],[!0,!0,!0,!1])}}}function xh(s){const t=be(0,s,!1,!1);return t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!1,t}function Si(s,t,e,n){const i=be(e,n,!1,!0);i.polygonOffset=!1;const r=ge(t,n,{faceZ:1,kickWeight:0,thicknessScale:1.25});return{fillMat:i,edgeMat:r,brightHex:s,dimHex:t,glowHex:e,fillMeshes:[]}}function sr(s,t){const e=s.fillMat.uniforms.u_useFill;e&&(e.value=t?1:0);const n=s.fillMat.uniforms.u_fillColor;n&&n.value instanceof Wt&&n.value.setHex(s.glowHex);const i=s.edgeMat.uniforms.u_color;i&&i.value instanceof Wt&&i.value.setHex(t?s.brightHex:s.dimHex);const r=s.edgeMat.uniforms.u_kickWeight;r&&(r.value=t?.85:0);for(let o=0;o<s.fillMeshes.length;o++){const a=s.fillMeshes[o];a&&(a.visible=t)}}function W_(){return{baseFill:new et,backOutline:new et,layer0:[],layer1:[],layer2:[],stopSignY:null}}function V_(s){const t=qs.indexOf(s),e=t>=0?t:0;return{down:qs[e%4],left:qs[(e+1)%4],up:qs[(e+2)%4],right:qs[(e+3)%4]}}function uo(s,t){Zr(s.baseFill,0,t,.095,.44),Zr(s.backOutline,0,t,.078,.44);const i=new et;Zr(i,0,t,.105,.44),s.layer0.push({builder:i,colorHex:V.WHITE,thicknessScale:1.25});const r=new et;Zr(r,0,t,.116,.3),s.layer1.push({builder:r,colorHex:V.SIGNAL_AMBER,thicknessScale:1.3})}function tu(s,t){uo(s,t);const e=.285,n=.055,i=Math.SQRT1_2,r=[[(-e+n)*i,t+(-e-n)*i,.128],[(e+n)*i,t+(e-n)*i,.128],[(e-n)*i,t+(e+n)*i,.128],[(-e-n)*i,t+(-e+n)*i,.128]],o=new et;o.addPoly(r),s.layer2.push({builder:o,colorHex:V.SIGNAL_RED,thicknessScale:1.35})}function qr(s,t){const i=Math.PI/8;Hn(s.baseFill,0,t,.095,.44,8,i),Hn(s.backOutline,0,t,.078,.44,8,i);const r=new et;Hn(r,0,t,.105,.44,8,i),s.layer0.push({builder:r,colorHex:V.SIGNAL_RED,thicknessScale:1.35});const o=new et;Hn(o,0,t,.114,.395,8,i),s.layer0.push({builder:o,colorHex:V.WHITE,thicknessScale:.9}),s.stopSignY=t}function $s(s,t){jn(s.baseFill,0,t,.095,.44,.342,.42,!0,1),jn(s.backOutline,0,t,.078,.44,.342,.42,!0,1);const r=new et;jn(r,0,t,.105,.44,.342,.42,!0,1),s.layer0.push({builder:r,colorHex:V.SIGNAL_RED,thicknessScale:1.35});const o=new et;jn(o,0,t,.116,.44,.342,.42,!0,.68),s.layer1.push({builder:o,colorHex:V.SIGNAL_AMBER,thicknessScale:1.2})}function X_(s,t){jn(s.baseFill,0,t,.095,.44,.42,.342,!1,1),jn(s.backOutline,0,t,.078,.44,.42,.342,!1,1);const r=new et;jn(r,0,t,.105,.44,.42,.342,!1,1),s.layer0.push({builder:r,colorHex:V.SIGNAL_RED,thicknessScale:1.35});const o=new et;jn(o,0,t,.116,.44,.42,.342,!1,.7),s.layer1.push({builder:o,colorHex:V.SIGNAL_AMBER,thicknessScale:1.15});const a=new et;z_(a,0,t-.088,.128,.155,.032,Math.PI*.25),s.layer2.push({builder:a,colorHex:V.WHITE,thicknessScale:1.35})}function ca(s,t,e,n,i){Ie(s.baseFill,0,t,.095,.62,.62),Ie(s.backOutline,0,t,.078,.62,.62);const o=new et;Ie(o,0,t,.105,.62,.62),s.layer0.push({builder:o,colorHex:V.SIGNAL_AMBER,thicknessScale:1.2});const a=V_(e),[l,c]=i,u=w=>{const E=a[w];return E===l||E===c},d=w=>bs(n,a[w])!==null,h=new et,p=.026,m=.22;let f=!1;d("down")&&!u("down")&&(Ie(h,0,t-m*.5,.115,p*2,m),f=!0),d("up")&&!u("up")&&(Ie(h,0,t+m*.5,.115,p*2,m),f=!0),d("left")&&!u("left")&&(Ie(h,-m*.5,t,.115,m,p*2),f=!0),d("right")&&!u("right")&&(Ie(h,m*.5,t,.115,m,p*2),f=!0),f&&s.layer1.push({builder:h,colorHex:V.METAL_POLE,thicknessScale:.95});const _=u("down"),g=u("up"),S=u("left"),x=u("right"),M=new et,b=.064,y=.235,T=.128;if(Ie(M,0,t,T,b*2,b*2,[!_,!x,!g,!S]),_){const w=y-b;Ie(M,0,t-b-w*.5,T,b*2,w,[!0,!0,!1,!0])}if(g){const w=y-b;Ie(M,0,t+b+w*.5,T,b*2,w,[!1,!0,!0,!0])}if(S){const w=y-b;Ie(M,-b-w*.5,t,T,w,b*2,[!0,!1,!0,!0])}if(x){const w=y-b;Ie(M,b+w*.5,t,T,w,b*2,[!0,!0,!0,!1])}s.layer2.push({builder:M,colorHex:V.WHITE,thicknessScale:1.35})}function Mh(s,t,e){if(t==="S")return s.playerSubordinateSign??"yield";const n=bs(s.arms,t);if(!n||!s.priorityPair)return"yield";const[i,r]=s.priorityPair,o=bs(s.arms,i)??s.arms.S,a=bs(s.arms,r)??s.arms.S,l=Math.max(Kt[o].curbX,Kt[a].curbX);return Kt[n].curbX<l||s.playerSubordinateSign==="stop"||(s.seed*1103515245+e*12345>>>16&3)===0?"stop":"yield"}function Y_(s){const t=-s.southApron,e=-(s.southApron+s.crossHalfZ*2),n=Kt[s.arms.S].curbX,i=Kt[s.arms.N].curbX,r=Math.max(n,i),o=.95,a=s.control==="SIGNALIZED",l=a?s.crosswalkSouth?9.8:.4:1.4,c=a?s.crosswalkNorth?9.8:.4:1.4,u=a?9.8:1.4,d=[{arm:"S",x:n+o,z:Math.min(-.6,t+l),rotY:0},{arm:"N",x:-(i+o),z:Math.max(-s.length+.6,e-c),rotY:Math.PI}];return s.arms.W!==null&&d.push({arm:"W",x:-(r+u),z:Math.min(-.4,t+o),rotY:-Math.PI*.5}),s.arms.E!==null&&d.push({arm:"E",x:r+u,z:Math.max(-s.length+.4,e-o),rotY:Math.PI*.5}),d}function K_(s,t){const e=new oe;if(s.connectorKind==="RAILWAY"||s.connectorKind==="SEAMLESS_PARKING"||s.control!=="PRIORITY_PAIR"&&s.control!=="EQUAL_RIGHT_HAND"&&s.control!=="SIGNALIZED"||s.control==="SIGNALIZED"&&!s.signalFlashingAmber&&(s.seed&255)>=218)return e;const n=s.priorityPair!==null?s.priorityPair[0]==="S"||s.priorityPair[1]==="S":Math.max(Kt[s.arms.S].roadClass,Kt[s.arms.N].roadClass)>=Math.max(s.arms.W!==null?Kt[s.arms.W].roadClass:0,s.arms.E!==null?Kt[s.arms.E].roadClass:0),i=Y_(s),r=[],o=[],a=ge(V.METAL_POLE,t,{faceZ:-1,kickWeight:.25,thicknessScale:1.05}),l=ge(V.WHITE,t,{perInstanceColor:!0,faceZ:1,kickWeight:.55,thicknessScale:1}),c=xh(t);for(let u=0;u<i.length;u++){const d=i[u];if(!d)continue;const h=d.arm,p=bs(s.arms,h);if(!p)continue;const m=W_();let f=3.18;if(s.control==="EQUAL_RIGHT_HAND")X_(m,3.15),f=3.2;else if(s.control==="SIGNALIZED"){const y=h==="S"||h==="N";(n?y:!y)?uo(m,2.65):$s(m,2.65),f=0}else if(s.control==="PRIORITY_PAIR"&&s.priorityPair!==null){const[y,T]=s.priorityPair;if(h===y||h===T)s.showT6Plate?(uo(m,3.65),ca(m,2.75,h,s.arms,s.priorityPair),f=3.7):(uo(m,3.15),f=3.2);else{const E=G_.indexOf(h),v=Mh(s,h,E>=0?E:0);h==="S"||h==="N"&&(y==="W"&&T==="E"||y==="E"&&T==="W")||Kt[p].roadClass===2?s.showT6Plate?(tu(m,4.58),v==="stop"?qr(m,3.62):$s(m,3.62),ca(m,2.75,h,s.arms,s.priorityPair),f=4.64):(tu(m,4.02),v==="stop"?qr(m,2.98):$s(m,2.98),f=4.08):s.showT6Plate?(v==="stop"?qr(m,3.65):$s(m,3.65),ca(m,2.75,h,s.arms,s.priorityPair),f=3.7):(v==="stop"?qr(m,3.15):$s(m,3.15),f=3.2)}}const _=f<=0?.12:0,g=d.x+Math.sin(d.rotY)*_,S=d.z+Math.cos(d.rotY)*_,x=cr(g,0,S,d.rotY);if(f>0){const y=new et;y.addCylinderY(0,f*.5,0,.042,.046,f,8),r.push({builder:y,colorHex:h==="S"?V.METAL_POLE:4608608,thicknessScale:h==="S"?.95:.85,matrix:x})}o.push({builder:m.baseFill,colorHex:0,matrix:x});const M=new oe;M.position.set(g,0,S),M.rotation.y=d.rotY;const b=m.backOutline.buildEdges();if(b.instanceCount>0){const y=new xt(b,a);y.renderOrder=1,M.add(y)}else b.dispose();if(m.layer0.length>0){const y=Le(m.layer0);y.fill.dispose(),y.hull?.dispose();const T=new xt(y.edges,l);T.renderOrder=1,M.add(T)}if(m.layer1.length>0){const y=Le(m.layer1);y.hull?.dispose();const T=new xt(y.fill,c);T.renderOrder=2;const w=new xt(y.edges,l);w.renderOrder=3,M.add(T,w)}if(m.layer2.length>0){const y=Le(m.layer2);y.hull?.dispose();const T=new xt(y.fill,c);T.renderOrder=4;const w=new xt(y.edges,l);w.renderOrder=5,M.add(T,w)}if(m.stopSignY!==null){const y=new bl(36,{lineWidth:.022,glow:.7,depthTest:!0,fogDensity:si.FOG_DENSITY_BASE,frontOnly:!0});y.begin(),y.addText("STOP",{x:0,y:m.stopSignY,z:.132,scale:.185,color:V.WHITE,align:"center"}),y.commit(),y.mesh.renderOrder=6,M.add(y.mesh)}e.add(M)}if(r.length>0){const u=Le(r);u.hull?.dispose();const d=be(0,t,!1),h=ge(V.METAL_POLE,t,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1});e.add(new xt(u.fill,d),new xt(u.edges,h))}if(o.length>0){const u=Le(o);u.edges.dispose(),u.hull?.dispose();const d=be(0,t,!0);d.polygonOffset=!1,e.add(new xt(u.fill,d))}return e}function Z_(s,t,e,n){const i=e-.21;Ie(t,-.115,i,n,.052,.034),Ie(t,0,i,n,.052,.034),Ie(t,.115,i,n,.052,.034),Hn(s,0,e+.105,n,.034,6,0),Ie(s,0,e-.005,n,.056,.095),s.addPoly([[-.072,e-.165,n],[-.038,e-.165,n],[-.006,e-.055,n],[-.034,e-.055,n]]),s.addPoly([[.036,e-.165,n],[.07,e-.165,n],[.034,e-.055,n],[.006,e-.055,n]])}function eu(s,t){const e=new oe;if(s.length===0)return e;const n=.72,i=2.8,r=3.16,o=[],a=[],l=new Map;for(let h=0;h<s.length;h++){const p=s[h];if(!p)continue;const m=cr(p.x,0,p.z,p.rotY),f=new et;f.addCylinderY(0,r*.5,0,.042,.046,r,8),o.push({builder:f,colorHex:p.isPlayerFacing?V.METAL_POLE:4608608,thicknessScale:p.isPlayerFacing?.95:.85,matrix:m});const _=new et;Ie(_,0,i,.095,n,n),a.push({builder:_,colorHex:0,matrix:m});const g=Math.round(p.rotY*100);let S=l.get(g);S||(S={rotY:p.rotY,front:[],back:[]},l.set(g,S));const x=Math.cos(-p.rotY),M=Math.sin(-p.rotY),b=p.x*x+p.z*M,y=-p.x*M+p.z*x,T=cr(b,0,y,0),w=S.front,E=S.back,v=new et;Ie(v,0,i,.078,n,n),E.push({builder:v,colorHex:V.METAL_POLE,thicknessScale:1.05,matrix:T});const P=new et;Ie(P,0,i,.106,n,n);const O=new et;jn(O,0,i,.114,.29,.26,.27,!1,1);const L=new et,B=new et;Z_(L,B,i,.12),w.push({builder:P,colorHex:V.SWIFT_L_BLUE,thicknessScale:1.35,matrix:T},{builder:O,colorHex:V.WHITE,thicknessScale:1.15,matrix:T},{builder:L,colorHex:V.WHITE,thicknessScale:1.1,matrix:T},{builder:B,colorHex:V.SWIFT_L_BLUE,thicknessScale:1.15,matrix:T})}if(o.length>0){const h=Le(o);h.hull?.dispose();const p=be(0,t,!1),m=ge(V.METAL_POLE,t,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1});e.add(new xt(h.fill,p),new xt(h.edges,m))}if(a.length>0){const h=Le(a);h.edges.dispose(),h.hull?.dispose();const p=be(0,t,!0);p.polygonOffset=!1,e.add(new xt(h.fill,p))}const c=ge(V.WHITE,t,{perInstanceColor:!0,faceZ:1,kickWeight:.55,thicknessScale:1}),u=ge(V.METAL_POLE,t,{faceZ:-1,kickWeight:.25,thicknessScale:1.05}),d=(h,p,m)=>{if(h.length===0&&p.length===0)return;const f=new oe;if(f.rotation.y=m,p.length>0){const _=Le(p);_.fill.dispose(),_.hull?.dispose();const g=new xt(_.edges,u);g.renderOrder=1,f.add(g)}if(h.length>0){const _=Le(h);_.fill.dispose(),_.hull?.dispose();const g=new xt(_.edges,c);g.renderOrder=2,f.add(g)}e.add(f)};for(const h of l.values())d(h.front,h.back,h.rotY);return e}function ua(s,t,e,n,i,r,o,a,l,c,u){s.addBox(i,r,o,a,l,c);const h=o+c*.5+.025,p=l*.29;Hn(t,i,r+p,h,u,10,0),Hn(e,i,r,h,u,10,0),Hn(n,i,r-p,h,u,10,0)}function q_(s,t){const e=new oe,n=-s.southApron,i=-(s.southApron+s.crossHalfZ*2),r=Kt[s.arms.S].curbX,o=Kt[s.arms.N].curbX,a=Math.max(r,o),l=s.crosswalkSouth?9.8:.4,c=s.crosswalkNorth?9.8:.4,u=9.8,d=.95,h=[{arm:"S",axis:"NS",x:r+d,z:Math.min(-.5,n+l),rotY:0},{arm:"N",axis:"NS",x:-(o+d),z:Math.max(-s.length+.5,i-c),rotY:Math.PI}];s.arms.W!==null&&h.push({arm:"W",axis:"WE",x:-(a+u),z:n+d,rotY:-Math.PI*.5}),s.arms.E!==null&&h.push({arm:"E",axis:"WE",x:a+u,z:i-d,rotY:Math.PI*.5});const p=Si(V.SIGNAL_RED,V.SIGNAL_RED_DIM,V.SIGNAL_RED_GLOW_FILL,t),m=Si(V.SIGNAL_AMBER,V.SIGNAL_AMBER_DIM,V.SIGNAL_AMBER_GLOW_FILL,t),f=Si(V.SIGNAL_GREEN,V.SIGNAL_GREEN_DIM,V.SIGNAL_GREEN_GLOW_FILL,t),_=Si(V.SIGNAL_RED,V.SIGNAL_RED_DIM,V.SIGNAL_RED_GLOW_FILL,t),g=Si(V.SIGNAL_AMBER,V.SIGNAL_AMBER_DIM,V.SIGNAL_AMBER_GLOW_FILL,t),S=Si(V.SIGNAL_GREEN,V.SIGNAL_GREEN_DIM,V.SIGNAL_GREEN_GLOW_FILL,t),x=[];for(let y=0;y<h.length;y++){const T=h[y];if(!T)continue;const w=bs(s.arms,T.arm);if(!w)continue;const E=Kt[w],v=new et,P=new et,O=new et,L=new et;if(E.roadClass===2){v.addCylinderY(0,3.22,0,.14,.18,6.45,8);const X=-Math.min(E.curbX*.54+.4,4),$=Math.abs(X)+.85;v.addBox(X*.5,6.2,0,$,.22,.22),ua(v,P,O,L,X,5.4,.18,.64,1.56,.42,.21),ua(v,P,O,L,0,3.95,.24,.52,1.32,.36,.17)}else v.addCylinderY(0,2.35,0,.09,.11,4.7,8),ua(v,P,O,L,0,3.95,.28,.52,1.32,.36,.17);x.push({builder:v,colorHex:V.METAL_POLE,thicknessScale:.95,matrix:cr(T.x,0,T.z,T.rotY)});const B=new oe;B.position.set(T.x,0,T.z),B.rotation.y=T.rotY;const I=T.axis==="NS"?p:_,D=T.axis==="NS"?m:g,F=T.axis==="NS"?f:S,U=(X,$)=>{const nt=X.build(),at=X.buildEdges(),mt=new xt(nt,$.fillMat),H=new xt(at,$.edgeMat);H.renderOrder=2,$.fillMeshes.push(mt),B.add(mt,H)};U(P,I),U(O,D),U(L,F),e.add(B)}if(x.length>0){const y=Le(x);y.hull?.dispose();const T=be(0,t,!1),w=ge(V.METAL_POLE,t,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1});e.add(new xt(y.fill,T),new xt(y.edges,w))}const M=(y,T,w,E)=>{sr(T,y==="red"||y==="red_yellow"),sr(w,y==="red_yellow"||y==="yellow"),sr(E,y==="green")},b=(y,T)=>{M(y,p,m,f),M(T,_,g,S)};return b("green","red"),{root:e,setPhases:b}}function nu(s,t){const e=[],i=new et;i.addBox(-t*(.44*.5),0,0,.44,.14,.08),e.push({builder:i,colorHex:V.METAL_POLE,thicknessScale:1});const o=Math.max(2,Math.round(s/.65)),a=s/o,l=.11,c=.06;for(let u=0;u<o;u++){const d=new et,h=t*(u+.5)*a;d.addBox(h,0,0,a,l,c),e.push({builder:d,colorHex:u%2===0?V.SIGNAL_RED:V.WHITE,thicknessScale:1.25})}return Le(e)}function $_(s,t,e,n){if(s<=0)return null;const i=new oe,r=[[e+22,1],[e+44,2],[e+66,3]],o=t+.65,a=.34,l=1.02,c=1.52,u=2.02,d=[],h=[],p=new et,m=new et,f=new et;for(let L=0;L<s;L++){const B=r[L];if(!B)continue;const[I,D]=B,F=new et;F.addCylinderY(o,u*.5,I,.042,.046,u,8),d.push({builder:F,colorHex:V.METAL_POLE,thicknessScale:.95});const U=new et;Ie(U,o,c,I+.095,a,l),h.push({builder:U,colorHex:0}),Ie(f,o,c,I+.078,a,l),Ie(p,o,c,I+.105,a,l);const X=a*.5-.025,$=.11,nt=.13,at=c+l*.5-.18,mt=.25;for(let H=0;H<D;H++){const rt=at-H*mt;m.addPoly([[o-X,rt-nt-$*.5,I+.118],[o+X,rt+nt-$*.5,I+.118],[o+X,rt+nt+$*.5,I+.118],[o-X,rt-nt+$*.5,I+.118]])}}const _=Le(d);_.hull?.dispose();const g=be(0,n,!1),S=ge(V.METAL_POLE,n,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1});i.add(new xt(_.fill,g),new xt(_.edges,S));const x=Le(h);x.edges.dispose(),x.hull?.dispose();const M=be(0,n,!0);M.polygonOffset=!1,i.add(new xt(x.fill,M));const b=ge(V.METAL_POLE,n,{faceZ:-1,kickWeight:.25,thicknessScale:1.05}),y=new xt(f.buildEdges(),b);y.renderOrder=1,i.add(y);const T=ge(V.WHITE,n,{faceZ:1,kickWeight:.55,thicknessScale:1.15}),w=new xt(p.buildEdges(),T);w.renderOrder=2,i.add(w);const E=xh(n),v=new xt(m.build(),E);v.renderOrder=3;const P=ge(V.SIGNAL_RED,n,{faceZ:1,kickWeight:.85,thicknessScale:1.35}),O=new xt(m.buildEdges(),P);return O.renderOrder=4,i.add(v,O),i}function J_(s,t,e,n=0,i=s){const r=new oe,o=t===2,a=o?[-1.9,1.9]:[0],l=o?6.1:4.2,c=-l,u=l-.35,d=s+1.05,h=[],p=new et,m=new et;for(let $=0;$<a.length;$++){const nt=a[$];if(nt!==void 0){p.addBox(0,.055,nt-.78,76,.09,.09),p.addBox(0,.055,nt+.78,76,.09,.09);for(let at=-36;at<=36;at+=1.6)m.addBox(at,.02,nt,.24,.04,2.24)}}h.push({builder:p,colorHex:V.WHITE,thicknessScale:1.15},{builder:m,colorHex:V.METAL_POLE,thicknessScale:.75,maxDist:56});const f=Le(h);f.hull?.dispose();const _=be(0,e,!1),g=ge(V.WHITE,e,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1});r.add(new xt(f.fill,_),new xt(f.edges,g));const S=[],x=Si(V.SIGNAL_RED,V.REFLECTOR_RED,V.SIGNAL_RED_GLOW_FILL,e),M=Si(V.SIGNAL_RED,V.REFLECTOR_RED,V.SIGNAL_RED_GLOW_FILL,e),b=[[u,0],[-u,Math.PI]],y=[-d,d],T=3.05;for(let $=0;$<b.length;$++){const nt=b[$];if(!nt)continue;const[at,mt]=nt,H=new oe;H.position.set(0,0,at),H.rotation.y=mt;const rt=new et,ht=new et;for(let Ot=0;Ot<y.length;Ot++){const ct=y[Ot];if(ct===void 0)continue;const Mt=mt===0?ct:-ct,N=cr(ct,0,at,mt),Dt=new et;Dt.addCylinderY(0,T*.5,0,.11,.14,T,8),Dt.addBox(0,.62,.35,.55,1.24,.55),Dt.addBox(0,2.68,.14,1.06,.48,.06),S.push({builder:Dt,colorHex:V.METAL_POLE,thicknessScale:1,matrix:N}),Hn(rt,Mt-.3,2.68,.195,.185,10,0),Hn(ht,Mt+.3,2.68,.195,.185,10,0)}const ut=new xt(rt.build(),x.fillMat),vt=new xt(rt.buildEdges(),x.edgeMat);vt.renderOrder=2,x.fillMeshes.push(ut);const Ft=new xt(ht.build(),M.fillMat),Rt=new xt(ht.buildEdges(),M.edgeMat);Rt.renderOrder=2,M.fillMeshes.push(Ft),H.add(ut,vt,Ft,Rt),r.add(H)}if(S.length>0){const $=Le(S);$.hull?.dispose();const nt=ge(V.METAL_POLE,e,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1});r.add(new xt($.fill,_),new xt($.edges,nt))}const w=d+.15,E=nu(w,1),v=nu(w,-1);E.hull?.dispose(),v.hull?.dispose();const P=ge(V.WHITE,e,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1}),O=($,nt,at)=>{const mt=new oe;return mt.position.set($,1.08,nt),mt.add(new xt(at.fill,_),new xt(at.edges,P)),r.add(mt),mt},L=O(-d,l,E),B=O(d,l,v),I=O(-d,c,E),D=O(d,c,v),F=$_(n,i,u,e);F&&r.add(F);const U=($,nt)=>{sr(x,$),sr(M,nt)},X=$=>{L.rotation.z=$,B.rotation.z=-$,I.rotation.z=$,D.rotation.z=-$};return U(!1,!1),X(Math.PI*.48),{root:r,curbX:s,trackCount:t,southGateLocalZ:l,northGateLocalZ:c,southLeftGatePivot:L,southRightGatePivot:B,northLeftGatePivot:I,northRightGatePivot:D,setLamps:U,setAllGateAngles:X}}const Qe=.008,st=.22,jt=.014,ve=.015,cn=.022,Ae=42,$r=16,Ke=.24,j_=.24,Js=.5,iu=.5,su=10,ru=12,Ze=2,Q_=.6,Sn=Ze+Q_;function t1(s){let t=(s|0)^2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ha(s,t){const e=s.uniforms.u_color;e!==void 0&&e.value instanceof Wt&&e.value.setHex(t)}function ou(s){const t=s.length,e=new Float32Array(t*3),n=new Float32Array(t*3),i=new oi,r=new Z;for(let a=0;a<t;a++){const l=s[a];if(!l)continue;const c=l[0],u=l[1];e[a*3]=c[0],e[a*3+1]=c[1],e[a*3+2]=c[2],n[a*3]=u[0],n[a*3+1]=u[1],n[a*3+2]=u[2],r.set(c[0],c[1],c[2]),i.expandByPoint(r),r.set(u[0],u[1],u[2]),i.expandByPoint(r)}const o=new vo;return o.setAttribute("position",new qe([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("a_p0",new un(e,3)),o.setAttribute("a_p1",new un(n,3)),o.instanceCount=t,o.boundingSphere=new ai,i.isEmpty()||i.getBoundingSphere(o.boundingSphere),o}function Qt(s,t,e,n=Ht.SEGMENT_LENGTH){const i=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=Math.hypot(i,r,o);if(a<1e-4)return;const l=Math.max(1,Math.ceil(a/n));for(let c=0;c<l;c++){const u=c/l,d=(c+1)/l;s.push([[t[0]+i*u,t[1]+r*u,t[2]+o*u],[t[0]+i*d,t[1]+r*d,t[2]+o*d]])}}function ke(s,t,e){if(t-s<.05)return[];let n=[[s,t]];for(let i=0;i<e.length;i++){const r=e[i];if(!r)continue;const o=Math.min(r[0],r[1]),a=Math.max(r[0],r[1]),l=[];for(let c=0;c<n.length;c++){const u=n[c];if(!u)continue;const d=u[0],h=u[1];a<=d||o>=h?l.push(u):(o-d>.12&&l.push([d,o]),h-a>.12&&l.push([a,h]))}n=l}return n}function _o(s,t,e,n,i,r=ve,o=!0,a=!0){const l=n-i;if(l<.05)return;const c=e*.5,u=Math.max(1,Math.ceil(l/24));for(let d=0;d<u;d++){const h=n-l*d/u,p=n-l*(d+1)/u;s.addPoly([[t-c,r,h],[t+c,r,h],[t+c,r,p],[t-c,r,p]],[o&&d===0,!0,a&&d===u-1,!0])}}function $n(s,t,e,n,i,r=ve,o=!0,a=!0){if(i-n<.05)return;const l=e*.5;s.addPoly([[n,r,t+l],[i,r,t+l],[i,r,t-l],[n,r,t-l]],[!0,a,!0,o])}function e1(s,t,e,n,i=ve){const r=n-e-2*iu;if(r<Js)return;const o=Js+iu,a=Math.floor((r-Js)/o)+1,l=(a-1)*o+Js,c=(e+n)*.5-l*.5,u=j_*.5;for(let d=0;d<t.length;d++){const h=t[d];if(h!==void 0)for(let p=0;p<a;p++){const m=c+p*o,f=m+Js;s.addPoly([[h-u,i,f],[h+u,i,f],[h+u,i,m],[h-u,i,m]])}}}function au(s,t,e){const n=[];for(let r=0;r<s.length;r++){const o=s[r];if(!o)continue;const a=Math.max(t,Math.min(o[0],o[1])),l=Math.min(e,Math.max(o[0],o[1]));l-a>.05&&n.push([a,l])}if(n.length<=1)return n;n.sort((r,o)=>r[0]-o[0]);const i=[n[0]];for(let r=1;r<n.length;r++){const o=n[r],a=i[i.length-1];o[0]<=a[1]+.05?o[1]>a[1]&&(a[1]=o[1]):i.push([o[0],o[1]])}return i}function js(s){return Kt[s].asphaltHalfWidth-.5}function Jr(s){return s==="WIDE_2X2"?[.26,6.6]:s==="WIDE_PARKING"?[.26,3.25]:[.26,3.3]}function da(s,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,u=(e+n)*.5-c*.5,d=.5*.5,h=t+2,p=t-2;for(let m=0;m<l;m++){const f=u+m*1;s.addPoly([[f-d,ve,h],[f+d,ve,h],[f+d,ve,p],[f-d,ve,p]])}}function lu(s,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,u=(e+n)*.5-c*.5,d=.5*.5,h=t-2,p=t+2;for(let m=0;m<l;m++){const f=u+m*1;s.addPoly([[h,ve,f+d],[p,ve,f+d],[p,ve,f-d],[h,ve,f-d]])}}function cu(s,t,e,n,i,r,o=ve){const a=t+.25,l=t-.25,c=[e,n];for(let h=0;h<r.length;h++){const p=r[h];if(!p)continue;const m=Math.max(e,p[0]),f=Math.min(n,p[1]);f-m>.005&&c.push(m,f)}c.sort((h,p)=>h-p);const u=[c[0]];for(let h=1;h<c.length;h++){const p=c[h];p-u[u.length-1]>.004&&u.push(p)}const d=u.length-1;for(let h=0;h<d;h++){const p=u[h],m=u[h+1],f=(p+m)*.5;let _=!1;for(let b=0;b<r.length;b++){const y=r[b];if(y&&f>=y[0]-.002&&f<=y[1]+.002){_=!0;break}}const g=!(_&&i===1),S=!(_&&i===-1),x=h===d-1,M=h===0;s.addPoly([[p,o,a],[m,o,a],[m,o,l],[p,o,l]],[g,x,S,M])}}function uu(s,t,e,n,i,r,o=ve){const a=t-.25,l=t+.25,c=[e,n];for(let h=0;h<r.length;h++){const p=r[h];if(!p)continue;const m=Math.max(e,p[0]),f=Math.min(n,p[1]);f-m>.005&&c.push(m,f)}c.sort((h,p)=>h-p);const u=[c[0]];for(let h=1;h<c.length;h++){const p=c[h];p-u[u.length-1]>.004&&u.push(p)}const d=u.length-1;for(let h=0;h<d;h++){const p=u[h],m=u[h+1],f=(p+m)*.5;let _=!1;for(let b=0;b<r.length;b++){const y=r[b];if(y&&f>=y[0]-.002&&f<=y[1]+.002){_=!0;break}}const g=!(_&&i===-1),S=!(_&&i===1),x=h===d-1,M=h===0;s.addPoly([[a,o,m],[l,o,m],[l,o,p],[a,o,p]],[x,S,M,g])}}function vi(s,t,e,n,i,r,o=[]){const a=i-n;if(a<.5)return;if(t==="P12"){cu(s,e,n,i,r,o,ve);return}if(t==="P13"){const _=Math.max(1,Math.floor((a-.5)/.72)+1),g=(_-1)*.72,S=(n+i)*.5-g*.5;for(let x=0;x<_;x++){const M=S+x*.72;r===1?s.addPoly([[M,cn,e+.3],[M+.5*.5,cn,e-.3],[M-.5*.5,cn,e-.3]]):s.addPoly([[M,cn,e-.3],[M-.5*.5,cn,e+.3],[M+.5*.5,cn,e+.3]])}return}const l=.5,c=1;if(o.length>0){const p=Math.max(1,Math.floor((a-l)/c)+1),m=r===1?n:i-l,f=r===1?1:-1;for(let _=0;_<p;_++){const g=m+_*f*c,S=g+l;cu(s,e,Math.min(g,S),Math.max(g,S),r,o,ve)}return}const u=Math.max(1,Math.floor((a-l)/c)+1),d=(u-1)*c,h=(n+i)*.5-d*.5;for(let p=0;p<u;p++){const m=h+p*c;$n(s,e,l,m-l*.5,m+l*.5,cn)}}function jr(s,t,e,n,i,r,o=[]){const a=i-n;if(a<.5)return;if(t==="P12"){uu(s,e,n,i,r,o,ve);return}if(t==="P13"){const _=Math.max(1,Math.floor((a-.5)/.72)+1),g=(_-1)*.72,S=(n+i)*.5-g*.5;for(let x=0;x<_;x++){const M=S+x*.72;r===-1?s.addPoly([[e-.3,cn,M],[e+.3,cn,M+.5*.5],[e+.3,cn,M-.5*.5]]):s.addPoly([[e+.3,cn,M],[e-.3,cn,M-.5*.5],[e-.3,cn,M+.5*.5]])}return}const l=.5,c=1;if(o.length>0){const p=Math.max(1,Math.floor((a-l)/c)+1),m=r===-1?n:i-l,f=r===-1?1:-1;for(let _=0;_<p;_++){const g=m+_*f*c,S=g+l;uu(s,e,Math.min(g,S),Math.max(g,S),r,o,ve)}return}const u=Math.max(1,Math.floor((a-l)/c)+1),d=(u-1)*c,h=(n+i)*.5-d*.5;for(let p=0;p<u;p++){const m=h+p*c;_o(s,e,l,m+l*.5,m-l*.5,cn)}}function hu(s,t,e,n,i,r=4.6,o=Ht.SEGMENT_LENGTH){const a=Math.floor(-n/o),l=Math.ceil(-e/o);for(let c=a;c<=l;c++){const u=-(c*o+o*.5),d=Math.min(n,u+r*.5),h=Math.max(e,u-r*.5);if(d-h<.8)continue;let p=!1;for(let m=0;m<i.length;m++){const f=i[m];if(f&&d>f[0]-.4&&h<f[1]+.4){p=!0;break}}if(!p)for(let m=0;m<t.length;m++){const f=t[m];f!==void 0&&_o(s,f,.1,d,h)}}}function Qs(s,t,e){s.traverse(n=>{if(n instanceof xt)if(t.add(n.geometry),Array.isArray(n.material))for(let i=0;i<n.material.length;i++){const r=n.material[i];r&&e.add(r)}else n.material&&e.add(n.material)})}function xs(s,t,e,n,i,r,o){n-i<.01||(s.addPoly([[t,st,n],[e,st,n],[e,st,i],[t,st,i]]),s.addPoly([[e,Qe,n],[e,Qe,i],[e,st,i],[e,st,n]]),s.addPoly([[t,Qe,i],[t,Qe,n],[t,st,n],[t,st,i]]),r&&s.addPoly([[t,Qe,n],[e,Qe,n],[e,st,n],[t,st,n]]),o&&s.addPoly([[e,Qe,i],[t,Qe,i],[t,st,i],[e,st,i]]))}function du(s,t,e,n,i,r,o){n-o<.01||(s.addPoly([[t,st,n],[e,st,n],[r,st,o],[i,st,o]]),s.addPoly([[e,Qe,n],[r,Qe,o],[r,st,o],[e,st,n]]),s.addPoly([[i,Qe,o],[t,Qe,n],[t,st,n],[i,st,o]]))}function Qr(s,t,e,n,i){e-t<.01||i-n<.01||(s.addPoly([[t,st,i],[e,st,i],[e,st,n],[t,st,n]]),s.addPoly([[t,Qe,i],[e,Qe,i],[e,st,i],[t,st,i]]),s.addPoly([[e,Qe,n],[t,Qe,n],[t,st,n],[e,st,n]]))}class n1{shared;buildingGeos;curbFillMat;curbEdgeMat;solidLineMat;sideRoadMat;kamienicaMat;prlMat;tmpColor=new Wt;constructor(t){this.shared=t,this.buildingGeos=B_();const e=Ai();this.curbFillMat=be(0,t,!1),this.curbEdgeMat=ge(e.curb,t,{kickWeight:.45,thicknessScale:1.05}),this.solidLineMat=ge(e.lineSolid,t,{kickWeight:.45,thicknessScale:1,blendMax:!0}),this.sideRoadMat=ge(e.sideRoad,t,{kickWeight:.28,thicknessScale:.9,blendMax:!0}),this.kamienicaMat=al(16777215,t,{kickWeight:.5,thicknessScale:.9,instanced:!0,instancedColor:!0}),this.prlMat=al(16777215,t,{kickWeight:.45,thicknessScale:.85,instanced:!0,instancedColor:!0})}applyTheme(t){ha(this.curbEdgeMat,t.curb),ha(this.solidLineMat,t.lineSolid),ha(this.sideRoadMat,t.sideRoad)}createChunk(t){return t.kind==="road"?this.createRoadChunk(t):this.createConnectorChunk(t)}dispose(){this.buildingGeos.dispose(),this.curbFillMat.dispose(),this.curbEdgeMat.dispose(),this.solidLineMat.dispose(),this.sideRoadMat.dispose(),this.kamienicaMat.dispose(),this.prlMat.dispose()}createRoadChunk(t){const e=new oe,n=new Set,i=new Set,r=[],o=Kt[t.profile],a=o.curbX,l=o.sidewalkOuterX,c=o.asphaltHalfWidth,u=t.length,d=new et;xs(d,-l,-a,0,-u,!1,!1),xs(d,a,l,0,-u,!1,!1);const h=d.build();n.add(h),e.add(new xt(h,this.curbFillMat));const p=[],m=[[-l,st],[-a,st],[-a,jt],[a,jt],[a,st],[l,st]];for(let I=0;I<m.length;I++){const D=m[I];D&&Qt(p,[D[0],D[1],0],[D[0],D[1],-u],Ht.SEGMENT_LENGTH)}for(let I=0;I>-u+.5;I-=Ht.SEGMENT_LENGTH)p.push([[-l,st,I],[-a,st,I]]),p.push([[-a,jt,I],[-a,st,I]]),p.push([[a,st,I],[l,st,I]]),p.push([[a,jt,I],[a,st,I]]);const f=ou(p);n.add(f);const _=new xt(f,this.curbEdgeMat);_.renderOrder=2,_.frustumCulled=!1,e.add(_);const g=[],S=[[-$r,0],[-u,-u+$r]];for(let I=0;I<t.midblockCrosswalkLocalZs.length;I++){const D=t.midblockCrosswalkLocalZs[I];D!==void 0&&(g.push([D-Sn,D+Sn]),S.push([D-Sn-$r,D+Sn+$r]))}const x=au(S,-u,0),M=[...g,...x],b=new et,y=(I,D,F,U)=>{_o(b,I,D,F,U,ve,F<-.02,U>-u+.02)};if(t.centerLineStyle==="double_solid"){const I=ke(-u,0,g);for(let D=0;D<I.length;D++){const F=I[D];F&&(y(-.13,.09,F[1],F[0]),y(.13,.09,F[1],F[0]))}}else for(let I=0;I<x.length;I++){const D=x[I];if(!D)continue;const F=ke(D[0],D[1],g);for(let U=0;U<F.length;U++){const X=F[U];X&&(y(-.13,.09,X[1],X[0]),y(.13,.09,X[1],X[0]))}}if(t.profile==="WIDE_2X2")for(let I=0;I<x.length;I++){const D=x[I];if(!D)continue;const F=ke(D[0],D[1],g);for(let U=0;U<F.length;U++){const X=F[U];X&&(y(-3.4,.1,X[1],X[0]),y(Ht.LANE_WIDTH,.1,X[1],X[0]))}}(t.profile==="WIDE_2X2"||t.profile==="NARROW_1X1")&&(y(-c,.1,0,-u),y(c,.1,0,-u));let T=[];if(t.profile==="WIDE_PARKING"){const I=[[-su,0],[-u,-u+su]];for(let F=0;F<t.midblockCrosswalkLocalZs.length;F++){const U=t.midblockCrosswalkLocalZs[F];U!==void 0&&I.push([U-ru,U+ru])}const D=au(I,-u,0);for(let F=0;F<D.length;F++){const U=D[F];if(!U)continue;const X=ke(U[0],U[1],g);for(let $=0;$<X.length;$++){const nt=X[$];nt&&(y(-3.4,Ke,nt[1],nt[0]),y(Ht.LANE_WIDTH,Ke,nt[1],nt[0]))}}T=ke(-u,0,D)}const w=[];if(t.midblockCrosswalkLocalZs.length>0){const[I,D]=Jr(t.profile),F=js(t.profile);for(let U=0;U<t.midblockCrosswalkLocalZs.length;U++){const X=t.midblockCrosswalkLocalZs[U];if(X===void 0)continue;da(b,X,-F,F);const $=Math.min(-.4,X+Ze+2),nt=Math.max(-u+.4,X-Ze-2);vi(b,"P14",$,I,D,1),vi(b,"P14",nt,-D,-I,-1),w.push({x:a+.9,z:X+Ze+.5,rotY:0,isPlayerFacing:!0},{x:-(a+.9),z:X-Ze-.5,rotY:Math.PI,isPlayerFacing:!1})}}if(t.centerLineStyle==="dashed"&&hu(b,[0],-u,0,M,3.6,10),t.profile==="WIDE_2X2")hu(b,[-3.4,Ht.LANE_WIDTH],-u,0,M);else if(t.profile==="WIDE_PARKING")for(let I=0;I<T.length;I++){const D=T[I];D&&e1(b,[-3.4,Ht.LANE_WIDTH],D[0],D[1])}if(b.getRawBuffers().pos.length>0){const I=b.buildEdges();n.add(I);const D=new xt(I,this.solidLineMat);D.renderOrder=1,D.frustumCulled=!1,e.add(D)}if(w.length>0){const I=eu(w,this.shared);Qs(I,n,i),e.add(I)}const{kamRecords:E,prlRecords:v}=this.generateRoadBuildings(t),P=Ai();let O=null;if(E.length>0){O=new ec(this.buildingGeos.kamienica,this.kamienicaMat,E.length),O.frustumCulled=!1;for(let I=0;I<E.length;I++){const D=E[I];D&&(O.setMatrixAt(I,D.matrix),this.tmpColor.setHex(P.cityKamienica[D.colorSlot]),O.setColorAt(I,this.tmpColor))}O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),e.add(O),r.push(O)}let L=null;if(v.length>0){L=new ec(this.buildingGeos.prlBlock,this.prlMat,v.length),L.frustumCulled=!1;for(let I=0;I<v.length;I++){const D=v[I];D&&(L.setMatrixAt(I,D.matrix),this.tmpColor.setHex(P.cityPrl[D.colorSlot]),L.setColorAt(I,this.tmpColor))}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),e.add(L),r.push(L)}const B=this.tmpColor;return{id:t.id,spec:t,group:e,applyTheme(I){if(O){for(let D=0;D<E.length;D++){const F=E[D];F&&(B.setHex(I.cityKamienica[F.colorSlot]),O.setColorAt(D,B))}O.instanceColor&&(O.instanceColor.needsUpdate=!0)}if(L){for(let D=0;D<v.length;D++){const F=v[D];F&&(B.setHex(I.cityPrl[F.colorSlot]),L.setColorAt(D,B))}L.instanceColor&&(L.instanceColor.needsUpdate=!0)}},dispose(){for(const I of n)I.dispose();for(const I of i)I.dispose();for(let I=0;I<r.length;I++)r[I]?.dispose()}}}generateRoadBuildings(t){const e=t1(t.seed^t.id*2654435761),i=Kt[t.profile].buildingX,r=2.6,o=-t.length+r,a=-r,l=[],c=[],u=new Z,d=new Yi,h=new Z,p=()=>{const m=Math.floor(e()*3);return m===0?0:m===1?1:2};for(const m of[-1,1]){let f=a,_=t.profile!=="NARROW_1X1"&&e()<.45,g=_?1:2+Math.floor(e()*2);for(;f>o+7.5;){const S=f-o;if(t.profile!=="NARROW_1X1"&&_&&S>=21){const M=Math.min(S,21+e()*12),b=9+e()*3,y=16.5+e()*11.5,T=.6+e()*1.6,w=m*(i+T+b*.5),E=f-M*.5,v=new _e;u.set(w,0,E),h.set(b,y,M),v.compose(u,d,h),c.push({matrix:v,colorSlot:p()}),f-=M+3.2+e()*3.2}else{const M=t.profile==="NARROW_1X1",b=Math.min(S,M?8.5+e()*5:9.5+e()*5.5),y=M?7.2+e()*2.6:8.2+e()*3.2,T=M?11.5+e()*6.5:13+e()*9,w=M?e()*.45:.2+e()*.9,E=m*(i+w+y*.5),v=f-b*.5,P=new _e;u.set(E,0,v),h.set(y,T,b),P.compose(u,d,h),l.push({matrix:P,colorSlot:p()});const O=M?.35+e()*1:.6+e()*1.6;f-=b+O}g--,g<=0&&t.profile!=="NARROW_1X1"&&(_=!_,g=_?1:2+Math.floor(e()*2))}}return{kamRecords:l,prlRecords:c}}createConnectorChunk(t){const e=new oe,n=new Set,i=new Set,r=Kt[t.arms.S],o=Kt[t.arms.N],a=r.curbX,l=r.sidewalkOuterX,c=o.curbX,u=o.sidewalkOuterX,d=Math.max(a,c),h=t.length,p=-t.southApron,m=-(t.southApron+t.crossHalfZ*2),f=t.centerLocalZ,_=t.arms.W!==null,g=t.arms.E!==null,S=new et,x=[],M=l-a,b=u-c;if(xs(S,-l,-a,0,p,!1,_),xs(S,-u,-c,m,-h,_,!1),_){const j=Math.min(0,p+M),gt=Math.max(-h,m-b);Qr(S,-Ae,-l,p,j),Qr(S,-Ae,-u,gt,m),Qt(x,[-a,st,0],[-a,st,p]),Qt(x,[-a,jt,0],[-a,jt,p]),j<-.05&&Qt(x,[-l,st,0],[-l,st,j]),x.push([[-a,jt,p],[-a,st,p]]),Qt(x,[-a,st,p],[-Ae,st,p]),Qt(x,[-a,jt,p],[-Ae,jt,p]),Qt(x,[-l,st,j],[-Ae,st,j]),Qt(x,[-c,st,m],[-c,st,-h]),Qt(x,[-c,jt,m],[-c,jt,-h]),gt>-h+.05&&Qt(x,[-u,st,gt],[-u,st,-h]),x.push([[-c,jt,m],[-c,st,m]]),Qt(x,[-c,st,m],[-Ae,st,m]),Qt(x,[-c,jt,m],[-Ae,jt,m]),Qt(x,[-u,st,gt],[-Ae,st,gt]);for(let tt=-l-Ht.SEGMENT_LENGTH;tt>-Ae+1;tt-=Ht.SEGMENT_LENGTH)x.push([[tt,st,p],[tt,st,j]]),x.push([[tt,jt,p],[tt,st,p]]);for(let tt=-u-Ht.SEGMENT_LENGTH;tt>-Ae+1;tt-=Ht.SEGMENT_LENGTH)x.push([[tt,st,m],[tt,st,gt]]),x.push([[tt,jt,m],[tt,st,m]])}else du(S,-l,-a,p,-u,-c,m),Qt(x,[-l,st,0],[-l,st,p]),Qt(x,[-a,st,0],[-a,st,p]),Qt(x,[-a,jt,0],[-a,jt,p]),Qt(x,[-l,st,p],[-u,st,m]),Qt(x,[-a,st,p],[-c,st,m]),Qt(x,[-a,jt,p],[-c,jt,m]),Qt(x,[-u,st,m],[-u,st,-h]),Qt(x,[-c,st,m],[-c,st,-h]),Qt(x,[-c,jt,m],[-c,jt,-h]),x.push([[-l,st,p],[-a,st,p]]),x.push([[-a,jt,p],[-a,st,p]]),x.push([[-u,st,m],[-c,st,m]]),x.push([[-c,jt,m],[-c,st,m]]);if(xs(S,a,l,0,p,!1,g),xs(S,c,u,m,-h,g,!1),g){const j=Math.min(0,p+M),gt=Math.max(-h,m-b);Qr(S,l,Ae,p,j),Qr(S,u,Ae,gt,m),Qt(x,[a,st,0],[a,st,p]),Qt(x,[a,jt,0],[a,jt,p]),j<-.05&&Qt(x,[l,st,0],[l,st,j]),x.push([[a,jt,p],[a,st,p]]),Qt(x,[a,st,p],[Ae,st,p]),Qt(x,[a,jt,p],[Ae,jt,p]),Qt(x,[l,st,j],[Ae,st,j]),Qt(x,[c,st,m],[c,st,-h]),Qt(x,[c,jt,m],[c,jt,-h]),gt>-h+.05&&Qt(x,[u,st,gt],[u,st,-h]),x.push([[c,jt,m],[c,st,m]]),Qt(x,[c,st,m],[Ae,st,m]),Qt(x,[c,jt,m],[Ae,jt,m]),Qt(x,[u,st,gt],[Ae,st,gt]);for(let tt=l+Ht.SEGMENT_LENGTH;tt<Ae-1;tt+=Ht.SEGMENT_LENGTH)x.push([[tt,st,p],[tt,st,j]]),x.push([[tt,jt,p],[tt,st,p]]);for(let tt=u+Ht.SEGMENT_LENGTH;tt<Ae-1;tt+=Ht.SEGMENT_LENGTH)x.push([[tt,st,m],[tt,st,gt]]),x.push([[tt,jt,m],[tt,st,m]])}else du(S,a,l,p,c,u,m),Qt(x,[l,st,0],[l,st,p]),Qt(x,[a,st,0],[a,st,p]),Qt(x,[a,jt,0],[a,jt,p]),Qt(x,[l,st,p],[u,st,m]),Qt(x,[a,st,p],[c,st,m]),Qt(x,[a,jt,p],[c,jt,m]),Qt(x,[u,st,m],[u,st,-h]),Qt(x,[c,st,m],[c,st,-h]),Qt(x,[c,jt,m],[c,jt,-h]),x.push([[a,st,p],[l,st,p]]),x.push([[a,jt,p],[a,st,p]]),x.push([[c,st,m],[u,st,m]]),x.push([[c,jt,m],[c,st,m]]);x.push([[-l,st,0],[-a,st,0]]),x.push([[-a,jt,0],[-a,st,0]]),x.push([[a,st,0],[l,st,0]]),x.push([[a,jt,0],[a,st,0]]);const y=S.build();n.add(y),e.add(new xt(y,this.curbFillMat));const T=ou(x);n.add(T);const w=new xt(T,this.curbEdgeMat);w.renderOrder=2,w.frustumCulled=!1,e.add(w);const E=new et,v=new et,P=6.5,O=p+P,L=m-P,B=t.crosswalkSouth?[[O-Sn,O+Sn]]:[],I=t.crosswalkNorth?[[L-Sn,L+Sn]]:[],D=t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"&&(t.control==="SIGNALIZED"||t.crosswalkSouth||t.crosswalkNorth),F=-(d+P),U=d+P,X=(j,gt)=>{if(t.connectorKind==="RAILWAY"||t.connectorKind==="SEAMLESS_PARKING")return null;if(t.control==="SIGNALIZED")return"P14";if(t.control==="PRIORITY_PAIR"&&t.priorityPair!==null){const[tt,C]=t.priorityPair;if(!(j===tt||j===C))return Mh(t,j,gt)==="stop"?"P12":"P13"}return null},$=X("S",0),nt=X("N",1),at=t.arms.W!==null?X("W",2):null,mt=t.arms.E!==null?X("E",3):null,H=$==="P14"&&t.crosswalkSouth?Math.min(-.4,O+Ze+2):p+1.1,rt=nt==="P14"&&t.crosswalkNorth?Math.max(-h+.4,L-Ze-2):m-1.1,ht=at==="P14"&&D?F-Ze-2:-(d+1.1),ut=mt==="P14"&&D?U+Ze+2:d+1.1,vt=Math.min(-.4,O+Ze+2),Ft=Math.max(-h+.4,L-Ze-2),Rt=F-Ze-2,Ot=U+Ze+2,ct=(j,gt,tt,C,A=!1,k=!1)=>{_o(E,j,gt,tt,C,ve,!A&&tt<-.02,!k&&C>-h+.02)};if(t.connectorKind==="SEAMLESS_PARKING"){const j=[...B,...I],gt=ke(-h,0,j);for(let tt=0;tt<gt.length;tt++){const C=gt[tt];C&&(ct(-.13,.09,C[1],C[0]),ct(.13,.09,C[1],C[0]))}if(t.arms.S==="WIDE_2X2")ct(-3.4,.1,0,f),ct(Ht.LANE_WIDTH,.1,0,f),ct(-r.asphaltHalfWidth,.1,0,p),ct(r.asphaltHalfWidth,.1,0,p);else if(t.arms.S==="WIDE_PARKING"){const tt=ke(f,0,B);for(let C=0;C<tt.length;C++){const A=tt[C];A&&(ct(-3.4,Ke,A[1],A[0]),ct(Ht.LANE_WIDTH,Ke,A[1],A[0]))}}if(t.arms.N==="WIDE_2X2")ct(-3.4,.1,f,-h),ct(Ht.LANE_WIDTH,.1,f,-h),ct(-o.asphaltHalfWidth,.1,m,-h),ct(o.asphaltHalfWidth,.1,m,-h);else if(t.arms.N==="WIDE_PARKING"){const tt=ke(-h,f,I);for(let C=0;C<tt.length;C++){const A=tt[C];A&&(ct(-3.4,Ke,A[1],A[0]),ct(Ht.LANE_WIDTH,Ke,A[1],A[0]))}}}else if(t.connectorKind==="RAILWAY"){const j=t.railwayTracks===2?3.4:1.6,gt=[...B,...I,[f-j,f+j]],tt=ke(-h,0,gt);for(let pt=0;pt<tt.length;pt++){const lt=tt[pt];lt&&(ct(-.13,.09,lt[1],lt[0]),ct(.13,.09,lt[1],lt[0]),t.arms.S==="WIDE_2X2"&&t.arms.N==="WIDE_2X2"?(ct(-3.4,.1,lt[1],lt[0]),ct(Ht.LANE_WIDTH,.1,lt[1],lt[0])):t.arms.S==="WIDE_PARKING"&&t.arms.N==="WIDE_PARKING"&&(ct(-3.4,Ke,lt[1],lt[0]),ct(Ht.LANE_WIDTH,Ke,lt[1],lt[0])),t.arms.S===t.arms.N&&(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")&&(ct(-r.asphaltHalfWidth,.1,lt[1],lt[0]),ct(r.asphaltHalfWidth,.1,lt[1],lt[0])))}const C=t.railwayTracks===2?6.1:4.2,[A,k]=Jr(t.arms.S),[Y,q]=Jr(t.arms.N),K=Math.min(-.4,f+C+2),Et=Math.max(-h+.4,f-C-2);vi(E,"P14",K,A,k,1),vi(E,"P14",Et,-q,-Y,-1)}else{const j=$==="P12",gt=j?H+.25:$==="P13"?H-.3:p,tt=ke(gt,0,B);for(let Y=0;Y<tt.length;Y++){const q=tt[Y];if(!q)continue;const K=j&&Math.abs(q[0]-(H+.25))<.02;ct(-.13,.09,q[1],q[0],!1,K),ct(.13,.09,q[1],q[0],!1,K),t.arms.S==="WIDE_2X2"&&ct(Ht.LANE_WIDTH,.1,q[1],q[0],!1,K)}if(t.arms.S==="WIDE_2X2"){const Y=ke(p,0,B);for(let q=0;q<Y.length;q++){const K=Y[q];K&&ct(-3.4,.1,K[1],K[0])}}const C=nt==="P12",A=C?rt-.25:nt==="P13"?rt+.3:m,k=ke(-h,A,I);for(let Y=0;Y<k.length;Y++){const q=k[Y];if(!q)continue;const K=C&&Math.abs(q[1]-(rt-.25))<.02;ct(-.13,.09,q[1],q[0],K,!1),ct(.13,.09,q[1],q[0],K,!1),t.arms.N==="WIDE_2X2"&&ct(-3.4,.1,q[1],q[0],K,!1)}if(t.arms.N==="WIDE_2X2"){const Y=ke(-h,m,I);for(let q=0;q<Y.length;q++){const K=Y[q];K&&ct(Ht.LANE_WIDTH,.1,K[1],K[0])}}if(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")ct(-r.asphaltHalfWidth,.1,0,p),ct(r.asphaltHalfWidth,.1,0,p);else if(t.arms.S==="WIDE_PARKING"){const Y=ke(p,0,B);for(let q=0;q<Y.length;q++){const K=Y[q];K&&(ct(-3.4,Ke,K[1],K[0]),ct(Ht.LANE_WIDTH,Ke,K[1],K[0]))}}if(t.arms.N==="WIDE_2X2"||t.arms.N==="NARROW_1X1")ct(-o.asphaltHalfWidth,.1,m,-h),ct(o.asphaltHalfWidth,.1,m,-h);else if(t.arms.N==="WIDE_PARKING"){const Y=ke(-h,m,I);for(let q=0;q<Y.length;q++){const K=Y[q];K&&(ct(-3.4,Ke,K[1],K[0]),ct(Ht.LANE_WIDTH,Ke,K[1],K[0]))}}}if(t.arms.W!==null){const j=at==="P12",gt=j?ht-.25:at==="P13"?ht+.3:-d,tt=D?[[F-Sn,F+Sn]]:[],C=ke(-Ae,gt,tt);for(let A=0;A<C.length;A++){const k=C[A];if(!k)continue;const Y=j&&Math.abs(k[1]-gt)<.02;$n(v,f-.13,.09,k[0],k[1],ve,!0,!Y),$n(v,f+.13,.09,k[0],k[1],ve,!0,!Y)}if(t.arms.W==="WIDE_PARKING"){const A=ke(-Ae,-d,tt);for(let k=0;k<A.length;k++){const Y=A[k];Y&&($n(v,f-Ht.LANE_WIDTH,Ke,Y[0],Y[1],ve),$n(v,f+Ht.LANE_WIDTH,Ke,Y[0],Y[1],ve))}}}if(t.arms.E!==null){const j=mt==="P12",gt=j?ut+.25:mt==="P13"?ut-.3:d,tt=D?[[U-Sn,U+Sn]]:[],C=ke(gt,Ae,tt);for(let A=0;A<C.length;A++){const k=C[A];if(!k)continue;const Y=j&&Math.abs(k[0]-gt)<.02;$n(v,f-.13,.09,k[0],k[1],ve,!Y,!0),$n(v,f+.13,.09,k[0],k[1],ve,!Y,!0)}if(t.arms.E==="WIDE_PARKING"){const A=ke(d,Ae,tt);for(let k=0;k<A.length;k++){const Y=A[k];Y&&($n(v,f-Ht.LANE_WIDTH,Ke,Y[0],Y[1],ve),$n(v,f+Ht.LANE_WIDTH,Ke,Y[0],Y[1],ve))}}}const Mt=t.control!=="SIGNALIZED",N=[];if(t.crosswalkSouth){const j=js(t.arms.S);da(E,O,-j,j),Mt&&N.push({x:a+.9,z:Math.min(-.5,O+Ze+.5),rotY:0,isPlayerFacing:!0})}if(t.crosswalkNorth){const j=js(t.arms.N);da(E,L,-j,j),Mt&&N.push({x:-(c+.9),z:Math.max(-h+.5,L-Ze-.5),rotY:Math.PI,isPlayerFacing:!1})}if(D&&t.arms.W!==null){const j=Math.min(js(t.arms.W),t.crossHalfZ-.5);lu(v,F,f-j,f+j),Mt&&N.push({x:F-Ze-.5,z:p+.9,rotY:-Math.PI*.5,isPlayerFacing:!1})}if(D&&t.arms.E!==null){const j=Math.min(js(t.arms.E),t.crossHalfZ-.5);lu(v,U,f-j,f+j),Mt&&N.push({x:U+Ze+.5,z:m-.9,rotY:Math.PI*.5,isPlayerFacing:!1})}if(t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"){const j=[["S",$,t.crosswalkSouth],["N",nt,t.crosswalkNorth],["W",at,D],["E",mt,D]];for(let gt=0;gt<j.length;gt++){const tt=j[gt];if(!tt)continue;const[C,A,k]=tt,Y=C==="S"?t.arms.S:C==="N"?t.arms.N:C==="W"?t.arms.W:t.arms.E;if(Y===null)continue;const[q,K]=Jr(Y);if(k&&A!=="P14")if(C==="S")vi(E,"P14",vt,q,K,1);else if(C==="N")vi(E,"P14",Ft,-K,-q,-1);else if(C==="W"){const pt=Math.min(K,t.crossHalfZ-.2);jr(v,"P14",Rt,f+q,f+pt,-1)}else{const pt=Math.min(K,t.crossHalfZ-.2);jr(v,"P14",Ot,f-pt,f-q,1)}if(A===null)continue;const Et=A==="P12";if(C==="S"){const pt=Et?-.175:q,lt=A==="P12"?Y==="WIDE_PARKING"?Ht.LANE_WIDTH-Ke*.5:Kt[Y].asphaltHalfWidth-.05:K,zt=Et?[[-.175,-.085],[.085,.175]]:[];Et&&Y==="WIDE_2X2"&&zt.push([Ht.LANE_WIDTH-.05,Ht.LANE_WIDTH+.05]),vi(E,A,H,pt,lt,1,zt)}else if(C==="N"){const pt=Et?.175:-q,lt=A==="P12"?Y==="WIDE_PARKING"?-3.28:-(Kt[Y].asphaltHalfWidth-.05):-K,zt=Et?[[-.175,-.085],[.085,.175]]:[];Et&&Y==="WIDE_2X2"&&zt.push([-3.4499999999999997,-3.35]),vi(E,A,rt,lt,pt,-1,zt)}else if(C==="W"){const pt=Math.min(K,t.crossHalfZ-.2),lt=Et?f-.175:f+q,zt=f+pt,dt=Et?[[f-.175,f-.085],[f+.085,f+.175]]:[];jr(v,A,ht,lt,zt,-1,dt)}else{const pt=Math.min(K,t.crossHalfZ-.2),lt=f-pt,zt=Et?f+.175:f-q,dt=Et?[[f-.175,f-.085],[f+.085,f+.175]]:[];jr(v,A,ut,lt,zt,1,dt)}}}if(E.getRawBuffers().pos.length>0){const j=E.buildEdges();n.add(j);const gt=new xt(j,this.solidLineMat);gt.renderOrder=1,gt.frustumCulled=!1,e.add(gt)}if(v.getRawBuffers().pos.length>0){const j=v.buildEdges();n.add(j);const gt=new xt(j,this.sideRoadMat);gt.renderOrder=1,gt.frustumCulled=!1,e.add(gt)}if(t.control==="PRIORITY_PAIR"||t.control==="EQUAL_RIGHT_HAND"||t.control==="SIGNALIZED"){const j=K_(t,this.shared);Qs(j,n,i),e.add(j)}if(N.length>0){const j=eu(N,this.shared);Qs(j,n,i),e.add(j)}let Dt;t.control==="SIGNALIZED"&&(Dt=q_(t,this.shared),Qs(Dt.root,n,i),e.add(Dt.root));let Lt;return t.connectorKind==="RAILWAY"&&(Lt=J_(d,t.railwayTracks,this.shared,t.railwayG1Count,a),Lt.root.position.set(0,0,f),t.railwayInitialState==="closed"&&Lt.setAllGateAngles(0),Qs(Lt.root,n,i),e.add(Lt.root)),{id:t.id,spec:t,group:e,...Dt!==void 0?{lightRig:Dt}:{},...Lt!==void 0?{railwayRig:Lt}:{},applyTheme(j){},dispose(){for(const j of n)j.dispose();for(const j of i)j.dispose()}}}}class i1{root=new oe;factory;chunkMap=new Map;chunkList=[];constructor(t){this.factory=new n1(t)}reset(t,e=0){for(let n=0;n<this.chunkList.length;n++){const i=this.chunkList[n];i&&(i.group.parent===this.root&&this.root.remove(i.group),i.dispose())}this.chunkList.length=0,this.chunkMap.clear();for(let n=0;n<t.length;n++){const i=t[n];i&&this.addChunk(i,e)}}syncAndUpdate(t,e,n){for(let i=0;i<n.length;i++){const r=n[i];r!==void 0&&this.removeChunk(r)}for(let i=0;i<e.length;i++){const r=e[i];r&&this.addChunk(r,t)}for(let i=0;i<this.chunkList.length;i++){const r=this.chunkList[i];r&&(r.group.position.z=t-r.spec.startDist)}}getChunk(t){return this.chunkMap.get(t)}applyTheme(t){this.factory.applyTheme(t);for(let e=0;e<this.chunkList.length;e++)this.chunkList[e]?.applyTheme(t)}dispose(){for(let t=0;t<this.chunkList.length;t++){const e=this.chunkList[t];e&&(e.group.parent===this.root&&this.root.remove(e.group),e.dispose())}this.chunkList.length=0,this.chunkMap.clear(),this.factory.dispose()}addChunk(t,e){if(this.chunkMap.has(t.id))return;const n=this.factory.createChunk(t);n.group.position.z=e-t.startDist,this.root.add(n.group),this.chunkMap.set(t.id,n),this.chunkList.push(n)}removeChunk(t){const e=this.chunkMap.get(t);if(!e)return;this.chunkMap.delete(t);const n=this.chunkList.indexOf(e);n!==-1&&this.chunkList.splice(n,1),e.group.parent===this.root&&this.root.remove(e.group),e.dispose()}}class s1{root=new oe;shared;audio;debris;connectors=[];connectorMap=new Map;crosswalks=[];tutorialCompleted=!1;crosswalkSpawnBuf=[];updateResult;constructor(t,e,n){this.shared=t,this.audio=e,this.debris=n,this.updateResult={crashReason:null,showBrakeTutorial:!1,crosswalkSpawnZs:this.crosswalkSpawnBuf}}reset(t,e){for(let n=0;n<this.connectors.length;n++){const i=this.connectors[n];i&&this.cleanupConnector(i)}this.connectors.length=0,this.connectorMap.clear(),this.crosswalks.length=0,this.crosswalkSpawnBuf.length=0,this.tutorialCompleted=!1;for(let n=0;n<t.length;n++){const i=t[n];i&&this.registerPiece(i,e)}}markBrakeTutorialDone(){this.tutorialCompleted=!0}getNpcStopLineZ(t,e){let n=null;for(let i=0;i<this.connectors.length;i++){const r=this.connectors[i];if(!r)continue;const o=r.spec;let a=!1,l=-o.southApron+1.5;if(o.control==="SIGNALIZED"&&!o.signalFlashingAmber&&r.nsPhase!=="green"?(a=!0,l=o.crosswalkSouth?-o.southApron+10.5:-o.southApron+1.8):o.connectorKind==="RAILWAY"&&(r.railwayState==="closing"||r.railwayState==="closed")&&(a=!0,l=o.centerLocalZ+6.5),!a)continue;const c=e-o.startDist+l;c<t-1&&c>t-42&&(n===null||c>n)&&(n=c)}return n}update(t,e,n,i,r,o,a,l,c,u){this.updateResult.crashReason=null,this.updateResult.showBrakeTutorial=!1,this.crosswalkSpawnBuf.length=0;for(let d=0;d<i.length;d++){const h=i[d];h!==void 0&&this.unregisterPiece(h)}for(let d=0;d<n.length;d++){const h=n[d];h&&this.registerPiece(h,r)}for(let d=0;d<this.crosswalks.length;d++){const h=this.crosswalks[d];if(!h||h.triggered)continue;const p=e-h.routeDist;p>-115&&p<-12&&(h.triggered=!0,this.crosswalkSpawnBuf.push(p))}for(let d=0;d<this.connectors.length;d++){const h=this.connectors[d];if(!h)continue;const p=h.spec,m=e-p.startDist+p.centerLocalZ;if(h.group.position.z=m,!this.tutorialCompleted&&p.isBrakeHazard&&m>-84&&m<-6&&(this.updateResult.showBrakeTutorial=!0),p.control==="SIGNALIZED"&&h.lightRig)if(p.signalFlashingAmber){const g=(u.beatIndex&1)===0?"yellow":"off";(h.nsPhase!==g||h.wePhase!==g)&&(h.nsPhase=g,h.wePhase=g,h.lightRig.setPhases(g,g)),this.updatePriorityIntersection(h,m,o,c)}else this.updateTrafficLights(h,m,u);else p.control==="PRIORITY_PAIR"||p.control==="EQUAL_RIGHT_HAND"?this.updatePriorityIntersection(h,m,o,c):p.connectorKind==="RAILWAY"&&this.updateRailway(h,m,t,o,a,l,c,u);const f=Math.max(Kt[p.arms.S].curbX,Kt[p.arms.N].curbX),_=p.crosswalkSouth||p.crosswalkNorth?12.1:3.2;for(let g=0;g<h.crossCars.length;g++){const S=h.crossCars[g];if(!S||!S.active)continue;if(!S.waiting){let M=S.targetSpeedMs;if(p.control==="SIGNALIZED"&&!p.signalFlashingAmber&&h.wePhase!=="green"&&h.wePhase!=="red_yellow"){const v=(-S.dir*(f+_)-S.x)*S.dir;v>-.5&&v<16&&(M=Math.max(0,Math.min(M,Math.max(0,v-.8)*1.15)))}for(let E=0;E<h.crossCars.length;E++){if(E===g)continue;const v=h.crossCars[E];if(!v||!v.active||v.dir!==S.dir||Math.abs(v.laneOffsetZ-S.laneOffsetZ)>.5)continue;const P=(v.x-S.x)*S.dir;P>0&&P<12&&(M=Math.min(M,Math.max(0,(P-5.8)*1.4)))}const b=S.speedMs,y=M<S.speedMs?11:4.2;S.speedMs+=(M-S.speedMs)*Math.min(1,t*y),S.speedMs<.02&&M<.02&&(S.speedMs=0);const T=(S.speedMs-b)/Math.max(t,.001),w=Math.max(-.06,Math.min(.032,T*.0052));S.bodyPitch+=(w-S.bodyPitch)*(1-Math.exp(-t*9)),S.rig.bodyGroup.rotation.x=S.bodyPitch,S.x+=S.dir*S.speedMs*t,S.rig.root.position.set(S.x,0,S.laneOffsetZ),S.wheelSpin+=S.speedMs/S.rig.wheelRadius*t;for(let E=0;E<S.rig.wheels.length;E++){const v=S.rig.wheels[E];v&&(v.rotation.x=-S.wheelSpin)}}const x=m+S.laneOffsetZ;if(cl(o,a,l,kt.PLAYER_HALF_WIDTH-.1,kt.PLAYER_HALF_LENGTH-.14,S.x,x,S.rig.halfLength-.05,S.rig.halfWidth-.04)){const M=!S.waiting&&(p.playerSubordinateSign!==null||p.yieldToWest||p.yieldToEast);this.updateResult.crashReason=M?"CROSS_TRAFFIC":"CAR"}}}return this.updateResult}registerPiece(t,e){if(t.kind==="road"){this.registerRoadCrosswalks(t);return}const n=-t.southApron,i=-(t.southApron+t.crossHalfZ*2);if(t.crosswalkSouth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(n+6.5),triggered:!1}),t.crosswalkNorth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(i-6.5),triggered:!1}),t.connectorKind==="SEAMLESS_PARKING")return;const r=e.getChunk(t.id),o=new oe;this.root.add(o);const a=t.railwayInitialState??"open",l=a==="closed"?0:Math.PI*.48,c=r?.railwayRig?.curbX??Math.max(Kt[t.arms.S].curbX,Kt[t.arms.N].curbX);let u;const d=Math.random()<.5?1:-1,h=-d*95,p=26+Math.random()*9;t.connectorKind==="RAILWAY"&&a!=="open"&&(u=gh(this.shared),u.root.position.set(h,0,0),o.add(u.root));const m={spec:t,group:o,lightRig:r?.lightRig,nsPhase:"green",wePhase:"red",lightPhaseOffset:Math.floor(Math.random()*t.signalCycleBeats),railwayRig:r?.railwayRig,railwayCurbX:c,railwayState:a,gateAngle:l,southLeftGateBroken:!1,southRightGateBroken:!1,northLeftGateBroken:!1,northRightGateBroken:!1,trainRig:u,trainX:h,trainDir:d,trainSpeedMs:p,trainPassed:!1,lastPingBeat:-1,crossCars:[],crossSpawned:!1};this.spawnSubordinateWaitingCars(m),this.connectors.push(m),this.connectorMap.set(t.id,m)}registerRoadCrosswalks(t){for(let e=0;e<t.midblockCrosswalkLocalZs.length;e++){const n=t.midblockCrosswalkLocalZs[e];n!==void 0&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-n,triggered:!1})}}unregisterPiece(t){for(let i=this.crosswalks.length-1;i>=0;i--)this.crosswalks[i]?.pieceId===t&&this.crosswalks.splice(i,1);const e=this.connectorMap.get(t);if(!e)return;this.connectorMap.delete(t);const n=this.connectors.indexOf(e);n!==-1&&this.connectors.splice(n,1),this.cleanupConnector(e)}spawnSubordinateWaitingCars(t){const e=t.spec;if(e.control!=="PRIORITY_PAIR"&&e.control!=="EQUAL_RIGHT_HAND"&&!(e.control==="SIGNALIZED"&&e.signalFlashingAmber))return;const n=Math.max(Kt[e.arms.S].curbX,Kt[e.arms.N].curbX),r=e.crosswalkSouth||e.crosswalkNorth?12.7:3.6;if(e.arms.W!==null&&!e.yieldToWest&&Math.random()<.52){const o=this.makeCrossCar(1,-(n+r+Math.random()*1.4),0,1.7,!0);t.group.add(o.rig.root),t.crossCars.push(o)}if(e.arms.E!==null&&!e.yieldToEast&&Math.random()<.52){const o=this.makeCrossCar(-1,n+r+Math.random()*1.4,0,-1.7,!0);t.group.add(o.rig.root),t.crossCars.push(o)}}updateTrafficLights(t,e,n){if(!t.lightRig)return;const i=Math.max(8,t.spec.signalCycleBeats),r=Math.floor(i*.5),o=(n.beatIndex+t.lightPhaseOffset)%i;let a="green",l="red";if(o<r-2?(a="green",l="red"):o===r-2?(a="yellow",l="red"):o===r-1?(a="red",l="red_yellow"):o<i-2?(a="red",l="green"):o===i-2?(a="red",l="yellow"):(a="red_yellow",l="red"),(t.nsPhase!==a||t.wePhase!==l)&&(t.nsPhase=a,t.wePhase=l,t.lightRig.setPhases(a,l)),(l==="green"||l==="red_yellow")&&!t.crossSpawned&&e>-84&&e<-18){t.crossSpawned=!0;const c=t.spec,u=c.arms.W!==null,d=c.arms.E!==null;if(!u&&!d)return;const h=Math.max(1,c.crossTrafficCount);for(let p=0;p<h;p++){let m;u&&d?m=p===0?Math.random()<.5?1:-1:p%2===1?-1:1:m=u?1:-1;const f=10.5+Math.random()*3,_=-m*(19+p*(11.5+Math.random()*6.5)),g=m===1?1.7:-1.7,S=this.makeCrossCar(m,_,f,g,!1);t.group.add(S.rig.root),t.crossCars.push(S)}}}updatePriorityIntersection(t,e,n,i){const r=t.spec;if(!(t.crossSpawned||!r.yieldToWest&&!r.yieldToEast)&&e>-68&&e<-22){t.crossSpawned=!0;const o=Math.max(Kt[r.arms.S].curbX,Kt[r.arms.N].curbX),a=r.yieldToWest&&r.yieldToEast?Math.random()<.5?1:-1:r.yieldToWest?1:-1,l=Math.max(1,r.crossTrafficCount),c=Math.max(i,14.5),u=Math.abs(e)/c;for(let d=0;d<l;d++){let h=a;d>0&&r.yieldToWest&&r.yieldToEast&&Math.random()<.45&&(h=-a);const p=kt.NPC_MAX_SPEED_MS*(.8+Math.random()*.2),m=h===1?1.7:-1.7;let f;if(d===0){const g=n-h*p*u,S=o+3;f=h===1?Math.min(-S,g):Math.max(S,g)}else{const g=11+d*(10.5+Math.random()*7),S=n-h*(p*u+g),x=o+6.5;f=h===1?Math.min(-x,S):Math.max(x,S)}const _=this.makeCrossCar(h,f,p,m,!1);t.group.add(_.rig.root),t.crossCars.push(_)}}}updateRailway(t,e,n,i,r,o,a,l){const c=t.railwayRig;if(!c)return;if(t.railwayState==="closing"||t.railwayState==="closed"){const d=l.beatIndex%2===0;c.setLamps(d,!d),e>-72&&e<5&&t.lastPingBeat!==l.beatIndex&&(t.lastPingBeat=l.beatIndex,l.beatIndex%2===0&&this.audio.playRailwayPing())}else c.setLamps(!1,!1);if(t.railwayState==="closing"&&e>-128&&(t.gateAngle=Math.max(0,t.gateAngle-n*.72),this.applyUnbrokenGateAngle(t,t.gateAngle),t.gateAngle<=.01&&(t.railwayState="closed")),a>1.5){let d=!1;const h=t.railwayCurbX+.55,p=e+c.southGateLocalZ;if(Math.abs(p)<=kt.PLAYER_HALF_LENGTH+.65){if(!t.southLeftGateBroken&&this.doesSwiftHitBarrierArm(1,t.railwayCurbX,t.gateAngle,p,i,r,o)){t.southLeftGateBroken=!0,d=!0;const f=c.southLeftGatePivot;c.root.remove(f),this.debris.launchDetachedObject(f,-h,1.08,p,-4.5-Math.random()*5,6.5+Math.random()*3.5,-a*.72)}if(!t.southRightGateBroken&&this.doesSwiftHitBarrierArm(-1,t.railwayCurbX,t.gateAngle,p,i,r,o)){t.southRightGateBroken=!0,d=!0;const f=c.southRightGatePivot;c.root.remove(f),this.debris.launchDetachedObject(f,h,1.08,p,4.5+Math.random()*5,6.5+Math.random()*3.5,-a*.72)}}const m=e+c.northGateLocalZ;if(Math.abs(m)<=kt.PLAYER_HALF_LENGTH+.65){if(!t.northLeftGateBroken&&this.doesSwiftHitBarrierArm(1,t.railwayCurbX,t.gateAngle,m,i,r,o)){t.northLeftGateBroken=!0,d=!0;const f=c.northLeftGatePivot;c.root.remove(f),this.debris.launchDetachedObject(f,-h,1.08,m,-4.5-Math.random()*5,6.5+Math.random()*3.5,-a*.72)}if(!t.northRightGateBroken&&this.doesSwiftHitBarrierArm(-1,t.railwayCurbX,t.gateAngle,m,i,r,o)){t.northRightGateBroken=!0,d=!0;const f=c.northRightGatePivot;c.root.remove(f),this.debris.launchDetachedObject(f,h,1.08,m,4.5+Math.random()*5,6.5+Math.random()*3.5,-a*.72)}}d&&this.audio.playBarrierSnap()}t.trainRig&&e>-108&&(t.trainX+=t.trainDir*t.trainSpeedMs*n,t.trainRig.root.position.x=t.trainX,Math.abs(t.trainX)>74&&t.trainX*t.trainDir>0&&(t.trainPassed=!0,t.railwayState="open",t.gateAngle=Math.min(Math.PI*.48,t.gateAngle+n*1.1),this.applyUnbrokenGateAngle(t,t.gateAngle)),cl(i,r,o,kt.PLAYER_HALF_WIDTH-.1,kt.PLAYER_HALF_LENGTH-.12,t.trainX,e,t.trainRig.halfLength-.05,t.trainRig.halfWidth-.03)&&(this.updateResult.crashReason="TRAIN"))}applyUnbrokenGateAngle(t,e){const n=t.railwayRig;n&&(t.southLeftGateBroken||(n.southLeftGatePivot.rotation.z=e),t.southRightGateBroken||(n.southRightGatePivot.rotation.z=-e),t.northLeftGateBroken||(n.northLeftGatePivot.rotation.z=e),t.northRightGateBroken||(n.northRightGatePivot.rotation.z=-e))}doesSwiftHitBarrierArm(t,e,n,i,r,o,a){const l=Math.cos(n),c=Math.sin(n),u=-t*(e+.55),d=1.08,h=e+.2,p=.07,m=t===1?u:u-h*l,f=t===1?u+h*l:u;return this.doesBoxSliceHitArm(t,u,d,h,p,m,f,l,c,i,r,o,a,.17,-.22,.02,1.8)||this.doesBoxSliceHitArm(t,u,d,h,p,m,f,l,c,i,r,o,a,.8,-1.55,.95,1.48)||this.doesBoxSliceHitArm(t,u,d,h,p,m,f,l,c,i,r,o,a,.86,-1.92,1.92,1.04)}doesBoxSliceHitArm(t,e,n,i,r,o,a,l,c,u,d,h,p,m,f,_,g){const x=f-.06,M=_+.06;let b=(-m-u*p)/h,y=(m-u*p)/h;if(Math.abs(p)<1e-4){const O=-u*h;if(O<x||O>M)return!1}else if(p>0){const O=(x+u*h)/p,L=(M+u*h)/p;O>b&&(b=O),L<y&&(y=L)}else{const O=(M+u*h)/p,L=(x+u*h)/p;O>b&&(b=O),L<y&&(y=L)}if(b>y)return!1;const T=Math.max(o,d+b),w=Math.min(a,d+y);if(T>w)return!1;const v=Math.max(0,Math.min(i,t*((t===1?T:w)-e)/Math.max(l,.001)));return n+v*c-r<=g}makeCrossCar(t,e,n,i,r){const o=Math.floor(Math.random()*3),a=Math.floor(Math.random()*6),l=As(o,a,this.shared);return l.root.rotation.y=t===1?-Math.PI*.5:Math.PI*.5,l.root.position.set(e,0,i),{rig:l,x:e,dir:t,targetSpeedMs:n,speedMs:n,laneOffsetZ:i,active:!0,waiting:r,bodyPitch:0,wheelSpin:0}}cleanupConnector(t){t.group.parent===this.root&&this.root.remove(t.group),t.trainRig&&t.trainRig.dispose()}}const r1=[{skin:16767943,hairOptions:[15914364,13211228,8213304,14706740]},{skin:16040607,hairOptions:[15254632,11895118,7227184,13916972]},{skin:14460284,hairOptions:[9724478,6504750,4932431]},{skin:12748378,hairOptions:[7227443,5716780,4669773]},{skin:10052160,hairOptions:[5848109,4603980]},{skin:8014898,hairOptions:[5388330,4538443]}],o1=[V.COURIER_UBER,V.COURIER_PYSZNE,V.COURIER_WOLT],fu=["mohawk","cap","buzz","parted"],a1=["pizza","burger_fries","sushi","kebab"],l1=new Z(0,-1,0),vh=new Z(1,1,1),xo=new Z,pu=new Gn,rr=new Yi,fa=new Z,mu=new Z,Sh=.52;let pa=null;const gu=new WeakMap;function c1(s){const t=gu.get(s);if(t!==void 0)return t;const e={fill:be(0,s,!0),edges:ge(16777215,s,{perInstanceColor:!0,thicknessScale:1.25,kickWeight:1.15})};return gu.set(s,e),e}function We(s){return{builder:s,geometry:s.build()}}function Cn(s){const t=Math.floor(Math.random()*s.length);return s[t]??s[0]}function u1(s){const t=Math.floor(Math.random()*s.length),e=1+Math.floor(Math.random()*(s.length-1)),n=(t+e)%s.length;return[s[t]??s[0],s[n]??s[1]]}function to(){const s=Ai(),t=Cn(r1);return{skinColor:t.skin,hairColor:Cn(t.hairOptions),shirtColor:Cn(s.kukuShirt),pantsColor:Cn(s.kukuPants),shoeColor:Cn(s.kukuAccent),capColor:Cn(s.kukuAccent)}}function h1(){return new et().addBox(0,0,0,.24,.055,.88).addBox(0,.055,.43,.11,.045,.17).addBox(0,.055,-.43,.11,.11,.13)}function d1(){return new et().addCylinderY(0,0,0,.025,.032,.92,8).addCylinderX(0,.455,0,.02,.52,8).addCylinderX(-.22,.455,0,.03,.12,8).addCylinderX(.22,.455,0,.03,.12,8).addBox(0,.48,-.02,.085,.032,.058)}function f1(){return new et().addCylinderX(0,0,0,.105,.062,10)}function p1(){return new et().addBox(0,0,0,.072,.052,.06)}function m1(){return new et().addBox(0,0,0,.13,.66,.14)}function g1(){return new et().addBox(0,0,0,.115,.095,.23)}function _1(){return new et().addBox(0,.02,0,.4,.46,.22).addBox(0,-.23,0,.34,.1,.195).addBox(0,.265,.02,.2,.06,.16)}function x1(){return new et().addBox(0,0,0,.095,Sh,.095).addBox(0,-.3,0,.078,.072,.078)}function Xi(s,t,e,n,i,r,o,a=!1){const c=o*.5,u=[],d=[];for(let h=0;h<7;h++){const p=Math.PI*.5-h/7*Math.PI*2,m=Math.cos(p),f=Math.sin(p);u.push([t+m*r,e-c,n+f*r]),d.push([t+m*i,e+c,n+f*i])}for(let h=0;h<7;h++){const p=(h+1)%7;s.addPoly([u[h],u[p],d[p],d[h]],[!0,!0,!a,!0])}a||s.addPoly(d),s.addPoly([...u].reverse())}function Eh(s,t,e,n,i,r,o,a=3,l=!1){const u=[];for(let d=0;d<=a;d++){const p=d/a*Math.PI*.47,m=Math.cos(p),f=e+Math.sin(p)*r,_=[];for(let g=0;g<7;g++){const S=Math.PI*.5-g/7*Math.PI*2;_.push([t+Math.cos(S)*i*m,f,n+Math.sin(S)*o*m])}u.push(_)}for(let d=0;d<a;d++){const h=u[d],p=u[d+1],m=d===0&&!l,f=d===a-1;for(let _=0;_<7;_++){const g=(_+1)%7;s.addPoly([h[_],h[g],p[g],p[_]],[m,!0,f,!0])}}s.addPoly(u[a])}function M1(){const s=new et;return Xi(s,0,-.14,0,.056,.062,.08),Xi(s,0,0,0,.118,.1,.22),s.addBox(0,-.01,-.108,.032,.044,.034),s}function v1(){const s=new et;return Xi(s,0,-.14,0,.056,.062,.08),Xi(s,0,-.025,0,.113,.1,.17,!0),s.addBox(0,-.01,-.108,.032,.044,.034),s}function S1(){const s=new et;Xi(s,0,-.14,0,.052,.058,.08);const t=7,e=-.105,n=.082,i=.078,r=.094,o=[],a=[];for(let l=0;l<t;l++){const c=Math.PI*.5-l/t*Math.PI*2,u=Math.cos(c),d=Math.sin(c);o.push([u*i,e,d*i]),a.push([u*r,n,d*r])}for(let l=0;l<t;l++){const c=(l+1)%t,u=l===3||l===4,d=c===3||c===4;s.addPoly([o[l],o[c],a[c],a[l]],[!0,d,!1,u])}return s.addPoly([...o].reverse()),s.addBox(0,-.02,-.092,.03,.042,.032),s}function E1(){const s=new et,t=.132,e=.105,n=.142,i=-.008,r=-.01,o=12,a=[[.82,-.14],[1.06,.06],[1.04,.42],[.78,.78],[.36,.96]],l=[];for(let g=0;g<a.length;g++){const[S,x]=a[g],M=i+x*e,b=[];for(let y=0;y<o;y++){const T=y/o*Math.PI*2;b.push([Math.cos(T)*t*S,M,r+Math.sin(T)*n*S])}l.push(b)}for(let g=0;g<l.length-1;g++){const S=l[g],x=l[g+1];for(let M=0;M<o;M++){const b=(M+1)%o;s.addPoly([S[M],S[b],x[b],x[M]])}}const c=l[l.length-1];s.addPoly(c),s.addPoly([...l[0]].reverse());const u=.103,d=.096,h=-.02,p=-.112,m=[4,5,6,0,1,2,3],f=[],_=[];for(let g=0;g<m.length;g++){const S=m[g],x=Math.PI*.5-S/7*Math.PI*2,M=Math.cos(x),b=Math.sin(x),y=g===0||g===m.length-1?.022:0;f.push([M*d,p+y,.01+b*d]),_.push([M*u,h,.01+b*u])}for(let g=0;g<m.length-1;g++)s.addPoly([f[g],f[g+1],_[g+1],_[g]]);return s}function T1(){return new et().addBox(0,.03,0,.064,.036,.21).addCylinderY(0,.095,-.08,.012,.034,.13,6).addCylinderY(0,.11,-.015,.012,.038,.155,6).addCylinderY(0,.1,.05,.012,.036,.14,6).addCylinderY(0,.075,.1,.012,.03,.1,6)}function y1(){const s=new et,t=.129,e=-.042,n=.014;return Xi(s,0,(e+n)*.5,0,t,t-.002,n-e,!0),Eh(s,0,n,0,t,.092,t,3,!0),s.addBox(0,e+.012,-.178,.19,.018,.12),s.addBox(0,n+.098,0,.026,.016,.026),s}function A1(){const s=new et,t=.127,e=-.042,n=.008;return Xi(s,0,(e+n)*.5,0,t,t-.003,n-e,!0),Eh(s,0,n,0,t,.076,t,3,!0),s}function b1(){return new et().addBox(-.072,.02,.005,.112,.095,.25).addBox(.072,.01,.005,.112,.085,.25).addBox(0,-.055,.112,.225,.15,.068).addBox(-.045,.01,-.115,.115,.07,.055)}function w1(){return new et().addBox(0,0,0,.3,.38,.15).addBox(0,-.07,.09,.24,.17,.055).addBox(0,.205,0,.1,.04,.04)}function R1(){const s=new et().addBox(0,0,0,.46,.5,.42).addBox(0,.245,0,.48,.048,.44).addBox(-.24,-.08,0,.03,.2,.22).addBox(.24,-.08,0,.03,.2,.22),t=.216;return s.addPoly([[0,-.11,t],[.11,0,t],[0,.11,t],[-.11,0,t]]),s}const C1=1.15;function Ki(s,t=C1){const e=new _e().makeScale(t,t,t),n=s.map(r=>({...r,matrix:r.matrix?e.clone().multiply(r.matrix):e})),i=Le(n);return{fill:i.fill,edges:i.edges}}function P1(){const s=new et,t=.013,e=[0,t,-.165],n=[0,-t,-.165],i=[-.128,t,.118],r=[-.044,t,.136],o=[.044,t,.136],a=[.128,t,.118],l=[-.128,-t,.118],c=[-.044,-t,.136],u=[.044,-t,.136],d=[.128,-t,.118];s.addPoly([e,i,r,o,a]).addPoly([n,d,u,c,l]).addPoly([n,l,i,e]).addPoly([d,n,e,a]);const h=new et,p=[[-.136,.122],[-.048,.146],[.048,.146],[.136,.122]],m=[[-.144,.158],[-.052,.184],[.052,.184],[.144,.158]],f=.026;for(let x=0;x<3;x++){const M=p[x],b=p[x+1],y=m[x],T=m[x+1],w=[M[0],f,M[1]],E=[b[0],f,b[1]],v=[T[0],f,T[1]],P=[y[0],f,y[1]],O=[M[0],-f,M[1]],L=[b[0],-f,b[1]],B=[T[0],-f,T[1]],I=[y[0],-f,y[1]];h.addPoly([w,P,v,E]).addPoly([O,L,B,I]).addPoly([I,B,v,P]).addPoly([O,w,E,L]),x===0&&h.addPoly([O,I,P,w]),x===2&&h.addPoly([L,E,v,B])}const _=new et().addCylinderY(0,.022,-.062,.032,.032,.016,8).addCylinderY(-.048,.022,.034,.035,.035,.016,8).addCylinderY(.048,.022,.042,.034,.034,.016,8).addCylinderY(-.004,.022,.092,.032,.032,.016,8),g=new et,S=(x,M,b)=>{g.addPoly([[x,.028,M-b],[x-b*.65,.028,M],[x,.028,M+b],[x+b*.65,.028,M]]).addPoly([[x,.028-.006,M-b],[x+b*.65,.028-.006,M],[x,.028-.006,M+b],[x-b*.65,.028-.006,M]])};return S(.028,-.005,.024),S(-.056,.095,.022),Ki([{builder:s,colorHex:V.FOOD_CHEESE,thicknessScale:1.35},{builder:h,colorHex:V.FOOD_CRUST,thicknessScale:1.5},{builder:_,colorHex:V.FOOD_RED,thicknessScale:1.55},{builder:g,colorHex:V.FOOD_LETTUCE,thicknessScale:1.35}])}function I1(){const s=new et().addCylinderY(0,-.072,0,.118,.108,.042,8).addDomeY(0,.044,0,.122,.078,.122,2,8,1),t=new et().addCylinderY(0,-.028,0,.128,.128,.044,8),e=new et,n=.168,i=.009,r=-.005,o=[n,i,0],a=[0,i,-n],l=[-n,i,0],c=[0,i,n],u=[n,r,0],d=[0,r,-n],h=[-n,r,0],p=[0,r,n];e.addPoly([o,a,l,c]).addPoly([p,h,d,u]).addPoly([u,d,a,o]).addPoly([d,h,l,a]).addPoly([h,p,c,l]).addPoly([p,u,o,c]);const m=new et,f=.024,_=.012,g=12,S=[],x=[];for(let y=0;y<g;y++){const T=y/g*Math.PI*2,w=y%2===0?.146:.106;S.push([Math.cos(T)*w,f,Math.sin(T)*w]),x.push([Math.cos(T)*w,_,Math.sin(T)*w])}for(let y=0;y<g;y++){const T=(y+1)%g;m.addPoly([x[T],x[y],S[y],S[T]])}for(let y=0;y<g;y++){const T=(y+1)%g;m.addPoly([[0,f,0],S[T],S[y]],[!1,!0,!1]),m.addPoly([[0,_,0],x[y],x[T]],[!1,!0,!1])}const M=new et().addCylinderY(0,.034,0,.118,.118,.018,8),b=new et().addBox(0,.124,0,.018,.008,.028).addBox(-.048,.112,-.028,.018,.008,.026).addBox(.048,.112,-.026,.018,.008,.026).addBox(-.042,.11,.038,.018,.008,.026).addBox(.044,.11,.036,.018,.008,.026);return Ki([{builder:s,colorHex:V.FOOD_CRUST,thicknessScale:1.4},{builder:t,colorHex:V.FOOD_MEAT,thicknessScale:1.45},{builder:e,colorHex:V.FOOD_CHEESE,thicknessScale:1.6},{builder:m,colorHex:V.FOOD_LETTUCE,thicknessScale:1.45},{builder:M,colorHex:V.FOOD_RED,thicknessScale:1.4},{builder:b,colorHex:V.FOOD_RICE,thicknessScale:1.35}])}function L1(){const s=new et,t=.064,e=.036,n=.094,i=.05,r=-.115,o=.042,a=.072,l=[-t,r,e],c=[t,r,e],u=[t,r,-e],d=[-t,r,-e],h=[-n,o,i],p=[n,o,i],m=[n,a,-i],f=[-n,a,-i];s.addPoly([l,c,p,h]).addPoly([u,d,f,m]).addPoly([c,u,m,p]).addPoly([d,l,h,f]).addPoly([d,u,c,l]);const _=new et().addBox(-.064,.088,-.014,.022,.14,.022).addBox(-.04,.11,.014,.022,.175,.022).addBox(-.014,.122,-.016,.022,.195,.022).addBox(.012,.118,.015,.022,.19,.022).addBox(.038,.105,-.012,.022,.17,.022).addBox(.062,.086,.012,.022,.135,.022).addPoly([[0,-.005,.048],[-.028,-.038,.045],[0,-.072,.042],[.028,-.038,.045]]);return Ki([{builder:s,colorHex:V.FOOD_RED,thicknessScale:1.5},{builder:_,colorHex:V.FOOD_CHEESE,thicknessScale:1.4}])}function D1(){const s=new et().addBox(-.042,0,-.01,.026,.21,.026).addBox(-.012,.018,.024,.026,.23,.026).addBox(.022,-.012,-.022,.026,.19,.026).addBox(.046,.01,.014,.026,.2,.026);return Ki([{builder:s,colorHex:V.FOOD_CHEESE,thicknessScale:1.45}])}function N1(){const s=new et().addCylinderY(0,0,0,.112,.112,.112,8),t=new et().addCylinderY(0,0,0,.098,.098,.122,8),e=new et().addBox(-.018,0,0,.046,.134,.056),n=new et().addBox(.026,0,.008,.038,.134,.044);return Ki([{builder:s,colorHex:V.FOOD_NORI,thicknessScale:1.5},{builder:t,colorHex:V.FOOD_RICE,thicknessScale:1.4},{builder:e,colorHex:V.FOOD_SALMON,thicknessScale:1.6},{builder:n,colorHex:V.FOOD_LETTUCE,thicknessScale:1.5}],1.25)}function O1(){const s=new et().addBox(0,-.026,0,.094,.062,.185),t=new et,e=.058,n=[[-.125,-.012],[-.088,.024],[0,.036],[.088,.024],[.125,-.012]],i=.022;for(let a=0;a<n.length-1;a++){const l=n[a],c=n[a+1],u=[-e,l[1]+i,l[0]],d=[e,l[1]+i,l[0]],h=[e,c[1]+i,c[0]],p=[-e,c[1]+i,c[0]],m=[-e,l[1],l[0]],f=[e,l[1],l[0]],_=[e,c[1],c[0]],g=[-e,c[1],c[0]];t.addPoly([u,p,h,d]).addPoly([m,f,_,g]).addPoly([m,g,p,u]).addPoly([f,d,h,_]),a===0&&t.addPoly([m,u,d,f]),a===n.length-2&&t.addPoly([g,_,h,p])}const r=new et;for(const a of[-.068,0,.068]){const l=a===0?.06:.051;r.addPoly([[-e*.85,l,a-.018],[e*.85,l,a+.014],[e*.85,l,a+.024],[-e*.85,l,a-.008]])}const o=new et().addBox(0,.002,0,.128,.126,.036);return Ki([{builder:s,colorHex:V.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:V.FOOD_SALMON,thicknessScale:1.55},{builder:r,colorHex:V.FOOD_RICE,thicknessScale:1.35},{builder:o,colorHex:V.FOOD_NORI,thicknessScale:1.5}],1.25)}function U1(){const s=new et().addCylinderY(0,-.085,0,.086,.072,.155,8),t=new et().addCylinderY(0,.065,0,.094,.084,.15,8),e=new et().addBox(-.024,.16,-.018,.058,.068,.056).addBox(.028,.152,.022,.052,.058,.048),n=new et().addBox(.026,.172,-.022,.058,.072,.054).addBox(-.036,.155,.028,.05,.062,.048),i=new et().addBox(0,.175,.012,.048,.046,.046);return Ki([{builder:s,colorHex:V.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:V.FOOD_CRUST,thicknessScale:1.45},{builder:e,colorHex:V.FOOD_MEAT,thicknessScale:1.45},{builder:n,colorHex:V.FOOD_LETTUCE,thicknessScale:1.45},{builder:i,colorHex:V.FOOD_RED,thicknessScale:1.45}])}function F1(){return pa===null&&(pa={scooterDeck:We(h1()),scooterHandlebar:We(d1()),scooterWheel:We(f1()),scooterLamp:We(p1()),leg:We(m1()),shoe:We(g1()),torso:We(_1()),arm:We(x1()),headStandard:We(M1()),headCapped:We(v1()),headBroccoli:We(S1()),hairBroccoli:We(E1()),hairMohawk:We(T1()),hairCap:We(y1()),hairBuzz:We(A1()),hairParted:We(b1()),backpackCasual:We(w1()),backpackThermal:We(R1()),foodPizzaSlice:P1(),foodBurger:I1(),foodFriesBox:L1(),foodFryCluster:D1(),foodSushiMaki:N1(),foodSushiNigiri:O1(),foodKebabRollo:U1()}),pa}function ln(s,t,e,n=0,i=0,r=0){return xo.set(s,t,e),pu.set(n,i,r),rr.setFromEuler(pu),new _e().compose(xo,rr,vh)}function _u(s,t,e,n){const i=n[0]-s,r=n[1]-t,o=n[2]-e,a=Math.hypot(i,r,o);return xo.set((s+n[0])*.5,(t+n[1])*.5,(e+n[2])*.5),a>1e-4?(mu.set(i/a,r/a,o/a),rr.setFromUnitVectors(l1,mu),fa.set(1,a/Sh,1)):(rr.identity(),fa.copy(vh)),new _e().compose(xo,rr,fa)}function B1(s,t){switch(t){case"broccoli":return s.hairBroccoli;case"mohawk":return s.hairMohawk;case"cap":return s.hairCap;case"buzz":return s.hairBuzz;case"parted":return s.hairParted}}function eo(s,t,e,n){const{appearance:i,xOffset:r,zOffset:o,torsoPitch:a,torsoRoll:l,hairStyle:c}=n,u=r-.088,d=o-.045,h=r+.088,p=o+.055,m=.55,f=.212;s.push({builder:t.leg.builder,colorHex:i.pantsColor,matrix:ln(u,m,d)},{builder:t.leg.builder,colorHex:i.pantsColor,matrix:ln(h,m,p)},{builder:t.shoe.builder,colorHex:i.shoeColor,matrix:ln(u,f,d-.04)},{builder:t.shoe.builder,colorHex:i.shoeColor,matrix:ln(h,f,p-.04)}),e.push({geometry:t.leg.geometry,color:i.pantsColor,offsetX:u,offsetY:m,offsetZ:d},{geometry:t.leg.geometry,color:i.pantsColor,offsetX:h,offsetY:m,offsetZ:p});const _=1.155;s.push({builder:t.torso.builder,colorHex:i.shirtColor,matrix:ln(r,_,o,a,0,l)}),e.push({geometry:t.torso.geometry,color:i.shirtColor,offsetX:r,offsetY:_,offsetZ:o});const g=Math.sin(a)*.22,S=-Math.sin(l)*.22,x=_+.21;s.push({builder:t.arm.builder,colorHex:i.shirtColor,matrix:_u(r-.225+S,x,o+g,n.leftHandTarget)},{builder:t.arm.builder,colorHex:i.shirtColor,matrix:_u(r+.225+S,x,o+g,n.rightHandTarget)});const M=c==="broccoli"?t.headBroccoli:c==="mohawk"?t.headStandard:t.headCapped,b=r-Math.sin(l)*.36,y=1.575,T=o+Math.sin(a)*.36;s.push({builder:M.builder,colorHex:i.skinColor,matrix:ln(b,y,T,a*.5,0,l*.5)}),e.push({geometry:M.geometry,color:i.skinColor,offsetX:b,offsetY:y,offsetZ:T});const w=B1(t,c),E=c==="cap"?i.capColor:i.hairColor,v=c==="broccoli"?y+.085:y+.09,P=c==="broccoli"?T-.01:T;if(s.push({builder:w.builder,colorHex:E,matrix:ln(b,v,P,a*.5,0,l*.5)}),e.push({geometry:w.geometry,color:E,offsetX:b,offsetY:v,offsetZ:P}),n.casualBackpackColor!==void 0){const L=o+.195+Math.sin(a)*.08;s.push({builder:t.backpackCasual.builder,colorHex:n.casualBackpackColor,matrix:ln(r,1.18,L,a,0,l)}),e.push({geometry:t.backpackCasual.geometry,color:n.casualBackpackColor,offsetX:r,offsetY:1.18,offsetZ:L})}if(n.thermalBackpackColor!==void 0){const L=o+.33+Math.sin(a)*.1;s.push({builder:t.backpackThermal.builder,colorHex:n.thermalBackpackColor,matrix:ln(r,1.24,L,a,0,l)}),e.push({geometry:t.backpackThermal.geometry,color:n.thermalBackpackColor,offsetX:r,offsetY:1.24,offsetZ:L})}}function k1(s,t,e,n,i){const r=(o,a,l,c)=>{s.push({geometry:o.fill,color:V.FOOD_CHEESE,offsetX:a,offsetY:l,offsetZ:c,isFood:!0,sdfAsset:o})};switch(e){case"pizza":{for(let o=0;o<6;o++){const a=o/6*Math.PI*2;r(t.foodPizzaSlice,Math.cos(a)*.18,n+(o%3-1)*.12,i+Math.sin(a)*.16)}break}case"burger_fries":{r(t.foodBurger,-.16,n+.12,i-.08),r(t.foodBurger,.16,n-.08,i+.08),r(t.foodFriesBox,.05,n+.15,i+.06),r(t.foodFriesBox,-.14,n-.1,i+.06),r(t.foodFryCluster,.18,n+.06,i-.08),r(t.foodFryCluster,-.06,n+.02,i-.12);break}case"sushi":{for(let o=0;o<3;o++)r(t.foodSushiMaki,(o-1)*.16,n+.1,i-.08+o*.08);for(let o=0;o<3;o++)r(t.foodSushiNigiri,(1-o)*.16,n-.08,i+.1-o*.06);break}case"kebab":{for(let o=0;o<5;o++){const a=o/5*Math.PI*2;r(t.foodKebabRollo,Math.cos(a)*.18,n+(o%3-1)*.11,i+Math.sin(a)*.15)}break}}}function or(s,t){const e=F1(),n=c1(t),i=new oe,r=[],o=[],a=Ai(),l=Cn(a.kukuScooter),c=a.npcWheel,u=[0,.135,.03],d=[0,.62,-.42],h=[0,.105,-.48],p=[0,.105,.5];r.push({builder:e.scooterDeck.builder,colorHex:l,matrix:ln(u[0],u[1],u[2])},{builder:e.scooterHandlebar.builder,colorHex:l,matrix:ln(d[0],d[1],d[2],.14,0,0)},{builder:e.scooterLamp.builder,colorHex:V.HEADLIGHT,matrix:ln(0,.99,-.405)},{builder:e.scooterWheel.builder,colorHex:c,matrix:ln(h[0],h[1],h[2])},{builder:e.scooterWheel.builder,colorHex:c,matrix:ln(p[0],p[1],p[2])}),o.push({geometry:e.scooterDeck.geometry,color:l,offsetX:u[0],offsetY:u[1],offsetZ:u[2]},{geometry:e.scooterHandlebar.geometry,color:l,offsetX:d[0],offsetY:d[1],offsetZ:d[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:h[0],offsetY:h[1],offsetZ:h[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:p[0],offsetY:p[1],offsetZ:p[2]});const m=[-.22,1.07,-.355],f=[.22,1.07,-.355];let _=1,g;if(s==="broccoli"){const b=Math.random()<.45;eo(r,e,o,{xOffset:0,zOffset:.04,torsoPitch:-.07,torsoRoll:0,hairStyle:"broccoli",appearance:to(),leftHandTarget:m,rightHandTarget:f,...b?{casualBackpackColor:Cn(a.kukuAccent)}:{}})}else if(s==="drunk_duo"){_=2;const[b,y]=u1(fu),T=Math.random()<.5?-1:1,w=Math.random()<.5,E=-.09;eo(r,e,o,{xOffset:-.02*T,zOffset:E,torsoPitch:-.08,torsoRoll:.05*T,hairStyle:b,appearance:to(),leftHandTarget:m,rightHandTarget:f});const v=w?1.35:1.03,P=w?.21:.18,O=[-P,v,E+.05],L=[P,v,E+.05];eo(r,e,o,{xOffset:.03*T,zOffset:.34,torsoPitch:w?-.1:.11,torsoRoll:-.1*T,hairStyle:y,appearance:to(),leftHandTarget:O,rightHandTarget:L})}else{const b=Cn(o1);g=Cn(a1);const y=.02;eo(r,e,o,{xOffset:0,zOffset:y,torsoPitch:-.08,torsoRoll:0,hairStyle:Cn(fu),appearance:to(),leftHandTarget:m,rightHandTarget:f,thermalBackpackColor:b}),k1(o,e,g,1.24,y+.33)}const S=Le(r),x=new xt(S.fill,n.fill);x.renderOrder=0,i.add(x);const M=new xt(S.edges,n.edges);return M.renderOrder=2,M.frustumCulled=!1,i.add(M),{root:i,variant:s,scoreValue:_,debrisSpecs:o,...g!==void 0?{foodType:g}:{},dispose(){S.dispose()}}}const no=[-3.4,0,3.4],Zn=Ht.CURB_X-.65,xu=-120,Mu=4,Ms=25/3.6,ma=2.4,H1=4.2,G1=.72,vu=25/3.6,z1=.2,Su=.18,W1=.42,V1=21,Eu=.82,Tu=2,vs=.55,X1=2.1,yu=.52,Au=4.8,Y1=.56,K1=13.5,Z1=18,tr=36,q1=.015,bu=.105,$1=.0052,J1=-.062,j1=.032,Q1=1.45;function Di(s,t,e){return s<t?t:s>e?e:s}function wu(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Ru(s){return s<-3?0:s<0?1:s<3?2:3}function ga(s,t){for(let e=0;e<s.length;e++){const n=s[e];if(n!==void 0&&Math.abs(n-t)<.5)return!0}return!1}class tx{root=new oe;shared;blood;debris;cars=[];parkedCars=[];kukuriniarze=[];nextCarId=1;carSpawnTimer=1.6;kukSpawnTimer=.7;tmpQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:Ht.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Kt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Kt.WIDE_2X2.forwardLaneXs};tmpLookQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:Ht.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Kt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Kt.WIDE_2X2.forwardLaneXs};tmpMidQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:Ht.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Kt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Kt.WIDE_2X2.forwardLaneXs};result={pointsEarned:0,playerHitKukuriniarz:!1,npcHitKukuriniarz:!1,playerBumpedKukuriniarz:!1,bumpIntensity:0,playerCrashedCar:!1};contact={worldNx:0,worldNz:-1,pushDist:0,normalSpeed:0,tangentSpeed:0,effectiveImpact:0};constructor(t,e,n){this.shared=t,this.blood=e,this.debris=n}reset(t,e=0){for(let n=0;n<this.cars.length;n++){const i=this.cars[n];i&&i.rig.root.parent===this.root&&this.root.remove(i.rig.root)}this.cars.length=0;for(let n=0;n<this.parkedCars.length;n++){const i=this.parkedCars[n];i&&i.rig.root.parent===this.root&&this.root.remove(i.rig.root)}this.parkedCars.length=0;for(let n=0;n<this.kukuriniarze.length;n++){const i=this.kukuriniarze[n];i&&(i.rig.root.parent===this.root&&this.root.remove(i.rig.root),i.rig.dispose())}if(this.kukuriniarze.length=0,this.carSpawnTimer=2,this.kukSpawnTimer=1.8,t)for(let n=0;n<t.length;n++){const i=t[n];i&&this.spawnParkedCarsForPiece(i,e)}}spawnOpeningKukuriniarz(){this.spawnRoadKukuriniarz(-56,Ht.START_LANE_X-.5,"broccoli",!1,1,Ht.CURB_X-.65)}spawnCrosswalkRiders(t,e,n){const i=n.getDifficulty();if(this.kukuriniarze.length>=i.maxKukuriniarze+1)return;const r=n.queryRoadAt(t,e,this.tmpQuery),o=Math.max(Math.abs(r.leftCurbX),Math.abs(r.rightCurbX)),a=Math.random()<.72-i.intensity*.18?1:2;for(let l=0;l<a;l++){const c=Math.random()<.5?1:-1,u=-c*(o+1.2+l*3.4),d=this.pickKukuriniarzVariant(),h=or(d,this.shared);h.root.rotation.y=c===1?-Math.PI*.5:Math.PI*.5;const p=(l-.5)*1.1;h.root.position.set(u,0,t+p),this.root.add(h.root);const m=(4.8+Math.random()*2.2)*i.kukSpeedScale;this.kukuriniarze.push({rig:h,x:u,y:0,z:t+p,mode:"crosswalk",oncoming:!1,homeLaneX:u,fallen:!1,vx:c*m,vy:0,vz:0,rotX:0,rotY:h.root.rotation.y,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:0,baseForwardSpeedMs:0,crossDir:c,crossSpeedMs:m,baseCrossSpeedMs:m,weavePhase:Math.random()*Math.PI*2,weaveFreq:3,weaveAmp:.15,baseX:u,maneuverTargetX:u,maneuverTimer:0,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.72,reactionTtc:.85,crossAction:"normal"})}}update(t,e,n,i,r,o,a,l,c,u,d,h){this.result.pointsEarned=0,this.result.playerHitKukuriniarz=!1,this.result.npcHitKukuriniarz=!1,this.result.playerBumpedKukuriniarz=!1,this.result.bumpIntensity=0,this.result.playerCrashedCar=!1;const p=r.getDifficulty();for(let m=0;m<i.length;m++){const f=i[m];f!==void 0&&this.removeParkedCarsForPiece(f)}for(let m=0;m<n.length;m++){const f=n[m];f&&this.spawnParkedCarsForPiece(f,e)}if(h&&(this.carSpawnTimer-=t*(.55+u/30)*p.carSpawnRate,this.carSpawnTimer<=0&&this.cars.length<p.maxMovingCars&&(Math.random()<p.formationChance&&this.cars.length<=p.maxMovingCars-2?(this.spawnNpcFormation(e,r,p.maxMovingCars),this.carSpawnTimer=2+Math.random()*1.5):(this.spawnNpcCar(e,r),this.carSpawnTimer=1.45+Math.random()*1.5)),this.kukSpawnTimer-=t*(.45+u/34)*(.9+p.intensity*.35),this.kukSpawnTimer<=0&&this.kukuriniarze.length<p.maxKukuriniarze)){const m=Math.random()<p.oncomingKukChance,f=m?-178-Math.random()*26:-140-Math.random()*35;let _=!1;for(let g=0;g<this.kukuriniarze.length;g++){const S=this.kukuriniarze[g];if(S&&Math.abs(S.z-f)<26){_=!0;break}}if(_)this.kukSpawnTimer=.6;else{const g=r.queryRoadAt(f,e,this.tmpQuery),S=g.profile==="WIDE_PARKING"?3.35:Math.max(2.6,Math.min(Math.abs(g.leftCurbX),Math.abs(g.rightCurbX))-.65);this.spawnRoadKukuriniarz(f,void 0,void 0,m,p.kukSpeedScale,S),this.kukSpawnTimer=2.2-p.intensity*.55+Math.random()*1.9}}for(let m=0;m<this.parkedCars.length;m++){const f=this.parkedCars[m];f&&(f.z=e-f.pieceStartDist+f.localZ,f.rig.root.position.set(f.x,0,f.z),Math.abs(f.z)<6.5&&Gc(o,0,a,l,kt.PLAYER_HALF_WIDTH-.1,kt.PLAYER_HALF_LENGTH-.14,f.x,f.z,f.cosYaw,f.sinYaw,f.rig.halfWidth-.04,f.rig.halfLength-.04)&&(this.result.playerCrashedCar=!0))}for(let m=this.cars.length-1;m>=0;m--){const f=this.cars[m];if(!f)continue;const _=f.oncoming?1:-1,g=r.queryRoadAt(f.z,e,this.tmpQuery),S=r.queryRoadAt(f.z+_*Z1,e,this.tmpMidQuery),x=r.queryRoadAt(f.z+_*tr,e,this.tmpLookQuery),M=f.oncoming?g.oncomingLaneXs:g.forwardLaneXs,b=f.oncoming?S.oncomingLaneXs:S.forwardLaneXs,y=f.oncoming?x.oncomingLaneXs:x.forwardLaneXs,T=ga(M,f.targetX),w=ga(b,f.targetX),E=ga(y,f.targetX);if(!E||!w||!T){const F=!E&&y.length>0?y:!w&&b.length>0?b:M;F.length>0&&(f.targetX=f.oncoming?F[F.length-1]??-1.7:F[0]??1.7,f.laneIdx=Ru(f.targetX),f.laneChangeCooldown=Math.max(f.laneChangeCooldown,2.6))}let v=f.targetSpeedMs,P=1/0,O=!1;if(!f.oncoming){const F=d.getNpcStopLineZ(f.z,e);if(F!==null){const U=f.z-F;P=U,U<18&&(v=Math.max(0,Math.min(v,(U-1.5)*.9)))}}for(let F=0;F<this.cars.length;F++){if(m===F)continue;const U=this.cars[F];if(!U||U.oncoming!==f.oncoming)continue;const X=f.oncoming?U.z-f.z:f.z-U.z;X<=0||X>=28||!(Math.abs(U.x-f.x)<1.85||Math.abs(U.targetX-f.targetX)<1&&Math.abs(U.x-f.targetX)<2.6)||(U.speedMs<f.targetSpeedMs-.85&&(O=!0),X<15&&(v=Math.min(v,Math.max(0,(X-6)*1.4))))}if(f.laneChangeCooldown=Math.max(0,f.laneChangeCooldown-t),f.laneChangeCooldown<=0&&Math.abs(f.targetX-f.x)<.24&&f.speedMs>4.2&&f.z>-165&&f.z<-10&&P>28&&g.pieceKind==="road"&&g.profile==="WIDE_2X2"&&S.pieceKind==="road"&&S.profile==="WIDE_2X2"&&x.pieceKind==="road"&&x.profile==="WIDE_2X2"&&M.length===2){const F=M[0],U=M[1],X=Math.abs(F-f.targetX)<.5?U:F,$=Math.abs(X)>Math.abs(f.targetX);O||Math.random()<($?.42:.22)?this.isAdjacentLaneSafe(f,m,X,o)?(f.targetX=X,f.laneIdx=Ru(X),f.laneChangeCooldown=3.2+Math.random()*2.8):f.laneChangeCooldown=.65:f.laneChangeCooldown=1.5+Math.random()*1.4}const L=f.speedMs,B=Math.min(kt.NPC_MAX_SPEED_MS,Math.max(0,v)),I=B<f.speedMs?12:4.5;f.speedMs+=(B-f.speedMs)*Math.min(1,t*I),f.speedMs<.02&&B<.02&&(f.speedMs=0);const D=(f.speedMs-L)/Math.max(t,.001);if(this.stepNpcBicycle(f,t,D,u),f.z>24||f.z<-235){f.rig.root.parent===this.root&&this.root.remove(f.rig.root),this.cars.splice(m,1);continue}Math.abs(f.z)<6.5&&Gc(o,0,a,l,kt.PLAYER_HALF_WIDTH-.1,kt.PLAYER_HALF_LENGTH-.14,f.x,f.z,f.cosYaw,f.sinYaw,f.rig.halfWidth-.04,f.rig.halfLength-.04)&&(this.result.playerCrashedCar=!0)}for(let m=this.kukuriniarze.length-1;m>=0;m--){const f=this.kukuriniarze[m];if(!f)continue;f.hitCooldown>0&&(f.hitCooldown=Math.max(0,f.hitCooldown-t));let _=0,g=0,S=0;const x=r.queryRoadAt(f.z,e,this.tmpQuery),M=x.profile==="WIDE_PARKING"?3.45:Math.max(2.6,Math.min(Math.abs(x.leftCurbX),Math.abs(x.rightCurbX))-.55);if(f.fallen){const E=Math.max(3.5,Math.min(Math.abs(x.leftCurbX),Math.abs(x.rightCurbX))-.42);if(this.stepFallenKukuriniarz(f,t,u,E)){this.removeKukuriniarz(m);continue}_=f.vx,g=f.vy,S=f.vz,f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ)}else{if(f.weavePhase+=t*f.weaveFreq,f.mode==="road"){const E=f.x;this.updateRoadKukuriniarzAi(f,t,M),S=f.oncoming?f.forwardSpeedMs:-f.forwardSpeedMs,f.z+=(u+S)*t,_=(f.x-E)/Math.max(t,.001),f.latVel+=(_-f.latVel)*Math.min(1,t*12),f.rotX=0,f.oncoming?(f.rotZ=Math.max(-.36,Math.min(.36,f.latVel*.055)),f.rotY=Math.PI+Math.max(-.32,Math.min(.32,f.latVel*.042))):(f.rotZ=Math.max(-.36,Math.min(.36,-f.latVel*.055)),f.rotY=Math.max(-.32,Math.min(.32,-f.latVel*.042)))}else{this.updateCrosswalkKukuriniarzAi(f,t),_=f.crossDir*f.crossSpeedMs,S=0,f.x+=_*t,f.z+=u*t;const E=f.baseCrossSpeedMs>.1?f.crossSpeedMs/f.baseCrossSpeedMs:1;f.rotX=0,f.rotZ=Math.sin(f.weavePhase)*.09*Math.min(1.4,E)}f.vx=_,f.vy=0,f.vz=S,f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ)}if(f.z>16||f.z<-230||Math.abs(f.x)>Ht.SIDEWALK_OUTER_X+6){this.removeKukuriniarz(m);continue}if(f.fallen&&f.y>1.65)continue;const b=f.hitCooldown>0&&f.lastHitById===0,y=f.fallen?.46:.34;if(!b&&this.testVehicleKukuriniarzContact(f,o,0,a,l,kt.PLAYER_HALF_WIDTH,kt.PLAYER_HALF_LENGTH,y,c,-u,_,g,S))if(this.contact.effectiveImpact>=Ms){this.result.pointsEarned+=f.rig.scoreValue,this.result.playerHitKukuriniarz=!0,this.shatterKukuriniarzFromHit(f,o,0,a,l,kt.PLAYER_HALF_WIDTH,kt.PLAYER_HALF_LENGTH,c,-u,_,S,f.rig.variant==="drunk_duo"?145:95),this.removeKukuriniarz(m);continue}else this.tryGentleLateralNudge(f,0)?(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.4,.18+this.contact.normalSpeed/ma*.2)),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ)):(this.bounceKukuriniarzFromContact(f,0,c,-u),this.result.playerBumpedKukuriniarz=!0,this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(1,.28+this.contact.effectiveImpact/Ms*.7)),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ));let T=!1;for(let E=0;E<this.cars.length;E++){const v=this.cars[E];if(v&&!(f.hitCooldown>0&&f.lastHitById===v.id)&&this.testVehicleKukuriniarzContact(f,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,y,v.worldVx,v.worldVz,f.vx,f.vy,f.vz)){this.contact.effectiveImpact>=Ms?(T=!0,f.z>-125&&f.z<12&&(this.result.npcHitKukuriniarz=!0),this.shatterKukuriniarzFromHit(f,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,v.worldVx,v.worldVz,f.vx,f.vz,60)):this.tryGentleLateralNudge(f,v.id)?(f.z>-100&&f.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.35,.15+this.contact.normalSpeed/ma*.18))),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ)):(this.bounceKukuriniarzFromContact(f,v.id,v.worldVx,v.worldVz),f.z>-100&&f.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.85,.22+this.contact.effectiveImpact/Ms*.55))),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ));break}}if(T){this.removeKukuriniarz(m);continue}let w=!1;for(let E=0;E<this.parkedCars.length;E++){const v=this.parkedCars[E];if(v&&!(Math.abs(v.z-f.z)>4.2)&&!(f.hitCooldown>0&&f.lastHitById===v.id)&&this.testVehicleKukuriniarzContact(f,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,y,0,0,f.vx,f.vy,f.vz)){this.contact.effectiveImpact>=Ms?(w=!0,f.z>-125&&f.z<12&&(this.result.npcHitKukuriniarz=!0),this.shatterKukuriniarzFromHit(f,v.x,v.z,v.cosYaw,v.sinYaw,v.rig.halfWidth,v.rig.halfLength,0,0,f.vx,f.vz,60)):(this.bounceKukuriniarzFromContact(f,v.id,0,0),f.z>-100&&f.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.75,.2+this.contact.effectiveImpact/Ms*.5))),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ));break}}w&&this.removeKukuriniarz(m)}return this.result}testVehicleKukuriniarzContact(t,e,n,i,r,o,a,l,c,u,d,h,p){const m=t.x-e,f=t.z-n,_=a+l+.5;if(Math.abs(m)>_||Math.abs(f)>_)return!1;const g=m*i+f*r,S=m*r-f*i,x=Math.min(W1,o*.55,a*.35),M=o-x,b=a-x,y=x+l,T=Math.max(-M,Math.min(M,g)),w=Math.max(-b,Math.min(b,S)),E=g-T,v=S-w,P=Math.hypot(E,v);if(P>=y)return!1;let O,L,B;if(P>1e-4)O=E/P,L=v/P,B=Math.max(.18,y-P+.08);else{const at=M-Math.abs(g),mt=b-Math.abs(S);at<=mt?(O=g>=0?1:-1,L=0,B=at+y+.08):(O=0,L=S>=0?1:-1,B=mt+y+.08)}const I=O*i+L*r,D=O*r-L*i,F=c-d,U=u-p,X=Math.max(0,F*I+U*D),$=Math.abs(-F*D+U*I),nt=Math.hypot(X,$*z1,Math.abs(h)*.35);return this.contact.worldNx=I,this.contact.worldNz=D,this.contact.pushDist=B,this.contact.normalSpeed=X,this.contact.tangentSpeed=$,this.contact.effectiveImpact=nt,!0}tryGentleLateralNudge(t,e){if(t.fallen)return!1;const{worldNx:n,worldNz:i,pushDist:r,normalSpeed:o,effectiveImpact:a}=this.contact;if(Math.abs(n)<G1||o>=ma||a>=H1)return!1;const l=t.x+n*(r+.14);return Math.abs(l)>=Zn-.08&&n*t.x>0?!1:(t.x=Math.max(-Zn,Math.min(Zn,l)),t.z+=i*r,t.baseX=t.x,t.maneuverTargetX=Math.max(-Zn,Math.min(Zn,t.x+Math.sign(n)*(.9+o*.18))),t.maneuverTimer=Math.max(t.maneuverTimer,.75),t.latVel+=n*(5.2+o*.85),t.mode==="road"&&t.oncoming?(t.rotZ=Math.max(-.42,Math.min(.42,t.latVel*.06)),t.rotY=Math.PI+Math.max(-.34,Math.min(.34,t.latVel*.045))):(t.rotZ=Math.max(-.42,Math.min(.42,-t.latVel*.06)),t.mode==="road"&&(t.rotY=Math.max(-.34,Math.min(.34,-t.latVel*.045)))),t.hitCooldown=.18,t.lastHitById=e,!0)}enterFallenState(t){if(!t.fallen){t.fallen=!0,t.y=Eu;for(let e=0;e<t.rig.root.children.length;e++){const n=t.rig.root.children[e];n&&(n.position.y=-Eu)}}}bounceKukuriniarzFromContact(t,e,n,i){this.enterFallenState(t);const{worldNx:r,worldNz:o,pushDist:a,normalSpeed:l,tangentSpeed:c}=this.contact;t.x+=r*a,t.z+=o*a;const u=Math.max((1+.72)*l,4.2);t.vx+=r*u,t.vz+=o*u;const d=-o,h=r,p=(n-t.vx)*d+(i-t.vz)*h;t.vx+=d*p*.14,t.vz+=h*p*.14,t.vy=Math.max(t.vy,1.3+l*.28+c*.03);const m=3.8+l*.42+c*.1;t.angVz-=r*m,t.angVx+=o*m,t.angVy+=(Math.random()-.5)*(3.5+l*.38+c*.12),t.hitCooldown=.14,t.lastHitById=e}stepFallenKukuriniarz(t,e,n,i){t.vy-=V1*e;const r=Math.exp(-.2*e);if(t.vx*=r,t.vz*=r,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=(t.vz+n)*e,t.rotX+=t.angVx*e,t.rotY+=t.angVy*e,t.rotZ+=t.angVz*e,Math.abs(t.x)>i){const l=Math.abs(t.vx),c=Math.hypot(t.vy,t.vz),u=Math.hypot(l,c*Su);if(t.x=Math.sign(t.x)*i,u>=vu)return this.shatterKukuriniarzOnAsphalt(t,u),!0;t.vx=-t.vx*.62,t.vy=Math.max(t.vy,1.6),t.angVz+=Math.sign(t.vx)*4.5,l>2.2&&t.z>-100&&t.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.75,.22+l*.055)))}const o=Math.abs(Math.cos(t.rotX)*Math.cos(t.rotZ)-Math.sin(t.rotX)*Math.sin(t.rotY)*Math.sin(t.rotZ)),a=.24+.58*o;if(t.y<=a)if(t.y=a,t.vy<-.65){const l=-t.vy,c=Math.hypot(t.vx,t.vz),u=Math.hypot(l,c*Su);if(u>=vu)return this.shatterKukuriniarzOnAsphalt(t,u),!0;t.vy=l*.56,t.vx*=.8,t.vz*=.8,t.angVx*=.72,t.angVy*=.76,t.angVz*=.72,l>2&&t.z>-100&&t.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.75,.2+l*.075)))}else{t.vy=0;const l=Math.exp(-2.8*e);t.vx*=l,t.vz*=l;const c=Math.exp(-5*e);if(t.angVx*=c,t.angVy*=c,t.angVz*=c,o>.14){const u=t.rotZ>=0?Math.PI*.5:-Math.PI*.5;t.rotZ+=(u-t.rotZ)*Math.min(1,e*6.5)}}return!1}shatterKukuriniarzOnAsphalt(t,e){t.z>-125&&t.z<12&&(this.result.npcHitKukuriniarz=!0);const n=Math.hypot(t.vx,t.vz),i=n>.4?t.vx/n:0,r=n>.4?t.vz/n:-1,o=Math.max(.28,t.y),a=Math.max(e,11);this.blood.spawnSpray(t.x,o,t.z,a,i,r,60),this.debris.spawnDebris(t.x,t.z,a,i,r,t.rig.debrisSpecs,t.vz*.65)}shatterKukuriniarzFromHit(t,e,n,i,r,o,a,l,c,u,d,h){const p=l-u,m=c-d,f=Math.hypot(p,m),_=f>.5?p/f:0,g=f>.5?m/f:-1,S=t.x-e,x=t.z-n,M=S*i+x*r,b=S*r-x*i,y=Math.abs(M)/Math.max(o,.5),T=Math.abs(b)/Math.max(a,.5),w=Math.atan2(y,T)/(Math.PI*.5),E=M>=0?1:-1,v=i*E,P=r*E,O=w*.9,L=1-O;let B=_*L+v*O,I=g*L+P*O;const D=Math.hypot(B,I);D>1e-4?(B/=D,I/=D):(B=v,I=P);const F=Math.max(f,10),U=Math.max(Math.abs(p)+7.5+f*.22,10),X=F*(1-w)+U*w,$=c*(1-w*.85),nt=t.fallen?Math.max(.28,t.y):.9;this.blood.spawnSpray(t.x,nt,t.z,X,B,I,h),this.debris.spawnDebris(t.x,t.z,X,B,I,t.rig.debrisSpecs,$)}removeKukuriniarz(t){const e=this.kukuriniarze[t];e&&(e.rig.root.parent===this.root&&this.root.remove(e.rig.root),e.rig.dispose()),this.kukuriniarze.splice(t,1)}stepNpcBicycle(t,e,n,i){const r=t.oncoming?-1:1,o=t.oncoming?Math.PI:0,a=t.rig.wheelbase,l=t.rig.lr,c=e/Tu;let u=0,d=0,h=t.oncoming?t.speedMs:-t.speedMs;for(let g=0;g<Tu;g++){const S=wu(t.yaw-o),x=(t.targetX-t.x)*r;let M=t.steerAngle;if(t.speedMs>.25){const B=Di(Au+Y1*t.speedMs,Au,K1),I=wu(Math.atan2(x,B)-S);M=Di(Math.atan(2*a*Math.sin(I)/B),-vs,vs)}const b=X1*c,y=M-t.steerAngle;Math.abs(y)<=b?t.steerAngle=M:t.steerAngle+=Math.sign(y)*b,t.steerAngle=Di(t.steerAngle,-vs,vs);const T=Math.tan(t.steerAngle),w=Math.atan(l/a*T),E=t.speedMs/a*Math.cos(w)*T,v=t.yaw+w,P=t.speedMs*Math.sin(v),O=-t.speedMs*Math.cos(v);t.x+=P*c,t.z+=(i+O)*c;const L=Di(S+E*c,-yu,yu);t.yaw=o+L,u=E,d=P,h=O}t.headingRate=u,t.worldVx=d,t.worldVz=h,t.cosYaw=Math.cos(t.yaw),t.sinYaw=Math.sin(t.yaw),t.rig.root.position.set(t.x,0,t.z),t.rig.root.rotation.y=-t.yaw;const p=t.speedMs*t.headingRate,m=Di(p*q1,-bu,bu),f=Di(n*$1,J1,j1);t.bodyRoll+=(m-t.bodyRoll)*(1-Math.exp(-e*9.5)),t.bodyPitch+=(f-t.bodyPitch)*(1-Math.exp(-e*9)),t.rig.bodyGroup.rotation.z=t.bodyRoll,t.rig.bodyGroup.rotation.x=t.bodyPitch;const _=Di(t.steerAngle*Q1,-vs,vs);t.rig.frontWheelPivots[0].rotation.y=-_,t.rig.frontWheelPivots[1].rotation.y=-_,t.wheelSpin+=t.speedMs/t.rig.wheelRadius*e;for(let g=0;g<t.rig.wheels.length;g++){const S=t.rig.wheels[g];S&&(S.rotation.x=-t.wheelSpin)}}isAdjacentLaneSafe(t,e,n,i){if(Math.abs(i-n)<2.4){const r=t.oncoming?42:24;if(t.z>-r)return!1}for(let r=0;r<this.cars.length;r++){if(r===e)continue;const o=this.cars[r];if(!o||o.oncoming!==t.oncoming||!(Math.abs(o.x-n)<2.2||Math.abs(o.targetX-n)<1.2))continue;const l=t.oncoming?o.z-t.z:t.z-o.z;if(l>=0&&l<22||l<0&&-l<18)return!1}return!0}spawnParkedCarsForPiece(t,e){if(!(t.kind!=="road"||t.parkedCars.length===0))for(let n=0;n<t.parkedCars.length;n++){const i=t.parkedCars[n];if(!i)continue;const r=As(i.variant,i.colorSlot,this.shared,!0),o=e-t.startDist+i.localZ;r.root.rotation.y=i.yaw,r.root.position.set(i.x,0,o),this.root.add(r.root),this.parkedCars.push({id:this.nextCarId++,pieceId:t.id,pieceStartDist:t.startDist,localZ:i.localZ,rig:r,x:i.x,z:o,cosYaw:Math.cos(i.yaw),sinYaw:-Math.sin(i.yaw)})}}removeParkedCarsForPiece(t){for(let e=this.parkedCars.length-1;e>=0;e--){const n=this.parkedCars[e];n&&n.pieceId===t&&(n.rig.root.parent===this.root&&this.root.remove(n.rig.root),this.parkedCars.splice(e,1))}}trySpawnSingleCarAt(t,e,n,i){const r=t<-3?0:t<0?1:t<3?2:3;for(let h=0;h<this.cars.length;h++){const p=this.cars[h];if(p&&Math.abs(p.x-t)<1.8&&Math.abs(p.z-n)<22)return!1}const o=Math.floor(Math.random()*3),a=Math.floor(Math.random()*6),l=As(o,a,this.shared),c=e?Math.PI:0;l.root.rotation.y=-c,l.root.position.set(t,0,n),this.root.add(l.root);const u=i??.74+Math.random()*.26,d=kt.NPC_MAX_SPEED_MS*Math.min(1,Math.max(.65,u));return this.cars.push({id:this.nextCarId++,rig:l,laneIdx:r,targetX:t,x:t,z:n,oncoming:e,targetSpeedMs:d,speedMs:d,yaw:c,cosYaw:e?-1:1,sinYaw:0,steerAngle:0,headingRate:0,worldVx:0,worldVz:e?d:-d,bodyRoll:0,bodyPitch:0,wheelSpin:0,laneChangeCooldown:.7+Math.random()*1.9}),!0}spawnNpcCar(t,e){const n=-195-Math.random()*25,i=Math.random()<.48,r=e.queryRoadAt(n,t,this.tmpQuery),o=e.queryRoadAt(n+(i?tr:-tr),t,this.tmpLookQuery),a=i?r.oncomingLaneXs:r.forwardLaneXs,l=i?o.oncomingLaneXs:o.forwardLaneXs,c=l.length<a.length?l:a,u=c[Math.floor(Math.random()*c.length)];u!==void 0&&this.trySpawnSingleCarAt(u,i,n)}spawnNpcFormation(t,e,n){const i=-190-Math.random()*20,r=e.queryRoadAt(i,t,this.tmpQuery),o=e.queryRoadAt(i-tr,t,this.tmpLookQuery),a=e.queryRoadAt(i+tr,t,this.tmpMidQuery),l=o.forwardLaneXs.length<r.forwardLaneXs.length?o.forwardLaneXs:r.forwardLaneXs,c=a.oncomingLaneXs.length<r.oncomingLaneXs.length?a.oncomingLaneXs:r.oncomingLaneXs,u=Math.random();if(u<.4){const d=Math.random()<.55?2:3;if(l.length===0)return;const h=l[Math.floor(Math.random()*l.length)]??1.7;let p=i;for(let m=0;m<d&&this.cars.length<n;m++){const _=l.length>1&&m===1&&Math.random()<.35?l.find(g=>g!==h)??h:h;this.trySpawnSingleCarAt(_,!1,p,.72+Math.random()*.24),p-=15+Math.random()*13}}else if(u<.74){const d=l[Math.floor(Math.random()*l.length)]??1.7,h=c[Math.floor(Math.random()*c.length)]??-1.7,p=14+Math.random()*14,m=Math.random()<.5;this.trySpawnSingleCarAt(d,!1,m?i:i-p,.76+Math.random()*.22),this.cars.length<n&&this.trySpawnSingleCarAt(h,!0,m?i-p:i,.78+Math.random()*.22)}else{if(c.length===0)return;const d=c[Math.floor(Math.random()*c.length)]??-1.7,h=c.length>1&&Math.random()<.55?c.find(p=>p!==d)??d:d;this.trySpawnSingleCarAt(d,!0,i,.78+Math.random()*.22),this.cars.length<n&&this.trySpawnSingleCarAt(h,!0,i-(16+Math.random()*14),.75+Math.random()*.23)}}pickKukuriniarzVariant(){const t=Math.random();return t<.56?"broccoli":t<.78?"drunk_duo":"courier"}spawnRoadKukuriniarz(t,e,n,i=!1,r=1,o=Zn){const a=n??this.pickKukuriniarzVariant(),l=or(a,this.shared),c=Math.max(2.4,Math.min(Zn,o));let u;if(e!==void 0)u=Math.max(-c,Math.min(c,e));else if(i){const S=c>5&&Math.random()<.65?Ht.LANE_CENTERS[0]-.35+Math.random()*.7:Ht.LANE_CENTERS[1]+(Math.random()-.5)*.6;u=Math.max(-c+.25,Math.min(-.8,S))}else u=Math.random()<.72?.65+Math.random()*Math.max(.8,c-.85):-c+.6+Math.random()*Math.max(.8,c-.9);if(e===void 0)for(let g=0;g<4;g++){let S=!1;for(let x=0;x<this.cars.length;x++){const M=this.cars[x];if(M&&Math.abs(M.z-t)<22&&Math.abs(M.x-u)<M.rig.halfWidth+1.1){S=!0;break}}if(!S)break;if(i)u=Math.max(-c+.25,g%2===0?-c+.5:-2.6);else{const x=no[g%no.length]??0;u=Math.max(-c,Math.min(c,x+(Math.random()-.5)*.7))}}const d=a==="drunk_duo",h=c<4.2?.58:1,p=(i?d?.5+Math.random()*.35:.16+Math.random()*.22:d?1.55+Math.random()*1.15:.45+Math.random()*.85)*h,m=d?2.4+Math.random()*1:1.5+Math.random()*.9,f=(5.8+Math.random()*2.8)*r,_=i?Math.PI:0;l.root.position.set(u,0,t),l.root.rotation.y=_,this.root.add(l.root),this.kukuriniarze.push({rig:l,x:u,y:0,z:t,mode:"road",oncoming:i,homeLaneX:u,fallen:!1,vx:0,vy:0,vz:i?f:-f,rotX:0,rotY:_,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:f,baseForwardSpeedMs:f,crossDir:1,crossSpeedMs:0,baseCrossSpeedMs:0,weavePhase:Math.random()*Math.PI*2,weaveFreq:m,weaveAmp:p,baseX:u,maneuverTargetX:u,maneuverTimer:i?1.8+Math.random()*2.2:1+Math.random()*1.8,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.62+Math.random()*.28,reactionTtc:d?.85+Math.random()*.3:.68+Math.random()*.3,crossAction:"normal"})}updateRoadKukuriniarzAi(t,e,n){const i=t.oncoming?t.forwardSpeedMs:-t.forwardSpeedMs,r=Math.max(2.4,Math.min(Zn,n));let o=null,a=1/0,l=!1;for(let p=0;p<this.cars.length;p++){const m=this.cars[p];if(!m)continue;const f=m.z-t.z,g=m.worldVz-i,S=m.rig.halfLength+1.5;let x=1/0,M=!1;if(Math.abs(f)<=S)x=0,M=!0;else if(Math.abs(g)>.35){const T=-f/g;T>0&&T<1.85&&(x=T)}if(x===1/0)continue;const b=Math.abs(t.x-m.x),y=m.rig.halfWidth+(M?.88:1.05);b<y&&x<a&&(a=x,o=m,l=M)}if(o!==null){if(o.id!==t.lastThreatCarId){t.lastThreatCarId=o.id;const m=t.z>xu&&t.z<Mu,f=t.rig.variant==="drunk_duo"?.22:.12;t.botchThreat=m&&Math.random()<f,t.dodgeClearance=.6+Math.random()*.28,t.dodgeDir=this.pickSafeDodgeDir(t,o,a,t.dodgeClearance)}const p=t.botchThreat?.22:t.reactionTtc;if(l||a<=p){const m=t.dodgeDir!==0?t.dodgeDir:t.x>=o.x?1:-1;if(t.botchThreat){const f=a<.14?-m:m,_=2.4;t.x+=f*_*e,t.baseX=t.x}else{const _=Math.max(-r,Math.min(r,o.x+m*(o.rig.halfWidth+t.dodgeClearance)))-t.x,g=a<.32||l?14:10.2,S=Math.max(-g*e,Math.min(g*e,_));t.x+=S,t.baseX=t.x,t.maneuverTargetX=t.x;const x=t.baseForwardSpeedMs*1.18;t.forwardSpeedMs+=(x-t.forwardSpeedMs)*Math.min(1,e*6)}t.botchThreat||this.pushAwayFromAlongsideCars(t,o.id,e),t.x=Math.max(-r,Math.min(r,t.x));return}}t.maneuverTimer-=e,t.maneuverTimer<=0&&(t.maneuverTimer=1.35+Math.random()*1.9,t.maneuverTargetX=this.pickNextManeuverTargetX(t,r)),t.maneuverTargetX=Math.max(-r,Math.min(r,t.maneuverTargetX));const c=t.rig.variant==="drunk_duo"?3.8:2.9,u=t.maneuverTargetX-t.baseX;t.baseX+=Math.max(-c*e,Math.min(c*e,u));const d=Math.max(-r,Math.min(r,t.baseX+Math.sin(t.weavePhase)*t.weaveAmp)),h=Math.min(1,e*7.5);t.x+=(d-t.x)*h,t.forwardSpeedMs+=(t.baseForwardSpeedMs-t.forwardSpeedMs)*Math.min(1,e*3),t.x=Math.max(-r,Math.min(r,t.x))}updateCrosswalkKukuriniarzAi(t,e){let n=null,i=1/0,r=.25;for(let l=0;l<this.cars.length;l++){const c=this.cars[l];if(!c)continue;const u=c.worldVz;if(Math.abs(u)<.6)continue;const d=(t.z-c.z)/u,h=(c.rig.halfLength+.7)/Math.max(c.speedMs,2);if(d+h<-.05||d-h>1.45)continue;const p=Math.max(0,d-h),m=Math.max(0,d+h),f=t.x+t.crossDir*t.baseCrossSpeedMs*p,_=t.x+t.crossDir*t.baseCrossSpeedMs*m,g=Math.min(f,_),S=Math.max(f,_),x=c.x-c.rig.halfWidth-.72,M=c.x+c.rig.halfWidth+.72;S>=x&&g<=M&&d<i&&(i=d,n=c,r=h)}let o=t.baseCrossSpeedMs;if(n!==null){if(n.id!==t.lastThreatCarId){t.lastThreatCarId=n.id;const l=t.z>xu&&t.z<Mu,c=t.rig.variant==="drunk_duo"?.22:.12;if(t.botchThreat=l&&Math.random()<c,t.botchThreat)t.crossAction="normal";else{const d=(n.x+t.crossDir*(n.rig.halfWidth+.68)-t.x)*t.crossDir,p=(n.x-t.crossDir*(n.rig.halfWidth+.75)-t.x)*t.crossDir,m=Math.max(.05,i-r);d<=10.8*m||p<-.15?t.crossAction="dash":t.crossAction="yield"}}if(t.crossAction==="dash")o=11.2;else if(t.crossAction==="yield"){const c=(n.x-t.crossDir*(n.rig.halfWidth+.78)-t.x)*t.crossDir;o=c<=.15?0:Math.min(t.baseCrossSpeedMs,c*3.8)}}else t.crossAction="normal";const a=o<t.crossSpeedMs?16:9.5;t.crossSpeedMs+=(o-t.crossSpeedMs)*Math.min(1,e*a)}pickSafeDodgeDir(t,e,n,i){const r=e.x-(e.rig.halfWidth+i),o=e.x+(e.rig.halfWidth+i),a=this.evaluateEscapeX(t,r,e.id,n),l=this.evaluateEscapeX(t,o,e.id,n);return a>=l?-1:1}evaluateEscapeX(t,e,n,i){if(Math.abs(e)>Zn)return-1e3;let r=-Math.abs(e-t.x)*2;t.oncoming&&e>-.55&&(r-=35);const o=t.oncoming?t.forwardSpeedMs:-t.forwardSpeedMs,a=t.z+o*i;for(let l=0;l<this.cars.length;l++){const c=this.cars[l];if(!c||c.id===n)continue;const u=c.worldVz,d=c.z+u*i,h=Math.abs(c.z-t.z)<c.rig.halfLength+2.2,p=Math.abs(d-a)<c.rig.halfLength+2.8;if(h||p){const m=Math.abs(e-c.x);m<c.rig.halfWidth+.52?r-=300:m<c.rig.halfWidth+.85&&(r-=8)}}return r}pushAwayFromAlongsideCars(t,e,n){for(let i=0;i<this.cars.length;i++){const r=this.cars[i];if(!(!r||r.id===e)&&Math.abs(r.z-t.z)<r.rig.halfLength+1.35){const o=r.rig.halfWidth+.56,a=t.x-r.x;if(Math.abs(a)<o){const l=a>=0?1:-1;t.x+=l*Math.min(11*n,o-Math.abs(a))}}}}pickNextManeuverTargetX(t,e){if(t.oncoming){const i=Math.max(-e+.25,Math.min(-.85,t.homeLaneX)),r=(Math.random()-.5)*.9;return Math.max(-e+.25,Math.min(-.85,i+r))}const n=Math.random();if(n<.36){const i=no[Math.floor(Math.random()*no.length)]??0;return Math.max(-e,Math.min(e,i+(Math.random()-.5)*.7))}if(n<.74){const r=(Math.random()<.5?-1:1)*(2+Math.random()*2.2);return Math.max(-e+.3,Math.min(e-.3,t.x+r))}return .8+Math.random()*Math.max(.6,e-1.1)}}const ex={CAR:"ZDERZENIE Z POJAZDEM",SIDEWALK:"WJAZD NA CHODNIK",TRAIN:"ZDERZENIE Z POCIĄGIEM",CROSS_TRAFFIC:"WYMUSZENIE PIERWSZEŃSTWA"};class nx{strokes;halfW=88.89;halfH=50;aspect=16/9;constructor(){this.strokes=new bl(ii.MAX_UI_STROKES,{lineWidth:.19,glow:.72,depthTest:!1,fogDensity:0})}setBounds(t,e,n){this.halfW=t,this.halfH=e,this.aspect=n}update(t,e){const n=this.strokes;n.begin(),n.updateUniforms(t.timeSec,t.kickEnergy),e.clearButtons(),e.setBrakeZone(null);const i=Math.min(1,this.aspect/1.05),r=Math.max(4,this.halfW*.06),o=5.5;t.phase==="DISCLAIMER"?this.renderDisclaimer(t.theme,i,e):t.phase==="MENU"?this.renderMenu(t,i,r,o,e):t.phase==="PRE_SEATBELT"?(this.renderHudCorners(t,i,r,o),this.renderPreStartPrompt(t.theme,t.isTouchMode?"ZAPNIJ PASY":"NACIŚNIJ [B] BY ZAPIĄĆ PASY",t.isTouchMode,"btn_seatbelt",i,e)):t.phase==="PRE_IGNITION"?(this.renderHudCorners(t,i,r,o),this.renderPreStartPrompt(t.theme,t.isTouchMode?"URUCHOM SILNIK":"NACIŚNIJ [ENTER] BY URUCHOMIĆ SILNIK",t.isTouchMode,"btn_ignition",i,e)):t.phase==="DRIVING"?(this.renderHudCorners(t,i,r,o),this.renderMobileBrakeAndTutorial(t,i,r,o,e)):t.phase==="GAME_OVER"&&(this.renderHudCorners(t,i,r,o),this.renderGameOver(t,i,e)),n.commit()}dispose(){this.strokes.dispose()}renderDisclaimer(t,e,n){const i=this.strokes,r=t.uiWhite,o=10.5*e,a=15*e;i.addIcon({icon:"prohibition_bottle",x:-a,y:22,scale:o,color:r,secondaryColor:r}),i.addIcon({icon:"prohibition_leaf",x:a,y:22,scale:o,color:r,secondaryColor:r});const l=this.aspect<1.15?`NIE JEŹDZIJ PO ALKOHOLU
I NARKOTYKACH, OKEJ?*`:"NIE JEŹDZIJ PO ALKOHOLU I NARKOTYKACH, OKEJ?*";i.addText(l,{x:0,y:1.5,scale:3.1*e,color:r,align:"center",lineSpacing:1.5});const c=this.aspect<1.15?`W PRAWDZIWYM ŻYCIU.
W TO MOŻESZ GRAĆ WYSTRZELONY JAK SPUTNIK`:"W PRAWDZIWYM ŻYCIU. W TO MOŻESZ GRAĆ WYSTRZELONY JAK SPUTNIK";i.addText(c,{x:0,y:-10.5,scale:1.85*e,color:r,align:"center",lineSpacing:1.6});const u=24*e,d=10*e,h=-26;i.addBox(0,h,u,d,r),i.addText("OK.",{x:0,y:h,scale:3.4*e,color:r,align:"center"}),n.registerButton("btn_ok",0,h,u+6,d+4)}renderMenu(t,e,n,i,r){const o=this.strokes,a=t.theme;o.addText("SZKOŁA JAZDY",{x:0,y:35,scale:5.8*e,color:a.uiGreen,align:"center"});const l=t.isMuted?"DŹWIĘK: OFF":"DŹWIĘK: ON",c=this.halfW-n-10*e,u=this.halfH-i;o.addText(l,{x:this.halfW-n,y:u,scale:1.9*e,color:t.isMuted?a.uiRed:a.uiCyan,align:"right"}),r.registerButton("btn_mute",c,u,24*e,7*e),t.showcaseLabel&&o.addText(t.showcaseLabel,{x:this.halfW-n,y:-this.halfH+i,scale:1.95*e,color:a.uiAmber,align:"right"});const d=48*e,h=10.5*e,p=-34;o.addBox(0,p,d,h,a.uiWhite),o.addText("ROZPOCZNIJ GRĘ",{x:0,y:p,scale:3.1*e,color:a.uiWhite,align:"center"}),r.registerButton("btn_start",0,p,d+6,h+5)}renderHudCorners(t,e,n,i){const r=this.strokes,o=t.theme,a=this.halfH-i-1.5,l=Math.max(0,Math.min(999,Math.round(t.speedKmh))),c=`${String(l).padStart(3,"0")} KM/H`;r.addText(c,{x:-this.halfW+n,y:a,scale:3.4*e,color:t.isBraking?o.uiRed:o.uiWhite,align:"left"});const u=String(t.score).padStart(3,"0"),d=t.scorePopTimer>0?1+t.scorePopTimer*1.1:1,h=t.scorePopTimer>0?o.uiRed:o.uiGreen;r.addText(u,{x:this.halfW-n,y:a,scale:3.6*e*d,color:h,align:"right"})}renderPreStartPrompt(t,e,n,i,r,o){const a=this.strokes,l=18,c=(this.aspect<1.1?2.5:3.2)*r,u=a.addText(e,{x:0,y:l,scale:c,color:t.uiWhite,align:"center"}),d=Math.max(u.width+8*r,34*r),h=11*r;a.addBox(0,l,d,h,n?t.uiGreen:t.uiCyan),o.registerButton(i,0,l,d+6,h+6)}renderMobileBrakeAndTutorial(t,e,n,i,r){const o=this.strokes,a=t.theme,l=16*e,c=this.halfW-n-l*.52,u=-this.halfH+i+l*.52;if(t.isTouchMode){const d=t.isBraking?a.uiRed:a.uiWhite;o.addBox(c,u,l,l,d),o.addIcon({icon:"brake_pedal",x:c,y:u,scale:l*.42,color:d,secondaryColor:a.uiRed}),r.setBrakeZone({id:"brake",cx:c,cy:u,width:l+6,height:l+6})}if(t.showBrakeTutorial){const h=Math.floor(t.timeSec*6)%2===0?a.uiAmber:a.uiRed;t.isTouchMode?(o.addText("JEB PO HEBLACH",{x:c-18*e,y:u+18*e,scale:3*e,color:h,align:"center"}),o.addIcon({icon:"arrow_down_right",x:c-11*e,y:u+10*e,scale:6.5*e,color:h})):o.addText("[SPACJA] JEB PO HEBLACH",{x:0,y:22,scale:3.6*e,color:h,align:"center"})}}renderGameOver(t,e,n){const i=this.strokes,r=t.theme,o=t.crashReason?ex[t.crashReason]:"EGZAMIN OBLANY";i.addText(o,{x:0,y:20,scale:4*e,color:r.uiRed,align:"center"}),i.addText(`KUKURINIARZE: ${t.score}
REKORD: ${t.bestScore}`,{x:0,y:2,scale:2.9*e,color:r.uiWhite,align:"center",lineSpacing:1.65});const a=50*e,l=10.5*e,c=-20,u=t.isTouchMode?"JEDŹ PONOWNIE":"JEDŹ PONOWNIE [ENTER]";i.addBox(0,c,a,l,r.uiGreen),i.addText(u,{x:0,y:c,scale:2.8*e,color:r.uiGreen,align:"center"}),n.registerButton("btn_restart",0,c,a+8,l+6)}}const Ni=[{id:"SWIFT-L",framing:{camY:2.05,camZ:5.75,targetY:.82}},{id:"NPC-HATCH",framing:{camY:2.05,camZ:5.8,targetY:.82},build:s=>({root:As(0,0,s).root})},{id:"NPC-SEDAN",framing:{camY:2.15,camZ:6.4,targetY:.82},build:s=>({root:As(1,1,s).root})},{id:"NPC-VAN",framing:{camY:2.55,camZ:7.4,targetY:1.05},build:s=>({root:As(2,3,s).root})},{id:"KUKU-BROCCOLI",framing:{camY:1.45,camZ:3.3,targetY:.92},rebuildOnTheme:!0,build:s=>{const t=or("broccoli",s);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-DUO",framing:{camY:1.5,camZ:3.6,targetY:.92},rebuildOnTheme:!0,build:s=>{const t=or("drunk_duo",s);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-COURIER",framing:{camY:1.45,camZ:3.4,targetY:.92},rebuildOnTheme:!0,build:s=>{const t=or("courier",s);return{root:t.root,dispose:()=>t.dispose()}}},{id:"TRAIN",framing:{camY:8.5,camZ:34,targetY:2.2},build:s=>({root:gh(s).root})},{id:"SHOP-ZABKA",framing:{camY:2.6,camZ:9.2,targetY:2},build:s=>{const t=Qc("zabka",1,s);return t.rotation.y=0,{root:t}}},{id:"SHOP-POCZTA",framing:{camY:2.6,camZ:9.2,targetY:2},build:s=>{const t=Qc("poczta",-1,s);return t.rotation.y=0,{root:t}}},{id:"SIGN-PRIORITY",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:s=>({root:Kr("priority",s)})},{id:"SIGN-END-PRIORITY",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:s=>({root:Kr("end_priority",s)})},{id:"SIGN-STOP",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:s=>({root:Kr("stop",s)})},{id:"SIGN-YIELD",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:s=>({root:Kr("yield",s)})},{id:"TRAFFIC-LIGHT",framing:{camY:3.6,camZ:12.5,targetY:3.1},build:s=>{const t=k_(s);t.setLight("green");const e=new oe;return t.root.position.set(-5.8,0,0),e.add(t.root),{root:e}}},{id:"RAILWAY",framing:{camY:5.5,camZ:20,targetY:1.8},build:s=>{const t=H_(s);return t.setLamps(!0,!1),t.setGateAngle(.18),{root:t.root}}}];class ix{root=new oe;shared;cache=new Map;index=0;active=!1;hasCycled=!1;constructor(t){this.shared=t,this.root.visible=!1}setActive(t){this.active=t,t?this.syncVisibility():(this.root.visible=!1,this.hideAllCached())}cycle(t){const e=Ni.length;this.index=(this.index+t+e)%e,this.hasCycled=!0,this.syncVisibility()}onThemeChanged(){for(let t=0;t<Ni.length;t++){if(!Ni[t]?.rebuildOnTheme)continue;const n=this.cache.get(t);n&&(this.root.remove(n.root),n.dispose?.(),this.cache.delete(t))}this.active&&this.syncVisibility()}isShowingSwift(){return this.index===0}getFraming(){return Ni[this.index].framing}getLabel(){if(!this.active||!this.hasCycled)return null;const t=Ni[this.index],e=String(this.index+1).padStart(2,"0"),n=String(Ni.length).padStart(2,"0");return`ID: ${t.id} [${e}/${n}]`}setSpin(t,e){!this.active||this.index===0||(this.root.rotation.y=t,this.root.position.y=e)}hideAllCached(){for(const t of this.cache.values())t.root.visible=!1}syncVisibility(){if(this.hideAllCached(),!this.active||this.index===0){this.root.visible=!1;return}let t=this.cache.get(this.index);if(!t){const e=Ni[this.index];e?.build&&(t=e.build(this.shared),this.cache.set(this.index,t),this.root.add(t.root))}t&&(t.root.visible=!0,this.root.visible=!0)}}const Th="szkola_jazdy_best_score_v1";function sx(){try{const s=localStorage.getItem(Th),t=s?Number.parseInt(s,10):0;return Number.isFinite(t)&&t>0?t:0}catch{return 0}}function rx(s){try{localStorage.setItem(Th,String(s))}catch{}}function ox(){const s=document.getElementById("app");if(!s)return;const t=new Hg(s),e=new Gg(t.renderer.domElement),n=new qg,i=jg(),r=new I_,o=new i1(i),a=new p_(i,ii.MAX_BLOOD_PARTICLES),l=new __(i),c=v_(i),u=new b_,d=new s1(i,n,l),h=new tx(i,a,l),p=new ix(i),m=new nx;t.scene.add(o.root,d.root,h.root,c.root,p.root,l.root,a.points),t.uiScene.add(m.strokes.mesh),t.setResizeCallback((nt,at,mt)=>{e.setUiBounds(nt,at),m.setBounds(nt,at,mt),t.renderer.getDrawingBufferSize(i.u_resolution.value)}),e.setGestureUnlockCallback(()=>{n.unlock()});let f="DISCLAIMER",_=null,g=0,S=sx(),x=0,M=0,b=Ht.START_LANE_X,y=0,T=0,w=0,E=0,v=!1,P=0,O=0;function L(nt){const at=Cg(nt);o.applyTheme(at),y_(i,at),p.onThemeChanged()}const B=new Z,I={phase:f,speedKmh:0,score:0,bestScore:S,scorePopTimer:0,isTouchMode:!1,isBraking:!1,isMuted:!1,showBrakeTutorial:!1,crashReason:null,timeSec:0,kickEnergy:0,showcaseLabel:null,theme:Ai()};function D(){f="MENU",_=null,u.reset(0),b=0,y=0,E=.55,v=!1,o.root.visible=!1,r.reset(),o.reset(r.pieces,0),d.reset(r.pieces,o),h.reset(r.pieces,0),a.clear(),l.clear(),p.setActive(!0),c.root.visible=p.isShowingSwift(),c.root.position.set(0,0,0),c.bodyGroup.position.set(0,0,0),c.bodyGroup.rotation.set(0,0,0),c.frontWheelPivots[0].rotation.y=0,c.frontWheelPivots[1].rotation.y=0,n.unlock(),n.setMusicActive(!0)}function F(nt=!1){_=null,g=0,x=0,O=0,M=0,u.reset(Ht.START_LANE_X),b=Ht.START_LANE_X,y=0,T=0,v=!1,o.root.visible=!0,r.reset(),o.reset(r.pieces,0),d.reset(r.pieces,o),h.reset(r.pieces,0),a.clear(),l.clear(),p.setActive(!1),c.root.visible=!0,c.root.rotation.set(0,0,0),c.root.position.set(u.state.x,0,0),c.bodyGroup.position.set(0,0,0),c.bodyGroup.rotation.set(0,0,0),c.frontWheelPivots[0].rotation.y=0,c.frontWheelPivots[1].rotation.y=0,n.unlock(),n.setMusicActive(!0),nt?(f="DRIVING",n.playIgnitionStart(),h.spawnOpeningKukuriniarz()):f="PRE_SEATBELT"}function U(nt){f!=="GAME_OVER"&&(f="GAME_OVER",_=nt,T=.85,v=!1,u.stopImmediately(),g>S&&(S=g,rx(S)),n.playCrash(nt==="TRAIN"))}o.root.visible=!1,c.root.visible=!1;let X=performance.now();function $(nt){requestAnimationFrame($);const at=Math.min(Math.max((nt-X)/1e3,.001),ii.MAX_DT);X=nt,P+=at;const mt=e.update();(e.consumeKey("KeyM")||e.consumeButton("btn_mute"))&&n.setMuted(!n.isMuted()),e.consumeKey("KeyC")&&(w=(w+1)%3),e.consumeKey("KeyP")&&t.setPostProcessing(!t.isPostProcessingEnabled()),f==="DISCLAIMER"?(e.consumeButton("btn_ok")||e.consumeKey("Enter")||e.consumeKey("Space"))&&D():f==="MENU"?((e.consumeKey("ArrowLeft")||e.consumeKey("KeyA"))&&(p.cycle(-1),c.root.visible=p.isShowingSwift()),(e.consumeKey("ArrowRight")||e.consumeKey("KeyD"))&&(p.cycle(1),c.root.visible=p.isShowingSwift()),E+=at*.55,c.root.rotation.y=E,(e.consumeButton("btn_start")||e.consumeKey("Enter")||e.consumeKey("Space"))&&F(!1)):f==="PRE_SEATBELT"?(e.consumeKey("KeyB")||e.consumeButton("btn_seatbelt"))&&(n.playSeatbeltClick(),f="PRE_IGNITION"):f==="PRE_IGNITION"?(e.consumeKey("Enter")||e.consumeButton("btn_ignition"))&&(n.playIgnitionStart(),f="DRIVING",h.spawnOpeningKukuriniarz()):f==="GAME_OVER"&&(e.consumeButton("btn_restart")||e.consumeKey("Enter")||e.consumeKey("Space"))&&F(!0);const H=u.state,rt=H.vx*3.6,ht=f==="DRIVING";n.update(at,rt,H.gear,H.isShifting,mt.braking&&f==="DRIVING",ht,f==="DRIVING"?H.tireSlip:0);const ut=n.getBeatState(),vt=ut.kickEnergy;if(Qg(i,vt),f==="DRIVING"){mt.braking&&d.markBrakeTutorialDone(),u.step(at,mt.steer,mt.braking),M+=H.travelDelta;const{spawned:ct,removedIds:Mt}=r.update(M,g);o.syncAndUpdate(M,ct,Mt),r.checkCurbCollision(M,H.x,H.cosYaw,H.sinYaw,kt.PLAYER_HALF_WIDTH-.04,kt.PLAYER_HALF_LENGTH-.16)&&U("SIDEWALK");const N=H.worldForwardSpeed,Dt=d.update(at,M,ct,Mt,o,H.x,H.cosYaw,H.sinYaw,N,ut);v=Dt.showBrakeTutorial;for(let Ut=0;Ut<Dt.crosswalkSpawnZs.length;Ut++){const j=Dt.crosswalkSpawnZs[Ut];j!==void 0&&h.spawnCrosswalkRiders(j,M,r)}Dt.crashReason!==null&&U(Dt.crashReason);const Lt=h.update(at,M,ct,Mt,r,H.x,H.cosYaw,H.sinYaw,H.worldVx,N,d,f==="DRIVING");if(Lt.pointsEarned>0){g+=Lt.pointsEarned,x=.25,T=Math.max(T,.38),n.playKukuriniarzHit();const Ut=Math.floor(g/wg);Ut>O&&(O=Ut,L(Rg()+1))}else Lt.npcHitKukuriniarz?n.playKukuriniarzHit():Lt.bumpIntensity>0&&(Lt.playerBumpedKukuriniarz&&(T=Math.max(T,.14)),n.playKukuriniarzBump(Lt.bumpIntensity));Lt.playerCrashedCar&&U("CAR")}const Ft=f==="DRIVING"?H.worldForwardSpeed:0;if(a.update(at,Ft),l.update(at,Ft),x>0&&(x=Math.max(0,x-at)),T>0&&(T=Math.max(0,T-at*1.9)),f==="MENU")c.bodyGroup.position.y=vt*.06,c.setBraking(!1),p.setSpin(E,vt*.04);else if(f!=="DISCLAIMER"){c.root.position.set(H.x,0,0),c.root.rotation.y=-H.yaw,c.bodyGroup.position.y=vt*.055,c.bodyGroup.rotation.z=H.bodyRoll,c.bodyGroup.rotation.x=H.bodyPitch,c.setBraking(mt.braking&&f==="DRIVING"),c.frontWheelPivots[0].rotation.y=-H.visualSteerAngle,c.frontWheelPivots[1].rotation.y=-H.visualSteerAngle;for(let ct=0;ct<c.wheels.length;ct++){const Mt=c.wheels[ct];Mt&&(Mt.rotation.x=-H.wheelSpin)}}const Rt=(Math.random()-.5)*T,Ot=(Math.random()-.5)*T;if(f==="MENU"){const ct=p.getFraming();t.camera.position.set(0,ct.camY,ct.camZ),B.set(0,ct.targetY,0),t.camera.lookAt(B)}else if(f!=="DISCLAIMER"){const ct=1-Math.exp(-at*8),Mt=1-Math.exp(-at*5.8);b+=(H.x-b)*ct,y+=(H.yaw*.52-y)*Mt;const N=Math.sin(y),Dt=Math.cos(y),Lt=Math.min(1,H.vx/kt.MAX_SPEED_MS);if(w===0){const Ut=6.2+Lt*.72;t.camera.position.set(b*.88-N*4.5+Rt,2.76-Lt*.14+Ot,Ut*Dt),B.set(b*.92+N*15,1.05,-16*Dt)}else w===1?(t.camera.position.set(H.x+H.sinYaw*1.55+Rt*.4,1.12+Ot*.4,-H.cosYaw*1.55),B.set(H.x+H.sinYaw*26,.95,-H.cosYaw*26)):(t.camera.position.set(b+4.9-N*3+Rt,2.4+Ot,4.1*Dt),B.set(b*.84+N*10,.95,-10*Dt));t.camera.lookAt(B)}I.phase=f,I.speedKmh=H.vx*3.6,I.score=g,I.bestScore=S,I.scorePopTimer=x,I.isTouchMode=mt.isTouchMode,I.isBraking=mt.braking&&f==="DRIVING",I.isMuted=n.isMuted(),I.showBrakeTutorial=v,I.crashReason=_,I.timeSec=P,I.kickEnergy=vt,I.showcaseLabel=f==="MENU"?p.getLabel():null,I.theme=Ai(),m.update(I,e),t.render(),e.endFrame()}requestAnimationFrame($)}ox();
