(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wc="174",P0=0,gh=1,I0=2,tf=1,L0=2,bi=3,ti=0,mn=1,Pn=2,Ii=0,vs=1,wa=2,_h=3,Sh=4,zc=5,ms=100,D0=101,N0=102,O0=103,So=104,F0=200,wi=201,B0=202,U0=203,Vl=204,Xl=205,k0=206,H0=207,G0=208,W0=209,z0=210,V0=211,X0=212,Y0=213,K0=214,Yl=0,Kl=1,Zl=2,xr=3,ql=4,Jl=5,$l=6,jl=7,ef=0,Z0=1,q0=2,Li=0,nf=1,sf=2,rf=3,of=4,af=5,lf=6,cf=7,hf=300,vr=301,Er=302,Ql=303,tc=304,za=306,ec=1e3,Ss=1001,nc=1002,In=1003,J0=1004,bo=1005,di=1006,Ja=1007,Ms=1008,Fi=1009,uf=1010,df=1011,Mo=1012,Vc=1013,Ts=1014,fi=1015,Di=1016,Xc=1017,Yc=1018,Tr=1020,ff=35902,pf=1021,mf=1022,$n=1023,gf=1024,_f=1025,dr=1026,Ar=1027,Kc=1028,Zc=1029,Sf=1030,qc=1031,Jc=1033,Sa=33776,Ma=33777,xa=33778,va=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,_c=37815,Sc=37816,Mc=37817,xc=37818,vc=37819,Ec=37820,Tc=37821,Ea=36492,Ac=36494,yc=36495,Mf=36283,bc=36284,Rc=36285,wc=36286,$0=3200,j0=3201,Q0=0,tp=1,Ji="",Cn="srgb",yr="srgb-linear",Ca="linear",Me="srgb",Ls=7680,Mh=519,ep=512,np=513,ip=514,xf=515,sp=516,rp=517,op=518,ap=519,xh=35044,$i=35048,ts="300 es",Ci=2e3,Pa=2001;class wr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vh=1234567;const co=Math.PI/180,xo=180/Math.PI;function Cr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function $c(i,t){return(i%t+t)%t}function lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cp(i,t,e){return i!==t?(e-i)/(t-i):0}function ho(i,t,e){return(1-e)*i+e*t}function hp(i,t,e,n){return ho(i,t,1-Math.exp(-e*n))}function up(i,t=1){return t-Math.abs($c(i,t*2)-t)}function dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mp(i,t){return i+Math.random()*(t-i)}function gp(i){return i*(.5-Math.random())}function _p(i){i!==void 0&&(vh=i);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sp(i){return i*co}function Mp(i){return i*xo}function xp(i){return(i&i-1)===0&&i!==0}function vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cc={DEG2RAD:co,RAD2DEG:xo,generateUUID:Cr,clamp:ue,euclideanModulo:$c,mapLinear:lp,inverseLerp:cp,lerp:ho,damp:hp,pingpong:up,smoothstep:dp,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:_p,degToRad:Sp,radToDeg:Mp,isPowerOfTwo:xp,ceilPowerOfTwo:vp,floorPowerOfTwo:Ep,setQuaternionFromProperEuler:Tp,normalize:dn,denormalize:rr};class ae{constructor(t=0,e=0){ae.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,n,s,r,o,a,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],x=s[1],M=s[4],v=s[7],S=s[2],E=s[5],y=s[8];return r[0]=o*_+a*x+l*S,r[3]=o*m+a*M+l*E,r[6]=o*g+a*v+l*y,r[1]=c*_+h*x+d*S,r[4]=c*m+h*M+d*E,r[7]=c*g+h*v+d*y,r[2]=u*_+f*x+p*S,r[5]=u*m+f*M+p*E,r[8]=u*g+f*v+p*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($a.makeScale(t,e)),this}rotate(t){return this.premultiply($a.makeRotation(-t)),this}translate(t,e){return this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $a=new ie;function vf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){const i=Ia("canvas");return i.style.display="block",i}const Eh={};function ds(i){i in Eh||(Eh[i]=!0,console.warn(i))}function yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Th=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){const i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Ca:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}const me=wp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ds;class Cp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ds===void 0&&(Ds=Ia("canvas")),Ds.width=t.width,Ds.height=t.height;const n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ds}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ia("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pp=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ja(s[o].image)):r.push(ja(s[o]))}else r=ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ip=0;class gn extends wr{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=Ss,s=Ss,r=di,o=Ms,a=$n,l=Fi,c=gn.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Cr(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ec:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ec:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=hf;gn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,S=(g+1)/2,E=(h+u)/4,y=(d+_)/4,w=(p+m)/4;return M>v&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=y/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lp extends wr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new jc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Lp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ef extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dp extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==p){let m=1-a;const g=l*u+c*f+h*p+d*_,x=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const S=Math.sqrt(M),E=Math.atan2(S,g*x);m=Math.sin(m*E)/S,a=Math.sin(a*E)/S}const v=a*x;if(l=l*m+u*v,c=c*m+f*v,h=h*m+p*v,d=d*m+_*v,m===1-a){const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class et{constructor(t=0,e=0,n=0){et.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new et,yh=new bs;class Bi{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),wo.subVectors(this.max,Hr),Ns.subVectors(t.a,Hr),Os.subVectors(t.b,Hr),Fs.subVectors(t.c,Hr),Wi.subVectors(Os,Ns),zi.subVectors(Fs,Os),is.subVectors(Ns,Fs);let e=[0,-Wi.z,Wi.y,0,-zi.z,zi.y,0,-is.z,is.y,Wi.z,0,-Wi.x,zi.z,0,-zi.x,is.z,0,-is.x,-Wi.y,Wi.x,0,-zi.y,zi.x,0,-is.y,is.x,0];return!tl(e,Ns,Os,Fs,wo)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,Ns,Os,Fs,wo))?!1:(Co.crossVectors(Wi,zi),e=[Co.x,Co.y,Co.z],tl(e,Ns,Os,Fs,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mi=[new et,new et,new et,new et,new et,new et,new et,new et],Vn=new et,Ro=new Bi,Ns=new et,Os=new et,Fs=new et,Wi=new et,zi=new et,is=new et,Hr=new et,wo=new et,Co=new et,ss=new et;function tl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);const a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Np=new Bi,Gr=new et,el=new et;class ei{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);const e=Gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(el)),this.expandByPoint(Gr.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xi=new et,nl=new et,Po=new et,Vi=new et,il=new et,Io=new et,sl=new et;class Tf{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(nl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=Vi.dot(this.direction),l=-Vi.dot(Po),c=Vi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nl).addScaledVector(Po,u),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){il.subVectors(e,t),Io.subVectors(n,t),sl.crossVectors(il,Io);let o=this.direction.dot(sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);const l=a*this.direction.dot(Io.crossVectors(Vi,Io));if(l<0)return null;const c=a*this.direction.dot(il.cross(Vi));if(c<0||l+c>o)return null;const h=-a*Vi.dot(sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,_,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Fp)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Xi.crossVectors(n,bn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Xi.crossVectors(n,bn)),Xi.normalize(),Lo.crossVectors(bn,Xi),s[0]=Xi.x,s[4]=Lo.x,s[8]=bn.x,s[1]=Xi.y,s[5]=Lo.y,s[9]=bn.y,s[2]=Xi.z,s[6]=Lo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],M=n[7],v=n[11],S=n[15],E=s[0],y=s[4],w=s[8],A=s[12],T=s[1],R=s[5],F=s[9],O=s[13],U=s[2],P=s[6],D=s[10],N=s[14],C=s[3],k=s[7],V=s[11],K=s[15];return r[0]=o*E+a*T+l*U+c*C,r[4]=o*y+a*R+l*P+c*k,r[8]=o*w+a*F+l*D+c*V,r[12]=o*A+a*O+l*N+c*K,r[1]=h*E+d*T+u*U+f*C,r[5]=h*y+d*R+u*P+f*k,r[9]=h*w+d*F+u*D+f*V,r[13]=h*A+d*O+u*N+f*K,r[2]=p*E+_*T+m*U+g*C,r[6]=p*y+_*R+m*P+g*k,r[10]=p*w+_*F+m*D+g*V,r[14]=p*A+_*O+m*N+g*K,r[3]=x*E+M*T+v*U+S*C,r[7]=x*y+M*R+v*P+S*k,r[11]=x*w+M*F+v*D+S*V,r[15]=x*A+M*O+v*N+S*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15];return p*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+_*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+g*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=d*m*c-_*u*c+_*l*f-a*m*f-d*l*g+a*u*g,M=p*u*c-h*m*c-p*l*f+o*m*f+h*l*g-o*u*g,v=h*_*c-p*d*c+p*a*f-o*_*f-h*a*g+o*d*g,S=p*d*l-h*_*l-p*a*u+o*_*u+h*a*m-o*d*m,E=e*x+n*M+s*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/E;return t[0]=x*y,t[1]=(_*u*r-d*m*r-_*s*f+n*m*f+d*s*g-n*u*g)*y,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*g+n*l*g)*y,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*y,t[4]=M*y,t[5]=(h*m*r-p*u*r+p*s*f-e*m*f-h*s*g+e*u*g)*y,t[6]=(p*l*r-o*m*r-p*s*c+e*m*c+o*s*g-e*l*g)*y,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*y,t[8]=v*y,t[9]=(p*d*r-h*_*r-p*n*f+e*_*f+h*n*g-e*d*g)*y,t[10]=(o*_*r-p*a*r+p*n*c-e*_*c-o*n*g+e*a*g)*y,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*y,t[12]=S*y,t[13]=(h*_*s-p*d*s+p*n*u-e*_*u-h*n*m+e*d*m)*y,t[14]=(p*a*s-o*_*s-p*n*l+e*_*l+o*n*m-e*a*m)*y,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,_=o*h,m=o*d,g=a*d,x=l*c,M=l*h,v=l*d,S=n.x,E=n.y,y=n.z;return s[0]=(1-(_+g))*S,s[1]=(f+v)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+M)*y,s[9]=(m-x)*y,s[10]=(1-(u+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Bs.set(s[0],s[1],s[2]).length();const o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);const c=1/r,h=1/o,d=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ci){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,p;if(a===Ci)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Pa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ci){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h;let p,_;if(a===Ci)p=(o+r)*d,_=-2*d;else if(a===Pa)p=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bs=new et,Xn=new pe,Op=new et(0,0,0),Fp=new et(1,1,1),Xi=new et,Lo=new et,bn=new et,bh=new pe,Rh=new bs;class mi{constructor(t=0,e=0,n=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Af{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bp=0;const wh=new et,Us=new bs,vi=new pe,Do=new et,Wr=new et,Up=new et,kp=new bs,Ch=new et(1,0,0),Ph=new et(0,1,0),Ih=new et(0,0,1),Lh={type:"added"},Hp={type:"removed"},ks={type:"childadded",child:null},rl={type:"childremoved",child:null};class Tn extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const t=new et,e=new mi,n=new bs,s=new et(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ie}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Wr,Do,this.up):vi.lookAt(Do,Wr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(vi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Tn.DEFAULT_UP=new et(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new et,Ei=new et,ol=new et,Ti=new et,Hs=new et,Gs=new et,Dh=new et,al=new et,ll=new et,cl=new et,hl=new Fe,ul=new Fe,dl=new Fe;class Jn{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),Ei.subVectors(n,e),ol.subVectors(t,e);const o=Yn.dot(Yn),a=Yn.dot(Ei),l=Yn.dot(ol),c=Ei.dot(Ei),h=Ei.dot(ol),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(ul,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),Ei.subVectors(t,e),Yn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Yn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Jn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Hs.subVectors(s,n),Gs.subVectors(r,n),al.subVectors(t,n);const l=Hs.dot(al),c=Gs.dot(al);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);const h=Hs.dot(ll),d=Gs.dot(ll);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hs,o);cl.subVectors(t,r);const f=Hs.dot(cl),p=Gs.dot(cl);if(p>=0&&f<=p)return e.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Gs,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Dh.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Dh,a);const g=1/(m+_+u);return o=_*g,a=u*g,e.copy(n).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},No={h:0,s:0,l:0};function fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=$c(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){const n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return me.fromWorkingColorSpace(ln.copy(this),t),Math.round(ue(ln.r*255,0,255))*65536+Math.round(ue(ln.g*255,0,255))*256+Math.round(ue(ln.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Cn){me.fromWorkingColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(No);const n=ho(Yi.h,No.h,e),s=ho(Yi.s,No.s,e),r=ho(Yi.l,No.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Zt;Zt.NAMES=yf;let Gp=0;class To extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=vs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Xl,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vl&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Va extends To{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new et,Oo=new ae;let Wp=0;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}}class bf extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rf extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Je extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zp=0;const On=new pe,pl=new Tn,Ws=new et,Rn=new Bi,zr=new Bi,Ze=new et;class je extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vf(t)?Rf:bf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Rn.min,zr.min),Rn.expandByPoint(Ze),Ze.addVectors(Rn.max,zr.max),Rn.expandByPoint(Ze)):(Rn.expandByPoint(zr.min),Rn.expandByPoint(zr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ze.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(t,c),Ze.add(Ws)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new et,l[w]=new et;const c=new et,h=new et,d=new et,u=new ae,f=new ae,p=new ae,_=new et,m=new et;function g(w,A,T){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,T),u.fromBufferAttribute(r,w),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),h.sub(c),d.sub(c),f.sub(u),p.sub(u);const R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),a[w].add(_),a[A].add(_),a[T].add(_),l[w].add(m),l[A].add(m),l[T].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,A=x.length;w<A;++w){const T=x[w],R=T.start,F=T.count;for(let O=R,U=R+F;O<U;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new et,v=new et,S=new et,E=new et;function y(w){S.fromBufferAttribute(s,w),E.copy(S);const A=a[w];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),v.crossVectors(E,A);const R=v.dot(l[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,R)}for(let w=0,A=x.length;w<A;++w){const T=x[w],R=T.start,F=T.count;for(let O=R,U=R+F;O<U;O+=3)y(t.getX(O+0)),y(t.getX(O+1)),y(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new et,r=new et,o=new et,a=new et,l=new et,c=new et,h=new et,d=new et;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Pe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nh=new pe,rs=new Tf,Fo=new ei,Oh=new et,Bo=new et,Uo=new et,ko=new et,ml=new et,Ho=new et,Fh=new et,Go=new et;class _t extends Tn{constructor(t=new je,e=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(ml.fromBufferAttribute(d,t),o?Ho.addScaledVector(ml,h):Ho.addScaledVector(ml.sub(e),h))}e.add(Ho)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Fo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Fo,Oh)===null||rs.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,S=M;v<S;v+=3){const E=a.getX(v),y=a.getX(v+1),w=a.getX(v+2);s=Wo(this,g,t,n,c,h,d,E,y,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Wo(this,o,t,n,c,h,d,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,S=M;v<S;v+=3){const E=v,y=v+1,w=v+2;s=Wo(this,g,t,n,c,h,d,E,y,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const x=m,M=m+1,v=m+2;s=Wo(this,o,t,n,c,h,d,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Vp(i,t,e,n,s,r,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ti,a),l===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:i}}function Wo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Bo),i.getVertexPosition(l,Uo),i.getVertexPosition(c,ko);const h=Vp(i,t,e,n,Bo,Uo,ko,Fh);if(h){const d=new et;Jn.getBarycoord(Fh,Bo,Uo,ko,d),s&&(h.uv=Jn.getInterpolatedAttribute(s,a,l,c,d,new ae)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,l,c,d,new ae)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,l,c,d,new et),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new et,materialIndex:0};Jn.getNormal(Bo,Uo,ko,u.normal),h.face=u,h.barycoord=d}return h}class Ao extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function p(_,m,g,x,M,v,S,E,y,w,A){const T=v/y,R=S/w,F=v/2,O=S/2,U=E/2,P=y+1,D=w+1;let N=0,C=0;const k=new et;for(let V=0;V<D;V++){const K=V*R-O;for(let at=0;at<P;at++){const nt=at*T-F;k[_]=nt*x,k[m]=K*M,k[g]=U,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[g]=E>0?1:-1,h.push(k.x,k.y,k.z),d.push(at/y),d.push(1-V/w),N+=1}}for(let V=0;V<w;V++)for(let K=0;K<y;K++){const at=u+K+P*V,nt=u+K+P*(V+1),H=u+(K+1)+P*(V+1),it=u+(K+1)+P*V;l.push(at,nt,it),l.push(nt,H,it),C+=6}a.addGroup(f,C,A),f+=C,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function br(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){const t={};for(let e=0;e<i.length;e++){const n=br(i[e]);for(const s in n)t[s]=n[s]}return t}function Xp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const vo={clone:br,merge:fn};var Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends To{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cf extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new et,Bh=new ae,Uh=new ae;class Wn extends Cf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,Uh),e.subVectors(Uh,Bh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zs=-90,Vs=1;class Zp extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(zs,Vs,t,e);s.layers=this.layers,this.add(s);const r=new Wn(zs,Vs,t,e);r.layers=this.layers,this.add(r);const o=new Wn(zs,Vs,t,e);o.layers=this.layers,this.add(o);const a=new Wn(zs,Vs,t,e);a.layers=this.layers,this.add(a);const l=new Wn(zs,Vs,t,e);l.layers=this.layers,this.add(l);const c=new Wn(zs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Pf extends gn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qp extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ao(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ii});r.uniforms.tEquirect.value=e;const o=new _t(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=di),new Zp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class he extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jp={type:"move"};class gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class kh extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $p extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=In,h=In,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class We extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xs=new pe,Hh=new pe,zo=[],Gh=new Bi,jp=new pe,Vr=new _t,Xr=new ei;class Pc extends _t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new We(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Gh.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Gh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Xr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Hh.multiplyMatrices(n,Xs),Vr.matrixWorld=Hh,Vr.raycast(t,zo);for(let o=0,a=zo.length;o<a;o++){const l=zo[o];l.instanceId=r,l.object=this,e.push(l)}zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new We(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $p(new Float32Array(s*this.count),s,this.count,Kc,fi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _l=new et,Qp=new et,tm=new ie;class fs{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=_l.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const os=new ei,Vo=new et;class If{constructor(t=new fs,e=new fs,n=new fs,s=new fs,r=new fs,o=new fs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],_=s[10],m=s[11],g=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,m-f,v-g).normalize(),n[1].setComponents(l+r,u+c,m+f,v+g).normalize(),n[2].setComponents(l+o,u+h,m+p,v+x).normalize(),n[3].setComponents(l-o,u-h,m-p,v-x).normalize(),n[4].setComponents(l-a,u-d,m-_,v-M).normalize(),e===Ci)n[5].setComponents(l+a,u+d,m+_,v+M).normalize();else if(e===Pa)n[5].setComponents(a,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class em extends To{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wh=new pe,Ic=new Tf,Xo=new ei,Yo=new et;class nm extends Tn{constructor(t=new je,e=new em){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Wh.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(Wh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,_=f;p<_;p++){const m=c.getX(p);Yo.fromBufferAttribute(d,m),zh(Yo,m,l,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,_=f;p<_;p++)Yo.fromBufferAttribute(d,p),zh(Yo,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zh(i,t,e,n,s,r,o){const a=Ic.distanceSqToPoint(i);if(a<e){const l=new et;Ic.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Lf extends gn{constructor(t,e,n,s,r,o,a,l,c,h=dr){if(h!==dr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===dr&&(n=Ts),n===void 0&&h===Ar&&(n=Tr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pr extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const x=g*u-o;for(let M=0;M<c;M++){const v=M*d-r;p.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const M=x+c*g,v=x+c*(g+1),S=x+1+c*(g+1),E=x+1+c*g;f.push(M,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.width,t.height,t.widthSegments,t.heightSegments)}}class im extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sm extends To{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rm extends To{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Qc extends Cf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yo extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class om extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class am{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Vh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Vh(){return performance.now()}function Xh(i,t,e,n){const s=lm(n);switch(e){case pf:return i*t;case gf:return i*t;case _f:return i*t*2;case Kc:return i*t/s.components*s.byteLength;case Zc:return i*t/s.components*s.byteLength;case Sf:return i*t*2/s.components*s.byteLength;case qc:return i*t*2/s.components*s.byteLength;case mf:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Jc:return i*t*4/s.components*s.byteLength;case Sa:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ea:case Ac:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mf:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(i){switch(i){case Fi:case uf:return{byteLength:1,components:1};case Mo:case df:case Di:return{byteLength:2,components:1};case Xc:case Yc:return{byteLength:2,components:4};case Ts:case Vc:case fi:return{byteLength:4,components:1};case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Df(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,lg=`struct PhysicalMaterial {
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
}`,cg=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,S_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,R_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,C_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,D_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,F_=`#define TOON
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
}`,B_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,H_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:Sm,batching_vertex:Mm,begin_vertex:xm,beginnormal_vertex:vm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:ym,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:wm,color_fragment:Cm,color_pars_fragment:Pm,color_pars_vertex:Im,color_vertex:Lm,common:Dm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Fm,displacementmap_vertex:Bm,emissivemap_fragment:Um,emissivemap_pars_fragment:km,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:zm,envmap_pars_fragment:Vm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:ng,envmap_vertex:Ym,fog_vertex:Km,fog_pars_vertex:Zm,fog_fragment:qm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:tg,lights_pars_begin:eg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:og,lights_physical_fragment:ag,lights_physical_pars_fragment:lg,lights_fragment_begin:cg,lights_fragment_maps:hg,lights_fragment_end:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:_g,map_particle_fragment:Sg,map_particle_pars_fragment:Mg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:vg,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:yg,morphtarget_vertex:bg,normal_fragment_begin:Rg,normal_fragment_maps:wg,normal_pars_fragment:Cg,normal_pars_vertex:Pg,normal_vertex:Ig,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Fg,opaque_fragment:Bg,packing:Ug,premultiplied_alpha_fragment:kg,project_vertex:Hg,dithering_fragment:Gg,dithering_pars_fragment:Wg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Zg,skinbase_vertex:qg,skinning_pars_vertex:Jg,skinning_vertex:$g,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:d_,cube_vert:f_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distanceRGBA_vert:__,distanceRGBA_frag:S_,equirect_vert:M_,equirect_frag:x_,linedashed_vert:v_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:y_,meshlambert_frag:b_,meshmatcap_vert:R_,meshmatcap_frag:w_,meshnormal_vert:C_,meshnormal_frag:P_,meshphong_vert:I_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:O_,meshtoon_frag:F_,points_vert:B_,points_frag:U_,shadow_vert:k_,shadow_frag:H_,sprite_vert:G_,sprite_frag:W_},Nt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},hi={basic:{uniforms:fn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:fn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:fn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:fn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:fn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:fn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:fn([Nt.points,Nt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:fn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:fn([Nt.common,Nt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:fn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:fn([Nt.sprite,Nt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:fn([Nt.common,Nt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:fn([Nt.lights,Nt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};hi.physical={uniforms:fn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Ko={r:0,b:0,g:0},as=new mi,z_=new pe;function V_(i,t,e,n,s,r,o){const a=new Zt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const S=p(M);S===null?g(a,l):S&&S.isColor&&(g(S,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const S=p(v);S&&(S.isCubeTexture||S.mapping===za)?(h===void 0&&(h=new _t(new Ao(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:br(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(v.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(as)),h.material.toneMapped=me.getTransfer(S.colorSpace)!==Me,(d!==S||u!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,u=S.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new _t(new Pr(2,2),new Be({name:"BackgroundMaterial",uniforms:br(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=me.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,v){M.getRGB(Ko,wf(i)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:_,addToRenderList:m,dispose:x}}function X_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(T,R,F,O,U){let P=!1;const D=d(O,F,R);r!==D&&(r=D,c(r.object)),P=f(T,O,F,U),P&&p(T,O,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(T,R,F,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function d(T,R,F){const O=F.wireframe===!0;let U=n[T.id];U===void 0&&(U={},n[T.id]=U);let P=U[R.id];P===void 0&&(P={},U[R.id]=P);let D=P[O];return D===void 0&&(D=u(l()),P[O]=D),D}function u(T){const R=[],F=[],O=[];for(let U=0;U<e;U++)R[U]=0,F[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:O,object:T,attributes:{},index:null}}function f(T,R,F,O){const U=r.attributes,P=R.attributes;let D=0;const N=F.getAttributes();for(const C in N)if(N[C].location>=0){const V=U[C];let K=P[C];if(K===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),V===void 0||V.attribute!==K||K&&V.data!==K.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function p(T,R,F,O){const U={},P=R.attributes;let D=0;const N=F.getAttributes();for(const C in N)if(N[C].location>=0){let V=P[C];V===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(V=T.instanceColor));const K={};K.attribute=V,V&&V.data&&(K.data=V.data),U[C]=K,D++}r.attributes=U,r.attributesNum=D,r.index=O}function _(){const T=r.newAttributes;for(let R=0,F=T.length;R<F;R++)T[R]=0}function m(T){g(T,0)}function g(T,R){const F=r.newAttributes,O=r.enabledAttributes,U=r.attributeDivisors;F[T]=1,O[T]===0&&(i.enableVertexAttribArray(T),O[T]=1),U[T]!==R&&(i.vertexAttribDivisor(T,R),U[T]=R)}function x(){const T=r.newAttributes,R=r.enabledAttributes;for(let F=0,O=R.length;F<O;F++)R[F]!==T[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function M(T,R,F,O,U,P,D){D===!0?i.vertexAttribIPointer(T,R,F,U,P):i.vertexAttribPointer(T,R,F,O,U,P)}function v(T,R,F,O){_();const U=O.attributes,P=F.getAttributes(),D=R.defaultAttributeValues;for(const N in P){const C=P[N];if(C.location>=0){let k=U[N];if(k===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){const V=k.normalized,K=k.itemSize,at=t.get(k);if(at===void 0)continue;const nt=at.buffer,H=at.type,it=at.bytesPerElement,ct=H===i.INT||H===i.UNSIGNED_INT||k.gpuType===Vc;if(k.isInterleavedBufferAttribute){const ot=k.data,dt=ot.stride,Ct=k.offset;if(ot.isInstancedInterleavedBuffer){for(let xt=0;xt<C.locationSize;xt++)g(C.location+xt,ot.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<C.locationSize;xt++)m(C.location+xt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let xt=0;xt<C.locationSize;xt++)M(C.location+xt,K/C.locationSize,H,V,dt*it,(Ct+K/C.locationSize*xt)*it,ct)}else{if(k.isInstancedBufferAttribute){for(let ot=0;ot<C.locationSize;ot++)g(C.location+ot,k.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ot=0;ot<C.locationSize;ot++)m(C.location+ot);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ot=0;ot<C.locationSize;ot++)M(C.location+ot,K/C.locationSize,H,V,K*it,K/C.locationSize*ot*it,ct)}}else if(D!==void 0){const V=D[N];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(C.location,V);break;case 3:i.vertexAttrib3fv(C.location,V);break;case 4:i.vertexAttrib4fv(C.location,V);break;default:i.vertexAttrib1fv(C.location,V)}}}}x()}function S(){w();for(const T in n){const R=n[T];for(const F in R){const O=R[F];for(const U in O)h(O[U].object),delete O[U];delete R[F]}delete n[T]}}function E(T){if(n[T.id]===void 0)return;const R=n[T.id];for(const F in R){const O=R[F];for(const U in O)h(O[U].object),delete O[U];delete R[F]}delete n[T.id]}function y(T){for(const R in n){const F=n[R];if(F[T.id]===void 0)continue;const O=F[T.id];for(const U in O)h(O[U].object),delete O[U];delete F[T.id]}}function w(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Y_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_]*u[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function K_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==$n&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const w=y===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Fi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==fi&&!w)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function Z_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new fs,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,M=x*4;let v=g.clippingState||null;l.value=v,v=h(p,u,M,f);for(let S=0;S!==M;++S)v[S]=e[S];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function q_(i){let t=new WeakMap;function e(o,a){return a===Ql?o.mapping=vr:a===tc&&(o.mapping=Er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ql||a===tc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new qp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const lr=4,Yh=[.125,.215,.35,.446,.526,.582],gs=20,Sl=new Qc,Kh=new Zt;let Ml=null,xl=0,vl=0,El=!1;const ps=(1+Math.sqrt(5))/2,Ys=1/ps,Zh=[new et(-ps,Ys,0),new et(ps,Ys,0),new et(-Ys,0,ps),new et(Ys,0,ps),new et(0,ps,-Ys),new et(0,ps,Ys),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],J_=new et;class qh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=J_}=r;Ml=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ml,xl,vl),this._renderer.xr.enabled=El,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ml=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Di,format:$n,colorSpace:yr,depthBuffer:!1},s=Jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$_(r)),this._blurMaterial=j_(r,t,e)}return s}_compileMaterial(t){const e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,n,s,r){const l=new Wn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Kh),d.toneMapping=Li,d.autoClear=!1;const p=new Va({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),_=new _t(new Ao,p);let m=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,m=!0):(p.color.copy(Kh),m=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const v=this._cubeSize;Zo(s,M*v,x>2?v:0,v,v),d.setRenderTarget(s),m&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===vr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Zo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zh[(s-r-1)%Zh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new _t(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gs-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);const g=[];let x=0;for(let y=0;y<gs;++y){const w=y/_,A=Math.exp(-w*w/2);g.push(A),y===0?x+=A:y<m&&(x+=2*A)}for(let y=0;y<g.length;y++)g[y]=g[y]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;const v=this._sizeLods[s],S=3*v*(s>M-lr?s-M+lr:0),E=4*(this._cubeSize-v);Zo(e,S,E,3*v,2*v),l.setRenderTarget(e),l.render(d,Sl)}}function $_(i){const t=[],e=[],n=[];let s=i;const r=i-lr+1+Yh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-lr?l=Yh[o-i+lr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,_=3,m=2,g=1,x=new Float32Array(_*p*f),M=new Float32Array(m*p*f),v=new Float32Array(g*p*f);for(let E=0;E<f;E++){const y=E%3*2/3-1,w=E>2?0:-1,A=[y,w,0,y+2/3,w,0,y+2/3,w+1,0,y,w,0,y+2/3,w+1,0,y,w+1,0];x.set(A,_*p*E),M.set(u,m*p*E);const T=[E,E,E,E,E,E];v.set(T,g*p*E)}const S=new je;S.setAttribute("position",new Pe(x,_)),S.setAttribute("uv",new Pe(M,m)),S.setAttribute("faceIndex",new Pe(v,g)),t.push(S),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jh(i,t,e){const n=new Qn(i,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function j_(i,t,e){const n=new Float32Array(gs),s=new et(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function $h(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function jh(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function th(){return`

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
	`}function Q_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ql||l===tc,h=l===vr||l===Er;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new qh(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new qh(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function t1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e1(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,p=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const S=x[M+0],E=x[M+1],y=x[M+2];u.push(S,E,E,y,y,S)}}else if(p!==void 0){const x=p.array;_=p.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const S=M+0,E=M+1,y=M+2;u.push(S,E,E,y,y,S)}}else return;const m=new(vf(u)?Rf:bf)(u,1);m.version=_;const g=r.get(d);g&&t.remove(g),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function n1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function d(u,f,p,_){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/o,f[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,p);let g=0;for(let x=0;x<p;x++)g+=f[x]*_[x];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function i1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s1(i,t,e){const n=new WeakMap,s=new Fe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let T=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var f=T;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let S=a.attributes.position.count*v,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*E*4*d),w=new Ef(y,S,E,d);w.type=fi,w.needsUpdate=!0;const A=v*4;for(let R=0;R<d;R++){const F=g[R],O=x[R],U=M[R],P=S*E*4*R;for(let D=0;D<F.count;D++){const N=D*A;p===!0&&(s.fromBufferAttribute(F,D),y[P+N+0]=s.x,y[P+N+1]=s.y,y[P+N+2]=s.z,y[P+N+3]=0),_===!0&&(s.fromBufferAttribute(O,D),y[P+N+4]=s.x,y[P+N+5]=s.y,y[P+N+6]=s.z,y[P+N+7]=0),m===!0&&(s.fromBufferAttribute(U,D),y[P+N+8]=s.x,y[P+N+9]=s.y,y[P+N+10]=s.z,y[P+N+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new ae(S,E)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function r1(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Nf=new gn,Qh=new Lf(1,1),Of=new Ef,Ff=new Dp,Bf=new Pf,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Ir(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xa(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function l1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function h1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Ye(e,n)}}function u1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Ye(e,n)}}function d1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Ye(e,n)}}function f1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function p1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function m1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function g1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function _1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function M1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function x1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function v1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=xf,r=Qh):r=Nf,e.setTexture2D(t||r,s)}function E1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ff,s)}function T1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bf,s)}function A1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function y1(i){switch(i){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return _1;case 36294:return S1;case 36295:return M1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function b1(i,t){i.uniform1fv(this.addr,t)}function R1(i,t){const e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function w1(i,t){const e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function C1(i,t){const e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function P1(i,t){const e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I1(i,t){const e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L1(i,t){const e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function D1(i,t){i.uniform1iv(this.addr,t)}function N1(i,t){i.uniform2iv(this.addr,t)}function O1(i,t){i.uniform3iv(this.addr,t)}function F1(i,t){i.uniform4iv(this.addr,t)}function B1(i,t){i.uniform1uiv(this.addr,t)}function U1(i,t){i.uniform2uiv(this.addr,t)}function k1(i,t){i.uniform3uiv(this.addr,t)}function H1(i,t){i.uniform4uiv(this.addr,t)}function G1(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nf,r[o])}function W1(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ff,r[o])}function z1(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bf,r[o])}function V1(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function X1(i){switch(i){case 5126:return b1;case 35664:return R1;case 35665:return w1;case 35666:return C1;case 35674:return P1;case 35675:return I1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return N1;case 35668:case 35672:return O1;case 35669:case 35673:return F1;case 5125:return B1;case 36294:return U1;case 36295:return k1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return V1}}class Y1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y1(e.type)}}class K1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X1(e.type)}}class Z1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Tl=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function q1(i,t,e){const n=i.name,s=n.length;for(Tl.lastIndex=0;;){const r=Tl.exec(n),o=Tl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ru(e,c===void 0?new Y1(a,i,t):new K1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Z1(a),ru(e,d)),e=d}}}class Ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);q1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ou(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const J1=37297;let $1=0;function j1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const au=new ie;function Q1(i){me._getMatrix(au,me.workingColorSpace,i);const t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+j1(i.getShaderSource(t),o)}else return s}function tS(i,t){const e=Q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function eS(i,t){let e;switch(t){case nf:e="Linear";break;case sf:e="Reinhard";break;case rf:e="Cineon";break;case of:e="ACESFilmic";break;case lf:e="AgX";break;case cf:e="Neutral";break;case af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qo=new et;function nS(){me.getLuminanceCoefficients(qo);const i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function sS(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rS(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function oo(i){return i!==""}function cu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const oS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(oS,lS)}const aS=new Map;function lS(i,t){let e=re[t];if(e===void 0){const n=aS.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}const cS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(cS,hS)}function hS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function uS(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===L0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function dS(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case Er:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fS(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Er:t="ENVMAP_MODE_REFRACTION";break}return t}function pS(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ef:t="ENVMAP_BLENDING_MULTIPLY";break;case Z0:t="ENVMAP_BLENDING_MIX";break;case q0:t="ENVMAP_BLENDING_ADD";break}return t}function mS(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gS(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=uS(e),c=dS(e),h=fS(e),d=pS(e),u=mS(e),f=iS(e),p=sS(r),_=s.createProgram();let m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oo).join(`
`),g.length>0&&(g+=`
`)):(m=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),g=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?re.tonemapping_pars_fragment:"",e.toneMapping!==Li?eS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,tS("linearToOutputTexel",e.outputColorSpace),nS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=Lc(o),o=cu(o,e),o=hu(o,e),a=Lc(a),a=cu(a,e),a=hu(a,e),o=uu(o),a=uu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ts?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ts?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=x+m+o,v=x+g+a,S=ou(s,s.VERTEX_SHADER,M),E=ou(s,s.FRAGMENT_SHADER,v);s.attachShader(_,S),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(R){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(S).trim(),U=s.getShaderInfoLog(E).trim();let P=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,E);else{const N=lu(s,S,"vertex"),C=lu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+N+`
`+C)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||U==="")&&(D=!1);D&&(R.diagnostics={runnable:P,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:U,prefix:g}})}s.deleteShader(S),s.deleteShader(E),w=new Ta(s,_),A=rS(s,_)}let w;this.getUniforms=function(){return w===void 0&&y(this),w};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,J1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let _S=0;class SS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new MS(t),e.set(t,n)),n}}class MS{constructor(t){this.id=_S++,this.code=t,this.usedTimes=0}}function xS(i,t,e,n,s,r,o){const a=new Af,l=new SS,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,T,R,F,O){const U=F.fog,P=O.geometry,D=A.isMeshStandardMaterial?F.environment:null,N=(A.isMeshStandardMaterial?e:t).get(A.envMap||D),C=N&&N.mapping===za?N.image.height:null,k=p[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));const V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=V!==void 0?V.length:0;let at=0;P.morphAttributes.position!==void 0&&(at=1),P.morphAttributes.normal!==void 0&&(at=2),P.morphAttributes.color!==void 0&&(at=3);let nt,H,it,ct;if(k){const ge=hi[k];nt=ge.vertexShader,H=ge.fragmentShader}else nt=A.vertexShader,H=A.fragmentShader,l.update(A),it=l.getVertexShaderID(A),ct=l.getFragmentShaderID(A);const ot=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ct=O.isInstancedMesh===!0,xt=O.isBatchedMesh===!0,It=!!A.map,mt=!!A.matcap,wt=!!N,B=!!A.aoMap,Pt=!!A.lightMap,At=!!A.bumpMap,St=!!A.normalMap,Y=!!A.displacementMap,j=!!A.emissiveMap,$=!!A.metalnessMap,I=!!A.roughnessMap,b=A.anisotropy>0,G=A.clearcoat>0,z=A.dispersion>0,Z=A.iridescence>0,q=A.sheen>0,vt=A.transmission>0,pt=b&&!!A.anisotropyMap,gt=G&&!!A.clearcoatMap,Tt=G&&!!A.clearcoatNormalMap,lt=G&&!!A.clearcoatRoughnessMap,yt=Z&&!!A.iridescenceMap,kt=Z&&!!A.iridescenceThicknessMap,Wt=q&&!!A.sheenColorMap,Lt=q&&!!A.sheenRoughnessMap,zt=!!A.specularMap,qt=!!A.specularColorMap,ee=!!A.specularIntensityMap,W=vt&&!!A.transmissionMap,bt=vt&&!!A.thicknessMap,ht=!!A.gradientMap,ft=!!A.alphaMap,Bt=A.alphaTest>0,Ot=!!A.alphaHash,Qt=!!A.extensions;let ve=Li;A.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ve=i.toneMapping);const Ue={shaderID:k,shaderType:A.type,shaderName:A.name,vertexShader:nt,fragmentShader:H,defines:A.defines,customVertexShaderID:it,customFragmentShaderID:ct,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:xt,batchingColor:xt&&O._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&O.instanceColor!==null,instancingMorph:Ct&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:yr,alphaToCoverage:!!A.alphaToCoverage,map:It,matcap:mt,envMap:wt,envMapMode:wt&&N.mapping,envMapCubeUVHeight:C,aoMap:B,lightMap:Pt,bumpMap:At,normalMap:St,displacementMap:u&&Y,emissiveMap:j,normalMapObjectSpace:St&&A.normalMapType===tp,normalMapTangentSpace:St&&A.normalMapType===Q0,metalnessMap:$,roughnessMap:I,anisotropy:b,anisotropyMap:pt,clearcoat:G,clearcoatMap:gt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:lt,dispersion:z,iridescence:Z,iridescenceMap:yt,iridescenceThicknessMap:kt,sheen:q,sheenColorMap:Wt,sheenRoughnessMap:Lt,specularMap:zt,specularColorMap:qt,specularIntensityMap:ee,transmission:vt,transmissionMap:W,thicknessMap:bt,gradientMap:ht,opaque:A.transparent===!1&&A.blending===vs&&A.alphaToCoverage===!1,alphaMap:ft,alphaTest:Bt,alphaHash:Ot,combine:A.combine,mapUv:It&&_(A.map.channel),aoMapUv:B&&_(A.aoMap.channel),lightMapUv:Pt&&_(A.lightMap.channel),bumpMapUv:At&&_(A.bumpMap.channel),normalMapUv:St&&_(A.normalMap.channel),displacementMapUv:Y&&_(A.displacementMap.channel),emissiveMapUv:j&&_(A.emissiveMap.channel),metalnessMapUv:$&&_(A.metalnessMap.channel),roughnessMapUv:I&&_(A.roughnessMap.channel),anisotropyMapUv:pt&&_(A.anisotropyMap.channel),clearcoatMapUv:gt&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(A.sheenRoughnessMap.channel),specularMapUv:zt&&_(A.specularMap.channel),specularColorMapUv:qt&&_(A.specularColorMap.channel),specularIntensityMapUv:ee&&_(A.specularIntensityMap.channel),transmissionMapUv:W&&_(A.transmissionMap.channel),thicknessMapUv:bt&&_(A.thicknessMap.channel),alphaMapUv:ft&&_(A.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(St||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(It||ft),fog:!!U,useFog:A.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:dt,skinning:O.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:at,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:It&&A.map.isVideoTexture===!0&&me.getTransfer(A.map.colorSpace)===Me,decodeVideoTextureEmissive:j&&A.emissiveMap.isVideoTexture===!0&&me.getTransfer(A.emissiveMap.colorSpace)===Me,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pn,flipSided:A.side===mn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Qt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&A.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function g(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const R in A.defines)T.push(R),T.push(A.defines[R]);return A.isRawShaderMaterial===!1&&(x(T,A),M(T,A),T.push(i.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function x(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function M(A,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){const T=p[A.type];let R;if(T){const F=hi[T];R=vo.clone(F.uniforms)}else R=A.uniforms;return R}function S(A,T){let R;for(let F=0,O=h.length;F<O;F++){const U=h[F];if(U.cacheKey===T){R=U,++R.usedTimes;break}}return R===void 0&&(R=new gS(i,T,A,r),h.push(R)),R}function E(A){if(--A.usedTimes===0){const T=h.indexOf(A);h[T]=h[h.length-1],h.pop(),A.destroy()}}function y(A){l.remove(A)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:y,programs:h,dispose:w}}function vS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ES(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,p,_,m){let g=i[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:_,group:m},i[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=f,g.groupOrder=p,g.renderOrder=d.renderOrder,g.z=_,g.group=m),t++,g}function a(d,u,f,p,_,m){const g=o(d,u,f,p,_,m);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(d,u,f,p,_,m){const g=o(d,u,f,p,_,m);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function c(d,u){e.length>1&&e.sort(d||ES),n.length>1&&n.sort(u||fu),s.length>1&&s.sort(u||fu)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function TS(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new pu,i.set(n,[o])):s>=r.length?(o=new pu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function AS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new et,color:new Zt};break;case"SpotLight":e={position:new et,direction:new et,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new et,halfWidth:new et,halfHeight:new et};break}return i[t.id]=e,e}}}function yS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let bS=0;function RS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wS(i){const t=new AS,e=yS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new et);const s=new et,r=new pe,o=new pe;function a(c){let h=0,d=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,x=0,M=0,v=0,S=0,E=0,y=0;c.sort(RS);for(let A=0,T=c.length;A<T;A++){const R=c[A],F=R.color,O=R.intensity,U=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=F.r*O,d+=F.g*O,u+=F.b*O;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],O);y++}else if(R.isDirectionalLight){const D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const N=R.shadow,C=e.get(R);C.shadowIntensity=N.intensity,C.shadowBias=N.bias,C.shadowNormalBias=N.normalBias,C.shadowRadius=N.radius,C.shadowMapSize=N.mapSize,n.directionalShadow[f]=C,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=D,f++}else if(R.isSpotLight){const D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(F).multiplyScalar(O),D.distance=U,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[_]=D;const N=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,N.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=N.matrix,R.castShadow){const C=e.get(R);C.shadowIntensity=N.intensity,C.shadowBias=N.bias,C.shadowNormalBias=N.normalBias,C.shadowRadius=N.radius,C.shadowMapSize=N.mapSize,n.spotShadow[_]=C,n.spotShadowMap[_]=P,v++}_++}else if(R.isRectAreaLight){const D=t.get(R);D.color.copy(F).multiplyScalar(O),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=D,m++}else if(R.isPointLight){const D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){const N=R.shadow,C=e.get(R);C.shadowIntensity=N.intensity,C.shadowBias=N.bias,C.shadowNormalBias=N.normalBias,C.shadowRadius=N.radius,C.shadowMapSize=N.mapSize,C.shadowCameraNear=N.camera.near,C.shadowCameraFar=N.camera.far,n.pointShadow[p]=C,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=D,p++}else if(R.isHemisphereLight){const D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(O),D.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[g]=D,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==f||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==g||w.numDirectionalShadows!==x||w.numPointShadows!==M||w.numSpotShadows!==v||w.numSpotMaps!==S||w.numLightProbes!==y)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=y,w.directionalLength=f,w.pointLength=p,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=g,w.numDirectionalShadows=x,w.numPointShadows=M,w.numSpotShadows=v,w.numSpotMaps=S,w.numLightProbes=y,n.version=bS++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0;const m=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const M=c[g];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function mu(i){const t=new wS(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function CS(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new mu(i),t.set(s,[a])):r>=o.length?(a=new mu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const PS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IS=`uniform sampler2D shadow_pass;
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
}`;function LS(i,t,e){let n=new If;const s=new ae,r=new ae,o=new Fe,a=new sm({depthPacking:j0}),l=new rm,c={},h=e.maxTextureSize,d={[ti]:mn,[mn]:ti,[Pn]:Pn},u=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:PS,fragmentShader:IS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new je;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _t(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tf;let g=this.type;this.render=function(E,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const A=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ii),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=g!==bi&&this.type===bi,U=g===bi&&this.type!==bi;for(let P=0,D=E.length;P<D;P++){const N=E[P],C=N.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const k=C.getFrameExtents();if(s.multiply(k),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,C.mapSize.y=r.y)),C.map===null||O===!0||U===!0){const K=this.type!==bi?{minFilter:In,magFilter:In}:{};C.map!==null&&C.map.dispose(),C.map=new Qn(s.x,s.y,K),C.map.texture.name=N.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();const V=C.getViewportCount();for(let K=0;K<V;K++){const at=C.getViewport(K);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),F.viewport(o),C.updateMatrices(N,K),n=C.getFrustum(),v(y,w,C.camera,N,this.type)}C.isPointLightShadow!==!0&&this.type===bi&&x(C,w),C.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,T,R)};function x(E,y){const w=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,w,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,w,f,_,null)}function M(E,y,w,A){let T=null;const R=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)T=R;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const F=T.uuid,O=y.uuid;let U=c[F];U===void 0&&(U={},c[F]=U);let P=U[O];P===void 0&&(P=T.clone(),U[O]=P,y.addEventListener("dispose",S)),T=P}if(T.visible=y.visible,T.wireframe=y.wireframe,A===bi?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:d[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const F=i.properties.get(T);F.light=w}return T}function v(E,y,w,A,T){if(E.visible===!1)return;if(E.layers.test(y.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===bi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const O=t.update(E),U=E.material;if(Array.isArray(U)){const P=O.groups;for(let D=0,N=P.length;D<N;D++){const C=P[D],k=U[C.materialIndex];if(k&&k.visible){const V=M(E,k,A,T);E.onBeforeShadow(i,E,y,w,O,V,C),i.renderBufferDirect(w,null,O,V,E,C),E.onAfterShadow(i,E,y,w,O,V,C)}}}else if(U.visible){const P=M(E,U,A,T);E.onBeforeShadow(i,E,y,w,O,P,null),i.renderBufferDirect(w,null,O,P,E,null),E.onAfterShadow(i,E,y,w,O,P,null)}}const F=E.children;for(let O=0,U=F.length;O<U;O++)v(F[O],y,w,A,T)}function S(E){E.target.removeEventListener("dispose",S);for(const w in c){const A=c[w],T=E.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const DS={[Yl]:Kl,[Zl]:$l,[ql]:jl,[xr]:Jl,[Kl]:Yl,[$l]:Zl,[jl]:ql,[Jl]:xr};function NS(i,t){function e(){let W=!1;const bt=new Fe;let ht=null;const ft=new Fe(0,0,0,0);return{setMask:function(Bt){ht!==Bt&&!W&&(i.colorMask(Bt,Bt,Bt,Bt),ht=Bt)},setLocked:function(Bt){W=Bt},setClear:function(Bt,Ot,Qt,ve,Ue){Ue===!0&&(Bt*=ve,Ot*=ve,Qt*=ve),bt.set(Bt,Ot,Qt,ve),ft.equals(bt)===!1&&(i.clearColor(Bt,Ot,Qt,ve),ft.copy(bt))},reset:function(){W=!1,ht=null,ft.set(-1,0,0,0)}}}function n(){let W=!1,bt=!1,ht=null,ft=null,Bt=null;return{setReversed:function(Ot){if(bt!==Ot){const Qt=t.get("EXT_clip_control");bt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const ve=Bt;Bt=null,this.setClear(ve)}bt=Ot},getReversed:function(){return bt},setTest:function(Ot){Ot?ot(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Ot){ht!==Ot&&!W&&(i.depthMask(Ot),ht=Ot)},setFunc:function(Ot){if(bt&&(Ot=DS[Ot]),ft!==Ot){switch(Ot){case Yl:i.depthFunc(i.NEVER);break;case Kl:i.depthFunc(i.ALWAYS);break;case Zl:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case ql:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Ot}},setLocked:function(Ot){W=Ot},setClear:function(Ot){Bt!==Ot&&(bt&&(Ot=1-Ot),i.clearDepth(Ot),Bt=Ot)},reset:function(){W=!1,ht=null,ft=null,Bt=null,bt=!1}}}function s(){let W=!1,bt=null,ht=null,ft=null,Bt=null,Ot=null,Qt=null,ve=null,Ue=null;return{setTest:function(ge){W||(ge?ot(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ge){bt!==ge&&!W&&(i.stencilMask(ge),bt=ge)},setFunc:function(ge,An,Qe){(ht!==ge||ft!==An||Bt!==Qe)&&(i.stencilFunc(ge,An,Qe),ht=ge,ft=An,Bt=Qe)},setOp:function(ge,An,Qe){(Ot!==ge||Qt!==An||ve!==Qe)&&(i.stencilOp(ge,An,Qe),Ot=ge,Qt=An,ve=Qe)},setLocked:function(ge){W=ge},setClear:function(ge){Ue!==ge&&(i.clearStencil(ge),Ue=ge)},reset:function(){W=!1,bt=null,ht=null,ft=null,Bt=null,Ot=null,Qt=null,ve=null,Ue=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],p=null,_=!1,m=null,g=null,x=null,M=null,v=null,S=null,E=null,y=new Zt(0,0,0),w=0,A=!1,T=null,R=null,F=null,O=null,U=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,N=0;const C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(C)[1]),D=N>=1):C.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),D=N>=2);let k=null,V={};const K=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),nt=new Fe().fromArray(K),H=new Fe().fromArray(at);function it(W,bt,ht,ft){const Bt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(W,Ot),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<ht;Qt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(bt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ot}const ct={};ct[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(xr),At(!1),St(gh),ot(i.CULL_FACE),B(Ii);function ot(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function dt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Ct(W,bt){return d[W]!==bt?(i.bindFramebuffer(W,bt),d[W]=bt,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function xt(W,bt){let ht=f,ft=!1;if(W){ht=u.get(bt),ht===void 0&&(ht=[],u.set(bt,ht));const Bt=W.textures;if(ht.length!==Bt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,Qt=Bt.length;Ot<Qt;Ot++)ht[Ot]=i.COLOR_ATTACHMENT0+Ot;ht.length=Bt.length,ft=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ht)}function It(W){return p!==W?(i.useProgram(W),p=W,!0):!1}const mt={[ms]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[N0]:i.FUNC_REVERSE_SUBTRACT};mt[O0]=i.MIN,mt[So]=i.MAX;const wt={[F0]:i.ZERO,[wi]:i.ONE,[B0]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[z0]:i.SRC_ALPHA_SATURATE,[G0]:i.DST_COLOR,[k0]:i.DST_ALPHA,[U0]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[W0]:i.ONE_MINUS_DST_COLOR,[H0]:i.ONE_MINUS_DST_ALPHA,[V0]:i.CONSTANT_COLOR,[X0]:i.ONE_MINUS_CONSTANT_COLOR,[Y0]:i.CONSTANT_ALPHA,[K0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(W,bt,ht,ft,Bt,Ot,Qt,ve,Ue,ge){if(W===Ii){_===!0&&(dt(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),W!==zc){if(W!==m||ge!==A){if((g!==ms||v!==ms)&&(i.blendEquation(i.FUNC_ADD),g=ms,v=ms),ge)switch(W){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}x=null,M=null,S=null,E=null,y.set(0,0,0),w=0,m=W,A=ge}return}Bt=Bt||bt,Ot=Ot||ht,Qt=Qt||ft,(bt!==g||Bt!==v)&&(i.blendEquationSeparate(mt[bt],mt[Bt]),g=bt,v=Bt),(ht!==x||ft!==M||Ot!==S||Qt!==E)&&(i.blendFuncSeparate(wt[ht],wt[ft],wt[Ot],wt[Qt]),x=ht,M=ft,S=Ot,E=Qt),(ve.equals(y)===!1||Ue!==w)&&(i.blendColor(ve.r,ve.g,ve.b,Ue),y.copy(ve),w=Ue),m=W,A=!1}function Pt(W,bt){W.side===Pn?dt(i.CULL_FACE):ot(i.CULL_FACE);let ht=W.side===mn;bt&&(ht=!ht),At(ht),W.blending===vs&&W.transparent===!1?B(Ii):B(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const ft=W.stencilWrite;a.setTest(ft),ft&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),j(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(W){T!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),T=W)}function St(W){W!==P0?(ot(i.CULL_FACE),W!==R&&(W===gh?i.cullFace(i.BACK):W===I0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=W}function Y(W){W!==F&&(D&&i.lineWidth(W),F=W)}function j(W,bt,ht){W?(ot(i.POLYGON_OFFSET_FILL),(O!==bt||U!==ht)&&(i.polygonOffset(bt,ht),O=bt,U=ht)):dt(i.POLYGON_OFFSET_FILL)}function $(W){W?ot(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function I(W){W===void 0&&(W=i.TEXTURE0+P-1),k!==W&&(i.activeTexture(W),k=W)}function b(W,bt,ht){ht===void 0&&(k===null?ht=i.TEXTURE0+P-1:ht=k);let ft=V[ht];ft===void 0&&(ft={type:void 0,texture:void 0},V[ht]=ft),(ft.type!==W||ft.texture!==bt)&&(k!==ht&&(i.activeTexture(ht),k=ht),i.bindTexture(W,bt||ct[W]),ft.type=W,ft.texture=bt)}function G(){const W=V[k];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function z(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(W){nt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),nt.copy(W))}function Lt(W){H.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),H.copy(W))}function zt(W,bt){let ht=c.get(bt);ht===void 0&&(ht=new WeakMap,c.set(bt,ht));let ft=ht.get(W);ft===void 0&&(ft=i.getUniformBlockIndex(bt,W.name),ht.set(W,ft))}function qt(W,bt){const ft=c.get(bt).get(W);l.get(bt)!==ft&&(i.uniformBlockBinding(bt,ft,W.__bindingPointIndex),l.set(bt,ft))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,V={},d={},u=new WeakMap,f=[],p=null,_=!1,m=null,g=null,x=null,M=null,v=null,S=null,E=null,y=new Zt(0,0,0),w=0,A=!1,T=null,R=null,F=null,O=null,U=null,nt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:dt,bindFramebuffer:Ct,drawBuffers:xt,useProgram:It,setBlending:B,setMaterial:Pt,setFlipSided:At,setCullFace:St,setLineWidth:Y,setPolygonOffset:j,setScissorTest:$,activeTexture:I,bindTexture:b,unbindTexture:G,compressedTexImage2D:z,compressedTexImage3D:Z,texImage2D:yt,texImage3D:kt,updateUBOMapping:zt,uniformBlockBinding:qt,texStorage2D:Tt,texStorage3D:lt,texSubImage2D:q,texSubImage3D:vt,compressedTexSubImage2D:pt,compressedTexSubImage3D:gt,scissor:Wt,viewport:Lt,reset:ee}}function OS(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,b){return f?new OffscreenCanvas(I,b):Ia("canvas")}function _(I,b,G){let z=1;const Z=$(I);if((Z.width>G||Z.height>G)&&(z=G/Math.max(Z.width,Z.height)),z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const q=Math.floor(z*Z.width),vt=Math.floor(z*Z.height);d===void 0&&(d=p(q,vt));const pt=b?p(q,vt):d;return pt.width=q,pt.height=vt,pt.getContext("2d").drawImage(I,0,0,q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+vt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,b,G,z,Z=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=b;if(b===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),b===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),b===i.RGBA){const vt=Z?Ca:me.getTransfer(z);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=vt===Me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(I,b){let G;return I?b===null||b===Ts||b===Tr?G=i.DEPTH24_STENCIL8:b===fi?G=i.DEPTH32F_STENCIL8:b===Mo&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ts||b===Tr?G=i.DEPTH_COMPONENT24:b===fi?G=i.DEPTH_COMPONENT32F:b===Mo&&(G=i.DEPTH_COMPONENT16),G}function S(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==In&&I.minFilter!==di?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function E(I){const b=I.target;b.removeEventListener("dispose",E),w(b),b.isVideoTexture&&h.delete(b)}function y(I){const b=I.target;b.removeEventListener("dispose",y),T(b)}function w(I){const b=n.get(I);if(b.__webglInit===void 0)return;const G=I.source,z=u.get(G);if(z){const Z=z[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(I),Object.keys(z).length===0&&u.delete(G)}n.remove(I)}function A(I){const b=n.get(I);i.deleteTexture(b.__webglTexture);const G=I.source,z=u.get(G);delete z[b.__cacheKey],o.memory.textures--}function T(I){const b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(b.__webglFramebuffer[z]))for(let Z=0;Z<b.__webglFramebuffer[z].length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[z][Z]);else i.deleteFramebuffer(b.__webglFramebuffer[z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[z])}else{if(Array.isArray(b.__webglFramebuffer))for(let z=0;z<b.__webglFramebuffer.length;z++)i.deleteFramebuffer(b.__webglFramebuffer[z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let z=0;z<b.__webglColorRenderbuffer.length;z++)b.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=I.textures;for(let z=0,Z=G.length;z<Z;z++){const q=n.get(G[z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(G[z])}n.remove(I)}let R=0;function F(){R=0}function O(){const I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function U(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function P(I,b){const G=n.get(I);if(I.isVideoTexture&&Y(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){const z=I.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(G,I,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function D(I,b){const G=n.get(I);if(I.version>0&&G.__version!==I.version){H(G,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function N(I,b){const G=n.get(I);if(I.version>0&&G.__version!==I.version){H(G,I,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function C(I,b){const G=n.get(I);if(I.version>0&&G.__version!==I.version){it(G,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const k={[ec]:i.REPEAT,[Ss]:i.CLAMP_TO_EDGE,[nc]:i.MIRRORED_REPEAT},V={[In]:i.NEAREST,[J0]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},K={[ep]:i.NEVER,[ap]:i.ALWAYS,[np]:i.LESS,[xf]:i.LEQUAL,[ip]:i.EQUAL,[op]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function at(I,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===di||b.magFilter===Ja||b.magFilter===bo||b.magFilter===Ms||b.minFilter===di||b.minFilter===Ja||b.minFilter===bo||b.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,k[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,k[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,k[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,V[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,V[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,K[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In||b.minFilter!==bo&&b.minFilter!==Ms||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function nt(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",E));const z=b.source;let Z=u.get(z);Z===void 0&&(Z={},u.set(z,Z));const q=U(b);if(q!==I.__cacheKey){Z[q]===void 0&&(Z[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Z[q].usedTimes++;const vt=Z[I.__cacheKey];vt!==void 0&&(Z[I.__cacheKey].usedTimes--,vt.usedTimes===0&&A(b)),I.__cacheKey=q,I.__webglTexture=Z[q].texture}return G}function H(I,b,G){let z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(z=i.TEXTURE_3D);const Z=nt(I,b),q=b.source;e.bindTexture(z,I.__webglTexture,i.TEXTURE0+G);const vt=n.get(q);if(q.version!==vt.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);const pt=me.getPrimaries(me.workingColorSpace),gt=b.colorSpace===Ji?null:me.getPrimaries(b.colorSpace),Tt=b.colorSpace===Ji||pt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let lt=_(b.image,!1,s.maxTextureSize);lt=j(b,lt);const yt=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let Wt=M(b.internalFormat,yt,kt,b.colorSpace,b.isVideoTexture);at(z,b);let Lt;const zt=b.mipmaps,qt=b.isVideoTexture!==!0,ee=vt.__version===void 0||Z===!0,W=q.dataReady,bt=S(b,lt);if(b.isDepthTexture)Wt=v(b.format===Ar,b.type),ee&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Wt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,lt.width,lt.height,0,yt,kt,null));else if(b.isDataTexture)if(zt.length>0){qt&&ee&&e.texStorage2D(i.TEXTURE_2D,bt,Wt,zt[0].width,zt[0].height);for(let ht=0,ft=zt.length;ht<ft;ht++)Lt=zt[ht],qt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Lt.width,Lt.height,yt,kt,Lt.data):e.texImage2D(i.TEXTURE_2D,ht,Wt,Lt.width,Lt.height,0,yt,kt,Lt.data);b.generateMipmaps=!1}else qt?(ee&&e.texStorage2D(i.TEXTURE_2D,bt,Wt,lt.width,lt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,yt,kt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,lt.width,lt.height,0,yt,kt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Wt,zt[0].width,zt[0].height,lt.depth);for(let ht=0,ft=zt.length;ht<ft;ht++)if(Lt=zt[ht],b.format!==$n)if(yt!==null)if(qt){if(W)if(b.layerUpdates.size>0){const Bt=Xh(Lt.width,Lt.height,b.format,b.type);for(const Ot of b.layerUpdates){const Qt=Lt.data.subarray(Ot*Bt/Lt.data.BYTES_PER_ELEMENT,(Ot+1)*Bt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ot,Lt.width,Lt.height,1,yt,Qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Lt.width,Lt.height,lt.depth,yt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Wt,Lt.width,Lt.height,lt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Lt.width,Lt.height,lt.depth,yt,kt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Wt,Lt.width,Lt.height,lt.depth,0,yt,kt,Lt.data)}else{qt&&ee&&e.texStorage2D(i.TEXTURE_2D,bt,Wt,zt[0].width,zt[0].height);for(let ht=0,ft=zt.length;ht<ft;ht++)Lt=zt[ht],b.format!==$n?yt!==null?qt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Lt.width,Lt.height,yt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Wt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Lt.width,Lt.height,yt,kt,Lt.data):e.texImage2D(i.TEXTURE_2D,ht,Wt,Lt.width,Lt.height,0,yt,kt,Lt.data)}else if(b.isDataArrayTexture)if(qt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Wt,lt.width,lt.height,lt.depth),W)if(b.layerUpdates.size>0){const ht=Xh(lt.width,lt.height,b.format,b.type);for(const ft of b.layerUpdates){const Bt=lt.data.subarray(ft*ht/lt.data.BYTES_PER_ELEMENT,(ft+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,lt.width,lt.height,1,yt,kt,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(b.isData3DTexture)qt?(ee&&e.texStorage3D(i.TEXTURE_3D,bt,Wt,lt.width,lt.height,lt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(b.isFramebufferTexture){if(ee)if(qt)e.texStorage2D(i.TEXTURE_2D,bt,Wt,lt.width,lt.height);else{let ht=lt.width,ft=lt.height;for(let Bt=0;Bt<bt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Wt,ht,ft,0,yt,kt,null),ht>>=1,ft>>=1}}else if(zt.length>0){if(qt&&ee){const ht=$(zt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Wt,ht.width,ht.height)}for(let ht=0,ft=zt.length;ht<ft;ht++)Lt=zt[ht],qt?W&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt,kt,Lt):e.texImage2D(i.TEXTURE_2D,ht,Wt,yt,kt,Lt);b.generateMipmaps=!1}else if(qt){if(ee){const ht=$(lt);e.texStorage2D(i.TEXTURE_2D,bt,Wt,ht.width,ht.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,kt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,yt,kt,lt);m(b)&&g(z),vt.__version=q.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function it(I,b,G){if(b.image.length!==6)return;const z=nt(I,b),Z=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);const q=n.get(Z);if(Z.version!==q.__version||z===!0){e.activeTexture(i.TEXTURE0+G);const vt=me.getPrimaries(me.workingColorSpace),pt=b.colorSpace===Ji?null:me.getPrimaries(b.colorSpace),gt=b.colorSpace===Ji||vt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,yt=[];for(let ft=0;ft<6;ft++)!Tt&&!lt?yt[ft]=_(b.image[ft],!0,s.maxCubemapSize):yt[ft]=lt?b.image[ft].image:b.image[ft],yt[ft]=j(b,yt[ft]);const kt=yt[0],Wt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),zt=M(b.internalFormat,Wt,Lt,b.colorSpace),qt=b.isVideoTexture!==!0,ee=q.__version===void 0||z===!0,W=Z.dataReady;let bt=S(b,kt);at(i.TEXTURE_CUBE_MAP,b);let ht;if(Tt){qt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,zt,kt.width,kt.height);for(let ft=0;ft<6;ft++){ht=yt[ft].mipmaps;for(let Bt=0;Bt<ht.length;Bt++){const Ot=ht[Bt];b.format!==$n?Wt!==null?qt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,0,0,Ot.width,Ot.height,Wt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,0,0,Ot.width,Ot.height,Wt,Lt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,zt,Ot.width,Ot.height,0,Wt,Lt,Ot.data)}}}else{if(ht=b.mipmaps,qt&&ee){ht.length>0&&bt++;const ft=$(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,zt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(lt){qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,yt[ft].width,yt[ft].height,Wt,Lt,yt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,zt,yt[ft].width,yt[ft].height,0,Wt,Lt,yt[ft].data);for(let Bt=0;Bt<ht.length;Bt++){const Qt=ht[Bt].image[ft].image;qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,0,0,Qt.width,Qt.height,Wt,Lt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,zt,Qt.width,Qt.height,0,Wt,Lt,Qt.data)}}else{qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Wt,Lt,yt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,zt,Wt,Lt,yt[ft]);for(let Bt=0;Bt<ht.length;Bt++){const Ot=ht[Bt];qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,0,0,Wt,Lt,Ot.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,zt,Wt,Lt,Ot.image[ft])}}}m(b)&&g(i.TEXTURE_CUBE_MAP),q.__version=Z.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ct(I,b,G,z,Z,q){const vt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),gt=M(G.internalFormat,vt,pt,G.colorSpace),Tt=n.get(b),lt=n.get(G);if(lt.__renderTarget=b,!Tt.__hasExternalTextures){const yt=Math.max(1,b.width>>q),kt=Math.max(1,b.height>>q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,gt,yt,kt,b.depth,0,vt,pt,null):e.texImage2D(Z,q,gt,yt,kt,0,vt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,Z,lt.__webglTexture,0,At(b)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,Z,lt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(I,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){const z=b.depthTexture,Z=z&&z.isDepthTexture?z.type:null,q=v(b.stencilBuffer,Z),vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=At(b);St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,I)}else{const z=b.textures;for(let Z=0;Z<z.length;Z++){const q=z[Z],vt=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),gt=M(q.internalFormat,vt,pt,q.colorSpace),Tt=At(b);G&&St(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,gt,b.width,b.height):St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=n.get(b.depthTexture);z.__renderTarget=b,(!z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),P(b.depthTexture,0);const Z=z.__webglTexture,q=At(b);if(b.depthTexture.format===dr)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(b.depthTexture.format===Ar)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ct(I){const b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const z=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),z){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,z.removeEventListener("dispose",Z)};z.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=z}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,I)}else if(G){b.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[z]),b.__webglDepthbuffer[z]===void 0)b.__webglDepthbuffer[z]=i.createRenderbuffer(),ot(b.__webglDepthbuffer[z],I,!1);else{const Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ot(b.__webglDepthbuffer,I,!1);else{const z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(I,b,G){const z=n.get(I);b!==void 0&&ct(z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ct(I)}function It(I){const b=I.texture,G=n.get(I),z=n.get(b);I.addEventListener("dispose",y);const Z=I.textures,q=I.isWebGLCubeRenderTarget===!0,vt=Z.length>1;if(vt||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=b.version,o.memory.textures++),q){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let gt=0;gt<b.mipmaps.length;gt++)G.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(vt)for(let pt=0,gt=Z.length;pt<gt;pt++){const Tt=n.get(Z[pt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&St(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<Z.length;pt++){const gt=Z[pt];G.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);const Tt=r.convert(gt.format,gt.colorSpace),lt=r.convert(gt.type),yt=M(gt.internalFormat,Tt,lt,gt.colorSpace,I.isXRRenderTarget===!0),kt=At(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),at(i.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)ct(G.__webglFramebuffer[pt][gt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else ct(G.__webglFramebuffer[pt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let pt=0,gt=Z.length;pt<gt;pt++){const Tt=Z[pt],lt=n.get(Tt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),at(i.TEXTURE_2D,Tt),ct(G.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(Tt)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,z.__webglTexture),at(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)ct(G.__webglFramebuffer[gt],I,b,i.COLOR_ATTACHMENT0,pt,gt);else ct(G.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,pt,0);m(b)&&g(pt),e.unbindTexture()}I.depthBuffer&&Ct(I)}function mt(I){const b=I.textures;for(let G=0,z=b.length;G<z;G++){const Z=b[G];if(m(Z)){const q=x(I),vt=n.get(Z).__webglTexture;e.bindTexture(q,vt),g(q),e.unbindTexture()}}}const wt=[],B=[];function Pt(I){if(I.samples>0){if(St(I)===!1){const b=I.textures,G=I.width,z=I.height;let Z=i.COLOR_BUFFER_BIT;const q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(I),pt=b.length>1;if(pt)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const Tt=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,G,z,0,0,G,z,Z,i.NEAREST),l===!0&&(wt.length=0,B.length=0,wt.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(wt.push(q),B.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const Tt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function St(I){const b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Y(I){const b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function j(I,b){const G=I.colorSpace,z=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==yr&&G!==Ji&&(me.getTransfer(G)===Me?(z!==$n||Z!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function $(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=P,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=C,this.rebindTextures=xt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=St}function FS(i,t){function e(n,s=Ji){let r;const o=me.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.BYTE;if(n===df)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===pf)return i.ALPHA;if(n===mf)return i.RGB;if(n===$n)return i.RGBA;if(n===gf)return i.LUMINANCE;if(n===_f)return i.LUMINANCE_ALPHA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===Sf)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===Sa||n===Ma||n===xa||n===va)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===Sc||n===Mc||n===xc||n===vc||n===Ec||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Ac||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mf||n===bc||n===Rc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const BS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,US=`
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

}`;class kS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Be({vertexShader:BS,fragmentShader:US,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new Pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HS extends wr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const _=new kS,m=e.getContextAttributes();let g=null,x=null;const M=[],v=[],S=new ae;let E=null;const y=new Wn;y.viewport=new Fe;const w=new Wn;w.viewport=new Fe;const A=[y,w],T=new om;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let it=M[H];return it===void 0&&(it=new gl,M[H]=it),it.getTargetRaySpace()},this.getControllerGrip=function(H){let it=M[H];return it===void 0&&(it=new gl,M[H]=it),it.getGripSpace()},this.getHand=function(H){let it=M[H];return it===void 0&&(it=new gl,M[H]=it),it.getHandSpace()};function O(H){const it=v.indexOf(H.inputSource);if(it===-1)return;const ct=M[it];ct!==void 0&&(ct.update(H.inputSource,H.frame,c||o),ct.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",P);for(let H=0;H<M.length;H++){const it=v[H];it!==null&&(v[H]=null,M[H].disconnect(it))}R=null,F=null,_.reset(),t.setRenderTarget(g),f=null,u=null,d=null,s=null,x=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,ot=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?Ar:dr,ot=m.stencil?Tr:Ts);const Ct={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Qn(u.textureWidth,u.textureHeight,{format:$n,type:Fi,depthTexture:new Lf(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Qn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(H){for(let it=0;it<H.removed.length;it++){const ct=H.removed[it],ot=v.indexOf(ct);ot>=0&&(v[ot]=null,M[ot].disconnect(ct))}for(let it=0;it<H.added.length;it++){const ct=H.added[it];let ot=v.indexOf(ct);if(ot===-1){for(let Ct=0;Ct<M.length;Ct++)if(Ct>=v.length){v.push(ct),ot=Ct;break}else if(v[Ct]===null){v[Ct]=ct,ot=Ct;break}if(ot===-1)break}const dt=M[ot];dt&&dt.connect(ct)}}const D=new et,N=new et;function C(H,it,ct){D.setFromMatrixPosition(it.matrixWorld),N.setFromMatrixPosition(ct.matrixWorld);const ot=D.distanceTo(N),dt=it.projectionMatrix.elements,Ct=ct.projectionMatrix.elements,xt=dt[14]/(dt[10]-1),It=dt[14]/(dt[10]+1),mt=(dt[9]+1)/dt[5],wt=(dt[9]-1)/dt[5],B=(dt[8]-1)/dt[0],Pt=(Ct[8]+1)/Ct[0],At=xt*B,St=xt*Pt,Y=ot/(-B+Pt),j=Y*-B;if(it.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(j),H.translateZ(Y),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),dt[10]===-1)H.projectionMatrix.copy(it.projectionMatrix),H.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const $=xt+Y,I=It+Y,b=At-j,G=St+(ot-j),z=mt*It/I*$,Z=wt*It/I*$;H.projectionMatrix.makePerspective(b,G,z,Z,$,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function k(H,it){it===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(it.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let it=H.near,ct=H.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(ct=_.depthFar)),T.near=w.near=y.near=it,T.far=w.far=y.far=ct,(R!==T.near||F!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,F=T.far),y.layers.mask=H.layers.mask|2,w.layers.mask=H.layers.mask|4,T.layers.mask=y.layers.mask|w.layers.mask;const ot=H.parent,dt=T.cameras;k(T,ot);for(let Ct=0;Ct<dt.length;Ct++)k(dt[Ct],ot);dt.length===2?C(T,y,w):T.projectionMatrix.copy(y.projectionMatrix),V(H,T,ot)};function V(H,it,ct){ct===null?H.matrix.copy(it.matrixWorld):(H.matrix.copy(ct.matrixWorld),H.matrix.invert(),H.matrix.multiply(it.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(it.projectionMatrix),H.projectionMatrixInverse.copy(it.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=xo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let K=null;function at(H,it){if(h=it.getViewerPose(c||o),p=it,h!==null){const ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ot=!1;ct.length!==T.cameras.length&&(T.cameras.length=0,ot=!0);for(let xt=0;xt<ct.length;xt++){const It=ct[xt];let mt=null;if(f!==null)mt=f.getViewport(It);else{const B=d.getViewSubImage(u,It);mt=B.viewport,xt===0&&(t.setRenderTargetTextures(x,B.colorTexture,u.ignoreDepthValues?void 0:B.depthStencilTexture),t.setRenderTarget(x))}let wt=A[xt];wt===void 0&&(wt=new Wn,wt.layers.enable(xt),wt.viewport=new Fe,A[xt]=wt),wt.matrix.fromArray(It.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(It.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(mt.x,mt.y,mt.width,mt.height),xt===0&&(T.matrix.copy(wt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ot===!0&&T.cameras.push(wt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const xt=d.getDepthInformation(ct[0]);xt&&xt.isValid&&xt.texture&&_.init(t,xt,s.renderState)}}for(let ct=0;ct<M.length;ct++){const ot=v[ct],dt=M[ct];ot!==null&&dt!==void 0&&dt.update(ot,it,c||o)}K&&K(H,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}const nt=new Df;nt.setAnimationLoop(at),this.setAnimationLoop=function(H){K=H},this.dispose=function(){}}}const ls=new mi,GS=new pe;function WS(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,wf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,M,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,ls.copy(v),ls.x*=-1,ls.y*=-1,ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(GS.makeRotationFromEuler(ls)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zS(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(p(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const S=M.program;n.updateUBOMapping(x,S);const E=t.render.frame;r[x.id]!==E&&(u(x),r[x.id]=E)}function h(x){const M=d();x.__bindingPointIndex=M;const v=i.createBuffer(),S=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=s[x.id],v=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,y=v.length;E<y;E++){const w=Array.isArray(v[E])?v[E]:[v[E]];for(let A=0,T=w.length;A<T;A++){const R=w[A];if(f(R,E,A,S)===!0){const F=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let P=0;P<O.length;P++){const D=O[P],N=_(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+U,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,U),U+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,S){const E=x.value,y=M+"_"+v;if(S[y]===void 0)return typeof E=="number"||typeof E=="boolean"?S[y]=E:S[y]=E.clone(),!0;{const w=S[y];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return S[y]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function p(x){const M=x.uniforms;let v=0;const S=16;for(let y=0,w=M.length;y<w;y++){const A=Array.isArray(M[y])?M[y]:[M[y]];for(let T=0,R=A.length;T<R;T++){const F=A[T],O=Array.isArray(F.value)?F.value:[F.value];for(let U=0,P=O.length;U<P;U++){const D=O[U],N=_(D),C=v%S,k=C%N.boundary,V=C+k;v+=k,V!==0&&S-V<N.storage&&(v+=S-V),F.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=N.storage}}}const E=v%S;return E>0&&(v+=S-E),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}class VS{constructor(t={}){const{canvas:e=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),_=new Int32Array(4);let m=null,g=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Li,this.toneMappingExposure=1;const v=this;let S=!1,E=0,y=0,w=null,A=-1,T=null;const R=new Fe,F=new Fe;let O=null;const U=new Zt(0);let P=0,D=e.width,N=e.height,C=1,k=null,V=null;const K=new Fe(0,0,D,N),at=new Fe(0,0,D,N);let nt=!1;const H=new If;let it=!1,ct=!1;this.transmissionResolutionScale=1;const ot=new pe,dt=new pe,Ct=new et,xt=new Fe,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function wt(){return w===null?C:1}let B=n;function Pt(L,X){return e.getContext(L,X)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wc}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),B===null){const X="webgl2";if(B=Pt(X,L),B===null)throw Pt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let At,St,Y,j,$,I,b,G,z,Z,q,vt,pt,gt,Tt,lt,yt,kt,Wt,Lt,zt,qt,ee,W;function bt(){At=new t1(B),At.init(),qt=new FS(B,At),St=new K_(B,At,t,qt),Y=new NS(B,At),St.reverseDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),j=new i1(B),$=new vS,I=new OS(B,At,Y,$,St,qt,j),b=new q_(v),G=new Q_(v),z=new cm(B),ee=new X_(B,z),Z=new e1(B,z,j,ee),q=new r1(B,Z,z,j),Wt=new s1(B,St,I),lt=new Z_($),vt=new xS(v,b,G,At,St,ee,lt),pt=new WS(v,$),gt=new TS,Tt=new CS(At),kt=new V_(v,b,G,Y,q,f,l),yt=new LS(v,q,St),W=new zS(B,j,St,Y),Lt=new Y_(B,At,j),zt=new n1(B,At,j),j.programs=vt.programs,v.capabilities=St,v.extensions=At,v.properties=$,v.renderLists=gt,v.shadowMap=yt,v.state=Y,v.info=j}bt();const ht=new HS(v,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const L=At.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=At.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(L){L!==void 0&&(C=L,this.setSize(D,N,!1))},this.getSize=function(L){return L.set(D,N)},this.setSize=function(L,X,st=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=L,N=X,e.width=Math.floor(L*C),e.height=Math.floor(X*C),st===!0&&(e.style.width=L+"px",e.style.height=X+"px"),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(D*C,N*C).floor()},this.setDrawingBufferSize=function(L,X,st){D=L,N=X,C=st,e.width=Math.floor(L*st),e.height=Math.floor(X*st),this.setViewport(0,0,L,X)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(K)},this.setViewport=function(L,X,st,rt){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,X,st,rt),Y.viewport(R.copy(K).multiplyScalar(C).round())},this.getScissor=function(L){return L.copy(at)},this.setScissor=function(L,X,st,rt){L.isVector4?at.set(L.x,L.y,L.z,L.w):at.set(L,X,st,rt),Y.scissor(F.copy(at).multiplyScalar(C).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(L){Y.setScissorTest(nt=L)},this.setOpaqueSort=function(L){k=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,st=!0){let rt=0;if(L){let J=!1;if(w!==null){const Mt=w.texture.format;J=Mt===Jc||Mt===qc||Mt===Zc}if(J){const Mt=w.texture.type,Dt=Mt===Fi||Mt===Ts||Mt===Mo||Mt===Tr||Mt===Xc||Mt===Yc,Ft=kt.getClearColor(),Ht=kt.getClearAlpha(),jt=Ft.r,te=Ft.g,Xt=Ft.b;Dt?(p[0]=jt,p[1]=te,p[2]=Xt,p[3]=Ht,B.clearBufferuiv(B.COLOR,0,p)):(_[0]=jt,_[1]=te,_[2]=Xt,_[3]=Ht,B.clearBufferiv(B.COLOR,0,_))}else rt|=B.COLOR_BUFFER_BIT}X&&(rt|=B.DEPTH_BUFFER_BIT),st&&(rt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),kt.dispose(),gt.dispose(),Tt.dispose(),$.dispose(),b.dispose(),G.dispose(),q.dispose(),ee.dispose(),W.dispose(),vt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Dn),ht.removeEventListener("sessionend",Cs),yn.stop()};function ft(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const L=j.autoReset,X=yt.enabled,st=yt.autoUpdate,rt=yt.needsUpdate,J=yt.type;bt(),j.autoReset=L,yt.enabled=X,yt.autoUpdate=st,yt.needsUpdate=rt,yt.type=J}function Ot(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Qt(L){const X=L.target;X.removeEventListener("dispose",Qt),ve(X)}function ve(L){Ue(L),$.remove(L)}function Ue(L){const X=$.get(L).programs;X!==void 0&&(X.forEach(function(st){vt.releaseProgram(st)}),L.isShaderMaterial&&vt.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,st,rt,J,Mt){X===null&&(X=It);const Dt=J.isMesh&&J.matrixWorld.determinant()<0,Ft=Dr(L,X,st,rt,J);Y.setMaterial(rt,Dt);let Ht=st.index,jt=1;if(rt.wireframe===!0){if(Ht=Z.getWireframeAttribute(st),Ht===void 0)return;jt=2}const te=st.drawRange,Xt=st.attributes.position;let ne=te.start*jt,de=(te.start+te.count)*jt;Mt!==null&&(ne=Math.max(ne,Mt.start*jt),de=Math.min(de,(Mt.start+Mt.count)*jt)),Ht!==null?(ne=Math.max(ne,0),de=Math.min(de,Ht.count)):Xt!=null&&(ne=Math.max(ne,0),de=Math.min(de,Xt.count));const Se=de-ne;if(Se<0||Se===1/0)return;ee.setup(J,rt,Ft,st,Ht);let Ee,ce=Lt;if(Ht!==null&&(Ee=z.get(Ht),ce=zt,ce.setIndex(Ee)),J.isMesh)rt.wireframe===!0?(Y.setLineWidth(rt.wireframeLinewidth*wt()),ce.setMode(B.LINES)):ce.setMode(B.TRIANGLES);else if(J.isLine){let Kt=rt.linewidth;Kt===void 0&&(Kt=1),Y.setLineWidth(Kt*wt()),J.isLineSegments?ce.setMode(B.LINES):J.isLineLoop?ce.setMode(B.LINE_LOOP):ce.setMode(B.LINE_STRIP)}else J.isPoints?ce.setMode(B.POINTS):J.isSprite&&ce.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Kt=J._multiDrawStarts,ke=J._multiDrawCounts,fe=J._multiDrawCount,Sn=Ht?z.get(Ht).bytesPerElement:1,si=$.get(rt).currentProgram.getUniforms();for(let rn=0;rn<fe;rn++)si.setValue(B,"_gl_DrawID",rn),ce.render(Kt[rn]/Sn,ke[rn])}else if(J.isInstancedMesh)ce.renderInstances(ne,Se,J.count);else if(st.isInstancedBufferGeometry){const Kt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ke=Math.min(st.instanceCount,Kt);ce.renderInstances(ne,Se,ke)}else ce.render(ne,Se)};function ge(L,X,st){L.transparent===!0&&L.side===Pn&&L.forceSinglePass===!1?(L.side=mn,L.needsUpdate=!0,Hi(L,X,st),L.side=ti,L.needsUpdate=!0,Hi(L,X,st),L.side=Pn):Hi(L,X,st)}this.compile=function(L,X,st=null){st===null&&(st=L),g=Tt.get(st),g.init(X),M.push(g),st.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),L!==st&&L.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();const rt=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){const Ft=Mt[Dt];ge(Ft,st,J),rt.add(Ft)}else ge(Mt,st,J),rt.add(Mt)}),g=M.pop(),rt},this.compileAsync=function(L,X,st=null){const rt=this.compile(L,X,st);return new Promise(J=>{function Mt(){if(rt.forEach(function(Dt){$.get(Dt).currentProgram.isReady()&&rt.delete(Dt)}),rt.size===0){J(L);return}setTimeout(Mt,10)}At.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let An=null;function Qe(L){An&&An(L)}function Dn(){yn.stop()}function Cs(){yn.start()}const yn=new Df;yn.setAnimationLoop(Qe),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(L){An=L,ht.setAnimationLoop(L),L===null?yn.stop():yn.start()},ht.addEventListener("sessionstart",Dn),ht.addEventListener("sessionend",Cs),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(X),X=ht.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,X,w),g=Tt.get(L,M.length),g.init(X),M.push(g),dt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H.setFromProjectionMatrix(dt),ct=this.localClippingEnabled,it=lt.init(this.clippingPlanes,ct),m=gt.get(L,x.length),m.init(),x.push(m),ht.enabled===!0&&ht.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&gi(Mt,X,-1/0,v.sortObjects)}gi(L,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(k,V),mt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,mt&&kt.addToRenderList(m,L),this.info.render.frame++,it===!0&&lt.beginShadows();const st=g.state.shadowsArray;yt.render(st,L,X),it===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=m.opaque,J=m.transmissive;if(g.setupLights(),X.isArrayCamera){const Mt=X.cameras;if(J.length>0)for(let Dt=0,Ft=Mt.length;Dt<Ft;Dt++){const Ht=Mt[Dt];ki(rt,J,L,Ht)}mt&&kt.render(L);for(let Dt=0,Ft=Mt.length;Dt<Ft;Dt++){const Ht=Mt[Dt];Ui(m,L,Ht,Ht.viewport)}}else J.length>0&&ki(rt,J,L,X),mt&&kt.render(L),Ui(m,L,X);w!==null&&y===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(v,L,X),ee.resetDefaultState(),A=-1,T=null,M.pop(),M.length>0?(g=M[M.length-1],it===!0&&lt.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function gi(L,X,st,rt){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)st=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||H.intersectsSprite(L)){rt&&xt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(dt);const Dt=q.update(L),Ft=L.material;Ft.visible&&m.push(L,Dt,Ft,st,xt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||H.intersectsObject(L))){const Dt=q.update(L),Ft=L.material;if(rt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xt.copy(L.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),xt.copy(Dt.boundingSphere.center)),xt.applyMatrix4(L.matrixWorld).applyMatrix4(dt)),Array.isArray(Ft)){const Ht=Dt.groups;for(let jt=0,te=Ht.length;jt<te;jt++){const Xt=Ht[jt],ne=Ft[Xt.materialIndex];ne&&ne.visible&&m.push(L,Dt,ne,st,xt.z,Xt)}}else Ft.visible&&m.push(L,Dt,Ft,st,xt.z,null)}}const Mt=L.children;for(let Dt=0,Ft=Mt.length;Dt<Ft;Dt++)gi(Mt[Dt],X,st,rt)}function Ui(L,X,st,rt){const J=L.opaque,Mt=L.transmissive,Dt=L.transparent;g.setupLightsView(st),it===!0&&lt.setGlobalState(v.clippingPlanes,st),rt&&Y.viewport(R.copy(rt)),J.length>0&&ii(J,X,st),Mt.length>0&&ii(Mt,X,st),Dt.length>0&&ii(Dt,X,st),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function ki(L,X,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[rt.id]===void 0&&(g.state.transmissionRenderTarget[rt.id]=new Qn(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Di:Fi,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const Mt=g.state.transmissionRenderTarget[rt.id],Dt=rt.viewport||R;Mt.setSize(Dt.z*v.transmissionResolutionScale,Dt.w*v.transmissionResolutionScale);const Ft=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(U),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),mt&&kt.render(st);const Ht=v.toneMapping;v.toneMapping=Li;const jt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),g.setupLightsView(rt),it===!0&&lt.setGlobalState(v.clippingPlanes,rt),ii(L,st,rt),I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt),At.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Xt=0,ne=X.length;Xt<ne;Xt++){const de=X[Xt],Se=de.object,Ee=de.geometry,ce=de.material,Kt=de.group;if(ce.side===Pn&&Se.layers.test(rt.layers)){const ke=ce.side;ce.side=mn,ce.needsUpdate=!0,_i(Se,st,rt,Ee,ce,Kt),ce.side=ke,ce.needsUpdate=!0,te=!0}}te===!0&&(I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Ft),v.setClearColor(U,P),jt!==void 0&&(rt.viewport=jt),v.toneMapping=Ht}function ii(L,X,st){const rt=X.isScene===!0?X.overrideMaterial:null;for(let J=0,Mt=L.length;J<Mt;J++){const Dt=L[J],Ft=Dt.object,Ht=Dt.geometry,jt=rt===null?Dt.material:rt,te=Dt.group;Ft.layers.test(st.layers)&&_i(Ft,X,st,Ht,jt,te)}}function _i(L,X,st,rt,J,Mt){L.onBeforeRender(v,X,st,rt,J,Mt),L.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(v,X,st,rt,L,Mt),J.transparent===!0&&J.side===Pn&&J.forceSinglePass===!1?(J.side=mn,J.needsUpdate=!0,v.renderBufferDirect(st,X,rt,J,L,Mt),J.side=ti,J.needsUpdate=!0,v.renderBufferDirect(st,X,rt,J,L,Mt),J.side=Pn):v.renderBufferDirect(st,X,rt,J,L,Mt),L.onAfterRender(v,X,st,rt,J,Mt)}function Hi(L,X,st){X.isScene!==!0&&(X=It);const rt=$.get(L),J=g.state.lights,Mt=g.state.shadowsArray,Dt=J.state.version,Ft=vt.getParameters(L,J.state,Mt,X,st),Ht=vt.getProgramCacheKey(Ft);let jt=rt.programs;rt.environment=L.isMeshStandardMaterial?X.environment:null,rt.fog=X.fog,rt.envMap=(L.isMeshStandardMaterial?G:b).get(L.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,jt===void 0&&(L.addEventListener("dispose",Qt),jt=new Map,rt.programs=jt);let te=jt.get(Ht);if(te!==void 0){if(rt.currentProgram===te&&rt.lightsStateVersion===Dt)return Is(L,Ft),te}else Ft.uniforms=vt.getUniforms(L),L.onBeforeCompile(Ft,v),te=vt.acquireProgram(Ft,Ht),jt.set(Ht,te),rt.uniforms=Ft.uniforms;const Xt=rt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xt.clippingPlanes=lt.uniform),Is(L,Ft),rt.needsLights=Or(L),rt.lightsStateVersion=Dt,rt.needsLights&&(Xt.ambientLightColor.value=J.state.ambient,Xt.lightProbe.value=J.state.probe,Xt.directionalLights.value=J.state.directional,Xt.directionalLightShadows.value=J.state.directionalShadow,Xt.spotLights.value=J.state.spot,Xt.spotLightShadows.value=J.state.spotShadow,Xt.rectAreaLights.value=J.state.rectArea,Xt.ltc_1.value=J.state.rectAreaLTC1,Xt.ltc_2.value=J.state.rectAreaLTC2,Xt.pointLights.value=J.state.point,Xt.pointLightShadows.value=J.state.pointShadow,Xt.hemisphereLights.value=J.state.hemi,Xt.directionalShadowMap.value=J.state.directionalShadowMap,Xt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xt.spotShadowMap.value=J.state.spotShadowMap,Xt.spotLightMatrix.value=J.state.spotLightMatrix,Xt.spotLightMap.value=J.state.spotLightMap,Xt.pointShadowMap.value=J.state.pointShadowMap,Xt.pointShadowMatrix.value=J.state.pointShadowMatrix),rt.currentProgram=te,rt.uniformsList=null,te}function Ps(L){if(L.uniformsList===null){const X=L.currentProgram.getUniforms();L.uniformsList=Ta.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function Is(L,X){const st=$.get(L);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function Dr(L,X,st,rt,J){X.isScene!==!0&&(X=It),I.resetTextureUnits();const Mt=X.fog,Dt=rt.isMeshStandardMaterial?X.environment:null,Ft=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:yr,Ht=(rt.isMeshStandardMaterial?G:b).get(rt.envMap||Dt),jt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,te=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Xt=!!st.morphAttributes.position,ne=!!st.morphAttributes.normal,de=!!st.morphAttributes.color;let Se=Li;rt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Se=v.toneMapping);const Ee=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ce=Ee!==void 0?Ee.length:0,Kt=$.get(rt),ke=g.state.lights;if(it===!0&&(ct===!0||L!==T)){const tn=L===T&&rt.id===A;lt.setState(rt,L,tn)}let fe=!1;rt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==ke.state.version||Kt.outputColorSpace!==Ft||J.isBatchedMesh&&Kt.batching===!1||!J.isBatchedMesh&&Kt.batching===!0||J.isBatchedMesh&&Kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Kt.instancing===!1||!J.isInstancedMesh&&Kt.instancing===!0||J.isSkinnedMesh&&Kt.skinning===!1||!J.isSkinnedMesh&&Kt.skinning===!0||J.isInstancedMesh&&Kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Kt.instancingMorph===!1&&J.morphTexture!==null||Kt.envMap!==Ht||rt.fog===!0&&Kt.fog!==Mt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==lt.numPlanes||Kt.numIntersection!==lt.numIntersection)||Kt.vertexAlphas!==jt||Kt.vertexTangents!==te||Kt.morphTargets!==Xt||Kt.morphNormals!==ne||Kt.morphColors!==de||Kt.toneMapping!==Se||Kt.morphTargetsCount!==ce)&&(fe=!0):(fe=!0,Kt.__version=rt.version);let Sn=Kt.currentProgram;fe===!0&&(Sn=Hi(rt,X,J));let si=!1,rn=!1,Si=!1;const Te=Sn.getUniforms(),Ke=Kt.uniforms;if(Y.useProgram(Sn.program)&&(si=!0,rn=!0,Si=!0),rt.id!==A&&(A=rt.id,rn=!0),si||T!==L){Y.buffers.depth.getReversed()?(ot.copy(L.projectionMatrix),bp(ot),Rp(ot),Te.setValue(B,"projectionMatrix",ot)):Te.setValue(B,"projectionMatrix",L.projectionMatrix),Te.setValue(B,"viewMatrix",L.matrixWorldInverse);const on=Te.map.cameraPosition;on!==void 0&&on.setValue(B,Ct.setFromMatrixPosition(L.matrixWorld)),St.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Te.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,rn=!0,Si=!0)}if(J.isSkinnedMesh){Te.setOptional(B,J,"bindMatrix"),Te.setOptional(B,J,"bindMatrixInverse");const tn=J.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Te.setValue(B,"boneTexture",tn.boneTexture,I))}J.isBatchedMesh&&(Te.setOptional(B,J,"batchingTexture"),Te.setValue(B,"batchingTexture",J._matricesTexture,I),Te.setOptional(B,J,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",J._indirectTexture,I),Te.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",J._colorsTexture,I));const Oe=st.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&Wt.update(J,st,Sn),(rn||Kt.receiveShadow!==J.receiveShadow)&&(Kt.receiveShadow=J.receiveShadow,Te.setValue(B,"receiveShadow",J.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Ke.envMap.value=Ht,Ke.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&X.environment!==null&&(Ke.envMapIntensity.value=X.environmentIntensity),rn&&(Te.setValue(B,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&Nr(Ke,Si),Mt&&rt.fog===!0&&pt.refreshFogUniforms(Ke,Mt),pt.refreshMaterialUniforms(Ke,rt,C,N,g.state.transmissionRenderTarget[L.id]),Ta.upload(B,Ps(Kt),Ke,I)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ta.upload(B,Ps(Kt),Ke,I),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Te.setValue(B,"center",J.center),Te.setValue(B,"modelViewMatrix",J.modelViewMatrix),Te.setValue(B,"normalMatrix",J.normalMatrix),Te.setValue(B,"modelMatrix",J.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const tn=rt.uniformsGroups;for(let on=0,ns=tn.length;on<ns;on++){const ri=tn[on];W.update(ri,Sn),W.bind(ri,Sn)}}return Sn}function Nr(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function Or(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,X,st){$.get(L.texture).__webglTexture=X,$.get(L.depthTexture).__webglTexture=st;const rt=$.get(L);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,X){const st=$.get(L);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0};const Fr=B.createFramebuffer();this.setRenderTarget=function(L,X=0,st=0){w=L,E=X,y=st;let rt=!0,J=null,Mt=!1,Dt=!1;if(L){const Ht=$.get(L);if(Ht.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(B.FRAMEBUFFER,null),rt=!1;else if(Ht.__webglFramebuffer===void 0)I.setupRenderTarget(L);else if(Ht.__hasExternalTextures)I.rebindTextures(L,$.get(L.texture).__webglTexture,$.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Xt=L.depthTexture;if(Ht.__boundDepthTexture!==Xt){if(Xt!==null&&$.has(Xt)&&(L.width!==Xt.image.width||L.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(L)}}const jt=L.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Dt=!0);const te=$.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(te[X])?J=te[X][st]:J=te[X],Mt=!0):L.samples>0&&I.useMultisampledRTT(L)===!1?J=$.get(L).__webglMultisampledFramebuffer:Array.isArray(te)?J=te[st]:J=te,R.copy(L.viewport),F.copy(L.scissor),O=L.scissorTest}else R.copy(K).multiplyScalar(C).floor(),F.copy(at).multiplyScalar(C).floor(),O=nt;if(st!==0&&(J=Fr),Y.bindFramebuffer(B.FRAMEBUFFER,J)&&rt&&Y.drawBuffers(L,J),Y.viewport(R),Y.scissor(F),Y.setScissorTest(O),Mt){const Ht=$.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ht.__webglTexture,st)}else if(Dt){const Ht=$.get(L.texture),jt=X;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,st,jt)}else if(L!==null&&st!==0){const Ht=$.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,st)}A=-1},this.readRenderTargetPixels=function(L,X,st,rt,J,Mt,Dt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft){Y.bindFramebuffer(B.FRAMEBUFFER,Ft);try{const Ht=L.texture,jt=Ht.format,te=Ht.type;if(!St.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-rt&&st>=0&&st<=L.height-J&&B.readPixels(X,st,rt,J,qt.convert(jt),qt.convert(te),Mt)}finally{const Ht=w!==null?$.get(w).__webglFramebuffer:null;Y.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,X,st,rt,J,Mt,Dt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft){const Ht=L.texture,jt=Ht.format,te=Ht.type;if(!St.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=L.width-rt&&st>=0&&st<=L.height-J){Y.bindFramebuffer(B.FRAMEBUFFER,Ft);const Xt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(X,st,rt,J,qt.convert(jt),qt.convert(te),0);const ne=w!==null?$.get(w).__webglFramebuffer:null;Y.bindFramebuffer(B.FRAMEBUFFER,ne);const de=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await yp(B,de,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.deleteBuffer(Xt),B.deleteSync(de),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,X=null,st=0){L.isTexture!==!0&&(ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,L=arguments[1]);const rt=Math.pow(2,-st),J=Math.floor(L.image.width*rt),Mt=Math.floor(L.image.height*rt),Dt=X!==null?X.x:0,Ft=X!==null?X.y:0;I.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Dt,Ft,J,Mt),Y.unbindTexture()};const Br=B.createFramebuffer(),Gi=B.createFramebuffer();this.copyTextureToTexture=function(L,X,st=null,rt=null,J=0,Mt=null){L.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,L=arguments[1],X=arguments[2],Mt=arguments[3]||0,st=null),Mt===null&&(J!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=J,J=0):Mt=0);let Dt,Ft,Ht,jt,te,Xt,ne,de,Se;const Ee=L.isCompressedTexture?L.mipmaps[Mt]:L.image;if(st!==null)Dt=st.max.x-st.min.x,Ft=st.max.y-st.min.y,Ht=st.isBox3?st.max.z-st.min.z:1,jt=st.min.x,te=st.min.y,Xt=st.isBox3?st.min.z:0;else{const Oe=Math.pow(2,-J);Dt=Math.floor(Ee.width*Oe),Ft=Math.floor(Ee.height*Oe),L.isDataArrayTexture?Ht=Ee.depth:L.isData3DTexture?Ht=Math.floor(Ee.depth*Oe):Ht=1,jt=0,te=0,Xt=0}rt!==null?(ne=rt.x,de=rt.y,Se=rt.z):(ne=0,de=0,Se=0);const ce=qt.convert(X.format),Kt=qt.convert(X.type);let ke;X.isData3DTexture?(I.setTexture3D(X,0),ke=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),ke=B.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),ke=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);const fe=B.getParameter(B.UNPACK_ROW_LENGTH),Sn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),si=B.getParameter(B.UNPACK_SKIP_PIXELS),rn=B.getParameter(B.UNPACK_SKIP_ROWS),Si=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,te),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);const Te=L.isDataArrayTexture||L.isData3DTexture,Ke=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){const Oe=$.get(L),tn=$.get(X),on=$.get(Oe.__renderTarget),ns=$.get(tn.__renderTarget);Y.bindFramebuffer(B.READ_FRAMEBUFFER,on.__webglFramebuffer),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let ri=0;ri<Ht;ri++)Te&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$.get(L).__webglTexture,J,Xt+ri),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$.get(X).__webglTexture,Mt,Se+ri)),B.blitFramebuffer(jt,te,Dt,Ft,ne,de,Dt,Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);Y.bindFramebuffer(B.READ_FRAMEBUFFER,null),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||$.has(L)){const Oe=$.get(L),tn=$.get(X);Y.bindFramebuffer(B.READ_FRAMEBUFFER,Br),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gi);for(let on=0;on<Ht;on++)Te?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.__webglTexture,J,Xt+on):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Oe.__webglTexture,J),Ke?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,Mt,Se+on):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,Mt),J!==0?B.blitFramebuffer(jt,te,Dt,Ft,ne,de,Dt,Ft,B.COLOR_BUFFER_BIT,B.NEAREST):Ke?B.copyTexSubImage3D(ke,Mt,ne,de,Se+on,jt,te,Dt,Ft):B.copyTexSubImage2D(ke,Mt,ne,de,jt,te,Dt,Ft);Y.bindFramebuffer(B.READ_FRAMEBUFFER,null),Y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ke?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(ke,Mt,ne,de,Se,Dt,Ft,Ht,ce,Kt,Ee.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,Mt,ne,de,Se,Dt,Ft,Ht,ce,Ee.data):B.texSubImage3D(ke,Mt,ne,de,Se,Dt,Ft,Ht,ce,Kt,Ee):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,ne,de,Dt,Ft,ce,Kt,Ee.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,ne,de,Ee.width,Ee.height,ce,Ee.data):B.texSubImage2D(B.TEXTURE_2D,Mt,ne,de,Dt,Ft,ce,Kt,Ee);B.pixelStorei(B.UNPACK_ROW_LENGTH,fe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Sn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,si),B.pixelStorei(B.UNPACK_SKIP_ROWS,rn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Si),Mt===0&&X.generateMipmaps&&B.generateMipmap(ke),Y.unbindTexture()},this.copyTextureToTexture3D=function(L,X,st=null,rt=null,J=0){return L.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,L=arguments[2],X=arguments[3],J=arguments[4]||0),ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,X,st,rt,J)},this.initRenderTarget=function(L){$.get(L).__webglFramebuffer===void 0&&I.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?I.setTextureCube(L,0):L.isData3DTexture?I.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?I.setTexture2DArray(L,0):I.setTexture2D(L,0),Y.unbindTexture()},this.resetState=function(){E=0,y=0,w=null,Y.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Oi={MAX_DPR:1.5,MAX_DT:.05,MAX_BLOOD_PARTICLES:1200,MAX_DEBRIS_PIECES:160,MAX_UI_STROKES:4096},$t={LANE_WIDTH:3.4,CURB_X:8.3,SIDEWALK_OUTER_X:11.6,LANE_CENTERS:[-5.1,-1.7,1.7,5.1],START_LANE_X:5.1,SEGMENT_LENGTH:12},Jt={NARROW_1X1:{id:"NARROW_1X1",curbX:4.2,sidewalkOuterX:7.4,buildingX:8,asphaltHalfWidth:3.4,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:null,rightParkingX:null,roadClass:1,hasDashedLaneDividers:!1},WIDE_PARKING:{id:"WIDE_PARKING",curbX:6,sidewalkOuterX:9.4,buildingX:10,asphaltHalfWidth:6,oncomingLaneXs:[-1.7],forwardLaneXs:[1.7],leftParkingX:-4.82,rightParkingX:4.82,roadClass:2,hasDashedLaneDividers:!1},WIDE_2X2:{id:"WIDE_2X2",curbX:8.3,sidewalkOuterX:11.6,buildingX:12.2,asphaltHalfWidth:6.8,oncomingLaneXs:[-5.1,-1.7],forwardLaneXs:[1.7,5.1],leftParkingX:null,rightParkingX:null,roadClass:2,hasDashedLaneDividers:!0}},Gt={PLAYER_HALF_WIDTH:.86,PLAYER_HALF_LENGTH:1.92,MAX_SPEED_KMH:165,MAX_SPEED_MS:165/3.6,NPC_MAX_SPEED_MS:50/3.6,BRAKE_DECEL_MS2:20.5,BICYCLE:{MASS_KG:1085,LF_M:1.03,LR_M:1.42,IZ_KGM2:1580,CG_HEIGHT_M:.54,MU_FRONT:1.02,MU_REAR:1.09,PACEJKA_B_FRONT:10.2,PACEJKA_B_REAR:15.8,PACEJKA_C:1.32,WHEEL_RADIUS_M:.305,MAX_YAW_RAD:.42,DRIFT_MAX_YAW_RAD:.84,AUTO_STRAIGHT_KD:.55},GEARS:[{maxKmh:28,accelMs2:3.9},{maxKmh:56,accelMs2:3.1},{maxKmh:86,accelMs2:2.45},{maxKmh:114,accelMs2:1.9},{maxKmh:165,accelMs2:.94}],SHIFT_PAUSE_SEC:.46},jn={FOG_DENSITY_BASE:.0085,FOG_DENSITY_KICK_DROP:.0024,WIREFRAME_THICKNESS:1.35,TECHNO_BPM:142},ui={SEGMENTS:7,INITIAL:3/7,DRAIN_PER_SEC:1/7,GAIN_PER_POINT:1/7,CRITICAL_THRESHOLD:1/7,LOW_THRESHOLD:2/7,MED_THRESHOLD:4/7},tt={WHITE:15923199,HEADLIGHT:16774064,METAL_POLE:9348286,RAILWAY_SLEEPER:5003368,SIGNAL_RED:16720448,SIGNAL_RED_CRUISE:12064816,SIGNAL_RED_DIM:3869716,SIGNAL_RED_GLOW_FILL:11012640,REFLECTOR_RED:8722474,SIGNAL_AMBER:16763938,SIGNAL_AMBER_DIM:3812874,SIGNAL_AMBER_GLOW_FILL:9400330,SIGNAL_GREEN:2293606,SIGNAL_GREEN_DIM:669720,SIGNAL_GREEN_GLOW_FILL:753714,SWIFT_GREEN:2293606,SWIFT_GRILLE:1920308,SWIFT_GLASS:5822719,SWIFT_L_BLUE:2002175,SWIFT_WHITE:15923199,SWIFT_WHEEL:15003644,SWIFT_HEADLIGHT:16774064,SWIFT_PLATE:12767456,NPC_GLASS:4754088,NPC_PLATE_WHITE:9083568,NPC_PLATE_BLUE:2910392,TRAIN_BODY_GREEN:1609538,TRAIN_YELLOW:14271076,TRAIN_BOGIE:9348286,ZABKA_GREEN:1363032,ZABKA_YELLOW:16763938,POCZTA_RED:16720448,POCZTA_YELLOW:16763938,COURIER_UBER:1488986,COURIER_PYSZNE:16742436,COURIER_WOLT:2271487,FOOD_CRUST:16751164,FOOD_CHEESE:16768307,FOOD_RED:16720448,FOOD_LETTUCE:2293606,FOOD_MEAT:12869168,FOOD_RICE:15923199,FOOD_SALMON:16739146,FOOD_NORI:2013300,BLOOD_BRIGHT:16716344,BLOOD_DARK:12060196},Dc=7,Nc=[{id:"ARCADE",name:"NOCNY ARCADE",curb:3501192,sideRoad:4611194,lineSolid:15134714,busZigzag:16763938,cityKamienica:[3560060,4087692,3100788],cityPrl:[2437984,2899310,2240342],npcCars:[6590650,8030392,5936294,9216184,7110836,9873598],npcWheel:8361132,kukuShirt:[16727438,16742436,16765994,16730698,16753190,16737973,16446184],kukuPants:[9076082,13612164,7235704,10127510,11049868],kukuAccent:[16446184,16742436,16765994,16727438,16732754],kukuScooter:[16769126,16749645,16737955,15919324,13950182],uiWhite:15923199,uiCyan:5822719,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"VECTREX",name:"NEO-VECTREX",curb:8161174,sideRoad:5463145,lineSolid:15923199,busZigzag:16763938,cityKamienica:[5660782,6582400,5002852],cityPrl:[3554632,4212822,3028288],npcCars:[13292770,11977426,14410992,11056324,12766683,15002871],npcWheel:9477291,kukuShirt:[16763938,16750874,16769101,16742164,16757794,16766520,16446694],kukuPants:[7239040,8752537,6054766,10002605,8028815],kukuAccent:[16763938,16750874,16769101,15923199,16742164],kukuScooter:[16763938,16750874,16769101,14476526,15923199],uiWhite:16054783,uiCyan:13688040,uiGreen:2293606,uiRed:16720448,uiAmber:16763938},{id:"SODIUM_NIGHT",name:"SODOWE LATARNIE",curb:10252862,sideRoad:7034946,lineSolid:16773334,busZigzag:16758835,cityKamienica:[8017456,9200696,7097386],cityPrl:[5129016,6049602,4471344],npcCars:[11450048,10134704,12765908,9213604,11976392,13686494],npcWheel:8818328,kukuShirt:[2155775,16726200,3713279,13127167,6090495,16735446,15398655],kukuPants:[5073817,5927052,4611456,7110560,5273236],kukuAccent:[2155775,16726200,3713279,15398655,13127167],kukuScooter:[2418431,16729282,5027071,13919999,15135999],uiWhite:16774372,uiCyan:2417919,uiGreen:2293606,uiRed:16721986,uiAmber:16758835}];let eh=0;function La(){return eh}function ni(){return Nc[eh]??Nc[0]}function XS(i){const t=Nc.length;return eh=(i%t+t)%t,ni()}const Uf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Lr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const YS=new Qc(-1,1,1,-1,0,1);class KS extends je{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}}const ZS=new KS;class nh{constructor(t){this._mesh=new _t(ZS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,YS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class qS extends Lr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vo.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new nh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gu extends Lr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class JS extends Lr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class $S{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ae);this._width=n.width,this._height=n.height,e=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Di}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qS(Uf),this.copyPass.material.blending=Ii,this.clock=new am}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}gu!==void 0&&(o instanceof gu?n=!0:o instanceof JS&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jS extends Lr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Zt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const QS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rr extends Lr{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ae(t.x,t.y):new ae(256,256),this.clearColor=new Zt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(r,o,{type:Di}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Qn(r,o,{type:Di});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Qn(r,o,{type:Di});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=QS;this.highPassUniforms=vo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new et(1,1,1),new et(1,1,1),new et(1,1,1),new et(1,1,1),new et(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Uf;this.copyUniforms=vo.clone(h.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:wa,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Zt,this.oldClearAlpha=1,this.basic=new Va,this.fsQuad=new nh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Rr.BlurDirectionX=new ae(1,0);Rr.BlurDirectionY=new ae(0,1);const tM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class eM extends Lr{constructor(){super();const t=tM;this.uniforms=vo.clone(t.uniforms),this.material=new im({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new nh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===of?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===af&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class nM{renderer;scene;camera;uiScene;uiCamera;container;composer;bloomPass;postConfig={enabled:!1,bloomStrength:.35,bloomRadius:.25,bloomThreshold:.85};width=1;height=1;uiHalfH=50;uiHalfW=88.89;aspect=16/9;lastRenderCalls=0;lastRenderTriangles=0;onResizeCallback=null;constructor(t){this.container=t,this.renderer=new VS({antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(0,1),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Cn,this.renderer.toneMapping=Li,t.appendChild(this.renderer.domElement),this.scene=new kh,this.scene.background=new Zt(0),this.camera=new Wn(54,16/9,.1,245),this.uiScene=new kh,this.uiCamera=new Qc(-88.89,88.89,50,-50,-100,100),this.uiCamera.position.set(0,0,10),this.composer=new $S(this.renderer);const e=new jS(this.scene,this.camera);this.composer.addPass(e),this.bloomPass=new Rr(new ae(320,180),this.postConfig.bloomStrength,this.postConfig.bloomRadius,this.postConfig.bloomThreshold),this.bloomPass.enabled=!1,this.composer.addPass(this.bloomPass);const n=new eM;this.composer.addPass(n),window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleResize),window.visualViewport?.addEventListener("resize",this.handleResize),this.handleResize()}setResizeCallback(t){this.onResizeCallback=t,t(this.uiHalfW,this.uiHalfH,this.aspect)}setPostProcessing(t){this.postConfig.enabled=t,this.bloomPass.enabled=t}isPostProcessingEnabled(){return this.postConfig.enabled}render(){if(this.postConfig.enabled){this.renderer.autoClear=!0,this.composer.render();const t=this.renderer.info.render.calls,e=this.renderer.info.render.triangles;this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera),this.lastRenderCalls=t+this.renderer.info.render.calls,this.lastRenderTriangles=e+this.renderer.info.render.triangles}else{this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera);const t=this.renderer.info.render.calls,e=this.renderer.info.render.triangles;this.renderer.clearDepth(),this.renderer.render(this.uiScene,this.uiCamera),this.lastRenderCalls=t+this.renderer.info.render.calls,this.lastRenderTriangles=e+this.renderer.info.render.triangles}}getDrawCallCount(){return this.renderer.info.render.calls}resize(){this.handleResize()}dispose(){window.removeEventListener("resize",this.handleResize),window.removeEventListener("orientationchange",this.handleResize),window.visualViewport?.removeEventListener("resize",this.handleResize),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}handleResize=()=>{const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&e===this.height)return;this.width=t,this.height=e,this.aspect=t/e;const n=Math.min(window.devicePixelRatio||1,Oi.MAX_DPR);if(this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=this.aspect,this.aspect<1){const s=Math.tan(Cc.degToRad(27)),r=Math.pow(1/Math.max(.4,this.aspect),.65),o=Cc.radToDeg(2*Math.atan(s*r));this.camera.fov=Math.min(82,o)}else this.camera.fov=54;this.camera.updateProjectionMatrix(),this.uiHalfH=50,this.uiHalfW=this.uiHalfH*this.aspect,this.uiCamera.left=-this.uiHalfW,this.uiCamera.right=this.uiHalfW,this.uiCamera.top=this.uiHalfH,this.uiCamera.bottom=-this.uiHalfH,this.uiCamera.updateProjectionMatrix(),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.setSize(Math.max(1,Math.floor(t*.5)),Math.max(1,Math.floor(e*.5))),this.onResizeCallback&&this.onResizeCallback(this.uiHalfW,this.uiHalfH,this.aspect)}}function kf(i=typeof window<"u"?window.location.search:""){if(!i)return null;const t=new URLSearchParams(i).get("touch");return t==="1"||t==="true"?!0:t==="0"||t==="false"?!1:null}function Hf(){const i=kf();return i!==null?i:typeof window>"u"?!1:!!window.matchMedia?.("(pointer: coarse)").matches}function iM(){return typeof window>"u"?!1:navigator.standalone===!0?!0:!!(window.matchMedia?.("(display-mode: fullscreen)").matches||window.matchMedia?.("(display-mode: standalone)").matches)}function sM(){if(typeof document>"u")return!1;const i=document,t=document.documentElement,e=!!(i.fullscreenEnabled||i.webkitFullscreenEnabled),n=typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function";return e&&n}class rM{isSupported;isFs=!1;autoFullscreenDone=!1;onChangeCallback=null;constructor(){this.isSupported=!iM()&&sM(),this.isFs=this.readFullscreenState(),typeof document<"u"&&(document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange)),this.isSupported&&Hf()&&typeof window<"u"?window.addEventListener("touchend",this.onFirstTouchEnd,{passive:!0}):this.autoFullscreenDone=!0}isFullscreen(){return this.isFs}setChangeCallback(t){this.onChangeCallback=t}toggle(){this.isSupported&&(this.consumeAutoFullscreen(),this.readFullscreenState()?this.exit():this.enter())}enter(){if(!this.isSupported||typeof document>"u")return;const t=document.documentElement;try{if(typeof t.requestFullscreen=="function"){const e=t.requestFullscreen({navigationUI:"hide"});e&&typeof e.catch=="function"&&e.catch(()=>{try{const n=t.requestFullscreen();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}});return}if(typeof t.webkitRequestFullscreen=="function"){const e=t.webkitRequestFullscreen();e&&typeof e.catch=="function"&&e.catch(()=>{})}}catch{}}exit(){if(typeof document>"u")return;const t=document;try{if(typeof t.exitFullscreen=="function"){const e=t.exitFullscreen();e&&typeof e.catch=="function"&&e.catch(()=>{});return}if(typeof t.webkitExitFullscreen=="function"){const e=t.webkitExitFullscreen();e&&typeof e.catch=="function"&&e.catch(()=>{})}}catch{}}dispose(){this.consumeAutoFullscreen(),typeof document<"u"&&(document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange))}consumeAutoFullscreen(){this.autoFullscreenDone||(this.autoFullscreenDone=!0,typeof window<"u"&&window.removeEventListener("touchend",this.onFirstTouchEnd))}readFullscreenState(){if(typeof document>"u")return!1;const t=document;return!!(t.fullscreenElement||t.webkitFullscreenElement)}onFirstTouchEnd=()=>{this.autoFullscreenDone||(this.consumeAutoFullscreen(),this.readFullscreenState()||this.enter())};onFullscreenChange=()=>{const t=this.readFullscreenState();t!==this.isFs&&(this.isFs=t,this.onChangeCallback&&this.onChangeCallback(t))}}const oM=new Set(["Shift","Control","Alt","Meta"]);class aM{target;keysDown=new Set;activeTouches=new Map;uiButtons=[];buttonCount=0;clickedButtons=[];pressedKeysQueue=[];uiHalfW=88.89;uiHalfH=50;forcedTouch;isTouchMode;hasBrakeZone=!1;brakeZoneRect={id:"brake",cx:0,cy:0,width:0,height:0};anyGestureCallback=null;buttonGestureCallback=null;keyGestureCallback=null;snapshot={steer:0,braking:!1,isTouchMode:!1};constructor(t){this.target=t,this.forcedTouch=kf(),this.isTouchMode=Hf(),this.snapshot.isTouchMode=this.isTouchMode,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),window.addEventListener("touchstart",this.onTouchStart,{passive:!0}),this.target.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}setGestureUnlockCallback(t){this.anyGestureCallback=t}setUserGestureHandlers(t,e){this.buttonGestureCallback=t,this.keyGestureCallback=e}setUiBounds(t,e){this.uiHalfW=t,this.uiHalfH=e}clearButtons(){this.buttonCount=0}registerButton(t,e,n,s,r){const o=this.uiButtons[this.buttonCount];o?(o.id=t,o.cx=e,o.cy=n,o.width=s,o.height=r):this.uiButtons.push({id:t,cx:e,cy:n,width:s,height:r}),this.buttonCount++}setBrakeZoneRect(t,e,n,s){this.brakeZoneRect.cx=t,this.brakeZoneRect.cy=e,this.brakeZoneRect.width=n,this.brakeZoneRect.height=s,this.hasBrakeZone=!0}clearBrakeZone(){this.hasBrakeZone=!1}update(){let t=0;(this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"))&&(t-=1),(this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"))&&(t+=1);let e=this.keysDown.has("Space");if(this.activeTouches.size>0){let n=0;for(const s of this.activeTouches.values())s.isBrake?e=!0:n+=s.uiX<0?-1:1;t===0&&n!==0&&(t=n<0?-1:1)}return this.snapshot.steer=t,this.snapshot.braking=e,this.snapshot.isTouchMode=this.isTouchMode,this.snapshot}consumeKey(t){const e=this.pressedKeysQueue.indexOf(t);return e!==-1?(this.pressedKeysQueue.splice(e,1),!0):!1}consumeButton(t){const e=this.clickedButtons.indexOf(t);return e!==-1?(this.clickedButtons.splice(e,1),!0):!1}endFrame(){this.pressedKeysQueue.length=0,this.clickedButtons.length=0}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),window.removeEventListener("touchstart",this.onTouchStart),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}clientToUi(t,e){const n=this.target.getBoundingClientRect(),s=Math.max(1,n.width),r=Math.max(1,n.height),o=(t-n.left)/s*2-1,a=1-(e-n.top)/r*2;return{uiX:o*this.uiHalfW,uiY:a*this.uiHalfH}}hitTest(t,e,n){return Math.abs(e-t.cx)<=t.width*.5&&Math.abs(n-t.cy)<=t.height*.5}onTouchStart=()=>{this.forcedTouch!==!1&&(this.isTouchMode=!0)};onKeyDown=t=>{this.anyGestureCallback&&this.anyGestureCallback();const e=oM.has(t.key),n=t.ctrlKey||t.altKey||t.metaKey;!e&&!n&&this.forcedTouch!==!0&&this.isTouchMode&&(this.isTouchMode=!1,this.activeTouches.clear()),(t.code==="Space"||t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp"||t.code==="ArrowDown")&&t.preventDefault(),this.keysDown.has(t.code)||(this.pressedKeysQueue.push(t.code),!n&&this.keyGestureCallback&&this.keyGestureCallback(t.code)),this.keysDown.add(t.code)};onKeyUp=t=>{this.keysDown.delete(t.code)};onBlur=()=>{this.keysDown.clear(),this.activeTouches.clear()};onPointerDown=t=>{this.anyGestureCallback&&this.anyGestureCallback(),t.pointerType==="touch"&&this.forcedTouch!==!1&&(this.isTouchMode=!0);const{uiX:e,uiY:n}=this.clientToUi(t.clientX,t.clientY);for(let r=0;r<this.buttonCount;r++){const o=this.uiButtons[r];if(o&&o.id!=="brake"&&this.hitTest(o,e,n)){this.clickedButtons.push(o.id),this.buttonGestureCallback&&this.buttonGestureCallback(o.id);return}}const s=this.hasBrakeZone&&this.hitTest(this.brakeZoneRect,e,n);(t.pointerType==="touch"||s)&&this.activeTouches.set(t.pointerId,{uiX:e,uiY:n,isBrake:s})};onPointerMove=t=>{const e=this.activeTouches.get(t.pointerId);if(!e)return;const{uiX:n,uiY:s}=this.clientToUi(t.clientX,t.clientY);e.uiX=n,e.uiY=s,this.hasBrakeZone&&(e.isBrake=this.hitTest(this.brakeZoneRect,n,s))};onPointerUp=t=>{this.activeTouches.delete(t.pointerId)}}function Fn(i){i.sum=0,i.max=0,i.count=0}function Bn(i,t){i.sum+=t,t>i.max&&(i.max=t),i.count++}function Un(i){return i.count>0?i.sum/i.count:0}class lM{enabled=!1;el=null;lastFlushNow=0;frameStartNow=0;lastFrameIntervalMs=16.67;sFrame={sum:0,max:0,count:0};sTotalCpu={sum:0,max:0,count:0};sAudio={sum:0,max:0,count:0};sWorld={sum:0,max:0,count:0};sEvents={sum:0,max:0,count:0};sTraffic={sum:0,max:0,count:0};sTrSync={sum:0,max:0,count:0};sTrAgents={sum:0,max:0,count:0};sTrKuk={sum:0,max:0,count:0};sVfx={sum:0,max:0,count:0};sUi={sum:0,max:0,count:0};sRender={sum:0,max:0,count:0};lastDc=0;maxDc=0;lastTris=0;lastGeos=0;lastProgs=0;lastAgents=0;lastParked=0;lastKuk=0;lastLanes=0;constructor(){if(typeof window>"u"||typeof document>"u")return;const t=new URLSearchParams(window.location.search);this.enabled=t.get("perf")==="1"||t.get("perf")==="true";const e=document.createElement("pre");e.style.cssText="position:fixed;top:6px;left:6px;z-index:9999;margin:0;padding:6px 8px;background:rgba(0,0,0,0.78);color:#22ff66;font:11px/1.3 monospace;pointer-events:none;white-space:pre;border:1px solid rgba(34,255,102,0.35);display:"+(this.enabled?"block":"none"),document.body.appendChild(e),this.el=e}toggle(){this.setEnabled(!this.enabled)}setEnabled(t){this.enabled=t,this.el&&(this.el.style.display=t?"block":"none"),this.resetWindow(performance.now())}beginFrame(t,e){this.enabled&&(this.frameStartNow=t,this.lastFrameIntervalMs=e)}recordAudio(t){this.enabled&&Bn(this.sAudio,t)}recordWorld(t){this.enabled&&Bn(this.sWorld,t)}recordEvents(t){this.enabled&&Bn(this.sEvents,t)}recordTraffic(t,e){this.enabled&&(Bn(this.sTraffic,t),Bn(this.sTrSync,e.syncMs),Bn(this.sTrAgents,e.agentsMs),Bn(this.sTrKuk,e.kukMs),this.lastAgents=e.agentsCount,this.lastParked=e.parkedCount,this.lastKuk=e.kukCount,this.lastLanes=e.lanesCount)}recordVfx(t){this.enabled&&Bn(this.sVfx,t)}recordUi(t){this.enabled&&Bn(this.sUi,t)}recordRender(t,e){if(!this.enabled)return;Bn(this.sRender,t);const n=e.renderer.info;this.lastDc=e.lastRenderCalls,this.lastDc>this.maxDc&&(this.maxDc=this.lastDc),this.lastTris=e.lastRenderTriangles,this.lastGeos=n.memory.geometries,this.lastProgs=n.programs?n.programs.length:0}endFrame(t){if(!this.enabled||(Bn(this.sFrame,this.lastFrameIntervalMs),Bn(this.sTotalCpu,t-this.frameStartNow),t-this.lastFlushNow<250))return;const e=Un(this.sFrame),n=e>.01?1e3/e:0;this.el&&(this.el.textContent=`FPS ${n.toFixed(0).padStart(3)} | dt ${e.toFixed(1)}/${this.sFrame.max.toFixed(1)}ms | cpu ${Un(this.sTotalCpu).toFixed(1)}/${this.sTotalCpu.max.toFixed(1)}ms
DC ${String(this.lastDc).padStart(3)} (pk ${this.maxDc}) | tris ${(this.lastTris/1e3).toFixed(1)}k | geo ${this.lastGeos} prg ${this.lastProgs}
NPC ${this.lastAgents} | PRK ${this.lastParked} | KUK ${this.lastKuk} | LANES ${this.lastLanes}
world  ${Un(this.sWorld).toFixed(2)}/${this.sWorld.max.toFixed(1)}  events ${Un(this.sEvents).toFixed(2)}/${this.sEvents.max.toFixed(1)}
traff  ${Un(this.sTraffic).toFixed(2)}/${this.sTraffic.max.toFixed(1)}  (sy:${Un(this.sTrSync).toFixed(2)} ag:${Un(this.sTrAgents).toFixed(2)} ku:${Un(this.sTrKuk).toFixed(2)})
audio  ${Un(this.sAudio).toFixed(2)}/${this.sAudio.max.toFixed(1)}  ui ${Un(this.sUi).toFixed(2)}  vfx ${Un(this.sVfx).toFixed(2)}
render ${Un(this.sRender).toFixed(2)}/${this.sRender.max.toFixed(1)}`),this.resetWindow(t)}resetWindow(t){this.lastFlushNow=t,Fn(this.sFrame),Fn(this.sTotalCpu),Fn(this.sAudio),Fn(this.sWorld),Fn(this.sEvents),Fn(this.sTraffic),Fn(this.sTrSync),Fn(this.sTrAgents),Fn(this.sTrKuk),Fn(this.sVfx),Fn(this.sUi),Fn(this.sRender)}}function _u(i){const e=new Float32Array(1024),n=Math.max(1,i),s=Math.PI/180;for(let r=0;r<1024;r++){const o=r*2/1024-1;e[r]=(3+n)*o*20*s/(Math.PI+n*Math.abs(o))}return e}function sn(i,t,e,n,s,r,o,a,l){const c=i.createBufferSource();c.buffer=t;const h=i.createBiquadFilter();h.type=o,h.frequency.setValueAtTime(r,n),h.Q.setValueAtTime(a,n);const d=i.createGain(),u=Math.max(.008,s);d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(l,n+Math.min(.004,u*.25)),d.gain.exponentialRampToValueAtTime(1e-4,n+u),d.gain.linearRampToValueAtTime(0,n+u+.005),c.connect(h),h.connect(d),d.connect(e);const f=Math.max(0,t.duration-u-.05);c.start(n,Math.random()*f,u+.015)}function Ln(i,t,e,n,s,r){const o=i.createOscillator(),a=i.createGain(),l=Math.max(.015,s);o.type="sine",o.frequency.setValueAtTime(n,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(r,e+.002),a.gain.exponentialRampToValueAtTime(1e-4,e+l),a.gain.linearRampToValueAtTime(0,e+l+.005),o.connect(a),a.connect(t),o.start(e),o.stop(e+l+.012)}function cM(i,t,e){const n=i.currentTime+.002;Ln(i,t,n,2350,.032,.22),sn(i,e,t,n,.018,4200,"highpass",1.2,.16);const s=n+.024;Ln(i,t,s,3950,.042,.3),Ln(i,t,s,1420,.035,.18),sn(i,e,t,s,.024,5200,"bandpass",2.4,.26)}function hM(i,t,e,n){const s=i.currentTime+.004;Ln(i,t,s,2850,.018,.24),sn(i,e,t,s,.014,4200,"highpass",1.1,.16);const r=i.createWaveShaper();r.curve=n,r.oversample="2x";const o=s+.025,a=6,l=.092,c=i.createBiquadFilter();c.type="highpass",c.frequency.setValueAtTime(135,s),c.Q.setValueAtTime(.7,s),r.connect(c),c.connect(t);for(let f=0;f<a;f++){const p=o+f*l,_=i.createOscillator(),m=i.createOscillator(),g=i.createBiquadFilter(),x=i.createGain(),M=38+f*2.4;_.type="sawtooth",_.frequency.setValueAtTime(M*.92,p),_.frequency.exponentialRampToValueAtTime(M*1.24,p+.038),_.frequency.exponentialRampToValueAtTime(M*.88,p+.084),m.type="triangle",m.frequency.setValueAtTime(M*2,p),m.frequency.exponentialRampToValueAtTime(M*2.55,p+.038),m.frequency.exponentialRampToValueAtTime(M*1.85,p+.084),g.type="lowpass",g.frequency.setValueAtTime(760+f*55,p),g.frequency.exponentialRampToValueAtTime(1320+f*70,p+.038),g.frequency.exponentialRampToValueAtTime(620,p+.084),g.Q.setValueAtTime(1.6,p),x.gain.setValueAtTime(1e-4,p),x.gain.linearRampToValueAtTime(.28,p+.012),x.gain.exponentialRampToValueAtTime(.04,p+.078),x.gain.linearRampToValueAtTime(0,p+.088),_.connect(g),m.connect(g),g.connect(x),x.connect(r),_.start(p),m.start(p),_.stop(p+.092),m.stop(p+.092),sn(i,e,t,p,.068,780+f*45,"bandpass",1.7,.14),sn(i,e,t,p,.048,1750+f*60,"bandpass",2.2,.085)}const h=o+a*l-.016,d=i.createOscillator(),u=i.createGain();d.type="triangle",d.frequency.setValueAtTime(128,h),d.frequency.exponentialRampToValueAtTime(66,h+.08),u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(.24,h+.01),u.gain.exponentialRampToValueAtTime(1e-4,h+.09),u.gain.linearRampToValueAtTime(0,h+.1),d.connect(u),u.connect(r),d.start(h),d.stop(h+.105),sn(i,e,t,h,.085,580,"bandpass",1.2,.18)}function uM(i,t,e){const n=i.currentTime+.002,s=i.createOscillator(),r=i.createGain();s.type="sine",s.frequency.setValueAtTime(210,n),s.frequency.exponentialRampToValueAtTime(52,n+.11),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.52,n+.005),r.gain.exponentialRampToValueAtTime(1e-4,n+.14),r.gain.linearRampToValueAtTime(0,n+.15),s.connect(r),r.connect(t),s.start(n),s.stop(n+.16);const o=i.createBufferSource();o.buffer=e;const a=i.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1450,n),a.frequency.exponentialRampToValueAtTime(340,n+.09),a.Q.setValueAtTime(2.8,n);const l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.55,n+.004),l.gain.exponentialRampToValueAtTime(1e-4,n+.11),l.gain.linearRampToValueAtTime(0,n+.12),o.connect(a),a.connect(l),l.connect(t),o.start(n,Math.random()*.5,.13);const c=n+.014;sn(i,e,t,c,.18,2800,"bandpass",1.8,.36);const h=[740,1290,2180,3420];for(let d=0;d<h.length;d++){const u=h[d]??1200,f=c+d*.019;Ln(i,t,f,u,.09+d*.015,.15)}}function dM(i,t,e,n){const s=Math.max(.18,Math.min(1,n)),r=i.currentTime+.002,o=i.createOscillator(),a=i.createGain();o.type="triangle",o.frequency.setValueAtTime(165+s*45,r),o.frequency.exponentialRampToValueAtTime(62,r+.075),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.32*s,r+.004),a.gain.exponentialRampToValueAtTime(1e-4,r+.09),a.gain.linearRampToValueAtTime(0,r+.096),o.connect(a),a.connect(t),o.start(r),o.stop(r+.1),sn(i,e,t,r+.008,.075,1900,"bandpass",2.2,.16*s),Ln(i,t,r+.01,980+Math.random()*260,.055,.12*s),Ln(i,t,r+.032,1680+Math.random()*340,.048,.09*s)}function fM(i,t,e,n,s,r){const o=i.currentTime+.002,a=i.createOscillator(),l=i.createGain();a.type="sine",a.frequency.setValueAtTime(r?92:135,o),a.frequency.exponentialRampToValueAtTime(r?24:34,o+(r?.65:.36)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(r?.9:.72,o+.006),l.gain.exponentialRampToValueAtTime(1e-4,o+(r?.75:.42)),l.gain.linearRampToValueAtTime(0,o+(r?.78:.44)),a.connect(l),l.connect(t),a.start(o),a.stop(o+(r?.8:.46));const c=i.createBufferSource();c.buffer=e;const h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(3400,o),h.frequency.exponentialRampToValueAtTime(380,o+(r?.72:.48)),h.Q.setValueAtTime(1.5,o);const d=i.createWaveShaper();d.curve=s;const u=i.createGain(),f=r?.76:.5;u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(r?.72:.58,o+.008),u.gain.exponentialRampToValueAtTime(1e-4,o+f),u.gain.linearRampToValueAtTime(0,o+f+.02),c.connect(h),h.connect(d),d.connect(u),u.connect(t),c.start(o,0,f+.04);const p=[4100,5350,6200,4800,7100,5900];for(let _=0;_<p.length;_++){const m=p[_]??5e3,g=o+.02+_*.032;Ln(i,t,g,m,.075,.11),sn(i,e,t,g,.045,m,"bandpass",5,.14)}if(r){const _=o+.06,m=.85,g=[110,138.59,164.81],x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(760,_),x.frequency.exponentialRampToValueAtTime(340,_+m),x.Q.setValueAtTime(2,_);const M=i.createWaveShaper();M.curve=n;const v=i.createGain();v.gain.setValueAtTime(1e-4,_),v.gain.linearRampToValueAtTime(.32,_+.045),v.gain.setValueAtTime(.28,_+m*.65),v.gain.exponentialRampToValueAtTime(1e-4,_+m),v.gain.linearRampToValueAtTime(0,_+m+.02),x.connect(M),M.connect(v),v.connect(t);for(const S of g){const E=i.createOscillator();E.type="sawtooth",E.frequency.setValueAtTime(S,_),E.frequency.linearRampToValueAtTime(S*.965,_+m),E.connect(x),E.start(_),E.stop(_+m+.03)}}}function pM(i,t,e){const n=i.currentTime+.002;sn(i,e,t,n,.065,1350,"bandpass",1.6,.56),sn(i,e,t,n+.018,.05,2900,"bandpass",2.2,.34);const s=i.createOscillator(),r=i.createGain();s.type="triangle",s.frequency.setValueAtTime(420,n),s.frequency.exponentialRampToValueAtTime(115,n+.075),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.42,n+.003),r.gain.exponentialRampToValueAtTime(1e-4,n+.09),r.gain.linearRampToValueAtTime(0,n+.1),s.connect(r),r.connect(t),s.start(n),s.stop(n+.11),Ln(i,t,n+.01,960,.16,.22),Ln(i,t,n+.015,1840,.12,.14)}function mM(i,t,e){const n=i.currentTime+.002,s=[{freq:880,gain:.24,decay:.44},{freq:1765,gain:.15,decay:.34},{freq:2435,gain:.11,decay:.24},{freq:3290,gain:.07,decay:.16}];for(const r of s)Ln(i,t,n,r.freq,r.decay,r.gain);sn(i,e,t,n,.014,4800,"highpass",1,.12)}function gM(i,t,e){const n=i.currentTime+.005,s=.68,r=[174.61,206.5],o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(640,n),o.frequency.exponentialRampToValueAtTime(420,n+s),o.Q.setValueAtTime(1.4,n);const a=i.createWaveShaper();a.curve=e;const l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.22,n+.012),l.gain.setValueAtTime(.19,n+s*.45),l.gain.exponentialRampToValueAtTime(1e-4,n+s),l.gain.linearRampToValueAtTime(0,n+s+.02),o.connect(a),a.connect(l),l.connect(t);for(const c of r){const h=i.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(c,n),h.frequency.linearRampToValueAtTime(c*.985,n+s),h.connect(o),h.start(n),h.stop(n+s+.03)}}const Gf=[0,43.65,43.65,51.91,0,43.65,65.41,43.65,0,43.65,58.27,43.65,0,51.91,43.65,38.89],_M=[0,43.65,0,51.91,43.65,0,65.41,58.27,0,43.65,51.91,0,43.65,65.41,58.27,43.65],SM=[0,38.89,38.89,38.89,0,46.25,38.89,51.91,0,38.89,38.89,46.25,0,51.91,46.25,34.65],MM=[Gf,_M,SM],Wf=[174.61,0,207.65,174.61,261.63,174.61,0,311.13,174.61,207.65,233.08,0,261.63,207.65,174.61,155.56],xM=[207.65,174.61,0,261.63,207.65,0,311.13,261.63,233.08,174.61,261.63,0,311.13,261.63,207.65,174.61],vM=[155.56,0,155.56,185,233.08,0,155.56,277.18,155.56,185,0,233.08,277.18,233.08,185,138.59],EM=[Wf,xM,vM],TM=[1,.55,.75,.65,1,.55,.7,.9,.8,.6,.95,.6,.85,.7,.75,.9],AM=[.35,.55,0,.75,.35,.5,0,.8,.35,.55,0,.7,.35,.6,0,.85],Su=[[174.61,207.65,261.63,311.13],[138.59,174.61,207.65,261.63],[155.56,196,233.08,311.13],[130.81,155.56,196,233.08]],yM=[0,0,43.65,43.65,0,0,43.65,0,0,43.65,0,51.91,0,0,43.65,38.89],bM=[0,0,43.65,0,0,43.65,43.65,0,0,0,51.91,43.65,0,43.65,0,38.89],RM=[0,0,43.65,43.65,0,0,51.91,43.65,0,38.89,0,38.89,0,38.89,43.65,0],wM=[0,0,.95,.55,0,.65,.9,.55,0,.72,.85,.92,0,.7,.82,.68];function CM(i,t,e){const{ctx:n,noiseBuffer:s,stem0Gain:r,stem1Gain:o,stem2Gain:a,kickDrive:l,menuMode:c,menuBassGain:h,menuBassDest:d,menuPercDest:u,menuDroneDuckGain:f,stepDurationSec:p,speedKmh:_,district:m,phase:g,tension:x,loopLevel:M,fireTransitionSweep:v,firePeakFill:S}=i,E=t%16,y=Math.floor(t/16),w=y%4,A=y%8,T=Math.max(0,Math.min(1,x)),R=g==="RELIEF",F=g==="BUILDUP",O=g==="PEAK",U=c||h!==null&&h.gain.value>.005;if(v&&E===0&&o!==null&&s!==null&&FM(n,s,o,e),r!==null){if(E%4===0)PM(n,s,l??r,r,e);else if(E%4===2||E%4===3){const P=c?.35:1,D=(E%4===2?.28:.18)*P,N=m===2?38.89:43.65,C=m===2?34.65:38.89,k=w===3&&E>=12?C:N;IM(n,r,e,p,k,D)}}if(U&&d!==null){if(E%4===0&&f!==null){const k=p*4;f.gain.cancelScheduledValues(e),f.gain.setValueAtTime(.12,e),f.gain.linearRampToValueAtTime(.018,e+.012),f.gain.linearRampToValueAtTime(.145,e+k*.74),f.gain.linearRampToValueAtTime(.12,e+k*.98)}const P=.5-.5*Math.cos(t%128/128*Math.PI*2),D=m===2?.8909:1,C=(w===3?RM:w===2?bM:yM)[E]??0;if(C>0){const k=wM[E]??.75,V=A>=4&&w!==3&&E===11?2:1;UM(n,d,e,p,C*D*V,k,P,V>1.5)}if(s!==null&&(E%4===1||E%4===3)){const k=E%4===1?.24:.19;kM(n,s,d,e,p,k*(.85+P*.3))}u!==null&&((w%2===1&&E===14||w===3&&E===6||A===6&&E===10)&&HM(n,u,e,(E===6?128:106)*D,.26),s!==null&&A>=4&&E%4===2&&sn(n,s,u,e,.036,780+P*220,"bandpass",2.8,.055))}if(o!==null&&(_>.5||o.gain.value>.005)){const P=AM[E]??0;if(P>0&&s!==null){const C=(m===1?1.15:1)*(O?1.12:R?.8:1);Mu(n,s,o,e,!1,P*.24*C)}if(E%4===2&&s!==null&&Mu(n,s,o,e,!0,R?.2:.28),s!==null&&(E===4||E===12)&&(m===1||O||M>0)&&OM(n,s,o,e,O?.24:.17),s!==null&&(F&&w===3&&E>=8||S&&E>=10)){const C=(E-7)/9;sn(n,s,o,e,.032,1800+C*2200,"bandpass",2.6,.08+C*.18)}const N=(MM[m]??Gf)[E]??0;N>0&&LM(n,o,e,p,N*(w===2?.8909:1),E%2===1,T)}if(a!==null&&(_>=42||a.gain.value>.005)){if(E%2===0&&s!==null&&!(R&&w%2===0)){const k=(E%4===2?.22:.11)*(O?1.18:1);BM(n,s,a,e,k)}m===2&&(F||O)&&(E===6||E===14)&&Ln(n,a,e,E===6?2680:3120,.085,.11);const D=(EM[m]??Wf)[E]??0,N=TM[E]??0;if(D>0&&N>0&&DM(n,a,e,p,D,N*(R?.72:1),w,T,m),E===0||!R&&(E===6||E===11)||O&&E===14||w%2===1&&E===14){const k=Su[w]??Su[0];if(k!==void 0){const V=m===2?.8909:1,K=(E===0?.24:.17)*(O?1.15:R?.78:1);NM(n,a,e,k,K,V)}}}}function PM(i,t,e,n,s){const r=i.createOscillator(),o=i.createGain();r.type="sine",r.frequency.setValueAtTime(165,s),r.frequency.exponentialRampToValueAtTime(52,s+.042),r.frequency.exponentialRampToValueAtTime(41,s+.24),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.95,s+.003),o.gain.exponentialRampToValueAtTime(.32,s+.085),o.gain.exponentialRampToValueAtTime(1e-4,s+.29),o.gain.linearRampToValueAtTime(0,s+.305),r.connect(o),o.connect(e),r.start(s),r.stop(s+.315),t!==null&&sn(i,t,n,s,.011,2100,"bandpass",1.8,.24)}function IM(i,t,e,n,s,r){const o=i.createOscillator(),a=i.createBiquadFilter(),l=i.createGain();o.type="triangle",o.frequency.setValueAtTime(s,e),a.type="lowpass",a.frequency.setValueAtTime(115,e),a.Q.setValueAtTime(1.2,e);const c=n*.95;l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(r,e+.014),l.gain.exponentialRampToValueAtTime(1e-4,e+c),l.gain.linearRampToValueAtTime(0,e+c+.008),o.connect(a),a.connect(l),l.connect(t),o.start(e),o.stop(e+c+.015)}function Mu(i,t,e,n,s,r){const o=i.createBufferSource();o.buffer=t;const a=i.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(s?6800:8800,n),a.Q.setValueAtTime(s?1.4:.9,n);const l=i.createGain(),c=s?.145:.038;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(r,n+.002),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.005),o.connect(a),a.connect(l),l.connect(e),o.start(n,Math.random()*1.2,c+.015)}function LM(i,t,e,n,s,r,o){const a=i.createOscillator(),l=i.createBiquadFilter(),c=i.createGain();a.type="sawtooth",a.frequency.setValueAtTime(s,e);const h=.8+o*.45;l.type="lowpass",l.Q.setValueAtTime(r?5.2+o*1.4:3.2,e),l.frequency.setValueAtTime((r?980:620)*h,e),l.frequency.exponentialRampToValueAtTime(140,e+n*.88);const d=n*.9,u=r?.34:.24;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(u,e+.006),c.gain.exponentialRampToValueAtTime(1e-4,e+d),c.gain.linearRampToValueAtTime(0,e+d+.006),a.connect(l),l.connect(c),c.connect(t),a.start(e),a.stop(e+d+.012)}function DM(i,t,e,n,s,r,o,a,l){const c=i.createOscillator(),h=i.createBiquadFilter(),d=i.createGain();c.type=l===1?"square":"sawtooth",c.frequency.setValueAtTime(s,e);const u=1+o*.14,f=.72+a*.65,p=(920+r*1650)*u*f;h.type="lowpass",h.Q.setValueAtTime(l===1?10:8.5,e),h.frequency.setValueAtTime(Math.min(5400,p),e),h.frequency.exponentialRampToValueAtTime(240,e+n*.85);const _=n*.88;d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.16*r,e+.005),d.gain.exponentialRampToValueAtTime(1e-4,e+_),d.gain.linearRampToValueAtTime(0,e+_+.005),c.connect(h),h.connect(d),d.connect(t),c.start(e),c.stop(e+_+.012)}function NM(i,t,e,n,s,r=1){const o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1450,e),o.frequency.exponentialRampToValueAtTime(360,e+.19),o.Q.setValueAtTime(2.4,e);const a=i.createGain(),l=.21;a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.007),a.gain.exponentialRampToValueAtTime(1e-4,e+l),a.gain.linearRampToValueAtTime(0,e+l+.01),o.connect(a),a.connect(t);for(let c=0;c<n.length;c++){const h=(n[c]??174.61)*r,d=i.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(h,e),d.detune.setValueAtTime((c-1.5)*6,e),d.connect(o),d.start(e),d.stop(e+l+.018)}}function OM(i,t,e,n,s){sn(i,t,e,n,.025,1350,"bandpass",1.8,s*.75),sn(i,t,e,n+.012,.085,1650,"bandpass",1.4,s)}function FM(i,t,e,n){const s=i.createBufferSource();s.buffer=t;const r=i.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(4200,n),r.frequency.exponentialRampToValueAtTime(1400,n+.72),r.Q.setValueAtTime(1.2,n);const o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.24,n+.015),o.gain.exponentialRampToValueAtTime(1e-4,n+.78),o.gain.linearRampToValueAtTime(0,n+.8),s.connect(r),r.connect(o),o.connect(e),s.start(n,Math.random()*.8,.82)}function BM(i,t,e,n,s){const r=i.createBufferSource();r.buffer=t;const o=i.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(7600,n),o.Q.setValueAtTime(2.6,n);const a=i.createGain(),l=.15;a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(s,n+.003),a.gain.exponentialRampToValueAtTime(1e-4,n+l),a.gain.linearRampToValueAtTime(0,n+l+.005),r.connect(o),o.connect(a),a.connect(e),r.start(n,Math.random()*1.2,l+.012),Ln(i,e,n,5420,.09,s*.25)}function UM(i,t,e,n,s,r,o,a){const l=i.createOscillator(),c=i.createOscillator(),h=i.createGain(),d=i.createBiquadFilter(),u=i.createGain();l.type="sawtooth",l.frequency.setValueAtTime(s,e),c.type="sine",c.frequency.setValueAtTime(a?s*.5:s,e),h.gain.setValueAtTime(a?.55:.72,e);const f=(a?210:195+r*155)+o*115;d.type="lowpass",d.Q.setValueAtTime(a?2.8:3.2+o*1.4,e),d.frequency.setValueAtTime(f,e),d.frequency.exponentialRampToValueAtTime(92,e+n*.88);const p=n*(a?.72:.96),_=(a?.22:.34)*r;u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(_,e+.008),u.gain.exponentialRampToValueAtTime(1e-4,e+p),u.gain.linearRampToValueAtTime(0,e+p+.008),l.connect(d),c.connect(h),h.connect(d),d.connect(u),u.connect(t),l.start(e),c.start(e),l.stop(e+p+.015),c.stop(e+p+.015)}function kM(i,t,e,n,s,r){const o=i.createBufferSource();o.buffer=t;const a=i.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(145,n),a.frequency.exponentialRampToValueAtTime(72,n+s*1.05),a.Q.setValueAtTime(2.4,n);const l=i.createGain(),c=s*1.1;l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(r,n+.018),l.gain.exponentialRampToValueAtTime(1e-4,n+c),l.gain.linearRampToValueAtTime(0,n+c+.01),o.connect(a),a.connect(l),l.connect(e),o.start(n,Math.random()*1.1,c+.02)}function HM(i,t,e,n,s){const r=i.createOscillator(),o=i.createBiquadFilter(),a=i.createGain();r.type="triangle",r.frequency.setValueAtTime(n,e),r.frequency.exponentialRampToValueAtTime(n*.48,e+.13),o.type="lowpass",o.frequency.setValueAtTime(290,e),o.Q.setValueAtTime(1.6,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+.16),a.gain.linearRampToValueAtTime(0,e+.17),r.connect(o),o.connect(a),a.connect(t),r.start(e),r.stop(e+.18)}const GM=25,WM=.12,xu=.85,vu=.78,zM=Gt.GEARS.map(i=>i.maxKmh);class VM{ctx=null;masterGain=null;compressor=null;musicBus=null;musicUpperFilter=null;stem0Gain=null;stem1Gain=null;stem2Gain=null;kickDrive=null;menuBassGain=null;menuBassFilter=null;menuBassDrive=null;menuDroneOsc1=null;menuDroneOsc2=null;menuDroneLfo=null;menuDroneFilter=null;menuDroneDuckGain=null;ownedIntermediateNodes=[];engineBus=null;sfxBus=null;engineSaw=null;engineTri=null;engineSub=null;engineFilter=null;engineOutGain=null;brakeNoiseSrc=null;brakeMainFilter=null;brakeSquealFilter=null;brakeGain=null;noiseBuffer=null;softDriveCurve=_u(18);hardDriveCurve=_u(65);bpm=jn.TECHNO_BPM;beatDurationSec=60/jn.TECHNO_BPM;stepDurationSec=60/jn.TECHNO_BPM/4;disposed=!1;muted=!1;musicActive=!1;menuMode=!1;schedulerTimer=null;schedulerRunning=!1;musicStartTime=0;nextStepTime=0;currentStep=0;beatIndexOffset=0;fallbackElapsed=0;hasTriggeredFirstBeat=!1;kickEnergy=0;beatIndex=0;barIndex=0;beatPhase=0;beatState={kickEnergy:0,beatIndex:0,barIndex:0,beatPhase:0,bpm:jn.TECHNO_BPM};lastSpeedKmh=0;lastHitSfxTime=-1;lastBumpSfxTime=-1;ignitionElapsedSec=99;lastStem0Target=-1;lastStem1Target=-1;lastStem2Target=-1;lastMenuBassTarget=-1;lastMenuDroneHz=-1;lastUpperCutoff=-1;visibilityBound=!1;appliedDistrict=0;pendingDistrict=0;directorPhase="CRUISE";directorTension=.25;directorLoopLevel=0;lastTransitionSeq=0;pendingTransitionSweep=!1;lastPeakSeq=0;pendingPeakFill=!1;onVisibilityChange=()=>{this.disposed||this.ctx===null||typeof document>"u"||(document.hidden?(this.stopScheduler(),this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})):this.ctx.state!=="running"&&this.ctx.resume().then(()=>{!this.disposed&&this.musicActive&&!this.schedulerRunning&&this.startScheduler()}).catch(()=>{}))};unlock(){if(this.disposed||typeof window>"u")return;if(!this.visibilityBound&&typeof document<"u"&&(document.addEventListener("visibilitychange",this.onVisibilityChange),this.visibilityBound=!0),this.ctx===null){const e=window,n=window.AudioContext??e.webkitAudioContext;if(!n)return;try{this.ctx=new n}catch{return}this.buildAudioGraph(this.ctx)}const t=this.ctx;t.state!=="running"?t.resume().then(()=>{this.disposed||this.musicActive&&!this.schedulerRunning&&this.startScheduler()}).catch(()=>{}):this.musicActive&&!this.schedulerRunning&&this.startScheduler()}setMusicActive(t){if(!(this.disposed||this.musicActive===t)){if(this.musicActive=t,t){if(this.hasTriggeredFirstBeat=!1,this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;if(this.musicBus.gain.setTargetAtTime(vu,e,.06),this.menuBassGain!==null){const n=this.menuMode?.88:0;this.lastMenuBassTarget=n,this.menuBassGain.gain.setTargetAtTime(n,e,.22)}this.ctx.state==="running"&&this.startScheduler()}}else if(this.stopScheduler(),this.ctx!==null&&this.musicBus!==null){const e=this.ctx.currentTime;this.musicBus.gain.setTargetAtTime(0,e,.08)}}}setMenuMode(t){if(!(this.disposed||this.menuMode===t)&&(this.menuMode=t,this.ctx!==null&&this.menuBassGain!==null)){const e=this.ctx.currentTime,n=this.musicActive&&t?.88:0;this.lastMenuBassTarget=n,this.menuBassGain.gain.setTargetAtTime(n,e,t?.22:.26)}}setMuted(t){if(this.muted=t,this.ctx!==null&&this.masterGain!==null){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(t?0:xu,e,.025)}}isMuted(){return this.muted}update(t,e,n,s,r,o,a=0,l=0){if(this.disposed)return;const c=Math.max(0,Math.min(t,.1)),h=Math.max(0,e);this.lastSpeedKmh=h,this.updateBeatClock(c),this.ignitionElapsedSec<2&&(this.ignitionElapsedSec+=c);const d=this.ctx;if(d===null||d.state!=="running")return;this.musicActive&&(this.schedulerRunning?this.scheduleAhead():this.startScheduler());const u=d.currentTime;this.updateMusicStems(u,h),this.updateEngineSound(u,h,n,s,o,l),this.updateBrakeSound(u,h,r,a)}setDirectorState(t){this.pendingDistrict=t.district,this.directorPhase=t.phase,this.directorTension=t.tension,this.directorLoopLevel=t.loopLevel,t.transitionSeq!==this.lastTransitionSeq&&(this.lastTransitionSeq=t.transitionSeq,t.transitionSeq>0?this.pendingTransitionSweep=!0:(this.appliedDistrict=t.district,this.pendingTransitionSweep=!1)),t.peakSeq!==this.lastPeakSeq&&(this.lastPeakSeq=t.peakSeq,t.peakSeq>0?this.pendingPeakFill=!0:this.pendingPeakFill=!1)}getBeatState(){return this.beatState.kickEnergy=this.kickEnergy,this.beatState.beatIndex=this.beatIndex,this.beatState.barIndex=this.barIndex,this.beatState.beatPhase=this.beatPhase,this.beatState.bpm=this.bpm,this.beatState}playSeatbeltClick(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||cM(t,this.sfxBus,this.noiseBuffer)}playIgnitionStart(){this.ignitionElapsedSec=0;const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||hM(t,this.sfxBus,this.noiseBuffer,this.softDriveCurve)}playKukuriniarzHit(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||t.currentTime-this.lastHitSfxTime<.04||(this.lastHitSfxTime=t.currentTime,uM(t,this.sfxBus,this.noiseBuffer))}playKukuriniarzBump(t=.6){const e=this.getReadyContext();e===null||this.sfxBus===null||this.noiseBuffer===null||e.currentTime-this.lastBumpSfxTime<.04||(this.lastBumpSfxTime=e.currentTime,dM(e,this.sfxBus,this.noiseBuffer,t))}playCrash(t=!1){const e=this.getReadyContext();e===null||this.sfxBus===null||this.noiseBuffer===null||fM(e,this.sfxBus,this.noiseBuffer,this.softDriveCurve,this.hardDriveCurve,t)}playPatienceHorn(){const t=this.getReadyContext();t===null||this.sfxBus===null||gM(t,this.sfxBus,this.softDriveCurve)}playBarrierSnap(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||pM(t,this.sfxBus,this.noiseBuffer)}playRailwayPing(){const t=this.getReadyContext();t===null||this.sfxBus===null||this.noiseBuffer===null||mM(t,this.sfxBus,this.noiseBuffer)}dispose(){if(this.disposed)return;this.disposed=!0,this.musicActive=!1,this.stopScheduler();const t=[this.engineSaw,this.engineTri,this.engineSub,this.brakeNoiseSrc,this.menuDroneOsc1,this.menuDroneOsc2,this.menuDroneLfo];for(const n of t)if(n!==null){try{n.stop()}catch{}try{n.disconnect()}catch{}}this.visibilityBound&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.onVisibilityChange),this.visibilityBound=!1);const e=[this.engineFilter,this.engineOutGain,this.brakeMainFilter,this.brakeSquealFilter,this.brakeGain,this.kickDrive,this.menuBassFilter,this.menuBassDrive,this.menuBassGain,this.menuDroneFilter,this.menuDroneDuckGain,this.stem0Gain,this.stem1Gain,this.stem2Gain,this.musicUpperFilter,this.musicBus,this.engineBus,this.sfxBus,this.compressor,this.masterGain,...this.ownedIntermediateNodes];this.ownedIntermediateNodes.length=0;for(const n of e)if(n!==null)try{n.disconnect()}catch{}if(this.ctx!==null){const n=this.ctx;this.ctx=null,n.close().catch(()=>{})}this.engineSaw=null,this.engineTri=null,this.engineSub=null,this.engineFilter=null,this.engineOutGain=null,this.brakeNoiseSrc=null,this.brakeMainFilter=null,this.brakeSquealFilter=null,this.brakeGain=null,this.kickDrive=null,this.menuBassGain=null,this.menuBassFilter=null,this.menuBassDrive=null,this.menuDroneOsc1=null,this.menuDroneOsc2=null,this.menuDroneLfo=null,this.menuDroneFilter=null,this.menuDroneDuckGain=null,this.stem0Gain=null,this.stem1Gain=null,this.stem2Gain=null,this.musicUpperFilter=null,this.musicBus=null,this.engineBus=null,this.sfxBus=null,this.compressor=null,this.masterGain=null,this.noiseBuffer=null}buildAudioGraph(t){const e=Math.floor(t.sampleRate*2),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let H=0;H<e;H++)s[H]=Math.random()*2-1;this.noiseBuffer=n;const r=t.createGain();r.gain.value=this.muted?0:xu;const o=t.createDynamicsCompressor();o.threshold.value=-10,o.knee.value=12,o.ratio.value=6,o.attack.value=.004,o.release.value=.14,r.connect(o),o.connect(t.destination),this.masterGain=r,this.compressor=o;const a=t.createGain();a.gain.value=this.musicActive?vu:0,a.connect(r);const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=16e3,l.Q.value=.85,l.connect(a);const c=t.createGain();c.gain.value=.92,c.connect(a);const h=t.createGain();h.gain.value=0,h.connect(l);const d=t.createGain();d.gain.value=0,d.connect(l),this.musicBus=a,this.musicUpperFilter=l,this.stem0Gain=c,this.stem1Gain=h,this.stem2Gain=d;const u=t.createGain();u.gain.value=.85,u.connect(r),this.engineBus=u;const f=t.createGain();f.gain.value=.95,f.connect(r),this.sfxBus=f;const p=t.createOscillator();p.type="sawtooth",p.frequency.value=30;const _=t.createGain();_.gain.value=.36;const m=t.createOscillator();m.type="triangle",m.frequency.value=60;const g=t.createGain();g.gain.value=.44;const x=t.createOscillator();x.type="sine",x.frequency.value=18;const M=t.createGain();M.gain.value=.42;const v=t.createBiquadFilter();v.type="lowpass",v.frequency.value=210,v.Q.value=2.4;const S=t.createWaveShaper();S.curve=this.softDriveCurve,S.oversample="2x";const E=t.createGain();if(E.gain.value=0,p.connect(_),m.connect(g),x.connect(M),_.connect(v),g.connect(v),M.connect(v),v.connect(S),S.connect(E),E.connect(u),p.start(),m.start(),x.start(),this.engineSaw=p,this.engineTri=m,this.engineSub=x,this.engineFilter=v,this.engineOutGain=E,this.stem0Gain!==null){const H=t.createWaveShaper();H.curve=this.softDriveCurve,H.connect(this.stem0Gain),this.kickDrive=H}const y=t.createGain();y.gain.value=this.musicActive&&this.menuMode?.88:0,y.connect(a);const w=t.createBiquadFilter();w.type="lowpass",w.frequency.value=420,w.Q.value=1.1,w.connect(y);const A=t.createWaveShaper();A.curve=this.softDriveCurve,A.connect(w);const T=t.createOscillator();T.type="sawtooth",T.frequency.value=43.65;const R=t.createGain();R.gain.value=.58;const F=t.createOscillator();F.type="triangle",F.frequency.value=87.31,F.detune.value=7;const O=t.createGain();O.gain.value=.34;const U=t.createBiquadFilter();U.type="lowpass",U.frequency.value=148,U.Q.value=2.6;const P=t.createOscillator();P.type="sine",P.frequency.value=1/11;const D=t.createGain();D.gain.value=54;const N=t.createGain();N.gain.value=.12,T.connect(R),F.connect(O),R.connect(U),O.connect(U),P.connect(D),D.connect(U.frequency),U.connect(N),N.connect(y),T.start(),F.start(),P.start(),this.menuBassGain=y,this.menuBassFilter=w,this.menuBassDrive=A,this.menuDroneOsc1=T,this.menuDroneOsc2=F,this.menuDroneLfo=P,this.menuDroneFilter=U,this.menuDroneDuckGain=N;const C=t.createBufferSource();C.buffer=n,C.loop=!0;const k=t.createBiquadFilter();k.type="bandpass",k.frequency.value=1150,k.Q.value=1.4;const V=t.createGain();V.gain.value=.72;const K=t.createBiquadFilter();K.type="bandpass",K.frequency.value=3150,K.Q.value=11;const at=t.createGain();at.gain.value=.28;const nt=t.createGain();nt.gain.value=0,C.connect(k),k.connect(V),V.connect(nt),C.connect(K),K.connect(at),at.connect(nt),nt.connect(u),C.start(),this.brakeNoiseSrc=C,this.brakeMainFilter=k,this.brakeSquealFilter=K,this.brakeGain=nt,this.ownedIntermediateNodes.push(_,g,M,S,V,at,R,O,D)}getReadyContext(){return this.disposed||this.ctx===null?null:this.ctx.state!=="running"?(this.ctx.resume().catch(()=>{}),null):this.ctx}startScheduler(){if(this.disposed||this.ctx===null||this.schedulerRunning)return;const t=this.ctx.currentTime;this.beatIndexOffset=this.beatIndex+(this.hasTriggeredFirstBeat?1:0),this.musicStartTime=t+.03,this.nextStepTime=this.musicStartTime,this.currentStep=0,this.schedulerRunning=!0,this.scheduleAhead(),typeof window<"u"&&this.schedulerTimer===null&&(this.schedulerTimer=window.setInterval(()=>{this.scheduleAhead()},GM))}stopScheduler(){this.schedulerRunning=!1,this.schedulerTimer!==null&&typeof window<"u"&&(window.clearInterval(this.schedulerTimer),this.schedulerTimer=null)}scheduleAhead(){const t=this.ctx;if(this.disposed||!this.musicActive||!this.schedulerRunning||t===null||t.state!=="running")return;const e=t.currentTime;for(this.nextStepTime<e-.25&&(this.beatIndexOffset=this.beatIndex+1,this.musicStartTime=e+.02,this.nextStepTime=this.musicStartTime,this.currentStep=0);this.nextStepTime<e+WM;)this.scheduleStep(t,this.currentStep,this.nextStepTime),this.nextStepTime+=this.stepDurationSec,this.currentStep++}scheduleStep(t,e,n){const s=e%16;let r=!1;s===0&&(this.pendingDistrict!==this.appliedDistrict&&(this.appliedDistrict=this.pendingDistrict),this.pendingTransitionSweep&&(r=!0,this.pendingTransitionSweep=!1));const o=this.pendingPeakFill;this.pendingPeakFill&&s===15&&(this.pendingPeakFill=!1),CM({ctx:t,noiseBuffer:this.noiseBuffer,stem0Gain:this.stem0Gain,stem1Gain:this.stem1Gain,stem2Gain:this.stem2Gain,kickDrive:this.kickDrive,menuMode:this.menuMode,menuBassGain:this.menuBassGain,menuBassDest:this.menuBassDrive,menuPercDest:this.menuBassGain,menuDroneDuckGain:this.menuDroneDuckGain,stepDurationSec:this.stepDurationSec,speedKmh:this.lastSpeedKmh,district:this.appliedDistrict,phase:this.directorPhase,tension:this.directorTension,loopLevel:this.directorLoopLevel,fireTransitionSweep:r,firePeakFill:o},e,n)}updateBeatClock(t){if(!this.musicActive){this.kickEnergy*=Math.exp(-t*14),this.kickEnergy<5e-4&&(this.kickEnergy=0);return}const e=this.ctx;if(e!==null&&e.state==="running"&&this.schedulerRunning){const o=e.currentTime-this.musicStartTime;if(o<0){this.kickEnergy*=Math.exp(-t*13.5);return}const a=o/this.beatDurationSec,l=Math.floor(a),c=this.beatIndexOffset+l,h=a-l;!this.hasTriggeredFirstBeat||c>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,c),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,h));return}this.fallbackElapsed+=t;const n=this.fallbackElapsed/this.beatDurationSec,s=Math.floor(n),r=n-s;!this.hasTriggeredFirstBeat||s>this.beatIndex?(this.hasTriggeredFirstBeat=!0,this.kickEnergy=1):this.kickEnergy*=Math.exp(-t*13.5),this.beatIndex=Math.max(this.beatIndex,s),this.barIndex=Math.floor(this.beatIndex/4),this.beatPhase=Math.max(0,Math.min(.999999,r))}updateMusicStems(t,e){if(this.stem0Gain===null||this.stem1Gain===null||this.stem2Gain===null)return;const n=this.musicActive?.92:0,s=this.musicActive&&e>1?.85:0,r=this.musicActive&&e>=50?.78:0,o=this.musicActive&&this.menuMode?.88:0;if(n!==this.lastStem0Target&&(this.lastStem0Target=n,this.stem0Gain.gain.setTargetAtTime(n,t,.12)),s!==this.lastStem1Target&&(this.lastStem1Target=s,this.stem1Gain.gain.setTargetAtTime(s,t,.35)),r!==this.lastStem2Target&&(this.lastStem2Target=r,this.stem2Gain.gain.setTargetAtTime(r,t,.45)),this.menuBassGain!==null&&o!==this.lastMenuBassTarget&&(this.lastMenuBassTarget=o,this.menuBassGain.gain.setTargetAtTime(o,t,o>0?.22:.26)),this.menuDroneOsc1!==null&&this.menuDroneOsc2!==null){const a=this.appliedDistrict===2?38.89:43.65;a!==this.lastMenuDroneHz&&(this.lastMenuDroneHz=a,this.menuDroneOsc1.frequency.setTargetAtTime(a,t,.18),this.menuDroneOsc2.frequency.setTargetAtTime(a*2,t,.18))}if(this.musicUpperFilter!==null){const a=this.directorPhase==="RELIEF"?2800+this.directorTension*3200:this.directorPhase==="PEAK"?17500:6500+this.directorTension*10500;Math.abs(a-this.lastUpperCutoff)>80&&(this.lastUpperCutoff=a,this.musicUpperFilter.frequency.setTargetAtTime(a,t,.28))}}updateEngineSound(t,e,n,s,r,o){if(this.engineSaw===null||this.engineTri===null||this.engineSub===null||this.engineFilter===null||this.engineOutGain===null)return;if(!r){this.ignitionElapsedSec=99,this.engineOutGain.gain.setTargetAtTime(0,t,.08);return}const a=Math.max(1,Math.min(5,Math.round(n))),l=zM[a-1]??Gt.MAX_SPEED_KMH,c=Math.max(0,Math.min(1.06,e/l)),h=880,d=5520,u=s&&o>80,f=s&&!u?.86:1;let p=Math.max(360,(h+(c*.78+c*c*.22)*d)*f+o);const _=.56,m=.4;let g=1,x=0;if(this.ignitionElapsedSec<_)g=0;else if(this.ignitionElapsedSec<_+m){const T=(this.ignitionElapsedSec-_)/m,R=T<.22?T/.22:Math.exp(-((T-.22)/.22));p=h+R*880,g=.92+R*.42,x=R*310}const M=Math.max(12,p/60*2),v=s&&!u?.075:.04;this.engineSaw.frequency.setTargetAtTime(M,t,v),this.engineTri.frequency.setTargetAtTime(M*2,t,v),this.engineSub.frequency.setTargetAtTime(M*.5,t,v);const S=Math.max(0,Math.min(1,(p-h)/d)),E=190+S*1180+x,y=s&&!u?E*.52:E;this.engineFilter.frequency.setTargetAtTime(y,t,.05);const w=(.14+S*.12)*g,A=s&&!u?w*.32:w;this.engineOutGain.gain.setTargetAtTime(A,t,s&&!u?.025:.045)}updateBrakeSound(t,e,n,s){if(this.brakeGain===null||this.brakeMainFilter===null||this.brakeSquealFilter===null)return;const r=Math.max(0,Math.min(1,s)),o=n&&e>8,a=r>.08&&e>18;if(o||a){const l=Math.min(1,Math.max(0,(e-8)/85)),c=o?.035+l*.11:0,h=a?r*(.04+l*.065):0,d=Math.max(c,h),u=o?850+l*950:1250+l*800,f=o?2650+l*1100:2950+r*750;this.brakeMainFilter.frequency.setTargetAtTime(u,t,.06),this.brakeSquealFilter.frequency.setTargetAtTime(f,t,.06),this.brakeGain.gain.setTargetAtTime(d,t,.05)}else this.brakeGain.gain.setTargetAtTime(0,t,.045)}}const Ya=`
vec3 linearToSrgb(vec3 c) {
  vec3 clamped = max(c, vec3(0.0));
  vec3 low = clamped * 12.92;
  vec3 high = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), clamped));
}
`,XM=`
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
`,YM=`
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
${Ya}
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
`;function KM(){return{u_kickPulse:{value:0},u_fogDensity:{value:jn.FOG_DENSITY_BASE},u_thickness:{value:jn.WIREFRAME_THICKNESS},u_resolution:{value:new ae(1280,720)}}}function ZM(i,t){i.u_kickPulse.value=t,i.u_fogDensity.value=Math.max(.004,jn.FOG_DENSITY_BASE-t*jn.FOG_DENSITY_KICK_DROP)}function Da(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r=e?.instanced??!1,o=e?.instancedColor??!1,a=e?.doubleSide??!1,l={};r&&(l.WIREFRAME_INSTANCED=1),o&&(l.WIREFRAME_INSTANCED_COLOR=1);const c=new Be({glslVersion:ts,vertexShader:XM,fragmentShader:YM,defines:l,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_color:{value:new Zt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s}},side:a?Pn:ti,transparent:!1,depthTest:!0,depthWrite:!0});return c.uniforms.u_kickPulse=t.u_kickPulse,c.uniforms.u_fogDensity=t.u_fogDensity,c.uniforms.u_thickness=t.u_thickness,c}const qM=`
out float v_dist;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  v_dist = length(mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`,JM=`
uniform float u_fogDensity;
uniform vec3 u_fillColor;
uniform float u_useFill;

in float v_dist;
out vec4 fragColor;
${Ya}
void main() {
  if (u_useFill < 0.5) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  float fogFactor = exp(-u_fogDensity * v_dist);
  vec3 finalSrgb = clamp(linearToSrgb(u_fillColor), 0.0, 1.0) * fogFactor;
  fragColor = vec4(finalSrgb, 1.0);
}
`,$M=`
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
`,jM=`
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
${Ya}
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
`;function _n(i,t,e=!1,n=!1){const s=new Be({glslVersion:ts,vertexShader:qM,fragmentShader:JM,uniforms:{u_fogDensity:t.u_fogDensity,u_fillColor:{value:new Zt(i)},u_useFill:{value:n?1:0}},side:e?Pn:ti,transparent:!1,depthTest:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:3});return s.uniforms.u_fogDensity=t.u_fogDensity,s}function Ce(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r=e?.maxDist??0,o={};e?.perInstanceColor&&(o.SDF_PER_INSTANCE_COLOR=1),e?.perInstanceFaceNormal?o.SDF_PER_INSTANCE_FACE_NORMAL=1:e?.faceZ!==void 0&&(o.SDF_FACE_Z=1),e?.blendMax&&(o.SDF_BLEND_MAX=1);const a=new Be({glslVersion:ts,vertexShader:$M,fragmentShader:jM,defines:o,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Zt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s},u_maxDist:{value:r},u_faceZ:{value:e?.faceZ??1}},side:Pn,transparent:!0,depthTest:!0,depthWrite:!1});return e?.blendMax&&(a.blending=zc,a.blendEquation=So,a.blendSrc=wi,a.blendDst=wi,a.blendEquationAlpha=So,a.blendSrcAlpha=wi,a.blendDstAlpha=wi),a.uniforms.u_kickPulse=t.u_kickPulse,a.uniforms.u_fogDensity=t.u_fogDensity,a.uniforms.u_thickness=t.u_thickness,a.uniforms.u_resolution=t.u_resolution,a}const QM=`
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
`,tx=`
uniform float u_kickPulse;
uniform float u_fogDensity;
uniform vec3 u_color;
uniform float u_kickWeight;

in float v_dist;
#ifdef HULL_PER_VERTEX_COLOR
in vec3 v_color;
#endif
out vec4 fragColor;
${Ya}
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
`;function Na(i,t,e){const n=e?.kickWeight??1,s=e?.thicknessScale??1,r={};e?.perVertexColor&&(r.HULL_PER_VERTEX_COLOR=1);const o=new Be({glslVersion:ts,vertexShader:QM,fragmentShader:tx,defines:r,uniforms:{u_kickPulse:t.u_kickPulse,u_fogDensity:t.u_fogDensity,u_thickness:t.u_thickness,u_resolution:t.u_resolution,u_color:{value:new Zt(i)},u_kickWeight:{value:n},u_thicknessScale:{value:s}},side:mn,transparent:!1,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:6});return o.uniforms.u_kickPulse=t.u_kickPulse,o.uniforms.u_fogDensity=t.u_fogDensity,o.uniforms.u_thickness=t.u_thickness,o.uniforms.u_resolution=t.u_resolution,o}const ex=-24,Jo=.03,nx=.36,Eu=.64,ix=.45,sx=72,rx=.8,ox=.65,ax=`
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
`,lx=`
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
`;function Tu(){if(typeof window>"u")return 720;const i=Math.min(window.devicePixelRatio||1,Oi.MAX_DPR);return Math.max(240,window.innerHeight*i)}class cx{points;maxParticles;geometry;material;positions;velocities;lifeSec;invMaxLife;lifeNorm;sizes;styles;colors;posAttr;lifeAttr;sizeAttr;styleAttr;colorAttr;viewportHeightUniform;brightR;brightG;brightB;darkR;darkG;darkB;writeCursor=0;hasActiveParticles=!1;handleResize=()=>{this.viewportHeightUniform.value=Tu()};constructor(t,e=Oi.MAX_BLOOD_PARTICLES){this.maxParticles=Math.max(1,e);const n=new Zt(tt.BLOOD_BRIGHT),s=new Zt(tt.BLOOD_DARK);this.brightR=n.r,this.brightG=n.g,this.brightB=n.b,this.darkR=s.r,this.darkG=s.g,this.darkB=s.b,this.positions=new Float32Array(this.maxParticles*3),this.velocities=new Float32Array(this.maxParticles*3),this.lifeSec=new Float32Array(this.maxParticles),this.invMaxLife=new Float32Array(this.maxParticles),this.lifeNorm=new Float32Array(this.maxParticles),this.sizes=new Float32Array(this.maxParticles),this.styles=new Float32Array(this.maxParticles),this.colors=new Float32Array(this.maxParticles*3),this.posAttr=new Pe(this.positions,3),this.lifeAttr=new Pe(this.lifeNorm,1),this.sizeAttr=new Pe(this.sizes,1),this.styleAttr=new Pe(this.styles,1),this.colorAttr=new Pe(this.colors,3),this.posAttr.setUsage($i),this.lifeAttr.setUsage($i),this.sizeAttr.setUsage($i),this.styleAttr.setUsage($i),this.colorAttr.setUsage($i),this.geometry=new je,this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("aLife",this.lifeAttr),this.geometry.setAttribute("aSize",this.sizeAttr),this.geometry.setAttribute("aStyle",this.styleAttr),this.geometry.setAttribute("aColor",this.colorAttr),this.viewportHeightUniform={value:Tu()},this.material=new Be({glslVersion:ts,vertexShader:ax,fragmentShader:lx,uniforms:{u_fogDensity:t.u_fogDensity,u_kickPulse:t.u_kickPulse,u_thickness:t.u_thickness,u_viewportHeight:this.viewportHeightUniform},depthTest:!0,depthWrite:!1,transparent:!0}),this.material.uniforms.u_fogDensity=t.u_fogDensity,this.material.uniforms.u_kickPulse=t.u_kickPulse,this.material.uniforms.u_thickness=t.u_thickness,this.material.uniforms.u_viewportHeight=this.viewportHeightUniform,this.points=new nm(this.geometry,this.material),this.points.frustumCulled=!1,this.points.visible=!1,typeof window<"u"&&window.addEventListener("resize",this.handleResize,{passive:!0})}spawnSpray(t,e,n,s,r,o,a=sx){const l=Math.min(Math.max(0,a|0),this.maxParticles);if(l===0)return;const c=Math.hypot(r,o),h=c>1e-4?r/c:0,d=c>1e-4?o/c:-1,u=-d,f=h,p=Math.max(4,Math.min(s,42)),_=3.8+p*.68,m=2.8+p*.28,g=this.maxParticles;for(let x=0;x<l;x++){const M=this.writeCursor;this.writeCursor=M+1>=g?0:M+1;const v=M*3,S=(Math.random()-.5)*.48+h*.15,E=(Math.random()-.35)*.55,y=(Math.random()-.5)*.48+d*.15,w=e+E;this.positions[v]=t+S,this.positions[v+1]=w<Jo?Jo:w,this.positions[v+2]=n+y;let A,T,R;if(Math.random()<.78){const U=(Math.random()-.5+(Math.random()-.5))*1.15,P=Math.cos(U),D=Math.sin(U),N=_*(.48+Math.random()*.92);A=(h*P+u*D)*N,R=(d*P+f*D)*N,T=2.4+Math.random()*(5.4+p*.2)}else{const U=Math.random()*Math.PI*2,P=m*(.35+Math.random()*.85),D=p*(.28+Math.random()*.25);A=Math.cos(U)*P+h*D,R=Math.sin(U)*P+d*D,T=2.8+Math.random()*(6+p*.16)}this.velocities[v]=A,this.velocities[v+1]=T,this.velocities[v+2]=R;const F=.65+Math.random()*.95;this.lifeSec[M]=F,this.invMaxLife[M]=1/F,this.lifeNorm[M]=1,this.sizes[M]=.06+Math.random()*.13;const O=.05+Math.random()*.85;this.styles[M]=Math.random()<rx?O:-O,Math.random()<ox?(this.colors[v]=this.brightR,this.colors[v+1]=this.brightG,this.colors[v+2]=this.brightB):(this.colors[v]=this.darkR,this.colors[v+1]=this.darkG,this.colors[v+2]=this.darkB)}this.hasActiveParticles=!0,this.points.visible=!0,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.styleAttr.needsUpdate=!0,this.colorAttr.needsUpdate=!0}update(t,e){if(!this.hasActiveParticles||t<=0)return;const n=t>Oi.MAX_DT?Oi.MAX_DT:t,s=Math.exp(-1.15*n),r=ex*n,o=this.maxParticles,a=this.positions,l=this.velocities,c=this.lifeSec,h=this.invMaxLife,d=this.lifeNorm;let u=!1;for(let f=0;f<o;f++){const p=c[f];if(p===void 0||p<=0)continue;const _=p-n;if(_<=0){c[f]=0,d[f]=0;continue}u=!0,c[f]=_,d[f]=_*(h[f]??1);const m=f*3;let g=(l[m]??0)*s,x=((l[m+1]??0)+r)*s,M=(l[m+2]??0)*s;const v=(a[m]??0)+g*n;let S=(a[m+1]??0)+x*n;const E=(a[m+2]??0)+(M+e)*n;S<Jo&&(S=Jo,x<0&&(x=-x*nx,x<ix&&(x=0)),g*=Eu,M*=Eu),a[m]=v,a[m+1]=S,a[m+2]=E,l[m]=g,l[m+1]=x,l[m+2]=M}this.hasActiveParticles=u,this.points.visible=u,this.posAttr.needsUpdate=!0,this.lifeAttr.needsUpdate=!0}clear(){this.lifeSec.fill(0),this.lifeNorm.fill(0),this.writeCursor=0,this.hasActiveParticles=!1,this.points.visible=!1,this.lifeAttr.needsUpdate=!0}dispose(){typeof window<"u"&&window.removeEventListener("resize",this.handleResize),this.geometry.dispose(),this.material.dispose()}}const Al=-24,hx=-13,ux=.38;class dx{root=new he;shared;matCache=new Map;dummyGeo=new je;sdfFillMat;sdfEdgeMat;pieces=[];cursor=0;constructor(t){this.shared=t,this.sdfFillMat=_n(0,t,!0),this.sdfEdgeMat=Ce(16777215,t,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1.25});for(let e=0;e<Oi.MAX_DEBRIS_PIECES;e++){const n=new _t(this.dummyGeo,this.sdfFillMat);n.visible=!1,this.root.add(n);const s=new he,r=new _t(this.dummyGeo,this.sdfFillMat);r.renderOrder=0;const o=new _t(this.dummyGeo,this.sdfEdgeMat);o.renderOrder=2,o.frustumCulled=!1,s.add(r,o),s.visible=!1,this.root.add(s),this.pieces.push({active:!1,mode:"none",activeObj:null,wireMesh:n,sdfGroup:s,sdfFillMesh:r,sdfEdgeMesh:o,detachedObj:null,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,avx:0,avy:0,avz:0,gravity:Al,dragRate:0,life:0})}}getMaterial(t){const e=this.matCache.get(t);if(e)return e;const n=Da(t,this.shared,{kickWeight:.5,thicknessScale:1.15});return this.matCache.set(t,n),n}spawnDebris(t,e,n,s,r,o,a=0){const l=Math.hypot(s,r),c=l>1e-4?s/l:0,h=l>1e-4?r/l:-1,d=-h,u=c,f=Math.max(6,Math.min(n,42));for(let p=0;p<o.length;p++){const _=o[p];if(!_)continue;const m=this.claimSlot();let g;_.sdfAsset!==void 0?(m.sdfFillMesh.geometry=_.sdfAsset.fill,m.sdfEdgeMesh.geometry=_.sdfAsset.edges,m.sdfGroup.visible=!0,m.mode="sdf",g=m.sdfGroup):(m.wireMesh.geometry=_.geometry,m.wireMesh.material=this.getMaterial(_.color),m.wireMesh.visible=!0,m.mode="wire",g=m.wireMesh),g.position.set(t+_.offsetX,_.offsetY,e+_.offsetZ);const x=_.isFood===!0,v=Math.random()<.16?(Math.random()-.5)*2:(Math.random()-.5+(Math.random()-.5))*1.05,S=Math.cos(v),E=Math.sin(v),y=_.offsetX*(x?3.2:3.4)+(Math.random()-.5)*(x?2.2:2),w=_.offsetZ*(x?2.4:3.4)+(Math.random()-.5)*(x?1.8:2);if(m.active=!0,m.activeObj=g,m.x=t+_.offsetX,m.y=Math.max(.15,_.offsetY),m.z=e+_.offsetZ,x){const A=3.5+Math.random()*5.2;m.vx=(c*S+d*E)*A+y,m.vy=3.4+Math.random()*2.4,m.vz=a+(h*S+u*E)*A+w,m.rx=Math.random()*Math.PI*2,m.ry=Math.random()*Math.PI*2,m.rz=Math.random()*Math.PI*2,m.avx=h*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,m.avy=(Math.random()-.5)*3.4,m.avz=-c*(1.4+Math.random()*1.8)+(Math.random()-.5)*2.2,m.gravity=hx,m.dragRate=ux,m.life=3.8+Math.random()*1.2}else{const A=4.2+f*(.46+Math.random()*.44),T=Math.max(0,_.offsetY)*1.1;m.vx=(c*S+d*E)*A+y,m.vy=3.8+T+Math.random()*(5.2+f*.12),m.vz=(h*S+u*E)*A+w,m.rx=Math.random()*Math.PI*2,m.ry=Math.random()*Math.PI*2,m.rz=Math.random()*Math.PI*2,m.avx=h*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,m.avy=(Math.random()-.5)*9.5,m.avz=-c*(3+Math.random()*4.5)+(Math.random()-.5)*7.5,m.gravity=Al,m.dragRate=.25,m.life=2.6+Math.random()*1.1}}}launchDetachedObject(t,e,n,s,r,o,a){const l=this.claimSlot();t.position.set(e,n,s),this.root.add(t),l.active=!0,l.mode="detached",l.detachedObj=t,l.activeObj=t,l.x=e,l.y=n,l.z=s,l.vx=r,l.vy=o,l.vz=a,l.rx=t.rotation.x,l.ry=t.rotation.y,l.rz=t.rotation.z,l.avx=(Math.random()-.5)*8,l.avy=(Math.random()-.5)*10,l.avz=(Math.random()-.5)*9,l.gravity=Al,l.dragRate=0,l.life=2.8}update(t,e){for(let n=0;n<this.pieces.length;n++){const s=this.pieces[n];if(!(!s||!s.active||!s.activeObj)){if(s.life-=t,s.life<=0||s.z>14){this.releaseSlot(s);continue}if(s.dragRate>0){const r=Math.exp(-s.dragRate*t);s.vx*=r,s.vz*=r}s.vy+=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=(s.vz+e)*t,s.y<.12&&(s.y=.12,s.vy=-s.vy*.42,s.vx*=.76,s.vz*=.76,s.avx*=.8,s.avy*=.8,s.avz*=.8),s.rx+=s.avx*t,s.ry+=s.avy*t,s.rz+=s.avz*t,s.activeObj.position.set(s.x,s.y,s.z),s.activeObj.rotation.set(s.rx,s.ry,s.rz)}}}clear(){for(let t=0;t<this.pieces.length;t++){const e=this.pieces[t];e&&e.active&&this.releaseSlot(e)}this.cursor=0}dispose(){this.clear(),this.dummyGeo.dispose(),this.sdfFillMat.dispose(),this.sdfEdgeMat.dispose();for(const t of this.matCache.values())t.dispose();this.matCache.clear()}claimSlot(){const t=this.pieces[this.cursor];return this.cursor=(this.cursor+1)%this.pieces.length,t.active&&this.releaseSlot(t),t}releaseSlot(t){t.mode==="wire"?t.wireMesh.visible=!1:t.mode==="sdf"?t.sdfGroup.visible=!1:t.mode==="detached"&&t.detachedObj&&(t.detachedObj.parent===this.root&&this.root.remove(t.detachedObj),t.detachedObj=null),t.mode="none",t.activeObj=null,t.active=!1}}class ut{pos=[];mask=[];addPoly(t,e){const n=t.length;if(n<3)return this;const s=t[0];if(!s)return this;for(let r=1;r<n-1;r++){const o=s,a=t[r],l=t[r+1];if(!a||!l)continue;const c=e?.[r]===!1?1:0,h=r===n-2?e?.[n-1]===!1?1:0:1,d=r===1?e?.[0]===!1?1:0:1;this.pos.push(o[0],o[1],o[2],a[0],a[1],a[2],l[0],l[1],l[2]),this.mask.push(c,h,d,c,h,d,c,h,d)}return this}addBox(t,e,n,s,r,o){const a=s*.5,l=r*.5,c=o*.5,h=[t-a,e-l,n+c],d=[t+a,e-l,n+c],u=[t+a,e+l,n+c],f=[t-a,e+l,n+c],p=[t-a,e-l,n-c],_=[t+a,e-l,n-c],m=[t+a,e+l,n-c],g=[t-a,e+l,n-c];return this.addPoly([h,d,u,f]),this.addPoly([_,p,g,m]),this.addPoly([d,_,m,u]),this.addPoly([p,h,f,g]),this.addPoly([f,u,m,g]),this.addPoly([p,_,d,h]),this}addCylinderX(t,e,n,s,r,o=12){const a=r*.5,l=[],c=[];for(let h=0;h<o;h++){const d=h/o*Math.PI*2,u=e+Math.cos(d)*s,f=n+Math.sin(d)*s;l.push([t-a,u,f]),c.push([t+a,u,f])}for(let h=0;h<o;h++){const d=(h+1)%o,u=l[h],f=c[h],p=c[d],_=l[d];u&&f&&p&&_&&this.addPoly([u,f,p,_])}return this.addPoly(c),this.addPoly([...l].reverse()),this}addCylinderY(t,e,n,s,r,o,a=10){const l=o*.5,c=[],h=[];for(let d=0;d<a;d++){const u=d/a*Math.PI*2,f=Math.cos(u),p=Math.sin(u);c.push([t+f*r,e-l,n+p*r]),h.push([t+f*s,e+l,n+p*s])}for(let d=0;d<a;d++){const u=(d+1)%a,f=c[d],p=c[u],_=h[u],m=h[d];f&&p&&_&&m&&this.addPoly([f,p,_,m])}return this.addPoly(h),this.addPoly([...c].reverse()),this}addDomeY(t,e,n,s,r,o,a=4,l=12,c=1.12){const h=[];for(let u=0;u<=a;u++){const p=u/a*Math.PI*.5,_=u===0?c:1,m=Math.cos(p)*_,g=e+Math.sin(p)*r,x=[];for(let M=0;M<l;M++){const v=M/l*Math.PI*2;x.push([t+Math.cos(v)*s*m,g,n+Math.sin(v)*o*m])}h.push(x)}for(let u=0;u<a;u++){const f=h[u],p=h[u+1];if(!(!f||!p))for(let _=0;_<l;_++){const m=(_+1)%l,g=f[_],x=f[m],M=p[m],v=p[_];g&&x&&M&&v&&this.addPoly([g,x,M,v])}}const d=h[0];return d&&this.addPoly([...d].reverse()),this}addSymmetricLoftZ(t,e){const n=t.map(l=>{const c=[];for(let h=0;h<l.pts.length;h++){const d=l.pts[h];d&&c.push([d[0],d[1],l.z])}for(let h=l.pts.length-2;h>=1;h--){const d=l.pts[h];d&&c.push([-d[0],d[1],l.z])}return c}),s=new Set,r=n[0]?.length??0;if(e&&r>0)for(const l of e)s.add(l),l>0&&l<r&&s.add((r-l)%r);for(let l=0;l<n.length-1;l++){const c=n[l],h=n[l+1];if(!c||!h)continue;const d=c.length;for(let u=0;u<d;u++){const f=(u+1)%d,p=c[u],_=c[f],m=h[f],g=h[u];if(p&&_&&m&&g){const x=Math.abs(_[0])<1e-4&&Math.abs(m[0])<1e-4||s.has(f),M=Math.abs(p[0])<1e-4&&Math.abs(g[0])<1e-4||s.has(u);this.addPoly([p,_,m,g],[!0,!x,!0,!M])}}}const o=n[0],a=n[n.length-1];return o&&this.addPoly([...o].reverse()),a&&this.addPoly(a),this}build(){const t=this.pos.length/9,e=l=>{const c=Math.round((this.pos[l]??0)*1e4),h=Math.round((this.pos[l+1]??0)*1e4),d=Math.round((this.pos[l+2]??0)*1e4);return`${c},${h},${d}`},n=new Set;for(let l=0;l<t;l++){const c=l*9,h=l*9,d=this.mask[h]??0,u=this.mask[h+1]??0,f=this.mask[h+2]??0;d<.5&&(n.add(e(c+3)),n.add(e(c+6))),u<.5&&(n.add(e(c+6)),n.add(e(c))),f<.5&&(n.add(e(c)),n.add(e(c+3)))}const s=new Float32Array(this.mask.length),r=new Map;for(let l=0;l<t;l++){const c=l*9,h=l*9,d=(this.mask[h]??0)>.5?1:0,u=(this.mask[h+1]??0)>.5?1:0,f=(this.mask[h+2]??0)>.5?1:0,p=e(c),_=e(c+3),m=e(c+6),g=n.has(p)?0:2,x=n.has(_)?0:2,M=n.has(m)?0:2,v=d+g,S=u+x,E=f+M;s[h]=v,s[h+1]=S,s[h+2]=E,s[h+3]=v,s[h+4]=S,s[h+5]=E,s[h+6]=v,s[h+7]=S,s[h+8]=E;const y=this.pos[c]??0,w=this.pos[c+1]??0,A=this.pos[c+2]??0,T=this.pos[c+3]??0,R=this.pos[c+4]??0,F=this.pos[c+5]??0,O=this.pos[c+6]??0,U=this.pos[c+7]??0,P=this.pos[c+8]??0,D=T-y,N=R-w,C=F-A,k=O-y,V=U-w,K=P-A,at=N*K-C*V,nt=C*k-D*K,H=D*V-N*k;for(const it of[p,_,m]){const ct=r.get(it);ct?(ct[0]+=at,ct[1]+=nt,ct[2]+=H):r.set(it,[at,nt,H])}}const o=new Float32Array(this.pos.length);for(let l=0;l<this.pos.length;l+=3){const c=r.get(e(l));if(c){const h=Math.hypot(c[0],c[1],c[2])||1;o[l]=c[0]/h,o[l+1]=c[1]/h,o[l+2]=c[2]/h}else o[l+1]=1}const a=new je;return a.setAttribute("position",new Je(this.pos,3)),a.setAttribute("normal",new Pe(o,3)),a.setAttribute("a_edgeMask",new Pe(s,3)),a.computeBoundingSphere(),a}buildEdges(){const t=this.pos.length/9,e=d=>{const u=Math.round((this.pos[d]??0)*1e4),f=Math.round((this.pos[d+1]??0)*1e4),p=Math.round((this.pos[d+2]??0)*1e4);return`${u},${f},${p}`},n=new Set,s=[],r=[],o=(d,u)=>{const f=e(d),p=e(u);if(f===p)return;const _=f<p?`${f}|${p}`:`${p}|${f}`;n.has(_)||(n.add(_),s.push(this.pos[d]??0,this.pos[d+1]??0,this.pos[d+2]??0),r.push(this.pos[u]??0,this.pos[u+1]??0,this.pos[u+2]??0))};for(let d=0;d<t;d++){const u=d*9,f=d*9;(this.mask[f]??0)<.5&&o(u+3,u+6),(this.mask[f+1]??0)<.5&&o(u+6,u),(this.mask[f+2]??0)<.5&&o(u,u+3)}const a=s.length/3,l=new yo;l.setAttribute("position",new Je([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("a_p0",new We(new Float32Array(s),3)),l.setAttribute("a_p1",new We(new Float32Array(r),3)),l.instanceCount=a;const c=new Bi,h=new et;for(let d=0;d<s.length;d+=3)h.set(s[d]??0,s[d+1]??0,s[d+2]??0),c.expandByPoint(h),h.set(r[d]??0,r[d+1]??0,r[d+2]??0),c.expandByPoint(h);return l.boundingSphere=new ei,c.isEmpty()||c.getBoundingSphere(l.boundingSphere),l}getRawBuffers(){return{pos:this.pos,mask:this.mask}}}function le(i){const t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[];let d=!1;for(let g=0;g<i.length;g++)if(i[g]?.faceZ!==void 0){d=!0;break}const u=new Zt,f=new ie;for(let g=0;g<i.length;g++){const x=i[g];if(!x)continue;const{pos:M,mask:v}=x.builder.getRawBuffers(),S=M.length/9;if(S===0)continue;u.setHex(x.colorHex);const E=u.r,y=u.g,w=u.b,A=x.thicknessScale??1,T=x.maxDist??0,R=x.matrix?.elements;let F=0,O=0,U=0;if(x.faceZ!==void 0)if(R){const C=R[8]*x.faceZ,k=R[9]*x.faceZ,V=R[10]*x.faceZ,K=Math.hypot(C,k,V)||1;F=C/K,O=k/K,U=V/K}else U=x.faceZ;if(R){const C=R[0],k=R[1],V=R[2],K=R[4],at=R[5],nt=R[6],H=R[8],it=R[9],ct=R[10],ot=R[12],dt=R[13],Ct=R[14];for(let xt=0;xt<M.length;xt+=3){const It=M[xt]??0,mt=M[xt+1]??0,wt=M[xt+2]??0;t.push(C*It+K*mt+H*wt+ot,k*It+at*mt+it*wt+dt,V*It+nt*mt+ct*wt+Ct)}}else for(let C=0;C<M.length;C++)t.push(M[C]??0);const P=C=>{const k=Math.round((M[C]??0)*1e4),V=Math.round((M[C+1]??0)*1e4),K=Math.round((M[C+2]??0)*1e4);return`${k},${V},${K}`},D=new Set,N=(C,k)=>{const V=P(C),K=P(k);if(V===K)return;const at=V<K?`${V}|${K}`:`${K}|${V}`;if(D.has(at))return;D.add(at);const nt=M[C]??0,H=M[C+1]??0,it=M[C+2]??0,ct=M[k]??0,ot=M[k+1]??0,dt=M[k+2]??0;R?(r.push(R[0]*nt+R[4]*H+R[8]*it+R[12],R[1]*nt+R[5]*H+R[9]*it+R[13],R[2]*nt+R[6]*H+R[10]*it+R[14]),o.push(R[0]*ct+R[4]*ot+R[8]*dt+R[12],R[1]*ct+R[5]*ot+R[9]*dt+R[13],R[2]*ct+R[6]*ot+R[10]*dt+R[14])):(r.push(nt,H,it),o.push(ct,ot,dt)),a.push(E,y,w),l.push(A),c.push(T),d&&h.push(F,O,U)};for(let C=0;C<S;C++){const k=C*9,V=C*9;(v[V]??0)<.5&&N(k+3,k+6),(v[V+1]??0)<.5&&N(k+6,k),(v[V+2]??0)<.5&&N(k,k+3)}if(x.silhouette){u.setHex(x.silhouetteColorHex??x.colorHex);const C=u.r,k=u.g,V=u.b,K=new Map;for(let nt=0;nt<S;nt++){const H=nt*9,it=M[H]??0,ct=M[H+1]??0,ot=M[H+2]??0,dt=M[H+3]??0,Ct=M[H+4]??0,xt=M[H+5]??0,It=M[H+6]??0,mt=M[H+7]??0,wt=M[H+8]??0,B=dt-it,Pt=Ct-ct,At=xt-ot,St=It-it,Y=mt-ct,j=wt-ot,$=Pt*j-At*Y,I=At*St-B*j,b=B*Y-Pt*St;for(const G of[0,3,6]){const z=P(H+G),Z=K.get(z);Z?(Z[0]+=$,Z[1]+=I,Z[2]+=b):K.set(z,[$,I,b])}}const at=x.matrix?f.getNormalMatrix(x.matrix).elements:null;for(let nt=0;nt<M.length;nt+=3){const H=M[nt]??0,it=M[nt+1]??0,ct=M[nt+2]??0;R?e.push(R[0]*H+R[4]*it+R[8]*ct+R[12],R[1]*H+R[5]*it+R[9]*ct+R[13],R[2]*H+R[6]*it+R[10]*ct+R[14]):e.push(H,it,ct);const ot=K.get(P(nt));if(ot){let dt=ot[0],Ct=ot[1],xt=ot[2];if(at){const mt=at[0]*dt+at[3]*Ct+at[6]*xt,wt=at[1]*dt+at[4]*Ct+at[7]*xt,B=at[2]*dt+at[5]*Ct+at[8]*xt;dt=mt,Ct=wt,xt=B}const It=Math.hypot(dt,Ct,xt)||1;n.push(dt/It,Ct/It,xt/It)}else n.push(0,1,0);s.push(C,k,V)}}}const p=new je;p.setAttribute("position",new Je(t,3)),p.computeBoundingSphere();let _=null;e.length>0&&(_=new je,_.setAttribute("position",new Je(e,3)),_.setAttribute("normal",new Je(n,3)),_.setAttribute("a_color",new Je(s,3)),_.computeBoundingSphere());const m=new yo;return m.setAttribute("position",new Je([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("a_p0",new We(new Float32Array(r),3)),m.setAttribute("a_p1",new We(new Float32Array(o),3)),m.setAttribute("a_color",new We(new Float32Array(a),3)),m.setAttribute("a_thicknessScale",new We(new Float32Array(l),1)),m.setAttribute("a_maxDist",new We(new Float32Array(c),1)),d&&m.setAttribute("a_faceNormal",new We(new Float32Array(h),3)),m.instanceCount=r.length/3,m.boundingSphere=p.boundingSphere?p.boundingSphere.clone():new ei,{fill:p,hull:_,edges:m,dispose(){p.dispose(),_?.dispose(),m.dispose()}}}function Aa(i,t,e,n,s,r){t.addBox(-.26+.068*.5,r,s,.068,.114,.016),i.addBox(.26-.448*.5,r,s,.448,.114,.016),t.addBox(.26-.068*.5,n,e,.068,.114,.016),i.addBox(-.26+.448*.5,n,e,.448,.114,.016)}function xs(i){return[-i[0],i[1],i[2]]}function Et(i,t,e,n,s,r){i.addPoly([t,e,n,s],r);const o=r?[r[2],r[1],r[0],r[3]]:void 0;i.addPoly([xs(s),xs(n),xs(e),xs(t)],o)}function Re(i,t,e,n,s){i.addPoly([t,e,n],s);const r=s?[s[1],s[0],s[2]]:void 0;i.addPoly([xs(n),xs(e),xs(t)],r)}function fx(i,t){const e=new ut;e.addCylinderX(0,0,0,i,t,15),e.addCylinderX(0,0,0,i*.28,t+.014,10);const n=i*.29,s=i*.88,r=.022,o=(t+.016)*.5;for(let a=0;a<5;a++){const l=a/5*Math.PI*2,c=Math.cos(l),h=Math.sin(l),d=-h*r,u=c*r,f=c*n-d,p=h*n-u,_=c*n+d,m=h*n+u,g=c*s+d,x=h*s+u,M=c*s-d,v=h*s-u,S=[o,f,p],E=[o,_,m],y=[o,g,x],w=[o,M,v],A=[-o,f,p],T=[-o,_,m],R=[-o,g,x],F=[-o,M,v];e.addPoly([S,E,y,w]),e.addPoly([F,R,T,A]),e.addPoly([A,T,E,S]),e.addPoly([T,R,y,E]),e.addPoly([R,F,w,y]),e.addPoly([F,A,S,w])}return e}function Au(i,t,e,n,s,r,o,a,l,c){const h=(M,v)=>[M,t+n*v+r*l,e+s*v+o*l],p=a*.17,_=a*.325,m=a*.82,g=M=>c?M:-M,x=(M,v,S,E,y)=>{const w=h(g(M),S),A=h(g(v),S),T=h(g(v),E),R=h(g(M),E);i.addPoly([w,A,T,R],y)};x(-.076,-.026,p,_,[!0,!1,!1,!0]),x(-.076,-.026,_,m,[!1,!0,!0,!0]),x(-.026,.076,p,_,[!0,!0,!0,!1])}function px(i){const t=new he,e=new he;t.add(e);const n=[],s=[],r=Rt=>(n.push(Rt),Rt),o=Rt=>(s.push(Rt),Rt),a=new ut,l=new ut,c=new ut,h=new ut,d=new ut,u=new ut,f=new ut,p=new ut,_=new ut,m=new ut,g=new ut,x=[[0,.7,-1.894],[.34,.695,-1.864],[.51,.72,-1.785],[.765,.805,-1.46]],M=[[0,.875,-1.43],[.38,.87,-1.4],[.64,.855,-1.335],[.835,.845,-1.21]],v=[[0,.96,-.96],[.38,.955,-.935],[.66,.94,-.865],[.848,.905,-.82]],S=[[0,1.44,-.26],[.3,1.43,-.23],[.51,1.4,-.165],[.575,1.385,-.135]],E=[[0,1.48,.24],[.31,1.468,.24],[.505,1.432,.24],[.565,1.415,.24]],y=[[0,1.455,.9],[.3,1.445,.885],[.485,1.412,.86],[.542,1.392,.85]],w=[[0,1.405,1.29],[.28,1.395,1.265],[.46,1.365,1.21],[.515,1.35,1.175]],A=[[0,1.03,1.72],[.32,1.025,1.695],[.555,1.015,1.62],[.73,1.005,1.535]];for(let Rt=0;Rt<3;Rt++){const Vt=M[Rt],se=M[Rt+1],Ae=x[Rt],be=x[Rt+1],zn=Rt===2;Vt&&se&&Ae&&be&&Et(a,Vt,se,be,Ae,[!1,zn,!zn,!1]);const Ie=v[Rt],Nn=v[Rt+1];Ie&&Nn&&Vt&&se&&Et(a,Ie,Nn,se,Vt,[zn,zn,!1,!1])}Et(l,S[0],S[1],v[1],v[0],[!1,!1,!0,!1]),Et(l,S[1],S[2],v[2],v[1],[!1,!0,!0,!1]),Et(a,S[2],S[3],v[3],v[2],[!0,!0,!0,!1]);const T=[S,E,y,w];for(let Rt=0;Rt<T.length-1;Rt++){const Vt=T[Rt],se=T[Rt+1];if(!Vt||!se)continue;const Ae=Rt===0,be=Rt===T.length-2;Et(a,se[0],se[1],Vt[1],Vt[0],[be,!1,Ae,!1]),Et(a,se[1],se[2],Vt[2],Vt[1],[be,!0,Ae,!1])}Et(l,A[0],A[1],w[1],w[0],[!0,!1,!1,!1]),Et(l,A[1],A[2],w[2],w[1],[!0,!0,!1,!1]),Et(a,A[2],A[3],w[3],w[2],[!0,!0,!0,!1]);const R=[S[3],[.573,1.392,-.04],E[3],[.562,1.412,.34],y[3],[.535,1.38,.96],[.522,1.36,1.11],w[3]],F=[v[3],[.854,.912,-.69],[.862,.946,.24],[.864,.954,.34],[.865,.995,.94],[.856,1.005,1.04],[.785,1.012,1.41],A[3]];Re(a,S[2],R[1],R[0],[!1,!0,!0]),Et(a,E[2],R[2],R[1],S[2],[!1,!0,!1,!0]),Re(a,E[2],R[3],R[2],[!1,!0,!1]),Et(a,y[2],R[4],R[3],E[2],[!1,!0,!1,!0]),Re(a,y[2],R[5],R[4],[!1,!0,!1]),Re(a,y[2],R[6],R[5],[!1,!0,!1]),Et(a,w[2],R[7],R[6],y[2],[!0,!0,!1,!0]);const O=[!1,!0,!1,!0,!1,!0,!1];for(let Rt=0;Rt<7;Rt++){const Vt=F[Rt],se=F[Rt+1],Ae=R[Rt],be=R[Rt+1];if(!(!Vt||!se||!Ae||!be))if(O[Rt])Et(l,se,Vt,Ae,be,[!0,!0,!1,!0]);else{const zn=Rt>0&&O[Rt-1]===!0,Ie=Rt<6&&O[Rt+1]===!0;Et(a,se,Vt,Ae,be,[!0,!zn,!0,!Ie])}}const U=-1.132,P=1.318,D=.61,N=[[.838,.195,-1.48],[.858,.472,-1.445],[.865,.634,-1.265],[.865,.634,-.999],[.858,.472,-.819],[.828,.16,-.785]],C=[[.828,.16,.97],[.858,.472,1.005],[.865,.634,1.185],[.865,.634,1.451],[.858,.472,1.631],[.83,.22,1.665]],k=(Rt,Vt)=>{const se=Rt.map(Ie=>[D,Ie[1],Ie[2]]);for(let Ie=0;Ie<Rt.length-1;Ie++){const Nn=Rt[Ie],kr=Rt[Ie+1],ph=se[Ie],mh=se[Ie+1];Nn&&kr&&ph&&mh&&Et(c,Nn,kr,mh,ph)}const Ae=[D,.305,Vt];for(let Ie=0;Ie<se.length-1;Ie++){const Nn=se[Ie],kr=se[Ie+1];Nn&&kr&&Re(c,Ae,Nn,kr,[!1,!0,!1])}const be=se[se.length-1],zn=se[0];be&&zn&&Re(c,Ae,be,zn,[!1,!0,!1])};k(N,U),k(C,P);const V=[0,.65,-1.912],K=[.34,.645,-1.878],at=[.51,.61,-1.805],nt=[.745,.63,-1.625],H=[.835,.65,-1.43],it=[0,.505,-1.922],ct=[.44,.505,-1.858],ot=[.555,.505,-1.805],dt=[.77,.495,-1.615],Ct=[0,.34,-1.91],xt=[.345,.345,-1.874],It=[.53,.345,-1.805],mt=[.755,.34,-1.62],wt=[0,.275,-1.895],B=[.44,.275,-1.835],Pt=[.735,.275,-1.63],At=[0,.18,-1.855],St=[.44,.18,-1.805],Y=[.72,.185,-1.625];Et(a,x[0],x[1],K,V,[!0,!1,!0,!1]),Et(a,x[1],x[2],at,K,[!0,!1,!0,!1]),Et(h,x[2],x[3],nt,at),Et(a,x[3],M[3],H,nt,[!0,!0,!0,!1]),Et(c,V,K,ct,it,[!0,!0,!1,!1]),Et(a,K,at,ot,ct,[!1,!1,!1,!1]),Et(a,at,nt,dt,ot,[!1,!0,!1,!1]),Et(a,nt,H,N[1],dt,[!0,!0,!0,!1]),Et(c,it,ct,xt,Ct,[!1,!0,!0,!1]),Et(a,ct,ot,It,xt,[!1,!1,!1,!1]),Et(a,ot,dt,mt,It,[!1,!0,!1,!1]),Et(a,dt,N[1],N[0],mt,[!1,!0,!0,!1]),Et(a,Ct,xt,B,wt,[!1,!1,!0,!1]),Re(a,xt,It,B,[!1,!1,!1]),Et(a,It,mt,Pt,B,[!1,!0,!0,!1]),Re(a,mt,N[0],Pt,[!1,!0,!1]),Et(c,wt,B,St,At,[!0,!0,!0,!1]),Et(a,B,Pt,Y,St,[!0,!0,!0,!1]),Re(a,Pt,N[0],Y,[!1,!0,!0]);const j=[0,.725,1.86],$=[.32,.725,1.852],I=[.535,.725,1.825],b=[.775,.725,1.73],G=[.855,.74,1.555],z=[.825,.96,1.445],Z=[0,.56,1.922],q=[.34,.56,1.912],vt=[.56,.56,1.878],pt=[.79,.555,1.745],gt=[0,.23,1.882],Tt=[.435,.235,1.86],lt=[.64,.24,1.815],yt=[.78,.235,1.725],kt=[0,.535,1.872],Wt=[.31,.535,1.865],Lt=[0,.25,1.84],zt=[.395,.25,1.825];Et(a,j,$,A[1],A[0],[!0,!1,!1,!1]),Et(a,$,I,A[2],A[1],[!0,!1,!1,!1]),Et(d,I,b,A[3],A[2]),Et(d,b,G,z,A[3]),Et(a,Z,q,$,j,[!0,!1,!0,!1]),Et(a,q,vt,I,$,[!0,!1,!0,!1]),Et(a,vt,pt,b,I,[!0,!0,!1,!1]),Et(a,pt,C[4],G,b,[!0,!0,!1,!1]),Et(a,Lt,zt,Wt,kt,[!0,!0,!0,!1]),Et(a,kt,Wt,q,Z,[!0,!0,!0,!1]),Et(a,gt,Tt,zt,Lt,[!0,!0,!0,!1]),Et(a,zt,Tt,q,Wt,[!0,!0,!0,!0]),Et(a,Tt,lt,vt,q,[!0,!1,!0,!0]),Et(a,lt,yt,pt,vt,[!0,!0,!0,!1]),Et(a,yt,C[5],C[4],pt,[!0,!0,!0,!1]),Et(a,N[2],N[1],H,M[3],[!0,!0,!0,!1]),Et(a,N[3],N[2],M[3],F[0],[!0,!1,!0,!1]),Et(a,N[4],N[3],F[0],F[1],[!0,!1,!0,!0]);const qt=[.867,.65,-.69],ee=[.867,.67,.24],W=[.867,.68,.34],bt=[.867,.7,.94],ht=[.818,.16,-.69],ft=[.818,.16,.24],Bt=[.818,.16,.34],Ot=[.818,.16,.94];Re(a,qt,N[4],F[1],[!1,!1,!0]),Et(a,ht,N[5],N[4],qt,[!0,!0,!1,!0]),Et(a,ee,qt,F[1],F[2],[!0,!0,!1,!0]),Et(a,W,ee,F[2],F[3],[!0,!1,!0,!1]),Et(a,bt,W,F[3],F[4],[!0,!1,!1,!0]),Et(a,ft,ht,qt,ee,[!0,!0,!0,!0]),Et(a,Bt,ft,ee,W,[!0,!1,!0,!1]),Et(a,Ot,Bt,W,bt,[!0,!1,!0,!0]),Et(a,C[0],Ot,bt,C[1],[!0,!0,!1,!0]);const Qt=[.866,.722,1.26];Et(a,C[2],C[1],bt,Qt,[!0,!1,!0,!1]),Et(a,C[3],C[2],Qt,G,[!0,!1,!0,!1]),Re(a,C[4],C[3],G,[!0,!1,!0]),Et(a,Qt,bt,F[4],F[5],[!0,!0,!0,!1]),Re(a,Qt,F[5],F[6],[!1,!1,!1]),Et(a,G,Qt,F[6],z,[!0,!1,!0,!1]),Re(a,z,F[6],F[7],[!1,!0,!0]);for(const Rt of[-1,1])a.addBox(Rt*.885,.94,-.68,.065,.032,.052),a.addBox(Rt*.965,.975,-.655,.13,.088,.105);f.addPoly([[-.072,.256,1.845],[.072,.256,1.845],[.072,.292,1.849],[-.072,.292,1.849]]);const ve=(Rt,Vt)=>{const se=(1-Rt)*(1-Vt)*Tt[0]+Rt*(1-Vt)*lt[0]+Rt*Vt*vt[0]+(1-Rt)*Vt*q[0],Ae=(1-Rt)*(1-Vt)*Tt[1]+Rt*(1-Vt)*lt[1]+Rt*Vt*vt[1]+(1-Rt)*Vt*q[1],be=(1-Rt)*(1-Vt)*Tt[2]+Rt*(1-Vt)*lt[2]+Rt*Vt*vt[2]+(1-Rt)*Vt*q[2];return[se,Ae,be+.004]};Et(f,ve(.32,.28),ve(.95,.28),ve(.95,.36),ve(.32,.36)),u.addBox(0,1.388,1.318,.24,.028,.018),Aa(p,m,-1.93,.425,1.872,.42);const Ue=Rt=>{for(let Vt=0;Vt<T.length-1;Vt++){const se=T[Vt][0],Ae=T[Vt+1][0];if(Rt<=Ae[2]||Vt===T.length-2){const be=(Rt-se[2])/(Ae[2]-se[2]);return se[1]+be*(Ae[1]-se[1])}}return E[0][1]},ge=S[0][2],An=w[0][2],Qe=ge+4/7*(An-ge),Dn=.165,Cs=.142,yn=.03,gi=Qe-Cs,Ui=Qe+Cs,ki=Ue(gi),ii=Ue(Ui),_i=Ue(Qe)+.32,Hi=[-Dn,ii,Ui],Ps=[Dn,ii,Ui],Is=[Dn,ki,gi],Dr=[-Dn,ki,gi],Nr=[-Dn,_i,Qe+yn],Or=[Dn,_i,Qe+yn],Fr=[Dn,_i,Qe-yn],Br=[-Dn,_i,Qe-yn];_.addPoly([Hi,Ps,Or,Nr]),_.addPoly([Is,Dr,Br,Fr]),_.addPoly([Ps,Is,Fr,Or]),_.addPoly([Dr,Hi,Nr,Br]),_.addPoly([Nr,Or,Fr,Br]),_.addPoly([Dr,Is,Ps,Hi]);const Gi=Cs-yn,L=_i-ii,X=Math.hypot(L,Gi),st=L/X,rt=-Gi/X,J=Gi/X,Mt=L/X,Dt=_i-ki,Ft=Math.hypot(Dt,Gi),Ht=Dt/Ft,jt=Gi/Ft,te=Gi/Ft,Xt=-Dt/Ft,ne=5/192,de=.004,Se=Dn-ne,Ee=(Rt,Vt)=>[Rt,ii+st*Vt+J*de,Ui+rt*Vt+Mt*de];m.addPoly([Ee(-Se,ne),Ee(Se,ne),Ee(Se,X-ne),Ee(-Se,X-ne)]);const ce=(Rt,Vt)=>[Rt,ki+Ht*Vt+te*de,gi+jt*Vt+Xt*de];m.addPoly([ce(Se,ne),ce(-Se,ne),ce(-Se,Ft-ne),ce(Se,Ft-ne)]);const Kt=.008;Au(g,ii,Ui,st,rt,J,Mt,X,Kt,!0),Au(g,ki,gi,Ht,jt,te,Xt,Ft,Kt,!1);const ke=[0,.165,-1.48],fe=[D,.165,-1.48],Sn=[0,.16,-.785],si=[D,.16,-.785],rn=[0,.16,.97],Si=[D,.16,.97],Te=[0,.215,1.665],Ke=[D,.215,1.665];Et(a,At,St,fe,ke),Re(a,St,Y,fe),Re(a,Y,N[0],fe),Et(a,ke,fe,si,Sn),Et(a,Sn,si,Si,rn),Et(a,si,N[5],C[0],Si),Et(a,rn,Si,Ke,Te),Et(a,Te,Ke,Tt,gt),Re(a,Ke,lt,Tt),Re(a,Ke,yt,lt),Re(a,Ke,C[5],yt);const Oe=le([{builder:a,colorHex:tt.SWIFT_GREEN,thicknessScale:1.05,silhouette:!0},{builder:l,colorHex:tt.SWIFT_GLASS,thicknessScale:1,silhouette:!0,silhouetteColorHex:tt.SWIFT_GREEN},{builder:c,colorHex:tt.SWIFT_GRILLE,thicknessScale:.95,maxDist:28},{builder:h,colorHex:tt.SWIFT_HEADLIGHT,thicknessScale:1.15},{builder:f,colorHex:tt.REFLECTOR_RED,thicknessScale:.85,maxDist:22},{builder:p,colorHex:tt.SWIFT_PLATE,thicknessScale:.88,maxDist:26},{builder:_,colorHex:tt.METAL_POLE,thicknessScale:.95},{builder:m,colorHex:tt.SWIFT_L_BLUE,thicknessScale:1.1},{builder:g,colorHex:tt.SWIFT_WHITE,thicknessScale:1.15}]);r(Oe.fill),Oe.hull&&r(Oe.hull),r(Oe.edges);const tn=o(_n(0,i,!1));if(e.add(new _t(Oe.fill,tn)),Oe.hull){const Rt=o(Na(16777215,i,{thicknessScale:1.02,perVertexColor:!0})),Vt=new _t(Oe.hull,Rt);Vt.renderOrder=1,e.add(Vt)}const on=o(Ce(16777215,i,{perInstanceColor:!0})),ns=new _t(Oe.edges,on);ns.renderOrder=2,ns.frustumCulled=!1,e.add(ns);const ri=(Rt,Vt,se)=>{const Ae=r(Rt.build()),be=o(_n(0,i,!1,!0));e.add(new _t(Ae,be));const zn=r(Rt.buildEdges()),Ie=o(Ce(Vt,i,se)),Nn=new _t(zn,Ie);return Nn.renderOrder=2,Nn.frustumCulled=!1,e.add(Nn),{fillMat:be,edgeMat:Ie}},qa=ri(d,tt.SIGNAL_RED_CRUISE,{thicknessScale:1.05}),ah=ri(u,tt.SIGNAL_RED_DIM,{kickWeight:.2,thicknessScale:.8}),T0=qa.edgeMat;let lh=null;const ch=Rt=>{if(Rt===lh)return;lh=Rt;const Vt=qa.edgeMat.uniforms.u_color;Vt!==void 0&&Vt.value instanceof Zt&&Vt.value.setHex(Rt?tt.SIGNAL_RED:tt.SIGNAL_RED_CRUISE);const se=qa.edgeMat.uniforms.u_thicknessScale;se!==void 0&&(se.value=Rt?1.55:1.05);const Ae=ah.edgeMat.uniforms.u_color;Ae!==void 0&&Ae.value instanceof Zt&&Ae.value.setHex(Rt?tt.SIGNAL_RED:tt.SIGNAL_RED_DIM);const be=ah.edgeMat.uniforms.u_thicknessScale;be!==void 0&&(be.value=Rt?1.45:.8)};ch(!1);const Ur=.305,hh=fx(Ur,.195),A0=r(hh.build()),y0=o(_n(197896,i,!0)),b0=r(hh.buildEdges()),R0=o(Ce(tt.SWIFT_WHEEL,i,{kickWeight:.35,thicknessScale:.88})),uh=[[-.76,Ur,U],[.76,Ur,U],[-.76,Ur,P],[.76,Ur,P]],dh=[],w0=new he,C0=new he,fh=[w0,C0];for(let Rt=0;Rt<uh.length;Rt++){const Vt=uh[Rt];if(!Vt)continue;const se=new _t(A0,y0),Ae=new _t(b0,R0);if(Ae.frustumCulled=!1,se.add(Ae),Rt<2){const be=fh[Rt];be.position.set(Vt[0],Vt[1],Vt[2]),be.add(se),t.add(be)}else se.position.set(Vt[0],Vt[1],Vt[2]),t.add(se);dh.push(se)}return{root:t,bodyGroup:e,wheels:dh,frontWheelPivots:fh,taillightMaterial:T0,setBraking:ch,dispose(){for(const Rt of n)Rt.dispose();for(const Rt of s)Rt.dispose()}}}const ih={0:{halfWidth:.85,halfLength:1.9,wheelRadius:.32,wheelWidth:.19,wheelX:.72,frontAxleZ:-1.18,rearAxleZ:1.18},1:{halfWidth:.9,halfLength:2.28,wheelRadius:.33,wheelWidth:.19,wheelX:.76,frontAxleZ:-1.36,rearAxleZ:1.34},2:{halfWidth:.96,halfLength:2.5,wheelRadius:.35,wheelWidth:.21,wheelX:.81,frontAxleZ:-1.48,rearAxleZ:1.44}},yu={0:null,1:null,2:null},Oc=new WeakMap;function sh(i,t){const e=i.length,n=i[0],s=i[e-1];if(!n||!s)return[];if(t<=n.z)return n.pts.map(r=>[r[0],r[1]]);if(t>=s.z)return s.pts.map(r=>[r[0],r[1]]);for(let r=0;r<e-1;r++){const o=i[r],a=i[r+1];if(!(!o||!a)&&t>=o.z&&t<=a.z){const l=a.z-o.z,c=l>1e-6?(t-o.z)/l:0,h=Math.min(o.pts.length,a.pts.length),d=[];for(let u=0;u<h;u++){const f=o.pts[u],p=a.pts[u];f&&p&&d.push([f[0]+(p[0]-f[0])*c,f[1]+(p[1]-f[1])*c])}return d}}return s.pts.map(r=>[r[0],r[1]])}function zf(i){let t=0,e=-1;for(let n=0;n<i.length;n++){const s=i[n];s&&s[0]>=e&&(e=s[0],t=n)}return t}function $o(i,t,e){const n=sh(i,t);if(n.length===0)return 0;const s=zf(n),r=n[n.length-1],o=n[s];if(!r||!o)return 0;if(e<=1e-5)return r[1];if(e>=o[0])return o[1];for(let a=s;a<n.length-1;a++){const l=n[a],c=n[a+1];if(!(!l||!c)&&e<=l[0]+1e-6&&e>=c[0]-1e-6){const h=l[0]-c[0],d=h>1e-6?(l[0]-e)/h:0;return l[1]+(c[1]-l[1])*d}}return r[1]}function jo(i,t,e){const n=sh(i,t);if(n.length===0)return 0;for(let r=0;r<n.length-1;r++){const o=n[r],a=n[r+1];if(!o||!a)continue;const l=Math.min(o[1],a[1]),c=Math.max(o[1],a[1]);if(e>=l-1e-6&&e<=c+1e-6){const h=a[1]-o[1],d=Math.abs(h)>1e-6?(e-o[1])/h:0;return o[0]+(a[0]-o[0])*Math.max(0,Math.min(1,d))}}const s=n[zf(n)];return s?s[0]:0}function Yr(i,t,e,n,s,r,o,a=.026,l=4){const c=$o(t,e,0),h=$o(t,s,0),d=s-e,u=h-c,f=o?d:-d,p=o?-u:u,_=Math.hypot(f,p)||1,m=f/_*a,g=p/_*a,x=[],M=[];for(let v=0;v<=l;v++){const S=-1+2*v/l,E=S*n,y=S*r,w=$o(t,e,Math.abs(E)),A=$o(t,s,Math.abs(y));x.push([E,w+m,e+g]),M.push([y,A+m,s+g])}for(let v=0;v<l;v++){const S=x[v],E=x[v+1],y=M[v],w=M[v+1];!S||!E||!y||!w||(o?i.addPoly([E,S,y,w],[!0,v===0,!0,v===l-1]):i.addPoly([S,E,w,y],[!0,v===l-1,!0,v===0]))}}function Ks(i,t,e,n,s,r,o,a,l,c,h=.022){const d=jo(t,e,o)+h,u=jo(t,s,a)+h,f=jo(t,n,l)+h,p=jo(t,r,c)+h;i.addPoly([[u,a,s],[d,o,e],[f,l,n],[p,c,r]]),i.addPoly([[-d,o,e],[-u,a,s],[-p,c,r],[-f,l,n]])}function mx(i,t,e=10){const n=new ut;n.addCylinderX(0,0,0,i,t,e);const s=t*.5+.004,r=i*.58,o=i*.18,a=i*.07;for(const l of[-1,1]){const c=l*s,h=[];for(let d=0;d<8;d++){const u=d/8*Math.PI*2;h.push([c,Math.cos(u)*o,Math.sin(u)*o])}n.addPoly(l===1?h:[...h].reverse());for(let d=0;d<8;d++){const u=d/8*Math.PI*2,f=(d+1)/8*Math.PI*2,p=[c,Math.cos(u)*r,Math.sin(u)*r],_=[c,Math.cos(f)*r,Math.sin(f)*r],m=[c,Math.cos(f)*(r-.028),Math.sin(f)*(r-.028)],g=[c,Math.cos(u)*(r-.028),Math.sin(u)*(r-.028)];l===1?n.addPoly([p,_,m,g],[!0,!1,!1,!1]):n.addPoly([g,m,_,p],[!1,!1,!0,!1])}for(let d=0;d<4;d++){const u=d/4*Math.PI*2,f=Math.cos(u),p=Math.sin(u),_=-p*a,m=f*a,g=[c,f*o-_,p*o-m],x=[c,f*o+_,p*o+m],M=[c,f*r+_,p*r+m],v=[c,f*r-_,p*r-m];n.addPoly(l===1?[g,x,M,v]:[v,M,x,g])}}return n}function yl(i,t,e,n,s,r){const o=t[0],a=t[t.length-1],l=o.z,c=a.z,h=It=>{const wt=sh(t,It)[3]??[n,.9];return[wt[0],wt[1],It]};for(let It=0;It<t.length-1;It++){const mt=t[It],wt=t[It+1],B=mt.pts.length;for(let Pt=3;Pt<B-1;Pt++){const At=mt.pts[Pt],St=mt.pts[Pt+1],Y=wt.pts[Pt],j=wt.pts[Pt+1],$=[At[0],At[1],mt.z],I=[St[0],St[1],mt.z],b=[j[0],j[1],wt.z],G=[Y[0],Y[1],wt.z],z=Math.abs(I[0])<1e-4&&Math.abs(b[0])<1e-4;Et(i,$,I,b,G,[!0,!z,!0,!0])}}const d=e.wheelRadius+.048,u=e.wheelX-e.wheelWidth*.5-.065,f=It=>[[n,s,It-d],[n,e.wheelRadius+d*.44,It-d*.89],[n,e.wheelRadius+d*.94,It-d*.34],[n,e.wheelRadius+d*.94,It+d*.34],[n,e.wheelRadius+d*.44,It+d*.89],[n,s,It+d]],p=f(e.frontAxleZ),_=f(e.rearAxleZ),m=(It,mt)=>{const wt=It.map(Pt=>[u,Pt[1],Pt[2]]);for(let Pt=0;Pt<It.length-1;Pt++)Et(i,It[Pt],It[Pt+1],wt[Pt+1],wt[Pt],[!0,!1,!1,!1]);const B=[u,e.wheelRadius,mt];for(let Pt=0;Pt<wt.length-1;Pt++)Re(i,B,wt[Pt],wt[Pt+1],[!1,!0,!1]);Re(i,B,wt[wt.length-1],wt[0],[!1,!0,!1])};m(p,e.frontAxleZ),m(_,e.rearAxleZ);const g=[o.pts[1][0],o.pts[1][1],l],x=[o.pts[3][0],o.pts[3][1],l],M=[a.pts[1][0],a.pts[1][1],c],v=[a.pts[3][0],a.pts[3][1],c],S=h(p[0][2]),E=h(p[2][2]),y=h(p[3][2]),w=h(p[5][2]),A=h(_[0][2]),T=h(_[2][2]),R=h(_[3][2]),F=h(_[5][2]);Et(i,p[0],g,x,S,[!0,!0,!0,!1]),Re(i,p[1],p[0],S,[!0,!1,!1]),Et(i,p[2],p[1],S,E,[!0,!1,!0,!1]),Et(i,p[3],p[2],E,y,[!0,!1,!0,!1]),Et(i,p[4],p[3],y,w,[!0,!1,!0,!1]),Re(i,p[5],p[4],w,[!0,!1,!1]);const O=[n,s,r],U=h(r);Et(i,O,p[5],w,U,[!0,!1,!0,!0]),Et(i,_[0],O,U,A,[!0,!0,!0,!1]),Re(i,_[1],_[0],A,[!0,!1,!1]),Et(i,_[2],_[1],A,T,[!0,!1,!0,!1]),Et(i,_[3],_[2],T,R,[!0,!1,!0,!1]),Et(i,_[4],_[3],R,F,[!0,!1,!0,!1]),Re(i,_[5],_[4],F,[!0,!1,!1]),Et(i,M,_[5],F,v,[!0,!1,!0,!0]);const P=[0,o.pts[0][1],l],D=[0,o.pts[3][1],l],N=[0,o.pts[o.pts.length-1][1],l],C=[o.pts[4][0],o.pts[4][1],l];Et(i,D,x,g,P,[!1,!0,!0,!1]),Et(i,N,C,x,D,[!0,!0,!1,!1]);const k=[0,a.pts[0][1],c],V=[0,a.pts[3][1],c],K=[0,a.pts[a.pts.length-1][1],c],at=[a.pts[4][0],a.pts[4][1],c];Et(i,k,M,v,V,[!0,!0,!1,!1]),Et(i,V,v,at,K,[!1,!0,!0,!1]);const nt=[0,s,p[0][2]],H=[u,s,p[0][2]],it=[0,s,p[5][2]],ct=[u,s,p[5][2]],ot=[0,s,_[0][2]],dt=[u,s,_[0][2]],Ct=[0,s,_[5][2]],xt=[u,s,_[5][2]];Et(i,P,g,H,nt,[!1,!0,!1,!1]),Re(i,g,p[0],H,[!0,!1,!1]),Et(i,nt,H,ct,it,[!1,!1,!1,!1]),Et(i,it,ct,dt,ot,[!1,!1,!1,!1]),Et(i,ct,p[5],_[0],dt,[!1,!0,!1,!1]),Et(i,ot,dt,xt,Ct,[!1,!1,!1,!1]),Et(i,Ct,xt,M,k,[!1,!0,!1,!1]),Re(i,xt,_[5],M,[!1,!0,!1])}function gx(i){const t=ih[i],e=new ut,n=new ut,s=new ut,r=new ut,o=new ut,a=new ut,l=new ut,c=new ut,h=new ut;if(i===0){const S=[{z:-1.88,pts:[[0,.24],[.58,.25],[.74,.5],[.72,.72],[.56,.8],[0,.82]]},{z:-1.66,pts:[[0,.22],[.76,.23],[.81,.54],[.8,.82],[.7,.89],[0,.91]]},{z:-1.04,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.9],[.74,.96],[0,.98]]},{z:-.32,pts:[[0,.22],[.79,.23],[.83,.56],[.83,.92],[.62,1.42],[0,1.46]]},{z:1.18,pts:[[0,.22],[.79,.23],[.82,.57],[.82,.96],[.6,1.38],[0,1.42]]},{z:1.72,pts:[[0,.24],[.75,.25],[.8,.58],[.79,.94],[.66,1],[0,1.02]]},{z:1.88,pts:[[0,.26],[.6,.27],[.74,.56],[.7,.82],[.58,.88],[0,.9]]}];yl(e,S,t,.83,.23,.22),e.addBox(0,.52,-1.902,.74,.16,.024),e.addBox(-.9,.96,-.6,.12,.08,.1),e.addBox(.9,.96,-.6,.12,.08,.1),Yr(n,S,-.98,.62,-.4,.5,!0,.012,4),Yr(n,S,1.66,.56,1.26,.46,!1,.012,4),Ks(n,S,-.86,-.26,.18,.18,.95,.97,1.33,1.32,.012),Ks(n,S,.26,.26,1.14,1.04,.97,.99,1.32,1.3,.012),s.addBox(-.54,.64,-1.9,.22,.11,.022),s.addBox(.54,.64,-1.9,.22,.11,.022),r.addBox(-.55,.72,1.9,.22,.14,.022),r.addBox(.55,.72,1.9,.22,.14,.022),o.addBox(-.55,.72,1.904,.22,.14,.022),o.addBox(.55,.72,1.904,.22,.14,.022),a.addPoly([[-.66,.768,1.914],[-.58,.768,1.914],[-.58,.79,1.914],[-.66,.79,1.914]]),l.addPoly([[.58,.768,1.914],[.66,.768,1.914],[.66,.79,1.914],[.58,.79,1.914]]),Aa(c,h,-1.924,.4,1.918,.52)}else if(i===1){const S=[{z:-2.26,pts:[[0,.24],[.64,.25],[.78,.52],[.76,.74],[.6,.82],[0,.84]]},{z:-2,pts:[[0,.22],[.8,.23],[.86,.54],[.85,.84],[.74,.91],[0,.93]]},{z:-1.1,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.91],[.78,.97],[0,.99]]},{z:-.34,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.93],[.66,1.4],[0,1.44]]},{z:.72,pts:[[0,.22],[.83,.23],[.87,.56],[.87,.95],[.64,1.39],[0,1.43]]},{z:1.48,pts:[[0,.23],[.82,.24],[.86,.58],[.86,.97],[.76,1],[0,1.02]]},{z:2.1,pts:[[0,.25],[.76,.26],[.82,.6],[.82,.93],[.7,.96],[0,.98]]},{z:2.26,pts:[[0,.27],[.64,.28],[.76,.58],[.74,.84],[.62,.9],[0,.92]]}];yl(e,S,t,.87,.23,.26),e.addBox(0,.54,-2.282,.84,.16,.024),e.addBox(-.95,.97,-.68,.13,.08,.1),e.addBox(.95,.97,-.68,.13,.08,.1),Yr(n,S,-1.04,.66,-.42,.54,!0,.012,4),Yr(n,S,1.42,.63,.8,.52,!1,.012,4),Ks(n,S,-.9,-.28,.22,.22,.95,.96,1.31,1.32,.012),Ks(n,S,.3,.3,1.22,.78,.96,.98,1.32,1.3,.012),s.addBox(-.58,.66,-2.28,.26,.11,.022),s.addBox(.58,.66,-2.28,.26,.11,.022),r.addBox(-.58,.74,2.28,.26,.13,.022),r.addBox(.58,.74,2.28,.26,.13,.022),o.addBox(-.58,.74,2.284,.26,.13,.022),o.addBox(.58,.74,2.284,.26,.13,.022),a.addPoly([[-.71,.783,2.294],[-.63,.783,2.294],[-.63,.805,2.294],[-.71,.805,2.294]]),l.addPoly([[.63,.783,2.294],[.71,.783,2.294],[.71,.805,2.294],[.63,.805,2.294]]),Aa(c,h,-2.304,.4,2.298,.54)}else{const S=[{z:-2.48,pts:[[0,.26],[.72,.27],[.84,.56],[.84,.86],[.74,.96],[0,.98]]},{z:-2.22,pts:[[0,.24],[.86,.25],[.91,.58],[.91,.96],[.82,1.06],[0,1.08]]},{z:-1.52,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.06],[.86,1.14],[0,1.16]]},{z:-.92,pts:[[0,.24],[.89,.25],[.93,.6],[.94,1.1],[.82,1.92],[0,1.98]]},{z:2.34,pts:[[0,.25],[.89,.26],[.93,.62],[.94,1.12],[.82,1.94],[0,1.98]]},{z:2.48,pts:[[0,.28],[.78,.29],[.88,.62],[.88,1.1],[.78,1.88],[0,1.92]]}];yl(e,S,t,.93,.25,-.05),e.addBox(0,.62,-2.502,.96,.22,.024),e.addBox(-1.02,1.24,-1.16,.14,.2,.1),e.addBox(1.02,1.24,-1.16,.14,.2,.1),Yr(n,S,-1.46,.72,-.98,.68,!0,.012,4);const E=2.488,y=.46,w=1.84,A=.73;e.addPoly([[-A,y,E],[0,y,E],[0,w,E],[-A,w,E]]),e.addPoly([[0,y,E],[A,y,E],[A,w,E],[0,w,E]]),e.addBox(.085,1.02,2.502,.036,.14,.024);for(const T of[-1,1])e.addBox(T*.75,.68,2.498,.055,.075,.024),e.addBox(T*.75,1.62,2.498,.055,.075,.024);n.addPoly([[-.65,1.22,2.494],[-.075,1.22,2.494],[-.075,1.75,2.494],[-.63,1.75,2.494]]),n.addPoly([[.075,1.22,2.494],[.65,1.22,2.494],[.63,1.75,2.494],[.075,1.75,2.494]]),Ks(n,S,-1.36,-.88,-.18,-.18,1.12,1.14,1.78,1.8,.012),Ks(n,S,.08,.08,2.1,2.1,1.18,1.18,1.78,1.78,.012),s.addBox(-.64,.72,-2.5,.24,.14,.022),s.addBox(.64,.72,-2.5,.24,.14,.022),r.addBox(-.72,.9,2.5,.16,.34,.022),r.addBox(.72,.9,2.5,.16,.34,.022),o.addBox(-.72,.9,2.504,.16,.34,.022),o.addBox(.72,.9,2.504,.16,.34,.022),a.addPoly([[-.76,1.046,2.514],[-.68,1.046,2.514],[-.68,1.07,2.514],[-.76,1.07,2.514]]),l.addPoly([[.68,1.046,2.514],[.76,1.046,2.514],[.76,1.07,2.514],[.68,1.07,2.514]]),Aa(c,h,-2.524,.44,2.518,.37)}const d=mx(t.wheelRadius,t.wheelWidth,10),u=le([{builder:n,colorHex:tt.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:s,colorHex:tt.HEADLIGHT,thicknessScale:1.45},{builder:r,colorHex:tt.SIGNAL_RED_CRUISE,thicknessScale:1.05},{builder:c,colorHex:tt.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:h,colorHex:tt.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]),f=le([{builder:n,colorHex:tt.NPC_GLASS,thicknessScale:.72,maxDist:75},{builder:s,colorHex:7767705,thicknessScale:.92,maxDist:65},{builder:r,colorHex:8004658,thicknessScale:.92,maxDist:65},{builder:c,colorHex:tt.NPC_PLATE_WHITE,thicknessScale:.75,maxDist:28},{builder:h,colorHex:tt.NPC_PLATE_BLUE,thicknessScale:.8,maxDist:24}]),p=e.build(),_=p.getAttribute("position").array,m=u.fill.getAttribute("position").array,g=new Float32Array(_.length+m.length);g.set(_,0),g.set(m,_.length);const x=new je;x.setAttribute("position",new Pe(g,3)),x.computeBoundingSphere(),u.fill.dispose(),u.hull?.dispose(),f.fill.dispose(),f.hull?.dispose();const M=[{builder:d,colorHex:16777215,matrix:new pe().makeTranslation(-t.wheelX,t.wheelRadius,t.frontAxleZ)},{builder:d,colorHex:16777215,matrix:new pe().makeTranslation(t.wheelX,t.wheelRadius,t.frontAxleZ)},{builder:d,colorHex:16777215,matrix:new pe().makeTranslation(-t.wheelX,t.wheelRadius,t.rearAxleZ)},{builder:d,colorHex:16777215,matrix:new pe().makeTranslation(t.wheelX,t.wheelRadius,t.rearAxleZ)}],v=le(M);return v.hull?.dispose(),{bodyFill:p,bodyAndTrimFill:x,bodyEdges:e.buildEdges(),trimEdges:u.edges,trimLightsOffEdges:f.edges,wheelFill:d.build(),wheelEdges:d.buildEdges(),parkedWheelsFill:v.fill,parkedWheelsEdges:v.edges,brakeLightEdges:o.buildEdges(),leftBlinkerEdges:a.buildEdges(),rightBlinkerEdges:l.buildEdges()}}function pr(i){const t=yu[i];if(t!==null)return t;const e=gx(i);return yu[i]=e,e}function rh(i){const t=Oc.get(i);if(t!==void 0)return t;const e=ni(),n=e.npcCars.map(r=>({hull:Na(r,i,{kickWeight:.35,thicknessScale:.8}),edges:Ce(r,i,{kickWeight:.35,thicknessScale:.78})})),s={blackFill:_n(0,i,!1),blackFillDouble:_n(0,i,!0),trimEdges:Ce(16777215,i,{perInstanceColor:!0}),wheelEdges:Ce(e.npcWheel,i,{kickWeight:.2,thicknessScale:.7,maxDist:44}),brakeEdges:Ce(tt.SIGNAL_RED,i,{kickWeight:.25,thicknessScale:1.5}),blinkerEdges:Ce(tt.SIGNAL_AMBER,i,{kickWeight:.2,thicknessScale:1.45}),parkedHull:Na(16777215,i,{kickWeight:.35,thicknessScale:.8,perVertexColor:!0}),parkedEdges:Ce(16777215,i,{kickWeight:.35,perInstanceColor:!0}),bodyBySlot:n};return Oc.set(i,s),s}function _x(i){pr(0),pr(1),pr(2),rh(i)}function Sx(i){return ih[i]}function Mx(i,t,e,n){const s=rh(n),r=ni();let o=0,a=0,l=0;for(let K=0;K<e.length;K++){const at=e[K];if(!at)continue;const nt=pr(at.variant);o+=nt.bodyAndTrimFill.getAttribute("position").array.length,o+=nt.parkedWheelsFill.getAttribute("position").array.length,a+=nt.bodyFill.getAttribute("position").array.length,l+=nt.bodyEdges.getAttribute("a_p0").count,l+=nt.trimLightsOffEdges.getAttribute("a_p0").count,l+=nt.parkedWheelsEdges.getAttribute("a_p0").count}const c=new Float32Array(o),h=new Float32Array(a),d=new Float32Array(a),u=new Float32Array(a),f=new Float32Array(l*3),p=new Float32Array(l*3),_=new Float32Array(l*3),m=new Float32Array(l),g=new Float32Array(l),x=[],M=[],v=new Zt,S=new Zt(r.npcWheel);let E=0,y=0,w=0;const A=(K,at,nt,H,it,ct,ot)=>{const dt=K.length;for(let Ct=0;Ct<dt;Ct+=3){const xt=K[Ct],It=K[Ct+1],mt=K[Ct+2];at[nt+Ct]=H*xt+it*mt+ct,at[nt+Ct+1]=It,at[nt+Ct+2]=-it*xt+H*mt+ot}return nt+dt};for(let K=0;K<e.length;K++){const at=e[K];if(!at)continue;const nt=pr(at.variant),H=Math.cos(at.yaw),it=Math.sin(at.yaw),ct=at.x,ot=at.localZ,dt=r.npcCars.length,Ct=(at.colorSlot%dt+dt)%dt;v.setHex(r.npcCars[Ct]??r.npcCars[0]);const xt=v.r,It=v.g,mt=v.b,wt=nt.bodyAndTrimFill.getAttribute("position").array,B=nt.parkedWheelsFill.getAttribute("position").array;E=A(wt,c,E,H,it,ct,ot),E=A(B,c,E,H,it,ct,ot);const Pt=nt.bodyFill.getAttribute("position").array,At=nt.bodyFill.getAttribute("normal").array,St=Pt.length;x.push({start:y,count:St,colorSlot:Ct});for(let Tt=0;Tt<St;Tt+=3){const lt=Pt[Tt],yt=Pt[Tt+1],kt=Pt[Tt+2];h[y+Tt]=H*lt+it*kt+ct,h[y+Tt+1]=yt,h[y+Tt+2]=-it*lt+H*kt+ot;const Wt=At[Tt],Lt=At[Tt+1],zt=At[Tt+2];d[y+Tt]=H*Wt+it*zt,d[y+Tt+1]=Lt,d[y+Tt+2]=-it*Wt+H*zt,u[y+Tt]=xt,u[y+Tt+1]=It,u[y+Tt+2]=mt}y+=St;const Y=nt.bodyEdges.getAttribute("a_p0").array,j=nt.bodyEdges.getAttribute("a_p1").array,$=Y.length/3;M.push({start:w,count:$,colorSlot:Ct}),A(Y,f,w*3,H,it,ct,ot),A(j,p,w*3,H,it,ct,ot);for(let Tt=0;Tt<$;Tt++){const lt=(w+Tt)*3;_[lt]=xt,_[lt+1]=It,_[lt+2]=mt,m[w+Tt]=.78,g[w+Tt]=0}w+=$;const I=nt.trimLightsOffEdges.getAttribute("a_p0").array,b=nt.trimLightsOffEdges.getAttribute("a_p1").array,G=nt.trimLightsOffEdges.getAttribute("a_color").array,z=nt.trimLightsOffEdges.getAttribute("a_thicknessScale").array,Z=nt.trimLightsOffEdges.getAttribute("a_maxDist").array,q=I.length/3;A(I,f,w*3,H,it,ct,ot),A(b,p,w*3,H,it,ct,ot),_.set(G,w*3),m.set(z,w),g.set(Z,w),w+=q;const vt=nt.parkedWheelsEdges.getAttribute("a_p0").array,pt=nt.parkedWheelsEdges.getAttribute("a_p1").array,gt=vt.length/3;M.push({start:w,count:gt,colorSlot:-1}),A(vt,f,w*3,H,it,ct,ot),A(pt,p,w*3,H,it,ct,ot);for(let Tt=0;Tt<gt;Tt++){const lt=(w+Tt)*3;_[lt]=S.r,_[lt+1]=S.g,_[lt+2]=S.b,m[w+Tt]=.7,g[w+Tt]=44}w+=gt}const T=new je;T.setAttribute("position",new Pe(c,3)),T.computeBoundingSphere();const R=new je;R.setAttribute("position",new Pe(h,3)),R.setAttribute("normal",new Pe(d,3));const F=new Pe(u,3);R.setAttribute("a_color",F),R.boundingSphere=T.boundingSphere?T.boundingSphere.clone():new ei;const O=new yo;O.setAttribute("position",new Je([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),O.setIndex([0,1,2,0,2,3]),O.setAttribute("a_p0",new We(f,3)),O.setAttribute("a_p1",new We(p,3));const U=new We(_,3);O.setAttribute("a_color",U),O.setAttribute("a_thicknessScale",new We(m,1)),O.setAttribute("a_maxDist",new We(g,1)),O.instanceCount=w,O.boundingSphere=T.boundingSphere?T.boundingSphere.clone():new ei;const P=new he,D=new _t(T,s.blackFillDouble),N=new _t(R,s.parkedHull);N.renderOrder=1;const C=new _t(O,s.parkedEdges);return C.renderOrder=2,P.add(D,N,C),{pieceId:i,pieceStartDist:t,group:P,applyTheme:K=>{const at=K.npcCars.length;for(let nt=0;nt<x.length;nt++){const H=x[nt],it=K.npcCars[H.colorSlot%at]??K.npcCars[0];v.setHex(it);const ct=H.start+H.count;for(let ot=H.start;ot<ct;ot+=3)u[ot]=v.r,u[ot+1]=v.g,u[ot+2]=v.b}F.needsUpdate=!0,S.setHex(K.npcWheel);for(let nt=0;nt<M.length;nt++){const H=M[nt];if(H.colorSlot===-1){const it=(H.start+H.count)*3;for(let ct=H.start*3;ct<it;ct+=3)_[ct]=S.r,_[ct+1]=S.g,_[ct+2]=S.b}else{const it=K.npcCars[H.colorSlot%at]??K.npcCars[0];v.setHex(it);const ct=(H.start+H.count)*3;for(let ot=H.start*3;ot<ct;ot+=3)_[ot]=v.r,_[ot+1]=v.g,_[ot+2]=v.b}}U.needsUpdate=!0},dispose:()=>{T.dispose(),R.dispose(),O.dispose()}}}function xx(i,t){const e=Oc.get(i);if(e===void 0)return;for(let s=0;s<e.bodyBySlot.length;s++){const r=e.bodyBySlot[s],o=t.npcCars[s]??t.npcCars[0];if(!r)continue;const a=r.hull.uniforms.u_color;a!==void 0&&a.value instanceof Zt&&a.value.setHex(o);const l=r.edges.uniforms.u_color;l!==void 0&&l.value instanceof Zt&&l.value.setHex(o)}const n=e.wheelEdges.uniforms.u_color;n!==void 0&&n.value instanceof Zt&&n.value.setHex(t.npcWheel)}function uo(i,t,e,n=!1){const s=ih[i],r=pr(i),o=rh(e),a=(t%o.bodyBySlot.length+o.bodyBySlot.length)%o.bodyBySlot.length,l=o.bodyBySlot[a],c=n?r.trimLightsOffEdges:r.trimEdges,h=new he,d=new he;h.add(d),d.add(new _t(r.bodyAndTrimFill,o.blackFill));const u=new _t(r.bodyFill,l.hull);u.renderOrder=1,d.add(u);const f=new _t(r.bodyEdges,l.edges);f.renderOrder=2,d.add(f);const p=new _t(c,o.trimEdges);p.renderOrder=2,d.add(p);let _=null,m=null,g=null;n||(_=new _t(r.brakeLightEdges,o.brakeEdges),_.renderOrder=3,_.visible=!1,d.add(_),m=new _t(r.leftBlinkerEdges,o.blinkerEdges),m.renderOrder=3,m.visible=!1,d.add(m),g=new _t(r.rightBlinkerEdges,o.blinkerEdges),g.renderOrder=3,g.visible=!1,d.add(g));const x=[],M=new he;h.add(M);const v=new he,S=new he,E=[v,S];if(n){d.add(new _t(r.parkedWheelsFill,o.blackFillDouble));const O=new _t(r.parkedWheelsEdges,o.wheelEdges);O.renderOrder=2,d.add(O)}else{const O=[[-s.wheelX,s.wheelRadius,s.frontAxleZ],[s.wheelX,s.wheelRadius,s.frontAxleZ],[-s.wheelX,s.wheelRadius,s.rearAxleZ],[s.wheelX,s.wheelRadius,s.rearAxleZ]];for(let U=0;U<O.length;U++){const P=O[U];if(!P)continue;const D=new _t(r.wheelFill,o.blackFillDouble),N=new _t(r.wheelEdges,o.wheelEdges);if(N.renderOrder=2,D.add(N),U<2){const C=E[U];C.position.set(P[0],P[1],P[2]),C.add(D),M.add(C)}else D.position.set(P[0],P[1],P[2]),M.add(D);x.push(D)}}const y=Math.abs(s.frontAxleZ),w=Math.abs(s.rearAxleZ),A=O=>{const U=(O%o.bodyBySlot.length+o.bodyBySlot.length)%o.bodyBySlot.length,P=o.bodyBySlot[U];u.material=P.hull,f.material=P.edges},T=O=>{M.visible=O},R=O=>{_!==null&&(_.visible=O)},F=(O,U)=>{m!==null&&(m.visible=O===-1&&U),g!==null&&(g.visible=O===1&&U)};return{variant:i,root:h,bodyGroup:d,wheels:x,frontWheelPivots:E,halfWidth:s.halfWidth,halfLength:s.halfLength,lf:y,lr:w,wheelbase:y+w,wheelRadius:s.wheelRadius,setColorSlot:A,setWheelsVisible:T,setBraking:R,setBlinker:F}}const bl=9.81,bu=4;function Gn(i,t,e){return i<t?t:i>e?e:i}function Zs(i,t,e){const n=Gn((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Vf(i,t,e,n,s,r,o,a,l){const c=r-i,h=o,d=Math.abs(t),u=Math.abs(e);return!(Math.abs(c)>=a+n*d+s*u||Math.abs(h)>=l+n*u+s*d||Math.abs(c*t+h*e)>=n+a*d+l*u||Math.abs(c*e-h*t)>=s+a*u+l*d)}function Ru(i,t,e,n,s,r,o,a,l,c,h,d){const u=o-i,f=a-t,p=Math.abs(e*l+n*c),_=Math.abs(n*l-e*c);return!(Math.abs(u*e+f*n)>=s+h*p+d*_||Math.abs(u*n-f*e)>=r+h*_+d*p||Math.abs(u*l+f*c)>=h+s*p+r*_||Math.abs(u*c-f*l)>=d+s*_+r*p)}class vx{state={x:$t.START_LANE_X,yaw:0,vx:0,vy:0,yawRate:0,steerAngle:0,visualSteerAngle:0,worldVx:0,worldForwardSpeed:0,travelDelta:0,gear:1,shiftTimer:0,isShifting:!1,ax:0,ay:0,bodyRoll:0,bodyPitch:0,tireSlip:0,rpmDelta:0,wheelSpin:0,cosYaw:1,sinYaw:0};rollVel=0;pitchVel=0;steerHoldTime=0;lastSteerDir=0;launchPhase=0;clutchLurchTimer=0;startNeutralTimer=0;quirkCooldown=0;shiftRevHangTimer=0;shiftRevHangPeak=0;nearStallTimer=0;kangarooTimer=0;brakeFloatTimer=0;wasBraking=!1;brakeHoldSec=0;brakeEntrySpeedMs=0;nearStallCheckedThisStop=!1;wasStoppedForLaunch=!1;mass=Gt.BICYCLE.MASS_KG;lf=Gt.BICYCLE.LF_M;lr=Gt.BICYCLE.LR_M;wheelbase=Gt.BICYCLE.LF_M+Gt.BICYCLE.LR_M;iz=Gt.BICYCLE.IZ_KGM2;cgHeight=Gt.BICYCLE.CG_HEIGHT_M;weightN=Gt.BICYCLE.MASS_KG*bl;fzFrontStatic=Gt.BICYCLE.MASS_KG*bl*(Gt.BICYCLE.LR_M/(Gt.BICYCLE.LF_M+Gt.BICYCLE.LR_M));fzRearStatic=Gt.BICYCLE.MASS_KG*bl*(Gt.BICYCLE.LF_M/(Gt.BICYCLE.LF_M+Gt.BICYCLE.LR_M));reset(t=$t.START_LANE_X){const e=this.state;e.x=t,e.yaw=0,e.vx=0,e.vy=0,e.yawRate=0,e.steerAngle=0,e.visualSteerAngle=0,e.worldVx=0,e.worldForwardSpeed=0,e.travelDelta=0,e.gear=1,e.shiftTimer=0,e.isShifting=!1,e.ax=0,e.ay=0,e.bodyRoll=0,e.bodyPitch=0,e.tireSlip=0,e.rpmDelta=0,e.wheelSpin=0,e.cosYaw=1,e.sinYaw=0,this.rollVel=0,this.pitchVel=0,this.steerHoldTime=0,this.lastSteerDir=0,this.launchPhase=0,this.clutchLurchTimer=0,this.startNeutralTimer=0,this.quirkCooldown=0,this.shiftRevHangTimer=0,this.shiftRevHangPeak=0,this.nearStallTimer=0,this.kangarooTimer=0,this.brakeFloatTimer=0,this.wasBraking=!1,this.brakeHoldSec=0,this.brakeEntrySpeedMs=0,this.nearStallCheckedThisStop=!1,this.wasStoppedForLaunch=!1}triggerStartupNeutral(t=.96){this.startNeutralTimer=Math.max(0,t)}stopImmediately(){const t=this.state;t.vx=0,t.vy=0,t.yawRate=0,t.worldVx=0,t.worldForwardSpeed=0,t.travelDelta=0,t.ax=0,t.ay=0,t.tireSlip=0,t.rpmDelta=0}step(t,e,n){const s=this.state,r=Math.max(1e-4,Math.min(t,.05)),o=r/bu,a=Gt.BICYCLE.MU_FRONT,l=Gt.BICYCLE.MU_REAR,c=Gt.BICYCLE.PACEJKA_B_FRONT,h=Gt.BICYCLE.PACEJKA_B_REAR,d=Gt.BICYCLE.PACEJKA_C,u=Gt.BICYCLE.MAX_YAW_RAD,f=Gt.BICYCLE.DRIFT_MAX_YAW_RAD;this.quirkCooldown>0&&(this.quirkCooldown=Math.max(0,this.quirkCooldown-r)),this.shiftRevHangTimer>0&&(this.shiftRevHangTimer=Math.max(0,this.shiftRevHangTimer-r)),this.nearStallTimer>0&&(this.nearStallTimer=Math.max(0,this.nearStallTimer-r)),this.kangarooTimer>0&&(this.kangarooTimer=Math.max(0,this.kangarooTimer-r)),this.brakeFloatTimer>0&&(this.brakeFloatTimer=Math.max(0,this.brakeFloatTimer-r)),n&&!this.wasBraking?(this.brakeHoldSec=0,this.brakeEntrySpeedMs=s.vx,this.nearStallCheckedThisStop=!1,s.vx>7.5&&Math.random()<.43&&(this.brakeFloatTimer=.85,this.pitchVel-=.16)):n?(this.brakeHoldSec+=r,!this.nearStallCheckedThisStop&&this.brakeEntrySpeedMs>7.5&&s.vx<1.15&&this.startNeutralTimer<=0&&(this.nearStallCheckedThisStop=!0,this.quirkCooldown<=0&&Math.random()<.37&&(this.nearStallTimer=.43,this.quirkCooldown=7,this.pitchVel-=.14))):!n&&this.wasBraking&&(this.brakeHoldSec>.2&&this.brakeEntrySpeedMs>6&&Math.random()<.53&&(this.brakeFloatTimer=.9,this.pitchVel+=.22),this.brakeHoldSec=0),this.wasBraking=n,s.vx<.25&&this.startNeutralTimer<=0&&n?this.wasStoppedForLaunch=!0:this.wasStoppedForLaunch&&!n&&this.startNeutralTimer<=0&&(this.wasStoppedForLaunch=!1,this.quirkCooldown<=0&&Math.random()<.31&&(this.kangarooTimer=.68,this.quirkCooldown=7));const p=e>0?1:e<0?-1:0;p!==0&&p===this.lastSteerDir&&s.vx>8?this.steerHoldTime=Math.min(1.2,this.steerHoldTime+r):p!==0?(this.steerHoldTime=0,this.lastSteerDir=p):(this.steerHoldTime=Math.max(0,this.steerHoldTime-r*2.5),this.steerHoldTime===0&&(this.lastSteerDir=0));const _=Zs(.24,.62,this.steerHoldTime),m=n&&p!==0&&s.vx>10?.85:0,g=Math.max(_,m),x=u+(f-u)*Math.max(g,s.tireSlip);let M=0,v=0,S=0,E=0;for(let K=0;K<bu;K++){const at=s.vx;let nt=0;if(this.startNeutralTimer>0)this.startNeutralTimer=Math.max(0,this.startNeutralTimer-o),s.vx=0,nt=0,s.gear=1,this.startNeutralTimer===0&&(this.pitchVel+=.08);else if(n){s.shiftTimer=0,this.clutchLurchTimer=0;const I=Gt.BRAKE_DECEL_MS2;s.vx=Math.max(0,s.vx-I*o),nt=s.vx>.01?-I:0,s.vx<.2&&(this.launchPhase=0);const b=s.vx*3.6;let G=1;for(let z=0;z<Gt.GEARS.length;z++){const Z=Gt.GEARS[z];Z&&b>Z.maxKmh*.85&&z<Gt.GEARS.length-1&&(G=z+2)}s.gear=G}else{const I=38e-5*s.vx*s.vx+(s.vx>.1?.14:0);if(s.shiftTimer>0)s.shiftTimer=Math.max(0,s.shiftTimer-o),nt=-(I+1.25),s.vx=Math.max(0,s.vx+nt*o),s.shiftTimer===0&&(this.clutchLurchTimer=.15,this.pitchVel+=.14);else{const b=Gt.GEARS[s.gear-1]??Gt.GEARS[Gt.GEARS.length-1];let G=b.accelMs2;if(s.gear===1&&s.vx<3.6){this.launchPhase+=o;const Z=1-Zs(1.2,3.6,s.vx),q=.78+.34*Math.sin(this.launchPhase*18);G*=1+(q-1)*Z}if(this.kangarooTimer>0&&s.gear===1){const Z=(.68-this.kangarooTimer)*18.5,q=Math.sin(Z);G*=.68+.58*q}if(this.clutchLurchTimer>0&&(this.clutchLurchTimer=Math.max(0,this.clutchLurchTimer-o),G*=1.18),nt=G-I,s.vx=Math.max(0,s.vx+nt*o),s.vx*3.6>=b.maxKmh&&s.gear<Gt.GEARS.length){s.gear++;const Z=(Math.random()-.35)*.1;s.shiftTimer=Gt.SHIFT_PAUSE_SEC+Z,this.quirkCooldown<=0&&s.gear<=4&&Math.random()<.23&&(this.shiftRevHangTimer=.21,this.shiftRevHangPeak=1050+Math.random()*380,this.quirkCooldown=7)}}}const H=(s.vx-at)/o;v=H;const it=Gn(24/(s.vx*s.vx+56)+.022,.037,.44),ct=Math.min(.46,it*(1+.58*g)),ot=Math.min(.52,Math.max(ct*2.2,.18));let dt=0,Ct=ct*7.8;if(e!==0){const I=e*s.yaw<0&&Math.abs(s.yaw)>.03;let b=1;if(e*s.yaw>0){const z=Math.abs(s.yaw);z>x*.7&&(b=Gn(1-(z-x*.7)/(x*.3),0,1))}const G=I?Math.min(ot,ct*1.45):ct;dt=e*G*b,e*s.steerAngle<0&&(Ct=G*13.5)}else{const I=Zs(.6,3.2,s.vx);if(I>.001){const b=Math.max(s.vx,7.5),z=(this.wheelbase+.0022*s.vx*s.vx)/b*(-2.4*s.yaw-Gt.BICYCLE.AUTO_STRAIGHT_KD*s.yawRate),Z=Math.min(ot,ct*.7);dt=Gn(z,-Z,Z)*I}Ct=Math.max(ct*8.5,.5)}const xt=Ct*o,It=dt-s.steerAngle;Math.abs(It)<=xt?s.steerAngle=dt:s.steerAngle+=Math.sign(It)*xt,s.steerAngle=Gn(s.steerAngle,-ot,ot);const mt=s.vx/this.wheelbase*Math.tan(s.steerAngle),wt=mt*this.lr,B=Zs(2,5.5,s.vx);let Pt=0;if(B>1e-4){const I=Math.max(s.vx,3.5),b=s.steerAngle-Math.atan2(s.vy+this.lf*s.yawRate,I),G=-Math.atan2(s.vy-this.lr*s.yawRate,I),z=Gn(H,-8.5,6),Z=this.mass*this.cgHeight/this.wheelbase*z,q=Gn(this.fzFrontStatic-Z,.28*this.weightN,.76*this.weightN),vt=Gn(this.fzRearStatic+Z,.24*this.weightN,.72*this.weightN),pt=n&&s.vx>2.5?.9:1,gt=n&&s.vx>2.5?.86:1,Tt=1-.15*g,lt=a*pt*q*Math.sin(d*Math.atan(c*b)),yt=l*gt*Tt*vt*Math.sin(d*Math.atan(h*G)),kt=Math.cos(s.steerAngle);Pt=(lt*kt+yt)/this.mass;const Lt=Pt-s.vx*s.yawRate,zt=(this.lf*lt*kt-this.lr*yt)/this.iz,qt=s.vy+Lt*o,ee=s.yawRate+zt*o,W=Math.abs(lt*Math.sin(s.steerAngle))/this.mass;!n&&s.vx>2&&(s.vx=Math.max(0,s.vx-W*o)),s.vy=wt+(qt-wt)*B,s.yawRate=mt+(ee-mt)*B;const bt=Math.max(Math.abs(b),Math.abs(G)),ht=Zs(.048,.135,bt)*B;ht>E&&(E=ht)}else s.vy=wt,s.yawRate=mt,Pt=s.vx*mt;S=Pt,s.yaw+=s.yawRate*o;const At=f+.1;s.yaw>At?(s.yaw=At,s.yawRate>0&&(s.yawRate*=.5)):s.yaw<-At&&(s.yaw=-At,s.yawRate<0&&(s.yawRate*=.5));const St=Math.cos(s.yaw),Y=Math.sin(s.yaw),j=s.vx*Y+s.vy*St,$=Math.max(0,s.vx*St-s.vy*Y);s.x+=j*o,M+=$*o,s.cosYaw=St,s.sinYaw=Y,s.worldVx=j,s.worldForwardSpeed=$}s.travelDelta=M,s.isShifting=s.shiftTimer>0,s.wheelSpin+=s.vx/Gt.BICYCLE.WHEEL_RADIUS_M*r;const y=1+.75*Zs(10,35,s.vx);s.visualSteerAngle=Gn(s.steerAngle*y,-.52,.52);const w=1-Math.exp(-r*14);s.ax+=(v-s.ax)*w,s.ay+=(S-s.ay)*w,s.tireSlip+=(E-s.tireSlip)*(1-Math.exp(-r*10));const A=Gn(s.ay*.0125,-.145,.145),T=7.6,F=T*T*(A-s.bodyRoll)-2*.56*T*this.rollVel;this.rollVel+=F*r,s.bodyRoll+=this.rollVel*r;const O=this.brakeFloatTimer>0,U=Gn(s.ax,-16,6.5),D=Gn(U*(O?.0066:.0054),-.092,.044),N=O?7.2:8,C=O?.38:.58;let k=N*N*(D-s.bodyPitch)-2*C*N*this.pitchVel,V=0;if(this.shiftRevHangTimer>0&&s.isShifting){const K=this.shiftRevHangTimer/.21;V+=this.shiftRevHangPeak*Math.sin(K*Math.PI)}if(this.nearStallTimer>0){const K=this.nearStallTimer/.43,at=.72+.28*Math.sin((.43-this.nearStallTimer)*78);V-=460*Math.sin(K*Math.PI)*at,k+=Math.sin((.43-this.nearStallTimer)*65)*1.4}if(this.kangarooTimer>0&&!n){const K=Math.sin((.68-this.kangarooTimer)*18.5);V-=Math.max(0,-K)*320,k+=K*2.4}return s.rpmDelta=V,this.pitchVel+=k*r,s.bodyPitch+=this.pitchVel*r,s}}function wu(i,t,e){return i<t?t:i>e?e:i}function Ex(i,t,e){return i+(t-i)*e}function Cu(i,t){return i+Math.random()*(t-i)}function Tx(){return Math.random()*2147483647|0}function Pu(i,t){return t==="S"||t==="N"?!0:t==="W"?i.W!==null:i.E!==null}function Iu(i){return i==="WIDE_2X2"?7.6:i==="WIDE_PARKING"?6.8:4.6}function Ax(i){const t=i.directive??"AUTO",e=i.district??0,n=i.isTutorialHazard?bx(i.armS):yx(i.armS,i.armN,i.lastConnectorKind,i.intensity,t)??Rx(i.armS,i.armN,i.lastConnectorKind,i.intensity);return wx(n,i.id,i.cursorDist,i.intensity,e,i.railwayTrainCoaches,i.railwayTrainSpeedMs)}function yx(i,t,e,n,s){if(s==="AUTO")return null;if(s==="RAILWAY_CLOSING")return e==="RAILWAY"?null:{connectorKind:"RAILWAY",arms:{S:i,N:i,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:"closing"};if(s==="AMBER_TRAP"){const r=i==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null,forceFlashingAmber:!0,forceSubordinateBackup:!0}}if(s==="CROSSWALK_SIGNAL"){const r=i==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:r},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null,forceFlashingAmber:!1,forceCrosswalk:!0}}if(s==="EQUAL_RIGHT_HAND"&&i==="NARROW_1X1"&&t==="NARROW_1X1")return{connectorKind:Math.random()<.6?"JUNCTION_PLUS":"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:Math.random()<.6?"NARROW_1X1":null,E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s==="BREATHER_PRIORITY"){if((i==="WIDE_2X2"&&t==="WIDE_PARKING"||i==="WIDE_PARKING"&&t==="WIDE_2X2")&&Math.random()<.45)return{connectorKind:"SEAMLESS_PARKING",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};const r=i==="NARROW_1X1"?"NARROW_1X1":"WIDE_PARKING",o=Math.random(),a=o<.45?"JUNCTION_PLUS":o<.72?"JUNCTION_T_LEFT":"JUNCTION_T_RIGHT";return{connectorKind:a,arms:{S:i,N:t,W:a==="JUNCTION_T_RIGHT"?null:r,E:a==="JUNCTION_T_LEFT"?null:r},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return null}function bx(i){if(Math.random()<.5)return{connectorKind:"RAILWAY",arms:{S:i,N:i,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:"closing"};const t=i==="WIDE_2X2"&&Math.random()<.35?"WIDE_PARKING":i;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}}function Rx(i,t,e,n){const s=Math.random();if(i==="WIDE_PARKING"&&t==="NARROW_1X1")return s<.34?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.62?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"NARROW_1X1",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.78?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"WIDE_2X2",E:null},control:"PRIORITY_PAIR",priorityPair:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}:s<.9?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","E"],preferredSubordinateSign:"yield",railwayInitialState:null};if(i==="NARROW_1X1"&&t!=="NARROW_1X1")return s<.72?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.65?"stop":"yield",railwayInitialState:null}:s<.86?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:"stop",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(i==="NARROW_1X1"&&t==="NARROW_1X1"){if(s<.28){const r=Math.random();return r<.55?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:r<.8?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.58){const r=Math.random()<.55?"WIDE_2X2":"WIDE_PARKING";return{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:r,E:r},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.55?"stop":"yield",railwayInitialState:null}}if(s<.88){const r=Math.random();return r<.4?{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return e!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:Rl(n)}:{connectorKind:"JUNCTION_PLUS",arms:{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},control:"EQUAL_RIGHT_HAND",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(i==="WIDE_2X2"&&t==="WIDE_PARKING"||i==="WIDE_PARKING"&&t==="WIDE_2X2"){if(s<.42&&e!=="SEAMLESS_PARKING")return{connectorKind:"SEAMLESS_PARKING",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s<.68){const r=Math.random()<.5?"WIDE_2X2":"WIDE_PARKING",o=Math.random()<.45?"NARROW_1X1":r;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r,E:o},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.88){const r=Math.random();return r<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_PARKING",E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}if(i==="WIDE_PARKING"&&t==="WIDE_PARKING"){if(s<.28)return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_PARKING",E:"WIDE_PARKING"},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null};if(s<.56){const r=Math.random();return r<.34?{connectorKind:"JUNCTION_T_LEFT",arms:{S:i,N:t,W:"NARROW_1X1",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.68?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:i,N:t,W:null,E:"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"NARROW_1X1",E:"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.74){const r=Math.random()<.5;return{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:r?"NARROW_1X1":"WIDE_2X2",E:r?"WIDE_2X2":"NARROW_1X1"},control:"PRIORITY_PAIR",priorityPair:r?["S","E"]:["S","W"],preferredSubordinateSign:"yield",railwayInitialState:null}}return s<.9||e==="RAILWAY"?{connectorKind:"JUNCTION_PLUS",arms:{S:i,N:t,W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.6?"stop":"yield",railwayInitialState:null}:{connectorKind:"RAILWAY",arms:{S:i,N:t,W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:Rl(n)}}if(s<.36){const r=Math.random()<.65?"WIDE_2X2":"WIDE_PARKING",o=Math.random()<.25?"NARROW_1X1":r;return{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:r,E:o},control:"SIGNALIZED",priorityPair:null,preferredSubordinateSign:"yield",railwayInitialState:null}}if(s<.68){const r=Math.random();return r<.35?{connectorKind:"JUNCTION_T_LEFT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING",E:null},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:r<.7?{connectorKind:"JUNCTION_T_RIGHT",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"NARROW_1X1",E:Math.random()<.5?"NARROW_1X1":"WIDE_PARKING"},control:"PRIORITY_PAIR",priorityPair:["S","N"],preferredSubordinateSign:"yield",railwayInitialState:null}}return s<.84&&e!=="RAILWAY"?{connectorKind:"RAILWAY",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:null,E:null},control:"NONE",priorityPair:null,preferredSubordinateSign:"stop",railwayInitialState:Rl(n)}:{connectorKind:"JUNCTION_PLUS",arms:{S:"WIDE_2X2",N:"WIDE_2X2",W:"WIDE_2X2",E:"WIDE_2X2"},control:"PRIORITY_PAIR",priorityPair:["W","E"],preferredSubordinateSign:Math.random()<.5?"stop":"yield",railwayInitialState:null}}function Rl(i){const t=Math.random(),e=Ex(.55,.78,i);return t>e?"open":Math.random()<.65?"closing":"closed"}function wx(i,t,e,n,s,r,o){const a=i.connectorKind;let l=i.arms;a==="JUNCTION_PLUS"?(l.W===null||l.E===null)&&(l={S:l.S,N:l.N,W:l.W??"NARROW_1X1",E:l.E??"NARROW_1X1"}):a==="JUNCTION_T_LEFT"?(l.W===null||l.E!==null)&&(l={S:l.S,N:l.N,W:l.W??"NARROW_1X1",E:null}):a==="JUNCTION_T_RIGHT"?(l.W!==null||l.E===null)&&(l={S:l.S,N:l.N,W:null,E:l.E??"NARROW_1X1"}):(l.W!==null||l.E!==null)&&(l={S:l.S,N:l.N,W:null,E:null});let c=i.control,h=i.priorityPair,d=a==="RAILWAY"?i.railwayInitialState??"closing":null;a==="RAILWAY"||a==="SEAMLESS_PARKING"?(c="NONE",h=null):c==="NONE"?(c="PRIORITY_PAIR",h=["S","N"]):c==="EQUAL_RIGHT_HAND"?l.S==="NARROW_1X1"&&l.N==="NARROW_1X1"&&(l.W===null||l.W==="NARROW_1X1")&&(l.E===null||l.E==="NARROW_1X1")?h=null:(c="PRIORITY_PAIR",h=["S","N"]):c==="SIGNALIZED"?h=null:(h===null||h[0]===h[1]||!Pu(l,h[0])||!Pu(l,h[1]))&&(h=["S","N"]);let u=null,f=!1,p=!1,_=!1;if(c==="SIGNALIZED"){const N=s===2?.42:.24;_=i.forceFlashingAmber!==void 0?i.forceFlashingAmber:Math.random()<N;const C=Math.max(Jt[l.S].roadClass,Jt[l.N].roadClass),k=Math.max(l.W!==null?Jt[l.W].roadClass:0,l.E!==null?Jt[l.E].roadClass:0);if(h=(i.forceSubordinateBackup?!1:C>k?!0:k>C?!1:Math.random()<.5)||l.W===null||l.E===null?["S","N"]:["W","E"],_){const K=h[0]==="S"||h[1]==="S";u=K?null:"yield",f=!K&&l.W!==null,p=!K&&l.E!==null}}else if(c==="NONE")u=null,f=!1,p=!1;else if(c==="EQUAL_RIGHT_HAND")u=null,f=!1,p=l.E!==null;else if(h!==null){const N=h[0],C=h[1];N==="S"||C==="S"?(u=null,f=!1,p=N==="E"||C==="E"):(u=i.preferredSubordinateSign,f=l.W!==null&&(N==="W"||C==="W"),p=l.E!==null&&(N==="E"||C==="E"))}let m,g=!1,x=!1,M,v;if(a==="RAILWAY")m=3.8,g=!1,x=!1,M=6,v=4;else if(a==="SEAMLESS_PARKING")m=3,g=!1,x=!1,M=3,v=3;else{const N=l.W!==null?Iu(l.W):0,C=l.E!==null?Iu(l.E):0;m=Math.max(N,C,4.6);const k=c==="SIGNALIZED"?.85:s===1?.62:.45;g=i.forceCrosswalk?!0:Math.random()<k,x=i.forceCrosswalk?!0:Math.random()<k,M=g?12.5:3,v=x?12.5:3}const S=M+m*2+v,E=-(M+m),y=e,w=y+S;let A=0;if(a!=="RAILWAY"&&a!=="SEAMLESS_PARKING"){const N=1+n*2.15+Cu(-.25,.35);A=wu(Math.round(N),1,3)}const T=n<.35?12:n<.72?10:8,R=c==="PRIORITY_PAIR"&&h!==null&&!(h[0]==="S"&&h[1]==="N"||h[0]==="N"&&h[1]==="S"||h[0]==="W"&&h[1]==="E"||h[0]==="E"&&h[1]==="W"),F=c==="PRIORITY_PAIR"&&h!==null&&(R||Math.random()<.28);let O=0,U=0,P=0;return a==="RAILWAY"&&(O=Math.random()<.45?3:0,d!==null&&d!=="open"&&(U=wu(Math.round(r??1+Math.floor(Math.random()*4)),1,7),P=o??Cu(25,31))),{kind:"connector",id:t,connectorKind:a,arms:l,control:c,priorityPair:h,playerSubordinateSign:u,yieldToWest:f,yieldToEast:p,crosswalkSouth:g,crosswalkNorth:x,showT6Plate:F,railwayInitialState:d,railwayTracks:1,railwayG1Count:O,railwayTrainCoaches:U,railwayTrainSpeedMs:P,isBrakeHazard:d!==null&&d!=="open"||u!==null||p||f,crossTrafficCount:A,signalCycleBeats:T,signalFlashingAmber:_,startDist:y,endDist:w,length:S,southApron:M,northApron:v,crossHalfZ:m,centerLocalZ:E,seed:Tx()}}function Mn(i,t,e){return i<t?t:i>e?e:i}function qs(i,t,e){return i+(t-i)*e}class Xf{difficulty={intensity:0,tier:1,wave:.45,district:0,loopLevel:0,phase:"CRUISE",activeSetPiece:"NONE",maxMovingCars:5,carSpawnRate:.85,formationChance:.14,oncomingCarBias:.46,maxKukuriniarze:3,kukSpawnRate:1,oncomingKukChance:.12,kukSpeedScale:1};musicState={district:0,phase:"CRUISE",tension:.2,loopLevel:0,transitionSeq:0,peakSeq:0};scenarioOrder={kind:"NONE",targetRouteDist:0};phase="CRUISE";phaseStartDist=0;phaseTargetDist=210;stress=.2;smoothTension=.2;activeSetPiece="NONE";lastSetPiece="NONE";setPieceConnectorIssued=!1;setPieceRoadIssued=!1;timeSinceLastHit=0;droughtCooldown=0;leftLaneSeconds=0;highSpeedSeconds=0;lastSpeedKmh=0;hardBrakeReliefDist=0;wasSlowAfterBrake=!1;streakCount=0;streakTimer=0;lastScore=0;lastTravelDist=0;districtOffset=0;lastConnectorWasHardHazard=!1;pendingRailwayBaitRouteDist=-1;reset(){this.phase="CRUISE",this.phaseStartDist=0,this.phaseTargetDist=210,this.stress=.18,this.smoothTension=.18,this.activeSetPiece="NONE",this.lastSetPiece="NONE",this.setPieceConnectorIssued=!1,this.setPieceRoadIssued=!1,this.timeSinceLastHit=0,this.droughtCooldown=0,this.leftLaneSeconds=0,this.highSpeedSeconds=0,this.lastSpeedKmh=0,this.hardBrakeReliefDist=0,this.wasSlowAfterBrake=!1,this.streakCount=0,this.streakTimer=0,this.lastScore=0,this.lastTravelDist=0,this.districtOffset=0,this.lastConnectorWasHardHazard=!1,this.pendingRailwayBaitRouteDist=-1,this.difficulty.district=0,this.difficulty.loopLevel=0,this.difficulty.phase="CRUISE",this.difficulty.activeSetPiece="NONE",this.musicState.district=0,this.musicState.phase="CRUISE",this.musicState.tension=.18,this.musicState.loopLevel=0,this.musicState.transitionSeq=0,this.musicState.peakSeq=0,this.recomputeDifficulty(0,0)}update(t,e,n,s,r,o){this.lastTravelDist=e,this.lastScore=n;const a=Math.floor(n/Dc),l=(a+this.districtOffset)%3,c=Math.floor(a/3);l!==this.musicState.district&&(this.musicState.district=l,this.musicState.transitionSeq++,this.phase==="PEAK"&&this.enterPhase("RELIEF",e)),this.musicState.loopLevel=c,this.difficulty.district=l,this.difficulty.loopLevel=c,this.timeSinceLastHit+=t,this.droughtCooldown>0&&(this.droughtCooldown=Math.max(0,this.droughtCooldown-t)),this.streakTimer>0&&(this.streakTimer=Math.max(0,this.streakTimer-t),this.streakTimer===0&&(this.streakCount=0)),o<-.35&&s>25?this.leftLaneSeconds=Math.min(12,this.leftLaneSeconds+t):this.leftLaneSeconds=Math.max(0,this.leftLaneSeconds-t*1.8),this.lastSpeedKmh=s,s>=103&&!r?this.highSpeedSeconds=Math.min(19,this.highSpeedSeconds+t):(s<83||r)&&(this.highSpeedSeconds=Math.max(0,this.highSpeedSeconds-t*1.9)),r&&s<38?(this.wasSlowAfterBrake=!0,this.highSpeedSeconds=0):this.wasSlowAfterBrake&&!r&&s>18&&(this.wasSlowAfterBrake=!1,this.hardBrakeReliefDist=Math.max(this.hardBrakeReliefDist,e+115),this.phase==="PEAK"&&this.enterPhase("RELIEF",e));const h=e-this.phaseStartDist,d=Mn((s-45)/95,0,1);this.phase==="CRUISE"?(this.stress=Mn(this.stress+t*(.035+d*.03),.12,.52),h>=this.phaseTargetDist&&e>120&&this.enterPhase("BUILDUP",e)):this.phase==="BUILDUP"?(this.stress=Mn(this.stress+t*(.065+d*.045),.38,.85),h>=this.phaseTargetDist&&this.enterPhase("PEAK",e)):this.phase==="PEAK"?(this.stress=Mn(this.stress+t*.05,.72,1),h>=this.phaseTargetDist&&this.enterPhase("RELIEF",e)):(this.stress=Mn(this.stress-t*.16,.15,.55),h>=this.phaseTargetDist&&this.enterPhase("CRUISE",e));const u=this.computeTargetTension(d);this.smoothTension+=(u-this.smoothTension)*(1-Math.exp(-t*2.6)),this.musicState.tension=Mn(this.smoothTension,0,1),this.musicState.phase=this.phase,this.recomputeDifficulty(e,n)}onPlayerHitKukuriniarz(t){this.timeSinceLastHit=0,this.streakCount=Math.min(10,this.streakCount+t),this.streakTimer=9,(this.phase==="CRUISE"||this.phase==="BUILDUP")&&(this.stress=Mn(this.stress+.05,0,.92))}onConnectorSpawned(t){const e=t.connectorKind==="RAILWAY"&&t.railwayInitialState!=="open"||t.playerSubordinateSign!==null||t.control==="SIGNALIZED"&&t.signalFlashingAmber&&(t.yieldToWest||t.yieldToEast);this.lastConnectorWasHardHazard=e,this.activeSetPiece==="BAIT_BEFORE_RAILWAY"&&t.connectorKind==="RAILWAY"&&t.railwayInitialState!=="open"&&(this.pendingRailwayBaitRouteDist=t.startDist-42)}cycleDistrict(){this.districtOffset=(this.districtOffset+1)%3;const e=(Math.floor(this.lastScore/Dc)+this.districtOffset)%3;return this.difficulty.district=e,this.musicState.district=e,this.musicState.transitionSeq++,e}getDifficulty(){return this.difficulty}getMusicState(){return this.musicState}pickNextProfile(t){if(this.phase==="PEAK"){if(this.activeSetPiece==="ROLLING_CHICANE"||this.activeSetPiece==="LANE_DANCE_PACK")return t==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";if(this.activeSetPiece==="NARROW_SQUEEZE")return t==="WIDE_2X2"?"WIDE_PARKING":"NARROW_1X1"}if(this.phase==="RELIEF"&&this.activeSetPiece==="HARVEST_PACK")return t==="NARROW_1X1"?"WIDE_PARKING":"WIDE_2X2";const e=Math.random(),n=this.difficulty.district;return n===0?t==="WIDE_2X2"?e<.66?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.62?"WIDE_2X2":e<.86?"WIDE_PARKING":"NARROW_1X1":e<.55?"WIDE_PARKING":"WIDE_2X2":n===1?t==="WIDE_2X2"?e<.28?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.46?"NARROW_1X1":e<.82?"WIDE_PARKING":"WIDE_2X2":e<.44?"NARROW_1X1":e<.84?"WIDE_PARKING":"WIDE_2X2":t==="WIDE_2X2"?e<.42?"WIDE_2X2":"WIDE_PARKING":t==="WIDE_PARKING"?e<.38?"NARROW_1X1":e<.72?"WIDE_2X2":"WIDE_PARKING":e<.36?"NARROW_1X1":e<.72?"WIDE_PARKING":"WIDE_2X2"}pickConnectorDirective(t){if(t<this.hardBrakeReliefDist||this.phase==="RELIEF"||this.lastConnectorWasHardHazard)return"BREATHER_PRIORITY";if(this.phase==="PEAK"&&!this.setPieceConnectorIssued){if(this.activeSetPiece==="BAIT_BEFORE_RAILWAY")return this.setPieceConnectorIssued=!0,"RAILWAY_CLOSING";if(this.activeSetPiece==="AMBER_TRAP")return this.setPieceConnectorIssued=!0,"AMBER_TRAP";if(this.activeSetPiece==="CROSSWALK_GAUNTLET")return this.setPieceConnectorIssued=!0,"CROSSWALK_SIGNAL"}if(this.highSpeedSeconds>=11&&Math.random()<.55)return"RAILWAY_CLOSING";const e=this.difficulty.district,n=Math.random();if(e===1&&n<.24)return"EQUAL_RIGHT_HAND";if(e===2){if(n<.22)return"RAILWAY_CLOSING";if(n<.42)return"AMBER_TRAP"}return"AUTO"}pickRailwayCoachCount(t,e){if(e||this.phase==="RELIEF"||t<this.hardBrakeReliefDist)return Math.random()<.55?1:2;if(this.highSpeedSeconds>=7||this.lastSpeedKmh>=118){const r=Math.random();return r<.35?5:r<.72?6:7}if(this.phase==="PEAK"||this.activeSetPiece==="BAIT_BEFORE_RAILWAY"||this.difficulty.district===2){const r=this.difficulty.intensity>.55?4:3,o=this.difficulty.intensity>.45?7:5;return r+Math.floor(Math.random()*(o-r+1))}const s=this.difficulty.intensity>.5?5:4;return 1+Math.floor(Math.random()*s)}pickRailwayTrainSpeedMs(t){return t>=5?23+Math.random()*3.5:t>=3?26+Math.random()*4:29+Math.random()*4.5}pickKukuriniarzVariant(){const t=Math.random(),e=this.difficulty.district,n=this.streakCount>=3;return e===1?t<(n?.36:.44)?"broccoli":t<.72?"drunk_duo":"courier":e===2?t<(n?.4:.48)?"broccoli":t<.78?"drunk_duo":"courier":t<(n?.46:.56)?"broccoli":t<.76?"drunk_duo":"courier"}consumeRoadScenario(t,e){if(this.scenarioOrder.kind="NONE",this.scenarioOrder.targetRouteDist=0,this.pendingRailwayBaitRouteDist>0){const n=t-this.pendingRailwayBaitRouteDist;if(n>=-170&&n<=-105)return this.scenarioOrder.kind="BAIT_BEFORE_RAILWAY",this.scenarioOrder.targetRouteDist=this.pendingRailwayBaitRouteDist,this.pendingRailwayBaitRouteDist=-1,this.scenarioOrder;n>-40&&(this.pendingRailwayBaitRouteDist=-1)}if(this.phase==="RELIEF"&&this.activeSetPiece==="HARVEST_PACK"&&!this.setPieceRoadIssued)return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="HARVEST_PACK",this.scenarioOrder;if(this.phase==="PEAK"&&!this.setPieceRoadIssued){if(this.activeSetPiece==="ROLLING_CHICANE")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="ROLLING_CHICANE",this.scenarioOrder;if(this.activeSetPiece==="NARROW_SQUEEZE")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="NARROW_SQUEEZE",this.scenarioOrder;if(this.activeSetPiece==="LANE_DANCE_PACK")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="LANE_DANCE_PACK",this.scenarioOrder;if(this.activeSetPiece==="LEFT_TURN_AMBUSH")return this.setPieceRoadIssued=!0,this.scenarioOrder.kind="LEFT_TURN_AMBUSH",this.scenarioOrder}return this.timeSinceLastHit>7.5&&this.droughtCooldown<=0&&e<2&&t>60?(this.droughtCooldown=5,this.scenarioOrder.kind="DROUGHT_RELIEF",this.scenarioOrder):this.scenarioOrder}enterPhase(t,e){this.phase=t,this.phaseStartDist=e,this.setPieceConnectorIssued=!1,this.setPieceRoadIssued=!1;const n=Math.max(.76,1-this.difficulty.loopLevel*.05);t==="CRUISE"?(this.activeSetPiece="NONE",this.phaseTargetDist=(175+Math.random()*80)*n):t==="BUILDUP"?(this.activeSetPiece="NONE",this.phaseTargetDist=(145+Math.random()*65)*n):t==="PEAK"?(this.activeSetPiece=this.pickPeakSetPiece(),this.lastSetPiece=this.activeSetPiece,this.phaseTargetDist=(150+Math.random()*55)*n,this.musicState.peakSeq++):(this.activeSetPiece=Math.random()<.78?"HARVEST_PACK":"NONE",this.phaseTargetDist=(135+Math.random()*45)*n),this.difficulty.phase=this.phase,this.difficulty.activeSetPiece=this.activeSetPiece}pickPeakSetPiece(){const t=this.difficulty.district;let e;t===0?e=["LANE_DANCE_PACK","ROLLING_CHICANE","LEFT_TURN_AMBUSH","CROSSWALK_GAUNTLET","BAIT_BEFORE_RAILWAY","AMBER_TRAP"]:t===1?e=["LEFT_TURN_AMBUSH","NARROW_SQUEEZE","CROSSWALK_GAUNTLET","AMBER_TRAP","LANE_DANCE_PACK","ROLLING_CHICANE"]:e=["BAIT_BEFORE_RAILWAY","LEFT_TURN_AMBUSH","AMBER_TRAP","NARROW_SQUEEZE","LANE_DANCE_PACK","CROSSWALK_GAUNTLET"];for(let n=0;n<4;n++){const s=e[Math.floor(Math.random()*e.length)]??"ROLLING_CHICANE";if(s!==this.lastSetPiece)return s}return e[0]??"ROLLING_CHICANE"}computeTargetTension(t){const e=this.phase==="CRUISE"?.28:this.phase==="BUILDUP"?.62:this.phase==="PEAK"?.94:.16,n=Math.min(.12,this.difficulty.loopLevel*.04);return Mn(e*.78+t*.22+n,.08,1)}recomputeDifficulty(t,e){const n=Mn(e/42*.7+t/3600*.3,0,1),s=Math.min(.28,this.difficulty.loopLevel*.06),r=this.phase==="RELIEF"?.18:this.phase==="CRUISE"?.48:this.phase==="BUILDUP"?.78:1,o=Mn((n+s)*(.68+.32*r),0,1),a=Math.min(7,Math.floor(n*5)+1+this.difficulty.loopLevel),l=this.phase==="RELIEF"?.62:1,c=this.phase==="PEAK"?1.16:1,h=Mn((this.leftLaneSeconds-2.5)*.055,0,.26),d=this.difficulty.district===2?.08:0,u=this.difficulty;u.intensity=o,u.tier=a,u.wave=r,u.phase=this.phase,u.activeSetPiece=this.activeSetPiece,u.maxMovingCars=Math.max(3,Math.round(qs(5,11,o)*l)),u.carSpawnRate=qs(.82,1.72,o)*l*c,u.formationChance=Mn(qs(.14,.72,o)*l,.05,.8),u.oncomingCarBias=Mn(.45+h+d,.35,.76),u.maxKukuriniarze=Math.round(qs(3,6,o)+(this.phase==="RELIEF"?1:0)),u.kukSpawnRate=(this.phase==="RELIEF"?1.45:this.phase==="PEAK"?1.05:1)+(this.timeSinceLastHit>6?.35:0),u.oncomingKukChance=Mn(qs(.12,.36,o)+(this.difficulty.district===2?.08:0),.08,.48),u.kukSpeedScale=qs(1,1.35,o),this.lastScore,this.lastTravelDist}}const Lu=-36,Qo=192,Du=260,Cx=38,Js=6,Kr=22,Nu=12,Px=14,Ix=.08;function Lx(i,t,e){return i<t?t:i>e?e:i}function wl(i,t,e){return i+(t-i)*e}function cs(i,t){return i+Math.random()*(t-i)}function Zr(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ou(){return Math.random()*2147483647|0}function Dx(i,t,e){for(let n=0;n<t.length;n++){const s=t[n];if(s!==void 0&&Math.abs(i-s)<e)return!1}return!0}function kn(i,t,e,n,s,r,o,a,l){const c=(o-r)*.5,h=(l-a)*.5;return c<=0||h<=0?!1:Vf(i,t,e,n,s,(r+o)*.5,(a+l)*.5,c,h)}class Nx{pieces=[];director;nextId=1;cursorDist=Qo;currentProfile="WIDE_2X2";nextIsConnector=!0;tutorialHazardSpawned=!1;lastRoadHadMidblockCrosswalk=!1;lastConnectorKind=null;spawnedBuf=[];removedIdsBuf=[];updateResult;constructor(t){this.director=t??new Xf,this.updateResult={spawned:this.spawnedBuf,removedIds:this.removedIdsBuf},this.reset()}reset(){this.pieces.length=0,this.spawnedBuf.length=0,this.removedIdsBuf.length=0,this.nextId=1,this.cursorDist=Qo,this.currentProfile="WIDE_2X2",this.nextIsConnector=!0,this.tutorialHazardSpawned=!1,this.lastRoadHadMidblockCrosswalk=!1,this.lastConnectorKind=null,this.director.reset();const t={kind:"road",id:this.nextId++,profile:"WIDE_2X2",centerLineStyle:"double_solid",startDist:Lu,endDist:Qo,length:Qo-Lu,midblockCrosswalkLocalZs:[],parkedCars:[],seed:Ou()};for(this.pieces.push(t);this.cursorDist<Du;){const e=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(e),this.nextIsConnector=!this.nextIsConnector}}update(t){this.spawnedBuf.length=0,this.removedIdsBuf.length=0;let e=0;for(;e<this.pieces.length;){const s=this.pieces[e];if(!s||t-s.endDist<=Cx)break;this.removedIdsBuf.push(s.id),e++}e>0&&this.pieces.splice(0,e);const n=t+Du;for(;this.cursorDist<n;){const s=this.nextIsConnector?this.spawnConnectorSegment():this.spawnRoadSegment();this.pieces.push(s),this.spawnedBuf.push(s),this.nextIsConnector=!this.nextIsConnector}return this.updateResult}getDifficulty(){return this.director.getDifficulty()}queryRoadAt(t,e,n){const s=e-t,r=this.findPieceAtRouteDist(s);if(!r){const f=Jt.WIDE_2X2;return n.pieceId=0,n.pieceKind="road",n.profile="WIDE_2X2",n.leftCurbX=-8.3,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}if(n.pieceId=r.id,n.pieceKind=r.kind,r.kind==="road"){const f=Jt[r.profile];return n.profile=r.profile,n.leftCurbX=-f.curbX,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}const o=s-r.startDist,a=r.southApron+r.crossHalfZ*2;if(o<r.southApron){const f=Jt[r.arms.S];return n.profile=r.arms.S,n.leftCurbX=-f.curbX,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}if(o>a){const f=Jt[r.arms.N];return n.profile=r.arms.N,n.leftCurbX=-f.curbX,n.rightCurbX=f.curbX,n.openLeft=!1,n.openRight=!1,n.oncomingLaneXs=f.oncomingLaneXs,n.forwardLaneXs=f.forwardLaneXs,n}const l=Jt[r.arms.S],c=Jt[r.arms.N],h=Math.max(l.curbX,c.curbX),d=o<r.southApron+r.crossHalfZ?r.arms.S:r.arms.N,u=Jt[d];return n.profile=d,n.leftCurbX=-h,n.rightCurbX=h,n.openLeft=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_LEFT",n.openRight=r.connectorKind==="JUNCTION_PLUS"||r.connectorKind==="JUNCTION_T_RIGHT",n.oncomingLaneXs=u.oncomingLaneXs,n.forwardLaneXs=u.forwardLaneXs,n}checkCurbCollision(t,e,n,s,r,o){if(Math.abs(e)>=Kr)return!0;for(let a=0;a<this.pieces.length;a++){const l=this.pieces[a];if(!l)continue;const c=t-l.startDist;if(c<-Js)break;const h=t-l.endDist;if(!(h>Js)){if(l.kind==="road"){const d=Jt[l.profile];if(kn(e,n,s,r,o,-d.sidewalkOuterX,-d.curbX,h,c)||kn(e,n,s,r,o,d.curbX,d.sidewalkOuterX,h,c))return!0;continue}if(this.checkConnectorCurbCollision(l,t,e,n,s,r,o))return!0}}return!1}checkConnectorCurbCollision(t,e,n,s,r,o,a){const l=Jt[t.arms.S],c=Jt[t.arms.N],h=Math.max(l.curbX,c.curbX),d=Math.max(l.sidewalkOuterX,c.sidewalkOuterX),u=e-t.startDist,f=e-(t.startDist+t.southApron),p=e-(t.startDist+t.southApron+t.crossHalfZ*2),_=e-t.endDist;if(f<=Js&&u>=-Js){const x=Math.max(l.sidewalkOuterX,h);if(kn(n,s,r,o,a,-x,-l.curbX,f,u)||kn(n,s,r,o,a,l.curbX,x,f,u))return!0}if(_<=Js&&p>=-Js){const x=Math.max(c.sidewalkOuterX,h);if(kn(n,s,r,o,a,-x,-c.curbX,_,p)||kn(n,s,r,o,a,c.curbX,x,_,p))return!0}const m=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_LEFT",g=t.connectorKind==="JUNCTION_PLUS"||t.connectorKind==="JUNCTION_T_RIGHT";if(m){if(t.arms.W!==null&&(kn(n,s,r,o,a,-Kr,-c.curbX,_,p)||kn(n,s,r,o,a,-Kr,-l.curbX,f,u)))return!0}else if(kn(n,s,r,o,a,-d,-h,p,f))return!0;if(g){if(t.arms.E!==null&&(kn(n,s,r,o,a,c.curbX,Kr,_,p)||kn(n,s,r,o,a,l.curbX,Kr,f,u)))return!0}else if(kn(n,s,r,o,a,h,d,p,f))return!0;return!1}findPieceAtRouteDist(t){const e=this.pieces.length;if(e===0)return null;let n=0,s=e-1;for(;n<=s;){const o=n+s>>>1,a=this.pieces[o];if(!a)break;if(t<a.startDist)s=o-1;else if(t>a.endDist)n=o+1;else return a}const r=this.pieces[0];return r&&t<r.startDist?r:this.pieces[e-1]??null}pickNextProfile(t){return this.director.pickNextProfile(t)}spawnRoadSegment(){const t=this.cursorDist,e=$t.SEGMENT_LENGTH,n=this.director.getDifficulty(),s=n.tier,r=n.intensity;let o;if(s<=1)o=Zr(9,13);else if(n.phase==="RELIEF")o=Zr(9,12);else{const _=Math.round(wl(11,8,r));o=Zr(6,Math.max(6,_))}const a=o*e,l=t+a;this.cursorDist=l;const c=[],h=n.district===1?.62:.48;if(a>=96&&!this.lastRoadHadMidblockCrosswalk&&Math.random()<h){const p=cs(.45,.58);c.push(-a*p),this.lastRoadHadMidblockCrosswalk=!0}else this.lastRoadHadMidblockCrosswalk=!1;const d=this.pickCenterLineStyle(this.currentProfile),u=d!=="double_solid",f=this.currentProfile==="WIDE_PARKING"?this.generateParkedCars(a,c,u):[];return{kind:"road",id:this.nextId++,profile:this.currentProfile,centerLineStyle:d,startDist:t,endDist:l,length:a,midblockCrosswalkLocalZs:c,parkedCars:f,seed:Ou()}}pickCenterLineStyle(t){if(t==="WIDE_2X2")return"double_solid";const e=Math.random();return t==="WIDE_PARKING"?e<.44?"double_solid":e<.82?"dashed":"none":e<.35?"double_solid":e<.8?"dashed":"none"}generateParkedCars(t,e,n){const s=[],r=Jt.WIDE_PARKING,o=r.leftParkingX,a=r.rightParkingX,l=r.curbX-.96,c=-(t-Nu),h=-Nu;if(c>=h)return s;const d=this.director.getDifficulty().intensity,u=wl(12.5,10,d),f=wl(22,16.5,d),p=[-1,1];for(let _=0;_<p.length;_++){const m=p[_];if(m===void 0)continue;const g=m===-1?o:a,x=m===-1?Math.PI:0;let M=h-cs(0,6.5);for(;M>=c;){const v=Math.random(),S=v<.32?1:v<.7+d*.1?2:3;for(let E=0;E<S&&M>=c;E++){if(Dx(M,e,Px)){const y=Zr(0,2),w=y===0?0:y===1?1:2,A=Math.random()<.18,T=A?cs(-.34,.22)*m:cs(-.24,.22),R=Lx(g+T,-l,l),F=A?.145:.082,O=n&&Math.random()<Ix?Math.PI:0;s.push({localZ:M,x:R,yaw:x+O+cs(-F,F),side:m,variant:w,colorSlot:Zr(0,5)})}E<S-1&&(M-=cs(5.4,9.2))}M-=cs(u,f)}}return s}spawnConnectorSegment(){const t=this.currentProfile,e=!this.tutorialHazardSpawned;e&&(this.tutorialHazardSpawned=!0);const n=this.director.getDifficulty(),s=e?"AUTO":this.director.pickConnectorDirective(this.cursorDist),r=e?t:this.pickNextProfile(t),o=this.director.pickRailwayCoachCount(this.cursorDist,e),a=this.director.pickRailwayTrainSpeedMs(o),l=Ax({armS:t,armN:r,isTutorialHazard:e,lastConnectorKind:this.lastConnectorKind,intensity:n.intensity,district:n.district,directive:s,railwayTrainCoaches:o,railwayTrainSpeedMs:a,cursorDist:this.cursorDist,id:this.nextId++});return this.director.onConnectorSpawned(l),this.currentProfile=l.arms.N,this.lastConnectorKind=l.connectorKind,this.cursorDist=l.endDist,l}}const Ox=.68,Fx=.26,Bx=1.58;function oe(i){const t=[];for(let e=0;e<i.length-1;e++){const n=i[e],s=i[e+1];n!==void 0&&s!==void 0&&t.push([n[0],n[1],s[0],s[1]])}return t}function Le(...i){const t=[];for(let e=0;e<i.length;e++){const n=i[e];if(n!==void 0)for(let s=0;s<n.length;s++){const r=n[s];r!==void 0&&t.push(r)}}return t}const Fu=Le(oe([[0,0],[.5,1],[1,0]]),[[.18,.36,.82,.36]]),Bu=oe([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.76,0],[1,.18]]),Uu=Le(oe([[1,1],[0,1],[0,0],[1,0]]),[[0,.52,.78,.52]]),ku=oe([[0,1],[0,0],[1,0]]),Hu=oe([[0,0],[0,1],[1,0],[1,1]]),ta=oe([[.24,1],[.76,1],[1,.78],[1,.22],[.76,0],[.24,0],[0,.22],[0,.78],[.24,1]]),Gu=oe([[1,.84],[.76,1],[.22,1],[0,.82],[0,.62],[.22,.52],[.78,.48],[1,.36],[1,.18],[.76,0],[.22,0],[0,.16]]),Cl=oe([[0,1],[1,1],[0,0],[1,0]]),qr=[[.42,1.12,.74,1.32]],Ux=[[.45,1.18,.55,1.24],[.55,1.18,.45,1.24]],Pl={A:{width:1,strokes:Fu},B:{width:1,strokes:Le(oe([[0,0],[0,1],[.74,1],[.96,.84],[.96,.66],[.74,.52],[0,.52]]),oe([[.74,.52],[1,.36],[1,.16],[.76,0],[0,0]]))},C:{width:1,strokes:Bu},D:{width:1,strokes:oe([[0,0],[0,1],[.68,1],[1,.74],[1,.26],[.68,0],[0,0]])},E:{width:1,strokes:Uu},F:{width:.92,strokes:Le(oe([[0,0],[0,1],[.92,1]]),[[0,.52,.72,.52]])},G:{width:1,strokes:oe([[1,.82],[.76,1],[.24,1],[0,.78],[0,.22],[.24,0],[.8,0],[1,.2],[1,.48],[.54,.48]])},H:{width:1,strokes:[[0,0,0,1],[1,0,1,1],[0,.52,1,.52]]},I:{width:.56,strokes:[[.04,1,.52,1],[.28,1,.28,0],[.04,0,.52,0]]},J:{width:.92,strokes:oe([[.92,1],[.92,.22],[.68,0],[.22,0],[0,.22]])},K:{width:1,strokes:[[0,0,0,1],[1,1,0,.46],[.28,.62,1,0]]},L:{width:.92,strokes:ku},M:{width:1.12,strokes:oe([[0,0],[0,1],[.56,.36],[1.12,1],[1.12,0]])},N:{width:1,strokes:Hu},O:{width:1,strokes:ta},P:{width:1,strokes:oe([[0,0],[0,1],[.76,1],[1,.82],[1,.62],[.76,.46],[0,.46]])},Q:{width:1,strokes:Le(ta,[[.62,.28,1.04,-.06]])},R:{width:1,strokes:Le(oe([[0,0],[0,1],[.76,1],[1,.82],[1,.64],[.76,.48],[0,.48]]),[[.58,.48,1,0]])},S:{width:1,strokes:Gu},T:{width:1,strokes:[[0,1,1,1],[.5,1,.5,0]]},U:{width:1,strokes:oe([[0,1],[0,.22],[.24,0],[.76,0],[1,.22],[1,1]])},V:{width:1,strokes:oe([[0,1],[.5,0],[1,1]])},W:{width:1.16,strokes:oe([[0,1],[.24,0],[.58,.62],[.92,0],[1.16,1]])},X:{width:1,strokes:[[0,1,1,0],[1,1,0,0]]},Y:{width:1,strokes:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]]},Z:{width:1,strokes:Cl},Ą:{width:1,strokes:Le(Fu,oe([[.94,0],[.82,-.18],[1.04,-.22]]))},Ć:{width:1,strokes:Le(Bu,qr)},Ę:{width:1,strokes:Le(Uu,oe([[.76,0],[.64,-.18],[.9,-.22]]))},Ł:{width:.94,strokes:Le(ku,[[-.1,.36,.56,.72]])},Ń:{width:1,strokes:Le(Hu,qr)},Ó:{width:1,strokes:Le(ta,qr)},Ś:{width:1,strokes:Le(Gu,qr)},Ź:{width:1,strokes:Le(Cl,qr)},Ż:{width:1,strokes:Le(Cl,Ux)},0:{width:1,strokes:Le(ta,[[.18,.18,.82,.82]])},1:{width:.72,strokes:Le(oe([[.12,.78],[.42,1],[.42,0]]),[[.08,0,.72,0]])},2:{width:1,strokes:oe([[.02,.78],[.24,1],[.76,1],[1,.78],[1,.58],[0,0],[1,0]])},3:{width:1,strokes:Le(oe([[.04,.86],[.26,1],[.78,1],[1,.8],[1,.64],[.74,.52],[.34,.52]]),oe([[.74,.52],[1,.36],[1,.18],[.76,0],[.24,0],[.02,.16]]))},4:{width:1,strokes:Le(oe([[.78,0],[.78,1],[0,.34],[1,.34]]))},5:{width:1,strokes:oe([[.98,1],[.04,1],[.04,.56],[.76,.56],[1,.38],[1,.18],[.76,0],[.22,0],[0,.16]])},6:{width:1,strokes:oe([[.92,.86],[.72,1],[.26,1],[0,.76],[0,.2],[.24,0],[.76,0],[1,.2],[1,.42],[.76,.56],[0,.56]])},7:{width:1,strokes:oe([[0,1],[1,1],[.32,0]])},8:{width:1,strokes:Le(oe([[.24,.52],[.04,.68],[.04,.84],[.26,1],[.74,1],[.96,.84],[.96,.68],[.76,.52],[.24,.52],[0,.36],[0,.18],[.24,0],[.76,0],[1,.18],[1,.36],[.76,.52]]))},9:{width:1,strokes:oe([[1,.46],[.24,.46],[0,.62],[0,.82],[.24,1],[.76,1],[1,.8],[1,.22],[.76,0],[.24,0],[.06,.14]])}," ":{width:.62,strokes:[]},".":{width:.28,strokes:[[.1,0,.2,.08],[.1,.08,.2,0]]},",":{width:.32,strokes:[[.2,.1,.06,-.14]]},"!":{width:.34,strokes:[[.17,1,.17,.28],[.17,.1,.17,0]]},"?":{width:.92,strokes:Le(oe([[.08,.78],[.28,1],[.74,1],[.92,.82],[.92,.64],[.46,.42],[.46,.28]]),[[.46,.1,.46,0]])},"*":{width:.72,strokes:[[.36,.54,.36,.98],[.14,.64,.58,.88],[.58,.64,.14,.88]]},":":{width:.3,strokes:[[.15,.72,.15,.64],[.15,.24,.15,.16]]},"/":{width:.72,strokes:[[.06,0,.66,1]]},"-":{width:.72,strokes:[[.08,.5,.64,.5]]},"+":{width:.76,strokes:[[.06,.5,.7,.5],[.38,.18,.38,.82]]},"[":{width:.48,strokes:oe([[.42,1.04],[.1,1.04],[.1,-.04],[.42,-.04]])},"]":{width:.48,strokes:oe([[.06,1.04],[.38,1.04],[.38,-.04],[.06,-.04]])},"(":{width:.48,strokes:oe([[.42,1.04],[.16,.72],[.16,.28],[.42,-.04]])},")":{width:.48,strokes:oe([[.06,1.04],[.32,.72],[.32,.28],[.06,-.04]])},"%":{width:1,strokes:Le([[.06,0,.94,1]],oe([[.06,.94],[.3,.94],[.3,.7],[.06,.7],[.06,.94]]),oe([[.7,.3],[.94,.3],[.94,.06],[.7,.06],[.7,.3]]))},"'":{width:.26,strokes:[[.13,1,.13,.74]]},'"':{width:.5,strokes:[[.12,1,.12,.76],[.38,1,.38,.76]]}},kx=`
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
`,Hx=`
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
`,Gx={ą:"Ą",ć:"Ć",ę:"Ę",ł:"Ł",ń:"Ń",ó:"Ó",ś:"Ś",ź:"Ź",ż:"Ż"};function Wu(i){const t=i.charCodeAt(0);return t>=97&&t<=122?String.fromCharCode(t-32):Gx[i]??i}const Wx=[[-.08,.56],[.08,.56],[.08,.28],[.22,.12],[.22,-.52],[-.22,-.52],[-.22,.12],[-.08,.28],[-.08,.56]],zx=[[-.68,.26],[-.32,.26],[.06,.64],[.06,-.64],[-.32,-.26],[-.68,-.26],[-.68,.26]],cr=-.26,zu=[[0,.78,.09],[-.48,.66,.08],[.48,.66,.08],[-1.02,.5,.07],[1.02,.5,.07],[-1.58,.3,.05],[1.58,.3,.05]].map(([i,t,e])=>{const n=Math.sin(i),s=Math.cos(i),r=s,o=-n,a=n*t,l=cr+s*t,c=n*(t*.48),h=cr+s*(t*.48);return[[0,cr],[c-r*e,h-o*e],[a,l],[c+r*e,h+o*e],[0,cr]]});class Ka{mesh;maxStrokes;instGeo;material;aStart;aEnd;aColor;startAttr;endAttr;colorAttr;tmpColor=new Zt;scratchLineWidths=new Float32Array(32);scratchMetrics={width:0,height:0};count=0;kickToYellow=0;constructor(t,e){this.maxStrokes=Math.max(16,t);const n=new Pr(1,1);this.instGeo=new yo,this.instGeo.index=n.index,this.instGeo.attributes.position=n.attributes.position,n.dispose(),this.aStart=new Float32Array(this.maxStrokes*3),this.aEnd=new Float32Array(this.maxStrokes*3),this.aColor=new Float32Array(this.maxStrokes*4),this.startAttr=new We(this.aStart,3),this.endAttr=new We(this.aEnd,3),this.colorAttr=new We(this.aColor,4),this.startAttr.setUsage($i),this.endAttr.setUsage($i),this.colorAttr.setUsage($i),this.instGeo.setAttribute("aStart",this.startAttr),this.instGeo.setAttribute("aEnd",this.endAttr),this.instGeo.setAttribute("aColor",this.colorAttr),this.instGeo.instanceCount=0;const s=e?.blendMax??!1,r=s?zc:e?.blending??wa,o={};!s&&r===vs&&(o.STROKE_NORMAL_BLEND=1),this.material=new Be({glslVersion:ts,defines:o,uniforms:{uTime:{value:0},uLineWidth:{value:e?.lineWidth??.16},uGlow:{value:e?.glow??.9},uFogDensity:{value:e?.fogDensity??0},uKickPulse:{value:0}},vertexShader:kx,fragmentShader:Hx,transparent:!0,depthWrite:!1,depthTest:e?.depthTest??!1,blending:r,side:e?.frontOnly?ti:Pn}),s&&(this.material.blendEquation=So,this.material.blendSrc=wi,this.material.blendDst=wi,this.material.blendEquationAlpha=So,this.material.blendSrcAlpha=wi,this.material.blendDstAlpha=wi),this.mesh=new _t(this.instGeo,this.material),this.mesh.frustumCulled=!1}begin(){this.count=0,this.kickToYellow=0}setKickToYellow(t){this.kickToYellow=Math.max(0,Math.min(1,t))}addSegment(t,e,n,s,r,o,a){this.count>=this.maxStrokes||(this.tmpColor.setHex(a),this.addSegmentRgb(t,e,n,s,r,o,this.tmpColor.r,this.tmpColor.g,this.tmpColor.b))}addSegmentRgb(t,e,n,s,r,o,a,l,c){if(this.count>=this.maxStrokes)return;const h=this.count*3,d=this.count*4;this.aStart[h]=t,this.aStart[h+1]=e,this.aStart[h+2]=n,this.aEnd[h]=s,this.aEnd[h+1]=r,this.aEnd[h+2]=o,this.aColor[d]=a,this.aColor[d+1]=l,this.aColor[d+2]=c,this.aColor[d+3]=this.kickToYellow,this.count++}addBox(t,e,n,s,r,o=0){const a=n*.5,l=s*.5,c=t-a,h=t+a,d=e-l,u=e+l;this.tmpColor.setHex(r);const f=this.tmpColor.r,p=this.tmpColor.g,_=this.tmpColor.b;this.addSegmentRgb(c,u,o,h,u,o,f,p,_),this.addSegmentRgb(h,u,o,h,d,o,f,p,_),this.addSegmentRgb(h,d,o,c,d,o,f,p,_),this.addSegmentRgb(c,d,o,c,u,o,f,p,_)}addText(t,e){const n=e.scale,s=n*Ox,r=n*Fx,o=n*(e.lineSpacing??Bx),a=e.align??"left",l=e.z??0;let c=0,h=0,d=0,u=0;const f=t.length,p=Pl[" "];for(let w=0;w<=f;w++)if(w===f||t.charCodeAt(w)===10)h<this.scratchLineWidths.length&&(this.scratchLineWidths[h]=d),d>c&&(c=d),h++,d=0,u=0;else{const T=Pl[Wu(t[w])]??p;u>0&&(d+=r),d+=T.width*s,u++}const _=(h-1)*o+n,m=e.y+_*.5-n;this.tmpColor.setHex(e.color);const g=this.tmpColor.r,x=this.tmpColor.g,M=this.tmpColor.b;let v=0,S=this.scratchLineWidths[0]??0,E=a==="center"?e.x-S*.5:a==="right"?e.x-S:e.x,y=m;for(let w=0;w<f;w++){if(t.charCodeAt(w)===10){v++,S=v<this.scratchLineWidths.length?this.scratchLineWidths[v]??0:0,E=a==="center"?e.x-S*.5:a==="right"?e.x-S:e.x,y=m-v*o;continue}const A=Pl[Wu(t[w])]??p,T=A.strokes;for(let R=0;R<T.length;R++){const F=T[R];F&&this.addSegmentRgb(E+F[0]*s,y+F[1]*n,l,E+F[2]*s,y+F[3]*n,l,g,x,M)}E+=A.width*s+r}return this.scratchMetrics.width=c,this.scratchMetrics.height=_,this.scratchMetrics}addIcon(t){const{icon:e,x:n,y:s,scale:r,color:o}=t,a=t.z??0,l=t.secondaryColor??o;if(e==="prohibition_bottle"){this.drawCircle(n,s,a,r*.92,14,l),this.drawPolyline(Wx,n,s,a,r,o),this.addSegment(n-.16*r,s-.06*r,a,n+.16*r,s-.06*r,a,o),this.addSegment(n-.16*r,s-.28*r,a,n+.16*r,s-.28*r,a,o),this.drawProhibitionSlash(n,s,a,r,l);return}if(e==="prohibition_leaf"){this.drawCircle(n,s,a,r*.92,14,l),this.addSegment(n,s+(cr-.24)*r,a,n,s+cr*r,a,o);for(let c=0;c<zu.length;c++){const h=zu[c];h&&this.drawPolyline(h,n,s,a,r,o)}this.drawProhibitionSlash(n,s,a,r,l);return}if(e==="brake_pedal"){const h=Math.PI*2/14*2;this.drawCircle(n,s,a,r*.62,14,o),this.drawArc(n,s,a,r*.88,-h,h,4,l),this.drawArc(n,s,a,r*.88,Math.PI-h,Math.PI+h,4,l),this.addSegment(n,s+.32*r,a,n,s-.06*r,a,o),this.addSegment(n,s-.22*r,a,n,s-.3*r,a,o);return}if(e==="arrow_down"){this.addSegment(n,s+.7*r,a,n,s-.65*r,a,o),this.addSegment(n,s-.65*r,a,n-.42*r,s-.22*r,a,o),this.addSegment(n,s-.65*r,a,n+.42*r,s-.22*r,a,o);return}if(e==="arrow_left"){this.addSegment(n+.7*r,s,a,n-.65*r,s,a,o),this.addSegment(n-.65*r,s,a,n-.22*r,s+.42*r,a,o),this.addSegment(n-.65*r,s,a,n-.22*r,s-.42*r,a,o);return}if(e==="arrow_right"){this.addSegment(n-.7*r,s,a,n+.65*r,s,a,o),this.addSegment(n+.65*r,s,a,n+.22*r,s+.42*r,a,o),this.addSegment(n+.65*r,s,a,n+.22*r,s-.42*r,a,o);return}if(e==="arrow_down_right"){this.addSegment(n-.7*r,s+.7*r,a,n+.65*r,s-.65*r,a,o),this.addSegment(n+.65*r,s-.65*r,a,n+.1*r,s-.65*r,a,o),this.addSegment(n+.65*r,s-.65*r,a,n+.65*r,s-.1*r,a,o);return}if(e==="sound_on"||e==="sound_off"){this.drawPolyline(zx,n,s,a,r,o),e==="sound_on"?(this.drawArc(n+.08*r,s,a,.36*r,-.68,.68,5,o),this.drawArc(n+.08*r,s,a,.66*r,-.68,.68,6,o)):(this.addSegment(n+.26*r,s+.26*r,a,n+.74*r,s-.26*r,a,o),this.addSegment(n+.26*r,s-.26*r,a,n+.74*r,s+.26*r,a,o));return}if(e==="fullscreen_enter"||e==="fullscreen_exit"){const c=.78*r,h=.26*r;e==="fullscreen_enter"?(this.addSegment(n-c,s+h,a,n-c,s+c,a,o),this.addSegment(n-c,s+c,a,n-h,s+c,a,o),this.addSegment(n+h,s+c,a,n+c,s+c,a,o),this.addSegment(n+c,s+c,a,n+c,s+h,a,o),this.addSegment(n+c,s-h,a,n+c,s-c,a,o),this.addSegment(n+c,s-c,a,n+h,s-c,a,o),this.addSegment(n-h,s-c,a,n-c,s-c,a,o),this.addSegment(n-c,s-c,a,n-c,s-h,a,o)):(this.addSegment(n-c,s+h,a,n-h,s+h,a,o),this.addSegment(n-h,s+h,a,n-h,s+c,a,o),this.addSegment(n+h,s+c,a,n+h,s+h,a,o),this.addSegment(n+h,s+h,a,n+c,s+h,a,o),this.addSegment(n+c,s-h,a,n+h,s-h,a,o),this.addSegment(n+h,s-h,a,n+h,s-c,a,o),this.addSegment(n-h,s-c,a,n-h,s-h,a,o),this.addSegment(n-h,s-h,a,n-c,s-h,a,o))}}commit(){if(this.instGeo.instanceCount=this.count,this.count>0){const t=this.count*3;this.startAttr.clearUpdateRanges(),this.startAttr.addUpdateRange(0,t),this.startAttr.needsUpdate=!0,this.endAttr.clearUpdateRanges(),this.endAttr.addUpdateRange(0,t),this.endAttr.needsUpdate=!0,this.colorAttr.clearUpdateRanges(),this.colorAttr.addUpdateRange(0,this.count*4),this.colorAttr.needsUpdate=!0}}setLineWidth(t){const e=this.material.uniforms.uLineWidth;e&&(e.value=t)}updateUniforms(t,e){const n=this.material.uniforms.uTime,s=this.material.uniforms.uKickPulse;n&&(n.value=t),s&&(s.value=e)}dispose(){this.instGeo.dispose(),this.material.dispose()}drawPolyline(t,e,n,s,r,o){this.tmpColor.setHex(o);const a=this.tmpColor.r,l=this.tmpColor.g,c=this.tmpColor.b;for(let h=0;h<t.length-1;h++){const d=t[h],u=t[h+1];!d||!u||this.addSegmentRgb(e+d[0]*r,n+d[1]*r,s,e+u[0]*r,n+u[1]*r,s,a,l,c)}}drawCircle(t,e,n,s,r,o){this.tmpColor.setHex(o);const a=this.tmpColor.r,l=this.tmpColor.g,c=this.tmpColor.b;for(let h=0;h<r;h++){const d=h/r*Math.PI*2,u=(h+1)/r*Math.PI*2;this.addSegmentRgb(t+Math.cos(d)*s,e+Math.sin(d)*s,n,t+Math.cos(u)*s,e+Math.sin(u)*s,n,a,l,c)}}drawArc(t,e,n,s,r,o,a,l){this.tmpColor.setHex(l);const c=this.tmpColor.r,h=this.tmpColor.g,d=this.tmpColor.b;for(let u=0;u<a;u++){const f=r+(o-r)*u/a,p=r+(o-r)*(u+1)/a;this.addSegmentRgb(t+Math.cos(f)*s,e+Math.sin(f)*s,n,t+Math.cos(p)*s,e+Math.sin(p)*s,n,c,h,d)}}drawProhibitionSlash(t,e,n,s,r){const o=11*Math.PI/14,a=s*.92*Math.cos(Math.PI/14),l=Math.cos(o)*a,c=Math.sin(o)*a;this.addSegment(t+l,e+c,n,t-l,e-c,n,r)}}function Vx(i,t,e,n){const s=le(t);s.hull?.dispose();const r=_n(0,e,n?.doubleSide??!1);i.add(new _t(s.fill,r));const o=Ce(16777215,e,{kickWeight:n?.kickWeight??.6,perInstanceColor:!0}),a=new _t(s.edges,o);a.renderOrder=2,a.frustumCulled=!1,i.add(a)}function Xx(i,t,e,n,s=192){const r=new Ka(s,{lineWidth:n,glow:.45,depthTest:!0,fogDensity:jn.FOG_DENSITY_BASE,blendMax:!0});return r.begin(),r.addText(i,{x:0,y:0,z:0,scale:e,color:t,align:"center"}),r.commit(),r.mesh}function Yf(){const i=new ut;i.addBox(0,.42,0,1,.84,1),i.addBox(0,.86,0,1.05,.05,1.05);const t=[-.5,.88,.5],e=[.5,.88,.5],n=[.5,.88,-.5],s=[-.5,.88,-.5],r=[-.26,1,.48],o=[.26,1,.48],a=[.26,1,-.48],l=[-.26,1,-.48];i.addPoly([t,e,o,r]),i.addPoly([n,s,l,a]),i.addPoly([e,n,a,o]),i.addPoly([s,t,r,l]),i.addPoly([r,o,a,l]);for(const p of[-1,1]){const _=p*.51;for(let m=0;m<3;m++){const g=.22+m*.24;for(const x of[-.28,0,.28])i.addBox(_,g,x,.02,.13,.14)}}const c=new ut;c.addBox(0,.5,0,1,1,1),c.addBox(0,1.045,-.15,.38,.09,.2),c.addBox(0,1.045,.22,.38,.09,.2);for(const p of[-1,1]){const _=p*.53;for(let m=0;m<4;m++){const g=.2+m*.21;for(const x of[-.34,-.11,.11,.34])c.addBox(_,g,x,.07,.08,.15)}}const h=new ut;h.addBox(0,.45,0,1,.9,1),h.addBox(0,.94,0,1.08,.08,1.08);const d=i.build(),u=c.build(),f=h.build();return{kamienica:d,prlBlock:u,cornerShopShell:f,dispose(){d.dispose(),u.dispose(),f.dispose()}}}function Vu(i,t,e){const n=new he,s=i==="zabka",r=s?tt.ZABKA_GREEN:tt.POCZTA_RED,o=s?tt.ZABKA_YELLOW:tt.POCZTA_YELLOW,a=s?"ŻABKA":"POCZTA POLSKA",l=new ut;l.addBox(0,1.9,0,6.2,3.8,.4);const c=new ut;c.addBox(0,3.35,.33,6.3,.95,.24),c.addBox(-1.45,1.45,.24,2.2,1.95,.06),c.addBox(1.55,1.2,.24,1.35,2.3,.06),Vx(n,[{builder:l,colorHex:r,thicknessScale:1.1},{builder:c,colorHex:o,thicknessScale:1.2}],e,{kickWeight:.65});const d=Xx(a,r,s?.62:.42,.055,256);return d.position.set(0,3.35,.49),n.add(d),n.rotation.y=t===-1?Math.PI*.42:-Math.PI*.42,n}function Eo(i,t,e,n){const s=new pe;return s.makeRotationY(n),s.setPosition(i,t,e),s}function mr(i,t){return t==="S"?i.S:t==="N"?i.N:t==="W"?i.W:i.E}function De(i,t,e,n,s,r,o){const a=s*.5,l=r*.5,c=[[t-a,e-l,n],[t+a,e-l,n],[t+a,e+l,n],[t-a,e+l,n]];i.addPoly(c,o)}function ea(i,t,e,n,s){const r=[[t,e-s,n],[t+s,e,n],[t,e+s,n],[t-s,e,n]];i.addPoly(r)}function pi(i,t,e,n,s,r,o){const a=[];for(let l=0;l<r;l++){const c=o+l/r*Math.PI*2;a.push([t+Math.cos(c)*s,e+Math.sin(c)*s,n])}i.addPoly(a)}function Pi(i,t,e,n,s,r,o,a,l=1){const c=a?[[0,-o],[s,r],[-s,r]]:[[-s,-o],[s,-o],[0,r]],h=c[0],d=c[1],u=c[2],f=(h[0]+d[0]+u[0])/3,p=(h[1]+d[1]+u[1])/3,_=[[t+f+(h[0]-f)*l,e+p+(h[1]-p)*l,n],[t+f+(d[0]-f)*l,e+p+(d[1]-p)*l,n],[t+f+(u[0]-f)*l,e+p+(u[1]-p)*l,n]];i.addPoly(_)}function Yx(i,t,e,n,s,r,o,a){const l=Math.cos(o),c=Math.sin(o),h=r/c,d=r/l,u=[t+h,e,n],f=[t,e+d,n],p=[t-h,e,n],_=[t,e-d,n];i.addPoly([_,u,f,p],[!1,!1,!1,!1]);const g=[[u,f,l,c],[f,p,-l,c],[p,_,-l,-c],[_,u,l,-c]];for(let x=0;x<g.length;x++){const M=g[x];if(!M)continue;const[v,S,E,y]=M,w=-y,A=E,T=(R,F)=>[t+E*(s*R)+w*(F*r),e+y*(s*R)+A*(F*r),n];{const R=T(1,-1),F=T(1,1);i.addPoly([v,R,F,S],[!0,!0,!0,!1])}}}function Kx(i){const t=_n(0,i,!1,!1);return t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!1,t}const Xu=new WeakMap;function Ai(i){return i.userData.shared=!0,i}function Rs(i){const t=Xu.get(i);if(t!==void 0)return t;const e=_n(0,i,!0);e.polygonOffset=!1;const n={opaqueFill:Ai(_n(0,i,!1)),doublePlateFill:Ai(e),orderedFill:Ai(Kx(i)),poleEdges:Ai(Ce(tt.METAL_POLE,i,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1})),trackEdges:Ai(Ce(tt.WHITE,i,{perInstanceColor:!0,kickWeight:.25,thicknessScale:1})),armEdges:Ai(Ce(tt.WHITE,i,{perInstanceColor:!0,kickWeight:.45,thicknessScale:1})),signFrontEdges:Ai(Ce(tt.WHITE,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.55,thicknessScale:1})),signBackEdges:Ai(Ce(tt.METAL_POLE,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.25,thicknessScale:1.05})),g1RedEdges:Ai(Ce(tt.SIGNAL_RED,i,{perInstanceColor:!0,perInstanceFaceNormal:!0,kickWeight:.85,thicknessScale:1.35}))};return Xu.set(i,n),n}function Zn(i,t,e,n){const s=_n(e,n,!1,!0);s.polygonOffset=!1;const r=Ce(t,n,{perInstanceFaceNormal:!0,kickWeight:0,thicknessScale:1.25});return{fillMat:s,edgeMat:r,brightHex:i,dimHex:t,glowHex:e,fillMeshes:[]}}function gr(i,t){const e=i.fillMat.uniforms.u_useFill;e&&(e.value=t?1:0);const n=i.fillMat.uniforms.u_fillColor;n&&n.value instanceof Zt&&n.value.setHex(i.glowHex);const s=i.edgeMat.uniforms.u_color;s&&s.value instanceof Zt&&s.value.setHex(t?i.brightHex:i.dimHex);const r=i.edgeMat.uniforms.u_kickWeight;r&&(r.value=t?.85:0);for(let o=0;o<i.fillMeshes.length;o++){const a=i.fillMeshes[o];a&&(a.visible=t)}}const Zx=["S","N","W","E"],Jr=["S","W","N","E"];function Kf(){return{baseFill:new ut,backOutline:new ut,layer0:[],layer1:[],layer2:[],stopSignY:null}}function qx(i){const t=Jr.indexOf(i),e=t>=0?t:0;return{down:Jr[e%4],left:Jr[(e+1)%4],up:Jr[(e+2)%4],right:Jr[(e+3)%4]}}function _r(i,t){ea(i.baseFill,0,t,.095,.44),ea(i.backOutline,0,t,.078,.44);const s=new ut;ea(s,0,t,.105,.44),i.layer0.push({builder:s,colorHex:tt.WHITE,thicknessScale:1.25});const r=new ut;ea(r,0,t,.116,.3),i.layer1.push({builder:r,colorHex:tt.SIGNAL_AMBER,thicknessScale:1.3})}function Fc(i,t){_r(i,t);const e=.285,n=.055,s=Math.SQRT1_2,r=[[(-e+n)*s,t+(-e-n)*s,.128],[(e+n)*s,t+(e-n)*s,.128],[(e-n)*s,t+(e+n)*s,.128],[(-e-n)*s,t+(-e+n)*s,.128]],o=new ut;o.addPoly(r),i.layer2.push({builder:o,colorHex:tt.SIGNAL_RED,thicknessScale:1.35})}function ao(i,t){const s=Math.PI/8;pi(i.baseFill,0,t,.095,.44,8,s),pi(i.backOutline,0,t,.078,.44,8,s);const r=new ut;pi(r,0,t,.105,.44,8,s),i.layer0.push({builder:r,colorHex:tt.SIGNAL_RED,thicknessScale:1.35});const o=new ut;pi(o,0,t,.114,.395,8,s),i.layer0.push({builder:o,colorHex:tt.WHITE,thicknessScale:.9}),i.stopSignY=t}function or(i,t){Pi(i.baseFill,0,t,.095,.44,.342,.42,!0,1),Pi(i.backOutline,0,t,.078,.44,.342,.42,!0,1);const r=new ut;Pi(r,0,t,.105,.44,.342,.42,!0,1),i.layer0.push({builder:r,colorHex:tt.SIGNAL_RED,thicknessScale:1.35});const o=new ut;Pi(o,0,t,.116,.44,.342,.42,!0,.68),i.layer1.push({builder:o,colorHex:tt.SIGNAL_AMBER,thicknessScale:1.2})}function Zf(i,t){Pi(i.baseFill,0,t,.095,.44,.42,.342,!1,1),Pi(i.backOutline,0,t,.078,.44,.42,.342,!1,1);const r=new ut;Pi(r,0,t,.105,.44,.42,.342,!1,1),i.layer0.push({builder:r,colorHex:tt.SIGNAL_RED,thicknessScale:1.35});const o=new ut;Pi(o,0,t,.116,.44,.42,.342,!1,.7),i.layer1.push({builder:o,colorHex:tt.SIGNAL_AMBER,thicknessScale:1.15});const a=new ut;Yx(a,0,t-.088,.128,.155,.032,Math.PI*.25),i.layer2.push({builder:a,colorHex:tt.WHITE,thicknessScale:1.35})}function ya(i,t,e,n,s){De(i.baseFill,0,t,.095,.62,.62),De(i.backOutline,0,t,.078,.62,.62);const o=new ut;De(o,0,t,.105,.62,.62),i.layer0.push({builder:o,colorHex:tt.SIGNAL_AMBER,thicknessScale:1.2});const a=qx(e),[l,c]=s,h=w=>{const A=a[w];return A===l||A===c},d=w=>mr(n,a[w])!==null,u=new ut,f=.026,p=.22;let _=!1;d("down")&&!h("down")&&(De(u,0,t-p*.5,.115,f*2,p),_=!0),d("up")&&!h("up")&&(De(u,0,t+p*.5,.115,f*2,p),_=!0),d("left")&&!h("left")&&(De(u,-p*.5,t,.115,p,f*2),_=!0),d("right")&&!h("right")&&(De(u,p*.5,t,.115,p,f*2),_=!0),_&&i.layer1.push({builder:u,colorHex:tt.METAL_POLE,thicknessScale:.95});const m=h("down"),g=h("up"),x=h("left"),M=h("right"),v=new ut,S=.064,E=.235,y=.128;if(De(v,0,t,y,S*2,S*2,[!m,!M,!g,!x]),m){const w=E-S;De(v,0,t-S-w*.5,y,S*2,w,[!0,!0,!1,!0])}if(g){const w=E-S;De(v,0,t+S+w*.5,y,S*2,w,[!1,!0,!0,!0])}if(x){const w=E-S;De(v,-S-w*.5,t,y,w,S*2,[!0,!1,!0,!0])}if(M){const w=E-S;De(v,S+w*.5,t,y,w,S*2,[!0,!0,!0,!1])}i.layer2.push({builder:v,colorHex:tt.WHITE,thicknessScale:1.35})}function qf(i,t,e){if(t==="S")return i.playerSubordinateSign??"yield";const n=mr(i.arms,t);if(!n||!i.priorityPair)return"yield";const[s,r]=i.priorityPair,o=mr(i.arms,s)??i.arms.S,a=mr(i.arms,r)??i.arms.S,l=Math.max(Jt[o].curbX,Jt[a].curbX);return Jt[n].curbX<l||i.playerSubordinateSign==="stop"||(i.seed*1103515245+e*12345>>>16&3)===0?"stop":"yield"}function Jx(i){const t=-i.southApron,e=-(i.southApron+i.crossHalfZ*2),n=Jt[i.arms.S].curbX,s=Jt[i.arms.N].curbX,r=Math.max(n,s),o=.95,a=i.control==="SIGNALIZED",l=a?i.crosswalkSouth?9.8:.4:1.4,c=a?i.crosswalkNorth?9.8:.4:1.4,h=a?9.8:1.4,d=[{arm:"S",x:n+o,z:Math.min(-.6,t+l),rotY:0},{arm:"N",x:-(s+o),z:Math.max(-i.length+.6,e-c),rotY:Math.PI}];return i.arms.W!==null&&d.push({arm:"W",x:-(r+h),z:Math.min(-.4,t+o),rotY:-Math.PI*.5}),i.arms.E!==null&&d.push({arm:"E",x:r+h,z:Math.max(-i.length+.4,e-o),rotY:Math.PI*.5}),d}function $x(i,t){const e=new he;if(i.connectorKind==="RAILWAY"||i.connectorKind==="SEAMLESS_PARKING"||i.control!=="PRIORITY_PAIR"&&i.control!=="EQUAL_RIGHT_HAND"&&i.control!=="SIGNALIZED"||i.control==="SIGNALIZED"&&!i.signalFlashingAmber&&(i.seed&255)>=218)return e;const n=i.priorityPair!==null?i.priorityPair[0]==="S"||i.priorityPair[1]==="S":Math.max(Jt[i.arms.S].roadClass,Jt[i.arms.N].roadClass)>=Math.max(i.arms.W!==null?Jt[i.arms.W].roadClass:0,i.arms.E!==null?Jt[i.arms.E].roadClass:0),s=Jx(i),r=Rs(t),o=[],a=[],l=[],c=[],h=[],d=[];for(let u=0;u<s.length;u++){const f=s[u];if(!f)continue;const p=f.arm,_=mr(i.arms,p);if(!_)continue;const m=Kf();let g=3.18;if(i.control==="EQUAL_RIGHT_HAND")Zf(m,3.15),g=3.2;else if(i.control==="SIGNALIZED"){const E=p==="S"||p==="N";(n?E:!E)?_r(m,2.65):or(m,2.65),g=0}else if(i.control==="PRIORITY_PAIR"&&i.priorityPair!==null){const[E,y]=i.priorityPair;if(p===E||p===y)i.showT6Plate?(_r(m,3.65),ya(m,2.75,p,i.arms,i.priorityPair),g=3.7):(_r(m,3.15),g=3.2);else{const A=Zx.indexOf(p),T=qf(i,p,A>=0?A:0);p==="S"||p==="N"&&(E==="W"&&y==="E"||E==="E"&&y==="W")||Jt[_].roadClass===2?i.showT6Plate?(Fc(m,4.58),T==="stop"?ao(m,3.62):or(m,3.62),ya(m,2.75,p,i.arms,i.priorityPair),g=4.64):(Fc(m,4.02),T==="stop"?ao(m,2.98):or(m,2.98),g=4.08):i.showT6Plate?(T==="stop"?ao(m,3.65):or(m,3.65),ya(m,2.75,p,i.arms,i.priorityPair),g=3.7):(T==="stop"?ao(m,3.15):or(m,3.15),g=3.2)}}const x=g<=0?.12:0,M=f.x+Math.sin(f.rotY)*x,v=f.z+Math.cos(f.rotY)*x,S=Eo(M,0,v,f.rotY);if(g>0){const E=new ut;E.addCylinderY(0,g*.5,0,.042,.046,g,8),o.push({builder:E,colorHex:p==="S"?tt.METAL_POLE:4608608,thicknessScale:p==="S"?.95:.85,matrix:S})}a.push({builder:m.baseFill,colorHex:0,matrix:S}),m.backOutline.getRawBuffers().pos.length>0&&l.push({builder:m.backOutline,colorHex:tt.METAL_POLE,thicknessScale:1,matrix:S,faceZ:-1});for(let E=0;E<m.layer0.length;E++){const y=m.layer0[E];y&&c.push({...y,matrix:S,faceZ:1})}for(let E=0;E<m.layer1.length;E++){const y=m.layer1[E];y&&h.push({...y,matrix:S,faceZ:1})}for(let E=0;E<m.layer2.length;E++){const y=m.layer2[E];y&&d.push({...y,matrix:S,faceZ:1})}if(m.stopSignY!==null){const E=new Ka(36,{lineWidth:.017,glow:.38,depthTest:!0,fogDensity:jn.FOG_DENSITY_BASE,frontOnly:!0,blendMax:!0});E.begin(),E.addText("STOP",{x:0,y:m.stopSignY,z:.132,scale:.185,color:tt.WHITE,align:"center"}),E.commit(),E.mesh.position.set(M,0,v),E.mesh.rotation.y=f.rotY,E.mesh.renderOrder=6,e.add(E.mesh)}}if(o.length>0){const u=le(o);u.hull?.dispose(),e.add(new _t(u.fill,r.opaqueFill),new _t(u.edges,r.poleEdges))}if(a.length>0){const u=le(a);u.edges.dispose(),u.hull?.dispose(),e.add(new _t(u.fill,r.doublePlateFill))}if(l.length>0){const u=le(l);u.fill.dispose(),u.hull?.dispose();const f=new _t(u.edges,r.signBackEdges);f.renderOrder=1,e.add(f)}if(c.length>0){const u=le(c);u.fill.dispose(),u.hull?.dispose();const f=new _t(u.edges,r.signFrontEdges);f.renderOrder=1,e.add(f)}if(h.length>0){const u=le(h);u.hull?.dispose();const f=new _t(u.fill,r.orderedFill);f.renderOrder=2;const p=new _t(u.edges,r.signFrontEdges);p.renderOrder=3,e.add(f,p)}if(d.length>0){const u=le(d);u.hull?.dispose();const f=new _t(u.fill,r.orderedFill);f.renderOrder=4;const p=new _t(u.edges,r.signFrontEdges);p.renderOrder=5,e.add(f,p)}return e}function jx(i,t,e,n){const s=e-.21;De(t,-.115,s,n,.052,.034),De(t,0,s,n,.052,.034),De(t,.115,s,n,.052,.034),pi(i,0,e+.105,n,.034,6,0),De(i,0,e-.005,n,.056,.095),i.addPoly([[-.072,e-.165,n],[-.038,e-.165,n],[-.006,e-.055,n],[-.034,e-.055,n]]),i.addPoly([[.036,e-.165,n],[.07,e-.165,n],[.034,e-.055,n],[.006,e-.055,n]])}function Bc(i,t){const e=new he;if(i.length===0)return e;const n=.72,s=2.8,r=3.16,o=Rs(t),a=[],l=[],c=[],h=[];for(let d=0;d<i.length;d++){const u=i[d];if(!u)continue;const f=Eo(u.x,0,u.z,u.rotY),p=new ut;p.addCylinderY(0,r*.5,0,.042,.046,r,8),a.push({builder:p,colorHex:u.isPlayerFacing?tt.METAL_POLE:4608608,thicknessScale:u.isPlayerFacing?.95:.85,matrix:f});const _=new ut;De(_,0,s,.095,n,n),l.push({builder:_,colorHex:0,matrix:f});const m=new ut;De(m,0,s,.078,n,n),c.push({builder:m,colorHex:tt.METAL_POLE,thicknessScale:1,matrix:f,faceZ:-1});const g=new ut;De(g,0,s,.106,n,n);const x=new ut;Pi(x,0,s,.114,.29,.26,.27,!1,1);const M=new ut,v=new ut;jx(M,v,s,.12),h.push({builder:g,colorHex:tt.SWIFT_L_BLUE,thicknessScale:1.35,matrix:f,faceZ:1},{builder:x,colorHex:tt.WHITE,thicknessScale:1.15,matrix:f,faceZ:1},{builder:M,colorHex:tt.WHITE,thicknessScale:1.1,matrix:f,faceZ:1},{builder:v,colorHex:tt.SWIFT_L_BLUE,thicknessScale:1.15,matrix:f,faceZ:1})}if(a.length>0){const d=le(a);d.hull?.dispose(),e.add(new _t(d.fill,o.opaqueFill),new _t(d.edges,o.poleEdges))}if(l.length>0){const d=le(l);d.edges.dispose(),d.hull?.dispose(),e.add(new _t(d.fill,o.doublePlateFill))}if(c.length>0){const d=le(c);d.fill.dispose(),d.hull?.dispose();const u=new _t(d.edges,o.signBackEdges);u.renderOrder=1,e.add(u)}if(h.length>0){const d=le(h);d.fill.dispose(),d.hull?.dispose();const u=new _t(d.edges,o.signFrontEdges);u.renderOrder=2,e.add(u)}return e}function $s(i,t){const e=new he,n=Rs(t),s=Kf(),r=i==="priority_t6"?2.52:2.25,o=i==="priority_t6"?2.58:2.3;i==="priority"?_r(s,r):i==="priority_t6"?(_r(s,r),ya(s,r-.78,"S",{S:"NARROW_1X1",N:"NARROW_1X1",W:"NARROW_1X1",E:"NARROW_1X1"},["S","E"])):i==="end_priority"?Fc(s,r):i==="stop"?ao(s,r):i==="equal"?Zf(s,r):or(s,r);const a=new ut;a.addCylinderY(0,o*.5,0,.042,.046,o,8);const l=le([{builder:a,colorHex:tt.METAL_POLE,thicknessScale:.95}]);l.hull?.dispose(),e.add(new _t(l.fill,n.opaqueFill),new _t(l.edges,n.poleEdges));const c=le([{builder:s.baseFill,colorHex:0}]);c.edges.dispose(),c.hull?.dispose(),e.add(new _t(c.fill,n.doublePlateFill));const h=le([{builder:s.backOutline,colorHex:tt.METAL_POLE,thicknessScale:1,faceZ:-1}]);h.fill.dispose(),h.hull?.dispose();const d=new _t(h.edges,n.signBackEdges);if(d.renderOrder=1,e.add(d),s.layer0.length>0){const u=le(s.layer0.map(p=>({...p,faceZ:1})));u.fill.dispose(),u.hull?.dispose();const f=new _t(u.edges,n.signFrontEdges);f.renderOrder=1,e.add(f)}if(s.layer1.length>0){const u=le(s.layer1.map(_=>({..._,faceZ:1})));u.hull?.dispose();const f=new _t(u.fill,n.orderedFill);f.renderOrder=2;const p=new _t(u.edges,n.signFrontEdges);p.renderOrder=3,e.add(f,p)}if(s.layer2.length>0){const u=le(s.layer2.map(_=>({..._,faceZ:1})));u.hull?.dispose();const f=new _t(u.fill,n.orderedFill);f.renderOrder=4;const p=new _t(u.edges,n.signFrontEdges);p.renderOrder=5,e.add(f,p)}if(s.stopSignY!==null){const u=new Ka(36,{lineWidth:.017,glow:.38,depthTest:!0,fogDensity:jn.FOG_DENSITY_BASE,frontOnly:!0,blendMax:!0});u.begin(),u.addText("STOP",{x:0,y:s.stopSignY,z:.132,scale:.185,color:tt.WHITE,align:"center"}),u.commit(),u.mesh.renderOrder=6,e.add(u.mesh)}return e}function fo(i,t,e,n,s,r,o,a,l,c,h){i.addBox(s,r,o,a,l,c);const u=o+c*.5+.025,f=l*.29;pi(t,s,r+f,u,h,10,0),pi(e,s,r,u,h,10,0),pi(n,s,r-f,u,h,10,0)}function Qx(i,t){const e=new he,n=-i.southApron,s=-(i.southApron+i.crossHalfZ*2),r=Jt[i.arms.S].curbX,o=Jt[i.arms.N].curbX,a=Math.max(r,o),l=i.crosswalkSouth?9.8:.4,c=i.crosswalkNorth?9.8:.4,h=9.8,d=.95,u=[{arm:"S",axis:"NS",x:r+d,z:Math.min(-.5,n+l),rotY:0},{arm:"N",axis:"NS",x:-(o+d),z:Math.max(-i.length+.5,s-c),rotY:Math.PI}];i.arms.W!==null&&u.push({arm:"W",axis:"WE",x:-(a+h),z:n+d,rotY:-Math.PI*.5}),i.arms.E!==null&&u.push({arm:"E",axis:"WE",x:a+h,z:s-d,rotY:Math.PI*.5});const f=Zn(tt.SIGNAL_RED,tt.SIGNAL_RED_DIM,tt.SIGNAL_RED_GLOW_FILL,t),p=Zn(tt.SIGNAL_AMBER,tt.SIGNAL_AMBER_DIM,tt.SIGNAL_AMBER_GLOW_FILL,t),_=Zn(tt.SIGNAL_GREEN,tt.SIGNAL_GREEN_DIM,tt.SIGNAL_GREEN_GLOW_FILL,t),m=Zn(tt.SIGNAL_RED,tt.SIGNAL_RED_DIM,tt.SIGNAL_RED_GLOW_FILL,t),g=Zn(tt.SIGNAL_AMBER,tt.SIGNAL_AMBER_DIM,tt.SIGNAL_AMBER_GLOW_FILL,t),x=Zn(tt.SIGNAL_GREEN,tt.SIGNAL_GREEN_DIM,tt.SIGNAL_GREEN_GLOW_FILL,t),M=Rs(t),v=[],S=[],E=[],y=[],w=[],A=[],T=[];for(let U=0;U<u.length;U++){const P=u[U];if(!P)continue;const D=mr(i.arms,P.arm);if(!D)continue;const N=Jt[D],C=new ut,k=new ut,V=new ut,K=new ut;if(N.roadClass===2){C.addCylinderY(0,3.22,0,.14,.18,6.45,8);const nt=-Math.min(N.curbX*.54+.4,4),H=Math.abs(nt)+.85;C.addBox(nt*.5,6.2,0,H,.22,.22),fo(C,k,V,K,nt,5.4,.18,.64,1.56,.42,.21),fo(C,k,V,K,0,3.95,.24,.52,1.32,.36,.17)}else C.addCylinderY(0,2.35,0,.09,.11,4.7,8),fo(C,k,V,K,0,3.95,.28,.52,1.32,.36,.17);const at=Eo(P.x,0,P.z,P.rotY);v.push({builder:C,colorHex:tt.METAL_POLE,thicknessScale:.95,matrix:at}),P.axis==="NS"?(S.push({builder:k,colorHex:tt.WHITE,matrix:at,faceZ:1}),E.push({builder:V,colorHex:tt.WHITE,matrix:at,faceZ:1}),y.push({builder:K,colorHex:tt.WHITE,matrix:at,faceZ:1})):(w.push({builder:k,colorHex:tt.WHITE,matrix:at,faceZ:1}),A.push({builder:V,colorHex:tt.WHITE,matrix:at,faceZ:1}),T.push({builder:K,colorHex:tt.WHITE,matrix:at,faceZ:1}))}const R=(U,P)=>{if(U.length===0)return;const D=le(U);D.hull?.dispose();const N=new _t(D.fill,P.fillMat),C=new _t(D.edges,P.edgeMat);C.renderOrder=2,P.fillMeshes.push(N),e.add(N,C)};if(R(S,f),R(E,p),R(y,_),R(w,m),R(A,g),R(T,x),v.length>0){const U=le(v);U.hull?.dispose(),e.add(new _t(U.fill,M.opaqueFill),new _t(U.edges,M.poleEdges))}const F=(U,P,D,N)=>{gr(P,U==="red"||U==="red_yellow"),gr(D,U==="red_yellow"||U==="yellow"),gr(N,U==="green")},O=(U,P)=>{F(U,f,p,_),F(P,m,g,x)};return O("green","red"),{root:e,setPhases:O}}function tv(i){const t=new he,e=Rs(i),n=new ut,s=new ut,r=new ut,o=new ut,a=2,l=-1.6;n.addCylinderY(a,3.22,0,.14,.18,6.45,8),n.addBox((a+l)*.5,6.2,0,a-l+.85,.22,.22),fo(n,s,r,o,l,5.4,.18,.64,1.56,.42,.21),fo(n,s,r,o,a,3.95,.24,.52,1.32,.36,.17);const c=le([{builder:n,colorHex:tt.METAL_POLE,thicknessScale:.95}]);c.hull?.dispose(),t.add(new _t(c.fill,e.opaqueFill),new _t(c.edges,e.poleEdges));const h=Zn(tt.SIGNAL_RED,tt.SIGNAL_RED_DIM,tt.SIGNAL_RED_GLOW_FILL,i),d=Zn(tt.SIGNAL_AMBER,tt.SIGNAL_AMBER_DIM,tt.SIGNAL_AMBER_GLOW_FILL,i),u=Zn(tt.SIGNAL_GREEN,tt.SIGNAL_GREEN_DIM,tt.SIGNAL_GREEN_GLOW_FILL,i),f=(p,_,m)=>{const g=le([{builder:p,colorHex:tt.WHITE,faceZ:1}]);g.hull?.dispose();const x=new _t(g.fill,_.fillMat),M=new _t(g.edges,_.edgeMat);M.renderOrder=2,_.fillMeshes.push(x),t.add(x,M),gr(_,m)};return f(s,h,!1),f(r,d,!1),f(o,u,!0),t}const Yu=new Map;function ev(i,t){const e=[],s=new ut;s.addBox(-t*(.44*.5),0,0,.44,.14,.08),e.push({builder:s,colorHex:tt.METAL_POLE,thicknessScale:1});const o=Math.max(2,Math.round(i/.65)),a=i/o,l=.11,c=.06;for(let h=0;h<o;h++){const d=new ut,u=t*(h+.5)*a;d.addBox(u,0,0,a,l,c),e.push({builder:d,colorHex:h%2===0?tt.SIGNAL_RED:tt.WHITE,thicknessScale:1.25})}return le(e)}function Ku(i,t){const e=`${i.toFixed(2)}:${t}`,n=Yu.get(e);if(n!==void 0)return n;const s=ev(i,t);return s.hull?.dispose(),s.fill.userData.shared=!0,s.edges.userData.shared=!0,Yu.set(e,s),s}const ba=.32,po=1.04,na=1.52,Zu=2.04,lo=ba*.5-.042,nv=po*.152,iv=po*.31,sv=lo*Math.tan(Math.PI/6);function Jf(i,t){const e=new he,n=[],s=[],r=new ut,o=new ut,a=new ut;for(let g=0;g<i.length;g++){const x=i[g];if(!x)continue;const{x:M,z:v,stripeCount:S,slantDir:E}=x,y=new ut;y.addCylinderY(M,Zu*.5,v,.042,.046,Zu,8),n.push({builder:y,colorHex:tt.METAL_POLE,thicknessScale:.95});const w=new ut;De(w,M,na,v+.095,ba,po),s.push({builder:w,colorHex:0}),De(a,M,na,v+.092,ba,po),De(r,M,na,v+.097,ba,po);const A=(S-1)*.5,T=sv*E,R=nv*.5;for(let F=0;F<S;F++){const O=na+(A-F)*iv;o.addPoly([[M-lo,O-T-R,v+.099],[M+lo,O+T-R,v+.099],[M+lo,O+T+R,v+.099],[M-lo,O-T+R,v+.099]])}}const l=le(n);l.hull?.dispose(),e.add(new _t(l.fill,t.opaqueFill),new _t(l.edges,t.poleEdges));const c=le(s);c.edges.dispose(),c.hull?.dispose(),e.add(new _t(c.fill,t.doublePlateFill));const h=le([{builder:a,colorHex:tt.METAL_POLE,thicknessScale:1,faceZ:-1}]);h.fill.dispose(),h.hull?.dispose();const d=new _t(h.edges,t.signBackEdges);d.renderOrder=1,e.add(d);const u=le([{builder:r,colorHex:tt.WHITE,thicknessScale:1.15,faceZ:1}]);u.fill.dispose(),u.hull?.dispose();const f=new _t(u.edges,t.signFrontEdges);f.renderOrder=2,e.add(f);const p=le([{builder:o,colorHex:tt.SIGNAL_RED,thicknessScale:1,faceZ:1}]);p.hull?.dispose();const _=new _t(p.fill,t.orderedFill);_.renderOrder=3;const m=new _t(p.edges,t.g1RedEdges);return m.renderOrder=4,e.add(_,m),e}function rv(i,t,e,n){if(i<=0)return null;const s=t+.65,r=[{x:s,z:e+22,stripeCount:1,slantDir:1},{x:s,z:e+44,stripeCount:2,slantDir:1},{x:s,z:e+66,stripeCount:3,slantDir:1}];return Jf(r.slice(0,i),n)}function ov(i){const t=Rs(i);return Jf([{x:-.62,z:0,stripeCount:3,slantDir:1},{x:0,z:0,stripeCount:2,slantDir:1},{x:.62,z:0,stripeCount:1,slantDir:1}],t)}function Uc(i,t,e,n=0,s=i){const r=new he,o=Rs(e),a=t===2,l=a?[-1.9,1.9]:[0],c=a?6.1:4.2,h=-c,d=c-.35,u=i+1.05,f=[],p=new ut,_=new ut,m=new ut,g=new ut,x=38,M=.038,v=.032,S=v-.16,E=.15,y=S-E*.5,w=i+.35,A=(St,Y,j,$,I=!0)=>{const b=j*.5;St.addPoly([[-i,$,Y+b],[i,$,Y+b],[i,$,Y-b],[-i,$,Y-b]],[!0,I,!0,I])},T=(St,Y,j,$,I,b)=>{const G=$-M,z=$+M,Z=[Y,S,z],q=[j,S,z],vt=[j,v,z],pt=[Y,v,z],gt=[Y,S,G],Tt=[j,S,G],lt=[j,v,G],yt=[Y,v,G];St.addPoly([Z,q,vt,pt],[!0,b,!1,I]),St.addPoly([Tt,gt,yt,lt],[!0,I,!1,b]),St.addPoly([gt,Tt,q,Z],[!1,b,!1,I]),I&&St.addPoly([gt,Z,pt,yt],[!1,!1,!1,!1]),b&&St.addPoly([q,Tt,lt,vt],[!1,!1,!1,!1])};for(let St=0;St<l.length;St++){const Y=l[St];if(Y!==void 0){for(const j of[Y-.78,Y+.78])p.addPoly([[-x,v,j+M],[x,v,j+M],[x,v,j-M],[-x,v,j-M]]),T(p,-x,-i,j,!0,!1),T(p,i,x,j,!1,!0);for(let j=-36;j<=36;j+=1)Math.abs(j)<w||g.addBox(j,y,Y,.26,E,2.5);A(_,Y-.69,.045,.022,!0),A(_,Y+.69,.045,.022,!0),A(m,Y-1.12,.05,.022,!0),A(m,Y+1.12,.05,.022,!0)}}f.push({builder:p,colorHex:tt.WHITE,thicknessScale:1.15},{builder:_,colorHex:tt.METAL_POLE,thicknessScale:.85,maxDist:65},{builder:m,colorHex:tt.METAL_POLE,thicknessScale:.7,maxDist:65},{builder:g,colorHex:tt.RAILWAY_SLEEPER,thicknessScale:.75,maxDist:56});const R=le(f);R.hull?.dispose(),r.add(new _t(R.fill,o.opaqueFill),new _t(R.edges,o.trackEdges));const F=[],O=[],U=[],P=Zn(tt.SIGNAL_RED,tt.REFLECTOR_RED,tt.SIGNAL_RED_GLOW_FILL,e),D=Zn(tt.SIGNAL_RED,tt.REFLECTOR_RED,tt.SIGNAL_RED_GLOW_FILL,e),N=[[d,0],[-d,Math.PI]],C=[-u,u],k=3.05;for(let St=0;St<N.length;St++){const Y=N[St];if(!Y)continue;const[j,$]=Y,I=new ut,b=new ut,G=Eo(0,0,j,$);for(let z=0;z<C.length;z++){const Z=C[z];if(Z===void 0)continue;const q=$===0?Z:-Z,vt=Eo(Z,0,j,$),pt=new ut;pt.addCylinderY(0,k*.5,0,.11,.14,k,8),pt.addBox(0,.62,.35,.55,1.24,.55),pt.addBox(0,2.68,.14,1.06,.48,.06),F.push({builder:pt,colorHex:tt.METAL_POLE,thicknessScale:1,matrix:vt}),pi(I,q-.3,2.68,.195,.185,10,0),pi(b,q+.3,2.68,.195,.185,10,0)}O.push({builder:I,colorHex:tt.WHITE,matrix:G,faceZ:1}),U.push({builder:b,colorHex:tt.WHITE,matrix:G,faceZ:1})}const V=le(O);V.hull?.dispose();const K=new _t(V.fill,P.fillMat),at=new _t(V.edges,P.edgeMat);at.renderOrder=2,P.fillMeshes.push(K);const nt=le(U);nt.hull?.dispose();const H=new _t(nt.fill,D.fillMat),it=new _t(nt.edges,D.edgeMat);if(it.renderOrder=2,D.fillMeshes.push(H),r.add(K,at,H,it),F.length>0){const St=le(F);St.hull?.dispose(),r.add(new _t(St.fill,o.opaqueFill),new _t(St.edges,o.poleEdges))}const ct=Math.max(1.4,u-.14),ot=Ku(ct,1),dt=Ku(ct,-1),Ct=(St,Y,j)=>{const $=new he;return $.position.set(St,1.08,Y),$.add(new _t(j.fill,o.opaqueFill),new _t(j.edges,o.armEdges)),r.add($),$},xt=Ct(-u,c,ot),It=Ct(u,c,dt),mt=Ct(-u,h,ot),wt=Ct(u,h,dt),B=rv(n,s,d,o);B&&r.add(B);const Pt=(St,Y)=>{gr(P,St),gr(D,Y)},At=St=>{xt.rotation.z=St,It.rotation.z=-St,mt.rotation.z=St,wt.rotation.z=-St};return Pt(!1,!1),At(Math.PI*.48),{root:r,curbX:i,trackCount:t,southGateLocalZ:c,northGateLocalZ:h,gatePivotX:u,gateArmLength:ct,southLeftGatePivot:xt,southRightGatePivot:It,northLeftGatePivot:mt,northRightGatePivot:wt,setLamps:Pt,setAllGateAngles:At}}const hn=.008,Q=.22,Ut=.014,ye=.015,En=.022,we=42,ia=16,en=.24,av=.24,$r=.5,qu=.5,Ju=10,$u=12,nn=2,lv=.6,Hn=nn+lv;function cv(i){let t=(i|0)^2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Il(i,t){const e=i.uniforms.u_color;e!==void 0&&e.value instanceof Zt&&e.value.setHex(t)}function ju(i){const t=i.length,e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Bi,r=new et;for(let a=0;a<t;a++){const l=i[a];if(!l)continue;const c=l[0],h=l[1];e[a*3]=c[0],e[a*3+1]=c[1],e[a*3+2]=c[2],n[a*3]=h[0],n[a*3+1]=h[1],n[a*3+2]=h[2],r.set(c[0],c[1],c[2]),s.expandByPoint(r),r.set(h[0],h[1],h[2]),s.expandByPoint(r)}const o=new yo;return o.setAttribute("position",new Je([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("a_p0",new We(e,3)),o.setAttribute("a_p1",new We(n,3)),o.instanceCount=t,o.boundingSphere=new ei,s.isEmpty()||s.getBoundingSphere(o.boundingSphere),o}function Yt(i,t,e,n=$t.SEGMENT_LENGTH){const s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=Math.hypot(s,r,o);if(a<1e-4)return;const l=Math.max(1,Math.ceil(a/n));for(let c=0;c<l;c++){const h=c/l,d=(c+1)/l;i.push([[t[0]+s*h,t[1]+r*h,t[2]+o*h],[t[0]+s*d,t[1]+r*d,t[2]+o*d]])}}function ze(i,t,e){if(t-i<.05)return[];let n=[[i,t]];for(let s=0;s<e.length;s++){const r=e[s];if(!r)continue;const o=Math.min(r[0],r[1]),a=Math.max(r[0],r[1]),l=[];for(let c=0;c<n.length;c++){const h=n[c];if(!h)continue;const d=h[0],u=h[1];a<=d||o>=u?l.push(h):(o-d>.12&&l.push([d,o]),u-a>.12&&l.push([a,u]))}n=l}return n}function Oa(i,t,e,n,s,r=ye,o=!0,a=!0){const l=n-s;if(l<.05)return;const c=e*.5,h=Math.max(1,Math.ceil(l/24));for(let d=0;d<h;d++){const u=n-l*d/h,f=n-l*(d+1)/h;i.addPoly([[t-c,r,u],[t+c,r,u],[t+c,r,f],[t-c,r,f]],[o&&d===0,!0,a&&d===h-1,!0])}}function Ri(i,t,e,n,s,r=ye,o=!0,a=!0){if(s-n<.05)return;const l=e*.5;i.addPoly([[n,r,t+l],[s,r,t+l],[s,r,t-l],[n,r,t-l]],[!0,a,!0,o])}function hv(i,t,e,n,s=ye){const r=n-e-2*qu;if(r<$r)return;const o=$r+qu,a=Math.floor((r-$r)/o)+1,l=(a-1)*o+$r,c=(e+n)*.5-l*.5,h=av*.5;for(let d=0;d<t.length;d++){const u=t[d];if(u!==void 0)for(let f=0;f<a;f++){const p=c+f*o,_=p+$r;i.addPoly([[u-h,s,_],[u+h,s,_],[u+h,s,p],[u-h,s,p]])}}}function Qu(i,t,e){const n=[];for(let r=0;r<i.length;r++){const o=i[r];if(!o)continue;const a=Math.max(t,Math.min(o[0],o[1])),l=Math.min(e,Math.max(o[0],o[1]));l-a>.05&&n.push([a,l])}if(n.length<=1)return n;n.sort((r,o)=>r[0]-o[0]);const s=[n[0]];for(let r=1;r<n.length;r++){const o=n[r],a=s[s.length-1];o[0]<=a[1]+.05?o[1]>a[1]&&(a[1]=o[1]):s.push([o[0],o[1]])}return s}function jr(i){return Jt[i].asphaltHalfWidth-.5}function sa(i){return i==="WIDE_2X2"?[.26,6.6]:i==="WIDE_PARKING"?[.26,3.25]:[.26,3.3]}function Ll(i,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,h=(e+n)*.5-c*.5,d=.5*.5,u=t+2,f=t-2;for(let p=0;p<l;p++){const _=h+p*1;i.addPoly([[_-d,ye,u],[_+d,ye,u],[_+d,ye,f],[_-d,ye,f]])}}function td(i,t,e,n){const a=n-e;if(a<.5)return;const l=Math.max(1,Math.floor((a-.5)/1)+1),c=(l-1)*1,h=(e+n)*.5-c*.5,d=.5*.5,u=t-2,f=t+2;for(let p=0;p<l;p++){const _=h+p*1;i.addPoly([[u,ye,_+d],[f,ye,_+d],[f,ye,_-d],[u,ye,_-d]])}}function ed(i,t,e,n,s,r,o=ye){const a=t+.25,l=t-.25,c=[e,n];for(let u=0;u<r.length;u++){const f=r[u];if(!f)continue;const p=Math.max(e,f[0]),_=Math.min(n,f[1]);_-p>.005&&c.push(p,_)}c.sort((u,f)=>u-f);const h=[c[0]];for(let u=1;u<c.length;u++){const f=c[u];f-h[h.length-1]>.004&&h.push(f)}const d=h.length-1;for(let u=0;u<d;u++){const f=h[u],p=h[u+1],_=(f+p)*.5;let m=!1;for(let S=0;S<r.length;S++){const E=r[S];if(E&&_>=E[0]-.002&&_<=E[1]+.002){m=!0;break}}const g=!(m&&s===1),x=!(m&&s===-1),M=u===d-1,v=u===0;i.addPoly([[f,o,a],[p,o,a],[p,o,l],[f,o,l]],[g,M,x,v])}}function nd(i,t,e,n,s,r,o=ye){const a=t-.25,l=t+.25,c=[e,n];for(let u=0;u<r.length;u++){const f=r[u];if(!f)continue;const p=Math.max(e,f[0]),_=Math.min(n,f[1]);_-p>.005&&c.push(p,_)}c.sort((u,f)=>u-f);const h=[c[0]];for(let u=1;u<c.length;u++){const f=c[u];f-h[h.length-1]>.004&&h.push(f)}const d=h.length-1;for(let u=0;u<d;u++){const f=h[u],p=h[u+1],_=(f+p)*.5;let m=!1;for(let S=0;S<r.length;S++){const E=r[S];if(E&&_>=E[0]-.002&&_<=E[1]+.002){m=!0;break}}const g=!(m&&s===-1),x=!(m&&s===1),M=u===d-1,v=u===0;i.addPoly([[a,o,p],[l,o,p],[l,o,f],[a,o,f]],[M,x,v,g])}}function Zi(i,t,e,n,s,r,o=[]){const a=s-n;if(a<.5)return;if(t==="P12"){ed(i,e,n,s,r,o,ye);return}if(t==="P13"){const m=Math.max(1,Math.floor((a-.5)/.72)+1),g=(m-1)*.72,x=(n+s)*.5-g*.5;for(let M=0;M<m;M++){const v=x+M*.72;r===1?i.addPoly([[v,En,e+.3],[v+.5*.5,En,e-.3],[v-.5*.5,En,e-.3]]):i.addPoly([[v,En,e-.3],[v-.5*.5,En,e+.3],[v+.5*.5,En,e+.3]])}return}const l=.5,c=1;if(o.length>0){const f=Math.max(1,Math.floor((a-l)/c)+1),p=r===1?n:s-l,_=r===1?1:-1;for(let m=0;m<f;m++){const g=p+m*_*c,x=g+l;ed(i,e,Math.min(g,x),Math.max(g,x),r,o,ye)}return}const h=Math.max(1,Math.floor((a-l)/c)+1),d=(h-1)*c,u=(n+s)*.5-d*.5;for(let f=0;f<h;f++){const p=u+f*c;Ri(i,e,l,p-l*.5,p+l*.5,En)}}function ra(i,t,e,n,s,r,o=[]){const a=s-n;if(a<.5)return;if(t==="P12"){nd(i,e,n,s,r,o,ye);return}if(t==="P13"){const m=Math.max(1,Math.floor((a-.5)/.72)+1),g=(m-1)*.72,x=(n+s)*.5-g*.5;for(let M=0;M<m;M++){const v=x+M*.72;r===-1?i.addPoly([[e-.3,En,v],[e+.3,En,v+.5*.5],[e+.3,En,v-.5*.5]]):i.addPoly([[e+.3,En,v],[e-.3,En,v-.5*.5],[e-.3,En,v+.5*.5]])}return}const l=.5,c=1;if(o.length>0){const f=Math.max(1,Math.floor((a-l)/c)+1),p=r===-1?n:s-l,_=r===-1?1:-1;for(let m=0;m<f;m++){const g=p+m*_*c,x=g+l;nd(i,e,Math.min(g,x),Math.max(g,x),r,o,ye)}return}const h=Math.max(1,Math.floor((a-l)/c)+1),d=(h-1)*c,u=(n+s)*.5-d*.5;for(let f=0;f<h;f++){const p=u+f*c;Oa(i,e,l,p+l*.5,p-l*.5,En)}}function id(i,t,e,n,s,r=4.6,o=$t.SEGMENT_LENGTH){const a=Math.floor(-n/o),l=Math.ceil(-e/o);for(let c=a;c<=l;c++){const h=-(c*o+o*.5),d=Math.min(n,h+r*.5),u=Math.max(e,h-r*.5);if(d-u<.8)continue;let f=!1;for(let p=0;p<s.length;p++){const _=s[p];if(_&&d>_[0]-.4&&u<_[1]+.4){f=!0;break}}if(!f)for(let p=0;p<t.length;p++){const _=t[p];_!==void 0&&Oa(i,_,.1,d,u)}}}function Qr(i,t,e){i.traverse(n=>{if(n instanceof _t)if(n.geometry&&!n.geometry.userData.shared&&t.add(n.geometry),Array.isArray(n.material))for(let s=0;s<n.material.length;s++){const r=n.material[s];r&&!r.userData.shared&&e.add(r)}else n.material&&!n.material.userData.shared&&e.add(n.material)})}function oi(i,t,e,n,s,r,o){n-s<.01||(i.addPoly([[t,Q,n],[e,Q,n],[e,Q,s],[t,Q,s]]),i.addPoly([[e,hn,n],[e,hn,s],[e,Q,s],[e,Q,n]]),i.addPoly([[t,hn,s],[t,hn,n],[t,Q,n],[t,Q,s]]),r&&i.addPoly([[t,hn,n],[e,hn,n],[e,Q,n],[t,Q,n]]),o&&i.addPoly([[e,hn,s],[t,hn,s],[t,Q,s],[e,Q,s]]))}function sd(i,t,e,n,s,r,o){n-o<.01||(i.addPoly([[t,Q,n],[e,Q,n],[r,Q,o],[s,Q,o]]),i.addPoly([[e,hn,n],[r,hn,o],[r,Q,o],[e,Q,n]]),i.addPoly([[s,hn,o],[t,hn,n],[t,Q,n],[s,Q,o]]))}function oa(i,t,e,n,s){e-t<.01||s-n<.01||(i.addPoly([[t,Q,s],[e,Q,s],[e,Q,n],[t,Q,n]]),i.addPoly([[t,hn,s],[e,hn,s],[e,Q,s],[t,Q,s]]),i.addPoly([[e,hn,n],[t,hn,n],[t,Q,n],[e,Q,n]]))}class uv{shared;buildingGeos;curbFillMat;curbEdgeMat;solidLineMat;sideRoadMat;kamienicaMat;prlMat;tmpColor=new Zt;constructor(t){this.shared=t,this.buildingGeos=Yf();const e=ni();this.curbFillMat=_n(0,t,!1),this.curbEdgeMat=Ce(e.curb,t,{kickWeight:.45,thicknessScale:1.05}),this.solidLineMat=Ce(e.lineSolid,t,{kickWeight:.45,thicknessScale:1,blendMax:!0}),this.sideRoadMat=Ce(e.sideRoad,t,{kickWeight:.28,thicknessScale:.9,blendMax:!0}),this.kamienicaMat=Da(16777215,t,{kickWeight:.5,thicknessScale:.9,instanced:!0,instancedColor:!0}),this.prlMat=Da(16777215,t,{kickWeight:.45,thicknessScale:.85,instanced:!0,instancedColor:!0})}applyTheme(t){Il(this.curbEdgeMat,t.curb),Il(this.solidLineMat,t.lineSolid),Il(this.sideRoadMat,t.sideRoad)}createChunk(t){return t.kind==="road"?this.createRoadChunk(t):this.createConnectorChunk(t)}dispose(){this.buildingGeos.dispose(),this.curbFillMat.dispose(),this.curbEdgeMat.dispose(),this.solidLineMat.dispose(),this.sideRoadMat.dispose(),this.kamienicaMat.dispose(),this.prlMat.dispose()}createRoadChunk(t){const e=new he,n=new Set,s=new Set,r=[],o=Jt[t.profile],a=o.curbX,l=o.sidewalkOuterX,c=o.asphaltHalfWidth,h=t.length,d=new ut;oi(d,-l,-a,0,-h,!1,!1),oi(d,a,l,0,-h,!1,!1);const u=d.build();n.add(u),e.add(new _t(u,this.curbFillMat));const f=[],p=[[-l,Q],[-a,Q],[-a,Ut],[a,Ut],[a,Q],[l,Q]];for(let P=0;P<p.length;P++){const D=p[P];D&&Yt(f,[D[0],D[1],0],[D[0],D[1],-h],$t.SEGMENT_LENGTH)}for(let P=0;P>-h+.5;P-=$t.SEGMENT_LENGTH)f.push([[-l,Q,P],[-a,Q,P]]),f.push([[-a,Ut,P],[-a,Q,P]]),f.push([[a,Q,P],[l,Q,P]]),f.push([[a,Ut,P],[a,Q,P]]);const _=ju(f);n.add(_);const m=new _t(_,this.curbEdgeMat);m.renderOrder=2,m.frustumCulled=!1,e.add(m);const g=[],x=[[-ia,0],[-h,-h+ia]];for(let P=0;P<t.midblockCrosswalkLocalZs.length;P++){const D=t.midblockCrosswalkLocalZs[P];D!==void 0&&(g.push([D-Hn,D+Hn]),x.push([D-Hn-ia,D+Hn+ia]))}const M=Qu(x,-h,0),v=[...g,...M],S=new ut,E=(P,D,N,C)=>{Oa(S,P,D,N,C,ye,N<-.02,C>-h+.02)};if(t.centerLineStyle==="double_solid"){const P=ze(-h,0,g);for(let D=0;D<P.length;D++){const N=P[D];N&&(E(-.13,.09,N[1],N[0]),E(.13,.09,N[1],N[0]))}}else for(let P=0;P<M.length;P++){const D=M[P];if(!D)continue;const N=ze(D[0],D[1],g);for(let C=0;C<N.length;C++){const k=N[C];k&&(E(-.13,.09,k[1],k[0]),E(.13,.09,k[1],k[0]))}}if(t.profile==="WIDE_2X2")for(let P=0;P<M.length;P++){const D=M[P];if(!D)continue;const N=ze(D[0],D[1],g);for(let C=0;C<N.length;C++){const k=N[C];k&&(E(-3.4,.1,k[1],k[0]),E($t.LANE_WIDTH,.1,k[1],k[0]))}}(t.profile==="WIDE_2X2"||t.profile==="NARROW_1X1")&&(E(-c,.1,0,-h),E(c,.1,0,-h));let y=[];if(t.profile==="WIDE_PARKING"){const P=[[-Ju,0],[-h,-h+Ju]];for(let N=0;N<t.midblockCrosswalkLocalZs.length;N++){const C=t.midblockCrosswalkLocalZs[N];C!==void 0&&P.push([C-$u,C+$u])}const D=Qu(P,-h,0);for(let N=0;N<D.length;N++){const C=D[N];if(!C)continue;const k=ze(C[0],C[1],g);for(let V=0;V<k.length;V++){const K=k[V];K&&(E(-3.4,en,K[1],K[0]),E($t.LANE_WIDTH,en,K[1],K[0]))}}y=ze(-h,0,D)}const w=[];if(t.midblockCrosswalkLocalZs.length>0){const[P,D]=sa(t.profile),N=jr(t.profile);for(let C=0;C<t.midblockCrosswalkLocalZs.length;C++){const k=t.midblockCrosswalkLocalZs[C];if(k===void 0)continue;Ll(S,k,-N,N);const V=Math.min(-.4,k+nn+2),K=Math.max(-h+.4,k-nn-2);Zi(S,"P14",V,P,D,1),Zi(S,"P14",K,-D,-P,-1),w.push({x:a+.9,z:k+nn+.5,rotY:0,isPlayerFacing:!0},{x:-(a+.9),z:k-nn-.5,rotY:Math.PI,isPlayerFacing:!1})}}if(t.centerLineStyle==="dashed"&&id(S,[0],-h,0,v,3.6,10),t.profile==="WIDE_2X2")id(S,[-3.4,$t.LANE_WIDTH],-h,0,v);else if(t.profile==="WIDE_PARKING")for(let P=0;P<y.length;P++){const D=y[P];D&&hv(S,[-3.4,$t.LANE_WIDTH],D[0],D[1])}if(S.getRawBuffers().pos.length>0){const P=S.buildEdges();n.add(P);const D=new _t(P,this.solidLineMat);D.renderOrder=1,D.frustumCulled=!1,e.add(D)}if(w.length>0){const P=Bc(w,this.shared);Qr(P,n,s),e.add(P)}const{kamRecords:A,prlRecords:T}=this.generateRoadBuildings(t),R=ni();let F=null;if(A.length>0){F=new Pc(this.buildingGeos.kamienica,this.kamienicaMat,A.length),F.frustumCulled=!1;for(let P=0;P<A.length;P++){const D=A[P];D&&(F.setMatrixAt(P,D.matrix),this.tmpColor.setHex(R.cityKamienica[D.colorSlot]),F.setColorAt(P,this.tmpColor))}F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),e.add(F),r.push(F)}let O=null;if(T.length>0){O=new Pc(this.buildingGeos.prlBlock,this.prlMat,T.length),O.frustumCulled=!1;for(let P=0;P<T.length;P++){const D=T[P];D&&(O.setMatrixAt(P,D.matrix),this.tmpColor.setHex(R.cityPrl[D.colorSlot]),O.setColorAt(P,this.tmpColor))}O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),e.add(O),r.push(O)}const U=this.tmpColor;return{id:t.id,spec:t,group:e,applyTheme(P){if(F){for(let D=0;D<A.length;D++){const N=A[D];N&&(U.setHex(P.cityKamienica[N.colorSlot]),F.setColorAt(D,U))}F.instanceColor&&(F.instanceColor.needsUpdate=!0)}if(O){for(let D=0;D<T.length;D++){const N=T[D];N&&(U.setHex(P.cityPrl[N.colorSlot]),O.setColorAt(D,U))}O.instanceColor&&(O.instanceColor.needsUpdate=!0)}},dispose(){for(const P of n)P.dispose();for(const P of s)P.dispose();for(let P=0;P<r.length;P++)r[P]?.dispose()}}}generateRoadBuildings(t){const e=cv(t.seed^t.id*2654435761),s=Jt[t.profile].buildingX,r=2.6,o=-t.length+r,a=-r,l=[],c=[],h=new et,d=new bs,u=new et,f=()=>{const p=Math.floor(e()*3);return p===0?0:p===1?1:2};for(const p of[-1,1]){let _=a,m=t.profile!=="NARROW_1X1"&&e()<.45,g=m?1:2+Math.floor(e()*2);for(;_>o+7.5;){const x=_-o;if(t.profile!=="NARROW_1X1"&&m&&x>=21){const v=Math.min(x,21+e()*12),S=9+e()*3,E=16.5+e()*11.5,y=.6+e()*1.6,w=p*(s+y+S*.5),A=_-v*.5,T=new pe;h.set(w,0,A),u.set(S,E,v),T.compose(h,d,u),c.push({matrix:T,colorSlot:f()}),_-=v+3.2+e()*3.2}else{const v=t.profile==="NARROW_1X1",S=Math.min(x,v?8.5+e()*5:9.5+e()*5.5),E=v?7.2+e()*2.6:8.2+e()*3.2,y=v?11.5+e()*6.5:13+e()*9,w=v?e()*.45:.2+e()*.9,A=p*(s+w+E*.5),T=_-S*.5,R=new pe;h.set(A,0,T),u.set(E,y,S),R.compose(h,d,u),l.push({matrix:R,colorSlot:f()});const F=v?.35+e()*1:.6+e()*1.6;_-=S+F}g--,g<=0&&t.profile!=="NARROW_1X1"&&(m=!m,g=m?1:2+Math.floor(e()*2))}}return{kamRecords:l,prlRecords:c}}createConnectorChunk(t){const e=new he,n=new Set,s=new Set,r=Jt[t.arms.S],o=Jt[t.arms.N],a=r.curbX,l=r.sidewalkOuterX,c=o.curbX,h=o.sidewalkOuterX,d=Math.max(a,c),u=t.length,f=-t.southApron,p=-(t.southApron+t.crossHalfZ*2),_=t.centerLocalZ,m=t.arms.W!==null,g=t.arms.E!==null,x=new ut,M=[],v=l-a,S=h-c;if(t.connectorKind==="RAILWAY"){const Y=t.railwayTracks===2?3.55:1.75,j=Math.min(-.5,_+Y),$=Math.max(-u+.5,_-Y);oi(x,-l,-a,0,j,!1,!0),oi(x,-h,-c,$,-u,!0,!1),Yt(M,[-l,Q,0],[-l,Q,j]),Yt(M,[-a,Q,0],[-a,Q,j]),Yt(M,[-a,Ut,0],[-a,Ut,j]),M.push([[-l,Q,j],[-a,Q,j]]),M.push([[-l,Ut,j],[-a,Ut,j]]),M.push([[-a,Ut,j],[-a,Q,j]]),M.push([[-l,Ut,j],[-l,Q,j]]),Yt(M,[-h,Q,$],[-h,Q,-u]),Yt(M,[-c,Q,$],[-c,Q,-u]),Yt(M,[-c,Ut,$],[-c,Ut,-u]),M.push([[-h,Q,$],[-c,Q,$]]),M.push([[-h,Ut,$],[-c,Ut,$]]),M.push([[-c,Ut,$],[-c,Q,$]]),M.push([[-h,Ut,$],[-h,Q,$]]),oi(x,a,l,0,j,!1,!0),oi(x,c,h,$,-u,!0,!1),Yt(M,[l,Q,0],[l,Q,j]),Yt(M,[a,Q,0],[a,Q,j]),Yt(M,[a,Ut,0],[a,Ut,j]),M.push([[a,Q,j],[l,Q,j]]),M.push([[a,Ut,j],[l,Ut,j]]),M.push([[a,Ut,j],[a,Q,j]]),M.push([[l,Ut,j],[l,Q,j]]),Yt(M,[h,Q,$],[h,Q,-u]),Yt(M,[c,Q,$],[c,Q,-u]),Yt(M,[c,Ut,$],[c,Ut,-u]),M.push([[c,Q,$],[h,Q,$]]),M.push([[c,Ut,$],[h,Ut,$]]),M.push([[c,Ut,$],[c,Q,$]]),M.push([[h,Ut,$],[h,Q,$]])}else{if(oi(x,-l,-a,0,f,!1,m),oi(x,-h,-c,p,-u,m,!1),m){const Y=Math.min(0,f+v),j=Math.max(-u,p-S);oa(x,-we,-l,f,Y),oa(x,-we,-h,j,p),Yt(M,[-a,Q,0],[-a,Q,f]),Yt(M,[-a,Ut,0],[-a,Ut,f]),Y<-.05&&Yt(M,[-l,Q,0],[-l,Q,Y]),M.push([[-a,Ut,f],[-a,Q,f]]),Yt(M,[-a,Q,f],[-we,Q,f]),Yt(M,[-a,Ut,f],[-we,Ut,f]),Yt(M,[-l,Q,Y],[-we,Q,Y]),Yt(M,[-c,Q,p],[-c,Q,-u]),Yt(M,[-c,Ut,p],[-c,Ut,-u]),j>-u+.05&&Yt(M,[-h,Q,j],[-h,Q,-u]),M.push([[-c,Ut,p],[-c,Q,p]]),Yt(M,[-c,Q,p],[-we,Q,p]),Yt(M,[-c,Ut,p],[-we,Ut,p]),Yt(M,[-h,Q,j],[-we,Q,j]);for(let $=-l-$t.SEGMENT_LENGTH;$>-we+1;$-=$t.SEGMENT_LENGTH)M.push([[$,Q,f],[$,Q,Y]]),M.push([[$,Ut,f],[$,Q,f]]);for(let $=-h-$t.SEGMENT_LENGTH;$>-we+1;$-=$t.SEGMENT_LENGTH)M.push([[$,Q,p],[$,Q,j]]),M.push([[$,Ut,p],[$,Q,p]])}else sd(x,-l,-a,f,-h,-c,p),Yt(M,[-l,Q,0],[-l,Q,f]),Yt(M,[-a,Q,0],[-a,Q,f]),Yt(M,[-a,Ut,0],[-a,Ut,f]),Yt(M,[-l,Q,f],[-h,Q,p]),Yt(M,[-a,Q,f],[-c,Q,p]),Yt(M,[-a,Ut,f],[-c,Ut,p]),Yt(M,[-h,Q,p],[-h,Q,-u]),Yt(M,[-c,Q,p],[-c,Q,-u]),Yt(M,[-c,Ut,p],[-c,Ut,-u]),M.push([[-l,Q,f],[-a,Q,f]]),M.push([[-a,Ut,f],[-a,Q,f]]),M.push([[-h,Q,p],[-c,Q,p]]),M.push([[-c,Ut,p],[-c,Q,p]]);if(oi(x,a,l,0,f,!1,g),oi(x,c,h,p,-u,g,!1),g){const Y=Math.min(0,f+v),j=Math.max(-u,p-S);oa(x,l,we,f,Y),oa(x,h,we,j,p),Yt(M,[a,Q,0],[a,Q,f]),Yt(M,[a,Ut,0],[a,Ut,f]),Y<-.05&&Yt(M,[l,Q,0],[l,Q,Y]),M.push([[a,Ut,f],[a,Q,f]]),Yt(M,[a,Q,f],[we,Q,f]),Yt(M,[a,Ut,f],[we,Ut,f]),Yt(M,[l,Q,Y],[we,Q,Y]),Yt(M,[c,Q,p],[c,Q,-u]),Yt(M,[c,Ut,p],[c,Ut,-u]),j>-u+.05&&Yt(M,[h,Q,j],[h,Q,-u]),M.push([[c,Ut,p],[c,Q,p]]),Yt(M,[c,Q,p],[we,Q,p]),Yt(M,[c,Ut,p],[we,Ut,p]),Yt(M,[h,Q,j],[we,Q,j]);for(let $=l+$t.SEGMENT_LENGTH;$<we-1;$+=$t.SEGMENT_LENGTH)M.push([[$,Q,f],[$,Q,Y]]),M.push([[$,Ut,f],[$,Q,f]]);for(let $=h+$t.SEGMENT_LENGTH;$<we-1;$+=$t.SEGMENT_LENGTH)M.push([[$,Q,p],[$,Q,j]]),M.push([[$,Ut,p],[$,Q,p]])}else sd(x,a,l,f,c,h,p),Yt(M,[l,Q,0],[l,Q,f]),Yt(M,[a,Q,0],[a,Q,f]),Yt(M,[a,Ut,0],[a,Ut,f]),Yt(M,[l,Q,f],[h,Q,p]),Yt(M,[a,Q,f],[c,Q,p]),Yt(M,[a,Ut,f],[c,Ut,p]),Yt(M,[h,Q,p],[h,Q,-u]),Yt(M,[c,Q,p],[c,Q,-u]),Yt(M,[c,Ut,p],[c,Ut,-u]),M.push([[a,Q,f],[l,Q,f]]),M.push([[a,Ut,f],[a,Q,f]]),M.push([[c,Q,p],[h,Q,p]]),M.push([[c,Ut,p],[c,Q,p]])}M.push([[-l,Q,0],[-a,Q,0]]),M.push([[-a,Ut,0],[-a,Q,0]]),M.push([[a,Q,0],[l,Q,0]]),M.push([[a,Ut,0],[a,Q,0]]);const E=x.build();n.add(E),e.add(new _t(E,this.curbFillMat));const y=ju(M);n.add(y);const w=new _t(y,this.curbEdgeMat);w.renderOrder=2,w.frustumCulled=!1,e.add(w);const A=new ut,T=new ut,R=6.5,F=f+R,O=p-R,U=t.crosswalkSouth?[[F-Hn,F+Hn]]:[],P=t.crosswalkNorth?[[O-Hn,O+Hn]]:[],D=t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"&&(t.control==="SIGNALIZED"||t.crosswalkSouth||t.crosswalkNorth),N=-(d+R),C=d+R,k=(Y,j)=>{if(t.connectorKind==="RAILWAY"||t.connectorKind==="SEAMLESS_PARKING")return null;if(t.control==="SIGNALIZED")return"P14";if(t.control==="PRIORITY_PAIR"&&t.priorityPair!==null){const[$,I]=t.priorityPair;if(!(Y===$||Y===I))return qf(t,Y,j)==="stop"?"P12":"P13"}return null},V=k("S",0),K=k("N",1),at=t.arms.W!==null?k("W",2):null,nt=t.arms.E!==null?k("E",3):null,H=V==="P14"&&t.crosswalkSouth?Math.min(-.4,F+nn+2):f+1.1,it=K==="P14"&&t.crosswalkNorth?Math.max(-u+.4,O-nn-2):p-1.1,ct=at==="P14"&&D?N-nn-2:-(d+1.1),ot=nt==="P14"&&D?C+nn+2:d+1.1,dt=Math.min(-.4,F+nn+2),Ct=Math.max(-u+.4,O-nn-2),xt=N-nn-2,It=C+nn+2,mt=(Y,j,$,I,b=!1,G=!1)=>{Oa(A,Y,j,$,I,ye,!b&&$<-.02,!G&&I>-u+.02)};if(t.connectorKind==="SEAMLESS_PARKING"){const Y=[...U,...P],j=ze(-u,0,Y);for(let $=0;$<j.length;$++){const I=j[$];I&&(mt(-.13,.09,I[1],I[0]),mt(.13,.09,I[1],I[0]))}if(t.arms.S==="WIDE_2X2")mt(-3.4,.1,0,_),mt($t.LANE_WIDTH,.1,0,_),mt(-r.asphaltHalfWidth,.1,0,f),mt(r.asphaltHalfWidth,.1,0,f);else if(t.arms.S==="WIDE_PARKING"){const $=ze(_,0,U);for(let I=0;I<$.length;I++){const b=$[I];b&&(mt(-3.4,en,b[1],b[0]),mt($t.LANE_WIDTH,en,b[1],b[0]))}}if(t.arms.N==="WIDE_2X2")mt(-3.4,.1,_,-u),mt($t.LANE_WIDTH,.1,_,-u),mt(-o.asphaltHalfWidth,.1,p,-u),mt(o.asphaltHalfWidth,.1,p,-u);else if(t.arms.N==="WIDE_PARKING"){const $=ze(-u,_,P);for(let I=0;I<$.length;I++){const b=$[I];b&&(mt(-3.4,en,b[1],b[0]),mt($t.LANE_WIDTH,en,b[1],b[0]))}}}else if(t.connectorKind==="RAILWAY"){const Y=t.railwayTracks===2?3.4:1.6,j=[...U,...P,[_-Y,_+Y]],$=ze(-u,0,j);for(let pt=0;pt<$.length;pt++){const gt=$[pt];gt&&(mt(-.13,.09,gt[1],gt[0]),mt(.13,.09,gt[1],gt[0]),t.arms.S==="WIDE_2X2"&&t.arms.N==="WIDE_2X2"?(mt(-3.4,.1,gt[1],gt[0]),mt($t.LANE_WIDTH,.1,gt[1],gt[0])):t.arms.S==="WIDE_PARKING"&&t.arms.N==="WIDE_PARKING"&&(mt(-3.4,en,gt[1],gt[0]),mt($t.LANE_WIDTH,en,gt[1],gt[0])),t.arms.S===t.arms.N&&(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")&&(mt(-r.asphaltHalfWidth,.1,gt[1],gt[0]),mt(r.asphaltHalfWidth,.1,gt[1],gt[0])))}const I=t.railwayTracks===2?6.1:4.2,[b,G]=sa(t.arms.S),[z,Z]=sa(t.arms.N),q=Math.min(-.4,_+I+2),vt=Math.max(-u+.4,_-I-2);Zi(A,"P14",q,b,G,1),Zi(A,"P14",vt,-Z,-z,-1)}else{const Y=V==="P12",j=Y?H+.25:V==="P13"?H-.3:f,$=ze(j,0,U);for(let z=0;z<$.length;z++){const Z=$[z];if(!Z)continue;const q=Y&&Math.abs(Z[0]-(H+.25))<.02;mt(-.13,.09,Z[1],Z[0],!1,q),mt(.13,.09,Z[1],Z[0],!1,q),t.arms.S==="WIDE_2X2"&&mt($t.LANE_WIDTH,.1,Z[1],Z[0],!1,q)}if(t.arms.S==="WIDE_2X2"){const z=ze(f,0,U);for(let Z=0;Z<z.length;Z++){const q=z[Z];q&&mt(-3.4,.1,q[1],q[0])}}const I=K==="P12",b=I?it-.25:K==="P13"?it+.3:p,G=ze(-u,b,P);for(let z=0;z<G.length;z++){const Z=G[z];if(!Z)continue;const q=I&&Math.abs(Z[1]-(it-.25))<.02;mt(-.13,.09,Z[1],Z[0],q,!1),mt(.13,.09,Z[1],Z[0],q,!1),t.arms.N==="WIDE_2X2"&&mt(-3.4,.1,Z[1],Z[0],q,!1)}if(t.arms.N==="WIDE_2X2"){const z=ze(-u,p,P);for(let Z=0;Z<z.length;Z++){const q=z[Z];q&&mt($t.LANE_WIDTH,.1,q[1],q[0])}}if(t.arms.S==="WIDE_2X2"||t.arms.S==="NARROW_1X1")mt(-r.asphaltHalfWidth,.1,0,f),mt(r.asphaltHalfWidth,.1,0,f);else if(t.arms.S==="WIDE_PARKING"){const z=ze(f,0,U);for(let Z=0;Z<z.length;Z++){const q=z[Z];q&&(mt(-3.4,en,q[1],q[0]),mt($t.LANE_WIDTH,en,q[1],q[0]))}}if(t.arms.N==="WIDE_2X2"||t.arms.N==="NARROW_1X1")mt(-o.asphaltHalfWidth,.1,p,-u),mt(o.asphaltHalfWidth,.1,p,-u);else if(t.arms.N==="WIDE_PARKING"){const z=ze(-u,p,P);for(let Z=0;Z<z.length;Z++){const q=z[Z];q&&(mt(-3.4,en,q[1],q[0]),mt($t.LANE_WIDTH,en,q[1],q[0]))}}}if(t.arms.W!==null){const Y=at==="P12",j=Y?ct-.25:at==="P13"?ct+.3:-d,$=D?[[N-Hn,N+Hn]]:[],I=ze(-we,j,$);for(let b=0;b<I.length;b++){const G=I[b];if(!G)continue;const z=Y&&Math.abs(G[1]-j)<.02;Ri(T,_-.13,.09,G[0],G[1],ye,!0,!z),Ri(T,_+.13,.09,G[0],G[1],ye,!0,!z)}if(t.arms.W==="WIDE_PARKING"){const b=ze(-we,-d,$);for(let G=0;G<b.length;G++){const z=b[G];z&&(Ri(T,_-$t.LANE_WIDTH,en,z[0],z[1],ye),Ri(T,_+$t.LANE_WIDTH,en,z[0],z[1],ye))}}}if(t.arms.E!==null){const Y=nt==="P12",j=Y?ot+.25:nt==="P13"?ot-.3:d,$=D?[[C-Hn,C+Hn]]:[],I=ze(j,we,$);for(let b=0;b<I.length;b++){const G=I[b];if(!G)continue;const z=Y&&Math.abs(G[0]-j)<.02;Ri(T,_-.13,.09,G[0],G[1],ye,!z,!0),Ri(T,_+.13,.09,G[0],G[1],ye,!z,!0)}if(t.arms.E==="WIDE_PARKING"){const b=ze(d,we,$);for(let G=0;G<b.length;G++){const z=b[G];z&&(Ri(T,_-$t.LANE_WIDTH,en,z[0],z[1],ye),Ri(T,_+$t.LANE_WIDTH,en,z[0],z[1],ye))}}}const wt=t.control!=="SIGNALIZED",B=[];if(t.crosswalkSouth){const Y=jr(t.arms.S);Ll(A,F,-Y,Y),wt&&B.push({x:a+.9,z:Math.min(-.5,F+nn+.5),rotY:0,isPlayerFacing:!0})}if(t.crosswalkNorth){const Y=jr(t.arms.N);Ll(A,O,-Y,Y),wt&&B.push({x:-(c+.9),z:Math.max(-u+.5,O-nn-.5),rotY:Math.PI,isPlayerFacing:!1})}if(D&&t.arms.W!==null){const Y=Math.min(jr(t.arms.W),t.crossHalfZ-.5);td(T,N,_-Y,_+Y),wt&&B.push({x:N-nn-.5,z:f+.9,rotY:-Math.PI*.5,isPlayerFacing:!1})}if(D&&t.arms.E!==null){const Y=Math.min(jr(t.arms.E),t.crossHalfZ-.5);td(T,C,_-Y,_+Y),wt&&B.push({x:C+nn+.5,z:p-.9,rotY:Math.PI*.5,isPlayerFacing:!1})}if(t.connectorKind!=="RAILWAY"&&t.connectorKind!=="SEAMLESS_PARKING"){const Y=[["S",V,t.crosswalkSouth],["N",K,t.crosswalkNorth],["W",at,D],["E",nt,D]];for(let j=0;j<Y.length;j++){const $=Y[j];if(!$)continue;const[I,b,G]=$,z=I==="S"?t.arms.S:I==="N"?t.arms.N:I==="W"?t.arms.W:t.arms.E;if(z===null)continue;const[Z,q]=sa(z);if(G&&b!=="P14")if(I==="S")Zi(A,"P14",dt,Z,q,1);else if(I==="N")Zi(A,"P14",Ct,-q,-Z,-1);else if(I==="W"){const pt=Math.min(q,t.crossHalfZ-.2);ra(T,"P14",xt,_+Z,_+pt,-1)}else{const pt=Math.min(q,t.crossHalfZ-.2);ra(T,"P14",It,_-pt,_-Z,1)}if(b===null)continue;const vt=b==="P12";if(I==="S"){const pt=vt?-.175:Z,gt=b==="P12"?z==="WIDE_PARKING"?$t.LANE_WIDTH-en*.5:Jt[z].asphaltHalfWidth-.05:q,Tt=vt?[[-.175,-.085],[.085,.175]]:[];vt&&z==="WIDE_2X2"&&Tt.push([$t.LANE_WIDTH-.05,$t.LANE_WIDTH+.05]),Zi(A,b,H,pt,gt,1,Tt)}else if(I==="N"){const pt=vt?.175:-Z,gt=b==="P12"?z==="WIDE_PARKING"?-3.28:-(Jt[z].asphaltHalfWidth-.05):-q,Tt=vt?[[-.175,-.085],[.085,.175]]:[];vt&&z==="WIDE_2X2"&&Tt.push([-3.4499999999999997,-3.35]),Zi(A,b,it,gt,pt,-1,Tt)}else if(I==="W"){const pt=Math.min(q,t.crossHalfZ-.2),gt=vt?_-.175:_+Z,Tt=_+pt,lt=vt?[[_-.175,_-.085],[_+.085,_+.175]]:[];ra(T,b,ct,gt,Tt,-1,lt)}else{const pt=Math.min(q,t.crossHalfZ-.2),gt=_-pt,Tt=vt?_+.175:_-Z,lt=vt?[[_-.175,_-.085],[_+.085,_+.175]]:[];ra(T,b,ot,gt,Tt,1,lt)}}}if(A.getRawBuffers().pos.length>0){const Y=A.buildEdges();n.add(Y);const j=new _t(Y,this.solidLineMat);j.renderOrder=1,j.frustumCulled=!1,e.add(j)}if(T.getRawBuffers().pos.length>0){const Y=T.buildEdges();n.add(Y);const j=new _t(Y,this.sideRoadMat);j.renderOrder=1,j.frustumCulled=!1,e.add(j)}if(t.control==="PRIORITY_PAIR"||t.control==="EQUAL_RIGHT_HAND"||t.control==="SIGNALIZED"){const Y=$x(t,this.shared);Qr(Y,n,s),e.add(Y)}if(B.length>0){const Y=Bc(B,this.shared);Qr(Y,n,s),e.add(Y)}let Pt;t.control==="SIGNALIZED"&&(Pt=Qx(t,this.shared),Qr(Pt.root,n,s),e.add(Pt.root));let At;return t.connectorKind==="RAILWAY"&&(At=Uc(d,t.railwayTracks,this.shared,t.railwayG1Count,a),At.root.position.set(0,0,_),t.railwayInitialState==="closed"&&At.setAllGateAngles(0),Qr(At.root,n,s),e.add(At.root)),{id:t.id,spec:t,group:e,...Pt!==void 0?{lightRig:Pt}:{},...At!==void 0?{railwayRig:At}:{},applyTheme(Y){},dispose(){for(const Y of n)Y.dispose();for(const Y of s)Y.dispose()}}}}class dv{root=new he;factory;chunkMap=new Map;chunkList=[];constructor(t){this.factory=new uv(t)}reset(t,e=0){for(let n=0;n<this.chunkList.length;n++){const s=this.chunkList[n];s&&(s.group.parent===this.root&&this.root.remove(s.group),s.dispose())}this.chunkList.length=0,this.chunkMap.clear();for(let n=0;n<t.length;n++){const s=t[n];s&&this.addChunk(s,e)}}syncAndUpdate(t,e,n){for(let s=0;s<n.length;s++){const r=n[s];r!==void 0&&this.removeChunk(r)}for(let s=0;s<e.length;s++){const r=e[s];r&&this.addChunk(r,t)}for(let s=0;s<this.chunkList.length;s++){const r=this.chunkList[s];r&&(r.group.position.z=t-r.spec.startDist)}}getChunk(t){return this.chunkMap.get(t)}applyTheme(t){this.factory.applyTheme(t);for(let e=0;e<this.chunkList.length;e++)this.chunkList[e]?.applyTheme(t)}dispose(){for(let t=0;t<this.chunkList.length;t++){const e=this.chunkList[t];e&&(e.group.parent===this.root&&this.root.remove(e.group),e.dispose())}this.chunkList.length=0,this.chunkMap.clear(),this.factory.dispose()}addChunk(t,e){if(this.chunkMap.has(t.id))return;const n=this.factory.createChunk(t);n.group.position.z=e-t.startDist,this.root.add(n.group),this.chunkMap.set(t.id,n),this.chunkList.push(n)}removeChunk(t){const e=this.chunkMap.get(t);if(!e)return;this.chunkMap.delete(t);const n=this.chunkList.indexOf(e);n!==-1&&this.chunkList.splice(n,1),e.group.parent===this.root&&this.root.remove(e.group),e.dispose()}}const Dl=14,Ra=14.4,to=.6,fv=1,pv=7;function $f(i,t){const e=t.map(r=>{const o=[];for(let a=0;a<r.pts.length;a++){const l=r.pts[a];l&&o.push([r.x,l[1],l[0]])}for(let a=r.pts.length-2;a>=1;a--){const l=r.pts[a];l&&o.push([r.x,l[1],-l[0]])}return o});for(let r=0;r<e.length-1;r++){const o=e[r],a=e[r+1];if(!o||!a)continue;const l=o.length;for(let c=0;c<l;c++){const h=(c+1)%l,d=o[c],u=o[h],f=a[h],p=a[c];if(d&&u&&f&&p){const _=Math.abs(d[2])<1e-4&&Math.abs(p[2])<1e-4,m=Math.abs(f[2])<1e-4&&Math.abs(u[2])<1e-4;i.addPoly([d,p,f,u],[!_,!0,!m,!0])}}}const n=e[0],s=e[e.length-1];n&&i.addPoly(n),s&&i.addPoly([...s].reverse())}function Nl(i,t,e,n,s,r,o=10){const a=r*.5,l=[],c=[];for(let h=0;h<o;h++){const d=h/o*Math.PI*2,u=t+Math.cos(d)*s,f=e+Math.sin(d)*s;l.push([u,f,n-a]),c.push([u,f,n+a])}for(let h=0;h<o;h++){const d=(h+1)%o,u=l[h],f=l[d],p=c[d],_=c[h];u&&f&&p&&_&&i.addPoly([u,f,p,_])}i.addPoly(c),i.addPoly([...l].reverse())}function Fa(i,t){i.addBox(t,.54,-.78-.14,3.1,.28,.14),i.addBox(t,.54,.78+.14,3.1,.28,.14),i.addBox(t,.62,0,.9,.22,.78*2+.14);for(const o of[-1.12,1.12]){const a=t+o;Nl(i,a,.46,-.78,.46,.16,10),Nl(i,a,.46,.78,.46,.16,10),Nl(i,a,.46,0,.11,.78*2,6)}}function mv(i,t,e,n,s){if(i.addBox(e,4.3,0,1.6,.08,1.24),s){const r=e+n*.55,o=e-n*.65,a=e+n*.35;for(const l of[-.46,.46])i.addPoly([[r,4.35,l-.04],[r,4.35,l+.04],[o,4.82,l+.04],[o,4.82,l-.04]]),i.addPoly([[o,4.82,l-.04],[o,4.82,l+.04],[a,5.26,l+.04],[a,5.26,l-.04]]);i.addBox(o,4.82,0,.09,.09,1.02),t.addBox(a,5.31,0,.22,.08,1.92),t.addBox(a,5.22,-.98,.14,.14,.12),t.addBox(a,5.22,.98,.14,.14,.12)}else{const r=e-n*.68,o=e+n*.42;for(const a of[-.46,.46])i.addBox(e-n*.06,4.41,a,1.28,.06,.07);i.addBox(r,4.44,0,.09,.08,1.02),t.addBox(o,4.52,0,.22,.07,1.88),t.addBox(o,4.46,-.96,.12,.12,.12),t.addBox(o,4.46,.96,.12,.12,.12)}}const Es=2.24,Qi=3.1,hr=1.34,ur=1.76,Ba=3.34,Ua=3.5,rd=.6,gv=.94,_v=Qi+.04,aa=1.522;function ji(i){return 1.5-.04*((i-2.1)/(3.45-2.1))}function ka(i){return 1.46+.04*((i-.84)/(2.1-.84))}function As(i,t,e,n,s,r,o){i.addPoly([[t,n,r],[e,n,r],[e,s,o],[t,s,o]]),i.addPoly([[e,n,-r],[t,n,-r],[t,s,-o],[e,s,-o]])}function jf(i,t,e){As(t,e-rd,e+rd,gv,_v,aa,aa),As(i,e-.36,e+.36,Es,Qi,aa+.012,aa+.012)}function od(i,t,e,n,s){const r=A=>t+e*A,o=(A,T,R,F,O,U,P)=>{const D=r(T),N=r(R);As(A,Math.min(D,N),Math.max(D,N),F,O,U,P)},a=[{x:r(0),pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:r(11.6),pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:r(13.1),pts:[[0,.82],[1.4,.86],[1.46,2.04],[1.32,3.24],[1.02,3.74],[0,3.82]]},{x:r(14),pts:[[0,.86],[1.26,.92],[1.34,1.88],[1.16,2.3],[.92,2.46],[0,2.5]]}];e===-1&&a.reverse(),$f(i.greenMb,a);const l=ka(hr)+.024,c=ka(ur)+.024;o(i.yellowMb,.15,11.55,hr,ur,l,c);const h=1.44+.026,d=1.46+.026;for(const A of[-1,1]){const T=[r(11.55),hr,A*l],R=[r(13.05),hr,A*h],F=[r(13.05),ur,A*d],O=[r(11.55),ur,A*c],U=e===1!=(A===1);i.yellowMb.addPoly(U?[R,T,O,F]:[T,R,F,O])}o(i.whiteMb,.15,11.55,Ba,Ua,ji(Ba)+.022,ji(Ua)+.022),i.whiteMb.addBox(r(13.74),.72,0,.58,.34,2.44),i.whiteMb.addBox(r(6.2),4.13,0,8.6,.22,1.8),i.yellowMb.addBox(r(13.72),1.62,0,.62,.5,2.52);const u=.16,f=.84,p=r(13.1+u*.9+.034),_=r(13.1+f*.9+.034),m=3.82+u*(2.5-3.82)+.024,g=3.74+u*(2.46-3.74)+.024,x=3.82+f*(2.5-3.82)+.024,M=3.74+f*(2.46-3.74)+.024,v=.86,S=.78,E=.035;for(const A of[-1,1]){const T=[_,x,A*E],R=[_,M,A*S],F=[p,g,A*v],O=[p,m,A*E],U=e===1==(A===1);i.glassMb.addPoly(U?[R,T,O,F]:[T,R,F,O])}const y=ji(Es)+.024,w=ji(Qi)+.024;jf(i.glassMb,i.yellowMb,r(1.35));for(const A of[3.11,4.91,6.71,8.51])o(i.glassMb,A-.66,A+.66,Es,Qi,y,w);o(i.glassMb,9.75,11.35,Es,Qi,y,w),n?(i.headMb.addBox(r(14.06),1.48,-.82,.12,.3,.3),i.headMb.addBox(r(14.06),1.48,.82,.12,.3,.3),i.headMb.addBox(r(13.06),3.74,0,.22,.26,.36)):(i.tailMb.addBox(r(14.06),1.48,-.82,.1,.26,.26),i.tailMb.addBox(r(14.06),1.48,.82,.1,.26,.26)),mv(i.whiteMb,i.yellowMb,r(5.6),e,s),Fa(i.bogieMb,r(3.2)),Fa(i.bogieMb,r(10.4))}function Sv(i,t,e){const n=ji(Es)+.024,s=ji(Qi)+.024;for(const a of[-4.75,4.75])jf(i,t,e+a);const r=.62;for(const a of[-6.28,6.28])As(i,e+a-r,e+a+r,Es,Qi,n,s);const o=.69;for(const a of[-2.85,-.95,.95,2.85])As(i,e+a-o,e+a+o,Es,Qi,n,s)}function Mv(i,t){const e=Ra*.5,n=[{x:t-e,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]},{x:t+e,pts:[[0,.8],[1.46,.84],[1.5,2.1],[1.46,3.45],[1.14,3.92],[0,4]]}];$f(i.greenMb,n),As(i.yellowMb,t-e+.08,t+e-.08,hr,ur,ka(hr)+.024,ka(ur)+.024),As(i.whiteMb,t-e+.08,t+e-.08,Ba,Ua,ji(Ba)+.022,ji(Ua)+.022),i.whiteMb.addBox(t-3.6,4.13,0,2.8,.22,1.66),i.whiteMb.addBox(t+3.6,4.13,0,2.8,.22,1.66),Sv(i.glassMb,i.yellowMb,t),Fa(i.bogieMb,t-4.8),Fa(i.bogieMb,t+4.8)}function Qf(i,t){const e=t?.coachCount??2,n=Math.max(fv,Math.min(pv,Math.round(e))),s=t?.frontPantographRaised??!0,r=t?.rearPantographRaised??!1,a=(2*Dl+n*Ra+(n+1)*to)*.5,l=1.5,c=new he,h=[],d=[],u=E=>(h.push(E),E),f=E=>(d.push(E),E),p={greenMb:new ut,whiteMb:new ut,yellowMb:new ut,glassMb:new ut,headMb:new ut,tailMb:new ut,bogieMb:new ut},_=a-Dl,m=-a+Dl;od(p,_,1,!0,s),od(p,m,-1,!1,r);let g=m;for(let E=0;E<n;E++){const y=g+to*.5;p.bogieMb.addBox(y,2.34,0,.56,2.74,2.26);const w=g+to+Ra*.5;Mv(p,w),g+=to+Ra}p.bogieMb.addBox(g+to*.5,2.34,0,.56,2.74,2.26);const x=le([{builder:p.greenMb,colorHex:tt.TRAIN_BODY_GREEN,thicknessScale:1.2,silhouette:!0},{builder:p.yellowMb,colorHex:tt.TRAIN_YELLOW,thicknessScale:1.25},{builder:p.whiteMb,colorHex:tt.WHITE,thicknessScale:1.15,maxDist:70},{builder:p.glassMb,colorHex:tt.SWIFT_GLASS,thicknessScale:1.1,maxDist:75},{builder:p.headMb,colorHex:tt.HEADLIGHT,thicknessScale:1.45},{builder:p.tailMb,colorHex:tt.SIGNAL_RED,thicknessScale:1.3},{builder:p.bogieMb,colorHex:tt.TRAIN_BOGIE,thicknessScale:1,maxDist:42}]);u(x.fill),x.hull&&u(x.hull),u(x.edges);const M=f(_n(0,i,!0));if(c.add(new _t(x.fill,M)),x.hull){const E=f(Na(16777215,i,{thicknessScale:1.1,perVertexColor:!0})),y=new _t(x.hull,E);y.renderOrder=1,c.add(y)}const v=f(Ce(16777215,i,{perInstanceColor:!0})),S=new _t(x.edges,v);return S.renderOrder=2,S.frustumCulled=!1,c.add(S),{root:c,halfLength:a,halfWidth:l,coachCount:n,dispose(){for(const E of h)E.dispose();for(const E of d)E.dispose()}}}const eo=Math.PI*.48,xv=1.9,vv=.65,Ev=.9,Tv=1.05,Av=-160,yv=-97,bv=-107,ad=23,Rv=83,wv=8,Cv=45,Pv=.43;class Iv{root=new he;shared;audio;debris;connectors=[];connectorMap=new Map;crosswalks=[];tutorialCompleted=!1;crosswalkSpawnBuf=[];trainHazardPool=[];activeTrainsBuf=[];updateResult;constructor(t,e,n){this.shared=t,this.audio=e,this.debris=n,this.updateResult={crashReason:null,showBrakeTutorial:!1,crosswalkSpawnZs:this.crosswalkSpawnBuf}}reset(t,e){for(let n=0;n<this.connectors.length;n++){const s=this.connectors[n];s&&this.cleanupConnector(s)}this.connectors.length=0,this.connectorMap.clear(),this.crosswalks.length=0,this.crosswalkSpawnBuf.length=0,this.activeTrainsBuf.length=0,this.tutorialCompleted=!1;for(let n=0;n<t.length;n++){const s=t[n];s&&this.registerPiece(s,e)}}markBrakeTutorialDone(){this.tutorialCompleted=!0}getConnectorRuntime(t){const e=this.connectorMap.get(t);return e?e.runtimeState:null}getActiveTrains(){return this.activeTrainsBuf}update(t,e,n,s,r,o,a,l,c,h){this.updateResult.crashReason=null,this.updateResult.showBrakeTutorial=!1,this.crosswalkSpawnBuf.length=0,this.activeTrainsBuf.length=0;for(let d=0;d<s.length;d++){const u=s[d];u!==void 0&&this.unregisterPiece(u)}for(let d=0;d<n.length;d++){const u=n[d];u&&this.registerPiece(u,r)}for(let d=0;d<this.crosswalks.length;d++){const u=this.crosswalks[d];if(!u||u.triggered)continue;const f=e-u.routeDist;f>-115&&f<-12&&(u.triggered=!0,this.crosswalkSpawnBuf.push(f))}for(let d=0;d<this.connectors.length;d++){const u=this.connectors[d];if(!u)continue;const f=u.spec,p=e-f.startDist+f.centerLocalZ;if(u.group.position.z=p,!this.tutorialCompleted&&f.isBrakeHazard&&p>-84&&p<-6&&(this.updateResult.showBrakeTutorial=!0),f.control==="SIGNALIZED"&&u.lightRig)if(f.signalFlashingAmber){const _=(h.beatIndex&1)===0?"yellow":"off";(u.nsPhase!==_||u.wePhase!==_)&&(u.nsPhase=_,u.wePhase=_,u.lightRig.setPhases(_,_))}else this.updateTrafficLights(u,h);else f.connectorKind==="RAILWAY"&&this.updateRailway(u,p,t,o,a,l,c,h);if(u.runtimeState.nsPhase=u.nsPhase,u.runtimeState.wePhase=u.wePhase,u.runtimeState.railwayPhase=u.railwayPhase,u.runtimeState.trainActive=u.trainLaunched&&!u.trainFinished,u.trainRig&&u.trainLaunched&&!u.trainFinished){const _=this.activeTrainsBuf.length;let m=this.trainHazardPool[_];m||(m={x:0,z:0,halfLength:0,halfWidth:0,vx:0,dir:1},this.trainHazardPool.push(m)),m.x=u.trainX,m.z=p,m.halfLength=u.trainRig.halfLength,m.halfWidth=u.trainRig.halfWidth,m.vx=u.trainDir*u.trainSpeedMs,m.dir=u.trainDir,this.activeTrainsBuf.push(m)}}return this.updateResult}registerPiece(t,e){if(t.kind==="road"){this.registerRoadCrosswalks(t);return}const n=-t.southApron,s=-(t.southApron+t.crossHalfZ*2);if(t.crosswalkSouth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(n+6.5),triggered:!1}),t.crosswalkNorth&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-(s-6.5),triggered:!1}),t.connectorKind==="SEAMLESS_PARKING")return;const r=e.getChunk(t.id),o=new he;this.root.add(o);const a=t.railwayInitialState??"open",l=a==="closed"?"closed":"open",c=a==="closing",h=a==="closed"?0:eo,d=r?.railwayRig?.curbX??Math.max(Jt[t.arms.S].curbX,Jt[t.arms.N].curbX);let u;const f=Math.random()<.5?1:-1;let p=-f*95;const _=t.railwayTrainSpeedMs>0?t.railwayTrainSpeedMs:26+Math.random()*7;let m=!0;if(t.connectorKind==="RAILWAY"&&a!=="open"){const x=t.railwayTrainCoaches>0?t.railwayTrainCoaches:2;u=Qf(this.shared,{coachCount:x,frontPantographRaised:!0,rearPantographRaised:x>=5}),p=-f*(d+u.halfLength+ad),u.root.position.set(p,0,0),u.root.rotation.y=f===1?0:Math.PI,u.root.visible=!1,m=!1,o.add(u.root)}const g={spec:t,group:o,lightRig:r?.lightRig,nsPhase:"green",wePhase:"red",lightPhaseOffset:Math.floor(Math.random()*t.signalCycleBeats),railwayRig:r?.railwayRig,railwayCurbX:d,railwayPhase:l,railwayCloseArmed:c,railwayPhaseTimer:0,gateAngle:h,southLeftGateBroken:!1,southRightGateBroken:!1,northLeftGateBroken:!1,northRightGateBroken:!1,trainRig:u,trainX:p,trainDir:f,trainSpeedMs:_,trainBaseSpeedMs:_,trainTargetMarginSec:!t.isBrakeHazard&&Math.random()<Pv?.43+Math.random()*.34:-(.13+Math.random()*.31),trainLaunched:!1,trainFinished:m,lastPingBeat:-1,runtimeState:{connectorId:t.id,nsPhase:"green",wePhase:"red",signalFlashingAmber:t.signalFlashingAmber,railwayPhase:l,trainActive:!1}};this.connectors.push(g),this.connectorMap.set(t.id,g)}registerRoadCrosswalks(t){for(let e=0;e<t.midblockCrosswalkLocalZs.length;e++){const n=t.midblockCrosswalkLocalZs[e];n!==void 0&&this.crosswalks.push({pieceId:t.id,routeDist:t.startDist-n,triggered:!1})}}unregisterPiece(t){for(let s=this.crosswalks.length-1;s>=0;s--)this.crosswalks[s]?.pieceId===t&&this.crosswalks.splice(s,1);const e=this.connectorMap.get(t);if(!e)return;this.connectorMap.delete(t);const n=this.connectors.indexOf(e);n!==-1&&this.connectors.splice(n,1),this.cleanupConnector(e)}updateTrafficLights(t,e){if(!t.lightRig)return;const n=Math.max(8,t.spec.signalCycleBeats),s=Math.floor(n*.5),r=(e.beatIndex+t.lightPhaseOffset)%n;let o="green",a="red";r<s-2?(o="green",a="red"):r===s-2?(o="yellow",a="red"):r===s-1?(o="red",a="red_yellow"):r<n-2?(o="red",a="green"):r===n-2?(o="red",a="yellow"):(o="red_yellow",a="red"),(t.nsPhase!==o||t.wePhase!==a)&&(t.nsPhase=o,t.wePhase=a,t.lightRig.setPhases(o,a))}updateRailway(t,e,n,s,r,o,a,l){const c=t.railwayRig;if(c){if(t.railwayPhase==="open"?t.railwayCloseArmed&&e>Av&&(t.railwayCloseArmed=!1,t.railwayPhase="pre_warning",t.railwayPhaseTimer=0):t.railwayPhase==="pre_warning"?(t.railwayPhaseTimer+=n,t.railwayPhaseTimer>=xv&&(t.railwayPhase="closing",t.railwayPhaseTimer=0)):t.railwayPhase==="closing"?(t.gateAngle=Math.max(0,t.gateAngle-n*Ev),this.applyUnbrokenGateAngle(t,t.gateAngle),t.gateAngle<=.004&&(t.gateAngle=0,this.applyUnbrokenGateAngle(t,0),t.railwayPhase="closed",t.railwayPhaseTimer=0)):t.railwayPhase==="opening"?(t.gateAngle=Math.min(eo,t.gateAngle+n*Tv),this.applyUnbrokenGateAngle(t,t.gateAngle),t.gateAngle>=eo-.004&&(t.gateAngle=eo,this.applyUnbrokenGateAngle(t,eo),t.railwayPhase="post_warning",t.railwayPhaseTimer=0)):t.railwayPhase==="post_warning"&&(t.railwayPhaseTimer+=n,t.railwayPhaseTimer>=vv&&(t.railwayPhase="open",t.railwayPhaseTimer=0)),t.trainRig&&!t.trainFinished){if(!t.trainLaunched&&(t.railwayPhase==="closed"&&e>yv||t.railwayPhase==="closing"&&t.gateAngle<.3&&e>bv)){const d=t.railwayCurbX+ad,u=t.railwayCurbX+Rv;let f=-t.trainDir*d;if(e<-8&&a>10.5){const p=Math.abs(e)/a,_=Math.max(.7,p+t.trainTargetMarginSec),m=s-t.trainDir*(t.trainBaseSpeedMs*_),g=Math.max(d,Math.min(u,-m*t.trainDir));f=-t.trainDir*g}t.trainX=f-t.trainDir*t.trainRig.halfLength,t.trainSpeedMs=t.trainBaseSpeedMs,t.trainRig.root.position.x=t.trainX,t.trainRig.root.visible=!0,t.trainLaunched=!0}if(t.trainLaunched){const h=t.trainX+t.trainDir*t.trainRig.halfLength;if(-h*t.trainDir-t.railwayCurbX>7&&e<-8&&a>11){const f=Math.abs(e)/a,p=Math.max(.45,f+t.trainTargetMarginSec),_=(s-h)*t.trainDir;if(_>5){const m=_/p,g=t.trainBaseSpeedMs*.81,x=t.trainBaseSpeedMs*1.19,M=Math.max(g,Math.min(x,m));t.trainSpeedMs+=(M-t.trainSpeedMs)*Math.min(1,n*3.1)}}t.trainX+=t.trainDir*t.trainSpeedMs*n,t.trainRig.root.position.x=t.trainX;const u=t.trainX*t.trainDir;t.railwayPhase==="closed"&&u>t.trainRig.halfLength+t.railwayCurbX+wv&&(t.railwayPhase="opening",t.railwayPhaseTimer=0),u>t.trainRig.halfLength+t.railwayCurbX+Cv?(t.trainFinished=!0,t.trainRig.root.visible=!1):Vf(s,r,o,Gt.PLAYER_HALF_WIDTH-.1,Gt.PLAYER_HALF_LENGTH-.12,t.trainX,e,t.trainRig.halfLength-.05,t.trainRig.halfWidth-.03)&&(this.updateResult.crashReason="TRAIN")}}if(t.railwayPhase!=="open"){const h=l.beatIndex%2===0;c.setLamps(h,!h),e>-72&&e<5&&t.lastPingBeat!==l.beatIndex&&(t.lastPingBeat=l.beatIndex,l.beatIndex%2===0&&this.audio.playRailwayPing())}else c.setLamps(!1,!1);if(a>1.5){let h=!1;const d=c.gatePivotX,u=c.gateArmLength,f=e+c.southGateLocalZ,p=e+c.northGateLocalZ,_=(m,g,x,M)=>m||Math.abs(x)>Gt.PLAYER_HALF_LENGTH+.65?m:this.doesSwiftHitBarrierArm(g,d,u,t.gateAngle,x,s,r,o)?(h=!0,c.root.remove(M),this.debris.launchDetachedObject(M,-g*d,1.08,x,-g*(4.5+Math.random()*5),6.5+Math.random()*3.5,-a*.72),!0):!1;t.southLeftGateBroken=_(t.southLeftGateBroken,1,f,c.southLeftGatePivot),t.southRightGateBroken=_(t.southRightGateBroken,-1,f,c.southRightGatePivot),t.northLeftGateBroken=_(t.northLeftGateBroken,1,p,c.northLeftGatePivot),t.northRightGateBroken=_(t.northRightGateBroken,-1,p,c.northRightGatePivot),h&&this.audio.playBarrierSnap()}}}applyUnbrokenGateAngle(t,e){const n=t.railwayRig;n&&(t.southLeftGateBroken||(n.southLeftGatePivot.rotation.z=e),t.southRightGateBroken||(n.southRightGatePivot.rotation.z=-e),t.northLeftGateBroken||(n.northLeftGatePivot.rotation.z=e),t.northRightGateBroken||(n.northRightGatePivot.rotation.z=-e))}doesSwiftHitBarrierArm(t,e,n,s,r,o,a,l){const c=Math.cos(s),h=Math.sin(s),d=-t*e,u=1.08,f=n,p=.07,_=t===1?d:d-f*c,m=t===1?d+f*c:d;return this.doesBoxSliceHitArm(t,d,u,f,p,_,m,c,h,r,o,a,l,.17,-.22,.02,1.8)||this.doesBoxSliceHitArm(t,d,u,f,p,_,m,c,h,r,o,a,l,.8,-1.55,.95,1.48)||this.doesBoxSliceHitArm(t,d,u,f,p,_,m,c,h,r,o,a,l,.86,-1.92,1.92,1.04)}doesBoxSliceHitArm(t,e,n,s,r,o,a,l,c,h,d,u,f,p,_,m,g){const M=_-.06,v=m+.06;let S=(-p-h*f)/u,E=(p-h*f)/u;if(Math.abs(f)<1e-4){const F=-h*u;if(F<M||F>v)return!1}else if(f>0){const F=(M+h*u)/f,O=(v+h*u)/f;F>S&&(S=F),O<E&&(E=O)}else{const F=(v+h*u)/f,O=(M+h*u)/f;F>S&&(S=F),O<E&&(E=O)}if(S>E)return!1;const y=Math.max(o,d+S),w=Math.min(a,d+E);if(y>w)return!1;const T=Math.max(0,Math.min(s,t*((t===1?y:w)-e)/Math.max(l,.001)));return n+T*c-r<=g}cleanupConnector(t){t.group.parent===this.root&&this.root.remove(t.group),t.trainRig&&t.trainRig.dispose()}}const Lv=1.15;function ws(i,t=Lv){const e=new pe().makeScale(t,t,t),n=i.map(r=>({...r,matrix:r.matrix?e.clone().multiply(r.matrix):e})),s=le(n);return s.hull?.dispose(),{fill:s.fill,edges:s.edges}}function t0(){const i=new ut,t=.013,e=[0,t,-.165],n=[0,-t,-.165],s=[-.128,t,.118],r=[-.044,t,.136],o=[.044,t,.136],a=[.128,t,.118],l=[-.128,-t,.118],c=[-.044,-t,.136],h=[.044,-t,.136],d=[.128,-t,.118];i.addPoly([e,s,r,o,a]).addPoly([n,d,h,c,l]).addPoly([n,l,s,e]).addPoly([d,n,e,a]);const u=new ut,f=[[-.136,.122],[-.048,.146],[.048,.146],[.136,.122]],p=[[-.144,.158],[-.052,.184],[.052,.184],[.144,.158]],_=.026;for(let M=0;M<3;M++){const v=f[M],S=f[M+1],E=p[M],y=p[M+1],w=[v[0],_,v[1]],A=[S[0],_,S[1]],T=[y[0],_,y[1]],R=[E[0],_,E[1]],F=[v[0],-_,v[1]],O=[S[0],-_,S[1]],U=[y[0],-_,y[1]],P=[E[0],-_,E[1]];u.addPoly([w,R,T,A]).addPoly([F,O,U,P]).addPoly([P,U,T,R]).addPoly([F,w,A,O]),M===0&&u.addPoly([F,P,R,w]),M===2&&u.addPoly([O,A,T,U])}const m=new ut().addCylinderY(0,.022,-.062,.032,.032,.016,8).addCylinderY(-.048,.022,.034,.035,.035,.016,8).addCylinderY(.048,.022,.042,.034,.034,.016,8).addCylinderY(-.004,.022,.092,.032,.032,.016,8),g=new ut,x=(M,v,S)=>{g.addPoly([[M,.028,v-S],[M-S*.65,.028,v],[M,.028,v+S],[M+S*.65,.028,v]]).addPoly([[M,.028-.006,v-S],[M+S*.65,.028-.006,v],[M,.028-.006,v+S],[M-S*.65,.028-.006,v]])};return x(.028,-.005,.024),x(-.056,.095,.022),ws([{builder:i,colorHex:tt.FOOD_CHEESE,thicknessScale:1.35},{builder:u,colorHex:tt.FOOD_CRUST,thicknessScale:1.5},{builder:m,colorHex:tt.FOOD_RED,thicknessScale:1.55},{builder:g,colorHex:tt.FOOD_LETTUCE,thicknessScale:1.35}])}function e0(){const i=new ut().addCylinderY(0,-.072,0,.118,.108,.042,8).addDomeY(0,.044,0,.122,.078,.122,2,8,1),t=new ut().addCylinderY(0,-.028,0,.128,.128,.044,8),e=new ut,n=.168,s=.009,r=-.005,o=[n,s,0],a=[0,s,-n],l=[-n,s,0],c=[0,s,n],h=[n,r,0],d=[0,r,-n],u=[-n,r,0],f=[0,r,n];e.addPoly([o,a,l,c]).addPoly([f,u,d,h]).addPoly([h,d,a,o]).addPoly([d,u,l,a]).addPoly([u,f,c,l]).addPoly([f,h,o,c]);const p=new ut,_=.024,m=.012,g=12,x=[],M=[];for(let E=0;E<g;E++){const y=E/g*Math.PI*2,w=E%2===0?.146:.106;x.push([Math.cos(y)*w,_,Math.sin(y)*w]),M.push([Math.cos(y)*w,m,Math.sin(y)*w])}for(let E=0;E<g;E++){const y=(E+1)%g;p.addPoly([M[y],M[E],x[E],x[y]])}for(let E=0;E<g;E++){const y=(E+1)%g;p.addPoly([[0,_,0],x[y],x[E]],[!1,!0,!1]),p.addPoly([[0,m,0],M[E],M[y]],[!1,!0,!1])}const v=new ut().addCylinderY(0,.034,0,.118,.118,.018,8),S=new ut().addBox(0,.124,0,.018,.008,.028).addBox(-.048,.112,-.028,.018,.008,.026).addBox(.048,.112,-.026,.018,.008,.026).addBox(-.042,.11,.038,.018,.008,.026).addBox(.044,.11,.036,.018,.008,.026);return ws([{builder:i,colorHex:tt.FOOD_CRUST,thicknessScale:1.4},{builder:t,colorHex:tt.FOOD_MEAT,thicknessScale:1.45},{builder:e,colorHex:tt.FOOD_CHEESE,thicknessScale:1.6},{builder:p,colorHex:tt.FOOD_LETTUCE,thicknessScale:1.45},{builder:v,colorHex:tt.FOOD_RED,thicknessScale:1.4},{builder:S,colorHex:tt.FOOD_RICE,thicknessScale:1.35}])}function n0(){const i=new ut,t=.064,e=.036,n=.094,s=.05,r=-.115,o=.042,a=.072,l=[-t,r,e],c=[t,r,e],h=[t,r,-e],d=[-t,r,-e],u=[-n,o,s],f=[n,o,s],p=[n,a,-s],_=[-n,a,-s];i.addPoly([l,c,f,u]).addPoly([h,d,_,p]).addPoly([c,h,p,f]).addPoly([d,l,u,_]).addPoly([d,h,c,l]);const m=new ut().addBox(-.064,.088,-.014,.022,.14,.022).addBox(-.04,.11,.014,.022,.175,.022).addBox(-.014,.122,-.016,.022,.195,.022).addBox(.012,.118,.015,.022,.19,.022).addBox(.038,.105,-.012,.022,.17,.022).addBox(.062,.086,.012,.022,.135,.022).addPoly([[0,-.005,.048],[-.028,-.038,.045],[0,-.072,.042],[.028,-.038,.045]]);return ws([{builder:i,colorHex:tt.FOOD_RED,thicknessScale:1.5},{builder:m,colorHex:tt.FOOD_CHEESE,thicknessScale:1.4}])}function Dv(){const i=new ut().addBox(-.042,0,-.01,.026,.21,.026).addBox(-.012,.018,.024,.026,.23,.026).addBox(.022,-.012,-.022,.026,.19,.026).addBox(.046,.01,.014,.026,.2,.026);return ws([{builder:i,colorHex:tt.FOOD_CHEESE,thicknessScale:1.45}])}function i0(){const i=new ut().addCylinderY(0,0,0,.112,.112,.112,8),t=new ut().addCylinderY(0,0,0,.098,.098,.122,8),e=new ut().addBox(-.018,0,0,.046,.134,.056),n=new ut().addBox(.026,0,.008,.038,.134,.044);return ws([{builder:i,colorHex:tt.FOOD_NORI,thicknessScale:1.5},{builder:t,colorHex:tt.FOOD_RICE,thicknessScale:1.4},{builder:e,colorHex:tt.FOOD_SALMON,thicknessScale:1.6},{builder:n,colorHex:tt.FOOD_LETTUCE,thicknessScale:1.5}],1.25)}function s0(){const i=new ut().addBox(0,-.026,0,.094,.062,.185),t=new ut,e=.058,n=[[-.125,-.012],[-.088,.024],[0,.036],[.088,.024],[.125,-.012]],s=.022;for(let a=0;a<n.length-1;a++){const l=n[a],c=n[a+1],h=[-e,l[1]+s,l[0]],d=[e,l[1]+s,l[0]],u=[e,c[1]+s,c[0]],f=[-e,c[1]+s,c[0]],p=[-e,l[1],l[0]],_=[e,l[1],l[0]],m=[e,c[1],c[0]],g=[-e,c[1],c[0]];t.addPoly([h,f,u,d]).addPoly([p,_,m,g]).addPoly([p,g,f,h]).addPoly([_,d,u,m]),a===0&&t.addPoly([p,h,d,_]),a===n.length-2&&t.addPoly([g,m,u,f])}const r=new ut;for(const a of[-.068,0,.068]){const l=a===0?.06:.051;r.addPoly([[-e*.85,l,a-.018],[e*.85,l,a+.014],[e*.85,l,a+.024],[-e*.85,l,a-.008]])}const o=new ut().addBox(0,.002,0,.128,.126,.036);return ws([{builder:i,colorHex:tt.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:tt.FOOD_SALMON,thicknessScale:1.55},{builder:r,colorHex:tt.FOOD_RICE,thicknessScale:1.35},{builder:o,colorHex:tt.FOOD_NORI,thicknessScale:1.5}],1.25)}function r0(){const i=new ut().addCylinderY(0,-.085,0,.086,.072,.155,8),t=new ut().addCylinderY(0,.065,0,.094,.084,.15,8),e=new ut().addBox(-.024,.16,-.018,.058,.068,.056).addBox(.028,.152,.022,.052,.058,.048),n=new ut().addBox(.026,.172,-.022,.058,.072,.054).addBox(-.036,.155,.028,.05,.062,.048),s=new ut().addBox(0,.175,.012,.048,.046,.046);return ws([{builder:i,colorHex:tt.FOOD_RICE,thicknessScale:1.4},{builder:t,colorHex:tt.FOOD_CRUST,thicknessScale:1.45},{builder:e,colorHex:tt.FOOD_MEAT,thicknessScale:1.45},{builder:n,colorHex:tt.FOOD_LETTUCE,thicknessScale:1.45},{builder:s,colorHex:tt.FOOD_RED,thicknessScale:1.45}])}const Nv=[{skin:16767943,hairOptions:[15914364,13211228,8213304,14706740]},{skin:16040607,hairOptions:[15254632,11895118,7227184,13916972]},{skin:14460284,hairOptions:[9724478,6504750,4932431]},{skin:12748378,hairOptions:[7227443,5716780,4669773]},{skin:10052160,hairOptions:[5848109,4603980]},{skin:8014898,hairOptions:[5388330,4538443]}],Ov=[tt.COURIER_UBER,tt.COURIER_PYSZNE,tt.COURIER_WOLT],ld=["mohawk","cap","buzz","parted"],Fv=["pizza","burger_fries","sushi","kebab"],Bv=new et(0,-1,0),o0=new et(1,1,1),Ha=new et,cd=new mi,mo=new bs,Ol=new et,hd=new et,a0=.52;let Fl=null;const ud=new WeakMap;function Uv(i){const t=ud.get(i);if(t!==void 0)return t;const e={fill:_n(0,i,!0),edges:Ce(16777215,i,{perInstanceColor:!0,thicknessScale:1.25,kickWeight:1.15})};return ud.set(i,e),e}function qe(i){return{builder:i,geometry:i.build()}}function qn(i){const t=Math.floor(Math.random()*i.length);return i[t]??i[0]}function kv(i){const t=Math.floor(Math.random()*i.length),e=1+Math.floor(Math.random()*(i.length-1)),n=(t+e)%i.length;return[i[t]??i[0],i[n]??i[1]]}function la(){const i=ni(),t=qn(Nv);return{skinColor:t.skin,hairColor:qn(t.hairOptions),shirtColor:qn(i.kukuShirt),pantsColor:qn(i.kukuPants),shoeColor:qn(i.kukuAccent),capColor:qn(i.kukuAccent)}}function Hv(){return new ut().addBox(0,0,0,.24,.055,.88).addBox(0,.055,.43,.11,.045,.17).addBox(0,.055,-.43,.11,.11,.13)}function Gv(){return new ut().addCylinderY(0,0,0,.025,.032,.92,8).addCylinderX(0,.455,0,.02,.52,8).addCylinderX(-.22,.455,0,.03,.12,8).addCylinderX(.22,.455,0,.03,.12,8).addBox(0,.48,-.02,.085,.032,.058)}function Wv(){return new ut().addCylinderX(0,0,0,.105,.062,10)}function zv(){return new ut().addBox(0,0,0,.072,.052,.06)}function Vv(){return new ut().addBox(0,0,0,.13,.66,.14)}function Xv(){return new ut().addBox(0,0,0,.115,.095,.23)}function Yv(){return new ut().addBox(0,.02,0,.4,.46,.22).addBox(0,-.23,0,.34,.1,.195).addBox(0,.265,.02,.2,.06,.16)}function Kv(){return new ut().addBox(0,0,0,.095,a0,.095).addBox(0,-.3,0,.078,.072,.078)}function ys(i,t,e,n,s,r,o,a=!1){const c=o*.5,h=[],d=[];for(let u=0;u<7;u++){const f=Math.PI*.5-u/7*Math.PI*2,p=Math.cos(f),_=Math.sin(f);h.push([t+p*r,e-c,n+_*r]),d.push([t+p*s,e+c,n+_*s])}for(let u=0;u<7;u++){const f=(u+1)%7;i.addPoly([h[u],h[f],d[f],d[u]],[!0,!0,!a,!0])}a||i.addPoly(d),i.addPoly([...h].reverse())}function l0(i,t,e,n,s,r,o,a=3,l=!1){const h=[];for(let d=0;d<=a;d++){const f=d/a*Math.PI*.47,p=Math.cos(f),_=e+Math.sin(f)*r,m=[];for(let g=0;g<7;g++){const x=Math.PI*.5-g/7*Math.PI*2;m.push([t+Math.cos(x)*s*p,_,n+Math.sin(x)*o*p])}h.push(m)}for(let d=0;d<a;d++){const u=h[d],f=h[d+1],p=d===0&&!l,_=d===a-1;for(let m=0;m<7;m++){const g=(m+1)%7;i.addPoly([u[m],u[g],f[g],f[m]],[p,!0,_,!0])}}i.addPoly(h[a])}function Zv(){const i=new ut;return ys(i,0,-.14,0,.056,.062,.08),ys(i,0,0,0,.118,.1,.22),i.addBox(0,-.01,-.108,.032,.044,.034),i}function qv(){const i=new ut;return ys(i,0,-.14,0,.056,.062,.08),ys(i,0,-.025,0,.113,.1,.17,!0),i.addBox(0,-.01,-.108,.032,.044,.034),i}function Jv(){const i=new ut;ys(i,0,-.14,0,.052,.058,.08);const t=7,e=-.105,n=.082,s=.078,r=.094,o=[],a=[];for(let l=0;l<t;l++){const c=Math.PI*.5-l/t*Math.PI*2,h=Math.cos(c),d=Math.sin(c);o.push([h*s,e,d*s]),a.push([h*r,n,d*r])}for(let l=0;l<t;l++){const c=(l+1)%t,h=l===3||l===4,d=c===3||c===4;i.addPoly([o[l],o[c],a[c],a[l]],[!0,d,!1,h])}return i.addPoly([...o].reverse()),i.addBox(0,-.02,-.092,.03,.042,.032),i}function $v(){const i=new ut,t=.132,e=.105,n=.142,s=-.008,r=-.01,o=12,a=[[.82,-.14],[1.06,.06],[1.04,.42],[.78,.78],[.36,.96]],l=[];for(let g=0;g<a.length;g++){const[x,M]=a[g],v=s+M*e,S=[];for(let E=0;E<o;E++){const y=E/o*Math.PI*2;S.push([Math.cos(y)*t*x,v,r+Math.sin(y)*n*x])}l.push(S)}for(let g=0;g<l.length-1;g++){const x=l[g],M=l[g+1];for(let v=0;v<o;v++){const S=(v+1)%o;i.addPoly([x[v],x[S],M[S],M[v]])}}const c=l[l.length-1];i.addPoly(c),i.addPoly([...l[0]].reverse());const h=.103,d=.096,u=-.02,f=-.112,p=[4,5,6,0,1,2,3],_=[],m=[];for(let g=0;g<p.length;g++){const x=p[g],M=Math.PI*.5-x/7*Math.PI*2,v=Math.cos(M),S=Math.sin(M),E=g===0||g===p.length-1?.022:0;_.push([v*d,f+E,.01+S*d]),m.push([v*h,u,.01+S*h])}for(let g=0;g<p.length-1;g++)i.addPoly([_[g],_[g+1],m[g+1],m[g]]);return i}function jv(){return new ut().addBox(0,.03,0,.064,.036,.21).addCylinderY(0,.095,-.08,.012,.034,.13,6).addCylinderY(0,.11,-.015,.012,.038,.155,6).addCylinderY(0,.1,.05,.012,.036,.14,6).addCylinderY(0,.075,.1,.012,.03,.1,6)}function Qv(){const i=new ut,t=.129,e=-.042,n=.014;return ys(i,0,(e+n)*.5,0,t,t-.002,n-e,!0),l0(i,0,n,0,t,.092,t,3,!0),i.addBox(0,e+.012,-.178,.19,.018,.12),i.addBox(0,n+.098,0,.026,.016,.026),i}function tE(){const i=new ut,t=.127,e=-.042,n=.008;return ys(i,0,(e+n)*.5,0,t,t-.003,n-e,!0),l0(i,0,n,0,t,.076,t,3,!0),i}function eE(){return new ut().addBox(-.072,.02,.005,.112,.095,.25).addBox(.072,.01,.005,.112,.085,.25).addBox(0,-.055,.112,.225,.15,.068).addBox(-.045,.01,-.115,.115,.07,.055)}function nE(){return new ut().addBox(0,0,0,.3,.38,.15).addBox(0,-.07,.09,.24,.17,.055).addBox(0,.205,0,.1,.04,.04)}function iE(){const i=new ut().addBox(0,0,0,.46,.5,.42).addBox(0,.245,0,.48,.048,.44).addBox(-.24,-.08,0,.03,.2,.22).addBox(.24,-.08,0,.03,.2,.22),t=.216;return i.addPoly([[0,-.11,t],[.11,0,t],[0,.11,t],[-.11,0,t]]),i}function sE(){return Fl===null&&(Fl={scooterDeck:qe(Hv()),scooterHandlebar:qe(Gv()),scooterWheel:qe(Wv()),scooterLamp:qe(zv()),leg:qe(Vv()),shoe:qe(Xv()),torso:qe(Yv()),arm:qe(Kv()),headStandard:qe(Zv()),headCapped:qe(qv()),headBroccoli:qe(Jv()),hairBroccoli:qe($v()),hairMohawk:qe(jv()),hairCap:qe(Qv()),hairBuzz:qe(tE()),hairParted:qe(eE()),backpackCasual:qe(nE()),backpackThermal:qe(iE()),foodPizzaSlice:t0(),foodBurger:e0(),foodFriesBox:n0(),foodFryCluster:Dv(),foodSushiMaki:i0(),foodSushiNigiri:s0(),foodKebabRollo:r0()}),Fl}function vn(i,t,e,n=0,s=0,r=0){return Ha.set(i,t,e),cd.set(n,s,r),mo.setFromEuler(cd),new pe().compose(Ha,mo,o0)}function dd(i,t,e,n){const s=n[0]-i,r=n[1]-t,o=n[2]-e,a=Math.hypot(s,r,o);return Ha.set((i+n[0])*.5,(t+n[1])*.5,(e+n[2])*.5),a>1e-4?(hd.set(s/a,r/a,o/a),mo.setFromUnitVectors(Bv,hd),Ol.set(1,a/a0,1)):(mo.identity(),Ol.copy(o0)),new pe().compose(Ha,mo,Ol)}function rE(i,t){switch(t){case"broccoli":return i.hairBroccoli;case"mohawk":return i.hairMohawk;case"cap":return i.hairCap;case"buzz":return i.hairBuzz;case"parted":return i.hairParted}}function ca(i,t,e,n){const{appearance:s,xOffset:r,zOffset:o,torsoPitch:a,torsoRoll:l,hairStyle:c}=n,h=r-.088,d=o-.045,u=r+.088,f=o+.055,p=.55,_=.212;i.push({builder:t.leg.builder,colorHex:s.pantsColor,matrix:vn(h,p,d)},{builder:t.leg.builder,colorHex:s.pantsColor,matrix:vn(u,p,f)},{builder:t.shoe.builder,colorHex:s.shoeColor,matrix:vn(h,_,d-.04)},{builder:t.shoe.builder,colorHex:s.shoeColor,matrix:vn(u,_,f-.04)}),e.push({geometry:t.leg.geometry,color:s.pantsColor,offsetX:h,offsetY:p,offsetZ:d},{geometry:t.leg.geometry,color:s.pantsColor,offsetX:u,offsetY:p,offsetZ:f});const m=1.155;i.push({builder:t.torso.builder,colorHex:s.shirtColor,matrix:vn(r,m,o,a,0,l)}),e.push({geometry:t.torso.geometry,color:s.shirtColor,offsetX:r,offsetY:m,offsetZ:o});const g=Math.sin(a)*.22,x=-Math.sin(l)*.22,M=m+.21;i.push({builder:t.arm.builder,colorHex:s.shirtColor,matrix:dd(r-.225+x,M,o+g,n.leftHandTarget)},{builder:t.arm.builder,colorHex:s.shirtColor,matrix:dd(r+.225+x,M,o+g,n.rightHandTarget)});const v=c==="broccoli"?t.headBroccoli:c==="mohawk"?t.headStandard:t.headCapped,S=r-Math.sin(l)*.36,E=1.575,y=o+Math.sin(a)*.36;i.push({builder:v.builder,colorHex:s.skinColor,matrix:vn(S,E,y,a*.5,0,l*.5)}),e.push({geometry:v.geometry,color:s.skinColor,offsetX:S,offsetY:E,offsetZ:y});const w=rE(t,c),A=c==="cap"?s.capColor:s.hairColor,T=c==="broccoli"?E+.085:E+.09,R=c==="broccoli"?y-.01:y;if(i.push({builder:w.builder,colorHex:A,matrix:vn(S,T,R,a*.5,0,l*.5)}),e.push({geometry:w.geometry,color:A,offsetX:S,offsetY:T,offsetZ:R}),n.casualBackpackColor!==void 0){const O=o+.195+Math.sin(a)*.08;i.push({builder:t.backpackCasual.builder,colorHex:n.casualBackpackColor,matrix:vn(r,1.18,O,a,0,l)}),e.push({geometry:t.backpackCasual.geometry,color:n.casualBackpackColor,offsetX:r,offsetY:1.18,offsetZ:O})}if(n.thermalBackpackColor!==void 0){const O=o+.33+Math.sin(a)*.1;i.push({builder:t.backpackThermal.builder,colorHex:n.thermalBackpackColor,matrix:vn(r,1.24,O,a,0,l)}),e.push({geometry:t.backpackThermal.geometry,color:n.thermalBackpackColor,offsetX:r,offsetY:1.24,offsetZ:O})}}function oE(i,t,e,n,s){const r=(o,a,l,c)=>{i.push({geometry:o.fill,color:tt.FOOD_CHEESE,offsetX:a,offsetY:l,offsetZ:c,isFood:!0,sdfAsset:o})};switch(e){case"pizza":{for(let o=0;o<6;o++){const a=o/6*Math.PI*2;r(t.foodPizzaSlice,Math.cos(a)*.18,n+(o%3-1)*.12,s+Math.sin(a)*.16)}break}case"burger_fries":{r(t.foodBurger,-.16,n+.12,s-.08),r(t.foodBurger,.16,n-.08,s+.08),r(t.foodFriesBox,.05,n+.15,s+.06),r(t.foodFriesBox,-.14,n-.1,s+.06),r(t.foodFryCluster,.18,n+.06,s-.08),r(t.foodFryCluster,-.06,n+.02,s-.12);break}case"sushi":{for(let o=0;o<3;o++)r(t.foodSushiMaki,(o-1)*.16,n+.1,s-.08+o*.08);for(let o=0;o<3;o++)r(t.foodSushiNigiri,(1-o)*.16,n-.08,s+.1-o*.06);break}case"kebab":{for(let o=0;o<5;o++){const a=o/5*Math.PI*2;r(t.foodKebabRollo,Math.cos(a)*.18,n+(o%3-1)*.11,s+Math.sin(a)*.15)}break}}}function go(i,t){const e=sE(),n=Uv(t),s=new he,r=[],o=[],a=ni(),l=qn(a.kukuScooter),c=a.npcWheel,h=[0,.135,.03],d=[0,.62,-.42],u=[0,.105,-.48],f=[0,.105,.5];r.push({builder:e.scooterDeck.builder,colorHex:l,matrix:vn(h[0],h[1],h[2])},{builder:e.scooterHandlebar.builder,colorHex:l,matrix:vn(d[0],d[1],d[2],.14,0,0)},{builder:e.scooterLamp.builder,colorHex:tt.HEADLIGHT,matrix:vn(0,.99,-.405)},{builder:e.scooterWheel.builder,colorHex:c,matrix:vn(u[0],u[1],u[2])},{builder:e.scooterWheel.builder,colorHex:c,matrix:vn(f[0],f[1],f[2])}),o.push({geometry:e.scooterDeck.geometry,color:l,offsetX:h[0],offsetY:h[1],offsetZ:h[2]},{geometry:e.scooterHandlebar.geometry,color:l,offsetX:d[0],offsetY:d[1],offsetZ:d[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:u[0],offsetY:u[1],offsetZ:u[2]},{geometry:e.scooterWheel.geometry,color:c,offsetX:f[0],offsetY:f[1],offsetZ:f[2]});const p=[-.22,1.07,-.355],_=[.22,1.07,-.355];let m=1,g;if(i==="broccoli"){const S=Math.random()<.45;ca(r,e,o,{xOffset:0,zOffset:.04,torsoPitch:-.07,torsoRoll:0,hairStyle:"broccoli",appearance:la(),leftHandTarget:p,rightHandTarget:_,...S?{casualBackpackColor:qn(a.kukuAccent)}:{}})}else if(i==="drunk_duo"){m=2;const[S,E]=kv(ld),y=Math.random()<.5?-1:1,w=Math.random()<.5,A=-.09;ca(r,e,o,{xOffset:-.02*y,zOffset:A,torsoPitch:-.08,torsoRoll:.05*y,hairStyle:S,appearance:la(),leftHandTarget:p,rightHandTarget:_});const T=w?1.35:1.03,R=w?.21:.18,F=[-R,T,A+.05],O=[R,T,A+.05];ca(r,e,o,{xOffset:.03*y,zOffset:.34,torsoPitch:w?-.1:.11,torsoRoll:-.1*y,hairStyle:E,appearance:la(),leftHandTarget:F,rightHandTarget:O})}else{const S=qn(Ov);g=qn(Fv);const E=.02;ca(r,e,o,{xOffset:0,zOffset:E,torsoPitch:-.08,torsoRoll:0,hairStyle:qn(ld),appearance:la(),leftHandTarget:p,rightHandTarget:_,thermalBackpackColor:S}),oE(o,e,g,1.24,E+.33)}const x=le(r),M=new _t(x.fill,n.fill);M.renderOrder=0,s.add(M);const v=new _t(x.edges,n.edges);return v.renderOrder=2,v.frustumCulled=!1,s.add(v),{root:s,variant:i,scoreValue:m,debrisSpecs:o,...g!==void 0?{foodType:g}:{},dispose(){x.dispose()}}}const fd=19,c0={turnChance:.29,leftTurnBias:.47,laneDanceRate:1,speedSpread:1,sideArmActivity:1},Ne={maxAccelMs2:2.3,comfortDecelMs2:3.1,emergencyDecelMs2:7.3,minGapM:2.9,timeHeadwaySec:1.3,deltaExponent:4},no={politeness:.43,changeThresholdMs2:.37,maxSafeBrakeMs2:3.7,rightBiasMs2:.19},ha=53,js=.25,pd=6.5,md=10.5,ua=1.8,gd=11,_d=2.3,aE=_d*_d,lE=2.5,Bl=4,cE=.55,hE=3.2,uE=4.5,Sd=[],dE=[],Md={S:[0,1],N:[0,-1],W:[1,0],E:[-1,0]},xd={S:[0,-1],N:[0,1],W:[-1,0],E:[1,0]},kc={S:"E",E:"N",N:"W",W:"S"},h0={S:"N",N:"S",W:"E",E:"W"};function Sr(i){return[...i].sort((t,e)=>Math.abs(t)-Math.abs(e))}const yi={NARROW_1X1:Sr(Jt.NARROW_1X1.forwardLaneXs),WIDE_PARKING:Sr(Jt.WIDE_PARKING.forwardLaneXs),WIDE_2X2:Sr(Jt.WIDE_2X2.forwardLaneXs)},hs={NARROW_1X1:Sr(Jt.NARROW_1X1.oncomingLaneXs),WIDE_PARKING:Sr(Jt.WIDE_PARKING.oncomingLaneXs),WIDE_2X2:Sr(Jt.WIDE_2X2.oncomingLaneXs)};function xn(i){return i==="WIDE_2X2"?"double_solid":"dashed"}function Ve(i,t,e,n){const s=e-i,r=n-t;return{x0:i,d0:t,x1:i+s/3,d1:t+r/3,x2:i+s*2/3,d2:t+r*2/3,x3:e,d3:n}}function Ul(i,t,e,n,s,r,o,a){const l=s-i,c=r-t,h=Math.hypot(l,c);if(h<=1e-6||Math.abs(l*n-c*e)<1e-4)return Ve(i,t,s,r);const u=Math.max(.5,Math.abs(l*e+c*n)),f=Math.min(.45*h,.55*u);return{x0:i,d0:t,x1:i+e*f,d1:t+n*f,x2:s-o*f,d2:r-a*f,x3:s,d3:r}}function fE(i,t,e,n,s,r,o,a){const l=s-i,c=r-t,h=Math.hypot(l,c);if(h<=1e-6)return Ve(i,t,s,r);const d=cE*h,u=l*e+c*n,f=l*o+c*a,p=u>.25?Math.min(d,u*.85):d,_=f>.25?Math.min(d,f*.85):d;return{x0:i,d0:t,x1:i+e*p,d1:t+n*p,x2:s-o*_,d2:r-a*_,x3:s,d3:r}}function u0(i,t){const e=1-t,n=e*e,s=t*t;return n*e*i.x0+3*n*t*i.x1+3*e*s*i.x2+s*t*i.x3}function d0(i,t){const e=1-t,n=e*e,s=t*t;return n*e*i.d0+3*n*t*i.d1+3*e*s*i.d2+s*t*i.d3}function vd(i,t){const e=1-t,n=e*e,s=e*t,r=t*t,o=i.x1-i.x0,a=i.d1-i.d0,l=i.x2-i.x1,c=i.d2-i.d1,h=i.x3-i.x2,d=i.d3-i.d2,u=3*n*o+6*s*l+3*r*h,f=3*n*a+6*s*c+3*r*d,p=u*u+f*f;if(p<=1e-10)return 0;const _=6*e*(l-o)+6*t*(h-l),m=6*e*(c-a)+6*t*(d-c),g=p*Math.sqrt(p),x=Math.abs(u*m-f*_)/g;return x<1e-6?0:x}function pE(i){const t=new Float32Array(fd);t[0]=0;const e=fd-1,n=e*Bl;let s=0,r=vd(i,0),o=i.x0,a=i.d0;for(let l=1;l<=e;l++){for(let c=1;c<=Bl;c++){const d=((l-1)*Bl+c)/n,u=u0(i,d),f=d0(i,d);s+=Math.hypot(u-o,f-a),o=u,a=f;const p=vd(i,d);p>r&&(r=p)}t[l]=s}return{lut:t,length:s,maxCurvature:r<1e-6?0:r}}function mE(i,t){return h0[i]===t?"straight":kc[i]===t?"right":"left"}function gE(i,t){let e=17;t==="N"?e=31:t==="W"?e=53:t==="E"&&(e=79);let n=Math.imul(i^e,668265261);return n=Math.imul(n^n>>>15,2246822507),n^=n>>>13,(n>>>0)/4294967296}function Qs(i,t){i.nextLaneIds.includes(t.id)||i.nextLaneIds.push(t.id),t.prevLaneIds.includes(i.id)||t.prevLaneIds.push(i.id)}function Ed(i,t){for(let e=i.length-1;e>=0;e--)i[e]===t&&i.splice(e,1)}function cn(i){for(let t=0;t<i.length;t++){const e=i[t];if(e===void 0)continue;const n=i[t-1],s=i[t+1];e.leftNeighborId=n!==void 0?n.id:-1,e.rightNeighborId=s!==void 0?s.id:-1}}function _E(i,t,e,n,s,r,o,a,l){const c=e-i,h=n-t,d=o-s,u=a-r,f=i-s,p=t-r,_=c*c+h*h,m=c*d+h*u,g=d*d+u*u,x=c*f+h*p,M=d*f+u*p,v=_*g-m*m;let S,E=v,y,w=v;v<1e-8?(S=0,E=1,y=M,w=g):(S=m*M-g*x,y=_*M-m*x,S<0?(S=0,y=M,w=g):S>E&&(S=E,y=M+m,w=g)),y<0?(y=0,-x<0?S=0:-x>_?S=E:(S=-x,E=_)):y>w&&(y=w,-x+m<0?S=0:-x+m>_?S=E:(S=-x+m,E=_));const A=Math.abs(S)<1e-9||Math.abs(E)<1e-9?0:S/E,T=Math.abs(y)<1e-9||Math.abs(w)<1e-9?0:y/w,R=f+A*c-T*d,F=p+A*h-T*u;l.u=A,l.v=T,l.distSq=R*R+F*F}class SE{nextLaneId=1;lanesById=new Map;lanesByPiece=new Map;piecesById=new Map;conflictsByLane=new Map;entryLanesByConnector=new Map;scratchPose={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0};scratchSegDist={u:0,v:0,distSq:0};reset(){this.nextLaneId=1,this.lanesById.clear(),this.lanesByPiece.clear(),this.piecesById.clear(),this.conflictsByLane.clear(),this.entryLanesByConnector.clear()}addPiece(t){this.piecesById.has(t.id)&&this.removePiece(t.id);const e=[];this.lanesByPiece.set(t.id,e);const n={id:t.id,kind:t.kind,startDist:t.startDist,endDist:t.endDist};this.piecesById.set(t.id,n),t.kind==="road"?this.buildRoadPiece(t,e):this.buildConnectorPiece(t,e),this.stitchWithAdjacentPieces(n,e)}removePiece(t){const e=this.lanesByPiece.get(t);if(e!==void 0)for(let n=0;n<e.length;n++){const s=e[n];if(s!==void 0){for(let r=0;r<s.prevLaneIds.length;r++){const o=s.prevLaneIds[r];if(o===void 0)continue;const a=this.lanesById.get(o);a!==void 0&&a.pieceId!==t&&Ed(a.nextLaneIds,s.id)}for(let r=0;r<s.nextLaneIds.length;r++){const o=s.nextLaneIds[r];if(o===void 0)continue;const a=this.lanesById.get(o);a!==void 0&&a.pieceId!==t&&Ed(a.prevLaneIds,s.id)}this.lanesById.delete(s.id),this.conflictsByLane.delete(s.id)}}this.lanesByPiece.delete(t),this.piecesById.delete(t),this.entryLanesByConnector.delete(t)}getLane(t){return this.lanesById.get(t)}getLaneCount(){return this.lanesById.size}getConflictsForLane(t){return this.conflictsByLane.get(t)??dE}sampleLane(t,e,n){const s=t.arcLenLut,r=s.length,o=t.bezier;let a;if(e<=0||t.length<=1e-9||r<2)a=0;else if(e>=t.length)a=1;else{let S=0,E=r-1;for(;S+1<E;){const R=S+E>>1;(s[R]??0)<=e?S=R:E=R}const y=s[S]??0,A=(s[E]??t.length)-y,T=A>1e-9?(e-y)/A:0;a=(S+T)/(r-1)}const l=1-a,c=l*l,h=a*a,d=l*a;n.x=c*l*o.x0+3*c*a*o.x1+3*l*h*o.x2+h*a*o.x3,n.d=c*l*o.d0+3*c*a*o.d1+3*l*h*o.d2+h*a*o.d3;const u=o.x1-o.x0,f=o.d1-o.d0,p=o.x2-o.x1,_=o.d2-o.d1,m=o.x3-o.x2,g=o.d3-o.d2,x=3*c*u+6*d*p+3*h*m,M=3*c*f+6*d*_+3*h*g,v=x*x+M*M;if(v>1e-10){const S=Math.sqrt(v),E=1/S;n.tangentX=x*E,n.tangentD=M*E,n.yaw=Math.atan2(n.tangentX,n.tangentD);const y=6*l*(p-u)+6*a*(m-p),w=6*l*(_-f)+6*a*(g-_),A=Math.abs(x*w-M*y)/(v*S);n.curvature=A<1e-6?0:A}else{const S=o.x3-o.x0,E=o.d3-o.d0,y=Math.hypot(S,E);y>1e-9?(n.tangentX=S/y,n.tangentD=E/y):(n.tangentX=0,n.tangentD=1),n.yaw=Math.atan2(n.tangentX,n.tangentD),n.curvature=0}}projectOntoLane(t,e,n){const s=t.bezier;if(t.length<=1e-9)return 0;if(t.maxCurvature===0){const w=s.x3-s.x0,A=s.d3-s.d0,T=w*w+A*A;if(T<=1e-12)return 0;const R=((e-s.x0)*w+(n-s.d0)*A)/T;return R<=0?0:R>=1?t.length:R*t.length}const r=t.arcLenLut,o=r.length-1;let a=Number.POSITIVE_INFINITY,l=0,c=s.x0,h=s.d0;for(let w=1;w<=o;w++){const A=w/o,T=u0(s,A),R=d0(s,A),F=T-c,O=R-h,U=F*F+O*O;let P=0;U>1e-12&&(P=((e-c)*F+(n-h)*O)/U,P<0?P=0:P>1&&(P=1));const D=c+P*F,N=h+P*O,C=D-e,k=N-n,V=C*C+k*k;V<a&&(a=V,l=(w-1+P)/o),c=T,h=R}let d=l;const u=s.x1-s.x0,f=s.d1-s.d0,p=s.x2-s.x1,_=s.d2-s.d1,m=s.x3-s.x2,g=s.d3-s.d2;for(let w=0;w<2;w++){const A=1-d,T=A*A,R=d*d,F=A*d,O=T*A*s.x0+3*T*d*s.x1+3*A*R*s.x2+R*d*s.x3,U=T*A*s.d0+3*T*d*s.d1+3*A*R*s.d2+R*d*s.d3,P=3*T*u+6*F*p+3*R*m,D=3*T*f+6*F*_+3*R*g,N=6*A*(p-u)+6*d*(m-p),C=6*A*(_-f)+6*d*(g-_),k=O-e,V=U-n,K=k*P+V*D,at=P*P+D*D+k*N+V*C;if(Math.abs(at)<=1e-9)break;const nt=d-K/at;nt<0?d=0:nt>1?d=1:d=nt}const x=d*o,M=Math.min(o-1,Math.max(0,Math.floor(x))),v=x-M,S=r[M]??0,E=r[M+1]??t.length,y=S+v*(E-S);return y<=0?0:y>=t.length?t.length:y}getLanesForPiece(t){return this.lanesByPiece.get(t)??Sd}getEntryLanesForConnector(t,e){const n=this.entryLanesByConnector.get(t);return n===void 0?Sd:n[e]}findRoadLaneAt(t,e,n){let s=null,r=Number.POSITIVE_INFINITY,o=!1;for(const a of this.piecesById.values()){if(t<a.startDist-.001||t>a.endDist+.001)continue;const l=this.lanesByPiece.get(a.id);if(l!==void 0)for(let c=0;c<l.length;c++){const h=l[c];if(h===void 0||(n?!h.isOncomingRoad:!h.isForwardRoad))continue;const d=Math.min(h.bezier.d0,h.bezier.d3),u=Math.max(h.bezier.d0,h.bezier.d3);if(t<d-.001||t>u+.001)continue;let f;if(h.maxCurvature===0&&Math.abs(h.bezier.x3-h.bezier.x0)<1e-6)f=h.bezier.x0;else{const g=this.projectOntoLane(h,e,t);this.sampleLane(h,g,this.scratchPose),f=this.scratchPose.x}const p=Math.abs(f-e),_=h.role==="ROAD_FORWARD"||h.role==="ROAD_ONCOMING";(p<r-1e-4||Math.abs(p-r)<=1e-4&&_&&!o)&&(r=p,s=h,o=_)}}return s}pickNextLane(t,e=.65){const n=t.nextLaneIds,s=n.length;if(s===0)return-1;if(s===1){const u=n[0];return u!==void 0&&this.lanesById.has(u)?u:-1}const r=Math.min(1,Math.max(0,e));let o=0,a=0;for(let u=0;u<s;u++){const f=n[u];if(f===void 0)continue;const p=this.lanesById.get(f);p!==void 0&&(p.turnKind==="straight"?o++:a++)}if(o+a===0)return-1;let c=0;for(let u=0;u<s;u++){const f=n[u];if(f===void 0)continue;const p=this.lanesById.get(f);p!==void 0&&(c+=this.candidateWeight(t,p,o,a,r))}if(c<=1e-9){for(let u=0;u<s;u++){const f=n[u];if(f!==void 0&&this.lanesById.has(f))return f}return-1}let h=Math.random()*c,d=-1;for(let u=0;u<s;u++){const f=n[u];if(f===void 0)continue;const p=this.lanesById.get(f);if(p===void 0)continue;d=f;const _=this.candidateWeight(t,p,o,a,r);if(h-=_,h<=0)return f}return d}candidateWeight(t,e,n,s,r){if(n>0&&s>0)return e.turnKind==="straight"?r/n:(1-r)/s;if(n>1&&s===0){const o=Math.hypot(e.bezier.x0-t.bezier.x3,e.bezier.d0-t.bezier.d3),a=Math.hypot(e.bezier.x3-t.bezier.x3,e.bezier.d3-t.bezier.d3);return o<.5&&a<1?Math.max(.25,r):Math.max(.15,1-r)}return 1}createLane(t,e){const{lut:n,length:s,maxCurvature:r}=pE(t.bezier);let o=Gt.NPC_MAX_SPEED_MS;if(t.role==="JUNCTION_TURN"&&t.turnKind!=="straight"&&r>1e-4){const l=Math.sqrt(hE/r);o=Math.min(Gt.NPC_MAX_SPEED_MS,Math.max(uE,l))}const a={id:this.nextLaneId++,pieceId:t.pieceId,role:t.role,profile:t.profile,armDir:t.armDir,exitArmDir:t.exitArmDir,turnKind:t.turnKind,centerLineStyle:t.centerLineStyle,isForwardRoad:t.isForwardRoad,isOncomingRoad:t.isOncomingRoad,laneIndex:t.laneIndex,laneCount:t.laneCount,bezier:t.bezier,length:s,maxCurvature:r,arcLenLut:n,speedLimitMs:o,nextLaneIds:[],prevLaneIds:[],leftNeighborId:-1,rightNeighborId:-1,stopControl:t.stopControl};return this.lanesById.set(a.id,a),e.push(a),a}buildRoadPiece(t,e){const n=yi[t.profile],s=hs[t.profile],r=[];for(let a=0;a<n.length;a++){const l=n[a];if(l===void 0)continue;const c=this.createLane({pieceId:t.id,role:"ROAD_FORWARD",profile:t.profile,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:t.centerLineStyle,isForwardRoad:!0,isOncomingRoad:!1,laneIndex:a,laneCount:n.length,bezier:Ve(l,t.startDist,l,t.endDist),stopControl:null},e);r.push(c)}cn(r);const o=[];for(let a=0;a<s.length;a++){const l=s[a];if(l===void 0)continue;const c=this.createLane({pieceId:t.id,role:"ROAD_ONCOMING",profile:t.profile,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:t.centerLineStyle,isForwardRoad:!1,isOncomingRoad:!0,laneIndex:a,laneCount:s.length,bezier:Ve(l,t.endDist,l,t.startDist),stopControl:null},e);o.push(c)}cn(o)}buildConnectorPiece(t,e){const n={S:[],N:[],W:[],E:[]};if(this.entryLanesByConnector.set(t.id,n),t.connectorKind==="SEAMLESS_PARKING"){this.buildSeamlessParkingConnector(t,e,n);return}if(t.connectorKind==="RAILWAY"){this.buildRailwayConnector(t,e,n);return}this.buildJunctionConnector(t,e,n)}buildSeamlessParkingConnector(t,e,n){const s=yi[t.arms.S],r=yi[t.arms.N],o=Math.max(s.length,r.length),a=xn(t.arms.S),l=[];for(let p=0;p<o;p++){const _=s[Math.min(p,s.length-1)],m=r[Math.min(p,r.length-1)];if(_===void 0||m===void 0)continue;const g=Math.abs(_-m)<1e-4?Ve(_,t.startDist,m,t.endDist):Ul(_,t.startDist,0,1,m,t.endDist,0,1),x=this.createLane({pieceId:t.id,role:"ROAD_FORWARD",profile:t.arms.S,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:a,isForwardRoad:!0,isOncomingRoad:!1,laneIndex:p,laneCount:o,bezier:g,stopControl:null},e);l.push(x),n.S.push(x)}cn(l);const c=hs[t.arms.N],h=hs[t.arms.S],d=Math.max(c.length,h.length),u=xn(t.arms.N),f=[];for(let p=0;p<d;p++){const _=c[Math.min(p,c.length-1)],m=h[Math.min(p,h.length-1)];if(_===void 0||m===void 0)continue;const g=Math.abs(_-m)<1e-4?Ve(_,t.endDist,m,t.startDist):Ul(_,t.endDist,0,-1,m,t.startDist,0,-1),x=this.createLane({pieceId:t.id,role:"ROAD_ONCOMING",profile:t.arms.N,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:u,isForwardRoad:!1,isOncomingRoad:!0,laneIndex:p,laneCount:d,bezier:g,stopControl:null},e);f.push(x),n.N.push(x)}cn(f)}buildRailwayConnector(t,e,n){const s=t.startDist-t.centerLocalZ,r=Math.max(t.startDist+1,Math.min(s-.5,s-pd)),o=Math.min(t.endDist-1,Math.max(s+.5,s+pd)),a=yi[t.arms.S],l=yi[t.arms.N],c=Math.max(.5,r-t.startDist),h=[];for(let g=0;g<a.length;g++){const x=a[g];if(x===void 0)continue;const M={connectorId:t.id,connectorKind:"RAILWAY",control:t.control,armDir:"S",stopS:c,isStopSign:!1,isYieldSign:!1,signalFlashingAmber:!1,subordinateSign:null},v=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:t.arms.S,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(t.arms.S),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:g,laneCount:a.length,bezier:Ve(x,t.startDist,x,r),stopControl:M},e);h.push(v),n.S.push(v)}cn(h);const d=[];for(let g=0;g<l.length;g++){const x=l[g];if(x===void 0)continue;const M=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:t.arms.N,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(t.arms.N),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:g,laneCount:l.length,bezier:Ve(x,o,x,t.endDist),stopControl:null},e);d.push(M)}cn(d),this.connectStraightThroughLanes(t,h,d,"S","N",e);const u=hs[t.arms.N],f=hs[t.arms.S],p=Math.max(.5,t.endDist-o),_=[];for(let g=0;g<u.length;g++){const x=u[g];if(x===void 0)continue;const M={connectorId:t.id,connectorKind:"RAILWAY",control:t.control,armDir:"N",stopS:p,isStopSign:!1,isYieldSign:!1,signalFlashingAmber:!1,subordinateSign:null},v=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:t.arms.N,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(t.arms.N),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:g,laneCount:u.length,bezier:Ve(x,t.endDist,x,o),stopControl:M},e);_.push(v),n.N.push(v)}cn(_);const m=[];for(let g=0;g<f.length;g++){const x=f[g];if(x===void 0)continue;const M=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:t.arms.S,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(t.arms.S),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:g,laneCount:f.length,bezier:Ve(x,r,x,t.startDist),stopControl:null},e);m.push(M)}cn(m),this.connectStraightThroughLanes(t,_,m,"N","S",e)}buildJunctionConnector(t,e,n){const s=t.startDist+t.southApron,r=t.startDist-t.centerLocalZ,o=s+t.crossHalfZ*2,a=Math.max(Jt[t.arms.S].curbX,Jt[t.arms.N].curbX),l={S:[],N:[],W:[],E:[]},c={S:[],N:[],W:[],E:[]};{const u=t.arms.S,f=yi[u],p=hs[u],_=Math.max(.5,s-t.startDist),m=t.crosswalkSouth?md:ua,g=this.buildJunctionStopControl(t,"S",_,m);for(let x=0;x<f.length;x++){const M=f[x];if(M===void 0)continue;const v=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:u,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:x,laneCount:f.length,bezier:Ve(M,t.startDist,M,s),stopControl:g},e);l.S.push(v),n.S.push(v)}cn(l.S);for(let x=0;x<p.length;x++){const M=p[x];if(M===void 0)continue;const v=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:u,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:x,laneCount:p.length,bezier:Ve(M,s,M,t.startDist),stopControl:null},e);c.S.push(v)}cn(c.S)}{const u=t.arms.N,f=hs[u],p=yi[u],_=Math.max(.5,t.endDist-o),m=t.crosswalkNorth?md:ua,g=this.buildJunctionStopControl(t,"N",_,m);for(let x=0;x<f.length;x++){const M=f[x];if(M===void 0)continue;const v=this.createLane({pieceId:t.id,role:"JUNCTION_APPROACH",profile:u,armDir:"N",exitArmDir:"S",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!0,laneIndex:x,laneCount:f.length,bezier:Ve(M,t.endDist,M,o),stopControl:g},e);l.N.push(v),n.N.push(v)}cn(l.N);for(let x=0;x<p.length;x++){const M=p[x];if(M===void 0)continue;const v=this.createLane({pieceId:t.id,role:"JUNCTION_EXIT",profile:u,armDir:"S",exitArmDir:"N",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!0,isOncomingRoad:!1,laneIndex:x,laneCount:p.length,bezier:Ve(M,o,M,t.endDist),stopControl:null},e);c.N.push(v)}cn(c.N)}if(t.arms.W!==null){const u=t.arms.W,f=yi[u],p=-(a+ha),_=-a,m=this.buildJunctionStopControl(t,"W",ha,ua);for(let g=0;g<f.length;g++){const x=f[g];if(x===void 0)continue;const M=this.createLane({pieceId:t.id,role:"SIDE_APPROACH",profile:u,armDir:"W",exitArmDir:"E",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:g,laneCount:f.length,bezier:Ve(p,r-x,_,r-x),stopControl:m},e);l.W.push(M),n.W.push(M);const v=this.createLane({pieceId:t.id,role:"SIDE_EXIT",profile:u,armDir:"E",exitArmDir:"W",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:g,laneCount:f.length,bezier:Ve(_,r+x,p,r+x),stopControl:null},e);c.W.push(v)}cn(l.W),cn(c.W)}if(t.arms.E!==null){const u=t.arms.E,f=yi[u],p=a+ha,_=a,m=this.buildJunctionStopControl(t,"E",ha,ua);for(let g=0;g<f.length;g++){const x=f[g];if(x===void 0)continue;const M=this.createLane({pieceId:t.id,role:"SIDE_APPROACH",profile:u,armDir:"E",exitArmDir:"W",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:g,laneCount:f.length,bezier:Ve(p,r+x,_,r+x),stopControl:m},e);l.E.push(M),n.E.push(M);const v=this.createLane({pieceId:t.id,role:"SIDE_EXIT",profile:u,armDir:"W",exitArmDir:"E",turnKind:"straight",centerLineStyle:xn(u),isForwardRoad:!1,isOncomingRoad:!1,laneIndex:g,laneCount:f.length,bezier:Ve(_,r-x,p,r-x),stopControl:null},e);c.E.push(v)}cn(l.E),cn(c.E)}const h=["S","N"];t.arms.W!==null&&h.push("W"),t.arms.E!==null&&h.push("E");const d=[];for(let u=0;u<h.length;u++){const f=h[u];if(f===void 0)continue;const p=l[f];if(p.length!==0)for(let _=0;_<h.length;_++){const m=h[_];if(m===void 0||m===f)continue;const g=c[m];if(g.length===0)continue;const x=mE(f,m);if(x==="straight"){const M=this.connectStraightThroughLanes(t,p,g,f,m,e);for(let v=0;v<M.length;v++){const S=M[v];S!==void 0&&d.push(S)}}else if(x==="right"){const M=p[p.length-1],v=g[g.length-1];if(M!==void 0&&v!==void 0){const S=this.createJunctionTurnLane(t,M,v,f,m,"right",e);d.push(S)}}else{const M=p[0],v=g[0];if(M!==void 0&&v!==void 0){const S=this.createJunctionTurnLane(t,M,v,f,m,"left",e);d.push(S)}}}}this.buildConnectorConflicts(t,d)}buildJunctionStopControl(t,e,n,s){const r=Math.max(.5,Math.min(n,n-s)),o=(t.control==="PRIORITY_PAIR"||t.control==="SIGNALIZED"&&t.signalFlashingAmber)&&t.priorityPair!==null;let a=!1,l=!1,c=null;return o&&t.priorityPair!==null&&(t.priorityPair[0]===e||t.priorityPair[1]===e||(a=!0,e==="S"?l=t.playerSubordinateSign==="stop":l=gE(t.seed,e)<.3,c=l?"stop":"yield")),{connectorId:t.id,connectorKind:t.connectorKind,control:t.control,armDir:e,stopS:r,isStopSign:l,isYieldSign:a,signalFlashingAmber:t.signalFlashingAmber,subordinateSign:c}}connectStraightThroughLanes(t,e,n,s,r,o){const a=[],l=Math.max(e.length,n.length);for(let c=0;c<l;c++){const h=e[Math.min(c,e.length-1)],d=n[Math.min(c,n.length-1)];if(h===void 0||d===void 0)continue;const[u,f]=Md[s],[p,_]=xd[r],m=Ul(h.bezier.x3,h.bezier.d3,u,f,d.bezier.x0,d.bezier.d0,p,_),g=this.createLane({pieceId:t.id,role:"JUNCTION_TURN",profile:h.profile,armDir:s,exitArmDir:r,turnKind:"straight",centerLineStyle:"none",isForwardRoad:s==="S"&&r==="N",isOncomingRoad:s==="N"&&r==="S",laneIndex:h.laneIndex,laneCount:h.laneCount,bezier:m,stopControl:null},o);Qs(h,g),Qs(g,d),a.push(g)}return a}createJunctionTurnLane(t,e,n,s,r,o,a){const[l,c]=Md[s],[h,d]=xd[r],u=fE(e.bezier.x3,e.bezier.d3,l,c,n.bezier.x0,n.bezier.d0,h,d),f=this.createLane({pieceId:t.id,role:"JUNCTION_TURN",profile:e.profile,armDir:s,exitArmDir:r,turnKind:o,centerLineStyle:"none",isForwardRoad:!1,isOncomingRoad:!1,laneIndex:e.laneIndex,laneCount:e.laneCount,bezier:u,stopControl:null},a);return Qs(e,f),Qs(f,n),f}buildConnectorConflicts(t,e){const n=e.length;if(n<2)return;const s=new Array(n);for(let r=0;r<n;r++){const o=e[r],a=[];if(o!==void 0){const l=gd-1;for(let c=0;c<gd;c++){const h=c/l*o.length;this.sampleLane(o,h,this.scratchPose),a.push({x:this.scratchPose.x,d:this.scratchPose.d,s:h})}}s[r]=a}for(let r=0;r<n;r++){const o=e[r],a=s[r];if(!(o===void 0||a===void 0||a.length<2))for(let l=r+1;l<n;l++){const c=e[l],h=s[l];if(c===void 0||h===void 0||h.length<2||o.armDir===c.armDir)continue;let d=Number.POSITIVE_INFINITY,u=0,f=0;for(let p=0;p<a.length-1;p++){const _=a[p],m=a[p+1];if(!(_===void 0||m===void 0))for(let g=0;g<h.length-1;g++){const x=h[g],M=h[g+1];x===void 0||M===void 0||(_E(_.x,_.d,m.x,m.d,x.x,x.d,M.x,M.d,this.scratchSegDist),this.scratchSegDist.distSq<d&&(d=this.scratchSegDist.distSq,u=_.s+this.scratchSegDist.u*(m.s-_.s),f=x.s+this.scratchSegDist.v*(M.s-x.s)))}}if(d<=aE){const p=this.computeConflictPriority(t,o,c),_={connectorId:t.id,laneAId:o.id,laneBId:c.id,sA:u,sB:f,halfMargin:lE,priority:p};this.registerConflict(o.id,_),this.registerConflict(c.id,_)}}}}computeConflictPriority(t,e,n){const s=e.armDir,r=n.armDir;if((t.control==="PRIORITY_PAIR"||t.control==="SIGNALIZED"&&t.signalFlashingAmber)&&t.priorityPair!==null&&t.priorityPair!==null){const a=t.priorityPair[0]===s||t.priorityPair[1]===s,l=t.priorityPair[0]===r||t.priorityPair[1]===r;if(a&&!l)return"B_YIELDS";if(!a&&l)return"A_YIELDS"}return h0[s]===r?e.turnKind==="left"&&n.turnKind!=="left"?"A_YIELDS":n.turnKind==="left"&&e.turnKind!=="left"?"B_YIELDS":"MUTUAL":kc[s]===r?"A_YIELDS":kc[r]===s?"B_YIELDS":"MUTUAL"}registerConflict(t,e){let n=this.conflictsByLane.get(t);n===void 0&&(n=[],this.conflictsByLane.set(t,n)),n.push(e)}stitchWithAdjacentPieces(t,e){for(const n of this.piecesById.values()){if(n.id===t.id)continue;const s=this.lanesByPiece.get(n.id);s!==void 0&&(Math.abs(n.endDist-t.startDist)<=js&&this.stitchBoundary(n,s,t,e),Math.abs(t.endDist-n.startDist)<=js&&this.stitchBoundary(t,e,n,s))}}stitchBoundary(t,e,n,s){const r=t.endDist,o=n.startDist,a=[];for(let d=0;d<e.length;d++){const u=e[d];u!==void 0&&u.isForwardRoad&&Math.abs(u.bezier.d3-r)<=js&&a.push(u)}const l=[];for(let d=0;d<s.length;d++){const u=s[d];u!==void 0&&u.isForwardRoad&&Math.abs(u.bezier.d0-o)<=js&&l.push(u)}this.stitchLaneGroup(a,l);const c=[];for(let d=0;d<s.length;d++){const u=s[d];u!==void 0&&u.isOncomingRoad&&Math.abs(u.bezier.d3-o)<=js&&c.push(u)}const h=[];for(let d=0;d<e.length;d++){const u=e[d];u!==void 0&&u.isOncomingRoad&&Math.abs(u.bezier.d0-r)<=js&&h.push(u)}this.stitchLaneGroup(c,h)}stitchLaneGroup(t,e){if(!(t.length===0||e.length===0)){for(let n=0;n<t.length;n++){const s=t[n];if(s===void 0)continue;let r=null,o=Number.POSITIVE_INFINITY;for(let a=0;a<e.length;a++){const l=e[a];if(l===void 0)continue;const c=Math.abs(s.bezier.x3-l.bezier.x0);c<o&&(o=c,r=l)}r!==null&&Qs(s,r)}for(let n=0;n<e.length;n++){const s=e[n];if(s===void 0)continue;let r=!1;for(let l=0;l<t.length;l++){const c=t[l];if(c!==void 0&&c.nextLaneIds.includes(s.id)){r=!0;break}}if(r)continue;let o=null,a=Number.POSITIVE_INFINITY;for(let l=0;l<t.length;l++){const c=t[l];if(c===void 0)continue;const h=Math.abs(c.bezier.x3-s.bezier.x0);h<a&&(a=h,o=c)}o!==null&&Qs(o,s)}}}}const Td=Math.PI*2,ME=2.9,xE=3.7,Ad=2,tr=.62,vE=2.9,yd=3.7,EE=2.7,TE=.43,AE=11,yE=5,bE=.015,bd=.105,RE=.0052,wE=-.062,CE=.032,PE=1.45,kl={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0},io={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0};function pn(i,t,e){return i<t?t:i>e?e:i}function Rd(i){let t=(i+Math.PI)%Td;return t<0&&(t+=Td),t-Math.PI}function Kn(i,t,e,n,s=Ne){const r=Math.max(0,i),o=Math.max(.5,t),a=1-Math.pow(r/o,s.deltaExponent);if(e===1/0||!Number.isFinite(e))return pn(s.maxAccelMs2*a,-s.emergencyDecelMs2,s.maxAccelMs2);const c=(s.minGapM+Math.max(0,r*s.timeHeadwaySec+r*n/(2*Math.sqrt(s.maxAccelMs2*s.comfortDecelMs2))))/Math.max(.15,e),h=c*c;return pn(s.maxAccelMs2*(a-h),-s.emergencyDecelMs2,s.maxAccelMs2)}function f0(i,t){const e=Math.abs(i);if(e<1e-4)return t;const n=Math.min(xE,t);return pn(Math.sqrt(ME/e),n,t)}function IE(i,t,e,n,s,r,o,a){const l=a?no.maxSafeBrakeMs2*1.35:no.maxSafeBrakeMs2;if(r<-l)return!1;if(a)return!0;const c=t-i,h=r-s+(n-e),d=o?no.rightBiasMs2:0;return c+no.politeness*h+d>no.changeThresholdMs2}function wd(i,t,e,n,s){if(t<=i.length){n.sampleLane(i,Math.max(0,t),s);return}const r=t-i.length;if(e!==-1){const o=n.getLane(e);if(o){if(r<=o.length){n.sampleLane(o,r,s);return}n.sampleLane(o,o.length,s);const a=r-o.length;s.x+=s.tangentX*a,s.d+=s.tangentD*a;return}}n.sampleLane(i,i.length,s),s.x+=s.tangentX*r,s.d+=s.tangentD*r}function LE(i,t,e,n,s){if(e<=0)return;const r=pn(n,-12,yE),o=i.speedMs;let a=pn(o+r*e,0,Gt.NPC_MAX_SPEED_MS);if(a<.02&&r<=0&&(a=0),i.speedMs=a,i.accelMs2=(a-o)/e,i.fromLaneId!==-1){const x=i.laneChangeDuration>.05?i.laneChangeDuration:2.2;i.speedMs>.05&&(i.laneChangeT=Math.min(1,i.laneChangeT+e/x)),i.laneChangeT>=1&&(i.laneChangeT=1,i.fromLaneId=-1)}const l=i.rig.wheelbase,c=i.rig.lr,h=e/Ad;let d=0,u=i.speedMs*Math.sin(i.yaw),f=-i.speedMs*Math.cos(i.yaw);for(let x=0;x<Ad;x++){const M=t.getLane(i.laneId);if(!M){const V=i.speedMs*Math.sin(i.yaw),K=i.speedMs*Math.cos(i.yaw);i.x+=V*h,i.d+=K*h,d=0,u=V,f=-K;continue}const v=M.maxCurvature>.001,S=v?1/(1+M.maxCurvature*3.5):1,E=v?EE:yd,y=pn((yd+TE*i.speedMs)*S,E,AE);wd(M,i.s+y,i.nextLaneId,t,kl);let w=kl.x,A=kl.d;if(i.fromLaneId!==-1&&i.laneChangeT<1){const V=t.getLane(i.fromLaneId);if(V){const K=t.projectOntoLane(V,i.x,i.d),at=V.nextLaneIds[0]??-1;wd(V,K+y,at,t,io);const nt=pn(i.laneChangeT,0,1),H=nt*nt*(3-2*nt);w=io.x+(w-io.x)*H,A=io.d+(A-io.d)*H}else i.fromLaneId=-1,i.laneChangeT=1}let T=i.steerAngle;if(i.speedMs>.25){const V=w-i.x,K=A-i.d,at=Math.hypot(V,K);if(at>.001){const nt=Math.atan2(V,K),H=Rd(nt-i.yaw);T=pn(Math.atan(2*l*Math.sin(H)/Math.max(1.5,at)),-tr,tr)}}const R=vE*h,F=T-i.steerAngle;Math.abs(F)<=R?i.steerAngle=T:i.steerAngle+=Math.sign(F)*R,i.steerAngle=pn(i.steerAngle,-tr,tr);const O=Math.tan(i.steerAngle),U=Math.atan(c/l*O),P=i.speedMs/l*Math.cos(U)*O,D=i.yaw+U,N=i.speedMs*Math.sin(D),C=i.speedMs*Math.cos(D);i.x+=N*h,i.d+=C*h,i.yaw=Rd(i.yaw+P*h),d=P,u=N,f=-C;const k=t.projectOntoLane(M,i.x,i.d);if(i.s=k>=i.s-.15?Math.max(i.s,k):k,i.s>=M.length-.05&&i.nextLaneId!==-1){const V=t.getLane(i.nextLaneId);if(V){const K=M.role,at=Math.max(0,i.s-M.length);i.laneId=i.nextLaneId,i.nextLaneId=-1;const nt=t.projectOntoLane(V,i.x,i.d);if(i.s=Math.max(at,Math.min(nt,Math.min(V.length,2))),K==="JUNCTION_TURN"&&(i.committedToJunction=!1),i.fromLaneId!==-1){const H=t.getLane(i.fromLaneId),it=H&&H.nextLaneIds.length===1?H.nextLaneIds[0]:void 0;V.role!=="JUNCTION_TURN"&&it!==void 0&&t.getLane(it)?i.fromLaneId=it:(i.fromLaneId=-1,i.laneChangeT=1)}}}}i.headingRate=d,i.worldVx=u,i.worldVz=f,i.cosYaw=Math.cos(i.yaw),i.sinYaw=Math.sin(i.yaw),i.z=s-i.d,i.rig.root.position.set(i.x,0,i.z),i.rig.root.rotation.y=-i.yaw;const p=i.speedMs*i.headingRate,_=pn(p*bE,-bd,bd),m=pn(i.accelMs2*RE,wE,CE);i.bodyRoll+=(_-i.bodyRoll)*(1-Math.exp(-e*9.5)),i.bodyPitch+=(m-i.bodyPitch)*(1-Math.exp(-e*9)),i.rig.bodyGroup.rotation.z=i.bodyRoll,i.rig.bodyGroup.rotation.x=i.bodyPitch;const g=pn(i.steerAngle*PE,-tr,tr);i.rig.frontWheelPivots[0].rotation.y=-g,i.rig.frontWheelPivots[1].rotation.y=-g,i.wheelSpin+=i.speedMs/i.rig.wheelRadius*e;for(let x=0;x<i.rig.wheels.length;x++){const M=i.rig.wheels[x];M&&(M.rotation.x=-i.wheelSpin)}}const DE=23,NE=37,ar=37,Hc=.6,Cd=-2,er=4.5,nr=.25,Pd=.15,Id=1.1,OE=3.5,FE=4.3,Ld=29,BE=3.5,UE=3,Dd=3.7,kE=11,Nd=7.5,oh=.55,Za=2.1,HE=37,GE=47,WE=3.5,p0=37,qi=55,Od=1.3,zE=5.5,VE=3.1,XE=29,YE=-4.7,KE=-.9,$e=1e6,ZE={maxAccelMs2:Ne.maxAccelMs2,comfortDecelMs2:Ne.comfortDecelMs2,emergencyDecelMs2:Ne.emergencyDecelMs2,minGapM:.9,timeHeadwaySec:1,deltaExponent:Ne.deltaExponent},Ga={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0},_e={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0},ai={found:!1,gap:$e,speedMs:0,isPlayer:!1},us={found:!1,gap:$e,speedMs:0,isPlayer:!1},li={found:!1,gap:$e,speedMs:0,desiredSpeedMs:0,isPlayer:!1},un={found:!1,gap:$e,speedMs:0,desiredSpeedMs:0,isPlayer:!1},da={control:null,distToStopLine:$e,onNextLane:!1},fa={mustYield:!1,stopDist:$e};function qE(){return{nextState:"CRUISING",targetAccelMs2:0,isBraking:!1,blinker:0,requestLaneChangeToId:-1,committedToJunction:!1}}function JE(i,t){return i==="S"&&t==="N"||i==="N"&&t==="S"||i==="W"&&t==="E"||i==="E"&&t==="W"}function so(i,t,e,n){if(e<=.15){if(i<=.08)return-2.5;const s=n>.01?n:.01;return pn(-i/s,-Ne.emergencyDecelMs2,-2.5)}return e<=1.35&&i<=1.4?-Ne.comfortDecelMs2:Kn(i,Math.max(t,1),e,i,ZE)}function $E(i,t,e){if(i.nextLaneId>=0)return e.getLane(i.nextLaneId);if(t.nextLaneIds.length===1){const n=t.nextLaneIds[0];if(n!==void 0)return e.getLane(n)}}function jE(i,t,e,n,s){if(s.control=null,s.distToStopLine=$e,s.onNextLane=!1,t.stopControl!==null){const r=t.stopControl.stopS-i.s-i.rig.halfLength-Hc;if(r>Cd){s.control=t.stopControl,s.distToStopLine=r,s.onNextLane=!1;return}}if(e!==void 0&&e.stopControl!==null){const r=n+e.stopControl.stopS-i.rig.halfLength-Hc;r<=ar&&r>Cd&&(s.control=e.stopControl,s.distToStopLine=r,s.onNextLane=!0)}}function QE(i,t,e,n,s,r,o,a){a.found=!1,a.gap=$e,a.speedMs=0,a.isPlayer=!1;let l=-1;if(e!==void 0&&e.length<18&&e.nextLaneIds.length===1){const _=e.nextLaneIds[0];_!==void 0&&(l=_)}const c=i.fromLaneId>=0?o.getLane(i.fromLaneId):void 0,h=c!==void 0?o.projectOntoLane(c,i.x,i.d):0;let d=-1,u=!1;if(e!==void 0&&t.nextLaneIds.length===1){if(t.leftNeighborId>=0){const _=o.getLane(t.leftNeighborId);_&&_.nextLaneIds.length===1&&_.nextLaneIds[0]===e.id&&(d=_.id,u=t.laneIndex>_.laneIndex)}if(d<0&&t.rightNeighborId>=0){const _=o.getLane(t.rightNeighborId);_&&_.nextLaneIds.length===1&&_.nextLaneIds[0]===e.id&&(d=_.id,u=t.laneIndex>_.laneIndex)}}const f=t.role==="JUNCTION_TURN"||e!==void 0&&e.role==="JUNCTION_TURN"&&n<11,p=s.length;for(let _=0;_<p;_++){const m=s[_];if(m===void 0||m.id===i.id)continue;let g=-1;if(m.laneId===t.id)m.s>i.s&&(g=m.s-i.s);else if(m.fromLaneId===t.id){const x=o.projectOntoLane(t,m.x,m.d);x>i.s&&(g=x-i.s)}else if(d>=0&&m.laneId===d){const x=u?-2.8:1.4,M=m.s-i.s;M>=x&&(g=Math.max(.25,M))}else if(e!==void 0&&m.laneId===e.id)g=n+m.s;else if(e!==void 0&&m.fromLaneId===e.id){const x=o.projectOntoLane(e,m.x,m.d);x>=0&&(g=n+x)}else l>=0&&e!==void 0&&m.laneId===l?g=n+e.length+m.s:c!==void 0&&m.laneId===c.id&&m.s>h&&(g=m.s-h);if(g<0&&f){const x=o.getLane(m.laneId);if(x!==void 0&&x.role==="JUNCTION_TURN"){const M=m.x-i.x,v=m.d-i.d,S=M*i.sinYaw+v*i.cosYaw;S>.4&&S<11.5&&Math.abs(M*i.cosYaw-v*i.sinYaw)<i.rig.halfWidth+m.rig.halfWidth+.55&&(g=S)}}if(g>=0){const x=g-i.rig.halfLength-m.rig.halfLength;x<a.gap&&(a.found=!0,a.gap=x,a.speedMs=m.speedMs,a.isPlayer=!1)}}if(r!==null&&i.cosYaw*r.cosYaw+i.sinYaw*r.sinYaw>oh){const m=r.x-i.x,g=r.d-i.d,x=m*i.sinYaw+g*i.cosYaw;if(x>0&&x<HE&&Math.abs(m*i.cosYaw-g*i.sinYaw)<Za){const v=x-i.rig.halfLength-r.halfLength;if(v<a.gap){const S=Math.max(0,r.vx*i.sinYaw+r.vd*i.cosYaw);a.found=!0,a.gap=v,a.speedMs=S,a.isPlayer=!0}}}}function tT(i,t,e,n,s){const r=t.nextLaneIds[0];if(r===void 0)return!0;const o=e.length;for(let a=0;a<o;a++){const l=e[a];if(!(l===void 0||l.id===i.id)&&l.laneId===r&&l.s<Nd&&l.speedMs<1.8)return!1}if(n!==null&&n.speedMs<1){const a=s.getLane(r);if(a!==void 0&&a.isForwardRoad){s.sampleLane(a,0,_e);const l=n.d-_e.d,c=Math.abs(n.x-_e.x);if(l>=-n.halfLength&&l<Nd&&c<Za)return!1}}return!0}function eT(i,t,e,n,s,r,o,a,l,c){c.mustYield=!1,c.stopDist=$e;const h=t.id===e.id,d=h?$e:r.control!==null?r.distToStopLine:Math.max(0,n-i.rig.halfLength-Hc);if(!h&&!tT(i,e,o,a,l)){c.mustYield=!0,c.stopDist=d;return}const u=l.getConflictsForLane(e.id),f=u.length;if(f===0)return;const p=i.yieldWaitTimer>kE,_=o.length;for(let m=0;m<f;m++){const g=u[m];if(g===void 0)continue;const x=g.laneAId===e.id,M=x?g.sA:g.sB,v=x?g.laneBId:g.laneAId,S=x?g.sB:g.sA;if(h&&i.s>M+g.halfMargin)continue;const E=h?M-i.s:n+M,y=h?M-UE-i.s-i.rig.halfLength:d;if(h&&y<-1.5)continue;const w=x&&g.priority==="A_YIELDS"||!x&&g.priority==="B_YIELDS",A=g.priority==="MUTUAL",T=l.getLane(v),R=T!==void 0&&JE(e.armDir,T.armDir),F=s?e.turnKind==="left"&&R&&(w||A):w||A,O=g.halfMargin+BE;for(let U=0;U<_;U++){const P=o[U];if(P===void 0||P.id===i.id)continue;let D=!1,N=$e,C=!1;if(P.laneId===v)D=!0,N=S-P.s,C=Math.abs(P.s-S)<O;else if(P.nextLaneId===v){if(P.state==="STOPPED_AT_RED"||P.state==="STOPPED_AT_RAILWAY")continue;const k=l.getLane(P.laneId);if(k!==void 0){const V=Math.max(0,k.length-P.s);V<=Ld&&(N=V+S)}}else continue;if(C){c.mustYield=!0,y<c.stopDist&&(c.stopDist=y);continue}if(F&&N>-O&&N<=Ld+S&&Math.max(0,N)/Math.max(P.speedMs,2.5)<=Dd){if(A&&!w&&(p||!(D||P.committedToJunction||N<E-.5||Math.abs(N-E)<=.5&&P.id<i.id)))continue;c.mustYield=!0,y<c.stopDist&&(c.stopDist=y)}}if(a!==null&&T!==void 0&&T.armDir==="S"&&(T.exitArmDir==="N"||T.exitArmDir==="E"||T.exitArmDir==="W")){l.sampleLane(T,S,_e);const U=_e.d-a.d,P=Math.abs(a.x-_e.x);if(Math.abs(U)<g.halfMargin+a.halfLength+2.5&&P<4.5)c.mustYield=!0,y<c.stopDist&&(c.stopDist=y);else if(F&&(!A||!p)&&U>0&&U<=GE&&a.cosYaw>.3&&P<10.5){const D=Math.max(a.vd,a.speedMs*a.cosYaw,2.5);U/D<=Dd&&(c.mustYield=!0,y<c.stopDist&&(c.stopDist=y))}}}}function nT(i,t,e,n,s,r,o){o.found=!1,o.gap=$e,o.speedMs=0,o.desiredSpeedMs=t.speedLimitMs,o.isPlayer=!1;const a=n.length;for(let l=0;l<a;l++){const c=n[l];if(c===void 0||c.id===i.id)continue;let h=-1;if(c.laneId===t.id)c.s<e&&(h=e-c.s);else if(c.nextLaneId===t.id){const d=r.getLane(c.laneId);if(d!==void 0){const u=Math.max(0,d.length-c.s);h=e+u}}if(h>=0&&h<qi){const d=h-i.rig.halfLength-c.rig.halfLength;d<o.gap&&(o.found=!0,o.gap=d,o.speedMs=c.speedMs,o.desiredSpeedMs=c.desiredSpeedMs,o.isPlayer=!1)}}if(s!==null&&(r.sampleLane(t,e,_e),_e.tangentX*s.sinYaw+_e.tangentD*s.cosYaw>oh)){const c=s.x-_e.x,h=s.d-_e.d,d=c*_e.tangentX+h*_e.tangentD,u=Math.abs(c*_e.tangentD-h*_e.tangentX);if(d<0&&-d<qi&&u<Za){const f=-d-i.rig.halfLength-s.halfLength;if(f<o.gap){const p=Math.max(0,s.vx*_e.tangentX+s.vd*_e.tangentD);o.found=!0,o.gap=f,o.speedMs=p,o.desiredSpeedMs=Math.max(p,t.speedLimitMs),o.isPlayer=!0}}}}function iT(i,t,e,n,s,r,o,a){o.found=!1,o.gap=$e,o.speedMs=0,o.isPlayer=!1,a.found=!1,a.gap=$e,a.speedMs=0,a.desiredSpeedMs=t.speedLimitMs,a.isPlayer=!1;const l=t.nextLaneIds.length===1?t.nextLaneIds[0]:void 0,c=Math.max(0,t.length-e),h=n.length;for(let d=0;d<h;d++){const u=n[d];if(!(u===void 0||u.id===i.id)){if(u.laneId===t.id||u.fromLaneId===t.id){const p=(u.laneId===t.id?u.s:r.projectOntoLane(t,u.x,u.d))-e,_=i.rig.halfLength+u.rig.halfLength;if(Math.abs(p)<_+Od)return!1;if(p>0&&p<qi){const m=p-_;m<o.gap&&(o.found=!0,o.gap=m,o.speedMs=u.speedMs,o.isPlayer=!1)}else if(p<0&&-p<qi){const m=-p-_;m<a.gap&&(a.found=!0,a.gap=m,a.speedMs=u.speedMs,a.desiredSpeedMs=u.desiredSpeedMs,a.isPlayer=!1)}}else if(l!==void 0&&u.laneId===l){const f=c+u.s;if(f<qi){const p=f-i.rig.halfLength-u.rig.halfLength;p<o.gap&&(o.found=!0,o.gap=p,o.speedMs=u.speedMs,o.isPlayer=!1)}}else if(u.nextLaneId===t.id){const f=r.getLane(u.laneId);if(f!==void 0){const p=e+Math.max(0,f.length-u.s);if(p<qi){const _=p-i.rig.halfLength-u.rig.halfLength;_<a.gap&&(a.found=!0,a.gap=_,a.speedMs=u.speedMs,a.desiredSpeedMs=u.desiredSpeedMs,a.isPlayer=!1)}}}}}if(s!==null&&(r.sampleLane(t,e,_e),_e.tangentX*s.sinYaw+_e.tangentD*s.cosYaw>oh)){const u=s.x-_e.x,f=s.d-_e.d,p=u*_e.tangentX+f*_e.tangentD;if(Math.abs(u*_e.tangentD-f*_e.tangentX)<Za){const m=i.rig.halfLength+s.halfLength;if(Math.abs(p)<m+Od)return!1;const g=Math.max(0,s.vx*_e.tangentX+s.vd*_e.tangentD);if(p>0&&p<qi){const x=p-m;x<o.gap&&(o.found=!0,o.gap=x,o.speedMs=g,o.isPlayer=!0)}else if(p<0&&-p<qi){const x=-p-m;x<a.gap&&(a.found=!0,a.gap=x,a.speedMs=g,a.desiredSpeedMs=Math.max(g,t.speedLimitMs),a.isPlayer=!0)}}}return!0}function m0(i,t,e,n){return i.laneIndex<=0?!1:i.nextLaneIds.length===0&&t<=n||e!==void 0&&t<=n&&e.laneCount<i.laneCount&&i.laneIndex>=e.laneCount}function Hl(i,t,e,n,s,r,o,a,l,c,h){const d=pn(h.projectOntoLane(s,i.x,i.d),0,s.length);for(let E=0;E<l.length;E++){const y=l[E];if(!(!y||y.id===i.id)&&!(y.fromLaneId===-1||y.laneChangeT>=1)&&(y.laneId===s.id||y.fromLaneId===s.id||y.fromLaneId===t.id)){const w=h.projectOntoLane(s,y.x,y.d);if(Math.abs(w-d)<19)return!1}}if(r&&!o){const E=s.nextLaneIds.length===1?s.nextLaneIds[0]:void 0,y=E!==void 0?h.getLane(E):void 0,w=Math.max(0,s.length-d);if(m0(s,w,y,p0+15))return!1}if(!iT(i,s,d,l,c,h,us,un))return!1;if(un.found&&un.isPlayer){if(un.gap<zE)return!1;const E=un.speedMs-i.speedMs;if(E>.5&&un.gap/E<VE)return!1}h.sampleLane(s,d,Ga);const f=Math.min(i.desiredSpeedMs,s.speedLimitMs,Gt.NPC_MAX_SPEED_MS),p=Math.min(f,f0(Math.abs(Ga.curvature),f)),_=us.found?Kn(i.speedMs,p,Math.max(.1,us.gap),i.speedMs-us.speedMs,Ne):Kn(i.speedMs,p,$e,0,Ne),m=o?0:(a-1)*.29,g=_+m;nT(i,t,i.s,l,c,h,li);let x=0,M=0;if(li.found){const E=Math.min(li.desiredSpeedMs,t.speedLimitMs);if(x=Kn(li.speedMs,E,Math.max(.1,li.gap),li.speedMs-i.speedMs,Ne),n.found){const y=Math.max(.1,li.gap+2*i.rig.halfLength+n.gap);M=Kn(li.speedMs,E,y,li.speedMs-n.speedMs,Ne)}else M=Kn(li.speedMs,E,$e,0,Ne)}let v=0,S=0;if(un.found){const E=Math.min(un.desiredSpeedMs,s.speedLimitMs);if(us.found){const y=Math.max(.1,un.gap+2*i.rig.halfLength+us.gap);v=Kn(un.speedMs,E,y,un.speedMs-us.speedMs,Ne)}else v=Kn(un.speedMs,E,$e,0,Ne);S=Kn(un.speedMs,E,Math.max(.1,un.gap),un.speedMs-i.speedMs,Ne)}return IE(e,g,x,M,v,S,r,o)}function sT(i,t,e,n,s,r,o,a=c0){o.nextState="CRUISING",o.targetAccelMs2=0,o.isBraking=!1,o.blinker=0,o.requestLaneChangeToId=-1,o.committedToJunction=i.committedToJunction;const l=n.getLane(i.laneId);if(l===void 0)return;const c=$E(i,l,n),h=Math.max(0,l.length-i.s);n.sampleLane(l,i.s,Ga);let d=Math.abs(Ga.curvature);if(l.maxCurvature>d&&i.s<l.length){const N=Math.min(l.length,i.s+8);n.sampleLane(l,N,_e);const C=Math.abs(_e.curvature);C>d&&(d=C)}let u=l.speedLimitMs;c!==void 0&&h<=DE&&(c.maxCurvature>d&&(d=c.maxCurvature),c.speedLimitMs<u&&(u=c.speedLimitMs));const f=Math.min(i.desiredSpeedMs,u,Gt.NPC_MAX_SPEED_MS),p=f0(d,f),_=Math.min(i.desiredSpeedMs,u,p);let m=0;i.fromLaneId>=0?m=i.blinker:l.role==="JUNCTION_TURN"&&l.turnKind!=="straight"?m=l.turnKind==="left"?-1:1:c!==void 0&&c.turnKind!=="straight"&&h<=NE&&(m=c.turnKind==="left"?-1:1),QE(i,l,c,h,t,e,n,ai);let g;if(ai.found){const N=Math.max(.1,ai.gap),C=i.speedMs-ai.speedMs;g=Kn(i.speedMs,_,N,C,Ne),ai.gap<.15&&(g=Math.min(g,-Ne.emergencyDecelMs2))}else g=Kn(i.speedMs,_,$e,0,Ne);jE(i,l,c,h,da);const x=da.control,M=da.distToStopLine;(l.role==="JUNCTION_TURN"||x===null||!x.isStopSign)&&(i.stopSignTimer=0);let v=!1,S=Ne.maxAccelMs2,E=null,y=!1;if(x!==null){const N=s.getConnectorRuntime(x.connectorId);if(x.connectorKind==="RAILWAY")N!==null&&(N.railwayPhase!=="open"||N.trainActive)&&(v=!0,S=so(i.speedMs,_,M,r),i.speedMs<nr&&M<er?(E="STOPPED_AT_RAILWAY",S=Math.min(S,-2.5)):M<ar&&(E="APPROACHING_STOP"));else{const C=x.signalFlashingAmber||N!==null&&N.signalFlashingAmber;if(x.control==="SIGNALIZED"&&!C&&N!==null){const k=x.armDir==="S"||x.armDir==="N"?N.nsPhase:N.wePhase;if(k==="red"||k==="red_yellow")v=!0,S=so(i.speedMs,_,M,r),i.speedMs<nr&&M<er?(E="STOPPED_AT_RED",S=Math.min(S,-2.5)):M<ar&&(E="APPROACHING_STOP");else if(k==="yellow"){const V=M>.1?i.speedMs*i.speedMs/(2*M):1/0;M>OE&&V<=FE?(v=!0,S=so(i.speedMs,_,M,r),i.speedMs<nr&&M<er?(E="STOPPED_AT_RED",S=Math.min(S,-2.5)):M<ar&&(E="APPROACHING_STOP")):y=!0}else y=!0}else x.isStopSign&&i.stopSignTimer<Id&&(i.speedMs<Pd&&M<er&&(i.stopSignTimer+=r),i.stopSignTimer<Id&&(v=!0,S=so(i.speedMs,_,M,r),i.speedMs<Pd&&M<er?(E="STOPPED_AT_STOP_SIGN",S=Math.min(S,-2.5)):M<ar&&(E="APPROACHING_STOP")))}}let w=!1,A=Ne.maxAccelMs2;const T=l.role==="JUNCTION_TURN"?l:c!==void 0&&c.role==="JUNCTION_TURN"?c:void 0,R=T!==void 0&&(l.id===T.id||h<ar);!v&&T!==void 0&&R&&(eT(i,l,T,h,y,da,t,e,n,fa),fa.mustYield&&(w=!0,i.yieldWaitTimer+=r,A=so(i.speedMs,_,fa.stopDist,r),i.speedMs<nr&&fa.stopDist<er&&(A=Math.min(A,-2.5)))),w||(i.yieldWaitTimer=0),l.role==="JUNCTION_TURN"?o.committedToJunction=!w:T!==void 0&&!v&&!w&&h<4?o.committedToJunction=!0:o.committedToJunction=!1;let F=-1,O=!1;if((l.role==="ROAD_FORWARD"||l.role==="ROAD_ONCOMING")&&i.fromLaneId===-1&&i.laneChangeCooldown<=0&&i.speedMs>WE){if(l.leftNeighborId>=0&&m0(l,h,c,p0)){m=-1;const C=n.getLane(l.leftNeighborId);C!==void 0&&Hl(i,l,g,ai,C,!1,!0,a.laneDanceRate,t,e,n)&&(F=C.id,O=!0)}else if(!v&&!w){if(l.leftNeighborId>=0){const C=n.getLane(l.leftNeighborId);C!==void 0&&Hl(i,l,g,ai,C,!1,!1,a.laneDanceRate,t,e,n)&&(F=C.id,O=!0)}if(F<0&&l.rightNeighborId>=0){const C=n.getLane(l.rightNeighborId);C!==void 0&&Hl(i,l,g,ai,C,!0,!1,a.laneDanceRate,t,e,n)&&(F=C.id,O=!1)}}}let P=g;v&&S<P&&(P=S),w&&A<P&&(P=A),P=pn(P,-Ne.emergencyDecelMs2,Ne.maxAccelMs2);let D;if(E==="STOPPED_AT_RAILWAY"||E==="STOPPED_AT_RED"||E==="STOPPED_AT_STOP_SIGN")D=E;else if(w)D="YIELDING";else if(E==="APPROACHING_STOP"&&S<=g+.25)D="APPROACHING_STOP";else if(F>=0)D="LANE_CHANGE",o.requestLaneChangeToId=F,m=O?-1:1;else if(i.fromLaneId>=0)if(D="LANE_CHANGE",i.blinker!==0)m=i.blinker;else{const N=n.getLane(i.fromLaneId);N!==void 0&&(m=l.laneIndex<N.laneIndex?-1:1)}else l.role==="JUNCTION_TURN"&&l.turnKind!=="straight"&&i.speedMs>=nr?(D="TURNING",m=l.turnKind==="left"?-1:1):ai.found&&ai.gap<XE?D="FOLLOWING":D="CRUISING";P<=YE&&!w&&E!=="STOPPED_AT_RED"&&E!=="STOPPED_AT_RAILWAY"&&E!=="STOPPED_AT_STOP_SIGN"&&(D="EMERGENCY_BRAKE"),o.nextState=D,o.targetAccelMs2=P,o.isBraking=P<KE||i.speedMs<nr,o.blinker=m}const rT=.63,oT=1,Fd=.83,aT=.13,lT=.63,cT=.08,hT=.13,uT=.79,dT=4,fT=107,pT=19,mT=23,gT=37,_T=67,Bd=11,ST=29,MT=Gt.PLAYER_HALF_LENGTH*1.5,xT=13,Ud=.83;function ci(i,t,e){return i<t?t:i>e?e:i}class vT{mood={turnChance:.29,leftTurnBias:.43,laneDanceRate:1,speedSpread:1,sideArmActivity:1};danceSlotPool;danceResult;ambushSlot={laneId:-1,s:0,speedFraction:Ud,forcedNextLaneId:-1,originConnectorId:-1};constructor(){const t=[],e=[];for(let n=0;n<dT;n++){const s={laneId:-1,s:0,speedFraction:Fd,forcedNextLaneId:-1,originConnectorId:-1};t.push(s),e.push(s)}e.length=0,this.danceSlotPool=t,this.danceResult=e}computeMood(t){let e,n,s,r,o;const a=t.phase==="RELIEF"||t.activeSetPiece==="HARVEST_PACK";if(a?(e=.17,n=.29,s=.71,r=.71,o=.65):t.phase==="CRUISE"?(e=.29,n=.43,s=1,r=1,o=1):t.phase==="BUILDUP"?(e=.37,n=.53,s=1.29,r=1.25,o=1.2):(e=.43,n=.61,s=1.43,r=1.4,o=1.35),!a){const l=ci(t.intensity,0,1);e+=l*.07,s+=l*.11,r+=l*.07,o+=l*.11}return t.loopLevel>0&&(e+=Math.min(.23,t.loopLevel*.07),s+=Math.min(.43,t.loopLevel*.13),n+=Math.min(.19,t.loopLevel*.05)),t.activeSetPiece==="LANE_DANCE_PACK"?(s=Math.max(s,1.83),r=Math.max(r,1.65)):t.activeSetPiece==="LEFT_TURN_AMBUSH"&&(e=Math.max(e,.59),n=Math.max(n,.83)),t.district===1?(e+=.07,o+=.17):t.district===0&&(s+=.13),this.mood.turnChance=ci(e,.11,.67),this.mood.leftTurnBias=ci(n,.19,.89),this.mood.laneDanceRate=ci(s,.65,1.93),this.mood.speedSpread=ci(r,.65,1.75),this.mood.sideArmActivity=ci(o,.55,1.65),this.mood}pickChoreographedNextLane(t,e,n){const s=t.nextLaneIds,r=s.length;if(r===0)return-1;let o=0,a=-1,l=0,c=0,h=0;for(let _=0;_<r;_++){const m=s[_];if(m===void 0)continue;const g=e.getLane(m);g!==void 0&&(o++,a=m,g.turnKind==="straight"?l++:g.turnKind==="left"?c++:h++)}if(o===0)return-1;if(o===1)return a;const d=c+h;let u;if(l>0&&d>0){const _=t.role==="SIDE_APPROACH"?ci(n.turnChance+hT,0,uT):n.turnChance;u=Math.random()<_}else u=l===0;let f,p;return u?c>0&&h>0?Math.random()<n.leftTurnBias?(f="left",p=c):(f="right",p=h):c>0?(f="left",p=c):(f="right",p=h):(f="straight",p=l),this.pickNthByTurnKind(s,e,f,p,a)}rollAgentSpeedFraction(t,e=!1){if(e)return lT+Math.random()*cT;const n=aT*t.speedSpread,s=(Math.random()*2-1)*n;return ci(Fd+s,rT,oT)}planLaneDancePack(t,e,n,s){this.danceResult.length=0;const r=s.length;if(r===0)return this.danceResult;const o=t+fT;if(r<2){const m=s[0];if(m===void 0)return this.danceResult;const g=o-mT,x=n(o,m,!1),M=n(g,m,!1);if(x===null||M===null)return this.danceResult;const v=this.projectClampedS(e,x,m,o),S=this.projectClampedS(e,M,m,g);return x.id===M.id&&v-S<Bd?this.danceResult:(this.pushDanceSlot(x.id,v,.67),this.pushDanceSlot(M.id,S,.94),this.danceResult)}let a=1/0,l=-1/0;for(let m=0;m<r;m++){const g=s[m];g!==void 0&&(g<a&&(a=g),g>l&&(l=g))}if(!Number.isFinite(a)||!Number.isFinite(l))return this.danceResult;const c=o-pT,h=n(o,l,!1),d=n(c,l,!1);if(h===null||d===null)return this.danceResult;const u=this.projectClampedS(e,h,l,o),f=this.projectClampedS(e,d,l,c);if(h.id===d.id&&u-f<Bd)return this.danceResult;this.pushDanceSlot(h.id,u,.66),this.pushDanceSlot(d.id,f,.98);const p=o+gT,_=n(p,a,!1);if(_!==null&&_.laneCount>=2&&_.id!==h.id){const m=this.projectClampedS(e,_,a,p);this.pushDanceSlot(_.id,m,.89);const g=o+_T,x=n(g,l,!1);if(x!==null&&x.laneCount>=2){const M=this.projectClampedS(e,x,l,g);(x.id!==h.id||M-u>=ST)&&this.pushDanceSlot(x.id,M,.71)}}return this.danceResult}planLeftTurnAmbush(t,e,n){let s=null,r=-1;for(let h=0;h<e.length;h++){const d=e[h];if(d===void 0||d.armDir!=="N"||d.stopControl!==null&&d.stopControl.connectorId!==t)continue;const u=d.nextLaneIds;for(let f=0;f<u.length;f++){const p=u[f];if(p===void 0)continue;const _=n.getLane(p);if(_!==void 0&&_.role==="JUNCTION_TURN"&&_.turnKind==="left"){(s===null||d.laneIndex<s.laneIndex)&&(s=d,r=_.id);break}}}if(s===null||r<0)return null;const o=s.stopControl!==null?s.stopControl.stopS:s.length,a=Math.min(Gt.PLAYER_HALF_LENGTH,s.length*.25),l=Math.max(a,Math.min(o,s.length)-Gt.PLAYER_HALF_LENGTH),c=ci(o-xT,a,l);return this.ambushSlot.laneId=s.id,this.ambushSlot.s=c,this.ambushSlot.speedFraction=Ud,this.ambushSlot.forcedNextLaneId=r,this.ambushSlot.originConnectorId=t,this.ambushSlot}pickNthByTurnKind(t,e,n,s,r){const o=s<=1?0:Math.floor(Math.random()*s);let a=0;for(let l=0;l<t.length;l++){const c=t[l];if(c===void 0)continue;const h=e.getLane(c);if(!(h===void 0||h.turnKind!==n)){if(a===o)return c;a++}}return r}projectClampedS(t,e,n,s){const r=t.projectOntoLane(e,n,s),o=Math.min(MT,e.length*.25);return ci(r,o,e.length-o)}pushDanceSlot(t,e,n){const s=this.danceResult.length,r=this.danceSlotPool[s];r!==void 0&&(r.laneId=t,r.s=e,r.speedFraction=n,r.forcedNextLaneId=-1,r.originConnectorId=-1,this.danceResult.push(r))}}const es=[-3.4,0,3.4],_o=$t.CURB_X-.65,ir=25/3.6,Gc=2.4,Mr={STOCK:34/3.6,UNLOCK_50:50/3.6,UNLOCK_70:70/3.6},ET=.07,TT=.03,g0=-120,_0=4,S0=11,Wa=.44,Ge={x:0,z:0,dx:0,dz:0,ddx:0,ddz:0},AT={broccoli:.12,drunk_duo:.23,courier:.08},yT={broccoli:.94,drunk_duo:.78,courier:1.15},bT={broccoli:1.08,drunk_duo:.76,courier:1.24},RT={broccoli:3.1,drunk_duo:3.8,courier:3.5},wT={STOCK:1,UNLOCK_50:.86,UNLOCK_70:.76},kd={STOCK:1,UNLOCK_50:1.22,UNLOCK_70:1.4};function Hd(){return{x0:0,z0:0,x1:0,z1:0,x2:0,z2:0,x3:0,z3:0,length:1,t:0,active:!1,mergeIntoRoadAtEnd:!1}}function Gd(i,t){const n=.75+xe(t,0,1)*.5,s=i==="drunk_duo"?0:TT*n,r=ET*n*(i==="drunk_duo"?.55:1),o=Math.random();return o<s?"UNLOCK_70":o<s+r?"UNLOCK_50":"STOCK"}function Wd(i,t,e){const n=Math.max(.5,e);if(t==="UNLOCK_70"){const r=(15.8+Math.random()*3.64)*(.92+.08*n);return xe(r,15.8,Mr.UNLOCK_70)}if(t==="UNLOCK_50"){const r=(11.4+Math.random()*2.49)*(.92+.08*n);return xe(r,11.4,Mr.UNLOCK_50)}let s;return i==="drunk_duo"?s=18+Math.random()*6:i==="courier"?s=26+Math.random()*8:s=22+Math.random()*6,xe(s/3.6*n,4.5,Mr.STOCK)}function CT(i,t,e,n,s){const r=Math.max(2.6,n);if(s){const o=Math.max(1.7,r-1.5),a=Math.max(1.4,r-.85),l=r>5&&Math.random()<.5?o:1.7,c=Math.min(l,a);i.x0=t,i.z0=1.6+Math.random()*.9,i.x1=t+e*Math.min(Math.abs(c-t)*.68,r*.72),i.z1=-.5,i.x2=c,i.z2=-5.8,i.x3=c,i.z3=-11}else{const o=Math.random()<.5?1:-1,a=2.05+Math.random()*.65;i.x0=t,i.z0=o*a,i.x1=t+e*r*.45,i.z1=i.z0*.14,i.x2=-t-e*r*.45,i.z2=-i.z0*.14,i.x3=-t,i.z3=-i.z0}i.t=0,i.active=!0,i.mergeIntoRoadAtEnd=s,i.length=M0(i,S0)}function PT(i,t,e,n){i.x0=t*(e+1.15),i.z0=0,i.x1=t*(e+1.02),i.z1=-4.6,i.x2=n,i.z2=-8.6,i.x3=n,i.z3=-13,i.t=0,i.active=!0,i.mergeIntoRoadAtEnd=!0,i.length=M0(i,S0)}function IT(i,t,e,n,s,r){if(t.stateTimer=Math.max(0,t.stateTimer-n),i.weavePhase+=i.weaveFreq*n,t.bezier.active){LT(i,t,e,n,s,r);return}DT(i,t,e,n,s,r)}function LT(i,t,e,n,s,r){const o=t.bezier;t.bezierAnchorZ+=s*n;const a=i.mode==="crosswalk"?"CROSSWALK_BEZIER":"SIDEWALK_DROP_IN",l=i.mode==="crosswalk"&&i.baseCrossSpeedMs>0?i.baseCrossSpeedMs:i.baseForwardSpeedMs;zd(o,xe(o.t,0,1),Ge);const c=Math.hypot(Ge.dx,Ge.dz),h=c>1e-4?Ge.dx/c:i.crossDir,d=c>1e-4?Ge.dz/c:0;let u=null,f=1/0,p=.25;const _=e.cars;for(let D=0;D<_.length;D++){const N=_[D];if(!N)continue;const C=N.worldVz;if(Math.abs(C)>=.6){const k=(i.z-N.z)/C,V=(N.rig.halfLength+.7)/Math.max(N.speedMs,2);if(k+V<-.05||k-V>1.55)continue;const K=Math.max(0,k-V),at=Math.max(0,k+V),nt=i.x+h*l*K,H=i.x+h*l*at,it=Math.min(nt,H),ct=Math.max(nt,H),ot=N.x+N.worldVx*Math.max(0,k),dt=ot-N.rig.halfWidth-.74,Ct=ot+N.rig.halfWidth+.74;ct>=dt&&it<=Ct&&k<f&&(f=k,u=N,p=V)}else{const k=N.x-i.x,V=N.z-i.z,K=k*h+V*d;if(K<-1||K>l*1.45+2)continue;const at=Math.abs(k*-d+V*h),nt=Math.max(N.rig.halfWidth,N.rig.halfLength*.65)+.75;if(at<nt){const H=Math.max(0,K/Math.max(l,1.5));H<f&&(f=H,u=N,p=.35)}}}let m=l;if(u!==null){if(u.id!==i.lastThreatCarId){i.lastThreatCarId=u.id;const D=i.z>g0&&i.z<_0,N=x0(i.rig.variant,t.powerTier);if(i.botchThreat=D&&Math.random()<N,i.botchThreat)i.crossAction="normal";else if(Math.abs(h)>.25){const C=h>=0?1:-1,V=(u.x+C*(u.rig.halfWidth+.68)-i.x)*C,at=(u.x-C*(u.rig.halfWidth+.76)-i.x)*C,nt=Math.max(.05,f-p),it=Math.max(10.8,l*1.32)*Math.abs(h);V<=it*nt||at<-.15?i.crossAction="dash":i.crossAction="yield"}else i.crossAction=f<.65?"yield":"dash"}if(i.botchThreat)t.aiState="BOTCH_PANIC",m=l;else if(i.crossAction==="dash")t.aiState=a,m=Math.max(11.2,l*1.35);else if(i.crossAction==="yield")if(t.aiState=a,Math.abs(h)>.25){const D=h>=0?1:-1,C=(u.x-D*(u.rig.halfWidth+.78)-i.x)*D;m=C<=.16?0:Math.min(l,C/Math.max(.25,Math.abs(h))*3.8)}else m=Math.min(l*.25,1.5);else t.aiState=a}else i.crossAction="normal",i.botchThreat=!1,t.aiState=a;let g=i.mode==="crosswalk"?i.crossSpeedMs:i.forwardSpeedMs;const x=m<g?16:9.5;g+=(m-g)*Math.min(1,n*x),i.mode==="crosswalk"?i.crossSpeedMs=g:i.forwardSpeedMs=g;const M=Math.max(1,o.length);o.t+=g*n/M;const v=xe(o.t,0,1);zd(o,v,Ge);const S=Ge.dx*Ge.dx+Ge.dz*Ge.dz,E=Math.sqrt(S),y=E>1e-4?Ge.dx/E:h,w=E>1e-4?Ge.dz/E:d;if(o.t>1&&!o.mergeIntoRoadAtEnd){const D=(o.t-1)*M;i.x=Ge.x+y*D,i.z=t.bezierAnchorZ+Ge.z+w*D}else i.x=Ge.x,i.z=t.bezierAnchorZ+Ge.z;const A=y*g,T=w*g,R=Math.atan2(-y,-w),O=(o.t<=1&&S>1e-4?(Ge.dx*Ge.ddz-Ge.dz*Ge.ddx)/(S*E):0)*g*g,U=xe(-O*.055,-Wa,Wa),P=v0(t.powerTier,g,t.aiState);i.latVel+=(A-i.latVel)*Math.min(1,n*12),i.rotX+=(P-i.rotX)*Math.min(1,n*8),i.rotY=R,i.rotZ+=(U-i.rotZ)*Math.min(1,n*11),r.vx=A,r.vz=T,r.rotX=i.rotX,r.rotY=i.rotY,r.rotZ=i.rotZ,o.t>=1&&o.mergeIntoRoadAtEnd&&(o.active=!1,i.mode="road",i.baseX=i.x,i.maneuverTargetX=i.x,i.forwardSpeedMs=Math.max(g,i.baseForwardSpeedMs*.85),i.crossAction="normal",i.botchThreat=!1,i.lastThreatCarId=-1,t.aiState="ROAD_CRUISE",t.stateTimer=.55)}function DT(i,t,e,n,s,r){const o=Math.max(n,1e-4),a=i.x,l=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs,c=Math.max(2,e.curbX-.65),h=Math.max(2,Math.min(_o,e.activeMaxX,c)),d=i.rig.variant,u=t.powerTier,f=bT[d]*kd[u],p=Mr[u]*1.28,_=e.railwayActive&&e.railwayAheadDist>.15&&e.railwayAheadDist<19,m=!_&&e.redLightAheadDist<29&&e.redLightAheadDist>-3;let g=i.baseForwardSpeedMs;if(d==="drunk_duo"&&Math.sin(i.weavePhase*.31)>.72&&(g*=.85),m){const U=u!=="STOCK"||d==="courier"?1.18:1.15;g=Math.min(p,i.baseForwardSpeedMs*U)}if(_){const U=Math.max(0,e.railwayAheadDist-3.1);g=U<=.35?0:Math.min(g,U*2.4)}let x=null,M=1/0,v=!1;const S=e.cars;for(let U=0;U<S.length;U++){const P=S[U];if(!P)continue;const D=P.z-i.z,N=P.worldVz-l,C=P.rig.halfLength+1.5;let k=1/0,V=!1;if(Math.abs(D)<=C)k=0,V=!0;else if(Math.abs(N)>.35){const H=-D/N;H>0&&H<2.15&&(k=H)}if(k===1/0)continue;const K=V?P.x:P.x+P.worldVx*k,at=Math.abs(i.x-K),nt=P.rig.halfWidth+(V?.88:1.08);at<nt&&k<M&&(M=k,x=P,v=V)}let E=!1;if(x!==null){if(x.id!==i.lastThreatCarId){i.lastThreatCarId=x.id;const D=i.z>g0&&i.z<_0,N=x0(d,u);i.botchThreat=D&&Math.random()<N,i.dodgeClearance=kT(d,u),i.dodgeDir=OT(i,S,e.parkedCars,x,M,i.dodgeClearance,h)}const U=xe(i.reactionTtc*yT[d]*wT[u],.34,1.35),P=i.botchThreat?.22:U;if(v||M<=P){E=!0;const D=i.dodgeDir!==0?i.dodgeDir:i.x>=x.x?1:-1;if(i.botchThreat){t.aiState="BOTCH_PANIC";const N=M<.14?-D:D,C=d==="drunk_duo"?1.9:2.5;i.x+=N*C*n,i.baseX=i.x}else{t.aiState="DODGE_NPC";const N=x.x+x.worldVx*Math.min(M,.45),k=xe(N+D*(x.rig.halfWidth+i.dodgeClearance),-h,h)-i.x,V=(M<.34||v?14:10.2)*f;i.x+=xe(k,-V*n,V*n),i.baseX=i.x,i.maneuverTargetX=i.x;const K=Math.min(p,Math.max(g,i.baseForwardSpeedMs*1.18));i.forwardSpeedMs+=(K-i.forwardSpeedMs)*Math.min(1,n*6),Gl(i,S,x.id,n,h)}i.x=xe(i.x,-h,h)}}if(!E){const U=NT(i,e.parkedCars);if(U!==null){E=!0,t.aiState="PARKED_CAR_PEEK";const P=U.x>=0?-1:1,D=d==="courier"?.78:.92,N=xe(U.x+P*(U.halfWidth+D),-h,h),C=(d==="courier"?9.8:8.2)*f;i.x+=xe(N-i.x,-C*n,C*n),i.baseX=i.x,i.maneuverTargetX=N,Gl(i,S,-1,n,h),i.x=xe(i.x,-h,h);const k=Math.min(1,n*(_?12:4));i.forwardSpeedMs+=(g-i.forwardSpeedMs)*k}}if(E)_&&(i.forwardSpeedMs+=(g-i.forwardSpeedMs)*Math.min(1,n*16),g===0&&i.forwardSpeedMs<.08&&(i.forwardSpeedMs=0));else{if(i.maneuverTimer-=n,m)i.maneuverTargetX=FT(i,S,h),i.maneuverTimer<=0&&(i.maneuverTimer=.75);else if(i.maneuverTimer<=0){const D=d==="courier"?1.05:d==="drunk_duo"?1:1.35;i.maneuverTimer=D+Math.random()*1.75,i.maneuverTargetX=BT(i,u,h,e.isWideParking)}if(i.maneuverTargetX=xe(i.maneuverTargetX,-h,h),_?t.aiState="RAILWAY_WAIT":m?t.aiState="RED_LIGHT_RUN":!i.oncoming&&UT(i.maneuverTargetX)?t.aiState="LANE_SPLIT":t.aiState="ROAD_CRUISE",!(_&&i.forwardSpeedMs<.6)){let D=RT[d]*kd[u];d==="drunk_duo"&&Math.sin(i.weavePhase*.29)>.65&&(D*=.45);const N=i.maneuverTargetX-i.baseX;i.baseX+=xe(N,-D*n,D*n);const C=t.aiState==="LANE_SPLIT"||t.aiState==="RED_LIGHT_RUN"||t.aiState==="RAILWAY_WAIT";let k=Math.sin(i.weavePhase)*i.weaveAmp*(C?.42:1);d==="drunk_duo"&&(k+=Math.sin(i.weavePhase*.43+1.1)*.46);const V=xe(i.baseX+k,-h,h),K=Math.min(1,n*(C?9.5:7.5));i.x+=(V-i.x)*K}i.botchThreat||Gl(i,S,-1,n,h),i.x=xe(i.x,-h,h);const P=_?16:m?5:3.2;i.forwardSpeedMs+=(g-i.forwardSpeedMs)*Math.min(1,n*P),_&&g===0&&i.forwardSpeedMs<.08&&(i.forwardSpeedMs=0)}const y=(i.x-a)/o,w=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs;i.z+=(w+s)*n,i.latVel+=(y-i.latVel)*Math.min(1,n*12);const A=i.oncoming?Math.PI:0,T=i.forwardSpeedMs<.25?A:Math.atan2(-i.latVel,-w),R=i.oncoming?1:-1,F=xe(R*i.latVel*.055,-Wa,Wa),O=v0(u,i.forwardSpeedMs,t.aiState);i.rotX+=(O-i.rotX)*Math.min(1,n*8),i.rotY=T,i.rotZ+=(F-i.rotZ)*Math.min(1,n*11),r.vx=y,r.vz=w,r.rotX=i.rotX,r.rotY=i.rotY,r.rotZ=i.rotZ}function zd(i,t,e){const n=1-t,s=n*n,r=t*t,o=s*n,a=3*s*t,l=3*n*r,c=r*t;e.x=o*i.x0+a*i.x1+l*i.x2+c*i.x3,e.z=o*i.z0+a*i.z1+l*i.z2+c*i.z3;const h=3*s,d=6*n*t,u=3*r;e.dx=h*(i.x1-i.x0)+d*(i.x2-i.x1)+u*(i.x3-i.x2),e.dz=h*(i.z1-i.z0)+d*(i.z2-i.z1)+u*(i.z3-i.z2),e.ddx=6*n*(i.x2-2*i.x1+i.x0)+6*t*(i.x3-2*i.x2+i.x1),e.ddz=6*n*(i.z2-2*i.z1+i.z0)+6*t*(i.z3-2*i.z2+i.z1)}function M0(i,t){const e=Math.max(2,t-1);let n=i.x0,s=i.z0,r=0;for(let o=1;o<=e;o++){const a=o/e,l=1-a,c=l*l,h=a*a,d=c*l,u=3*c*a,f=3*l*h,p=h*a,_=d*i.x0+u*i.x1+f*i.x2+p*i.x3,m=d*i.z0+u*i.z1+f*i.z2+p*i.z3;r+=Math.hypot(_-n,m-s),n=_,s=m}return Math.max(1,r)}function NT(i,t){let e=null,n=1/0;for(let s=0;s<t.length;s++){const r=t[s];if(!r||Math.abs(r.z-i.z)>=17)continue;const a=i.oncoming?r.z-i.z:i.z-r.z;a<-(r.halfLength+.8)||Math.abs(r.x-i.x)<r.halfWidth+.85&&a<n&&(n=a,e=r)}return e}function OT(i,t,e,n,s,r,o){const a=n.x-(n.rig.halfWidth+r),l=n.x+(n.rig.halfWidth+r),c=Vd(i,t,e,a,n.id,s,o),h=Vd(i,t,e,l,n.id,s,o);return c>=h?-1:1}function Vd(i,t,e,n,s,r,o){if(Math.abs(n)>o)return-1e3;let a=-Math.abs(n-i.x)*2;i.oncoming&&n>-.55&&(a-=35);const l=i.oncoming?i.forwardSpeedMs:-i.forwardSpeedMs,c=i.z+l*r;for(let h=0;h<t.length;h++){const d=t[h];if(!d||d.id===s)continue;const u=d.z+d.worldVz*r,f=Math.abs(d.z-i.z)<d.rig.halfLength+2.2,p=Math.abs(u-c)<d.rig.halfLength+2.8;if(f||p){const _=d.x+d.worldVx*r,m=Math.abs(n-_);m<d.rig.halfWidth+.52?a-=300:m<d.rig.halfWidth+.85&&(a-=8)}}for(let h=0;h<e.length;h++){const d=e[h];if(!d)continue;const u=Math.abs(d.z-i.z)<d.halfLength+2.2,f=Math.abs(d.z-c)<d.halfLength+2.6;(u||f)&&Math.abs(n-d.x)<d.halfWidth+.65&&(a-=260)}return a}function Gl(i,t,e,n,s){for(let r=0;r<t.length;r++){const o=t[r];if(!(!o||o.id===e)&&Math.abs(o.z-i.z)<o.rig.halfLength+1.35){const a=o.rig.halfWidth+.56,l=i.x-o.x;if(Math.abs(l)<a){const c=l>=0?1:-1;i.x=xe(i.x+c*Math.min(11*n,a-Math.abs(l)),-s,s)}}}}function FT(i,t,e){let n=i.oncoming?Math.max(-e+.3,-.75):0,s=-1/0;for(let r=0;r<es.length;r++){const o=es[r];if(o===void 0||Math.abs(o)>e-.15||i.oncoming&&o>-.45)continue;let a=-Math.abs(o-i.x)*1.4;for(let l=0;l<t.length;l++){const c=t[l];if(!c)continue;const h=i.oncoming?c.z-i.z:i.z-c.z;if(h<-2||h>28)continue;const d=Math.abs(o-c.x);d<c.rig.halfWidth+.55?a-=120:d<c.rig.halfWidth+.95&&(a-=6)}a>s&&(s=a,n=o)}return xe(n,-e,e)}function BT(i,t,e,n){if(i.oncoming){const a=xe(i.homeLaneX,-e+.25,-.85),l=(Math.random()-.5)*.9;return xe(a+l,-e+.25,-.85)}const s=i.rig.variant,r=s==="courier"?.72:t!=="STOCK"?.56:s==="drunk_duo"?.16:.3,o=Math.random();if(o<r){const a=es[Math.floor(Math.random()*es.length)]??0,l=s==="courier"?.28:.65;return xe(a+(Math.random()-.5)*l,-e,e)}if(o<r+.36){const l=(Math.random()<.5?-1:1)*(2+Math.random()*2.2);return xe(i.x+l,-e+.3,e-.3)}return n&&s==="broccoli"&&Math.random()<.45?xe(e-.25-Math.random()*.85,.8,e):.8+Math.random()*Math.max(.6,e-1.1)}function UT(i){for(let t=0;t<es.length;t++){const e=es[t];if(e!==void 0&&Math.abs(i-e)<.55)return!0}return!1}function x0(i,t){const e=AT[i];return t==="UNLOCK_70"?e*.85:e}function kT(i,t){return t==="UNLOCK_70"?.44+Math.random()*.18:t==="UNLOCK_50"?.5+Math.random()*.22:i==="courier"?.52+Math.random()*.22:.6+Math.random()*.28}function v0(i,t,e){return i==="UNLOCK_70"?-.05-.06*xe(t/Mr.UNLOCK_70,0,1):i==="UNLOCK_50"?-.03-.04*xe(t/Mr.UNLOCK_50,0,1):0}function xe(i,t,e){return i<t?t:i>e?e:i}const HT=4.2,GT=.72,Xd=25/3.6,WT=.2,Yd=.18,zT=.42,VT=21,Kd=.82;function pa(i,t,e,n,s,r,o,a,l,c,h,d,u,f){const p=i.x-t,_=i.z-e,m=o+a+.5;if(Math.abs(p)>m||Math.abs(_)>m)return!1;const g=p*n+_*s,x=p*s-_*n,M=Math.min(zT,r*.55,o*.35),v=r-M,S=o-M,E=M+a,y=Math.max(-v,Math.min(v,g)),w=Math.max(-S,Math.min(S,x)),A=g-y,T=x-w,R=Math.hypot(A,T);if(R>=E)return!1;let F,O,U;if(R>1e-4)F=A/R,O=T/R,U=Math.max(.18,E-R+.08);else{const at=v-Math.abs(g),nt=S-Math.abs(x);at<=nt?(F=g>=0?1:-1,O=0,U=at+E+.08):(F=0,O=x>=0?1:-1,U=nt+E+.08)}const P=F*n+O*s,D=F*s-O*n,N=l-h,C=c-u,k=Math.max(0,N*P+C*D),V=Math.abs(-N*D+C*P),K=Math.hypot(k,V*WT,Math.abs(d)*.35);return f.worldNx=P,f.worldNz=D,f.pushDist=U,f.normalSpeed=k,f.tangentSpeed=V,f.effectiveImpact=K,!0}function Zd(i,t,e,n){if(i.fallen)return!1;const{worldNx:s,worldNz:r,pushDist:o,normalSpeed:a,effectiveImpact:l}=n;if(Math.abs(s)<GT||a>=Gc||l>=HT)return!1;const c=Math.max(2.4,Math.min(_o,e)),h=i.x+s*(o+.14);return Math.abs(h)>=c-.08&&s*i.x>0?!1:(i.x=Math.max(-c,Math.min(c,h)),i.z+=r*o,i.baseX=i.x,i.maneuverTargetX=Math.max(-c,Math.min(c,i.x+Math.sign(s)*(.9+a*.18))),i.maneuverTimer=Math.max(i.maneuverTimer,.75),i.latVel+=s*(5.2+a*.85),i.mode==="road"&&i.oncoming?(i.rotZ=Math.max(-.42,Math.min(.42,i.latVel*.06)),i.rotY=Math.PI+Math.max(-.34,Math.min(.34,i.latVel*.045))):(i.rotZ=Math.max(-.42,Math.min(.42,-i.latVel*.06)),i.mode==="road"&&(i.rotY=Math.max(-.34,Math.min(.34,-i.latVel*.045)))),i.hitCooldown=.18,i.lastHitById=t,!0)}function XT(i){if(!i.fallen){i.fallen=!0,i.y=Kd;for(let t=0;t<i.rig.root.children.length;t++){const e=i.rig.root.children[t];e&&(e.position.y=-Kd)}}}function Wl(i,t,e,n,s){XT(i);const{worldNx:r,worldNz:o,pushDist:a,normalSpeed:l,tangentSpeed:c}=s;i.x+=r*a,i.z+=o*a;const h=Math.max((1+.72)*l,4.2);i.vx+=r*h,i.vz+=o*h;const d=-o,u=r,f=(e-i.vx)*d+(n-i.vz)*u;i.vx+=d*f*.14,i.vz+=u*f*.14,i.vy=Math.max(i.vy,1.3+l*.28+c*.03);const p=3.8+l*.42+c*.1;i.angVz-=r*p,i.angVx+=o*p,i.angVy+=(Math.random()-.5)*(3.5+l*.38+c*.12),i.hitCooldown=.14,i.lastHitById=t}function YT(i,t,e,n,s,r,o){i.vy-=VT*t;const a=Math.exp(-.2*t);if(i.vx*=a,i.vz*=a,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=(i.vz+e)*t,i.rotX+=i.angVx*t,i.rotY+=i.angVy*t,i.rotZ+=i.angVz*t,Math.abs(i.x)>n){const h=Math.abs(i.vx),d=Math.hypot(i.vy,i.vz),u=Math.hypot(h,d*Yd);if(i.x=Math.sign(i.x)*n,u>=Xd)return qd(i,u,s,r,o),!0;i.vx=-i.vx*.62,i.vy=Math.max(i.vy,1.6),i.angVz+=Math.sign(i.vx)*4.5,h>2.2&&i.z>-100&&i.z<12&&(o.bumpIntensity=Math.max(o.bumpIntensity,Math.min(.75,.22+h*.055)))}const l=Math.abs(Math.cos(i.rotX)*Math.cos(i.rotZ)-Math.sin(i.rotX)*Math.sin(i.rotY)*Math.sin(i.rotZ)),c=.24+.58*l;if(i.y<=c)if(i.y=c,i.vy<-.65){const h=-i.vy,d=Math.hypot(i.vx,i.vz),u=Math.hypot(h,d*Yd);if(u>=Xd)return qd(i,u,s,r,o),!0;i.vy=h*.56,i.vx*=.8,i.vz*=.8,i.angVx*=.72,i.angVy*=.76,i.angVz*=.72,h>2&&i.z>-100&&i.z<12&&(o.bumpIntensity=Math.max(o.bumpIntensity,Math.min(.75,.2+h*.075)))}else{i.vy=0;const h=Math.exp(-2.8*t);i.vx*=h,i.vz*=h;const d=Math.exp(-5*t);if(i.angVx*=d,i.angVy*=d,i.angVz*=d,l>.14){const u=i.rotZ>=0?Math.PI*.5:-Math.PI*.5;i.rotZ+=(u-i.rotZ)*Math.min(1,t*6.5)}}return!1}function qd(i,t,e,n,s){i.z>-125&&i.z<12&&(s.npcHitKukuriniarz=!0);const r=Math.hypot(i.vx,i.vz),o=r>.4?i.vx/r:0,a=r>.4?i.vz/r:-1,l=Math.max(.28,i.y),c=Math.max(t,11);e.spawnSpray(i.x,l,i.z,c,o,a,60),n.spawnDebris(i.x,i.z,c,o,a,i.rig.debrisSpecs,i.vz*.65)}function ma(i,t,e,n,s,r,o,a,l,c,h,d,u,f){const p=a-c,_=l-h,m=Math.hypot(p,_),g=m>.5?p/m:0,x=m>.5?_/m:-1,M=i.x-t,v=i.z-e,S=M*n+v*s,E=M*s-v*n,y=Math.abs(S)/Math.max(r,.5),w=Math.abs(E)/Math.max(o,.5),A=Math.atan2(y,w)/(Math.PI*.5),T=S>=0?1:-1,R=n*T,F=s*T,O=A*.9,U=1-O;let P=g*U+R*O,D=x*U+F*O;const N=Math.hypot(P,D);N>1e-4?(P/=N,D/=N):(P=R,D=F);const C=Math.max(m,10),k=Math.max(Math.abs(p)+7.5+m*.22,10),V=C*(1-A)+k*A,K=l*(1-A*.85),at=i.fallen?Math.max(.28,i.y):.9;u.spawnSpray(i.x,at,i.z,V,P,D,d),f.spawnDebris(i.x,i.z,V,P,D,i.rig.debrisSpecs,K)}const ga=36,Jd=2.3,KT=3.7;class ZT{root=new he;shared;blood;debris;laneGraph=new SE;choreographer=new vT;agents=[];activeMood=c0;trackedConnectors=new Map;parkedCars=[];parkedBatches=[];npcPool={0:[],1:[],2:[]};kukuriniarze=[];kukPool={broccoli:[],drunk_duo:[],courier:[]};kukPoolThemeIndex;nextCarId=1;carSpawnTimer=1.6;kukSpawnTimer=.7;blinkerClock=0;brainOut=qE();kukBrainOut={vx:0,vz:0,rotX:0,rotY:0,rotZ:0};kukWorldCtx;spawnPose={x:0,d:0,tangentX:0,tangentD:1,yaw:0,curvature:0};playerSnapshot={x:0,d:0,yaw:0,cosYaw:1,sinYaw:0,vx:0,vd:0,speedMs:0,halfWidth:Gt.PLAYER_HALF_WIDTH,halfLength:Gt.PLAYER_HALF_LENGTH};tmpQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:$t.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Jt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Jt.WIDE_2X2.forwardLaneXs};tmpLookQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:$t.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Jt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Jt.WIDE_2X2.forwardLaneXs};tmpMidQuery={pieceId:0,pieceKind:"road",profile:"WIDE_2X2",leftCurbX:-8.3,rightCurbX:$t.CURB_X,openLeft:!1,openRight:!1,oncomingLaneXs:Jt.WIDE_2X2.oncomingLaneXs,forwardLaneXs:Jt.WIDE_2X2.forwardLaneXs};result={pointsEarned:0,playerHitKukuriniarz:!1,npcHitKukuriniarz:!1,playerBumpedKukuriniarz:!1,bumpIntensity:0,playerCrashedCar:!1,crashReason:null};contact={worldNx:0,worldNz:-1,pushDist:0,normalSpeed:0,tangentSpeed:0,effectiveImpact:0};perfCounters={syncMs:0,agentsMs:0,kukMs:0,agentsCount:0,parkedCount:0,kukCount:0,lanesCount:0};getPerfCounters(){return this.perfCounters.agentsCount=this.agents.length,this.perfCounters.parkedCount=this.parkedCars.length,this.perfCounters.kukCount=this.kukuriniarze.length,this.perfCounters.lanesCount=this.laneGraph.getLaneCount(),this.perfCounters}constructor(t,e,n){this.shared=t,this.blood=e,this.debris=n,this.kukWorldCtx={cars:this.agents,parkedCars:this.parkedCars,activeMaxX:_o,curbX:$t.CURB_X,isWideParking:!1,redLightAheadDist:1/0,railwayAheadDist:1/0,railwayActive:!1},this.kukPoolThemeIndex=La(),_x(this.shared),this.prewarmNpcPool(),this.prewarmKukuriniarzPool()}onThemeChanged(){const t=ni();for(let n=0;n<this.parkedBatches.length;n++)this.parkedBatches[n]?.applyTheme(t);const e=La();e!==this.kukPoolThemeIndex&&(this.kukPoolThemeIndex=e,this.disposeIdlePool(),this.prewarmKukuriniarzPool())}prewarmNpcPool(){const t=[0,1,2];for(let e=0;e<t.length;e++){const n=t[e],s=this.npcPool[n];for(;s.length<4;)s.push(uo(n,0,this.shared))}}acquireNpcCar(t,e){const n=this.npcPool[t],s=n.length>0?n.pop():uo(t,e,this.shared);return s.setColorSlot(e),s.setBraking(!1),s.setBlinker(0,!1),s.setWheelsVisible(!1),s.root.visible=!0,s.bodyGroup.rotation.set(0,0,0),s.frontWheelPivots[0].rotation.y=0,s.frontWheelPivots[1].rotation.y=0,s}releaseNpcCar(t){t.root.parent===this.root&&this.root.remove(t.root),t.setBraking(!1),t.setBlinker(0,!1);const e=this.npcPool[t.variant];e.length<6&&e.push(t)}prewarmKukuriniarzPool(){const t=[["broccoli",6],["drunk_duo",3],["courier",4]];for(let e=0;e<t.length;e++){const n=t[e];if(!n)continue;const[s,r]=n,o=this.kukPool[s];for(;o.length<r;)o.push(go(s,this.shared))}}disposeIdlePool(){const t=["broccoli","drunk_duo","courier"];for(let e=0;e<t.length;e++){const n=this.kukPool[t[e]];for(let s=0;s<n.length;s++)n[s]?.dispose();n.length=0}}acquireKukuriniarz(t){const e=this.kukPool[t];if(e.length>0){const n=Math.floor(Math.random()*e.length),s=e[n],r=e.pop();return n<e.length&&(e[n]=r),s}return go(t,this.shared)}releaseKukuriniarz(t,e){if(t.root.parent===this.root&&this.root.remove(t.root),e!==this.kukPoolThemeIndex){t.dispose();return}t.root.position.set(0,0,0),t.root.rotation.set(0,0,0);for(let r=0;r<t.root.children.length;r++){const o=t.root.children[r];o&&(o.position.y=0)}const n=this.kukPool[t.variant],s=t.variant==="broccoli"?6:t.variant==="courier"?4:3;n.length<s?n.push(t):t.dispose()}reset(t,e=0){for(let n=0;n<this.agents.length;n++){const s=this.agents[n];s&&this.releaseNpcCar(s.rig)}this.agents.length=0,this.trackedConnectors.clear(),this.laneGraph.reset();for(let n=0;n<this.parkedBatches.length;n++){const s=this.parkedBatches[n];s&&(s.group.parent===this.root&&this.root.remove(s.group),s.dispose())}this.parkedBatches.length=0,this.parkedCars.length=0;for(let n=0;n<this.kukuriniarze.length;n++){const s=this.kukuriniarze[n];s&&this.releaseKukuriniarz(s.rig,s.themeIndex)}if(this.kukuriniarze.length=0,this.carSpawnTimer=2,this.kukSpawnTimer=1.8,this.blinkerClock=0,t)for(let n=0;n<t.length;n++){const s=t[n];s&&(this.laneGraph.addPiece(s),this.registerConnectorForTraffic(s,e),this.spawnParkedCarsForPiece(s,e))}}spawnOpeningKukuriniarz(){this.spawnRoadKukuriniarz(-56,$t.START_LANE_X-.5,"broccoli",!1,1,$t.CURB_X-.65)}spawnCrosswalkRiders(t,e,n){const s=n.getDifficulty();if(this.activeMood=this.choreographer.computeMood(s),this.kukuriniarze.length>=s.maxKukuriniarze+1)return;const r=n.queryRoadAt(t,e,this.tmpQuery),o=Math.max(Math.abs(r.leftCurbX),Math.abs(r.rightCurbX)),a=s.activeSetPiece==="CROSSWALK_GAUNTLET",l=a?2:Math.random()<.72-s.intensity*.18?1:2,c=Math.random()<.5?1:-1;for(let h=0;h<l;h++){const d=a&&h===1?c===1?-1:1:Math.random()<.5?1:-1,u=-d*(o+1.2+h*3.4),f=n.director.pickKukuriniarzVariant(),p=Gd(f,s.intensity),_=this.acquireKukuriniarz(f),m=Hd(),g=f!=="drunk_duo"&&Math.random()<.31;CT(m,u,d,o,g),_.root.rotation.y=d===1?-Math.PI*.5:Math.PI*.5;const x=(h-.5)*1.1,M=t+x;_.root.position.set(u,0,M),this.root.add(_.root);const v=Wd(f,p,s.kukSpeedScale),S=Math.min(v,(5.2+Math.random()*2.4)*s.kukSpeedScale);this.kukuriniarze.push({rig:_,themeIndex:this.kukPoolThemeIndex,x:u,y:0,z:M,mode:"crosswalk",oncoming:!1,homeLaneX:u,fallen:!1,vx:d*S,vy:0,vz:0,rotX:0,rotY:_.root.rotation.y,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:v,baseForwardSpeedMs:v,crossDir:d,crossSpeedMs:S,baseCrossSpeedMs:S,weavePhase:Math.random()*Math.PI*2,weaveFreq:3,weaveAmp:.15,baseX:u,maneuverTargetX:u,maneuverTimer:0,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.72,reactionTtc:.85,crossAction:"normal",brainState:{aiState:"CROSSWALK_BEZIER",powerTier:p,bezier:m,bezierAnchorZ:M,stateTimer:0}})}}update(t,e,n,s,r,o,a,l,c,h,d,u,f,p=!1){const _=p?performance.now():0;this.result.pointsEarned=0,this.result.playerHitKukuriniarz=!1,this.result.npcHitKukuriniarz=!1,this.result.playerBumpedKukuriniarz=!1,this.result.bumpIntensity=0,this.result.playerCrashedCar=!1,this.result.crashReason=null;const m=r.getDifficulty();this.activeMood=this.choreographer.computeMood(m);for(let v=0;v<s.length;v++){const S=s[v];S!==void 0&&(this.laneGraph.removePiece(S),this.trackedConnectors.delete(S),this.removeParkedCarsForPiece(S))}for(let v=0;v<n.length;v++){const S=n[v];S&&(this.laneGraph.addPiece(S),this.registerConnectorForTraffic(S,e),this.spawnParkedCarsForPiece(S,e))}if(f){this.updateConnectorSideSpawns(e,o,d,u);const v=r.director.consumeRoadScenario(e,this.kukuriniarze.length);if(v.kind!=="NONE"&&this.executeDirectorScenario(v.kind,v.targetRouteDist,e,r,m.kukSpeedScale,m.maxMovingCars),this.carSpawnTimer-=t*(.55+d/30)*m.carSpawnRate,this.carSpawnTimer<=0&&this.agents.length<m.maxMovingCars&&(Math.random()<m.formationChance&&this.agents.length<=m.maxMovingCars-2?(this.spawnNpcFormation(e,r,m.maxMovingCars),this.carSpawnTimer=2+Math.random()*1.5):(this.spawnNpcCar(e,r,m.oncomingCarBias),this.carSpawnTimer=1.45+Math.random()*1.5)),this.kukSpawnTimer-=t*(.45+d/34)*(.9+m.intensity*.35)*m.kukSpawnRate,this.kukSpawnTimer<=0&&this.kukuriniarze.length<m.maxKukuriniarze){const S=Math.random()<m.oncomingKukChance,E=S?-178-Math.random()*26:-140-Math.random()*35;let y=!1;for(let w=0;w<this.kukuriniarze.length;w++){const A=this.kukuriniarze[w];if(A&&Math.abs(A.z-E)<26){y=!0;break}}if(y)this.kukSpawnTimer=.6;else{const w=r.queryRoadAt(E,e,this.tmpQuery),A=w.profile==="WIDE_PARKING"?3.35:Math.max(2.6,Math.min(Math.abs(w.leftCurbX),Math.abs(w.rightCurbX))-.65);this.spawnRoadKukuriniarz(E,void 0,r.director.pickKukuriniarzVariant(),S,m.kukSpeedScale,A),this.kukSpawnTimer=2.2-m.intensity*.55+Math.random()*1.9}}}for(let v=0;v<this.parkedBatches.length;v++){const S=this.parkedBatches[v];S&&(S.group.position.z=e-S.pieceStartDist)}for(let v=0;v<this.parkedCars.length;v++){const S=this.parkedCars[v];S&&(S.z=e-S.pieceStartDist+S.localZ,Math.abs(S.z)<6.5&&Ru(o,0,l,c,Gt.PLAYER_HALF_WIDTH-.1,Gt.PLAYER_HALF_LENGTH-.14,S.x,S.z,S.cosYaw,S.sinYaw,S.halfWidth-.04,S.halfLength-.04)&&(this.result.playerCrashedCar=!0,this.result.crashReason="CAR"))}const g=p?performance.now():0;p&&(this.perfCounters.syncMs=g-_),this.playerSnapshot.x=o,this.playerSnapshot.d=e,this.playerSnapshot.yaw=a,this.playerSnapshot.cosYaw=l,this.playerSnapshot.sinYaw=c,this.playerSnapshot.vx=h,this.playerSnapshot.vd=d,this.playerSnapshot.speedMs=Math.hypot(h,d);const x=this.playerSnapshot;this.blinkerClock+=t;for(let v=this.agents.length-1;v>=0;v--){const S=this.agents[v];if(!S)continue;const E=this.laneGraph.getLane(S.laneId);if(E&&S.nextLaneId===-1&&E.nextLaneIds.length>0&&(S.nextLaneId=this.choreographer.pickChoreographedNextLane(E,this.laneGraph,this.activeMood)),S.interceptConnectorId!==-1){const T=this.trackedConnectors.get(S.interceptConnectorId);if(!T||!E||E.role!=="SIDE_APPROACH")S.interceptConnectorId=-1,S.desiredSpeedMs=Math.max(S.desiredSpeedMs,Gt.NPC_MAX_SPEED_MS*.87);else{const R=T.spec,F=e-R.startDist+R.centerLocalZ,O=Math.sin(S.yaw),U=(o-S.x)*O;if(F>=-4||d<4.5||U<=1.5)S.interceptConnectorId=-1,S.desiredSpeedMs=Math.min(E.speedLimitMs,Gt.NPC_MAX_SPEED_MS*.93);else{const P=Math.abs(F)/d;if(P>4.7)S.interceptConnectorId=-1,S.desiredSpeedMs=Math.min(E.speedLimitMs,Gt.NPC_MAX_SPEED_MS*.89);else{const D=U/Math.max(P,.35),N=23/3.6;S.desiredSpeedMs=Math.min(E.speedLimitMs,Math.max(N,Math.min(Gt.NPC_MAX_SPEED_MS,D)))}}}}if(sT(S,this.agents,x,this.laneGraph,u,t,this.brainOut,this.activeMood),S.state=this.brainOut.nextState,S.isBraking=this.brainOut.isBraking,S.blinker=this.brainOut.blinker,S.committedToJunction=this.brainOut.committedToJunction,S.rig.setBraking(S.isBraking),S.blinker!==0){const T=(Math.floor((this.blinkerClock+S.id*.17)*2.9)&1)===0;S.rig.setBlinker(S.blinker,T)}else S.rig.setBlinker(0,!1);if(this.brainOut.requestLaneChangeToId>=0){const T=this.laneGraph.getLane(this.brainOut.requestLaneChangeToId);T&&(S.fromLaneId=S.laneId,S.laneId=T.id,S.s=this.laneGraph.projectOntoLane(T,S.x,S.d),S.nextLaneId=-1,S.laneChangeT=0,S.laneChangeDuration=Jd,S.laneChangeCooldown=KT)}LE(S,this.laneGraph,t,this.brainOut.targetAccelMs2,e);const y=Math.abs(S.x)>58,w=E===void 0&&(S.z>12||S.z<-210||Math.abs(S.x)>22);if(S.z>28||S.z<-245||y||w){this.releaseNpcCar(S.rig),this.agents.splice(v,1);continue}const A=S.z>-195&&S.z<11;if(S.rig.root.visible=A,A&&S.rig.setWheelsVisible(S.z>-46&&S.z<9&&Math.abs(S.x)<22),Math.abs(S.z)<6.5&&Ru(o,0,l,c,Gt.PLAYER_HALF_WIDTH-.1,Gt.PLAYER_HALF_LENGTH-.14,S.x,S.z,S.cosYaw,S.sinYaw,S.rig.halfWidth-.04,S.rig.halfLength-.04)){this.result.playerCrashedCar=!0;const T=S.originConnectorId!==-1?this.trackedConnectors.get(S.originConnectorId):void 0,R=T!==void 0&&(T.spec.playerSubordinateSign!==null||T.spec.yieldToWest||T.spec.yieldToEast);this.result.crashReason=R?"CROSS_TRAFFIC":"CAR"}}const M=p?performance.now():0;p&&(this.perfCounters.agentsMs=M-g);for(let v=this.kukuriniarze.length-1;v>=0;v--){const S=this.kukuriniarze[v];if(!S)continue;S.hitCooldown>0&&(S.hitCooldown=Math.max(0,S.hitCooldown-t));let E=0,y=0,w=0;const A=r.queryRoadAt(S.z,e,this.tmpQuery),T=A.profile==="WIDE_PARKING"?3.45:Math.max(2.6,Math.min(Math.abs(A.leftCurbX),Math.abs(A.rightCurbX))-.55);if(S.fallen){const N=Math.max(3.5,Math.min(Math.abs(A.leftCurbX),Math.abs(A.rightCurbX))-.42);if(YT(S,t,d,N,this.blood,this.debris,this.result)){this.removeKukuriniarz(v);continue}E=S.vx,y=S.vy,w=S.vz,S.rig.root.position.set(S.x,S.y,S.z),S.rig.root.rotation.set(S.rotX,S.rotY,S.rotZ)}else this.kukWorldCtx.activeMaxX=T,this.kukWorldCtx.curbX=Math.max(Math.abs(A.leftCurbX),Math.abs(A.rightCurbX)),this.kukWorldCtx.isWideParking=A.profile==="WIDE_PARKING",this.populateKukConnectorHazards(S.z,S.oncoming,e,u),IT(S,S.brainState,this.kukWorldCtx,t,d,this.kukBrainOut),E=this.kukBrainOut.vx,y=0,w=this.kukBrainOut.vz,S.vx=E,S.vy=0,S.vz=w,S.rotX=this.kukBrainOut.rotX,S.rotY=this.kukBrainOut.rotY,S.rotZ=this.kukBrainOut.rotZ,S.rig.root.position.set(S.x,S.y,S.z),S.rig.root.rotation.set(S.rotX,S.rotY,S.rotZ);if(S.z>16||S.z<-230||Math.abs(S.x)>$t.SIDEWALK_OUTER_X+6){this.removeKukuriniarz(v);continue}if(S.fallen&&S.y>1.65)continue;const R=S.hitCooldown>0&&S.lastHitById===0,F=S.fallen?.46:.34;if(!R&&pa(S,o,0,l,c,Gt.PLAYER_HALF_WIDTH,Gt.PLAYER_HALF_LENGTH,F,h,-d,E,y,w,this.contact))if(this.contact.effectiveImpact>=ir){this.result.pointsEarned+=S.rig.scoreValue,this.result.playerHitKukuriniarz=!0,ma(S,o,0,l,c,Gt.PLAYER_HALF_WIDTH,Gt.PLAYER_HALF_LENGTH,h,-d,E,w,S.rig.variant==="drunk_duo"?145:95,this.blood,this.debris),this.removeKukuriniarz(v);continue}else Zd(S,0,T,this.contact)?(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.4,.18+this.contact.normalSpeed/Gc*.2)),S.rig.root.position.set(S.x,S.y,S.z),S.rig.root.rotation.set(S.rotX,S.rotY,S.rotZ)):(Wl(S,0,h,-d,this.contact),this.result.playerBumpedKukuriniarz=!0,this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(1,.28+this.contact.effectiveImpact/ir*.7)),S.rig.root.position.set(S.x,S.y,S.z),S.rig.root.rotation.set(S.rotX,S.rotY,S.rotZ));let O=!1;for(let N=0;N<this.agents.length;N++){const C=this.agents[N];if(C&&!(S.hitCooldown>0&&S.lastHitById===C.id)&&pa(S,C.x,C.z,C.cosYaw,C.sinYaw,C.rig.halfWidth,C.rig.halfLength,F,C.worldVx,C.worldVz,S.vx,S.vy,S.vz,this.contact)){this.contact.effectiveImpact>=ir?(O=!0,S.z>-125&&S.z<12&&(this.result.npcHitKukuriniarz=!0),ma(S,C.x,C.z,C.cosYaw,C.sinYaw,C.rig.halfWidth,C.rig.halfLength,C.worldVx,C.worldVz,S.vx,S.vz,60,this.blood,this.debris)):Zd(S,C.id,T,this.contact)?(S.z>-100&&S.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.35,.15+this.contact.normalSpeed/Gc*.18))),S.rig.root.position.set(S.x,S.y,S.z),S.rig.root.rotation.set(S.rotX,S.rotY,S.rotZ)):(Wl(S,C.id,C.worldVx,C.worldVz,this.contact),S.z>-100&&S.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.85,.22+this.contact.effectiveImpact/ir*.55))),S.rig.root.position.set(S.x,S.y,S.z),S.rig.root.rotation.set(S.rotX,S.rotY,S.rotZ));break}}if(O){this.removeKukuriniarz(v);continue}let U=!1;for(let N=0;N<this.parkedCars.length;N++){const C=this.parkedCars[N];if(C&&!(Math.abs(C.z-S.z)>4.2)&&!(S.hitCooldown>0&&S.lastHitById===C.id)&&pa(S,C.x,C.z,C.cosYaw,C.sinYaw,C.halfWidth,C.halfLength,F,0,0,S.vx,S.vy,S.vz,this.contact)){this.contact.effectiveImpact>=ir?(U=!0,S.z>-125&&S.z<12&&(this.result.npcHitKukuriniarz=!0),ma(S,C.x,C.z,C.cosYaw,C.sinYaw,C.halfWidth,C.halfLength,0,0,S.vx,S.vz,60,this.blood,this.debris)):(Wl(S,C.id,0,0,this.contact),S.z>-100&&S.z<12&&(this.result.bumpIntensity=Math.max(this.result.bumpIntensity,Math.min(.75,.2+this.contact.effectiveImpact/ir*.5))),S.rig.root.position.set(S.x,S.y,S.z),S.rig.root.rotation.set(S.rotX,S.rotY,S.rotZ));break}}if(U){this.removeKukuriniarz(v);continue}const P=u.getActiveTrains();let D=!1;for(let N=0;N<P.length;N++){const C=P[N];if(C&&!(Math.abs(S.z-C.z)>C.halfWidth+2.2)&&pa(S,C.x,C.z,0,C.dir,C.halfWidth,C.halfLength,F,C.vx,0,S.vx,S.vy,S.vz,this.contact)){D=!0,S.z>-125&&S.z<12&&(this.result.npcHitKukuriniarz=!0),ma(S,C.x,C.z,0,C.dir,C.halfWidth,C.halfLength,C.vx,0,S.vx,S.vz,S.rig.variant==="drunk_duo"?130:95,this.blood,this.debris);break}}D&&this.removeKukuriniarz(v)}return p&&(this.perfCounters.kukMs=performance.now()-M),this.result}removeKukuriniarz(t){const e=this.kukuriniarze[t];e&&this.releaseKukuriniarz(e.rig,e.themeIndex),this.kukuriniarze.splice(t,1)}spawnParkedCarsForPiece(t,e){if(t.kind!=="road"||t.parkedCars.length===0)return;const n=Mx(t.id,t.startDist,t.parkedCars,this.shared);n.group.position.z=e-t.startDist,this.root.add(n.group),this.parkedBatches.push(n);for(let s=0;s<t.parkedCars.length;s++){const r=t.parkedCars[s];if(!r)continue;const o=Sx(r.variant),a=e-t.startDist+r.localZ;this.parkedCars.push({id:this.nextCarId++,pieceId:t.id,pieceStartDist:t.startDist,localZ:r.localZ,halfWidth:o.halfWidth,halfLength:o.halfLength,x:r.x,z:a,cosYaw:Math.cos(r.yaw),sinYaw:-Math.sin(r.yaw)})}}removeParkedCarsForPiece(t){for(let e=this.parkedBatches.length-1;e>=0;e--){const n=this.parkedBatches[e];n&&n.pieceId===t&&(n.group.parent===this.root&&this.root.remove(n.group),n.dispose(),this.parkedBatches.splice(e,1))}for(let e=this.parkedCars.length-1;e>=0;e--){const n=this.parkedCars[e];n&&n.pieceId===t&&this.parkedCars.splice(e,1)}}registerConnectorForTraffic(t,e){if(t.kind==="connector"&&t.connectorKind!=="SEAMLESS_PARKING"&&(this.trackedConnectors.set(t.id,{spec:t,crossSpawned:t.arms.W===null&&t.arms.E===null}),!(t.arms.W===null&&t.arms.E===null)&&(t.control==="PRIORITY_PAIR"||t.control==="EQUAL_RIGHT_HAND"||t.control==="SIGNALIZED"&&t.signalFlashingAmber))){const n=Math.min(.85,.52*this.activeMood.sideArmActivity);t.arms.W!==null&&!t.yieldToWest&&Math.random()<n&&this.trySpawnSideArmAgent(t.id,"W",.58,e,.78),t.arms.E!==null&&!t.yieldToEast&&Math.random()<n&&this.trySpawnSideArmAgent(t.id,"E",.58,e,.78)}}updateConnectorSideSpawns(t,e,n,s){for(const r of this.trackedConnectors.values()){if(r.crossSpawned)continue;const o=r.spec,a=t-o.startDist+o.centerLocalZ;if(o.control==="SIGNALIZED"&&!o.signalFlashingAmber){const l=s.getConnectorRuntime(o.id);if(l&&(l.wePhase==="green"||l.wePhase==="red_yellow")&&a>-84&&a<-18){r.crossSpawned=!0;const c=o.arms.W!==null,h=o.arms.E!==null,d=Math.max(1,o.crossTrafficCount);for(let u=0;u<d;u++){const f=c&&h?u%2===0?"W":"E":c?"W":"E",p=Math.max(.15,.62-u*.24);this.trySpawnSideArmAgent(o.id,f,p,t,.78+Math.random()*.18)}}}else if((o.yieldToWest||o.yieldToEast)&&a>-95&&a<-22){r.crossSpawned=!0;const l=o.yieldToWest&&o.yieldToEast?Math.random()<.5?"W":"E":o.yieldToWest?"W":"E",c=Math.max(1,o.crossTrafficCount),h=Math.max(n,13.5),d=Math.abs(a)/h;for(let u=0;u<c;u++){let f=l;u>0&&o.yieldToWest&&o.yieldToEast&&Math.random()<.45&&(f=l==="W"?"E":"W");const p=u===0,_=p?.89:.79+Math.random()*.18,m=Gt.NPC_MAX_SPEED_MS*_,x=this.laneGraph.getEntryLanesForConnector(o.id,f)[0];if(!x)continue;let M=-1;if(p)for(let A=0;A<x.nextLaneIds.length;A++){const T=x.nextLaneIds[A];if(T===void 0)continue;const R=this.laneGraph.getLane(T);if(R&&R.turnKind==="straight"){M=R.id;break}}const v=f==="W"?1:-1,S=p?0:13+u*11,y=(e-v*(m*d+S)-x.bezier.x0)*v,w=Math.max(2,Math.min(x.length-3.5,y));this.spawnAgentOnLane(x.id,w,t,_,o.id,M,p?o.id:-1)}}}}trySpawnSideArmAgent(t,e,n,s,r){const o=this.laneGraph.getEntryLanesForConnector(t,e);if(o.length===0)return!1;const a=o[Math.floor(Math.random()*o.length)];if(!a)return!1;const l=Math.max(2,Math.min(a.length-3,a.length*n));return this.spawnAgentOnLane(a.id,l,s,r,t)}spawnAgentOnLane(t,e,n,s,r,o=-1,a=-1){const l=this.laneGraph.getLane(t);if(!l)return!1;this.laneGraph.sampleLane(l,e,this.spawnPose);const c=this.spawnPose.x,h=this.spawnPose.d,d=n-h,u=this.spawnPose.yaw;for(let v=0;v<this.agents.length;v++){const S=this.agents[v];if(!S)continue;const E=S.x-c,y=S.d-h;if(E*E+y*y<121)return!1}const f=Math.floor(Math.random()*3),p=Math.floor(Math.random()*6),_=this.acquireNpcCar(f,p);_.root.rotation.y=-u,_.root.position.set(c,0,d),_.root.visible=d>-195&&d<11,_.setWheelsVisible(d>-46&&d<9&&Math.abs(c)<22),this.root.add(_.root);const m=Math.min(1,Math.max(.63,s)),g=Math.min(l.speedLimitMs,Gt.NPC_MAX_SPEED_MS*m),x=r!==-1&&a===-1?g*.72:g,M=o>=0?o:this.choreographer.pickChoreographedNextLane(l,this.laneGraph,this.activeMood);return this.agents.push({id:this.nextCarId++,rig:_,state:"CRUISING",laneId:l.id,s:e,nextLaneId:M,fromLaneId:-1,laneChangeT:1,laneChangeDuration:Jd,x:c,d:h,z:d,yaw:u,cosYaw:Math.cos(u),sinYaw:Math.sin(u),desiredSpeedMs:g,speedMs:x,accelMs2:0,steerAngle:0,headingRate:0,worldVx:x*Math.sin(u),worldVz:-x*Math.cos(u),bodyRoll:0,bodyPitch:0,wheelSpin:0,stopSignTimer:0,yieldWaitTimer:0,laneChangeCooldown:1.1+Math.random()*2.3,isBraking:!1,blinker:0,committedToJunction:!1,originConnectorId:r,interceptConnectorId:a}),!0}trySpawnSingleCarAt(t,e,n,s,r){const o=s-n,a=this.laneGraph.findRoadLaneAt(o,t,e);if(!a)return!1;const l=this.laneGraph.projectOntoLane(a,t,o),c=r??this.choreographer.rollAgentSpeedFraction(this.activeMood);return this.spawnAgentOnLane(a.id,l,s,c,-1)}executeDirectorScenario(t,e,n,s,r,o){if(t==="LANE_DANCE_PACK"){const d=s.queryRoadAt(-115,n,this.tmpQuery),u=this.choreographer.planLaneDancePack(n,this.laneGraph,(f,p,_)=>this.laneGraph.findRoadLaneAt(f,p,_),d.forwardLaneXs);for(let f=0;f<u.length&&this.agents.length<o;f++){const p=u[f];p&&this.spawnAgentOnLane(p.laneId,p.s,n,p.speedFraction,p.originConnectorId,p.forcedNextLaneId)}this.carSpawnTimer=Math.max(this.carSpawnTimer,2.6);return}if(t==="LEFT_TURN_AMBUSH"){let d=-1,u=-1/0;for(const f of this.trackedConnectors.values()){const p=f.spec,_=n-p.startDist+p.centerLocalZ;_<-45&&_>-185&&_>u&&(u=_,d=p.id)}if(d!==-1&&this.agents.length<o){const f=this.laneGraph.getEntryLanesForConnector(d,"N"),p=this.choreographer.planLeftTurnAmbush(d,f,this.laneGraph);p!==null&&(this.spawnAgentOnLane(p.laneId,p.s,n,p.speedFraction,p.originConnectorId,p.forcedNextLaneId),this.carSpawnTimer=Math.max(this.carSpawnTimer,2.1))}return}if(t==="BAIT_BEFORE_RAILWAY"){const d=Math.max(-185,Math.min(-95,n-e)),u=s.queryRoadAt(d,n,this.tmpQuery),f=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.7),p=Math.random()<.62?"drunk_duo":"courier",_=u.forwardLaneXs[0]??1.7;this.spawnRoadKukuriniarz(d,_,p,!1,r*.92,f);return}if(t==="HARVEST_PACK"){const d=[-122,-148,-174];for(let u=0;u<d.length;u++){const f=d[u],p=s.queryRoadAt(f,n,this.tmpQuery),_=p.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(p.leftCurbX),Math.abs(p.rightCurbX))-.75),m=u===1?p.forwardLaneXs[p.forwardLaneXs.length-1]??1.7:p.forwardLaneXs[0]??1.7,g=u===0?-.4:u===1?.55:-.25,x=u===2?"drunk_duo":s.director.pickKukuriniarzVariant();this.spawnRoadKukuriniarz(f,Math.max(-_+.3,Math.min(_-.3,m+g)),x,!1,r*.95,_)}this.kukSpawnTimer=Math.max(this.kukSpawnTimer,2.8);return}if(t==="ROLLING_CHICANE"){const u=s.queryRoadAt(-172,n,this.tmpQuery),f=u.forwardLaneXs,p=u.oncomingLaneXs,_=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.75),m=f[f.length-1]??1.7,g=f.length>1?f[0]??1.7:p[p.length-1]??-1.7,x=f.length<=1;this.agents.length<o&&this.trySpawnSingleCarAt(m,!1,-172,n,.8),this.agents.length<o&&this.trySpawnSingleCarAt(g,x,-200,n,.82);const M=(m+g)*.5,v=Math.random()<.55?"courier":"drunk_duo";this.spawnRoadKukuriniarz(-186,M,v,!1,r,_),this.carSpawnTimer=Math.max(this.carSpawnTimer,2.4);return}if(t==="NARROW_SQUEEZE"){const u=s.queryRoadAt(-168,n,this.tmpQuery),f=u.oncomingLaneXs[u.oncomingLaneXs.length-1]??-1.7,p=u.forwardLaneXs[0]??1.7,_=u.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(u.leftCurbX),Math.abs(u.rightCurbX))-.65);this.agents.length<o&&this.trySpawnSingleCarAt(f,!0,-186,n,.84),this.spawnRoadKukuriniarz(-168,p,s.director.pickKukuriniarzVariant(),!1,r,_),this.carSpawnTimer=Math.max(this.carSpawnTimer,2);return}const a=-126,l=s.queryRoadAt(a,n,this.tmpQuery),c=l.profile==="WIDE_PARKING"?3.2:Math.max(2.4,Math.min(Math.abs(l.leftCurbX),Math.abs(l.rightCurbX))-.7),h=l.forwardLaneXs[Math.floor(Math.random()*l.forwardLaneXs.length)]??1.7;this.spawnRoadKukuriniarz(a,h,s.director.pickKukuriniarzVariant(),!1,r,c)}spawnNpcCar(t,e,n=.48){const s=-195-Math.random()*25,r=Math.random()<n,o=e.queryRoadAt(s,t,this.tmpQuery),a=e.queryRoadAt(s+(r?ga:-ga),t,this.tmpLookQuery);if(o.profile==="WIDE_2X2"&&a.profile==="NARROW_1X1")return;const l=r?o.oncomingLaneXs:o.forwardLaneXs,c=r?a.oncomingLaneXs:a.forwardLaneXs,h=c.length<l.length?c:l,d=h[Math.floor(Math.random()*h.length)];d!==void 0&&this.trySpawnSingleCarAt(d,r,s,t)}spawnNpcFormation(t,e,n){const s=-190-Math.random()*20,r=e.queryRoadAt(s,t,this.tmpQuery),o=e.queryRoadAt(s-ga,t,this.tmpLookQuery),a=e.queryRoadAt(s+ga,t,this.tmpMidQuery),l=o.forwardLaneXs.length<r.forwardLaneXs.length?o.forwardLaneXs:r.forwardLaneXs,c=a.oncomingLaneXs.length<r.oncomingLaneXs.length?a.oncomingLaneXs:r.oncomingLaneXs,h=Math.random();if(h<.4){const d=Math.random()<.55?2:3;if(l.length===0)return;const u=l[Math.floor(Math.random()*l.length)]??1.7;let f=s;for(let p=0;p<d&&this.agents.length<n;p++){const m=l.length>1&&p===1&&Math.random()<.35?l.find(g=>g!==u)??u:u;this.trySpawnSingleCarAt(m,!1,f,t,.72+Math.random()*.24),f-=15+Math.random()*13}}else if(h<.74){const d=l[Math.floor(Math.random()*l.length)]??1.7,u=c[Math.floor(Math.random()*c.length)]??-1.7,f=14+Math.random()*14,p=Math.random()<.5;this.trySpawnSingleCarAt(d,!1,p?s:s-f,t,.76+Math.random()*.22),this.agents.length<n&&this.trySpawnSingleCarAt(u,!0,p?s-f:s,t,.78+Math.random()*.22)}else{if(c.length===0)return;const d=c[Math.floor(Math.random()*c.length)]??-1.7,u=c.length>1&&Math.random()<.55?c.find(f=>f!==d)??d:d;this.trySpawnSingleCarAt(d,!0,s,t,.78+Math.random()*.22),this.agents.length<n&&this.trySpawnSingleCarAt(u,!0,s-(16+Math.random()*14),t,.75+Math.random()*.23)}}pickKukuriniarzVariant(){const t=Math.random();return t<.56?"broccoli":t<.78?"drunk_duo":"courier"}populateKukConnectorHazards(t,e,n,s){let r=1/0,o=1/0,a=!1;for(const l of this.trackedConnectors.values()){const c=l.spec,h=n-c.startDist+c.centerLocalZ,d=e?h-t:t-h;if(d<-4||d>34)continue;const u=s.getConnectorRuntime(c.id);if(u){if(c.control==="SIGNALIZED"&&!u.signalFlashingAmber&&(u.nsPhase==="red"||u.nsPhase==="red_yellow")&&d<r)r=d;else if(c.connectorKind==="RAILWAY"&&(u.railwayPhase==="closing"||u.railwayPhase==="closed"||u.railwayPhase==="opening"||u.trainActive)){const f=c.railwayTracks===2?6.1:4.2,p=h+f,_=h-f,m=e?p-t:t-p,g=e?_-t:t-_;m>.15&&m<o&&(o=m,a=!0),g>.15&&g<o&&(o=g,a=!0)}}}this.kukWorldCtx.redLightAheadDist=r,this.kukWorldCtx.railwayAheadDist=o,this.kukWorldCtx.railwayActive=a}spawnRoadKukuriniarz(t,e,n,s=!1,r=1,o=_o){const a=n??this.pickKukuriniarzVariant(),l=Gd(a,Math.max(0,Math.min(1,(r-1)*2.5))),c=this.acquireKukuriniarz(a),h=Math.max(2.4,Math.min(_o,o));let d;if(e!==void 0)d=Math.max(-h,Math.min(h,e));else if(s){const S=h>5&&Math.random()<.65?$t.LANE_CENTERS[0]-.35+Math.random()*.7:$t.LANE_CENTERS[1]+(Math.random()-.5)*.6;d=Math.max(-h+.25,Math.min(-.8,S))}else d=Math.random()<.72?.65+Math.random()*Math.max(.8,h-.85):-h+.6+Math.random()*Math.max(.8,h-.9);if(e===void 0)for(let v=0;v<4;v++){let S=!1;for(let E=0;E<this.agents.length;E++){const y=this.agents[E];if(y&&Math.abs(y.z-t)<22&&Math.abs(y.x-d)<y.rig.halfWidth+1.1){S=!0;break}}if(!S)break;if(s)d=Math.max(-h+.25,v%2===0?-h+.5:-2.6);else{const E=es[v%es.length]??0;d=Math.max(-h,Math.min(h,E+(Math.random()-.5)*.7))}}const u=Hd();let f="ROAD_CRUISE";if(e===void 0&&!s&&a==="broccoli"&&Math.random()<.29){const v=Math.random()<.72?1:-1,S=h+.65,E=v*Math.max(1.4,h-1.3);PT(u,v,S,E),d=u.x0,f="SIDEWALK_DROP_IN"}const p=a==="drunk_duo",_=h<4.2?.58:1,m=(s?p?.5+Math.random()*.35:.16+Math.random()*.22:p?1.55+Math.random()*1.15:.45+Math.random()*.85)*_,g=p?2.4+Math.random()*1:1.5+Math.random()*.9,x=Wd(a,l,r),M=s?Math.PI:0;c.root.position.set(d,0,t),c.root.rotation.y=M,this.root.add(c.root),this.kukuriniarze.push({rig:c,themeIndex:this.kukPoolThemeIndex,x:d,y:0,z:t,mode:"road",oncoming:s,homeLaneX:d,fallen:!1,vx:0,vy:0,vz:s?x:-x,rotX:0,rotY:M,rotZ:0,angVx:0,angVy:0,angVz:0,hitCooldown:0,lastHitById:-1,forwardSpeedMs:x,baseForwardSpeedMs:x,crossDir:1,crossSpeedMs:0,baseCrossSpeedMs:0,weavePhase:Math.random()*Math.PI*2,weaveFreq:g,weaveAmp:m,baseX:d,maneuverTargetX:d,maneuverTimer:s?1.8+Math.random()*2.2:1+Math.random()*1.8,latVel:0,lastThreatCarId:-1,botchThreat:!1,dodgeDir:0,dodgeClearance:.62+Math.random()*.28,reactionTtc:p?.85+Math.random()*.3:.68+Math.random()*.3,crossAction:"normal",brainState:{aiState:f,powerTier:l,bezier:u,bezierAnchorZ:t,stateTimer:0}})}}const qT={CAR:"ZDERZENIE Z POJAZDEM",SIDEWALK:"WJAZD NA CHODNIK",TRAIN:"ZDERZENIE Z POCIĄGIEM",CROSS_TRAFFIC:"WYMUSZENIE PIERWSZEŃSTWA",PATIENCE:"WRACAMY NA PLACYK"},JT=2*Math.cos(Math.PI/7),$d=.17,jd=16,$T=.85,_a=22,ro=5;class jT{root=new he;strokes;backdropGeo;backdropMat;backdropMesh;backdropCount=0;halfW=88.89;halfH=50;aspect=16/9;dirty=!0;lastPhase=null;lastMode=null;lastSpeedInt=-1;lastScore=-1;lastBestScore=-1;lastScorePopActive=!1;lastPatienceSteps=-1;lastPatienceGainActive=!1;lastIsTouchMode=!1;lastIsBraking=!1;lastIsMuted=!1;lastCanFullscreen=!1;lastIsFullscreen=!1;lastShowSteerTutorial=!1;lastShowBrakeTutorial=!1;lastCrashReason=null;lastShowcaseLabel=null;lastThemeId="";constructor(){this.backdropGeo=new Pr(1,1),this.backdropMat=new Va({color:0,transparent:!0,opacity:$T,depthTest:!1,depthWrite:!1}),this.backdropMesh=new Pc(this.backdropGeo,this.backdropMat,jd),this.backdropMesh.count=0,this.backdropMesh.frustumCulled=!1,this.backdropMesh.renderOrder=0,this.strokes=new Ka(Oi.MAX_UI_STROKES,{lineWidth:$d,glow:.72,depthTest:!1,fogDensity:0,blendMax:!0}),this.strokes.mesh.renderOrder=1,this.root.add(this.backdropMesh,this.strokes.mesh)}setBounds(t,e,n){this.halfW=t,this.halfH=e,this.aspect=n;const s=Math.max(.38,Math.min(1,t/Math.max(.001,e)));this.strokes.setLineWidth($d*s),this.dirty=!0}update(t,e){const n=this.strokes;n.updateUniforms(t.timeSec,t.kickEnergy);const s=Math.max(0,Math.min(999,Math.round(t.speedKmh))),r=t.scorePopTimer>0,o=Math.max(0,Math.min(1,t.patience)),a=ui.SEGMENTS*ro,l=o<=0?0:Math.min(a,Math.ceil(o*a)),c=t.patienceGainTimer>0;if(!(this.dirty||r||this.lastScorePopActive||t.phase!==this.lastPhase||t.mode!==this.lastMode||t.phase!=="DISCLAIMER"&&t.phase!=="MENU"&&s!==this.lastSpeedInt||t.phase!=="DISCLAIMER"&&t.phase!=="MENU"&&t.mode==="STANDARD"&&(l!==this.lastPatienceSteps||c!==this.lastPatienceGainActive)||t.score!==this.lastScore||t.bestScore!==this.lastBestScore||t.isTouchMode!==this.lastIsTouchMode||t.isBraking!==this.lastIsBraking||t.isMuted!==this.lastIsMuted||t.canFullscreen!==this.lastCanFullscreen||t.isFullscreen!==this.lastIsFullscreen||t.showSteerTutorial!==this.lastShowSteerTutorial||t.showBrakeTutorial!==this.lastShowBrakeTutorial||t.crashReason!==this.lastCrashReason||t.showcaseLabel!==this.lastShowcaseLabel||t.theme.id!==this.lastThemeId))return;this.dirty=!1,this.lastPhase=t.phase,this.lastMode=t.mode,this.lastSpeedInt=s,this.lastScore=t.score,this.lastBestScore=t.bestScore,this.lastScorePopActive=r,this.lastPatienceSteps=l,this.lastPatienceGainActive=c,this.lastIsTouchMode=t.isTouchMode,this.lastIsBraking=t.isBraking,this.lastIsMuted=t.isMuted,this.lastCanFullscreen=t.canFullscreen,this.lastIsFullscreen=t.isFullscreen,this.lastShowSteerTutorial=t.showSteerTutorial,this.lastShowBrakeTutorial=t.showBrakeTutorial,this.lastCrashReason=t.crashReason,this.lastShowcaseLabel=t.showcaseLabel,this.lastThemeId=t.theme.id,n.begin(),this.backdropCount=0,e.clearButtons(),e.clearBrakeZone();const d=Math.min(1,this.aspect/1.05),u=Math.max(4,this.halfW*.06),f=5.5;t.phase==="DISCLAIMER"?this.renderDisclaimer(t.theme,t.isTouchMode,d,e):t.phase==="MENU"?this.renderMenu(t,d,u,f,e):t.phase==="PRE_SEATBELT"?(this.renderHudCorners(t,d,u,f),this.renderPreStartPrompt(t.theme,t.isTouchMode?"ZAPNIJ PASY":"NACIŚNIJ [B] BY ZAPIĄĆ PASY",t.isTouchMode,"btn_seatbelt",d,f,e)):t.phase==="PRE_IGNITION"?(this.renderHudCorners(t,d,u,f),this.renderPreStartPrompt(t.theme,t.isTouchMode?"URUCHOM SILNIK":"NACIŚNIJ [ENTER] BY URUCHOMIĆ SILNIK",t.isTouchMode,"btn_ignition",d,f,e)):t.phase==="DRIVING"?(this.renderHudCorners(t,d,u,f),this.renderMobileBrakeAndTutorial(t,d,u,f,e),t.showSteerTutorial&&!t.showBrakeTutorial&&this.renderSteerTutorial(t,d)):t.phase==="GAME_OVER"&&(this.renderHudCorners(t,d,u,f),this.renderGameOver(t,d,e)),this.commitBackdrops(),n.commit()}dispose(){this.backdropGeo.dispose(),this.backdropMat.dispose(),this.strokes.dispose()}addButtonBackdrop(t,e,n,s){if(this.backdropCount>=jd)return;const r=this.backdropMesh.instanceMatrix.array,o=this.backdropCount*16;r[o+0]=n,r[o+1]=0,r[o+2]=0,r[o+3]=0,r[o+4]=0,r[o+5]=s,r[o+6]=0,r[o+7]=0,r[o+8]=0,r[o+9]=0,r[o+10]=1,r[o+11]=0,r[o+12]=t,r[o+13]=e,r[o+14]=-.1,r[o+15]=1,this.backdropCount++}commitBackdrops(){this.backdropMesh.count=this.backdropCount,this.backdropMesh.visible=this.backdropCount>0,this.backdropCount>0&&(this.backdropMesh.instanceMatrix.needsUpdate=!0)}renderDisclaimer(t,e,n,s){const r=this.strokes,o=t.uiWhite,a=t.uiRed,l=10.5*n,c=15*n;r.addIcon({icon:"prohibition_bottle",x:-c,y:22,scale:l,color:o,secondaryColor:a}),r.addIcon({icon:"prohibition_leaf",x:c,y:22,scale:l,color:o,secondaryColor:a});const h=this.aspect<1.15?`NIE JEŹDZIJ PO ALKOHOLU
I NARKOTYKACH, OKEJ?*`:"NIE JEŹDZIJ PO ALKOHOLU I NARKOTYKACH, OKEJ?*";r.addText(h,{x:0,y:1.5,scale:3.1*n,color:o,align:"center",lineSpacing:1.5});const d=this.aspect<1.15?`*W PRAWDZIWYM ŻYCIU.
W TO MOŻESZ GRAĆ JAK CHCESZ`:"*W PRAWDZIWYM ŻYCIU. W TO MOŻESZ GRAĆ JAK CHCESZ";r.addText(d,{x:0,y:-10.5,scale:1.85*n,color:o,align:"center",lineSpacing:1.6});const u=e?Math.max(3.4*n,2.2):3.4*n,f=e?Math.min(this.halfW*1.25,Math.max(26*n,22)):24*n,p=e?11:0;this.drawButton("btn_ok","OK.",0,-26,u,o,o,n,s,f,p)}renderMenu(t,e,n,s,r){const o=this.strokes,a=t.theme,l=t.isTouchMode&&this.aspect<.9?31.5:35;o.addText("SZKOŁA JAZDY",{x:0,y:l,scale:5.8*e,color:a.uiGreen,align:"center"});const c=t.isMuted?a.uiRed:a.uiCyan,h=t.isMuted?"sound_off":"sound_on",d=t.isFullscreen?"fullscreen_exit":"fullscreen_enter",u=t.isFullscreen?a.uiGreen:a.uiCyan;if(t.isTouchMode){const f=Math.max(9.8*e,8.2),p=Math.max(3.2,s*.62),_=this.halfW-n-f*.5,m=this.halfH-p-f*.5;if(this.addButtonBackdrop(_,m,f,f),o.addBox(_,m,f,f,c),o.addIcon({icon:h,x:_,y:m,scale:f*.34,color:c}),r.registerButton("btn_mute",_,m,f+3.2,f+4.5),t.canFullscreen){const g=Math.max(3.4*e,3),x=_-f-g;this.addButtonBackdrop(x,m,f,f),o.addBox(x,m,f,f,u),o.addIcon({icon:d,x,y:m,scale:f*.34,color:u}),r.registerButton("btn_fullscreen",x,m,f+3.2,f+4.5)}}else{const f=this.halfW-n,p=this.halfH-s-1*e,_=o.addText("[M]",{x:f,y:p,scale:2.1*e,color:c,align:"right"}),m=2.5*e,g=1.6*e,x=f-_.width-g-m*.78;o.addIcon({icon:h,x,y:p,scale:m,color:c});const M=_.width+g+m*1.56;if(r.registerButton("btn_mute",f-M*.5,p,M+5*e,8*e),t.canFullscreen){const v=f-M-5.5*e,S=o.addText("[F]",{x:v,y:p,scale:2.1*e,color:u,align:"right"}),E=v-S.width-g-m*.78;o.addIcon({icon:d,x:E,y:p,scale:m,color:u});const y=S.width+g+m*1.56;r.registerButton("btn_fullscreen",v-y*.5,p,y+5*e,8*e)}}if(t.showcaseLabel&&o.addText(t.showcaseLabel,{x:this.halfW-n,y:-this.halfH+s,scale:1.95*e,color:a.uiAmber,align:"right"}),t.isTouchMode){const f=Math.max(e,.72),p=Math.min(this.halfW*1.72,54*f),_=Math.max(3*e,1.75),m=10.6,g=Math.max(_+7.2*e,m),x=3.4,M=-this.halfH+x+g*.5,v=M+g+x,S=this.drawButton("btn_start","ROZPOCZNIJ JAZDY",0,v,_,a.uiWhite,a.uiWhite,e,r,p,m,2.4);this.drawButton("btn_start_zen","TRYB ZEN",0,M,_,a.uiCyan,a.uiCyan,e,r,S,m,2.4)}else{const f=2.8*e,p=f+7.2*e,_=3.2*e,m=-this.halfH+_+p*.5,g=m+p+_,x=this.drawButton("btn_start","ROZPOCZNIJ JAZDY",0,g,f,a.uiWhite,a.uiWhite,e,r,44*e);this.drawButton("btn_start_zen","TRYB ZEN",0,m,f,a.uiCyan,a.uiCyan,e,r,x)}}renderHudCorners(t,e,n,s){const r=this.strokes,o=t.theme,a=this.halfH-s-1.5,l=Math.max(0,Math.min(999,Math.round(t.speedKmh))),c=`${String(l).padStart(3,"0")} KM/H`;r.addText(c,{x:-this.halfW+n,y:a,scale:3.4*e,color:t.isBraking?o.uiRed:o.uiWhite,align:"left"});const h=String(t.score).padStart(3,"0"),d=t.scorePopTimer>0?1+t.scorePopTimer*1.1:1,u=t.scorePopTimer>0?o.uiRed:o.uiGreen;if(r.addText(h,{x:this.halfW-n,y:a,scale:3.6*e*d,color:u,align:"right"}),t.mode==="STANDARD"){const f=23.46*e,p=2.56*3.6*e,_=-this.halfW+n+f,m=this.halfW-n-p;this.renderPatienceBar(t,e,a,_,m)}}renderPatienceBar(t,e,n,s,r){const o=this.strokes,a=t.theme,l=Math.max(0,Math.min(1,t.patience)),c=t.phase==="DRIVING",h=l<=ui.CRITICAL_THRESHOLD+1e-4,d=l<=ui.LOW_THRESHOLD+1e-4,u=l<ui.MED_THRESHOLD,f=c&&t.isBraking,p=t.patienceGainTimer>0,_=n,m=ui.SEGMENTS,g=1.9*e,x=9.536*g,M=2.35*e,v=2.8*e,S=.85*e,E=m*M+(m-1)*S,y=2.2*e,w=x+y+E,A=Math.max(2,2.5*e),T=Math.max(8,r-s-A*2),R=Math.min(1,T/w),F=g*R,O=x*R,U=M*R,P=v*R,D=S*R,N=y*R,C=w*R,K=(s+r)*.5-C*.5+O,at=K+N,nt=16735754,H=16744982,ct=p?a.uiGreen:h&&c?nt:(f||d)&&c?H:a.uiWhite,ot=!p&&c?h?.9:d?.35:0:0;o.setKickToYellow(ot),o.addText("CIERPLIWOŚĆ",{x:K,y:_,scale:F,color:ct,align:"right"});const dt=p?a.uiGreen:h?nt:u?H:a.uiGreen,Ct=!p&&c?h?1:d?.35:0:0;o.setKickToYellow(Ct);const xt=U*.5,It=P*.5,mt=m*ro,wt=l<=0?0:Math.min(mt,Math.ceil(l*mt)),B=Math.floor(wt/ro),Pt=wt%ro;for(let At=0;At<B;At++){const St=at+xt+At*(U+D);this.drawOctagon(St,_,xt,It,dt,ro)}if(Pt>0&&B<m){const At=at+xt+B*(U+D);this.drawOctagon(At,_,xt,It,dt,Pt)}o.setKickToYellow(0)}drawOctagon(t,e,n,s,r,o){if(o<=0)return;const a=this.strokes,l=Math.min(n,s)*.55,c=n-l,h=s-l;a.addSegment(t-n,e-h,0,t-n,e+h,0,r),!(o<2)&&(a.addSegment(t-n,e+h,0,t-c,e+s,0,r),a.addSegment(t-n,e-h,0,t-c,e-s,0,r),!(o<3)&&(a.addSegment(t-c,e+s,0,t+c,e+s,0,r),a.addSegment(t-c,e-s,0,t+c,e-s,0,r),!(o<4)&&(a.addSegment(t+c,e+s,0,t+n,e+h,0,r),a.addSegment(t+c,e-s,0,t+n,e-h,0,r),!(o<5)&&a.addSegment(t+n,e+h,0,t+n,e-h,0,r))))}renderPreStartPrompt(t,e,n,s,r,o,a){const l=n?Math.max(3*r,1.85):(this.aspect<1.1?2.5:3.2)*r,c=Math.max(15*r,11.5),h=n?-this.halfH+o+c*.5:_a,d=n?Math.min(this.halfW*1.6,46*Math.max(r,.72)):34*r,u=n?c:0;this.drawButton(s,e,0,h,l,t.uiCyan,t.uiWhite,r,a,d,u)}renderMobileBrakeAndTutorial(t,e,n,s,r){const o=this.strokes,a=t.theme,l=this.aspect<1,c=Math.max(15*e,11.5),h=Math.min(this.halfW*1.4,c*JT),d=l?0:this.halfW-n-h*.5,u=-this.halfH+s+c*.5;if(t.isTouchMode){const f=t.isBraking?a.uiRed:a.uiWhite;this.addButtonBackdrop(d,u,h,c),o.addBox(d,u,h,c,f),o.addIcon({icon:"brake_pedal",x:d,y:u,scale:c*.42,color:f,secondaryColor:t.isBraking?16744982:a.uiRed}),r.setBrakeZoneRect(d,u,h+6,c+6)}if(t.showBrakeTutorial){const f=a.uiRed;if(o.setKickToYellow(1),t.isTouchMode)if(l){const p=Math.max(2.6*e,1.85),_=Math.max(4*e,2.8),m=.65*_,g=.7*_,x=Math.max(2*e,1.4),v=u+c*.5+x+m,S=v+g;o.addText("JEB PO HEBLACH",{x:0,y:S+x+p*.5,scale:p,color:f,align:"center"}),o.addIcon({icon:"arrow_down",x:0,y:v,scale:_,color:f})}else{const p=3*e,_=6.5*e,m=.65*_,g=.7*_,x=3.2*e,M=d-h*.5,v=u+c*.5,S=M-x-m,E=v+x+m,y=S-g,w=E+g;o.addText("JEB PO HEBLACH",{x:y,y:w+x+p*.5,scale:p,color:f,align:"center"}),o.addIcon({icon:"arrow_down_right",x:S,y:E,scale:_,color:f})}else o.addText("[SPACJA] JEB PO HEBLACH",{x:0,y:_a,scale:3.4*e,color:f,align:"center"});o.setKickToYellow(0)}}renderSteerTutorial(t,e){const n=this.strokes,s=t.theme,r=s.uiCyan;if(t.isTouchMode){const o=this.halfW*.56,a=9,l=Math.max(5.2*e,3.8),c=Math.max(2.3*e,1.55),h=a-l*.9-c*.8;n.addText("PRZYTRZYMAJ BY SKRĘCAĆ",{x:0,y:25,scale:Math.max(2.3*e,1.5),color:s.uiWhite,align:"center"}),n.addIcon({icon:"arrow_left",x:-o,y:a,scale:l,color:r}),n.addText("LEWO",{x:-o,y:h,scale:c,color:r,align:"center"}),n.addIcon({icon:"arrow_right",x:o,y:a,scale:l,color:r}),n.addText("PRAWO",{x:o,y:h,scale:c,color:r,align:"center"})}else{const o=_a,a=3.4*e,l=3.4*e,h=n.addText("[A]  SKRĘT  [D]",{x:0,y:o,scale:a,color:r,align:"center"}).width*.5+3.6*e+l*.65;n.addIcon({icon:"arrow_left",x:-h,y:o,scale:l,color:r}),n.addIcon({icon:"arrow_right",x:h,y:o,scale:l,color:r})}}renderGameOver(t,e,n){const s=this.strokes,r=t.theme,o=t.crashReason?qT[t.crashReason]:"EGZAMIN OBLANY",a=t.crashReason==="PATIENCE"?16742932:r.uiRed;s.addText(o,{x:0,y:_a,scale:4*e,color:a,align:"center"});const l=t.mode==="ZEN"?"REKORD (ZEN)":"REKORD";s.addText(`KUKURINIARZE: ${t.score}
${l}: ${t.bestScore}`,{x:0,y:4,scale:2.9*e,color:r.uiWhite,align:"center",lineSpacing:1.65});const c=t.isTouchMode?"JEDŹ PONOWNIE":"JEDŹ PONOWNIE [ENTER]",h=t.isTouchMode?"MENU":"MENU [ESC]";if(t.isTouchMode){const d=Math.max(e,.72),u=Math.min(this.halfW*1.68,52*d),f=Math.max(3.1*e,1.85),p=this.drawButton("btn_restart",c,0,-15.5,f,r.uiGreen,r.uiGreen,e,n,u,11,2.8);this.drawButton("btn_menu",h,0,-31.5,f,r.uiWhite,r.uiWhite,e,n,p,11,2.8)}else{const d=2.8*e,u=this.drawButton("btn_restart",c,0,-17,d,r.uiGreen,r.uiGreen,e,n,44*e);this.drawButton("btn_menu",h,0,-30.5,d,r.uiWhite,r.uiWhite,e,n,u)}}drawButton(t,e,n,s,r,o,a,l,c,h=0,d=0,u=5){const f=this.strokes,p=f.addText(e,{x:n,y:s,scale:r,color:a,align:"center"}),_=5*l,m=3.6*l,g=Math.max(p.width+_*2,h),x=Math.max(p.height+m*2,d);return this.addButtonBackdrop(n,s,g,x),f.addBox(n,s,g,x,o),c.registerButton(t,n,s,g+6,x+u),g}}function wn(i){const t=new Set,e=new Set;i.traverse(n=>{if(n instanceof _t)if(n.geometry&&!n.geometry.userData.shared&&t.add(n.geometry),Array.isArray(n.material))for(let s=0;s<n.material.length;s++){const r=n.material[s];r&&!r.userData.shared&&e.add(r)}else n.material&&!n.material.userData.shared&&e.add(n.material)});for(const n of t)n.dispose();for(const n of e)n.dispose()}function sr(i,t,e){const n=new he,s=_n(0,t,!0),r=Ce(16777215,t,{perInstanceColor:!0,thicknessScale:1.15}),o=new _t(i.fill,s),a=new _t(i.edges,r);a.renderOrder=2,a.frustumCulled=!1;const l=new he;return l.position.y=.72,l.scale.setScalar(e),l.add(o,a),n.add(l),{root:n,dispose:()=>{i.fill.dispose(),i.edges.dispose(),s.dispose(),r.dispose()}}}function zl(i,t){const e=Yf(),n=ni(),s=i==="kamienica"?n.cityKamienica[0]:i==="prlBlock"?n.cityPrl[0]:n.cityKamienica[1],r=Da(s,t,{kickWeight:.45}),o=new _t(e[i],r);return i==="kamienica"?o.scale.set(10,14,10):i==="prlBlock"?o.scale.set(12,18,22):o.scale.set(9,4.6,8),{root:o,dispose:()=>{e.dispose(),r.dispose()}}}const _s=[{id:"SWIFT-L",framing:{camY:2.05,camZ:5.75,targetY:.82}},{id:"NPC-HATCH",framing:{camY:2.05,camZ:5.8,targetY:.82},build:i=>({root:uo(0,0,i).root})},{id:"NPC-SEDAN",framing:{camY:2.15,camZ:6.4,targetY:.82},build:i=>({root:uo(1,1,i).root})},{id:"NPC-VAN",framing:{camY:2.55,camZ:7.4,targetY:1.05},build:i=>({root:uo(2,3,i).root})},{id:"TRAIN",framing:{camY:10.5,camZ:44,targetY:2.2},build:i=>{const t=Qf(i,{coachCount:2,frontPantographRaised:!0,rearPantographRaised:!1});return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-BROCCOLI",framing:{camY:1.45,camZ:3.3,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=go("broccoli",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-DUO",framing:{camY:1.5,camZ:3.6,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=go("drunk_duo",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"KUKU-COURIER",framing:{camY:1.45,camZ:3.4,targetY:.92},rebuildOnTheme:!0,build:i=>{const t=go("courier",i);return{root:t.root,dispose:()=>t.dispose()}}},{id:"FOOD-PIZZA",framing:{camY:1.25,camZ:2.1,targetY:.72},build:i=>sr(t0(),i,2.2)},{id:"FOOD-BURGER",framing:{camY:1.15,camZ:1.9,targetY:.72},build:i=>sr(e0(),i,2.8)},{id:"FOOD-FRIES",framing:{camY:1.15,camZ:1.9,targetY:.72},build:i=>sr(n0(),i,2.8)},{id:"FOOD-SUSHI-MAKI",framing:{camY:1.15,camZ:1.8,targetY:.72},build:i=>sr(i0(),i,3.6)},{id:"FOOD-SUSHI-NIGIRI",framing:{camY:1.15,camZ:1.8,targetY:.72},build:i=>sr(s0(),i,3.6)},{id:"FOOD-KEBAB",framing:{camY:1.15,camZ:2,targetY:.72},build:i=>sr(r0(),i,2.6)},{id:"SIGN-D1-PRIORITY",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=$s("priority",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-D1-T6A",framing:{camY:2.35,camZ:5.6,targetY:1.95},build:i=>{const t=$s("priority_t6",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-D2-END",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=$s("end_priority",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-B20-STOP",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=$s("stop",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-A7-YIELD",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=$s("yield",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-A5-EQUAL",framing:{camY:2.2,camZ:5.2,targetY:1.9},build:i=>{const t=$s("equal",i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-D6-CROSSWALK",framing:{camY:2.6,camZ:5.8,targetY:2.2},build:i=>{const t=Bc([{x:0,z:0,rotY:0,isPlayerFacing:!0}],i);return{root:t,dispose:()=>wn(t)}}},{id:"SIGN-G1-ABC",framing:{camY:1.8,camZ:4.8,targetY:1.35},build:i=>{const t=ov(i);return{root:t,dispose:()=>wn(t)}}},{id:"TRAFFIC-LIGHT",framing:{camY:3.6,camZ:12.5,targetY:3.1},build:i=>{const t=tv(i);return{root:t,dispose:()=>wn(t)}}},{id:"RAILWAY-1TRACK",framing:{camY:5.5,camZ:20,targetY:1.8},build:i=>{const t=Uc(4.2,1,i);return t.setLamps(!0,!1),t.setAllGateAngles(.18),{root:t.root,dispose:()=>wn(t.root)}}},{id:"RAILWAY-2TRACK-G1",framing:{camY:7.5,camZ:28,targetY:2},build:i=>{const t=Uc(6,2,i,3);return t.setLamps(!1,!0),t.setAllGateAngles(.45),{root:t.root,dispose:()=>wn(t.root)}}},{id:"BLDG-KAMIENICA",framing:{camY:12,camZ:30,targetY:7},rebuildOnTheme:!0,build:i=>zl("kamienica",i)},{id:"BLDG-PRL-BLOCK",framing:{camY:15,camZ:42,targetY:9},rebuildOnTheme:!0,build:i=>zl("prlBlock",i)},{id:"BLDG-PAVILION",framing:{camY:6,camZ:18,targetY:2.4},rebuildOnTheme:!0,build:i=>zl("cornerShopShell",i)},{id:"SHOP-ZABKA",framing:{camY:2.6,camZ:9.2,targetY:2},build:i=>{const t=Vu("zabka",1,i);return t.rotation.y=0,{root:t,dispose:()=>wn(t)}}},{id:"SHOP-POCZTA",framing:{camY:2.6,camZ:9.2,targetY:2},build:i=>{const t=Vu("poczta",-1,i);return t.rotation.y=0,{root:t,dispose:()=>wn(t)}}}],QT=_s.map((i,t)=>{const e=String(t+1).padStart(2,"0"),n=String(_s.length).padStart(2,"0");return`ID: ${i.id} [${e}/${n}]`});class tA{root=new he;shared;cache=new Map;index=0;active=!1;hasCycled=!1;constructor(t){this.shared=t,this.root.visible=!1}setActive(t){this.active=t,t?this.syncVisibility():(this.root.visible=!1,this.disposeCached())}cycle(t){const e=_s.length;this.index=(this.index+t+e)%e,this.hasCycled=!0,this.syncVisibility()}onThemeChanged(){for(let t=0;t<_s.length;t++){if(!_s[t]?.rebuildOnTheme)continue;const n=this.cache.get(t);n&&(this.root.remove(n.root),n.dispose?.(),this.cache.delete(t))}this.active&&this.syncVisibility()}isShowingSwift(){return this.index===0}getFraming(){return _s[this.index].framing}getLabel(){return!this.active||!this.hasCycled?null:QT[this.index]??null}setSpin(t,e){!this.active||this.index===0||(this.root.rotation.y=t,this.root.position.y=e)}disposeCached(){for(const t of this.cache.values())t.root.parent===this.root&&this.root.remove(t.root),t.dispose?.();this.cache.clear()}hideAllCached(){for(const t of this.cache.values())t.root.visible=!1}syncVisibility(){if(this.hideAllCached(),!this.active||this.index===0){this.root.visible=!1;return}let t=this.cache.get(this.index);if(!t){const e=_s[this.index];e?.build&&(t=e.build(this.shared),this.cache.set(this.index,t),this.root.add(t.root))}t&&(t.root.visible=!0,this.root.visible=!0)}}const eA="szkola_jazdy_best_score_v1",nA="szkola_jazdy_best_score_zen_v1";function E0(i){return i==="ZEN"?nA:eA}function Qd(i){try{const t=localStorage.getItem(E0(i)),e=t?Number.parseInt(t,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function iA(i,t){try{localStorage.setItem(E0(i),String(t))}catch{}}function sA(){const i=document.getElementById("app");if(!i)return;const t=new nM(i),e=new lM,n=new rM,s=new aM(t.renderer.domElement),r=new VM,o=KM(),a=new Xf,l=new Nx(a),c=new dv(o),h=new cx(o,Oi.MAX_BLOOD_PARTICLES),d=new dx(o),u=px(o),f=new vx,p=new Iv(o,r,d),_=new ZT(o,h,d),m=new tA(o),g=new jT;t.scene.add(c.root,p.root,_.root,u.root,m.root,d.root,h.points),t.uiScene.add(g.root),t.setResizeCallback((B,Pt,At)=>{s.setUiBounds(B,Pt),g.setBounds(B,Pt,At),t.renderer.getDrawingBufferSize(o.u_resolution.value)}),n.setChangeCallback(()=>{t.resize()}),s.setGestureUnlockCallback(()=>{r.unlock()}),s.setUserGestureHandlers(B=>{B==="btn_fullscreen"&&n.toggle()},B=>{B==="KeyF"&&n.toggle()});let x="DISCLAIMER",M="STANDARD",v=null,S=0,E=Qd("STANDARD"),y=Qd("ZEN"),w=0,A=ui.INITIAL,T=0;function R(B){return B==="ZEN"?y:E}function F(B,Pt){B==="ZEN"?y=Pt:E=Pt,iA(B,Pt)}let O=0,U=$t.START_LANE_X,P=0,D=0,N=0,C=0,k=!1,V=0,K=0,at=!1,nt=!1,H=0,it=0;function ct(B){const Pt=XS(B);c.applyTheme(Pt),xx(o,Pt),_.onThemeChanged(),m.onThemeChanged()}const ot=new et,dt={phase:x,mode:M,speedKmh:0,score:0,bestScore:E,scorePopTimer:0,patience:ui.INITIAL,patienceGainTimer:0,isTouchMode:!1,isBraking:!1,isMuted:!1,canFullscreen:n.isSupported,isFullscreen:n.isFullscreen(),showSteerTutorial:!1,showBrakeTutorial:!1,crashReason:null,timeSec:0,kickEnergy:0,showcaseLabel:null,theme:ni()};function Ct(){x="MENU",v=null,f.reset(0),U=0,P=0,C=.55,at=!1,nt=!1,c.root.visible=!1,l.reset(),r.setDirectorState(a.getMusicState()),c.reset(l.pieces,0),p.reset(l.pieces,c),_.reset(l.pieces,0),h.clear(),d.clear(),m.setActive(!0),u.root.visible=m.isShowingSwift(),u.root.position.set(0,0,0),u.bodyGroup.position.set(0,0,0),u.bodyGroup.rotation.set(0,0,0),u.frontWheelPivots[0].rotation.y=0,u.frontWheelPivots[1].rotation.y=0,r.unlock(),r.setMenuMode(!0),r.setMusicActive(!0)}function xt(B,Pt=!1){M=B,v=null,S=0,w=0,A=ui.INITIAL,T=0,it=0,O=0,f.reset($t.START_LANE_X),U=$t.START_LANE_X,P=0,D=0,V=0,K=0,at=!k,nt=!1,c.root.visible=!0,l.reset(),La()!==0&&ct(0),r.setDirectorState(a.getMusicState()),c.reset(l.pieces,0),p.reset(l.pieces,c),_.reset(l.pieces,0),h.clear(),d.clear(),m.setActive(!1),u.root.visible=!0,u.root.rotation.set(0,0,0),u.root.position.set(f.state.x,0,0),u.bodyGroup.position.set(0,0,0),u.bodyGroup.rotation.set(0,0,0),u.frontWheelPivots[0].rotation.y=0,u.frontWheelPivots[1].rotation.y=0,r.unlock(),r.setMenuMode(!1),r.setMusicActive(!0),Pt?(x="DRIVING",f.triggerStartupNeutral(.96),r.playIgnitionStart(),_.spawnOpeningKukuriniarz()):x="PRE_SEATBELT"}function It(B){x!=="GAME_OVER"&&(x="GAME_OVER",v=B,B!=="PATIENCE"&&(D=.85),at=!1,nt=!1,f.stopImmediately(),S>R(M)&&F(M,S),B==="PATIENCE"?r.playPatienceHorn():r.playCrash(B==="TRAIN"))}c.root.visible=!1,u.root.visible=!1;let mt=performance.now();function wt(B){requestAnimationFrame(wt);const Pt=B-mt,At=Math.min(Math.max(Pt/1e3,.001),Oi.MAX_DT);mt=B,H+=At;const St=s.update();s.consumeKey("F3")&&e.toggle();const Y=e.enabled;if(Y&&e.beginFrame(B,Pt),(s.consumeKey("KeyM")||s.consumeButton("btn_mute"))&&r.setMuted(!r.isMuted()),s.consumeKey("KeyC")&&(N=(N+1)%3),s.consumeKey("KeyP")&&t.setPostProcessing(!t.isPostProcessingEnabled()),s.consumeKey("KeyQ")){const lt=a.cycleDistrict();ct(lt),r.setDirectorState(a.getMusicState())}x==="DISCLAIMER"?(s.consumeButton("btn_ok")||s.consumeKey("Enter")||s.consumeKey("Space"))&&Ct():x==="MENU"?((s.consumeKey("ArrowLeft")||s.consumeKey("KeyA"))&&(m.cycle(-1),u.root.visible=m.isShowingSwift()),(s.consumeKey("ArrowRight")||s.consumeKey("KeyD"))&&(m.cycle(1),u.root.visible=m.isShowingSwift()),C+=At*.55,u.root.rotation.y=C,s.consumeButton("btn_start_zen")?xt("ZEN",!1):(s.consumeButton("btn_start")||s.consumeKey("Enter")||s.consumeKey("Space"))&&xt("STANDARD",!1)):x==="PRE_SEATBELT"?(s.consumeKey("KeyB")||s.consumeButton("btn_seatbelt"))&&(r.playSeatbeltClick(),x="PRE_IGNITION"):x==="PRE_IGNITION"?(s.consumeKey("Enter")||s.consumeButton("btn_ignition"))&&(f.triggerStartupNeutral(.96),r.playIgnitionStart(),x="DRIVING",_.spawnOpeningKukuriniarz()):x==="GAME_OVER"&&(s.consumeButton("btn_menu")||s.consumeKey("Escape")?Ct():(s.consumeButton("btn_restart")||s.consumeKey("Enter")||s.consumeKey("Space"))&&xt(M,!0));const j=f.state,$=Y?performance.now():0,I=j.vx*3.6,b=x==="DRIVING";x==="DRIVING"&&a.update(At,O,S,I,St.braking,j.x),r.setDirectorState(a.getMusicState()),r.update(At,I,j.gear,j.isShifting,St.braking&&x==="DRIVING",b,x==="DRIVING"?j.tireSlip:0,x==="DRIVING"?j.rpmDelta:0),Y&&e.recordAudio(performance.now()-$);const G=r.getBeatState(),z=G.kickEnergy;if(ZM(o,z),x==="DRIVING"){k||(K+=At,St.steer!==0&&(V+=At),V>=.35||K>=8.5?(k=!0,at=!1):at=!0),St.braking&&(p.markBrakeTutorialDone(),M==="STANDARD"&&(A=Math.max(0,A-ui.DRAIN_PER_SEC*At))),f.step(At,St.steer,St.braking),O+=j.travelDelta;const lt=Y?performance.now():0,{spawned:yt,removedIds:kt}=l.update(O);c.syncAndUpdate(O,yt,kt),l.checkCurbCollision(O,j.x,j.cosYaw,j.sinYaw,Gt.PLAYER_HALF_WIDTH-.04,Gt.PLAYER_HALF_LENGTH-.16)&&It("SIDEWALK"),Y&&e.recordWorld(performance.now()-lt);const Wt=j.worldForwardSpeed,Lt=Y?performance.now():0,zt=p.update(At,O,yt,kt,c,j.x,j.cosYaw,j.sinYaw,Wt,G);nt=zt.showBrakeTutorial;for(let W=0;W<zt.crosswalkSpawnZs.length;W++){const bt=zt.crosswalkSpawnZs[W];bt!==void 0&&_.spawnCrosswalkRiders(bt,O,l)}zt.crashReason!==null&&It(zt.crashReason),Y&&e.recordEvents(performance.now()-Lt);const qt=Y?performance.now():0,ee=_.update(At,O,yt,kt,l,j.x,j.yaw,j.cosYaw,j.sinYaw,j.worldVx,Wt,p,x==="DRIVING",Y);if(Y&&e.recordTraffic(performance.now()-qt,_.getPerfCounters()),ee.pointsEarned>0){S+=ee.pointsEarned,w=.25,D=Math.max(D,.38),a.onPlayerHitKukuriniarz(ee.pointsEarned),r.playKukuriniarzHit(),M==="STANDARD"&&(A=Math.min(1,A+ee.pointsEarned*ui.GAIN_PER_POINT),T=.3);const W=Math.floor(S/Dc);W>it&&(it=W,ct((La()+1)%3))}else ee.npcHitKukuriniarz?r.playKukuriniarzHit():ee.bumpIntensity>0&&(ee.playerBumpedKukuriniarz&&(D=Math.max(D,.14)),r.playKukuriniarzBump(ee.bumpIntensity));ee.playerCrashedCar?It(ee.crashReason??"CAR"):M==="STANDARD"&&A<=0&&It("PATIENCE")}const Z=Y?performance.now():0,q=x==="DRIVING"?j.worldForwardSpeed:0;if(h.update(At,q),d.update(At,q),Y&&e.recordVfx(performance.now()-Z),w>0&&(w=Math.max(0,w-At)),T>0&&(T=Math.max(0,T-At)),D>0&&(D=Math.max(0,D-At*1.9)),x==="MENU")u.bodyGroup.position.y=z*.06,u.setBraking(!1),m.setSpin(C,z*.04);else if(x!=="DISCLAIMER"){u.root.position.set(j.x,0,0),u.root.rotation.y=-j.yaw,u.bodyGroup.position.y=z*.055,u.bodyGroup.rotation.z=j.bodyRoll,u.bodyGroup.rotation.x=j.bodyPitch,u.setBraking(St.braking&&x==="DRIVING"),u.frontWheelPivots[0].rotation.y=-j.visualSteerAngle,u.frontWheelPivots[1].rotation.y=-j.visualSteerAngle;for(let lt=0;lt<u.wheels.length;lt++){const yt=u.wheels[lt];yt&&(yt.rotation.x=-j.wheelSpin)}}const vt=(Math.random()-.5)*D,pt=(Math.random()-.5)*D;if(x==="MENU"){const lt=m.getFraming(),yt=Math.tan(Cc.degToRad(t.camera.fov*.5))*t.aspect,kt=Math.max(1,.56/Math.max(.18,yt)),Wt=lt.targetY+(lt.camY-lt.targetY)*kt,Lt=lt.camZ*kt;t.camera.position.set(0,Wt,Lt),ot.set(0,lt.targetY,0),t.camera.lookAt(ot)}else if(x!=="DISCLAIMER"){const lt=1-Math.exp(-At*8),yt=1-Math.exp(-At*5.8);U+=(j.x-U)*lt,P+=(j.yaw*.52-P)*yt;const kt=Math.sin(P),Wt=Math.cos(P),Lt=Math.min(1,j.vx/Gt.MAX_SPEED_MS),zt=Math.max(0,Math.min(1,(1-t.aspect)/.55));if(N===0){const qt=6.2+Lt*.72+zt*4.2,ee=2.76-Lt*.14+zt*1.65,W=.88-zt*.12,bt=16+zt*3;t.camera.position.set(U*W-kt*(4.5+zt*1.2)+vt,ee+pt,qt*Wt),ot.set(U*(.92-zt*.1)+kt*15,1.05-zt*.18,-bt*Wt)}else N===1?(t.camera.position.set(j.x+j.sinYaw*1.55+vt*.4,1.12+pt*.4,-j.cosYaw*1.55),ot.set(j.x+j.sinYaw*26,.95,-j.cosYaw*26)):(t.camera.position.set(U+4.9+zt*1.8-kt*3+vt,2.4+zt*1.2+pt,(4.1+zt*3.2)*Wt),ot.set(U*.84+kt*10,.95,-10*Wt));t.camera.lookAt(ot)}dt.phase=x,dt.mode=M,dt.speedKmh=j.vx*3.6,dt.score=S,dt.bestScore=R(M),dt.scorePopTimer=w,dt.patience=A,dt.patienceGainTimer=T,dt.isTouchMode=St.isTouchMode,dt.isBraking=St.braking&&x==="DRIVING",dt.isMuted=r.isMuted(),dt.canFullscreen=n.isSupported,dt.isFullscreen=n.isFullscreen(),dt.showSteerTutorial=at,dt.showBrakeTutorial=nt,dt.crashReason=v,dt.timeSec=H,dt.kickEnergy=z,dt.showcaseLabel=x==="MENU"?m.getLabel():null,dt.theme=ni();const gt=Y?performance.now():0;g.update(dt,s),Y&&e.recordUi(performance.now()-gt);const Tt=Y?performance.now():0;if(t.render(),Y){const lt=performance.now();e.recordRender(lt-Tt,t),e.endFrame(lt)}s.endFrame()}requestAnimationFrame(wt)}sA();
