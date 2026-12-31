(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bc="174",y0=0,hh=1,b0=2,Zd=1,R0=2,vi=3,$n=0,mn=1,Pn=2,bi=0,Ss=1,Ta=2,uh=3,dh=4,Uc=5,ds=100,w0=101,C0=102,P0=103,po=104,I0=200,Ti=201,L0=202,D0=203,kl=204,Hl=205,N0=206,O0=207,F0=208,B0=209,U0=210,k0=211,H0=212,G0=213,W0=214,Gl=0,Wl=1,zl=2,gr=3,Vl=4,Xl=5,Yl=6,Kl=7,qd=0,z0=1,V0=2,Ri=0,Jd=1,$d=2,jd=3,Qd=4,tf=5,ef=6,nf=7,sf=300,_r=301,Sr=302,Zl=303,ql=304,Ba=306,Jl=1e3,ms=1001,$l=1002,In=1003,X0=1004,vo=1005,ai=1006,Xa=1007,gs=1008,Ii=1009,rf=1010,of=1011,mo=1012,kc=1013,xs=1014,li=1015,wi=1016,Hc=1017,Gc=1018,Mr=1020,af=35902,lf=1021,cf=1022,Zn=1023,hf=1024,uf=1025,cr=1026,xr=1027,Wc=1028,zc=1029,df=1030,Vc=1031,Xc=1033,fa=33776,pa=33777,ma=33778,ga=33779,jl=35840,Ql=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,_c=37820,Sc=37821,_a=36492,Mc=36494,xc=36495,ff=36283,vc=36284,Ec=36285,Tc=36286,Y0=3200,K0=3201,Z0=0,q0=1,Ki="",Cn="srgb",vr="srgb-linear",Aa="linear",Me="srgb",Cs=7680,fh=519,J0=512,$0=513,j0=514,pf=515,Q0=516,tp=517,ep=518,np=519,ph=35044,Zi=35048,$i="300 es",Ai=2e3,ya=2001;class Ar{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mh=1234567;const ro=Math.PI/180,go=180/Math.PI;function yr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Yc(i,t){return(i%t+t)%t}function ip(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sp(i,t,e){return i!==t?(e-i)/(t-i):0}function oo(i,t,e){return(1-e)*i+e*t}function rp(i,t,e,n){return oo(i,t,1-Math.exp(-e*n))}function op(i,t=1){return t-Math.abs(Yc(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hp(i,t){return i+Math.random()*(t-i)}function up(i){return i*(.5-Math.random())}function dp(i){i!==void 0&&(mh=i);let t=mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fp(i){return i*ro}function pp(i){return i*go}function mp(i){return(i&i-1)===0&&i!==0}function gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _p(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ac={DEG2RAD:ro,RAD2DEG:go,generateUUID:yr,clamp:ce,euclideanModulo:Yc,mapLinear:ip,inverseLerp:sp,lerp:oo,damp:rp,pingpong:op,smoothstep:ap,smootherstep:lp,randInt:cp,randFloat:hp,randFloatSpread:up,seededRandom:dp,degToRad:fp,radToDeg:pp,isPowerOfTwo:mp,ceilPowerOfTwo:gp,floorPowerOfTwo:_p,setQuaternionFromProperEuler:Sp,normalize:un,denormalize:nr};class oe{constructor(t=0,e=0){oe.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],_=s[0],g=s[3],f=s[6],M=s[1],S=s[4],x=s[7],E=s[2],v=s[5],y=s[8];return r[0]=o*_+a*M+l*E,r[3]=o*g+a*S+l*v,r[6]=o*f+a*x+l*y,r[1]=c*_+h*M+d*E,r[4]=c*g+h*S+d*v,r[7]=c*f+h*x+d*y,r[2]=u*_+p*M+m*E,r[5]=u*g+p*S+m*v,r[8]=u*f+p*x+m*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ya=new ee;function mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){const i=ba("canvas");return i.style.display="block",i}const gh={};function cs(i){i in gh||(gh[i]=!0,console.warn(i))}function xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function vp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ep(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const _h=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tp(){const i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Aa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:Aa,toXYZ:_h,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:_h,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}const me=Tp();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class Ap{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=ba("canvas")),Ps.width=t.width,Ps.height=t.height;const n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ps}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ba("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yp=0;class Kc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ap.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bp=0;class gn extends Ar{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=ms,s=ms,r=ai,o=gs,a=Zn,l=Ii,c=gn.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=yr(),this.name="",this.source=new Kc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jl:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jl:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=sf;gn.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,n=0,s=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(p+1)/2,E=(f+1)/2,v=(h+u)/4,y=(d+_)/4,w=(m+g)/4;return S>x&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=y/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rp extends Ar{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends Rp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gf extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==u||c!==p||h!==m){let g=1-a;const f=l*u+c*p+h*m+d*_,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const E=Math.sqrt(S),v=Math.atan2(E,f*M);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E}const x=a*M;if(l=l*g+u*x,c=c*g+p*x,h=h*g+m*x,d=d*g+_*x,g===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*p-c*u,t[e+1]=l*m+h*u+c*d-a*p,t[e+2]=c*m+h*p+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(t=0,e=0,n=0){tt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Za=new tt,Mh=new Ts;class Di{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),To.subVectors(this.max,Fr),Is.subVectors(t.a,Fr),Ls.subVectors(t.b,Fr),Ds.subVectors(t.c,Fr),ki.subVectors(Ls,Is),Hi.subVectors(Ds,Ls),ts.subVectors(Is,Ds);let e=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-ts.z,ts.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,ts.z,0,-ts.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-ts.y,ts.x,0];return!qa(e,Is,Ls,Ds,To)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Is,Ls,Ds,To))?!1:(Ao.crossVectors(ki,Hi),e=[Ao.x,Ao.y,Ao.z],qa(e,Is,Ls,Ds,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const pi=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Gn=new tt,Eo=new Di,Is=new tt,Ls=new tt,Ds=new tt,ki=new tt,Hi=new tt,ts=new tt,Fr=new tt,To=new tt,Ao=new tt,es=new tt;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);const a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Cp=new Di,Br=new tt,Ja=new tt;class Ni{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);const e=Br.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Ja)),this.expandByPoint(Br.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new tt,$a=new tt,yo=new tt,Gi=new tt,ja=new tt,bo=new tt,Qa=new tt;class _f{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub($a);const r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=Gi.dot(this.direction),l=-Gi.dot(yo),c=Gi.lengthSq(),h=Math.abs(1-o*o);let d,u,p,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($a).addScaledVector(yo,u),p}intersectSphere(t,e){mi.subVectors(t.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){ja.subVectors(e,t),bo.subVectors(n,t),Qa.crossVectors(ja,bo);let o=this.direction.dot(Qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);const l=a*this.direction.dot(bo.crossVectors(Gi,bo));if(l<0)return null;const c=a*this.direction.dot(ja.cross(Gi));if(c<0||l+c>o)return null;const h=-a*Gi.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,m,_,g){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,m,_,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,p=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,m=c*h,_=c*d;e[0]=u+_*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,m=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,p=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+m,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pp,t,Ip)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Wi.crossVectors(n,bn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Wi.crossVectors(n,bn)),Wi.normalize(),Ro.crossVectors(bn,Wi),s[0]=Wi.x,s[4]=Ro.x,s[8]=bn.x,s[1]=Wi.y,s[5]=Ro.y,s[9]=bn.y,s[2]=Wi.z,s[6]=Ro.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],_=n[6],g=n[10],f=n[14],M=n[3],S=n[7],x=n[11],E=n[15],v=s[0],y=s[4],w=s[8],A=s[12],T=s[1],R=s[5],O=s[9],B=s[13],N=s[2],P=s[6],D=s[10],F=s[14],L=s[3],k=s[7],z=s[11],$=s[15];return r[0]=o*v+a*T+l*N+c*L,r[4]=o*y+a*R+l*P+c*k,r[8]=o*w+a*O+l*D+c*z,r[12]=o*A+a*B+l*F+c*$,r[1]=h*v+d*T+u*N+p*L,r[5]=h*y+d*R+u*P+p*k,r[9]=h*w+d*O+u*D+p*z,r[13]=h*A+d*B+u*F+p*$,r[2]=m*v+_*T+g*N+f*L,r[6]=m*y+_*R+g*P+f*k,r[10]=m*w+_*O+g*D+f*z,r[14]=m*A+_*B+g*F+f*$,r[3]=M*v+S*T+x*N+E*L,r[7]=M*y+S*R+x*P+E*k,r[11]=M*w+S*O+x*D+E*z,r[15]=M*A+S*B+x*F+E*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],m=t[3],_=t[7],g=t[11],f=t[15];return m*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*p-n*l*p)+_*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+g*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],m=t[12],_=t[13],g=t[14],f=t[15],M=d*g*c-_*u*c+_*l*p-a*g*p-d*l*f+a*u*f,S=m*u*c-h*g*c-m*l*p+o*g*p+h*l*f-o*u*f,x=h*_*c-m*d*c+m*a*p-o*_*p-h*a*f+o*d*f,E=m*d*l-h*_*l-m*a*u+o*_*u+h*a*g-o*d*g,v=e*M+n*S+s*x+r*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/v;return t[0]=M*y,t[1]=(_*u*r-d*g*r-_*s*p+n*g*p+d*s*f-n*u*f)*y,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*f+n*l*f)*y,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*p-n*l*p)*y,t[4]=S*y,t[5]=(h*g*r-m*u*r+m*s*p-e*g*p-h*s*f+e*u*f)*y,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*f-e*l*f)*y,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*y,t[8]=x*y,t[9]=(m*d*r-h*_*r-m*n*p+e*_*p+h*n*f-e*d*f)*y,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*f+e*a*f)*y,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*y,t[12]=E*y,t[13]=(h*_*s-m*d*s+m*n*u-e*_*u-h*n*g+e*d*g)*y,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*y,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,m=r*d,_=o*h,g=o*d,f=a*d,M=l*c,S=l*h,x=l*d,E=n.x,v=n.y,y=n.z;return s[0]=(1-(_+f))*E,s[1]=(p+x)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(p-x)*v,s[5]=(1-(u+f))*v,s[6]=(g+M)*v,s[7]=0,s[8]=(m+S)*y,s[9]=(g-M)*y,s[10]=(1-(u+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ns.set(s[0],s[1],s[2]).length();const o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);const c=1/r,h=1/o,d=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let p,m;if(a===Ai)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ya)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,p=(n+s)*h;let m,_;if(a===Ai)m=(o+r)*d,_=-2*d;else if(a===ya)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ns=new tt,Wn=new fe,Pp=new tt(0,0,0),Ip=new tt(1,1,1),Wi=new tt,Ro=new tt,bn=new tt,xh=new fe,vh=new Ts;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Sf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lp=0;const Eh=new tt,Os=new Ts,gi=new fe,wo=new tt,Ur=new tt,Dp=new tt,Np=new Ts,Th=new tt(1,0,0),Ah=new tt(0,1,0),yh=new tt(0,0,1),bh={type:"added"},Op={type:"removed"},Fs={type:"childadded",child:null},tl={type:"childremoved",child:null};class Tn extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const t=new tt,e=new hi,n=new Ts,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ee}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Ur,wo,this.up):gi.lookAt(wo,Ur,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(gi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Tn.DEFAULT_UP=new tt(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new tt,_i=new tt,el=new tt,Si=new tt,Bs=new tt,Us=new tt,Rh=new tt,nl=new tt,il=new tt,sl=new tt,rl=new Oe,ol=new Oe,al=new Oe;class Kn{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),_i.subVectors(n,e),el.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(_i),l=zn.dot(el),c=_i.dot(_i),h=_i.dot(el),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),_i.subVectors(t,e),zn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),zn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Bs.subVectors(s,n),Us.subVectors(r,n),nl.subVectors(t,n);const l=Bs.dot(nl),c=Us.dot(nl);if(l<=0&&c<=0)return e.copy(n);il.subVectors(t,s);const h=Bs.dot(il),d=Us.dot(il);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bs,o);sl.subVectors(t,r);const p=Bs.dot(sl),m=Us.dot(sl);if(m>=0&&p<=m)return e.copy(r);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Us,a);const g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Rh.subVectors(r,s),a=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(Rh,a);const f=1/(g+_+u);return o=_*f,a=u*f,e.copy(n).addScaledVector(Bs,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Yc(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ll(o,r,t+1/3),this.g=ll(o,r,t),this.b=ll(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){const n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return me.fromWorkingColorSpace(on.copy(this),t),Math.round(ce(on.r*255,0,255))*65536+Math.round(ce(on.g*255,0,255))*256+Math.round(ce(on.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Cn){me.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Co);const n=oo(zi.h,Co.h,e),s=oo(zi.s,Co.s,e),r=oo(zi.l,Co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Kt;Kt.NAMES=Mf;let Fp=0;class Mo extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=Ss,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Hl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kl&&(n.blendSrc=this.blendSrc),this.blendDst!==Hl&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ua extends Mo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new tt,Po=new oe;let Bp=0;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ph&&(t.usage=this.usage),t}}class xf extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vf extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class tn extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Up=0;const On=new fe,cl=new Tn,ks=new tt,Rn=new Di,kr=new Di,Ke=new tt;class cn extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?vf:xf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Rn.min,kr.min),Rn.expandByPoint(Ke),Ke.addVectors(Rn.max,kr.max),Rn.expandByPoint(Ke)):(Rn.expandByPoint(kr.min),Rn.expandByPoint(kr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),Ke.add(ks)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new tt,l[w]=new tt;const c=new tt,h=new tt,d=new tt,u=new oe,p=new oe,m=new oe,_=new tt,g=new tt;function f(w,A,T){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,T),u.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,T),h.sub(c),d.sub(c),p.sub(u),m.sub(u);const R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),a[w].add(_),a[A].add(_),a[T].add(_),l[w].add(g),l[A].add(g),l[T].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,A=M.length;w<A;++w){const T=M[w],R=T.start,O=T.count;for(let B=R,N=R+O;B<N;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new tt,x=new tt,E=new tt,v=new tt;function y(w){E.fromBufferAttribute(s,w),v.copy(E);const A=a[w];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),x.crossVectors(v,A);const R=x.dot(l[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,R)}for(let w=0,A=M.length;w<A;++w){const T=M[w],R=T.start,O=T.count;for(let B=R,N=R+O;B<N;B+=3)y(t.getX(B+0)),y(t.getX(B+1)),y(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new tt,r=new tt,o=new tt,a=new tt,l=new tt,c=new tt,h=new tt,d=new tt;if(t)for(let u=0,p=t.count;u<p;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)u[m++]=c[p++]}return new ze(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new cn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wh=new fe,ns=new _f,Io=new Ni,Ch=new tt,Lo=new tt,Do=new tt,No=new tt,hl=new tt,Oo=new tt,Ph=new tt,Fo=new tt;class _t extends Tn{constructor(t=new cn,e=new Ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(hl.fromBufferAttribute(d,t),o?Oo.addScaledVector(hl,h):Oo.addScaledVector(hl.sub(e),h))}e.add(Oo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Io.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Io,Ch)===null||ns.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(wh.copy(r).invert(),ns.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],f=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,E=S;x<E;x+=3){const v=a.getX(x),y=a.getX(x+1),w=a.getX(x+2);s=Bo(this,f,t,n,c,h,d,v,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const M=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=Bo(this,o,t,n,c,h,d,M,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],f=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,E=S;x<E;x+=3){const v=x,y=x+1,w=x+2;s=Bo(this,f,t,n,c,h,d,v,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const M=g,S=g+1,x=g+2;s=Bo(this,o,t,n,c,h,d,M,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function kp(i,t,e,n,s,r,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===$n,a),l===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:i}}function Bo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Lo),i.getVertexPosition(l,Do),i.getVertexPosition(c,No);const h=kp(i,t,e,n,Lo,Do,No,Ph);if(h){const d=new tt;Kn.getBarycoord(Ph,Lo,Do,No,d),s&&(h.uv=Kn.getInterpolatedAttribute(s,a,l,c,d,new oe)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,a,l,c,d,new oe)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,l,c,d,new tt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new tt,materialIndex:0};Kn.getNormal(Lo,Do,No,u.normal),h.face=u,h.barycoord=d}return h}class xo extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(d,2));function m(_,g,f,M,S,x,E,v,y,w,A){const T=x/y,R=E/w,O=x/2,B=E/2,N=v/2,P=y+1,D=w+1;let F=0,L=0;const k=new tt;for(let z=0;z<D;z++){const $=z*R-B;for(let lt=0;lt<P;lt++){const dt=lt*T-O;k[_]=dt*M,k[g]=$*S,k[f]=N,c.push(k.x,k.y,k.z),k[_]=0,k[g]=0,k[f]=v>0?1:-1,h.push(k.x,k.y,k.z),d.push(lt/y),d.push(1-z/w),F+=1}}for(let z=0;z<w;z++)for(let $=0;$<y;$++){const lt=u+$+P*z,dt=u+$+P*(z+1),W=u+($+1)+P*(z+1),at=u+($+1)+P*z;l.push(lt,dt,at),l.push(dt,W,at),L+=6}a.addGroup(p,L,A),p+=L,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Er(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){const t={};for(let e=0;e<i.length;e++){const n=Er(i[e]);for(const s in n)t[s]=n[s]}return t}function Hp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ef(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const _o={clone:Er,merge:dn};var Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Mo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=Hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Tf extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new tt,Ih=new oe,Lh=new oe;class kn extends Tf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Lh),e.subVectors(Lh,Ih)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hs=-90,Gs=1;class zp extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(Hs,Gs,t,e);s.layers=this.layers,this.add(s);const r=new kn(Hs,Gs,t,e);r.layers=this.layers,this.add(r);const o=new kn(Hs,Gs,t,e);o.layers=this.layers,this.add(o);const a=new kn(Hs,Gs,t,e);a.layers=this.layers,this.add(a);const l=new kn(Hs,Gs,t,e);l.layers=this.layers,this.add(l);const c=new kn(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Af extends gn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_r,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vp extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Af(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xo(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:bi});r.uniforms.tEquirect.value=e;const o=new _t(s,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=ai),new zp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class de extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xp={type:"move"};class ul{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Dh extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yp extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=In,h=In,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pn extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ws=new fe,Nh=new fe,Uo=[],Oh=new Di,Kp=new fe,Hr=new _t,Gr=new Ni;class yc extends _t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Oh.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Gr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Nh.multiplyMatrices(n,Ws),Hr.matrixWorld=Nh,Hr.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){const l=Uo[o];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yp(new Float32Array(s*this.count),s,this.count,Wc,li));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dl=new tt,Zp=new tt,qp=new ee;class hs{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=dl.subVectors(n,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qp.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new Ni,ko=new tt;class yf{constructor(t=new hs,e=new hs,n=new hs,s=new hs,r=new hs,o=new hs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],m=s[9],_=s[10],g=s[11],f=s[12],M=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,g-p,x-f).normalize(),n[1].setComponents(l+r,u+c,g+p,x+f).normalize(),n[2].setComponents(l+o,u+h,g+m,x+M).normalize(),n[3].setComponents(l-o,u-h,g-m,x-M).normalize(),n[4].setComponents(l-a,u-d,g-_,x-S).normalize(),e===Ai)n[5].setComponents(l+a,u+d,g+_,x+S).normalize();else if(e===ya)n[5].setComponents(a,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jp extends Mo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fh=new fe,bc=new _f,Ho=new Ni,Go=new tt;class $p extends Tn{constructor(t=new cn,e=new Jp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Fh.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Fh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,_=p;m<_;m++){const g=c.getX(m);Go.fromBufferAttribute(d,g),Bh(Go,g,l,s,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,_=p;m<_;m++)Go.fromBufferAttribute(d,m),Bh(Go,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bh(i,t,e,n,s,r,o){const a=bc.distanceSqToPoint(i);if(a<e){const l=new tt;bc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class bf extends gn{constructor(t,e,n,s,r,o,a,l,c,h=cr){if(h!==cr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cr&&(n=xs),n===void 0&&h===xr&&(n=Mr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class br extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){const M=f*u-o;for(let S=0;S<c;S++){const x=S*d-r;m.push(x,-M,0),_.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){const S=M+c*f,x=M+c*(f+1),E=M+1+c*(f+1),v=M+1+c*f;p.push(S,x,v),p.push(x,E,v)}this.setIndex(p),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.width,t.height,t.widthSegments,t.heightSegments)}}class jp extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qp extends Mo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tm extends Mo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zc extends Tf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ka extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class em extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class nm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Uh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Uh(){return performance.now()}function kh(i,t,e,n){const s=im(n);switch(e){case lf:return i*t;case hf:return i*t;case uf:return i*t*2;case Wc:return i*t/s.components*s.byteLength;case zc:return i*t/s.components*s.byteLength;case df:return i*t*2/s.components*s.byteLength;case Vc:return i*t*2/s.components*s.byteLength;case cf:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Xc:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:case ec:return Math.max(i,16)*Math.max(t,8)/4;case jl:case tc:return Math.max(i,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case Mc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ff:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(i){switch(i){case Ii:case rf:return{byteLength:1,components:1};case mo:case of:case wi:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case xs:case kc:case li:return{byteLength:4,components:1};case af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sm(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<d.length;p++){const m=d[u],_=d[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){const _=d[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,f_=`#define DISTANCE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,v_=`#define LAMBERT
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
}`,E_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,y_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,C_=`#define STANDARD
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
}`,P_=`#define TOON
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
}`,I_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,F_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:rm,alphahash_pars_fragment:om,alphamap_fragment:am,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:dm,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:_m,iridescence_fragment:Sm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:ym,color_pars_vertex:bm,color_vertex:Rm,common:wm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Nm,colorspace_fragment:Om,colorspace_pars_fragment:Fm,envmap_fragment:Bm,envmap_common_pars_fragment:Um,envmap_pars_fragment:km,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:$m,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:zm,fog_fragment:Vm,fog_pars_fragment:Xm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Km,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:qm,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:dg,map_particle_fragment:fg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:_g,morphcolor_vertex:Sg,morphnormal_vertex:Mg,morphtarget_pars_vertex:xg,morphtarget_vertex:vg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:yg,normal_vertex:bg,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Lg,packing:Dg,premultiplied_alpha_fragment:Ng,project_vertex:Og,dithering_fragment:Fg,dithering_pars_fragment:Bg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Wg,shadowmask_pars_fragment:zg,skinbase_vertex:Vg,skinning_pars_vertex:Xg,skinning_vertex:Yg,skinnormal_vertex:Kg,specularmap_fragment:Zg,specularmap_pars_fragment:qg,tonemapping_fragment:Jg,tonemapping_pars_fragment:$g,transmission_fragment:jg,transmission_pars_fragment:Qg,uv_pars_fragment:t_,uv_pars_vertex:e_,uv_vertex:n_,worldpos_vertex:i_,background_vert:s_,background_frag:r_,backgroundCube_vert:o_,backgroundCube_frag:a_,cube_vert:l_,cube_frag:c_,depth_vert:h_,depth_frag:u_,distanceRGBA_vert:d_,distanceRGBA_frag:f_,equirect_vert:p_,equirect_frag:m_,linedashed_vert:g_,linedashed_frag:__,meshbasic_vert:S_,meshbasic_frag:M_,meshlambert_vert:x_,meshlambert_frag:v_,meshmatcap_vert:E_,meshmatcap_frag:T_,meshnormal_vert:A_,meshnormal_frag:y_,meshphong_vert:b_,meshphong_frag:R_,meshphysical_vert:w_,meshphysical_frag:C_,meshtoon_vert:P_,meshtoon_frag:I_,points_vert:L_,points_frag:D_,shadow_vert:N_,shadow_frag:O_,sprite_vert:F_,sprite_frag:B_},Ct={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ri={basic:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Kt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:dn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:dn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Kt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:dn([Ct.points,Ct.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:dn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:dn([Ct.common,Ct.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:dn([Ct.sprite,Ct.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:dn([Ct.common,Ct.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:dn([Ct.lights,Ct.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Wo={r:0,b:0,g:0},ss=new hi,U_=new fe;function k_(i,t,e,n,s,r,o){const a=new Kt(0);let l=r===!0?0:1,c,h,d=null,u=0,p=null;function m(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const E=m(S);E===null?f(a,l):E&&E.isColor&&(f(E,1),x=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,x){const E=m(x);E&&(E.isCubeTexture||E.mapping===Ba)?(h===void 0&&(h=new _t(new xo(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Er(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(x.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(ss)),h.material.toneMapped=me.getTransfer(E.colorSpace)!==Me,(d!==E||u!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new _t(new br(2,2),new Fe({name:"BackgroundMaterial",uniforms:Er(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=me.getTransfer(E.colorSpace)!==Me,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,x){S.getRGB(Wo,Ef(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:_,addToRenderList:g,dispose:M}}function H_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(T,R,O,B,N){let P=!1;const D=d(B,O,R);r!==D&&(r=D,c(r.object)),P=p(T,B,O,N),P&&m(T,B,O,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,x(T,R,O,B),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function d(T,R,O){const B=O.wireframe===!0;let N=n[T.id];N===void 0&&(N={},n[T.id]=N);let P=N[R.id];P===void 0&&(P={},N[R.id]=P);let D=P[B];return D===void 0&&(D=u(l()),P[B]=D),D}function u(T){const R=[],O=[],B=[];for(let N=0;N<e;N++)R[N]=0,O[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:B,object:T,attributes:{},index:null}}function p(T,R,O,B){const N=r.attributes,P=R.attributes;let D=0;const F=O.getAttributes();for(const L in F)if(F[L].location>=0){const z=N[L];let $=P[L];if($===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),z===void 0||z.attribute!==$||$&&z.data!==$.data)return!0;D++}return r.attributesNum!==D||r.index!==B}function m(T,R,O,B){const N={},P=R.attributes;let D=0;const F=O.getAttributes();for(const L in F)if(F[L].location>=0){let z=P[L];z===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const $={};$.attribute=z,z&&z.data&&($.data=z.data),N[L]=$,D++}r.attributes=N,r.attributesNum=D,r.index=B}function _(){const T=r.newAttributes;for(let R=0,O=T.length;R<O;R++)T[R]=0}function g(T){f(T,0)}function f(T,R){const O=r.newAttributes,B=r.enabledAttributes,N=r.attributeDivisors;O[T]=1,B[T]===0&&(i.enableVertexAttribArray(T),B[T]=1),N[T]!==R&&(i.vertexAttribDivisor(T,R),N[T]=R)}function M(){const T=r.newAttributes,R=r.enabledAttributes;for(let O=0,B=R.length;O<B;O++)R[O]!==T[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function S(T,R,O,B,N,P,D){D===!0?i.vertexAttribIPointer(T,R,O,N,P):i.vertexAttribPointer(T,R,O,B,N,P)}function x(T,R,O,B){_();const N=B.attributes,P=O.getAttributes(),D=R.defaultAttributeValues;for(const F in P){const L=P[F];if(L.location>=0){let k=N[F];if(k===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){const z=k.normalized,$=k.itemSize,lt=t.get(k);if(lt===void 0)continue;const dt=lt.buffer,W=lt.type,at=lt.bytesPerElement,ut=W===i.INT||W===i.UNSIGNED_INT||k.gpuType===kc;if(k.isInterleavedBufferAttribute){const it=k.data,vt=it.stride,Bt=k.offset;if(it.isInstancedInterleavedBuffer){for(let Tt=0;Tt<L.locationSize;Tt++)f(L.location+Tt,it.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Tt=0;Tt<L.locationSize;Tt++)g(L.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Tt=0;Tt<L.locationSize;Tt++)S(L.location+Tt,$/L.locationSize,W,z,vt*at,(Bt+$/L.locationSize*Tt)*at,ut)}else{if(k.isInstancedBufferAttribute){for(let it=0;it<L.locationSize;it++)f(L.location+it,k.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let it=0;it<L.locationSize;it++)g(L.location+it);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let it=0;it<L.locationSize;it++)S(L.location+it,$/L.locationSize,W,z,$*at,$/L.locationSize*it*at,ut)}}else if(D!==void 0){const z=D[F];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(L.location,z);break;case 3:i.vertexAttrib3fv(L.location,z);break;case 4:i.vertexAttrib4fv(L.location,z);break;default:i.vertexAttrib1fv(L.location,z)}}}}M()}function E(){w();for(const T in n){const R=n[T];for(const O in R){const B=R[O];for(const N in B)h(B[N].object),delete B[N];delete R[O]}delete n[T]}}function v(T){if(n[T.id]===void 0)return;const R=n[T.id];for(const O in R){const B=R[O];for(const N in B)h(B[N].object),delete B[N];delete R[O]}delete n[T.id]}function y(T){for(const R in n){const O=n[R];if(O[T.id]===void 0)continue;const B=O[T.id];for(const N in B)h(B[N].object),delete B[N];delete O[T.id]}}function w(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function G_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let m=0;m<d;m++)p+=h[m];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function W_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Zn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const w=y===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ii&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==li&&!w)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:E,maxSamples:v}}function z_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new hs,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,S=M*4;let x=f.clippingState||null;l.value=x,x=h(m,u,S,p);for(let E=0;E!==S;++E)x[E]=e[E];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const f=p+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,x=p;S!==_;++S,x+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function V_(i){let t=new WeakMap;function e(o,a){return a===Zl?o.mapping=_r:a===ql&&(o.mapping=Sr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zl||a===ql)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Vp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const rr=4,Hh=[.125,.215,.35,.446,.526,.582],fs=20,fl=new Zc,Gh=new Kt;let pl=null,ml=0,gl=0,_l=!1;const us=(1+Math.sqrt(5))/2,zs=1/us,Wh=[new tt(-us,zs,0),new tt(us,zs,0),new tt(-zs,0,us),new tt(zs,0,us),new tt(0,us,-zs),new tt(0,us,zs),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],X_=new tt;class zh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=X_}=r;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=_l,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:wi,format:Zn,colorSpace:vr,depthBuffer:!1},s=Vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y_(r)),this._blurMaterial=K_(r,t,e)}return s}_compileMaterial(t){const e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,n,s,r){const l=new kn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Gh),d.toneMapping=Ri,d.autoClear=!1;const m=new Ua({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),_=new _t(new xo,m);let g=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,g=!0):(m.color.copy(Gh),g=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):S===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const x=this._cubeSize;zo(s,S*x,M>2?x:0,x,x),d.setRenderTarget(s),g&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===_r||t.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;zo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,fl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new _t(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);const f=[];let M=0;for(let y=0;y<fs;++y){const w=y/_,A=Math.exp(-w*w/2);f.push(A),y===0?M+=A:y<g&&(M+=2*A)}for(let y=0;y<f.length;y++)f[y]=f[y]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-n;const x=this._sizeLods[s],E=3*x*(s>S-rr?s-S+rr:0),v=4*(this._cubeSize-x);zo(e,E,v,3*x,2*x),l.setRenderTarget(e),l.render(d,fl)}}function Y_(i){const t=[],e=[],n=[];let s=i;const r=i-rr+1+Hh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-rr?l=Hh[o-i+rr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,m=6,_=3,g=2,f=1,M=new Float32Array(_*m*p),S=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let v=0;v<p;v++){const y=v%3*2/3-1,w=v>2?0:-1,A=[y,w,0,y+2/3,w,0,y+2/3,w+1,0,y,w,0,y+2/3,w+1,0,y,w+1,0];M.set(A,_*m*v),S.set(u,g*m*v);const T=[v,v,v,v,v,v];x.set(T,f*m*v)}const E=new cn;E.setAttribute("position",new ze(M,_)),E.setAttribute("uv",new ze(S,g)),E.setAttribute("faceIndex",new ze(x,f)),t.push(E),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vh(i,t,e){const n=new Jn(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function K_(i,t,e){const n=new Float32Array(fs),s=new tt(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Xh(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Yh(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function Z_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Zl||l===ql,h=l===_r||l===Sr;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new zh(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new zh(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function q_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],i.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,m=d.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let S=0,x=M.length;S<x;S+=3){const E=M[S+0],v=M[S+1],y=M[S+2];u.push(E,v,v,y,y,E)}}else if(m!==void 0){const M=m.array;_=m.version;for(let S=0,x=M.length/3-1;S<x;S+=3){const E=S+0,v=S+1,y=S+2;u.push(E,v,v,y,y,E)}}else return;const g=new(mf(u)?vf:xf)(u,1);g.version=_;const f=r.get(d);f&&t.remove(f),r.set(d,g)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function $_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*o,m),e.update(p,n,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function d(u,p,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,m);let f=0;for(let M=0;M<m;M++)f+=p[M]*_[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function j_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q_(i,t,e){const n=new WeakMap,s=new Oe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let T=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var p=T;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,v=1;E>t.maxTextureSize&&(v=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const y=new Float32Array(E*v*4*d),w=new gf(y,E,v,d);w.type=li,w.needsUpdate=!0;const A=x*4;for(let R=0;R<d;R++){const O=f[R],B=M[R],N=S[R],P=E*v*4*R;for(let D=0;D<O.count;D++){const F=D*A;m===!0&&(s.fromBufferAttribute(O,D),y[P+F+0]=s.x,y[P+F+1]=s.y,y[P+F+2]=s.z,y[P+F+3]=0),_===!0&&(s.fromBufferAttribute(B,D),y[P+F+4]=s.x,y[P+F+5]=s.y,y[P+F+6]=s.z,y[P+F+7]=0),g===!0&&(s.fromBufferAttribute(N,D),y[P+F+8]=s.x,y[P+F+9]=s.y,y[P+F+10]=s.z,y[P+F+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new oe(E,v)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function t1(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const wf=new gn,Kh=new bf(1,1),Cf=new gf,Pf=new wp,If=new Af,Zh=[],qh=[],Jh=new Float32Array(16),$h=new Float32Array(9),jh=new Float32Array(4);function Rr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function i1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function r1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(Ve(e,n))return;jh.set(n),i.uniformMatrix2fv(this.addr,!1,jh),Xe(e,n)}}function o1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(Ve(e,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),Xe(e,n)}}function a1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(Ve(e,n))return;Jh.set(n),i.uniformMatrix4fv(this.addr,!1,Jh),Xe(e,n)}}function l1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function u1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function d1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function p1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function m1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function g1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kh.compareFunction=pf,r=Kh):r=wf,e.setTexture2D(t||r,s)}function _1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pf,s)}function S1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||If,s)}function M1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cf,s)}function x1(i){switch(i){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return d1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return M1}}function v1(i,t){i.uniform1fv(this.addr,t)}function E1(i,t){const e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function T1(i,t){const e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function A1(i,t){const e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function y1(i,t){const e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b1(i,t){const e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R1(i,t){const e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w1(i,t){i.uniform1iv(this.addr,t)}function C1(i,t){i.uniform2iv(this.addr,t)}function P1(i,t){i.uniform3iv(this.addr,t)}function I1(i,t){i.uniform4iv(this.addr,t)}function L1(i,t){i.uniform1uiv(this.addr,t)}function D1(i,t){i.uniform2uiv(this.addr,t)}function N1(i,t){i.uniform3uiv(this.addr,t)}function O1(i,t){i.uniform4uiv(this.addr,t)}function F1(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wf,r[o])}function B1(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pf,r[o])}function U1(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||If,r[o])}function k1(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cf,r[o])}function H1(i){switch(i){case 5126:return v1;case 35664:return E1;case 35665:return T1;case 35666:return A1;case 35674:return y1;case 35675:return b1;case 35676:return R1;case 5124:case 35670:return w1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return k1}}class G1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x1(e.type)}}class W1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}}class z1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Sl=/(\w+)(\])?(\[|\.)?/g;function Qh(i,t){i.seq.push(t),i.map[t.id]=t}function V1(i,t,e){const n=i.name,s=n.length;for(Sl.lastIndex=0;;){const r=Sl.exec(n),o=Sl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qh(e,c===void 0?new G1(a,i,t):new W1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new z1(a),Qh(e,d)),e=d}}}class Sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);V1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function tu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const X1=37297;let Y1=0;function K1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const eu=new ee;function Z1(i){me._getMatrix(eu,me.workingColorSpace,i);const t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Aa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+K1(i.getShaderSource(t),o)}else return s}function q1(i,t){const e=Z1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J1(i,t){let e;switch(t){case Jd:e="Linear";break;case $d:e="Reinhard";break;case jd:e="Cineon";break;case Qd:e="ACESFilmic";break;case ef:e="AgX";break;case nf:e="Neutral";break;case tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vo=new tt;function $1(){me.getLuminanceCoefficients(Vo);const i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Q1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tS(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function iu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const eS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(eS,iS)}const nS=new Map;function iS(i,t){let e=se[t];if(e===void 0){const n=nS.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}const sS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace(sS,rS)}function rS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ou(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function oS(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===R0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function aS(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case Sr:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lS(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Sr:t="ENVMAP_MODE_REFRACTION";break}return t}function cS(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qd:t="ENVMAP_BLENDING_MULTIPLY";break;case z0:t="ENVMAP_BLENDING_MIX";break;case V0:t="ENVMAP_BLENDING_ADD";break}return t}function hS(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function uS(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=oS(e),c=aS(e),h=lS(e),d=cS(e),u=hS(e),p=j1(e),m=Q1(r),_=s.createProgram();let g,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),f.length>0&&(f+=`
`)):(g=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),f=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?se.tonemapping_pars_fragment:"",e.toneMapping!==Ri?J1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),$1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=Rc(o),o=iu(o,e),o=su(o,e),a=Rc(a),a=iu(a,e),a=su(a,e),o=ru(o),a=ru(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===$i?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$i?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=M+g+o,x=M+f+a,E=tu(s,s.VERTEX_SHADER,S),v=tu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,E),s.attachShader(_,v),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(R){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(v).trim();let P=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,v);else{const F=nu(s,E,"vertex"),L=nu(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+F+`
`+L)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||N==="")&&(D=!1);D&&(R.diagnostics={runnable:P,programLog:O,vertexShader:{log:B,prefix:g},fragmentShader:{log:N,prefix:f}})}s.deleteShader(E),s.deleteShader(v),w=new Sa(s,_),A=tS(s,_)}let w;this.getUniforms=function(){return w===void 0&&y(this),w};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,X1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=v,this}let dS=0;class fS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new pS(t),e.set(t,n)),n}}class pS{constructor(t){this.id=dS++,this.code=t,this.usedTimes=0}}function mS(i,t,e,n,s,r,o){const a=new Sf,l=new fS,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,T,R,O,B){const N=O.fog,P=B.geometry,D=A.isMeshStandardMaterial?O.environment:null,F=(A.isMeshStandardMaterial?e:t).get(A.envMap||D),L=F&&F.mapping===Ba?F.image.height:null,k=m[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));const z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=z!==void 0?z.length:0;let lt=0;P.morphAttributes.position!==void 0&&(lt=1),P.morphAttributes.normal!==void 0&&(lt=2),P.morphAttributes.color!==void 0&&(lt=3);let dt,W,at,ut;if(k){const ge=ri[k];dt=ge.vertexShader,W=ge.fragmentShader}else dt=A.vertexShader,W=A.fragmentShader,l.update(A),at=l.getVertexShaderID(A),ut=l.getFragmentShaderID(A);const it=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Bt=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,Nt=!!A.map,St=!!A.matcap,gt=!!F,U=!!A.aoMap,Dt=!!A.lightMap,mt=!!A.bumpMap,At=!!A.normalMap,J=!!A.displacementMap,st=!!A.emissiveMap,q=!!A.metalnessMap,C=!!A.roughnessMap,b=A.anisotropy>0,H=A.clearcoat>0,G=A.dispersion>0,X=A.iridescence>0,K=A.sheen>0,Mt=A.transmission>0,ct=b&&!!A.anisotropyMap,ht=H&&!!A.clearcoatMap,Ht=H&&!!A.clearcoatNormalMap,pt=H&&!!A.clearcoatRoughnessMap,Rt=X&&!!A.iridescenceMap,Wt=X&&!!A.iridescenceThicknessMap,Zt=K&&!!A.sheenColorMap,Ft=K&&!!A.sheenRoughnessMap,ie=!!A.specularMap,$t=!!A.specularColorMap,pe=!!A.specularIntensityMap,V=Mt&&!!A.transmissionMap,bt=Mt&&!!A.thicknessMap,rt=!!A.gradientMap,ft=!!A.alphaMap,Lt=A.alphaTest>0,Pt=!!A.alphaHash,jt=!!A.extensions;let ve=Ri;A.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ve=i.toneMapping);const Be={shaderID:k,shaderType:A.type,shaderName:A.name,vertexShader:dt,fragmentShader:W,defines:A.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&B.instanceColor!==null,instancingMorph:Bt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:vr,alphaToCoverage:!!A.alphaToCoverage,map:Nt,matcap:St,envMap:gt,envMapMode:gt&&F.mapping,envMapCubeUVHeight:L,aoMap:U,lightMap:Dt,bumpMap:mt,normalMap:At,displacementMap:u&&J,emissiveMap:st,normalMapObjectSpace:At&&A.normalMapType===q0,normalMapTangentSpace:At&&A.normalMapType===Z0,metalnessMap:q,roughnessMap:C,anisotropy:b,anisotropyMap:ct,clearcoat:H,clearcoatMap:ht,clearcoatNormalMap:Ht,clearcoatRoughnessMap:pt,dispersion:G,iridescence:X,iridescenceMap:Rt,iridescenceThicknessMap:Wt,sheen:K,sheenColorMap:Zt,sheenRoughnessMap:Ft,specularMap:ie,specularColorMap:$t,specularIntensityMap:pe,transmission:Mt,transmissionMap:V,thicknessMap:bt,gradientMap:rt,opaque:A.transparent===!1&&A.blending===Ss&&A.alphaToCoverage===!1,alphaMap:ft,alphaTest:Lt,alphaHash:Pt,combine:A.combine,mapUv:Nt&&_(A.map.channel),aoMapUv:U&&_(A.aoMap.channel),lightMapUv:Dt&&_(A.lightMap.channel),bumpMapUv:mt&&_(A.bumpMap.channel),normalMapUv:At&&_(A.normalMap.channel),displacementMapUv:J&&_(A.displacementMap.channel),emissiveMapUv:st&&_(A.emissiveMap.channel),metalnessMapUv:q&&_(A.metalnessMap.channel),roughnessMapUv:C&&_(A.roughnessMap.channel),anisotropyMapUv:ct&&_(A.anisotropyMap.channel),clearcoatMapUv:ht&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(A.sheenRoughnessMap.channel),specularMapUv:ie&&_(A.specularMap.channel),specularColorMapUv:$t&&_(A.specularColorMap.channel),specularIntensityMapUv:pe&&_(A.specularIntensityMap.channel),transmissionMapUv:V&&_(A.transmissionMap.channel),thicknessMapUv:bt&&_(A.thicknessMap.channel),alphaMapUv:ft&&_(A.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(At||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(Nt||ft),fog:!!N,useFog:A.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:vt,skinning:B.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:lt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Nt&&A.map.isVideoTexture===!0&&me.getTransfer(A.map.colorSpace)===Me,decodeVideoTextureEmissive:st&&A.emissiveMap.isVideoTexture===!0&&me.getTransfer(A.emissiveMap.colorSpace)===Me,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pn,flipSided:A.side===mn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:jt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&A.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function f(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const R in A.defines)T.push(R),T.push(A.defines[R]);return A.isRawShaderMaterial===!1&&(M(T,A),S(T,A),T.push(i.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function M(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function S(A,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),A.push(a.mask)}function x(A){const T=m[A.type];let R;if(T){const O=ri[T];R=_o.clone(O.uniforms)}else R=A.uniforms;return R}function E(A,T){let R;for(let O=0,B=h.length;O<B;O++){const N=h[O];if(N.cacheKey===T){R=N,++R.usedTimes;break}}return R===void 0&&(R=new uS(i,T,A,r),h.push(R)),R}function v(A){if(--A.usedTimes===0){const T=h.indexOf(A);h[T]=h[h.length-1],h.pop(),A.destroy()}}function y(A){l.remove(A)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:E,releaseProgram:v,releaseShaderCache:y,programs:h,dispose:w}}function gS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _S(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,p,m,_,g){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=_,f.group=g),t++,f}function a(d,u,p,m,_,g){const f=o(d,u,p,m,_,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(d,u,p,m,_,g){const f=o(d,u,p,m,_,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||_S),n.length>1&&n.sort(u||au),s.length>1&&s.sort(u||au)}function h(){for(let d=t,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function SS(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new lu,i.set(n,[o])):s>=r.length?(o=new lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function MS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new tt,color:new Kt};break;case"SpotLight":e={position:new tt,direction:new tt,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function xS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let vS=0;function ES(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function TS(i){const t=new MS,e=xS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new tt);const s=new tt,r=new fe,o=new fe;function a(c){let h=0,d=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,M=0,S=0,x=0,E=0,v=0,y=0;c.sort(ES);for(let A=0,T=c.length;A<T;A++){const R=c[A],O=R.color,B=R.intensity,N=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*B,d+=O.g*B,u+=O.b*B;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],B);y++}else if(R.isDirectionalLight){const D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const F=R.shadow,L=e.get(R);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.directionalShadow[p]=L,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=D,p++}else if(R.isSpotLight){const D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(O).multiplyScalar(B),D.distance=N,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[_]=D;const F=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,F.updateMatrices(R),R.castShadow&&v++),n.spotLightMatrix[_]=F.matrix,R.castShadow){const L=e.get(R);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.spotShadow[_]=L,n.spotShadowMap[_]=P,x++}_++}else if(R.isRectAreaLight){const D=t.get(R);D.color.copy(O).multiplyScalar(B),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=D,g++}else if(R.isPointLight){const D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){const F=R.shadow,L=e.get(R);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,L.shadowCameraNear=F.camera.near,L.shadowCameraFar=F.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=D,m++}else if(R.isHemisphereLight){const D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(B),D.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[f]=D,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==p||w.pointLength!==m||w.spotLength!==_||w.rectAreaLength!==g||w.hemiLength!==f||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==E||w.numLightProbes!==y)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+E-v,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=y,w.directionalLength=p,w.pointLength=m,w.spotLength=_,w.rectAreaLength=g,w.hemiLength=f,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=E,w.numLightProbes=y,n.version=vS++)}function l(c,h){let d=0,u=0,p=0,m=0,_=0;const g=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const S=c[f];if(S.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(S.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function cu(i){const t=new TS(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function AS(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new cu(i),t.set(s,[a])):r>=o.length?(a=new cu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const yS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bS=`uniform sampler2D shadow_pass;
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
}`;function RS(i,t,e){let n=new yf;const s=new oe,r=new oe,o=new Oe,a=new Qp({depthPacking:K0}),l=new tm,c={},h=e.maxTextureSize,d={[$n]:mn,[mn]:$n,[Pn]:Pn},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:yS,fragmentShader:bS}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new cn;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _t(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zd;let f=this.type;this.render=function(v,y,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;const A=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=f!==vi&&this.type===vi,N=f===vi&&this.type!==vi;for(let P=0,D=v.length;P<D;P++){const F=v[P],L=F.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const k=L.getFrameExtents();if(s.multiply(k),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,L.mapSize.y=r.y)),L.map===null||B===!0||N===!0){const $=this.type!==vi?{minFilter:In,magFilter:In}:{};L.map!==null&&L.map.dispose(),L.map=new Jn(s.x,s.y,$),L.map.texture.name=F.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const z=L.getViewportCount();for(let $=0;$<z;$++){const lt=L.getViewport($);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),O.viewport(o),L.updateMatrices(F,$),n=L.getFrustum(),x(y,w,L.camera,F,this.type)}L.isPointLightShadow!==!0&&this.type===vi&&M(L,w),L.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(A,T,R)};function M(v,y){const w=t.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Jn(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(y,null,w,u,_,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(y,null,w,p,_,null)}function S(v,y,w,A){let T=null;const R=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)T=R;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const O=T.uuid,B=y.uuid;let N=c[O];N===void 0&&(N={},c[O]=N);let P=N[B];P===void 0&&(P=T.clone(),N[B]=P,y.addEventListener("dispose",E)),T=P}if(T.visible=y.visible,T.wireframe=y.wireframe,A===vi?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:d[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const O=i.properties.get(T);O.light=w}return T}function x(v,y,w,A,T){if(v.visible===!1)return;if(v.layers.test(y.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&T===vi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);const B=t.update(v),N=v.material;if(Array.isArray(N)){const P=B.groups;for(let D=0,F=P.length;D<F;D++){const L=P[D],k=N[L.materialIndex];if(k&&k.visible){const z=S(v,k,A,T);v.onBeforeShadow(i,v,y,w,B,z,L),i.renderBufferDirect(w,null,B,z,v,L),v.onAfterShadow(i,v,y,w,B,z,L)}}}else if(N.visible){const P=S(v,N,A,T);v.onBeforeShadow(i,v,y,w,B,P,null),i.renderBufferDirect(w,null,B,P,v,null),v.onAfterShadow(i,v,y,w,B,P,null)}}const O=v.children;for(let B=0,N=O.length;B<N;B++)x(O[B],y,w,A,T)}function E(v){v.target.removeEventListener("dispose",E);for(const w in c){const A=c[w],T=v.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const wS={[Gl]:Wl,[zl]:Yl,[Vl]:Kl,[gr]:Xl,[Wl]:Gl,[Yl]:zl,[Kl]:Vl,[Xl]:gr};function CS(i,t){function e(){let V=!1;const bt=new Oe;let rt=null;const ft=new Oe(0,0,0,0);return{setMask:function(Lt){rt!==Lt&&!V&&(i.colorMask(Lt,Lt,Lt,Lt),rt=Lt)},setLocked:function(Lt){V=Lt},setClear:function(Lt,Pt,jt,ve,Be){Be===!0&&(Lt*=ve,Pt*=ve,jt*=ve),bt.set(Lt,Pt,jt,ve),ft.equals(bt)===!1&&(i.clearColor(Lt,Pt,jt,ve),ft.copy(bt))},reset:function(){V=!1,rt=null,ft.set(-1,0,0,0)}}}function n(){let V=!1,bt=!1,rt=null,ft=null,Lt=null;return{setReversed:function(Pt){if(bt!==Pt){const jt=t.get("EXT_clip_control");bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const ve=Lt;Lt=null,this.setClear(ve)}bt=Pt},getReversed:function(){return bt},setTest:function(Pt){Pt?it(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Pt){rt!==Pt&&!V&&(i.depthMask(Pt),rt=Pt)},setFunc:function(Pt){if(bt&&(Pt=wS[Pt]),ft!==Pt){switch(Pt){case Gl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case zl:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case Vl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case Yl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Pt}},setLocked:function(Pt){V=Pt},setClear:function(Pt){Lt!==Pt&&(bt&&(Pt=1-Pt),i.clearDepth(Pt),Lt=Pt)},reset:function(){V=!1,rt=null,ft=null,Lt=null,bt=!1}}}function s(){let V=!1,bt=null,rt=null,ft=null,Lt=null,Pt=null,jt=null,ve=null,Be=null;return{setTest:function(ge){V||(ge?it(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ge){bt!==ge&&!V&&(i.stencilMask(ge),bt=ge)},setFunc:function(ge,An,Je){(rt!==ge||ft!==An||Lt!==Je)&&(i.stencilFunc(ge,An,Je),rt=ge,ft=An,Lt=Je)},setOp:function(ge,An,Je){(Pt!==ge||jt!==An||ve!==Je)&&(i.stencilOp(ge,An,Je),Pt=ge,jt=An,ve=Je)},setLocked:function(ge){V=ge},setClear:function(ge){Be!==ge&&(i.clearStencil(ge),Be=ge)},reset:function(){V=!1,bt=null,rt=null,ft=null,Lt=null,Pt=null,jt=null,ve=null,Be=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],m=null,_=!1,g=null,f=null,M=null,S=null,x=null,E=null,v=null,y=new Kt(0,0,0),w=0,A=!1,T=null,R=null,O=null,B=null,N=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,F=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(L)[1]),D=F>=1):L.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),D=F>=2);let k=null,z={};const $=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),dt=new Oe().fromArray($),W=new Oe().fromArray(lt);function at(V,bt,rt,ft){const Lt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(V,Pt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<rt;jt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(bt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Pt}const ut={};ut[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(gr),mt(!1),At(hh),it(i.CULL_FACE),U(bi);function it(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function vt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Bt(V,bt){return d[V]!==bt?(i.bindFramebuffer(V,bt),d[V]=bt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Tt(V,bt){let rt=p,ft=!1;if(V){rt=u.get(bt),rt===void 0&&(rt=[],u.set(bt,rt));const Lt=V.textures;if(rt.length!==Lt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,jt=Lt.length;Pt<jt;Pt++)rt[Pt]=i.COLOR_ATTACHMENT0+Pt;rt.length=Lt.length,ft=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(rt)}function Nt(V){return m!==V?(i.useProgram(V),m=V,!0):!1}const St={[ds]:i.FUNC_ADD,[w0]:i.FUNC_SUBTRACT,[C0]:i.FUNC_REVERSE_SUBTRACT};St[P0]=i.MIN,St[po]=i.MAX;const gt={[I0]:i.ZERO,[Ti]:i.ONE,[L0]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[U0]:i.SRC_ALPHA_SATURATE,[F0]:i.DST_COLOR,[N0]:i.DST_ALPHA,[D0]:i.ONE_MINUS_SRC_COLOR,[Hl]:i.ONE_MINUS_SRC_ALPHA,[B0]:i.ONE_MINUS_DST_COLOR,[O0]:i.ONE_MINUS_DST_ALPHA,[k0]:i.CONSTANT_COLOR,[H0]:i.ONE_MINUS_CONSTANT_COLOR,[G0]:i.CONSTANT_ALPHA,[W0]:i.ONE_MINUS_CONSTANT_ALPHA};function U(V,bt,rt,ft,Lt,Pt,jt,ve,Be,ge){if(V===bi){_===!0&&(vt(i.BLEND),_=!1);return}if(_===!1&&(it(i.BLEND),_=!0),V!==Uc){if(V!==g||ge!==A){if((f!==ds||x!==ds)&&(i.blendEquation(i.FUNC_ADD),f=ds,x=ds),ge)switch(V){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,S=null,E=null,v=null,y.set(0,0,0),w=0,g=V,A=ge}return}Lt=Lt||bt,Pt=Pt||rt,jt=jt||ft,(bt!==f||Lt!==x)&&(i.blendEquationSeparate(St[bt],St[Lt]),f=bt,x=Lt),(rt!==M||ft!==S||Pt!==E||jt!==v)&&(i.blendFuncSeparate(gt[rt],gt[ft],gt[Pt],gt[jt]),M=rt,S=ft,E=Pt,v=jt),(ve.equals(y)===!1||Be!==w)&&(i.blendColor(ve.r,ve.g,ve.b,Be),y.copy(ve),w=Be),g=V,A=!1}function Dt(V,bt){V.side===Pn?vt(i.CULL_FACE):it(i.CULL_FACE);let rt=V.side===mn;bt&&(rt=!rt),mt(rt),V.blending===Ss&&V.transparent===!1?U(bi):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const ft=V.stencilWrite;a.setTest(ft),ft&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),st(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(V){T!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),T=V)}function At(V){V!==y0?(it(i.CULL_FACE),V!==R&&(V===hh?i.cullFace(i.BACK):V===b0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),R=V}function J(V){V!==O&&(D&&i.lineWidth(V),O=V)}function st(V,bt,rt){V?(it(i.POLYGON_OFFSET_FILL),(B!==bt||N!==rt)&&(i.polygonOffset(bt,rt),B=bt,N=rt)):vt(i.POLYGON_OFFSET_FILL)}function q(V){V?it(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function C(V){V===void 0&&(V=i.TEXTURE0+P-1),k!==V&&(i.activeTexture(V),k=V)}function b(V,bt,rt){rt===void 0&&(k===null?rt=i.TEXTURE0+P-1:rt=k);let ft=z[rt];ft===void 0&&(ft={type:void 0,texture:void 0},z[rt]=ft),(ft.type!==V||ft.texture!==bt)&&(k!==rt&&(i.activeTexture(rt),k=rt),i.bindTexture(V,bt||ut[V]),ft.type=V,ft.texture=bt)}function H(){const V=z[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function G(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ht(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Zt(V){dt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),dt.copy(V))}function Ft(V){W.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),W.copy(V))}function ie(V,bt){let rt=c.get(bt);rt===void 0&&(rt=new WeakMap,c.set(bt,rt));let ft=rt.get(V);ft===void 0&&(ft=i.getUniformBlockIndex(bt,V.name),rt.set(V,ft))}function $t(V,bt){const ft=c.get(bt).get(V);l.get(bt)!==ft&&(i.uniformBlockBinding(bt,ft,V.__bindingPointIndex),l.set(bt,ft))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,z={},d={},u=new WeakMap,p=[],m=null,_=!1,g=null,f=null,M=null,S=null,x=null,E=null,v=null,y=new Kt(0,0,0),w=0,A=!1,T=null,R=null,O=null,B=null,N=null,dt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:vt,bindFramebuffer:Bt,drawBuffers:Tt,useProgram:Nt,setBlending:U,setMaterial:Dt,setFlipSided:mt,setCullFace:At,setLineWidth:J,setPolygonOffset:st,setScissorTest:q,activeTexture:C,bindTexture:b,unbindTexture:H,compressedTexImage2D:G,compressedTexImage3D:X,texImage2D:Rt,texImage3D:Wt,updateUBOMapping:ie,uniformBlockBinding:$t,texStorage2D:Ht,texStorage3D:pt,texSubImage2D:K,texSubImage3D:Mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:ht,scissor:Zt,viewport:Ft,reset:pe}}function PS(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return p?new OffscreenCanvas(C,b):ba("canvas")}function _(C,b,H){let G=1;const X=q(C);if((X.width>H||X.height>H)&&(G=H/Math.max(X.width,X.height)),G<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(G*X.width),Mt=Math.floor(G*X.height);d===void 0&&(d=m(K,Mt));const ct=b?m(K,Mt):d;return ct.width=K,ct.height=Mt,ct.getContext("2d").drawImage(C,0,0,K,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+K+"x"+Mt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,H,G,X=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=b;if(b===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),b===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const Mt=X?Aa:me.getTransfer(G);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Mt===Me?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(C,b){let H;return C?b===null||b===xs||b===Mr?H=i.DEPTH24_STENCIL8:b===li?H=i.DEPTH32F_STENCIL8:b===mo&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xs||b===Mr?H=i.DEPTH_COMPONENT24:b===li?H=i.DEPTH_COMPONENT32F:b===mo&&(H=i.DEPTH_COMPONENT16),H}function E(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function v(C){const b=C.target;b.removeEventListener("dispose",v),w(b),b.isVideoTexture&&h.delete(b)}function y(C){const b=C.target;b.removeEventListener("dispose",y),T(b)}function w(C){const b=n.get(C);if(b.__webglInit===void 0)return;const H=C.source,G=u.get(H);if(G){const X=G[b.__cacheKey];X.usedTimes--,X.usedTimes===0&&A(C),Object.keys(G).length===0&&u.delete(H)}n.remove(C)}function A(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const H=C.source,G=u.get(H);delete G[b.__cacheKey],o.memory.textures--}function T(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let X=0;X<b.__webglFramebuffer[G].length;X++)i.deleteFramebuffer(b.__webglFramebuffer[G][X]);else i.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)i.deleteFramebuffer(b.__webglFramebuffer[G]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=C.textures;for(let G=0,X=H.length;G<X;G++){const K=n.get(H[G]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[G])}n.remove(C)}let R=0;function O(){R=0}function B(){const C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function N(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function P(C,b){const H=n.get(C);if(C.isVideoTexture&&J(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const G=C.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,C,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function D(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){W(H,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function F(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){W(H,C,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function L(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){at(H,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const k={[Jl]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[$l]:i.MIRRORED_REPEAT},z={[In]:i.NEAREST,[X0]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},$={[J0]:i.NEVER,[np]:i.ALWAYS,[$0]:i.LESS,[pf]:i.LEQUAL,[j0]:i.EQUAL,[ep]:i.GEQUAL,[Q0]:i.GREATER,[tp]:i.NOTEQUAL};function lt(C,b){if(b.type===li&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ai||b.magFilter===Xa||b.magFilter===vo||b.magFilter===gs||b.minFilter===ai||b.minFilter===Xa||b.minFilter===vo||b.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,k[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,k[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,k[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,z[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,z[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In||b.minFilter!==vo&&b.minFilter!==gs||b.type===li&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function dt(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",v));const G=b.source;let X=u.get(G);X===void 0&&(X={},u.set(G,X));const K=N(b);if(K!==C.__cacheKey){X[K]===void 0&&(X[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),X[K].usedTimes++;const Mt=X[C.__cacheKey];Mt!==void 0&&(X[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&A(b)),C.__cacheKey=K,C.__webglTexture=X[K].texture}return H}function W(C,b,H){let G=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=i.TEXTURE_3D);const X=dt(C,b),K=b.source;e.bindTexture(G,C.__webglTexture,i.TEXTURE0+H);const Mt=n.get(K);if(K.version!==Mt.__version||X===!0){e.activeTexture(i.TEXTURE0+H);const ct=me.getPrimaries(me.workingColorSpace),ht=b.colorSpace===Ki?null:me.getPrimaries(b.colorSpace),Ht=b.colorSpace===Ki||ct===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let pt=_(b.image,!1,s.maxTextureSize);pt=st(b,pt);const Rt=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type);let Zt=S(b.internalFormat,Rt,Wt,b.colorSpace,b.isVideoTexture);lt(G,b);let Ft;const ie=b.mipmaps,$t=b.isVideoTexture!==!0,pe=Mt.__version===void 0||X===!0,V=K.dataReady,bt=E(b,pt);if(b.isDepthTexture)Zt=x(b.format===xr,b.type),pe&&($t?e.texStorage2D(i.TEXTURE_2D,1,Zt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,pt.width,pt.height,0,Rt,Wt,null));else if(b.isDataTexture)if(ie.length>0){$t&&pe&&e.texStorage2D(i.TEXTURE_2D,bt,Zt,ie[0].width,ie[0].height);for(let rt=0,ft=ie.length;rt<ft;rt++)Ft=ie[rt],$t?V&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Ft.width,Ft.height,Rt,Wt,Ft.data):e.texImage2D(i.TEXTURE_2D,rt,Zt,Ft.width,Ft.height,0,Rt,Wt,Ft.data);b.generateMipmaps=!1}else $t?(pe&&e.texStorage2D(i.TEXTURE_2D,bt,Zt,pt.width,pt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Rt,Wt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,pt.width,pt.height,0,Rt,Wt,pt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$t&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Zt,ie[0].width,ie[0].height,pt.depth);for(let rt=0,ft=ie.length;rt<ft;rt++)if(Ft=ie[rt],b.format!==Zn)if(Rt!==null)if($t){if(V)if(b.layerUpdates.size>0){const Lt=kh(Ft.width,Ft.height,b.format,b.type);for(const Pt of b.layerUpdates){const jt=Ft.data.subarray(Pt*Lt/Ft.data.BYTES_PER_ELEMENT,(Pt+1)*Lt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Pt,Ft.width,Ft.height,1,Rt,jt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Ft.width,Ft.height,pt.depth,Rt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Zt,Ft.width,Ft.height,pt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Ft.width,Ft.height,pt.depth,Rt,Wt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Zt,Ft.width,Ft.height,pt.depth,0,Rt,Wt,Ft.data)}else{$t&&pe&&e.texStorage2D(i.TEXTURE_2D,bt,Zt,ie[0].width,ie[0].height);for(let rt=0,ft=ie.length;rt<ft;rt++)Ft=ie[rt],b.format!==Zn?Rt!==null?$t?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Ft.width,Ft.height,Rt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Zt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?V&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Ft.width,Ft.height,Rt,Wt,Ft.data):e.texImage2D(i.TEXTURE_2D,rt,Zt,Ft.width,Ft.height,0,Rt,Wt,Ft.data)}else if(b.isDataArrayTexture)if($t){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Zt,pt.width,pt.height,pt.depth),V)if(b.layerUpdates.size>0){const rt=kh(pt.width,pt.height,b.format,b.type);for(const ft of b.layerUpdates){const Lt=pt.data.subarray(ft*rt/pt.data.BYTES_PER_ELEMENT,(ft+1)*rt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,pt.width,pt.height,1,Rt,Wt,Lt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Rt,Wt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,pt.width,pt.height,pt.depth,0,Rt,Wt,pt.data);else if(b.isData3DTexture)$t?(pe&&e.texStorage3D(i.TEXTURE_3D,bt,Zt,pt.width,pt.height,pt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Rt,Wt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,pt.width,pt.height,pt.depth,0,Rt,Wt,pt.data);else if(b.isFramebufferTexture){if(pe)if($t)e.texStorage2D(i.TEXTURE_2D,bt,Zt,pt.width,pt.height);else{let rt=pt.width,ft=pt.height;for(let Lt=0;Lt<bt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Zt,rt,ft,0,Rt,Wt,null),rt>>=1,ft>>=1}}else if(ie.length>0){if($t&&pe){const rt=q(ie[0]);e.texStorage2D(i.TEXTURE_2D,bt,Zt,rt.width,rt.height)}for(let rt=0,ft=ie.length;rt<ft;rt++)Ft=ie[rt],$t?V&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Rt,Wt,Ft):e.texImage2D(i.TEXTURE_2D,rt,Zt,Rt,Wt,Ft);b.generateMipmaps=!1}else if($t){if(pe){const rt=q(pt);e.texStorage2D(i.TEXTURE_2D,bt,Zt,rt.width,rt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Wt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Rt,Wt,pt);g(b)&&f(G),Mt.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function at(C,b,H){if(b.image.length!==6)return;const G=dt(C,b),X=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const K=n.get(X);if(X.version!==K.__version||G===!0){e.activeTexture(i.TEXTURE0+H);const Mt=me.getPrimaries(me.workingColorSpace),ct=b.colorSpace===Ki?null:me.getPrimaries(b.colorSpace),ht=b.colorSpace===Ki||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Ht=b.isCompressedTexture||b.image[0].isCompressedTexture,pt=b.image[0]&&b.image[0].isDataTexture,Rt=[];for(let ft=0;ft<6;ft++)!Ht&&!pt?Rt[ft]=_(b.image[ft],!0,s.maxCubemapSize):Rt[ft]=pt?b.image[ft].image:b.image[ft],Rt[ft]=st(b,Rt[ft]);const Wt=Rt[0],Zt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type),ie=S(b.internalFormat,Zt,Ft,b.colorSpace),$t=b.isVideoTexture!==!0,pe=K.__version===void 0||G===!0,V=X.dataReady;let bt=E(b,Wt);lt(i.TEXTURE_CUBE_MAP,b);let rt;if(Ht){$t&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ie,Wt.width,Wt.height);for(let ft=0;ft<6;ft++){rt=Rt[ft].mipmaps;for(let Lt=0;Lt<rt.length;Lt++){const Pt=rt[Lt];b.format!==Zn?Zt!==null?$t?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,0,0,Pt.width,Pt.height,Zt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,ie,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,0,0,Pt.width,Pt.height,Zt,Ft,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,ie,Pt.width,Pt.height,0,Zt,Ft,Pt.data)}}}else{if(rt=b.mipmaps,$t&&pe){rt.length>0&&bt++;const ft=q(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ie,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(pt){$t?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Rt[ft].width,Rt[ft].height,Zt,Ft,Rt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ie,Rt[ft].width,Rt[ft].height,0,Zt,Ft,Rt[ft].data);for(let Lt=0;Lt<rt.length;Lt++){const jt=rt[Lt].image[ft].image;$t?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,0,0,jt.width,jt.height,Zt,Ft,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,ie,jt.width,jt.height,0,Zt,Ft,jt.data)}}else{$t?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Zt,Ft,Rt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ie,Zt,Ft,Rt[ft]);for(let Lt=0;Lt<rt.length;Lt++){const Pt=rt[Lt];$t?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,0,0,Zt,Ft,Pt.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,ie,Zt,Ft,Pt.image[ft])}}}g(b)&&f(i.TEXTURE_CUBE_MAP),K.__version=X.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ut(C,b,H,G,X,K){const Mt=r.convert(H.format,H.colorSpace),ct=r.convert(H.type),ht=S(H.internalFormat,Mt,ct,H.colorSpace),Ht=n.get(b),pt=n.get(H);if(pt.__renderTarget=b,!Ht.__hasExternalTextures){const Rt=Math.max(1,b.width>>K),Wt=Math.max(1,b.height>>K);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,K,ht,Rt,Wt,b.depth,0,Mt,ct,null):e.texImage2D(X,K,ht,Rt,Wt,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),At(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,X,pt.__webglTexture,0,mt(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,X,pt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const G=b.depthTexture,X=G&&G.isDepthTexture?G.type:null,K=x(b.stencilBuffer,X),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=mt(b);At(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,K,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{const G=b.textures;for(let X=0;X<G.length;X++){const K=G[X],Mt=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),ht=S(K.internalFormat,Mt,ct,K.colorSpace),Ht=mt(b);H&&At(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,ht,b.width,b.height):At(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),P(b.depthTexture,0);const X=G.__webglTexture,K=mt(b);if(b.depthTexture.format===cr)At(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(b.depthTexture.format===xr)At(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Bt(C){const b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const G=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){const X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",X)};G.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=G}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");vt(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=i.createRenderbuffer(),it(b.__webglDepthbuffer[G],C,!1);else{const X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,C,!1);else{const G=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,b,H){const G=n.get(C);b!==void 0&&ut(G.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Bt(C)}function Nt(C){const b=C.texture,H=n.get(C),G=n.get(b);C.addEventListener("dispose",y);const X=C.textures,K=C.isWebGLCubeRenderTarget===!0,Mt=X.length>1;if(Mt||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=b.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let ht=0;ht<b.mipmaps.length;ht++)H.__webglFramebuffer[ct][ht]=i.createFramebuffer()}else H.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)H.__webglFramebuffer[ct]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,ht=X.length;ct<ht;ct++){const Ht=n.get(X[ct]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&At(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<X.length;ct++){const ht=X[ct];H.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);const Ht=r.convert(ht.format,ht.colorSpace),pt=r.convert(ht.type),Rt=S(ht.internalFormat,Ht,pt,ht.colorSpace,C.isXRRenderTarget===!0),Wt=mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),it(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),lt(i.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)ut(H.__webglFramebuffer[ct][ht],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else ut(H.__webglFramebuffer[ct],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,ht=X.length;ct<ht;ct++){const Ht=X[ct],pt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),lt(i.TEXTURE_2D,Ht),ut(H.__webglFramebuffer,C,Ht,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),g(Ht)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,G.__webglTexture),lt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)ut(H.__webglFramebuffer[ht],C,b,i.COLOR_ATTACHMENT0,ct,ht);else ut(H.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ct,0);g(b)&&f(ct),e.unbindTexture()}C.depthBuffer&&Bt(C)}function St(C){const b=C.textures;for(let H=0,G=b.length;H<G;H++){const X=b[H];if(g(X)){const K=M(C),Mt=n.get(X).__webglTexture;e.bindTexture(K,Mt),f(K),e.unbindTexture()}}}const gt=[],U=[];function Dt(C){if(C.samples>0){if(At(C)===!1){const b=C.textures,H=C.width,G=C.height;let X=i.COLOR_BUFFER_BIT;const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),ct=b.length>1;if(ct)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[ht]);const Ht=n.get(b[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,H,G,0,0,H,G,X,i.NEAREST),l===!0&&(gt.length=0,U.length=0,gt.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.resolveDepthBuffer===!1&&(gt.push(K),U.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[ht]);const Ht=n.get(b[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function mt(C){return Math.min(s.maxSamples,C.samples)}function At(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function J(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function st(C,b){const H=C.colorSpace,G=C.format,X=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==vr&&H!==Ki&&(me.getTransfer(H)===Me?(G!==Zn||X!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function q(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=P,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=L,this.rebindTextures=Tt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=At}function IS(i,t){function e(n,s=Ki){let r;const o=me.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return i.BYTE;if(n===of)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===cf)return i.RGB;if(n===Zn)return i.RGBA;if(n===hf)return i.LUMINANCE;if(n===uf)return i.LUMINANCE_ALPHA;if(n===cr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===df)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Ql||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===Mc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ff||n===vc||n===Ec||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const LS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DS=`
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

}`;class NS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:LS,fragmentShader:DS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class OS extends Ar{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null;const _=new NS,g=e.getContextAttributes();let f=null,M=null;const S=[],x=[],E=new oe;let v=null;const y=new kn;y.viewport=new Oe;const w=new kn;w.viewport=new Oe;const A=[y,w],T=new em;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let at=S[W];return at===void 0&&(at=new ul,S[W]=at),at.getTargetRaySpace()},this.getControllerGrip=function(W){let at=S[W];return at===void 0&&(at=new ul,S[W]=at),at.getGripSpace()},this.getHand=function(W){let at=S[W];return at===void 0&&(at=new ul,S[W]=at),at.getHandSpace()};function B(W){const at=x.indexOf(W.inputSource);if(at===-1)return;const ut=S[at];ut!==void 0&&(ut.update(W.inputSource,W.frame,c||o),ut.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",P);for(let W=0;W<S.length;W++){const at=x[W];at!==null&&(x[W]=null,S[W].disconnect(at))}R=null,O=null,_.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,M=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,it=null,vt=null;g.depth&&(vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?xr:cr,it=g.stencil?Mr:xs);const Bt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Jn(u.textureWidth,u.textureHeight,{format:Zn,type:Ii,depthTexture:new bf(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Jn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(W){for(let at=0;at<W.removed.length;at++){const ut=W.removed[at],it=x.indexOf(ut);it>=0&&(x[it]=null,S[it].disconnect(ut))}for(let at=0;at<W.added.length;at++){const ut=W.added[at];let it=x.indexOf(ut);if(it===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=x.length){x.push(ut),it=Bt;break}else if(x[Bt]===null){x[Bt]=ut,it=Bt;break}if(it===-1)break}const vt=S[it];vt&&vt.connect(ut)}}const D=new tt,F=new tt;function L(W,at,ut){D.setFromMatrixPosition(at.matrixWorld),F.setFromMatrixPosition(ut.matrixWorld);const it=D.distanceTo(F),vt=at.projectionMatrix.elements,Bt=ut.projectionMatrix.elements,Tt=vt[14]/(vt[10]-1),Nt=vt[14]/(vt[10]+1),St=(vt[9]+1)/vt[5],gt=(vt[9]-1)/vt[5],U=(vt[8]-1)/vt[0],Dt=(Bt[8]+1)/Bt[0],mt=Tt*U,At=Tt*Dt,J=it/(-U+Dt),st=J*-U;if(at.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(st),W.translateZ(J),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),vt[10]===-1)W.projectionMatrix.copy(at.projectionMatrix),W.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const q=Tt+J,C=Nt+J,b=mt-st,H=At+(it-st),G=St*Nt/C*q,X=gt*Nt/C*q;W.projectionMatrix.makePerspective(b,H,G,X,q,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function k(W,at){at===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(at.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let at=W.near,ut=W.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),T.near=w.near=y.near=at,T.far=w.far=y.far=ut,(R!==T.near||O!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,O=T.far),y.layers.mask=W.layers.mask|2,w.layers.mask=W.layers.mask|4,T.layers.mask=y.layers.mask|w.layers.mask;const it=W.parent,vt=T.cameras;k(T,it);for(let Bt=0;Bt<vt.length;Bt++)k(vt[Bt],it);vt.length===2?L(T,y,w):T.projectionMatrix.copy(y.projectionMatrix),z(W,T,it)};function z(W,at,ut){ut===null?W.matrix.copy(at.matrixWorld):(W.matrix.copy(ut.matrixWorld),W.matrix.invert(),W.matrix.multiply(at.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(at.projectionMatrix),W.projectionMatrixInverse.copy(at.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=go*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let $=null;function lt(W,at){if(h=at.getViewerPose(c||o),m=at,h!==null){const ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let it=!1;ut.length!==T.cameras.length&&(T.cameras.length=0,it=!0);for(let Tt=0;Tt<ut.length;Tt++){const Nt=ut[Tt];let St=null;if(p!==null)St=p.getViewport(Nt);else{const U=d.getViewSubImage(u,Nt);St=U.viewport,Tt===0&&(t.setRenderTargetTextures(M,U.colorTexture,u.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(M))}let gt=A[Tt];gt===void 0&&(gt=new kn,gt.layers.enable(Tt),gt.viewport=new Oe,A[Tt]=gt),gt.matrix.fromArray(Nt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Nt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(St.x,St.y,St.width,St.height),Tt===0&&(T.matrix.copy(gt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),it===!0&&T.cameras.push(gt)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Tt=d.getDepthInformation(ut[0]);Tt&&Tt.isValid&&Tt.texture&&_.init(t,Tt,s.renderState)}}for(let ut=0;ut<S.length;ut++){const it=x[ut],vt=S[ut];it!==null&&vt!==void 0&&vt.update(it,at,c||o)}$&&$(W,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}const dt=new Rf;dt.setAnimationLoop(lt),this.setAnimationLoop=function(W){$=W},this.dispose=function(){}}}const rs=new hi,FS=new fe;function BS(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Ef(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,M,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,M,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===mn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===mn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const M=t.get(f),S=M.envMap,x=M.envMapRotation;S&&(g.envMap.value=S,rs.copy(x),rs.x*=-1,rs.y*=-1,rs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),g.envMapRotation.value.setFromMatrix4(FS.makeRotationFromEuler(rs)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,M,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=S*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===mn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function US(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const x=S.program;n.uniformBlockBinding(M,x)}function c(M,S){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));const E=S.program;n.updateUBOMapping(M,E);const v=t.render.frame;r[M.id]!==v&&(u(M),r[M.id]=v)}function h(M){const S=d();M.__bindingPointIndex=S;const x=i.createBuffer(),E=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const S=s[M.id],x=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,y=x.length;v<y;v++){const w=Array.isArray(x[v])?x[v]:[x[v]];for(let A=0,T=w.length;A<T;A++){const R=w[A];if(p(R,v,A,E)===!0){const O=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let P=0;P<B.length;P++){const D=B[P],F=_(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,O+N,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,N),N+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,x,E){const v=M.value,y=S+"_"+x;if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:E[y]=v.clone(),!0;{const w=E[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[y]=v,!0}else if(w.equals(v)===!1)return w.copy(v),!0}return!1}function m(M){const S=M.uniforms;let x=0;const E=16;for(let y=0,w=S.length;y<w;y++){const A=Array.isArray(S[y])?S[y]:[S[y]];for(let T=0,R=A.length;T<R;T++){const O=A[T],B=Array.isArray(O.value)?O.value:[O.value];for(let N=0,P=B.length;N<P;N++){const D=B[N],F=_(D),L=x%E,k=L%F.boundary,z=L+k;x+=k,z!==0&&E-z<F.storage&&(x+=E-z),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=F.storage}}}const v=x%E;return v>0&&(x+=E-v),M.__size=x,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class kS{constructor(t={}){const{canvas:e=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,f=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Ri,this.toneMappingExposure=1;const x=this;let E=!1,v=0,y=0,w=null,A=-1,T=null;const R=new Oe,O=new Oe;let B=null;const N=new Kt(0);let P=0,D=e.width,F=e.height,L=1,k=null,z=null;const $=new Oe(0,0,D,F),lt=new Oe(0,0,D,F);let dt=!1;const W=new yf;let at=!1,ut=!1;this.transmissionResolutionScale=1;const it=new fe,vt=new fe,Bt=new tt,Tt=new Oe,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function gt(){return w===null?L:1}let U=n;function Dt(I,Y){return e.getContext(I,Y)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bc}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),U===null){const Y="webgl2";if(U=Dt(Y,I),U===null)throw Dt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let mt,At,J,st,q,C,b,H,G,X,K,Mt,ct,ht,Ht,pt,Rt,Wt,Zt,Ft,ie,$t,pe,V;function bt(){mt=new q_(U),mt.init(),$t=new IS(U,mt),At=new W_(U,mt,t,$t),J=new CS(U,mt),At.reverseDepthBuffer&&u&&J.buffers.depth.setReversed(!0),st=new j_(U),q=new gS,C=new PS(U,mt,J,q,At,$t,st),b=new V_(x),H=new Z_(x),G=new sm(U),pe=new H_(U,G),X=new J_(U,G,st,pe),K=new t1(U,X,G,st),Zt=new Q_(U,At,C),pt=new z_(q),Mt=new mS(x,b,H,mt,At,pe,pt),ct=new BS(x,q),ht=new SS,Ht=new AS(mt),Wt=new k_(x,b,H,J,K,p,l),Rt=new RS(x,K,At),V=new US(U,st,At,J),Ft=new G_(U,mt,st),ie=new $_(U,mt,st),st.programs=Mt.programs,x.capabilities=At,x.extensions=mt,x.properties=q,x.renderLists=ht,x.shadowMap=Rt,x.state=J,x.info=st}bt();const rt=new OS(x,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const I=mt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=mt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(I){I!==void 0&&(L=I,this.setSize(D,F,!1))},this.getSize=function(I){return I.set(D,F)},this.setSize=function(I,Y,et=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=I,F=Y,e.width=Math.floor(I*L),e.height=Math.floor(Y*L),et===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(D*L,F*L).floor()},this.setDrawingBufferSize=function(I,Y,et){D=I,F=Y,L=et,e.width=Math.floor(I*et),e.height=Math.floor(Y*et),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy($)},this.setViewport=function(I,Y,et,nt){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,Y,et,nt),J.viewport(R.copy($).multiplyScalar(L).round())},this.getScissor=function(I){return I.copy(lt)},this.setScissor=function(I,Y,et,nt){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,Y,et,nt),J.scissor(O.copy(lt).multiplyScalar(L).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(I){J.setScissorTest(dt=I)},this.setOpaqueSort=function(I){k=I},this.setTransparentSort=function(I){z=I},this.getClearColor=function(I){return I.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,et=!0){let nt=0;if(I){let Z=!1;if(w!==null){const xt=w.texture.format;Z=xt===Xc||xt===Vc||xt===zc}if(Z){const xt=w.texture.type,wt=xt===Ii||xt===xs||xt===mo||xt===Mr||xt===Hc||xt===Gc,It=Wt.getClearColor(),Ut=Wt.getClearAlpha(),Jt=It.r,Qt=It.g,zt=It.b;wt?(m[0]=Jt,m[1]=Qt,m[2]=zt,m[3]=Ut,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Jt,_[1]=Qt,_[2]=zt,_[3]=Ut,U.clearBufferiv(U.COLOR,0,_))}else nt|=U.COLOR_BUFFER_BIT}Y&&(nt|=U.DEPTH_BUFFER_BIT),et&&(nt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Wt.dispose(),ht.dispose(),Ht.dispose(),q.dispose(),b.dispose(),H.dispose(),K.dispose(),pe.dispose(),V.dispose(),Mt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Dn),rt.removeEventListener("sessionend",bs),yn.stop()};function ft(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const I=st.autoReset,Y=Rt.enabled,et=Rt.autoUpdate,nt=Rt.needsUpdate,Z=Rt.type;bt(),st.autoReset=I,Rt.enabled=Y,Rt.autoUpdate=et,Rt.needsUpdate=nt,Rt.type=Z}function Pt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function jt(I){const Y=I.target;Y.removeEventListener("dispose",jt),ve(Y)}function ve(I){Be(I),q.remove(I)}function Be(I){const Y=q.get(I).programs;Y!==void 0&&(Y.forEach(function(et){Mt.releaseProgram(et)}),I.isShaderMaterial&&Mt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,et,nt,Z,xt){Y===null&&(Y=Nt);const wt=Z.isMesh&&Z.matrixWorld.determinant()<0,It=Cr(I,Y,et,nt,Z);J.setMaterial(nt,wt);let Ut=et.index,Jt=1;if(nt.wireframe===!0){if(Ut=X.getWireframeAttribute(et),Ut===void 0)return;Jt=2}const Qt=et.drawRange,zt=et.attributes.position;let te=Qt.start*Jt,he=(Qt.start+Qt.count)*Jt;xt!==null&&(te=Math.max(te,xt.start*Jt),he=Math.min(he,(xt.start+xt.count)*Jt)),Ut!==null?(te=Math.max(te,0),he=Math.min(he,Ut.count)):zt!=null&&(te=Math.max(te,0),he=Math.min(he,zt.count));const Se=he-te;if(Se<0||Se===1/0)return;pe.setup(Z,nt,It,et,Ut);let Ee,le=Ft;if(Ut!==null&&(Ee=G.get(Ut),le=ie,le.setIndex(Ee)),Z.isMesh)nt.wireframe===!0?(J.setLineWidth(nt.wireframeLinewidth*gt()),le.setMode(U.LINES)):le.setMode(U.TRIANGLES);else if(Z.isLine){let Xt=nt.linewidth;Xt===void 0&&(Xt=1),J.setLineWidth(Xt*gt()),Z.isLineSegments?le.setMode(U.LINES):Z.isLineLoop?le.setMode(U.LINE_LOOP):le.setMode(U.LINE_STRIP)}else Z.isPoints?le.setMode(U.POINTS):Z.isSprite&&le.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))le.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Xt=Z._multiDrawStarts,Ue=Z._multiDrawCounts,ue=Z._multiDrawCount,Sn=Ut?G.get(Ut).bytesPerElement:1,Qn=q.get(nt).currentProgram.getUniforms();for(let nn=0;nn<ue;nn++)Qn.setValue(U,"_gl_DrawID",nn),le.render(Xt[nn]/Sn,Ue[nn])}else if(Z.isInstancedMesh)le.renderInstances(te,Se,Z.count);else if(et.isInstancedBufferGeometry){const Xt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ue=Math.min(et.instanceCount,Xt);le.renderInstances(te,Se,Ue)}else le.render(te,Se)};function ge(I,Y,et){I.transparent===!0&&I.side===Pn&&I.forceSinglePass===!1?(I.side=mn,I.needsUpdate=!0,Bi(I,Y,et),I.side=$n,I.needsUpdate=!0,Bi(I,Y,et),I.side=Pn):Bi(I,Y,et)}this.compile=function(I,Y,et=null){et===null&&(et=I),f=Ht.get(et),f.init(Y),S.push(f),et.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),I!==et&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),f.setupLights();const nt=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const xt=Z.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){const It=xt[wt];ge(It,et,Z),nt.add(It)}else ge(xt,et,Z),nt.add(xt)}),f=S.pop(),nt},this.compileAsync=function(I,Y,et=null){const nt=this.compile(I,Y,et);return new Promise(Z=>{function xt(){if(nt.forEach(function(wt){q.get(wt).currentProgram.isReady()&&nt.delete(wt)}),nt.size===0){Z(I);return}setTimeout(xt,10)}mt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let An=null;function Je(I){An&&An(I)}function Dn(){yn.stop()}function bs(){yn.start()}const yn=new Rf;yn.setAnimationLoop(Je),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(I){An=I,rt.setAnimationLoop(I),I===null?yn.stop():yn.start()},rt.addEventListener("sessionstart",Dn),rt.addEventListener("sessionend",bs),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Y),Y=rt.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,Y,w),f=Ht.get(I,S.length),f.init(Y),S.push(f),vt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W.setFromProjectionMatrix(vt),ut=this.localClippingEnabled,at=pt.init(this.clippingPlanes,ut),g=ht.get(I,M.length),g.init(),M.push(g),rt.enabled===!0&&rt.isPresenting===!0){const xt=x.xr.getDepthSensingMesh();xt!==null&&ui(xt,Y,-1/0,x.sortObjects)}ui(I,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(k,z),St=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,St&&Wt.addToRenderList(g,I),this.info.render.frame++,at===!0&&pt.beginShadows();const et=f.state.shadowsArray;Rt.render(et,I,Y),at===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=g.opaque,Z=g.transmissive;if(f.setupLights(),Y.isArrayCamera){const xt=Y.cameras;if(Z.length>0)for(let wt=0,It=xt.length;wt<It;wt++){const Ut=xt[wt];Fi(nt,Z,I,Ut)}St&&Wt.render(I);for(let wt=0,It=xt.length;wt<It;wt++){const Ut=xt[wt];Oi(g,I,Ut,Ut.viewport)}}else Z.length>0&&Fi(nt,Z,I,Y),St&&Wt.render(I),Oi(g,I,Y);w!==null&&y===0&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(x,I,Y),pe.resetDefaultState(),A=-1,T=null,S.pop(),S.length>0?(f=S[S.length-1],at===!0&&pt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ui(I,Y,et,nt){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)et=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||W.intersectsSprite(I)){nt&&Tt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(vt);const wt=K.update(I),It=I.material;It.visible&&g.push(I,wt,It,et,Tt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||W.intersectsObject(I))){const wt=K.update(I),It=I.material;if(nt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Tt.copy(I.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Tt.copy(wt.boundingSphere.center)),Tt.applyMatrix4(I.matrixWorld).applyMatrix4(vt)),Array.isArray(It)){const Ut=wt.groups;for(let Jt=0,Qt=Ut.length;Jt<Qt;Jt++){const zt=Ut[Jt],te=It[zt.materialIndex];te&&te.visible&&g.push(I,wt,te,et,Tt.z,zt)}}else It.visible&&g.push(I,wt,It,et,Tt.z,null)}}const xt=I.children;for(let wt=0,It=xt.length;wt<It;wt++)ui(xt[wt],Y,et,nt)}function Oi(I,Y,et,nt){const Z=I.opaque,xt=I.transmissive,wt=I.transparent;f.setupLightsView(et),at===!0&&pt.setGlobalState(x.clippingPlanes,et),nt&&J.viewport(R.copy(nt)),Z.length>0&&jn(Z,Y,et),xt.length>0&&jn(xt,Y,et),wt.length>0&&jn(wt,Y,et),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Fi(I,Y,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[nt.id]===void 0&&(f.state.transmissionRenderTarget[nt.id]=new Jn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?wi:Ii,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const xt=f.state.transmissionRenderTarget[nt.id],wt=nt.viewport||R;xt.setSize(wt.z*x.transmissionResolutionScale,wt.w*x.transmissionResolutionScale);const It=x.getRenderTarget();x.setRenderTarget(xt),x.getClearColor(N),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),St&&Wt.render(et);const Ut=x.toneMapping;x.toneMapping=Ri;const Jt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),f.setupLightsView(nt),at===!0&&pt.setGlobalState(x.clippingPlanes,nt),jn(I,et,nt),C.updateMultisampleRenderTarget(xt),C.updateRenderTargetMipmap(xt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let zt=0,te=Y.length;zt<te;zt++){const he=Y[zt],Se=he.object,Ee=he.geometry,le=he.material,Xt=he.group;if(le.side===Pn&&Se.layers.test(nt.layers)){const Ue=le.side;le.side=mn,le.needsUpdate=!0,di(Se,et,nt,Ee,le,Xt),le.side=Ue,le.needsUpdate=!0,Qt=!0}}Qt===!0&&(C.updateMultisampleRenderTarget(xt),C.updateRenderTargetMipmap(xt))}x.setRenderTarget(It),x.setClearColor(N,P),Jt!==void 0&&(nt.viewport=Jt),x.toneMapping=Ut}function jn(I,Y,et){const nt=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,xt=I.length;Z<xt;Z++){const wt=I[Z],It=wt.object,Ut=wt.geometry,Jt=nt===null?wt.material:nt,Qt=wt.group;It.layers.test(et.layers)&&di(It,Y,et,Ut,Jt,Qt)}}function di(I,Y,et,nt,Z,xt){I.onBeforeRender(x,Y,et,nt,Z,xt),I.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(x,Y,et,nt,I,xt),Z.transparent===!0&&Z.side===Pn&&Z.forceSinglePass===!1?(Z.side=mn,Z.needsUpdate=!0,x.renderBufferDirect(et,Y,nt,Z,I,xt),Z.side=$n,Z.needsUpdate=!0,x.renderBufferDirect(et,Y,nt,Z,I,xt),Z.side=Pn):x.renderBufferDirect(et,Y,nt,Z,I,xt),I.onAfterRender(x,Y,et,nt,Z,xt)}function Bi(I,Y,et){Y.isScene!==!0&&(Y=Nt);const nt=q.get(I),Z=f.state.lights,xt=f.state.shadowsArray,wt=Z.state.version,It=Mt.getParameters(I,Z.state,xt,Y,et),Ut=Mt.getProgramCacheKey(It);let Jt=nt.programs;nt.environment=I.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(I.isMeshStandardMaterial?H:b).get(I.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Jt===void 0&&(I.addEventListener("dispose",jt),Jt=new Map,nt.programs=Jt);let Qt=Jt.get(Ut);if(Qt!==void 0){if(nt.currentProgram===Qt&&nt.lightsStateVersion===wt)return ws(I,It),Qt}else It.uniforms=Mt.getUniforms(I),I.onBeforeCompile(It,x),Qt=Mt.acquireProgram(It,Ut),Jt.set(Ut,Qt),nt.uniforms=It.uniforms;const zt=nt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=pt.uniform),ws(I,It),nt.needsLights=Ir(I),nt.lightsStateVersion=wt,nt.needsLights&&(zt.ambientLightColor.value=Z.state.ambient,zt.lightProbe.value=Z.state.probe,zt.directionalLights.value=Z.state.directional,zt.directionalLightShadows.value=Z.state.directionalShadow,zt.spotLights.value=Z.state.spot,zt.spotLightShadows.value=Z.state.spotShadow,zt.rectAreaLights.value=Z.state.rectArea,zt.ltc_1.value=Z.state.rectAreaLTC1,zt.ltc_2.value=Z.state.rectAreaLTC2,zt.pointLights.value=Z.state.point,zt.pointLightShadows.value=Z.state.pointShadow,zt.hemisphereLights.value=Z.state.hemi,zt.directionalShadowMap.value=Z.state.directionalShadowMap,zt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,zt.spotShadowMap.value=Z.state.spotShadowMap,zt.spotLightMatrix.value=Z.state.spotLightMatrix,zt.spotLightMap.value=Z.state.spotLightMap,zt.pointShadowMap.value=Z.state.pointShadowMap,zt.pointShadowMatrix.value=Z.state.pointShadowMatrix),nt.currentProgram=Qt,nt.uniformsList=null,Qt}function Rs(I){if(I.uniformsList===null){const Y=I.currentProgram.getUniforms();I.uniformsList=Sa.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function ws(I,Y){const et=q.get(I);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Cr(I,Y,et,nt,Z){Y.isScene!==!0&&(Y=Nt),C.resetTextureUnits();const xt=Y.fog,wt=nt.isMeshStandardMaterial?Y.environment:null,It=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:vr,Ut=(nt.isMeshStandardMaterial?H:b).get(nt.envMap||wt),Jt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Qt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),zt=!!et.morphAttributes.position,te=!!et.morphAttributes.normal,he=!!et.morphAttributes.color;let Se=Ri;nt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Se=x.toneMapping);const Ee=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,le=Ee!==void 0?Ee.length:0,Xt=q.get(nt),Ue=f.state.lights;if(at===!0&&(ut===!0||I!==T)){const $e=I===T&&nt.id===A;pt.setState(nt,I,$e)}let ue=!1;nt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ue.state.version||Xt.outputColorSpace!==It||Z.isBatchedMesh&&Xt.batching===!1||!Z.isBatchedMesh&&Xt.batching===!0||Z.isBatchedMesh&&Xt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Xt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Xt.instancing===!1||!Z.isInstancedMesh&&Xt.instancing===!0||Z.isSkinnedMesh&&Xt.skinning===!1||!Z.isSkinnedMesh&&Xt.skinning===!0||Z.isInstancedMesh&&Xt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xt.instancingMorph===!1&&Z.morphTexture!==null||Xt.envMap!==Ut||nt.fog===!0&&Xt.fog!==xt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==pt.numPlanes||Xt.numIntersection!==pt.numIntersection)||Xt.vertexAlphas!==Jt||Xt.vertexTangents!==Qt||Xt.morphTargets!==zt||Xt.morphNormals!==te||Xt.morphColors!==he||Xt.toneMapping!==Se||Xt.morphTargetsCount!==le)&&(ue=!0):(ue=!0,Xt.__version=nt.version);let Sn=Xt.currentProgram;ue===!0&&(Sn=Bi(nt,Y,Z));let Qn=!1,nn=!1,fi=!1;const Te=Sn.getUniforms(),Ye=Xt.uniforms;if(J.useProgram(Sn.program)&&(Qn=!0,nn=!0,fi=!0),nt.id!==A&&(A=nt.id,nn=!0),Qn||T!==I){J.buffers.depth.getReversed()?(it.copy(I.projectionMatrix),vp(it),Ep(it),Te.setValue(U,"projectionMatrix",it)):Te.setValue(U,"projectionMatrix",I.projectionMatrix),Te.setValue(U,"viewMatrix",I.matrixWorldInverse);const sn=Te.map.cameraPosition;sn!==void 0&&sn.setValue(U,Bt.setFromMatrixPosition(I.matrixWorld)),At.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Te.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),T!==I&&(T=I,nn=!0,fi=!0)}if(Z.isSkinnedMesh){Te.setOptional(U,Z,"bindMatrix"),Te.setOptional(U,Z,"bindMatrixInverse");const $e=Z.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Te.setValue(U,"boneTexture",$e.boneTexture,C))}Z.isBatchedMesh&&(Te.setOptional(U,Z,"batchingTexture"),Te.setValue(U,"batchingTexture",Z._matricesTexture,C),Te.setOptional(U,Z,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",Z._indirectTexture,C),Te.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",Z._colorsTexture,C));const Ne=et.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&Zt.update(Z,et,Sn),(nn||Xt.receiveShadow!==Z.receiveShadow)&&(Xt.receiveShadow=Z.receiveShadow,Te.setValue(U,"receiveShadow",Z.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Ye.envMap.value=Ut,Ye.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Y.environment!==null&&(Ye.envMapIntensity.value=Y.environmentIntensity),nn&&(Te.setValue(U,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&Pr(Ye,fi),xt&&nt.fog===!0&&ct.refreshFogUniforms(Ye,xt),ct.refreshMaterialUniforms(Ye,nt,L,F,f.state.transmissionRenderTarget[I.id]),Sa.upload(U,Rs(Xt),Ye,C)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Sa.upload(U,Rs(Xt),Ye,C),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Te.setValue(U,"center",Z.center),Te.setValue(U,"modelViewMatrix",Z.modelViewMatrix),Te.setValue(U,"normalMatrix",Z.normalMatrix),Te.setValue(U,"modelMatrix",Z.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const $e=nt.uniformsGroups;for(let sn=0,Qi=$e.length;sn<Qi;sn++){const ti=$e[sn];V.update(ti,Sn),V.bind(ti,Sn)}}return Sn}function Pr(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Ir(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,Y,et){q.get(I.texture).__webglTexture=Y,q.get(I.depthTexture).__webglTexture=et;const nt=q.get(I);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){const et=q.get(I);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0};const Lr=U.createFramebuffer();this.setRenderTarget=function(I,Y=0,et=0){w=I,v=Y,y=et;let nt=!0,Z=null,xt=!1,wt=!1;if(I){const Ut=q.get(I);if(Ut.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(U.FRAMEBUFFER,null),nt=!1;else if(Ut.__webglFramebuffer===void 0)C.setupRenderTarget(I);else if(Ut.__hasExternalTextures)C.rebindTextures(I,q.get(I.texture).__webglTexture,q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const zt=I.depthTexture;if(Ut.__boundDepthTexture!==zt){if(zt!==null&&q.has(zt)&&(I.width!==zt.image.width||I.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(I)}}const Jt=I.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(wt=!0);const Qt=q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qt[Y])?Z=Qt[Y][et]:Z=Qt[Y],xt=!0):I.samples>0&&C.useMultisampledRTT(I)===!1?Z=q.get(I).__webglMultisampledFramebuffer:Array.isArray(Qt)?Z=Qt[et]:Z=Qt,R.copy(I.viewport),O.copy(I.scissor),B=I.scissorTest}else R.copy($).multiplyScalar(L).floor(),O.copy(lt).multiplyScalar(L).floor(),B=dt;if(et!==0&&(Z=Lr),J.bindFramebuffer(U.FRAMEBUFFER,Z)&&nt&&J.drawBuffers(I,Z),J.viewport(R),J.scissor(O),J.setScissorTest(B),xt){const Ut=q.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,et)}else if(wt){const Ut=q.get(I.texture),Jt=Y;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,et,Jt)}else if(I!==null&&et!==0){const Ut=q.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,et)}A=-1},this.readRenderTargetPixels=function(I,Y,et,nt,Z,xt,wt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It){J.bindFramebuffer(U.FRAMEBUFFER,It);try{const Ut=I.texture,Jt=Ut.format,Qt=Ut.type;if(!At.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-nt&&et>=0&&et<=I.height-Z&&U.readPixels(Y,et,nt,Z,$t.convert(Jt),$t.convert(Qt),xt)}finally{const Ut=w!==null?q.get(w).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(I,Y,et,nt,Z,xt,wt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It){const Ut=I.texture,Jt=Ut.format,Qt=Ut.type;if(!At.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-nt&&et>=0&&et<=I.height-Z){J.bindFramebuffer(U.FRAMEBUFFER,It);const zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(Y,et,nt,Z,$t.convert(Jt),$t.convert(Qt),0);const te=w!==null?q.get(w).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,te);const he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xp(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.deleteBuffer(zt),U.deleteSync(he),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,et=0){I.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);const nt=Math.pow(2,-et),Z=Math.floor(I.image.width*nt),xt=Math.floor(I.image.height*nt),wt=Y!==null?Y.x:0,It=Y!==null?Y.y:0;C.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,wt,It,Z,xt),J.unbindTexture()};const Dr=U.createFramebuffer(),Ui=U.createFramebuffer();this.copyTextureToTexture=function(I,Y,et=null,nt=null,Z=0,xt=null){I.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,I=arguments[1],Y=arguments[2],xt=arguments[3]||0,et=null),xt===null&&(Z!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=Z,Z=0):xt=0);let wt,It,Ut,Jt,Qt,zt,te,he,Se;const Ee=I.isCompressedTexture?I.mipmaps[xt]:I.image;if(et!==null)wt=et.max.x-et.min.x,It=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Jt=et.min.x,Qt=et.min.y,zt=et.isBox3?et.min.z:0;else{const Ne=Math.pow(2,-Z);wt=Math.floor(Ee.width*Ne),It=Math.floor(Ee.height*Ne),I.isDataArrayTexture?Ut=Ee.depth:I.isData3DTexture?Ut=Math.floor(Ee.depth*Ne):Ut=1,Jt=0,Qt=0,zt=0}nt!==null?(te=nt.x,he=nt.y,Se=nt.z):(te=0,he=0,Se=0);const le=$t.convert(Y.format),Xt=$t.convert(Y.type);let Ue;Y.isData3DTexture?(C.setTexture3D(Y,0),Ue=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(C.setTexture2DArray(Y,0),Ue=U.TEXTURE_2D_ARRAY):(C.setTexture2D(Y,0),Ue=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);const ue=U.getParameter(U.UNPACK_ROW_LENGTH),Sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Qn=U.getParameter(U.UNPACK_SKIP_PIXELS),nn=U.getParameter(U.UNPACK_SKIP_ROWS),fi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,zt);const Te=I.isDataArrayTexture||I.isData3DTexture,Ye=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){const Ne=q.get(I),$e=q.get(Y),sn=q.get(Ne.__renderTarget),Qi=q.get($e.__renderTarget);J.bindFramebuffer(U.READ_FRAMEBUFFER,sn.__webglFramebuffer),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let ti=0;ti<Ut;ti++)Te&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,q.get(I).__webglTexture,Z,zt+ti),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,q.get(Y).__webglTexture,xt,Se+ti)),U.blitFramebuffer(Jt,Qt,wt,It,te,he,wt,It,U.DEPTH_BUFFER_BIT,U.NEAREST);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||q.has(I)){const Ne=q.get(I),$e=q.get(Y);J.bindFramebuffer(U.READ_FRAMEBUFFER,Dr),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ui);for(let sn=0;sn<Ut;sn++)Te?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.__webglTexture,Z,zt+sn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,Z),Ye?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.__webglTexture,xt,Se+sn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$e.__webglTexture,xt),Z!==0?U.blitFramebuffer(Jt,Qt,wt,It,te,he,wt,It,U.COLOR_BUFFER_BIT,U.NEAREST):Ye?U.copyTexSubImage3D(Ue,xt,te,he,Se+sn,Jt,Qt,wt,It):U.copyTexSubImage2D(Ue,xt,te,he,Jt,Qt,wt,It);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ye?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Ue,xt,te,he,Se,wt,It,Ut,le,Xt,Ee.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,xt,te,he,Se,wt,It,Ut,le,Ee.data):U.texSubImage3D(Ue,xt,te,he,Se,wt,It,Ut,le,Xt,Ee):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,te,he,wt,It,le,Xt,Ee.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,te,he,Ee.width,Ee.height,le,Ee.data):U.texSubImage2D(U.TEXTURE_2D,xt,te,he,wt,It,le,Xt,Ee);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qn),U.pixelStorei(U.UNPACK_SKIP_ROWS,nn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fi),xt===0&&Y.generateMipmaps&&U.generateMipmap(Ue),J.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,et=null,nt=null,Z=0){return I.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,I=arguments[2],Y=arguments[3],Z=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,et,nt,Z)},this.initRenderTarget=function(I){q.get(I).__webglFramebuffer===void 0&&C.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?C.setTextureCube(I,0):I.isData3DTexture?C.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?C.setTexture2DArray(I,0):C.setTexture2D(I,0),J.unbindTexture()},this.resetState=function(){v=0,y=0,w=null,J.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Pi={MAX_DPR:1.5,MAX_DT:.05,MAX_BLOOD_PARTICLES:1200,MAX_DEBRIS_PIECES:160,MAX_UI_STROKES:4096},qt={LANE_WIDTH:3.4,CURB_X:8.3,SIDEWALK_OUTER_X:11.6,LANE_CENTERS:[-5.1,-1.7,1.7,5.1],START_LANE_X:5.1,SEGMENT_LENGTH:12},Yt={NARROW_1X1:{id:"NARROW_1X1",curbX:4.2,sidewalkOuterX:7.4,buildingX:8,asphaltHalfWidth:3.4,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:null,rightParkingX:null,roadClass:1,hasDashedLaneDividers:!1},WIDE_PARKING:{id:"WIDE_PARKING",curbX:6,sidewalkOuterX:9.4,buildingX:10,asphaltHalfWidth:6,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:-4.82,rightParkingX:4.82,roadClass:2,hasDashedLaneDividers:!1},WIDE_2X2:{id:"WIDE_2X2",curbX:8.3,sidewalkOuterX:11.6,buildingX:12.2,asphaltHalfWidth:6.8,oncomingLaneXs:[-5.1,-1.7],forwardLaneXs:[1.7,5.1],leftParkingX:null,rightParkingX:null,roadClass:2,hasDashedLaneDividers:!0}},kt={PLAYER_HALF_WIDTH:.86,PLAYER_HALF_LENGTH:1.92,MAX_SPEED_KMH:165,MAX_SPEED_MS:165/3.6,NPC_MAX_SPEED_MS:50/3.6,BRAKE_DECEL_MS2:20.5,BICYCLE:{MASS_KG:1085,LF_M:1.03,LR_M:1.42,IZ_KGM2:1580,CG_HEIGHT_M:.54,MU_FRONT:1.02,MU_REAR:1.09,PACEJKA_B_FRONT:10.2,PACEJKA_B_REAR:15.8,PACEJKA_C:1.32,WHEEL_RADIUS_M:.305,MAX_YAW_RAD:.42,DRIFT_MAX_YAW_RAD:.84,AUTO_STRAIGHT_KD:.55},GEARS:[{maxKmh:28,accelMs2:3.9},{maxKmh:56,accelMs2:3.1},{maxKmh:86,accelMs2:2.45},{maxKmh:114,accelMs2:1.9},{maxKmh:165,accelMs2:.94}],SHIFT_PAUSE_SEC:.46},qn={FOG_DENSITY_BASE:.0085,FOG_DENSITY_KICK_DROP:.0024,WIREFRAME_THICKNESS:1.35,TECHNO_BPM:142},oi={SEGMENTS:7,INITIAL:3/7,DRAIN_PER_SEC:1/7,GAIN_PER_POINT:1/7,CRITICAL_THRESHOLD:1/7,LOW_THRESHOLD:2/7,MED_THRESHOLD:4/7},Q={WHITE:15923199,HEADLIGHT:16774064,METAL_POLE:9348286,RAILWAY_SLEEPER:5003368,SIGNAL_RED:16720448,SIGNAL_RED_CRUISE:12064816,SIGNAL_RED_DIM:3869716,SIGNAL_RED_GLOW_FILL:11012640,REFLECTOR_RED:8722474,SIGNAL_AMBER:16763938,SIGNAL_AMBER_DIM:3812874,SIGNAL_AMBER_GLOW_FILL:9400330,SIGNAL_GREEN:2293606,SIGNAL_GREEN_DIM:669720,SIGNAL_GREEN_GLOW_FILL:753714,SWIFT_GREEN:2293606,SWIFT_GRILLE:1920308,SWIFT_GLASS:5822719,SWIFT_L_BLUE:2002175,SWIFT_WHITE:15923199,SWIFT_WHEEL:15003644,SWIFT_HEADLIGHT:16774064,SWIFT_PLATE:12767456,NPC_GLASS:4754088,NPC_PLATE_WHITE:9083568,NPC_PLATE_BLUE:2910392,TRAIN_BODY_GREEN:1609538,TRAIN_YELLOW:14271076,TRAIN_BOGIE:9348286,ZABKA_GREEN:1363032,ZABKA_YELLOW:16763938,POCZTA_RED:16720448,POCZTA_YELLOW:16763938,COURIER_UBER:1488986,COURIER_PYSZNE:16742436,COURIER_WOLT:2271487,FOOD_CRUST:16751164,FOOD_CHEESE:16768307,FOOD_RED:16720448,FOOD_LETTUCE:2293606,FOOD_MEAT:12869168,FOOD_RICE:15923199,FOOD_SALMON:16739146,FOOD_NORI:2013300,BLOOD_BRIGHT:16716344,BLOOD_DARK:12060196},wc=7,Cc=[{id:"ARCADE",name:"NOCNY ARCADE",curb:3501192,sideRoad:4611194,lineSolid:15134714,busZigzag:16763938,cityKamienica:[3560060,4087692,3100788],cityPrl:[2437984,2899310,2240342],npcCars:[6590650,8030392,5936294,9216184,7110836,9873598],npcWheel:8361132,kukuShirt:[16727438,16742436,16765994,16730698,16753190,16737973,16446184],kukuPants:[9076082,13612164,7235704,10127510,11049868],kukuAccent:[16446184,16742436,16765994,16727438,16732754],kukuScooter:[16769126,16749645,16737955,15919324,13950182],uiWhite:15923199,uiCyan:5822719,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"VECTREX",name:"NEO-VECTREX",curb:8161174,sideRoad:5463145,lineSolid:15923199,busZigzag:16763938,cityKamienica:[5660782,6582400,5002852],cityPrl:[3554632,4212822,3028288],npcCars:[13292770,11977426,14410992,11056324,12766683,15002871],npcWheel:9477291,kukuShirt:[16763938,16750874,16769101,16742164,16757794,16766520,16446694],kukuPants:[7239040,8752537,6054766,10002605,8028815],kukuAccent:[16763938,16750874,16769101,15923199,16742164],kukuScooter:[16763938,16750874,16769101,14476526,15923199],uiWhite:16054783,uiCyan:13688040,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"SODIUM_NIGHT",name:"SODOWE LATARNIE",curb:10252862,sideRoad:7034946,lineSolid:16773334,busZigzag:16758835,cityKamienica:[8017456,9200696,7097386],cityPrl:[5129016,6049602,4471344],npcCars:[11450048,10134704,12765908,9213604,11976392,13686494],npcWheel:8818328,kukuShirt:[2155775,16726200,3713279,13127167,6090495,16735446,15398655],kukuPants:[5073817,5927052,4611456,7110560,5273236],kukuAccent:[2155775,16726200,3713279,15398655,13127167],kukuScooter:[2418431,16729282,5027071,13919999,15135999],uiWhite:16774372,uiCyan:2417919,uiGreen:2293606,uiRed:16721986,uiAmber:16758835}];let Jc=0;function Ra(){return Jc}function Li(){return Cc[Jc]??Cc[0]}function HS(i){const t=Cc.length;return Jc=(i%t+t)%t,Li()}const Lf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class wr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const GS=new Zc(-1,1,1,-1,0,1);class WS extends cn{constructor(){super(),this.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tn([0,2,0,0,2,0],2))}}const zS=new WS;class $c{constructor(t){this._mesh=new _t(zS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,GS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class VS extends wr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_o.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $c(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hu extends wr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class XS extends wr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class YS{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new oe);this._width=n.width,this._height=n.height,e=new Jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new VS(Lf),this.copyPass.material.blending=bi,this.clock=new nm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}hu!==void 0&&(o instanceof hu?n=!0:o instanceof XS&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class KS extends wr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Kt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const ZS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Tr extends wr{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new oe(t.x,t.y):new oe(256,256),this.clearColor=new Kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Jn(r,o,{type:wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Jn(r,o,{type:wi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new Jn(r,o,{type:wi});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=ZS;this.highPassUniforms=_o.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new tt(1,1,1),new tt(1,1,1),new tt(1,1,1),new tt(1,1,1),new tt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Lf;this.copyUniforms=_o.clone(h.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ta,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Kt,this.oldClearAlpha=1,this.basic=new Ua,this.fsQuad=new $c(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Tr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Tr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Tr.BlurDirectionX=new oe(1,0);Tr.BlurDirectionY=new oe(0,1);const qS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class JS extends wr{constructor(){super();const t=qS;this.uniforms=_o.clone(t.uniforms),this.material=new jp({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $c(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$d?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $S{renderer;scene;camera;uiScene;uiCamera;container;composer;bloomPass;postConfig={enabled:!1,bloomStrength:.35,bloomRadius:.25,bloomThreshold:.85};width=1;height=1;uiHalfH=50;uiHalfW=88.89;aspect=16/9;onResizeCallback=null;constructor(t){this.container=t,this.renderer=new kS({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(0,1),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Cn,this.renderer.toneMapping=Ri,t.appendChild(this.renderer.domElement),this.scene=new Dh,this.scene.background=new Kt(0),this.camera=new kn(54,16/9,.1,245),this.uiScene=new Dh,this.uiCamera=new Zc(-88.89,88.89,50,-50,-100,100),this.uiCamera.position.set(0,0,10),this.composer=new YS(this.renderer);const e=new KS(this.scene,this.camera);this.composer.addPass(e),this.bloomPass=new Tr(new oe(320,180),this.postConfig.bloomStrength,this.postConfig.bloomRadius,this.postConfig.bloomThreshold),this.bloomPass.enabled=!1,this.composer.addPass(this.bloomPass);const n=new JS;this.composer.addPass(n),window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleResize),window.visualViewport?.addEventListener("resize",this.handleResize),this.handleResize()}setResizeCallback(t){this.onResizeCallback=t,t(this.uiHalfW,this.uiHalfH,this.aspect)}setPostProcessing(t){this.postConfig.enabled=t,this.bloomPass.enabled=t}isPostProcessingEnabled(){return this.postConfig.enabled}render(){this.postConfig.enabled?(this.renderer.autoClear=!0,this.composer.render(),this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera)):(this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera))}getDrawCallCount(){return this.renderer.info.render.calls}resize(){this.handleResize()}dispose(){window.removeEventListener("resize",this.handleResize),window.removeEventListener("orientationchange",this.handleResize),window.visualViewport?.removeEventListener("resize",this.handleResize),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}handleResize=()=>{const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&e===this.height)return;this.width=t,this.height=e,this.aspect=t/e;const n=Math.min(window.devicePixelRatio||1,Pi.MAX_DPR);if(this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=this.aspect,this.aspect<1){const s=Math.tan(Ac.degToRad(27)),r=Math.pow(1/Math.max(.4,this.aspect),.65),o=Ac.radToDeg(2*Math.atan(s*r));this.camera.fov=Math.min(82,o)}else this.camera.fov=54;this.camera.updateProjectionMatrix(),this.uiHalfH=50,this.uiHalfW=this.uiHalfH*this.aspect,this.uiCamera.left=-this.uiHalfW,this.uiCamera.right=this.uiHalfW,this.uiCamera.top=this.uiHalfH,this.uiCamera.bottom=-this.uiHalfH,this.uiCamera.updateProjectionMatrix(),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.setSize(Math.max(1,Math.floor(t*.5)),Math.max(1,Math.floor(e*.5))),this.onResizeCallback&&this.onResizeCallback(this.uiHalfW,this.uiHalfH,this.aspect)}}function Df(i=typeof window<"u"?window.location.search:""){if(!i)return null;const t=new URLSearchParams(i).get("touch");return t==="1"||t==="true"?!0:t==="0"||t==="false"?!1:null}function Nf(){const i=Df();return i!==null?i:typeof window>"u"?!1:!!window.matchMedia?.("(pointer: coarse)").matches}function jS(){return typeof window>"u"?!1:navigator.standalone===!0?!0:!!(window.matchMedia?.("(display-mode: fullscreen)").matches||window.matchMedia?.("(display-mode: standalone)").matches)}function QS(){if(typeof document>"u")return!1;const i=document,t=document.documentElement,e=!!(i.fullscreenEnabled||i.webkitFullscreenEnabled),n=typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function";return e&&n}class tM{isSupported;isFs=!1;autoFullscreenDone=!1;onChangeCallback=null;constructor(){this.isSupported=!jS()&&QS(),this.isFs=this.readFullscreenState(),typeof document<"u"&&(document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange)),this.isSupported&&Nf()&&typeof window<"u"?window.addEventListener("touchend",this.onFirstTouchEnd,{passive:!0}):this.autoFullscreenDone=!0}isFullscreen(){return this.isFs}setChangeCallback(t){this.onChangeCallback=t}toggle(){this.isSupported&&(this.consumeAutoFullscreen(),this.readFullscreenState()?this.exit():this.enter())}enter(){if(!this.isSupported||typeof document>"u")return;const t=document.documentElement;try{if(typeof t.requestFullscreen=="function"){const e=t.requestFullscreen({navigationUI:"hide"});e&&typeof e.catch=="function"&&e.catch(()=>{try{const n=t.requestFullscreen();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}});return}if(typeof t.webkitRequestFullscreen=="function"){const e=t.webkitRequestFullscreen();e&&typeof e.catch=="function"&&e.catch(()=>{})}}catch{}}exit(){if(typeof document>"u")return;const t=document;try{if(typeof t.exitFullscreen=="function"){const e=t.exitFullscreen();e&&typeof e.catch=="function"&&e.catch(()=>{});return}if(typeof t.webkitExitFullscreen=="function"){const e=t.webkitExitFullscreen();e&&typeof e.catch=="function"&&e.catch(()=>{})}}catch{}}dispose(){this.consumeAutoFullscreen(),typeof document<"u"&&(document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange))}consumeAutoFullscreen(){this.autoFullscreenDone||(this.autoFullscreenDone=!0,typeof window<"u"&&window.removeEventListener("touchend",this.onFirstTouchEnd))}readFullscreenState(){if(typeof document>"u")return!1;const t=document;return!!(t.fullscreenElement||t.webkitFullscreenElement)}onFirstTouchEnd=()=>{this.autoFullscreenDone||(this.consumeAutoFullscreen(),this.readFullscreenState()||this.enter())};onFullscreenChange=()=>{const t=this.readFullscreenState();t!==this.isFs&&(this.isFs=t,this.onChangeCallback&&this.onChangeCallback(t))}}const eM=new Set(["Shift","Control","Alt","Meta"]);class nM{target;keysDown=new Set;activeTouches=new Map;uiButtons=[];buttonCount=0;clickedButtons=[];pressedKeysQueue=[];uiHalfW=88.89;uiHalfH=50;forcedTouch;isTouchMode;hasBrakeZone=!1;brakeZoneRect={id:"brake",cx:0,cy:0,width:0,height:0};anyGestureCallback=null;buttonGestureCallback=null;keyGestureCallback=null;snapshot={steer:0,braking:!1,isTouchMode:!1};constructor(t){this.target=t,this.forcedTouch=Df(),this.isTouchMode=Nf(),this.snapshot.isTouchMode=this.isTouchMode,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("touchstart",this.onTouchStart,{passive:!0}),this.target.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}setGestureUnlockCallback(t){this.anyGestureCallback=t}setUserGestureHandlers(t,e){this.buttonGestureCallback=t,this.keyGestureCallback=e}setUiBounds(t,e){this.uiHalfW=t,this.uiHalfH=e}clearButtons(){this.buttonCount=0}registerButton(t,e,n,s,r){const o=this.uiButtons[this.buttonCount];o?(o.id=t,o.cx=e,o.cy=n,o.width=s,o.height=r):this.uiButtons.push({id:t,cx:e,cy:n,width:s,height:r}),this.buttonCount++}setBrakeZoneRect(t,e,n,s){this.brakeZoneRect.cx=t,this.brakeZoneRect.cy=e,this.brakeZoneRect.width=n,this.brakeZoneRect.height=s,this.hasBrakeZone=!0}clearBrakeZone(){this.hasBrakeZone=!1}update(){let t=0;(this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"))&&(t-=1),(this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"))&&(t+=1);let e=this.keysDown.has("Space");if(this.activeTouches.size>0){let n=0;for(const s of this.activeTouches.values())s.isBrake?e=!0:n+=s.uiX<0?-1:1;t===0&&n!==0&&(t=n<0?-1:1)}return this.snapshot.steer=t,this.snapshot.braking=e,this.snapshot.isTouchMode=this.isTouchMode,this.snapshot}consumeKey(t){const e=this.pressedKeysQueue.indexOf(t);return e!==-1?(this.pressedKeysQueue.splice(e,1),!0):!1}consumeButton(t){const e=this.clickedButtons.indexOf(t);return e!==-1?(this.clickedButtons.splice(e,1),!0):!1}endFrame(){this.pressedKeysQueue.length=0,this.clickedButtons.length=0}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("touchstart",this.onTouchStart),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}clientToUi(t,e){const n=this.target.getBoundingClientRect(),s=Math.max(1,n.width),r=Math.max(1,n.height),o=(t-n.left)/s*2-1,a=1-(e-n.top)/r*2;return{uiX:o*this.uiHalfW,uiY:a*this.uiHalfH}}hitTest(t,e,n){return Math.abs(e-t.cx)<=t.width*.5&&Math.abs(n-t.cy)<=t.height*.5}onTouchStart=()=>{this.forcedTouch!==!1&&(this.isTouchMode=!0)};onKeyDown=t=>{this.anyGestureCallback&&this.anyGestureCallback();const e=eM.has(t.key),n=t.ctrlKey||t.altKey||t.metaKey;!e&&!n&&this.forcedTouch!==!0&&this.isTouchMode&&(this.isTouchMode=!1,this.activeTouches.clear()),(t.code==="Space"||t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp"||t.code==="ArrowDown")&&t.preventDefault(),this.keysDown.has(t.code)||(this.pressedKeysQueue.push(t.code),!n&&this.keyGestureCallback&&this.keyGestureCallback(t.code)),this.keysDown.add(t.code)};onKeyUp=t=>{this.keysDown.delete(t.code)};onBlur=()=>{this.keysDown.clear(),this.activeTouches.clear()};onPointerDown=t=>{this.anyGestureCallback&&this.anyGestureCallback(),t.pointerType==="touch"&&this.forcedTouch!==!1&&(this.isTouchMode=!0);const{uiX:e,uiY:n}=this.clientToUi(t.clientX,t.clientY);for(let r=0;r<this.buttonCount;r++){const o=this.uiButtons[r];if(o&&o.id!=="brake"&&this.hitTest(o,e,n)){this.clickedButtons.push(o.id),this.buttonGestureCallback&&this.buttonGestureCallback(o.id);return}}const s=this.hasBrakeZone&&this.hitTest(this.brakeZoneRect,e,n);(t.pointerType==="touch"||s)&&this.activeTouches.set(t.pointerId,{uiX:e,uiY:n,isBrake:s})};onPointerMove=t=>{const e=this.activeTouches.get(t.pointerId);if(!e)return;const{uiX:n,uiY:s}=this.clientToUi(t.clientX,t.clientY);e.uiX=n,e.uiY=s,this.hasBrakeZone&&(e.isBrake=this.hitTest(this.brakeZoneRect,n,s))};onPointerUp=t=>{this.activeTouches.delete(t.pointerId)}}function uu(i){const e=new Float32Array(1024),n=Math.max(1,i),s=Math.PI/180;for(let r=0;r<1024;r++){const o=r*2/1024-1;e[r]=(3+n)*o*20*s/(Math.PI+n*Math.abs(o))}return e}function en(i,t,e,n,s,r,o,a,l){const c=i.createBufferSource();c.buffer=t;const h=i.createBiquadFilter();h.type=o,h.frequency.setValueAtTime(r,n),h.Q.setValueAtTime(a,n);const d=i.createGain(),u=Math.max(.008,s);d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(l,n+Math.min(.004,u*.25)),d.gain.exponentialRampToValueAtTime(1e-4,n+u),d.gain.linearRampToValueAtTime(0,n+u+.005),c.connect(h),h.connect(d),d.connect(e);const p=Math.max(0,t.duration-u-.05);c.start(n,Math.random()*p,u+.015)}function Ln(i,t,e,n,s,r){const o=i.createOscillator(),a=i.createGain(),l=Math.max(.015,s);o.type="sine",o.frequency.setValueAtTime(n,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(r,e+.002),a.gain.exponentialRampToValueAtTime(1e-4,e+l),a.gain.linearRampToValueAtTime(0,e+l+.005),o.connect(a),a.connect(t),o.start(e),o.stop(e+l+.012)}function iM(i,t,e){const n=i.currentTime+.002;Ln(i,t,n,2350,.032,.22),en(i,e,t,n,.018,4200,"highpass",1.2,.16);const s=n+.024;Ln(i,t,s,3950,.042,.3),Ln(i,t,s,1420,.035,.18),en(i,e,t,s,.024,5200,"bandpass",2.4,.26)}function sM(i,t,e,n){const s=i.currentTime+.004;Ln(i,t,s,2850,.018,.24),en(i,e,t,s,.014,4200,"highpass",1.1,.16);const r=i.createWaveShaper();r.curve=n,r.oversample="2x";const o=s+.025,a=6,l=.092,c=i.createBiquadFilter();c.type="highpass",c.frequency.setValueAtTime(135,s),c.Q.setValueAtTime(.7,s),r.connect(c),c.connect(t);for(let p=0;p<a;p++){const m=o+p*l,_=i.createOscillator(),g=i.createOscillator(),f=i.createBiquadFilter(),M=i.createGain(),S=38+p*2.4;_.type="sawtooth",_.frequency.setValueAtTime(S*.92,m),_.frequency.exponentialRampToValueAtTime(S*1.24,m+.038),_.frequency.exponentialRampToValueAtTime(S*.88,m+.084),g.type="triangle",g.frequency.setValueAtTime(S*2,m),g.frequency.exponentialRampToValueAtTime(S*2.55,m+.038),g.frequency.exponentialRampToValueAtTime(S*1.85,m+.084),f.type="lowpass",f.frequency.setValueAtTime(760+p*55,m),f.frequency.exponentialRampToValueAtTime(1320+p*70,m+.038),f.frequency.exponentialRampToValueAtTime(620,m+.084),f.Q.setValueAtTime(1.6,m),M.gain.setValueAtTime(1e-4,m),M.gain.linearRampToValueAtTime(.28,m+.012),M.gain.exponentialRampToValueAtTime(.04,m+.078),M.gain.linearRampToValueAtTime(0,m+.088),_.connect(f),g.connect(f),f.connect(M),M.connect(r),_.start(m),g.start(m),_.stop(m+.092),g.stop(m+.092),en(i,e,t,m,.068,780+p*45,"bandpass",1.7,.14),en(i,e,t,m,.048,1750+p*60,"bandpass",2.2,.085)}const h=o+a*l-.016,d=i.createOscillator(),u=i.createGain();d.type="triangle",d.frequency.setValueAtTime(128,h),d.frequency.exponentialRampToValueAtTime(66,h+.08),u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(.24,h+.01),u.gain.exponentialRampToValueAtTime(1e-4,h+.09),u.gain.linearRampToValueAtTime(0,h+.1),d.connect(u),u.connect(r),d.start(h),d.stop(h+.105),en(i,e,t,h,.085,580,"bandpass",1.2,.18)}function rM(i,t,e){const n=i.currentTime+.002,s=i.createOscillator(),r=i.createGain();s.type="sine",s.frequency.setValueAtTime(210,n),s.frequency.exponentialRampToValueAtTime(52,n+.11),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.52,n+.005),r.gain.exponentialRampToValueAtTime(1e-4,n+.14),r.gain.linearRampToValueAtTime(0,n+.15),s.connect(r),r.connect(t),s.start(n),s.stop(n+.16);const o=i.createBufferSource();o.buffer=e;const a=i.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1450,n),a.frequency.exponentialRampToValueAtTime(340,n+.09),a.Q.setValueAtTime(2.8,n);const l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.55,n+.004),l.gain.exponentialRampToValueAtTime(1e-4,n+.11),l.gain.linearRampToValueAtTime(0,n+.12),o.connect(a),a.connect(l),l.connect(t),o.start(n,Math.random()*.5,.13);const c=n+.014;en(i,e,t,c,.18,2800,"bandpass",1.8,.36);const h=[740,1290,2180,3420];for(let d=0;d<h.length;d++){const u=h[d]??1200,p=c+d*.019;Ln(i,t,p,u,.09+d*.015,.15)}}function oM(i,t,e,n){const s=Math.max(.18,Math.min(1,n)),r=i.currentTime+.002,o=i.createOscillator(),a=i.createGain();o.type="triangle",o.frequency.setValueAtTime(165+s*45,r),o.frequency.exponentialRampToValueAtTime(62,r+.075),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.32*s,r+.004),a.gain.exponentialRampToValueAtTime(1e-4,r+.09),a.gain.linearRampToValueAtTime(0,r+.096),o.connect(a),a.connect(t),o.start(r),o.stop(r+.1),en(i,e,t,r+.008,.075,1900,"bandpass",2.2,.16*s),Ln(i,t,r+.01,980+Math.random()*260,.055,.12*s),Ln(i,t,r+.032,1680+Math.random()*340,.048,.09*s)}function aM(i,t,e,n,s,r){const o=i.currentTime+.002,a=i.createOscillator(),l=i.createGain();a.type="sine",a.frequency.setValueAtTime(r?92:135,o),a.frequency.exponentialRampToValueAtTime(r?24:34,o+(r?.65:.36)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(r?.9:.72,o+.006),l.gain.exponentialRampToValueAtTime(1e-4,o+(r?.75:.42)),l.gain.linearRampToValueAtTime(0,o+(r?.78:.44)),a.connect(l),l.connect(t),a.start(o),a.stop(o+(r?.8:.46));const c=i.createBufferSource();c.buffer=e;const h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(3400,o),h.frequency.exponentialRampToValueAtTime(380,o+(r?.72:.48)),h.Q.setValueAtTime(1.5,o);const d=i.createWaveShaper();d.curve=s;const u=i.createGain(),p=r?.76:.5;u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(r?.72:.58,o+.008),u.gain.exponentialRampToValueAtTime(1e-4,o+p),u.gain.linearRampToValueAtTime(0,o+p+.02),c.connect(h),h.connect(d),d.connect(u),u.connect(t),c.start(o,0,p+.04);const m=[4100,5350,6200,4800,7100,5900];for(let _=0;_<m.length;_++){const g=m[_]??5e3,f=o+.02+_*.032;Ln(i,t,f,g,.075,.11),en(i,e,t,f,.045,g,"bandpass",5,.14)}if(r){const _=o+.06,g=.85,f=[110,138.59,164.81],M=i.createBiquadFilter();M.type="lowpass",M.frequency.setValueAtTime(760,_),M.frequency.exponentialRampToValueAtTime(340,_+g),M.Q.setValueAtTime(2,_);const S=i.createWaveShaper();S.curve=n;const x=i.createGain();x.gain.setValueAtTime(1e-4,_),x.gain.linearRampToValueAtTime(.32,_+.045),x.gain.setValueAtTime(.28,_+g*.65),x.gain.exponentialRampToValueAtTime(1e-4,_+g),x.gain.linearRampToValueAtTime(0,_+g+.02),M.connect(S),S.connect(x),x.connect(t);for(const E of f){const v=i.createOscillator();v.type="sawtooth",v.frequency.setValueAtTime(E,_),v.frequency.linearRampToValueAtTime(E*.965,_+g),v.connect(M),v.start(_),v.stop(_+g+.03)}}}function lM(i,t,e){const n=i.currentTime+.002;en(i,e,t,n,.065,1350,"bandpass",1.6,.56),en(i,e,t,n+.018,.05,2900,"bandpass",2.2,.34);const s=i.createOscillator(),r=i.createGain();s.type="triangle",s.frequency.setValueAtTime(420,n),s.frequency.exponentialRampToValueAtTime(115,n+.075),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.42,n+.003),r.gain.exponentialRampToValueAtTime(1e-4,n+.09),r.gain.linearRampToValueAtTime(0,n+.1),s.connect(r),r.connect(t),s.start(n),s.stop(n+.11),Ln(i,t,n+.01,960,.16,.22),Ln(i,t,n+.015,1840,.12,.14)}function cM(i,t,e){const n=i.currentTime+.002,s=[{freq:880,gain:.24,decay:.44},{freq:1765,gain:.15,decay:.34},{freq:2435,gain:.11,decay:.24},{freq:3290,gain:.07,decay:.16}];for(const r of s)Ln(i,t,n,r.freq,r.decay,r.gain);en(i,e,t,n,.014,4800,"highpass",1,.12)}function hM(i,t,e){const n=i.currentTime+.005,s=.68,r=[174.61,206.5],o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(640,n),o.frequency.exponentialRampToValueAtTime(420,n+s),o.Q.setValueAtTime(1.4,n);const a=i.createWaveShaper();a.curve=e;const l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.22,n+.012),l.gain.setValueAtTime(.19,n+s*.45),l.gain.exponentialRampToValueAtTime(1e-4,n+s),l.gain.linearRampToValueAtTime(0,n+s+.02),o.connect(a),a.connect(l),l.connect(t);for(const c of r){const h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(c,n),h.frequency.linearRampToValueAtTime(c*.985,n+s),h.connect(o),h.start(n),h.stop(n+s+.03)}}const Of=[0,43.65,43.65,51.91,0,43.65,65.41,43.65,0,43.65,58.27,43.65,0,51.91,43.65,38.89],uM=[0,43.65,0,51.91,43.65,0,65.41,58.27,0,43.65,51.91,0,43.65,65.41,58.27,43.65],dM=[0,38.89,38.89,38.89,0,46.25,38.89,51.91,0,38.89,38.89,46.25,0,51.91,46.25,34.65],fM=[Of,uM,dM],Ff=[174.61,0,207.65,174.61,261.63,174.61,0,311.13,174.61,207.65,233.08,0,261.63,207.65,174.61,155.56],pM=[207.65,174.61,0,261.63,207.65,0,311.13,261.63,233.08,174.61,261.63,0,311.13,261.63,207.65,174.61],mM=[155.56,0,155.56,185,233.08,0,155.56,277.18,155.56,185,0,233.08,277.18,233.08,185,138.59],gM=[Ff,pM,mM],_M=[1,.55,.75,.65,1,.55,.7,.9,.8,.6,.95,.6,.85,.7,.75,.9],SM=[.35,.55,0,.75,.35,.5,0,.8,.35,.55,0,.7,.35,.6,0,.85],du=[[174.61,207.65,261.63,311.13],[138.59,174.61,207.65,261.63],[155.56,196,233.08,311.13],[130.81,155.56,196,233.08]],MM=[0,0,43.65,43.65,0,0,43.65,0,0,43.65,0,51.91,0,0,43.65,38.89],xM=[0,0,43.65,0,0,43.65,43.65,0,0,0,51.91,43.65,0,43.65,0,38.89],vM=[0,0,43.65,43.65,0,0,51.91,43.65,0,38.89,0,38.89,0,38.89,43.65,0],EM=[0,0,.95,.55,0,.65,.9,.55,0,.72,.85,.92,0,.7,.82,.68];function TM(i,t,e){const{ctx:n,noiseBuffer:s,stem0Gain:r,stem1Gain:o,stem2Gain:a,kickDrive:l,menuMode:c,menuBassGain:h,menuBassDest:d,menuPercDest:u,menuDroneDuckGain:p,stepDurationSec:m,speedKmh:_,district:g,phase:f,tension:M,loopLevel:S,fireTransitionSweep:x,firePeakFill:E}=i,v=t%16,y=Math.floor(t/16),w=y%4,A=y%8,T=Math.max(0,Math.min(1,M)),R=f==="RELIEF",O=f==="BUILDUP",B=f==="PEAK",N=c||h!==null&&h.gain.value>.005;if(x&&v===0&&o!==null&&s!==null&&PM(n,s,o,e),r!==null){if(v%4===0)AM(n,s,l??r,r,e);else if(v%4===2||v%4===3){const P=c?.35:1,D=(v%4===2?.28:.18)*P,F=g===2?38.89:43.65,L=g===2?34.65:38.89,k=w===3&&v>=12?L:F;yM(n,r,e,m,k,D)}}if(N&&d!==null){if(v%4===0&&p!==null){const k=m*4;p.gain.cancelScheduledValues(e),p.gain.setValueAtTime(.12,e),p.gain.linearRampToValueAtTime(.018,e+.012),p.gain.linearRampToValueAtTime(.145,e+k*.74),p.gain.linearRampToValueAtTime(.12,e+k*.98)}const P=.5-.5*Math.cos(t%128/128*Math.PI*2),D=g===2?.8909:1,L=(w===3?vM:w===2?xM:MM)[v]??0;if(L>0){const k=EM[v]??.75,z=A>=4&&w!==3&&v===11?2:1;LM(n,d,e,m,L*D*z,k,P,z>1.5)}if(s!==null&&(v%4===1||v%4===3)){const k=v%4===1?.24:.19;DM(n,s,d,e,m,k*(.85+P*.3))}u!==null&&((w%2===1&&v===14||w===3&&v===6||A===6&&v===10)&&NM(n,u,e,(v===6?128:106)*D,.26),s!==null&&A>=4&&v%4===2&&en(n,s,u,e,.036,780+P*220,"bandpass",2.8,.055))}if(o!==null&&(_>.5||o.gain.value>.005)){const P=SM[v]??0;if(P>0&&s!==null){const L=(g===1?1.15:1)*(B?1.12:R?.8:1);fu(n,s,o,e,!1,P*.24*L)}if(v%4===2&&s!==null&&fu(n,s,o,e,!0,R?.2:.28),s!==null&&(v===4||v===12)&&(g===1||B||S>0)&&CM(n,s,o,e,B?.24:.17),s!==null&&(O&&w===3&&v>=8||E&&v>=10)){const L=(v-7)/9;en(n,s,o,e,.032,1800+L*2200,"bandpass",2.6,.08+L*.18)}const F=(fM[g]??Of)[v]??0;F>0&&bM(n,o,e,m,F*(w===2?.8909:1),v%2===1,T)}if(a!==null&&(_>=42||a.gain.value>.005)){if(v%2===0&&s!==null&&!(R&&w%2===0)){const k=(v%4===2?.22:.11)*(B?1.18:1);IM(n,s,a,e,k)}g===2&&(O||B)&&(v===6||v===14)&&Ln(n,a,e,v===6?2680:3120,.085,.11);const D=(gM[g]??Ff)[v]??0,F=_M[v]??0;if(D>0&&F>0&&RM(n,a,e,m,D,F*(R?.72:1),w,T,g),v===0||!R&&(v===6||v===11)||B&&v===14||w%2===1&&v===14){const k=du[w]??du[0];if(k!==void 0){const z=g===2?.8909:1,$=(v===0?.24:.17)*(B?1.15:R?.78:1);wM(n,a,e,k,$,z)}}}}function AM(i,t,e,n,s){const r=i.createOscillator(),o=i.createGain();r.type="sine",r.frequency.setValueAtTime(165,s),r.frequency.exponentialRampToValueAtTime(52,s+.042),r.frequency.exponentialRampToValueAtTime(41,s+.24),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.95,s+.003),o.gain.exponentialRampToValueAtTime(.32,s+.085),o.gain.exponentialRampToValueAtTime(1e-4,s+.29),o.gain.linearRampToValueAtTime(0,s+.305),r.connect(o),o.connect(e),r.start(s),r.stop(s+.315),t!==null&&en(i,t,n,s,.011,2100,"bandpass",1.8,.24)}function yM(i,t,e,n,s,r){const o=i.createOscillator(),a=i.createBiquadFilter(),l=i.createGain();o.type="triangle",o.frequency.setValueAtTime(s,e),a.type="lowpass",a.frequency.setValueAtTime(115,e),a.Q.setValueAtTime(1.2,e);const c=n*.95;l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(r,e+.014),l.gain.exponentialRampToValueAtTime(1e-4,e+c),l.gain.linearRampToValueAtTime(0,e+c+.008),o.connect(a),a.connect(l),l.connect(t),o.start(e),o.stop(e+c+.015)}function fu(i,t,e,n,s,r){const o=i.createBufferSource();o.buffer=t;const a=i.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(s?6800:8800,n),a.Q.setValueAtTime(s?1.4:.9,n);const l=i.createGain(),c=s?.145:.038;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(r,n+.002),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.005),o.connect(a),a.connect(l),l.connect(e),o.start(n,Math.random()*1.2,c+.015)}function bM(i,t,e,n,s,r,o){const a=i.createOscillator(),l=i.createBiquadFilter(),c=i.createGain();a.type="sawtooth",a.frequency.setValueAtTime(s,e);const h=.8+o*.45;l.type="lowpass",l.Q.setValueAtTime(r?5.2+o*1.4:3.2,e),l.frequency.setValueAtTime((r?980:620)*h,e),l.frequency.exponentialRampToValueAtTime(140,e+n*.88);const d=n*.9,u=r?.34:.24;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(u,e+.006),c.gain.exponentialRampToValueAtTime(1e-4,e+d),c.gain.linearRampToValueAtTime(0,e+d+.006),a.connect(l),l.connect(c),c.connect(t),a.start(e),a.stop(e+d+.012)}function RM(i,t,e,n,s,r,o,a,l){const c=i.createOscillator(),h=i.createBiquadFilter(),d=i.createGain();c.type=l===1?"square":"sawtooth",c.frequency.setValueAtTime(s,e);const u=1+o*.14,p=.72+a*.65,m=(920+r*1650)*u*p;h.type="lowpass",h.Q.setValueAtTime(l===1?10:8.5,e),h.frequency.setValueAtTime(Math.min(5400,m),e),h.frequency.exponentialRampToValueAtTime(240,e+n*.85);const _=n*.88;d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.16*r,e+.005),d.gain.exponentialRampToValueAtTime(1e-4,e+_),d.gain.linearRampToValueAtTime(0,e+_+.005),c.connect(h),h.connect(d),d.connect(t),c.start(e),c.stop(e+_+.012)}function wM(i,t,e,n,s,r=1){const o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1450,e),o.frequency.exponentialRampToValueAtTime(360,e+.19),o.Q.setValueAtTime(2.4,e);const a=i.createGain(),l=.21;a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.007),a.gain.exponentialRampToValueAtTime(1e-4,e+l),a.gain.linearRampToValueAtTime(0,e+l+.01),o.connect(a),a.connect(t);for(let c=0;c<n.length;c++){const h=(n[c]??174.61)*r,d=i.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(h,e),d.detune.setValueAtTime((c-1.5)*6,e),d.connect(o),d.start(e),d.stop(e+l+.018)}}function CM(i,t,e,n,s){en(i,t,e,n,.025,1350,"bandpass",1.8,s*.75),en(i,t,e,n+.012,.085,1650,"bandpass",1.4,s)}function PM(i,t,e,n){const s=i.createBufferSource();s.buffer=t;const r=i.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(4200,n),r.frequency.exponentialRampToValueAtTime(1400,n+.72),r.Q.setValueAtTime(1.2,n);const o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.24,n+.015),o.gain.exponentialRampToValueAtTime(1e-4,n+.78),o.gain.linearRampToValueAtTime(0,n+.8),s.connect(r),r.connect(o),o.connect(e),s.start(n,Math.random()*.8,.82)}function IM(i,t,e,n,s){const r=i.createBufferSource();r.buffer=t;const o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(7600,n),o.Q.setValueAtTime(2.6,n);const a=i.createGain(),l=.15;a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(s,n+.003),a.gain.exponentialRampToValueAtTime(1e-4,n+l),a.gain.linearRampToValueAtTime(0,n+l+.005),r.connect(o),o.connect(a),a.connect(e),r.start(n,Math.random()*1.2,l+.012),Ln(i,e,n,5420,.09,s*.25)}function LM(i,t,e,n,s,r,o,a){const l=i.createOscillator(),c=i.createOscillator(),h=i.createGain(),d=i.createBiquadFilter(),u=i.createGain();l.type="sawtooth",l.frequency.setValueAtTime(s,e),c.type="sine",c.frequency.setValueAtTime(a?s*.5:s,e),h.gain.setValueAtTime(a?.55:.72,e);const p=(a?210:195+r*155)+o*115;d.type="lowpass",d.Q.setValueAtTime(a?2.8:3.2+o*1.4,e),d.frequency.setValueAtTime(p,e),d.frequency.exponentialRampToValueAtTime(92,e+n*.88);const m=n*(a?.72:.96),_=(a?.22:.34)*r;u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(_,e+.008),u.gain.exponentialRampToValueAtTime(1e-4,e+m),u.gain.linearRampToValueAtTime(0,e+m+.008),l.connect(d),c.connect(h),h.connect(d),d.connect(u),u.connect(t),l.start(e),c.start(e),l.stop(e+m+.015),c.stop(e+m+.015)}function DM(i,t,e,n,s,r){const o=i.createBufferSource();o.buffer=t;const a=i.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(145,n),a.frequency.exponentialRampToValueAtTime(72,n+s*1.05),a.Q.setValueAtTime(2.4,n);const l=i.createGain(),c=s*1.1;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(r,n+.018),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.01),o.connect(a),a.connect(l),l.connect(e),o.start(n,Math.random()*1.1,c+.02)}function NM(i,t,e,n,s){const r=i.createOscillator(),o=i.createBiquadFilter(),a=i.createGain();r.type="triangle",r.frequency.setValueAtTime(n,e),r.frequency.exponentialRampToValueAtTime(n*.48,e+.13),o.type="lowpass",o.frequency.setValueAtTime(290,e),o.Q.setValueAtTime(1.6,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+.16),a.gain.linearRampToValueAtTime(0,e+.17),r.connect(o),o.connect(a),a.connect(t),r.start(e),r.stop(e+.18)}const OM=25,FM=.12,pu=.85,mu=.78,BM=kt.GEARS.map(i=>i.maxKmh);class UM{ctx=null;masterGain=null;compressor=null;musicBus=null;musicUpperFilter=null;stem0Gain=null;stem1Gain=null;stem2Gain=null;kickDrive=null;menuBassGain=null;menuBassFilter=null;menuBassDrive=null;menuDroneOsc1=null;menuDroneOsc2=null;menuDroneLfo=null;menuDroneFilter=null;menuDroneDuckGain=null;ownedIntermediateNodes=[];engineBus=null;sfxBus=null;engineSaw=null;engineTri=null;engineSub=null;engineFilter=null;engineOutGain=null;brakeNoiseSrc=null;brakeMainFilter=null;brakeSquealFilter=null;brakeGain=null;noiseBuffer=null;softDriveCurve=uu(18);hardDriveCurve=uu(65);bpm=qn.TECHNO_BPM;beatDurationSec=60/qn.TECHNO_BPM;stepDurationSec=60/qn.TECHNO_BPM/4;disposed=!1;muted=!1;musicActive=!1;menuMode=!1;schedulerTimer=null;schedulerRunning=!1;musicStartTime=0;nextStepTime=0;currentStep=0;beatIndexOffset=0;fallbackElapsed=0;hasTriggeredFirstBeat=!1;kickEnergy=0;beatIndex=0;barIndex=0;beatPhase=0;beatState={kickEnergy:0,beatIndex:0,barIndex:0,beatPhase:0,bpm:qn.TECHNO_BPM};lastSpeedKmh=0;lastHitSfxTime=-1;lastBumpSfxTime=-1;ignitionElapsedSec=99;lastStem0Target=-1;lastStem1Target=-1;lastStem2Target=-1;lastMenuBassTarget=-1;lastMenuDroneHz=-1;lastUpperCutoff=-1;visibilityBound=!1;appliedDistrict=0;pendingDistrict=0;directorPhase="CRUISE";directorTension=.25;directorLoopLevel=0;lastTransitionSeq=0;pendingTransitionSweep=!1;lastPeakSeq=0;pendingPeakFill=!1;onVisibilityChange=()=>{this.disposed||this.ctx===null||typeof document>"u"||(document.hidden?(this.stopScheduler(),this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})):this.ctx.state!=="running"&&this.ctx.resume().then(()=>{!this.disposed&&this.musicActive&&!this.schedulerRunning&&this.startScheduler()}).catch(()=>{}))};unlock(){if(this.disposed||typeof window>"u")return;if(!this.visibilityBound&&typeof document<"u"&&(document.addEventListener("visibilitychange",this.onVisibilityChange),this.visibilityBound=!0),this.ctx===null){const e=window,n=window.AudioContext??e.webkitAudioContext;if(!n)return;try{this.ctx=new n}catch{return}this.buildAudioGraph(this.ctx)}const t=this.ctx;t.state!=="running"?t.resume().then(()=>{this.disposed||this.musicActive&&!this.schedulerRunning&&this.startScheduler()}).catch(()=>{}):this.musicActive&&!this.schedulerRunning&&this.startScheduler()}setMusicActive(t){if(!(this.disposed||this.musicActive===t)){if(this.musicActive=t,t){if(this.hasTriggeredFirstBeat=!1,this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;if(this.musicBus.gain.setTargetAtTime(mu,e,.06),this.menuBassGain!==null){const n=this.menuMode?.88:0;this.lastMenuBassTarget=n,this.menuBassGain.gain.setTargetAtTime(n,e,.22)}this.ctx.state==="running"&&this.startScheduler()}}else if(this.stopScheduler(),this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(0,e,.08)}}}setMenuMode(t){if(!(this.disposed||this.menuMode===t)&&(this.menuMode=t,this.ctx!==null&&this.menuBassGain!==null)){const e=this.ctx.currentTime,n=this.musicActive&&t?.88:0;this.lastMenuBassTarget=n,this.menuBassGain.gain.setTargetAtTime(n,e,t?.22:.26)}}setMuted(t){if(this.muted=t,this.ctx!==null&&this.masterGain!==null){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(t?0:pu,e,.025)}}isMuted(){return this.muted}update(t,e,n,s,r,o,a=0,l=0){if(this.disposed)return;const c=Math.max(0,Math.min(t,.1)),h=Math.max(0,e);this.lastSpeedKmh=h,this.updateBeatClock(c),this.ignitionElapsedSec<2&&(this.ignitionElapsedSec+=c);const d=this.ctx;if(d===null||d.state!=="running")return;this.musicActive&&(this.schedulerRunning?this.scheduleAhead():this.startScheduler());const u=d.currentTime;this.updateMusicStems(u,h),this.updateEngineSound(u,h,n,s,o,l),this.updateBrakeSound(u,h,r,a)}setDirectorState(t){this.pendingDistrict=t.district,this.directorPhase=t.phase,this.directorTension=t.tension,this.directorLoopLevel=t.loopLevel,t.transitionSeq!==this.lastTransitionSeq&&(this.lastTransitionSeq=t.transitionSeq,t.transitionSeq>0?this.pendingTransitionSweep=!0:(this.appliedDistrict=t.district,this.pendingTransitionSweep=!1)),t.peakSeq!==this.lastPeakSeq&&(this.lastPeakSeq=t.peakSeq,t.peakSeq>0?this.pendingPeakFill=!0:this.pendingPeakFill=!1)}getBeatState(){return this.beatState.kickEnergy=this.kickEnergy,this.beatState.beatIndex=this.beatIndex,this.beatState.barIndex=this.barIndex,this.beatState.beatPhase=this.beatPhase,this.beatState.bpm=this.bpm,this.beatState}playSeatbeltClick(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||iM(t,this.sfxBus,this.noiseBuffer)}playIgnitionStart(){this.ignitionElapsedSec=0;const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||sM(t,this.sfxBus,this.noiseBuffer,this.softDriveCurve)}playKukuriniarzHit(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||t.currentTime-this.lastHitSfxTime<.04||(this.lastHitSfxTime=t.currentTime,rM(t,this.sfxBus,this.noiseBuffer))}playKukuriniarzBump(t=.6){const e=this.getReadyContext();e===null||this.sfxBus===null||this.noiseBuffer===null||e.currentTime-this.lastBumpSfxTime<.04||(this.lastBumpSfxTime=e.currentTime,oM(e,this.sfxBus,this.noiseBuffer,t))}playCrash(t=!1){const e=this.getReadyContext();e===null||this.sfxBus===null||this.noiseBuffer===null||aM(e,this.sfxBus,this.noiseBuffer,this.softDriveCurve,this.hardDriveCurve,t)}playPatienceHorn(){const t=this.getReadyContext();t===null||this.sfxBus===null||hM(t,this.sfxBus,this.softDriveCurve)}playBarrierSnap(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||lM(t,this.sfxBus,this.noiseBuffer)}playRailwayPing(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||cM(t,this.sfxBus,this.noiseBuffer)}dispose(){if(this.disposed)return;this.disposed=!0,this.musicActive=!1,this.stopScheduler();const t=[this.engineSaw,this.engineTri,this.engineSub,this.brakeNoiseSrc,this.menuDroneOsc1,this.menuDroneOsc2,this.menuDroneLfo];for(const n of t)if(n!==null){try{n.stop()}catch{}try{n.disconnect()}catch{}}this.visibilityBound&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.onVisibilityChange),this.visibilityBound=!1);const e=[this.engineFilter,this.engineOutGain,this.brakeMainFilter,this.brakeSquealFilter,this.brakeGain,this.kickDrive,this.menuBassFilter,this.menuBassDrive,this.menuBassGain,this.menuDroneFilter,this.menuDroneDuckGain,this.stem0Gain,this.stem1Gain,this.stem2Gain,this.musicUpperFilter,this.musicBus,this.engineBus,this.sfxBus,this.compressor,this.masterGain,...this.ownedIntermediateNodes];this.ownedIntermediateNodes.length=0;for(const n of e)if(n!==null)try{n.disconnect()}catch{}if(this.ctx!==null){const n=this.ctx;this.ctx=null,n.close().catch(()=>{})}this.engineSaw=null,this.engineTri=null,this.engineSub=null,this.engineFilter=null,this.engineOutGain=null,this.brakeNoiseSrc=null,this.brakeMainFilter=null,this.brakeSquealFilter=null,this.brakeGain=null,this.kickDrive=null,this.menuBassGain=null,this.menuBassFilter=null,this.menuBassDrive=null,this.menuDroneOsc1=null,this.menuDroneOsc2=null,this.menuDroneLfo=null,this.menuDroneFilter=null,this.menuDroneDuckGain=null,this.stem0Gain=null,this.stem1Gain=null,this.stem2Gain=null,this.musicUpperFilter=null,this.musicBus=null,this.engineBus=null,this.sfxBus=null,this.compressor=null,this.masterGain=null,this.noiseBuffer=null}buildAudioGraph(t){const e=Math.floor(t.sampleRate*2),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let W=0;W<e;W++)s[W]=Math.random()*2-1;this.noiseBuffer=n;const r=t.createGain();r.gain.value=this.muted?0:pu;const o=t.createDynamicsCompressor();o.threshold.value=-10,o.knee.value=12,o.ratio.value=6,o.attack.value=.004,o.release.value=.14,r.connect(o),o.connect(t.destination),this.masterGain=r,this.compressor=o;const a=t.createGain();a.gain.value=this.musicActive?mu:0,a.connect(r);const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=16e3,l.Q.value=.85,l.connect(a);const c=t.createGain();c.gain.value=.92,c.connect(a);const h=t.createGain();h.gain.value=0,h.connect(l);const d=t.createGain();d.gain.value=0,d.connect(l),this.musicBus=a,this.musicUpperFilter=l,this.stem0Gain=c,this.stem1Gain=h,this.stem2Gain=d;const u=t.createGain();u.gain.value=.85,u.connect(r),this.engineBus=u;const p=t.createGain();p.gain.value=.95,p.connect(r),this.sfxBus=p;const m=t.createOscillator();m.type="sawtooth",m.frequency.value=30;const _=t.createGain();_.gain.value=.36;const g=t.createOscillator();g.type="triangle",g.frequency.value=60;const f=t.createGain();f.gain.value=.44;const M=t.createOscillator();M.type="sine",M.frequency.value=18;const S=t.createGain();S.gain.value=.42;const x=t.createBiquadFilter();x.type="lowpass",x.frequency.value=210,x.Q.value=2.4;const E=t.createWaveShaper();E.curve=this.softDriveCurve,E.oversample="2x";const v=t.createGain();if(v.gain.value=0,m.connect(_),g.connect(f),M.connect(S),_.connect(x),f.connect(x),S.connect(x),x.connect(E),E.connect(v),v.connect(u),m.start(),g.start(),M.start(),this.engineSaw=m,this.engineTri=g,this.engineSub=M,this.engineFilter=x,this.engineOutGain=v,this.stem0Gain!==null){const W=t.createWaveShaper();W.curve=this.softDriveCurve,W.connect(this.stem0Gain),this.kickDrive=W}const y=t.createGain();y.gain.value=this.musicActive&&this.menuMode?.88:0,y.connect(a);const w=t.createBiquadFilter();w.type="lowpass",w.frequency.value=420,w.Q.value=1.1,w.connect(y);const A=t.createWaveShaper();A.curve=this.softDriveCurve,A.connect(w);const T=t.createOscillator();T.type="sawtooth",T.frequency.value=43.65;const R=t.createGain();R.gain.value=.58;const O=t.createOscillator();O.type="triangle",O.frequency.value=87.31,O.detune.value=7;const B=t.createGain();B.gain.value=.34;const N=t.createBiquadFilter();N.type="lowpass",N.frequency.value=148,N.Q.value=2.6;const P=t.createOscillator();P.type="sine",P.frequency.value=1/11;const D=t.createGain();D.gain.value=54;const F=t.createGain();F.gain.value=.12,T.connect(R),O.connect(B),R.connect(N),B.connect(N),P.connect(D),D.connect(N.frequency),N.connect(F),F.connect(y),T.start(),O.start(),P.start(),this.menuBassGain=y,this.menuBassFilter=w,this.menuBassDrive=A,this.menuDroneOsc1=T,this.menuDroneOsc2=O,this.menuDroneLfo=P,this.menuDroneFilter=N,this.menuDroneDuckGain=F;const L=t.createBufferSource();L.buffer=n,L.loop=!0;const k=t.createBiquadFilter();k.type="bandpass",k.frequency.value=1150,k.Q.value=1.4;const z=t.createGain();z.gain.value=.72;const $=t.createBiquadFilter();$.type="bandpass",$.frequency.value=3150,$.Q.value=11;const lt=t.createGain();lt.gain.value=.28;const dt=t.createGain();dt.gain.value=0,L.connect(k),k.connect(z),z.connect(dt),L.connect($),$.connect(lt),lt.connect(dt),dt.connect(u),L.start(),this.brakeNoiseSrc=L,this.brakeMainFilter=k,this.brakeSquealFilter=$,this.brakeGain=dt,this.ownedIntermediateNodes.push(_,f,S,E,z,lt,R,B,D)}getReadyContext(){return this.disposed||this.ctx===null?null:this.ctx.state!=="running"?(this.ctx.resume().catch(()=>{}),null):this.ctx}startScheduler(){if(this.disposed||this.ctx===null||this.schedulerRunning)return;const t=this.ctx.currentTime;this.beatIndexOffset=this.beatIndex+(this.hasTriggeredFirstBeat?1:0),this.musicStartTime=t+.03,this.nextStepTime=this.musicStartTime,this.currentStep=0,this.schedulerRunning=!0,this.scheduleAhead(),typeof window<"u"&&this.schedulerTimer===null&&(this.schedulerTimer=window.setInterval(()=>{this.scheduleAhead()},OM))}stopScheduler(){this.schedulerRunning=!1,this.schedulerTimer!==null&&typeof window<"u"&&(window.clearInterval(this.schedulerTimer),this.schedulerTimer=null)}scheduleAhead(){const t=this.ctx;if(this.disposed||!this.musicActive||!this.schedulerRunning||t===null||t.state!=="running")return;const e=t.currentTime;for(this.nextStepTime<e-.25&&(this.beatIndexOffset=this.beatIndex+1,this.musicStartTime=e+.02,this.nextStepTime=this.musicStartTime,this.currentStep=0);this.nextStepTime<e+FM;)this.scheduleStep(t,this.currentStep,this.nextStepTime),this.nextStepTime+=this.stepDurationSec,this.currentStep++}scheduleStep(t,e,n){const s=e%16;let r=!1;s===0&&(this.pendingDistrict!==this.appliedDistrict&&(this.appliedDistrict=this.pendingDistrict),this.pendingTransitionSweep&&(r=!0,this.pendingTransitionSweep=!1));const o=this.pendingPeakFill;this.pendingPeakFill&&s===15&&(this.pendingPeakFill=!1),TM({ctx:t,noiseBuffer:this.noiseBuffer,stem0Gain:this.stem0Gain,stem1Gain:this.stem1Gain,stem2Gain:this.stem2Gain,kickDrive:this.kickDrive,menuMode:this.menuMode,menuBassGain:this.menuBassGain,menuBassDest:this.menuBassDrive,menuPercDest:this.menuBassGain,menuDroneDuckGain:this.menuDroneDuckGain,stepDurationSec:this.stepDurationSec,speedKmh:this.lastSpeedKmh,district:this.appliedDistrict,phase:this.directorPhase,tension:this.directorTension,loopLevel:this.directorLoopLevel,fireTransitionSweep:r,firePeakFill:o},e,n)}updateBeatClock(t){if(!this.musicActive){this.kickEnergy*=Math.exp(-t*14),this.kickEnergy<5e-4&&(this.kickEnergy=0);return}const e=this.ctx;if(e!==null&&e.state==="running"&&this.schedulerRunning){const o=e.currentTime-this.musicStartTime;if(o<0){this.kickEnergy*=Math.exp(-t*13.5);return}const a=o/this.beatDurationSec,l=Math.floor(a),c=this.beatIndexOffset+l,h=a-l;!this.hasTriggeredFirstBeat||c>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,c),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,h));return}this.fallbackElapsed+=t;const n=this.fallbackElapsed/this.beatDurationSec,s=Math.floor(n),r=n-s;!this.hasTriggeredFirstBeat||s>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,s),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,r))}updateMusicStems(t,e){if(this.stem0Gain===null||this.stem1Gain===null||this.stem2Gain===null)return;const n=this.musicActive?.92:0,s=this.musicActive&&e>1?.85:0,r=this.musicActive&&e>=50?.78:0,o=this.musicActive&&this.menuMode?.88:0;if(n!==this.lastStem0Target&&(this.lastStem0Target=n,this.stem0Gain.gain.setTargetAtTime(n,t,.12)),s!==this.lastStem1Target&&(this.lastStem1Target=s,this.stem1Gain.gain.setTargetAtTime(s,t,.35)),r!==this.lastStem2Target&&(this.lastStem2Target=r,this.stem2Gain.gain.setTargetAtTime(r,t,.45)),this.menuBassGain!==null&&o!==this.lastMenuBassTarget&&(this.lastMenuBassTarget=o,this.menuBassGain.gain.setTargetAtTime(o,t,o>0?.22:.26)),this.menuDroneOsc1!==null&&this.menuDroneOsc2!==null){const a=this.appliedDistrict===2?38.89:43.65;a!==this.lastMenuDroneHz&&(this.lastMenuDroneHz=a,this.menuDroneOsc1.frequency.setTargetAtTime(a,t,.18),this.menuDroneOsc2.frequency.setTargetAtTime(a*2,t,.18))}if(this.musicUpperFilter!==null){const a=this.directorPhase==="RELIEF"?2800+this.directorTension*3200:this.directorPhase==="PEAK"?17500:6500+this.directorTension*10500;Math.abs(a-this.lastUpperCutoff)>80&&(this.lastUpperCutoff=a,this.musicUpperFilter.frequency.setTargetAtTime(a,t,.28))}}updateEngineSound(t,e,n,s,r,o){if(this.engineSaw===null||this.engineTri===null||this.engineSub===null||this.engineFilter===null||this.engineOutGain===null)return;if(!r){this.ignitionElapsedSec=99,this.engineOutGain.gain.setTargetAtTime(0,t,.08);return}const a=Math.max(1,Math.min(5,Math.round(n))),l=BM[a-1]??kt.MAX_SPEED_KMH,c=Math.max(0,Math.min(1.06,e/l)),h=880,d=5520,u=s&&o>80,p=s&&!u?.86:1;let m=Math.max(360,(h+(c*.78+c*c*.22)*d)*p+o);const _=.56,g=.4;let f=1,M=0;if(this.ignitionElapsedSec<_)f=0;else if(this.ignitionElapsedSec<_+g){const T=(this.ignitionElapsedSec-_)/g,R=T<.22?T/.22:Math.exp(-((T-.22)/.22));m=h+R*880,f=.92+R*.42,M=R*310}const S=Math.max(12,m/60*2),x=s&&!u?.075:.04;this.engineSaw.frequency.setTargetAtTime(S,t,x),this.engineTri.frequency.setTargetAtTime(S*2,t,x),this.engineSub.frequency.setTargetAtTime(S*.5,t,x);const E=Math.max(0,Math.min(1,(m-h)/d)),v=190+E*1180+M,y=s&&!u?v*.52:v;this.engineFilter.frequency.setTargetAtTime(y,t,.05);const w=(.14+E*.12)*f,A=s&&!u?w*.32:w;this.engineOutGain.gain.setTargetAtTime(A,t,s&&!u?.025:.045)}updateBrakeSound(t,e,n,s){if(this.brakeGain===null||this.brakeMainFilter===null||this.brakeSquealFilter===null)return;const r=Math.max(0,Math.min(1,s)),o=n&&e>8,a=r>.08&&e>18;if(o||a){const l=Math.min(1,Math.max(0,(e-8)/85)),c=o?.035+l*.11:0,h=a?r*(.04+l*.065):0,d=Math.max(c,h),u=o?850+l*950:1250+l*800,p=o?2650+l*1100:2950+r*750;this.brakeMainFilter.frequency.setTargetAtTime(u,t,.06),this.brakeSquealFilter.frequency.setTargetAtTime(p,t,.06),this.brakeGain.gain.setTargetAtTime(d,t,.05)}else this.brakeGain.gain.setTargetAtTime(0,t,.045)}}const Ga=`
vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}
`,kM=`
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
`,HM=`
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
${Ga}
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
`;function GM(){return{u_kickPulse:{value:0},u_fogDensity:{value:qn.FOG_DENSITY_BASE},u_thickness:{value:qn.WIREFRAME_THICKNESS},u_resolution:{value:new oe(1280,720)}}}function WM(i,t){i.u_kickPulse.value=t,i.u_fogDensity.value=Math.max(.004,qn.FOG_DENSITY_BASE-t*qn.FOG_DENSITY_KICK_DROP)}function wa(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r=e?.instanced??!1,o=e?.instancedColor??!1,a=e?.doubleSide??!1,l={};r&&(l.WIREFRAME_INSTANCED=1),o&&(l.WIREFRAME_INSTANCED_COLOR=1);const c=new Fe({glslVersion:$i,vertexShader:kM,fragmentShader:HM,defines:l,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_color:{value:new Kt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s}},side:a?Pn:$n,transparent:!1,depthTest:!0,depthWrite:!0});return c.uniforms.u_kickPulse=t.u_kickPulse,c.uniforms.u_fogDensity=t.u_fogDensity,c.uniforms.u_thickness=t.u_thickness,c}const zM=`
out float v_dist;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  v_dist = length(mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`,VM=`
uniform float u_fogDensity;
uniform vec3 u_fillColor;
uniform float u_useFill;

in float v_dist;
out vec4 fragColor;
${Ga}
void main() {
  if (u_useFill < 0.5) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  float fogFactor = exp(-u_fogDensity * v_dist);
  vec3 finalSrgb = clamp(linearToSrgb(u_fillColor), 0.0, 1.0) * fogFactor;
  fragColor = vec4(finalSrgb, 1.0);
}
`,XM=`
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
`,YM=`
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
${Ga}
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
`;function _n(i,t,e=!1,n=!1){const s=new Fe({glslVersion:$i,vertexShader:zM,fragmentShader:VM,uniforms:{u_fogDensity:t.u_fogDensity,u_fillColor:{value:new Kt(i)},u_useFill:{value:n?1:0}},side:e?Pn:$n,transparent:!1,depthTest:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:3});return s.uniforms.u_fogDensity=t.u_fogDensity,s}function Ce(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r=e?.maxDist??0,o={};e?.perInstanceColor&&(o.SDF_PER_INSTANCE_COLOR=1),e?.perInstanceFaceNormal?o.SDF_PER_INSTANCE_FACE_NORMAL=1:e?.faceZ!==void 0&&(o.SDF_FACE_Z=1),e?.blendMax&&(o.SDF_BLEND_MAX=1);const a=new Fe({glslVersion:$i,vertexShader:XM,fragmentShader:YM,defines:o,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Kt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s},u_maxDist:{value:r},u_faceZ:{value:e?.faceZ??1}},side:Pn,transparent:!0,depthTest:!0,depthWrite:!1});return e?.blendMax&&(a.blending=Uc,a.blendEquation=po,a.blendSrc=Ti,a.blendDst=Ti,a.blendEquationAlpha=po,a.blendSrcAlpha=Ti,a.blendDstAlpha=Ti),a.uniforms.u_kickPulse=t.u_kickPulse,a.uniforms.u_fogDensity=t.u_fogDensity,a.uniforms.u_thickness=t.u_thickness,a.uniforms.u_resolution=t.u_resolution,a}const KM=`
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
`,ZM=`
uniform float u_kickPulse;
uniform float u_fogDensity;
uniform vec3 u_color;
uniform float u_kickWeight;

in float v_dist;
#ifdef HULL_PER_VERTEX_COLOR
in vec3 v_color;
#endif
out vec4 fragColor;
${Ga}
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
`;function jc(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r={};e?.perVertexColor&&(r.HULL_PER_VERTEX_COLOR=1);const o=new Fe({glslVersion:$i,vertexShader:KM,fragmentShader:ZM,defines:r,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Kt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s}},side:mn,transparent:!1,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:6});return o.uniforms.u_kickPulse=t.u_kickPulse,o.uniforms.u_fogDensity=t.u_fogDensity,o.uniforms.u_thickness=t.u_thickness,o.uniforms.u_resolution=t.u_resolution,o}const qM=-24,Xo=.03,JM=.36,gu=.64,$M=.45,jM=72,QM=.8,tx=.65,ex=`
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
`,nx=`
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
`;function _u(){if(typeof window>"u")return 720;const i=Math.min(window.devicePixelRatio||1,Pi.MAX_DPR);return Math.max(240,window.innerHeight*i)}class ix{points;maxParticles;geometry;material;positions;velocities;lifeSec;invMaxLife;lifeNorm;sizes;styles;colors;posAttr;lifeAttr;sizeAttr;styleAttr;colorAttr;viewportHeightUniform;brightR;brightG;brightB;darkR;darkG;darkB;writeCursor=0;hasActiveParticles=!1;handleResize=()=>{this.viewportHeightUniform.value=_u()};constructor(t,e=Pi.MAX_BLOOD_PARTICLES){this.maxParticles=Math.max(1,e);const n=new Kt(Q.BLOOD_BRIGHT),s=new Kt(Q.BLOOD_DARK);this.brightR=n.r,this.brightG=n.g,this.brightB=n.b,this.darkR=s.r,this.darkG=s.g,this.darkB=s.b,this.positions=new Float32Array(this.maxParticles*3),this.velocities=new Float32Array(this.maxParticles*3),this.lifeSec=new Float32Array(this.maxParticles),this.invMaxLife=new Float32Array(this.maxParticles),this.lifeNorm=new Float32Array(this.maxParticles),this.sizes=new Float32Array(this.maxParticles),this.styles=new Float32Array(this.maxParticles),this.colors=new Float32Array(this.maxParticles*3),this.posAttr=new ze(this.positions,3),this.lifeAttr=new ze(this.lifeNorm,1),this.sizeAttr=new ze(this.sizes,1),this.styleAttr=new ze(this.styles,1),this.colorAttr=new ze(this.colors,3),this.posAttr.setUsage(Zi),this.lifeAttr.setUsage(Zi),this.sizeAttr.setUsage(Zi),this.styleAttr.setUsage(Zi),this.colorAttr.setUsage(Zi),this.geometry=new cn,this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("aLife",this.lifeAttr),this.geometry.setAttribute("aSize",this.sizeAttr),this.geometry.setAttribute("aStyle",this.styleAttr),this.geometry.setAttribute("aColor",this.colorAttr),this.viewportHeightUniform={value:_u()},this.material=new Fe({glslVersion:$i,vertexShader:ex,fragmentShader:nx,uniforms:{u_fogDensity:t.u_fogDensity,u_kickPulse:t.u_kickPulse,u_thickness:t.u_thickness,u_viewportHeight:this.viewportHeightUniform},depthTest:!0,depthWrite:!1,transparent:!0}),this.material.uniforms.u_fogDensity=t.u_fogDensity,this.material.uniforms.u_kickPulse=t.u_kickPulse,this.material.uniforms.u_thickness=t.u_thickness,this.material.uniforms.u_viewportHeight=this.viewportHeightUniform,this.points=new $p(this.geometry,this.material),this.points.frustumCulled=!1,this.points.visible=!1,typeof window<"u"&&window.addEventListener("resize",this.handleResize,{passive:!0})}spawnSpray(t,e,n,s,r,o,a=jM){const l=Math.min(Math.max(0,a|0),this.maxParticles);if(l===0)return;const c=Math.hypot(r,o),h=c>1e-4?r/c:0,d=c>1e-4?o/c:-1,u=-d,p=h,m=Math.max(4,Math.min(s,42)),_=3.8+m*.68,g=2.8+m*.28,f=this.maxParticles;for(let M=0;M<l;M++){const S=this.writeCursor;this.writeCursor=S+1>=f?0:S+1;const x=S*3,E=(Math.random()-.5)*.48+h*.15,v=(Math.random()-.35)*.55,y=(Math.random()-.5)*.48+d*.15,w=e+v;this.positions[x]=t+E,this.positions[x+1]=w<Xo?Xo:w,this.positions[x+2]=n+y;let A,T,R;if(Math.random()<.78){const N=(Math.random()-.5+(Math.random()-.5))*1.15,P=Math.cos(N),D=Math.sin(N),F=_*(.48+Math.random()*.92);A=(h*P+u*D)*F,R=(d*P+p*D)*F,T=2.4+Math.random()*(5.4+m*.2)}else{const N=Math.random()*Math.PI*2,P=g*(.35+Math.random()*.85),D=m*(.28+Math.random()*.25);A=Math.cos(N)*P+h*D,R=Math.sin(N)*P+d*D,T=2.8+Math.random()*(6+m*.16)}this.velocities[x]=A,this.velocities[x+1]=T,this.velocities[x+2]=R;const O=.65+Math.random()*.95;this.lifeSec[S]=O,this.invMaxLife[S]=1/O,this.lifeNorm[S]=1,this.sizes[S]=.06+Math.random()*.13;const B=.05+Math.random()*.85;this.styles[S]=Math.random()<QM?B:-B,Math.random()<tx?(this.colors[x]=this.brightR,this.colors[x+1]=this.brightG,this.colors[x+2]=this.brightB):(this.colors[x]=this.darkR,this.colors[x+1]=this.darkG,this.colors[x+2]=this.darkB)}this.hasActiveParticles=!0,this.points.visible=!0,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.styleAttr.needsUpdate=!0,this.colorAttr.needsUpdate=!0}update(t,e){if(!this.hasActiveParticles||t<=0)return;const n=t>Pi.MAX_DT?Pi.MAX_DT:t,s=Math.exp(-1.15*n),r=qM*n,o=this.maxParticles,a=this.positions,l=this.velocities,c=this.lifeSec,h=this.invMaxLife,d=this.lifeNorm;let u=!1;for(let p=0;p<o;p++){const m=c[p];if(m===void 0||m<=0)continue;const _=m-n;if(_<=0){c[p]=0,d[p]=0;continue}u=!0,c[p]=_,d[p]=_*(h[p]??1);const g=p*3;let f=(l[g]??0)*s,M=((l[g+1]??0)+r)*s,S=(l[g+2]??0)*s;const x=(a[g]??0)+f*n;let E=(a[g+1]??0)+M*n;const v=(a[g+2]??0)+(S+e)*n;E<Xo&&(E=Xo,M<0&&(M=-M*JM,M<$M&&(M=0)),f*=gu,S*=gu),a[g]=x,a[g+1]=E,a[g+2]=v,l[g]=f,l[g+1]=M,l[g+2]=S}this.hasActiveParticles=u,this.points.visible=u,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0}clear(){this.lifeSec.fill(0),this.lifeNorm.fill(0),this.writeCursor=0,this.hasActiveParticles=!1,this.points.visible=!1,this.lifeAttr.needsUpdate=!0}dispose(){typeof window<"u"&&window.removeEventListener("resize",this.handleResize),this.geometry.dispose(),this.material.dispose()}}const Ml=-24,sx=-13,rx=.38;class ox{root=new de;shared;matCache=new Map;dummyGeo=new cn;sdfFillMat;sdfEdgeMat;pieces=[];cursor=0;constructor(t){this.shared=t,this.sdfFillMat=_n(0,t,!0),this.sdfEdgeMat=Ce(16777215,t,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1.25});for(let e=0;e<Pi.MAX_DEBRIS_PIECES;e++){const n=new _t(this.dummyGeo,this.sdfFillMat);n.visible=!1,this.root.add(n);const s=new de,r=new _t(this.dummyGeo,this.sdfFillMat);r.renderOrder=0;const o=new _t(this.dummyGeo,this.sdfEdgeMat);o.renderOrder=2,o.frustumCulled=!1,s.add(r,o),s.visible=!1,this.root.add(s),this.pieces.push({active:!1,mode:"none",activeObj:null,wireMesh:n,sdfGroup:s,sdfFillMesh:r,sdfEdgeMesh:o,detachedObj:null,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,avx:0,avy:0,avz:0,gravity:Ml,dragRate:0,life:0})}}getMaterial(t){const e=this.matCache.get(t);if(e)return e;const n=wa(t,this.shared,{kickWeight:.5,thicknessScale:1.15});return this.matCache.set(t,n),n}spawnDebris(t,e,n,s,r,o,a=0){const l=Math.hypot(s,r),c=l>1e-4?s/l:0,h=l>1e-4?r/l:-1,d=-h,u=c,p=Math.max(6,Math.min(n,42));for(let m=0;m<o.length;m++){const _=o[m];if(!_)continue;const g=this.claimSlot();let f;_.sdfAsset!==void 0?(g.sdfFillMesh.geometry=_.sdfAsset.fill,g.sdfEdgeMesh.geometry=_.sdfAsset.edges,g.sdfGroup.visible=!0,g.mode="sdf",f=g.sdfGroup):(g.wireMesh.geometry=_.geometry,g.wireMesh.material=this.getMaterial(_.color),g.wireMesh.visible=!0,g.mode="wire",f=g.wireMesh),f.position.set(t+_.offsetX,_.offsetY,e+_.offsetZ);const M=_.isFood===!0,x=Math.random()<.16?(Math.random()-.5)*2:(Math.random()-.5+(Math.random()-.5))*1.05,E=Math.cos(x),v=Math.sin(x),y=_.offsetX*(M?3.2:3.4)+(Math.random()-.5)*(M?2.2:2),w=_.offsetZ*(M?2.4:3.4)+(Math.random()-.5)*(M?1.8:2);if(g.active=!0,g.activeObj=f,g.x=t+_.offsetX,g.y=Math.max(.15,_.offsetY),g.z=e+_.offsetZ,M){const A=3.5+Math.random()*5.2;g.vx=(c*E+d*v)*A+y,g.vy=3.4+Math.random()*2.4,g.vz=a+(h*E+u*v)*A+w,g.rx=Math.random()*Math.PI*2,g.ry=Math.random()*Math.PI*2,g.rz=Math.random()*Math.PI*2,g.avx=h*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,g.avy=(Math.random()-.5)*3.4,g.avz=-c*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,g.gravity=sx,g.dragRate=rx,g.life=3.8+Math.random()*1.2}else{const A=4.2+p*(.46+Math.random()*.44),T=Math.max(0,_.offsetY)*1.1;g.vx=(c*E+d*v)*A+y,g.vy=3.8+T+Math.random()*(5.2+p*.12),g.vz=(h*E+u*v)*A+w,g.rx=Math.random()*Math.PI*2,g.ry=Math.random()*Math.PI*2,g.rz=Math.random()*Math.PI*2,g.avx=h*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,g.avy=(Math.random()-.5)*9.5,g.avz=-c*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,g.gravity=Ml,g.dragRate=.25,g.life=2.6+Math.random()*1.1}}}launchDetachedObject(t,e,n,s,r,o,a){const l=this.claimSlot();t.position.set(e,n,s),this.root.add(t),l.active=!0,l.mode="detached",l.detachedObj=t,l.activeObj=t,l.x=e,l.y=n,l.z=s,l.vx=r,l.vy=o,l.vz=a,l.rx=t.rotation.x,l.ry=t.rotation.y,l.rz=t.rotation.z,l.avx=(Math.random()-.5)*8,l.avy=(Math.random()-.5)*10,l.avz=(Math.random()-.5)*9,l.gravity=Ml,l.dragRate=0,l.life=2.8}update(t,e){for(let n=0;n<this.pieces.length;n++){const s=this.pieces[n];if(!(!s||!s.active||!s.activeObj)){if(s.life-=t,s.life<=0||s.z>14){this.releaseSlot(s);continue}if(s.dragRate>0){const r=Math.exp(-s.dragRate*t);s.vx*=r,s.vz*=r}s.vy+=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=(s.vz+e)*t,s.y<.12&&(s.y=.12,s.vy=-s.vy*.42,s.vx*=.76,s.vz*=.76,s.avx*=.8,s.avy*=.8,s.avz*=.8),s.rx+=s.avx*t,s.ry+=s.avy*t,s.rz+=s.avz*t,s.activeObj.position.set(s.x,s.y,s.z),s.activeObj.rotation.set(s.rx,s.ry,s.rz)}}}clear(){for(let t=0;t<this.pieces.length;t++){const e=this.pieces[t];e&&e.active&&this.releaseSlot(e)}this.cursor=0}dispose(){this.clear(),this.dummyGeo.dispose(),this.sdfFillMat.dispose(),this.sdfEdgeMat.dispose();for(const t of this.matCache.values())t.dispose();this.matCache.clear()}claimSlot(){const t=this.pieces[this.cursor];return this.cursor=(this.cursor+1)%this.pieces.length,t.active&&this.releaseSlot(t),t}releaseSlot(t){t.mode==="wire"?t.wireMesh.visible=!1:t.mode==="sdf"?t.sdfGroup.visible=!1:t.mode==="detached"&&t.detachedObj&&(t.detachedObj.parent===this.root&&this.root.remove(t.detachedObj),t.detachedObj=null),t.mode="none",t.activeObj=null,t.active=!1}}class ot{pos=[];mask=[];addPoly(t,e){const n=t.length;if(n<3)return this;const s=t[0];if(!s)return this;for(let r=1;r<n-1;r++){const o=s,a=t[r],l=t[r+1];if(!a||!l)continue;const c=e?.[r]===!1?1:0,h=r===n-2?e?.[n-1]===!1?1:0:1,d=r===1?e?.[0]===!1?1:0:1;this.pos.push(o[0],o[1],o[2],a[0],a[1],a[2],l[0],l[1],l[2]),this.mask.push(c,h,d,c,h,d,c,h,d)}return this}addBox(t,e,n,s,r,o){const a=s*.5,l=r*.5,c=o*.5,h=[t-a,e-l,n+c],d=[t+a,e-l,n+c],u=[t+a,e+l,n+c],p=[t-a,e+l,n+c],m=[t-a,e-l,n-c],_=[t+a,e-l,n-c],g=[t+a,e+l,n-c],f=[t-a,e+l,n-c];return this.addPoly([h,d,u,p]),this.addPoly([_,m,f,g]),this.addPoly([d,_,g,u]),this.addPoly([m,h,p,f]),this.addPoly([p,u,g,f]),this.addPoly([m,_,d,h]),this}addCylinderX(t,e,n,s,r,o=12){const a=r*.5,l=[],c=[];for(let h=0;h<o;h++){const d=h/o*Math.PI*2,u=e+Math.cos(d)*s,p=n+Math.sin(d)*s;l.push([t-a,u,p]),c.push([t+a,u,p])}for(let h=0;h<o;h++){const d=(h+1)%o,u=l[h],p=c[h],m=c[d],_=l[d];u&&p&&m&&_&&this.addPoly([u,p,m,_])}return this.addPoly(c),this.addPoly([...l].reverse()),this}addCylinderY(t,e,n,s,r,o,a=10){const l=o*.5,c=[],h=[];for(let d=0;d<a;d++){const u=d/a*Math.PI*2,p=Math.cos(u),m=Math.sin(u);c.push([t+p*r,e-l,n+m*r]),h.push([t+p*s,e+l,n+m*s])}for(let d=0;d<a;d++){const u=(d+1)%a,p=c[d],m=c[u],_=h[u],g=h[d];p&&m&&_&&g&&this.addPoly([p,m,_,g])}return this.addPoly(h),this.addPoly([...c].reverse()),this}addDomeY(t,e,n,s,r,o,a=4,l=12,c=1.12){const h=[];for(let u=0;u<=a;u++){const m=u/a*Math.PI*.5,_=u===0?c:1,g=Math.cos(m)*_,f=e+Math.sin(m)*r,M=[];for(let S=0;S<l;S++){const x=S/l*Math.PI*2;M.push([t+Math.cos(x)*s*g,f,n+Math.sin(x)*o*g])}h.push(M)}for(let u=0;u<a;u++){const p=h[u],m=h[u+1];if(!(!p||!m))for(let _=0;_<l;_++){const g=(_+1)%l,f=p[_],M=p[g],S=m[g],x=m[_];f&&M&&S&&x&&this.addPoly([f,M,S,x])}}const d=h[0];return d&&this.addPoly([...d].reverse()),this}addSymmetricLoftZ(t,e){const n=t.map(l=>{const c=[];for(let h=0;h<l.pts.length;h++){const d=l.pts[h];d&&c.push([d[0],d[1],l.z])}for(let h=l.pts.length-2;h>=1;h--){const d=l.pts[h];d&&c.push([-d[0],d[1],l.z])}return c}),s=new Set,r=n[0]?.length??0;if(e&&r>0)for(const l of e)s.add(l),l>0&&l<r&&s.add((r-l)%r);for(let l=0;l<n.length-1;l++){const c=n[l],h=n[l+1];if(!c||!h)continue;const d=c.length;for(let u=0;u<d;u++){const p=(u+1)%d,m=c[u],_=c[p],g=h[p],f=h[u];if(m&&_&&g&&f){const M=Math.abs(_[0])<1e-4&&Math.abs(g[0])<1e-4||s.has(p),S=Math.abs(m[0])<1e-4&&Math.abs(f[0])<1e-4||s.has(u);this.addPoly([m,_,g,f],[!0,!M,!0,!S])}}}const o=n[0],a=n[n.length-1];return o&&this.addPoly([...o].reverse()),a&&this.addPoly(a),this}build(){const t=this.pos.length/9,e=l=>{const c=Math.round((this.pos[l]??0)*1e4),h=Math.round((this.pos[l+1]??0)*1e4),d=Math.round((this.pos[l+2]??0)*1e4);return`${c},${h},${d}`},n=new Set;for(let l=0;l<t;l++){const c=l*9,h=l*9,d=this.mask[h]??0,u=this.mask[h+1]??0,p=this.mask[h+2]??0;d<.5&&(n.add(e(c+3)),n.add(e(c+6))),u<.5&&(n.add(e(c+6)),n.add(e(c))),p<.5&&(n.add(e(c)),n.add(e(c+3)))}const s=new Float32Array(this.mask.length),r=new Map;for(let l=0;l<t;l++){const c=l*9,h=l*9,d=(this.mask[h]??0)>.5?1:0,u=(this.mask[h+1]??0)>.5?1:0,p=(this.mask[h+2]??0)>.5?1:0,m=e(c),_=e(c+3),g=e(c+6),f=n.has(m)?0:2,M=n.has(_)?0:2,S=n.has(g)?0:2,x=d+f,E=u+M,v=p+S;s[h]=x,s[h+1]=E,s[h+2]=v,s[h+3]=x,s[h+4]=E,s[h+5]=v,s[h+6]=x,s[h+7]=E,s[h+8]=v;const y=this.pos[c]??0,w=this.pos[c+1]??0,A=this.pos[c+2]??0,T=this.pos[c+3]??0,R=this.pos[c+4]??0,O=this.pos[c+5]??0,B=this.pos[c+6]??0,N=this.pos[c+7]??0,P=this.pos[c+8]??0,D=T-y,F=R-w,L=O-A,k=B-y,z=N-w,$=P-A,lt=F*$-L*z,dt=L*k-D*$,W=D*z-F*k;for(const at of[m,_,g]){const ut=r.get(at);ut?(ut[0]+=lt,ut[1]+=dt,ut[2]+=W):r.set(at,[lt,dt,W])}}const o=new Float32Array(this.pos.length);for(let l=0;l<this.pos.length;l+=3){const c=r.get(e(l));if(c){const h=Math.hypot(c[0],c[1],c[2])||1;o[l]=c[0]/h,o[l+1]=c[1]/h,o[l+2]=c[2]/h}else o[l+1]=1}const a=new cn;return a.setAttribute("position",new tn(this.pos,3)),a.setAttribute("normal",new ze(o,3)),a.setAttribute("a_edgeMask",new ze(s,3)),a.computeBoundingSphere(),a}buildEdges(){const t=this.pos.length/9,e=d=>{const u=Math.round((this.pos[d]??0)*1e4),p=Math.round((this.pos[d+1]??0)*1e4),m=Math.round((this.pos[d+2]??0)*1e4);return`${u},${p},${m}`},n=new Set,s=[],r=[],o=(d,u)=>{const p=e(d),m=e(u);if(p===m)return;const _=p<m?`${p}|${m}`:`${m}|${p}`;n.has(_)||(n.add(_),s.push(this.pos[d]??0,this.pos[d+1]??0,this.pos[d+2]??0),r.push(this.pos[u]??0,this.pos[u+1]??0,this.pos[u+2]??0))};for(let d=0;d<t;d++){const u=d*9,p=d*9;(this.mask[p]??0)<.5&&o(u+3,u+6),(this.mask[p+1]??0)<.5&&o(u+6,u),(this.mask[p+2]??0)<.5&&o(u,u+3)}const a=s.length/3,l=new ka;l.setAttribute("position",new tn([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("a_p0",new pn(new Float32Array(s),3)),l.setAttribute("a_p1",new pn(new Float32Array(r),3)),l.instanceCount=a;const c=new Di,h=new tt;for(let d=0;d<s.length;d+=3)h.set(s[d]??0,s[d+1]??0,s[d+2]??0),c.expandByPoint(h),h.set(r[d]??0,r[d+1]??0,r[d+2]??0),c.expandByPoint(h);return l.boundingSphere=new Ni,c.isEmpty()||c.getBoundingSphere(l.boundingSphere),l}getRawBuffers(){return{pos:this.pos,mask:this.mask}}}function ae(i){const t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[];let d=!1;for(let f=0;f<i.length;f++)if(i[f]?.faceZ!==void 0){d=!0;break}const u=new Kt,p=new ee;for(let f=0;f<i.length;f++){const M=i[f];if(!M)continue;const{pos:S,mask:x}=M.builder.getRawBuffers(),E=S.length/9;if(E===0)continue;u.setHex(M.colorHex);const v=u.r,y=u.g,w=u.b,A=M.thicknessScale??1,T=M.maxDist??0,R=M.matrix?.elements;let O=0,B=0,N=0;if(M.faceZ!==void 0)if(R){const L=R[8]*M.faceZ,k=R[9]*M.faceZ,z=R[10]*M.faceZ,$=Math.hypot(L,k,z)||1;O=L/$,B=k/$,N=z/$}else N=M.faceZ;if(R){const L=R[0],k=R[1],z=R[2],$=R[4],lt=R[5],dt=R[6],W=R[8],at=R[9],ut=R[10],it=R[12],vt=R[13],Bt=R[14];for(let Tt=0;Tt<S.length;Tt+=3){const Nt=S[Tt]??0,St=S[Tt+1]??0,gt=S[Tt+2]??0;t.push(L*Nt+$*St+W*gt+it,k*Nt+lt*St+at*gt+vt,z*Nt+dt*St+ut*gt+Bt)}}else for(let L=0;L<S.length;L++)t.push(S[L]??0);const P=L=>{const k=Math.round((S[L]??0)*1e4),z=Math.round((S[L+1]??0)*1e4),$=Math.round((S[L+2]??0)*1e4);return`${k},${z},${$}`},D=new Set,F=(L,k)=>{const z=P(L),$=P(k);if(z===$)return;const lt=z<$?`${z}|${$}`:`${$}|${z}`;if(D.has(lt))return;D.add(lt);const dt=S[L]??0,W=S[L+1]??0,at=S[L+2]??0,ut=S[k]??0,it=S[k+1]??0,vt=S[k+2]??0;R?(r.push(R[0]*dt+R[4]*W+R[8]*at+R[12],R[1]*dt+R[5]*W+R[9]*at+R[13],R[2]*dt+R[6]*W+R[10]*at+R[14]),o.push(R[0]*ut+R[4]*it+R[8]*vt+R[12],R[1]*ut+R[5]*it+R[9]*vt+R[13],R[2]*ut+R[6]*it+R[10]*vt+R[14])):(r.push(dt,W,at),o.push(ut,it,vt)),a.push(v,y,w),l.push(A),c.push(T),d&&h.push(O,B,N)};for(let L=0;L<E;L++){const k=L*9,z=L*9;(x[z]??0)<.5&&F(k+3,k+6),(x[z+1]??0)<.5&&F(k+6,k),(x[z+2]??0)<.5&&F(k,k+3)}if(M.silhouette){u.setHex(M.silhouetteColorHex??M.colorHex);const L=u.r,k=u.g,z=u.b,$=new Map;for(let dt=0;dt<E;dt++){const W=dt*9,at=S[W]??0,ut=S[W+1]??0,it=S[W+2]??0,vt=S[W+3]??0,Bt=S[W+4]??0,Tt=S[W+5]??0,Nt=S[W+6]??0,St=S[W+7]??0,gt=S[W+8]??0,U=vt-at,Dt=Bt-ut,mt=Tt-it,At=Nt-at,J=St-ut,st=gt-it,q=Dt*st-mt*J,C=mt*At-U*st,b=U*J-Dt*At;for(const H of[0,3,6]){const G=P(W+H),X=$.get(G);X?(X[0]+=q,X[1]+=C,X[2]+=b):$.set(G,[q,C,b])}}const lt=M.matrix?p.getNormalMatrix(M.matrix).elements:null;for(let dt=0;dt<S.length;dt+=3){const W=S[dt]??0,at=S[dt+1]??0,ut=S[dt+2]??0;R?e.push(R[0]*W+R[4]*at+R[8]*ut+R[12],R[1]*W+R[5]*at+R[9]*ut+R[13],R[2]*W+R[6]*at+R[10]*ut+R[14]):e.push(W,at,ut);const it=$.get(P(dt));if(it){let vt=it[0],Bt=it[1],Tt=it[2];if(lt){const St=lt[0]*vt+lt[3]*Bt+lt[6]*Tt,gt=lt[1]*vt+lt[4]*Bt+lt[7]*Tt,U=lt[2]*vt+lt[5]*Bt+lt[8]*Tt;vt=St,Bt=gt,Tt=U}const Nt=Math.hypot(vt,Bt,Tt)||1;n.push(vt/Nt,Bt/Nt,Tt/Nt)}else n.push(0,1,0);s.push(L,k,z)}}}const m=new cn;m.setAttribute("position",new tn(t,3)),m.computeBoundingSphere();let _=null;e.length>0&&(_=new cn,_.setAttribute("position",new tn(e,3)),_.setAttribute("normal",new tn(n,3)),_.setAttribute("a_color",new tn(s,3)),_.computeBoundingSphere());const g=new ka;return g.setAttribute("position",new tn([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("a_p0",new pn(new Float32Array(r),3)),g.setAttribute("a_p1",new pn(new Float32Array(o),3)),g.setAttribute("a_color",new pn(new Float32Array(a),3)),g.setAttribute("a_thicknessScale",new pn(new Float32Array(l),1)),g.setAttribute("a_maxDist",new pn(new Float32Array(c),1)),d&&g.setAttribute("a_faceNormal",new pn(new Float32Array(h),3)),g.instanceCount=r.length/3,g.boundingSphere=m.boundingSphere?m.boundingSphere.clone():new Ni,{fill:m,hull:_,edges:g,dispose(){m.dispose(),_?.dispose(),g.dispose()}}}function Ma(i,t,e,n,s,r){t.addBox(-.26+.068*.5,r,s,.068,.114,.016),i.addBox(.26-.448*.5,r,s,.448,.114,.016),t.addBox(.26-.068*.5,n,e,.068,.114,.016),i.addBox(-.26+.448*.5,n,e,.448,.114,.016)}function _s(i){return[-i[0],i[1],i[2]]}function Et(i,t,e,n,s,r){i.addPoly([t,e,n,s],r);const o=r?[r[2],r[1],r[0],r[3]]:void 0;i.addPoly([_s(s),_s(n),_s(e),_s(t)],o)}function Re(i,t,e,n,s){i.addPoly([t,e,n],s);const r=s?[s[1],s[0],s[2]]:void 0;i.addPoly([_s(n),_s(e),_s(t)],r)}function ax(i,t){const e=new ot;e.addCylinderX(0,0,0,i,t,15),e.addCylinderX(0,0,0,i*.28,t+.014,10);const n=i*.29,s=i*.88,r=.022,o=(t+.016)*.5;for(let a=0;a<5;a++){const l=a/5*Math.PI*2,c=Math.cos(l),h=Math.sin(l),d=-h*r,u=c*r,p=c*n-d,m=h*n-u,_=c*n+d,g=h*n+u,f=c*s+d,M=h*s+u,S=c*s-d,x=h*s-u,E=[o,p,m],v=[o,_,g],y=[o,f,M],w=[o,S,x],A=[-o,p,m],T=[-o,_,g],R=[-o,f,M],O=[-o,S,x];e.addPoly([E,v,y,w]),e.addPoly([O,R,T,A]),e.addPoly([A,T,v,E]),e.addPoly([T,R,y,v]),e.addPoly([R,O,w,y]),e.addPoly([O,A,E,w])}return e}function Su(i,t,e,n,s,r,o,a,l,c){const h=(S,x)=>[S,t+n*x+r*l,e+s*x+o*l],m=a*.17,_=a*.325,g=a*.82,f=S=>c?S:-S,M=(S,x,E,v,y)=>{const w=h(f(S),E),A=h(f(x),E),T=h(f(x),v),R=h(f(S),v);i.addPoly([w,A,T,R],y)};M(-.076,-.026,m,_,[!0,!1,!1,!0]),M(-.076,-.026,_,g,[!1,!0,!0,!0]),M(-.026,.076,m,_,[!0,!0,!0,!1])}function lx(i){const t=new de,e=new de;t.add(e);const n=[],s=[],r=yt=>(n.push(yt),yt),o=yt=>(s.push(yt),yt),a=new ot,l=new ot,c=new ot,h=new ot,d=new ot,u=new ot,p=new ot,m=new ot,_=new ot,g=new ot,f=new ot,M=[[0,.7,-1.894],[.34,.695,-1.864],[.51,.72,-1.785],[.765,.805,-1.46]],S=[[0,.875,-1.43],[.38,.87,-1.4],[.64,.855,-1.335],[.835,.845,-1.21]],x=[[0,.96,-.96],[.38,.955,-.935],[.66,.94,-.865],[.848,.905,-.82]],E=[[0,1.44,-.26],[.3,1.43,-.23],[.51,1.4,-.165],[.575,1.385,-.135]],v=[[0,1.48,.24],[.31,1.468,.24],[.505,1.432,.24],[.565,1.415,.24]],y=[[0,1.455,.9],[.3,1.445,.885],[.485,1.412,.86],[.542,1.392,.85]],w=[[0,1.405,1.29],[.28,1.395,1.265],[.46,1.365,1.21],[.515,1.35,1.175]],A=[[0,1.03,1.72],[.32,1.025,1.695],[.555,1.015,1.62],[.73,1.005,1.535]];for(let yt=0;yt<3;yt++){const Gt=S[yt],ne=S[yt+1],Ae=M[yt],be=M[yt+1],Hn=yt===2;Gt&&ne&&Ae&&be&&Et(a,Gt,ne,be,Ae,[!1,Hn,!Hn,!1]);const Pe=x[yt],Nn=x[yt+1];Pe&&Nn&&Gt&&ne&&Et(a,Pe,Nn,ne,Gt,[Hn,Hn,!1,!1])}Et(l,E[0],E[1],x[1],x[0],[!1,!1,!0,!1]),Et(l,E[1],E[2],x[2],x[1],[!1,!0,!0,!1]),Et(a,E[2],E[3],x[3],x[2],[!0,!0,!0,!1]);const T=[E,v,y,w];for(let yt=0;yt<T.length-1;yt++){const Gt=T[yt],ne=T[yt+1];if(!Gt||!ne)continue;const Ae=yt===0,be=yt===T.length-2;Et(a,ne[0],ne[1],Gt[1],Gt[0],[be,!1,Ae,!1]),Et(a,ne[1],ne[2],Gt[2],Gt[1],[be,!0,Ae,!1])}Et(l,A[0],A[1],w[1],w[0],[!0,!1,!1,!1]),Et(l,A[1],A[2],w[2],w[1],[!0,!0,!1,!1]),Et(a,A[2],A[3],w[3],w[2],[!0,!0,!0,!1]);const R=[E[3],[.573,1.392,-.04],v[3],[.562,1.412,.34],y[3],[.535,1.38,.96],[.522,1.36,1.11],w[3]],O=[x[3],[.854,.912,-.69],[.862,.946,.24],[.864,.954,.34],[.865,.995,.94],[.856,1.005,1.04],[.785,1.012,1.41],A[3]];Re(a,E[2],R[1],R[0],[!1,!0,!0]),Et(a,v[2],R[2],R[1],E[2],[!1,!0,!1,!0]),Re(a,v[2],R[3],R[2],[!1,!0,!1]),Et(a,y[2],R[4],R[3],v[2],[!1,!0,!1,!0]),Re(a,y[2],R[5],R[4],[!1,!0,!1]),Re(a,y[2],R[6],R[5],[!1,!0,!1]),Et(a,w[2],R[7],R[6],y[2],[!0,!0,!1,!0]);const B=[!1,!0,!1,!0,!1,!0,!1];for(let yt=0;yt<7;yt++){const Gt=O[yt],ne=O[yt+1],Ae=R[yt],be=R[yt+1];if(!(!Gt||!ne||!Ae||!be))if(B[yt])Et(l,ne,Gt,Ae,be,[!0,!0,!1,!0]);else{const Hn=yt>0&&B[yt-1]===!0,Pe=yt<6&&B[yt+1]===!0;Et(a,ne,Gt,Ae,be,[!0,!Hn,!0,!Pe])}}const N=-1.132,P=1.318,D=.61,F=[[.838,.195,-1.48],[.858,.472,-1.445],[.865,.634,-1.265],[.865,.634,-.999],[.858,.472,-.819],[.828,.16,-.785]],L=[[.828,.16,.97],[.858,.472,1.005],[.865,.634,1.185],[.865,.634,1.451],[.858,.472,1.631],[.83,.22,1.665]],k=(yt,Gt)=>{const ne=yt.map(Pe=>[D,Pe[1],Pe[2]]);for(let Pe=0;Pe<yt.length-1;Pe++){const Nn=yt[Pe],Or=yt[Pe+1],lh=ne[Pe],ch=ne[Pe+1];Nn&&Or&&lh&&ch&&Et(c,Nn,Or,ch,lh)}const Ae=[D,.305,Gt];for(let Pe=0;Pe<ne.length-1;Pe++){const Nn=ne[Pe],Or=ne[Pe+1];Nn&&Or&&Re(c,Ae,Nn,Or,[!1,!0,!1])}const be=ne[ne.length-1],Hn=ne[0];be&&Hn&&Re(c,Ae,be,Hn,[!1,!0,!1])};k(F,N),k(L,P);const z=[0,.65,-1.912],$=[.34,.645,-1.878],lt=[.51,.61,-1.805],dt=[.745,.63,-1.625],W=[.835,.65,-1.43],at=[0,.505,-1.922],ut=[.44,.505,-1.858],it=[.555,.505,-1.805],vt=[.77,.495,-1.615],Bt=[0,.34,-1.91],Tt=[.345,.345,-1.874],Nt=[.53,.345,-1.805],St=[.755,.34,-1.62],gt=[0,.275,-1.895],U=[.44,.275,-1.835],Dt=[.735,.275,-1.63],mt=[0,.18,-1.855],At=[.44,.18,-1.805],J=[.72,.185,-1.625];Et(a,M[0],M[1],$,z,[!0,!1,!0,!1]),Et(a,M[1],M[2],lt,$,[!0,!1,!0,!1]),Et(h,M[2],M[3],dt,lt),Et(a,M[3],S[3],W,dt,[!0,!0,!0,!1]),Et(c,z,$,ut,at,[!0,!0,!1,!1]),Et(a,$,lt,it,ut,[!1,!1,!1,!1]),Et(a,lt,dt,vt,it,[!1,!0,!1,!1]),Et(a,dt,W,F[1],vt,[!0,!0,!0,!1]),Et(c,at,ut,Tt,Bt,[!1,!0,!0,!1]),Et(a,ut,it,Nt,Tt,[!1,!1,!1,!1]),Et(a,it,vt,St,Nt,[!1,!0,!1,!1]),Et(a,vt,F[1],F[0],St,[!1,!0,!0,!1]),Et(a,Bt,Tt,U,gt,[!1,!1,!0,!1]),Re(a,Tt,Nt,U,[!1,!1,!1]),Et(a,Nt,St,Dt,U,[!1,!0,!0,!1]),Re(a,St,F[0],Dt,[!1,!0,!1]),Et(c,gt,U,At,mt,[!0,!0,!0,!1]),Et(a,U,Dt,J,At,[!0,!0,!0,!1]),Re(a,Dt,F[0],J,[!1,!0,!0]);const st=[0,.725,1.86],q=[.32,.725,1.852],C=[.535,.725,1.825],b=[.775,.725,1.73],H=[.855,.74,1.555],G=[.825,.96,1.445],X=[0,.56,1.922],K=[.34,.56,1.912],Mt=[.56,.56,1.878],ct=[.79,.555,1.745],ht=[0,.23,1.882],Ht=[.435,.235,1.86],pt=[.64,.24,1.815],Rt=[.78,.235,1.725],Wt=[0,.535,1.872],Zt=[.31,.535,1.865],Ft=[0,.25,1.84],ie=[.395,.25,1.825];Et(a,st,q,A[1],A[0],[!0,!1,!1,!1]),Et(a,q,C,A[2],A[1],[!0,!1,!1,!1]),Et(d,C,b,A[3],A[2]),Et(d,b,H,G,A[3]),Et(a,X,K,q,st,[!0,!1,!0,!1]),Et(a,K,Mt,C,q,[!0,!1,!0,!1]),Et(a,Mt,ct,b,C,[!0,!0,!1,!1]),Et(a,ct,L[4],H,b,[!0,!0,!1,!1]),Et(a,Ft,ie,Zt,Wt,[!0,!0,!0,!1]),Et(a,Wt,Zt,K,X,[!0,!0,!0,!1]),Et(a,ht,Ht,ie,Ft,[!0,!0,!0,!1]),Et(a,ie,Ht,K,Zt,[!0,!0,!0,!0]),Et(a,Ht,pt,Mt,K,[!0,!1,!0,!0]),Et(a,pt,Rt,ct,Mt,[!0,!0,!0,!1]),Et(a,Rt,L[5],L[4],ct,[!0,!0,!0,!1]),Et(a,F[2],F[1],W,S[3],[!0,!0,!0,!1]),Et(a,F[3],F[2],S[3],O[0],[!0,!1,!0,!1]),Et(a,F[4],F[3],O[0],O[1],[!0,!1,!0,!0]);const $t=[.867,.65,-.69],pe=[.867,.67,.24],V=[.867,.68,.34],bt=[.867,.7,.94],rt=[.818,.16,-.69],ft=[.818,.16,.24],Lt=[.818,.16,.34],Pt=[.818,.16,.94];Re(a,$t,F[4],O[1],[!1,!1,!0]),Et(a,rt,F[5],F[4],$t,[!0,!0,!1,!0]),Et(a,pe,$t,O[1],O[2],[!0,!0,!1,!0]),Et(a,V,pe,O[2],O[3],[!0,!1,!0,!1]),Et(a,bt,V,O[3],O[4],[!0,!1,!1,!0]),Et(a,ft,rt,$t,pe,[!0,!0,!0,!0]),Et(a,Lt,ft,pe,V,[!0,!1,!0,!1]),Et(a,Pt,Lt,V,bt,[!0,!1,!0,!0]),Et(a,L[0],Pt,bt,L[1],[!0,!0,!1,!0]);const jt=[.866,.722,1.26];Et(a,L[2],L[1],bt,jt,[!0,!1,!0,!1]),Et(a,L[3],L[2],jt,H,[!0,!1,!0,!1]),Re(a,L[4],L[3],H,[!0,!1,!0]),Et(a,jt,bt,O[4],O[5],[!0,!0,!0,!1]),Re(a,jt,O[5],O[6],[!1,!1,!1]),Et(a,H,jt,O[6],G,[!0,!1,!0,!1]),Re(a,G,O[6],O[7],[!1,!0,!0]);for(const yt of[-1,1])a.addBox(yt*.885,.94,-.68,.065,.032,.052),a.addBox(yt*.965,.975,-.655,.13,.088,.105);p.addPoly([[-.072,.256,1.845],[.072,.256,1.845],[.072,.292,1.849],[-.072,.292,1.849]]);const ve=(yt,Gt)=>{const ne=(1-yt)*(1-Gt)*Ht[0]+yt*(1-Gt)*pt[0]+yt*Gt*Mt[0]+(1-yt)*Gt*K[0],Ae=(1-yt)*(1-Gt)*Ht[1]+yt*(1-Gt)*pt[1]+yt*Gt*Mt[1]+(1-yt)*Gt*K[1],be=(1-yt)*(1-Gt)*Ht[2]+yt*(1-Gt)*pt[2]+yt*Gt*Mt[2]+(1-yt)*Gt*K[2];return[ne,Ae,be+.004]};Et(p,ve(.32,.28),ve(.95,.28),ve(.95,.36),ve(.32,.36)),u.addBox(0,1.388,1.318,.24,.028,.018),Ma(m,g,-1.93,.425,1.872,.42);const Be=yt=>{for(let Gt=0;Gt<T.length-1;Gt++){const ne=T[Gt][0],Ae=T[Gt+1][0];if(yt<=Ae[2]||Gt===T.length-2){const be=(yt-ne[2])/(Ae[2]-ne[2]);return ne[1]+be*(Ae[1]-ne[1])}}return v[0][1]},ge=E[0][2],An=w[0][2],Je=ge+4/7*(An-ge),Dn=.165,bs=.142,yn=.03,ui=Je-bs,Oi=Je+bs,Fi=Be(ui),jn=Be(Oi),di=Be(Je)+.32,Bi=[-Dn,jn,Oi],Rs=[Dn,jn,Oi],ws=[Dn,Fi,ui],Cr=[-Dn,Fi,ui],Pr=[-Dn,di,Je+yn],Ir=[Dn,di,Je+yn],Lr=[Dn,di,Je-yn],Dr=[-Dn,di,Je-yn];_.addPoly([Bi,Rs,Ir,Pr]),_.addPoly([ws,Cr,Dr,Lr]),_.addPoly([Rs,ws,Lr,Ir]),_.addPoly([Cr,Bi,Pr,Dr]),_.addPoly([Pr,Ir,Lr,Dr]),_.addPoly([Cr,ws,Rs,Bi]);const Ui=bs-yn,I=di-jn,Y=Math.hypot(I,Ui),et=I/Y,nt=-Ui/Y,Z=Ui/Y,xt=I/Y,wt=di-Fi,It=Math.hypot(wt,Ui),Ut=wt/It,Jt=Ui/It,Qt=Ui/It,zt=-wt/It,te=5/192,he=.004,Se=Dn-te,Ee=(yt,Gt)=>[yt,jn+et*Gt+Z*he,Oi+nt*Gt+xt*he];g.addPoly([Ee(-Se,te),Ee(Se,te),Ee(Se,Y-te),Ee(-Se,Y-te)]);const le=(yt,Gt)=>[yt,Fi+Ut*Gt+Qt*he,ui+Jt*Gt+zt*he];g.addPoly([le(Se,te),le(-Se,te),le(-Se,It-te),le(Se,It-te)]);const Xt=.008;Su(f,jn,Oi,et,nt,Z,xt,Y,Xt,!0),Su(f,Fi,ui,Ut,Jt,Qt,zt,It,Xt,!1);const Ue=[0,.165,-1.48],ue=[D,.165,-1.48],Sn=[0,.16,-.785],Qn=[D,.16,-.785],nn=[0,.16,.97],fi=[D,.16,.97],Te=[0,.215,1.665],Ye=[D,.215,1.665];Et(a,mt,At,ue,Ue),Re(a,At,J,ue),Re(a,J,F[0],ue),Et(a,Ue,ue,Qn,Sn),Et(a,Sn,Qn,fi,nn),Et(a,Qn,F[5],L[0],fi),Et(a,nn,fi,Ye,Te),Et(a,Te,Ye,Ht,ht),Re(a,Ye,pt,Ht),Re(a,Ye,Rt,pt),Re(a,Ye,L[5],Rt);const Ne=ae([{builder:a,colorHex:Q.SWIFT_GREEN,thicknessScale:1.05,silhouette:!0},{builder:l,colorHex:Q.SWIFT_GLASS,thicknessScale:1,silhouette:!0,silhouetteColorHex:Q.SWIFT_GREEN},{builder:c,colorHex:Q.SWIFT_GRILLE,thicknessScale:.95,maxDist:28},{builder:h,colorHex:Q.SWIFT_HEADLIGHT,thicknessScale:1.15},{builder:p,colorHex:Q.REFLECTOR_RED,thicknessScale:.85,maxDist:22},{builder:m,colorHex:Q.SWIFT_PLATE,thicknessScale:.88,maxDist:26},{builder:_,colorHex:Q.METAL_POLE,thicknessScale:.95},{builder:g,colorHex:Q.SWIFT_L_BLUE,thicknessScale:1.1},{builder:f,colorHex:Q.SWIFT_WHITE,thicknessScale:1.15}]);r(Ne.fill),Ne.hull&&r(Ne.hull),r(Ne.edges);const $e=o(_n(0,i,!1));if(e.add(new _t(Ne.fill,$e)),Ne.hull){const yt=o(jc(16777215,i,{thicknessScale:1.02,perVertexColor:!0})),Gt=new _t(Ne.hull,yt);Gt.renderOrder=1,e.add(Gt)}const sn=o(Ce(16777215,i,{perInstanceColor:!0})),Qi=new _t(Ne.edges,sn);Qi.renderOrder=2,Qi.frustumCulled=!1,e.add(Qi);const ti=(yt,Gt,ne)=>{const Ae=r(yt.build()),be=o(_n(0,i,!1,!0));e.add(new _t(Ae,be));const Hn=r(yt.buildEdges()),Pe=o(Ce(Gt,i,ne)),Nn=new _t(Hn,Pe);return Nn.renderOrder=2,Nn.frustumCulled=!1,e.add(Nn),{fillMat:be,edgeMat:Pe}},Va=ti(d,Q.SIGNAL_RED_CRUISE,{thicknessScale:1.05}),eh=ti(u,Q.SIGNAL_RED_DIM,{kickWeight:.2,thicknessScale:.8}),S0=Va.edgeMat;let nh=null;const ih=yt=>{if(yt===nh)return;nh=yt;const Gt=Va.edgeMat.uniforms.u_color;Gt!==void 0&&Gt.value instanceof Kt&&Gt.value.setHex(yt?Q.SIGNAL_RED:Q.SIGNAL_RED_CRUISE);const ne=Va.edgeMat.uniforms.u_thicknessScale;ne!==void 0&&(ne.value=yt?1.55:1.05);const Ae=eh.edgeMat.uniforms.u_color;Ae!==void 0&&Ae.value instanceof Kt&&Ae.value.setHex(yt?Q.SIGNAL_RED:Q.SIGNAL_RED_DIM);const be=eh.edgeMat.uniforms.u_thicknessScale;be!==void 0&&(be.value=yt?1.45:.8)};ih(!1);const Nr=.305,sh=ax(Nr,.195),M0=r(sh.build()),x0=o(_n(197896,i,!0)),v0=r(sh.buildEdges()),E0=o(Ce(Q.SWIFT_WHEEL,i,{kickWeight:.35,thicknessScale:.88})),rh=[[-.76,Nr,N],[.76,Nr,N],[-.76,Nr,P],[.76,Nr,P]],oh=[],T0=new de,A0=new de,ah=[T0,A0];for(let yt=0;yt<rh.length;yt++){const Gt=rh[yt];if(!Gt)continue;const ne=new _t(M0,x0),Ae=new _t(v0,E0);if(Ae.frustumCulled=!1,ne.add(Ae),yt<2){const be=ah[yt];be.position.set(Gt[0],Gt[1],Gt[2]),be.add(ne),t.add(be)}else ne.position.set(Gt[0],Gt[1],Gt[2]),t.add(ne);oh.push(ne)}return{root:t,bodyGroup:e,wheels:oh,frontWheelPivots:ah,taillightMaterial:S0,setBraking:ih,dispose(){for(const yt of n)yt.dispose();for(const yt of s)yt.dispose()}}}const Bf={0:{halfWidth:.85,halfLength:1.9,wheelRadius:.32,wheelWidth:.19,wheelX:.72,frontAxleZ:-1.18,rearAxleZ:1.18},1:{halfWidth:.9,halfLength:2.28,wheelRadius:.33,wheelWidth:.19,wheelX:.76,frontAxleZ:-1.36,rearAxleZ:1.34},2:{halfWidth:.96,halfLength:2.5,wheelRadius:.35,wheelWidth:.21,wheelX:.81,frontAxleZ:-1.48,rearAxleZ:1.44}},Mu={0:null,1:null,2:null},Pc=new WeakMap;function Qc(i,t){const e=i.length,n=i[0],s=i[e-1];if(!n||!s)return[];if(t<=n.z)return n.pts.map(r=>[r[0],r[1]]);if(t>=s.z)return s.pts.map(r=>[r[0],r[1]]);for(let r=0;r<e-1;r++){const o=i[r],a=i[r+1];if(!(!o||!a)&&t>=o.z&&t<=a.z){const l=a.z-o.z,c=l>1e-6?(t-o.z)/l:0,h=Math.min(o.pts.length,a.pts.length),d=[];for(let u=0;u<h;u++){const p=o.pts[u],m=a.pts[u];p&&m&&d.push([p[0]+(m[0]-p[0])*c,p[1]+(m[1]-p[1])*c])}return d}}return s.pts.map(r=>[r[0],r[1]])}function Uf(i){let t=0,e=-1;for(let n=0;n<i.length;n++){const s=i[n];s&&s[0]>=e&&(e=s[0],t=n)}return t}function Yo(i,t,e){const n=Qc(i,t);if(n.length===0)return 0;const s=Uf(n),r=n[n.length-1],o=n[s];if(!r||!o)return 0;if(e<=1e-5)return r[1];if(e>=o[0])return o[1];for(let a=s;a<n.length-1;a++){const l=n[a],c=n[a+1];if(!(!l||!c)&&e<=l[0]+1e-6&&e>=c[0]-1e-6){const h=l[0]-c[0],d=h>1e-6?(l[0]-e)/h:0;return l[1]+(c[1]-l[1])*d}}return r[1]}function Ko(i,t,e){const n=Qc(i,t);if(n.length===0)return 0;for(let r=0;r<n.length-1;r++){const o=n[r],a=n[r+1];if(!o||!a)continue;const l=Math.min(o[1],a[1]),c=Math.max(o[1],a[1]);if(e>=l-1e-6&&e<=c+1e-6){const h=a[1]-o[1],d=Math.abs(h)>1e-6?(e-o[1])/h:0;return o[0]+(a[0]-o[0])*Math.max(0,Math.min(1,d))}}const s=n[Uf(n)];return s?s[0]:0}function Wr(i,t,e,n,s,r,o,a=.026,l=4){const c=Yo(t,e,0),h=Yo(t,s,0),d=s-e,u=h-c,p=o?d:-d,m=o?-u:u,_=Math.hypot(p,m)||1,g=p/_*a,f=m/_*a,M=[],S=[];for(let x=0;x<=l;x++){const E=-1+2*x/l,v=E*n,y=E*r,w=Yo(t,e,Math.abs(v)),A=Yo(t,s,Math.abs(y));M.push([v,w+g,e+f]),S.push([y,A+g,s+f])}for(let x=0;x<l;x++){const E=M[x],v=M[x+1],y=S[x],w=S[x+1];!E||!v||!y||!w||(o?i.addPoly([v,E,y,w],[!0,x===0,!0,x===l-1]):i.addPoly([E,v,w,y],[!0,x===l-1,!0,x===0]))}}function Vs(i,t,e,n,s,r,o,a,l,c,h=.022){const d=Ko(t,e,o)+h,u=Ko(t,s,a)+h,p=Ko(t,n,l)+h,m=Ko(t,r,c)+h;i.addPoly([[u,a,s],[d,o,e],[p,l,n],[m,c,r]]),i.addPoly([[-d,o,e],[-u,a,s],[-m,c,r],[-p,l,n]])}function cx(i,t,e=10){const n=new ot;n.addCylinderX(0,0,0,i,t,e);const s=t*.5+.004,r=i*.58,o=i*.18,a=i*.07;for(const l of[-1,1]){const c=l*s,h=[];for(let d=0;d<8;d++){const u=d/8*Math.PI*2;h.push([c,Math.cos(u)*o,Math.sin(u)*o])}n.addPoly(l===1?h:[...h].reverse());for(let d=0;d<8;d++){const u=d/8*Math.PI*2,p=(d+1)/8*Math.PI*2,m=[c,Math.cos(u)*r,Math.sin(u)*r],_=[c,Math.cos(p)*r,Math.sin(p)*r],g=[c,Math.cos(p)*(r-.028),Math.sin(p)*(r-.028)],f=[c,Math.cos(u)*(r-.028),Math.sin(u)*(r-.028)];l===1?n.addPoly([m,_,g,f],[!0,!1,!1,!1]):n.addPoly([f,g,_,m],[!1,!1,!0,!1])}for(let d=0;d<4;d++){const u=d/4*Math.PI*2,p=Math.cos(u),m=Math.sin(u),_=-m*a,g=p*a,f=[c,p*o-_,m*o-g],M=[c,p*o+_,m*o+g],S=[c,p*r+_,m*r+g],x=[c,p*r-_,m*r-g];n.addPoly(l===1?[f,M,S,x]:[x,S,M,f])}}return n}function xl(i,t,e,n,s,r){const o=t[0],a=t[t.length-1],l=o.z,c=a.z,h=Nt=>{const gt=Qc(t,Nt)[3]??[n,.9];return[gt[0],gt[1],Nt]};for(let Nt=0;Nt<t.length-1;Nt++){const St=t[Nt],gt=t[Nt+1],U=St.pts.length;for(let Dt=3;Dt<U-1;Dt++){const mt=St.pts[Dt],At=St.pts[Dt+1],J=gt.pts[Dt],st=gt.pts[Dt+1],q=[mt[0],mt[1],St.z],C=[At[0],At[1],St.z],b=[st[0],st[1],gt.z],H=[J[0],J[1],gt.z],G=Math.abs(C[0])<1e-4&&Math.abs(b[0])<1e-4;Et(i,q,C,b,H,[!0,!G,!0,!0])}}const d=e.wheelRadius+.048,u=e.wheelX-e.wheelWidth*.5-.065,p=Nt=>[[n,s,Nt-d],[n,e.wheelRadius+d*.44,Nt-d*.89],[n,e.wheelRadius+d*.94,Nt-d*.34],[n,e.wheelRadius+d*.94,Nt+d*.34],[n,e.wheelRadius+d*.44,Nt+d*.89],[n,s,Nt+d]],m=p(e.frontAxleZ),_=p(e.rearAxleZ),g=(Nt,St)=>{const gt=Nt.map(Dt=>[u,Dt[1],Dt[2]]);for(let Dt=0;Dt<Nt.length-1;Dt++)Et(i,Nt[Dt],Nt[Dt+1],gt[Dt+1],gt[Dt],[!0,!1,!1,!1]);const U=[u,e.wheelRadius,St];for(let Dt=0;Dt<gt.length-1;Dt++)Re(i,U,gt[Dt],gt[Dt+1],[!1,!0,!1]);Re(i,U,gt[gt.length-1],gt[0],[!1,!0,!1])};g(m,e.frontAxleZ),g(_,e.rearAxleZ);const f=[o.pts[1][0],o.pts[1][1],l],M=[o.pts[3][0],o.pts[3][1],l],S=[a.pts[1][0],a.pts[1][1],c],x=[a.pts[3][0],a.pts[3][1],c],E=h(m[0][2]),v=h(m[2][2]),y=h(m[3][2]),w=h(m[5][2]),A=h(_[0][2]),T=h(_[2][2]),R=h(_[3][2]),O=h(_[5][2]);Et(i,m[0],f,M,E,[!0,!0,!0,!1]),Re(i,m[1],m[0],E,[!0,!1,!1]),Et(i,m[2],m[1],E,v,[!0,!1,!0,!1]),Et(i,m[3],m[2],v,y,[!0,!1,!0,!1]),Et(i,m[4],m[3],y,w,[!0,!1,!0,!1]),Re(i,m[5],m[4],w,[!0,!1,!1]);const B=[n,s,r],N=h(r);Et(i,B,m[5],w,N,[!0,!1,!0,!0]),Et(i,_[0],B,N,A,[!0,!0,!0,!1]),Re(i,_[1],_[0],A,[!0,!1,!1]),Et(i,_[2],_[1],A,T,[!0,!1,!0,!1]),Et(i,_[3],_[2],T,R,[!0,!1,!0,!1]),Et(i,_[4],_[3],R,O,[!0,!1,!0,!1]),Re(i,_[5],_[4],O,[!0,!1,!1]),Et(i,S,_[5],O,x,[!0,!1,!0,!0]);const P=[0,o.pts[0][1],l],D=[0,o.pts[3][1],l],F=[0,o.pts[o.pts.length-1][1],l],L=[o.pts[4][0],o.pts[4][1],l];Et(i,D,M,f,P,[!1,!0,!0,!1]),Et(i,F,L,M,D,[!0,!0,!1,!1]);const k=[0,a.pts[0][1],c],z=[0,a.pts[3][1],c],$=[0,a.pts[a.pts.length-1][1],c],lt=[a.pts[4][0],a.pts[4][1],c];Et(i,k,S,x,z,[!0,!0,!1,!1]),Et(i,z,x,lt,$,[!1,!0,!0,!1]);const dt=[0,s,m[0][2]],W=[u,s,m[0][2]],at=[0,s,m[5][2]],ut=[u,s,m[5][2]],it=[0,s,_[0][2]],vt=[u,s,_[0][2]],Bt=[0,s,_[5][2]],Tt=[u,s,_[5][2]];Et(i,P,f,W,dt,[!1,!0,!1,!1]),Re(i,f,m[0],W,[!0,!1,!1]),Et(i,dt,W,ut,at,[!1,!1,!1,!1]),Et(i,at,ut,vt,it,[!1,!1,!1,!1]),Et(i,ut,m[5],_[0],vt,[!1,!0,!1,!1]),Et(i,it,vt,Tt,Bt,[!1,!1,!1,!1]),Et(i,Bt,Tt,S,k,[!1,!0,!1,!1]),Re(i,Tt,_[5],S,[!1,!0,!1])}function hx(i){const t=Bf[i],e=new ot,n=new ot,s=new ot,r=new ot,o=new ot,a=new ot,l=new ot,c=new ot,h=new ot;if(i===0){const E=[{z:-1.88,pts:[[0,.24],[.58,.25],[.74,.5],[.72,.72],[.56,.8],[0,.82]]},{z:-1.66,pts:[[0,.22],[.76,.23],[.81,.54],[.8,.82],[.7,.89],[0,.91]]},{z:-1.04,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.9],[.74,.96],[0,.98]]},{z:-.32,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.92],[.62,1.42],[0,1.46]]},{z:1.18,pts:[[0,.22],[.79,.23],[.82,.57],[.82,.96],[.6,1.38],[0,1.42]]},{z:1.72,pts:[[0,.24],[.75,.25],[.8,.58],[.79,.94],[.66,1],[0,1.02]]},{z:1.88,pts:[[0,.26],[.6,.27],[.74,.56],[.7,.82],[.58,.88],[0,.9]]}];xl(e,E,t,.83,.23,.22),e.addBox(0,.52,-1.902,.74,.16,.024),e.addBox(-.9,.96,-.6,.12,.08,.1),e.addBox(.9,.96,-.6,.12,.08,.1),Wr(n,E,-.98,.62,-.4,.5,!0,.012,4),Wr(n,E,1.66,.56,1.26,.46,!1,.012,4),Vs(n,E,-.86,-.26,.18,.18,.95,.97,1.33,1.32,.012),Vs(n,E,.26,.26,1.14,1.04,.97,.99,1.32,1.3,.012),s.addBox(-.54,.64,-1.9,.22,.11,.022),s.addBox(.54,.64,-1.9,.22,.11,.022),r.addBox(-.55,.72,1.9,.22,.14,.022),r.addBox(.55,.72,1.9,.22,.14,.022),o.addBox(-.55,.72,1.904,.22,.14,.022),o.addBox(.55,.72,1.904,.22,.14,.022),a.addPoly([[-.66,.768,1.914],[-.58,.768,1.914],[-.58,.79,1.914],[-.66,.79,1.914]]),l.addPoly([[.58,.768,1.914],[.66,.768,1.914],[.66,.79,1.914],[.58,.79,1.914]]),Ma(c,h,-1.924,.4,1.918,.52)}else if(i===1){const E=[{z:-2.26,pts:[[0,.24],[.64,.25],[.78,.52],[.76,.74],[.6,.82],[0,.84]]},{z:-2,pts:[[0,.22],[.8,.23],[.86,.54],[.85,.84],[.74,.91],[0,.93]]},{z:-1.1,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.91],[.78,.97],[0,.99]]},{z:-.34,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.93],[.66,1.4],[0,1.44]]},{z:.72,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.95],[.64,1.39],[0,1.43]]},{z:1.48,pts:[[0,.23],[.82,.24],[.86,.58],[.86,.97],[.76,1],[0,1.02]]},{z:2.1,pts:[[0,.25],[.76,.26],[.82,.6],[.82,.93],[.7,.96],[0,.98]]},{z:2.26,pts:[[0,.27],[.64,.28],[.76,.58],[.74,.84],[.62,.9],[0,.92]]}];xl(e,E,t,.87,.23,.26),e.addBox(0,.54,-2.282,.84,.16,.024),e.addBox(-.95,.97,-.68,.13,.08,.1),e.addBox(.95,.97,-.68,.13,.08,.1),Wr(n,E,-1.04,.66,-.42,.54,!0,.012,4),Wr(n,E,1.42,.63,.8,.52,!1,.012,4),Vs(n,E,-.9,-.28,.22,.22,.95,.96,1.31,1.32,.012),Vs(n,E,.3,.3,1.22,.78,.96,.98,1.32,1.3,.012),s.addBox(-.58,.66,-2.28,.26,.11,.022),s.addBox(.58,.66,-2.28,.26,.11,.022),r.addBox(-.58,.74,2.28,.26,.13,.022),r.addBox(.58,.74,2.28,.26,.13,.022),o.addBox(-.58,.74,2.284,.26,.13,.022),o.addBox(.58,.74,2.284,.26,.13,.022),a.addPoly([[-.71,.783,2.294],[-.63,.783,2.294],[-.63,.805,2.294],[-.71,.805,2.294]]),l.addPoly([[.63,.783,2.294],[.71,.783,2.294],[.71,.805,2.294],[.63,.805,2.294]]),Ma(c,h,-2.304,.4,2.298,.54)}else{const E=[{z:-2.48,pts:[[0,.26],[.72,.27],[.84,.56],[.84,.86],[.74,.96],[0,.98]]},{z:-2.22,pts:[[0,.24],[.86,.25],[.91,.58],[.91,.96],[.82,1.06],[0,1.08]]},{z:-1.52,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.06],[.86,1.14],[0,1.16]]},{z:-.92,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.1],[.82,1.92],[0,1.98]]},{z:2.34,pts:[[0,.25],[.89,.26],[.93,.62],[.94,1.12],[.82,1.94],[0,1.98]]},{z:2.48,pts:[[0,.28],[.78,.29],[.88,.62],[.88,1.1],[.78,1.88],[0,1.92]]}];xl(e,E,t,.93,.25,-.05),e.addBox(0,.62,-2.502,.96,.22,.024),e.addBox(-1.02,1.24,-1.16,.14,.2,.1),e.addBox(1.02,1.24,-1.16,.14,.2,.1),Wr(n,E,-1.46,.72,-.98,.68,!0,.012,4);const v=2.488,y=.46,w=1.84,A=.73;e.addPoly([[-A,y,v],[0,y,v],[0,w,v],[-A,w,v]]),e.addPoly([[0,y,v],[A,y,v],[A,w,v],[0,w,v]]),e.addBox(.085,1.02,2.502,.036,.14,.024);for(const T of[-1,1])e.addBox(T*.75,.68,2.498,.055,.075,.024),e.addBox(T*.75,1.62,2.498,.055,.075,.024);n.addPoly([[-.65,1.22,2.494],[-.075,1.22,2.494],[-.075,1.75,2.494],[-.63,1.75,2.494]]),n.addPoly([[.075,1.22,2.494],[.65,1.22,2.494],[.63,1.75,2.494],[.075,1.75,2.494]]),Vs(n,E,-1.36,-.88,-.18,-.18,1.12,1.14,1.78,1.8,.012),Vs(n,E,.08,.08,2.1,2.1,1.18,1.18,1.78,1.78,.012),s.addBox(-.64,.72,-2.5,.24,.14,.022),s.addBox(.64,.72,-2.5,.24,.14,.022),r.addBox(-.72,.9,2.5,.16,.34,.022),r.addBox(.72,.9,2.5,.16,.34,.022),o.addBox(-.72,.9,2.504,.16,.34,.022),o.addBox(.72,.9,2.504,.16,.34,.022),a.addPoly([[-.76,1.046,2.514],[-.68,1.046,2.514],[-.68,1.07,2.514],[-.76,1.07,2.514]]),l.addPoly([[.68,1.046,2.514],[.76,1.046,2.514],[.76,1.07,2.514],[.68,1.07,2.514]]),Ma(c,h,-2.524,.44,2.518,.37)}const d=cx(t.wheelRadius,t.wheelWidth,10),u=ae([{builder:n,colorHex:Q.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:s,colorHex:Q.HEADLIGHT,thicknessScale:1.45},{builder:r,colorHex:Q.SIGNAL_RED_CRUISE,thicknessScale:1.05},{builder:c,colorHex:Q.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:h,colorHex:Q.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]),p=ae([{builder:n,colorHex:Q.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:s,colorHex:7767705,thicknessScale:.92,maxDist:65},{builder:r,colorHex:8004658,thicknessScale:.92,maxDist:65},{builder:c,colorHex:Q.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:h,colorHex:Q.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]),m=e.build(),_=m.getAttribute("position").array,g=u.fill.getAttribute("position").array,f=new Float32Array(_.length+g.length);f.set(_,0),f.set(g,_.length);const M=new cn;M.setAttribute("position",new ze(f,3)),M.computeBoundingSphere(),u.fill.dispose(),u.hull?.dispose(),p.fill.dispose(),p.hull?.dispose();const S=[{builder:d,colorHex:16777215,matrix:new fe().makeTranslation(-t.wheelX,t.wheelRadius,t.frontAxleZ)},{builder:d,colorHex:16777215,matrix:new fe().makeTranslation(t.wheelX,t.wheelRadius,t.frontAxleZ)},{builder:d,colorHex:16777215,matrix:new fe().makeTranslation(-t.wheelX,t.wheelRadius,t.rearAxleZ)},{builder:d,colorHex:16777215,matrix:new fe().makeTranslation(t.wheelX,t.wheelRadius,t.rearAxleZ)}],x=ae(S);return x.hull?.dispose(),{bodyFill:m,bodyAndTrimFill:M,bodyEdges:e.buildEdges(),trimEdges:u.edges,trimLightsOffEdges:p.edges,wheelFill:d.build(),wheelEdges:d.buildEdges(),parkedWheelsFill:x.fill,parkedWheelsEdges:x.edges,brakeLightEdges:o.buildEdges(),leftBlinkerEdges:a.buildEdges(),rightBlinkerEdges:l.buildEdges()}}function ux(i){const t=Mu[i];if(t!==null)return t;const e=hx(i);return Mu[i]=e,e}function dx(i){const t=Pc.get(i);if(t!==void 0)return t;const e=Li(),n=e.npcCars.map(r=>({hull:jc(r,i,{kickWeight:.35,thicknessScale:.8}),edges:Ce(r,i,{kickWeight:.35,thicknessScale:.78})})),s={blackFill:_n(0,i,!1),blackFillDouble:_n(0,i,!0),trimEdges:Ce(16777215,i,{perInstanceColor:!0}),wheelEdges:Ce(e.npcWheel,i,{kickWeight:.2,thicknessScale:.7,maxDist:44}),brakeEdges:Ce(Q.SIGNAL_RED,i,{kickWeight:.25,thicknessScale:1.5}),blinkerEdges:Ce(Q.SIGNAL_AMBER,i,{kickWeight:.2,thicknessScale:1.45}),bodyBySlot:n};return Pc.set(i,s),s}function fx(i,t){const e=Pc.get(i);if(e===void 0)return;for(let s=0;s<e.bodyBySlot.length;s++){const r=e.bodyBySlot[s],o=t.npcCars[s]??t.npcCars[0];if(!r)continue;const a=r.hull.uniforms.u_color;a!==void 0&&a.value instanceof Kt&&a.value.setHex(o);const l=r.edges.uniforms.u_color;l!==void 0&&l.value instanceof Kt&&l.value.setHex(o)}const n=e.wheelEdges.uniforms.u_color;n!==void 0&&n.value instanceof Kt&&n.value.setHex(t.npcWheel)}function ao(i,t,e,n=!1){const s=Bf[i],r=ux(i),o=dx(e),a=(t%o.bodyBySlot.length+o.bodyBySlot.length)%o.bodyBySlot.length,l=o.bodyBySlot[a],c=n?r.trimLightsOffEdges:r.trimEdges,h=new de,d=new de;h.add(d),d.add(new _t(r.bodyAndTrimFill,o.blackFill));const u=new _t(r.bodyFill,l.hull);u.renderOrder=1,d.add(u);const p=new _t(r.bodyEdges,l.edges);p.renderOrder=2,p.frustumCulled=!1,d.add(p);const m=new _t(c,o.trimEdges);m.renderOrder=2,m.frustumCulled=!1,d.add(m);let _=null,g=null,f=null;n||(_=new _t(r.brakeLightEdges,o.brakeEdges),_.renderOrder=3,_.frustumCulled=!1,_.visible=!1,d.add(_),g=new _t(r.leftBlinkerEdges,o.blinkerEdges),g.renderOrder=3,g.frustumCulled=!1,g.visible=!1,d.add(g),f=new _t(r.rightBlinkerEdges,o.blinkerEdges),f.renderOrder=3,f.frustumCulled=!1,f.visible=!1,d.add(f));const M=[],S=new de,x=new de,E=[S,x];if(n){d.add(new _t(r.parkedWheelsFill,o.blackFillDouble));const T=new _t(r.parkedWheelsEdges,o.wheelEdges);T.renderOrder=2,T.frustumCulled=!1,d.add(T)}else{const T=[[-s.wheelX,s.wheelRadius,s.frontAxleZ],[s.wheelX,s.wheelRadius,s.frontAxleZ],[-s.wheelX,s.wheelRadius,s.rearAxleZ],[s.wheelX,s.wheelRadius,s.rearAxleZ]];for(let R=0;R<T.length;R++){const O=T[R];if(!O)continue;const B=new _t(r.wheelFill,o.blackFillDouble),N=new _t(r.wheelEdges,o.wheelEdges);if(N.renderOrder=2,N.frustumCulled=!1,B.add(N),R<2){const P=E[R];P.position.set(O[0],O[1],O[2]),P.add(B),h.add(P)}else B.position.set(O[0],O[1],O[2]),h.add(B);M.push(B)}}const v=Math.abs(s.frontAxleZ),y=Math.abs(s.rearAxleZ),w=T=>{_!==null&&(_.visible=T)},A=(T,R)=>{g!==null&&(g.visible=T===-1&&R),f!==null&&(f.visible=T===1&&R)};return{root:h,bodyGroup:d,wheels:M,frontWheelPivots:E,halfWidth:s.halfWidth,halfLength:s.halfLength,lf:v,lr:y,wheelbase:v+y,wheelRadius:s.wheelRadius,setBraking:w,setBlinker:A}}const vl=9.81,xu=4;function Un(i,t,e){return i<t?t:i>e?e:i}function Xs(i,t,e){const n=Un((e-i)/(t-i),0,1);return n*n*(3-2*n)}function kf(i,t,e,n,s,r,o,a,l){const c=r-i,h=o,d=Math.abs(t),u=Math.abs(e);return!(Math.abs(c)>=a+n*d+s*u||Math.abs(h)>=l+n*u+s*d||Math.abs(c*t+h*e)>=n+a*d+l*u||Math.abs(c*e-h*t)>=s+a*u+l*d)}function vu(i,t,e,n,s,r,o,a,l,c,h,d){const u=o-i,p=a-t,m=Math.abs(e*l+n*c),_=Math.abs(n*l-e*c);return!(Math.abs(u*e+p*n)>=s+h*m+d*_||Math.abs(u*n-p*e)>=r+h*_+d*m||Math.abs(u*l+p*c)>=h+s*m+r*_||Math.abs(u*c-p*l)>=d+s*_+r*m)}class px{state={x:qt.START_LANE_X,yaw:0,vx:0,vy:0,yawRate:0,steerAngle:0,visualSteerAngle:0,worldVx:0,worldForwardSpeed:0,travelDelta:0,gear:1,shiftTimer:0,isShifting:!1,ax:0,ay:0,bodyRoll:0,bodyPitch:0,tireSlip:0,rpmDelta:0,wheelSpin:0,cosYaw:1,sinYaw:0};rollVel=0;pitchVel=0;steerHoldTime=0;lastSteerDir=0;launchPhase=0;clutchLurchTimer=0;startNeutralTimer=0;quirkCooldown=0;shiftRevHangTimer=0;shiftRevHangPeak=0;nearStallTimer=0;kangarooTimer=0;brakeFloatTimer=0;wasBraking=!1;brakeHoldSec=0;brakeEntrySpeedMs=0;nearStallCheckedThisStop=!1;wasStoppedForLaunch=!1;mass=kt.BICYCLE.MASS_KG;lf=kt.BICYCLE.LF_M;lr=kt.BICYCLE.LR_M;wheelbase=kt.BICYCLE.LF_M+kt.BICYCLE.LR_M;iz=kt.BICYCLE.IZ_KGM2;cgHeight=kt.BICYCLE.CG_HEIGHT_M;weightN=kt.BICYCLE.MASS_KG*vl;fzFrontStatic=kt.BICYCLE.MASS_KG*vl*(kt.BICYCLE.LR_M/(kt.BICYCLE.LF_M+kt.BICYCLE.LR_M));fzRearStatic=kt.BICYCLE.MASS_KG*vl*(kt.BICYCLE.LF_M/(kt.BICYCLE.LF_M+kt.BICYCLE.LR_M));reset(t=qt.START_LANE_X){const e=this.state;e.x=t,e.yaw=0,e.vx=0,e.vy=0,e.yawRate=0,e.steerAngle=0,e.visualSteerAngle=0,e.worldVx=0,e.worldForwardSpeed=0,e.travelDelta=0,e.gear=1,e.shiftTimer=0,e.isShifting=!1,e.ax=0,e.ay=0,e.bodyRoll=0,e.bodyPitch=0,e.tireSlip=0,e.rpmDelta=0,e.wheelSpin=0,e.cosYaw=1,e.sinYaw=0,this.rollVel=0,this.pitchVel=0,this.steerHoldTime=0,this.lastSteerDir=0,this.launchPhase=0,this.clutchLurchTimer=0,this.startNeutralTimer=0,this.quirkCooldown=0,this.shiftRevHangTimer=0,this.shiftRevHangPeak=0,this.nearStallTimer=0,this.kangarooTimer=0,this.brakeFloatTimer=0,this.wasBraking=!1,this.brakeHoldSec=0,this.brakeEntrySpeedMs=0,this.nearStallCheckedThisStop=!1,this.wasStoppedForLaunch=!1}triggerStartupNeutral(t=.96){this.startNeutralTimer=Math.max(0,t)}stopImmediately(){const t=this.state;t.vx=0,t.vy=0,t.yawRate=0,t.worldVx=0,t.worldForwardSpeed=0,t.travelDelta=0,t.ax=0,t.ay=0,t.tireSlip=0,t.rpmDelta=0}step(t,e,n){const s=this.state,r=Math.max(1e-4,Math.min(t,.05)),o=r/xu,a=kt.BICYCLE.MU_FRONT,l=kt.BICYCLE.MU_REAR,c=kt.BICYCLE.PACEJKA_B_FRONT,h=kt.BICYCLE.PACEJKA_B_REAR,d=kt.BICYCLE.PACEJKA_C,u=kt.BICYCLE.MAX_YAW_RAD,p=kt.BICYCLE.DRIFT_MAX_YAW_RAD;this.quirkCooldown>0&&(this.quirkCooldown=Math.max(0,this.quirkCooldown-r)),this.shiftRevHangTimer>0&&(this.shiftRevHangTimer=Math.max(0,this.shiftRevHangTimer-r)),this.nearStallTimer>0&&(this.nearStallTimer=Math.max(0,this.nearStallTimer-r)),this.kangarooTimer>0&&(this.kangarooTimer=Math.max(0,this.kangarooTimer-r)),this.brakeFloatTimer>0&&(this.brakeFloatTimer=Math.max(0,this.brakeFloatTimer-r)),n&&!this.wasBraking?(this.brakeHoldSec=0,this.brakeEntrySpeedMs=s.vx,this.nearStallCheckedThisStop=!1,s.vx>7.5&&Math.random()<.43&&(this.brakeFloatTimer=.85,this.pitchVel-=.16)):n?(this.brakeHoldSec+=r,!this.nearStallCheckedThisStop&&this.brakeEntrySpeedMs>7.5&&s.vx<1.15&&this.startNeutralTimer<=0&&(this.nearStallCheckedThisStop=!0,this.quirkCooldown<=0&&Math.random()<.37&&(this.nearStallTimer=.43,this.quirkCooldown=7,this.pitchVel-=.14))):!n&&this.wasBraking&&(this.brakeHoldSec>.2&&this.brakeEntrySpeedMs>6&&Math.random()<.53&&(this.brakeFloatTimer=.9,this.pitchVel+=.22),this.brakeHoldSec=0),this.wasBraking=n,s.vx<.25&&this.startNeutralTimer<=0&&n?this.wasStoppedForLaunch=!0:this.wasStoppedForLaunch&&!n&&this.startNeutralTimer<=0&&(this.wasStoppedForLaunch=!1,this.quirkCooldown<=0&&Math.random()<.31&&(this.kangarooTimer=.68,this.quirkCooldown=7));const m=e>0?1:e<0?-1:0;m!==0&&m===this.lastSteerDir&&s.vx>8?this.steerHoldTime=Math.min(1.2,this.steerHoldTime+r):m!==0?(this.steerHoldTime=0,this.lastSteerDir=m):(this.steerHoldTime=Math.max(0,this.steerHoldTime-r*2.5),this.steerHoldTime===0&&(this.lastSteerDir=0));const _=Xs(.24,.62,this.steerHoldTime),g=n&&m!==0&&s.vx>10?.85:0,f=Math.max(_,g),M=u+(p-u)*Math.max(f,s.tireSlip);let S=0,x=0,E=0,v=0;for(let $=0;$<xu;$++){const lt=s.vx;let dt=0;if(this.startNeutralTimer>0)this.startNeutralTimer=Math.max(0,this.startNeutralTimer-o),s.vx=0,dt=0,s.gear=1,this.startNeutralTimer===0&&(this.pitchVel+=.08);else if(n){s.shiftTimer=0,this.clutchLurchTimer=0;const C=kt.BRAKE_DECEL_MS2;s.vx=Math.max(0,s.vx-C*o),dt=s.vx>.01?-C:0,s.vx<.2&&(this.launchPhase=0);const b=s.vx*3.6;let H=1;for(let G=0;G<kt.GEARS.length;G++){const X=kt.GEARS[G];X&&b>X.maxKmh*.85&&G<kt.GEARS.length-1&&(H=G+2)}s.gear=H}else{const C=38e-5*s.vx*s.vx+(s.vx>.1?.14:0);if(s.shiftTimer>0)s.shiftTimer=Math.max(0,s.shiftTimer-o),dt=-(C+1.25),s.vx=Math.max(0,s.vx+dt*o),s.shiftTimer===0&&(this.clutchLurchTimer=.15,this.pitchVel+=.14);else{const b=kt.GEARS[s.gear-1]??kt.GEARS[kt.GEARS.length-1];let H=b.accelMs2;if(s.gear===1&&s.vx<3.6){this.launchPhase+=o;const X=1-Xs(1.2,3.6,s.vx),K=.78+.34*Math.sin(this.launchPhase*18);H*=1+(K-1)*X}if(this.kangarooTimer>0&&s.gear===1){const X=(.68-this.kangarooTimer)*18.5,K=Math.sin(X);H*=.68+.58*K}if(this.clutchLurchTimer>0&&(this.clutchLurchTimer=Math.max(0,this.clutchLurchTimer-o),H*=1.18),dt=H-C,s.vx=Math.max(0,s.vx+dt*o),s.vx*3.6>=b.maxKmh&&s.gear<kt.GEARS.length){s.gear++;const X=(Math.random()-.35)*.1;s.shiftTimer=kt.SHIFT_PAUSE_SEC+X,this.quirkCooldown<=0&&s.gear<=4&&Math.random()<.23&&(this.shiftRevHangTimer=.21,this.shiftRevHangPeak=1050+Math.random()*380,this.quirkCooldown=7)}}}const W=(s.vx-lt)/o;x=W;const at=Un(24/(s.vx*s.vx+56)+.022,.037,.44),ut=Math.min(.46,at*(1+.58*f)),it=Math.min(.52,Math.max(ut*2.2,.18));let vt=0,Bt=ut*7.8;if(e!==0){const C=e*s.yaw<0&&Math.abs(s.yaw)>.03;let b=1;if(e*s.yaw>0){const G=Math.abs(s.yaw);G>M*.7&&(b=Un(1-(G-M*.7)/(M*.3),0,1))}const H=C?Math.min(it,ut*1.45):ut;vt=e*H*b,e*s.steerAngle<0&&(Bt=H*13.5)}else{const C=Xs(.6,3.2,s.vx);if(C>.001){const b=Math.max(s.vx,7.5),G=(this.wheelbase+.0022*s.vx*s.vx)/b*(-2.4*s.yaw-kt.BICYCLE.AUTO_STRAIGHT_KD*s.yawRate),X=Math.min(it,ut*.7);vt=Un(G,-X,X)*C}Bt=Math.max(ut*8.5,.5)}const Tt=Bt*o,Nt=vt-s.steerAngle;Math.abs(Nt)<=Tt?s.steerAngle=vt:s.steerAngle+=Math.sign(Nt)*Tt,s.steerAngle=Un(s.steerAngle,-it,it);const St=s.vx/this.wheelbase*Math.tan(s.steerAngle),gt=St*this.lr,U=Xs(2,5.5,s.vx);let Dt=0;if(U>1e-4){const C=Math.max(s.vx,3.5),b=s.steerAngle-Math.atan2(s.vy+this.lf*s.yawRate,C),H=-Math.atan2(s.vy-this.lr*s.yawRate,C),G=Un(W,-8.5,6),X=this.mass*this.cgHeight/this.wheelbase*G,K=Un(this.fzFrontStatic-X,.28*this.weightN,.76*this.weightN),Mt=Un(this.fzRearStatic+X,.24*this.weightN,.72*this.weightN),ct=n&&s.vx>2.5?.9:1,ht=n&&s.vx>2.5?.86:1,Ht=1-.15*f,pt=a*ct*K*Math.sin(d*Math.atan(c*b)),Rt=l*ht*Ht*Mt*Math.sin(d*Math.atan(h*H)),Wt=Math.cos(s.steerAngle);Dt=(pt*Wt+Rt)/this.mass;const Ft=Dt-s.vx*s.yawRate,ie=(this.lf*pt*Wt-this.lr*Rt)/this.iz,$t=s.vy+Ft*o,pe=s.yawRate+ie*o,V=Math.abs(pt*Math.sin(s.steerAngle))/this.mass;!n&&s.vx>2&&(s.vx=Math.max(0,s.vx-V*o)),s.vy=gt+($t-gt)*U,s.yawRate=St+(pe-St)*U;const bt=Math.max(Math.abs(b),Math.abs(H)),rt=Xs(.048,.135,bt)*U;rt>v&&(v=rt)}else s.vy=gt,s.yawRate=St,Dt=s.vx*St;E=Dt,s.yaw+=s.yawRate*o;const mt=p+.1;s.yaw>mt?(s.yaw=mt,s.yawRate>0&&(s.yawRate*=.5)):s.yaw<-mt&&(s.yaw=-mt,s.yawRate<0&&(s.yawRate*=.5));const At=Math.cos(s.yaw),J=Math.sin(s.yaw),st=s.vx*J+s.vy*At,q=Math.max(0,s.vx*At-s.vy*J);s.x+=st*o,S+=q*o,s.cosYaw=At,s.sinYaw=J,s.worldVx=st,s.worldForwardSpeed=q}s.travelDelta=S,s.isShifting=s.shiftTimer>0,s.wheelSpin+=s.vx/kt.BICYCLE.WHEEL_RADIUS_M*r;const y=1+.75*Xs(10,35,s.vx);s.visualSteerAngle=Un(s.steerAngle*y,-.52,.52);const w=1-Math.exp(-r*14);s.ax+=(x-s.ax)*w,s.ay+=(E-s.ay)*w,s.tireSlip+=(v-s.tireSlip)*(1-Math.exp(-r*10));const A=Un(s.ay*.0125,-.145,.145),T=7.6,O=T*T*(A-s.bodyRoll)-2*.56*T*this.rollVel;this.rollVel+=O*r,s.bodyRoll+=this.rollVel*r;const B=this.brakeFloatTimer>0,N=Un(s.ax,-16,6.5),D=Un(N*(B?.0066:.0054),-.092,.044),F=B?7.2:8,L=B?.38:.58;let k=F*F*(D-s.bodyPitch)-2*L*F*this.pitchVel,z=0;if(this.shiftRevHangTimer>0&&s.isShifting){const $=this.shiftRevHangTimer/.21;z+=this.shiftRevHangPeak*Math.sin($*Math.PI)}if(this.nearStallTimer>0){const $=this.nearStallTimer/.43,lt=.72+.28*Math.sin((.43-this.nearStallTimer)*78);z-=460*Math.sin($*Math.PI)*lt,k+=Math.sin((.43-this.nearStallTimer)*65)*1.4}if(this.kangarooTimer>0&&!n){const $=Math.sin((.68-this.kangarooTimer)*18.5);z-=Math.max(0,-$)*320,k+=$*2.4}return s.rpmDelta=z,this.pitchVel+=k*r,s.bodyPitch+=this.pitchVel*r,s}}function Eu(i,t,e){return i<t?t:i>e?e:i}function mx(i,t,e){return i+(t-i)*e}function Tu(i,t){return i+Math.random()*(t-i)}function gx(){return Math.random()*2147483647|0}function Au(i,t){return t==="S"||t==="N"?!0:t==="W"?i.W!==null:i.E!==null}function yu(i){return i==="WIDE_2X2"?7.6:i==="WIDE_PARKING"?6.8:4.6}function _x(i){const t=i.directive??"AUTO",e=i.district??0,n=i.isTutorialHazard?Mx(i.armS):Sx(i.armS,i.armN,i.lastConnectorKind,i.intensity,t)??xx(i.armS,i.armN,i.lastConnectorKind,i.intensity);return vx(n,i.id,i.cursorDist,i.intensity,e,i.railwayTrainCoaches,i.railwayTrainSpeedMs)}function Sx(i,t,e,n,s){if(s==="AUTO")return null;if(s==="RAILWAY_CLOSING")return e==="RAILWAY"?null:{connectorKind:"RAILWAY",arms:{S:i,N:i,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:"closing"};if(s==="AMBER_TRAP"){const r=i==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null,forceFlashingAmber:!0,forceSubordinateBackup:!0}}if(s==="CROSSWALK_SIGNAL"){const r=i==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null,forceFlashingAmber:!1,forceCrosswalk:!0}}if(s==="EQUAL_RIGHT_HAND"&&i==="NARROW_1X1"&&t==="NARROW_1X1")return{connectorKind:Math.random()<.6?"JUNCTION_PLUS":"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:Math.random()<.6?"NARROW_1X1":null,E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s==="BREATHER_PRIORITY"){if((i==="WIDE_2X2"&&t==="WIDE_PARKING"||i==="WIDE_PARKING"&&t==="WIDE_2X2")&&Math.random()<.45)return{connectorKind:"SEAMLESS_PARKING",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};const r=i==="NARROW_1X1"?"NARROW_1X1":"WIDE_PARKING",o=Math.random(),a=o<.45?"JUNCTION_PLUS":o<.72?"JUNCTION_T_LEFT":"JUNCTION_T_RIGHT";return{connectorKind:a,arms:{S:i,N:t,W:a==="JUNCTION_T_RIGHT"?null:r,E:a==="JUNCTION_T_LEFT"?null:r},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return null}function Mx(i){if(Math.random()<.5)return{connectorKind:"RAILWAY",arms:{S:i,N:i,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:"closing"};const t=i==="WIDE_2X2"&&Math.random()<.35?"WIDE_PARKING":i;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}}function xx(i,t,e,n){const s=Math.random();if(i==="WIDE_PARKING"&&t==="NARROW_1X1")return s<.34?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.62?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"NARROW_1X1",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.78?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"WIDE_2X2",E:null},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.9?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null};if(i==="NARROW_1X1"&&t!=="NARROW_1X1")return s<.72?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}:s<.86?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(i==="NARROW_1X1"&&t==="NARROW_1X1"){if(s<.28){const r=Math.random();return r<.55?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:r<.8?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.58){const r=Math.random()<.55?"WIDE_2X2":"WIDE_PARKING";return{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:r,E:r},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.55?"stop":"yield",railwayInitialState:null}}if(s<.88){const r=Math.random();return r<.4?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return e!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:El(n)}:{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(i==="WIDE_2X2"&&t==="WIDE_PARKING"||i==="WIDE_PARKING"&&t==="WIDE_2X2"){if(s<.42&&e!=="SEAMLESS_PARKING")return{connectorKind:"SEAMLESS_PARKING",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s<.68){const r=Math.random()<.5?"WIDE_2X2":"WIDE_PARKING",o=Math.random()<.45?"NARROW_1X1":r;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:o},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.88){const r=Math.random();return r<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_PARKING",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}if(i==="WIDE_PARKING"&&t==="WIDE_PARKING"){if(s<.28)return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_PARKING",E:"WIDE_PARKING"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s<.56){const r=Math.random();return r<.34?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.68?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"NARROW_1X1",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.74){const r=Math.random()<.5;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r?"NARROW_1X1":"WIDE_2X2",E:r?"WIDE_2X2":"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:r?["S","E"]:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}}return s<.9||e==="RAILWAY"?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.6?"stop":"yield",railwayInitialState:null}:{connectorKind:"RAILWAY",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:El(n)}}if(s<.36){const r=Math.random()<.65?"WIDE_2X2":"WIDE_PARKING",o=Math.random()<.25?"NARROW_1X1":r;return{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:r,E:o},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.68){const r=Math.random();return r<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"NARROW_1X1",E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return s<.84&&e!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:El(n)}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}function El(i){const t=Math.random(),e=mx(.55,.78,i);return t>e?"open":Math.random()<.65?"closing":"closed"}function vx(i,t,e,n,s,r,o){const a=i.connectorKind;let l=i.arms;a==="JUNCTION_PLUS"?(l.W===null||l.E===null)&&(l={S:l.S,N:l.N,W:l.W??"NARROW_1X1",E:l.E??"NARROW_1X1"}):a==="JUNCTION_T_LEFT"?(l.W===null||l.E!==null)&&(l={S:l.S,N:l.N,W:l.W??"NARROW_1X1",E:null}):a==="JUNCTION_T_RIGHT"?(l.W!==null||l.E===null)&&(l={S:l.S,N:l.N,W:null,E:l.E??"NARROW_1X1"}):(l.W!==null||l.E!==null)&&(l={S:l.S,N:l.N,W:null,E:null});let c=i.control,h=i.priorityPair,d=a==="RAILWAY"?i.railwayInitialState??"closing":null;a==="RAILWAY"||a==="SEAMLESS_PARKING"?(c="NONE",h=null):c==="NONE"?(c="PRIORITY_PAIR",h=["S","N"]):c==="EQUAL_RIGHT_HAND"?l.S==="NARROW_1X1"&&l.N==="NARROW_1X1"&&(l.W===null||l.W==="NARROW_1X1")&&(l.E===null||l.E==="NARROW_1X1")?h=null:(c="PRIORITY_PAIR",h=["S","N"]):c==="SIGNALIZED"?h=null:(h===null||h[0]===h[1]||!Au(l,h[0])||!Au(l,h[1]))&&(h=["S","N"]);let u=null,p=!1,m=!1,_=!1;if(c==="SIGNALIZED"){const F=s===2?.42:.24;_=i.forceFlashingAmber!==void 0?i.forceFlashingAmber:Math.random()<F;const L=Math.max(Yt[l.S].roadClass,Yt[l.N].roadClass),k=Math.max(l.W!==null?Yt[l.W].roadClass:0,l.E!==null?Yt[l.E].roadClass:0);if(h=(i.forceSubordinateBackup?!1:L>k?!0:k>L?!1:Math.random()<.5)||l.W===null||l.E===null?["S","N"]:["W","E"],_){const $=h[0]==="S"||h[1]==="S";u=$?null:"yield",p=!$&&l.W!==null,m=!$&&l.E!==null}}else if(c==="NONE")u=null,p=!1,m=!1;else if(c==="EQUAL_RIGHT_HAND")u=null,p=!1,m=l.E!==null;else if(h!==null){const F=h[0],L=h[1];F==="S"||L==="S"?(u=null,p=!1,m=F==="E"||L==="E"):(u=i.preferredSubordinateSign,p=l.W!==null&&(F==="W"||L==="W"),m=l.E!==null&&(F==="E"||L==="E"))}let g,f=!1,M=!1,S,x;if(a==="RAILWAY")g=3.8,f=!1,M=!1,S=6,x=4;else if(a==="SEAMLESS_PARKING")g=3,f=!1,M=!1,S=3,x=3;else{const F=l.W!==null?yu(l.W):0,L=l.E!==null?yu(l.E):0;g=Math.max(F,L,4.6);const k=c==="SIGNALIZED"?.85:s===1?.62:.45;f=i.forceCrosswalk?!0:Math.random()<k,M=i.forceCrosswalk?!0:Math.random()<k,S=f?12.5:3,x=M?12.5:3}const E=S+g*2+x,v=-(S+g),y=e,w=y+E;let A=0;if(a!=="RAILWAY"&&a!=="SEAMLESS_PARKING"){const F=1+n*2.15+Tu(-.25,.35);A=Eu(Math.round(F),1,3)}const T=n<.35?12:n<.72?10:8,R=c==="PRIORITY_PAIR"&&h!==null&&!(h[0]==="S"&&h[1]==="N"||h[0]==="N"&&h[1]==="S"||h[0]==="W"&&h[1]==="E"||h[0]==="E"&&h[1]==="W"),O=c==="PRIORITY_PAIR"&&h!==null&&(R||Math.random()<.28);let B=0,N=0,P=0;return a==="RAILWAY"&&(B=Math.random()<.45?3:0,d!==null&&d!=="open"&&(N=Eu(Math.round(r??1+Math.floor(Math.random()*4)),1,7),P=o??Tu(25,31))),{kind:"connector",id:t,connectorKind:a,arms:l,control:c,priorityPair:h,playerSubordinateSign:u,yieldToWest:p,yieldToEast:m,crosswalkSouth:f,crosswalkNorth:M,showT6Plate:O,railwayInitialState:d,railwayTracks:1,railwayG1Count:B,railwayTrainCoaches:N,railwayTrainSpeedMs:P,isBrakeHazard:d!==null&&d!=="open"||u!==null||m||p,crossTrafficCount:A,signalCycleBeats:T,signalFlashingAmber:_,startDist:y,endDist:w,length:E,southApron:S,northApron:x,crossHalfZ:g,centerLocalZ:v,seed:gx()}}function Mn(i,t,e){return i<t?t:i>e?e:i}function Ys(i,t,e){return i+(t-i)*e}class Hf{difficulty={intensity:0,tier:1,wave:.45,district:0,loopLevel:0,phase:"CRUISE",activeSetPiece:"NONE",maxMovingCars:5,carSpawnRate:.85,formationChance:.14,oncomingCarBias:.46,maxKukuriniarze:3,kukSpawnRate:1,oncomingKukChance:.12,kukSpeedScale:1};musicState={district:0,phase:"CRUISE",tension:.2,loopLevel:0,transitionSeq:0,peakSeq:0};scenarioOrder={kind:"NONE",targetRouteDist:0};phase="CRUISE";phaseStartDist=0;phaseTargetDist=210;stress=.2;smoothTension=.2;activeSetPiece="NONE";lastSetPiece="NONE";setPieceConnectorIssued=!1;setPieceRoadIssued=!1;timeSinceLastHit=0;droughtCooldown=0;leftLaneSeconds=0;highSpeedSeconds=0;lastSpeedKmh=0;hardBrakeReliefDist=0;wasSlowAfterBrake=!1;streakCount=0;streakTimer=0;lastScore=0;lastTravelDist=0;districtOffset=0;lastConnectorWasHardHazard=!1;pendingRailwayBaitRouteDist=-1;reset(){this.phase="CRUISE",this.phaseStartDist=0,this.phaseTargetDist=210,this.stress=.18,this.smoothTension=.18,this.activeSetPiece="NONE",this.lastSetPiece="NONE",this.setPieceConnectorIssued=!1,this.setPieceRoadIssued=!1,this.timeSinceLastHit=0,this.droughtCooldown=0,this.leftLaneSeconds=0,this.highSpeedSeconds=0,this.lastSpeedKmh=0,this.hardBrakeReliefDist=0,this.wasSlowAfterBrake=!1,this.streakCount=0,this.streakTimer=0,this.lastScore=0,this.lastTravelDist=0,this.districtOffset=0,this.lastConnectorWasHardHazard=!1,this.pendingRailwayBaitRouteDist=-1,this.difficulty.district=0,this.difficulty.loopLevel=0,this.difficulty.phase="CRUISE",this.difficulty.activeSetPiece="NONE",this.musicState.district=0,this.musicState.phase="CRUISE",this.musicState.tension=.18,this.musicState.loopLevel=0,this.musicState.transitionSeq=0,this.musicState.peakSeq=0,this.recomputeDifficulty(0,0)}update(t,e,n,s,r,o){this.lastTravelDist=e,this.lastScore=n;const a=Math.floor(n/wc),l=(a+this.districtOffset)%3,c=Math.floor(a/3);l!==this.musicState.district&&(this.musicState.district=l,this.musicState.transitionSeq++,this.phase==="PEAK"&&this.enterPhase("RELIEF",e)),this.musicState.loopLevel=c,this.difficulty.district=l,this.difficulty.loopLevel=c,this.timeSinceLastHit+=t,this.droughtCooldown>0&&(this.droughtCooldown=Math.max(0,this.droughtCooldown-t)),this.streakTimer>0&&(this.streakTimer=Math.max(0,this.streakTimer-t),this.streakTimer===0&&(this.streakCount=0)),o<-.35&&s>25?this.leftLaneSeconds=Math.min(12,this.leftLaneSeconds+t):this.leftLaneSeconds=Math.max(0,this.leftLaneSeconds-t*1.8),this.lastSpeedKmh=s,s>=103&&!r?this.highSpeedSeconds=Math.min(19,this.highSpeedSeconds+t):(s<83||r)&&(this.highSpeedSeconds=Math.max(0,this.highSpeedSeconds-t*1.9)),r&&s<38?(this.wasSlowAfterBrake=!0,this.highSpeedSeconds=0):this.wasSlowAfterBrake&&!r&&s>18&&(this.wasSlowAfterBrake=!1,this.hardBrakeReliefDist=Math.max(this.hardBrakeReliefDist,e+115),this.phase==="PEAK"&&this.enterPhase("RELIEF",e));const h=e-this.phaseStartDist,d=Mn((s-45)/95,0,1);this.phase==="CRUISE"?(this.stress=Mn(this.stress+t*(.035+d*.03),.12,.52),h>=this.phaseTargetDist&&e>120&&this.enterPhase("BUILDUP",e)):this.phase==="BUILDUP"?(this.stress=Mn(this.stress+t*(.065+d*.045),.38,.85),h>=this.phaseTargetDist&&this.enterPhase("PEAK",e)):this.phase==="PEAK"?(this.stress=Mn(this.stress+t*.05,.72,1),h>=this.phaseTargetDist&&this.enterPhase("RELIEF",e)):(this.stress=Mn(this.stress-t*.16,.15,.55),h>=this.phaseTargetDist&&this.enterPhase("CRUISE",e));const u=this.computeTargetTension(d);this.smoothTension+=(u-this.smoothTension)*(1-Math.exp(-t*2.6)),this.musicState.tension=Mn(this.smoothTension,0,1),this.musicState.phase=this.phase,this.recomputeDifficulty(e,n)}onPlayerHitKukuriniarz(t){this.timeSinceLastHit=0,this.streakCount=Math.min(10,this.streakCount+t),this.streakTimer=9,(this.phase==="CRUISE"||this.phase==="BUILDUP")&&(this.stress=Mn(this.stress+.05,0,.92))}onConnectorSpawned(t){const e=t.connectorKind==="RAILWAY"&&t.railwayInitialState!=="open"||t.playerSubordinateSign!==null||t.control==="SIGNALIZED"&&t.signalFlashingAmber&&(t.yieldToWest||t.yieldToEast);this.lastConnectorWasHardHazard=e,this.activeSetPiece==="BAIT_BEFORE_RAILWAY"&&t.connectorKind==="RAILWAY"&&t.railwayInitialState!=="open"&&(this.pendingRailwayBaitRouteDist=t.startDist-42)}cycleDistrict(){this.districtOffset=(this.districtOffset+1)%3;const e=(Math.floor(this.lastScore/wc)+this.districtOffset)%3;return this.difficulty.district=e,this.musicState.district=e,this.musicState.transitionSeq++,e}getDifficulty(){return this.difficulty}getMusicState(){return this.musicState}pickNextProfile(t){if(this.phase==="PEAK"){if(this.activeSetPiece==="ROLLING_CHICANE"||this.activeSetPiece==="LANE_DANCE_PACK")return t==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";if(this.activeSetPiece==="NARROW_SQUEEZE")return t==="WIDE_2X2"?"WIDE_PARKING":"NARROW_1X1"}if(this.phase==="RELIEF"&&this.activeSetPiece==="HARVEST_PACK")return t==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";const e=Math.random(),n=this.difficulty.district;return n===0?t==="WIDE_2X2"?e<.66?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.62?"WIDE_2X2":e<.86?"WIDE_PARKING":"NARROW_1X1":e<.55?"WIDE_PARKING":"WIDE_2X2":n===1?t==="WIDE_2X2"?e<.28?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.46?"NARROW_1X1":e<.82?"WIDE_PARKING":"WIDE_2X2":e<.44?"NARROW_1X1":e<.84?"WIDE_PARKING":"WIDE_2X2":t==="WIDE_2X2"?e<.42?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.38?"NARROW_1X1":e<.72?"WIDE_2X2":"WIDE_PARKING":e<.36?"NARROW_1X1":e<.72?"WIDE_PARKING":"WIDE_2X2"}pickConnectorDirective(t){if(t<this.hardBrakeReliefDist||this.phase==="RELIEF"||this.lastConnectorWasHardHazard)return"BREATHER_PRIORITY";if(this.phase==="PEAK"&&!this.setPieceConnectorIssued){if(this.activeSetPiece==="BAIT_BEFORE_RAILWAY")return this.setPieceConnectorIssued=!0,"RAILWAY_CLOSING";if(this.activeSetPiece==="AMBER_TRAP")return this.setPieceConnectorIssued=!0,"AMBER_TRAP";if(this.activeSetPiece==="CROSSWALK_GAUNTLET")return this.setPieceConnectorIssued=!0,"CROSSWALK_SIGNAL"}if(this.highSpeedSeconds>=11&&Math.random()<.55)return"RAILWAY_CLOSING";const e=this.difficulty.district,n=Math.random();if(e===1&&n<.24)return"EQUAL_RIGHT_HAND";if(e===2){if(n<.22)return"RAILWAY_CLOSING";if(n<.42)return"AMBER_TRAP"}return"AUTO"}pickRailwayCoachCount(t,e){if(e||this.phase==="RELIEF"||t<this.hardBrakeReliefDist)return Math.random()<.55?1:2;if(this.highSpeedSeconds>=7||this.lastSpeedKmh>=118){const r=Math.random();return r<.35?5:r<.72?6:7}if(this.phase==="PEAK"||this.activeSetPiece==="BAIT_BEFORE_RAILWAY"||this.difficulty.district===2){const r=this.difficulty.intensity>.55?4:3,o=this.difficulty.intensity>.45?7:5;return r+Math.floor(Math.random()*(o-r+1))}const s=this.difficulty.intensity>.5?5:4;return 1+Math.floor(Math.random()*s)}pickRailwayTrainSpeedMs(t){return t>=5?23+Math.random()*3.5:t>=3?26+Math.random()*4:29+Math.random()*4.5}pickKukuriniarzVariant(){const t=Math.random(),e=this.difficulty.district,n=this.streakCount>=3;return e===1?t<(n?.36:.44)?"broccoli":t<.72?"drunk_duo":"courier":e===2?t<(n?.4:.48)?"broccoli":t<.78?"drunk_duo":"courier":t<(n?.46:.56)?"broccoli":t<.76?"drunk_duo":"courier"}consumeRoadScenario(t,e){if(this.scenarioOrder.kind="NONE",this.scenarioOrder.targetRouteDist=0,this.pendingRailwayBaitRouteDist>0){const n=t-this.pendingRailwayBaitRouteDist;if(n>=-170&&n<=-105)return this.scenarioOrder.kind="BAIT_BEFORE_RAILWAY",this.scenarioOrder.targetRouteDist=this.pendingRailwayBaitRouteDist,this.pendingRailwayBaitRouteDist=-1,this.scenarioOrder;n>-40&&(this.pendingRailwayBaitRouteDist=-1)}if(this.phase==="RELIEF"&&this.activeSetPiece==="HARVEST_PACK"&&!this.setPieceRoadIssued)return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="HARVEST_PACK",this.scenarioOrder;if(this.phase==="PEAK"&&!this.setPieceRoadIssued){if(this.activeSetPiece==="ROLLING_CHICANE")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="ROLLING_CHICANE",this.scenarioOrder;if(this.activeSetPiece==="NARROW_SQUEEZE")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="NARROW_SQUEEZE",this.scenarioOrder;if(this.activeSetPiece==="LANE_DANCE_PACK")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="LANE_DANCE_PACK",this.scenarioOrder;if(this.activeSetPiece==="LEFT_TURN_AMBUSH")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="LEFT_TURN_AMBUSH",this.scenarioOrder}return this.timeSinceLastHit>7.5&&this.droughtCooldown<=0&&e<2&&t>60?(this.droughtCooldown=5,this.scenarioOrder.kind="DROUGHT_RELIEF",this.scenarioOrder):this.scenarioOrder}enterPhase(t,e){this.phase=t,this.phaseStartDist=e,this.setPieceConnectorIssued=!1,this.setPieceRoadIssued=!1;const n=Math.max(.76,1-this.difficulty.loopLevel*.05);t==="CRUISE"?(this.activeSetPiece="NONE",this.phaseTargetDist=(175+Math.random()*80)*n):t==="BUILDUP"?(this.activeSetPiece="NONE",this.phaseTargetDist=(145+Math.random()*65)*n):t==="PEAK"?(this.activeSetPiece=this.pickPeakSetPiece(),this.lastSetPiece=this.activeSetPiece,this.phaseTargetDist=(150+Math.random()*55)*n,this.musicState.peakSeq++):(this.activeSetPiece=Math.random()<.78?"HARVEST_PACK":"NONE",this.phaseTargetDist=(135+Math.random()*45)*n),this.difficulty.phase=this.phase,this.difficulty.activeSetPiece=this.activeSetPiece}pickPeakSetPiece(){const t=this.difficulty.district;let e;t===0?e=["LANE_DANCE_PACK","ROLLING_CHICANE","LEFT_TURN_AMBUSH","CROSSWALK_GAUNTLET","BAIT_BEFORE_RAILWAY","AMBER_TRAP"]:t===1?e=["LEFT_TURN_AMBUSH","NARROW_SQUEEZE","CROSSWALK_GAUNTLET","AMBER_TRAP","LANE_DANCE_PACK","ROLLING_CHICANE"]:e=["BAIT_BEFORE_RAILWAY","LEFT_TURN_AMBUSH","AMBER_TRAP","NARROW_SQUEEZE","LANE_DANCE_PACK","CROSSWALK_GAUNTLET"];for(let n=0;n<4;n++){const s=e[Math.floor(Math.random()*e.length)]??"ROLLING_CHICANE";if(s!==this.lastSetPiece)return s}return e[0]??"ROLLING_CHICANE"}computeTargetTension(t){const e=this.phase==="CRUISE"?.28:this.phase==="BUILDUP"?.62:this.phase==="PEAK"?.94:.16,n=Math.min(.12,this.difficulty.loopLevel*.04);return Mn(e*.78+t*.22+n,.08,1)}recomputeDifficulty(t,e){const n=Mn(e/42*.7+t/3600*.3,0,1),s=Math.min(.28,this.difficulty.loopLevel*.06),r=this.phase==="RELIEF"?.18:this.phase==="CRUISE"?.48:this.phase==="BUILDUP"?.78:1,o=Mn((n+s)*(.68+.32*r),0,1),a=Math.min(7,Math.floor(n*5)+1+this.difficulty.loopLevel),l=this.phase==="RELIEF"?.62:1,c=this.phase==="PEAK"?1.16:1,h=Mn((this.leftLaneSeconds-2.5)*.055,0,.26),d=this.difficulty.district===2?.08:0,u=this.difficulty;u.intensity=o,u.tier=a,u.wave=r,u.phase=this.phase,u.activeSetPiece=this.activeSetPiece,u.maxMovingCars=Math.max(3,Math.round(Ys(5,11,o)*l)),u.carSpawnRate=Ys(.82,1.72,o)*l*c,u.formationChance=Mn(Ys(.14,.72,o)*l,.05,.8),u.oncomingCarBias=Mn(.45+h+d,.35,.76),u.maxKukuriniarze=Math.round(Ys(3,6,o)+(this.phase==="RELIEF"?1:0)),u.kukSpawnRate=(this.phase==="RELIEF"?1.45:this.phase==="PEAK"?1.05:1)+(this.timeSinceLastHit>6?.35:0),u.oncomingKukChance=Mn(Ys(.12,.36,o)+(this.difficulty.district===2?.08:0),.08,.48),u.kukSpeedScale=Ys(1,1.35,o),this.lastScore,this.lastTravelDist}}const bu=-36,Zo=192,Ru=260,Ex=38,Ks=6,zr=22,wu=12,Tx=14,Ax=.08;function yx(i,t,e){return i<t?t:i>e?e:i}function Tl(i,t,e){return i+(t-i)*e}function os(i,t){return i+Math.random()*(t-i)}function Vr(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cu(){return Math.random()*2147483647|0}function bx(i,t,e){for(let n=0;n<t.length;n++){const s=t[n];if(s!==void 0&&Math.abs(i-s)<e)return!1}return!0}function Fn(i,t,e,n,s,r,o,a,l){const c=(o-r)*.5,h=(l-a)*.5;return c<=0||h<=0?!1:kf(i,t,e,n,s,(r+o)*.5,(a+l)*.5,c,h)}class Rx{pieces=[];director;nextId=1;cursorDist=Zo;currentProfile="WIDE_2X2";nextIsConnector=!0;tutorialHazardSpawned=!1;lastRoadHadMidblockCrosswalk=!1;lastConnectorKind=null;spawnedBuf=[];removedIdsBuf=[];updateResult;constructor(t){this.director=t??new Hf,this.updateResult={spawned:this.spawnedBuf,removedIds:this.removedIdsBuf},this.reset()}reset(){this.pieces.length=0,this.spawnedBuf.length=0,this.removedIdsBuf.length=0,this.nextId=1,this.cursorDist=Zo,this.currentProfile="WIDE_2X2",this.nextIsConnector=!0,this.tutorialHazardSpawned=!1,this.lastRoadHadMidblockCrosswalk=!1,this.lastConnectorKind=null,this.director.reset();const t={kind:"road",id:this.nextId++,profile:"WIDE_2X2",centerLineStyle:"double_solid",startDist:bu,endDist:Zo,length:Zo-bu,midblockCrosswalkLocalZs:[],parkedCars:[],seed:Cu()};for(this.pieces.push(t);this.cursorDist<Ru;){const e=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(e),this.nextIsConnector=!this.nextIsConnector}}update(t){this.spawnedBuf.length=0,this.removedIdsBuf.length=0;let e=0;for(;e<this.pieces.length;){const s=this.pieces[e];if(!s||t-s.endDist<=Ex)break;this.removedIdsBuf.push(s.id),e++}e>0&&this.pieces.splice(0,e);const n=t+Ru;for(;this.cursorDist<n;){const s=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(s),this.spawnedBuf.push(s),this.nextIsConnector=!this.nextIsConnector}return this.updateResult}getDifficulty(){return this.director.getDifficulty()}queryRoadAt(t,e,n){const s=e-t,r=this.findPieceAtRouteDist(s);if(!r){const p=Yt.WIDE_2X2;return n.pieceId=0,n.pieceKind="road",n.profile="WIDE_2X2",n.leftCurbX=-8.3,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}if(n.pieceId=r.id,n.pieceKind=r.kind,r.kind==="road"){const p=Yt[r.profile];return n.profile=r.profile,n.leftCurbX=-p.curbX,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}const o=s-r.startDist,a=r.southApron+r.crossHalfZ*2;if(o<r.southApron){const p=Yt[r.arms.S];return n.profile=r.arms.S,n.leftCurbX=-p.curbX,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}if(o>a){const p=Yt[r.arms.N];return n.profile=r.arms.N,n.leftCurbX=-p.curbX,n.rightCurbX=p.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=p.oncomingLaneXs,n.forwardLaneXs=p.forwardLaneXs,n}const l=Yt[r.arms.S],c=Yt[r.arms.N],h=Math.max(l.curbX,c.curbX),d=o<r.southApron+r.crossHalfZ?r.arms.S:r.arms.N,u=Yt[d];return n.profile=d,n.leftCurbX=-h,n.rightCurbX=h,n.openLeft=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_LEFT",n.openRight=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_RIGHT",n.oncomingLaneXs=u.oncomingLaneXs,n.forwardLaneXs=u.forwardLaneXs,n}checkCurbCollision(t,e,n,s,r,o){if(Math.abs(e)>=zr)return!0;for(let a=0;a<this.pieces.length;a++){const l=this.pieces[a];if(!l)continue;const c=t-l.startDist;if(c<-Ks)break;const h=t-l.endDist;if(!(h>Ks)){if(l.kind==="road"){const d=Yt[l.profile];if(Fn(e,n,s,r,o,-d.sidewalkOuterX,-d.curbX,h,c)||Fn(e,n,s,r,o,d.curbX,d.sidewalkOuterX,h,c))return!0;continue}if(this.checkConnectorCurbCollision(l,t,e,n,s,r,o))return!0}}return!1}checkConnectorCurbCollision(t,e,n,s,r,o,a){const l=Yt[t.arms.S],c=Yt[t.arms.N],h=Math.max(l.curbX,c.curbX),d=Math.max(l.sidewalkOuterX,c.sidewalkOuterX),u=e-t.startDist,p=e-(t.startDist+t.southApron),m=e-(t.startDist+t.southApron+t.crossHalfZ*2),_=e-t.endDist;if(p<=Ks&&u>=-Ks){const M=Math.max(l.sidewalkOuterX,h);if(Fn(n,s,r,o,a,-M,-l.curbX,p,u)||Fn(n,s,r,o,a,l.curbX,M,p,u))return!0}if(_<=Ks&&m>=-Ks){const M=Math.max(c.sidewalkOuterX,h);if(Fn(n,s,r,o,a,-M,-c.curbX,_,m)||Fn(n,s,r,o,a,c.curbX,M,_,m))return!0}const g=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_LEFT",f=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_RIGHT";if(g){if(t.arms.W!==null&&(Fn(n,s,r,o,a,-zr,-c.curbX,_,m)||Fn(n,s,r,o,a,-zr,-l.curbX,p,u)))return!0}else if(Fn(n,s,r,o,a,-d,-h,m,p))return!0;if(f){if(t.arms.E!==null&&(Fn(n,s,r,o,a,c.curbX,zr,_,m)||Fn(n,s,r,o,a,l.curbX,zr,p,u)))return!0}else if(Fn(n,s,r,o,a,h,d,m,p))return!0;return!1}findPieceAtRouteDist(t){const e=this.pieces.length;if(e===0)return null;let n=0,s=e-1;for(;n<=s;){const o=n+s>>>1,a=this.pieces[o];if(!a)break;if(t<a.startDist)s=o-1;else if(t>a.endDist)n=o+1;else return a}const r=this.pieces[0];return r&&t<r.startDist?r:this.pieces[e-1]??null}pickNextProfile(t){return this.director.pickNextProfile(t)}spawnRoadSegment(){const t=this.cursorDist,e=qt.SEGMENT_LENGTH,n=this.director.getDifficulty(),s=n.tier,r=n.intensity;let o;if(s<=1)o=Vr(9,13);else if(n.phase==="RELIEF")o=Vr(9,12);else{const _=Math.round(Tl(11,8,r));o=Vr(6,Math.max(6,_))}const a=o*e,l=t+a;this.cursorDist=l;const c=[],h=n.district===1?.62:.48;if(a>=96&&!this.lastRoadHadMidblockCrosswalk&&Math.random()<h){const m=os(.45,.58);c.push(-a*m),this.lastRoadHadMidblockCrosswalk=!0}else this.lastRoadHadMidblockCrosswalk=!1;const d=this.pickCenterLineStyle(this.currentProfile),u=d!=="double_solid",p=this.currentProfile==="WIDE_PARKING"?this.generateParkedCars(a,c,u):[];return{kind:"road",id:this.nextId++,profile:this.currentProfile,centerLineStyle:d,startDist:t,endDist:l,length:a,midblockCrosswalkLocalZs:c,parkedCars:p,seed:Cu()}}pickCenterLineStyle(t){if(t==="WIDE_2X2")return"double_solid";const e=Math.random();return t==="WIDE_PARKING"?e<.44?"double_solid":e<.82?"dashed":"none":e<.35?"double_solid":e<.8?"dashed":"none"}generateParkedCars(t,e,n){const s=[],r=Yt.WIDE_PARKING,o=r.leftParkingX,a=r.rightParkingX,l=r.curbX-.96,c=-(t-wu),h=-wu;if(c>=h)return s;const d=this.director.getDifficulty().intensity,u=Tl(12.5,10,d),p=Tl(22,16.5,d),m=[-1,1];for(let _=0;_<m.length;_++){const g=m[_];if(g===void 0)continue;const f=g===-1?o:a,M=g===-1?Math.PI:0;let S=h-os(0,6.5);for(;S>=c;){const x=Math.random(),E=x<.32?1:x<.7+d*.1?2:3;for(let v=0;v<E&&S>=c;v++){if(bx(S,e,Tx)){const y=Vr(0,2),w=y===0?0:y===1?1:2,A=Math.random()<.18,T=A?os(-.34,.22)*g:os(-.24,.22),R=yx(f+T,-l,l),O=A?.145:.082,B=n&&Math.random()<Ax?Math.PI:0;s.push({localZ:S,x:R,yaw:M+B+os(-O,O),side:g,variant:w,colorSlot:Vr(0,5)})}v<E-1&&(S-=os(5.4,9.2))}S-=os(u,p)}}return s}spawnConnectorSegment(){const t=this.currentProfile,e=!this.tutorialHazardSpawned;e&&(this.tutorialHazardSpawned=!0);const n=this.director.getDifficulty(),s=e?"AUTO":this.director.pickConnectorDirective(this.cursorDist),r=e?t:this.pickNextProfile(t),o=this.director.pickRailwayCoachCount(this.cursorDist,e),a=this.director.pickRailwayTrainSpeedMs(o),l=_x({armS:t,armN:r,isTutorialHazard:e,lastConnectorKind:this.lastConnectorKind,intensity:n.intensity,district:n.district,directive:s,railwayTrainCoaches:o,railwayTrainSpeedMs:a,cursorDist:this.cursorDist,id:this.nextId++});return this.director.onConnectorSpawned(l),this.currentProfile=l.arms.N,this.lastConnectorKind=l.connectorKind,this.cursorDist=l.endDist,l}}const wx=.68,Cx=.26,Px=1.58;function re(i){const t=[];for(let e=0;e<i.length-1;e++){const n=i[e],s=i[e+1];n!==void 0&&s!==void 0&&t.push([n[0],n[1],s[0],s[1]])}return t}function Ie(...i){const t=[];for(let e=0;e<i.length;e++){const n=i[e];if(n!==void 0)for(let s=0;s<n.length;s++){const r=n[s];r!==void 0&&t.push(r)}}return t}const Pu=Ie(re([[0,0],[.5,1],[1,0]]),[[.18,.36,.82,.36]]),Iu=re([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.76,0],[1,.18]]),Lu=Ie(re([[1,1],[0,1],[0,0],[1,0]]),[[0,.52,.78,.52]]),Du=re([[0,1],[0,0],[1,0]]),Nu=re([[0,0],[0,1],[1,0],[1,1]]),qo=re([[.24,1],[.76,1],[1,.78],[1,.22],[.76,0],[.24,0],[0,.22],[0,.78],[.24,1]]),Ou=re([[1,.84],[.76,1],[.22,1],[0,.82],[0,.62],[.22,.52],[.78,.48],[1,.36],[1,.18],[.76,0],[.22,0],[0,.16]]),Al=re([[0,1],[1,1],[0,0],[1,0]]),Xr=[[.42,1.12,.74,1.32]],Ix=[[.45,1.18,.55,1.24],[.55,1.18,.45,1.24]],yl={A:{width:1,strokes:Pu},B:{width:1,strokes:Ie(re([[0,0],[0,1],[.74,1],[.96,.84],[.96,.66],[.74,.52],[0,.52]]),re([[.74,.52],[1,.36],[1,.16],[.76,0],[0,0]]))},C:{width:1,strokes:Iu},D:{width:1,strokes:re([[0,0],[0,1],[.68,1],[1,.74],[1,.26],[.68,0],[0,0]])},E:{width:1,strokes:Lu},F:{width:.92,strokes:Ie(re([[0,0],[0,1],[.92,1]]),[[0,.52,.72,.52]])},G:{width:1,strokes:re([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.8,0],[1,.2],[1,.48],[.54,.48]])},H:{width:1,strokes:[[0,0,0,1],[1,0,1,1],[0,.52,1,.52]]},I:{width:.56,strokes:[[.04,1,.52,1],[.28,1,.28,0],[.04,0,.52,0]]},J:{width:.92,strokes:re([[.92,1],[.92,.22],[.68,0],[.22,0],[0,.22]])},K:{width:1,strokes:[[0,0,0,1],[1,1,0,.46],[.28,.62,1,0]]},L:{width:.92,strokes:Du},M:{width:1.12,strokes:re([[0,0],[0,1],[.56,.36],[1.12,1],[1.12,0]])},N:{width:1,strokes:Nu},O:{width:1,strokes:qo},P:{width:1,strokes:re([[0,0],[0,1],[.76,1],[1,.82],[1,.62],[.76,.46],[0,.46]])},Q:{width:1,strokes:Ie(qo,[[.62,.28,1.04,-.06]])},R:{width:1,strokes:Ie(re([[0,0],[0,1],[.76,1],[1,.82],[1,.64],[.76,.48],[0,.48]]),[[.58,.48,1,0]])},S:{width:1,strokes:Ou},T:{width:1,strokes:[[0,1,1,1],[.5,1,.5,0]]},U:{width:1,strokes:re([[0,1],[0,.22],[.24,0],[.76,0],[1,.22],[1,1]])},V:{width:1,strokes:re([[0,1],[.5,0],[1,1]])},W:{width:1.16,strokes:re([[0,1],[.24,0],[.58,.62],[.92,0],[1.16,1]])},X:{width:1,strokes:[[0,1,1,0],[1,1,0,0]]},Y:{width:1,strokes:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},Z:{width:1,strokes:Al},Ą:{width:1,strokes:Ie(Pu,re([[.94,0],[.82,-.18],[1.04,-.22]]))},Ć:{width:1,strokes:Ie(Iu,Xr)},Ę:{width:1,strokes:Ie(Lu,re([[.76,0],[.64,-.18],[.9,-.22]]))},Ł:{width:.94,strokes:Ie(Du,[[-.1,.36,.56,.72]])},Ń:{width:1,strokes:Ie(Nu,Xr)},Ó:{width:1,strokes:Ie(qo,Xr)},Ś:{width:1,strokes:Ie(Ou,Xr)},Ź:{width:1,strokes:Ie(Al,Xr)},Ż:{width:1,strokes:Ie(Al,Ix)},0:{width:1,strokes:Ie(qo,[[.18,.18,.82,.82]])},1:{width:.72,strokes:Ie(re([[.12,.78],[.42,1],[.42,0]]),[[.08,0,.72,0]])},2:{width:1,strokes:re([[.02,.78],[.24,1],[.76,1],[1,.78],[1,.58],[0,0],[1,0]])},3:{width:1,strokes:Ie(re([[.04,.86],[.26,1],[.78,1],[1,.8],[1,.64],[.74,.52],[.34,.52]]),re([[.74,.52],[1,.36],[1,.18],[.76,0],[.24,0],[.02,.16]]))},4:{width:1,strokes:Ie(re([[.78,0],[.78,1],[0,.34],[1,.34]]))},5:{width:1,strokes:re([[.98,1],[.04,1],[.04,.56],[.76,.56],[1,.38],[1,.18],[.76,0],[.22,0],[0,.16]])},6:{width:1,strokes:re([[.92,.86],[.72,1],[.26,1],[0,.76],[0,.2],[.24,0],[.76,0],[1,.2],[1,.42],[.76,.56],[0,.56]])},7:{width:1,strokes:re([[0,1],[1,1],[.32,0]])},8:{width:1,strokes:Ie(re([[.24,.52],[.04,.68],[.04,.84],[.26,1],[.74,1],[.96,.84],[.96,.68],[.76,.52],[.24,.52],[0,.36],[0,.18],[.24,0],[.76,0],[1,.18],[1,.36],[.76,.52]]))},9:{width:1,strokes:re([[1,.46],[.24,.46],[0,.62],[0,.82],[.24,1],[.76,1],[1,.8],[1,.22],[.76,0],[.24,0],[.06,.14]])}," ":{width:.62,strokes:[]},".":{width:.28,strokes:[[.1,0,.2,.08],[.1,.08,.2,0]]},",":{width:.32,strokes:[[.2,.1,.06,-.14]]},"!":{width:.34,strokes:[[.17,1,.17,.28],[.17,.1,.17,0]]},"?":{width:.92,strokes:Ie(re([[.08,.78],[.28,1],[.74,1],[.92,.82],[.92,.64],[.46,.42],[.46,.28]]),[[.46,.1,.46,0]])},"*":{width:.72,strokes:[[.36,.54,.36,.98],[.14,.64,.58,.88],[.58,.64,.14,.88]]},":":{width:.3,strokes:[[.15,.72,.15,.64],[.15,.24,.15,.16]]},"/":{width:.72,strokes:[[.06,0,.66,1]]},"-":{width:.72,strokes:[[.08,.5,.64,.5]]},"+":{width:.76,strokes:[[.06,.5,.7,.5],[.38,.18,.38,.82]]},"[":{width:.48,strokes:re([[.42,1.04],[.1,1.04],[.1,-.04],[.42,-.04]])},"]":{width:.48,strokes:re([[.06,1.04],[.38,1.04],[.38,-.04],[.06,-.04]])},"(":{width:.48,strokes:re([[.42,1.04],[.16,.72],[.16,.28],[.42,-.04]])},")":{width:.48,strokes:re([[.06,1.04],[.32,.72],[.32,.28],[.06,-.04]])},"%":{width:1,strokes:Ie([[.06,0,.94,1]],re([[.06,.94],[.3,.94],[.3,.7],[.06,.7],[.06,.94]]),re([[.7,.3],[.94,.3],[.94,.06],[.7,.06],[.7,.3]]))},"'":{width:.26,strokes:[[.13,1,.13,.74]]},'"':{width:.5,strokes:[[.12,1,.12,.76],[.38,1,.38,.76]]}},Lx=`
in vec3 aStart;
in vec3 aEnd;
in vec4 aColor;

uniform float uLineWidth;
uniform float uGlow;

out vec2 vLocalPos;
out float vSegLen;
out vec4 vColor;
out float vDist;
out float vPad;

void main() {
  vec2 delta = aEnd.xy - aStart.xy;
  float segLen = length(delta);
  vec2 dir = segLen > 1e-5 ? delta / segLen : vec2(1.0, 0.0);
  vec2 perp = vec2(-dir.y, dir.x);

  // Generous quad padding so CRT phosphor halo decays smoothly to 0 before quad edges
  float pad = uLineWidth * (4.0 + uGlow * 5.0) + 0.004;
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
  vPad = pad;

  vec4 mvPosition = modelViewMatrix * vec4(localPos, 1.0);
  vDist = length(mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`,Dx=`
uniform float uTime;
uniform float uLineWidth;
uniform float uGlow;
uniform float uFogDensity;
uniform float uKickPulse;

in vec2 vLocalPos;
in float vSegLen;
in vec4 vColor;
in float vDist;
in float vPad;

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
  // Smoothly zero out glow before the quad boundary so rectangular quad edges never appear
  float edgeFade = 1.0 - smoothstep(vPad * 0.52, vPad * 0.96, d);

  // CRT / Vectrex Gaussian electron beam profile: soft hot core + colored phosphor + smooth bloom
  float coreSigma = max(lw * 0.58, aa * 0.95);
  float innerSigma = max(lw * 1.35, aa * 1.5);
  float core = exp(-0.5 * (d * d) / (coreSigma * coreSigma));
  float inner = exp(-0.5 * (d * d) / (innerSigma * innerSigma)) * 0.34 * edgeFade;
  float halo = exp(-d / max(lw * 2.2, 0.01)) * 0.18 * uGlow * edgeFade;

  // Sub-pixel coverage attenuation: smooths distant shimmering while keeping 3D signs readable
  float subPixelCoverage = clamp(pow(lw / max(aa * 0.75, lw), 0.55), 0.42, 1.0);

  float shimmer = 0.97 + 0.03 * sin(uTime * 6.0);
  float kickShift = clamp(uKickPulse * vColor.a, 0.0, 1.0);
  vec3 hotYellow = vec3(1.0, 0.95, 0.24);
  vec3 baseCol = mix(vColor.rgb, hotYellow, kickShift);
  float boost = 1.0 + uKickPulse * (0.18 + 0.30 * vColor.a);

  // Gently whiten the center of the beam while keeping outer phosphor richly saturated
  float hotMix = clamp(core * 0.34, 0.0, 0.42);
  vec3 beamCol = mix(baseCol, vec3(1.0), hotMix);
  float energy = (core * 0.96 + inner + halo) * shimmer * boost * subPixelCoverage;

  #ifdef STROKE_NORMAL_BLEND
  float alpha = clamp(energy, 0.0, 1.0);
  vec3 col = beamCol * min(1.25, 0.85 + core * 0.4);
  #else
  vec3 col = beamCol * energy;
  float alpha = clamp(energy, 0.0, 1.0);
  #endif

  if (uFogDensity > 0.0) {
    float fog = exp(-uFogDensity * vDist);
    col *= fog;
    alpha *= fog;
  }

  if (alpha < 0.004) discard;
  #ifdef STROKE_NORMAL_BLEND
  fragColor = vec4(col, alpha);
  #else
  fragColor = vec4(col, 1.0);
  #endif
}
`,Nx={ą:"Ą",ć:"Ć",ę:"Ę",ł:"Ł",ń:"Ń",ó:"Ó",ś:"Ś",ź:"Ź",ż:"Ż"};function Fu(i){const t=i.charCodeAt(0);return t>=97&&t<=122?String.fromCharCode(t-32):Nx[i]??i}const Ox=[[-.08,.56],[.08,.56],[.08,.28],[.22,.12],[.22,-.52],[-.22,-.52],[-.22,.12],[-.08,.28],[-.08,.56]],Fx=[[-.68,.26],[-.32,.26],[.06,.64],[.06,-.64],[-.32,-.26],[-.68,-.26],[-.68,.26]],or=-.26,Bu=[[0,.78,.09],[-.48,.66,.08],[.48,.66,.08],[-1.02,.5,.07],[1.02,.5,.07],[-1.58,.3,.05],[1.58,.3,.05]].map(([i,t,e])=>{const n=Math.sin(i),s=Math.cos(i),r=s,o=-n,a=n*t,l=or+s*t,c=n*(t*.48),h=or+s*(t*.48);return[[0,or],[c-r*e,h-o*e],[a,l],[c+r*e,h+o*e],[0,or]]});class Wa{mesh;maxStrokes;instGeo;material;aStart;aEnd;aColor;startAttr;endAttr;colorAttr;tmpColor=new Kt;scratchLineWidths=new Float32Array(32);scratchMetrics={width:0,height:0};count=0;kickToYellow=0;constructor(t,e){this.maxStrokes=Math.max(16,t);const n=new br(1,1);this.instGeo=new ka,this.instGeo.index=n.index,this.instGeo.attributes.position=n.attributes.position,n.dispose(),this.aStart=new Float32Array(this.maxStrokes*3),this.aEnd=new Float32Array(this.maxStrokes*3),this.aColor=new Float32Array(this.maxStrokes*4),this.startAttr=new pn(this.aStart,3),this.endAttr=new pn(this.aEnd,3),this.colorAttr=new pn(this.aColor,4),this.startAttr.setUsage(Zi),this.endAttr.setUsage(Zi),this.colorAttr.setUsage(Zi),this.instGeo.setAttribute("aStart",this.startAttr),this.instGeo.setAttribute("aEnd",this.endAttr),this.instGeo.setAttribute("aColor",this.colorAttr),this.instGeo.instanceCount=0;const s=e?.blendMax??!1,r=s?Uc:e?.blending??Ta,o={};!s&&r===Ss&&(o.STROKE_NORMAL_BLEND=1),this.material=new Fe({glslVersion:$i,defines:o,uniforms:{uTime:{value:0},uLineWidth:{value:e?.lineWidth??.16},uGlow:{value:e?.glow??.9},uFogDensity:{value:e?.fogDensity??0},uKickPulse:{value:0}},vertexShader:Lx,fragmentShader:Dx,transparent:!0,depthWrite:!1,depthTest:e?.depthTest??!1,blending:r,side:e?.frontOnly?$n:Pn}),s&&(this.material.blendEquation=po,this.material.blendSrc=Ti,this.material.blendDst=Ti,this.material.blendEquationAlpha=po,this.material.blendSrcAlpha=Ti,this.material.blendDstAlpha=Ti),this.mesh=new _t(this.instGeo,this.material),this.mesh.frustumCulled=!1}begin(){this.count=0,this.kickToYellow=0}setKickToYellow(t){this.kickToYellow=Math.max(0,Math.min(1,t))}addSegment(t,e,n,s,r,o,a){this.count>=this.maxStrokes||(this.tmpColor.setHex(a),this.addSegmentRgb(t,e,n,s,r,o,this.tmpColor.r,this.tmpColor.g,this.tmpColor.b))}addSegmentRgb(t,e,n,s,r,o,a,l,c){if(this.count>=this.maxStrokes)return;const h=this.count*3,d=this.count*4;this.aStart[h]=t,this.aStart[h+1]=e,this.aStart[h+2]=n,this.aEnd[h]=s,this.aEnd[h+1]=r,this.aEnd[h+2]=o,this.aColor[d]=a,this.aColor[d+1]=l,this.aColor[d+2]=c,this.aColor[d+3]=this.kickToYellow,this.count++}addBox(t,e,n,s,r,o=0){const a=n*.5,l=s*.5,c=t-a,h=t+a,d=e-l,u=e+l;this.tmpColor.setHex(r);const p=this.tmpColor.r,m=this.tmpColor.g,_=this.tmpColor.b;this.addSegmentRgb(c,u,o,h,u,o,p,m,_),this.addSegmentRgb(h,u,o,h,d,o,p,m,_),this.addSegmentRgb(h,d,o,c,d,o,p,m,_),this.addSegmentRgb(c,d,o,c,u,o,p,m,_)}addText(t,e){const n=e.scale,s=n*wx,r=n*Cx,o=n*(e.lineSpacing??Px),a=e.align??"left",l=e.z??0;let c=0,h=0,d=0,u=0;const p=t.length,m=yl[" "];for(let w=0;w<=p;w++)if(w===p||t.charCodeAt(w)===10)h<this.scratchLineWidths.length&&(this.scratchLineWidths[h]=d),d>c&&(c=d),h++,d=0,u=0;else{const T=yl[Fu(t[w])]??m;u>0&&(d+=r),d+=T.width*s,u++}const _=(h-1)*o+n,g=e.y+_*.5-n;this.tmpColor.setHex(e.color);const f=this.tmpColor.r,M=this.tmpColor.g,S=this.tmpColor.b;let x=0,E=this.scratchLineWidths[0]??0,v=a==="center"?e.x-E*.5:a==="right"?e.x-E:e.x,y=g;for(let w=0;w<p;w++){if(t.charCodeAt(w)===10){x++,E=x<this.scratchLineWidths.length?this.scratchLineWidths[x]??0:0,v=a==="center"?e.x-E*.5:a==="right"?e.x-E:e.x,y=g-x*o;continue}const A=yl[Fu(t[w])]??m,T=A.strokes;for(let R=0;R<T.length;R++){const O=T[R];O&&this.addSegmentRgb(v+O[0]*s,y+O[1]*n,l,v+O[2]*s,y+O[3]*n,l,f,M,S)}v+=A.width*s+r}return this.scratchMetrics.width=c,this.scratchMetrics.height=_,this.scratchMetrics}addIcon(t){const{icon:e,x:n,y:s,scale:r,color:o}=t,a=t.z??0,l=t.secondaryColor??o;if(e==="prohibition_bottle"){this.drawCircle(n,s,a,r*.92,14,l),this.drawPolyline(Ox,n,s,a,r,o),this.addSegment(n-.16*r,s-.06*r,a,n+.16*r,s-.06*r,a,o),this.addSegment(n-.16*r,s-.28*r,a,n+.16*r,s-.28*r,a,o),this.drawProhibitionSlash(n,s,a,r,l);return}if(e==="prohibition_leaf"){this.drawCircle(n,s,a,r*.92,14,l),this.addSegment(n,s+(or-.24)*r,a,n,s+or*r,a,o);for(let c=0;c<Bu.length;c++){const h=Bu[c];h&&this.drawPolyline(h,n,s,a,r,o)}this.drawProhibitionSlash(n,s,a,r,l);return}if(e==="brake_pedal"){const h=Math.PI*2/14*2;this.drawCircle(n,s,a,r*.62,14,o),this.drawArc(n,s,a,r*.88,-h,h,4,l),this.drawArc(n,s,a,r*.88,Math.PI-h,Math.PI+h,4,l),this.addSegment(n,s+.32*r,a,n,s-.06*r,a,o),this.addSegment(n,s-.22*r,a,n,s-.3*r,a,o);return}if(e==="arrow_down"){this.addSegment(n,s+.7*r,a,n,s-.65*r,a,o),this.addSegment(n,s-.65*r,a,n-.42*r,s-.22*r,a,o),this.addSegment(n,s-.65*r,a,n+.42*r,s-.22*r,a,o);return}if(e==="arrow_left"){this.addSegment(n+.7*r,s,a,n-.65*r,s,a,o),this.addSegment(n-.65*r,s,a,n-.22*r,s+.42*r,a,o),this.addSegment(n-.65*r,s,a,n-.22*r,s-.42*r,a,o);return}if(e==="arrow_right"){this.addSegment(n-.7*r,s,a,n+.65*r,s,a,o),this.addSegment(n+.65*r,s,a,n+.22*r,s+.42*r,a,o),this.addSegment(n+.65*r,s,a,n+.22*r,s-.42*r,a,o);return}if(e==="arrow_down_right"){this.addSegment(n-.7*r,s+.7*r,a,n+.65*r,s-.65*r,a,o),this.addSegment(n+.65*r,s-.65*r,a,n+.1*r,s-.65*r,a,o),this.addSegment(n+.65*r,s-.65*r,a,n+.65*r,s-.1*r,a,o);return}if(e==="sound_on"||e==="sound_off"){this.drawPolyline(Fx,n,s,a,r,o),e==="sound_on"?(this.drawArc(n+.08*r,s,a,.36*r,-.68,.68,5,o),this.drawArc(n+.08*r,s,a,.66*r,-.68,.68,6,o)):(this.addSegment(n+.26*r,s+.26*r,a,n+.74*r,s-.26*r,a,o),this.addSegment(n+.26*r,s-.26*r,a,n+.74*r,s+.26*r,a,o));return}if(e==="fullscreen_enter"||e==="fullscreen_exit"){const c=.78*r,h=.26*r;e==="fullscreen_enter"?(this.addSegment(n-c,s+h,a,n-c,s+c,a,o),this.addSegment(n-c,s+c,a,n-h,s+c,a,o),this.addSegment(n+h,s+c,a,n+c,s+c,a,o),this.addSegment(n+c,s+c,a,n+c,s+h,a,o),this.addSegment(n+c,s-h,a,n+c,s-c,a,o),this.addSegment(n+c,s-c,a,n+h,s-c,a,o),this.addSegment(n-h,s-c,a,n-c,s-c,a,o),this.addSegment(n-c,s-c,a,n-c,s-h,a,o)):(this.addSegment(n-c,s+h,a,n-h,s+h,a,o),this.addSegment(n-h,s+h,a,n-h,s+c,a,o),this.addSegment(n+h,s+c,a,n+h,s+h,a,o),this.addSegment(n+h,s+h,a,n+c,s+h,a,o),this.addSegment(n+c,s-h,a,n+h,s-h,a,o),this.addSegment(n+h,s-h,a,n+h,s-c,a,o),this.addSegment(n-h,s-c,a,n-h,s-h,a,o),this.addSegment(n-h,s-h,a,n-c,s-h,a,o))}}commit(){if(this.instGeo.instanceCount=this.count,this.count>0){const t=this.count*3;this.startAttr.clearUpdateRanges(),this.startAttr.addUpdateRange(0,t),this.startAttr.needsUpdate=!0,this.endAttr.clearUpdateRanges(),this.endAttr.addUpdateRange(0,t),this.endAttr.needsUpdate=!0,this.colorAttr.clearUpdateRanges(),this.colorAttr.addUpdateRange(0,this.count*4),this.colorAttr.needsUpdate=!0}}setLineWidth(t){const e=this.material.uniforms.uLineWidth;e&&(e.value=t)}updateUniforms(t,e){const n=this.material.uniforms.uTime,s=this.material.uniforms.uKickPulse;n&&(n.value=t),s&&(s.value=e)}dispose(){this.instGeo.dispose(),this.material.dispose()}drawPolyline(t,e,n,s,r,o){this.tmpColor.setHex(o);const a=this.tmpColor.r,l=this.tmpColor.g,c=this.tmpColor.b;for(let h=0;h<t.length-1;h++){const d=t[h],u=t[h+1];!d||!u||this.addSegmentRgb(e+d[0]*r,n+d[1]*r,s,e+u[0]*r,n+u[1]*r,s,a,l,c)}}drawCircle(t,e,n,s,r,o){this.tmpColor.setHex(o);const a=this.tmpColor.r,l=this.tmpColor.g,c=this.tmpColor.b;for(let h=0;h<r;h++){const d=h/r*Math.PI*2,u=(h+1)/r*Math.PI*2;this.addSegmentRgb(t+Math.cos(d)*s,e+Math.sin(d)*s,n,t+Math.cos(u)*s,e+Math.sin(u)*s,n,a,l,c)}}drawArc(t,e,n,s,r,o,a,l){this.tmpColor.setHex(l);const c=this.tmpColor.r,h=this.tmpColor.g,d=this.tmpColor.b;for(let u=0;u<a;u++){const p=r+(o-r)*u/a,m=r+(o-r)*(u+1)/a;this.addSegmentRgb(t+Math.cos(p)*s,e+Math.sin(p)*s,n,t+Math.cos(m)*s,e+Math.sin(m)*s,n,c,h,d)}}drawProhibitionSlash(t,e,n,s,r){const o=11*Math.PI/14,a=s*.92*Math.cos(Math.PI/14),l=Math.cos(o)*a,c=Math.sin(o)*a;this.addSegment(t+l,e+c,n,t-l,e-c,n,r)}}function Bx(i,t,e,n){const s=ae(t);s.hull?.dispose();const r=_n(0,e,n?.doubleSide??!1);i.add(new _t(s.fill,r));const o=Ce(16777215,e,{kickWeight:n?.kickWeight??.6,perInstanceColor:!0}),a=new _t(s.edges,o);a.renderOrder=2,a.frustumCulled=!1,i.add(a)}function Ux(i,t,e,n,s=192){const r=new Wa(s,{lineWidth:n,glow:.45,depthTest:!0,fogDensity:qn.FOG_DENSITY_BASE,blendMax:!0});return r.begin(),r.addText(i,{x:0,y:0,z:0,scale:e,color:t,align:"center"}),r.commit(),r.mesh}function Gf(){const i=new ot;i.addBox(0,.42,0,1,.84,1),i.addBox(0,.86,0,1.05,.05,1.05);const t=[-.5,.88,.5],e=[.5,.88,.5],n=[.5,.88,-.5],s=[-.5,.88,-.5],r=[-.26,1,.48],o=[.26,1,.48],a=[.26,1,-.48],l=[-.26,1,-.48];i.addPoly([t,e,o,r]),i.addPoly([n,s,l,a]),i.addPoly([e,n,a,o]),i.addPoly([s,t,r,l]),i.addPoly([r,o,a,l]);for(const m of[-1,1]){const _=m*.51;for(let g=0;g<3;g++){const f=.22+g*.24;for(const M of[-.28,0,.28])i.addBox(_,f,M,.02,.13,.14)}}const c=new ot;c.addBox(0,.5,0,1,1,1),c.addBox(0,1.045,-.15,.38,.09,.2),c.addBox(0,1.045,.22,.38,.09,.2);for(const m of[-1,1]){const _=m*.53;for(let g=0;g<4;g++){const f=.2+g*.21;for(const M of[-.34,-.11,.11,.34])c.addBox(_,f,M,.07,.08,.15)}}const h=new ot;h.addBox(0,.45,0,1,.9,1),h.addBox(0,.94,0,1.08,.08,1.08);const d=i.build(),u=c.build(),p=h.build();return{kamienica:d,prlBlock:u,cornerShopShell:p,dispose(){d.dispose(),u.dispose(),p.dispose()}}}function Uu(i,t,e){const n=new de,s=i==="zabka",r=s?Q.ZABKA_GREEN:Q.POCZTA_RED,o=s?Q.ZABKA_YELLOW:Q.POCZTA_YELLOW,a=s?"ŻABKA":"POCZTA POLSKA",l=new ot;l.addBox(0,1.9,0,6.2,3.8,.4);const c=new ot;c.addBox(0,3.35,.33,6.3,.95,.24),c.addBox(-1.45,1.45,.24,2.2,1.95,.06),c.addBox(1.55,1.2,.24,1.35,2.3,.06),Bx(n,[{builder:l,colorHex:r,thicknessScale:1.1},{builder:c,colorHex:o,thicknessScale:1.2}],e,{kickWeight:.65});const d=Ux(a,r,s?.62:.42,.055,256);return d.position.set(0,3.35,.49),n.add(d),n.rotation.y=t===-1?Math.PI*.42:-Math.PI*.42,n}function So(i,t,e,n){const s=new fe;return s.makeRotationY(n),s.setPosition(i,t,e),s}function ur(i,t){return t==="S"?i.S:t==="N"?i.N:t==="W"?i.W:i.E}function Le(i,t,e,n,s,r,o){const a=s*.5,l=r*.5,c=[[t-a,e-l,n],[t+a,e-l,n],[t+a,e+l,n],[t-a,e+l,n]];i.addPoly(c,o)}function Jo(i,t,e,n,s){const r=[[t,e-s,n],[t+s,e,n],[t,e+s,n],[t-s,e,n]];i.addPoly(r)}function ci(i,t,e,n,s,r,o){const a=[];for(let l=0;l<r;l++){const c=o+l/r*Math.PI*2;a.push([t+Math.cos(c)*s,e+Math.sin(c)*s,n])}i.addPoly(a)}function yi(i,t,e,n,s,r,o,a,l=1){const c=a?[[0,-o],[s,r],[-s,r]]:[[-s,-o],[s,-o],[0,r]],h=c[0],d=c[1],u=c[2],p=(h[0]+d[0]+u[0])/3,m=(h[1]+d[1]+u[1])/3,_=[[t+p+(h[0]-p)*l,e+m+(h[1]-m)*l,n],[t+p+(d[0]-p)*l,e+m+(d[1]-m)*l,n],[t+p+(u[0]-p)*l,e+m+(u[1]-m)*l,n]];i.addPoly(_)}function kx(i,t,e,n,s,r,o,a){const l=Math.cos(o),c=Math.sin(o),h=r/c,d=r/l,u=[t+h,e,n],p=[t,e+d,n],m=[t-h,e,n],_=[t,e-d,n];i.addPoly([_,u,p,m],[!1,!1,!1,!1]);const f=[[u,p,l,c],[p,m,-l,c],[m,_,-l,-c],[_,u,l,-c]];for(let M=0;M<f.length;M++){const S=f[M];if(!S)continue;const[x,E,v,y]=S,w=-y,A=v,T=(R,O)=>[t+v*(s*R)+w*(O*r),e+y*(s*R)+A*(O*r),n];{const R=T(1,-1),O=T(1,1);i.addPoly([x,R,O,E],[!0,!0,!0,!1])}}}function Hx(i){const t=_n(0,i,!1,!1);return t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!1,t}const ku=new WeakMap;function Mi(i){return i.userData.shared=!0,i}function As(i){const t=ku.get(i);if(t!==void 0)return t;const e=_n(0,i,!0);e.polygonOffset=!1;const n={opaqueFill:Mi(_n(0,i,!1)),doublePlateFill:Mi(e),orderedFill:Mi(Hx(i)),poleEdges:Mi(Ce(Q.METAL_POLE,i,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1})),trackEdges:Mi(Ce(Q.WHITE,i,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1})),armEdges:Mi(Ce(Q.WHITE,i,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1})),signFrontEdges:Mi(Ce(Q.WHITE,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.55,thicknessScale:1})),signBackEdges:Mi(Ce(Q.METAL_POLE,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.25,thicknessScale:1.05})),g1RedEdges:Mi(Ce(Q.SIGNAL_RED,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.85,thicknessScale:1.35}))};return ku.set(i,n),n}function Xn(i,t,e,n){const s=_n(e,n,!1,!0);s.polygonOffset=!1;const r=Ce(t,n,{perInstanceFaceNormal:!0,kickWeight:0,thicknessScale:1.25});return{fillMat:s,edgeMat:r,brightHex:i,dimHex:t,glowHex:e,fillMeshes:[]}}function dr(i,t){const e=i.fillMat.uniforms.u_useFill;e&&(e.value=t?1:0);const n=i.fillMat.uniforms.u_fillColor;n&&n.value instanceof Kt&&n.value.setHex(i.glowHex);const s=i.edgeMat.uniforms.u_color;s&&s.value instanceof Kt&&s.value.setHex(t?i.brightHex:i.dimHex);const r=i.edgeMat.uniforms.u_kickWeight;r&&(r.value=t?.85:0);for(let o=0;o<i.fillMeshes.length;o++){const a=i.fillMeshes[o];a&&(a.visible=t)}}const Gx=["S","N","W","E"],Yr=["S","W","N","E"];function Wf(){return{baseFill:new ot,backOutline:new ot,layer0:[],layer1:[],layer2:[],stopSignY:null}}function Wx(i){const t=Yr.indexOf(i),e=t>=0?t:0;return{down:Yr[e%4],left:Yr[(e+1)%4],up:Yr[(e+2)%4],right:Yr[(e+3)%4]}}function fr(i,t){Jo(i.baseFill,0,t,.095,.44),Jo(i.backOutline,0,t,.078,.44);const s=new ot;Jo(s,0,t,.105,.44),i.layer0.push({builder:s,colorHex:Q.WHITE,thicknessScale:1.25});const r=new ot;Jo(r,0,t,.116,.3),i.layer1.push({builder:r,colorHex:Q.SIGNAL_AMBER,thicknessScale:1.3})}function Ic(i,t){fr(i,t);const e=.285,n=.055,s=Math.SQRT1_2,r=[[(-e+n)*s,t+(-e-n)*s,.128],[(e+n)*s,t+(e-n)*s,.128],[(e-n)*s,t+(e+n)*s,.128],[(-e-n)*s,t+(-e+n)*s,.128]],o=new ot;o.addPoly(r),i.layer2.push({builder:o,colorHex:Q.SIGNAL_RED,thicknessScale:1.35})}function io(i,t){const s=Math.PI/8;ci(i.baseFill,0,t,.095,.44,8,s),ci(i.backOutline,0,t,.078,.44,8,s);const r=new ot;ci(r,0,t,.105,.44,8,s),i.layer0.push({builder:r,colorHex:Q.SIGNAL_RED,thicknessScale:1.35});const o=new ot;ci(o,0,t,.114,.395,8,s),i.layer0.push({builder:o,colorHex:Q.WHITE,thicknessScale:.9}),i.stopSignY=t}function ir(i,t){yi(i.baseFill,0,t,.095,.44,.342,.42,!0,1),yi(i.backOutline,0,t,.078,.44,.342,.42,!0,1);const r=new ot;yi(r,0,t,.105,.44,.342,.42,!0,1),i.layer0.push({builder:r,colorHex:Q.SIGNAL_RED,thicknessScale:1.35});const o=new ot;yi(o,0,t,.116,.44,.342,.42,!0,.68),i.layer1.push({builder:o,colorHex:Q.SIGNAL_AMBER,thicknessScale:1.2})}function zf(i,t){yi(i.baseFill,0,t,.095,.44,.42,.342,!1,1),yi(i.backOutline,0,t,.078,.44,.42,.342,!1,1);const r=new ot;yi(r,0,t,.105,.44,.42,.342,!1,1),i.layer0.push({builder:r,colorHex:Q.SIGNAL_RED,thicknessScale:1.35});const o=new ot;yi(o,0,t,.116,.44,.42,.342,!1,.7),i.layer1.push({builder:o,colorHex:Q.SIGNAL_AMBER,thicknessScale:1.15});const a=new ot;kx(a,0,t-.088,.128,.155,.032,Math.PI*.25),i.layer2.push({builder:a,colorHex:Q.WHITE,thicknessScale:1.35})}function xa(i,t,e,n,s){Le(i.baseFill,0,t,.095,.62,.62),Le(i.backOutline,0,t,.078,.62,.62);const o=new ot;Le(o,0,t,.105,.62,.62),i.layer0.push({builder:o,colorHex:Q.SIGNAL_AMBER,thicknessScale:1.2});const a=Wx(e),[l,c]=s,h=w=>{const A=a[w];return A===l||A===c},d=w=>ur(n,a[w])!==null,u=new ot,p=.026,m=.22;let _=!1;d("down")&&!h("down")&&(Le(u,0,t-m*.5,.115,p*2,m),_=!0),d("up")&&!h("up")&&(Le(u,0,t+m*.5,.115,p*2,m),_=!0),d("left")&&!h("left")&&(Le(u,-m*.5,t,.115,m,p*2),_=!0),d("right")&&!h("right")&&(Le(u,m*.5,t,.115,m,p*2),_=!0),_&&i.layer1.push({builder:u,colorHex:Q.METAL_POLE,thicknessScale:.95});const g=h("down"),f=h("up"),M=h("left"),S=h("right"),x=new ot,E=.064,v=.235,y=.128;if(Le(x,0,t,y,E*2,E*2,[!g,!S,!f,!M]),g){const w=v-E;Le(x,0,t-E-w*.5,y,E*2,w,[!0,!0,!1,!0])}if(f){const w=v-E;Le(x,0,t+E+w*.5,y,E*2,w,[!1,!0,!0,!0])}if(M){const w=v-E;Le(x,-E-w*.5,t,y,w,E*2,[!0,!1,!0,!0])}if(S){const w=v-E;Le(x,E+w*.5,t,y,w,E*2,[!0,!0,!0,!1])}i.layer2.push({builder:x,colorHex:Q.WHITE,thicknessScale:1.35})}function Vf(i,t,e){if(t==="S")return i.playerSubordinateSign??"yield";const n=ur(i.arms,t);if(!n||!i.priorityPair)return"yield";const[s,r]=i.priorityPair,o=ur(i.arms,s)??i.arms.S,a=ur(i.arms,r)??i.arms.S,l=Math.max(Yt[o].curbX,Yt[a].curbX);return Yt[n].curbX<l||i.playerSubordinateSign==="stop"||(i.seed*1103515245+e*12345>>>16&3)===0?"stop":"yield"}function zx(i){const t=-i.southApron,e=-(i.southApron+i.crossHalfZ*2),n=Yt[i.arms.S].curbX,s=Yt[i.arms.N].curbX,r=Math.max(n,s),o=.95,a=i.control==="SIGNALIZED",l=a?i.crosswalkSouth?9.8:.4:1.4,c=a?i.crosswalkNorth?9.8:.4:1.4,h=a?9.8:1.4,d=[{arm:"S",x:n+o,z:Math.min(-.6,t+l),rotY:0},{arm:"N",x:-(s+o),z:Math.max(-i.length+.6,e-c),rotY:Math.PI}];return i.arms.W!==null&&d.push({arm:"W",x:-(r+h),z:Math.min(-.4,t+o),rotY:-Math.PI*.5}),i.arms.E!==null&&d.push({arm:"E",x:r+h,z:Math.max(-i.length+.4,e-o),rotY:Math.PI*.5}),d}function Vx(i,t){const e=new de;if(i.connectorKind==="RAILWAY"||i.connectorKind==="SEAMLESS_PARKING"||i.control!=="PRIORITY_PAIR"&&i.control!=="EQUAL_RIGHT_HAND"&&i.control!=="SIGNALIZED"||i.control==="SIGNALIZED"&&!i.signalFlashingAmber&&(i.seed&255)>=218)return e;const n=i.priorityPair!==null?i.priorityPair[0]==="S"||i.priorityPair[1]==="S":Math.max(Yt[i.arms.S].roadClass,Yt[i.arms.N].roadClass)>=Math.max(i.arms.W!==null?Yt[i.arms.W].roadClass:0,i.arms.E!==null?Yt[i.arms.E].roadClass:0),s=zx(i),r=As(t),o=[],a=[],l=[],c=[],h=[],d=[];for(let u=0;u<s.length;u++){const p=s[u];if(!p)continue;const m=p.arm,_=ur(i.arms,m);if(!_)continue;const g=Wf();let f=3.18;if(i.control==="EQUAL_RIGHT_HAND")zf(g,3.15),f=3.2;else if(i.control==="SIGNALIZED"){const v=m==="S"||m==="N";(n?v:!v)?fr(g,2.65):ir(g,2.65),f=0}else if(i.control==="PRIORITY_PAIR"&&i.priorityPair!==null){const[v,y]=i.priorityPair;if(m===v||m===y)i.showT6Plate?(fr(g,3.65),xa(g,2.75,m,i.arms,i.priorityPair),f=3.7):(fr(g,3.15),f=3.2);else{const A=Gx.indexOf(m),T=Vf(i,m,A>=0?A:0);m==="S"||m==="N"&&(v==="W"&&y==="E"||v==="E"&&y==="W")||Yt[_].roadClass===2?i.showT6Plate?(Ic(g,4.58),T==="stop"?io(g,3.62):ir(g,3.62),xa(g,2.75,m,i.arms,i.priorityPair),f=4.64):(Ic(g,4.02),T==="stop"?io(g,2.98):ir(g,2.98),f=4.08):i.showT6Plate?(T==="stop"?io(g,3.65):ir(g,3.65),xa(g,2.75,m,i.arms,i.priorityPair),f=3.7):(T==="stop"?io(g,3.15):ir(g,3.15),f=3.2)}}const M=f<=0?.12:0,S=p.x+Math.sin(p.rotY)*M,x=p.z+Math.cos(p.rotY)*M,E=So(S,0,x,p.rotY);if(f>0){const v=new ot;v.addCylinderY(0,f*.5,0,.042,.046,f,8),o.push({builder:v,colorHex:m==="S"?Q.METAL_POLE:4608608,thicknessScale:m==="S"?.95:.85,matrix:E})}a.push({builder:g.baseFill,colorHex:0,matrix:E}),g.backOutline.getRawBuffers().pos.length>0&&l.push({builder:g.backOutline,colorHex:Q.METAL_POLE,thicknessScale:1,matrix:E,faceZ:-1});for(let v=0;v<g.layer0.length;v++){const y=g.layer0[v];y&&c.push({...y,matrix:E,faceZ:1})}for(let v=0;v<g.layer1.length;v++){const y=g.layer1[v];y&&h.push({...y,matrix:E,faceZ:1})}for(let v=0;v<g.layer2.length;v++){const y=g.layer2[v];y&&d.push({...y,matrix:E,faceZ:1})}if(g.stopSignY!==null){const v=new Wa(36,{lineWidth:.017,glow:.38,depthTest:!0,fogDensity:qn.FOG_DENSITY_BASE,frontOnly:!0,blendMax:!0});v.begin(),v.addText("STOP",{x:0,y:g.stopSignY,z:.132,scale:.185,color:Q.WHITE,align:"center"}),v.commit(),v.mesh.position.set(S,0,x),v.mesh.rotation.y=p.rotY,v.mesh.renderOrder=6,e.add(v.mesh)}}if(o.length>0){const u=ae(o);u.hull?.dispose(),e.add(new _t(u.fill,r.opaqueFill),new _t(u.edges,r.poleEdges))}if(a.length>0){const u=ae(a);u.edges.dispose(),u.hull?.dispose(),e.add(new _t(u.fill,r.doublePlateFill))}if(l.length>0){const u=ae(l);u.fill.dispose(),u.hull?.dispose();const p=new _t(u.edges,r.signBackEdges);p.renderOrder=1,e.add(p)}if(c.length>0){const u=ae(c);u.fill.dispose(),u.hull?.dispose();const p=new _t(u.edges,r.signFrontEdges);p.renderOrder=1,e.add(p)}if(h.length>0){const u=ae(h);u.hull?.dispose();const p=new _t(u.fill,r.orderedFill);p.renderOrder=2;const m=new _t(u.edges,r.signFrontEdges);m.renderOrder=3,e.add(p,m)}if(d.length>0){const u=ae(d);u.hull?.dispose();const p=new _t(u.fill,r.orderedFill);p.renderOrder=4;const m=new _t(u.edges,r.signFrontEdges);m.renderOrder=5,e.add(p,m)}return e}function Xx(i,t,e,n){const s=e-.21;Le(t,-.115,s,n,.052,.034),Le(t,0,s,n,.052,.034),Le(t,.115,s,n,.052,.034),ci(i,0,e+.105,n,.034,6,0),Le(i,0,e-.005,n,.056,.095),i.addPoly([[-.072,e-.165,n],[-.038,e-.165,n],[-.006,e-.055,n],[-.034,e-.055,n]]),i.addPoly([[.036,e-.165,n],[.07,e-.165,n],[.034,e-.055,n],[.006,e-.055,n]])}function Lc(i,t){const e=new de;if(i.length===0)return e;const n=.72,s=2.8,r=3.16,o=As(t),a=[],l=[],c=[],h=[];for(let d=0;d<i.length;d++){const u=i[d];if(!u)continue;const p=So(u.x,0,u.z,u.rotY),m=new ot;m.addCylinderY(0,r*.5,0,.042,.046,r,8),a.push({builder:m,colorHex:u.isPlayerFacing?Q.METAL_POLE:4608608,thicknessScale:u.isPlayerFacing?.95:.85,matrix:p});const _=new ot;Le(_,0,s,.095,n,n),l.push({builder:_,colorHex:0,matrix:p});const g=new ot;Le(g,0,s,.078,n,n),c.push({builder:g,colorHex:Q.METAL_POLE,thicknessScale:1,matrix:p,faceZ:-1});const f=new ot;Le(f,0,s,.106,n,n);const M=new ot;yi(M,0,s,.114,.29,.26,.27,!1,1);const S=new ot,x=new ot;Xx(S,x,s,.12),h.push({builder:f,colorHex:Q.SWIFT_L_BLUE,thicknessScale:1.35,matrix:p,faceZ:1},{builder:M,colorHex:Q.WHITE,thicknessScale:1.15,matrix:p,faceZ:1},{builder:S,colorHex:Q.WHITE,thicknessScale:1.1,matrix:p,faceZ:1},{builder:x,colorHex:Q.SWIFT_L_BLUE,thicknessScale:1.15,matrix:p,faceZ:1})}if(a.length>0){const d=ae(a);d.hull?.dispose(),e.add(new _t(d.fill,o.opaqueFill),new _t(d.edges,o.poleEdges))}if(l.length>0){const d=ae(l);d.edges.dispose(),d.hull?.dispose(),e.add(new _t(d.fill,o.doublePlateFill))}if(c.length>0){const d=ae(c);d.fill.dispose(),d.hull?.dispose();const u=new _t(d.edges,o.signBackEdges);u.renderOrder=1,e.add(u)}if(h.length>0){const d=ae(h);d.fill.dispose(),d.hull?.dispose();const u=new _t(d.edges,o.signFrontEdges);u.renderOrder=2,e.add(u)}return e}function Zs(i,t){const e=new de,n=As(t),s=Wf(),r=i==="priority_t6"?2.52:2.25,o=i==="priority_t6"?2.58:2.3;i==="priority"?fr(s,r):i==="priority_t6"?(fr(s,r),xa(s,r-.78,"S",{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},["S","E"])):i==="end_priority"?Ic(s,r):i==="stop"?io(s,r):i==="equal"?zf(s,r):ir(s,r);const a=new ot;a.addCylinderY(0,o*.5,0,.042,.046,o,8);const l=ae([{builder:a,colorHex:Q.METAL_POLE,thicknessScale:.95}]);l.hull?.dispose(),e.add(new _t(l.fill,n.opaqueFill),new _t(l.edges,n.poleEdges));const c=ae([{builder:s.baseFill,colorHex:0}]);c.edges.dispose(),c.hull?.dispose(),e.add(new _t(c.fill,n.doublePlateFill));const h=ae([{builder:s.backOutline,colorHex:Q.METAL_POLE,thicknessScale:1,faceZ:-1}]);h.fill.dispose(),h.hull?.dispose();const d=new _t(h.edges,n.signBackEdges);if(d.renderOrder=1,e.add(d),s.layer0.length>0){const u=ae(s.layer0.map(m=>({...m,faceZ:1})));u.fill.dispose(),u.hull?.dispose();const p=new _t(u.edges,n.signFrontEdges);p.renderOrder=1,e.add(p)}if(s.layer1.length>0){const u=ae(s.layer1.map(_=>({..._,faceZ:1})));u.hull?.dispose();const p=new _t(u.fill,n.orderedFill);p.renderOrder=2;const m=new _t(u.edges,n.signFrontEdges);m.renderOrder=3,e.add(p,m)}if(s.layer2.length>0){const u=ae(s.layer2.map(_=>({..._,faceZ:1})));u.hull?.dispose();const p=new _t(u.fill,n.orderedFill);p.renderOrder=4;const m=new _t(u.edges,n.signFrontEdges);m.renderOrder=5,e.add(p,m)}if(s.stopSignY!==null){const u=new Wa(36,{lineWidth:.017,glow:.38,depthTest:!0,fogDensity:qn.FOG_DENSITY_BASE,frontOnly:!0,blendMax:!0});u.begin(),u.addText("STOP",{x:0,y:s.stopSignY,z:.132,scale:.185,color:Q.WHITE,align:"center"}),u.commit(),u.mesh.renderOrder=6,e.add(u.mesh)}return e}function lo(i,t,e,n,s,r,o,a,l,c,h){i.addBox(s,r,o,a,l,c);const u=o+c*.5+.025,p=l*.29;ci(t,s,r+p,u,h,10,0),ci(e,s,r,u,h,10,0),ci(n,s,r-p,u,h,10,0)}function Yx(i,t){const e=new de,n=-i.southApron,s=-(i.southApron+i.crossHalfZ*2),r=Yt[i.arms.S].curbX,o=Yt[i.arms.N].curbX,a=Math.max(r,o),l=i.crosswalkSouth?9.8:.4,c=i.crosswalkNorth?9.8:.4,h=9.8,d=.95,u=[{arm:"S",axis:"NS",x:r+d,z:Math.min(-.5,n+l),rotY:0},{arm:"N",axis:"NS",x:-(o+d),z:Math.max(-i.length+.5,s-c),rotY:Math.PI}];i.arms.W!==null&&u.push({arm:"W",axis:"WE",x:-(a+h),z:n+d,rotY:-Math.PI*.5}),i.arms.E!==null&&u.push({arm:"E",axis:"WE",x:a+h,z:s-d,rotY:Math.PI*.5});const p=Xn(Q.SIGNAL_RED,Q.SIGNAL_RED_DIM,Q.SIGNAL_RED_GLOW_FILL,t),m=Xn(Q.SIGNAL_AMBER,Q.SIGNAL_AMBER_DIM,Q.SIGNAL_AMBER_GLOW_FILL,t),_=Xn(Q.SIGNAL_GREEN,Q.SIGNAL_GREEN_DIM,Q.SIGNAL_GREEN_GLOW_FILL,t),g=Xn(Q.SIGNAL_RED,Q.SIGNAL_RED_DIM,Q.SIGNAL_RED_GLOW_FILL,t),f=Xn(Q.SIGNAL_AMBER,Q.SIGNAL_AMBER_DIM,Q.SIGNAL_AMBER_GLOW_FILL,t),M=Xn(Q.SIGNAL_GREEN,Q.SIGNAL_GREEN_DIM,Q.SIGNAL_GREEN_GLOW_FILL,t),S=As(t),x=[],E=[],v=[],y=[],w=[],A=[],T=[];for(let N=0;N<u.length;N++){const P=u[N];if(!P)continue;const D=ur(i.arms,P.arm);if(!D)continue;const F=Yt[D],L=new ot,k=new ot,z=new ot,$=new ot;if(F.roadClass===2){L.addCylinderY(0,3.22,0,.14,.18,6.45,8);const dt=-Math.min(F.curbX*.54+.4,4),W=Math.abs(dt)+.85;L.addBox(dt*.5,6.2,0,W,.22,.22),lo(L,k,z,$,dt,5.4,.18,.64,1.56,.42,.21),lo(L,k,z,$,0,3.95,.24,.52,1.32,.36,.17)}else L.addCylinderY(0,2.35,0,.09,.11,4.7,8),lo(L,k,z,$,0,3.95,.28,.52,1.32,.36,.17);const lt=So(P.x,0,P.z,P.rotY);x.push({builder:L,colorHex:Q.METAL_POLE,thicknessScale:.95,matrix:lt}),P.axis==="NS"?(E.push({builder:k,colorHex:Q.WHITE,matrix:lt,faceZ:1}),v.push({builder:z,colorHex:Q.WHITE,matrix:lt,faceZ:1}),y.push({builder:$,colorHex:Q.WHITE,matrix:lt,faceZ:1})):(w.push({builder:k,colorHex:Q.WHITE,matrix:lt,faceZ:1}),A.push({builder:z,colorHex:Q.WHITE,matrix:lt,faceZ:1}),T.push({builder:$,colorHex:Q.WHITE,matrix:lt,faceZ:1}))}const R=(N,P)=>{if(N.length===0)return;const D=ae(N);D.hull?.dispose();const F=new _t(D.fill,P.fillMat),L=new _t(D.edges,P.edgeMat);L.renderOrder=2,P.fillMeshes.push(F),e.add(F,L)};if(R(E,p),R(v,m),R(y,_),R(w,g),R(A,f),R(T,M),x.length>0){const N=ae(x);N.hull?.dispose(),e.add(new _t(N.fill,S.opaqueFill),new _t(N.edges,S.poleEdges))}const O=(N,P,D,F)=>{dr(P,N==="red"||N==="red_yellow"),dr(D,N==="red_yellow"||N==="yellow"),dr(F,N==="green")},B=(N,P)=>{O(N,p,m,_),O(P,g,f,M)};return B("green","red"),{root:e,setPhases:B}}function Kx(i){const t=new de,e=As(i),n=new ot,s=new ot,r=new ot,o=new ot,a=2,l=-1.6;n.addCylinderY(a,3.22,0,.14,.18,6.45,8),n.addBox((a+l)*.5,6.2,0,a-l+.85,.22,.22),lo(n,s,r,o,l,5.4,.18,.64,1.56,.42,.21),lo(n,s,r,o,a,3.95,.24,.52,1.32,.36,.17);const c=ae([{builder:n,colorHex:Q.METAL_POLE,thicknessScale:.95}]);c.hull?.dispose(),t.add(new _t(c.fill,e.opaqueFill),new _t(c.edges,e.poleEdges));const h=Xn(Q.SIGNAL_RED,Q.SIGNAL_RED_DIM,Q.SIGNAL_RED_GLOW_FILL,i),d=Xn(Q.SIGNAL_AMBER,Q.SIGNAL_AMBER_DIM,Q.SIGNAL_AMBER_GLOW_FILL,i),u=Xn(Q.SIGNAL_GREEN,Q.SIGNAL_GREEN_DIM,Q.SIGNAL_GREEN_GLOW_FILL,i),p=(m,_,g)=>{const f=ae([{builder:m,colorHex:Q.WHITE,faceZ:1}]);f.hull?.dispose();const M=new _t(f.fill,_.fillMat),S=new _t(f.edges,_.edgeMat);S.renderOrder=2,_.fillMeshes.push(M),t.add(M,S),dr(_,g)};return p(s,h,!1),p(r,d,!1),p(o,u,!0),t}const Hu=new Map;function Zx(i,t){const e=[],s=new ot;s.addBox(-t*(.44*.5),0,0,.44,.14,.08),e.push({builder:s,colorHex:Q.METAL_POLE,thicknessScale:1});const o=Math.max(2,Math.round(i/.65)),a=i/o,l=.11,c=.06;for(let h=0;h<o;h++){const d=new ot,u=t*(h+.5)*a;d.addBox(u,0,0,a,l,c),e.push({builder:d,colorHex:h%2===0?Q.SIGNAL_RED:Q.WHITE,thicknessScale:1.25})}return ae(e)}function Gu(i,t){const e=`${i.toFixed(2)}:${t}`,n=Hu.get(e);if(n!==void 0)return n;const s=Zx(i,t);return s.hull?.dispose(),s.fill.userData.shared=!0,s.edges.userData.shared=!0,Hu.set(e,s),s}const va=.32,co=1.04,$o=1.52,Wu=2.04,so=va*.5-.042,qx=co*.152,Jx=co*.31,$x=so*Math.tan(Math.PI/6);function Xf(i,t){const e=new de,n=[],s=[],r=new ot,o=new ot,a=new ot;for(let f=0;f<i.length;f++){const M=i[f];if(!M)continue;const{x:S,z:x,stripeCount:E,slantDir:v}=M,y=new ot;y.addCylinderY(S,Wu*.5,x,.042,.046,Wu,8),n.push({builder:y,colorHex:Q.METAL_POLE,thicknessScale:.95});const w=new ot;Le(w,S,$o,x+.095,va,co),s.push({builder:w,colorHex:0}),Le(a,S,$o,x+.092,va,co),Le(r,S,$o,x+.097,va,co);const A=(E-1)*.5,T=$x*v,R=qx*.5;for(let O=0;O<E;O++){const B=$o+(A-O)*Jx;o.addPoly([[S-so,B-T-R,x+.099],[S+so,B+T-R,x+.099],[S+so,B+T+R,x+.099],[S-so,B-T+R,x+.099]])}}const l=ae(n);l.hull?.dispose(),e.add(new _t(l.fill,t.opaqueFill),new _t(l.edges,t.poleEdges));const c=ae(s);c.edges.dispose(),c.hull?.dispose(),e.add(new _t(c.fill,t.doublePlateFill));const h=ae([{builder:a,colorHex:Q.METAL_POLE,thicknessScale:1,faceZ:-1}]);h.fill.dispose(),h.hull?.dispose();const d=new _t(h.edges,t.signBackEdges);d.renderOrder=1,e.add(d);const u=ae([{builder:r,colorHex:Q.WHITE,thicknessScale:1.15,faceZ:1}]);u.fill.dispose(),u.hull?.dispose();const p=new _t(u.edges,t.signFrontEdges);p.renderOrder=2,e.add(p);const m=ae([{builder:o,colorHex:Q.SIGNAL_RED,thicknessScale:1,faceZ:1}]);m.hull?.dispose();const _=new _t(m.fill,t.orderedFill);_.renderOrder=3;const g=new _t(m.edges,t.g1RedEdges);return g.renderOrder=4,e.add(_,g),e}function jx(i,t,e,n){if(i<=0)return null;const s=t+.65,r=[{x:s,z:e+22,stripeCount:1,slantDir:1},{x:s,z:e+44,stripeCount:2,slantDir:1},{x:s,z:e+66,stripeCount:3,slantDir:1}];return Xf(r.slice(0,i),n)}function Qx(i){const t=As(i);return Xf([{x:-.62,z:0,stripeCount:3,slantDir:1},{x:0,z:0,stripeCount:2,slantDir:1},{x:.62,z:0,stripeCount:1,slantDir:1}],t)}function Dc(i,t,e,n=0,s=i){const r=new de,o=As(e),a=t===2,l=a?[-1.9,1.9]:[0],c=a?6.1:4.2,h=-c,d=c-.35,u=i+1.05,p=[],m=new ot,_=new ot,g=new ot,f=new ot,M=38,S=.038,x=.032,E=x-.16,v=.15,y=E-v*.5,w=i+.35,A=(At,J,st,q,C=!0)=>{const b=st*.5;At.addPoly([[-i,q,J+b],[i,q,J+b],[i,q,J-b],[-i,q,J-b]],[!0,C,!0,C])},T=(At,J,st,q,C,b)=>{const H=q-S,G=q+S,X=[J,E,G],K=[st,E,G],Mt=[st,x,G],ct=[J,x,G],ht=[J,E,H],Ht=[st,E,H],pt=[st,x,H],Rt=[J,x,H];At.addPoly([X,K,Mt,ct],[!0,b,!1,C]),At.addPoly([Ht,ht,Rt,pt],[!0,C,!1,b]),At.addPoly([ht,Ht,K,X],[!1,b,!1,C]),C&&At.addPoly([ht,X,ct,Rt],[!1,!1,!1,!1]),b&&At.addPoly([K,Ht,pt,Mt],[!1,!1,!1,!1])};for(let At=0;At<l.length;At++){const J=l[At];if(J!==void 0){for(const st of[J-.78,J+.78])m.addPoly([[-M,x,st+S],[M,x,st+S],[M,x,st-S],[-M,x,st-S]]),T(m,-M,-i,st,!0,!1),T(m,i,M,st,!1,!0);for(let st=-36;st<=36;st+=1)Math.abs(st)<w||f.addBox(st,y,J,.26,v,2.5);A(_,J-.69,.045,.022,!0),A(_,J+.69,.045,.022,!0),A(g,J-1.12,.05,.022,!0),A(g,J+1.12,.05,.022,!0)}}p.push({builder:m,colorHex:Q.WHITE,thicknessScale:1.15},{builder:_,colorHex:Q.METAL_POLE,thicknessScale:.85,maxDist:65},{builder:g,colorHex:Q.METAL_POLE,thicknessScale:.7,maxDist:65},{builder:f,colorHex:Q.RAILWAY_SLEEPER,thicknessScale:.75,maxDist:56});const R=ae(p);R.hull?.dispose(),r.add(new _t(R.fill,o.opaqueFill),new _t(R.edges,o.trackEdges));const O=[],B=[],N=[],P=Xn(Q.SIGNAL_RED,Q.REFLECTOR_RED,Q.SIGNAL_RED_GLOW_FILL,e),D=Xn(Q.SIGNAL_RED,Q.REFLECTOR_RED,Q.SIGNAL_RED_GLOW_FILL,e),F=[[d,0],[-d,Math.PI]],L=[-u,u],k=3.05;for(let At=0;At<F.length;At++){const J=F[At];if(!J)continue;const[st,q]=J,C=new ot,b=new ot,H=So(0,0,st,q);for(let G=0;G<L.length;G++){const X=L[G];if(X===void 0)continue;const K=q===0?X:-X,Mt=So(X,0,st,q),ct=new ot;ct.addCylinderY(0,k*.5,0,.11,.14,k,8),ct.addBox(0,.62,.35,.55,1.24,.55),ct.addBox(0,2.68,.14,1.06,.48,.06),O.push({builder:ct,colorHex:Q.METAL_POLE,thicknessScale:1,matrix:Mt}),ci(C,K-.3,2.68,.195,.185,10,0),ci(b,K+.3,2.68,.195,.185,10,0)}B.push({builder:C,colorHex:Q.WHITE,matrix:H,faceZ:1}),N.push({builder:b,colorHex:Q.WHITE,matrix:H,faceZ:1})}const z=ae(B);z.hull?.dispose();const $=new _t(z.fill,P.fillMat),lt=new _t(z.edges,P.edgeMat);lt.renderOrder=2,P.fillMeshes.push($);const dt=ae(N);dt.hull?.dispose();const W=new _t(dt.fill,D.fillMat),at=new _t(dt.edges,D.edgeMat);if(at.renderOrder=2,D.fillMeshes.push(W),r.add($,lt,W,at),O.length>0){const At=ae(O);At.hull?.dispose(),r.add(new _t(At.fill,o.opaqueFill),new _t(At.edges,o.poleEdges))}const ut=Math.max(1.4,u-.14),it=Gu(ut,1),vt=Gu(ut,-1),Bt=(At,J,st)=>{const q=new de;return q.position.set(At,1.08,J),q.add(new _t(st.fill,o.opaqueFill),new _t(st.edges,o.armEdges)),r.add(q),q},Tt=Bt(-u,c,it),Nt=Bt(u,c,vt),St=Bt(-u,h,it),gt=Bt(u,h,vt),U=jx(n,s,d,o);U&&r.add(U);const Dt=(At,J)=>{dr(P,At),dr(D,J)},mt=At=>{Tt.rotation.z=At,Nt.rotation.z=-At,St.rotation.z=At,gt.rotation.z=-At};return Dt(!1,!1),mt(Math.PI*.48),{root:r,curbX:i,trackCount:t,southGateLocalZ:c,northGateLocalZ:h,gatePivotX:u,gateArmLength:ut,southLeftGatePivot:Tt,southRightGatePivot:Nt,northLeftGatePivot:St,northRightGatePivot:gt,setLamps:Dt,setAllGateAngles:mt}}const ln=.008,j=.22,Ot=.014,ye=.015,En=.022,we=42,jo=16,je=.24,tv=.24,Kr=.5,zu=.5,Vu=10,Xu=12,Qe=2,ev=.6,Bn=Qe+ev;function nv(i){let t=(i|0)^2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bl(i,t){const e=i.uniforms.u_color;e!==void 0&&e.value instanceof Kt&&e.value.setHex(t)}function Yu(i){const t=i.length,e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Di,r=new tt;for(let a=0;a<t;a++){const l=i[a];if(!l)continue;const c=l[0],h=l[1];e[a*3]=c[0],e[a*3+1]=c[1],e[a*3+2]=c[2],n[a*3]=h[0],n[a*3+1]=h[1],n[a*3+2]=h[2],r.set(c[0],c[1],c[2]),s.expandByPoint(r),r.set(h[0],h[1],h[2]),s.expandByPoint(r)}const o=new ka;return o.setAttribute("position",new tn([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("a_p0",new pn(e,3)),o.setAttribute("a_p1",new pn(n,3)),o.instanceCount=t,o.boundingSphere=new Ni,s.isEmpty()||s.getBoundingSphere(o.boundingSphere),o}function Vt(i,t,e,n=qt.SEGMENT_LENGTH){const s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=Math.hypot(s,r,o);if(a<1e-4)return;const l=Math.max(1,Math.ceil(a/n));for(let c=0;c<l;c++){const h=c/l,d=(c+1)/l;i.push([[t[0]+s*h,t[1]+r*h,t[2]+o*h],[t[0]+s*d,t[1]+r*d,t[2]+o*d]])}}function Ge(i,t,e){if(t-i<.05)return[];let n=[[i,t]];for(let s=0;s<e.length;s++){const r=e[s];if(!r)continue;const o=Math.min(r[0],r[1]),a=Math.max(r[0],r[1]),l=[];for(let c=0;c<n.length;c++){const h=n[c];if(!h)continue;const d=h[0],u=h[1];a<=d||o>=u?l.push(h):(o-d>.12&&l.push([d,o]),u-a>.12&&l.push([a,u]))}n=l}return n}function Ca(i,t,e,n,s,r=ye,o=!0,a=!0){const l=n-s;if(l<.05)return;const c=e*.5,h=Math.max(1,Math.ceil(l/24));for(let d=0;d<h;d++){const u=n-l*d/h,p=n-l*(d+1)/h;i.addPoly([[t-c,r,u],[t+c,r,u],[t+c,r,p],[t-c,r,p]],[o&&d===0,!0,a&&d===h-1,!0])}}function Ei(i,t,e,n,s,r=ye,o=!0,a=!0){if(s-n<.05)return;const l=e*.5;i.addPoly([[n,r,t+l],[s,r,t+l],[s,r,t-l],[n,r,t-l]],[!0,a,!0,o])}function iv(i,t,e,n,s=ye){const r=n-e-2*zu;if(r<Kr)return;const o=Kr+zu,a=Math.floor((r-Kr)/o)+1,l=(a-1)*o+Kr,c=(e+n)*.5-l*.5,h=tv*.5;for(let d=0;d<t.length;d++){const u=t[d];if(u!==void 0)for(let p=0;p<a;p++){const m=c+p*o,_=m+Kr;i.addPoly([[u-h,s,_],[u+h,s,_],[u+h,s,m],[u-h,s,m]])}}}function Ku(i,t,e){const n=[];for(let r=0;r<i.length;r++){const o=i[r];if(!o)continue;const a=Math.max(t,Math.min(o[0],o[1])),l=Math.min(e,Math.max(o[0],o[1]));l-a>.05&&n.push([a,l])}if(n.length<=1)return n;n.sort((r,o)=>r[0]-o[0]);const s=[n[0]];for(let r=1;r<n.length;r++){const o=n[r],a=s[s.length-1];o[0]<=a[1]+.05?o[1]>a[1]&&(a[1]=o[1]):s.push([o[0],o[1]])}return s}function Zr(i){return Yt[i].asphaltHalfWidth-.5}function Qo(i){return i==="WIDE_2X2"?[.26,6.6]:i==="WIDE_PARKING"?[.26,3.25]:[.26,3.3]}function Rl(i,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,h=(e+n)*.5-c*.5,d=.5*.5,u=t+2,p=t-2;for(let m=0;m<l;m++){const _=h+m*1;i.addPoly([[_-d,ye,u],[_+d,ye,u],[_+d,ye,p],[_-d,ye,p]])}}function Zu(i,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,h=(e+n)*.5-c*.5,d=.5*.5,u=t-2,p=t+2;for(let m=0;m<l;m++){const _=h+m*1;i.addPoly([[u,ye,_+d],[p,ye,_+d],[p,ye,_-d],[u,ye,_-d]])}}function qu(i,t,e,n,s,r,o=ye){const a=t+.25,l=t-.25,c=[e,n];for(let u=0;u<r.length;u++){const p=r[u];if(!p)continue;const m=Math.max(e,p[0]),_=Math.min(n,p[1]);_-m>.005&&c.push(m,_)}c.sort((u,p)=>u-p);const h=[c[0]];for(let u=1;u<c.length;u++){const p=c[u];p-h[h.length-1]>.004&&h.push(p)}const d=h.length-1;for(let u=0;u<d;u++){const p=h[u],m=h[u+1],_=(p+m)*.5;let g=!1;for(let E=0;E<r.length;E++){const v=r[E];if(v&&_>=v[0]-.002&&_<=v[1]+.002){g=!0;break}}const f=!(g&&s===1),M=!(g&&s===-1),S=u===d-1,x=u===0;i.addPoly([[p,o,a],[m,o,a],[m,o,l],[p,o,l]],[f,S,M,x])}}function Ju(i,t,e,n,s,r,o=ye){const a=t-.25,l=t+.25,c=[e,n];for(let u=0;u<r.length;u++){const p=r[u];if(!p)continue;const m=Math.max(e,p[0]),_=Math.min(n,p[1]);_-m>.005&&c.push(m,_)}c.sort((u,p)=>u-p);const h=[c[0]];for(let u=1;u<c.length;u++){const p=c[u];p-h[h.length-1]>.004&&h.push(p)}const d=h.length-1;for(let u=0;u<d;u++){const p=h[u],m=h[u+1],_=(p+m)*.5;let g=!1;for(let E=0;E<r.length;E++){const v=r[E];if(v&&_>=v[0]-.002&&_<=v[1]+.002){g=!0;break}}const f=!(g&&s===-1),M=!(g&&s===1),S=u===d-1,x=u===0;i.addPoly([[a,o,m],[l,o,m],[l,o,p],[a,o,p]],[S,M,x,f])}}function Xi(i,t,e,n,s,r,o=[]){const a=s-n;if(a<.5)return;if(t==="P12"){qu(i,e,n,s,r,o,ye);return}if(t==="P13"){const g=Math.max(1,Math.floor((a-.5)/.72)+1),f=(g-1)*.72,M=(n+s)*.5-f*.5;for(let S=0;S<g;S++){const x=M+S*.72;r===1?i.addPoly([[x,En,e+.3],[x+.5*.5,En,e-.3],[x-.5*.5,En,e-.3]]):i.addPoly([[x,En,e-.3],[x-.5*.5,En,e+.3],[x+.5*.5,En,e+.3]])}return}const l=.5,c=1;if(o.length>0){const p=Math.max(1,Math.floor((a-l)/c)+1),m=r===1?n:s-l,_=r===1?1:-1;for(let g=0;g<p;g++){const f=m+g*_*c,M=f+l;qu(i,e,Math.min(f,M),Math.max(f,M),r,o,ye)}return}const h=Math.max(1,Math.floor((a-l)/c)+1),d=(h-1)*c,u=(n+s)*.5-d*.5;for(let p=0;p<h;p++){const m=u+p*c;Ei(i,e,l,m-l*.5,m+l*.5,En)}}function ta(i,t,e,n,s,r,o=[]){const a=s-n;if(a<.5)return;if(t==="P12"){Ju(i,e,n,s,r,o,ye);return}if(t==="P13"){const g=Math.max(1,Math.floor((a-.5)/.72)+1),f=(g-1)*.72,M=(n+s)*.5-f*.5;for(let S=0;S<g;S++){const x=M+S*.72;r===-1?i.addPoly([[e-.3,En,x],[e+.3,En,x+.5*.5],[e+.3,En,x-.5*.5]]):i.addPoly([[e+.3,En,x],[e-.3,En,x-.5*.5],[e-.3,En,x+.5*.5]])}return}const l=.5,c=1;if(o.length>0){const p=Math.max(1,Math.floor((a-l)/c)+1),m=r===-1?n:s-l,_=r===-1?1:-1;for(let g=0;g<p;g++){const f=m+g*_*c,M=f+l;Ju(i,e,Math.min(f,M),Math.max(f,M),r,o,ye)}return}const h=Math.max(1,Math.floor((a-l)/c)+1),d=(h-1)*c,u=(n+s)*.5-d*.5;for(let p=0;p<h;p++){const m=u+p*c;Ca(i,e,l,m+l*.5,m-l*.5,En)}}function $u(i,t,e,n,s,r=4.6,o=qt.SEGMENT_LENGTH){const a=Math.floor(-n/o),l=Math.ceil(-e/o);for(let c=a;c<=l;c++){const h=-(c*o+o*.5),d=Math.min(n,h+r*.5),u=Math.max(e,h-r*.5);if(d-u<.8)continue;let p=!1;for(let m=0;m<s.length;m++){const _=s[m];if(_&&d>_[0]-.4&&u<_[1]+.4){p=!0;break}}if(!p)for(let m=0;m<t.length;m++){const _=t[m];_!==void 0&&Ca(i,_,.1,d,u)}}}function qr(i,t,e){i.traverse(n=>{if(n instanceof _t)if(n.geometry&&!n.geometry.userData.shared&&t.add(n.geometry),Array.isArray(n.material))for(let s=0;s<n.material.length;s++){const r=n.material[s];r&&!r.userData.shared&&e.add(r)}else n.material&&!n.material.userData.shared&&e.add(n.material)})}function ei(i,t,e,n,s,r,o){n-s<.01||(i.addPoly([[t,j,n],[e,j,n],[e,j,s],[t,j,s]]),i.addPoly([[e,ln,n],[e,ln,s],[e,j,s],[e,j,n]]),i.addPoly([[t,ln,s],[t,ln,n],[t,j,n],[t,j,s]]),r&&i.addPoly([[t,ln,n],[e,ln,n],[e,j,n],[t,j,n]]),o&&i.addPoly([[e,ln,s],[t,ln,s],[t,j,s],[e,j,s]]))}function ju(i,t,e,n,s,r,o){n-o<.01||(i.addPoly([[t,j,n],[e,j,n],[r,j,o],[s,j,o]]),i.addPoly([[e,ln,n],[r,ln,o],[r,j,o],[e,j,n]]),i.addPoly([[s,ln,o],[t,ln,n],[t,j,n],[s,j,o]]))}function ea(i,t,e,n,s){e-t<.01||s-n<.01||(i.addPoly([[t,j,s],[e,j,s],[e,j,n],[t,j,n]]),i.addPoly([[t,ln,s],[e,ln,s],[e,j,s],[t,j,s]]),i.addPoly([[e,ln,n],[t,ln,n],[t,j,n],[e,j,n]]))}class sv{shared;buildingGeos;curbFillMat;curbEdgeMat;solidLineMat;sideRoadMat;kamienicaMat;prlMat;tmpColor=new Kt;constructor(t){this.shared=t,this.buildingGeos=Gf();const e=Li();this.curbFillMat=_n(0,t,!1),this.curbEdgeMat=Ce(e.curb,t,{kickWeight:.45,thicknessScale:1.05}),this.solidLineMat=Ce(e.lineSolid,t,{kickWeight:.45,thicknessScale:1,blendMax:!0}),this.sideRoadMat=Ce(e.sideRoad,t,{kickWeight:.28,thicknessScale:.9,blendMax:!0}),this.kamienicaMat=wa(16777215,t,{kickWeight:.5,thicknessScale:.9,instanced:!0,instancedColor:!0}),this.prlMat=wa(16777215,t,{kickWeight:.45,thicknessScale:.85,instanced:!0,instancedColor:!0})}applyTheme(t){bl(this.curbEdgeMat,t.curb),bl(this.solidLineMat,t.lineSolid),bl(this.sideRoadMat,t.sideRoad)}createChunk(t){return t.kind==="road"?this.createRoadChunk(t):this.createConnectorChunk(t)}dispose(){this.buildingGeos.dispose(),this.curbFillMat.dispose(),this.curbEdgeMat.dispose(),this.solidLineMat.dispose(),this.sideRoadMat.dispose(),this.kamienicaMat.dispose(),this.prlMat.dispose()}createRoadChunk(t){const e=new de,n=new Set,s=new Set,r=[],o=Yt[t.profile],a=o.curbX,l=o.sidewalkOuterX,c=o.asphaltHalfWidth,h=t.length,d=new ot;ei(d,-l,-a,0,-h,!1,!1),ei(d,a,l,0,-h,!1,!1);const u=d.build();n.add(u),e.add(new _t(u,this.curbFillMat));const p=[],m=[[-l,j],[-a,j],[-a,Ot],[a,Ot],[a,j],[l,j]];for(let P=0;P<m.length;P++){const D=m[P];D&&Vt(p,[D[0],D[1],0],[D[0],D[1],-h],qt.SEGMENT_LENGTH)}for(let P=0;P>-h+.5;P-=qt.SEGMENT_LENGTH)p.push([[-l,j,P],[-a,j,P]]),p.push([[-a,Ot,P],[-a,j,P]]),p.push([[a,j,P],[l,j,P]]),p.push([[a,Ot,P],[a,j,P]]);const _=Yu(p);n.add(_);const g=new _t(_,this.curbEdgeMat);g.renderOrder=2,g.frustumCulled=!1,e.add(g);const f=[],M=[[-jo,0],[-h,-h+jo]];for(let P=0;P<t.midblockCrosswalkLocalZs.length;P++){const D=t.midblockCrosswalkLocalZs[P];D!==void 0&&(f.push([D-Bn,D+Bn]),M.push([D-Bn-jo,D+Bn+jo]))}const S=Ku(M,-h,0),x=[...f,...S],E=new ot,v=(P,D,F,L)=>{Ca(E,P,D,F,L,ye,F<-.02,L>-h+.02)};if(t.centerLineStyle==="double_solid"){const P=Ge(-h,0,f);for(let D=0;D<P.length;D++){const F=P[D];F&&(v(-.13,.09,F[1],F[0]),v(.13,.09,F[1],F[0]))}}else for(let P=0;P<S.length;P++){const D=S[P];if(!D)continue;const F=Ge(D[0],D[1],f);for(let L=0;L<F.length;L++){const k=F[L];k&&(v(-.13,.09,k[1],k[0]),v(.13,.09,k[1],k[0]))}}if(t.profile==="WIDE_2X2")for(let P=0;P<S.length;P++){const D=S[P];if(!D)continue;const F=Ge(D[0],D[1],f);for(let L=0;L<F.length;L++){const k=F[L];k&&(v(-3.4,.1,k[1],k[0]),v(qt.LANE_WIDTH,.1,k[1],k[0]))}}(t.profile==="WIDE_2X2"||t.profile==="NARROW_1X1")&&(v(-c,.1,0,-h),v(c,.1,0,-h));let y=[];if(t.profile==="WIDE_PARKING"){const P=[[-Vu,0],[-h,-h+Vu]];for(let F=0;F<t.midblockCrosswalkLocalZs.length;F++){const L=t.midblockCrosswalkLocalZs[F];L!==void 0&&P.push([L-Xu,L+Xu])}const D=Ku(P,-h,0);for(let F=0;F<D.length;F++){const L=D[F];if(!L)continue;const k=Ge(L[0],L[1],f);for(let z=0;z<k.length;z++){const $=k[z];$&&(v(-3.4,je,$[1],$[0]),v(qt.LANE_WIDTH,je,$[1],$[0]))}}y=Ge(-h,0,D)}const w=[];if(t.midblockCrosswalkLocalZs.length>0){const[P,D]=Qo(t.profile),F=Zr(t.profile);for(let L=0;L<t.midblockCrosswalkLocalZs.length;L++){const k=t.midblockCrosswalkLocalZs[L];if(k===void 0)continue;Rl(E,k,-F,F);const z=Math.min(-.4,k+Qe+2),$=Math.max(-h+.4,k-Qe-2);Xi(E,"P14",z,P,D,1),Xi(E,"P14",$,-D,-P,-1),w.push({x:a+.9,z:k+Qe+.5,rotY:0,isPlayerFacing:!0},{x:-(a+.9),z:k-Qe-.5,rotY:Math.PI,isPlayerFacing:!1})}}if(t.centerLineStyle==="dashed"&&$u(E,[0],-h,0,x,3.6,10),t.profile==="WIDE_2X2")$u(E,[-3.4,qt.LANE_WIDTH],-h,0,x);else if(t.profile==="WIDE_PARKING")for(let P=0;P<y.length;P++){const D=y[P];D&&iv(E,[-3.4,qt.LANE_WIDTH],D[0],D[1])}if(E.getRawBuffers().pos.length>0){const P=E.buildEdges();n.add(P);const D=new _t(P,this.solidLineMat);D.renderOrder=1,D.frustumCulled=!1,e.add(D)}if(w.length>0){const P=Lc(w,this.shared);qr(P,n,s),e.add(P)}const{kamRecords:A,prlRecords:T}=this.generateRoadBuildings(t),R=Li();let O=null;if(A.length>0){O=new yc(this.buildingGeos.kamienica,this.kamienicaMat,A.length),O.frustumCulled=!1;for(let P=0;P<A.length;P++){const D=A[P];D&&(O.setMatrixAt(P,D.matrix),this.tmpColor.setHex(R.cityKamienica[D.colorSlot]),O.setColorAt(P,this.tmpColor))}O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),e.add(O),r.push(O)}let B=null;if(T.length>0){B=new yc(this.buildingGeos.prlBlock,this.prlMat,T.length),B.frustumCulled=!1;for(let P=0;P<T.length;P++){const D=T[P];D&&(B.setMatrixAt(P,D.matrix),this.tmpColor.setHex(R.cityPrl[D.colorSlot]),B.setColorAt(P,this.tmpColor))}B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),e.add(B),r.push(B)}const N=this.tmpColor;return{id:t.id,spec:t,group:e,applyTheme(P){if(O){for(let D=0;D<A.length;D++){const F=A[D];F&&(N.setHex(P.cityKamienica[F.colorSlot]),O.setColorAt(D,N))}O.instanceColor&&(O.instanceColor.needsUpdate=!0)}if(B){for(let D=0;D<T.length;D++){const F=T[D];F&&(N.setHex(P.cityPrl[F.colorSlot]),B.setColorAt(D,N))}B.instanceColor&&(B.instanceColor.needsUpdate=!0)}},dispose(){for(const P of n)P.dispose();for(const P of s)P.dispose();for(let P=0;P<r.length;P++)r[P]?.dispose()}}}generateRoadBuildings(t){const e=nv(t.seed^t.id*2654435761),s=Yt[t.profile].buildingX,r=2.6,o=-t.length+r,a=-r,l=[],c=[],h=new tt,d=new Ts,u=new tt,p=()=>{const m=Math.floor(e()*3);return m===0?0:m===1?1:2};for(const m of[-1,1]){let _=a,g=t.profile!=="NARROW_1X1"&&e()<.45,f=g?1:2+Math.floor(e()*2);for(;_>o+7.5;){const M=_-o;if(t.profile!=="NARROW_1X1"&&g&&M>=21){const x=Math.min(M,21+e()*12),E=9+e()*3,v=16.5+e()*11.5,y=.6+e()*1.6,w=m*(s+y+E*.5),A=_-x*.5,T=new fe;h.set(w,0,A),u.set(E,v,x),T.compose(h,d,u),c.push({matrix:T,colorSlot:p()}),_-=x+3.2+e()*3.2}else{const x=t.profile==="NARROW_1X1",E=Math.min(M,x?8.5+e()*5:9.5+e()*5.5),v=x?7.2+e()*2.6:8.2+e()*3.2,y=x?11.5+e()*6.5:13+e()*9,w=x?e()*.45:.2+e()*.9,A=m*(s+w+v*.5),T=_-E*.5,R=new fe;h.set(A,0,T),u.set(v,y,E),R.compose(h,d,u),l.push({matrix:R,colorSlot:p()});const O=x?.35+e()*1:.6+e()*1.6;_-=E+O}f--,f<=0&&t.profile!=="NARROW_1X1"&&(g=!g,f=g?1:2+Math.floor(e()*2))}}return{kamRecords:l,prlRecords:c}}createConnectorChunk(t){const e=new de,n=new Set,s=new Set,r=Yt[t.arms.S],o=Yt[t.arms.N],a=r.curbX,l=r.sidewalkOuterX,c=o.curbX,h=o.sidewalkOuterX,d=Math.max(a,c),u=t.length,p=-t.southApron,m=-(t.southApron+t.crossHalfZ*2),_=t.centerLocalZ,g=t.arms.W!==null,f=t.arms.E!==null,M=new ot,S=[],x=l-a,E=h-c;if(t.connectorKind==="RAILWAY"){const J=t.railwayTracks===2?3.55:1.75,st=Math.min(-.5,_+J),q=Math.max(-u+.5,_-J);ei(M,-l,-a,0,st,!1,!0),ei(M,-h,-c,q,-u,!0,!1),Vt(S,[-l,j,0],[-l,j,st]),Vt(S,[-a,j,0],[-a,j,st]),Vt(S,[-a,Ot,0],[-a,Ot,st]),S.push([[-l,j,st],[-a,j,st]]),S.push([[-l,Ot,st],[-a,Ot,st]]),S.push([[-a,Ot,st],[-a,j,st]]),S.push([[-l,Ot,st],[-l,j,st]]),Vt(S,[-h,j,q],[-h,j,-u]),Vt(S,[-c,j,q],[-c,j,-u]),Vt(S,[-c,Ot,q],[-c,Ot,-u]),S.push([[-h,j,q],[-c,j,q]]),S.push([[-h,Ot,q],[-c,Ot,q]]),S.push([[-c,Ot,q],[-c,j,q]]),S.push([[-h,Ot,q],[-h,j,q]]),ei(M,a,l,0,st,!1,!0),ei(M,c,h,q,-u,!0,!1),Vt(S,[l,j,0],[l,j,st]),Vt(S,[a,j,0],[a,j,st]),Vt(S,[a,Ot,0],[a,Ot,st]),S.push([[a,j,st],[l,j,st]]),S.push([[a,Ot,st],[l,Ot,st]]),S.push([[a,Ot,st],[a,j,st]]),S.push([[l,Ot,st],[l,j,st]]),Vt(S,[h,j,q],[h,j,-u]),Vt(S,[c,j,q],[c,j,-u]),Vt(S,[c,Ot,q],[c,Ot,-u]),S.push([[c,j,q],[h,j,q]]),S.push([[c,Ot,q],[h,Ot,q]]),S.push([[c,Ot,q],[c,j,q]]),S.push([[h,Ot,q],[h,j,q]])}else{if(ei(M,-l,-a,0,p,!1,g),ei(M,-h,-c,m,-u,g,!1),g){const J=Math.min(0,p+x),st=Math.max(-u,m-E);ea(M,-we,-l,p,J),ea(M,-we,-h,st,m),Vt(S,[-a,j,0],[-a,j,p]),Vt(S,[-a,Ot,0],[-a,Ot,p]),J<-.05&&Vt(S,[-l,j,0],[-l,j,J]),S.push([[-a,Ot,p],[-a,j,p]]),Vt(S,[-a,j,p],[-we,j,p]),Vt(S,[-a,Ot,p],[-we,Ot,p]),Vt(S,[-l,j,J],[-we,j,J]),Vt(S,[-c,j,m],[-c,j,-u]),Vt(S,[-c,Ot,m],[-c,Ot,-u]),st>-u+.05&&Vt(S,[-h,j,st],[-h,j,-u]),S.push([[-c,Ot,m],[-c,j,m]]),Vt(S,[-c,j,m],[-we,j,m]),Vt(S,[-c,Ot,m],[-we,Ot,m]),Vt(S,[-h,j,st],[-we,j,st]);for(let q=-l-qt.SEGMENT_LENGTH;q>-we+1;q-=qt.SEGMENT_LENGTH)S.push([[q,j,p],[q,j,J]]),S.push([[q,Ot,p],[q,j,p]]);for(let q=-h-qt.SEGMENT_LENGTH;q>-we+1;q-=qt.SEGMENT_LENGTH)S.push([[q,j,m],[q,j,st]]),S.push([[q,Ot,m],[q,j,m]])}else ju(M,-l,-a,p,-h,-c,m),Vt(S,[-l,j,0],[-l,j,p]),Vt(S,[-a,j,0],[-a,j,p]),Vt(S,[-a,Ot,0],[-a,Ot,p]),Vt(S,[-l,j,p],[-h,j,m]),Vt(S,[-a,j,p],[-c,j,m]),Vt(S,[-a,Ot,p],[-c,Ot,m]),Vt(S,[-h,j,m],[-h,j,-u]),Vt(S,[-c,j,m],[-c,j,-u]),Vt(S,[-c,Ot,m],[-c,Ot,-u]),S.push([[-l,j,p],[-a,j,p]]),S.push([[-a,Ot,p],[-a,j,p]]),S.push([[-h,j,m],[-c,j,m]]),S.push([[-c,Ot,m],[-c,j,m]]);if(ei(M,a,l,0,p,!1,f),ei(M,c,h,m,-u,f,!1),f){const J=Math.min(0,p+x),st=Math.max(-u,m-E);ea(M,l,we,p,J),ea(M,h,we,st,m),Vt(S,[a,j,0],[a,j,p]),Vt(S,[a,Ot,0],[a,Ot,p]),J<-.05&&Vt(S,[l,j,0],[l,j,J]),S.push([[a,Ot,p],[a,j,p]]),Vt(S,[a,j,p],[we,j,p]),Vt(S,[a,Ot,p],[we,Ot,p]),Vt(S,[l,j,J],[we,j,J]),Vt(S,[c,j,m],[c,j,-u]),Vt(S,[c,Ot,m],[c,Ot,-u]),st>-u+.05&&Vt(S,[h,j,st],[h,j,-u]),S.push([[c,Ot,m],[c,j,m]]),Vt(S,[c,j,m],[we,j,m]),Vt(S,[c,Ot,m],[we,Ot,m]),Vt(S,[h,j,st],[we,j,st]);for(let q=l+qt.SEGMENT_LENGTH;q<we-1;q+=qt.SEGMENT_LENGTH)S.push([[q,j,p],[q,j,J]]),S.push([[q,Ot,p],[q,j,p]]);for(let q=h+qt.SEGMENT_LENGTH;q<we-1;q+=qt.SEGMENT_LENGTH)S.push([[q,j,m],[q,j,st]]),S.push([[q,Ot,m],[q,j,m]])}else ju(M,a,l,p,c,h,m),Vt(S,[l,j,0],[l,j,p]),Vt(S,[a,j,0],[a,j,p]),Vt(S,[a,Ot,0],[a,Ot,p]),Vt(S,[l,j,p],[h,j,m]),Vt(S,[a,j,p],[c,j,m]),Vt(S,[a,Ot,p],[c,Ot,m]),Vt(S,[h,j,m],[h,j,-u]),Vt(S,[c,j,m],[c,j,-u]),Vt(S,[c,Ot,m],[c,Ot,-u]),S.push([[a,j,p],[l,j,p]]),S.push([[a,Ot,p],[a,j,p]]),S.push([[c,j,m],[h,j,m]]),S.push([[c,Ot,m],[c,j,m]])}S.push([[-l,j,0],[-a,j,0]]),S.push([[-a,Ot,0],[-a,j,0]]),S.push([[a,j,0],[l,j,0]]),S.push([[a,Ot,0],[a,j,0]]);const v=M.build();n.add(v),e.add(new _t(v,this.curbFillMat));const y=Yu(S);n.add(y);const w=new _t(y,this.curbEdgeMat);w.renderOrder=2,w.frustumCulled=!1,e.add(w);const A=new ot,T=new ot,R=6.5,O=p+R,B=m-R,N=t.crosswalkSouth?[[O-Bn,O+Bn]]:[],P=t.crosswalkNorth?[[B-Bn,B+Bn]]:[],D=t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"&&(t.control==="SIGNALIZED"||t.crosswalkSouth||t.crosswalkNorth),F=-(d+R),L=d+R,k=(J,st)=>{if(t.connectorKind==="RAILWAY"||t.connectorKind==="SEAMLESS_PARKING")return null;if(t.control==="SIGNALIZED")return"P14";if(t.control==="PRIORITY_PAIR"&&t.priorityPair!==null){const[q,C]=t.priorityPair;if(!(J===q||J===C))return Vf(t,J,st)==="stop"?"P12":"P13"}return null},z=k("S",0),$=k("N",1),lt=t.arms.W!==null?k("W",2):null,dt=t.arms.E!==null?k("E",3):null,W=z==="P14"&&t.crosswalkSouth?Math.min(-.4,O+Qe+2):p+1.1,at=$==="P14"&&t.crosswalkNorth?Math.max(-u+.4,B-Qe-2):m-1.1,ut=lt==="P14"&&D?F-Qe-2:-(d+1.1),it=dt==="P14"&&D?L+Qe+2:d+1.1,vt=Math.min(-.4,O+Qe+2),Bt=Math.max(-u+.4,B-Qe-2),Tt=F-Qe-2,Nt=L+Qe+2,St=(J,st,q,C,b=!1,H=!1)=>{Ca(A,J,st,q,C,ye,!b&&q<-.02,!H&&C>-u+.02)};if(t.connectorKind==="SEAMLESS_PARKING"){const J=[...N,...P],st=Ge(-u,0,J);for(let q=0;q<st.length;q++){const C=st[q];C&&(St(-.13,.09,C[1],C[0]),St(.13,.09,C[1],C[0]))}if(t.arms.S==="WIDE_2X2")St(-3.4,.1,0,_),St(qt.LANE_WIDTH,.1,0,_),St(-r.asphaltHalfWidth,.1,0,p),St(r.asphaltHalfWidth,.1,0,p);else if(t.arms.S==="WIDE_PARKING"){const q=Ge(_,0,N);for(let C=0;C<q.length;C++){const b=q[C];b&&(St(-3.4,je,b[1],b[0]),St(qt.LANE_WIDTH,je,b[1],b[0]))}}if(t.arms.N==="WIDE_2X2")St(-3.4,.1,_,-u),St(qt.LANE_WIDTH,.1,_,-u),St(-o.asphaltHalfWidth,.1,m,-u),St(o.asphaltHalfWidth,.1,m,-u);else if(t.arms.N==="WIDE_PARKING"){const q=Ge(-u,_,P);for(let C=0;C<q.length;C++){const b=q[C];b&&(St(-3.4,je,b[1],b[0]),St(qt.LANE_WIDTH,je,b[1],b[0]))}}}else if(t.connectorKind==="RAILWAY"){const J=t.railwayTracks===2?3.4:1.6,st=[...N,...P,[_-J,_+J]],q=Ge(-u,0,st);for(let ct=0;ct<q.length;ct++){const ht=q[ct];ht&&(St(-.13,.09,ht[1],ht[0]),St(.13,.09,ht[1],ht[0]),t.arms.S==="WIDE_2X2"&&t.arms.N==="WIDE_2X2"?(St(-3.4,.1,ht[1],ht[0]),St(qt.LANE_WIDTH,.1,ht[1],ht[0])):t.arms.S==="WIDE_PARKING"&&t.arms.N==="WIDE_PARKING"&&(St(-3.4,je,ht[1],ht[0]),St(qt.LANE_WIDTH,je,ht[1],ht[0])),t.arms.S===t.arms.N&&(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")&&(St(-r.asphaltHalfWidth,.1,ht[1],ht[0]),St(r.asphaltHalfWidth,.1,ht[1],ht[0])))}const C=t.railwayTracks===2?6.1:4.2,[b,H]=Qo(t.arms.S),[G,X]=Qo(t.arms.N),K=Math.min(-.4,_+C+2),Mt=Math.max(-u+.4,_-C-2);Xi(A,"P14",K,b,H,1),Xi(A,"P14",Mt,-X,-G,-1)}else{const J=z==="P12",st=J?W+.25:z==="P13"?W-.3:p,q=Ge(st,0,N);for(let G=0;G<q.length;G++){const X=q[G];if(!X)continue;const K=J&&Math.abs(X[0]-(W+.25))<.02;St(-.13,.09,X[1],X[0],!1,K),St(.13,.09,X[1],X[0],!1,K),t.arms.S==="WIDE_2X2"&&St(qt.LANE_WIDTH,.1,X[1],X[0],!1,K)}if(t.arms.S==="WIDE_2X2"){const G=Ge(p,0,N);for(let X=0;X<G.length;X++){const K=G[X];K&&St(-3.4,.1,K[1],K[0])}}const C=$==="P12",b=C?at-.25:$==="P13"?at+.3:m,H=Ge(-u,b,P);for(let G=0;G<H.length;G++){const X=H[G];if(!X)continue;const K=C&&Math.abs(X[1]-(at-.25))<.02;St(-.13,.09,X[1],X[0],K,!1),St(.13,.09,X[1],X[0],K,!1),t.arms.N==="WIDE_2X2"&&St(-3.4,.1,X[1],X[0],K,!1)}if(t.arms.N==="WIDE_2X2"){const G=Ge(-u,m,P);for(let X=0;X<G.length;X++){const K=G[X];K&&St(qt.LANE_WIDTH,.1,K[1],K[0])}}if(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")St(-r.asphaltHalfWidth,.1,0,p),St(r.asphaltHalfWidth,.1,0,p);else if(t.arms.S==="WIDE_PARKING"){const G=Ge(p,0,N);for(let X=0;X<G.length;X++){const K=G[X];K&&(St(-3.4,je,K[1],K[0]),St(qt.LANE_WIDTH,je,K[1],K[0]))}}if(t.arms.N==="WIDE_2X2"||t.arms.N==="NARROW_1X1")St(-o.asphaltHalfWidth,.1,m,-u),St(o.asphaltHalfWidth,.1,m,-u);else if(t.arms.N==="WIDE_PARKING"){const G=Ge(-u,m,P);for(let X=0;X<G.length;X++){const K=G[X];K&&(St(-3.4,je,K[1],K[0]),St(qt.LANE_WIDTH,je,K[1],K[0]))}}}if(t.arms.W!==null){const J=lt==="P12",st=J?ut-.25:lt==="P13"?ut+.3:-d,q=D?[[F-Bn,F+Bn]]:[],C=Ge(-we,st,q);for(let b=0;b<C.length;b++){const H=C[b];if(!H)continue;const G=J&&Math.abs(H[1]-st)<.02;Ei(T,_-.13,.09,H[0],H[1],ye,!0,!G),Ei(T,_+.13,.09,H[0],H[1],ye,!0,!G)}if(t.arms.W==="WIDE_PARKING"){const b=Ge(-we,-d,q);for(let H=0;H<b.length;H++){const G=b[H];G&&(Ei(T,_-qt.LANE_WIDTH,je,G[0],G[1],ye),Ei(T,_+qt.LANE_WIDTH,je,G[0],G[1],ye))}}}if(t.arms.E!==null){const J=dt==="P12",st=J?it+.25:dt==="P13"?it-.3:d,q=D?[[L-Bn,L+Bn]]:[],C=Ge(st,we,q);for(let b=0;b<C.length;b++){const H=C[b];if(!H)continue;const G=J&&Math.abs(H[0]-st)<.02;Ei(T,_-.13,.09,H[0],H[1],ye,!G,!0),Ei(T,_+.13,.09,H[0],H[1],ye,!G,!0)}if(t.arms.E==="WIDE_PARKING"){const b=Ge(d,we,q);for(let H=0;H<b.length;H++){const G=b[H];G&&(Ei(T,_-qt.LANE_WIDTH,je,G[0],G[1],ye),Ei(T,_+qt.LANE_WIDTH,je,G[0],G[1],ye))}}}const gt=t.control!=="SIGNALIZED",U=[];if(t.crosswalkSouth){const J=Zr(t.arms.S);Rl(A,O,-J,J),gt&&U.push({x:a+.9,z:Math.min(-.5,O+Qe+.5),rotY:0,isPlayerFacing:!0})}if(t.crosswalkNorth){const J=Zr(t.arms.N);Rl(A,B,-J,J),gt&&U.push({x:-(c+.9),z:Math.max(-u+.5,B-Qe-.5),rotY:Math.PI,isPlayerFacing:!1})}if(D&&t.arms.W!==null){const J=Math.min(Zr(t.arms.W),t.crossHalfZ-.5);Zu(T,F,_-J,_+J),gt&&U.push({x:F-Qe-.5,z:p+.9,rotY:-Math.PI*.5,isPlayerFacing:!1})}if(D&&t.arms.E!==null){const J=Math.min(Zr(t.arms.E),t.crossHalfZ-.5);Zu(T,L,_-J,_+J),gt&&U.push({x:L+Qe+.5,z:m-.9,rotY:Math.PI*.5,isPlayerFacing:!1})}if(t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"){const J=[["S",z,t.crosswalkSouth],["N",$,t.crosswalkNorth],["W",lt,D],["E",dt,D]];for(let st=0;st<J.length;st++){const q=J[st];if(!q)continue;const[C,b,H]=q,G=C==="S"?t.arms.S:C==="N"?t.arms.N:C==="W"?t.arms.W:t.arms.E;if(G===null)continue;const[X,K]=Qo(G);if(H&&b!=="P14")if(C==="S")Xi(A,"P14",vt,X,K,1);else if(C==="N")Xi(A,"P14",Bt,-K,-X,-1);else if(C==="W"){const ct=Math.min(K,t.crossHalfZ-.2);ta(T,"P14",Tt,_+X,_+ct,-1)}else{const ct=Math.min(K,t.crossHalfZ-.2);ta(T,"P14",Nt,_-ct,_-X,1)}if(b===null)continue;const Mt=b==="P12";if(C==="S"){const ct=Mt?-.175:X,ht=b==="P12"?G==="WIDE_PARKING"?qt.LANE_WIDTH-je*.5:Yt[G].asphaltHalfWidth-.05:K,Ht=Mt?[[-.175,-.085],[.085,.175]]:[];Mt&&G==="WIDE_2X2"&&Ht.push([qt.LANE_WIDTH-.05,qt.LANE_WIDTH+.05]),Xi(A,b,W,ct,ht,1,Ht)}else if(C==="N"){const ct=Mt?.175:-X,ht=b==="P12"?G==="WIDE_PARKING"?-3.28:-(Yt[G].asphaltHalfWidth-.05):-K,Ht=Mt?[[-.175,-.085],[.085,.175]]:[];Mt&&G==="WIDE_2X2"&&Ht.push([-3.4499999999999997,-3.35]),Xi(A,b,at,ht,ct,-1,Ht)}else if(C==="W"){const ct=Math.min(K,t.crossHalfZ-.2),ht=Mt?_-.175:_+X,Ht=_+ct,pt=Mt?[[_-.175,_-.085],[_+.085,_+.175]]:[];ta(T,b,ut,ht,Ht,-1,pt)}else{const ct=Math.min(K,t.crossHalfZ-.2),ht=_-ct,Ht=Mt?_+.175:_-X,pt=Mt?[[_-.175,_-.085],[_+.085,_+.175]]:[];ta(T,b,it,ht,Ht,1,pt)}}}if(A.getRawBuffers().pos.length>0){const J=A.buildEdges();n.add(J);const st=new _t(J,this.solidLineMat);st.renderOrder=1,st.frustumCulled=!1,e.add(st)}if(T.getRawBuffers().pos.length>0){const J=T.buildEdges();n.add(J);const st=new _t(J,this.sideRoadMat);st.renderOrder=1,st.frustumCulled=!1,e.add(st)}if(t.control==="PRIORITY_PAIR"||t.control==="EQUAL_RIGHT_HAND"||t.control==="SIGNALIZED"){const J=Vx(t,this.shared);qr(J,n,s),e.add(J)}if(U.length>0){const J=Lc(U,this.shared);qr(J,n,s),e.add(J)}let Dt;t.control==="SIGNALIZED"&&(Dt=Yx(t,this.shared),qr(Dt.root,n,s),e.add(Dt.root));let mt;return t.connectorKind==="RAILWAY"&&(mt=Dc(d,t.railwayTracks,this.shared,t.railwayG1Count,a),mt.root.position.set(0,0,_),t.railwayInitialState==="closed"&&mt.setAllGateAngles(0),qr(mt.root,n,s),e.add(mt.root)),{id:t.id,spec:t,group:e,...Dt!==void 0?{lightRig:Dt}:{},...mt!==void 0?{railwayRig:mt}:{},applyTheme(J){},dispose(){for(const J of n)J.dispose();for(const J of s)J.dispose()}}}}class rv{root=new de;factory;chunkMap=new Map;chunkList=[];constructor(t){this.factory=new sv(t)}reset(t,e=0){for(let n=0;n<this.chunkList.length;n++){const s=this.chunkList[n];s&&(s.group.parent===this.root&&this.root.remove(s.group),s.dispose())}this.chunkList.length=0,this.chunkMap.clear();for(let n=0;n<t.length;n++){const s=t[n];s&&this.addChunk(s,e)}}syncAndUpdate(t,e,n){for(let s=0;s<n.length;s++){const r=n[s];r!==void 0&&this.removeChunk(r)}for(let s=0;s<e.length;s++){const r=e[s];r&&this.addChunk(r,t)}for(let s=0;s<this.chunkList.length;s++){const r=this.chunkList[s];r&&(r.group.position.z=t-r.spec.startDist)}}getChunk(t){return this.chunkMap.get(t)}applyTheme(t){this.factory.applyTheme(t);for(let e=0;e<this.chunkList.length;e++)this.chunkList[e]?.applyTheme(t)}dispose(){for(let t=0;t<this.chunkList.length;t++){const e=this.chunkList[t];e&&(e.group.parent===this.root&&this.root.remove(e.group),e.dispose())}this.chunkList.length=0,this.chunkMap.clear(),this.factory.dispose()}addChunk(t,e){if(this.chunkMap.has(t.id))return;const n=this.factory.createChunk(t);n.group.position.z=e-t.startDist,this.root.add(n.group),this.chunkMap.set(t.id,n),this.chunkList.push(n)}removeChunk(t){const e=this.chunkMap.get(t);if(!e)return;this.chunkMap.delete(t);const n=this.chunkList.indexOf(e);n!==-1&&this.chunkList.splice(n,1),e.group.parent===this.root&&this.root.remove(e.group),e.dispose()}}const wl=14,Ea=14.4,Jr=.6,ov=1,av=7;function Yf(i,t){const e=t.map(r=>{const o=[];for(let a=0;a<r.pts.length;a++){const l=r.pts[a];l&&o.push([r.x,l[1],l[0]])}for(let a=r.pts.length-2;a>=1;a--){const l=r.pts[a];l&&o.push([r.x,l[1],-l[0]])}return o});for(let r=0;r<e.length-1;r++){const o=e[r],a=e[r+1];if(!o||!a)continue;const l=o.length;for(let c=0;c<l;c++){const h=(c+1)%l,d=o[c],u=o[h],p=a[h],m=a[c];if(d&&u&&p&&m){const _=Math.abs(d[2])<1e-4&&Math.abs(m[2])<1e-4,g=Math.abs(p[2])<1e-4&&Math.abs(u[2])<1e-4;i.addPoly([d,m,p,u],[!_,!0,!g,!0])}}}const n=e[0],s=e[e.length-1];n&&i.addPoly(n),s&&i.addPoly([...s].reverse())}function Cl(i,t,e,n,s,r,o=10){const a=r*.5,l=[],c=[];for(let h=0;h<o;h++){const d=h/o*Math.PI*2,u=t+Math.cos(d)*s,p=e+Math.sin(d)*s;l.push([u,p,n-a]),c.push([u,p,n+a])}for(let h=0;h<o;h++){const d=(h+1)%o,u=l[h],p=l[d],m=c[d],_=c[h];u&&p&&m&&_&&i.addPoly([u,p,m,_])}i.addPoly(c),i.addPoly([...l].reverse())}function Pa(i,t){i.addBox(t,.54,-.78-.14,3.1,.28,.14),i.addBox(t,.54,.78+.14,3.1,.28,.14),i.addBox(t,.62,0,.9,.22,.78*2+.14);for(const o of[-1.12,1.12]){const a=t+o;Cl(i,a,.46,-.78,.46,.16,10),Cl(i,a,.46,.78,.46,.16,10),Cl(i,a,.46,0,.11,.78*2,6)}}function lv(i,t,e,n,s){if(i.addBox(e,4.3,0,1.6,.08,1.24),s){const r=e+n*.55,o=e-n*.65,a=e+n*.35;for(const l of[-.46,.46])i.addPoly([[r,4.35,l-.04],[r,4.35,l+.04],[o,4.82,l+.04],[o,4.82,l-.04]]),i.addPoly([[o,4.82,l-.04],[o,4.82,l+.04],[a,5.26,l+.04],[a,5.26,l-.04]]);i.addBox(o,4.82,0,.09,.09,1.02),t.addBox(a,5.31,0,.22,.08,1.92),t.addBox(a,5.22,-.98,.14,.14,.12),t.addBox(a,5.22,.98,.14,.14,.12)}else{const r=e-n*.68,o=e+n*.42;for(const a of[-.46,.46])i.addBox(e-n*.06,4.41,a,1.28,.06,.07);i.addBox(r,4.44,0,.09,.08,1.02),t.addBox(o,4.52,0,.22,.07,1.88),t.addBox(o,4.46,-.96,.12,.12,.12),t.addBox(o,4.46,.96,.12,.12,.12)}}const Ms=2.24,Ji=3.1,ar=1.34,lr=1.76,Ia=3.34,La=3.5,Qu=.6,cv=.94,hv=Ji+.04,na=1.522;function qi(i){return 1.5-.04*((i-2.1)/(3.45-2.1))}function Da(i){return 1.46+.04*((i-.84)/(2.1-.84))}function vs(i,t,e,n,s,r,o){i.addPoly([[t,n,r],[e,n,r],[e,s,o],[t,s,o]]),i.addPoly([[e,n,-r],[t,n,-r],[t,s,-o],[e,s,-o]])}function Kf(i,t,e){vs(t,e-Qu,e+Qu,cv,hv,na,na),vs(i,e-.36,e+.36,Ms,Ji,na+.012,na+.012)}function td(i,t,e,n,s){const r=A=>t+e*A,o=(A,T,R,O,B,N,P)=>{const D=r(T),F=r(R);vs(A,Math.min(D,F),Math.max(D,F),O,B,N,P)},a=[{x:r(0),pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:r(11.6),pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:r(13.1),pts:[[0,.82],[1.4,.86],[1.46,2.04],[1.32,3.24],[1.02,3.74],[0,3.82]]},{x:r(14),pts:[[0,.86],[1.26,.92],[1.34,1.88],[1.16,2.3],[.92,2.46],[0,2.5]]}];e===-1&&a.reverse(),Yf(i.greenMb,a);const l=Da(ar)+.024,c=Da(lr)+.024;o(i.yellowMb,.15,11.55,ar,lr,l,c);const h=1.44+.026,d=1.46+.026;for(const A of[-1,1]){const T=[r(11.55),ar,A*l],R=[r(13.05),ar,A*h],O=[r(13.05),lr,A*d],B=[r(11.55),lr,A*c],N=e===1!=(A===1);i.yellowMb.addPoly(N?[R,T,B,O]:[T,R,O,B])}o(i.whiteMb,.15,11.55,Ia,La,qi(Ia)+.022,qi(La)+.022),i.whiteMb.addBox(r(13.74),.72,0,.58,.34,2.44),i.whiteMb.addBox(r(6.2),4.13,0,8.6,.22,1.8),i.yellowMb.addBox(r(13.72),1.62,0,.62,.5,2.52);const u=.16,p=.84,m=r(13.1+u*.9+.034),_=r(13.1+p*.9+.034),g=3.82+u*(2.5-3.82)+.024,f=3.74+u*(2.46-3.74)+.024,M=3.82+p*(2.5-3.82)+.024,S=3.74+p*(2.46-3.74)+.024,x=.86,E=.78,v=.035;for(const A of[-1,1]){const T=[_,M,A*v],R=[_,S,A*E],O=[m,f,A*x],B=[m,g,A*v],N=e===1==(A===1);i.glassMb.addPoly(N?[R,T,B,O]:[T,R,O,B])}const y=qi(Ms)+.024,w=qi(Ji)+.024;Kf(i.glassMb,i.yellowMb,r(1.35));for(const A of[3.11,4.91,6.71,8.51])o(i.glassMb,A-.66,A+.66,Ms,Ji,y,w);o(i.glassMb,9.75,11.35,Ms,Ji,y,w),n?(i.headMb.addBox(r(14.06),1.48,-.82,.12,.3,.3),i.headMb.addBox(r(14.06),1.48,.82,.12,.3,.3),i.headMb.addBox(r(13.06),3.74,0,.22,.26,.36)):(i.tailMb.addBox(r(14.06),1.48,-.82,.1,.26,.26),i.tailMb.addBox(r(14.06),1.48,.82,.1,.26,.26)),lv(i.whiteMb,i.yellowMb,r(5.6),e,s),Pa(i.bogieMb,r(3.2)),Pa(i.bogieMb,r(10.4))}function uv(i,t,e){const n=qi(Ms)+.024,s=qi(Ji)+.024;for(const a of[-4.75,4.75])Kf(i,t,e+a);const r=.62;for(const a of[-6.28,6.28])vs(i,e+a-r,e+a+r,Ms,Ji,n,s);const o=.69;for(const a of[-2.85,-.95,.95,2.85])vs(i,e+a-o,e+a+o,Ms,Ji,n,s)}function dv(i,t){const e=Ea*.5,n=[{x:t-e,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:t+e,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]}];Yf(i.greenMb,n),vs(i.yellowMb,t-e+.08,t+e-.08,ar,lr,Da(ar)+.024,Da(lr)+.024),vs(i.whiteMb,t-e+.08,t+e-.08,Ia,La,qi(Ia)+.022,qi(La)+.022),i.whiteMb.addBox(t-3.6,4.13,0,2.8,.22,1.66),i.whiteMb.addBox(t+3.6,4.13,0,2.8,.22,1.66),uv(i.glassMb,i.yellowMb,t),Pa(i.bogieMb,t-4.8),Pa(i.bogieMb,t+4.8)}function Zf(i,t){const e=t?.coachCount??2,n=Math.max(ov,Math.min(av,Math.round(e))),s=t?.frontPantographRaised??!0,r=t?.rearPantographRaised??!1,a=(2*wl+n*Ea+(n+1)*Jr)*.5,l=1.5,c=new de,h=[],d=[],u=v=>(h.push(v),v),p=v=>(d.push(v),v),m={greenMb:new ot,whiteMb:new ot,yellowMb:new ot,glassMb:new ot,headMb:new ot,tailMb:new ot,bogieMb:new ot},_=a-wl,g=-a+wl;td(m,_,1,!0,s),td(m,g,-1,!1,r);let f=g;for(let v=0;v<n;v++){const y=f+Jr*.5;m.bogieMb.addBox(y,2.34,0,.56,2.74,2.26);const w=f+Jr+Ea*.5;dv(m,w),f+=Jr+Ea}m.bogieMb.addBox(f+Jr*.5,2.34,0,.56,2.74,2.26);const M=ae([{builder:m.greenMb,colorHex:Q.TRAIN_BODY_GREEN,thicknessScale:1.2,silhouette:!0},{builder:m.yellowMb,colorHex:Q.TRAIN_YELLOW,thicknessScale:1.25},{builder:m.whiteMb,colorHex:Q.WHITE,thicknessScale:1.15,maxDist:70},{builder:m.glassMb,colorHex:Q.SWIFT_GLASS,thicknessScale:1.1,maxDist:75},{builder:m.headMb,colorHex:Q.HEADLIGHT,thicknessScale:1.45},{builder:m.tailMb,colorHex:Q.SIGNAL_RED,thicknessScale:1.3},{builder:m.bogieMb,colorHex:Q.TRAIN_BOGIE,thicknessScale:1,maxDist:42}]);u(M.fill),M.hull&&u(M.hull),u(M.edges);const S=p(_n(0,i,!0));if(c.add(new _t(M.fill,S)),M.hull){const v=p(jc(16777215,i,{thicknessScale:1.1,perVertexColor:!0})),y=new _t(M.hull,v);y.renderOrder=1,c.add(y)}const x=p(Ce(16777215,i,{perInstanceColor:!0})),E=new _t(M.edges,x);return E.renderOrder=2,E.frustumCulled=!1,c.add(E),{root:c,halfLength:a,halfWidth:l,coachCount:n,dispose(){for(const v of h)v.dispose();for(const v of d)v.dispose()}}}const $r=Math.PI*.48,fv=1.9,pv=.65,mv=.9,gv=1.05,_v=-160,Sv=-97,Mv=-107,ed=23,xv=83,vv=8,Ev=45,Tv=.43;class Av{root=new de;shared;audio;debris;connectors=[];connectorMap=new Map;crosswalks=[];tutorialCompleted=!1;crosswalkSpawnBuf=[];trainHazardPool=[];activeTrainsBuf=[];updateResult;constructor(t,e,n){this.shared=t,this.audio=e,this.debris=n,this.updateResult={crashReason:null,showBrakeTutorial:!1,crosswalkSpawnZs:this.crosswalkSpawnBuf}}reset(t,e){for(let n=0;n<this.connectors.length;n++){const s=this.connectors[n];s&&this.cleanupConnector(s)}this.connectors.length=0,this.connectorMap.clear(),this.crosswalks.length=0,this.crosswalkSpawnBuf.length=0,this.activeTrainsBuf.length=0,this.tutorialCompleted=!1;for(let n=0;n<t.length;n++){const s=t[n];s&&this.registerPiece(s,e)}}markBrakeTutorialDone(){this.tutorialCompleted=!0}getConnectorRuntime(t){const e=this.connectorMap.get(t);return e?e.runtimeState:null}getActiveTrains(){return this.activeTrainsBuf}update(t,e,n,s,r,o,a,l,c,h){this.updateResult.crashReason=null,this.updateResult.showBrakeTutorial=!1,this.crosswalkSpawnBuf.length=0,this.activeTrainsBuf.length=0;for(let d=0;d<s.length;d++){const u=s[d];u!==void 0&&this.unregisterPiece(u)}for(let d=0;d<n.length;d++){const u=n[d];u&&this.registerPiece(u,r)}for(let d=0;d<this.crosswalks.length;d++){const u=this.crosswalks[d];if(!u||u.triggered)continue;const p=e-u.routeDist;p>-115&&p<-12&&(u.triggered=!0,this.crosswalkSpawnBuf.push(p))}for(let d=0;d<this.connectors.length;d++){const u=this.connectors[d];if(!u)continue;const p=u.spec,m=e-p.startDist+p.centerLocalZ;if(u.group.position.z=m,!this.tutorialCompleted&&p.isBrakeHazard&&m>-84&&m<-6&&(this.updateResult.showBrakeTutorial=!0),p.control==="SIGNALIZED"&&u.lightRig)if(p.signalFlashingAmber){const _=(h.beatIndex&1)===0?"yellow":"off";(u.nsPhase!==_||u.wePhase!==_)&&(u.nsPhase=_,u.wePhase=_,u.lightRig.setPhases(_,_))}else this.updateTrafficLights(u,h);else p.connectorKind==="RAILWAY"&&this.updateRailway(u,m,t,o,a,l,c,h);if(u.runtimeState.nsPhase=u.nsPhase,u.runtimeState.wePhase=u.wePhase,u.runtimeState.railwayPhase=u.railwayPhase,u.runtimeState.trainActive=u.trainLaunched&&!u.trainFinished,u.trainRig&&u.trainLaunched&&!u.trainFinished){const _=this.activeTrainsBuf.length;let g=this.trainHazardPool[_];g||(g={x:0,z:0,halfLength:0,halfWidth:0,vx:0,dir:1},this.trainHazardPool.push(g)),g.x=u.trainX,g.z=m,g.halfLength=u.trainRig.halfLength,g.halfWidth=u.trainRig.halfWidth,g.vx=u.trainDir*u.trainSpeedMs,g.dir=u.trainDir,this.activeTrainsBuf.push(g)}}return this.updateResult}registerPiece(t,e){if(t.kind==="road"){this.registerRoadCrosswalks(t);return}const n=-t.southApron,s=-(t.southApron+t.crossHalfZ*2);if(t.crosswalkSouth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(n+6.5),triggered:!1}),t.crosswalkNorth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(s-6.5),triggered:!1}),t.connectorKind==="SEAMLESS_PARKING")return;const r=e.getChunk(t.id),o=new de;this.root.add(o);const a=t.railwayInitialState??"open",l=a==="closed"?"closed":"open",c=a==="closing",h=a==="closed"?0:$r,d=r?.railwayRig?.curbX??Math.max(Yt[t.arms.S].curbX,Yt[t.arms.N].curbX);let u;const p=Math.random()<.5?1:-1;let m=-p*95;const _=t.railwayTrainSpeedMs>0?t.railwayTrainSpeedMs:26+Math.random()*7;let g=!0;if(t.connectorKind==="RAILWAY"&&a!=="open"){const M=t.railwayTrainCoaches>0?t.railwayTrainCoaches:2;u=Zf(this.shared,{coachCount:M,frontPantographRaised:!0,rearPantographRaised:M>=5}),m=-p*(d+u.halfLength+ed),u.root.position.set(m,0,0),u.root.rotation.y=p===1?0:Math.PI,u.root.visible=!1,g=!1,o.add(u.root)}const f={spec:t,group:o,lightRig:r?.lightRig,nsPhase:"green",wePhase:"red",lightPhaseOffset:Math.floor(Math.random()*t.signalCycleBeats),railwayRig:r?.railwayRig,railwayCurbX:d,railwayPhase:l,railwayCloseArmed:c,railwayPhaseTimer:0,gateAngle:h,southLeftGateBroken:!1,southRightGateBroken:!1,northLeftGateBroken:!1,northRightGateBroken:!1,trainRig:u,trainX:m,trainDir:p,trainSpeedMs:_,trainBaseSpeedMs:_,trainTargetMarginSec:!t.isBrakeHazard&&Math.random()<Tv?.43+Math.random()*.34:-(.13+Math.random()*.31),trainLaunched:!1,trainFinished:g,lastPingBeat:-1,runtimeState:{connectorId:t.id,nsPhase:"green",wePhase:"red",signalFlashingAmber:t.signalFlashingAmber,railwayPhase:l,trainActive:!1}};this.connectors.push(f),this.connectorMap.set(t.id,f)}registerRoadCrosswalks(t){for(let e=0;e<t.midblockCrosswalkLocalZs.length;e++){const n=t.midblockCrosswalkLocalZs[e];n!==void 0&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-n,triggered:!1})}}unregisterPiece(t){for(let s=this.crosswalks.length-1;s>=0;s--)this.crosswalks[s]?.pieceId===t&&this.crosswalks.splice(s,1);const e=this.connectorMap.get(t);if(!e)return;this.connectorMap.delete(t);const n=this.connectors.indexOf(e);n!==-1&&this.connectors.splice(n,1),this.cleanupConnector(e)}updateTrafficLights(t,e){if(!t.lightRig)return;const n=Math.max(8,t.spec.signalCycleBeats),s=Math.floor(n*.5),r=(e.beatIndex+t.lightPhaseOffset)%n;let o="green",a="red";r<s-2?(o="green",a="red"):r===s-2?(o="yellow",a="red"):r===s-1?(o="red",a="red_yellow"):r<n-2?(o="red",a="green"):r===n-2?(o="red",a="yellow"):(o="red_yellow",a="red"),(t.nsPhase!==o||t.wePhase!==a)&&(t.nsPhase=o,t.wePhase=a,t.lightRig.setPhases(o,a))}updateRailway(t,e,n,s,r,o,a,l){const c=t.railwayRig;if(c){if(t.railwayPhase==="open"?t.railwayCloseArmed&&e>_v&&(t.railwayCloseArmed=!1,t.railwayPhase="pre_warning",t.railwayPhaseTimer=0):t.railwayPhase==="pre_warning"?(t.railwayPhaseTimer+=n,t.railwayPhaseTimer>=fv&&(t.railwayPhase="closing",t.railwayPhaseTimer=0)):t.railwayPhase==="closing"?(t.gateAngle=Math.max(0,t.gateAngle-n*mv),this.applyUnbrokenGateAngle(t,t.gateAngle),t.gateAngle<=.004&&(t.gateAngle=0,this.applyUnbrokenGateAngle(t,0),t.railwayPhase="closed",t.railwayPhaseTimer=0)):t.railwayPhase==="opening"?(t.gateAngle=Math.min($r,t.gateAngle+n*gv),this.applyUnbrokenGateAngle(t,t.gateAngle),t.gateAngle>=$r-.004&&(t.gateAngle=$r,this.applyUnbrokenGateAngle(t,$r),t.railwayPhase="post_warning",t.railwayPhaseTimer=0)):t.railwayPhase==="post_warning"&&(t.railwayPhaseTimer+=n,t.railwayPhaseTimer>=pv&&(t.railwayPhase="open",t.railwayPhaseTimer=0)),t.trainRig&&!t.trainFinished){if(!t.trainLaunched&&(t.railwayPhase==="closed"&&e>Sv||t.railwayPhase==="closing"&&t.gateAngle<.3&&e>Mv)){const d=t.railwayCurbX+ed,u=t.railwayCurbX+xv;let p=-t.trainDir*d;if(e<-8&&a>10.5){const m=Math.abs(e)/a,_=Math.max(.7,m+t.trainTargetMarginSec),g=s-t.trainDir*(t.trainBaseSpeedMs*_),f=Math.max(d,Math.min(u,-g*t.trainDir));p=-t.trainDir*f}t.trainX=p-t.trainDir*t.trainRig.halfLength,t.trainSpeedMs=t.trainBaseSpeedMs,t.trainRig.root.position.x=t.trainX,t.trainRig.root.visible=!0,t.trainLaunched=!0}if(t.trainLaunched){const h=t.trainX+t.trainDir*t.trainRig.halfLength;if(-h*t.trainDir-t.railwayCurbX>7&&e<-8&&a>11){const p=Math.abs(e)/a,m=Math.max(.45,p+t.trainTargetMarginSec),_=(s-h)*t.trainDir;if(_>5){const g=_/m,f=t.trainBaseSpeedMs*.81,M=t.trainBaseSpeedMs*1.19,S=Math.max(f,Math.min(M,g));t.trainSpeedMs+=(S-t.trainSpeedMs)*Math.min(1,n*3.1)}}t.trainX+=t.trainDir*t.trainSpeedMs*n,t.trainRig.root.position.x=t.trainX;const u=t.trainX*t.trainDir;t.railwayPhase==="closed"&&u>t.trainRig.halfLength+t.railwayCurbX+vv&&(t.railwayPhase="opening",t.railwayPhaseTimer=0),u>t.trainRig.halfLength+t.railwayCurbX+Ev?(t.trainFinished=!0,t.trainRig.root.visible=!1):kf(s,r,o,kt.PLAYER_HALF_WIDTH-.1,kt.PLAYER_HALF_LENGTH-.12,t.trainX,e,t.trainRig.halfLength-.05,t.trainRig.halfWidth-.03)&&(this.updateResult.crashReason="TRAIN")}}if(t.railwayPhase!=="open"){const h=l.beatIndex%2===0;c.setLamps(h,!h),e>-72&&e<5&&t.lastPingBeat!==l.beatIndex&&(t.lastPingBeat=l.beatIndex,l.beatIndex%2===0&&this.audio.playRailwayPing())}else c.setLamps(!1,!1);if(a>1.5){let h=!1;const d=c.gatePivotX,u=c.gateArmLength,p=e+c.southGateLocalZ,m=e+c.northGateLocalZ,_=(g,f,M,S)=>g||Math.abs(M)>kt.PLAYER_HALF_LENGTH+.65?g:this.doesSwiftHitBarrierArm(f,d,u,t.gateAngle,M,s,r,o)?(h=!0,c.root.remove(S),this.debris.launchDetachedObject(S,-f*d,1.08,M,-f*(4.5+Math.random()*5),6.5+Math.random()*3.5,-a*.72),!0):!1;t.southLeftGateBroken=_(t.southLeftGateBroken,1,p,c.southLeftGatePivot),t.southRightGateBroken=_(t.southRightGateBroken,-1,p,c.southRightGatePivot),t.northLeftGateBroken=_(t.northLeftGateBroken,1,m,c.northLeftGatePivot),t.northRightGateBroken=_(t.northRightGateBroken,-1,m,c.northRightGatePivot),h&&this.audio.playBarrierSnap()}}}applyUnbrokenGateAngle(t,e){const n=t.railwayRig;n&&(t.southLeftGateBroken||(n.southLeftGatePivot.rotation.z=e),t.southRightGateBroken||(n.southRightGatePivot.rotation.z=-e),t.northLeftGateBroken||(n.northLeftGatePivot.rotation.z=e),t.northRightGateBroken||(n.northRightGatePivot.rotation.z=-e))}doesSwiftHitBarrierArm(t,e,n,s,r,o,a,l){const c=Math.cos(s),h=Math.sin(s),d=-t*e,u=1.08,p=n,m=.07,_=t===1?d:d-p*c,g=t===1?d+p*c:d;return this.doesBoxSliceHitArm(t,d,u,p,m,_,g,c,h,r,o,a,l,.17,-.22,.02,1.8)||this.doesBoxSliceHitArm(t,d,u,p,m,_,g,c,h,r,o,a,l,.8,-1.55,.95,1.48)||this.doesBoxSliceHitArm(t,d,u,p,m,_,g,c,h,r,o,a,l,.86,-1.92,1.92,1.04)}doesBoxSliceHitArm(t,e,n,s,r,o,a,l,c,h,d,u,p,m,_,g,f){const S=_-.06,x=g+.06;let E=(-m-h*p)/u,v=(m-h*p)/u;if(Math.abs(p)<1e-4){const O=-h*u;if(O<S||O>x)return!1}else if(p>0){const O=(S+h*u)/p,B=(x+h*u)/p;O>E&&(E=O),B<v&&(v=B)}else{const O=(x+h*u)/p,B=(S+h*u)/p;O>E&&(E=O),B<v&&(v=B)}if(E>v)return!1;const y=Math.max(o,d+E),w=Math.min(a,d+v);if(y>w)return!1;const T=Math.max(0,Math.min(s,t*((t===1?y:w)-e)/Math.max(l,.001)));return n+T*c-r<=f}cleanupConnector(t){t.group.parent===this.root&&this.root.remove(t.group),t.trainRig&&t.trainRig.dispose()}}const yv=1.15;function ys(i,t=yv){const e=new fe().makeScale(t,t,t),n=i.map(r=>({...r,matrix:r.matrix?e.clone().multiply(r.matrix):e})),s=ae(n);return s.hull?.dispose(),{fill:s.fill,edges:s.edges}}function qf(){const i=new ot,t=.013,e=[0,t,-.165],n=[0,-t,-.165],s=[-.128,t,.118],r=[-.044,t,.136],o=[.044,t,.136],a=[.128,t,.118],l=[-.128,-t,.118],c=[-.044,-t,.136],h=[.044,-t,.136],d=[.128,-t,.118];i.addPoly([e,s,r,o,a]).addPoly([n,d,h,c,l]).addPoly([n,l,s,e]).addPoly([d,n,e,a]);const u=new ot,p=[[-.136,.122],[-.048,.146],[.048,.146],[.136,.122]],m=[[-.144,.158],[-.052,.184],[.052,.184],[.144,.158]],_=.026;for(let S=0;S<3;S++){const x=p[S],E=p[S+1],v=m[S],y=m[S+1],w=[x[0],_,x[1]],A=[E[0],_,E[1]],T=[y[0],_,y[1]],R=[v[0],_,v[1]],O=[x[0],-_,x[1]],B=[E[0],-_,E[1]],N=[y[0],-_,y[1]],P=[v[0],-_,v[1]];u.addPoly([w,R,T,A]).addPoly([O,B,N,P]).addPoly([P,N,T,R]).addPoly([O,w,A,B]),S===0&&u.addPoly([O,P,R,w]),S===2&&u.addPoly([B,A,T,N])}const g=new ot().addCylinderY(0,.022,-.062,.032,.032,.016,8).addCylinderY(-.048,.022,.034,.035,.035,.016,8).addCylinderY(.048,.022,.042,.034,.034,.016,8).addCylinderY(-.004,.022,.092,.032,.032,.016,8),f=new ot,M=(S,x,E)=>{f.addPoly([[S,.028,x-E],[S-E*.65,.028,x],[S,.028,x+E],[S+E*.65,.028,x]]).addPoly([[S,.028-.006,x-E],[S+E*.65,.028-.006,x],[S,.028-.006,x+E],[S-E*.65,.028-.006,x]])};return M(.028,-.005,.024),M(-.056,.095,.022),ys([{builder:i,colorHex:Q.FOOD_CHEESE,thicknessScale:1.35},{builder:u,colorHex:Q.FOOD_CRUST,thicknessScale:1.5},{builder:g,colorHex:Q.FOOD_RED,thicknessScale:1.55},{builder:f,colorHex:Q.FOOD_LETTUCE,thicknessScale:1.35}])}function Jf(){const i=new ot().addCylinderY(0,-.072,0,.118,.108,.042,8).addDomeY(0,.044,0,.122,.078,.122,2,8,1),t=new ot().addCylinderY(0,-.028,0,.128,.128,.044,8),e=new ot,n=.168,s=.009,r=-.005,o=[n,s,0],a=[0,s,-n],l=[-n,s,0],c=[0,s,n],h=[n,r,0],d=[0,r,-n],u=[-n,r,0],p=[0,r,n];e.addPoly([o,a,l,c]).addPoly([p,u,d,h]).addPoly([h,d,a,o]).addPoly([d,u,l,a]).addPoly([u,p,c,l]).addPoly([p,h,o,c]);const m=new ot,_=.024,g=.012,f=12,M=[],S=[];for(let v=0;v<f;v++){const y=v/f*Math.PI*2,w=v%2===0?.146:.106;M.push([Math.cos(y)*w,_,Math.sin(y)*w]),S.push([Math.cos(y)*w,g,Math.sin(y)*w])}for(let v=0;v<f;v++){const y=(v+1)%f;m.addPoly([S[y],S[v],M[v],M[y]])}for(let v=0;v<f;v++){const y=(v+1)%f;m.addPoly([[0,_,0],M[y],M[v]],[!1,!0,!1]),m.addPoly([[0,g,0],S[v],S[y]],[!1,!0,!1])}const x=new ot().addCylinderY(0,.034,0,.118,.118,.018,8),E=new ot().addBox(0,.124,0,.018,.008,.028).addBox(-.048,.112,-.028,.018,.008,.026).addBox(.048,.112,-.026,.018,.008,.026).addBox(-.042,.11,.038,.018,.008,.026).addBox(.044,.11,.036,.018,.008,.026);return ys([{builder:i,colorHex:Q.FOOD_CRUST,thicknessScale:1.4},{builder:t,colorHex:Q.FOOD_MEAT,thicknessScale:1.45},{builder:e,colorHex:Q.FOOD_CHEESE,thicknessScale:1.6},{builder:m,colorHex:Q.FOOD_LETTUCE,thicknessScale:1.45},{builder:x,colorHex:Q.FOOD_RED,thicknessScale:1.4},{builder:E,colorHex:Q.FOOD_RICE,thicknessScale:1.35}])}function $f(){const i=new ot,t=.064,e=.036,n=.094,s=.05,r=-.115,o=.042,a=.072,l=[-t,r,e],c=[t,r,e],h=[t,r,-e],d=[-t,r,-e],u=[-n,o,s],p=[n,o,s],m=[n,a,-s],_=[-n,a,-s];i.addPoly([l,c,p,u]).addPoly([h,d,_,m]).addPoly([c,h,m,p]).addPoly([d,l,u,_]).addPoly([d,h,c,l]);const g=new ot().addBox(-.064,.088,-.014,.022,.14,.022).addBox(-.04,.11,.014,.022,.175,.022).addBox(-.014,.122,-.016,.022,.195,.022).addBox(.012,.118,.015,.022,.19,.022).addBox(.038,.105,-.012,.022,.17,.022).addBox(.062,.086,.012,.022,.135,.022).addPoly([[0,-.005,.048],[-.028,-.038,.045],[0,-.072,.042],[.028,-.038,.045]]);return ys([{builder:i,colorHex:Q.FOOD_RED,thicknessScale:1.5},{builder:g,colorHex:Q.FOOD_CHEESE,thicknessScale:1.4}])}function bv(){const i=new ot().addBox(-.042,0,-.01,.026,.21,.026).addBox(-.012,.018,.024,.026,.23,.026).addBox(.022,-.012,-.022,.026,.19,.026).addBox(.046,.01,.014,.026,.2,.026);return ys([{builder:i,colorHex:Q.FOOD_CHEESE,thicknessScale:1.45}])}function jf(){const i=new ot().addCylinderY(0,0,0,.112,.112,.112,8),t=new ot().addCylinderY(0,0,0,.098,.098,.122,8),e=new ot().addBox(-.018,0,0,.046,.134,.056),n=new ot().addBox(.026,0,.008,.038,.134,.044);return ys([{builder:i,colorHex:Q.FOOD_NORI,thicknessScale:1.5},{builder:t,colorHex:Q.FOOD_RICE,thicknessScale:1.4},{builder:e,colorHex:Q.FOOD_SALMON,thicknessScale:1.6},{builder:n,colorHex:Q.FOOD_LETTUCE,thicknessScale:1.5}],1.25)}function Qf(){const i=new ot().addBox(0,-.026,0,.094,.062,.185),t=new ot,e=.058,n=[[-.125,-.012],[-.088,.024],[0,.036],[.088,.024],[.125,-.012]],s=.022;for(let a=0;a<n.length-1;a++){const l=n[a],c=n[a+1],h=[-e,l[1]+s,l[0]],d=[e,l[1]+s,l[0]],u=[e,c[1]+s,c[0]],p=[-e,c[1]+s,c[0]],m=[-e,l[1],l[0]],_=[e,l[1],l[0]],g=[e,c[1],c[0]],f=[-e,c[1],c[0]];t.addPoly([h,p,u,d]).addPoly([m,_,g,f]).addPoly([m,f,p,h]).addPoly([_,d,u,g]),a===0&&t.addPoly([m,h,d,_]),a===n.length-2&&t.addPoly([f,g,u,p])}const r=new ot;for(const a of[-.068,0,.068]){const l=a===0?.06:.051;r.addPoly([[-e*.85,l,a-.018],[e*.85,l,a+.014],[e*.85,l,a+.024],[-e*.85,l,a-.008]])}const o=new ot().addBox(0,.002,0,.128,.126,.036);return ys([{builder:i,colorHex:Q.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:Q.FOOD_SALMON,thicknessScale:1.55},{builder:r,colorHex:Q.FOOD_RICE,thicknessScale:1.35},{builder:o,colorHex:Q.FOOD_NORI,thicknessScale:1.5}],1.25)}function t0(){const i=new ot().addCylinderY(0,-.085,0,.086,.072,.155,8),t=new ot().addCylinderY(0,.065,0,.094,.084,.15,8),e=new ot().addBox(-.024,.16,-.018,.058,.068,.056).addBox(.028,.152,.022,.052,.058,.048),n=new ot().addBox(.026,.172,-.022,.058,.072,.054).addBox(-.036,.155,.028,.05,.062,.048),s=new ot().addBox(0,.175,.012,.048,.046,.046);return ys([{builder:i,colorHex:Q.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:Q.FOOD_CRUST,thicknessScale:1.45},{builder:e,colorHex:Q.FOOD_MEAT,thicknessScale:1.45},{builder:n,colorHex:Q.FOOD_LETTUCE,thicknessScale:1.45},{builder:s,colorHex:Q.FOOD_RED,thicknessScale:1.45}])}const Rv=[{skin:16767943,hairOptions:[15914364,13211228,8213304,14706740]},{skin:16040607,hairOptions:[15254632,11895118,7227184,13916972]},{skin:14460284,hairOptions:[9724478,6504750,4932431]},{skin:12748378,hairOptions:[7227443,5716780,4669773]},{skin:10052160,hairOptions:[5848109,4603980]},{skin:8014898,hairOptions:[5388330,4538443]}],wv=[Q.COURIER_UBER,Q.COURIER_PYSZNE,Q.COURIER_WOLT],nd=["mohawk","cap","buzz","parted"],Cv=["pizza","burger_fries","sushi","kebab"],Pv=new tt(0,-1,0),e0=new tt(1,1,1),Na=new tt,id=new hi,ho=new Ts,Pl=new tt,sd=new tt,n0=.52;let Il=null;const rd=new WeakMap;function Iv(i){const t=rd.get(i);if(t!==void 0)return t;const e={fill:_n(0,i,!0),edges:Ce(16777215,i,{perInstanceColor:!0,thicknessScale:1.25,kickWeight:1.15})};return rd.set(i,e),e}function Ze(i){return{builder:i,geometry:i.build()}}function Yn(i){const t=Math.floor(Math.random()*i.length);return i[t]??i[0]}function Lv(i){const t=Math.floor(Math.random()*i.length),e=1+Math.floor(Math.random()*(i.length-1)),n=(t+e)%i.length;return[i[t]??i[0],i[n]??i[1]]}function ia(){const i=Li(),t=Yn(Rv);return{skinColor:t.skin,hairColor:Yn(t.hairOptions),shirtColor:Yn(i.kukuShirt),pantsColor:Yn(i.kukuPants),shoeColor:Yn(i.kukuAccent),capColor:Yn(i.kukuAccent)}}function Dv(){return new ot().addBox(0,0,0,.24,.055,.88).addBox(0,.055,.43,.11,.045,.17).addBox(0,.055,-.43,.11,.11,.13)}function Nv(){return new ot().addCylinderY(0,0,0,.025,.032,.92,8).addCylinderX(0,.455,0,.02,.52,8).addCylinderX(-.22,.455,0,.03,.12,8).addCylinderX(.22,.455,0,.03,.12,8).addBox(0,.48,-.02,.085,.032,.058)}function Ov(){return new ot().addCylinderX(0,0,0,.105,.062,10)}function Fv(){return new ot().addBox(0,0,0,.072,.052,.06)}function Bv(){return new ot().addBox(0,0,0,.13,.66,.14)}function Uv(){return new ot().addBox(0,0,0,.115,.095,.23)}function kv(){return new ot().addBox(0,.02,0,.4,.46,.22).addBox(0,-.23,0,.34,.1,.195).addBox(0,.265,.02,.2,.06,.16)}function Hv(){return new ot().addBox(0,0,0,.095,n0,.095).addBox(0,-.3,0,.078,.072,.078)}function Es(i,t,e,n,s,r,o,a=!1){const c=o*.5,h=[],d=[];for(let u=0;u<7;u++){const p=Math.PI*.5-u/7*Math.PI*2,m=Math.cos(p),_=Math.sin(p);h.push([t+m*r,e-c,n+_*r]),d.push([t+m*s,e+c,n+_*s])}for(let u=0;u<7;u++){const p=(u+1)%7;i.addPoly([h[u],h[p],d[p],d[u]],[!0,!0,!a,!0])}a||i.addPoly(d),i.addPoly([...h].reverse())}function i0(i,t,e,n,s,r,o,a=3,l=!1){const h=[];for(let d=0;d<=a;d++){const p=d/a*Math.PI*.47,m=Math.cos(p),_=e+Math.sin(p)*r,g=[];for(let f=0;f<7;f++){const M=Math.PI*.5-f/7*Math.PI*2;g.push([t+Math.cos(M)*s*m,_,n+Math.sin(M)*o*m])}h.push(g)}for(let d=0;d<a;d++){const u=h[d],p=h[d+1],m=d===0&&!l,_=d===a-1;for(let g=0;g<7;g++){const f=(g+1)%7;i.addPoly([u[g],u[f],p[f],p[g]],[m,!0,_,!0])}}i.addPoly(h[a])}function Gv(){const i=new ot;return Es(i,0,-.14,0,.056,.062,.08),Es(i,0,0,0,.118,.1,.22),i.addBox(0,-.01,-.108,.032,.044,.034),i}function Wv(){const i=new ot;return Es(i,0,-.14,0,.056,.062,.08),Es(i,0,-.025,0,.113,.1,.17,!0),i.addBox(0,-.01,-.108,.032,.044,.034),i}function zv(){const i=new ot;Es(i,0,-.14,0,.052,.058,.08);const t=7,e=-.105,n=.082,s=.078,r=.094,o=[],a=[];for(let l=0;l<t;l++){const c=Math.PI*.5-l/t*Math.PI*2,h=Math.cos(c),d=Math.sin(c);o.push([h*s,e,d*s]),a.push([h*r,n,d*r])}for(let l=0;l<t;l++){const c=(l+1)%t,h=l===3||l===4,d=c===3||c===4;i.addPoly([o[l],o[c],a[c],a[l]],[!0,d,!1,h])}return i.addPoly([...o].reverse()),i.addBox(0,-.02,-.092,.03,.042,.032),i}function Vv(){const i=new ot,t=.132,e=.105,n=.142,s=-.008,r=-.01,o=12,a=[[.82,-.14],[1.06,.06],[1.04,.42],[.78,.78],[.36,.96]],l=[];for(let f=0;f<a.length;f++){const[M,S]=a[f],x=s+S*e,E=[];for(let v=0;v<o;v++){const y=v/o*Math.PI*2;E.push([Math.cos(y)*t*M,x,r+Math.sin(y)*n*M])}l.push(E)}for(let f=0;f<l.length-1;f++){const M=l[f],S=l[f+1];for(let x=0;x<o;x++){const E=(x+1)%o;i.addPoly([M[x],M[E],S[E],S[x]])}}const c=l[l.length-1];i.addPoly(c),i.addPoly([...l[0]].reverse());const h=.103,d=.096,u=-.02,p=-.112,m=[4,5,6,0,1,2,3],_=[],g=[];for(let f=0;f<m.length;f++){const M=m[f],S=Math.PI*.5-M/7*Math.PI*2,x=Math.cos(S),E=Math.sin(S),v=f===0||f===m.length-1?.022:0;_.push([x*d,p+v,.01+E*d]),g.push([x*h,u,.01+E*h])}for(let f=0;f<m.length-1;f++)i.addPoly([_[f],_[f+1],g[f+1],g[f]]);return i}function Xv(){return new ot().addBox(0,.03,0,.064,.036,.21).addCylinderY(0,.095,-.08,.012,.034,.13,6).addCylinderY(0,.11,-.015,.012,.038,.155,6).addCylinderY(0,.1,.05,.012,.036,.14,6).addCylinderY(0,.075,.1,.012,.03,.1,6)}function Yv(){const i=new ot,t=.129,e=-.042,n=.014;return Es(i,0,(e+n)*.5,0,t,t-.002,n-e,!0),i0(i,0,n,0,t,.092,t,3,!0),i.addBox(0,e+.012,-.178,.19,.018,.12),i.addBox(0,n+.098,0,.026,.016,.026),i}function Kv(){const i=new ot,t=.127,e=-.042,n=.008;return Es(i,0,(e+n)*.5,0,t,t-.003,n-e,!0),i0(i,0,n,0,t,.076,t,3,!0),i}function Zv(){return new ot().addBox(-.072,.02,.005,.112,.095,.25).addBox(.072,.01,.005,.112,.085,.25).addBox(0,-.055,.112,.225,.15,.068).addBox(-.045,.01,-.115,.115,.07,.055)}function qv(){return new ot().addBox(0,0,0,.3,.38,.15).addBox(0,-.07,.09,.24,.17,.055).addBox(0,.205,0,.1,.04,.04)}function Jv(){const i=new ot().addBox(0,0,0,.46,.5,.42).addBox(0,.245,0,.48,.048,.44).addBox(-.24,-.08,0,.03,.2,.22).addBox(.24,-.08,0,.03,.2,.22),t=.216;return i.addPoly([[0,-.11,t],[.11,0,t],[0,.11,t],[-.11,0,t]]),i}function $v(){return Il===null&&(Il={scooterDeck:Ze(Dv()),scooterHandlebar:Ze(Nv()),scooterWheel:Ze(Ov()),scooterLamp:Ze(Fv()),leg:Ze(Bv()),shoe:Ze(Uv()),torso:Ze(kv()),arm:Ze(Hv()),headStandard:Ze(Gv()),headCapped:Ze(Wv()),headBroccoli:Ze(zv()),hairBroccoli:Ze(Vv()),hairMohawk:Ze(Xv()),hairCap:Ze(Yv()),hairBuzz:Ze(Kv()),hairParted:Ze(Zv()),backpackCasual:Ze(qv()),backpackThermal:Ze(Jv()),foodPizzaSlice:qf(),foodBurger:Jf(),foodFriesBox:$f(),foodFryCluster:bv(),foodSushiMaki:jf(),foodSushiNigiri:Qf(),foodKebabRollo:t0()}),Il}function vn(i,t,e,n=0,s=0,r=0){return Na.set(i,t,e),id.set(n,s,r),ho.setFromEuler(id),new fe().compose(Na,ho,e0)}function od(i,t,e,n){const s=n[0]-i,r=n[1]-t,o=n[2]-e,a=Math.hypot(s,r,o);return Na.set((i+n[0])*.5,(t+n[1])*.5,(e+n[2])*.5),a>1e-4?(sd.set(s/a,r/a,o/a),ho.setFromUnitVectors(Pv,sd),Pl.set(1,a/n0,1)):(ho.identity(),Pl.copy(e0)),new fe().compose(Na,ho,Pl)}function jv(i,t){switch(t){case"broccoli":return i.hairBroccoli;case"mohawk":return i.hairMohawk;case"cap":return i.hairCap;case"buzz":return i.hairBuzz;case"parted":return i.hairParted}}function sa(i,t,e,n){const{appearance:s,xOffset:r,zOffset:o,torsoPitch:a,torsoRoll:l,hairStyle:c}=n,h=r-.088,d=o-.045,u=r+.088,p=o+.055,m=.55,_=.212;i.push({builder:t.leg.builder,colorHex:s.pantsColor,matrix:vn(h,m,d)},{builder:t.leg.builder,colorHex:s.pantsColor,matrix:vn(u,m,p)},{builder:t.shoe.builder,colorHex:s.shoeColor,matrix:vn(h,_,d-.04)},{builder:t.shoe.builder,colorHex:s.shoeColor,matrix:vn(u,_,p-.04)}),e.push({geometry:t.leg.geometry,color:s.pantsColor,offsetX:h,offsetY:m,offsetZ:d},{geometry:t.leg.geometry,color:s.pantsColor,offsetX:u,offsetY:m,offsetZ:p});const g=1.155;i.push({builder:t.torso.builder,colorHex:s.shirtColor,matrix:vn(r,g,o,a,0,l)}),e.push({geometry:t.torso.geometry,color:s.shirtColor,offsetX:r,offsetY:g,offsetZ:o});const f=Math.sin(a)*.22,M=-Math.sin(l)*.22,S=g+.21;i.push({builder:t.arm.builder,colorHex:s.shirtColor,matrix:od(r-.225+M,S,o+f,n.leftHandTarget)},{builder:t.arm.builder,colorHex:s.shirtColor,matrix:od(r+.225+M,S,o+f,n.rightHandTarget)});const x=c==="broccoli"?t.headBroccoli:c==="mohawk"?t.headStandard:t.headCapped,E=r-Math.sin(l)*.36,v=1.575,y=o+Math.sin(a)*.36;i.push({builder:x.builder,colorHex:s.skinColor,matrix:vn(E,v,y,a*.5,0,l*.5)}),e.push({geometry:x.geometry,color:s.skinColor,offsetX:E,offsetY:v,offsetZ:y});const w=jv(t,c),A=c==="cap"?s.capColor:s.hairColor,T=c==="broccoli"?v+.085:v+.09,R=c==="broccoli"?y-.01:y;if(i.push({builder:w.builder,colorHex:A,matrix:vn(E,T,R,a*.5,0,l*.5)}),e.push({geometry:w.geometry,color:A,offsetX:E,offsetY:T,offsetZ:R}),n.casualBackpackColor!==void 0){const B=o+.195+Math.sin(a)*.08;i.push({builder:t.backpackCasual.builder,colorHex:n.casualBackpackColor,matrix:vn(r,1.18,B,a,0,l)}),e.push({geometry:t.backpackCasual.geometry,color:n.casualBackpackColor,offsetX:r,offsetY:1.18,offsetZ:B})}if(n.thermalBackpackColor!==void 0){const B=o+.33+Math.sin(a)*.1;i.push({builder:t.backpackThermal.builder,colorHex:n.thermalBackpackColor,matrix:vn(r,1.24,B,a,0,l)}),e.push({geometry:t.backpackThermal.geometry,color:n.thermalBackpackColor,offsetX:r,offsetY:1.24,offsetZ:B})}}function Qv(i,t,e,n,s){const r=(o,a,l,c)=>{i.push({geometry:o.fill,color:Q.FOOD_CHEESE,offsetX:a,offsetY:l,offsetZ:c,isFood:!0,sdfAsset:o})};switch(e){case"pizza":{for(let o=0;o<6;o++){const a=o/6*Math.PI*2;r(t.foodPizzaSlice,Math.cos(a)*.18,n+(o%3-1)*.12,s+Math.sin(a)*.16)}break}case"burger_fries":{r(t.foodBurger,-.16,n+.12,s-.08),r(t.foodBurger,.16,n-.08,s+.08),r(t.foodFriesBox,.05,n+.15,s+.06),r(t.foodFriesBox,-.14,n-.1,s+.06),r(t.foodFryCluster,.18,n+.06,s-.08),r(t.foodFryCluster,-.06,n+.02,s-.12);break}case"sushi":{for(let o=0;o<3;o++)r(t.foodSushiMaki,(o-1)*.16,n+.1,s-.08+o*.08);for(let o=0;o<3;o++)r(t.foodSushiNigiri,(1-o)*.16,n-.08,s+.1-o*.06);break}case"kebab":{for(let o=0;o<5;o++){const a=o/5*Math.PI*2;r(t.foodKebabRollo,Math.cos(a)*.18,n+(o%3-1)*.11,s+Math.sin(a)*.15)}break}}}function uo(i,t){const e=$v(),n=Iv(t),s=new de,r=[],o=[],a=Li(),l=Yn(a.kukuScooter),c=a.npcWheel,h=[0,.135,.03],d=[0,.62,-.42],u=[0,.105,-.48],p=[0,.105,.5];r.push({builder:e.scooterDeck.builder,colorHex:l,matrix:vn(h[0],h[1],h[2])},{builder:e.scooterHandlebar.builder,colorHex:l,matrix:vn(d[0],d[1],d[2],.14,0,0)},{builder:e.scooterLamp.builder,colorHex:Q.HEADLIGHT,matrix:vn(0,.99,-.405)},{builder:e.scooterWheel.builder,colorHex:c,matrix:vn(u[0],u[1],u[2])},{builder:e.scooterWheel.builder,colorHex:c,matrix:vn(p[0],p[1],p[2])}),o.push({geometry:e.scooterDeck.geometry,color:l,offsetX:h[0],offsetY:h[1],offsetZ:h[2]},{geometry:e.scooterHandlebar.geometry,color:l,offsetX:d[0],offsetY:d[1],offsetZ:d[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:u[0],offsetY:u[1],offsetZ:u[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:p[0],offsetY:p[1],offsetZ:p[2]});const m=[-.22,1.07,-.355],_=[.22,1.07,-.355];let g=1,f;if(i==="broccoli"){const E=Math.random()<.45;sa(r,e,o,{xOffset:0,zOffset:.04,torsoPitch:-.07,torsoRoll:0,hairStyle:"broccoli",appearance:ia(),leftHandTarget:m,rightHandTarget:_,...E?{casualBackpackColor:Yn(a.kukuAccent)}:{}})}else if(i==="drunk_duo"){g=2;const[E,v]=Lv(nd),y=Math.random()<.5?-1:1,w=Math.random()<.5,A=-.09;sa(r,e,o,{xOffset:-.02*y,zOffset:A,torsoPitch:-.08,torsoRoll:.05*y,hairStyle:E,appearance:ia(),leftHandTarget:m,rightHandTarget:_});const T=w?1.35:1.03,R=w?.21:.18,O=[-R,T,A+.05],B=[R,T,A+.05];sa(r,e,o,{xOffset:.03*y,zOffset:.34,torsoPitch:w?-.1:.11,torsoRoll:-.1*y,hairStyle:v,appearance:ia(),leftHandTarget:O,rightHandTarget:B})}else{const E=Yn(wv);f=Yn(Cv);const v=.02;sa(r,e,o,{xOffset:0,zOffset:v,torsoPitch:-.08,torsoRoll:0,hairStyle:Yn(nd),appearance:ia(),leftHandTarget:m,rightHandTarget:_,thermalBackpackColor:E}),Qv(o,e,f,1.24,v+.33)}const M=ae(r),S=new _t(M.fill,n.fill);S.renderOrder=0,s.add(S);const x=new _t(M.edges,n.edges);return x.renderOrder=2,x.frustumCulled=!1,s.add(x),{root:s,variant:i,scoreValue:g,debrisSpecs:o,...f!==void 0?{foodType:f}:{},dispose(){M.dispose()}}}const ad=19,s0={turnChance:.29,leftTurnBias:.47,laneDanceRate:1,speedSpread:1,sideArmActivity:1},De={maxAccelMs2:2.3,comfortDecelMs2:3.1,emergencyDecelMs2:7.3,minGapM:2.9,timeHeadwaySec:1.3,deltaExponent:4},jr={politeness:.43,changeThresholdMs2:.37,maxSafeBrakeMs2:3.7,rightBiasMs2:.19},ra=53,qs=.25,ld=6.5,cd=10.5,oa=1.8,hd=11,ud=2.3,tE=ud*ud,eE=2.5,Ll=4,nE=.55,iE=3.2,sE=4.5,dd=[],rE=[],fd={S:[0,1],N:[0,-1],W:[1,0],E:[-1,0]},pd={S:[0,-1],N:[0,1],W:[-1,0],E:[1,0]},Nc={S:"E",E:"N",N:"W",W:"S"},r0={S:"N",N:"S",W:"E",E:"W"};function pr(i){return[...i].sort((t,e)=>Math.abs(t)-Math.abs(e))}const xi={NARROW_1X1:pr(Yt.NARROW_1X1.forwardLaneXs),WIDE_PARKING:pr(Yt.WIDE_PARKING.forwardLaneXs),WIDE_2X2:pr(Yt.WIDE_2X2.forwardLaneXs)},as={NARROW_1X1:pr(Yt.NARROW_1X1.oncomingLaneXs),WIDE_PARKING:pr(Yt.WIDE_PARKING.oncomingLaneXs),WIDE_2X2:pr(Yt.WIDE_2X2.oncomingLaneXs)};function xn(i){return i==="WIDE_2X2"?"double_solid":"dashed"}function We(i,t,e,n){const s=e-i,r=n-t;return{x0:i,d0:t,x1:i+s/3,d1:t+r/3,x2:i+s*2/3,d2:t+r*2/3,x3:e,d3:n}}function Dl(i,t,e,n,s,r,o,a){const l=s-i,c=r-t,h=Math.hypot(l,c);if(h<=1e-6||Math.abs(l*n-c*e)<1e-4)return We(i,t,s,r);const u=Math.max(.5,Math.abs(l*e+c*n)),p=Math.min(.45*h,.55*u);return{x0:i,d0:t,x1:i+e*p,d1:t+n*p,x2:s-o*p,d2:r-a*p,x3:s,d3:r}}function oE(i,t,e,n,s,r,o,a){const l=s-i,c=r-t,h=Math.hypot(l,c);if(h<=1e-6)return We(i,t,s,r);const d=nE*h,u=l*e+c*n,p=l*o+c*a,m=u>.25?Math.min(d,u*.85):d,_=p>.25?Math.min(d,p*.85):d;return{x0:i,d0:t,x1:i+e*m,d1:t+n*m,x2:s-o*_,d2:r-a*_,x3:s,d3:r}}function o0(i,t){const e=1-t,n=e*e,s=t*t;return n*e*i.x0+3*n*t*i.x1+3*e*s*i.x2+s*t*i.x3}function a0(i,t){const e=1-t,n=e*e,s=t*t;return n*e*i.d0+3*n*t*i.d1+3*e*s*i.d2+s*t*i.d3}function md(i,t){const e=1-t,n=e*e,s=e*t,r=t*t,o=i.x1-i.x0,a=i.d1-i.d0,l=i.x2-i.x1,c=i.d2-i.d1,h=i.x3-i.x2,d=i.d3-i.d2,u=3*n*o+6*s*l+3*r*h,p=3*n*a+6*s*c+3*r*d,m=u*u+p*p;if(m<=1e-10)return 0;const _=6*e*(l-o)+6*t*(h-l),g=6*e*(c-a)+6*t*(d-c),f=m*Math.sqrt(m),M=Math.abs(u*g-p*_)/f;return M<1e-6?0:M}function aE(i){const t=new Float32Array(ad);t[0]=0;const e=ad-1,n=e*Ll;let s=0,r=md(i,0),o=i.x0,a=i.d0;for(let l=1;l<=e;l++){for(let c=1;c<=Ll;c++){const d=((l-1)*Ll+c)/n,u=o0(i,d),p=a0(i,d);s+=Math.hypot(u-o,p-a),o=u,a=p;const m=md(i,d);m>r&&(r=m)}t[l]=s}return{lut:t,length:s,maxCurvature:r<1e-6?0:r}}function lE(i,t){return r0[i]===t?"straight":Nc[i]===t?"right":"left"}function cE(i,t){let e=17;t==="N"?e=31:t==="W"?e=53:t==="E"&&(e=79);let n=Math.imul(i^e,668265261);return n=Math.imul(n^n>>>15,2246822507),n^=n>>>13,(n>>>0)/4294967296}function Js(i,t){i.nextLaneIds.includes(t.id)||i.nextLaneIds.push(t.id),t.prevLaneIds.includes(i.id)||t.prevLaneIds.push(i.id)}function gd(i,t){for(let e=i.length-1;e>=0;e--)i[e]===t&&i.splice(e,1)}function an(i){for(let t=0;t<i.length;t++){const e=i[t];if(e===void 0)continue;const n=i[t-1],s=i[t+1];e.leftNeighborId=n!==void 0?n.id:-1,e.rightNeighborId=s!==void 0?s.id:-1}}function hE(i,t,e,n,s,r,o,a,l){const c=e-i,h=n-t,d=o-s,u=a-r,p=i-s,m=t-r,_=c*c+h*h,g=c*d+h*u,f=d*d+u*u,M=c*p+h*m,S=d*p+u*m,x=_*f-g*g;let E,v=x,y,w=x;x<1e-8?(E=0,v=1,y=S,w=f):(E=g*S-f*M,y=_*S-g*M,E<0?(E=0,y=S,w=f):E>v&&(E=v,y=S+g,w=f)),y<0?(y=0,-M<0?E=0:-M>_?E=v:(E=-M,v=_)):y>w&&(y=w,-M+g<0?E=0:-M+g>_?E=v:(E=-M+g,v=_));const A=Math.abs(E)<1e-9||Math.abs(v)<1e-9?0:E/v,T=Math.abs(y)<1e-9||Math.abs(w)<1e-9?0:y/w,R=p+A*c-T*d,O=m+A*h-T*u;l.u=A,l.v=T,l.distSq=R*R+O*O}class uE{nextLaneId=1;lanesById=new Map;lanesByPiece=new Map;piecesById=new Map;conflictsByLane=new Map;entryLanesByConnector=new Map;scratchPose={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0};scratchSegDist={u:0,v:0,distSq:0};reset(){this.nextLaneId=1,this.lanesById.clear(),this.lanesByPiece.clear(),this.piecesById.clear(),this.conflictsByLane.clear(),this.entryLanesByConnector.clear()}addPiece(t){this.piecesById.has(t.id)&&this.removePiece(t.id);const e=[];this.lanesByPiece.set(t.id,e);const n={id:t.id,kind:t.kind,startDist:t.startDist,endDist:t.endDist};this.piecesById.set(t.id,n),t.kind==="road"?this.buildRoadPiece(t,e):this.buildConnectorPiece(t,e),this.stitchWithAdjacentPieces(n,e)}removePiece(t){const e=this.lanesByPiece.get(t);if(e!==void 0)for(let n=0;n<e.length;n++){const s=e[n];if(s!==void 0){for(let r=0;r<s.prevLaneIds.length;r++){const o=s.prevLaneIds[r];if(o===void 0)continue;const a=this.lanesById.get(o);a!==void 0&&a.pieceId!==t&&gd(a.nextLaneIds,s.id)}for(let r=0;r<s.nextLaneIds.length;r++){const o=s.nextLaneIds[r];if(o===void 0)continue;const a=this.lanesById.get(o);a!==void 0&&a.pieceId!==t&&gd(a.prevLaneIds,s.id)}this.lanesById.delete(s.id),this.conflictsByLane.delete(s.id)}}this.lanesByPiece.delete(t),this.piecesById.delete(t),this.entryLanesByConnector.delete(t)}getLane(t){return this.lanesById.get(t)}getConflictsForLane(t){return this.conflictsByLane.get(t)??rE}sampleLane(t,e,n){const s=t.arcLenLut,r=s.length,o=t.bezier;let a;if(e<=0||t.length<=1e-9||r<2)a=0;else if(e>=t.length)a=1;else{let E=0,v=r-1;for(;E+1<v;){const R=E+v>>1;(s[R]??0)<=e?E=R:v=R}const y=s[E]??0,A=(s[v]??t.length)-y,T=A>1e-9?(e-y)/A:0;a=(E+T)/(r-1)}const l=1-a,c=l*l,h=a*a,d=l*a;n.x=c*l*o.x0+3*c*a*o.x1+3*l*h*o.x2+h*a*o.x3,n.d=c*l*o.d0+3*c*a*o.d1+3*l*h*o.d2+h*a*o.d3;const u=o.x1-o.x0,p=o.d1-o.d0,m=o.x2-o.x1,_=o.d2-o.d1,g=o.x3-o.x2,f=o.d3-o.d2,M=3*c*u+6*d*m+3*h*g,S=3*c*p+6*d*_+3*h*f,x=M*M+S*S;if(x>1e-10){const E=Math.sqrt(x),v=1/E;n.tangentX=M*v,n.tangentD=S*v,n.yaw=Math.atan2(n.tangentX,n.tangentD);const y=6*l*(m-u)+6*a*(g-m),w=6*l*(_-p)+6*a*(f-_),A=Math.abs(M*w-S*y)/(x*E);n.curvature=A<1e-6?0:A}else{const E=o.x3-o.x0,v=o.d3-o.d0,y=Math.hypot(E,v);y>1e-9?(n.tangentX=E/y,n.tangentD=v/y):(n.tangentX=0,n.tangentD=1),n.yaw=Math.atan2(n.tangentX,n.tangentD),n.curvature=0}}projectOntoLane(t,e,n){const s=t.bezier;if(t.length<=1e-9)return 0;if(t.maxCurvature===0){const w=s.x3-s.x0,A=s.d3-s.d0,T=w*w+A*A;if(T<=1e-12)return 0;const R=((e-s.x0)*w+(n-s.d0)*A)/T;return R<=0?0:R>=1?t.length:R*t.length}const r=t.arcLenLut,o=r.length-1;let a=Number.POSITIVE_INFINITY,l=0,c=s.x0,h=s.d0;for(let w=1;w<=o;w++){const A=w/o,T=o0(s,A),R=a0(s,A),O=T-c,B=R-h,N=O*O+B*B;let P=0;N>1e-12&&(P=((e-c)*O+(n-h)*B)/N,P<0?P=0:P>1&&(P=1));const D=c+P*O,F=h+P*B,L=D-e,k=F-n,z=L*L+k*k;z<a&&(a=z,l=(w-1+P)/o),c=T,h=R}let d=l;const u=s.x1-s.x0,p=s.d1-s.d0,m=s.x2-s.x1,_=s.d2-s.d1,g=s.x3-s.x2,f=s.d3-s.d2;for(let w=0;w<2;w++){const A=1-d,T=A*A,R=d*d,O=A*d,B=T*A*s.x0+3*T*d*s.x1+3*A*R*s.x2+R*d*s.x3,N=T*A*s.d0+3*T*d*s.d1+3*A*R*s.d2+R*d*s.d3,P=3*T*u+6*O*m+3*R*g,D=3*T*p+6*O*_+3*R*f,F=6*A*(m-u)+6*d*(g-m),L=6*A*(_-p)+6*d*(f-_),k=B-e,z=N-n,$=k*P+z*D,lt=P*P+D*D+k*F+z*L;if(Math.abs(lt)<=1e-9)break;const dt=d-$/lt;dt<0?d=0:dt>1?d=1:d=dt}const M=d*o,S=Math.min(o-1,Math.max(0,Math.floor(M))),x=M-S,E=r[S]??0,v=r[S+1]??t.length,y=E+x*(v-E);return y<=0?0:y>=t.length?t.length:y}getLanesForPiece(t){return this.lanesByPiece.get(t)??dd}getEntryLanesForConnector(t,e){const n=this.entryLanesByConnector.get(t);return n===void 0?dd:n[e]}findRoadLaneAt(t,e,n){let s=null,r=Number.POSITIVE_INFINITY,o=!1;for(const a of this.piecesById.values()){if(t<a.startDist-.001||t>a.endDist+.001)continue;const l=this.lanesByPiece.get(a.id);if(l!==void 0)for(let c=0;c<l.length;c++){const h=l[c];if(h===void 0||(n?!h.isOncomingRoad:!h.isForwardRoad))continue;const d=Math.min(h.bezier.d0,h.bezier.d3),u=Math.max(h.bezier.d0,h.bezier.d3);if(t<d-.001||t>u+.001)continue;let p;if(h.maxCurvature===0&&Math.abs(h.bezier.x3-h.bezier.x0)<1e-6)p=h.bezier.x0;else{const f=this.projectOntoLane(h,e,t);this.sampleLane(h,f,this.scratchPose),p=this.scratchPose.x}const m=Math.abs(p-e),_=h.role==="ROAD_FORWARD"||h.role==="ROAD_ONCOMING";(m<r-1e-4||Math.abs(m-r)<=1e-4&&_&&!o)&&(r=m,s=h,o=_)}}return s}pickNextLane(t,e=.65){const n=t.nextLaneIds,s=n.length;if(s===0)return-1;if(s===1){const u=n[0];return u!==void 0&&this.lanesById.has(u)?u:-1}const r=Math.min(1,Math.max(0,e));let o=0,a=0;for(let u=0;u<s;u++){const p=n[u];if(p===void 0)continue;const m=this.lanesById.get(p);m!==void 0&&(m.turnKind==="straight"?o++:a++)}if(o+a===0)return-1;let c=0;for(let u=0;u<s;u++){const p=n[u];if(p===void 0)continue;const m=this.lanesById.get(p);m!==void 0&&(c+=this.candidateWeight(t,m,o,a,r))}if(c<=1e-9){for(let u=0;u<s;u++){const p=n[u];if(p!==void 0&&this.lanesById.has(p))return p}return-1}let h=Math.random()*c,d=-1;for(let u=0;u<s;u++){const p=n[u];if(p===void 0)continue;const m=this.lanesById.get(p);if(m===void 0)continue;d=p;const _=this.candidateWeight(t,m,o,a,r);if(h-=_,h<=0)return p}return d}candidateWeight(t,e,n,s,r){if(n>0&&s>0)return e.turnKind==="straight"?r/n:(1-r)/s;if(n>1&&s===0){const o=Math.hypot(e.bezier.x0-t.bezier.x3,e.bezier.d0-t.bezier.d3),a=Math.hypot(e.bezier.x3-t.bezier.x3,e.bezier.d3-t.bezier.d3);return o<.5&&a<1?Math.max(.25,r):Math.max(.15,1-r)}return 1}createLane(t,e){const{lut:n,length:s,maxCurvature:r}=aE(t.bezier);let o=kt.NPC_MAX_SPEED_MS;if(t.role==="JUNCTION_TURN"&&t.turnKind!=="straight"&&r>1e-4){const l=Math.sqrt(iE/r);o=Math.min(kt.NPC_MAX_SPEED_MS,Math.max(sE,l))}const a={id:this.nextLaneId++,pieceId:t.pieceId,role:t.role,profile:t.profile,armDir:t.armDir,exitArmDir:t.exitArmDir,turnKind:t.turnKind,centerLineStyle:t.centerLineStyle,isForwardRoad:t.isForwardRoad,isOncomingRoad:t.isOncomingRoad,laneIndex:t.laneIndex,laneCount:t.laneCount,bezier:t.bezier,length:s,maxCurvature:r,arcLenLut:n,speedLimitMs:o,nextLaneIds:[],prevLaneIds:[],leftNeighborId:-1,rightNeighborId:-1,stopControl:t.stopControl};return this.lanesById.set(a.id,a),e.push(a),a}buildRoadPiece(t,e){const n=xi[t.profile],s=as[t.profile],r=[];for(let a=0;a<n.length;a++){const l=n[a];if(l===void 0)continue;const c=this.createLane({pieceId:t.id,role:"ROAD_FORWARD",profile:t.profile,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:t.centerLineStyle,isForwardRoad:!0,isOncomingRoad:!1,laneIndex:a,laneCount:n.length,bezier:We(l,t.startDist,l,t.endDist),stopControl:null},e);r.push(c)}an(r);const o=[];for(let a=0;a<s.length;a++){const l=s[a];if(l===void 0)continue;const c=this.createLane({pieceId:t.id,role:"ROAD_ONCOMING",profile:t.profile,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:t.centerLineStyle,isForwardRoad:!1,isOncomingRoad:!0,laneIndex:a,laneCount:s.length,bezier:We(l,t.endDist,l,t.startDist),stopControl:null},e);o.push(c)}an(o)}buildConnectorPiece(t,e){const n={S:[],N:[],W:[],E:[]};if(this.entryLanesByConnector.set(t.id,n),t.connectorKind==="SEAMLESS_PARKING"){this.buildSeamlessParkingConnector(t,e,n);return}if(t.connectorKind==="RAILWAY"){this.buildRailwayConnector(t,e,n);return}this.buildJunctionConnector(t,e,n)}buildSeamlessParkingConnector(t,e,n){const s=xi[t.arms.S],r=xi[t.arms.N],o=Math.max(s.length,r.length),a=xn(t.arms.S),l=[];for(let m=0;m<o;m++){const _=s[Math.min(m,s.length-1)],g=r[Math.min(m,r.length-1)];if(_===void 0||g===void 0)continue;const f=Math.abs(_-g)<1e-4?We(_,t.startDist,g,t.endDist):Dl(_,t.startDist,0,1,g,t.endDist,0,1),M=this.createLane({pieceId:t.id,role:"ROAD_FORWARD",profile:t.arms.S,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:a,isForwardRoad:!0,isOncomingRoad:!1,laneIndex:m,laneCount:o,bezier:f,stopControl:null},e);l.push(M),n.S.push(M)}an(l);const c=as[t.arms.N],h=as[t.arms.S],d=Math.max(c.length,h.length),u=xn(t.arms.N),p=[];for(let m=0;m<d;m++){const _=c[Math.min(m,c.length-1)],g=h[Math.min(m,h.length-1)];if(_===void 0||g===void 0)continue;const f=Math.abs(_-g)<1e-4?We(_,t.endDist,g,t.startDist):Dl(_,t.endDist,0,-1,g,t.startDist,0,-1),M=this.createLane({pieceId:t.id,role:"ROAD_ONCOMING",profile:t.arms.N,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:u,isForwardRoad:!1,isOncomingRoad:!0,laneIndex:m,laneCount:d,bezier:f,stopControl:null},e);p.push(M),n.N.push(M)}an(p)}buildRailwayConnector(t,e,n){const s=t.startDist-t.centerLocalZ,r=Math.max(t.startDist+1,Math.min(s-.5,s-ld)),o=Math.min(t.endDist-1,Math.max(s+.5,s+ld)),a=xi[t.arms.S],l=xi[t.arms.N],c=Math.max(.5,r-t.startDist),h=[];for(let f=0;f<a.length;f++){const M=a[f];if(M===void 0)continue;const S={connectorId:t.id,connectorKind:"RAILWAY",control:t.control,armDir:"S",stopS:c,isStopSign:!1,isYieldSign:!1,signalFlashingAmber:!1,subordinateSign:null},x=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:t.arms.S,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(t.arms.S),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:f,laneCount:a.length,bezier:We(M,t.startDist,M,r),stopControl:S},e);h.push(x),n.S.push(x)}an(h);const d=[];for(let f=0;f<l.length;f++){const M=l[f];if(M===void 0)continue;const S=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:t.arms.N,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(t.arms.N),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:f,laneCount:l.length,bezier:We(M,o,M,t.endDist),stopControl:null},e);d.push(S)}an(d),this.connectStraightThroughLanes(t,h,d,"S","N",e);const u=as[t.arms.N],p=as[t.arms.S],m=Math.max(.5,t.endDist-o),_=[];for(let f=0;f<u.length;f++){const M=u[f];if(M===void 0)continue;const S={connectorId:t.id,connectorKind:"RAILWAY",control:t.control,armDir:"N",stopS:m,isStopSign:!1,isYieldSign:!1,signalFlashingAmber:!1,subordinateSign:null},x=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:t.arms.N,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(t.arms.N),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:f,laneCount:u.length,bezier:We(M,t.endDist,M,o),stopControl:S},e);_.push(x),n.N.push(x)}an(_);const g=[];for(let f=0;f<p.length;f++){const M=p[f];if(M===void 0)continue;const S=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:t.arms.S,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(t.arms.S),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:f,laneCount:p.length,bezier:We(M,r,M,t.startDist),stopControl:null},e);g.push(S)}an(g),this.connectStraightThroughLanes(t,_,g,"N","S",e)}buildJunctionConnector(t,e,n){const s=t.startDist+t.southApron,r=t.startDist-t.centerLocalZ,o=s+t.crossHalfZ*2,a=Math.max(Yt[t.arms.S].curbX,Yt[t.arms.N].curbX),l={S:[],N:[],W:[],E:[]},c={S:[],N:[],W:[],E:[]};{const u=t.arms.S,p=xi[u],m=as[u],_=Math.max(.5,s-t.startDist),g=t.crosswalkSouth?cd:oa,f=this.buildJunctionStopControl(t,"S",_,g);for(let M=0;M<p.length;M++){const S=p[M];if(S===void 0)continue;const x=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:u,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:M,laneCount:p.length,bezier:We(S,t.startDist,S,s),stopControl:f},e);l.S.push(x),n.S.push(x)}an(l.S);for(let M=0;M<m.length;M++){const S=m[M];if(S===void 0)continue;const x=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:u,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:M,laneCount:m.length,bezier:We(S,s,S,t.startDist),stopControl:null},e);c.S.push(x)}an(c.S)}{const u=t.arms.N,p=as[u],m=xi[u],_=Math.max(.5,t.endDist-o),g=t.crosswalkNorth?cd:oa,f=this.buildJunctionStopControl(t,"N",_,g);for(let M=0;M<p.length;M++){const S=p[M];if(S===void 0)continue;const x=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:u,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:M,laneCount:p.length,bezier:We(S,t.endDist,S,o),stopControl:f},e);l.N.push(x),n.N.push(x)}an(l.N);for(let M=0;M<m.length;M++){const S=m[M];if(S===void 0)continue;const x=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:u,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:M,laneCount:m.length,bezier:We(S,o,S,t.endDist),stopControl:null},e);c.N.push(x)}an(c.N)}if(t.arms.W!==null){const u=t.arms.W,p=xi[u],m=-(a+ra),_=-a,g=this.buildJunctionStopControl(t,"W",ra,oa);for(let f=0;f<p.length;f++){const M=p[f];if(M===void 0)continue;const S=this.createLane({pieceId:t.id,role:"SIDE_APPROACH",profile:u,armDir:"W",exitArmDir:"E",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:f,laneCount:p.length,bezier:We(m,r-M,_,r-M),stopControl:g},e);l.W.push(S),n.W.push(S);const x=this.createLane({pieceId:t.id,role:"SIDE_EXIT",profile:u,armDir:"E",exitArmDir:"W",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:f,laneCount:p.length,bezier:We(_,r+M,m,r+M),stopControl:null},e);c.W.push(x)}an(l.W),an(c.W)}if(t.arms.E!==null){const u=t.arms.E,p=xi[u],m=a+ra,_=a,g=this.buildJunctionStopControl(t,"E",ra,oa);for(let f=0;f<p.length;f++){const M=p[f];if(M===void 0)continue;const S=this.createLane({pieceId:t.id,role:"SIDE_APPROACH",profile:u,armDir:"E",exitArmDir:"W",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:f,laneCount:p.length,bezier:We(m,r+M,_,r+M),stopControl:g},e);l.E.push(S),n.E.push(S);const x=this.createLane({pieceId:t.id,role:"SIDE_EXIT",profile:u,armDir:"W",exitArmDir:"E",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:f,laneCount:p.length,bezier:We(_,r-M,m,r-M),stopControl:null},e);c.E.push(x)}an(l.E),an(c.E)}const h=["S","N"];t.arms.W!==null&&h.push("W"),t.arms.E!==null&&h.push("E");const d=[];for(let u=0;u<h.length;u++){const p=h[u];if(p===void 0)continue;const m=l[p];if(m.length!==0)for(let _=0;_<h.length;_++){const g=h[_];if(g===void 0||g===p)continue;const f=c[g];if(f.length===0)continue;const M=lE(p,g);if(M==="straight"){const S=this.connectStraightThroughLanes(t,m,f,p,g,e);for(let x=0;x<S.length;x++){const E=S[x];E!==void 0&&d.push(E)}}else if(M==="right"){const S=m[m.length-1],x=f[f.length-1];if(S!==void 0&&x!==void 0){const E=this.createJunctionTurnLane(t,S,x,p,g,"right",e);d.push(E)}}else{const S=m[0],x=f[0];if(S!==void 0&&x!==void 0){const E=this.createJunctionTurnLane(t,S,x,p,g,"left",e);d.push(E)}}}}this.buildConnectorConflicts(t,d)}buildJunctionStopControl(t,e,n,s){const r=Math.max(.5,Math.min(n,n-s)),o=(t.control==="PRIORITY_PAIR"||t.control==="SIGNALIZED"&&t.signalFlashingAmber)&&t.priorityPair!==null;let a=!1,l=!1,c=null;return o&&t.priorityPair!==null&&(t.priorityPair[0]===e||t.priorityPair[1]===e||(a=!0,e==="S"?l=t.playerSubordinateSign==="stop":l=cE(t.seed,e)<.3,c=l?"stop":"yield")),{connectorId:t.id,connectorKind:t.connectorKind,control:t.control,armDir:e,stopS:r,isStopSign:l,isYieldSign:a,signalFlashingAmber:t.signalFlashingAmber,subordinateSign:c}}connectStraightThroughLanes(t,e,n,s,r,o){const a=[],l=Math.max(e.length,n.length);for(let c=0;c<l;c++){const h=e[Math.min(c,e.length-1)],d=n[Math.min(c,n.length-1)];if(h===void 0||d===void 0)continue;const[u,p]=fd[s],[m,_]=pd[r],g=Dl(h.bezier.x3,h.bezier.d3,u,p,d.bezier.x0,d.bezier.d0,m,_),f=this.createLane({pieceId:t.id,role:"JUNCTION_TURN",profile:h.profile,armDir:s,exitArmDir:r,turnKind:"straight",centerLineStyle:"none",isForwardRoad:s==="S"&&r==="N",isOncomingRoad:s==="N"&&r==="S",laneIndex:h.laneIndex,laneCount:h.laneCount,bezier:g,stopControl:null},o);Js(h,f),Js(f,d),a.push(f)}return a}createJunctionTurnLane(t,e,n,s,r,o,a){const[l,c]=fd[s],[h,d]=pd[r],u=oE(e.bezier.x3,e.bezier.d3,l,c,n.bezier.x0,n.bezier.d0,h,d),p=this.createLane({pieceId:t.id,role:"JUNCTION_TURN",profile:e.profile,armDir:s,exitArmDir:r,turnKind:o,centerLineStyle:"none",isForwardRoad:!1,isOncomingRoad:!1,laneIndex:e.laneIndex,laneCount:e.laneCount,bezier:u,stopControl:null},a);return Js(e,p),Js(p,n),p}buildConnectorConflicts(t,e){const n=e.length;if(n<2)return;const s=new Array(n);for(let r=0;r<n;r++){const o=e[r],a=[];if(o!==void 0){const l=hd-1;for(let c=0;c<hd;c++){const h=c/l*o.length;this.sampleLane(o,h,this.scratchPose),a.push({x:this.scratchPose.x,d:this.scratchPose.d,s:h})}}s[r]=a}for(let r=0;r<n;r++){const o=e[r],a=s[r];if(!(o===void 0||a===void 0||a.length<2))for(let l=r+1;l<n;l++){const c=e[l],h=s[l];if(c===void 0||h===void 0||h.length<2||o.armDir===c.armDir)continue;let d=Number.POSITIVE_INFINITY,u=0,p=0;for(let m=0;m<a.length-1;m++){const _=a[m],g=a[m+1];if(!(_===void 0||g===void 0))for(let f=0;f<h.length-1;f++){const M=h[f],S=h[f+1];M===void 0||S===void 0||(hE(_.x,_.d,g.x,g.d,M.x,M.d,S.x,S.d,this.scratchSegDist),this.scratchSegDist.distSq<d&&(d=this.scratchSegDist.distSq,u=_.s+this.scratchSegDist.u*(g.s-_.s),p=M.s+this.scratchSegDist.v*(S.s-M.s)))}}if(d<=tE){const m=this.computeConflictPriority(t,o,c),_={connectorId:t.id,laneAId:o.id,laneBId:c.id,sA:u,sB:p,halfMargin:eE,priority:m};this.registerConflict(o.id,_),this.registerConflict(c.id,_)}}}}computeConflictPriority(t,e,n){const s=e.armDir,r=n.armDir;if((t.control==="PRIORITY_PAIR"||t.control==="SIGNALIZED"&&t.signalFlashingAmber)&&t.priorityPair!==null&&t.priorityPair!==null){const a=t.priorityPair[0]===s||t.priorityPair[1]===s,l=t.priorityPair[0]===r||t.priorityPair[1]===r;if(a&&!l)return"B_YIELDS";if(!a&&l)return"A_YIELDS"}return r0[s]===r?e.turnKind==="left"&&n.turnKind!=="left"?"A_YIELDS":n.turnKind==="left"&&e.turnKind!=="left"?"B_YIELDS":"MUTUAL":Nc[s]===r?"A_YIELDS":Nc[r]===s?"B_YIELDS":"MUTUAL"}registerConflict(t,e){let n=this.conflictsByLane.get(t);n===void 0&&(n=[],this.conflictsByLane.set(t,n)),n.push(e)}stitchWithAdjacentPieces(t,e){for(const n of this.piecesById.values()){if(n.id===t.id)continue;const s=this.lanesByPiece.get(n.id);s!==void 0&&(Math.abs(n.endDist-t.startDist)<=qs&&this.stitchBoundary(n,s,t,e),Math.abs(t.endDist-n.startDist)<=qs&&this.stitchBoundary(t,e,n,s))}}stitchBoundary(t,e,n,s){const r=t.endDist,o=n.startDist,a=[];for(let d=0;d<e.length;d++){const u=e[d];u!==void 0&&u.isForwardRoad&&Math.abs(u.bezier.d3-r)<=qs&&a.push(u)}const l=[];for(let d=0;d<s.length;d++){const u=s[d];u!==void 0&&u.isForwardRoad&&Math.abs(u.bezier.d0-o)<=qs&&l.push(u)}this.stitchLaneGroup(a,l);const c=[];for(let d=0;d<s.length;d++){const u=s[d];u!==void 0&&u.isOncomingRoad&&Math.abs(u.bezier.d3-o)<=qs&&c.push(u)}const h=[];for(let d=0;d<e.length;d++){const u=e[d];u!==void 0&&u.isOncomingRoad&&Math.abs(u.bezier.d0-r)<=qs&&h.push(u)}this.stitchLaneGroup(c,h)}stitchLaneGroup(t,e){if(!(t.length===0||e.length===0)){for(let n=0;n<t.length;n++){const s=t[n];if(s===void 0)continue;let r=null,o=Number.POSITIVE_INFINITY;for(let a=0;a<e.length;a++){const l=e[a];if(l===void 0)continue;const c=Math.abs(s.bezier.x3-l.bezier.x0);c<o&&(o=c,r=l)}r!==null&&Js(s,r)}for(let n=0;n<e.length;n++){const s=e[n];if(s===void 0)continue;let r=!1;for(let l=0;l<t.length;l++){const c=t[l];if(c!==void 0&&c.nextLaneIds.includes(s.id)){r=!0;break}}if(r)continue;let o=null,a=Number.POSITIVE_INFINITY;for(let l=0;l<t.length;l++){const c=t[l];if(c===void 0)continue;const h=Math.abs(c.bezier.x3-s.bezier.x0);h<a&&(a=h,o=c)}o!==null&&Js(o,s)}}}}const _d=Math.PI*2,dE=2.9,fE=3.7,Sd=2,$s=.62,pE=2.9,Md=3.7,mE=2.7,gE=.43,_E=11,SE=5,ME=.015,xd=.105,xE=.0052,vE=-.062,EE=.032,TE=1.45,Nl={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0},Qr={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0};function fn(i,t,e){return i<t?t:i>e?e:i}function vd(i){let t=(i+Math.PI)%_d;return t<0&&(t+=_d),t-Math.PI}function Vn(i,t,e,n,s=De){const r=Math.max(0,i),o=Math.max(.5,t),a=1-Math.pow(r/o,s.deltaExponent);if(e===1/0||!Number.isFinite(e))return fn(s.maxAccelMs2*a,-s.emergencyDecelMs2,s.maxAccelMs2);const c=(s.minGapM+Math.max(0,r*s.timeHeadwaySec+r*n/(2*Math.sqrt(s.maxAccelMs2*s.comfortDecelMs2))))/Math.max(.15,e),h=c*c;return fn(s.maxAccelMs2*(a-h),-s.emergencyDecelMs2,s.maxAccelMs2)}function l0(i,t){const e=Math.abs(i);if(e<1e-4)return t;const n=Math.min(fE,t);return fn(Math.sqrt(dE/e),n,t)}function AE(i,t,e,n,s,r,o,a){const l=a?jr.maxSafeBrakeMs2*1.35:jr.maxSafeBrakeMs2;if(r<-l)return!1;if(a)return!0;const c=t-i,h=r-s+(n-e),d=o?jr.rightBiasMs2:0;return c+jr.politeness*h+d>jr.changeThresholdMs2}function Ed(i,t,e,n,s){if(t<=i.length){n.sampleLane(i,Math.max(0,t),s);return}const r=t-i.length;if(e!==-1){const o=n.getLane(e);if(o){if(r<=o.length){n.sampleLane(o,r,s);return}n.sampleLane(o,o.length,s);const a=r-o.length;s.x+=s.tangentX*a,s.d+=s.tangentD*a;return}}n.sampleLane(i,i.length,s),s.x+=s.tangentX*r,s.d+=s.tangentD*r}function yE(i,t,e,n,s){if(e<=0)return;const r=fn(n,-12,SE),o=i.speedMs;let a=fn(o+r*e,0,kt.NPC_MAX_SPEED_MS);if(a<.02&&r<=0&&(a=0),i.speedMs=a,i.accelMs2=(a-o)/e,i.fromLaneId!==-1){const M=i.laneChangeDuration>.05?i.laneChangeDuration:2.2;i.speedMs>.05&&(i.laneChangeT=Math.min(1,i.laneChangeT+e/M)),i.laneChangeT>=1&&(i.laneChangeT=1,i.fromLaneId=-1)}const l=i.rig.wheelbase,c=i.rig.lr,h=e/Sd;let d=0,u=i.speedMs*Math.sin(i.yaw),p=-i.speedMs*Math.cos(i.yaw);for(let M=0;M<Sd;M++){const S=t.getLane(i.laneId);if(!S){const z=i.speedMs*Math.sin(i.yaw),$=i.speedMs*Math.cos(i.yaw);i.x+=z*h,i.d+=$*h,d=0,u=z,p=-$;continue}const x=S.maxCurvature>.001,E=x?1/(1+S.maxCurvature*3.5):1,v=x?mE:Md,y=fn((Md+gE*i.speedMs)*E,v,_E);Ed(S,i.s+y,i.nextLaneId,t,Nl);let w=Nl.x,A=Nl.d;if(i.fromLaneId!==-1&&i.laneChangeT<1){const z=t.getLane(i.fromLaneId);if(z){const $=t.projectOntoLane(z,i.x,i.d),lt=z.nextLaneIds[0]??-1;Ed(z,$+y,lt,t,Qr);const dt=fn(i.laneChangeT,0,1),W=dt*dt*(3-2*dt);w=Qr.x+(w-Qr.x)*W,A=Qr.d+(A-Qr.d)*W}else i.fromLaneId=-1,i.laneChangeT=1}let T=i.steerAngle;if(i.speedMs>.25){const z=w-i.x,$=A-i.d,lt=Math.hypot(z,$);if(lt>.001){const dt=Math.atan2(z,$),W=vd(dt-i.yaw);T=fn(Math.atan(2*l*Math.sin(W)/Math.max(1.5,lt)),-$s,$s)}}const R=pE*h,O=T-i.steerAngle;Math.abs(O)<=R?i.steerAngle=T:i.steerAngle+=Math.sign(O)*R,i.steerAngle=fn(i.steerAngle,-$s,$s);const B=Math.tan(i.steerAngle),N=Math.atan(c/l*B),P=i.speedMs/l*Math.cos(N)*B,D=i.yaw+N,F=i.speedMs*Math.sin(D),L=i.speedMs*Math.cos(D);i.x+=F*h,i.d+=L*h,i.yaw=vd(i.yaw+P*h),d=P,u=F,p=-L;const k=t.projectOntoLane(S,i.x,i.d);if(i.s=k>=i.s-.15?Math.max(i.s,k):k,i.s>=S.length-.05&&i.nextLaneId!==-1){const z=t.getLane(i.nextLaneId);if(z){const $=S.role,lt=Math.max(0,i.s-S.length);i.laneId=i.nextLaneId,i.nextLaneId=-1;const dt=t.projectOntoLane(z,i.x,i.d);if(i.s=Math.max(lt,Math.min(dt,Math.min(z.length,2))),$==="JUNCTION_TURN"&&(i.committedToJunction=!1),i.fromLaneId!==-1){const W=t.getLane(i.fromLaneId),at=W&&W.nextLaneIds.length===1?W.nextLaneIds[0]:void 0;z.role!=="JUNCTION_TURN"&&at!==void 0&&t.getLane(at)?i.fromLaneId=at:(i.fromLaneId=-1,i.laneChangeT=1)}}}}i.headingRate=d,i.worldVx=u,i.worldVz=p,i.cosYaw=Math.cos(i.yaw),i.sinYaw=Math.sin(i.yaw),i.z=s-i.d,i.rig.root.position.set(i.x,0,i.z),i.rig.root.rotation.y=-i.yaw;const m=i.speedMs*i.headingRate,_=fn(m*ME,-xd,xd),g=fn(i.accelMs2*xE,vE,EE);i.bodyRoll+=(_-i.bodyRoll)*(1-Math.exp(-e*9.5)),i.bodyPitch+=(g-i.bodyPitch)*(1-Math.exp(-e*9)),i.rig.bodyGroup.rotation.z=i.bodyRoll,i.rig.bodyGroup.rotation.x=i.bodyPitch;const f=fn(i.steerAngle*TE,-$s,$s);i.rig.frontWheelPivots[0].rotation.y=-f,i.rig.frontWheelPivots[1].rotation.y=-f,i.wheelSpin+=i.speedMs/i.rig.wheelRadius*e;for(let M=0;M<i.rig.wheels.length;M++){const S=i.rig.wheels[M];S&&(S.rotation.x=-i.wheelSpin)}}const bE=23,RE=37,sr=37,Oc=.6,Td=-2,js=4.5,Qs=.25,Ad=.15,yd=1.1,wE=3.5,CE=4.3,bd=29,PE=3.5,IE=3,Rd=3.7,LE=11,wd=7.5,th=.55,za=2.1,DE=37,NE=47,OE=3.5,c0=37,Yi=55,Cd=1.3,FE=5.5,BE=3.1,UE=29,kE=-4.7,HE=-.9,qe=1e6,GE={maxAccelMs2:De.maxAccelMs2,comfortDecelMs2:De.comfortDecelMs2,emergencyDecelMs2:De.emergencyDecelMs2,minGapM:.9,timeHeadwaySec:1,deltaExponent:De.deltaExponent},Oa={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0},_e={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0},ni={found:!1,gap:qe,speedMs:0,isPlayer:!1},ls={found:!1,gap:qe,speedMs:0,isPlayer:!1},ii={found:!1,gap:qe,speedMs:0,desiredSpeedMs:0,isPlayer:!1},hn={found:!1,gap:qe,speedMs:0,desiredSpeedMs:0,isPlayer:!1},aa={control:null,distToStopLine:qe,onNextLane:!1},la={mustYield:!1,stopDist:qe};function WE(){return{nextState:"CRUISING",targetAccelMs2:0,isBraking:!1,blinker:0,requestLaneChangeToId:-1,committedToJunction:!1}}function zE(i,t){return i==="S"&&t==="N"||i==="N"&&t==="S"||i==="W"&&t==="E"||i==="E"&&t==="W"}function to(i,t,e,n){if(e<=.15){if(i<=.08)return-2.5;const s=n>.01?n:.01;return fn(-i/s,-De.emergencyDecelMs2,-2.5)}return e<=1.35&&i<=1.4?-De.comfortDecelMs2:Vn(i,Math.max(t,1),e,i,GE)}function VE(i,t,e){if(i.nextLaneId>=0)return e.getLane(i.nextLaneId);if(t.nextLaneIds.length===1){const n=t.nextLaneIds[0];if(n!==void 0)return e.getLane(n)}}function XE(i,t,e,n,s){if(s.control=null,s.distToStopLine=qe,s.onNextLane=!1,t.stopControl!==null){const r=t.stopControl.stopS-i.s-i.rig.halfLength-Oc;if(r>Td){s.control=t.stopControl,s.distToStopLine=r,s.onNextLane=!1;return}}if(e!==void 0&&e.stopControl!==null){const r=n+e.stopControl.stopS-i.rig.halfLength-Oc;r<=sr&&r>Td&&(s.control=e.stopControl,s.distToStopLine=r,s.onNextLane=!0)}}function YE(i,t,e,n,s,r,o,a){a.found=!1,a.gap=qe,a.speedMs=0,a.isPlayer=!1;let l=-1;if(e!==void 0&&e.length<18&&e.nextLaneIds.length===1){const _=e.nextLaneIds[0];_!==void 0&&(l=_)}const c=i.fromLaneId>=0?o.getLane(i.fromLaneId):void 0,h=c!==void 0?o.projectOntoLane(c,i.x,i.d):0;let d=-1,u=!1;if(e!==void 0&&t.nextLaneIds.length===1){if(t.leftNeighborId>=0){const _=o.getLane(t.leftNeighborId);_&&_.nextLaneIds.length===1&&_.nextLaneIds[0]===e.id&&(d=_.id,u=t.laneIndex>_.laneIndex)}if(d<0&&t.rightNeighborId>=0){const _=o.getLane(t.rightNeighborId);_&&_.nextLaneIds.length===1&&_.nextLaneIds[0]===e.id&&(d=_.id,u=t.laneIndex>_.laneIndex)}}const p=t.role==="JUNCTION_TURN"||e!==void 0&&e.role==="JUNCTION_TURN"&&n<11,m=s.length;for(let _=0;_<m;_++){const g=s[_];if(g===void 0||g.id===i.id)continue;let f=-1;if(g.laneId===t.id)g.s>i.s&&(f=g.s-i.s);else if(g.fromLaneId===t.id){const M=o.projectOntoLane(t,g.x,g.d);M>i.s&&(f=M-i.s)}else if(d>=0&&g.laneId===d){const M=u?-2.8:1.4,S=g.s-i.s;S>=M&&(f=Math.max(.25,S))}else if(e!==void 0&&g.laneId===e.id)f=n+g.s;else if(e!==void 0&&g.fromLaneId===e.id){const M=o.projectOntoLane(e,g.x,g.d);M>=0&&(f=n+M)}else l>=0&&e!==void 0&&g.laneId===l?f=n+e.length+g.s:c!==void 0&&g.laneId===c.id&&g.s>h&&(f=g.s-h);if(f<0&&p){const M=o.getLane(g.laneId);if(M!==void 0&&M.role==="JUNCTION_TURN"){const S=g.x-i.x,x=g.d-i.d,E=S*i.sinYaw+x*i.cosYaw;E>.4&&E<11.5&&Math.abs(S*i.cosYaw-x*i.sinYaw)<i.rig.halfWidth+g.rig.halfWidth+.55&&(f=E)}}if(f>=0){const M=f-i.rig.halfLength-g.rig.halfLength;M<a.gap&&(a.found=!0,a.gap=M,a.speedMs=g.speedMs,a.isPlayer=!1)}}if(r!==null&&i.cosYaw*r.cosYaw+i.sinYaw*r.sinYaw>th){const g=r.x-i.x,f=r.d-i.d,M=g*i.sinYaw+f*i.cosYaw;if(M>0&&M<DE&&Math.abs(g*i.cosYaw-f*i.sinYaw)<za){const x=M-i.rig.halfLength-r.halfLength;if(x<a.gap){const E=Math.max(0,r.vx*i.sinYaw+r.vd*i.cosYaw);a.found=!0,a.gap=x,a.speedMs=E,a.isPlayer=!0}}}}function KE(i,t,e,n,s){const r=t.nextLaneIds[0];if(r===void 0)return!0;const o=e.length;for(let a=0;a<o;a++){const l=e[a];if(!(l===void 0||l.id===i.id)&&l.laneId===r&&l.s<wd&&l.speedMs<1.8)return!1}if(n!==null&&n.speedMs<1){const a=s.getLane(r);if(a!==void 0&&a.isForwardRoad){s.sampleLane(a,0,_e);const l=n.d-_e.d,c=Math.abs(n.x-_e.x);if(l>=-n.halfLength&&l<wd&&c<za)return!1}}return!0}function ZE(i,t,e,n,s,r,o,a,l,c){c.mustYield=!1,c.stopDist=qe;const h=t.id===e.id,d=h?qe:r.control!==null?r.distToStopLine:Math.max(0,n-i.rig.halfLength-Oc);if(!h&&!KE(i,e,o,a,l)){c.mustYield=!0,c.stopDist=d;return}const u=l.getConflictsForLane(e.id),p=u.length;if(p===0)return;const m=i.yieldWaitTimer>LE,_=o.length;for(let g=0;g<p;g++){const f=u[g];if(f===void 0)continue;const M=f.laneAId===e.id,S=M?f.sA:f.sB,x=M?f.laneBId:f.laneAId,E=M?f.sB:f.sA;if(h&&i.s>S+f.halfMargin)continue;const v=h?S-i.s:n+S,y=h?S-IE-i.s-i.rig.halfLength:d;if(h&&y<-1.5)continue;const w=M&&f.priority==="A_YIELDS"||!M&&f.priority==="B_YIELDS",A=f.priority==="MUTUAL",T=l.getLane(x),R=T!==void 0&&zE(e.armDir,T.armDir),O=s?e.turnKind==="left"&&R&&(w||A):w||A,B=f.halfMargin+PE;for(let N=0;N<_;N++){const P=o[N];if(P===void 0||P.id===i.id)continue;let D=!1,F=qe,L=!1;if(P.laneId===x)D=!0,F=E-P.s,L=Math.abs(P.s-E)<B;else if(P.nextLaneId===x){if(P.state==="STOPPED_AT_RED"||P.state==="STOPPED_AT_RAILWAY")continue;const k=l.getLane(P.laneId);if(k!==void 0){const z=Math.max(0,k.length-P.s);z<=bd&&(F=z+E)}}else continue;if(L){c.mustYield=!0,y<c.stopDist&&(c.stopDist=y);continue}if(O&&F>-B&&F<=bd+E&&Math.max(0,F)/Math.max(P.speedMs,2.5)<=Rd){if(A&&!w&&(m||!(D||P.committedToJunction||F<v-.5||Math.abs(F-v)<=.5&&P.id<i.id)))continue;c.mustYield=!0,y<c.stopDist&&(c.stopDist=y)}}if(a!==null&&T!==void 0&&T.armDir==="S"&&(T.exitArmDir==="N"||T.exitArmDir==="E"||T.exitArmDir==="W")){l.sampleLane(T,E,_e);const N=_e.d-a.d,P=Math.abs(a.x-_e.x);if(Math.abs(N)<f.halfMargin+a.halfLength+2.5&&P<4.5)c.mustYield=!0,y<c.stopDist&&(c.stopDist=y);else if(O&&(!A||!m)&&N>0&&N<=NE&&a.cosYaw>.3&&P<10.5){const D=Math.max(a.vd,a.speedMs*a.cosYaw,2.5);N/D<=Rd&&(c.mustYield=!0,y<c.stopDist&&(c.stopDist=y))}}}}function qE(i,t,e,n,s,r,o){o.found=!1,o.gap=qe,o.speedMs=0,o.desiredSpeedMs=t.speedLimitMs,o.isPlayer=!1;const a=n.length;for(let l=0;l<a;l++){const c=n[l];if(c===void 0||c.id===i.id)continue;let h=-1;if(c.laneId===t.id)c.s<e&&(h=e-c.s);else if(c.nextLaneId===t.id){const d=r.getLane(c.laneId);if(d!==void 0){const u=Math.max(0,d.length-c.s);h=e+u}}if(h>=0&&h<Yi){const d=h-i.rig.halfLength-c.rig.halfLength;d<o.gap&&(o.found=!0,o.gap=d,o.speedMs=c.speedMs,o.desiredSpeedMs=c.desiredSpeedMs,o.isPlayer=!1)}}if(s!==null&&(r.sampleLane(t,e,_e),_e.tangentX*s.sinYaw+_e.tangentD*s.cosYaw>th)){const c=s.x-_e.x,h=s.d-_e.d,d=c*_e.tangentX+h*_e.tangentD,u=Math.abs(c*_e.tangentD-h*_e.tangentX);if(d<0&&-d<Yi&&u<za){const p=-d-i.rig.halfLength-s.halfLength;if(p<o.gap){const m=Math.max(0,s.vx*_e.tangentX+s.vd*_e.tangentD);o.found=!0,o.gap=p,o.speedMs=m,o.desiredSpeedMs=Math.max(m,t.speedLimitMs),o.isPlayer=!0}}}}function JE(i,t,e,n,s,r,o,a){o.found=!1,o.gap=qe,o.speedMs=0,o.isPlayer=!1,a.found=!1,a.gap=qe,a.speedMs=0,a.desiredSpeedMs=t.speedLimitMs,a.isPlayer=!1;const l=t.nextLaneIds.length===1?t.nextLaneIds[0]:void 0,c=Math.max(0,t.length-e),h=n.length;for(let d=0;d<h;d++){const u=n[d];if(!(u===void 0||u.id===i.id)){if(u.laneId===t.id||u.fromLaneId===t.id){const m=(u.laneId===t.id?u.s:r.projectOntoLane(t,u.x,u.d))-e,_=i.rig.halfLength+u.rig.halfLength;if(Math.abs(m)<_+Cd)return!1;if(m>0&&m<Yi){const g=m-_;g<o.gap&&(o.found=!0,o.gap=g,o.speedMs=u.speedMs,o.isPlayer=!1)}else if(m<0&&-m<Yi){const g=-m-_;g<a.gap&&(a.found=!0,a.gap=g,a.speedMs=u.speedMs,a.desiredSpeedMs=u.desiredSpeedMs,a.isPlayer=!1)}}else if(l!==void 0&&u.laneId===l){const p=c+u.s;if(p<Yi){const m=p-i.rig.halfLength-u.rig.halfLength;m<o.gap&&(o.found=!0,o.gap=m,o.speedMs=u.speedMs,o.isPlayer=!1)}}else if(u.nextLaneId===t.id){const p=r.getLane(u.laneId);if(p!==void 0){const m=e+Math.max(0,p.length-u.s);if(m<Yi){const _=m-i.rig.halfLength-u.rig.halfLength;_<a.gap&&(a.found=!0,a.gap=_,a.speedMs=u.speedMs,a.desiredSpeedMs=u.desiredSpeedMs,a.isPlayer=!1)}}}}}if(s!==null&&(r.sampleLane(t,e,_e),_e.tangentX*s.sinYaw+_e.tangentD*s.cosYaw>th)){const u=s.x-_e.x,p=s.d-_e.d,m=u*_e.tangentX+p*_e.tangentD;if(Math.abs(u*_e.tangentD-p*_e.tangentX)<za){const g=i.rig.halfLength+s.halfLength;if(Math.abs(m)<g+Cd)return!1;const f=Math.max(0,s.vx*_e.tangentX+s.vd*_e.tangentD);if(m>0&&m<Yi){const M=m-g;M<o.gap&&(o.found=!0,o.gap=M,o.speedMs=f,o.isPlayer=!0)}else if(m<0&&-m<Yi){const M=-m-g;M<a.gap&&(a.found=!0,a.gap=M,a.speedMs=f,a.desiredSpeedMs=Math.max(f,t.speedLimitMs),a.isPlayer=!0)}}}return!0}function h0(i,t,e,n){return i.laneIndex<=0?!1:i.nextLaneIds.length===0&&t<=n||e!==void 0&&t<=n&&e.laneCount<i.laneCount&&i.laneIndex>=e.laneCount}function Ol(i,t,e,n,s,r,o,a,l,c,h){const d=fn(h.projectOntoLane(s,i.x,i.d),0,s.length);for(let v=0;v<l.length;v++){const y=l[v];if(!(!y||y.id===i.id)&&!(y.fromLaneId===-1||y.laneChangeT>=1)&&(y.laneId===s.id||y.fromLaneId===s.id||y.fromLaneId===t.id)){const w=h.projectOntoLane(s,y.x,y.d);if(Math.abs(w-d)<19)return!1}}if(r&&!o){const v=s.nextLaneIds.length===1?s.nextLaneIds[0]:void 0,y=v!==void 0?h.getLane(v):void 0,w=Math.max(0,s.length-d);if(h0(s,w,y,c0+15))return!1}if(!JE(i,s,d,l,c,h,ls,hn))return!1;if(hn.found&&hn.isPlayer){if(hn.gap<FE)return!1;const v=hn.speedMs-i.speedMs;if(v>.5&&hn.gap/v<BE)return!1}h.sampleLane(s,d,Oa);const p=Math.min(i.desiredSpeedMs,s.speedLimitMs,kt.NPC_MAX_SPEED_MS),m=Math.min(p,l0(Math.abs(Oa.curvature),p)),_=ls.found?Vn(i.speedMs,m,Math.max(.1,ls.gap),i.speedMs-ls.speedMs,De):Vn(i.speedMs,m,qe,0,De),g=o?0:(a-1)*.29,f=_+g;qE(i,t,i.s,l,c,h,ii);let M=0,S=0;if(ii.found){const v=Math.min(ii.desiredSpeedMs,t.speedLimitMs);if(M=Vn(ii.speedMs,v,Math.max(.1,ii.gap),ii.speedMs-i.speedMs,De),n.found){const y=Math.max(.1,ii.gap+2*i.rig.halfLength+n.gap);S=Vn(ii.speedMs,v,y,ii.speedMs-n.speedMs,De)}else S=Vn(ii.speedMs,v,qe,0,De)}let x=0,E=0;if(hn.found){const v=Math.min(hn.desiredSpeedMs,s.speedLimitMs);if(ls.found){const y=Math.max(.1,hn.gap+2*i.rig.halfLength+ls.gap);x=Vn(hn.speedMs,v,y,hn.speedMs-ls.speedMs,De)}else x=Vn(hn.speedMs,v,qe,0,De);E=Vn(hn.speedMs,v,Math.max(.1,hn.gap),hn.speedMs-i.speedMs,De)}return AE(e,f,M,S,x,E,r,o)}function $E(i,t,e,n,s,r,o,a=s0){o.nextState="CRUISING",o.targetAccelMs2=0,o.isBraking=!1,o.blinker=0,o.requestLaneChangeToId=-1,o.committedToJunction=i.committedToJunction;const l=n.getLane(i.laneId);if(l===void 0)return;const c=VE(i,l,n),h=Math.max(0,l.length-i.s);n.sampleLane(l,i.s,Oa);let d=Math.abs(Oa.curvature);if(l.maxCurvature>d&&i.s<l.length){const F=Math.min(l.length,i.s+8);n.sampleLane(l,F,_e);const L=Math.abs(_e.curvature);L>d&&(d=L)}let u=l.speedLimitMs;c!==void 0&&h<=bE&&(c.maxCurvature>d&&(d=c.maxCurvature),c.speedLimitMs<u&&(u=c.speedLimitMs));const p=Math.min(i.desiredSpeedMs,u,kt.NPC_MAX_SPEED_MS),m=l0(d,p),_=Math.min(i.desiredSpeedMs,u,m);let g=0;i.fromLaneId>=0?g=i.blinker:l.role==="JUNCTION_TURN"&&l.turnKind!=="straight"?g=l.turnKind==="left"?-1:1:c!==void 0&&c.turnKind!=="straight"&&h<=RE&&(g=c.turnKind==="left"?-1:1),YE(i,l,c,h,t,e,n,ni);let f;if(ni.found){const F=Math.max(.1,ni.gap),L=i.speedMs-ni.speedMs;f=Vn(i.speedMs,_,F,L,De),ni.gap<.15&&(f=Math.min(f,-De.emergencyDecelMs2))}else f=Vn(i.speedMs,_,qe,0,De);XE(i,l,c,h,aa);const M=aa.control,S=aa.distToStopLine;(l.role==="JUNCTION_TURN"||M===null||!M.isStopSign)&&(i.stopSignTimer=0);let x=!1,E=De.maxAccelMs2,v=null,y=!1;if(M!==null){const F=s.getConnectorRuntime(M.connectorId);if(M.connectorKind==="RAILWAY")F!==null&&(F.railwayPhase!=="open"||F.trainActive)&&(x=!0,E=to(i.speedMs,_,S,r),i.speedMs<Qs&&S<js?(v="STOPPED_AT_RAILWAY",E=Math.min(E,-2.5)):S<sr&&(v="APPROACHING_STOP"));else{const L=M.signalFlashingAmber||F!==null&&F.signalFlashingAmber;if(M.control==="SIGNALIZED"&&!L&&F!==null){const k=M.armDir==="S"||M.armDir==="N"?F.nsPhase:F.wePhase;if(k==="red"||k==="red_yellow")x=!0,E=to(i.speedMs,_,S,r),i.speedMs<Qs&&S<js?(v="STOPPED_AT_RED",E=Math.min(E,-2.5)):S<sr&&(v="APPROACHING_STOP");else if(k==="yellow"){const z=S>.1?i.speedMs*i.speedMs/(2*S):1/0;S>wE&&z<=CE?(x=!0,E=to(i.speedMs,_,S,r),i.speedMs<Qs&&S<js?(v="STOPPED_AT_RED",E=Math.min(E,-2.5)):S<sr&&(v="APPROACHING_STOP")):y=!0}else y=!0}else M.isStopSign&&i.stopSignTimer<yd&&(i.speedMs<Ad&&S<js&&(i.stopSignTimer+=r),i.stopSignTimer<yd&&(x=!0,E=to(i.speedMs,_,S,r),i.speedMs<Ad&&S<js?(v="STOPPED_AT_STOP_SIGN",E=Math.min(E,-2.5)):S<sr&&(v="APPROACHING_STOP")))}}let w=!1,A=De.maxAccelMs2;const T=l.role==="JUNCTION_TURN"?l:c!==void 0&&c.role==="JUNCTION_TURN"?c:void 0,R=T!==void 0&&(l.id===T.id||h<sr);!x&&T!==void 0&&R&&(ZE(i,l,T,h,y,aa,t,e,n,la),la.mustYield&&(w=!0,i.yieldWaitTimer+=r,A=to(i.speedMs,_,la.stopDist,r),i.speedMs<Qs&&la.stopDist<js&&(A=Math.min(A,-2.5)))),w||(i.yieldWaitTimer=0),l.role==="JUNCTION_TURN"?o.committedToJunction=!w:T!==void 0&&!x&&!w&&h<4?o.committedToJunction=!0:o.committedToJunction=!1;let O=-1,B=!1;if((l.role==="ROAD_FORWARD"||l.role==="ROAD_ONCOMING")&&i.fromLaneId===-1&&i.laneChangeCooldown<=0&&i.speedMs>OE){if(l.leftNeighborId>=0&&h0(l,h,c,c0)){g=-1;const L=n.getLane(l.leftNeighborId);L!==void 0&&Ol(i,l,f,ni,L,!1,!0,a.laneDanceRate,t,e,n)&&(O=L.id,B=!0)}else if(!x&&!w){if(l.leftNeighborId>=0){const L=n.getLane(l.leftNeighborId);L!==void 0&&Ol(i,l,f,ni,L,!1,!1,a.laneDanceRate,t,e,n)&&(O=L.id,B=!0)}if(O<0&&l.rightNeighborId>=0){const L=n.getLane(l.rightNeighborId);L!==void 0&&Ol(i,l,f,ni,L,!0,!1,a.laneDanceRate,t,e,n)&&(O=L.id,B=!1)}}}let P=f;x&&E<P&&(P=E),w&&A<P&&(P=A),P=fn(P,-De.emergencyDecelMs2,De.maxAccelMs2);let D;if(v==="STOPPED_AT_RAILWAY"||v==="STOPPED_AT_RED"||v==="STOPPED_AT_STOP_SIGN")D=v;else if(w)D="YIELDING";else if(v==="APPROACHING_STOP"&&E<=f+.25)D="APPROACHING_STOP";else if(O>=0)D="LANE_CHANGE",o.requestLaneChangeToId=O,g=B?-1:1;else if(i.fromLaneId>=0)if(D="LANE_CHANGE",i.blinker!==0)g=i.blinker;else{const F=n.getLane(i.fromLaneId);F!==void 0&&(g=l.laneIndex<F.laneIndex?-1:1)}else l.role==="JUNCTION_TURN"&&l.turnKind!=="straight"&&i.speedMs>=Qs?(D="TURNING",g=l.turnKind==="left"?-1:1):ni.found&&ni.gap<UE?D="FOLLOWING":D="CRUISING";P<=kE&&!w&&v!=="STOPPED_AT_RED"&&v!=="STOPPED_AT_RAILWAY"&&v!=="STOPPED_AT_STOP_SIGN"&&(D="EMERGENCY_BRAKE"),o.nextState=D,o.targetAccelMs2=P,o.isBraking=P<HE||i.speedMs<Qs,o.blinker=g}const jE=.63,QE=1,Pd=.83,tT=.13,eT=.63,nT=.08,iT=.13,sT=.79,rT=4,oT=107,aT=19,lT=23,cT=37,hT=67,Id=11,uT=29,dT=kt.PLAYER_HALF_LENGTH*1.5,fT=13,Ld=.83;function si(i,t,e){return i<t?t:i>e?e:i}class pT{mood={turnChance:.29,leftTurnBias:.43,laneDanceRate:1,speedSpread:1,sideArmActivity:1};danceSlotPool;danceResult;ambushSlot={laneId:-1,s:0,speedFraction:Ld,forcedNextLaneId:-1,originConnectorId:-1};constructor(){const t=[],e=[];for(let n=0;n<rT;n++){const s={laneId:-1,s:0,speedFraction:Pd,forcedNextLaneId:-1,originConnectorId:-1};t.push(s),e.push(s)}e.length=0,this.danceSlotPool=t,this.danceResult=e}computeMood(t){let e,n,s,r,o;const a=t.phase==="RELIEF"||t.activeSetPiece==="HARVEST_PACK";if(a?(e=.17,n=.29,s=.71,r=.71,o=.65):t.phase==="CRUISE"?(e=.29,n=.43,s=1,r=1,o=1):t.phase==="BUILDUP"?(e=.37,n=.53,s=1.29,r=1.25,o=1.2):(e=.43,n=.61,s=1.43,r=1.4,o=1.35),!a){const l=si(t.intensity,0,1);e+=l*.07,s+=l*.11,r+=l*.07,o+=l*.11}return t.loopLevel>0&&(e+=Math.min(.23,t.loopLevel*.07),s+=Math.min(.43,t.loopLevel*.13),n+=Math.min(.19,t.loopLevel*.05)),t.activeSetPiece==="LANE_DANCE_PACK"?(s=Math.max(s,1.83),r=Math.max(r,1.65)):t.activeSetPiece==="LEFT_TURN_AMBUSH"&&(e=Math.max(e,.59),n=Math.max(n,.83)),t.district===1?(e+=.07,o+=.17):t.district===0&&(s+=.13),this.mood.turnChance=si(e,.11,.67),this.mood.leftTurnBias=si(n,.19,.89),this.mood.laneDanceRate=si(s,.65,1.93),this.mood.speedSpread=si(r,.65,1.75),this.mood.sideArmActivity=si(o,.55,1.65),this.mood}pickChoreographedNextLane(t,e,n){const s=t.nextLaneIds,r=s.length;if(r===0)return-1;let o=0,a=-1,l=0,c=0,h=0;for(let _=0;_<r;_++){const g=s[_];if(g===void 0)continue;const f=e.getLane(g);f!==void 0&&(o++,a=g,f.turnKind==="straight"?l++:f.turnKind==="left"?c++:h++)}if(o===0)return-1;if(o===1)return a;const d=c+h;let u;if(l>0&&d>0){const _=t.role==="SIDE_APPROACH"?si(n.turnChance+iT,0,sT):n.turnChance;u=Math.random()<_}else u=l===0;let p,m;return u?c>0&&h>0?Math.random()<n.leftTurnBias?(p="left",m=c):(p="right",m=h):c>0?(p="left",m=c):(p="right",m=h):(p="straight",m=l),this.pickNthByTurnKind(s,e,p,m,a)}rollAgentSpeedFraction(t,e=!1){if(e)return eT+Math.random()*nT;const n=tT*t.speedSpread,s=(Math.random()*2-1)*n;return si(Pd+s,jE,QE)}planLaneDancePack(t,e,n,s){this.danceResult.length=0;const r=s.length;if(r===0)return this.danceResult;const o=t+oT;if(r<2){const g=s[0];if(g===void 0)return this.danceResult;const f=o-lT,M=n(o,g,!1),S=n(f,g,!1);if(M===null||S===null)return this.danceResult;const x=this.projectClampedS(e,M,g,o),E=this.projectClampedS(e,S,g,f);return M.id===S.id&&x-E<Id?this.danceResult:(this.pushDanceSlot(M.id,x,.67),this.pushDanceSlot(S.id,E,.94),this.danceResult)}let a=1/0,l=-1/0;for(let g=0;g<r;g++){const f=s[g];f!==void 0&&(f<a&&(a=f),f>l&&(l=f))}if(!Number.isFinite(a)||!Number.isFinite(l))return this.danceResult;const c=o-aT,h=n(o,l,!1),d=n(c,l,!1);if(h===null||d===null)return this.danceResult;const u=this.projectClampedS(e,h,l,o),p=this.projectClampedS(e,d,l,c);if(h.id===d.id&&u-p<Id)return this.danceResult;this.pushDanceSlot(h.id,u,.66),this.pushDanceSlot(d.id,p,.98);const m=o+cT,_=n(m,a,!1);if(_!==null&&_.laneCount>=2&&_.id!==h.id){const g=this.projectClampedS(e,_,a,m);this.pushDanceSlot(_.id,g,.89);const f=o+hT,M=n(f,l,!1);if(M!==null&&M.laneCount>=2){const S=this.projectClampedS(e,M,l,f);(M.id!==h.id||S-u>=uT)&&this.pushDanceSlot(M.id,S,.71)}}return this.danceResult}planLeftTurnAmbush(t,e,n){let s=null,r=-1;for(let h=0;h<e.length;h++){const d=e[h];if(d===void 0||d.armDir!=="N"||d.stopControl!==null&&d.stopControl.connectorId!==t)continue;const u=d.nextLaneIds;for(let p=0;p<u.length;p++){const m=u[p];if(m===void 0)continue;const _=n.getLane(m);if(_!==void 0&&_.role==="JUNCTION_TURN"&&_.turnKind==="left"){(s===null||d.laneIndex<s.laneIndex)&&(s=d,r=_.id);break}}}if(s===null||r<0)return null;const o=s.stopControl!==null?s.stopControl.stopS:s.length,a=Math.min(kt.PLAYER_HALF_LENGTH,s.length*.25),l=Math.max(a,Math.min(o,s.length)-kt.PLAYER_HALF_LENGTH),c=si(o-fT,a,l);return this.ambushSlot.laneId=s.id,this.ambushSlot.s=c,this.ambushSlot.speedFraction=Ld,this.ambushSlot.forcedNextLaneId=r,this.ambushSlot.originConnectorId=t,this.ambushSlot}pickNthByTurnKind(t,e,n,s,r){const o=s<=1?0:Math.floor(Math.random()*s);let a=0;for(let l=0;l<t.length;l++){const c=t[l];if(c===void 0)continue;const h=e.getLane(c);if(!(h===void 0||h.turnKind!==n)){if(a===o)return c;a++}}return r}projectClampedS(t,e,n,s){const r=t.projectOntoLane(e,n,s),o=Math.min(dT,e.length*.25);return si(r,o,e.length-o)}pushDanceSlot(t,e,n){const s=this.danceResult.length,r=this.danceSlotPool[s];r!==void 0&&(r.laneId=t,r.s=e,r.speedFraction=n,r.forcedNextLaneId=-1,r.originConnectorId=-1,this.danceResult.push(r))}}const ji=[-3.4,0,3.4],fo=qt.CURB_X-.65,tr=25/3.6,Fc=2.4,mr={STOCK:34/3.6,UNLOCK_50:50/3.6,UNLOCK_70:70/3.6},mT=.07,gT=.03,u0=-120,d0=4,f0=11,Fa=.44,He={x:0,z:0,dx:0,dz:0,ddx:0,ddz:0},_T={broccoli:.12,drunk_duo:.23,courier:.08},ST={broccoli:.94,drunk_duo:.78,courier:1.15},MT={broccoli:1.08,drunk_duo:.76,courier:1.24},xT={broccoli:3.1,drunk_duo:3.8,courier:3.5},vT={STOCK:1,UNLOCK_50:.86,UNLOCK_70:.76},Dd={STOCK:1,UNLOCK_50:1.22,UNLOCK_70:1.4};function Nd(){return{x0:0,z0:0,x1:0,z1:0,x2:0,z2:0,x3:0,z3:0,length:1,t:0,active:!1,mergeIntoRoadAtEnd:!1}}function Od(i,t){const n=.75+xe(t,0,1)*.5,s=i==="drunk_duo"?0:gT*n,r=mT*n*(i==="drunk_duo"?.55:1),o=Math.random();return o<s?"UNLOCK_70":o<s+r?"UNLOCK_50":"STOCK"}function Fd(i,t,e){const n=Math.max(.5,e);if(t==="UNLOCK_70"){const r=(15.8+Math.random()*3.64)*(.92+.08*n);return xe(r,15.8,mr.UNLOCK_70)}if(t==="UNLOCK_50"){const r=(11.4+Math.random()*2.49)*(.92+.08*n);return xe(r,11.4,mr.UNLOCK_50)}let s;return i==="drunk_duo"?s=18+Math.random()*6:i==="courier"?s=26+Math.random()*8:s=22+Math.random()*6,xe(s/3.6*n,4.5,mr.STOCK)}function ET(i,t,e,n,s){const r=Math.max(2.6,n);if(s){const o=Math.max(1.7,r-1.5),a=Math.max(1.4,r-.85),l=r>5&&Math.random()<.5?o:1.7,c=Math.min(l,a);i.x0=t,i.z0=1.6+Math.random()*.9,i.x1=t+e*Math.min(Math.abs(c-t)*.68,r*.72),i.z1=-.5,i.x2=c,i.z2=-5.8,i.x3=c,i.z3=-11}else{const o=Math.random()<.5?1:-1,a=2.05+Math.random()*.65;i.x0=t,i.z0=o*a,i.x1=t+e*r*.45,i.z1=i.z0*.14,i.x2=-t-e*r*.45,i.z2=-i.z0*.14,i.x3=-t,i.z3=-i.z0}i.t=0,i.active=!0,i.mergeIntoRoadAtEnd=s,i.length=p0(i,f0)}function TT(i,t,e,n){i.x0=t*(e+1.15),i.z0=0,i.x1=t*(e+1.02),i.z1=-4.6,i.x2=n,i.z2=-8.6,i.x3=n,i.z3=-13,i.t=0,i.active=!0,i.mergeIntoRoadAtEnd=!0,i.length=p0(i,f0)}function AT(i,t,e,n,s,r){if(t.stateTimer=Math.max(0,t.stateTimer-n),i.weavePhase+=i.weaveFreq*n,t.bezier.active){yT(i,t,e,n,s,r);return}bT(i,t,e,n,s,r)}function yT(i,t,e,n,s,r){const o=t.bezier;t.bezierAnchorZ+=s*n;const a=i.mode==="crosswalk"?"CROSSWALK_BEZIER":"SIDEWALK_DROP_IN",l=i.mode==="crosswalk"&&i.baseCrossSpeedMs>0?i.baseCrossSpeedMs:i.baseForwardSpeedMs;Bd(o,xe(o.t,0,1),He);const c=Math.hypot(He.dx,He.dz),h=c>1e-4?He.dx/c:i.crossDir,d=c>1e-4?He.dz/c:0;let u=null,p=1/0,m=.25;const _=e.cars;for(let D=0;D<_.length;D++){const F=_[D];if(!F)continue;const L=F.worldVz;if(Math.abs(L)>=.6){const k=(i.z-F.z)/L,z=(F.rig.halfLength+.7)/Math.max(F.speedMs,2);if(k+z<-.05||k-z>1.55)continue;const $=Math.max(0,k-z),lt=Math.max(0,k+z),dt=i.x+h*l*$,W=i.x+h*l*lt,at=Math.min(dt,W),ut=Math.max(dt,W),it=F.x+F.worldVx*Math.max(0,k),vt=it-F.rig.halfWidth-.74,Bt=it+F.rig.halfWidth+.74;ut>=vt&&at<=Bt&&k<p&&(p=k,u=F,m=z)}else{const k=F.x-i.x,z=F.z-i.z,$=k*h+z*d;if($<-1||$>l*1.45+2)continue;const lt=Math.abs(k*-d+z*h),dt=Math.max(F.rig.halfWidth,F.rig.halfLength*.65)+.75;if(lt<dt){const W=Math.max(0,$/Math.max(l,1.5));W<p&&(p=W,u=F,m=.35)}}}let g=l;if(u!==null){if(u.id!==i.lastThreatCarId){i.lastThreatCarId=u.id;const D=i.z>u0&&i.z<d0,F=m0(i.rig.variant,t.powerTier);if(i.botchThreat=D&&Math.random()<F,i.botchThreat)i.crossAction="normal";else if(Math.abs(h)>.25){const L=h>=0?1:-1,z=(u.x+L*(u.rig.halfWidth+.68)-i.x)*L,lt=(u.x-L*(u.rig.halfWidth+.76)-i.x)*L,dt=Math.max(.05,p-m),at=Math.max(10.8,l*1.32)*Math.abs(h);z<=at*dt||lt<-.15?i.crossAction="dash":i.crossAction="yield"}else i.crossAction=p<.65?"yield":"dash"}if(i.botchThreat)t.aiState="BOTCH_PANIC",g=l;else if(i.crossAction==="dash")t.aiState=a,g=Math.max(11.2,l*1.35);else if(i.crossAction==="yield")if(t.aiState=a,Math.abs(h)>.25){const D=h>=0?1:-1,L=(u.x-D*(u.rig.halfWidth+.78)-i.x)*D;g=L<=.16?0:Math.min(l,L/Math.max(.25,Math.abs(h))*3.8)}else g=Math.min(l*.25,1.5);else t.aiState=a}else i.crossAction="normal",i.botchThreat=!1,t.aiState=a;let f=i.mode==="crosswalk"?i.crossSpeedMs:i.forwardSpeedMs;const M=g<f?16:9.5;f+=(g-f)*Math.min(1,n*M),i.mode==="crosswalk"?i.crossSpeedMs=f:i.forwardSpeedMs=f;const S=Math.max(1,o.length);o.t+=f*n/S;const x=xe(o.t,0,1);Bd(o,x,He);const E=He.dx*He.dx+He.dz*He.dz,v=Math.sqrt(E),y=v>1e-4?He.dx/v:h,w=v>1e-4?He.dz/v:d;if(o.t>1&&!o.mergeIntoRoadAtEnd){const D=(o.t-1)*S;i.x=He.x+y*D,i.z=t.bezierAnchorZ+He.z+w*D}else i.x=He.x,i.z=t.bezierAnchorZ+He.z;const A=y*f,T=w*f,R=Math.atan2(-y,-w),B=(o.t<=1&&E>1e-4?(He.dx*He.ddz-He.dz*He.ddx)/(E*v):0)*f*f,N=xe(-B*.055,-Fa,Fa),P=g0(t.powerTier,f,t.aiState);i.latVel+=(A-i.latVel)*Math.min(1,n*12),i.rotX+=(P-i.rotX)*Math.min(1,n*8),i.rotY=R,i.rotZ+=(N-i.rotZ)*Math.min(1,n*11),r.vx=A,r.vz=T,r.rotX=i.rotX,r.rotY=i.rotY,r.rotZ=i.rotZ,o.t>=1&&o.mergeIntoRoadAtEnd&&(o.active=!1,i.mode="road",i.baseX=i.x,i.maneuverTargetX=i.x,i.forwardSpeedMs=Math.max(f,i.baseForwardSpeedMs*.85),i.crossAction="normal",i.botchThreat=!1,i.lastThreatCarId=-1,t.aiState="ROAD_CRUISE",t.stateTimer=.55)}function bT(i,t,e,n,s,r){const o=Math.max(n,1e-4),a=i.x,l=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs,c=Math.max(2,e.curbX-.65),h=Math.max(2,Math.min(fo,e.activeMaxX,c)),d=i.rig.variant,u=t.powerTier,p=MT[d]*Dd[u],m=mr[u]*1.28,_=e.railwayActive&&e.railwayAheadDist>.15&&e.railwayAheadDist<19,g=!_&&e.redLightAheadDist<29&&e.redLightAheadDist>-3;let f=i.baseForwardSpeedMs;if(d==="drunk_duo"&&Math.sin(i.weavePhase*.31)>.72&&(f*=.85),g){const N=u!=="STOCK"||d==="courier"?1.18:1.15;f=Math.min(m,i.baseForwardSpeedMs*N)}if(_){const N=Math.max(0,e.railwayAheadDist-3.1);f=N<=.35?0:Math.min(f,N*2.4)}let M=null,S=1/0,x=!1;const E=e.cars;for(let N=0;N<E.length;N++){const P=E[N];if(!P)continue;const D=P.z-i.z,F=P.worldVz-l,L=P.rig.halfLength+1.5;let k=1/0,z=!1;if(Math.abs(D)<=L)k=0,z=!0;else if(Math.abs(F)>.35){const W=-D/F;W>0&&W<2.15&&(k=W)}if(k===1/0)continue;const $=z?P.x:P.x+P.worldVx*k,lt=Math.abs(i.x-$),dt=P.rig.halfWidth+(z?.88:1.08);lt<dt&&k<S&&(S=k,M=P,x=z)}let v=!1;if(M!==null){if(M.id!==i.lastThreatCarId){i.lastThreatCarId=M.id;const D=i.z>u0&&i.z<d0,F=m0(d,u);i.botchThreat=D&&Math.random()<F,i.dodgeClearance=LT(d,u),i.dodgeDir=wT(i,E,e.parkedCars,M,S,i.dodgeClearance,h)}const N=xe(i.reactionTtc*ST[d]*vT[u],.34,1.35),P=i.botchThreat?.22:N;if(x||S<=P){v=!0;const D=i.dodgeDir!==0?i.dodgeDir:i.x>=M.x?1:-1;if(i.botchThreat){t.aiState="BOTCH_PANIC";const F=S<.14?-D:D,L=d==="drunk_duo"?1.9:2.5;i.x+=F*L*n,i.baseX=i.x}else{t.aiState="DODGE_NPC";const F=M.x+M.worldVx*Math.min(S,.45),k=xe(F+D*(M.rig.halfWidth+i.dodgeClearance),-h,h)-i.x,z=(S<.34||x?14:10.2)*p;i.x+=xe(k,-z*n,z*n),i.baseX=i.x,i.maneuverTargetX=i.x;const $=Math.min(m,Math.max(f,i.baseForwardSpeedMs*1.18));i.forwardSpeedMs+=($-i.forwardSpeedMs)*Math.min(1,n*6),Fl(i,E,M.id,n,h)}i.x=xe(i.x,-h,h)}}if(!v){const N=RT(i,e.parkedCars);if(N!==null){v=!0,t.aiState="PARKED_CAR_PEEK";const P=N.x>=0?-1:1,D=d==="courier"?.78:.92,F=xe(N.x+P*(N.rig.halfWidth+D),-h,h),L=(d==="courier"?9.8:8.2)*p;i.x+=xe(F-i.x,-L*n,L*n),i.baseX=i.x,i.maneuverTargetX=F,Fl(i,E,-1,n,h),i.x=xe(i.x,-h,h);const k=Math.min(1,n*(_?12:4));i.forwardSpeedMs+=(f-i.forwardSpeedMs)*k}}if(v)_&&(i.forwardSpeedMs+=(f-i.forwardSpeedMs)*Math.min(1,n*16),f===0&&i.forwardSpeedMs<.08&&(i.forwardSpeedMs=0));else{if(i.maneuverTimer-=n,g)i.maneuverTargetX=CT(i,E,h),i.maneuverTimer<=0&&(i.maneuverTimer=.75);else if(i.maneuverTimer<=0){const D=d==="courier"?1.05:d==="drunk_duo"?1:1.35;i.maneuverTimer=D+Math.random()*1.75,i.maneuverTargetX=PT(i,u,h,e.isWideParking)}if(i.maneuverTargetX=xe(i.maneuverTargetX,-h,h),_?t.aiState="RAILWAY_WAIT":g?t.aiState="RED_LIGHT_RUN":!i.oncoming&&IT(i.maneuverTargetX)?t.aiState="LANE_SPLIT":t.aiState="ROAD_CRUISE",!(_&&i.forwardSpeedMs<.6)){let D=xT[d]*Dd[u];d==="drunk_duo"&&Math.sin(i.weavePhase*.29)>.65&&(D*=.45);const F=i.maneuverTargetX-i.baseX;i.baseX+=xe(F,-D*n,D*n);const L=t.aiState==="LANE_SPLIT"||t.aiState==="RED_LIGHT_RUN"||t.aiState==="RAILWAY_WAIT";let k=Math.sin(i.weavePhase)*i.weaveAmp*(L?.42:1);d==="drunk_duo"&&(k+=Math.sin(i.weavePhase*.43+1.1)*.46);const z=xe(i.baseX+k,-h,h),$=Math.min(1,n*(L?9.5:7.5));i.x+=(z-i.x)*$}i.botchThreat||Fl(i,E,-1,n,h),i.x=xe(i.x,-h,h);const P=_?16:g?5:3.2;i.forwardSpeedMs+=(f-i.forwardSpeedMs)*Math.min(1,n*P),_&&f===0&&i.forwardSpeedMs<.08&&(i.forwardSpeedMs=0)}const y=(i.x-a)/o,w=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs;i.z+=(w+s)*n,i.latVel+=(y-i.latVel)*Math.min(1,n*12);const A=i.oncoming?Math.PI:0,T=i.forwardSpeedMs<.25?A:Math.atan2(-i.latVel,-w),R=i.oncoming?1:-1,O=xe(R*i.latVel*.055,-Fa,Fa),B=g0(u,i.forwardSpeedMs,t.aiState);i.rotX+=(B-i.rotX)*Math.min(1,n*8),i.rotY=T,i.rotZ+=(O-i.rotZ)*Math.min(1,n*11),r.vx=y,r.vz=w,r.rotX=i.rotX,r.rotY=i.rotY,r.rotZ=i.rotZ}function Bd(i,t,e){const n=1-t,s=n*n,r=t*t,o=s*n,a=3*s*t,l=3*n*r,c=r*t;e.x=o*i.x0+a*i.x1+l*i.x2+c*i.x3,e.z=o*i.z0+a*i.z1+l*i.z2+c*i.z3;const h=3*s,d=6*n*t,u=3*r;e.dx=h*(i.x1-i.x0)+d*(i.x2-i.x1)+u*(i.x3-i.x2),e.dz=h*(i.z1-i.z0)+d*(i.z2-i.z1)+u*(i.z3-i.z2),e.ddx=6*n*(i.x2-2*i.x1+i.x0)+6*t*(i.x3-2*i.x2+i.x1),e.ddz=6*n*(i.z2-2*i.z1+i.z0)+6*t*(i.z3-2*i.z2+i.z1)}function p0(i,t){const e=Math.max(2,t-1);let n=i.x0,s=i.z0,r=0;for(let o=1;o<=e;o++){const a=o/e,l=1-a,c=l*l,h=a*a,d=c*l,u=3*c*a,p=3*l*h,m=h*a,_=d*i.x0+u*i.x1+p*i.x2+m*i.x3,g=d*i.z0+u*i.z1+p*i.z2+m*i.z3;r+=Math.hypot(_-n,g-s),n=_,s=g}return Math.max(1,r)}function RT(i,t){let e=null,n=1/0;for(let s=0;s<t.length;s++){const r=t[s];if(!r||Math.abs(r.z-i.z)>=17)continue;const a=i.oncoming?r.z-i.z:i.z-r.z;a<-(r.rig.halfLength+.8)||Math.abs(r.x-i.x)<r.rig.halfWidth+.85&&a<n&&(n=a,e=r)}return e}function wT(i,t,e,n,s,r,o){const a=n.x-(n.rig.halfWidth+r),l=n.x+(n.rig.halfWidth+r),c=Ud(i,t,e,a,n.id,s,o),h=Ud(i,t,e,l,n.id,s,o);return c>=h?-1:1}function Ud(i,t,e,n,s,r,o){if(Math.abs(n)>o)return-1e3;let a=-Math.abs(n-i.x)*2;i.oncoming&&n>-.55&&(a-=35);const l=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs,c=i.z+l*r;for(let h=0;h<t.length;h++){const d=t[h];if(!d||d.id===s)continue;const u=d.z+d.worldVz*r,p=Math.abs(d.z-i.z)<d.rig.halfLength+2.2,m=Math.abs(u-c)<d.rig.halfLength+2.8;if(p||m){const _=d.x+d.worldVx*r,g=Math.abs(n-_);g<d.rig.halfWidth+.52?a-=300:g<d.rig.halfWidth+.85&&(a-=8)}}for(let h=0;h<e.length;h++){const d=e[h];if(!d)continue;const u=Math.abs(d.z-i.z)<d.rig.halfLength+2.2,p=Math.abs(d.z-c)<d.rig.halfLength+2.6;(u||p)&&Math.abs(n-d.x)<d.rig.halfWidth+.65&&(a-=260)}return a}function Fl(i,t,e,n,s){for(let r=0;r<t.length;r++){const o=t[r];if(!(!o||o.id===e)&&Math.abs(o.z-i.z)<o.rig.halfLength+1.35){const a=o.rig.halfWidth+.56,l=i.x-o.x;if(Math.abs(l)<a){const c=l>=0?1:-1;i.x=xe(i.x+c*Math.min(11*n,a-Math.abs(l)),-s,s)}}}}function CT(i,t,e){let n=i.oncoming?Math.max(-e+.3,-.75):0,s=-1/0;for(let r=0;r<ji.length;r++){const o=ji[r];if(o===void 0||Math.abs(o)>e-.15||i.oncoming&&o>-.45)continue;let a=-Math.abs(o-i.x)*1.4;for(let l=0;l<t.length;l++){const c=t[l];if(!c)continue;const h=i.oncoming?c.z-i.z:i.z-c.z;if(h<-2||h>28)continue;const d=Math.abs(o-c.x);d<c.rig.halfWidth+.55?a-=120:d<c.rig.halfWidth+.95&&(a-=6)}a>s&&(s=a,n=o)}return xe(n,-e,e)}function PT(i,t,e,n){if(i.oncoming){const a=xe(i.homeLaneX,-e+.25,-.85),l=(Math.random()-.5)*.9;return xe(a+l,-e+.25,-.85)}const s=i.rig.variant,r=s==="courier"?.72:t!=="STOCK"?.56:s==="drunk_duo"?.16:.3,o=Math.random();if(o<r){const a=ji[Math.floor(Math.random()*ji.length)]??0,l=s==="courier"?.28:.65;return xe(a+(Math.random()-.5)*l,-e,e)}if(o<r+.36){const l=(Math.random()<.5?-1:1)*(2+Math.random()*2.2);return xe(i.x+l,-e+.3,e-.3)}return n&&s==="broccoli"&&Math.random()<.45?xe(e-.25-Math.random()*.85,.8,e):.8+Math.random()*Math.max(.6,e-1.1)}function IT(i){for(let t=0;t<ji.length;t++){const e=ji[t];if(e!==void 0&&Math.abs(i-e)<.55)return!0}return!1}function m0(i,t){const e=_T[i];return t==="UNLOCK_70"?e*.85:e}function LT(i,t){return t==="UNLOCK_70"?.44+Math.random()*.18:t==="UNLOCK_50"?.5+Math.random()*.22:i==="courier"?.52+Math.random()*.22:.6+Math.random()*.28}function g0(i,t,e){return i==="UNLOCK_70"?-.05-.06*xe(t/mr.UNLOCK_70,0,1):i==="UNLOCK_50"?-.03-.04*xe(t/mr.UNLOCK_50,0,1):0}function xe(i,t,e){return i<t?t:i>e?e:i}const DT=4.2,NT=.72,kd=25/3.6,OT=.2,Hd=.18,FT=.42,BT=21,Gd=.82;function ca(i,t,e,n,s,r,o,a,l,c,h,d,u,p){const m=i.x-t,_=i.z-e,g=o+a+.5;if(Math.abs(m)>g||Math.abs(_)>g)return!1;const f=m*n+_*s,M=m*s-_*n,S=Math.min(FT,r*.55,o*.35),x=r-S,E=o-S,v=S+a,y=Math.max(-x,Math.min(x,f)),w=Math.max(-E,Math.min(E,M)),A=f-y,T=M-w,R=Math.hypot(A,T);if(R>=v)return!1;let O,B,N;if(R>1e-4)O=A/R,B=T/R,N=Math.max(.18,v-R+.08);else{const lt=x-Math.abs(f),dt=E-Math.abs(M);lt<=dt?(O=f>=0?1:-1,B=0,N=lt+v+.08):(O=0,B=M>=0?1:-1,N=dt+v+.08)}const P=O*n+B*s,D=O*s-B*n,F=l-h,L=c-u,k=Math.max(0,F*P+L*D),z=Math.abs(-F*D+L*P),$=Math.hypot(k,z*OT,Math.abs(d)*.35);return p.worldNx=P,p.worldNz=D,p.pushDist=N,p.normalSpeed=k,p.tangentSpeed=z,p.effectiveImpact=$,!0}function Wd(i,t,e,n){if(i.fallen)return!1;const{worldNx:s,worldNz:r,pushDist:o,normalSpeed:a,effectiveImpact:l}=n;if(Math.abs(s)<NT||a>=Fc||l>=DT)return!1;const c=Math.max(2.4,Math.min(fo,e)),h=i.x+s*(o+.14);return Math.abs(h)>=c-.08&&s*i.x>0?!1:(i.x=Math.max(-c,Math.min(c,h)),i.z+=r*o,i.baseX=i.x,i.maneuverTargetX=Math.max(-c,Math.min(c,i.x+Math.sign(s)*(.9+a*.18))),i.maneuverTimer=Math.max(i.maneuverTimer,.75),i.latVel+=s*(5.2+a*.85),i.mode==="road"&&i.oncoming?(i.rotZ=Math.max(-.42,Math.min(.42,i.latVel*.06)),i.rotY=Math.PI+Math.max(-.34,Math.min(.34,i.latVel*.045))):(i.rotZ=Math.max(-.42,Math.min(.42,-i.latVel*.06)),i.mode==="road"&&(i.rotY=Math.max(-.34,Math.min(.34,-i.latVel*.045)))),i.hitCooldown=.18,i.lastHitById=t,!0)}function UT(i){if(!i.fallen){i.fallen=!0,i.y=Gd;for(let t=0;t<i.rig.root.children.length;t++){const e=i.rig.root.children[t];e&&(e.position.y=-Gd)}}}function Bl(i,t,e,n,s){UT(i);const{worldNx:r,worldNz:o,pushDist:a,normalSpeed:l,tangentSpeed:c}=s;i.x+=r*a,i.z+=o*a;const h=Math.max((1+.72)*l,4.2);i.vx+=r*h,i.vz+=o*h;const d=-o,u=r,p=(e-i.vx)*d+(n-i.vz)*u;i.vx+=d*p*.14,i.vz+=u*p*.14,i.vy=Math.max(i.vy,1.3+l*.28+c*.03);const m=3.8+l*.42+c*.1;i.angVz-=r*m,i.angVx+=o*m,i.angVy+=(Math.random()-.5)*(3.5+l*.38+c*.12),i.hitCooldown=.14,i.lastHitById=t}function kT(i,t,e,n,s,r,o){i.vy-=BT*t;const a=Math.exp(-.2*t);if(i.vx*=a,i.vz*=a,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=(i.vz+e)*t,i.rotX+=i.angVx*t,i.rotY+=i.angVy*t,i.rotZ+=i.angVz*t,Math.abs(i.x)>n){const h=Math.abs(i.vx),d=Math.hypot(i.vy,i.vz),u=Math.hypot(h,d*Hd);if(i.x=Math.sign(i.x)*n,u>=kd)return zd(i,u,s,r,o),!0;i.vx=-i.vx*.62,i.vy=Math.max(i.vy,1.6),i.angVz+=Math.sign(i.vx)*4.5,h>2.2&&i.z>-100&&i.z<12&&(o.bumpIntensity=Math.max(o.bumpIntensity,Math.min(.75,.22+h*.055)))}const l=Math.abs(Math.cos(i.rotX)*Math.cos(i.rotZ)-Math.sin(i.rotX)*Math.sin(i.rotY)*Math.sin(i.rotZ)),c=.24+.58*l;if(i.y<=c)if(i.y=c,i.vy<-.65){const h=-i.vy,d=Math.hypot(i.vx,i.vz),u=Math.hypot(h,d*Hd);if(u>=kd)return zd(i,u,s,r,o),!0;i.vy=h*.56,i.vx*=.8,i.vz*=.8,i.angVx*=.72,i.angVy*=.76,i.angVz*=.72,h>2&&i.z>-100&&i.z<12&&(o.bumpIntensity=Math.max(o.bumpIntensity,Math.min(.75,.2+h*.075)))}else{i.vy=0;const h=Math.exp(-2.8*t);i.vx*=h,i.vz*=h;const d=Math.exp(-5*t);if(i.angVx*=d,i.angVy*=d,i.angVz*=d,l>.14){const u=i.rotZ>=0?Math.PI*.5:-Math.PI*.5;i.rotZ+=(u-i.rotZ)*Math.min(1,t*6.5)}}return!1}function zd(i,t,e,n,s){i.z>-125&&i.z<12&&(s.npcHitKukuriniarz=!0);const r=Math.hypot(i.vx,i.vz),o=r>.4?i.vx/r:0,a=r>.4?i.vz/r:-1,l=Math.max(.28,i.y),c=Math.max(t,11);e.spawnSpray(i.x,l,i.z,c,o,a,60),n.spawnDebris(i.x,i.z,c,o,a,i.rig.debrisSpecs,i.vz*.65)}function ha(i,t,e,n,s,r,o,a,l,c,h,d,u,p){const m=a-c,_=l-h,g=Math.hypot(m,_),f=g>.5?m/g:0,M=g>.5?_/g:-1,S=i.x-t,x=i.z-e,E=S*n+x*s,v=S*s-x*n,y=Math.abs(E)/Math.max(r,.5),w=Math.abs(v)/Math.max(o,.5),A=Math.atan2(y,w)/(Math.PI*.5),T=E>=0?1:-1,R=n*T,O=s*T,B=A*.9,N=1-B;let P=f*N+R*B,D=M*N+O*B;const F=Math.hypot(P,D);F>1e-4?(P/=F,D/=F):(P=R,D=O);const L=Math.max(g,10),k=Math.max(Math.abs(m)+7.5+g*.22,10),z=L*(1-A)+k*A,$=l*(1-A*.85),lt=i.fallen?Math.max(.28,i.y):.9;u.spawnSpray(i.x,lt,i.z,z,P,D,d),p.spawnDebris(i.x,i.z,z,P,D,i.rig.debrisSpecs,$)}const ua=36,Vd=2.3,HT=3.7;class GT{root=new de;shared;blood;debris;laneGraph=new uE;choreographer=new pT;agents=[];activeMood=s0;trackedConnectors=new Map;parkedCars=[];kukuriniarze=[];kukPool={broccoli:[],drunk_duo:[],courier:[]};kukPoolThemeIndex;nextCarId=1;carSpawnTimer=1.6;kukSpawnTimer=.7;blinkerClock=0;brainOut=WE();kukBrainOut={vx:0,vz:0,rotX:0,rotY:0,rotZ:0};kukWorldCtx;spawnPose={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0};playerSnapshot={x:0,d:0,yaw:0,cosYaw:1,sinYaw:0,vx:0,vd:0,speedMs:0,halfWidth:kt.PLAYER_HALF_WIDTH,halfLength:kt.PLAYER_HALF_LENGTH};tmpQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:qt.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Yt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Yt.WIDE_2X2.forwardLaneXs};tmpLookQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:qt.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Yt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Yt.WIDE_2X2.forwardLaneXs};tmpMidQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:qt.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Yt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Yt.WIDE_2X2.forwardLaneXs};result={pointsEarned:0,playerHitKukuriniarz:!1,npcHitKukuriniarz:!1,playerBumpedKukuriniarz:!1,bumpIntensity:0,playerCrashedCar:!1,crashReason:null};contact={worldNx:0,worldNz:-1,pushDist:0,normalSpeed:0,tangentSpeed:0,effectiveImpact:0};constructor(t,e,n){this.shared=t,this.blood=e,this.debris=n,this.kukWorldCtx={cars:this.agents,parkedCars:this.parkedCars,activeMaxX:fo,curbX:qt.CURB_X,isWideParking:!1,redLightAheadDist:1/0,railwayAheadDist:1/0,railwayActive:!1},this.kukPoolThemeIndex=Ra(),this.prewarmKukuriniarzPool()}onThemeChanged(){const t=Ra();t!==this.kukPoolThemeIndex&&(this.kukPoolThemeIndex=t,this.disposeIdlePool(),this.prewarmKukuriniarzPool())}prewarmKukuriniarzPool(){const t=[["broccoli",6],["drunk_duo",3],["courier",4]];for(let e=0;e<t.length;e++){const n=t[e];if(!n)continue;const[s,r]=n,o=this.kukPool[s];for(;o.length<r;)o.push(uo(s,this.shared))}}disposeIdlePool(){const t=["broccoli","drunk_duo","courier"];for(let e=0;e<t.length;e++){const n=this.kukPool[t[e]];for(let s=0;s<n.length;s++)n[s]?.dispose();n.length=0}}acquireKukuriniarz(t){const e=this.kukPool[t];if(e.length>0){const n=Math.floor(Math.random()*e.length),s=e[n],r=e.pop();return n<e.length&&(e[n]=r),s}return uo(t,this.shared)}releaseKukuriniarz(t,e){if(t.root.parent===this.root&&this.root.remove(t.root),e!==this.kukPoolThemeIndex){t.dispose();return}t.root.position.set(0,0,0),t.root.rotation.set(0,0,0);for(let r=0;r<t.root.children.length;r++){const o=t.root.children[r];o&&(o.position.y=0)}const n=this.kukPool[t.variant],s=t.variant==="broccoli"?6:t.variant==="courier"?4:3;n.length<s?n.push(t):t.dispose()}reset(t,e=0){for(let n=0;n<this.agents.length;n++){const s=this.agents[n];s&&s.rig.root.parent===this.root&&this.root.remove(s.rig.root)}this.agents.length=0,this.trackedConnectors.clear(),this.laneGraph.reset();for(let n=0;n<this.parkedCars.length;n++){const s=this.parkedCars[n];s&&s.rig.root.parent===this.root&&this.root.remove(s.rig.root)}this.parkedCars.length=0;for(let n=0;n<this.kukuriniarze.length;n++){const s=this.kukuriniarze[n];s&&this.releaseKukuriniarz(s.rig,s.themeIndex)}if(this.kukuriniarze.length=0,this.carSpawnTimer=2,this.kukSpawnTimer=1.8,this.blinkerClock=0,t)for(let n=0;n<t.length;n++){const s=t[n];s&&(this.laneGraph.addPiece(s),this.registerConnectorForTraffic(s,e),this.spawnParkedCarsForPiece(s,e))}}spawnOpeningKukuriniarz(){this.spawnRoadKukuriniarz(-56,qt.START_LANE_X-.5,"broccoli",!1,1,qt.CURB_X-.65)}spawnCrosswalkRiders(t,e,n){const s=n.getDifficulty();if(this.activeMood=this.choreographer.computeMood(s),this.kukuriniarze.length>=s.maxKukuriniarze+1)return;const r=n.queryRoadAt(t,e,this.tmpQuery),o=Math.max(Math.abs(r.leftCurbX),Math.abs(r.rightCurbX)),a=s.activeSetPiece==="CROSSWALK_GAUNTLET",l=a?2:Math.random()<.72-s.intensity*.18?1:2,c=Math.random()<.5?1:-1;for(let h=0;h<l;h++){const d=a&&h===1?c===1?-1:1:Math.random()<.5?1:-1,u=-d*(o+1.2+h*3.4),p=n.director.pickKukuriniarzVariant(),m=Od(p,s.intensity),_=this.acquireKukuriniarz(p),g=Nd(),f=p!=="drunk_duo"&&Math.random()<.31;ET(g,u,d,o,f),_.root.rotation.y=d===1?-Math.PI*.5:Math.PI*.5;const M=(h-.5)*1.1,S=t+M;_.root.position.set(u,0,S),this.root.add(_.root);const x=Fd(p,m,s.kukSpeedScale),E=Math.min(x,(5.2+Math.random()*2.4)*s.kukSpeedScale);this.kukuriniarze.push({rig:_,themeIndex:this.kukPoolThemeIndex,x:u,y:0,z:S,mode:"crosswalk",oncoming:!1,homeLaneX:u,fallen:!1,vx:d*E,vy:0,vz:0,rotX:0,rotY:_.root.rotation.y,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:x,baseForwardSpeedMs:x,crossDir:d,crossSpeedMs:E,baseCrossSpeedMs:E,weavePhase:Math.random()*Math.PI*2,weaveFreq:3,weaveAmp:.15,baseX:u,maneuverTargetX:u,maneuverTimer:0,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.72,reactionTtc:.85,crossAction:"normal",brainState:{aiState:"CROSSWALK_BEZIER",powerTier:m,bezier:g,bezierAnchorZ:S,stateTimer:0}})}}update(t,e,n,s,r,o,a,l,c,h,d,u,p){this.result.pointsEarned=0,this.result.playerHitKukuriniarz=!1,this.result.npcHitKukuriniarz=!1,this.result.playerBumpedKukuriniarz=!1,this.result.bumpIntensity=0,this.result.playerCrashedCar=!1,this.result.crashReason=null;const m=r.getDifficulty();this.activeMood=this.choreographer.computeMood(m);for(let g=0;g<s.length;g++){const f=s[g];f!==void 0&&(this.laneGraph.removePiece(f),this.trackedConnectors.delete(f),this.removeParkedCarsForPiece(f))}for(let g=0;g<n.length;g++){const f=n[g];f&&(this.laneGraph.addPiece(f),this.registerConnectorForTraffic(f,e),this.spawnParkedCarsForPiece(f,e))}if(p){this.updateConnectorSideSpawns(e,o,d,u);const g=r.director.consumeRoadScenario(e,this.kukuriniarze.length);if(g.kind!=="NONE"&&this.executeDirectorScenario(g.kind,g.targetRouteDist,e,r,m.kukSpeedScale,m.maxMovingCars),this.carSpawnTimer-=t*(.55+d/30)*m.carSpawnRate,this.carSpawnTimer<=0&&this.agents.length<m.maxMovingCars&&(Math.random()<m.formationChance&&this.agents.length<=m.maxMovingCars-2?(this.spawnNpcFormation(e,r,m.maxMovingCars),this.carSpawnTimer=2+Math.random()*1.5):(this.spawnNpcCar(e,r,m.oncomingCarBias),this.carSpawnTimer=1.45+Math.random()*1.5)),this.kukSpawnTimer-=t*(.45+d/34)*(.9+m.intensity*.35)*m.kukSpawnRate,this.kukSpawnTimer<=0&&this.kukuriniarze.length<m.maxKukuriniarze){const f=Math.random()<m.oncomingKukChance,M=f?-178-Math.random()*26:-140-Math.random()*35;let S=!1;for(let x=0;x<this.kukuriniarze.length;x++){const E=this.kukuriniarze[x];if(E&&Math.abs(E.z-M)<26){S=!0;break}}if(S)this.kukSpawnTimer=.6;else{const x=r.queryRoadAt(M,e,this.tmpQuery),E=x.profile==="WIDE_PARKING"?3.35:Math.max(2.6,Math.min(Math.abs(x.leftCurbX),Math.abs(x.rightCurbX))-.65);this.spawnRoadKukuriniarz(M,void 0,r.director.pickKukuriniarzVariant(),f,m.kukSpeedScale,E),this.kukSpawnTimer=2.2-m.intensity*.55+Math.random()*1.9}}}for(let g=0;g<this.parkedCars.length;g++){const f=this.parkedCars[g];f&&(f.z=e-f.pieceStartDist+f.localZ,f.rig.root.position.set(f.x,0,f.z),Math.abs(f.z)<6.5&&vu(o,0,l,c,kt.PLAYER_HALF_WIDTH-.1,kt.PLAYER_HALF_LENGTH-.14,f.x,f.z,f.cosYaw,f.sinYaw,f.rig.halfWidth-.04,f.rig.halfLength-.04)&&(this.result.playerCrashedCar=!0,this.result.crashReason="CAR"))}this.playerSnapshot.x=o,this.playerSnapshot.d=e,this.playerSnapshot.yaw=a,this.playerSnapshot.cosYaw=l,this.playerSnapshot.sinYaw=c,this.playerSnapshot.vx=h,this.playerSnapshot.vd=d,this.playerSnapshot.speedMs=Math.hypot(h,d);const _=this.playerSnapshot;this.blinkerClock+=t;for(let g=this.agents.length-1;g>=0;g--){const f=this.agents[g];if(!f)continue;const M=this.laneGraph.getLane(f.laneId);if(M&&f.nextLaneId===-1&&M.nextLaneIds.length>0&&(f.nextLaneId=this.choreographer.pickChoreographedNextLane(M,this.laneGraph,this.activeMood)),f.interceptConnectorId!==-1){const E=this.trackedConnectors.get(f.interceptConnectorId);if(!E||!M||M.role!=="SIDE_APPROACH")f.interceptConnectorId=-1,f.desiredSpeedMs=Math.max(f.desiredSpeedMs,kt.NPC_MAX_SPEED_MS*.87);else{const v=E.spec,y=e-v.startDist+v.centerLocalZ,w=Math.sin(f.yaw),A=(o-f.x)*w;if(y>=-4||d<4.5||A<=1.5)f.interceptConnectorId=-1,f.desiredSpeedMs=Math.min(M.speedLimitMs,kt.NPC_MAX_SPEED_MS*.93);else{const T=Math.abs(y)/d;if(T>4.7)f.interceptConnectorId=-1,f.desiredSpeedMs=Math.min(M.speedLimitMs,kt.NPC_MAX_SPEED_MS*.89);else{const R=A/Math.max(T,.35),O=23/3.6;f.desiredSpeedMs=Math.min(M.speedLimitMs,Math.max(O,Math.min(kt.NPC_MAX_SPEED_MS,R)))}}}}if($E(f,this.agents,_,this.laneGraph,u,t,this.brainOut,this.activeMood),f.state=this.brainOut.nextState,f.isBraking=this.brainOut.isBraking,f.blinker=this.brainOut.blinker,f.committedToJunction=this.brainOut.committedToJunction,f.rig.setBraking(f.isBraking),f.blinker!==0){const E=(Math.floor((this.blinkerClock+f.id*.17)*2.9)&1)===0;f.rig.setBlinker(f.blinker,E)}else f.rig.setBlinker(0,!1);if(this.brainOut.requestLaneChangeToId>=0){const E=this.laneGraph.getLane(this.brainOut.requestLaneChangeToId);E&&(f.fromLaneId=f.laneId,f.laneId=E.id,f.s=this.laneGraph.projectOntoLane(E,f.x,f.d),f.nextLaneId=-1,f.laneChangeT=0,f.laneChangeDuration=Vd,f.laneChangeCooldown=HT)}yE(f,this.laneGraph,t,this.brainOut.targetAccelMs2,e);const S=Math.abs(f.x)>58,x=M===void 0&&(f.z>12||f.z<-210||Math.abs(f.x)>22);if(f.z>28||f.z<-245||S||x){f.rig.root.parent===this.root&&this.root.remove(f.rig.root),this.agents.splice(g,1);continue}if(Math.abs(f.z)<6.5&&vu(o,0,l,c,kt.PLAYER_HALF_WIDTH-.1,kt.PLAYER_HALF_LENGTH-.14,f.x,f.z,f.cosYaw,f.sinYaw,f.rig.halfWidth-.04,f.rig.halfLength-.04)){this.result.playerCrashedCar=!0;const E=f.originConnectorId!==-1?this.trackedConnectors.get(f.originConnectorId):void 0,v=E!==void 0&&(E.spec.playerSubordinateSign!==null||E.spec.yieldToWest||E.spec.yieldToEast);this.result.crashReason=v?"CROSS_TRAFFIC":"CAR"}}for(let g=this.kukuriniarze.length-1;g>=0;g--){const f=this.kukuriniarze[g];if(!f)continue;f.hitCooldown>0&&(f.hitCooldown=Math.max(0,f.hitCooldown-t));let M=0,S=0,x=0;const E=r.queryRoadAt(f.z,e,this.tmpQuery),v=E.profile==="WIDE_PARKING"?3.45:Math.max(2.6,Math.min(Math.abs(E.leftCurbX),Math.abs(E.rightCurbX))-.55);if(f.fallen){const B=Math.max(3.5,Math.min(Math.abs(E.leftCurbX),Math.abs(E.rightCurbX))-.42);if(kT(f,t,d,B,this.blood,this.debris,this.result)){this.removeKukuriniarz(g);continue}M=f.vx,S=f.vy,x=f.vz,f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ)}else this.kukWorldCtx.activeMaxX=v,this.kukWorldCtx.curbX=Math.max(Math.abs(E.leftCurbX),Math.abs(E.rightCurbX)),this.kukWorldCtx.isWideParking=E.profile==="WIDE_PARKING",this.populateKukConnectorHazards(f.z,f.oncoming,e,u),AT(f,f.brainState,this.kukWorldCtx,t,d,this.kukBrainOut),M=this.kukBrainOut.vx,S=0,x=this.kukBrainOut.vz,f.vx=M,f.vy=0,f.vz=x,f.rotX=this.kukBrainOut.rotX,f.rotY=this.kukBrainOut.rotY,f.rotZ=this.kukBrainOut.rotZ,f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ);if(f.z>16||f.z<-230||Math.abs(f.x)>qt.SIDEWALK_OUTER_X+6){this.removeKukuriniarz(g);continue}if(f.fallen&&f.y>1.65)continue;const y=f.hitCooldown>0&&f.lastHitById===0,w=f.fallen?.46:.34;if(!y&&ca(f,o,0,l,c,kt.PLAYER_HALF_WIDTH,kt.PLAYER_HALF_LENGTH,w,h,-d,M,S,x,this.contact))if(this.contact.effectiveImpact>=tr){this.result.pointsEarned+=f.rig.scoreValue,this.result.playerHitKukuriniarz=!0,ha(f,o,0,l,c,kt.PLAYER_HALF_WIDTH,kt.PLAYER_HALF_LENGTH,h,-d,M,x,f.rig.variant==="drunk_duo"?145:95,this.blood,this.debris),this.removeKukuriniarz(g);continue}else Wd(f,0,v,this.contact)?(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.4,.18+this.contact.normalSpeed/Fc*.2)),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ)):(Bl(f,0,h,-d,this.contact),this.result.playerBumpedKukuriniarz=!0,this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(1,.28+this.contact.effectiveImpact/tr*.7)),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ));let A=!1;for(let B=0;B<this.agents.length;B++){const N=this.agents[B];if(N&&!(f.hitCooldown>0&&f.lastHitById===N.id)&&ca(f,N.x,N.z,N.cosYaw,N.sinYaw,N.rig.halfWidth,N.rig.halfLength,w,N.worldVx,N.worldVz,f.vx,f.vy,f.vz,this.contact)){this.contact.effectiveImpact>=tr?(A=!0,f.z>-125&&f.z<12&&(this.result.npcHitKukuriniarz=!0),ha(f,N.x,N.z,N.cosYaw,N.sinYaw,N.rig.halfWidth,N.rig.halfLength,N.worldVx,N.worldVz,f.vx,f.vz,60,this.blood,this.debris)):Wd(f,N.id,v,this.contact)?(f.z>-100&&f.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.35,.15+this.contact.normalSpeed/Fc*.18))),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ)):(Bl(f,N.id,N.worldVx,N.worldVz,this.contact),f.z>-100&&f.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.85,.22+this.contact.effectiveImpact/tr*.55))),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ));break}}if(A){this.removeKukuriniarz(g);continue}let T=!1;for(let B=0;B<this.parkedCars.length;B++){const N=this.parkedCars[B];if(N&&!(Math.abs(N.z-f.z)>4.2)&&!(f.hitCooldown>0&&f.lastHitById===N.id)&&ca(f,N.x,N.z,N.cosYaw,N.sinYaw,N.rig.halfWidth,N.rig.halfLength,w,0,0,f.vx,f.vy,f.vz,this.contact)){this.contact.effectiveImpact>=tr?(T=!0,f.z>-125&&f.z<12&&(this.result.npcHitKukuriniarz=!0),ha(f,N.x,N.z,N.cosYaw,N.sinYaw,N.rig.halfWidth,N.rig.halfLength,0,0,f.vx,f.vz,60,this.blood,this.debris)):(Bl(f,N.id,0,0,this.contact),f.z>-100&&f.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.75,.2+this.contact.effectiveImpact/tr*.5))),f.rig.root.position.set(f.x,f.y,f.z),f.rig.root.rotation.set(f.rotX,f.rotY,f.rotZ));break}}if(T){this.removeKukuriniarz(g);continue}const R=u.getActiveTrains();let O=!1;for(let B=0;B<R.length;B++){const N=R[B];if(N&&!(Math.abs(f.z-N.z)>N.halfWidth+2.2)&&ca(f,N.x,N.z,0,N.dir,N.halfWidth,N.halfLength,w,N.vx,0,f.vx,f.vy,f.vz,this.contact)){O=!0,f.z>-125&&f.z<12&&(this.result.npcHitKukuriniarz=!0),ha(f,N.x,N.z,0,N.dir,N.halfWidth,N.halfLength,N.vx,0,f.vx,f.vz,f.rig.variant==="drunk_duo"?130:95,this.blood,this.debris);break}}O&&this.removeKukuriniarz(g)}return this.result}removeKukuriniarz(t){const e=this.kukuriniarze[t];e&&this.releaseKukuriniarz(e.rig,e.themeIndex),this.kukuriniarze.splice(t,1)}spawnParkedCarsForPiece(t,e){if(!(t.kind!=="road"||t.parkedCars.length===0))for(let n=0;n<t.parkedCars.length;n++){const s=t.parkedCars[n];if(!s)continue;const r=ao(s.variant,s.colorSlot,this.shared,!0),o=e-t.startDist+s.localZ;r.root.rotation.y=s.yaw,r.root.position.set(s.x,0,o),this.root.add(r.root),this.parkedCars.push({id:this.nextCarId++,pieceId:t.id,pieceStartDist:t.startDist,localZ:s.localZ,rig:r,x:s.x,z:o,cosYaw:Math.cos(s.yaw),sinYaw:-Math.sin(s.yaw)})}}removeParkedCarsForPiece(t){for(let e=this.parkedCars.length-1;e>=0;e--){const n=this.parkedCars[e];n&&n.pieceId===t&&(n.rig.root.parent===this.root&&this.root.remove(n.rig.root),this.parkedCars.splice(e,1))}}registerConnectorForTraffic(t,e){if(t.kind==="connector"&&t.connectorKind!=="SEAMLESS_PARKING"&&(this.trackedConnectors.set(t.id,{spec:t,crossSpawned:t.arms.W===null&&t.arms.E===null}),!(t.arms.W===null&&t.arms.E===null)&&(t.control==="PRIORITY_PAIR"||t.control==="EQUAL_RIGHT_HAND"||t.control==="SIGNALIZED"&&t.signalFlashingAmber))){const n=Math.min(.85,.52*this.activeMood.sideArmActivity);t.arms.W!==null&&!t.yieldToWest&&Math.random()<n&&this.trySpawnSideArmAgent(t.id,"W",.58,e,.78),t.arms.E!==null&&!t.yieldToEast&&Math.random()<n&&this.trySpawnSideArmAgent(t.id,"E",.58,e,.78)}}updateConnectorSideSpawns(t,e,n,s){for(const r of this.trackedConnectors.values()){if(r.crossSpawned)continue;const o=r.spec,a=t-o.startDist+o.centerLocalZ;if(o.control==="SIGNALIZED"&&!o.signalFlashingAmber){const l=s.getConnectorRuntime(o.id);if(l&&(l.wePhase==="green"||l.wePhase==="red_yellow")&&a>-84&&a<-18){r.crossSpawned=!0;const c=o.arms.W!==null,h=o.arms.E!==null,d=Math.max(1,o.crossTrafficCount);for(let u=0;u<d;u++){const p=c&&h?u%2===0?"W":"E":c?"W":"E",m=Math.max(.15,.62-u*.24);this.trySpawnSideArmAgent(o.id,p,m,t,.78+Math.random()*.18)}}}else if((o.yieldToWest||o.yieldToEast)&&a>-95&&a<-22){r.crossSpawned=!0;const l=o.yieldToWest&&o.yieldToEast?Math.random()<.5?"W":"E":o.yieldToWest?"W":"E",c=Math.max(1,o.crossTrafficCount),h=Math.max(n,13.5),d=Math.abs(a)/h;for(let u=0;u<c;u++){let p=l;u>0&&o.yieldToWest&&o.yieldToEast&&Math.random()<.45&&(p=l==="W"?"E":"W");const m=u===0,_=m?.89:.79+Math.random()*.18,g=kt.NPC_MAX_SPEED_MS*_,M=this.laneGraph.getEntryLanesForConnector(o.id,p)[0];if(!M)continue;let S=-1;if(m)for(let A=0;A<M.nextLaneIds.length;A++){const T=M.nextLaneIds[A];if(T===void 0)continue;const R=this.laneGraph.getLane(T);if(R&&R.turnKind==="straight"){S=R.id;break}}const x=p==="W"?1:-1,E=m?0:13+u*11,y=(e-x*(g*d+E)-M.bezier.x0)*x,w=Math.max(2,Math.min(M.length-3.5,y));this.spawnAgentOnLane(M.id,w,t,_,o.id,S,m?o.id:-1)}}}}trySpawnSideArmAgent(t,e,n,s,r){const o=this.laneGraph.getEntryLanesForConnector(t,e);if(o.length===0)return!1;const a=o[Math.floor(Math.random()*o.length)];if(!a)return!1;const l=Math.max(2,Math.min(a.length-3,a.length*n));return this.spawnAgentOnLane(a.id,l,s,r,t)}spawnAgentOnLane(t,e,n,s,r,o=-1,a=-1){const l=this.laneGraph.getLane(t);if(!l)return!1;this.laneGraph.sampleLane(l,e,this.spawnPose);const c=this.spawnPose.x,h=this.spawnPose.d,d=n-h,u=this.spawnPose.yaw;for(let x=0;x<this.agents.length;x++){const E=this.agents[x];if(!E)continue;const v=E.x-c,y=E.d-h;if(v*v+y*y<121)return!1}const p=Math.floor(Math.random()*3),m=Math.floor(Math.random()*6),_=ao(p,m,this.shared);_.root.rotation.y=-u,_.root.position.set(c,0,d),this.root.add(_.root);const g=Math.min(1,Math.max(.63,s)),f=Math.min(l.speedLimitMs,kt.NPC_MAX_SPEED_MS*g),M=r!==-1&&a===-1?f*.72:f,S=o>=0?o:this.choreographer.pickChoreographedNextLane(l,this.laneGraph,this.activeMood);return this.agents.push({id:this.nextCarId++,rig:_,state:"CRUISING",laneId:l.id,s:e,nextLaneId:S,fromLaneId:-1,laneChangeT:1,laneChangeDuration:Vd,x:c,d:h,z:d,yaw:u,cosYaw:Math.cos(u),sinYaw:Math.sin(u),desiredSpeedMs:f,speedMs:M,accelMs2:0,steerAngle:0,headingRate:0,worldVx:M*Math.sin(u),worldVz:-M*Math.cos(u),bodyRoll:0,bodyPitch:0,wheelSpin:0,stopSignTimer:0,yieldWaitTimer:0,laneChangeCooldown:1.1+Math.random()*2.3,isBraking:!1,blinker:0,committedToJunction:!1,originConnectorId:r,interceptConnectorId:a}),!0}trySpawnSingleCarAt(t,e,n,s,r){const o=s-n,a=this.laneGraph.findRoadLaneAt(o,t,e);if(!a)return!1;const l=this.laneGraph.projectOntoLane(a,t,o),c=r??this.choreographer.rollAgentSpeedFraction(this.activeMood);return this.spawnAgentOnLane(a.id,l,s,c,-1)}executeDirectorScenario(t,e,n,s,r,o){if(t==="LANE_DANCE_PACK"){const d=s.queryRoadAt(-115,n,this.tmpQuery),u=this.choreographer.planLaneDancePack(n,this.laneGraph,(p,m,_)=>this.laneGraph.findRoadLaneAt(p,m,_),d.forwardLaneXs);for(let p=0;p<u.length&&this.agents.length<o;p++){const m=u[p];m&&this.spawnAgentOnLane(m.laneId,m.s,n,m.speedFraction,m.originConnectorId,m.forcedNextLaneId)}this.carSpawnTimer=Math.max(this.carSpawnTimer,2.6);return}if(t==="LEFT_TURN_AMBUSH"){let d=-1,u=-1/0;for(const p of this.trackedConnectors.values()){const m=p.spec,_=n-m.startDist+m.centerLocalZ;_<-45&&_>-185&&_>u&&(u=_,d=m.id)}if(d!==-1&&this.agents.length<o){const p=this.laneGraph.getEntryLanesForConnector(d,"N"),m=this.choreographer.planLeftTurnAmbush(d,p,this.laneGraph);m!==null&&(this.spawnAgentOnLane(m.laneId,m.s,n,m.speedFraction,m.originConnectorId,m.forcedNextLaneId),this.carSpawnTimer=Math.max(this.carSpawnTimer,2.1))}return}if(t==="BAIT_BEFORE_RAILWAY"){const d=Math.max(-185,Math.min(-95,n-e)),u=s.queryRoadAt(d,n,this.tmpQuery),p=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.7),m=Math.random()<.62?"drunk_duo":"courier",_=u.forwardLaneXs[0]??1.7;this.spawnRoadKukuriniarz(d,_,m,!1,r*.92,p);return}if(t==="HARVEST_PACK"){const d=[-122,-148,-174];for(let u=0;u<d.length;u++){const p=d[u],m=s.queryRoadAt(p,n,this.tmpQuery),_=m.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(m.leftCurbX),Math.abs(m.rightCurbX))-.75),g=u===1?m.forwardLaneXs[m.forwardLaneXs.length-1]??1.7:m.forwardLaneXs[0]??1.7,f=u===0?-.4:u===1?.55:-.25,M=u===2?"drunk_duo":s.director.pickKukuriniarzVariant();this.spawnRoadKukuriniarz(p,Math.max(-_+.3,Math.min(_-.3,g+f)),M,!1,r*.95,_)}this.kukSpawnTimer=Math.max(this.kukSpawnTimer,2.8);return}if(t==="ROLLING_CHICANE"){const u=s.queryRoadAt(-172,n,this.tmpQuery),p=u.forwardLaneXs,m=u.oncomingLaneXs,_=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.75),g=p[p.length-1]??1.7,f=p.length>1?p[0]??1.7:m[m.length-1]??-1.7,M=p.length<=1;this.agents.length<o&&this.trySpawnSingleCarAt(g,!1,-172,n,.8),this.agents.length<o&&this.trySpawnSingleCarAt(f,M,-200,n,.82);const S=(g+f)*.5,x=Math.random()<.55?"courier":"drunk_duo";this.spawnRoadKukuriniarz(-186,S,x,!1,r,_),this.carSpawnTimer=Math.max(this.carSpawnTimer,2.4);return}if(t==="NARROW_SQUEEZE"){const u=s.queryRoadAt(-168,n,this.tmpQuery),p=u.oncomingLaneXs[u.oncomingLaneXs.length-1]??-1.7,m=u.forwardLaneXs[0]??1.7,_=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.65);this.agents.length<o&&this.trySpawnSingleCarAt(p,!0,-186,n,.84),this.spawnRoadKukuriniarz(-168,m,s.director.pickKukuriniarzVariant(),!1,r,_),this.carSpawnTimer=Math.max(this.carSpawnTimer,2);return}const a=-126,l=s.queryRoadAt(a,n,this.tmpQuery),c=l.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(l.leftCurbX),Math.abs(l.rightCurbX))-.7),h=l.forwardLaneXs[Math.floor(Math.random()*l.forwardLaneXs.length)]??1.7;this.spawnRoadKukuriniarz(a,h,s.director.pickKukuriniarzVariant(),!1,r,c)}spawnNpcCar(t,e,n=.48){const s=-195-Math.random()*25,r=Math.random()<n,o=e.queryRoadAt(s,t,this.tmpQuery),a=e.queryRoadAt(s+(r?ua:-ua),t,this.tmpLookQuery);if(o.profile==="WIDE_2X2"&&a.profile==="NARROW_1X1")return;const l=r?o.oncomingLaneXs:o.forwardLaneXs,c=r?a.oncomingLaneXs:a.forwardLaneXs,h=c.length<l.length?c:l,d=h[Math.floor(Math.random()*h.length)];d!==void 0&&this.trySpawnSingleCarAt(d,r,s,t)}spawnNpcFormation(t,e,n){const s=-190-Math.random()*20,r=e.queryRoadAt(s,t,this.tmpQuery),o=e.queryRoadAt(s-ua,t,this.tmpLookQuery),a=e.queryRoadAt(s+ua,t,this.tmpMidQuery),l=o.forwardLaneXs.length<r.forwardLaneXs.length?o.forwardLaneXs:r.forwardLaneXs,c=a.oncomingLaneXs.length<r.oncomingLaneXs.length?a.oncomingLaneXs:r.oncomingLaneXs,h=Math.random();if(h<.4){const d=Math.random()<.55?2:3;if(l.length===0)return;const u=l[Math.floor(Math.random()*l.length)]??1.7;let p=s;for(let m=0;m<d&&this.agents.length<n;m++){const g=l.length>1&&m===1&&Math.random()<.35?l.find(f=>f!==u)??u:u;this.trySpawnSingleCarAt(g,!1,p,t,.72+Math.random()*.24),p-=15+Math.random()*13}}else if(h<.74){const d=l[Math.floor(Math.random()*l.length)]??1.7,u=c[Math.floor(Math.random()*c.length)]??-1.7,p=14+Math.random()*14,m=Math.random()<.5;this.trySpawnSingleCarAt(d,!1,m?s:s-p,t,.76+Math.random()*.22),this.agents.length<n&&this.trySpawnSingleCarAt(u,!0,m?s-p:s,t,.78+Math.random()*.22)}else{if(c.length===0)return;const d=c[Math.floor(Math.random()*c.length)]??-1.7,u=c.length>1&&Math.random()<.55?c.find(p=>p!==d)??d:d;this.trySpawnSingleCarAt(d,!0,s,t,.78+Math.random()*.22),this.agents.length<n&&this.trySpawnSingleCarAt(u,!0,s-(16+Math.random()*14),t,.75+Math.random()*.23)}}pickKukuriniarzVariant(){const t=Math.random();return t<.56?"broccoli":t<.78?"drunk_duo":"courier"}populateKukConnectorHazards(t,e,n,s){let r=1/0,o=1/0,a=!1;for(const l of this.trackedConnectors.values()){const c=l.spec,h=n-c.startDist+c.centerLocalZ,d=e?h-t:t-h;if(d<-4||d>34)continue;const u=s.getConnectorRuntime(c.id);if(u){if(c.control==="SIGNALIZED"&&!u.signalFlashingAmber&&(u.nsPhase==="red"||u.nsPhase==="red_yellow")&&d<r)r=d;else if(c.connectorKind==="RAILWAY"&&(u.railwayPhase==="closing"||u.railwayPhase==="closed"||u.railwayPhase==="opening"||u.trainActive)){const p=c.railwayTracks===2?6.1:4.2,m=h+p,_=h-p,g=e?m-t:t-m,f=e?_-t:t-_;g>.15&&g<o&&(o=g,a=!0),f>.15&&f<o&&(o=f,a=!0)}}}this.kukWorldCtx.redLightAheadDist=r,this.kukWorldCtx.railwayAheadDist=o,this.kukWorldCtx.railwayActive=a}spawnRoadKukuriniarz(t,e,n,s=!1,r=1,o=fo){const a=n??this.pickKukuriniarzVariant(),l=Od(a,Math.max(0,Math.min(1,(r-1)*2.5))),c=this.acquireKukuriniarz(a),h=Math.max(2.4,Math.min(fo,o));let d;if(e!==void 0)d=Math.max(-h,Math.min(h,e));else if(s){const E=h>5&&Math.random()<.65?qt.LANE_CENTERS[0]-.35+Math.random()*.7:qt.LANE_CENTERS[1]+(Math.random()-.5)*.6;d=Math.max(-h+.25,Math.min(-.8,E))}else d=Math.random()<.72?.65+Math.random()*Math.max(.8,h-.85):-h+.6+Math.random()*Math.max(.8,h-.9);if(e===void 0)for(let x=0;x<4;x++){let E=!1;for(let v=0;v<this.agents.length;v++){const y=this.agents[v];if(y&&Math.abs(y.z-t)<22&&Math.abs(y.x-d)<y.rig.halfWidth+1.1){E=!0;break}}if(!E)break;if(s)d=Math.max(-h+.25,x%2===0?-h+.5:-2.6);else{const v=ji[x%ji.length]??0;d=Math.max(-h,Math.min(h,v+(Math.random()-.5)*.7))}}const u=Nd();let p="ROAD_CRUISE";if(e===void 0&&!s&&a==="broccoli"&&Math.random()<.29){const x=Math.random()<.72?1:-1,E=h+.65,v=x*Math.max(1.4,h-1.3);TT(u,x,E,v),d=u.x0,p="SIDEWALK_DROP_IN"}const m=a==="drunk_duo",_=h<4.2?.58:1,g=(s?m?.5+Math.random()*.35:.16+Math.random()*.22:m?1.55+Math.random()*1.15:.45+Math.random()*.85)*_,f=m?2.4+Math.random()*1:1.5+Math.random()*.9,M=Fd(a,l,r),S=s?Math.PI:0;c.root.position.set(d,0,t),c.root.rotation.y=S,this.root.add(c.root),this.kukuriniarze.push({rig:c,themeIndex:this.kukPoolThemeIndex,x:d,y:0,z:t,mode:"road",oncoming:s,homeLaneX:d,fallen:!1,vx:0,vy:0,vz:s?M:-M,rotX:0,rotY:S,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:M,baseForwardSpeedMs:M,crossDir:1,crossSpeedMs:0,baseCrossSpeedMs:0,weavePhase:Math.random()*Math.PI*2,weaveFreq:f,weaveAmp:g,baseX:d,maneuverTargetX:d,maneuverTimer:s?1.8+Math.random()*2.2:1+Math.random()*1.8,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.62+Math.random()*.28,reactionTtc:m?.85+Math.random()*.3:.68+Math.random()*.3,crossAction:"normal",brainState:{aiState:p,powerTier:l,bezier:u,bezierAnchorZ:t,stateTimer:0}})}}const WT={CAR:"ZDERZENIE Z POJAZDEM",SIDEWALK:"WJAZD NA CHODNIK",TRAIN:"ZDERZENIE Z POCIĄGIEM",CROSS_TRAFFIC:"WYMUSZENIE PIERWSZEŃSTWA",PATIENCE:"WRACAMY NA PLACYK"},zT=2*Math.cos(Math.PI/7),Xd=.17,Yd=16,VT=.85,da=22,eo=5;class XT{root=new de;strokes;backdropGeo;backdropMat;backdropMesh;backdropCount=0;halfW=88.89;halfH=50;aspect=16/9;dirty=!0;lastPhase=null;lastMode=null;lastSpeedInt=-1;lastScore=-1;lastBestScore=-1;lastScorePopActive=!1;lastPatienceSteps=-1;lastPatienceGainActive=!1;lastIsTouchMode=!1;lastIsBraking=!1;lastIsMuted=!1;lastCanFullscreen=!1;lastIsFullscreen=!1;lastShowSteerTutorial=!1;lastShowBrakeTutorial=!1;lastCrashReason=null;lastShowcaseLabel=null;lastThemeId="";constructor(){this.backdropGeo=new br(1,1),this.backdropMat=new Ua({color:0,transparent:!0,opacity:VT,depthTest:!1,depthWrite:!1}),this.backdropMesh=new yc(this.backdropGeo,this.backdropMat,Yd),this.backdropMesh.count=0,this.backdropMesh.frustumCulled=!1,this.backdropMesh.renderOrder=0,this.strokes=new Wa(Pi.MAX_UI_STROKES,{lineWidth:Xd,glow:.72,depthTest:!1,fogDensity:0,blendMax:!0}),this.strokes.mesh.renderOrder=1,this.root.add(this.backdropMesh,this.strokes.mesh)}setBounds(t,e,n){this.halfW=t,this.halfH=e,this.aspect=n;const s=Math.max(.38,Math.min(1,t/Math.max(.001,e)));this.strokes.setLineWidth(Xd*s),this.dirty=!0}update(t,e){const n=this.strokes;n.updateUniforms(t.timeSec,t.kickEnergy);const s=Math.max(0,Math.min(999,Math.round(t.speedKmh))),r=t.scorePopTimer>0,o=Math.max(0,Math.min(1,t.patience)),a=oi.SEGMENTS*eo,l=o<=0?0:Math.min(a,Math.ceil(o*a)),c=t.patienceGainTimer>0;if(!(this.dirty||r||this.lastScorePopActive||t.phase!==this.lastPhase||t.mode!==this.lastMode||t.phase!=="DISCLAIMER"&&t.phase!=="MENU"&&s!==this.lastSpeedInt||t.phase!=="DISCLAIMER"&&t.phase!=="MENU"&&t.mode==="STANDARD"&&(l!==this.lastPatienceSteps||c!==this.lastPatienceGainActive)||t.score!==this.lastScore||t.bestScore!==this.lastBestScore||t.isTouchMode!==this.lastIsTouchMode||t.isBraking!==this.lastIsBraking||t.isMuted!==this.lastIsMuted||t.canFullscreen!==this.lastCanFullscreen||t.isFullscreen!==this.lastIsFullscreen||t.showSteerTutorial!==this.lastShowSteerTutorial||t.showBrakeTutorial!==this.lastShowBrakeTutorial||t.crashReason!==this.lastCrashReason||t.showcaseLabel!==this.lastShowcaseLabel||t.theme.id!==this.lastThemeId))return;this.dirty=!1,this.lastPhase=t.phase,this.lastMode=t.mode,this.lastSpeedInt=s,this.lastScore=t.score,this.lastBestScore=t.bestScore,this.lastScorePopActive=r,this.lastPatienceSteps=l,this.lastPatienceGainActive=c,this.lastIsTouchMode=t.isTouchMode,this.lastIsBraking=t.isBraking,this.lastIsMuted=t.isMuted,this.lastCanFullscreen=t.canFullscreen,this.lastIsFullscreen=t.isFullscreen,this.lastShowSteerTutorial=t.showSteerTutorial,this.lastShowBrakeTutorial=t.showBrakeTutorial,this.lastCrashReason=t.crashReason,this.lastShowcaseLabel=t.showcaseLabel,this.lastThemeId=t.theme.id,n.begin(),this.backdropCount=0,e.clearButtons(),e.clearBrakeZone();const d=Math.min(1,this.aspect/1.05),u=Math.max(4,this.halfW*.06),p=5.5;t.phase==="DISCLAIMER"?this.renderDisclaimer(t.theme,t.isTouchMode,d,e):t.phase==="MENU"?this.renderMenu(t,d,u,p,e):t.phase==="PRE_SEATBELT"?(this.renderHudCorners(t,d,u,p),this.renderPreStartPrompt(t.theme,t.isTouchMode?"ZAPNIJ PASY":"NACIŚNIJ [B] BY ZAPIĄĆ PASY",t.isTouchMode,"btn_seatbelt",d,p,e)):t.phase==="PRE_IGNITION"?(this.renderHudCorners(t,d,u,p),this.renderPreStartPrompt(t.theme,t.isTouchMode?"URUCHOM SILNIK":"NACIŚNIJ [ENTER] BY URUCHOMIĆ SILNIK",t.isTouchMode,"btn_ignition",d,p,e)):t.phase==="DRIVING"?(this.renderHudCorners(t,d,u,p),this.renderMobileBrakeAndTutorial(t,d,u,p,e),t.showSteerTutorial&&!t.showBrakeTutorial&&this.renderSteerTutorial(t,d)):t.phase==="GAME_OVER"&&(this.renderHudCorners(t,d,u,p),this.renderGameOver(t,d,e)),this.commitBackdrops(),n.commit()}dispose(){this.backdropGeo.dispose(),this.backdropMat.dispose(),this.strokes.dispose()}addButtonBackdrop(t,e,n,s){if(this.backdropCount>=Yd)return;const r=this.backdropMesh.instanceMatrix.array,o=this.backdropCount*16;r[o+0]=n,r[o+1]=0,r[o+2]=0,r[o+3]=0,r[o+4]=0,r[o+5]=s,r[o+6]=0,r[o+7]=0,r[o+8]=0,r[o+9]=0,r[o+10]=1,r[o+11]=0,r[o+12]=t,r[o+13]=e,r[o+14]=-.1,r[o+15]=1,this.backdropCount++}commitBackdrops(){this.backdropMesh.count=this.backdropCount,this.backdropMesh.visible=this.backdropCount>0,this.backdropCount>0&&(this.backdropMesh.instanceMatrix.needsUpdate=!0)}renderDisclaimer(t,e,n,s){const r=this.strokes,o=t.uiWhite,a=t.uiRed,l=10.5*n,c=15*n;r.addIcon({icon:"prohibition_bottle",x:-c,y:22,scale:l,color:o,secondaryColor:a}),r.addIcon({icon:"prohibition_leaf",x:c,y:22,scale:l,color:o,secondaryColor:a});const h=this.aspect<1.15?`NIE JEŹDZIJ PO ALKOHOLU
I NARKOTYKACH, OKEJ?*`:"NIE JEŹDZIJ PO ALKOHOLU I NARKOTYKACH, OKEJ?*";r.addText(h,{x:0,y:1.5,scale:3.1*n,color:o,align:"center",lineSpacing:1.5});const d=this.aspect<1.15?`*W PRAWDZIWYM ŻYCIU.
W TO MOŻESZ GRAĆ JAK CHCESZ`:"*W PRAWDZIWYM ŻYCIU. W TO MOŻESZ GRAĆ JAK CHCESZ";r.addText(d,{x:0,y:-10.5,scale:1.85*n,color:o,align:"center",lineSpacing:1.6});const u=e?Math.max(3.4*n,2.2):3.4*n,p=e?Math.min(this.halfW*1.25,Math.max(26*n,22)):24*n,m=e?11:0;this.drawButton("btn_ok","OK.",0,-26,u,o,o,n,s,p,m)}renderMenu(t,e,n,s,r){const o=this.strokes,a=t.theme,l=t.isTouchMode&&this.aspect<.9?31.5:35;o.addText("SZKOŁA JAZDY",{x:0,y:l,scale:5.8*e,color:a.uiGreen,align:"center"});const c=t.isMuted?a.uiRed:a.uiCyan,h=t.isMuted?"sound_off":"sound_on",d=t.isFullscreen?"fullscreen_exit":"fullscreen_enter",u=t.isFullscreen?a.uiGreen:a.uiCyan;if(t.isTouchMode){const p=Math.max(9.8*e,8.2),m=Math.max(3.2,s*.62),_=this.halfW-n-p*.5,g=this.halfH-m-p*.5;if(this.addButtonBackdrop(_,g,p,p),o.addBox(_,g,p,p,c),o.addIcon({icon:h,x:_,y:g,scale:p*.34,color:c}),r.registerButton("btn_mute",_,g,p+3.2,p+4.5),t.canFullscreen){const f=Math.max(3.4*e,3),M=_-p-f;this.addButtonBackdrop(M,g,p,p),o.addBox(M,g,p,p,u),o.addIcon({icon:d,x:M,y:g,scale:p*.34,color:u}),r.registerButton("btn_fullscreen",M,g,p+3.2,p+4.5)}}else{const p=this.halfW-n,m=this.halfH-s-1*e,_=o.addText("[M]",{x:p,y:m,scale:2.1*e,color:c,align:"right"}),g=2.5*e,f=1.6*e,M=p-_.width-f-g*.78;o.addIcon({icon:h,x:M,y:m,scale:g,color:c});const S=_.width+f+g*1.56;if(r.registerButton("btn_mute",p-S*.5,m,S+5*e,8*e),t.canFullscreen){const x=p-S-5.5*e,E=o.addText("[F]",{x,y:m,scale:2.1*e,color:u,align:"right"}),v=x-E.width-f-g*.78;o.addIcon({icon:d,x:v,y:m,scale:g,color:u});const y=E.width+f+g*1.56;r.registerButton("btn_fullscreen",x-y*.5,m,y+5*e,8*e)}}if(t.showcaseLabel&&o.addText(t.showcaseLabel,{x:this.halfW-n,y:-this.halfH+s,scale:1.95*e,color:a.uiAmber,align:"right"}),t.isTouchMode){const p=Math.max(e,.72),m=Math.min(this.halfW*1.72,54*p),_=Math.max(3*e,1.75),g=10.6,f=Math.max(_+7.2*e,g),M=3.4,S=-this.halfH+M+f*.5,x=S+f+M,E=this.drawButton("btn_start","ROZPOCZNIJ JAZDY",0,x,_,a.uiWhite,a.uiWhite,e,r,m,g,2.4);this.drawButton("btn_start_zen","TRYB ZEN",0,S,_,a.uiCyan,a.uiCyan,e,r,E,g,2.4)}else{const p=2.8*e,m=p+7.2*e,_=3.2*e,g=-this.halfH+_+m*.5,f=g+m+_,M=this.drawButton("btn_start","ROZPOCZNIJ JAZDY",0,f,p,a.uiWhite,a.uiWhite,e,r,44*e);this.drawButton("btn_start_zen","TRYB ZEN",0,g,p,a.uiCyan,a.uiCyan,e,r,M)}}renderHudCorners(t,e,n,s){const r=this.strokes,o=t.theme,a=this.halfH-s-1.5,l=Math.max(0,Math.min(999,Math.round(t.speedKmh))),c=`${String(l).padStart(3,"0")} KM/H`;r.addText(c,{x:-this.halfW+n,y:a,scale:3.4*e,color:t.isBraking?o.uiRed:o.uiWhite,align:"left"});const h=String(t.score).padStart(3,"0"),d=t.scorePopTimer>0?1+t.scorePopTimer*1.1:1,u=t.scorePopTimer>0?o.uiRed:o.uiGreen;if(r.addText(h,{x:this.halfW-n,y:a,scale:3.6*e*d,color:u,align:"right"}),t.mode==="STANDARD"){const p=23.46*e,m=2.56*3.6*e,_=-this.halfW+n+p,g=this.halfW-n-m;this.renderPatienceBar(t,e,a,_,g)}}renderPatienceBar(t,e,n,s,r){const o=this.strokes,a=t.theme,l=Math.max(0,Math.min(1,t.patience)),c=t.phase==="DRIVING",h=l<=oi.CRITICAL_THRESHOLD+1e-4,d=l<=oi.LOW_THRESHOLD+1e-4,u=l<oi.MED_THRESHOLD,p=c&&t.isBraking,m=t.patienceGainTimer>0,_=n,g=oi.SEGMENTS,f=1.9*e,M=9.536*f,S=2.35*e,x=2.8*e,E=.85*e,v=g*S+(g-1)*E,y=2.2*e,w=M+y+v,A=Math.max(2,2.5*e),T=Math.max(8,r-s-A*2),R=Math.min(1,T/w),O=f*R,B=M*R,N=S*R,P=x*R,D=E*R,F=y*R,L=w*R,$=(s+r)*.5-L*.5+B,lt=$+F,dt=16735754,W=16744982,ut=m?a.uiGreen:h&&c?dt:(p||d)&&c?W:a.uiWhite,it=!m&&c?h?.9:d?.35:0:0;o.setKickToYellow(it),o.addText("CIERPLIWOŚĆ",{x:$,y:_,scale:O,color:ut,align:"right"});const vt=m?a.uiGreen:h?dt:u?W:a.uiGreen,Bt=!m&&c?h?1:d?.35:0:0;o.setKickToYellow(Bt);const Tt=N*.5,Nt=P*.5,St=g*eo,gt=l<=0?0:Math.min(St,Math.ceil(l*St)),U=Math.floor(gt/eo),Dt=gt%eo;for(let mt=0;mt<U;mt++){const At=lt+Tt+mt*(N+D);this.drawOctagon(At,_,Tt,Nt,vt,eo)}if(Dt>0&&U<g){const mt=lt+Tt+U*(N+D);this.drawOctagon(mt,_,Tt,Nt,vt,Dt)}o.setKickToYellow(0)}drawOctagon(t,e,n,s,r,o){if(o<=0)return;const a=this.strokes,l=Math.min(n,s)*.55,c=n-l,h=s-l;a.addSegment(t-n,e-h,0,t-n,e+h,0,r),!(o<2)&&(a.addSegment(t-n,e+h,0,t-c,e+s,0,r),a.addSegment(t-n,e-h,0,t-c,e-s,0,r),!(o<3)&&(a.addSegment(t-c,e+s,0,t+c,e+s,0,r),a.addSegment(t-c,e-s,0,t+c,e-s,0,r),!(o<4)&&(a.addSegment(t+c,e+s,0,t+n,e+h,0,r),a.addSegment(t+c,e-s,0,t+n,e-h,0,r),!(o<5)&&a.addSegment(t+n,e+h,0,t+n,e-h,0,r))))}renderPreStartPrompt(t,e,n,s,r,o,a){const l=n?Math.max(3*r,1.85):(this.aspect<1.1?2.5:3.2)*r,c=Math.max(15*r,11.5),h=n?-this.halfH+o+c*.5:da,d=n?Math.min(this.halfW*1.6,46*Math.max(r,.72)):34*r,u=n?c:0;this.drawButton(s,e,0,h,l,t.uiCyan,t.uiWhite,r,a,d,u)}renderMobileBrakeAndTutorial(t,e,n,s,r){const o=this.strokes,a=t.theme,l=this.aspect<1,c=Math.max(15*e,11.5),h=Math.min(this.halfW*1.4,c*zT),d=l?0:this.halfW-n-h*.5,u=-this.halfH+s+c*.5;if(t.isTouchMode){const p=t.isBraking?a.uiRed:a.uiWhite;this.addButtonBackdrop(d,u,h,c),o.addBox(d,u,h,c,p),o.addIcon({icon:"brake_pedal",x:d,y:u,scale:c*.42,color:p,secondaryColor:t.isBraking?16744982:a.uiRed}),r.setBrakeZoneRect(d,u,h+6,c+6)}if(t.showBrakeTutorial){const p=a.uiRed;if(o.setKickToYellow(1),t.isTouchMode)if(l){const m=Math.max(2.6*e,1.85),_=Math.max(4*e,2.8),g=.65*_,f=.7*_,M=Math.max(2*e,1.4),x=u+c*.5+M+g,E=x+f;o.addText("JEB PO HEBLACH",{x:0,y:E+M+m*.5,scale:m,color:p,align:"center"}),o.addIcon({icon:"arrow_down",x:0,y:x,scale:_,color:p})}else{const m=3*e,_=6.5*e,g=.65*_,f=.7*_,M=3.2*e,S=d-h*.5,x=u+c*.5,E=S-M-g,v=x+M+g,y=E-f,w=v+f;o.addText("JEB PO HEBLACH",{x:y,y:w+M+m*.5,scale:m,color:p,align:"center"}),o.addIcon({icon:"arrow_down_right",x:E,y:v,scale:_,color:p})}else o.addText("[SPACJA] JEB PO HEBLACH",{x:0,y:da,scale:3.4*e,color:p,align:"center"});o.setKickToYellow(0)}}renderSteerTutorial(t,e){const n=this.strokes,s=t.theme,r=s.uiCyan;if(t.isTouchMode){const o=this.halfW*.56,a=9,l=Math.max(5.2*e,3.8),c=Math.max(2.3*e,1.55),h=a-l*.9-c*.8;n.addText("PRZYTRZYMAJ BY SKRĘCAĆ",{x:0,y:25,scale:Math.max(2.3*e,1.5),color:s.uiWhite,align:"center"}),n.addIcon({icon:"arrow_left",x:-o,y:a,scale:l,color:r}),n.addText("LEWO",{x:-o,y:h,scale:c,color:r,align:"center"}),n.addIcon({icon:"arrow_right",x:o,y:a,scale:l,color:r}),n.addText("PRAWO",{x:o,y:h,scale:c,color:r,align:"center"})}else{const o=da,a=3.4*e,l=3.4*e,h=n.addText("[A]  SKRĘT  [D]",{x:0,y:o,scale:a,color:r,align:"center"}).width*.5+3.6*e+l*.65;n.addIcon({icon:"arrow_left",x:-h,y:o,scale:l,color:r}),n.addIcon({icon:"arrow_right",x:h,y:o,scale:l,color:r})}}renderGameOver(t,e,n){const s=this.strokes,r=t.theme,o=t.crashReason?WT[t.crashReason]:"EGZAMIN OBLANY",a=t.crashReason==="PATIENCE"?16742932:r.uiRed;s.addText(o,{x:0,y:da,scale:4*e,color:a,align:"center"});const l=t.mode==="ZEN"?"REKORD (ZEN)":"REKORD";s.addText(`KUKURINIARZE: ${t.score}
${l}: ${t.bestScore}`,{x:0,y:4,scale:2.9*e,color:r.uiWhite,align:"center",lineSpacing:1.65});const c=t.isTouchMode?"JEDŹ PONOWNIE":"JEDŹ PONOWNIE [ENTER]",h=t.isTouchMode?"MENU":"MENU [ESC]";if(t.isTouchMode){const d=Math.max(e,.72),u=Math.min(this.halfW*1.68,52*d),p=Math.max(3.1*e,1.85),m=this.drawButton("btn_restart",c,0,-15.5,p,r.uiGreen,r.uiGreen,e,n,u,11,2.8);this.drawButton("btn_menu",h,0,-31.5,p,r.uiWhite,r.uiWhite,e,n,m,11,2.8)}else{const d=2.8*e,u=this.drawButton("btn_restart",c,0,-17,d,r.uiGreen,r.uiGreen,e,n,44*e);this.drawButton("btn_menu",h,0,-30.5,d,r.uiWhite,r.uiWhite,e,n,u)}}drawButton(t,e,n,s,r,o,a,l,c,h=0,d=0,u=5){const p=this.strokes,m=p.addText(e,{x:n,y:s,scale:r,color:a,align:"center"}),_=5*l,g=3.6*l,f=Math.max(m.width+_*2,h),M=Math.max(m.height+g*2,d);return this.addButtonBackdrop(n,s,f,M),p.addBox(n,s,f,M,o),c.registerButton(t,n,s,f+6,M+u),f}}function wn(i){const t=new Set,e=new Set;i.traverse(n=>{if(n instanceof _t)if(n.geometry&&!n.geometry.userData.shared&&t.add(n.geometry),Array.isArray(n.material))for(let s=0;s<n.material.length;s++){const r=n.material[s];r&&!r.userData.shared&&e.add(r)}else n.material&&!n.material.userData.shared&&e.add(n.material)});for(const n of t)n.dispose();for(const n of e)n.dispose()}function er(i,t,e){const n=new de,s=_n(0,t,!0),r=Ce(16777215,t,{perInstanceColor:!0,thicknessScale:1.15}),o=new _t(i.fill,s),a=new _t(i.edges,r);a.renderOrder=2,a.frustumCulled=!1;const l=new de;return l.position.y=.72,l.scale.setScalar(e),l.add(o,a),n.add(l),{root:n,dispose:()=>{i.fill.dispose(),i.edges.dispose(),s.dispose(),r.dispose()}}}function Ul(i,t){const e=Gf(),n=Li(),s=i==="kamienica"?n.cityKamienica[0]:i==="prlBlock"?n.cityPrl[0]:n.cityKamienica[1],r=wa(s,t,{kickWeight:.45}),o=new _t(e[i],r);return i==="kamienica"?o.scale.set(10,14,10):i==="prlBlock"?o.scale.set(12,18,22):o.scale.set(9,4.6,8),{root:o,dispose:()=>{e.dispose(),r.dispose()}}}const ps=[{id:"SWIFT-L",framing:{camY:2.05,camZ:5.75,targetY:.82}},{id:"NPC-HATCH",framing:{camY:2.05,camZ:5.8,targetY:.82},build:i=>({root:ao(0,0,i).root})},{id:"NPC-SEDAN",framing:{camY:2.15,camZ:6.4,targetY:.82},build:i=>({root:ao(1,1,i).root})},{id:"NPC-VAN",framing:{camY:2.55,camZ:7.4,targetY:1.05},build:i=>({root:ao(2,3,i).root})},{id:"TRAIN",framing:{camY:10.5,camZ:44,targetY:2.2},build:i=>{const t=Zf(i,{coachCount:2,frontPantographRaised:!0,rearPantographRaised:!1});return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-BROCCOLI",framing:{camY:1.45,camZ:3.3,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=uo("broccoli",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-DUO",framing:{camY:1.5,camZ:3.6,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=uo("drunk_duo",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-COURIER",framing:{camY:1.45,camZ:3.4,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=uo("courier",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"FOOD-PIZZA",framing:{camY:1.25,camZ:2.1,targetY:.72},build:i=>er(qf(),i,2.2)},{id:"FOOD-BURGER",framing:{camY:1.15,camZ:1.9,targetY:.72},build:i=>er(Jf(),i,2.8)},{id:"FOOD-FRIES",framing:{camY:1.15,camZ:1.9,targetY:.72},build:i=>er($f(),i,2.8)},{id:"FOOD-SUSHI-MAKI",framing:{camY:1.15,camZ:1.8,targetY:.72},build:i=>er(jf(),i,3.6)},{id:"FOOD-SUSHI-NIGIRI",framing:{camY:1.15,camZ:1.8,targetY:.72},build:i=>er(Qf(),i,3.6)},{id:"FOOD-KEBAB",framing:{camY:1.15,camZ:2,targetY:.72},build:i=>er(t0(),i,2.6)},{id:"SIGN-D1-PRIORITY",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=Zs("priority",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-D1-T6A",framing:{camY:2.35,camZ:5.6,targetY:1.95},build:i=>{const t=Zs("priority_t6",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-D2-END",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=Zs("end_priority",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-B20-STOP",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=Zs("stop",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-A7-YIELD",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=Zs("yield",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-A5-EQUAL",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=Zs("equal",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-D6-CROSSWALK",framing:{camY:2.6,camZ:5.8,targetY:2.2},build:i=>{const t=Lc([{x:0,z:0,rotY:0,isPlayerFacing:!0}],i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-G1-ABC",framing:{camY:1.8,camZ:4.8,targetY:1.35},build:i=>{const t=Qx(i);return{root:t,dispose:()=>wn(t)}}},{id:"TRAFFIC-LIGHT",framing:{camY:3.6,camZ:12.5,targetY:3.1},build:i=>{const t=Kx(i);return{root:t,dispose:()=>wn(t)}}},{id:"RAILWAY-1TRACK",framing:{camY:5.5,camZ:20,targetY:1.8},build:i=>{const t=Dc(4.2,1,i);return t.setLamps(!0,!1),t.setAllGateAngles(.18),{root:t.root,dispose:()=>wn(t.root)}}},{id:"RAILWAY-2TRACK-G1",framing:{camY:7.5,camZ:28,targetY:2},build:i=>{const t=Dc(6,2,i,3);return t.setLamps(!1,!0),t.setAllGateAngles(.45),{root:t.root,dispose:()=>wn(t.root)}}},{id:"BLDG-KAMIENICA",framing:{camY:12,camZ:30,targetY:7},rebuildOnTheme:!0,build:i=>Ul("kamienica",i)},{id:"BLDG-PRL-BLOCK",framing:{camY:15,camZ:42,targetY:9},rebuildOnTheme:!0,build:i=>Ul("prlBlock",i)},{id:"BLDG-PAVILION",framing:{camY:6,camZ:18,targetY:2.4},rebuildOnTheme:!0,build:i=>Ul("cornerShopShell",i)},{id:"SHOP-ZABKA",framing:{camY:2.6,camZ:9.2,targetY:2},build:i=>{const t=Uu("zabka",1,i);return t.rotation.y=0,{root:t,dispose:()=>wn(t)}}},{id:"SHOP-POCZTA",framing:{camY:2.6,camZ:9.2,targetY:2},build:i=>{const t=Uu("poczta",-1,i);return t.rotation.y=0,{root:t,dispose:()=>wn(t)}}}],YT=ps.map((i,t)=>{const e=String(t+1).padStart(2,"0"),n=String(ps.length).padStart(2,"0");return`ID: ${i.id} [${e}/${n}]`});class KT{root=new de;shared;cache=new Map;index=0;active=!1;hasCycled=!1;constructor(t){this.shared=t,this.root.visible=!1}setActive(t){this.active=t,t?this.syncVisibility():(this.root.visible=!1,this.disposeCached())}cycle(t){const e=ps.length;this.index=(this.index+t+e)%e,this.hasCycled=!0,this.syncVisibility()}onThemeChanged(){for(let t=0;t<ps.length;t++){if(!ps[t]?.rebuildOnTheme)continue;const n=this.cache.get(t);n&&(this.root.remove(n.root),n.dispose?.(),this.cache.delete(t))}this.active&&this.syncVisibility()}isShowingSwift(){return this.index===0}getFraming(){return ps[this.index].framing}getLabel(){return!this.active||!this.hasCycled?null:YT[this.index]??null}setSpin(t,e){!this.active||this.index===0||(this.root.rotation.y=t,this.root.position.y=e)}disposeCached(){for(const t of this.cache.values())t.root.parent===this.root&&this.root.remove(t.root),t.dispose?.();this.cache.clear()}hideAllCached(){for(const t of this.cache.values())t.root.visible=!1}syncVisibility(){if(this.hideAllCached(),!this.active||this.index===0){this.root.visible=!1;return}let t=this.cache.get(this.index);if(!t){const e=ps[this.index];e?.build&&(t=e.build(this.shared),this.cache.set(this.index,t),this.root.add(t.root))}t&&(t.root.visible=!0,this.root.visible=!0)}}const ZT="szkola_jazdy_best_score_v1",qT="szkola_jazdy_best_score_zen_v1";function _0(i){return i==="ZEN"?qT:ZT}function Kd(i){try{const t=localStorage.getItem(_0(i)),e=t?Number.parseInt(t,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function JT(i,t){try{localStorage.setItem(_0(i),String(t))}catch{}}function $T(){const i=document.getElementById("app");if(!i)return;const t=new $S(i),e=new tM,n=new nM(t.renderer.domElement),s=new UM,r=GM(),o=new Hf,a=new Rx(o),l=new rv(r),c=new ix(r,Pi.MAX_BLOOD_PARTICLES),h=new ox(r),d=lx(r),u=new px,p=new Av(r,s,h),m=new GT(r,c,h),_=new KT(r),g=new XT;t.scene.add(l.root,p.root,m.root,d.root,_.root,h.root,c.points),t.uiScene.add(g.root),t.setResizeCallback((gt,U,Dt)=>{n.setUiBounds(gt,U),g.setBounds(gt,U,Dt),t.renderer.getDrawingBufferSize(r.u_resolution.value)}),e.setChangeCallback(()=>{t.resize()}),n.setGestureUnlockCallback(()=>{s.unlock()}),n.setUserGestureHandlers(gt=>{gt==="btn_fullscreen"&&e.toggle()},gt=>{gt==="KeyF"&&e.toggle()});let f="DISCLAIMER",M="STANDARD",S=null,x=0,E=Kd("STANDARD"),v=Kd("ZEN"),y=0,w=oi.INITIAL,A=0;function T(gt){return gt==="ZEN"?v:E}function R(gt,U){gt==="ZEN"?v=U:E=U,JT(gt,U)}let O=0,B=qt.START_LANE_X,N=0,P=0,D=0,F=0,L=!1,k=0,z=0,$=!1,lt=!1,dt=0,W=0;function at(gt){const U=HS(gt);l.applyTheme(U),fx(r,U),m.onThemeChanged(),_.onThemeChanged()}const ut=new tt,it={phase:f,mode:M,speedKmh:0,score:0,bestScore:E,scorePopTimer:0,patience:oi.INITIAL,patienceGainTimer:0,isTouchMode:!1,isBraking:!1,isMuted:!1,canFullscreen:e.isSupported,isFullscreen:e.isFullscreen(),showSteerTutorial:!1,showBrakeTutorial:!1,crashReason:null,timeSec:0,kickEnergy:0,showcaseLabel:null,theme:Li()};function vt(){f="MENU",S=null,u.reset(0),B=0,N=0,F=.55,$=!1,lt=!1,l.root.visible=!1,a.reset(),s.setDirectorState(o.getMusicState()),l.reset(a.pieces,0),p.reset(a.pieces,l),m.reset(a.pieces,0),c.clear(),h.clear(),_.setActive(!0),d.root.visible=_.isShowingSwift(),d.root.position.set(0,0,0),d.bodyGroup.position.set(0,0,0),d.bodyGroup.rotation.set(0,0,0),d.frontWheelPivots[0].rotation.y=0,d.frontWheelPivots[1].rotation.y=0,s.unlock(),s.setMenuMode(!0),s.setMusicActive(!0)}function Bt(gt,U=!1){M=gt,S=null,x=0,y=0,w=oi.INITIAL,A=0,W=0,O=0,u.reset(qt.START_LANE_X),B=qt.START_LANE_X,N=0,P=0,k=0,z=0,$=!L,lt=!1,l.root.visible=!0,a.reset(),Ra()!==0&&at(0),s.setDirectorState(o.getMusicState()),l.reset(a.pieces,0),p.reset(a.pieces,l),m.reset(a.pieces,0),c.clear(),h.clear(),_.setActive(!1),d.root.visible=!0,d.root.rotation.set(0,0,0),d.root.position.set(u.state.x,0,0),d.bodyGroup.position.set(0,0,0),d.bodyGroup.rotation.set(0,0,0),d.frontWheelPivots[0].rotation.y=0,d.frontWheelPivots[1].rotation.y=0,s.unlock(),s.setMenuMode(!1),s.setMusicActive(!0),U?(f="DRIVING",u.triggerStartupNeutral(.96),s.playIgnitionStart(),m.spawnOpeningKukuriniarz()):f="PRE_SEATBELT"}function Tt(gt){f!=="GAME_OVER"&&(f="GAME_OVER",S=gt,gt!=="PATIENCE"&&(P=.85),$=!1,lt=!1,u.stopImmediately(),x>T(M)&&R(M,x),gt==="PATIENCE"?s.playPatienceHorn():s.playCrash(gt==="TRAIN"))}l.root.visible=!1,d.root.visible=!1;let Nt=performance.now();function St(gt){requestAnimationFrame(St);const U=Math.min(Math.max((gt-Nt)/1e3,.001),Pi.MAX_DT);Nt=gt,dt+=U;const Dt=n.update();if((n.consumeKey("KeyM")||n.consumeButton("btn_mute"))&&s.setMuted(!s.isMuted()),n.consumeKey("KeyC")&&(D=(D+1)%3),n.consumeKey("KeyP")&&t.setPostProcessing(!t.isPostProcessingEnabled()),n.consumeKey("KeyQ")){const G=o.cycleDistrict();at(G),s.setDirectorState(o.getMusicState())}f==="DISCLAIMER"?(n.consumeButton("btn_ok")||n.consumeKey("Enter")||n.consumeKey("Space"))&&vt():f==="MENU"?((n.consumeKey("ArrowLeft")||n.consumeKey("KeyA"))&&(_.cycle(-1),d.root.visible=_.isShowingSwift()),(n.consumeKey("ArrowRight")||n.consumeKey("KeyD"))&&(_.cycle(1),d.root.visible=_.isShowingSwift()),F+=U*.55,d.root.rotation.y=F,n.consumeButton("btn_start_zen")?Bt("ZEN",!1):(n.consumeButton("btn_start")||n.consumeKey("Enter")||n.consumeKey("Space"))&&Bt("STANDARD",!1)):f==="PRE_SEATBELT"?(n.consumeKey("KeyB")||n.consumeButton("btn_seatbelt"))&&(s.playSeatbeltClick(),f="PRE_IGNITION"):f==="PRE_IGNITION"?(n.consumeKey("Enter")||n.consumeButton("btn_ignition"))&&(u.triggerStartupNeutral(.96),s.playIgnitionStart(),f="DRIVING",m.spawnOpeningKukuriniarz()):f==="GAME_OVER"&&(n.consumeButton("btn_menu")||n.consumeKey("Escape")?vt():(n.consumeButton("btn_restart")||n.consumeKey("Enter")||n.consumeKey("Space"))&&Bt(M,!0));const mt=u.state,At=mt.vx*3.6,J=f==="DRIVING";f==="DRIVING"&&o.update(U,O,x,At,Dt.braking,mt.x),s.setDirectorState(o.getMusicState()),s.update(U,At,mt.gear,mt.isShifting,Dt.braking&&f==="DRIVING",J,f==="DRIVING"?mt.tireSlip:0,f==="DRIVING"?mt.rpmDelta:0);const st=s.getBeatState(),q=st.kickEnergy;if(WM(r,q),f==="DRIVING"){L||(z+=U,Dt.steer!==0&&(k+=U),k>=.35||z>=8.5?(L=!0,$=!1):$=!0),Dt.braking&&(p.markBrakeTutorialDone(),M==="STANDARD"&&(w=Math.max(0,w-oi.DRAIN_PER_SEC*U))),u.step(U,Dt.steer,Dt.braking),O+=mt.travelDelta;const{spawned:G,removedIds:X}=a.update(O);l.syncAndUpdate(O,G,X),a.checkCurbCollision(O,mt.x,mt.cosYaw,mt.sinYaw,kt.PLAYER_HALF_WIDTH-.04,kt.PLAYER_HALF_LENGTH-.16)&&Tt("SIDEWALK");const K=mt.worldForwardSpeed,Mt=p.update(U,O,G,X,l,mt.x,mt.cosYaw,mt.sinYaw,K,st);lt=Mt.showBrakeTutorial;for(let ht=0;ht<Mt.crosswalkSpawnZs.length;ht++){const Ht=Mt.crosswalkSpawnZs[ht];Ht!==void 0&&m.spawnCrosswalkRiders(Ht,O,a)}Mt.crashReason!==null&&Tt(Mt.crashReason);const ct=m.update(U,O,G,X,a,mt.x,mt.yaw,mt.cosYaw,mt.sinYaw,mt.worldVx,K,p,f==="DRIVING");if(ct.pointsEarned>0){x+=ct.pointsEarned,y=.25,P=Math.max(P,.38),o.onPlayerHitKukuriniarz(ct.pointsEarned),s.playKukuriniarzHit(),M==="STANDARD"&&(w=Math.min(1,w+ct.pointsEarned*oi.GAIN_PER_POINT),A=.3);const ht=Math.floor(x/wc);ht>W&&(W=ht,at((Ra()+1)%3))}else ct.npcHitKukuriniarz?s.playKukuriniarzHit():ct.bumpIntensity>0&&(ct.playerBumpedKukuriniarz&&(P=Math.max(P,.14)),s.playKukuriniarzBump(ct.bumpIntensity));ct.playerCrashedCar?Tt(ct.crashReason??"CAR"):M==="STANDARD"&&w<=0&&Tt("PATIENCE")}const C=f==="DRIVING"?mt.worldForwardSpeed:0;if(c.update(U,C),h.update(U,C),y>0&&(y=Math.max(0,y-U)),A>0&&(A=Math.max(0,A-U)),P>0&&(P=Math.max(0,P-U*1.9)),f==="MENU")d.bodyGroup.position.y=q*.06,d.setBraking(!1),_.setSpin(F,q*.04);else if(f!=="DISCLAIMER"){d.root.position.set(mt.x,0,0),d.root.rotation.y=-mt.yaw,d.bodyGroup.position.y=q*.055,d.bodyGroup.rotation.z=mt.bodyRoll,d.bodyGroup.rotation.x=mt.bodyPitch,d.setBraking(Dt.braking&&f==="DRIVING"),d.frontWheelPivots[0].rotation.y=-mt.visualSteerAngle,d.frontWheelPivots[1].rotation.y=-mt.visualSteerAngle;for(let G=0;G<d.wheels.length;G++){const X=d.wheels[G];X&&(X.rotation.x=-mt.wheelSpin)}}const b=(Math.random()-.5)*P,H=(Math.random()-.5)*P;if(f==="MENU"){const G=_.getFraming(),X=Math.tan(Ac.degToRad(t.camera.fov*.5))*t.aspect,K=Math.max(1,.56/Math.max(.18,X)),Mt=G.targetY+(G.camY-G.targetY)*K,ct=G.camZ*K;t.camera.position.set(0,Mt,ct),ut.set(0,G.targetY,0),t.camera.lookAt(ut)}else if(f!=="DISCLAIMER"){const G=1-Math.exp(-U*8),X=1-Math.exp(-U*5.8);B+=(mt.x-B)*G,N+=(mt.yaw*.52-N)*X;const K=Math.sin(N),Mt=Math.cos(N),ct=Math.min(1,mt.vx/kt.MAX_SPEED_MS),ht=Math.max(0,Math.min(1,(1-t.aspect)/.55));if(D===0){const Ht=6.2+ct*.72+ht*4.2,pt=2.76-ct*.14+ht*1.65,Rt=.88-ht*.12,Wt=16+ht*3;t.camera.position.set(B*Rt-K*(4.5+ht*1.2)+b,pt+H,Ht*Mt),ut.set(B*(.92-ht*.1)+K*15,1.05-ht*.18,-Wt*Mt)}else D===1?(t.camera.position.set(mt.x+mt.sinYaw*1.55+b*.4,1.12+H*.4,-mt.cosYaw*1.55),ut.set(mt.x+mt.sinYaw*26,.95,-mt.cosYaw*26)):(t.camera.position.set(B+4.9+ht*1.8-K*3+b,2.4+ht*1.2+H,(4.1+ht*3.2)*Mt),ut.set(B*.84+K*10,.95,-10*Mt));t.camera.lookAt(ut)}it.phase=f,it.mode=M,it.speedKmh=mt.vx*3.6,it.score=x,it.bestScore=T(M),it.scorePopTimer=y,it.patience=w,it.patienceGainTimer=A,it.isTouchMode=Dt.isTouchMode,it.isBraking=Dt.braking&&f==="DRIVING",it.isMuted=s.isMuted(),it.canFullscreen=e.isSupported,it.isFullscreen=e.isFullscreen(),it.showSteerTutorial=$,it.showBrakeTutorial=lt,it.crashReason=S,it.timeSec=dt,it.kickEnergy=q,it.showcaseLabel=f==="MENU"?_.getLabel():null,it.theme=Li(),g.update(it,n),t.render(),n.endFrame()}requestAnimationFrame(St)}$T();
