(()=>{var yf=0,Wh=1,_f=2;var sd=1,Gl=2,ei=3,Ci=0,Ne=1,Ie=2,Ri=0,Cs=1,Ln=2,qh=3,Xh=4,Wl=5,Xi=100,Mf=101,bf=102,Sf=103,Ef=104,wf=200,ql=201,Tf=202,Af=203,yc=204,Tr=205,Rf=206,Cf=207,Pf=208,If=209,Lf=210,Df=211,Uf=212,Nf=213,Ff=214,_c=0,Mc=1,bc=2,Ds=3,Sc=4,Ec=5,wc=6,Tc=7,rd=0,Of=1,Bf=2,kn=0,zf=1,kf=2,Hf=3,Xl=4,Vf=5,Gf=6,Wf=7;var ad=300,Us=301,Ns=302,Ac=303,Rc=304,ho=306,oi=1e3,$i=1001,Cc=1002,pn=1003,qf=1004;var jr=1005;var yn=1006,Bo=1007;var ii=1008;var ci=1009,od=1010,cd=1011,Ar=1012,Yl=1013,Zi=1014,zn=1015,Fr=1016,$l=1017,Zl=1018,Fs=1020,ld=35902,hd=1021,ud=1022,fn=1023,dd=1024,fd=1025,Ps=1026,Os=1027,Jl=1028,Kl=1029,pd=1030,Ql=1031;var jl=1033,Pa=33776,Ia=33777,La=33778,Da=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,Uc=36196,Nc=37492,Fc=37496,Oc=37808,Bc=37809,zc=37810,kc=37811,Hc=37812,Vc=37813,Gc=37814,Wc=37815,qc=37816,Xc=37817,Yc=37818,$c=37819,Zc=37820,Jc=37821,Ua=36492,Kc=36494,Qc=36495,md=36283,jc=36284,tl=36285,el=36286;var Na=2300,nl=2301,zo=2302,Yh=2400,$h=2401,Zh=2402;var Xf=3200,Yf=3201;var gd=0,$f=1,Ti="",Ee="srgb",Ys="srgb-linear",uo="linear",pe="srgb";var ls=7680;var Jh=519,Zf=512,Jf=513,Kf=514,vd=515,Qf=516,jf=517,tp=518,ep=519,il=35044,Or=35048;var Kh="300 es",si=2e3,Fa=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Mr=Math.PI/180,Rr=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function th(i,t){return(i%t+t)%t}function np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ip(i,t,e){return i!==t?(e-i)/(t-i):0}function br(i,t,e){return(1-e)*i+e*t}function sp(i,t,e,n){return br(i,t,1-Math.exp(-e*n))}function rp(i,t=1){return t-Math.abs(th(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lp(i,t){return i+Math.random()*(t-i)}function hp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(Qh=i);let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(i){return i*Mr}function fp(i){return i*Rr}function pp(i){return(i&i-1)===0&&i!==0}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Br={DEG2RAD:Mr,RAD2DEG:Rr,generateUUID:ri,clamp:Ge,euclideanModulo:th,mapLinear:np,inverseLerp:ip,lerp:br,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:cp,randFloat:lp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:vp,normalize:ue,denormalize:In},ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],_=s[7],I=s[2],T=s[5],w=s[8];return r[0]=a*v+o*y+c*I,r[3]=a*m+o*M+c*T,r[6]=a*p+o*_+c*w,r[1]=l*v+h*y+d*I,r[4]=l*m+h*M+d*T,r[7]=l*p+h*_+d*w,r[2]=f*v+u*y+g*I,r[5]=f*m+u*M+g*T,r[8]=f*p+u*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ko.makeScale(t,e)),this}rotate(t){return this.premultiply(ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ko=new qt;function xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){let i=Oa("canvas");return i.style.display="block",i}var jh={};function yr(i){i in jh||(jh[i]=!0,console.warn(i))}function yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _p(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?uo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tu=[.64,.33,.3,.6,.15,.06],eu=[.2126,.7152,.0722],nu=[.3127,.329],iu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Ys]:{primaries:tu,whitePoint:nu,transfer:uo,toXYZ:iu,fromXYZ:su,luminanceCoefficients:eu,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:tu,whitePoint:nu,transfer:pe,toXYZ:iu,fromXYZ:su,luminanceCoefficients:eu,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}});var hs,sl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=Oa("canvas")),hs.width=t.width,hs.height=t.height;let n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,Ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sp=0,on=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$i,s=$i,r=yn,a=ii,o=fn,c=ci,l=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ri(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ad;on.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(u+1)/2,I=(p+1)/2,T=(h+f)/4,w=(d+v)/4,R=(g+m)/4;return M>_&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=w/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=w/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends Pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var we=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==g){let m=1-o,p=c*f+l*u+h*g+d*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),T=Math.atan2(I,p*y);m=Math.sin(m*T)/I,o=Math.sin(o*T)/I}let _=o*y;if(c=c*m+f*_,l=l*m+u*_,h=h*m+g*_,d=d*m+v*_,m===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=I,l*=I,h*=I,d*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-o*u,t[e+2]=l*g+h*u+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vo=new P,ru=new we,hi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),ea.subVectors(this.max,cr),us.subVectors(t.a,cr),ds.subVectors(t.b,cr),fs.subVectors(t.c,cr),_i.subVectors(ds,us),Mi.subVectors(fs,ds),zi.subVectors(us,fs);let e=[0,-_i.z,_i.y,0,-Mi.z,Mi.y,0,-zi.z,zi.y,_i.z,0,-_i.x,Mi.z,0,-Mi.x,zi.z,0,-zi.x,-_i.y,_i.x,0,-Mi.y,Mi.x,0,-zi.y,zi.x,0];return!Go(e,us,ds,fs,ea)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,us,ds,fs,ea))?!1:(na.crossVectors(_i,Mi),e=[na.x,na.y,na.z],Go(e,us,ds,fs,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new P,new P,new P,new P,new P,new P,new P,new P],Rn=new P,ta=new hi,us=new P,ds=new P,fs=new P,_i=new P,Mi=new P,zi=new P,cr=new P,ea=new P,na=new P,ki=new P;function Go(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ep=new hi,lr=new P,Wo=new P,Dn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Wo)),this.expandByPoint(lr.copy(t.center).sub(Wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new P,qo=new P,ia=new P,bi=new P,Xo=new P,sa=new P,Yo=new P,Cr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qo.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=bi.dot(this.direction),c=-bi.dot(ia),l=bi.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qo).addScaledVector(ia,f),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){Xo.subVectors(e,t),sa.subVectors(n,t),Yo.crossVectors(Xo,sa);let a=this.direction.dot(Yo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,t);let c=o*this.direction.dot(sa.crossVectors(bi,sa));if(c<0)return null;let l=o*this.direction.dot(Xo.cross(bi));if(l<0||c+l>a)return null;let h=-o*bi.dot(Yo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Tp)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Si.crossVectors(n,un),Si.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Si.crossVectors(n,un)),Si.normalize(),ra.crossVectors(un,Si),s[0]=Si.x,s[4]=ra.x,s[8]=un.x,s[1]=Si.y,s[5]=ra.y,s[9]=un.y,s[2]=Si.z,s[6]=ra.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],_=n[11],I=n[15],T=s[0],w=s[4],R=s[8],b=s[12],S=s[1],C=s[5],D=s[9],F=s[13],H=s[2],Z=s[6],X=s[10],st=s[14],k=s[3],K=s[7],J=s[11],lt=s[15];return r[0]=a*T+o*S+c*H+l*k,r[4]=a*w+o*C+c*Z+l*K,r[8]=a*R+o*D+c*X+l*J,r[12]=a*b+o*F+c*st+l*lt,r[1]=h*T+d*S+f*H+u*k,r[5]=h*w+d*C+f*Z+u*K,r[9]=h*R+d*D+f*X+u*J,r[13]=h*b+d*F+f*st+u*lt,r[2]=g*T+v*S+m*H+p*k,r[6]=g*w+v*C+m*Z+p*K,r[10]=g*R+v*D+m*X+p*J,r[14]=g*b+v*F+m*st+p*lt,r[3]=y*T+M*S+_*H+I*k,r[7]=y*w+M*C+_*Z+I*K,r[11]=y*R+M*D+_*X+I*J,r[15]=y*b+M*F+_*st+I*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*u-n*c*u)+v*(+e*c*u-e*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+m*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=d*m*l-v*f*l+v*c*u-o*m*u-d*c*p+o*f*p,M=g*f*l-h*m*l-g*c*u+a*m*u+h*c*p-a*f*p,_=h*v*l-g*d*l+g*o*u-a*v*u-h*o*p+a*d*p,I=g*d*c-h*v*c-g*o*f+a*v*f+h*o*m-a*d*m,T=e*y+n*M+s*_+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=y*w,t[1]=(v*f*r-d*m*r-v*s*u+n*m*u+d*s*p-n*f*p)*w,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*w,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*u-n*c*u)*w,t[4]=M*w,t[5]=(h*m*r-g*f*r+g*s*u-e*m*u-h*s*p+e*f*p)*w,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*w,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*u+e*c*u)*w,t[8]=_*w,t[9]=(g*d*r-h*v*r-g*n*u+e*v*u+h*n*p-e*d*p)*w,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*w,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*u-e*o*u)*w,t[12]=I*w,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*m+e*d*m)*w,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*w,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,v=a*h,m=a*d,p=o*d,y=c*l,M=c*h,_=c*d,I=n.x,T=n.y,w=n.z;return s[0]=(1-(v+p))*I,s[1]=(u+_)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(u-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+M)*w,s[9]=(m-y)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let l=1/r,h=1/a,d=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=si){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),u,g;if(o===si)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Fa)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,u=(n+s)*h,g,v;if(o===si)g=(a+r)*d,v=-2*d;else if(o===Fa)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ps=new P,Cn=new Qt,wp=new P(0,0,0),Tp=new P(1,1,1),Si=new P,ra=new P,un=new P,au=new Qt,ou=new we,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,cu=new P,ms=new we,Qn=new Qt,aa=new P,hr=new P,Rp=new P,Cp=new we,lu=new P(1,0,0),hu=new P(0,1,0),uu=new P(0,0,1),du={type:"added"},Pp={type:"removed"},gs={type:"childadded",child:null},$o={type:"childremoved",child:null},qe=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new cn,n=new we,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new qt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?aa.copy(t):aa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(hr,aa,this.up):Qn.lookAt(aa,hr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(Qn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new P(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new P,jn=new P,Zo=new P,ti=new P,vs=new P,xs=new P,fu=new P,Jo=new P,Ko=new P,Qo=new P,jo=new me,tc=new me,ec=new me,Ai=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),jn.subVectors(n,e),Zo.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(jn),c=Pn.dot(Zo),l=jn.dot(jn),h=jn.dot(Zo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return jo.setScalar(0),tc.setScalar(0),ec.setScalar(0),jo.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),jn.subVectors(t,e),Pn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,n),xs.subVectors(r,n),Jo.subVectors(t,n);let c=vs.dot(Jo),l=xs.dot(Jo);if(c<=0&&l<=0)return e.copy(n);Ko.subVectors(t,s);let h=vs.dot(Ko),d=xs.dot(Ko);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(vs,a);Qo.subVectors(t,r);let u=vs.dot(Qo),g=xs.dot(Qo);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(xs,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return fu.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(fu,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(vs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},oa={h:0,s:0,l:0};function nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=th(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nc(a,r,t+1/3),this.g=nc(a,r,t),this.b=nc(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ie.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ge(Je.r*255,0,255))*65536+Math.round(Ge(Je.g*255,0,255))*256+Math.round(Ge(Je.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ee){ie.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(oa);let n=br(Ei.h,oa.h,e),s=br(Ei.s,oa.s,e),r=br(Ei.l,oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new It;It.NAMES=yd;var Ip=0,Hn=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ri(),this.name="",this.blending=Cs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Tr,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Tr&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ii=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new P,ca=new ht,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}};var Ha=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lp=0,xn=new Qt,ic=new qe,ys=new P,dn=new hi,ur=new hi,Ve=new P,de=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?Va:Ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(dn.min,ur.min),dn.expandByPoint(Ve),Ve.addVectors(dn.max,ur.max),dn.expandByPoint(Ve)):(dn.expandByPoint(ur.min),dn.expandByPoint(ur.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(ys.fromBufferAttribute(t,l),Ve.add(ys)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new P,c[R]=new P;let l=new P,h=new P,d=new P,f=new ht,u=new ht,g=new ht,v=new P,m=new P;function p(R,b,S){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),f.fromBufferAttribute(r,R),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let C=1/(u.x*g.y-g.x*u.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(C),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(C),o[R].add(v),o[b].add(v),o[S].add(v),c[R].add(m),c[b].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){let S=y[R],C=S.start,D=S.count;for(let F=C,H=C+D;F<H;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new P,_=new P,I=new P,T=new P;function w(R){I.fromBufferAttribute(s,R),T.copy(I);let b=o[R];M.copy(b),M.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(T,b);let C=_.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,b=y.length;R<b;++R){let S=y[R],C=S.start,D=S.count;for(let F=C,H=C+D;F<H;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new re(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new Qt,Hi=new Cr,la=new Dn,mu=new P,ha=new P,ua=new P,da=new P,sc=new P,fa=new P,gu=new P,pa=new P,kt=class extends qe{constructor(t=new de,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(sc.fromBufferAttribute(d,t),a?fa.addScaledVector(sc,h):fa.addScaledVector(sc.sub(e),h))}e.add(fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(la.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(la,mu)===null||Hi.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,I=M;_<I;_+=3){let T=o.getX(_),w=o.getX(_+1),R=o.getX(_+2);s=ma(this,p,t,n,l,h,d,T,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=ma(this,a,t,n,l,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,I=M;_<I;_+=3){let T=_,w=_+1,R=_+2;s=ma(this,p,t,n,l,h,d,T,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let y=m,M=m+1,_=m+2;s=ma(this,a,t,n,l,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dp(i,t,e,n,s,r,a,o){let c;if(t.side===Ne?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ci,o),c===null)return null;pa.copy(o),pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pa);return l<e.near||l>e.far?null:{distance:l,point:pa.clone(),object:i}}function ma(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ha),i.getVertexPosition(c,ua),i.getVertexPosition(l,da);let h=Dp(i,t,e,n,ha,ua,da,gu);if(h){let d=new P;Ai.getBarycoord(gu,ha,ua,da,d),s&&(h.uv=Ai.getInterpolatedAttribute(s,o,c,l,d,new ht)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,o,c,l,d,new ht)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,c,l,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new P,materialIndex:0};Ai.getNormal(ha,ua,da,f.normal),h.face=f,h.barycoord=d}return h}var Te=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(v,m,p,y,M,_,I,T,w,R,b){let S=_/w,C=I/R,D=_/2,F=I/2,H=T/2,Z=w+1,X=R+1,st=0,k=0,K=new P;for(let J=0;J<X;J++){let lt=J*C-F;for(let Ut=0;Ut<Z;Ut++){let Yt=Ut*S-D;K[v]=Yt*y,K[m]=lt*M,K[p]=H,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=T>0?1:-1,h.push(K.x,K.y,K.z),d.push(Ut/w),d.push(1-J/R),st+=1}}for(let J=0;J<R;J++)for(let lt=0;lt<w;lt++){let Ut=f+lt+Z*J,Yt=f+lt+Z*(J+1),$=f+(lt+1)+Z*(J+1),V=f+(lt+1)+Z*J;c.push(Ut,Yt,V),c.push(Yt,$,V),k+=6}o.addGroup(u,k,b),u+=k,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function Up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Np={clone:Bs,merge:sn},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ga=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new P,vu=new ht,xu=new ht,We=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,xu),e.subVectors(xu,vu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,Ms=1,ol=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(_s,Ms,t,e);s.layers=this.layers,this.add(s);let r=new We(_s,Ms,t,e);r.layers=this.layers,this.add(r);let a=new We(_s,Ms,t,e);a.layers=this.layers,this.add(a);let o=new We(_s,Ms,t,e);o.layers=this.layers,this.add(o);let c=new We(_s,Ms,t,e);c.layers=this.layers,this.add(c);let l=new We(_s,Ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wa=class extends on{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cl=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Ri});r.uniforms.tEquirect.value=e;let a=new kt(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=yn),new ol(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},rc=new P,Bp=new P,zp=new qt,ni=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rc.subVectors(n,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Dn,ga=new P,Pr=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-u,_-p).normalize(),n[1].setComponents(c+r,f+l,m+u,_+p).normalize(),n[2].setComponents(c+a,f+h,m+g,_+y).normalize(),n[3].setComponents(c-a,f-h,m-g,_-y).normalize(),n[4].setComponents(c-o,f-d,m-v,_-M).normalize(),e===si)n[5].setComponents(c+o,f+d,m+v,_+M).normalize();else if(e===Fa)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Md(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],v=d[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let v=d[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ji=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let M=0;M<l;M++){let _=M*d-r;g.push(_,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let M=y+l*p,_=y+l*(p+1),I=y+1+l*(p+1),T=y+1+l*p;u.push(M,_,T),u.push(_,I,T)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`struct PhysicalMaterial {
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
}`,km=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,fg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Hp,alphahash_pars_fragment:Vp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:qp,alphatest_pars_fragment:Xp,aomap_fragment:Yp,aomap_pars_fragment:$p,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:Qp,bsdfs:jp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:cm,color_vertex:lm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:vm,colorspace_pars_fragment:xm,envmap_fragment:ym,envmap_common_pars_fragment:_m,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:Em,fog_pars_vertex:wm,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Lm,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Hm,lights_fragment_end:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Xm,map_fragment:Ym,map_pars_fragment:$m,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Qm,morphinstance_vertex:jm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:a0,normal_pars_vertex:o0,normal_vertex:c0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:v0,dithering_fragment:x0,dithering_pars_fragment:y0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:S0,shadowmap_vertex:E0,shadowmask_pars_fragment:w0,skinbase_vertex:T0,skinning_pars_vertex:A0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:P0,specularmap_pars_fragment:I0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:U0,transmission_pars_fragment:N0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:k0,background_frag:H0,backgroundCube_vert:V0,backgroundCube_frag:G0,cube_vert:W0,cube_frag:q0,depth_vert:X0,depth_frag:Y0,distanceRGBA_vert:$0,distanceRGBA_frag:Z0,equirect_vert:J0,equirect_frag:K0,linedashed_vert:Q0,linedashed_frag:j0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:ag,meshnormal_frag:og,meshphong_vert:cg,meshphong_frag:lg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:dg,meshtoon_frag:fg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:vg,sprite_vert:xg,sprite_frag:yg},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Bn={basic:{uniforms:sn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:sn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:sn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:sn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:sn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:sn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:sn([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:sn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:sn([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:sn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:sn([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:sn([ut.common,ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:sn([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Bn.physical={uniforms:sn([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var va={r:0,b:0,g:0},Gi=new cn,_g=new Qt;function Mg(i,t,e,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1,_=g(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===ho)?(h===void 0&&(h=new kt(new Te(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Bs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(M.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Gi)),h.material.toneMapped=ie.getTransfer(_.colorSpace)!==pe,(d!==_||f!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new kt(new Ji(2,2),new ye({name:"BackgroundMaterial",uniforms:Bs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ie.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(va,_d(i)),n.buffers.color.setClear(va.r,va.g,va.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:m}}function bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,C,D,F,H){let Z=!1,X=d(F,D,C);r!==X&&(r=X,l(r.object)),Z=u(S,F,D,H),Z&&g(S,F,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(S,C,D,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,C,D){let F=D.wireframe===!0,H=n[S.id];H===void 0&&(H={},n[S.id]=H);let Z=H[C.id];Z===void 0&&(Z={},H[C.id]=Z);let X=Z[F];return X===void 0&&(X=f(c()),Z[F]=X),X}function f(S){let C=[],D=[],F=[];for(let H=0;H<e;H++)C[H]=0,D[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:S,attributes:{},index:null}}function u(S,C,D,F){let H=r.attributes,Z=C.attributes,X=0,st=D.getAttributes();for(let k in st)if(st[k].location>=0){let J=H[k],lt=Z[k];if(lt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function g(S,C,D,F){let H={},Z=C.attributes,X=0,st=D.getAttributes();for(let k in st)if(st[k].location>=0){let J=Z[k];J===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),H[k]=lt,X++}r.attributes=H,r.attributesNum=X,r.index=F}function v(){let S=r.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){let D=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;D[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),H[S]!==C&&(i.vertexAttribDivisor(S,C),H[S]=C)}function y(){let S=r.newAttributes,C=r.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==S[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function M(S,C,D,F,H,Z,X){X===!0?i.vertexAttribIPointer(S,C,D,H,Z):i.vertexAttribPointer(S,C,D,F,H,Z)}function _(S,C,D,F){v();let H=F.attributes,Z=D.getAttributes(),X=C.defaultAttributeValues;for(let st in Z){let k=Z[st];if(k.location>=0){let K=H[st];if(K===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let J=K.normalized,lt=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let Yt=Ut.buffer,$=Ut.type,V=Ut.bytesPerElement,j=$===i.INT||$===i.UNSIGNED_INT||K.gpuType===Yl;if(K.isInterleavedBufferAttribute){let nt=K.data,Mt=nt.stride,St=K.offset;if(nt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)p(k.location+Lt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)m(k.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Lt=0;Lt<k.locationSize;Lt++)M(k.location+Lt,lt/k.locationSize,$,J,Mt*V,(St+lt/k.locationSize*Lt)*V,j)}else{if(K.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)p(k.location+nt,K.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let nt=0;nt<k.locationSize;nt++)m(k.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let nt=0;nt<k.locationSize;nt++)M(k.location+nt,lt/k.locationSize,$,J,lt*V,lt/k.locationSize*nt*V,j)}}else if(X!==void 0){let J=X[st];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}y()}function I(){R();for(let S in n){let C=n[S];for(let D in C){let F=C[D];for(let H in F)h(F[H].object),delete F[H];delete C[D]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let D in C){let F=C[D];for(let H in F)h(F[H].object),delete F[H];delete C[D]}delete n[S.id]}function w(S){for(let C in n){let D=n[C];if(D[S.id]===void 0)continue;let F=D[S.id];for(let H in F)h(F[H].object),delete F[H];delete D[S.id]}}function R(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Sg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==fn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let R=w===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ci&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!R)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function wg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,M=y*4,_=p.clippingState||null;c.value=_,_=h(g,f,M,u);for(let I=0;I!==M;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=u+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=u;M!==v;++M,_+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Tg(i){let t=new WeakMap;function e(a,o){return o===Ac?a.mapping=Us:o===Rc&&(a.mapping=Ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ac||o===Rc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new cl(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qa=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rs=4,yu=[.125,.215,.35,.446,.526,.582],Yi=20,ac=new qa,_u=new It,oc=null,cc=0,lc=0,hc=!1,qi=(1+Math.sqrt(5))/2,bs=1/qi,Mu=[new P(-qi,bs,0),new P(qi,bs,0),new P(-bs,0,qi),new P(bs,0,qi),new P(0,qi,-bs),new P(0,qi,bs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],zs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oc,cc,lc),this._renderer.xr.enabled=hc,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Fr,format:fn,colorSpace:Ys,depthBuffer:!1},s=bu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ag(r)),this._blurMaterial=Rg(r,t,e)}return s}_compileMaterial(t){let e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,ac)}_sceneToCubeUV(t,e,n,s){let o=new We(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(_u),h.toneMapping=kn,h.autoClear=!1;let u=new Ii({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new kt(new Te,u),v=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,v=!0):(u.color.copy(_u),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;xa(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;xa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ac)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mu[(s-r-1)%Mu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new kt(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],y=0;for(let w=0;w<Yi;++w){let R=w/v,b=Math.exp(-R*R/2);p.push(b),w===0?y+=b:w<m&&(y+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let _=this._sizeLods[s],I=3*_*(s>M-Rs?s-M+Rs:0),T=4*(this._cubeSize-_);xa(e,I,T,3*_,2*_),c.setRenderTarget(e),c.render(d,ac)}};function Ag(i){let t=[],e=[],n=[],s=i,r=i-Rs+1+yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Rs?c=yu[a-i+Rs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*u),M=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let T=0;T<u;T++){let w=T%3*2/3-1,R=T>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];y.set(b,v*g*T),M.set(f,m*g*T);let S=[T,T,T,T,T,T];_.set(S,p*g*T)}let I=new de;I.setAttribute("position",new re(y,v)),I.setAttribute("uv",new re(M,m)),I.setAttribute("faceIndex",new re(_,p)),t.push(I),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bu(i,t,e){let n=new li(i,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rg(i,t,e){let n=new Float32Array(Yi),s=new P(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Su(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Eu(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function Cg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ac||c===Rc,h=c===Us||c===Ns;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new zs(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new zs(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let v=u[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,v=0;if(u!==null){let y=u.array;v=u.version;for(let M=0,_=y.length;M<_;M+=3){let I=y[M+0],T=y[M+1],w=y[M+2];f.push(I,T,T,w,w,I)}}else if(g!==void 0){let y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let I=M+0,T=M+1,w=M+2;f.push(I,T,T,w,w,I)}}else return;let m=new(xd(f)?Va:Ha)(f,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Lg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=u[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Dg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,t,e){let n=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let b=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*I*4*d),w=new za(T,_,I,d);w.type=zn,w.needsUpdate=!0;let R=M*4;for(let S=0;S<d;S++){let C=m[S],D=p[S],F=y[S],H=_*I*4*S;for(let Z=0;Z<C.count;Z++){let X=Z*R;u===!0&&(s.fromBufferAttribute(C,Z),T[H+X+0]=s.x,T[H+X+1]=s.y,T[H+X+2]=s.z,T[H+X+3]=0),g===!0&&(s.fromBufferAttribute(D,Z),T[H+X+4]=s.x,T[H+X+5]=s.y,T[H+X+6]=s.z,T[H+X+7]=0),v===!0&&(s.fromBufferAttribute(F,Z),T[H+X+8]=s.x,T[H+X+9]=s.y,T[H+X+10]=s.z,T[H+X+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new ht(_,I)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ng(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Xa=class extends on{constructor(t,e,n,s,r,a,o,c,l,h=Ps){if(h!==Ps&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ps&&(n=Zi),n===void 0&&h===Os&&(n=Fs),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bd=new on,wu=new Xa(1,1),Sd=new za,Ed=new al,wd=new Wa,Tu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),ze(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),ze(e,n)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Ru.set(n),i.uniformMatrix4fv(this.addr,!1,Ru),ze(e,n)}}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wu.compareFunction=vd,r=wu):r=bd,e.setTexture2D(t||r,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wd,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function ev(i){switch(i){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return kg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return qg;case 35669:case 35673:return Xg;case 5125:return Yg;case 36294:return $g;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return tv}}function nv(i,t){i.uniform1fv(this.addr,t)}function iv(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function sv(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function rv(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function av(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ov(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cv(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lv(i,t){i.uniform1iv(this.addr,t)}function hv(i,t){i.uniform2iv(this.addr,t)}function uv(i,t){i.uniform3iv(this.addr,t)}function dv(i,t){i.uniform4iv(this.addr,t)}function fv(i,t){i.uniform1uiv(this.addr,t)}function pv(i,t){i.uniform2uiv(this.addr,t)}function mv(i,t){i.uniform3uiv(this.addr,t)}function gv(i,t){i.uniform4uiv(this.addr,t)}function vv(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bd,r[a])}function xv(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function yv(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wd,r[a])}function _v(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function Mv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return _v}}var ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ev(e.type)}},hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}},ul=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function Iu(i,t){i.seq.push(t),i.map[t.id]=t}function bv(i,t,e){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),a=uc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Iu(e,l===void 0?new ll(o,i,t):new hl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ul(o),Iu(e,d)),e=d}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);bv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sv=37297,Ev=0;function wv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Du=new qt;function Tv(i){ie._getMatrix(Du,ie.workingColorSpace,i);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wv(i.getShaderSource(t),a)}else return s}function Av(i,t){let e=Tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rv(i,t){let e;switch(t){case zf:e="Linear";break;case kf:e="Reinhard";break;case Hf:e="Cineon";break;case Xl:e="ACESFilmic";break;case Gf:e="AgX";break;case Wf:e="Neutral";break;case Vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ya=new P;function Cv(){ie.getLuminanceCoefficients(ya);let i=ya.x.toFixed(4),t=ya.y.toFixed(4),e=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Iv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _r(i){return i!==""}function Nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(Dv,Nv)}var Uv=new Map;function Nv(i,t){let e=Zt[t];if(e===void 0){let n=Uv.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(Fv,Ov)}function Ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function zv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function Hv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rd:t="ENVMAP_BLENDING_MULTIPLY";break;case Of:t="ENVMAP_BLENDING_MIX";break;case Bf:t="ENVMAP_BLENDING_ADD";break}return t}function Vv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Gv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Bv(e),l=zv(e),h=kv(e),d=Hv(e),f=Vv(e),u=Pv(e),g=Iv(r),v=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==kn?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Av("linearToOutputTexel",e.outputColorSpace),Cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=dl(a),a=Nu(a,e),a=Fu(a,e),o=dl(o),o=Nu(o,e),o=Fu(o,e),a=Ou(a),o=Ou(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+a,_=y+p+o,I=Lu(s,s.VERTEX_SHADER,M),T=Lu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(I).trim(),H=s.getShaderInfoLog(T).trim(),Z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,T);else{let st=Uu(s,I,"vertex"),k=Uu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+st+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||H==="")&&(X=!1);X&&(C.diagnostics={runnable:Z,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(I),s.deleteShader(T),R=new Ls(s,v),b=Lv(s,v)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Sv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}var Wv=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pl(t),e.set(t,n)),n}},pl=class{constructor(t){this.id=Wv++,this.code=t,this.usedTimes=0}};function qv(i,t,e,n,s,r,a){let o=new ka,c=new fl,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,C,D,F){let H=D.fog,Z=F.geometry,X=b.isMeshStandardMaterial?D.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),k=st&&st.mapping===ho?st.image.height:null,K=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,lt=J!==void 0?J.length:0,Ut=0;Z.morphAttributes.position!==void 0&&(Ut=1),Z.morphAttributes.normal!==void 0&&(Ut=2),Z.morphAttributes.color!==void 0&&(Ut=3);let Yt,$,V,j;if(K){let he=Bn[K];Yt=he.vertexShader,$=he.fragmentShader}else Yt=b.vertexShader,$=b.fragmentShader,c.update(b),V=c.getVertexShaderID(b),j=c.getFragmentShaderID(b);let nt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),St=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,jt=!!b.map,Ht=!!b.matcap,oe=!!st,N=!!b.aoMap,fe=!!b.lightMap,Ot=!!b.bumpMap,Bt=!!b.normalMap,At=!!b.displacementMap,ge=!!b.emissiveMap,Pt=!!b.metalnessMap,L=!!b.roughnessMap,E=b.anisotropy>0,G=b.clearcoat>0,tt=b.dispersion>0,it=b.iridescence>0,Q=b.sheen>0,Rt=b.transmission>0,pt=E&&!!b.anisotropyMap,xt=G&&!!b.clearcoatMap,ne=G&&!!b.clearcoatNormalMap,rt=G&&!!b.clearcoatRoughnessMap,yt=it&&!!b.iridescenceMap,Nt=it&&!!b.iridescenceThicknessMap,zt=Q&&!!b.sheenColorMap,_t=Q&&!!b.sheenRoughnessMap,ee=!!b.specularMap,$t=!!b.specularColorMap,ve=!!b.specularIntensityMap,O=Rt&&!!b.transmissionMap,ft=Rt&&!!b.thicknessMap,Y=!!b.gradientMap,et=!!b.alphaMap,vt=b.alphaTest>0,mt=!!b.alphaHash,Gt=!!b.extensions,Le=kn;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Le=i.toneMapping);let $e={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Yt,fragmentShader:$,defines:b.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:St,instancingColor:St&&F.instanceColor!==null,instancingMorph:St&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ys,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:Ht,envMap:oe,envMapMode:oe&&st.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:fe,bumpMap:Ot,normalMap:Bt,displacementMap:f&&At,emissiveMap:ge,normalMapObjectSpace:Bt&&b.normalMapType===$f,normalMapTangentSpace:Bt&&b.normalMapType===gd,metalnessMap:Pt,roughnessMap:L,anisotropy:E,anisotropyMap:pt,clearcoat:G,clearcoatMap:xt,clearcoatNormalMap:ne,clearcoatRoughnessMap:rt,dispersion:tt,iridescence:it,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:Q,sheenColorMap:zt,sheenRoughnessMap:_t,specularMap:ee,specularColorMap:$t,specularIntensityMap:ve,transmission:Rt,transmissionMap:O,thicknessMap:ft,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Cs&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:vt,alphaHash:mt,combine:b.combine,mapUv:jt&&v(b.map.channel),aoMapUv:N&&v(b.aoMap.channel),lightMapUv:fe&&v(b.lightMap.channel),bumpMapUv:Ot&&v(b.bumpMap.channel),normalMapUv:Bt&&v(b.normalMap.channel),displacementMapUv:At&&v(b.displacementMap.channel),emissiveMapUv:ge&&v(b.emissiveMap.channel),metalnessMapUv:Pt&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:pt&&v(b.anisotropyMap.channel),clearcoatMapUv:xt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:$t&&v(b.specularColorMap.channel),specularIntensityMapUv:ve&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:ft&&v(b.thicknessMap.channel),alphaMapUv:et&&v(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Bt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(jt||et),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:ge&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ie,flipSided:b.side===Ne,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let S=g[b.type],C;if(S){let D=Bn[S];C=Np.clone(D.uniforms)}else C=b.uniforms;return C}function I(b,S){let C;for(let D=0,F=h.length;D<F;D++){let H=h[D];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Gv(i,S,b,r),h.push(C)),C}function T(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:R}}function Xv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Yv),n.length>1&&n.sort(f||zu),s.length>1&&s.sort(f||zu)}function h(){for(let d=t,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function $v(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ku,i.set(n,[a])):s>=r.length?(a=new ku,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new It};break;case"SpotLight":e={position:new P,direction:new P,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kv=0;function Qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jv(i){let t=new Zv,e=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Qt,a=new Qt;function o(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,y=0,M=0,_=0,I=0,T=0,w=0;l.sort(Qv);for(let b=0,S=l.length;b<S;b++){let C=l[b],D=C.color,F=C.intensity,H=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*F,d+=D.g*F,f+=D.b*F;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],F);w++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let st=C.shadow,k=e.get(C);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=Z,n.directionalShadowMatrix[u]=C.shadow.matrix,y++}n.directional[u]=X,u++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(D).multiplyScalar(F),X.distance=H,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;let st=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,st.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=st.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Z,_++}v++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(D).multiplyScalar(F),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let st=C.shadow,k=e.get(C);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,k.shadowCameraNear=st.camera.near,k.shadowCameraFar=st.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(F),X.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==I||R.numLightProbes!==w)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,R.directionalLength=u,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=I,R.numLightProbes=w,n.version=Kv++)}function c(l,h){let d=0,f=0,u=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Hu(i){let t=new jv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function tx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hu(i),t.set(s,[o])):r>=a.length?(o=new Hu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ml=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(i,t,e){let n=new Pr,s=new ht,r=new ht,a=new me,o=new ml({depthPacking:Yf}),c=new gl,l={},h=e.maxTextureSize,d={[Ci]:Ne,[Ne]:Ci,[Ie]:Ie},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:ex,fragmentShader:nx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new kt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let p=this.type;this.render=function(T,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ri),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==ei&&this.type===ei,H=p===ei&&this.type!==ei;for(let Z=0,X=T.length;Z<X;Z++){let st=T[Z],k=st.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();if(s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||F===!0||H===!0){let lt=this.type!==ei?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new li(s.x,s.y,lt),k.map.texture.name=st.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let J=k.getViewportCount();for(let lt=0;lt<J;lt++){let Ut=k.getViewport(lt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),D.viewport(a),k.updateMatrices(st,lt),n=k.getFrustum(),_(w,R,k.camera,st,this.type)}k.isPointLightShadow!==!0&&this.type===ei&&y(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,C)};function y(T,w){let R=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,R,f,v,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,R,u,v,null)}function M(T,w,R,b){let S=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=S.uuid,F=w.uuid,H=l[D];H===void 0&&(H={},l[D]=H);let Z=H[F];Z===void 0&&(Z=S.clone(),H[F]=Z,w.addEventListener("dispose",I)),S=Z}if(S.visible=w.visible,S.wireframe=w.wireframe,b===ei?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:d[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=R}return S}function _(T,w,R,b,S){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let F=t.update(T),H=T.material;if(Array.isArray(H)){let Z=F.groups;for(let X=0,st=Z.length;X<st;X++){let k=Z[X],K=H[k.materialIndex];if(K&&K.visible){let J=M(T,K,b,S);T.onBeforeShadow(i,T,w,R,F,J,k),i.renderBufferDirect(R,null,F,J,T,k),T.onAfterShadow(i,T,w,R,F,J,k)}}}else if(H.visible){let Z=M(T,H,b,S);T.onBeforeShadow(i,T,w,R,F,Z,null),i.renderBufferDirect(R,null,F,Z,T,null),T.onAfterShadow(i,T,w,R,F,Z,null)}}let D=T.children;for(let F=0,H=D.length;F<H;F++)_(D[F],w,R,b,S)}function I(T){T.target.removeEventListener("dispose",I);for(let R in l){let b=l[R],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var sx={[_c]:Mc,[bc]:wc,[Sc]:Tc,[Ds]:Ec,[Mc]:_c,[wc]:bc,[Tc]:Sc,[Ec]:Ds};function rx(i,t){function e(){let O=!1,ft=new me,Y=null,et=new me(0,0,0,0);return{setMask:function(vt){Y!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),Y=vt)},setLocked:function(vt){O=vt},setClear:function(vt,mt,Gt,Le,$e){$e===!0&&(vt*=Le,mt*=Le,Gt*=Le),ft.set(vt,mt,Gt,Le),et.equals(ft)===!1&&(i.clearColor(vt,mt,Gt,Le),et.copy(ft))},reset:function(){O=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let O=!1,ft=!1,Y=null,et=null,vt=null;return{setReversed:function(mt){if(ft!==mt){let Gt=t.get("EXT_clip_control");ft?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Le=vt;vt=null,this.setClear(Le)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?nt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(mt){Y!==mt&&!O&&(i.depthMask(mt),Y=mt)},setFunc:function(mt){if(ft&&(mt=sx[mt]),et!==mt){switch(mt){case _c:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=mt}},setLocked:function(mt){O=mt},setClear:function(mt){vt!==mt&&(ft&&(mt=1-mt),i.clearDepth(mt),vt=mt)},reset:function(){O=!1,Y=null,et=null,vt=null,ft=!1}}}function s(){let O=!1,ft=null,Y=null,et=null,vt=null,mt=null,Gt=null,Le=null,$e=null;return{setTest:function(he){O||(he?nt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(he){ft!==he&&!O&&(i.stencilMask(he),ft=he)},setFunc:function(he,Tn,$n){(Y!==he||et!==Tn||vt!==$n)&&(i.stencilFunc(he,Tn,$n),Y=he,et=Tn,vt=$n)},setOp:function(he,Tn,$n){(mt!==he||Gt!==Tn||Le!==$n)&&(i.stencilOp(he,Tn,$n),mt=he,Gt=Tn,Le=$n)},setLocked:function(he){O=he},setClear:function(he){$e!==he&&(i.clearStencil(he),$e=he)},reset:function(){O=!1,ft=null,Y=null,et=null,vt=null,mt=null,Gt=null,Le=null,$e=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,I=null,T=null,w=new It(0,0,0),R=0,b=!1,S=null,C=null,D=null,F=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,st=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=st>=1):k.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=st>=2);let K=null,J={},lt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Yt=new me().fromArray(lt),$=new me().fromArray(Ut);function V(O,ft,Y,et){let vt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(O,mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Y;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ft+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return mt}let j={};j[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Ds),Ot(!1),Bt(Wh),nt(i.CULL_FACE),N(Ri);function nt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Mt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function St(O,ft){return d[O]!==ft?(i.bindFramebuffer(O,ft),d[O]=ft,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Lt(O,ft){let Y=u,et=!1;if(O){Y=f.get(ft),Y===void 0&&(Y=[],f.set(ft,Y));let vt=O.textures;if(Y.length!==vt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Gt=vt.length;mt<Gt;mt++)Y[mt]=i.COLOR_ATTACHMENT0+mt;Y.length=vt.length,et=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,et=!0);et&&i.drawBuffers(Y)}function jt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Ht={[Xi]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};Ht[Sf]=i.MIN,Ht[Ef]=i.MAX;let oe={[wf]:i.ZERO,[ql]:i.ONE,[Tf]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Pf]:i.DST_COLOR,[Rf]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[Tr]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function N(O,ft,Y,et,vt,mt,Gt,Le,$e,he){if(O===Ri){v===!0&&(Mt(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),O!==Wl){if(O!==m||he!==b){if((p!==Xi||_!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,_=Xi),he)switch(O){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,I=null,T=null,w.set(0,0,0),R=0,m=O,b=he}return}vt=vt||ft,mt=mt||Y,Gt=Gt||et,(ft!==p||vt!==_)&&(i.blendEquationSeparate(Ht[ft],Ht[vt]),p=ft,_=vt),(Y!==y||et!==M||mt!==I||Gt!==T)&&(i.blendFuncSeparate(oe[Y],oe[et],oe[mt],oe[Gt]),y=Y,M=et,I=mt,T=Gt),(Le.equals(w)===!1||$e!==R)&&(i.blendColor(Le.r,Le.g,Le.b,$e),w.copy(Le),R=$e),m=O,b=!1}function fe(O,ft){O.side===Ie?Mt(i.CULL_FACE):nt(i.CULL_FACE);let Y=O.side===Ne;ft&&(Y=!Y),Ot(Y),O.blending===Cs&&O.transparent===!1?N(Ri):N(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let et=O.stencilWrite;o.setTest(et),et&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ge(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Bt(O){O!==yf?(nt(i.CULL_FACE),O!==C&&(O===Wh?i.cullFace(i.BACK):O===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),C=O}function At(O){O!==D&&(X&&i.lineWidth(O),D=O)}function ge(O,ft,Y){O?(nt(i.POLYGON_OFFSET_FILL),(F!==ft||H!==Y)&&(i.polygonOffset(ft,Y),F=ft,H=Y)):Mt(i.POLYGON_OFFSET_FILL)}function Pt(O){O?nt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function L(O){O===void 0&&(O=i.TEXTURE0+Z-1),K!==O&&(i.activeTexture(O),K=O)}function E(O,ft,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+Z-1:Y=K);let et=J[Y];et===void 0&&(et={type:void 0,texture:void 0},J[Y]=et),(et.type!==O||et.texture!==ft)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(O,ft||j[O]),et.type=O,et.texture=ft)}function G(){let O=J[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(O){Yt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Yt.copy(O))}function _t(O){$.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function ee(O,ft){let Y=l.get(ft);Y===void 0&&(Y=new WeakMap,l.set(ft,Y));let et=Y.get(O);et===void 0&&(et=i.getUniformBlockIndex(ft,O.name),Y.set(O,et))}function $t(O,ft){let et=l.get(ft).get(O);c.get(ft)!==et&&(i.uniformBlockBinding(ft,et,O.__bindingPointIndex),c.set(ft,et))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,J={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,I=null,T=null,w=new It(0,0,0),R=0,b=!1,S=null,C=null,D=null,F=null,H=null,Yt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:Mt,bindFramebuffer:St,drawBuffers:Lt,useProgram:jt,setBlending:N,setMaterial:fe,setFlipSided:Ot,setCullFace:Bt,setLineWidth:At,setPolygonOffset:ge,setScissorTest:Pt,activeTexture:L,bindTexture:E,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:yt,texImage3D:Nt,updateUBOMapping:ee,uniformBlockBinding:$t,texStorage2D:ne,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:Rt,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:zt,viewport:_t,reset:ve}}function Vu(i,t,e,n){let s=ax(n);switch(e){case hd:return i*t;case dd:return i*t;case fd:return i*t*2;case Jl:return i*t/s.components*s.byteLength;case Kl:return i*t/s.components*s.byteLength;case pd:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case ud:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case jl:return i*t*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Dc:return Math.max(i,16)*Math.max(t,8)/4;case Pc:case Lc:return Math.max(i,8)*Math.max(t,8)/2;case Uc:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Kc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case md:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(i){switch(i){case ci:case od:return{byteLength:1,components:1};case Ar:case cd:case Fr:return{byteLength:2,components:1};case $l:case Zl:return{byteLength:2,components:4};case Zi:case Yl:case zn:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ox(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return u?new OffscreenCanvas(L,E):Oa("canvas")}function v(L,E,G){let tt=1,it=Pt(L);if((it.width>G||it.height>G)&&(tt=G/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(tt*it.width),Rt=Math.floor(tt*it.height);d===void 0&&(d=g(Q,Rt));let pt=E?g(Q,Rt):d;return pt.width=Q,pt.height=Rt,pt.getContext("2d").drawImage(L,0,0,Q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Rt+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,E,G,tt,it=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=E;if(E===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){let Rt=it?uo:ie.getTransfer(tt);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=Rt===pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(L,E){let G;return L?E===null||E===Zi||E===Fs?G=i.DEPTH24_STENCIL8:E===zn?G=i.DEPTH32F_STENCIL8:E===Ar&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zi||E===Fs?G=i.DEPTH_COMPONENT24:E===zn?G=i.DEPTH_COMPONENT32F:E===Ar&&(G=i.DEPTH_COMPONENT16),G}function I(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){let E=L.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&h.delete(E)}function w(L){let E=L.target;E.removeEventListener("dispose",w),S(E)}function R(L){let E=n.get(L);if(E.__webglInit===void 0)return;let G=L.source,tt=f.get(G);if(tt){let it=tt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(L),Object.keys(tt).length===0&&f.delete(G)}n.remove(L)}function b(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let G=L.source,tt=f.get(G);delete tt[E.__cacheKey],a.memory.textures--}function S(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let it=0;it<E.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(E.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=L.textures;for(let tt=0,it=G.length;tt<it;tt++){let Q=n.get(G[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[tt])}n.remove(L)}let C=0;function D(){C=0}function F(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function H(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function Z(L,E){let G=n.get(L);if(L.isVideoTexture&&At(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){let tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,L,E);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function X(L,E){let G=n.get(L);if(L.version>0&&G.__version!==L.version){$(G,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function st(L,E){let G=n.get(L);if(L.version>0&&G.__version!==L.version){$(G,L,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function k(L,E){let G=n.get(L);if(L.version>0&&G.__version!==L.version){V(G,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let K={[oi]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},J={[pn]:i.NEAREST,[qf]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},lt={[Zf]:i.NEVER,[ep]:i.ALWAYS,[Jf]:i.LESS,[vd]:i.LEQUAL,[Kf]:i.EQUAL,[tp]:i.GEQUAL,[Qf]:i.GREATER,[jf]:i.NOTEQUAL};function Ut(L,E){if(E.type===zn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===yn||E.magFilter===Bo||E.magFilter===jr||E.magFilter===ii||E.minFilter===yn||E.minFilter===Bo||E.minFilter===jr||E.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,K[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,K[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,K[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,J[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pn||E.minFilter!==jr&&E.minFilter!==ii||E.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Yt(L,E){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));let tt=E.source,it=f.get(tt);it===void 0&&(it={},f.set(tt,it));let Q=H(E);if(Q!==L.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[Q].usedTimes++;let Rt=it[L.__cacheKey];Rt!==void 0&&(it[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(E)),L.__cacheKey=Q,L.__webglTexture=it[Q].texture}return G}function $(L,E,G){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);let it=Yt(L,E),Q=E.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+G);let Rt=n.get(Q);if(Q.version!==Rt.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let pt=ie.getPrimaries(ie.workingColorSpace),xt=E.colorSpace===Ti?null:ie.getPrimaries(E.colorSpace),ne=E.colorSpace===Ti||pt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let rt=v(E.image,!1,s.maxTextureSize);rt=ge(E,rt);let yt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),zt=M(E.internalFormat,yt,Nt,E.colorSpace,E.isVideoTexture);Ut(tt,E);let _t,ee=E.mipmaps,$t=E.isVideoTexture!==!0,ve=Rt.__version===void 0||it===!0,O=Q.dataReady,ft=I(E,rt);if(E.isDepthTexture)zt=_(E.format===Os,E.type),ve&&($t?e.texStorage2D(i.TEXTURE_2D,1,zt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,zt,rt.width,rt.height,0,yt,Nt,null));else if(E.isDataTexture)if(ee.length>0){$t&&ve&&e.texStorage2D(i.TEXTURE_2D,ft,zt,ee[0].width,ee[0].height);for(let Y=0,et=ee.length;Y<et;Y++)_t=ee[Y],$t?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,yt,Nt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,zt,_t.width,_t.height,0,yt,Nt,_t.data);E.generateMipmaps=!1}else $t?(ve&&e.texStorage2D(i.TEXTURE_2D,ft,zt,rt.width,rt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,yt,Nt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,zt,rt.width,rt.height,0,yt,Nt,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$t&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,zt,ee[0].width,ee[0].height,rt.depth);for(let Y=0,et=ee.length;Y<et;Y++)if(_t=ee[Y],E.format!==fn)if(yt!==null)if($t){if(O)if(E.layerUpdates.size>0){let vt=Vu(_t.width,_t.height,E.format,E.type);for(let mt of E.layerUpdates){let Gt=_t.data.subarray(mt*vt/_t.data.BYTES_PER_ELEMENT,(mt+1)*vt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,mt,_t.width,_t.height,1,yt,Gt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,rt.depth,yt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,zt,_t.width,_t.height,rt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,rt.depth,yt,Nt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,zt,_t.width,_t.height,rt.depth,0,yt,Nt,_t.data)}else{$t&&ve&&e.texStorage2D(i.TEXTURE_2D,ft,zt,ee[0].width,ee[0].height);for(let Y=0,et=ee.length;Y<et;Y++)_t=ee[Y],E.format!==fn?yt!==null?$t?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,zt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,yt,Nt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,zt,_t.width,_t.height,0,yt,Nt,_t.data)}else if(E.isDataArrayTexture)if($t){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,zt,rt.width,rt.height,rt.depth),O)if(E.layerUpdates.size>0){let Y=Vu(rt.width,rt.height,E.format,E.type);for(let et of E.layerUpdates){let vt=rt.data.subarray(et*Y/rt.data.BYTES_PER_ELEMENT,(et+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,yt,Nt,vt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,Nt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,rt.width,rt.height,rt.depth,0,yt,Nt,rt.data);else if(E.isData3DTexture)$t?(ve&&e.texStorage3D(i.TEXTURE_3D,ft,zt,rt.width,rt.height,rt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,Nt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,rt.width,rt.height,rt.depth,0,yt,Nt,rt.data);else if(E.isFramebufferTexture){if(ve)if($t)e.texStorage2D(i.TEXTURE_2D,ft,zt,rt.width,rt.height);else{let Y=rt.width,et=rt.height;for(let vt=0;vt<ft;vt++)e.texImage2D(i.TEXTURE_2D,vt,zt,Y,et,0,yt,Nt,null),Y>>=1,et>>=1}}else if(ee.length>0){if($t&&ve){let Y=Pt(ee[0]);e.texStorage2D(i.TEXTURE_2D,ft,zt,Y.width,Y.height)}for(let Y=0,et=ee.length;Y<et;Y++)_t=ee[Y],$t?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt,Nt,_t):e.texImage2D(i.TEXTURE_2D,Y,zt,yt,Nt,_t);E.generateMipmaps=!1}else if($t){if(ve){let Y=Pt(rt);e.texStorage2D(i.TEXTURE_2D,ft,zt,Y.width,Y.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Nt,rt)}else e.texImage2D(i.TEXTURE_2D,0,zt,yt,Nt,rt);m(E)&&p(tt),Rt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function V(L,E,G){if(E.image.length!==6)return;let tt=Yt(L,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);let Q=n.get(it);if(it.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let Rt=ie.getPrimaries(ie.workingColorSpace),pt=E.colorSpace===Ti?null:ie.getPrimaries(E.colorSpace),xt=E.colorSpace===Ti||Rt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ne=E.isCompressedTexture||E.image[0].isCompressedTexture,rt=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!ne&&!rt?yt[et]=v(E.image[et],!0,s.maxCubemapSize):yt[et]=rt?E.image[et].image:E.image[et],yt[et]=ge(E,yt[et]);let Nt=yt[0],zt=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),ee=M(E.internalFormat,zt,_t,E.colorSpace),$t=E.isVideoTexture!==!0,ve=Q.__version===void 0||tt===!0,O=it.dataReady,ft=I(E,Nt);Ut(i.TEXTURE_CUBE_MAP,E);let Y;if(ne){$t&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ee,Nt.width,Nt.height);for(let et=0;et<6;et++){Y=yt[et].mipmaps;for(let vt=0;vt<Y.length;vt++){let mt=Y[vt];E.format!==fn?zt!==null?$t?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,mt.width,mt.height,zt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,ee,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,mt.width,mt.height,zt,_t,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,ee,mt.width,mt.height,0,zt,_t,mt.data)}}}else{if(Y=E.mipmaps,$t&&ve){Y.length>0&&ft++;let et=Pt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ee,et.width,et.height)}for(let et=0;et<6;et++)if(rt){$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,zt,_t,yt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,yt[et].width,yt[et].height,0,zt,_t,yt[et].data);for(let vt=0;vt<Y.length;vt++){let Gt=Y[vt].image[et].image;$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Gt.width,Gt.height,zt,_t,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,ee,Gt.width,Gt.height,0,zt,_t,Gt.data)}}else{$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,zt,_t,yt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,zt,_t,yt[et]);for(let vt=0;vt<Y.length;vt++){let mt=Y[vt];$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,zt,_t,mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,ee,zt,_t,mt.image[et])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Q.__version=it.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function j(L,E,G,tt,it,Q){let Rt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),xt=M(G.internalFormat,Rt,pt,G.colorSpace),ne=n.get(E),rt=n.get(G);if(rt.__renderTarget=E,!ne.__hasExternalTextures){let yt=Math.max(1,E.width>>Q),Nt=Math.max(1,E.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,xt,yt,Nt,E.depth,0,Rt,pt,null):e.texImage2D(it,Q,xt,yt,Nt,0,Rt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,rt.__webglTexture,0,Ot(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,rt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(L,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let tt=E.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,Q=_(E.stencilBuffer,it),Rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Ot(E);Bt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Q,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let tt=E.textures;for(let it=0;it<tt.length;it++){let Q=tt[it],Rt=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),xt=M(Q.internalFormat,Rt,pt,Q.colorSpace),ne=Ot(E);G&&Bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,xt,E.width,E.height):Bt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);let it=tt.__webglTexture,Q=Ot(E);if(E.depthTexture.format===Ps)Bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(E.depthTexture.format===Os)Bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function St(L){let E=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let tt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=tt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Mt(E.__webglFramebuffer,L)}else if(G){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),nt(E.__webglDepthbuffer[tt],L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),nt(E.__webglDepthbuffer,L,!1);else{let tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,E,G){let tt=n.get(L);E!==void 0&&j(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&St(L)}function jt(L){let E=L.texture,G=n.get(L),tt=n.get(E);L.addEventListener("dispose",w);let it=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)G.__webglFramebuffer[pt][xt]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let pt=0,xt=it.length;pt<xt;pt++){let ne=n.get(it[pt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Bt(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){let xt=it[pt];G.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let ne=r.convert(xt.format,xt.colorSpace),rt=r.convert(xt.type),yt=M(xt.internalFormat,ne,rt,xt.colorSpace,L.isXRRenderTarget===!0),Nt=Ot(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,yt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)j(G.__webglFramebuffer[pt][xt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else j(G.__webglFramebuffer[pt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let pt=0,xt=it.length;pt<xt;pt++){let ne=it[pt],rt=n.get(ne);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Ut(i.TEXTURE_2D,ne),j(G.__webglFramebuffer,L,ne,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),Ut(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)j(G.__webglFramebuffer[xt],L,E,i.COLOR_ATTACHMENT0,pt,xt);else j(G.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,pt,0);m(E)&&p(pt),e.unbindTexture()}L.depthBuffer&&St(L)}function Ht(L){let E=L.textures;for(let G=0,tt=E.length;G<tt;G++){let it=E[G];if(m(it)){let Q=y(L),Rt=n.get(it).__webglTexture;e.bindTexture(Q,Rt),p(Q),e.unbindTexture()}}}let oe=[],N=[];function fe(L){if(L.samples>0){if(Bt(L)===!1){let E=L.textures,G=L.width,tt=L.height,it=i.COLOR_BUFFER_BIT,Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),pt=E.length>1;if(pt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let ne=n.get(E[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,it,i.NEAREST),c===!0&&(oe.length=0,N.length=0,oe.push(i.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(oe.push(Q),N.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let ne=n.get(E[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ot(L){return Math.min(s.maxSamples,L.samples)}function Bt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function At(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function ge(L,E){let G=L.colorSpace,tt=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Ys&&G!==Ti&&(ie.getTransfer(G)===pe?(tt!==fn||it!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Bt}function cx(i,t){function e(n,s=Ti){let r,a=ie.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.BYTE;if(n===cd)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===hd)return i.ALPHA;if(n===ud)return i.RGB;if(n===fn)return i.RGBA;if(n===dd)return i.LUMINANCE;if(n===fd)return i.LUMINANCE_ALPHA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===pd)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Nc||n===Fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Nc)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===$c||n===Zc||n===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Kc||n===Qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===md||n===jc||n===tl||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Dt=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new on,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yl=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,v=new xl,m=e.getContextAttributes(),p=null,y=null,M=[],_=[],I=new ht,T=null,w=new We;w.viewport=new me;let R=new We;R.viewport=new me;let b=[w,R],S=new vl,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let V=M[$];return V===void 0&&(V=new Sr,M[$]=V),V.getTargetRaySpace()},this.getControllerGrip=function($){let V=M[$];return V===void 0&&(V=new Sr,M[$]=V),V.getGripSpace()},this.getHand=function($){let V=M[$];return V===void 0&&(V=new Sr,M[$]=V),V.getHandSpace()};function F($){let V=_.indexOf($.inputSource);if(V===-1)return;let j=M[V];j!==void 0&&(j.update($.inputSource,$.frame,l||a),j.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<M.length;$++){let V=_[$];V!==null&&(_[$]=null,M[$].disconnect(V))}C=null,D=null,v.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,y=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let V={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new li(u.framebufferWidth,u.framebufferHeight,{format:fn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let V=null,j=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=m.stencil?Os:Ps,j=m.stencil?Fs:Zi);let Mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new li(f.textureWidth,f.textureHeight,{format:fn,type:ci,depthTexture:new Xa(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z($){for(let V=0;V<$.removed.length;V++){let j=$.removed[V],nt=_.indexOf(j);nt>=0&&(_[nt]=null,M[nt].disconnect(j))}for(let V=0;V<$.added.length;V++){let j=$.added[V],nt=_.indexOf(j);if(nt===-1){for(let St=0;St<M.length;St++)if(St>=_.length){_.push(j),nt=St;break}else if(_[St]===null){_[St]=j,nt=St;break}if(nt===-1)break}let Mt=M[nt];Mt&&Mt.connect(j)}}let X=new P,st=new P;function k($,V,j){X.setFromMatrixPosition(V.matrixWorld),st.setFromMatrixPosition(j.matrixWorld);let nt=X.distanceTo(st),Mt=V.projectionMatrix.elements,St=j.projectionMatrix.elements,Lt=Mt[14]/(Mt[10]-1),jt=Mt[14]/(Mt[10]+1),Ht=(Mt[9]+1)/Mt[5],oe=(Mt[9]-1)/Mt[5],N=(Mt[8]-1)/Mt[0],fe=(St[8]+1)/St[0],Ot=Lt*N,Bt=Lt*fe,At=nt/(-N+fe),ge=At*-N;if(V.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ge),$.translateZ(At),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Mt[10]===-1)$.projectionMatrix.copy(V.projectionMatrix),$.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Pt=Lt+At,L=jt+At,E=Ot-ge,G=Bt+(nt-ge),tt=Ht*jt/L*Pt,it=oe*jt/L*Pt;$.projectionMatrix.makePerspective(E,G,tt,it,Pt,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,V){V===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(V.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let V=$.near,j=$.far;v.texture!==null&&(v.depthNear>0&&(V=v.depthNear),v.depthFar>0&&(j=v.depthFar)),S.near=R.near=w.near=V,S.far=R.far=w.far=j,(C!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,D=S.far),w.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,S.layers.mask=w.layers.mask|R.layers.mask;let nt=$.parent,Mt=S.cameras;K(S,nt);for(let St=0;St<Mt.length;St++)K(Mt[St],nt);Mt.length===2?k(S,w,R):S.projectionMatrix.copy(w.projectionMatrix),J($,S,nt)};function J($,V,j){j===null?$.matrix.copy(V.matrixWorld):($.matrix.copy(j.matrixWorld),$.matrix.invert(),$.matrix.multiply(V.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(V.projectionMatrix),$.projectionMatrixInverse.copy(V.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Rr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let lt=null;function Ut($,V){if(h=V.getViewerPose(l||a),g=V,h!==null){let j=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let nt=!1;j.length!==S.cameras.length&&(S.cameras.length=0,nt=!0);for(let St=0;St<j.length;St++){let Lt=j[St],jt=null;if(u!==null)jt=u.getViewport(Lt);else{let oe=d.getViewSubImage(f,Lt);jt=oe.viewport,St===0&&(t.setRenderTargetTextures(y,oe.colorTexture,f.ignoreDepthValues?void 0:oe.depthStencilTexture),t.setRenderTarget(y))}let Ht=b[St];Ht===void 0&&(Ht=new We,Ht.layers.enable(St),Ht.viewport=new me,b[St]=Ht),Ht.matrix.fromArray(Lt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Lt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(jt.x,jt.y,jt.width,jt.height),St===0&&(S.matrix.copy(Ht.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),nt===!0&&S.cameras.push(Ht)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let St=d.getDepthInformation(j[0]);St&&St.isValid&&St.texture&&v.init(t,St,s.renderState)}}for(let j=0;j<M.length;j++){let nt=_[j],Mt=M[j];nt!==null&&Mt!==void 0&&Mt.update(nt,V,l||a)}lt&&lt($,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let Yt=new Md;Yt.setAnimationLoop(Ut),this.setAnimationLoop=function($){lt=$},this.dispose=function(){}}},Wi=new cn,dx=new Qt;function fx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_d(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,Wi.copy(_),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function l(y,M){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let I=M.program;n.updateUBOMapping(y,I);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let M=d();y.__bindingPointIndex=M;let _=i.createBuffer(),I=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],_=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,w=_.length;T<w;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=R.length;b<S;b++){let C=R[b];if(u(C,T,b,I)===!0){let D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],H=0;for(let Z=0;Z<F.length;Z++){let X=F[Z],st=v(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,D+H,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,H),H+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,_,I){let T=y.value,w=M+"_"+_;if(I[w]===void 0)return typeof T=="number"||typeof T=="boolean"?I[w]=T:I[w]=T.clone(),!0;{let R=I[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return I[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(y){let M=y.uniforms,_=0,I=16;for(let w=0,R=M.length;w<R;w++){let b=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,C=b.length;S<C;S++){let D=b[S],F=Array.isArray(D.value)?D.value:[D.value];for(let H=0,Z=F.length;H<Z;H++){let X=F[H],st=v(X),k=_%I,K=k%st.boundary,J=k+K;_+=K,J!==0&&I-J<st.storage&&(_+=I-J),D.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=st.storage}}}let T=_%I;return T>0&&(_+=I-T),y.__size=_,y.__cache={},this}function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ya=class{constructor(t={}){let{canvas:e=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this.toneMapping=kn,this.toneMappingExposure=1;let _=this,I=!1,T=0,w=0,R=null,b=-1,S=null,C=new me,D=new me,F=null,H=new It(0),Z=0,X=e.width,st=e.height,k=1,K=null,J=null,lt=new me(0,0,X,st),Ut=new me(0,0,X,st),Yt=!1,$=new Pr,V=!1,j=!1,nt=new Qt,Mt=new Qt,St=new P,Lt=new me,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function oe(){return R===null?k:1}let N=n;function fe(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){let B="webgl2";if(N=fe(B,A),N===null)throw fe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ot,Bt,At,ge,Pt,L,E,G,tt,it,Q,Rt,pt,xt,ne,rt,yt,Nt,zt,_t,ee,$t,ve,O;function ft(){Ot=new Pg(N),Ot.init(),$t=new cx(N,Ot),Bt=new Eg(N,Ot,t,$t),At=new rx(N,Ot),Bt.reverseDepthBuffer&&f&&At.buffers.depth.setReversed(!0),ge=new Dg(N),Pt=new Xv,L=new ox(N,Ot,At,Pt,Bt,$t,ge),E=new Tg(_),G=new Cg(_),tt=new kp(N),ve=new bg(N,tt),it=new Ig(N,tt,ge,ve),Q=new Ng(N,it,tt,ge),zt=new Ug(N,Bt,L),rt=new wg(Pt),Rt=new qv(_,E,G,Ot,Bt,ve,rt),pt=new fx(_,Pt),xt=new $v,ne=new tx(Ot),Nt=new Mg(_,E,G,At,Q,u,c),yt=new ix(_,Q,Bt),O=new px(N,ge,Bt,At),_t=new Sg(N,Ot,ge),ee=new Lg(N,Ot,ge),ge.programs=Rt.programs,_.capabilities=Bt,_.extensions=Ot,_.properties=Pt,_.renderLists=xt,_.shadowMap=yt,_.state=At,_.info=ge}ft();let Y=new yl(_,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(X,st,!1))},this.getSize=function(A){return A.set(X,st)},this.setSize=function(A,B,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,st=B,e.width=Math.floor(A*k),e.height=Math.floor(B*k),W===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(X*k,st*k).floor()},this.setDrawingBufferSize=function(A,B,W){X=A,st=B,k=W,e.width=Math.floor(A*W),e.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,B,W,q){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,B,W,q),At.viewport(C.copy(lt).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(Ut)},this.setScissor=function(A,B,W,q){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,B,W,q),At.scissor(D.copy(Ut).multiplyScalar(k).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(A){At.setScissorTest(Yt=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(A=!0,B=!0,W=!0){let q=0;if(A){let z=!1;if(R!==null){let ot=R.texture.format;z=ot===jl||ot===Ql||ot===Kl}if(z){let ot=R.texture.type,gt=ot===ci||ot===Zi||ot===Ar||ot===Fs||ot===$l||ot===Zl,Et=Nt.getClearColor(),wt=Nt.getClearAlpha(),Vt=Et.r,Wt=Et.g,Tt=Et.b;gt?(g[0]=Vt,g[1]=Wt,g[2]=Tt,g[3]=wt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Vt,v[1]=Wt,v[2]=Tt,v[3]=wt,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}B&&(q|=N.DEPTH_BUFFER_BIT),W&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),ne.dispose(),Pt.dispose(),E.dispose(),G.dispose(),Q.dispose(),ve.dispose(),O.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Fh),Y.removeEventListener("sessionend",Oh),Bi.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let A=ge.autoReset,B=yt.enabled,W=yt.autoUpdate,q=yt.needsUpdate,z=yt.type;ft(),ge.autoReset=A,yt.enabled=B,yt.autoUpdate=W,yt.needsUpdate=q,yt.type=z}function mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){let B=A.target;B.removeEventListener("dispose",Gt),Le(B)}function Le(A){$e(A),Pt.remove(A)}function $e(A){let B=Pt.get(A).programs;B!==void 0&&(B.forEach(function(W){Rt.releaseProgram(W)}),A.isShaderMaterial&&Rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,q,z,ot){B===null&&(B=jt);let gt=z.isMesh&&z.matrixWorld.determinant()<0,Et=gf(A,B,W,q,z);At.setMaterial(q,gt);let wt=W.index,Vt=1;if(q.wireframe===!0){if(wt=it.getWireframeAttribute(W),wt===void 0)return;Vt=2}let Wt=W.drawRange,Tt=W.attributes.position,se=Wt.start*Vt,xe=(Wt.start+Wt.count)*Vt;ot!==null&&(se=Math.max(se,ot.start*Vt),xe=Math.min(xe,(ot.start+ot.count)*Vt)),wt!==null?(se=Math.max(se,0),xe=Math.min(xe,wt.count)):Tt!=null&&(se=Math.max(se,0),xe=Math.min(xe,Tt.count));let be=xe-se;if(be<0||be===1/0)return;ve.setup(z,q,Et,W,wt);let an,ce=_t;if(wt!==null&&(an=tt.get(wt),ce=ee,ce.setIndex(an)),z.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*oe()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(z.isLine){let Ct=q.linewidth;Ct===void 0&&(Ct=1),At.setLineWidth(Ct*oe()),z.isLineSegments?ce.setMode(N.LINES):z.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else z.isPoints?ce.setMode(N.POINTS):z.isSprite&&ce.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ce.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,Zn=z._multiDrawCounts,le=z._multiDrawCount,An=wt?tt.get(wt).bytesPerElement:1,cs=Pt.get(q).currentProgram.getUniforms();for(let hn=0;hn<le;hn++)cs.setValue(N,"_gl_DrawID",hn),ce.render(Ct[hn]/An,Zn[hn])}else if(z.isInstancedMesh)ce.renderInstances(se,be,z.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Zn=Math.min(W.instanceCount,Ct);ce.renderInstances(se,be,Zn)}else ce.render(se,be)};function he(A,B,W){A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=Ne,A.needsUpdate=!0,Qr(A,B,W),A.side=Ci,A.needsUpdate=!0,Qr(A,B,W),A.side=Ie):Qr(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),p=ne.get(W),p.init(B),M.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==W&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){let Et=ot[gt];he(Et,W,z),q.add(Et)}else he(ot,W,z),q.add(ot)}),M.pop(),p=null,q},this.compileAsync=function(A,B,W=null){let q=this.compile(A,B,W);return new Promise(z=>{function ot(){if(q.forEach(function(gt){Pt.get(gt).currentProgram.isReady()&&q.delete(gt)}),q.size===0){z(A);return}setTimeout(ot,10)}Ot.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Tn=null;function $n(A){Tn&&Tn(A)}function Fh(){Bi.stop()}function Oh(){Bi.start()}let Bi=new Md;Bi.setAnimationLoop($n),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(A){Tn=A,Y.setAnimationLoop(A),A===null?Bi.stop():Bi.start()},Y.addEventListener("sessionstart",Fh),Y.addEventListener("sessionend",Oh),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,B,R),p=ne.get(A,M.length),p.init(B),M.push(p),Mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(Mt),j=this.localClippingEnabled,V=rt.init(this.clippingPlanes,j),m=xt.get(A,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ot=_.xr.getDepthSensingMesh();ot!==null&&Oo(ot,B,-1/0,_.sortObjects)}Oo(A,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,J),Ht=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ht&&Nt.addToRenderList(m,A),this.info.render.frame++,V===!0&&rt.beginShadows();let W=p.state.shadowsArray;yt.render(W,A,B),V===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ot=B.cameras;if(z.length>0)for(let gt=0,Et=ot.length;gt<Et;gt++){let wt=ot[gt];zh(q,z,A,wt)}Ht&&Nt.render(A);for(let gt=0,Et=ot.length;gt<Et;gt++){let wt=ot[gt];Bh(m,A,wt,wt.viewport)}}else z.length>0&&zh(q,z,A,B),Ht&&Nt.render(A),Bh(m,A,B);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,B),ve.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],V===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Oo(A,B,W,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){q&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let gt=Q.update(A),Et=A.material;Et.visible&&m.push(A,gt,Et,W,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){let gt=Q.update(A),Et=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Lt.copy(gt.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(Et)){let wt=gt.groups;for(let Vt=0,Wt=wt.length;Vt<Wt;Vt++){let Tt=wt[Vt],se=Et[Tt.materialIndex];se&&se.visible&&m.push(A,gt,se,W,Lt.z,Tt)}}else Et.visible&&m.push(A,gt,Et,W,Lt.z,null)}}let ot=A.children;for(let gt=0,Et=ot.length;gt<Et;gt++)Oo(ot[gt],B,W,q)}function Bh(A,B,W,q){let z=A.opaque,ot=A.transmissive,gt=A.transparent;p.setupLightsView(W),V===!0&&rt.setGlobalState(_.clippingPlanes,W),q&&At.viewport(C.copy(q)),z.length>0&&Kr(z,B,W),ot.length>0&&Kr(ot,B,W),gt.length>0&&Kr(gt,B,W),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function zh(A,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new li(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Fr:ci,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ot=p.state.transmissionRenderTarget[q.id],gt=q.viewport||C;ot.setSize(gt.z,gt.w);let Et=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(H),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Ht&&Nt.render(W);let wt=_.toneMapping;_.toneMapping=kn;let Vt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),V===!0&&rt.setGlobalState(_.clippingPlanes,q),Kr(A,W,q),L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Tt=0,se=B.length;Tt<se;Tt++){let xe=B[Tt],be=xe.object,an=xe.geometry,ce=xe.material,Ct=xe.group;if(ce.side===Ie&&be.layers.test(q.layers)){let Zn=ce.side;ce.side=Ne,ce.needsUpdate=!0,kh(be,W,q,an,ce,Ct),ce.side=Zn,ce.needsUpdate=!0,Wt=!0}}Wt===!0&&(L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot))}_.setRenderTarget(Et),_.setClearColor(H,Z),Vt!==void 0&&(q.viewport=Vt),_.toneMapping=wt}function Kr(A,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ot=A.length;z<ot;z++){let gt=A[z],Et=gt.object,wt=gt.geometry,Vt=q===null?gt.material:q,Wt=gt.group;Et.layers.test(W.layers)&&kh(Et,B,W,wt,Vt,Wt)}}function kh(A,B,W,q,z,ot){A.onBeforeRender(_,B,W,q,z,ot),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(_,B,W,q,A,ot),z.transparent===!0&&z.side===Ie&&z.forceSinglePass===!1?(z.side=Ne,z.needsUpdate=!0,_.renderBufferDirect(W,B,q,z,A,ot),z.side=Ci,z.needsUpdate=!0,_.renderBufferDirect(W,B,q,z,A,ot),z.side=Ie):_.renderBufferDirect(W,B,q,z,A,ot),A.onAfterRender(_,B,W,q,z,ot)}function Qr(A,B,W){B.isScene!==!0&&(B=jt);let q=Pt.get(A),z=p.state.lights,ot=p.state.shadowsArray,gt=z.state.version,Et=Rt.getParameters(A,z.state,ot,B,W),wt=Rt.getProgramCacheKey(Et),Vt=q.programs;q.environment=A.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(A.isMeshStandardMaterial?G:E).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",Gt),Vt=new Map,q.programs=Vt);let Wt=Vt.get(wt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===gt)return Vh(A,Et),Wt}else Et.uniforms=Rt.getUniforms(A),A.onBeforeCompile(Et,_),Wt=Rt.acquireProgram(Et,wt),Vt.set(wt,Wt),q.uniforms=Et.uniforms;let Tt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=rt.uniform),Vh(A,Et),q.needsLights=xf(A),q.lightsStateVersion=gt,q.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.directionalShadowMap.value=z.state.directionalShadowMap,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotShadowMap.value=z.state.spotShadowMap,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMap.value=z.state.pointShadowMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Wt,q.uniformsList=null,Wt}function Hh(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ls.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Vh(A,B){let W=Pt.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function gf(A,B,W,q,z){B.isScene!==!0&&(B=jt),L.resetTextureUnits();let ot=B.fog,gt=q.isMeshStandardMaterial?B.environment:null,Et=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ys,wt=(q.isMeshStandardMaterial?G:E).get(q.envMap||gt),Vt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Tt=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,xe=!!W.morphAttributes.color,be=kn;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(be=_.toneMapping);let an=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ce=an!==void 0?an.length:0,Ct=Pt.get(q),Zn=p.state.lights;if(V===!0&&(j===!0||A!==S)){let vn=A===S&&q.id===b;rt.setState(q,A,vn)}let le=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Zn.state.version||Ct.outputColorSpace!==Et||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==wt||q.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==Vt||Ct.vertexTangents!==Wt||Ct.morphTargets!==Tt||Ct.morphNormals!==se||Ct.morphColors!==xe||Ct.toneMapping!==be||Ct.morphTargetsCount!==ce)&&(le=!0):(le=!0,Ct.__version=q.version);let An=Ct.currentProgram;le===!0&&(An=Qr(q,B,z));let cs=!1,hn=!1,ar=!1,Se=An.getUniforms(),On=Ct.uniforms;if(At.useProgram(An.program)&&(cs=!0,hn=!0,ar=!0),q.id!==b&&(b=q.id,hn=!0),cs||S!==A){At.buffers.depth.getReversed()?(nt.copy(A.projectionMatrix),_p(nt),Mp(nt),Se.setValue(N,"projectionMatrix",nt)):Se.setValue(N,"projectionMatrix",A.projectionMatrix),Se.setValue(N,"viewMatrix",A.matrixWorldInverse);let xi=Se.map.cameraPosition;xi!==void 0&&xi.setValue(N,St.setFromMatrixPosition(A.matrixWorld)),Bt.logarithmicDepthBuffer&&Se.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,hn=!0,ar=!0)}if(z.isSkinnedMesh){Se.setOptional(N,z,"bindMatrix"),Se.setOptional(N,z,"bindMatrixInverse");let vn=z.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Se.setValue(N,"boneTexture",vn.boneTexture,L))}z.isBatchedMesh&&(Se.setOptional(N,z,"batchingTexture"),Se.setValue(N,"batchingTexture",z._matricesTexture,L),Se.setOptional(N,z,"batchingIdTexture"),Se.setValue(N,"batchingIdTexture",z._indirectTexture,L),Se.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(N,"batchingColorTexture",z._colorsTexture,L));let or=W.morphAttributes;if((or.position!==void 0||or.normal!==void 0||or.color!==void 0)&&zt.update(z,W,An),(hn||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,Se.setValue(N,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(On.envMap.value=wt,On.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(On.envMapIntensity.value=B.environmentIntensity),hn&&(Se.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&vf(On,ar),ot&&q.fog===!0&&pt.refreshFogUniforms(On,ot),pt.refreshMaterialUniforms(On,q,k,st,p.state.transmissionRenderTarget[A.id]),Ls.upload(N,Hh(Ct),On,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ls.upload(N,Hh(Ct),On,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(N,"center",z.center),Se.setValue(N,"modelViewMatrix",z.modelViewMatrix),Se.setValue(N,"normalMatrix",z.normalMatrix),Se.setValue(N,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let vn=q.uniformsGroups;for(let xi=0,yi=vn.length;xi<yi;xi++){let Gh=vn[xi];O.update(Gh,An),O.bind(Gh,An)}}return An}function vf(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function xf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,B,W){Pt.get(A.texture).__webglTexture=B,Pt.get(A.depthTexture).__webglTexture=W;let q=Pt.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){let W=Pt.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,W=0){R=A,T=B,w=W;let q=!0,z=null,ot=!1,gt=!1;if(A){let wt=Pt.get(A);if(wt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(wt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(wt.__hasExternalTextures)L.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Tt=A.depthTexture;if(wt.__boundDepthTexture!==Tt){if(Tt!==null&&Pt.has(Tt)&&(A.width!==Tt.image.width||A.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}let Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(gt=!0);let Wt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?z=Wt[B][W]:z=Wt[B],ot=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?z=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[W]:z=Wt,C.copy(A.viewport),D.copy(A.scissor),F=A.scissorTest}else C.copy(lt).multiplyScalar(k).floor(),D.copy(Ut).multiplyScalar(k).floor(),F=Yt;if(At.bindFramebuffer(N.FRAMEBUFFER,z)&&q&&At.drawBuffers(A,z),At.viewport(C),At.scissor(D),At.setScissorTest(F),ot){let wt=Pt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,W)}else if(gt){let wt=Pt.get(A.texture),Vt=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.__webglTexture,W||0,Vt)}b=-1},this.readRenderTargetPixels=function(A,B,W,q,z,ot,gt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){At.bindFramebuffer(N.FRAMEBUFFER,Et);try{let wt=A.texture,Vt=wt.format,Wt=wt.type;if(!Bt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&W>=0&&W<=A.height-z&&N.readPixels(B,W,q,z,$t.convert(Vt),$t.convert(Wt),ot)}finally{let wt=R!==null?Pt.get(R).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,q,z,ot,gt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){let wt=A.texture,Vt=wt.format,Wt=wt.type;if(!Bt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-q&&W>=0&&W<=A.height-z){At.bindFramebuffer(N.FRAMEBUFFER,Et);let Tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.bufferData(N.PIXEL_PACK_BUFFER,ot.byteLength,N.STREAM_READ),N.readPixels(B,W,q,z,$t.convert(Vt),$t.convert(Wt),0);let se=R!==null?Pt.get(R).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,se);let xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yp(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ot),N.deleteBuffer(Tt),N.deleteSync(xe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,W=0){A.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);let q=Math.pow(2,-W),z=Math.floor(A.image.width*q),ot=Math.floor(A.image.height*q),gt=B!==null?B.x:0,Et=B!==null?B.y:0;L.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,gt,Et,z,ot),At.unbindTexture()},this.copyTextureToTexture=function(A,B,W=null,q=null,z=0){A.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let ot,gt,Et,wt,Vt,Wt,Tt,se,xe,be=A.isCompressedTexture?A.mipmaps[z]:A.image;W!==null?(ot=W.max.x-W.min.x,gt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Vt=W.min.y,Wt=W.isBox3?W.min.z:0):(ot=be.width,gt=be.height,Et=be.depth||1,wt=0,Vt=0,Wt=0),q!==null?(Tt=q.x,se=q.y,xe=q.z):(Tt=0,se=0,xe=0);let an=$t.convert(B.format),ce=$t.convert(B.type),Ct;B.isData3DTexture?(L.setTexture3D(B,0),Ct=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Ct=N.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Ct=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let Zn=N.getParameter(N.UNPACK_ROW_LENGTH),le=N.getParameter(N.UNPACK_IMAGE_HEIGHT),An=N.getParameter(N.UNPACK_SKIP_PIXELS),cs=N.getParameter(N.UNPACK_SKIP_ROWS),hn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wt);let ar=A.isDataArrayTexture||A.isData3DTexture,Se=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let On=Pt.get(A),or=Pt.get(B),vn=Pt.get(On.__renderTarget),xi=Pt.get(or.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,vn.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let yi=0;yi<Et;yi++)ar&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,z,Wt+yi),A.isDepthTexture?(Se&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,z,xe+yi),N.blitFramebuffer(wt,Vt,ot,gt,Tt,se,ot,gt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Se?N.copyTexSubImage3D(Ct,z,Tt,se,xe+yi,wt,Vt,ot,gt):N.copyTexSubImage2D(Ct,z,Tt,se,xe+yi,wt,Vt,ot,gt);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Se?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ct,z,Tt,se,xe,ot,gt,Et,an,ce,be.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,z,Tt,se,xe,ot,gt,Et,an,be.data):N.texSubImage3D(Ct,z,Tt,se,xe,ot,gt,Et,an,ce,be):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,Tt,se,ot,gt,an,ce,be.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,Tt,se,be.width,be.height,an,be.data):N.texSubImage2D(N.TEXTURE_2D,z,Tt,se,ot,gt,an,ce,be);N.pixelStorei(N.UNPACK_ROW_LENGTH,Zn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le),N.pixelStorei(N.UNPACK_SKIP_PIXELS,An),N.pixelStorei(N.UNPACK_SKIP_ROWS,cs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,hn),z===0&&B.generateMipmaps&&N.generateMipmap(Ct),At.unbindTexture()},this.copyTextureToTexture3D=function(A,B,W=null,q=null,z=0){return A.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,A=arguments[2],B=arguments[3],z=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,W,q,z)},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),At.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,At.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ki=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},_l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new P,$a=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qi=class extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ss,dr=new P,Es=new P,ws=new P,Ts=new ht,fr=new ht,Td=new Qt,_a=new P,pr=new P,Ma=new P,Gu=new ht,dc=new ht,Wu=new ht,ks=class extends qe{constructor(t=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _l(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new $a(n,3,0,!1)),Ss.setAttribute("uv",new $a(n,2,3,!1))}this.geometry=Ss,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ba(_a.set(-.5,-.5,0),ws,a,Es,s,r),ba(pr.set(.5,-.5,0),ws,a,Es,s,r),ba(Ma.set(.5,.5,0),ws,a,Es,s,r),Gu.set(0,0),dc.set(1,0),Wu.set(1,1);let o=t.ray.intersectTriangle(_a,pr,Ma,!1,dr);if(o===null&&(ba(pr.set(-.5,.5,0),ws,a,Es,s,r),dc.set(0,1),o=t.ray.intersectTriangle(_a,Ma,pr,!1,dr),o===null))return;let c=t.ray.origin.distanceTo(dr);c<t.near||c>t.far||e.push({distance:c,point:dr.clone(),uv:Ai.getInterpolation(dr,_a,pr,Ma,Gu,dc,Wu,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ba(i,t,e,n,s,r){Ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fr.x=r*Ts.x-s*Ts.y,fr.y=s*Ts.x+r*Ts.y):fr.copy(Ts),i.copy(t),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4(Td)}var Ir=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,c,l=pn,h=pn,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new Qt,qu=new Qt,Sa=[],Xu=new hi,mx=new Qt,mr=new kt,gr=new Dn,Hs=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),Xu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),gr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),qu.multiplyMatrices(n,As),mr.matrixWorld=qu,mr.raycast(t,Sa);for(let a=0,o=Sa.length;a<o;a++){let c=Sa[a];c.instanceId=r,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(s*this.count),s,this.count,Jl,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ui=class extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ja=new P,Ka=new P,Yu=new Qt,vr=new Cr,Ea=new Dn,fc=new P,$u=new P,Lr=class extends qe{constructor(t=new de,e=new ui){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ja.fromBufferAttribute(e,s-1),Ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Ka);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Yu.copy(s).invert(),vr.copy(t.ray).applyMatrix4(Yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=l){let p=h.getX(v),y=h.getX(v+1),M=wa(this,t,vr,c,p,y);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(u),p=wa(this,t,vr,c,v,m);p&&e.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=l){let p=wa(this,t,vr,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=wa(this,t,vr,c,g-1,u);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wa(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Ka.fromBufferAttribute(a,r),e.distanceSqToSegment(Ja,Ka,fc,$u)>n)return;fc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fc);if(!(c<t.near||c>t.far))return{distance:c,point:$u.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Zu=new P,Ju=new P,Vs=class extends Lr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zu.fromBufferAttribute(e,s),Ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zu.distanceTo(Ju);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ml=class extends Hn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new Qt,bl=new Cr,Ta=new Dn,Aa=new P,Gs=class extends qe{constructor(t=new de,e=new Ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;Ku.copy(s).invert(),bl.copy(t.ray).applyMatrix4(Ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,v=u;g<v;g++){let m=l.getX(g);Aa.fromBufferAttribute(d,m),Qu(Aa,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,v=u;g<v;g++)Aa.fromBufferAttribute(d,g),Qu(Aa,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qu(i,t,e,n,s,r,a){let o=bl.distanceSqToPoint(i);if(o<e){let c=new P;bl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var mn=class extends on{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new Qt;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ge(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ge(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends Dr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ra=new P,pc=new nh,mc=new nh,gc=new nh,El=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),l=Ra);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),pc.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,v,m),mc.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,v,m),gc.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),mc.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),gc.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(pc.calc(c),mc.calc(c),gc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ju(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function gx(i,t){let e=1-i;return e*e*t}function vx(i,t){return 2*(1-i)*i*t}function xx(i,t){return i*i*t}function Er(i,t,e,n){return gx(i,t)+vx(i,e)+xx(i,n)}function yx(i,t){let e=1-i;return e*e*e*t}function _x(i,t){let e=1-i;return 3*e*e*i*t}function Mx(i,t){return 3*(1-i)*i*i*t}function bx(i,t){return i*i*i*t}function wr(i,t,e,n,s){return yx(i,t)+_x(i,e)+Mx(i,n)+bx(i,s)}var Qa=class extends _n{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends _n{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y),wr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends _n{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends _n{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends _n{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends _n{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y),Er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ju(o,c.x,l.x,h.x,d.x),ju(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},td=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:El,CubicBezierCurve:Qa,CubicBezierCurve3:wl,EllipseCurve:Dr,LineCurve:ja,LineCurve3:Tl,QuadraticBezierCurve:to,QuadraticBezierCurve3:Al,SplineCurve:eo}),Rl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new td[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new td[s.type]().fromJSON(s))}return this}},Cl=class extends Rl{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ja(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qa(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Dr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ji=class i extends de{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ge(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new P,f=new ht,u=new P,g=new P,v=new P,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(g)}for(let y=0;y<=e;y++){let M=n+y*h*s,_=Math.sin(M),I=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*_,d.y=t[T].y,d.z=t[T].x*I,a.push(d.x,d.y,d.z),f.x=y/e,f.y=T/(t.length-1),o.push(f.x,f.y);let w=c[3*T+0]*_,R=c[3*T+1],b=c[3*T+0]*I;l.push(w,R,b)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,I=_,T=_+t.length,w=_+t.length+1,R=_+1;r.push(I,T,R),r.push(w,R,T)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ur=class i extends ji{constructor(t=1,e=1,n=4,s=8){let r=new Cl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},no=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jt=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,v=[],m=n/2,p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(u,2));function y(){let _=new P,I=new P,T=0,w=(e-t)/n;for(let R=0;R<=r;R++){let b=[],S=R/r,C=S*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,H=F*c+o,Z=Math.sin(H),X=Math.cos(H);I.x=C*Z,I.y=-S*n+m,I.z=C*X,d.push(I.x,I.y,I.z),_.set(Z,w,X).normalize(),f.push(_.x,_.y,_.z),u.push(F,1-S),b.push(g++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let S=v[b][R],C=v[b+1][R],D=v[b+1][R+1],F=v[b][R+1];(t>0||b!==0)&&(h.push(S,C,F),T+=3),(e>0||b!==r-1)&&(h.push(C,D,F),T+=3)}l.addGroup(p,T,0),p+=T}function M(_){let I=g,T=new ht,w=new P,R=0,b=_===!0?t:e,S=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*S,0),f.push(0,S,0),u.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let H=D/s*c+o,Z=Math.cos(H),X=Math.sin(H);w.x=b*X,w.y=m*S,w.z=b*Z,d.push(w.x,w.y,w.z),f.push(0,S,0),T.x=Z*.5+.5,T.y=X*.5*S+.5,u.push(T.x,T.y),g++}for(let D=0;D<s;D++){let F=I+D,H=C+D;_===!0?h.push(H,H+1,F):h.push(H+1,H,F),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends Jt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pl=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new P,_=new P,I=new P;for(let T=0;T<e.length;T+=3)u(e[T+0],M),u(e[T+1],_),u(e[T+2],I),c(M,_,I,y)}function c(y,M,_,I){let T=I+1,w=[];for(let R=0;R<=T;R++){w[R]=[];let b=y.clone().lerp(_,R/T),S=M.clone().lerp(_,R/T),C=T-R;for(let D=0;D<=C;D++)D===0&&R===T?w[R][D]=b:w[R][D]=b.clone().lerp(S,D/C)}for(let R=0;R<T;R++)for(let b=0;b<2*(T-R)-1;b++){let S=Math.floor(b/2);b%2===0?(f(w[R][S+1]),f(w[R+1][S]),f(w[R][S])):(f(w[R][S+1]),f(w[R+1][S+1]),f(w[R+1][S]))}}function l(y){let M=new P;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new P;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;a.push(_,1-I)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],I=a[y+4],T=Math.max(M,_,I),w=Math.min(M,_,I);T>.9&&w<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let y=new P,M=new P,_=new P,I=new P,T=new ht,w=new ht,R=new ht;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(a[S+0],a[S+1]),w.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),I.copy(y).add(M).add(_).divideScalar(3);let C=m(I);v(T,S+0,y,C),v(w,S+2,M,C),v(R,S+4,_,C)}}function v(y,M,_,I){I<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var io=class i extends Pl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var so=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,f=(e-t)/s,u=new P,g=new ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,_=y+n+1,I=y+n+2,T=y+1;o.push(M,_,T),o.push(_,I,T)}}this.setIndex(o),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ce=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new P,f=new P,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let T=I/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(T+_,1-M),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let M=h[p][y+1],_=h[p][y],I=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&u.push(M,_,T),(p!==n-1||c<Math.PI)&&u.push(_,I,T)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new P,d=new P,f=new P;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,y=(s+1)*u+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xt=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ca(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=t,o=2*e-n;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,c=2*n-e;break;case Zh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-u)*m+(1.5+u)*v+.5*g,_=u*m-u*v;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+y*a[l+I]+M*a[c+I]+_*a[d+I];return r}},Ll=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Dl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Sx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=nl;var ts=class extends Un{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Na;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Un{};Ul.prototype.ValueTypeName="color";var Nl=class extends Un{};Nl.prototype.ValueTypeName="number";var Fl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)we.slerpFlat(r,0,a,l-o,a,l,c);return r}},ro=class extends Un{InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Un{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Na;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Un{};Ol.prototype.ValueTypeName="vector";var Bl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Ex=new Bl,zl=class{constructor(t){this.manager=t!==void 0?t:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ao=class extends Nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vc=new Qt,ed=new P,nd=new P,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var id=new Qt,xr=new P,xc=new P,kl=class extends oo{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(xr),xc.copy(n.position),xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xc),n.updateMatrixWorld(),s.makeTranslation(-xr.x,-xr.y,-xr.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id)}},co=class extends Nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Hl=class extends oo{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ih="\\[\\]\\.:\\/",wx=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Tx="[^"+ih.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",sh),Rx=/(WCOD+)?/.source.replace("WCOD",Tx),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Ix=new RegExp("^"+Ax+Rx+Cx+Px+"$"),Lx=["material","materials","bones","map"],Vl=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wx,"")}static parseTrackName(t){let e=Ix.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Vl;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var x={v:(i=0,t=0,e=0)=>({x:i,y:t,z:e}),copy:i=>({x:i.x,y:i.y,z:i.z}),set:(i,t)=>(i.x=t.x,i.y=t.y,i.z=t.z,i),add:(i,t)=>({x:i.x+t.x,y:i.y+t.y,z:i.z+t.z}),sub:(i,t)=>({x:i.x-t.x,y:i.y-t.y,z:i.z-t.z}),scale:(i,t)=>({x:i.x*t,y:i.y*t,z:i.z*t}),addScaled:(i,t,e)=>({x:i.x+t.x*e,y:i.y+t.y*e,z:i.z+t.z*e}),dot:(i,t)=>i.x*t.x+i.y*t.y+i.z*t.z,cross:(i,t)=>({x:i.y*t.z-i.z*t.y,y:i.z*t.x-i.x*t.z,z:i.x*t.y-i.y*t.x}),len:i=>Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z),len2:i=>i.x*i.x+i.y*i.y+i.z*i.z,norm:i=>{let t=Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z)||1;return{x:i.x/t,y:i.y/t,z:i.z/t}},dist:(i,t)=>Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),lerp:(i,t,e)=>({x:i.x+(t.x-i.x)*e,y:i.y+(t.y-i.y)*e,z:i.z+(t.z-i.z)*e}),rotY:(i,t)=>{let e=Math.cos(t),n=Math.sin(t);return{x:i.x*e+i.z*n,y:i.y,z:-i.x*n+i.z*e}}},rh=i=>Math.atan2(-i.z,i.x);var Rd=i=>(i%=2*Math.PI,i<0?i+2*Math.PI:i);function po(i){let t,e;if(i>1e-6){let n=Math.sqrt(i);t=(1-Math.cos(n))/i,e=(n-Math.sin(n))/(n*i)}else if(i<-1e-6){let n=Math.sqrt(-i);t=(1-Math.cosh(n))/i,e=(Math.sinh(n)-n)/Math.sqrt(-i*i*i)}else t=.5-i/24+i*i/720,e=1/6-i/120+i*i/5040;return[t,e]}function gn(i,t,e,n){if(e===0)return{r:x.copy(i),v:x.copy(t)};let s=x.len(i),r=x.cross(i,t),a=x.len(r),o=x.len2(t);if(a<1e-6*s*Math.sqrt(o+1e-9))return Ad(i,t,e,n);let c=x.sub(x.scale(x.cross(t,r),1/n),x.scale(i,1/s)),l=x.len(c);if(Math.abs(l-1)<1e-5)return Ad(i,t,e,n);let h=a*a/n,d=x.scale(r,1/a),f,u;l>1e-10?f=x.scale(c,1/l):f=x.scale(i,1/s),u=x.cross(d,f);let g=Math.atan2(x.dot(u,i),x.dot(f,i)),v;if(l<1){let _=h/(1-l*l),I=Math.sqrt(n/(_*_*_)),T=2*Math.atan2(Math.sqrt(1-l)*Math.sin(g/2),Math.sqrt(1+l)*Math.cos(g/2)),R=(T-l*Math.sin(T)+I*e)%(2*Math.PI);R>Math.PI?R-=2*Math.PI:R<-Math.PI&&(R+=2*Math.PI);let b=l<.8?R:R>=0?Math.PI:-Math.PI;for(let S=0;S<60;S++){let D=(b-l*Math.sin(b)-R)/(1-l*Math.cos(b));if(b-=D,Math.abs(D)<1e-13)break}v=2*Math.atan2(Math.sqrt(1+l)*Math.sin(b/2),Math.sqrt(1-l)*Math.cos(b/2))}else{let _=h/(1-l*l),I=Math.sqrt(n/(-_*_*_)),T=2*Math.atanh(Math.max(-.999999999999,Math.min(.999999999999,Math.sqrt((l-1)/(l+1))*Math.tan(g/2)))),R=l*Math.sinh(T)-T+I*e,b=Math.abs(R)<6*l?Math.asinh(R/l):Math.sign(R)*Math.log(2*Math.abs(R)/l+1.8);for(let S=0;S<80;S++){let D=(l*Math.sinh(b)-b-R)/(l*Math.cosh(b)-1);if(D>1?D=1:D<-1&&(D=-1),b-=D,Math.abs(D)<1e-13*Math.max(1,Math.abs(b)))break}v=2*Math.atan(Math.sqrt((l+1)/(l-1))*Math.tanh(b/2))}let m=Math.cos(v),p=Math.sin(v),y=h/(1+l*m),M=Math.sqrt(n/h);return{r:x.add(x.scale(f,y*m),x.scale(u,y*p)),v:x.add(x.scale(f,-M*p),x.scale(u,M*(l+m)))}}function Ad(i,t,e,n){if(e===0)return{r:x.copy(i),v:x.copy(t)};let s=x.len(i),r=x.len2(t),a=Math.sqrt(n),o=x.dot(i,t),c=2/s-r/n;if(c>1e-12){let y=1/c,M=2*Math.PI*Math.sqrt(y*y*y/n);Math.abs(e)>M&&(e=e%M)}let l;if(c>1e-12)l=a*e*c;else if(c<-1e-12){let y=1/c,M=Math.sign(e),_=-2*n*c*e/(o+M*Math.sqrt(-n*y)*(1-s*c));l=M*Math.sqrt(-y)*Math.log(Math.max(_,1e-12)),isFinite(l)||(l=M*Math.sqrt(-y))}else{let y=x.cross(i,t),M=x.len2(y)/n,_=.5*Math.atan(1/(3*Math.sqrt(n/(M*M*M))*e)),I=Math.atan(Math.cbrt(Math.tan(_)));l=Math.sqrt(M)*2/Math.tan(2*I)}let h=s,d=0,f=.5,u=1/6;for(let y=0;y<60;y++){d=l*l*c,[f,u]=po(d),h=l*l*f+o/a*l*(1-d*u)+s*(1-d*f);let _=(a*e-l*l*l*u-o/a*l*l*f-s*l*(1-d*u))/h;if(Math.abs(_)>Math.abs(l)+1e3&&y>0&&(_=Math.sign(_)*(Math.abs(l)+1e3)),l+=_,Math.abs(_)<1e-9*Math.max(1,Math.abs(l)))break}d=l*l*c,[f,u]=po(d),h=l*l*f+o/a*l*(1-d*u)+s*(1-d*f);let g=1-l*l/s*f,v=e-l*l*l/a*u,m=1-l*l/h*f,p=a/(h*s)*l*(d*u-1);return{r:{x:g*i.x+v*t.x,y:g*i.y+v*t.y,z:g*i.z+v*t.z},v:{x:p*i.x+m*t.x,y:p*i.y+m*t.y,z:p*i.z+m*t.z}}}function Li(i,t,e,n,s={x:0,y:1,z:0}){let r=x.len(i),a=x.len(t),o=Math.max(-1,Math.min(1,x.dot(i,t)/(r*a))),c=x.cross(i,t),h=(x.dot(c,s)>=0?1:-1)*Math.sqrt(r*a*(1+o));if(Math.abs(h)<1e-9||e<=0)return null;let d=Math.sqrt(n),f=0,u=-4*Math.PI,g=4*Math.PI*Math.PI,v=.5,m=1/6,p=0;for(let w=0;w<300;w++){if(p=r+a+h*(f*m-1)/Math.sqrt(v),h>0&&p<0){let S=0;for(;p<0&&S<200;)f+=.1,[v,m]=po(f),p=r+a+h*(f*m-1)/Math.sqrt(v),S++;u=f}let R=Math.sqrt(p/v),b=(R*R*R*m+h*Math.sqrt(p))/d;if(Math.abs(b-e)<1e-7*e)break;b<=e?u=f:g=f,f=.5*(u+g),[v,m]=po(f)}if(!(p>0))return null;let y=1-p/r,M=h*Math.sqrt(p/n),_=1-p/a;if(!isFinite(M)||Math.abs(M)<1e-12)return null;let I=x.scale(x.sub(t,x.scale(i,y)),1/M),T=x.scale(x.sub(x.scale(t,_),i),1/M);return!isFinite(I.x)||!isFinite(T.x)?null:{v1:I,v2:T}}function fi(i,t,e){let n=x.len(i),s=x.len2(t),r=x.cross(i,t),a=x.len(r),o=x.sub(x.scale(x.cross(t,r),1/e),x.scale(i,1/n)),c=x.len(o),l=s/2-e/n,h=Math.abs(l)>1e-12?-e/(2*l):1/0,d=a*a/e,f=d/(1+c),u=c<1?2*h-f:1/0,g;c>1e-9?(g=Math.acos(Math.max(-1,Math.min(1,x.dot(o,i)/(c*n)))),x.dot(i,t)<0&&(g=2*Math.PI-g)):g=0;let v=1/0,m=1/0,p=1/0;if(c<1&&h>0){v=2*Math.PI*Math.sqrt(h*h*h/e);let y=2*Math.atan2(Math.sqrt(1-c)*Math.sin(g/2),Math.sqrt(1+c)*Math.cos(g/2)),M=y-c*Math.sin(y);M<0&&(M+=2*Math.PI);let _=2*Math.PI/v;m=(2*Math.PI-M)/_,m>=v&&(m-=v),p=(Math.PI-M)/_,p<0&&(p+=v)}else if(c>1){let y=2*Math.atanh(Math.sqrt((c-1)/(c+1))*Math.tan(g/2)),M=c*Math.sinh(y)-y,_=Math.sqrt(e/Math.pow(-h,3));m=-M/_}return{a:h,e:c,ev:o,h:r,hn:a,rp:f,ra:u,nu:g,period:v,tPe:m,tAp:p,energy:l,p:d}}function ah(i,t,e,n,s=160){let r=fi(i,t,e),a=[];if(r.e<1&&r.ra<n){let o=r.period;for(let c=0;c<=s;c++)a.push(gn(i,t,o*c/s,e).r)}else{let o=x.norm(r.h),c=r.e>1e-9?x.scale(r.ev,1/r.e):x.norm(i),l=x.cross(o,c),h=(r.e>=1,Math.acos(Math.max(-1,Math.min(1,(r.p/n-1)/r.e)))),d=r.nu>Math.PI?r.nu-2*Math.PI:r.nu;for(let f=0;f<=s;f++){let u=d+(h-d)*(f/s),g=r.p/(1+r.e*Math.cos(u));g<0||g>n*1.01||a.push(x.add(x.scale(c,g*Math.cos(u)),x.scale(l,g*Math.sin(u))))}}return a}var Di=136e8,ae=1e3,Dx=[{id:"sun",type:"star",R:65600*ae,g:274,parent:null,color:16773576},{id:"mercury",type:"rocky",R:230*ae,g:3.7,parent:"sun",a:.387*Di,phase:2.1,landable:!0},{id:"venus",type:"rocky",R:571*ae,g:8.87,parent:"sun",a:.723*Di,phase:4.4,landable:!0,atmo:{h:110*ae,rho0:30,H:9*ae,color:[1,.82,.45],density:1.6,opaqueClouds:!0}},{id:"earth",type:"rocky",R:600*ae,g:9.81,parent:"sun",a:1*Di,phase:0,landable:!0,atmo:{h:70*ae,rho0:1.225,H:5.6*ae,color:[.3,.55,1],density:1}},{id:"moon",type:"rocky",R:164*ae,g:1.62,parent:"earth",a:36e3*ae,phase:1.3,landable:!0},{id:"mars",type:"rocky",R:320*ae,g:3.72,parent:"sun",a:1.524*Di,phase:.9,landable:!0,atmo:{h:45*ae,rho0:.03,H:6*ae,color:[.95,.62,.4],density:.35}},{id:"jupiter",type:"gas",R:6590*ae,g:24.8,parent:"sun",a:5.203*Di,phase:3.3,atmo:{h:250*ae,rho0:.2,H:25*ae,color:[.85,.75,.6],density:.6}},{id:"europa",type:"rocky",R:147*ae,g:1.31,parent:"jupiter",a:63300*ae,phase:.4,landable:!0},{id:"saturn",type:"gas",R:5490*ae,g:10.4,parent:"sun",a:9.537*Di,phase:5.2,rings:!0,atmo:{h:250*ae,rho0:.2,H:25*ae,color:[.9,.82,.62],density:.6}},{id:"titan",type:"rocky",R:243*ae,g:1.35,parent:"saturn",a:111400*ae,phase:2.6,landable:!0,atmo:{h:120*ae,rho0:5.3,H:14*ae,color:[1,.65,.25],density:2.2,opaqueClouds:!0}},{id:"uranus",type:"gas",R:2390*ae,g:8.87,parent:"sun",a:19.19*Di,phase:1.7,atmo:{h:150*ae,rho0:.2,H:20*ae,color:[.55,.85,.9],density:.6}},{id:"neptune",type:"gas",R:2320*ae,g:11.15,parent:"sun",a:30.07*Di,phase:4,atmo:{h:150*ae,rho0:.2,H:20*ae,color:[.35,.5,1],density:.6}}],Ke={},pi=[];for(let i of Dx){let t={...i,children:[]};t.mu=t.g*t.R*t.R,Ke[t.id]=t,pi.push(t)}for(let i of pi)i.parent?(i.parentBody=Ke[i.parent],i.parentBody.children.push(i),i.n=Math.sqrt(i.parentBody.mu/(i.a*i.a*i.a)),i.period=2*Math.PI/i.n,i.soi=i.a*Math.pow(i.mu/i.parentBody.mu,.4),i.vOrb=Math.sqrt(i.parentBody.mu/i.a)):i.soi=1e14;function ke(i,t){let e=i.phase+i.n*t;return{x:i.a*Math.cos(e),y:0,z:-i.a*Math.sin(e)}}function Mn(i,t){let e=i.phase+i.n*t,n=i.a*i.n;return{x:-n*Math.sin(e),y:0,z:-n*Math.cos(e)}}function Fe(i,t){let e={x:0,y:0,z:0};for(;i&&i.parentBody;){let n=ke(i,t);e.x+=n.x,e.y+=n.y,e.z+=n.z,i=i.parentBody}return e}function oh(i){let t=[];for(;i;)t.unshift(i),i=i.parentBody;return t}function Zs(i,t){return!i.atmo||t>i.atmo.h?0:i.atmo.rho0*Math.exp(-Math.max(t,0)/i.atmo.H)}function ns(i){return i.type==="gas"?i.R*.25:i.atmo?i.atmo.h+Math.max(1e4,i.R*.02):Math.max(12e3,i.R*.07)}var bn=x.norm({x:-.8,y:0,z:.6});var Sn=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Vn=class{constructor(t=1){let e=new Uint8Array(256);for(let r=0;r<256;r++)e[r]=r;let n=t*2654435761>>>0,s=()=>(n^=n<<13,n>>>=0,n^=n>>>17,n^=n<<5,n>>>=0,n/4294967296);for(let r=255;r>0;r--){let a=Math.floor(s()*(r+1)),o=e[r];e[r]=e[a],e[a]=o}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let r=0;r<512;r++)this.perm[r]=e[r&255],this.permMod12[r]=this.perm[r]%12;this.seed=t}n3(t,e,n){let s=this.perm,r=this.permMod12,a=1/3,o=1/6,c=(t+e+n)*a,l=Math.floor(t+c),h=Math.floor(e+c),d=Math.floor(n+c),f=(l+h+d)*o,u=t-(l-f),g=e-(h-f),v=n-(d-f),m,p,y,M,_,I;u>=g?g>=v?(m=1,p=0,y=0,M=1,_=1,I=0):u>=v?(m=1,p=0,y=0,M=1,_=0,I=1):(m=0,p=0,y=1,M=1,_=0,I=1):g<v?(m=0,p=0,y=1,M=0,_=1,I=1):u<v?(m=0,p=1,y=0,M=0,_=1,I=1):(m=0,p=1,y=0,M=1,_=1,I=0);let T=u-m+o,w=g-p+o,R=v-y+o,b=u-M+2*o,S=g-_+2*o,C=v-I+2*o,D=u-1+.5,F=g-1+.5,H=v-1+.5,Z=l&255,X=h&255,st=d&255,k=0,K,J;return K=.6-u*u-g*g-v*v,K>0&&(J=r[Z+s[X+s[st]]]*3,K*=K,k+=K*K*(Sn[J]*u+Sn[J+1]*g+Sn[J+2]*v)),K=.6-T*T-w*w-R*R,K>0&&(J=r[Z+m+s[X+p+s[st+y]]]*3,K*=K,k+=K*K*(Sn[J]*T+Sn[J+1]*w+Sn[J+2]*R)),K=.6-b*b-S*S-C*C,K>0&&(J=r[Z+M+s[X+_+s[st+I]]]*3,K*=K,k+=K*K*(Sn[J]*b+Sn[J+1]*S+Sn[J+2]*C)),K=.6-D*D-F*F-H*H,K>0&&(J=r[Z+1+s[X+1+s[st+1]]]*3,K*=K,k+=K*K*(Sn[J]*D+Sn[J+1]*F+Sn[J+2]*H)),32*k}fbm(t,e,n,s,r=2,a=.5){let o=0,c=1,l=1,h=0;for(let d=0;d<s;d++)o+=c*this.n3(t*l+d*17.1,e*l-d*9.3,n*l+d*3.7),h+=c,c*=a,l*=r;return o/h}fbmF(t,e,n,s,r=.5){let a=Math.ceil(s),o=0,c=1,l=1,h=0;for(let d=0;d<a;d++){let f=d===a-1?s-d:1;if(f<=0)break;o+=c*f*this.n3(t*l+d*17.1,e*l-d*9.3,n*l+d*3.7),h+=c,c*=r,l*=2}return h?o/h:0}ridged(t,e,n,s,r=.5){let a=0,o=1,c=1,l=0,h=1;for(let d=0;d<s;d++){let f=1-Math.abs(this.n3(t*c+d*5.3,e*c+d*1.9,n*c-d*7.7));f*=f,a+=f*o*h,h=f,l+=o,o*=r,c*=2}return a/l}};function Nn(i,t,e,n){let s=i*374761393+t*668265263+e*2147483647+n*1274126177|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296}var Qe=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ae=(i,t,e)=>i<t?t:i>e?e:i,Kt=(i,t,e)=>i+(t-i)*e;var is={earth:new Vn(11),moon:new Vn(23),mars:new Vn(37),mercury:new Vn(41),venus:new Vn(53),europa:new Vn(67),titan:new Vn(79)},ch=i=>Math.pow(i,2.2);function Gn(i,t,e,n){i.r=ch(t),i.g=ch(e),i.b=ch(n)}function Wn(i,t,e,n=14){let s=i/t;return Ae(Math.log2(s/Math.max(e,.5)),1,n)}function lh(i,t,e,n,s){let r=0;for(let a=0;a<s.length;a++){let o=s[a],c=t/o.f;if(c*.35<e*2)break;let l=i.x*o.f,h=i.y*o.f,d=i.z*o.f,f=Math.floor(l),u=Math.floor(h),g=Math.floor(d);if(Nn(f,u,g,n+a*7)>o.p)continue;let m=f+.3+.4*Nn(f,u,g,n+101+a),p=u+.3+.4*Nn(f,u,g,n+211+a),y=g+.3+.4*Nn(f,u,g,n+307+a),M=.07+.2*Nn(f,u,g,n+401+a),_=l-m,I=h-p,T=d-y,w=Math.sqrt(_*_+I*I+T*T)/M;if(w>=1.7)continue;let b=2*M*c*o.k,S=b*.28,C;if(w<1)C=Math.max(b*(w*w-1),-b*.82)+S*Math.pow(w,6);else{let D=1-(w-1)/.7;C=S*D*D}r+=C}return r}var Cd=[{f:3,p:.45,k:.06},{f:8,p:.5,k:.08},{f:21,p:.5,k:.1},{f:55,p:.55,k:.13},{f:144,p:.55,k:.16},{f:377,p:.6,k:.18},{f:987,p:.6,k:.19},{f:2584,p:.6,k:.2},{f:6765,p:.6,k:.2},{f:17711,p:.55,k:.2},{f:46368,p:.5,k:.2}],Ux=[{f:4,p:.3,k:.05},{f:11,p:.35,k:.07},{f:29,p:.4,k:.09},{f:76,p:.4,k:.11},{f:199,p:.4,k:.13},{f:521,p:.35,k:.14},{f:1364,p:.3,k:.15},{f:3571,p:.3,k:.15},{f:9349,p:.25,k:.15}],Nx=[{f:30,p:.12,k:.05},{f:120,p:.15,k:.08},{f:480,p:.15,k:.1},{f:1920,p:.12,k:.1}];function Js(i,t,e,n,s,r){let a=Wn(e,r,n,6);return a<=1.01?0:i.fbmF(t.x*r,t.y*r,t.z*r,a)*s}function mi(i,t,e,n){let s=i.R;switch(n.water=0,i.id){case"earth":return Fx(i,t,e,n);case"moon":return Pd(i,t,e,n,is.moon,Cd,1);case"mercury":return Pd(i,t,e,n,is.mercury,Cd,2);case"mars":return Ox(i,t,e,n);case"venus":return Bx(i,t,e,n);case"europa":return zx(i,t,e,n);case"titan":return kx(i,t,e,n);default:return n.h=0,Gn(n,.5,.5,.5),n}}function Fx(i,t,e,n){let s=is.earth,r=i.R,a=t.x*bn.x+t.y*bn.y+t.z*bn.z,o=Math.acos(Ae(a,-1,1)),c=s.fbmF(t.x*1.4,t.y*1.4,t.z*1.4,Math.min(7,Wn(r,1.4,e,7)))+.06;c+=.55*Math.exp(-(o*o)/.03);let l,h=Qe(0,.25,c);if(c>0){let I=s.ridged(t.x*5+3,t.y*5,t.z*5,Math.min(8,Wn(r,5,e,8))),T=Qe(.02,.09,o);l=c*1800*(.25+.75*T)+I*I*4200*h*T+60}else l=c*5e3-30;l+=Js(s,t,r,e,160,220);let d=1-Qe(.0035,.009,o);d>0&&(l=Kt(l,18,d)),n.h=l;let f=Math.abs(t.y);if(l<=0){n.water=1;let I=Ae(-l/2500,0,1);return Gn(n,Kt(.09,.02,I),Kt(.33,.07,I),Kt(.42,.2,I)),n}let u=s.fbm(t.x*2.6+9,t.y*2.6,t.z*2.6,4)+(.5-Math.abs(f-0))*.35-(f>.15&&f<.45?.25:0),g=s.n3(t.x*900,t.y*900,t.z*900)*.04+s.n3(t.x*9e3,t.y*9e3,t.z*9e3)*.03,v,m,p;if(u<-.12)v=.76,m=.64,p=.44;else if(u<.05){let I=Qe(-.12,.05,u);v=Kt(.6,.33,I),m=Kt(.58,.47,I),p=Kt(.35,.2,I)}else{let I=Qe(.05,.4,u);v=Kt(.26,.11,I),m=Kt(.42,.27,I),p=Kt(.17,.1,I)}let y=1-Qe(4,14,l);v=Kt(v,.78,y*.7),m=Kt(m,.72,y*.7),p=Kt(p,.55,y*.7);let M=Qe(1800,3e3,l);v=Kt(v,.42,M),m=Kt(m,.39,M),p=Kt(p,.36,M);let _=Math.max(Qe(3300,4200,l+s.n3(t.x*80,t.y*80,t.z*80)*400),Qe(.82,.9,f));if(v=Kt(v,.93,_),m=Kt(m,.95,_),p=Kt(p,.98,_),d>.2){let I=(d-.2)/.8;v=Kt(v,.3,I),m=Kt(m,.42,I),p=Kt(p,.2,I)}return Gn(n,Ae(v+g,0,1),Ae(m+g,0,1),Ae(p+g,0,1)),n}function Pd(i,t,e,n,s,r,a){let o=i.R,c=Qe(-.05,-.25,s.fbm(t.x*1.3,t.y*1.3,t.z*1.3,4)),l=s.fbmF(t.x*2,t.y*2,t.z*2,Math.min(8,Wn(o,2,e,8)))*2200*(1-c*.7)-c*900;l+=lh(t,o,e,a*1e3,r)*(1-c*.5),l+=Js(s,t,o,e,25,1500),n.h=l;let h=s.n3(t.x*400,t.y*400,t.z*400)*.05+s.n3(t.x*5e3,t.y*5e3,t.z*5e3)*.04,d=Kt(.6,.33,c)+h;return a===1?Gn(n,Ae(d,0,1),Ae(d*.99,0,1),Ae(d*.97,0,1)):Gn(n,Ae(d*.92+.02,0,1),Ae(d*.85,0,1),Ae(d*.78,0,1)),n}function Ox(i,t,e,n){let s=is.mars,r=i.R,a=s.fbmF(t.x*1.6,t.y*1.6,t.z*1.6,Math.min(9,Wn(r,1.6,e,9)))*3500,o=s.ridged(t.x*2.2+4,t.y*2.2,t.z*2.2,4);a-=Math.pow(o,6)*4500*Qe(.4,0,Math.abs(t.y));let c=Math.max(0,1-Math.hypot(t.x-.7,t.y-.3,t.z+.64)/.25);a+=c*c*9e3,a+=lh(t,r,e,3e3,Ux),a+=Js(s,t,r,e,30,1200),n.h=a;let l=Qe(0,.3,s.fbm(t.x*2.4+7,t.y*2.4,t.z*2.4,4)),h=s.n3(t.x*600,t.y*600,t.z*600)*.05+s.n3(t.x*7e3,t.y*7e3,t.z*7e3)*.04,d=Kt(.74,.45,l)+h,f=Kt(.42,.27,l)+h*.7,u=Kt(.24,.17,l)+h*.5,g=Qe(.86,.92,Math.abs(t.y)+s.n3(t.x*20,t.y*20,t.z*20)*.03);return d=Kt(d,.92,g),f=Kt(f,.9,g),u=Kt(u,.88,g),Gn(n,Ae(d,0,1),Ae(f,0,1),Ae(u,0,1)),n}function Bx(i,t,e,n){let s=is.venus,r=i.R,a=s.fbmF(t.x*1.8,t.y*1.8,t.z*1.8,Math.min(9,Wn(r,1.8,e,9)))*2500;a+=s.ridged(t.x*6,t.y*6,t.z*6,Math.min(6,Wn(r,6,e,6)))*1500,a+=Js(s,t,r,e,25,1500),n.h=a;let o=s.n3(t.x*500,t.y*500,t.z*500)*.06,c=Qe(-1500,2500,a);return Gn(n,Ae(Kt(.45,.62,c)+o,0,1),Ae(Kt(.34,.46,c)+o,0,1),Ae(Kt(.2,.26,c)+o,0,1)),n}function zx(i,t,e,n){let s=is.europa,r=i.R,a=s.ridged(t.x*4,t.y*4,t.z*4,Math.min(7,Wn(r,4,e,7))),o=s.fbmF(t.x*3,t.y*3,t.z*3,Math.min(6,Wn(r,3,e,6)))*250+Math.pow(a,8)*220;o+=lh(t,r,e,5e3,Nx),o+=Js(s,t,r,e,6,2500),n.h=o;let c=Math.pow(a,5),l=s.n3(t.x*800,t.y*800,t.z*800)*.04;return Gn(n,Ae(Kt(.86,.6,c)+l,0,1),Ae(Kt(.84,.42,c)+l,0,1),Ae(Kt(.8,.3,c)+l,0,1)),n}function kx(i,t,e,n){let s=is.titan,r=i.R,a=s.fbmF(t.x*1.7,t.y*1.7,t.z*1.7,Math.min(8,Wn(r,1.7,e,8)))*1600+150,o=Qe(.35,.1,Math.abs(t.y)),c=s.n3(t.x*30,t.y*30,t.z*30)*.5;if(a+=o*(Math.sin((t.x*.8+t.z*.6)*r/900+c*6)*.5+.5)*70,a+=Js(s,t,r,e,12,1500),n.h=a,a<0)return n.water=1,Gn(n,.08,.06,.05),n;let l=s.n3(t.x*500,t.y*500,t.z*500)*.04,h=o;return Gn(n,Ae(Kt(.42,.36,h)+l,0,1),Ae(Kt(.3,.24,h)+l,0,1),Ae(Kt(.18,.14,h)+l,0,1)),n}var Ui=9.80665;function Hx(){return{boosters:{attached:!0,dry:8e3,fuel:8e4,maxFuel:8e4,thrust:18e5,ispSL:268,ispVac:290,height:36,lit:!1},core:{attached:!0,dry:15e3,fuel:15e4,maxFuel:15e4,thrust:25e5,thrustVac:275e4,ispSL:290,ispVac:320,height:39.5,lit:!1},upper:{attached:!0,dry:4e3,fuel:4e4,maxFuel:4e4,thrust:4e5,ispSL:250,ispVac:350,height:16.5,lit:!1},fairing:{attached:!0,dry:1500,height:0},lander:{attached:!0,dry:4e3,fuel:16e3,maxFuel:16e3,thrust:15e4,ispSL:280,ispVac:340,height:5.6,lit:!1,legs:!1,chutes:!1,chutesUsed:!1},capsule:{attached:!0,dry:3e3,height:4.2,chutes:!1,chutesUsed:!1},les:{attached:!0,dry:1e3,height:0}}}var Vx=["core","upper","lander"],Gx=["launch","boosters","core","les","fairing","upper","lander","chutes"],Id={h:0,r:0,g:0,b:0,water:0};function je(i,t,e=1){if(i.type!=="rocky")return 0;let n=mi(i,t,e,Id);return n.water?Math.max(0,n.h):n.h}var ss=class{constructor(){this.reset()}reset(){this.parts=Hx(),this.body=Ke.earth;let t=bn;this.padTop=9.5;let e=je(this.body,t);this.r=x.scale(t,this.body.R+e+this.padTop),this.v=x.v(),this.q=new we().setFromUnitVectors(new P(0,1,0),new P(t.x,t.y,t.z)),this.throttle=0,this.landed=!0,this.onPad=!0,this.crashed=!1,this.events=[],this.angVel=new P,this.heat=0,this.dynP=0,this.gforce=1,this.rails=!1,this.unlimitedFuel=!1,this.debris=[],this.lastAccel=0}mass(){let t=0;for(let e in this.parts){let n=this.parts[e];n.attached&&(t+=n.dry+(n.fuel||0))}return t}stackHeight(){let t=this.parts,e=0;return t.core.attached&&(e+=t.core.height),t.upper.attached&&(e+=t.upper.height),t.lander.attached&&(e+=t.lander.height),t.capsule.attached&&(e+=t.capsule.height),t.les.attached&&(e+=9.2),e}activeStageKey(){for(let t of Vx)if(this.parts[t].attached)return t;return null}engineLit(){let t=this.activeStageKey();return t&&this.parts[t].lit}stageFuelFrac(t){let e=this.parts[t];return e&&e.maxFuel?e.fuel/e.maxFuel:0}pressureRatio(){let t=x.len(this.r)-this.body.R;return Math.min(1,Zs(this.body,t)/1.225)}thrustInfo(){let t=this.parts,e=this.pressureRatio(),n=0,s=0,r=(o,c,l)=>{if(!o.attached||!o.lit||o.fuel<=0&&!this.unlimitedFuel)return;let h=o.ispVac+(o.ispSL-o.ispVac)*e,d=l!==void 0?l+(c-l)*(1-e):c*(h/o.ispVac);n+=d,s+=d/(h*Ui)},a=this.activeStageKey();return a==="core"?(r(t.core,t.core.thrustVac,t.core.thrust),t.boosters.attached&&r(t.boosters,t.boosters.thrust*1.08,t.boosters.thrust)):a&&r(t[a],t[a].thrust),{F:n,mdot:s}}deltaV(){let t=this.parts,e=this.mass(),n=0,s=[];t.core.attached&&(t.boosters.attached&&s.push({fuel:t.boosters.fuel,dry:t.boosters.dry,isp:290,extraFuel:0}),s.push({fuel:t.core.fuel,dry:t.core.dry,isp:t.core.ispVac})),t.upper.attached&&s.push({fuel:t.upper.fuel,dry:t.upper.dry+(t.fairing.attached?t.fairing.dry:0)+(t.les.attached?t.les.dry:0),isp:t.upper.ispVac}),t.lander.attached&&s.push({fuel:t.lander.fuel,dry:t.lander.dry,isp:t.lander.ispVac});for(let r of s){let a=e-r.fuel;r.fuel>0&&(n+=r.isp*Ui*Math.log(e/a)),e=a-r.dry}return n}stageDeltaV(){let t=this.activeStageKey();if(!t)return 0;let e=this.parts[t],n=this.mass(),s=e.fuel;return t==="core"&&this.parts.boosters.attached&&(s+=this.parts.boosters.fuel),e.ispVac*Ui*Math.log(n/(n-s))}forward(){let t=new P(0,1,0).applyQuaternion(this.q);return{x:t.x,y:t.y,z:t.z}}up(){return x.norm(this.r)}altitude(){return x.len(this.r)-this.body.R}terrainAlt(){let t=this.up();return this.altitude()-je(this.body,t,1)}chutePart(){let t=this.parts;return t.lander.attached?t.lander:t.capsule.attached?t.capsule:null}chutesOn(){let t=this.chutePart();return!!(t&&t.chutes)}chutesAvailable(){let t=this.chutePart();return!!(t&&!t.chutesUsed)&&!this.parts.core.attached&&!this.parts.upper.attached}actionValid(t){let e=this.parts;switch(t){case"launch":return e.core.attached&&!e.core.lit;case"boosters":return e.boosters.attached&&e.core.lit;case"core":return e.core.attached&&e.core.lit;case"les":return e.les.attached&&!e.core.attached;case"fairing":return e.fairing.attached&&!e.core.attached;case"upper":return e.upper.attached&&!e.core.attached;case"lander":return e.lander.attached&&!e.upper.attached&&!e.core.attached;case"chutes":return!e.core.attached&&!e.upper.attached&&!!this.chutePart()&&!this.chutePart().chutesUsed}return!1}nextAction(){for(let t of Gx)if(this.actionValid(t))return t;return null}stage(){let t=this.nextAction();return t&&this.doAction(t),t}doAction(t){let e=this.parts,n=this.forward(),s=(r,a)=>{this.events.push({type:"stage",name:r,...a})};switch(t){case"launch":e.core.lit=!0,e.boosters.lit=!0,this.throttle===0&&(this.throttle=1),s("launch");break;case"boosters":if(!e.boosters.attached)break;e.boosters.attached=!1,s("boosters",{debris:this.makeDebris("boosters")});break;case"core":if(!e.core.attached)break;e.boosters.attached&&(e.boosters.attached=!1,s("boosters",{debris:this.makeDebris("boosters")})),e.core.attached=!1,e.core.lit=!1,this.r=x.addScaled(this.r,n,e.core.height),s("core",{debris:this.makeDebris("core",-e.core.height)}),e.upper.lit=!0;break;case"les":if(!e.les.attached)break;e.les.attached=!1,s("les",{debris:this.makeDebris("les")});break;case"fairing":if(!e.fairing.attached)break;e.fairing.attached=!1,s("fairing",{debris:this.makeDebris("fairing")});break;case"upper":if(!e.upper.attached)break;e.les.attached&&(e.les.attached=!1,s("les",{debris:this.makeDebris("les")})),e.fairing.attached&&(e.fairing.attached=!1,s("fairing",{debris:this.makeDebris("fairing")})),e.upper.attached=!1,e.upper.lit=!1,this.r=x.addScaled(this.r,n,e.upper.height),s("upper",{debris:this.makeDebris("upper",-e.upper.height)}),e.lander.lit=!0;break;case"lander":if(!e.lander.attached)break;e.lander.attached=!1,e.lander.lit=!1,this.chuteOpen=0,this.r=x.addScaled(this.r,n,e.lander.height),s("lander",{debris:this.makeDebris("lander",-e.lander.height)}),this.throttle=0;break;case"chutes":{let r=this.chutePart();if(!r||r.chutesUsed)break;r.chutes=!0,r.chutesUsed=!0,this.chuteOpen=0,s("chutes")}break}return t}makeDebris(t,e=0){let n=this.forward(),s=x.norm(x.cross(n,{x:.3,y:.9,z:.2}));return{kind:t,body:this.body,r:x.addScaled(this.r,n,e),v:x.addScaled(x.copy(this.v),n,t==="les"?25:t==="fairing"?2:-1.5),q:this.q.clone(),side:s,age:0}}dragArea(){let t=this.parts,e,n;t.core.attached?(e=t.boosters.attached?30:16.6,n=.35):t.upper.attached?(e=16.6,n=.32):t.lander.attached?(e=12.6,n=.55):(e=12.6,n=1.2);let s=e*n;return this.chutesOn()&&(s+=this.chuteOpen*(t.lander.attached?2400:1357)*1.3),s}physStep(t){let e=this.body,n=this.parts;if(this.crashed)return;this.chutesOn()&&(this.chuteOpen=Math.min(1,(this.chuteOpen||0)+t/4));let s=x.len(this.r),r=s-e.R,a=this.mass(),{F:o,mdot:c}=this.thrustInfo(),l=this.throttle;o*=l,c*=l;let h=this.forward(),d=x.scale(h,o/a),f=e.mu/(s*s),u=x.scale(this.r,1/s),g=x.scale(u,-f),v=Zs(e,r),m=x.v(),p=x.len(this.v);if(this.dynP=.5*v*p*p,v>0&&p>.01){let w=this.dynP*this.dragArea();m=x.scale(this.v,-w/(a*p))}if(this.heat=.5*v*p*p*p,this.lastAccel=x.len(x.add(d,m)),this.landed){let w=x.dot(d,u);if(this.onPad&&!n.core.lit)return this.consume(0,t);if(w<=f*1.001){this.consume(c,t),this.v=x.v();return}this.landed=!1,this.onPad=!1,this.events.push({type:"liftoff"})}let y=x.add(x.add(d,g),m),M=x.add(this.r,x.add(x.scale(this.v,t),x.scale(y,.5*t*t))),_=x.len(M),I=x.scale(M,-e.mu/(_*_*_)),T=x.add(x.add(d,I),m);this.v=x.add(this.v,x.scale(x.add(y,T),.5*t)),this.r=M,this.gforce=x.len(x.add(d,m))/Ui,this.consume(c,t),this.checkGround()}consume(t,e){if(t<=0||this.unlimitedFuel)return;let n=this.parts,s=this.activeStageKey();if(!s)return;let r=t*e;if(s==="core"&&n.boosters.attached&&n.boosters.lit&&n.boosters.fuel>0){let a=n.boosters.thrust/(n.boosters.thrust+n.core.thrust),o=r*a;n.boosters.fuel=Math.max(0,n.boosters.fuel-o),r-=o}n[s].fuel=Math.max(0,n[s].fuel-r)}checkGround(){let t=this.body;if(t.type!=="rocky"&&t.type!=="gas"&&t.type!=="star")return;let e=x.len(this.r),n=x.scale(this.r,1/e),s=t.type==="rocky"?je(t,n,1):0;if(e-t.R-s>.05)return;if(t.type!=="rocky"){this.crash("gas");return}let a=x.dot(this.v,n);if(a>=0){this.r=x.scale(n,t.R+s+.06);return}let o=x.len(x.sub(this.v,x.scale(n,a))),c=this.forward(),l=Math.acos(Math.max(-1,Math.min(1,x.dot(c,n))))*180/Math.PI,h=this.parts,d=!h.lander.attached&&!h.upper.attached&&!h.core.attached,f=d?14:9;-a<=f&&o<=5&&(l<25||d)?(this.r=x.scale(n,t.R+s+.04),this.v=x.v(),this.landed=!0,this.throttle=0,this.chutesOn()&&(this.chutePart().chutes=!1,this.chuteOpen=0,this.events.push({type:"chutecut"})),this.events.push({type:"landed",body:t.id,splash:mi(t,n,1,Id).water===1})):this.crash("impact",-a,o)}crash(t,e=0,n=0){this.crashed||(this.crashed=!0,this.throttle=0,this.events.push({type:"crash",reason:t,vv:e,vh:n}))}canRails(){if(this.landed||this.crashed||this.throttle>0&&this.engineLit())return!1;let t=this.body,e=this.altitude();return!(t.atmo&&e<t.atmo.h||t.type==="rocky"&&!t.atmo&&e<Math.max(3e3,t.R*.012)+5e3)}railsAdvance(t,e){this.gforce=0,this.dynP=0,this.heat=0;let n=e,s=t,r=0,a=null;for(;n>1e-6&&r++<4e3;){let o=this.body,c=x.len(this.r),l=x.len(this.v),h=o.parentBody?o.soi-c:1e15;for(let g of o.children){let v=ke(g,s),m=x.dist(this.r,v)-g.soi,p=l+g.vOrb;h=Math.min(h,m*l/p)}let d=o.atmo?o.atmo.h:o.type==="rocky"?Math.max(3e3,o.R*.012)+5e3:0;if(a===null&&(a=fi(this.r,this.v,o.mu).rp),a<o.R+d+50){let g=c-o.R-d;h=Math.min(h,g>0?g:0)}let f=Math.max(h,0)/(l+1)*.5;f=Math.max(f,.02),f=Math.min(f,n);let u=gn(this.r,this.v,f,o.mu);if(this.r=u.r,this.v=u.v,s+=f,n-=f,this.checkSOI(s)||!this.canRails())break}return s-t}checkSOI(t){let e=this.body,n=x.len(this.r);if(e.parentBody&&n>e.soi)return this.r=x.add(this.r,ke(e,t)),this.v=x.add(this.v,Mn(e,t)),this.body=e.parentBody,this.events.push({type:"soi",from:e.id,to:this.body.id,dir:"out"}),!0;for(let s of e.children){let r=ke(s,t);if(x.dist(this.r,r)<s.soi)return this.r=x.sub(this.r,r),this.v=x.sub(this.v,Mn(s,t)),this.body=s,this.events.push({type:"soi",from:e.id,to:s.id,dir:"in"}),!0}return!1}orbit(){return fi(this.r,this.v,this.body.mu)}rotateToward(t,e,n=.6,s=null){let r=new P(0,1,0).applyQuaternion(this.q),a=new P(t.x,t.y,t.z).normalize(),o=r.angleTo(a);if(o>1e-5){let c=Math.min(1,n*e/o),l=new we().setFromUnitVectors(r,a),h=new we().slerp(l,c);this.q.premultiply(h).normalize()}return o}rotateBy(t,e,n,s){let r=new we().setFromEuler(new cn(t*s,n*s,e*s,"XYZ"));this.q.multiply(r).normalize()}serialize(){return{body:this.body.id,r:this.r,v:this.v,q:this.q.toArray(),parts:this.parts,landed:this.landed,onPad:this.onPad,throttle:0}}load(t){this.reset(),this.body=Ke[t.body],this.r=t.r,this.v=t.v,this.q.fromArray(t.q),this.parts=t.parts,this.landed=t.landed,this.onPad=t.onPad,this.chutesOn()&&(this.chuteOpen=1)}};var Ud={x:0,y:1,z:0},Ks=i=>x.norm(x.cross(Ud,i)),Ld=()=>typeof performance<"u"?performance.now():Date.now();function uh(i,t,e,n){let s=fi(i,t,e.mu),r=isFinite(s.period)?s.period*1.02:Math.max(1e5,4*e.soi/Math.max(x.len(t),1)),a=400,o=0;for(let c=1;c<=a;c++){let l=r*c/a,h=gn(i,t,l,e.mu),d=e.parentBody&&x.len(h.r)>e.soi;if(!d){for(let f of e.children)if(x.dist(h.r,ke(f,n+l))<f.soi){d=!0;break}}if(d){let f=o,u=l;for(let g=0;g<30;g++){let v=(f+u)/2,m=gn(i,t,v,e.mu),p=e.parentBody&&x.len(m.r)>e.soi;if(!p){for(let y of e.children)if(x.dist(m.r,ke(y,n+v))<y.soi){p=!0;break}}p?u=v:f=v}return f}o=l}return 1e12}var qn=[1,2,4,10,30,100,300,1e3,3e3,1e4,3e4,1e5,3e5,1e6,3e6,1e7];function Ni(i,t=1.6){let e=1;for(let n of qn)n*t<=i&&(e=n);return e}function mo(i,t){if(i===t)return[];let e=oh(i),n=oh(t),s=0;for(;s<e.length&&s<n.length&&e[s]===n[s];)s++;let r=e[s-1],a=[],o=i;for(;o!==r&&o.parentBody!==r;)a.push({type:"up",to:o.parentBody}),o=o.parentBody;let c=n.slice(s);o!==r&&(c.length&&c[0]!==o?(a.push({type:"side",to:c[0]}),o=c[0],c.shift()):c.length?c.shift():(a.push({type:"up",to:r}),o=r));for(let l of c)a.push({type:"down",to:l}),o=l;return a}function dh(i,t,e){return e&&i.id==="earth"&&!t?i.R+32e3:t&&t.type==="down"?t.to.a*.8:i.R+ns(i)}function fh(i,t,e){return Math.sqrt(t*t+2*i.mu/e)-Math.sqrt(i.mu/e)}function hh(i,t,e){return Math.sqrt(t*t+2*i.mu/e)-Math.sqrt(i.mu/e)}function Wx(i,t,e,n,s,r=!1){let a=i.parentBody,o=a.mu,c=(i.a+t.a)/2,l=Math.PI*Math.sqrt(c*c*c/o),h=2*Math.PI/Math.abs(i.n-t.n),d=null,f=(v,m)=>{let p=ke(i,v),y=ke(t,v+m),M=Li(p,y,m,o);if(!M)return null;let _=x.sub(M.v1,Mn(i,v)),I=x.sub(M.v2,Mn(t,v+m)),T=hh(i,x.len(_),n),w=r?0:fh(t,x.len(I),s);return{td:v,tof:m,cost:T+w+(v-e)*1e-9,dvD:T,dvA:w,vinfD:_,vinfA:x.len(I)}},u=(v,m,p,y,M,_)=>{for(let I=0;I<=p;I++){let T=v+(m-v)*I/p;for(let w=0;w<=_;w++){let R=y+(M-y)*w/_,b=f(T,R);b&&(!d||b.cost<d.cost)&&(d=b)}}},g=e+600;if(u(g,g+Math.min(h,40*l),140,.55*l,1.5*l,18),!d)return null;for(let v=0;v<3;v++){let m=Math.min(h,40*l)/140/Math.pow(4,v),p=l/18/Math.pow(4,v),y=d;u(Math.max(g,y.td-2*m),y.td+2*m,16,Math.max(.3*l,y.tof-2*p),y.tof+2*p,16)}return d.tArr=d.td+d.tof,d}function qx(i,t,e,n,s,r){let a=i.mu,o=fi(e,n,a),l=(x.len(e)+t.a)/2,h=Math.PI*Math.sqrt(l*l*l/a),d=isFinite(o.period)?o.period:3600,f=null,u=(p,y)=>{let M=gn(e,n,p-s,a),_=ke(t,p+y),I=Li(M.r,_,y,a);if(!I)return null;let T=x.len(x.sub(I.v2,Mn(t,p+y))),w=x.len(x.sub(I.v1,M.v)),R=fh(t,T,r);return{td:p,tof:y,cost:w+R,dvD:w,dvA:R,vinfA:T}},g=(p,y,M,_,I,T)=>{for(let w=0;w<=M;w++){let R=p+(y-p)*w/M;for(let b=0;b<=T;b++){let S=_+(I-_)*b/T,C=u(R,S);C&&(!f||C.cost<f.cost)&&(f=C)}}},v=s+240,m=Math.max(d*1.05,1);if(g(v,v+m,72,.6*h,1.4*h,20),!f)return null;for(let p=0;p<3;p++){let y=m/72/Math.pow(4,p),M=.8*h/20/Math.pow(4,p),_=f;g(Math.max(v,_.td-2*y),_.td+2*y,12,Math.max(.3*h,_.tof-2*M),_.tof+2*M,12)}return f.tArr=f.td+f.tof,f}function Dd(i,t,e,n){let s=x.len(e),r=n*Math.sqrt(1+2*i.mu/(n*s*s)),a=x.norm(x.cross(e,Ud));return x.add(ke(i,t),x.scale(a,r))}function Xx(i,t,e,n){let s=x.len(i),r=x.len(t),a=r*r-2*e/s+2*e/n;if(a<=0)return t;let c=n*Math.sqrt(a)/(s*r);c>1&&(c=1);let l=Math.PI-Math.asin(c),h=x.scale(i,1/s),d=Ks(i);return x.scale(x.add(x.scale(h,Math.cos(l)),x.scale(d,Math.sin(l))),r)}var rs=class{constructor(t){this.game=t,this.mode=null,this.phase="",this.msg="",this.dir=null,this.desiredWarp=1,this.legs=[],this.plan=null}get veh(){return this.game.veh}get t(){return this.game.t}active(){return!!this.mode}stop(t){this.mode=null,this.phase="",this.dir=null,this.desiredWarp=1,this.veh.throttle=0,t&&this.game.notify(t)}startAscent(){let t=this.veh;this.mode="ascent",this.phase="pre",this.targetAlt=ns(t.body),this.after=null}startCirc(){this.mode="circ",this.phase="wait"}startLand(){this.mode="land",this.phase="init"}startTransfer(t,e=!1){let n=this.veh;this.finalTarget=t,this.landHome=e;let s=mo(n.body,t);return s.length?(this.legs=s,this.legIdx=0,this.mode="transfer",this.phase="leg",n.landed&&(this.pendingTransfer=!0,this.mode="ascent",this.phase="pre",this.targetAlt=ns(n.body)),!0):!1}burnTime(t){let e=this.veh,{F:n}=e.thrustInfo(),s=n;if(!s){let h=e.activeStageKey();if(!h)return 1/0;s=e.parts[h].thrust}let r=e.mass(),a=e.activeStageKey(),o=a?e.parts[a].ispVac:300,c=s/(o*Ui),l=r/Math.exp(t/(o*Ui));return(r-l)/c}ensureEngine(){var r;let t=this.veh,e=t.activeStageKey();if(!e)return!1;let n=t.parts,s=t.unlimitedFuel?!1:e==="core"?n.core.fuel<=0:n[e].fuel<=0;if(n.boosters.attached&&n.boosters.lit&&n.boosters.fuel<=0&&!t.unlimitedFuel&&this.stageTo("boosters"),s)if(e==="core")this.stageTo("core");else if(e==="upper")this.stageTo("upper");else return!1;if(!((r=n[t.activeStageKey()])!=null&&r.lit)){let a=t.activeStageKey();a&&(n[a].lit=!0)}return!0}stageTo(t){this.veh.doAction(t)}update(t){if(!this.mode)return;if(this.veh.crashed){this.stop();return}switch(this.desiredWarp=1,this.mode){case"ascent":this.ascent(t);break;case"circ":this.circ(t);break;case"transfer":this.transfer(t);break;case"land":this.land(t);break}}point(t){this.dir=t}aligned(t=.08){if(!this.dir)return!0;let e=this.veh.forward();return Math.acos(Math.max(-1,Math.min(1,x.dot(e,x.norm(this.dir)))))<t}ascent(t){let e=this.veh,n=e.body,s=e.up(),r=e.altitude(),a=Ks(e.r),o=e.orbit(),c=o.ra-n.R,l=n.atmo&&n.atmo.rho0>=.5,h=l?n.atmo.h*.72:n.atmo?Math.max(9e3,n.atmo.h*.3):Math.max(2500,n.R*.03);if(this.msg="ap_ascent",this.phase==="pre"){if(e.onPad){this.game.startCountdown(),this.phase="countdown";return}e.parts[e.activeStageKey()].lit=!0,e.throttle=1,this.phase="climb"}if(this.phase==="countdown"){this.point(s),(!e.onPad||e.parts.core.lit)&&(this.phase="climb");return}if(this.phase==="climb"){this.ensureEngine();let d=x.len(e.v),f=0,u=l?900:n.atmo?400:120;r>u&&d>(l?60:15)&&(f=Math.PI/2*Math.pow(Math.min(1,(r-u)/(h-u)),l?.5:.45)),n.atmo||(f=Math.max(f,Math.min(1.4,(r-u)/300))),f=Math.min(f,1.48);let g=x.add(x.scale(s,Math.cos(f)),x.scale(a,Math.sin(f))),v=x.dot(e.v,s);r>h&&v<0&&(g=x.add(x.scale(s,.25),a)),this.point(g);let{F:m}=e.thrustInfo(),p=e.mass(),y=(n.atmo&&r<25e3?2.4:3.2)*Ui;e.throttle=m>0?Math.max(.3,Math.min(1,y*p/m)):1;let M=n.atmo?n.atmo.h:0;e.parts.les.attached&&!e.parts.core.attached&&r>M*.6&&this.stageTo("les"),e.parts.fairing.attached&&r>M*.8&&!e.parts.core.attached&&this.stageTo("fairing"),c>=this.targetAlt&&r>this.targetAlt*.25&&(e.throttle=0,this.phase="coast");return}if(this.phase==="coast"){this.point(x.norm(e.v)),n.atmo&&r<n.atmo.h&&c<this.targetAlt-300?(this.ensureEngine(),e.throttle=.25):e.throttle=0,e.parts.les.attached&&!e.parts.core.attached&&r>(n.atmo?n.atmo.h*.6:0)&&this.stageTo("les"),e.parts.fairing.attached&&(!n.atmo||r>n.atmo.h*.85)&&(e.parts.core.attached&&this.stageTo("core"),this.stageTo("fairing"));let d=Math.sqrt(n.mu/o.ra)-Math.sqrt(n.mu*(2/o.ra-1/o.a)),f=this.burnTime(Math.max(d,1));l&&r<n.atmo.h?this.desiredWarp=4:this.desiredWarp=Ni(o.tAp-f/2-6),(o.tAp<f/2+2||x.dot(e.v,s)<0)&&(this.phase="circ",this.circState=null);return}if(this.phase==="circ"){this.circBurn(t,"now")&&this.finishAscent();return}}finishAscent(){let t=this.veh;if(t.throttle=0,t.parts.les.attached&&this.stageTo("les"),t.parts.fairing.attached&&this.stageTo("fairing"),this.pendingTransfer){this.pendingTransfer=!1,this.legs=mo(t.body,this.finalTarget),this.legIdx=0,this.mode="transfer",this.phase="leg",this.game.notify("ap_orbit_reached");return}this.stop("ap_orbit_reached")}circBurn(t,e="now"){let n=this.veh,s=n.body,r=x.len(n.r),a=x.scale(Ks(n.r),Math.sqrt(s.mu/r)),o=x.sub(a,n.v),c=x.len(o);if(!this.ensureEngine())return n.throttle=0,!0;this.point(o);let{F:l}=n.thrustInfo(),h=n.mass();if(c<.6)return n.throttle=0,!0;if(!this.aligned(.12))return n.throttle=0,!1;let d=l/h||1;return n.throttle=Math.max(.03,Math.min(1,c/(d*.6))),!1}circ(t){let e=this.veh,n=e.body,s=e.orbit();if(this.msg="ap_circ",this.phase==="wait"){let r=s.e<1&&isFinite(s.ra)&&s.ra<n.soi,a=r?s.tAp:s.tPe,o=r?s.ra:s.rp,c=Math.sqrt(n.mu*(2/o-1/s.a)),l=Math.abs(Math.sqrt(n.mu/o)-c),h=this.burnTime(l),d=gn(e.r,e.v,Math.max(0,a),n.mu);this.point(x.sub(x.scale(Ks(d.r),Math.sqrt(n.mu/x.len(d.r))),d.v)),this.desiredWarp=this.aligned(.2)?Ni(a-h/2-6):1,(a<=h/2+1||s.e<.002)&&(this.phase="burn");return}this.circBurn(t)&&this.stop("ap_done")}transfer(t){let e=this.veh,n=this.legs[this.legIdx];if(!n){this.stop("ap_arrived");return}let s=this.legs[this.legIdx+1],r=this.t;if(this.phase==="leg"){if(e.orbit().e>=1||e.landed){this.stop("ap_need_orbit");return}if(this.legRp=dh(n.to,s,this.landHome),this.plan=null,n.type==="side"){let o=e.body,c=Wx(o,n.to,r,x.len(e.r),this.legRp,this.landHome&&n.to.id==="earth"&&!s);if(!c){this.stop("ap_fail");return}this.plan=c,this.vinfVec=c.vinfD,this.phase="escape-wait"}else if(n.type==="up"){let o=e.body,c=o.parentBody,l=Mn(o,r),h=Math.sqrt(2*c.mu*this.legRp/(o.a*(o.a+this.legRp)));this.vinfVec=x.scale(x.norm(l),h-x.len(l)),this.plan={td:r+120,dvD:hh(o,x.len(this.vinfVec),x.len(e.r))},this.phase="escape-wait"}else{let o=qx(e.body,n.to,e.r,e.v,r,this.legRp);if(!o){this.stop("ap_fail");return}this.plan=o,this.phase="down-wait"}this.game.notify("ap_planned",{to:n.to.id,dv:Math.round(this.plan.dvD+(this.plan.dvA||0))});return}if(this.phase==="escape-wait"||this.phase==="escape-burn")return this.escapeLeg(t,n);if(this.phase==="down-wait"||this.phase==="down-burn")return this.downLeg(t,n);if(this.phase==="coast")return this.coastLeg(t,n,s);if(this.phase==="capture-wait"||this.phase==="capture")return this.captureLeg(t,n,s)}onSOI(t){if(globalThis.DEBUG_AP&&console.log("onSOI",t.dir,t.to,this.mode,this.phase),this.mode!=="transfer"||this.phase!=="coast")return;let e=this.veh,n=this.t,s=this.legs[this.legIdx];if(t.dir==="out"){let r=e.body;if(s.type==="up"&&r===s.to){let a=x.len(e.r),o=Math.sqrt(2*r.mu*this.legRp/(a*(a+this.legRp)));e.v=x.scale(Ks(e.r),o),this.arrived=!0}else if(s.type==="side"&&r===s.to.parentBody){let a=s.to,o=(x.len(e.r)+a.a)/2,c=Math.PI*Math.sqrt(o*o*o/r.mu),l=null;for(let h=0;h<=60;h++){let d=c*(.5+h/60),f=Li(e.r,ke(a,n+d),d,r.mu);if(!f)continue;let u=x.sub(f.v2,Mn(a,n+d)),g=Dd(a,n+d,u,this.legRp),v=Li(e.r,g,d,r.mu);if(!v)continue;let m=x.len(x.sub(v.v1,e.v))+(this.landHome&&a.id==="earth"?0:fh(a,x.len(u),this.legRp));(!l||m<l.c)&&(l={c:m,v:v.v1})}l&&(e.v=l.v)}}else if(t.dir==="in"&&e.body===s.to){let r=fi(e.r,e.v,e.body.mu);e.v=Xx(e.r,e.v,e.body.mu,this.legRp);let a=fi(e.r,e.v,e.body.mu);globalThis.DEBUG_AP&&console.log("FIX",e.body.id,"rp before",(r.rp/1e3).toFixed(0),"after",(a.rp/1e3).toFixed(0),"e",a.e.toFixed(3),"tPe",a.tPe.toFixed(0),"r",(x.len(e.r)/1e3).toFixed(0),"v",x.len(e.v).toFixed(0)),this.arrived=!0}}escapeLeg(t,e){let n=this.veh,s=n.body,r=this.t,a=n.orbit(),o=x.len(n.r),c=x.len(this.vinfVec),l=1+o*c*c/s.mu,h=Math.acos(-1/l),d=rh(this.vinfVec)-h,f=hh(s,c,o),u=this.burnTime(f),g=2*Math.PI/a.period;if(this.msg="ap_depart",this.phase==="escape-wait"){let I=rh(n.r),w=Rd(d-I-u/2*g)/g;r+w<this.plan.td-a.period*.5&&(w+=Math.ceil((this.plan.td-a.period*.5-r-w)/a.period)*a.period),this.point(x.norm(n.v)),this.desiredWarp=Ni(w-6),this.eta=w,(w<1||w>a.period-1&&r>this.plan.td-a.period)&&(this.phase="escape-burn");return}if(!this.ensureEngine()){n.throttle=0,this.stop("ap_no_fuel");return}this.point(x.norm(n.v));let v=x.len(n.v),m=v*v-2*s.mu/x.len(n.r),p=m>0?Math.sqrt(m):-Math.sqrt(-m);if(p>=c){n.throttle=0,this.phase="coast",this.arrived=!1;return}if(!this.aligned(.1)){n.throttle=0;return}let{F:y}=n.thrustInfo(),M=y/n.mass()||1,_=(c-p)*c/Math.max(v,1);n.throttle=Math.max(.05,Math.min(1,_/(M*.8)))}downLeg(t,e){let n=this.veh,s=n.body,r=this.t,a=this.plan;this.msg="ap_depart";let o=a.dvD,c=this.burnTime(o);if(this.phase==="down-wait"){let v=a.td-c/2-r,m=gn(n.r,n.v,Math.max(0,a.td-r),s.mu),p=Li(m.r,ke(e.to,a.tArr),a.tArr-a.td,s.mu);if(p&&this.point(x.sub(p.v1,m.v)),this.desiredWarp=this.aligned(.2)?Ni(v-6):1,this.eta=v,v<=.5){this.phase="down-burn";let y=Li(m.r,ke(e.to,a.tArr),a.tArr-a.td,s.mu);this.aim=y?Dd(e.to,a.tArr,x.sub(y.v2,Mn(e.to,a.tArr)),this.legRp):ke(e.to,a.tArr)}return}if(!this.ensureEngine()){n.throttle=0,this.stop("ap_no_fuel");return}let l=a.tArr-r,h=l>10?Li(n.r,this.aim,l,s.mu):null;if(!h){n.throttle=0,this.phase="coast",this.arrived=!1;return}let d=x.sub(h.v1,n.v),f=x.len(d);if(this.point(d),f<.5){n.throttle=0,this.phase="coast",this.arrived=!1;return}if(!this.aligned(.12)){n.throttle=0;return}let{F:u}=n.thrustInfo(),g=u/n.mass()||1;n.throttle=Math.max(.03,Math.min(1,f/(g*.6)))}coastLeg(t,e,n){let s=this.veh,r=s.body;if(s.throttle=0,this.msg="ap_cruise",this.point(x.norm(s.v)),r===e.to&&this.arrived){this.phase="capture-wait";return}let a=1e12,o=this.t;(!this.evCache||this.evCache.body!==r||this.evCache.legIdx!==this.legIdx||Ld()-this.evCache.at>250)&&(this.evCache={body:r,legIdx:this.legIdx,at:Ld(),tAbs:o+uh(s.r,s.v,r,o)}),a=this.evCache.tAbs-o,this.eta=a,this.desiredWarp=Math.max(Ni(a,1.2),10),e.type==="up"&&this.arrived&&(this.phase="capture-wait")}captureLeg(t,e,n){let s=this.veh,r=s.body,a=s.orbit();if(this.msg="ap_capture",this.landHome&&!n&&r.id==="earth"){this.mode="land",this.phase="reentry-prep";return}if(this.phase==="capture-wait"){let o=a.rp,c=Math.sqrt(r.mu*(2/o-1/a.a)),l=Math.abs(c-Math.sqrt(r.mu/o)),h=this.burnTime(l),d=gn(s.r,s.v,Math.max(0,a.tPe),r.mu);this.point(x.sub(x.scale(Ks(d.r),Math.sqrt(r.mu/x.len(d.r))),d.v)),this.desiredWarp=this.aligned(.25)?Ni(a.tPe-h/2-6):1,this.eta=a.tPe,a.tPe<=h/2+1&&(this.phase="capture");return}this.circBurn(t)&&(this.game.visit(r.id,"orbit"),this.legIdx++,this.legIdx>=this.legs.length?this.stop("ap_arrived"):this.phase="leg")}land(t){let e=this.veh,n=e.body,s=e.up(),r=x.len(e.r),a=x.dot(e.v,s),o=x.sub(e.v,x.scale(s,a)),c=x.len(o),l=n.mu/(r*r),h=e.terrainAlt(),d=e.parts;if(e.landed){e.throttle=0,this.stop("ap_landed");return}if(n.type!=="rocky"){this.stop("ap_cant_land");return}let f=n.id==="earth",u=n.atmo&&n.atmo.rho0>2;if(this.msg="ap_land",this.phase==="init"){if(e.orbit().e>=1){this.stop("ap_need_orbit");return}!f&&d.upper.attached&&d.lander.attached&&this.stageTo("upper"),this.phase="deorbit"}if(this.phase==="deorbit"||this.phase==="reentry-prep"){let g=e.orbit(),v=n.atmo&&n.atmo.rho0>=.5;(this.targetPe===void 0||this.phase==="reentry-prep")&&(this.targetPe=v?f?32e3:n.atmo.h*.45:this.safeAlt());let m=this.targetPe;if(this.phase==="reentry-prep"||g.rp-n.R<=m+500){e.throttle=0,this.phase=v?"entry":"descent",this.targetPe=void 0;return}if(this.point(x.scale(e.v,-1)),!this.ensureEngine()){this.stop("ap_no_fuel");return}if(!this.aligned(.1)){e.throttle=0;return}let{F:p}=e.thrustInfo(),y=p/e.mass(),M=Math.max(1,(g.rp-n.R-m)*.0015);e.throttle=Math.max(.05,Math.min(1,M/y));return}if(this.phase==="entry"){this.point(x.scale(e.v,-1)),e.throttle=0;let g=e.altitude();f&&d.lander.attached&&g<n.atmo.h*1.5&&(d.upper.attached&&this.stageTo("upper"),this.stageTo("lander")),g>n.atmo.h?this.desiredWarp=Ni(e.orbit().tPe*.6,3):e.chutesOn()?this.desiredWarp=h>400?100:4:this.desiredWarp=g>3e4?4:2;let v=x.len(e.v);if(e.chutesAvailable()&&v<(u?450:f?300:380)&&g<n.atmo.h*(u?.6:f?.13:.3)&&this.stageTo("chutes"),f){e.chutesOn()&&h<3e3&&this.point(s);return}let p=(e.thrustInfoMax,0||this.maxAccel()),y=a*a/(2*Math.max(p-l,.3))+200;h<y*1.25+300&&a<-2?this.phase="final":u&&e.chutesOn()&&h<120&&(this.phase="final");return}if(this.phase==="descent"){this.point(x.scale(e.v,-1)),e.throttle=0;let g=this.maxAccel(),v=c/Math.max(g,.1),m=e.orbit(),p=m.tPe<m.period/2?m.tPe:-1;this.desiredWarp=this.aligned(.2)?Ni(Math.min(p>0?p-v*.6:1e9,1e9),3):1;let y=a*a/(2*Math.max(g-l,.2));(p>=0&&p<=v*.55||h<y*1.2+400||a<-5&&h<this.safeAlt()*.6)&&(this.phase="brake");return}if(n.atmo&&e.chutesAvailable()&&x.len(e.v)<380&&e.altitude()<n.atmo.h*.3&&this.phase!=="deorbit"&&this.stageTo("chutes"),this.phase==="brake"){if(!this.ensureEngine()){this.stop("ap_no_fuel");return}let g=this.maxAccel(),v=this.brakeHold,m=Math.max(-40,Math.min(15,(Math.min(h,5e3)-1200)*-0)-Math.min(h*.012,40)),p=l-c*c/r+.6*(m-a);p=Math.max(0,Math.min(g*.97,p));let y=Math.sqrt(Math.max(g*g-p*p,0)),M=c>.1?x.scale(o,-1/c):x.v(),_=x.add(x.scale(s,p),x.scale(M,y));this.point(_),e.throttle=this.aligned(.35)?1:0;let I=a*a/(2*Math.max(g-l,.2));(c<35||h<I*1.1+150)&&(this.phase="final");return}if(this.phase==="final"){if(u&&e.chutesOn()&&h>150){e.throttle=0,this.point(s),this.desiredWarp=h>400?100:10,d.lander.attached&&h<3e3&&(d.lander.legs=!0);return}if(!this.ensureEngine()){e.chutesOn()||this.stop("ap_no_fuel");return}d.lander.attached&&h<3e3&&(d.lander.legs=!0),e.chutesOn()&&e.chuteOpen>=1&&a>-12&&h>400&&(this.desiredWarp=100);let g=this.maxAccel(),v=Math.max(g-l,.2),m=-Math.sqrt(2*.55*v*Math.max(h-12,0));m=Math.max(m,-250),h<40&&(m=-Math.max(1.2,h*.08)),m>-1.2&&(m=-1.2);let p=l+1.8*(m-a),y=x.scale(o,-.9),M=x.len(y),_=Math.max(p,l)*.6,I=M>_?x.scale(y,_/M):y,T=x.add(x.scale(s,Math.max(p,.05)),I);this.point(h<8?x.add(s,x.scale(I,.05)):T);let w=x.len(T);e.throttle=p<=0?0:Math.max(0,Math.min(1,w/g)),this.aligned(.5)||(e.throttle*=.3);return}}maxAccel(){let t=this.veh,e=t.activeStageKey();if(!e)return 0;let n=t.parts[e].lit;t.parts[e].lit=!0;let{F:s}=t.thrustInfo();return t.parts[e].lit=n,s/t.mass()}safeAlt(){let t=this.veh,e=t.body,n=0,s=t.r,r=t.v;for(let a=0;a<40;a++){let o=gn(s,r,a*30,e.mu);n=Math.max(n,je(e,x.norm(o.r),500))}return this.brakeHold=n+1500,n+2500}};var Yx=1/50;function $x(i){if(i.crashed)return 1;if(i.landed)return i.onPad?1:1e3;if(i.canRails())return qn[qn.length-1];let t=i.body;return i.throttle>0&&i.engineLit()?4:i.chutesOn()&&i.chuteOpen>=1?i.terrainAlt()>400?100:10:t.atmo&&t.atmo.rho0>=.5&&i.altitude()<t.atmo.h?4:10}function ph(i,t){let e=i.veh,n=i.ap;t=Math.min(t,.1);let s=i.warp;if(n.active()&&(s=n.desiredWarp,s===1&&e.throttle>0&&e.engineLit())){let c=e.body,l=e.altitude(),h=!c.atmo||c.atmo.rho0<.5||l>c.atmo.h*.25?2:1;n.mode==="land"&&e.terrainAlt()<2500&&(h=1),s=Math.min(4,Math.max(h,i.warp))}s=Math.min(s,$x(e)),i.warpEff=s;let r=t*s;if(e.landed&&!e.onPad&&s>4){i.t+=r;return}if(s>4&&e.canRails()){n.dir&&e.rotateToward(n.dir,1,10),n.update(r);let c=e.railsAdvance(i.t,r);i.t+=c,i.afterStep();return}let a=Math.max(1,Math.ceil(r/Yx));a>40&&(a=40);let o=r/a;for(let c=0;c<a&&(n.update(o),n.active()&&n.dir?e.rotateToward(n.dir,o,.9):i.manualControl(o),e.canRails()&&!(e.throttle>0)?i.t+=e.railsAdvance(i.t,o):(e.physStep(o),i.t+=o,e.checkSOI(i.t)),i.afterStep(),!e.crashed);c++);}var _e=32,Zx=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];function mh(i,t,e,n){let s=Zx[i],r=s[0][0]+s[1][0]*t+s[2][0]*e,a=s[0][1]+s[1][1]*t+s[2][1]*e,o=s[0][2]+s[1][2]*t+s[2][2]*e,c=r*r,l=a*a,h=o*o;return n.x=r*Math.sqrt(1-l/2-h/2+l*h/3),n.y=a*Math.sqrt(1-h/2-c/2+h*c/3),n.z=o*Math.sqrt(1-c/2-l/2+c*l/3),n}function Nd(i,t,e,n,s){let r=Ke[i],a=r.R,o=_e+1,c=_e+3,l=a*Math.PI/2*(s/2),h=new Float64Array(c*c*3),d=new Float32Array(o*o*3),f=new Float32Array(o*o*2),u={h:0,r:0,g:0,b:0,water:0},g={x:0,y:0,z:0},v=l/_e*1.2,m=i==="earth";for(let k=-1;k<=_e+1;k++)for(let K=-1;K<=_e+1;K++){let J=e+s*K/_e,lt=n+s*k/_e;mh(t,J,lt,g);let Ut=K<0||k<0||K>_e||k>_e;mi(r,g,v,u);let Yt=u.water?Math.max(u.h,0):u.h,$=((k+1)*c+(K+1))*3;if(h[$]=g.x*(a+Yt),h[$+1]=g.y*(a+Yt),h[$+2]=g.z*(a+Yt),!Ut){let V=k*o+K;if(d[V*3]=u.r,d[V*3+1]=u.g,d[V*3+2]=u.b,f[V*2]=u.water,m&&!u.water){let j=Math.sin(g.x*410)*Math.sin(g.y*380+1.3)*Math.sin(g.z*450+2.1),nt=u.g>.05&&u.g<.32&&u.h<1500?Math.max(0,j-.55)*4:0;f[V*2+1]=Math.min(1,nt)}}}let p=((_e/2+1)*c+(_e/2+1))*3,y=h[p],M=h[p+1],_=h[p+2],I=o*o+4*o,T=new Float32Array(I*3),w=new Float32Array(I*3),R=new Float32Array(I*3),b=new Float32Array(I*2),S=new Float32Array(I*2),C=a*Math.PI/2,D=512,F=Math.floor((e+1)/2*C/D)*D,H=Math.floor((n+1)/2*C/D)*D,Z=0;for(let k=0;k<=_e;k++)for(let K=0;K<=_e;K++){let J=k*o+K,lt=((k+1)*c+(K+1))*3,Ut=h[lt]-y,Yt=h[lt+1]-M,$=h[lt+2]-_;T[J*3]=Ut,T[J*3+1]=Yt,T[J*3+2]=$,Z=Math.max(Z,Ut*Ut+Yt*Yt+$*$);let V=lt-3,j=lt+3,nt=lt-c*3,Mt=lt+c*3,St=h[j]-h[V],Lt=h[j+1]-h[V+1],jt=h[j+2]-h[V+2],Ht=h[Mt]-h[nt],oe=h[Mt+1]-h[nt+1],N=h[Mt+2]-h[nt+2],fe=Lt*N-jt*oe,Ot=jt*Ht-St*N,Bt=St*oe-Lt*Ht;fe*h[lt]+Ot*h[lt+1]+Bt*h[lt+2]<0&&(fe=-fe,Ot=-Ot,Bt=-Bt);let At=Math.hypot(fe,Ot,Bt)||1;w[J*3]=fe/At,w[J*3+1]=Ot/At,w[J*3+2]=Bt/At,R[J*3]=d[J*3],R[J*3+1]=d[J*3+1],R[J*3+2]=d[J*3+2],b[J*2]=f[J*2],b[J*2+1]=f[J*2+1];let ge=e+s*K/_e,Pt=n+s*k/_e;S[J*2]=(ge+1)/2*C-F,S[J*2+1]=(Pt+1)/2*C-H}let X=Math.min(l*.012+4,1500),st=[k=>k,k=>_e*o+k,k=>k*o,k=>k*o+_e];for(let k=0;k<4;k++)for(let K=0;K<=_e;K++){let J=st[k](K),lt=o*o+k*o+K,Ut=T[J*3]+y,Yt=T[J*3+1]+M,$=T[J*3+2]+_,V=Math.hypot(Ut,Yt,$),j=(V-X)/V;T[lt*3]=Ut*j-y,T[lt*3+1]=Yt*j-M,T[lt*3+2]=$*j-_,w[lt*3]=w[J*3],w[lt*3+1]=w[J*3+1],w[lt*3+2]=w[J*3+2],R[lt*3]=R[J*3],R[lt*3+1]=R[J*3+1],R[lt*3+2]=R[J*3+2],b[lt*2]=b[J*2],b[lt*2+1]=b[J*2+1],S[lt*2]=S[J*2],S[lt*2+1]=S[J*2+1]}return{pos:T,nor:w,col:R,ext:b,duv:S,center:[y,M,_],radius:Math.sqrt(Z)}}var gi=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm3(vec3 p, int oct){ float s=0.0,a=0.5; for(int i=0;i<8;i++){ if(i>=oct)break; s+=a*snoise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=0.5;} return s; }
`,gh=`
uniform vec3 uAPlanet;   // planet centre relative to camera
uniform float uAR;       // planet radius
uniform float uARA;      // atmosphere top radius
uniform vec3 uABetaR;
uniform vec3 uABetaM;
uniform float uAHR;
uniform float uAHM;
uniform vec3 uASun;      // unit direction to the sun
uniform float uASunI;
uniform float uAMieG;
uniform float uAOn;

vec2 aSphere(vec3 ro, vec3 rd, float r){
  float tc = -dot(ro, rd);
  vec3 pc = ro + rd * tc;
  float d2 = dot(pc, pc);
  float r2 = r * r;
  if (d2 > r2) return vec2(1.0, -1.0);
  float th = sqrt(r2 - d2);
  return vec2(tc - th, tc + th);
}
vec3 aSunT(vec3 p){
  float r = length(p);
  vec3 up = p / r;
  float mu = dot(up, uASun);
  // planet shadow
  vec2 hit = aSphere(p, uASun, uAR * 0.998);
  if (hit.y > 0.0 && hit.x < hit.y) return vec3(0.0);
  float h = max(r - uAR, 0.0);
  float XR = r / uAHR, XM = r / uAHM;
  float m = max(mu, 0.0);
  float cR = sqrt(XR * 1.5708), cM = sqrt(XM * 1.5708);
  float chR = cR / ((cR - 1.0) * m + 1.0);
  float chM = cM / ((cM - 1.0) * m + 1.0);
  float odR = exp(-h / uAHR) * uAHR * chR;
  float odM = exp(-h / uAHM) * uAHM * chM;
  return exp(-(uABetaR * odR + uABetaM * 1.1 * odM));
}
// single scattering along ray, returns inscattered light; T = view transmittance
vec3 aScatter(vec3 ro, vec3 rd, float tMax, int N, out vec3 T){
  T = vec3(1.0);
  if (uAOn < 0.5) return vec3(0.0);
  vec2 ta = aSphere(ro, rd, uARA);
  if (ta.x > ta.y) return vec3(0.0);
  float t0 = max(ta.x, 0.0);
  float t1 = min(ta.y, tMax);
  vec2 tp = aSphere(ro, rd, uAR);
  if (tp.x < tp.y && tp.x > 0.0) t1 = min(t1, tp.x);
  if (t1 <= t0) return vec3(0.0);
  float ds = (t1 - t0) / float(N);
  float odR = 0.0, odM = 0.0;
  vec3 sR = vec3(0.0), sM = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= N) break;
    vec3 p = ro + rd * (t0 + (float(i) + 0.5) * ds);
    float h = max(length(p) - uAR, 0.0);
    float dR = exp(-h / uAHR) * ds;
    float dM = exp(-h / uAHM) * ds;
    odR += dR * 0.5; odM += dM * 0.5;
    vec3 Tv = exp(-(uABetaR * odR + uABetaM * 1.1 * odM));
    vec3 Ts = aSunT(p);
    sR += dR * Ts * Tv;
    sM += dM * Ts * Tv;
    odR += dR * 0.5; odM += dM * 0.5;
  }
  T = exp(-(uABetaR * odR + uABetaM * 1.1 * odM));
  float mu = dot(rd, uASun);
  float pR = 0.0597 * (1.0 + mu * mu);
  float g = uAMieG;
  float pM = 0.1194 * ((1.0 - g * g) * (1.0 + mu * mu)) / ((2.0 + g * g) * pow(max(1.0 + g * g - 2.0 * g * mu, 1e-4), 1.5));
  return uASunI * (sR * uABetaR * pR + sM * uABetaM * pM);
}
`;function Fd(){return{uAPlanet:{value:null},uAR:{value:1},uARA:{value:1},uABetaR:{value:null},uABetaM:{value:null},uAHR:{value:1},uAHM:{value:1},uASun:{value:null},uASunI:{value:20},uAMieG:{value:.76},uAOn:{value:0}}}var Jx={earth:{tauR:[.05,.115,.26],tauM:[.035,.035,.035],hm:.2,g:.76},mars:{tauR:[.006,.008,.012],tauM:[.32,.2,.12],hm:.7,g:.65},venus:{tauR:[1.4,1.1,.55],tauM:[2.4,1.9,1.1],hm:.9,g:.7},titan:{tauR:[.9,.55,.2],tauM:[1.6,1,.45],hm:.9,g:.7},jupiter:{tauR:[.25,.22,.18],tauM:[.1,.09,.07],hm:.5,g:.7},saturn:{tauR:[.25,.23,.17],tauM:[.1,.09,.07],hm:.5,g:.7},uranus:{tauR:[.12,.25,.3],tauM:[.05,.06,.07],hm:.5,g:.7},neptune:{tauR:[.08,.15,.35],tauM:[.05,.06,.08],hm:.5,g:.7}},go=null;function Kx(){if(go)return go;let i=[],t=_e+1;for(let s=0;s<_e;s++)for(let r=0;r<_e;r++){let a=s*t+r,o=a+1,c=a+t,l=c+1;i.push(a,o,c,o,l,c)}let e=t*t,n=(s,r)=>{for(let a=0;a<_e;a++){let o=s(a),c=s(a+1),l=r+a,h=r+a+1;i.push(o,c,l,c,h,l),i.push(o,l,c,c,l,h)}};return n(s=>s,e),n(s=>_e*t+s,e+t),n(s=>s*t,e+2*t),n(s=>s*t+_e,e+3*t),go=new re(new Uint32Array(i),1),go}var Xn=null;function Qx(){if(Xn)return Xn;let i=256,t=new Float32Array(i*i),e=7,n=()=>(e=e*16807%2147483647,e/2147483647);for(let o=2;o<=7;o++){let c=1<<o,l=1/Math.pow(1.7,o-2),h=new Float32Array(c*c).map(()=>n());for(let d=0;d<i;d++)for(let f=0;f<i;f++){let u=f/i*c,g=d/i*c,v=Math.floor(u),m=Math.floor(g),p=u-v,y=g-m,M=p*p*(3-2*p),_=y*y*(3-2*y),I=(w,R)=>h[R%c*c+w%c],T=I(v,m)*(1-M)*(1-_)+I(v+1,m)*M*(1-_)+I(v,m+1)*(1-M)*_+I(v+1,m+1)*M*_;t[d*i+f]+=T*l}}let s=1e9,r=-1e9;for(let o of t)s=Math.min(s,o),r=Math.max(r,o);let a=new Uint8Array(i*i*4);for(let o=0;o<i*i;o++){let c=Math.round((t[o]-s)/(r-s)*255);a[o*4]=a[o*4+1]=a[o*4+2]=c,a[o*4+3]=255}return Xn=new Ir(a,i,i,fn),Xn.wrapS=Xn.wrapT=oi,Xn.magFilter=yn,Xn.minFilter=ii,Xn.generateMipmaps=!0,Xn.needsUpdate=!0,Xn}function jx(i,t){Object.assign(i,t)}function ty(i){let t=new Xt({vertexColors:!0,roughness:.93,metalness:0});return t.onBeforeCompile=e=>{jx(e.uniforms,i.atmoU),e.uniforms.uDetail={value:Qx()},e.uniforms.uSunTCam=i.sunTCamU,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 extra;
attribute vec2 duv;
varying vec2 vExtra;
varying vec2 vDuv;
varying vec3 vInsc;
varying vec3 vExt;
varying vec3 vSunT;
varying vec3 vWN;
varying float vDist;
`+gh).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 wpA = modelMatrix * vec4(transformed, 1.0);
        vec3 roA = -uAPlanet;
        float tA = length(wpA.xyz);
        vInsc = aScatter(roA, wpA.xyz / tA, tA, 5, vExt);
        vSunT = uAOn > 0.5 ? aSunT(wpA.xyz - uAPlanet) : vec3(1.0);
        vExtra = extra; vDuv = duv; vDist = tA;
        vWN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetail;
uniform vec3 uSunTCam;
uniform vec3 uASun;
varying vec2 vExtra;
varying vec2 vDuv;
varying vec3 vInsc;
varying vec3 vExt;
varying vec3 vSunT;
varying vec3 vWN;
varying float vDist;
`).replace("#include <color_fragment>",`#include <color_fragment>
        float dA = texture2D(uDetail, vDuv / 9.0).r;
        float dB = texture2D(uDetail, vDuv / 83.0).r;
        float dC = texture2D(uDetail, vDuv / 1.3).r;
        float fadeC = 1.0 - smoothstep(30.0, 120.0, vDist);
        float det = mix(0.8, 1.18, dA * 0.45 + dB * 0.4 + 0.15) * mix(1.0, mix(0.85, 1.12, dC), fadeC);
        diffuseColor.rgb *= mix(det, 1.0, vExtra.x);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.12, vExtra.x);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float nightA = smoothstep(0.02, -0.18, dot(normalize(vWN), uASun));
        totalEmissiveRadiance += vec3(1.0, 0.72, 0.38) * vExtra.y * nightA * 0.9;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
        vec3 ratioA = clamp(vSunT / max(uSunTCam, vec3(0.03)), 0.0, 2.5);
        gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(1.0), ratioA, 0.9) * vExt + vInsc;`)},t.customProgramCacheKey=()=>"terrainA",t}var Oe={workers:[],busy:0,cb:new Map,nextId:1,ok:!1};(function(){try{if(typeof Worker>"u")return;let t=URL.createObjectURL(new Blob([`(()=>{var _=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),D=class{constructor(t=1){let s=new Uint8Array(256);for(let r=0;r<256;r++)s[r]=r;let o=t*2654435761>>>0,e=()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296);for(let r=255;r>0;r--){let c=Math.floor(e()*(r+1)),a=s[r];s[r]=s[c],s[c]=a}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let r=0;r<512;r++)this.perm[r]=s[r&255],this.permMod12[r]=this.perm[r]%12;this.seed=t}n3(t,s,o){let e=this.perm,r=this.permMod12,c=1/3,a=1/6,i=(t+s+o)*c,M=Math.floor(t+i),h=Math.floor(s+i),f=Math.floor(o+i),d=(M+h+f)*a,u=t-(M-d),z=s-(h-d),q=o-(f-d),R,g,v,b,F,m;u>=z?z>=q?(R=1,g=0,v=0,b=1,F=1,m=0):u>=q?(R=1,g=0,v=0,b=1,F=0,m=1):(R=0,g=0,v=1,b=1,F=0,m=1):z<q?(R=0,g=0,v=1,b=0,F=1,m=1):u<q?(R=0,g=1,v=0,b=0,F=1,m=1):(R=0,g=1,v=0,b=1,F=1,m=0);let A=u-R+a,I=z-g+a,j=q-v+a,H=u-b+2*a,S=z-F+2*a,C=q-m+2*a,N=u-1+.5,tt=z-1+.5,nt=q-1+.5,Z=M&255,W=h&255,X=f&255,p=0,y,l;return y=.6-u*u-z*z-q*q,y>0&&(l=r[Z+e[W+e[X]]]*3,y*=y,p+=y*y*(_[l]*u+_[l+1]*z+_[l+2]*q)),y=.6-A*A-I*I-j*j,y>0&&(l=r[Z+R+e[W+g+e[X+v]]]*3,y*=y,p+=y*y*(_[l]*A+_[l+1]*I+_[l+2]*j)),y=.6-H*H-S*S-C*C,y>0&&(l=r[Z+b+e[W+F+e[X+m]]]*3,y*=y,p+=y*y*(_[l]*H+_[l+1]*S+_[l+2]*C)),y=.6-N*N-tt*tt-nt*nt,y>0&&(l=r[Z+1+e[W+1+e[X+1]]]*3,y*=y,p+=y*y*(_[l]*N+_[l+1]*tt+_[l+2]*nt)),32*p}fbm(t,s,o,e,r=2,c=.5){let a=0,i=1,M=1,h=0;for(let f=0;f<e;f++)a+=i*this.n3(t*M+f*17.1,s*M-f*9.3,o*M+f*3.7),h+=i,i*=c,M*=r;return a/h}fbmF(t,s,o,e,r=.5){let c=Math.ceil(e),a=0,i=1,M=1,h=0;for(let f=0;f<c;f++){let d=f===c-1?e-f:1;if(d<=0)break;a+=i*d*this.n3(t*M+f*17.1,s*M-f*9.3,o*M+f*3.7),h+=i,i*=r,M*=2}return h?a/h:0}ridged(t,s,o,e,r=.5){let c=0,a=1,i=1,M=0,h=1;for(let f=0;f<e;f++){let d=1-Math.abs(this.n3(t*i+f*5.3,s*i+f*1.9,o*i-f*7.7));d*=d,c+=d*a*h,h=d,M+=a,a*=r,i*=2}return c/M}};function J(n,t,s,o){let e=n*374761393+t*668265263+s*2147483647+o*1274126177|0;return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296}var E=(n,t,s)=>{let o=Math.max(0,Math.min(1,(s-n)/(t-n)));return o*o*(3-2*o)},P=(n,t,s)=>n<t?t:n>s?s:n,x=(n,t,s)=>n+(t-n)*s;var dt={v:(n=0,t=0,s=0)=>({x:n,y:t,z:s}),copy:n=>({x:n.x,y:n.y,z:n.z}),set:(n,t)=>(n.x=t.x,n.y=t.y,n.z=t.z,n),add:(n,t)=>({x:n.x+t.x,y:n.y+t.y,z:n.z+t.z}),sub:(n,t)=>({x:n.x-t.x,y:n.y-t.y,z:n.z-t.z}),scale:(n,t)=>({x:n.x*t,y:n.y*t,z:n.z*t}),addScaled:(n,t,s)=>({x:n.x+t.x*s,y:n.y+t.y*s,z:n.z+t.z*s}),dot:(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,cross:(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x}),len:n=>Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z),len2:n=>n.x*n.x+n.y*n.y+n.z*n.z,norm:n=>{let t=Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z)||1;return{x:n.x/t,y:n.y/t,z:n.z/t}},dist:(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),lerp:(n,t,s)=>({x:n.x+(t.x-n.x)*s,y:n.y+(t.y-n.y)*s,z:n.z+(t.z-n.z)*s}),rotY:(n,t)=>{let s=Math.cos(t),o=Math.sin(t);return{x:n.x*s+n.z*o,y:n.y,z:-n.x*o+n.z*s}}};var K=136e8,k=1e3,It=[{id:"sun",type:"star",R:65600*k,g:274,parent:null,color:16773576},{id:"mercury",type:"rocky",R:230*k,g:3.7,parent:"sun",a:.387*K,phase:2.1,landable:!0},{id:"venus",type:"rocky",R:571*k,g:8.87,parent:"sun",a:.723*K,phase:4.4,landable:!0,atmo:{h:110*k,rho0:30,H:9*k,color:[1,.82,.45],density:1.6,opaqueClouds:!0}},{id:"earth",type:"rocky",R:600*k,g:9.81,parent:"sun",a:1*K,phase:0,landable:!0,atmo:{h:70*k,rho0:1.225,H:5.6*k,color:[.3,.55,1],density:1}},{id:"moon",type:"rocky",R:164*k,g:1.62,parent:"earth",a:36e3*k,phase:1.3,landable:!0},{id:"mars",type:"rocky",R:320*k,g:3.72,parent:"sun",a:1.524*K,phase:.9,landable:!0,atmo:{h:45*k,rho0:.03,H:6*k,color:[.95,.62,.4],density:.35}},{id:"jupiter",type:"gas",R:6590*k,g:24.8,parent:"sun",a:5.203*K,phase:3.3,atmo:{h:250*k,rho0:.2,H:25*k,color:[.85,.75,.6],density:.6}},{id:"europa",type:"rocky",R:147*k,g:1.31,parent:"jupiter",a:63300*k,phase:.4,landable:!0},{id:"saturn",type:"gas",R:5490*k,g:10.4,parent:"sun",a:9.537*K,phase:5.2,rings:!0,atmo:{h:250*k,rho0:.2,H:25*k,color:[.9,.82,.62],density:.6}},{id:"titan",type:"rocky",R:243*k,g:1.35,parent:"saturn",a:111400*k,phase:2.6,landable:!0,atmo:{h:120*k,rho0:5.3,H:14*k,color:[1,.65,.25],density:2.2,opaqueClouds:!0}},{id:"uranus",type:"gas",R:2390*k,g:8.87,parent:"sun",a:19.19*K,phase:1.7,atmo:{h:150*k,rho0:.2,H:20*k,color:[.55,.85,.9],density:.6}},{id:"neptune",type:"gas",R:2320*k,g:11.15,parent:"sun",a:30.07*K,phase:4,atmo:{h:150*k,rho0:.2,H:20*k,color:[.35,.5,1],density:.6}}],rt={},pt=[];for(let n of It){let t={...n,children:[]};t.mu=t.g*t.R*t.R,rt[t.id]=t,pt.push(t)}for(let n of pt)n.parent?(n.parentBody=rt[n.parent],n.parentBody.children.push(n),n.n=Math.sqrt(n.parentBody.mu/(n.a*n.a*n.a)),n.period=2*Math.PI/n.n,n.soi=n.a*Math.pow(n.mu/n.parentBody.mu,.4),n.vOrb=Math.sqrt(n.parentBody.mu/n.a)):n.soi=1e14;var ct=dt.norm({x:-.8,y:0,z:.6});var Q={earth:new D(11),moon:new D(23),mars:new D(37),mercury:new D(41),venus:new D(53),europa:new D(67),titan:new D(79)},Mt=n=>Math.pow(n,2.2);function L(n,t,s,o){n.r=Mt(t),n.g=Mt(s),n.b=Mt(o)}function V(n,t,s,o=14){let e=n/t;return P(Math.log2(e/Math.max(s,.5)),1,o)}function lt(n,t,s,o,e){let r=0;for(let c=0;c<e.length;c++){let a=e[c],i=t/a.f;if(i*.35<s*2)break;let M=n.x*a.f,h=n.y*a.f,f=n.z*a.f,d=Math.floor(M),u=Math.floor(h),z=Math.floor(f);if(J(d,u,z,o+c*7)>a.p)continue;let R=d+.3+.4*J(d,u,z,o+101+c),g=u+.3+.4*J(d,u,z,o+211+c),v=z+.3+.4*J(d,u,z,o+307+c),b=.07+.2*J(d,u,z,o+401+c),F=M-R,m=h-g,A=f-v,I=Math.sqrt(F*F+m*m+A*A)/b;if(I>=1.7)continue;let H=2*b*i*a.k,S=H*.28,C;if(I<1)C=Math.max(H*(I*I-1),-H*.82)+S*Math.pow(I,6);else{let N=1-(I-1)/.7;C=S*N*N}r+=C}return r}var kt=[{f:3,p:.45,k:.06},{f:8,p:.5,k:.08},{f:21,p:.5,k:.1},{f:55,p:.55,k:.13},{f:144,p:.55,k:.16},{f:377,p:.6,k:.18},{f:987,p:.6,k:.19},{f:2584,p:.6,k:.2},{f:6765,p:.6,k:.2},{f:17711,p:.55,k:.2},{f:46368,p:.5,k:.2}],bt=[{f:4,p:.3,k:.05},{f:11,p:.35,k:.07},{f:29,p:.4,k:.09},{f:76,p:.4,k:.11},{f:199,p:.4,k:.13},{f:521,p:.35,k:.14},{f:1364,p:.3,k:.15},{f:3571,p:.3,k:.15},{f:9349,p:.25,k:.15}],Ft=[{f:30,p:.12,k:.05},{f:120,p:.15,k:.08},{f:480,p:.15,k:.1},{f:1920,p:.12,k:.1}];function $(n,t,s,o,e,r){let c=V(s,r,o,6);return c<=1.01?0:n.fbmF(t.x*r,t.y*r,t.z*r,c)*e}function qt(n,t,s,o){let e=n.R;switch(o.water=0,n.id){case"earth":return At(n,t,s,o);case"moon":return gt(n,t,s,o,Q.moon,kt,1);case"mercury":return gt(n,t,s,o,Q.mercury,kt,2);case"mars":return vt(n,t,s,o);case"venus":return Bt(n,t,s,o);case"europa":return Et(n,t,s,o);case"titan":return jt(n,t,s,o);default:return o.h=0,L(o,.5,.5,.5),o}}function At(n,t,s,o){let e=Q.earth,r=n.R,c=t.x*ct.x+t.y*ct.y+t.z*ct.z,a=Math.acos(P(c,-1,1)),i=e.fbmF(t.x*1.4,t.y*1.4,t.z*1.4,Math.min(7,V(r,1.4,s,7)))+.06;i+=.55*Math.exp(-(a*a)/.03);let M,h=E(0,.25,i);if(i>0){let m=e.ridged(t.x*5+3,t.y*5,t.z*5,Math.min(8,V(r,5,s,8))),A=E(.02,.09,a);M=i*1800*(.25+.75*A)+m*m*4200*h*A+60}else M=i*5e3-30;M+=$(e,t,r,s,160,220);let f=1-E(.0035,.009,a);f>0&&(M=x(M,18,f)),o.h=M;let d=Math.abs(t.y);if(M<=0){o.water=1;let m=P(-M/2500,0,1);return L(o,x(.09,.02,m),x(.33,.07,m),x(.42,.2,m)),o}let u=e.fbm(t.x*2.6+9,t.y*2.6,t.z*2.6,4)+(.5-Math.abs(d-0))*.35-(d>.15&&d<.45?.25:0),z=e.n3(t.x*900,t.y*900,t.z*900)*.04+e.n3(t.x*9e3,t.y*9e3,t.z*9e3)*.03,q,R,g;if(u<-.12)q=.76,R=.64,g=.44;else if(u<.05){let m=E(-.12,.05,u);q=x(.6,.33,m),R=x(.58,.47,m),g=x(.35,.2,m)}else{let m=E(.05,.4,u);q=x(.26,.11,m),R=x(.42,.27,m),g=x(.17,.1,m)}let v=1-E(4,14,M);q=x(q,.78,v*.7),R=x(R,.72,v*.7),g=x(g,.55,v*.7);let b=E(1800,3e3,M);q=x(q,.42,b),R=x(R,.39,b),g=x(g,.36,b);let F=Math.max(E(3300,4200,M+e.n3(t.x*80,t.y*80,t.z*80)*400),E(.82,.9,d));if(q=x(q,.93,F),R=x(R,.95,F),g=x(g,.98,F),f>.2){let m=(f-.2)/.8;q=x(q,.3,m),R=x(R,.42,m),g=x(g,.2,m)}return L(o,P(q+z,0,1),P(R+z,0,1),P(g+z,0,1)),o}function gt(n,t,s,o,e,r,c){let a=n.R,i=E(-.05,-.25,e.fbm(t.x*1.3,t.y*1.3,t.z*1.3,4)),M=e.fbmF(t.x*2,t.y*2,t.z*2,Math.min(8,V(a,2,s,8)))*2200*(1-i*.7)-i*900;M+=lt(t,a,s,c*1e3,r)*(1-i*.5),M+=$(e,t,a,s,25,1500),o.h=M;let h=e.n3(t.x*400,t.y*400,t.z*400)*.05+e.n3(t.x*5e3,t.y*5e3,t.z*5e3)*.04,f=x(.6,.33,i)+h;return c===1?L(o,P(f,0,1),P(f*.99,0,1),P(f*.97,0,1)):L(o,P(f*.92+.02,0,1),P(f*.85,0,1),P(f*.78,0,1)),o}function vt(n,t,s,o){let e=Q.mars,r=n.R,c=e.fbmF(t.x*1.6,t.y*1.6,t.z*1.6,Math.min(9,V(r,1.6,s,9)))*3500,a=e.ridged(t.x*2.2+4,t.y*2.2,t.z*2.2,4);c-=Math.pow(a,6)*4500*E(.4,0,Math.abs(t.y));let i=Math.max(0,1-Math.hypot(t.x-.7,t.y-.3,t.z+.64)/.25);c+=i*i*9e3,c+=lt(t,r,s,3e3,bt),c+=$(e,t,r,s,30,1200),o.h=c;let M=E(0,.3,e.fbm(t.x*2.4+7,t.y*2.4,t.z*2.4,4)),h=e.n3(t.x*600,t.y*600,t.z*600)*.05+e.n3(t.x*7e3,t.y*7e3,t.z*7e3)*.04,f=x(.74,.45,M)+h,d=x(.42,.27,M)+h*.7,u=x(.24,.17,M)+h*.5,z=E(.86,.92,Math.abs(t.y)+e.n3(t.x*20,t.y*20,t.z*20)*.03);return f=x(f,.92,z),d=x(d,.9,z),u=x(u,.88,z),L(o,P(f,0,1),P(d,0,1),P(u,0,1)),o}function Bt(n,t,s,o){let e=Q.venus,r=n.R,c=e.fbmF(t.x*1.8,t.y*1.8,t.z*1.8,Math.min(9,V(r,1.8,s,9)))*2500;c+=e.ridged(t.x*6,t.y*6,t.z*6,Math.min(6,V(r,6,s,6)))*1500,c+=$(e,t,r,s,25,1500),o.h=c;let a=e.n3(t.x*500,t.y*500,t.z*500)*.06,i=E(-1500,2500,c);return L(o,P(x(.45,.62,i)+a,0,1),P(x(.34,.46,i)+a,0,1),P(x(.2,.26,i)+a,0,1)),o}function Et(n,t,s,o){let e=Q.europa,r=n.R,c=e.ridged(t.x*4,t.y*4,t.z*4,Math.min(7,V(r,4,s,7))),a=e.fbmF(t.x*3,t.y*3,t.z*3,Math.min(6,V(r,3,s,6)))*250+Math.pow(c,8)*220;a+=lt(t,r,s,5e3,Ft),a+=$(e,t,r,s,6,2500),o.h=a;let i=Math.pow(c,5),M=e.n3(t.x*800,t.y*800,t.z*800)*.04;return L(o,P(x(.86,.6,i)+M,0,1),P(x(.84,.42,i)+M,0,1),P(x(.8,.3,i)+M,0,1)),o}function jt(n,t,s,o){let e=Q.titan,r=n.R,c=e.fbmF(t.x*1.7,t.y*1.7,t.z*1.7,Math.min(8,V(r,1.7,s,8)))*1600+150,a=E(.35,.1,Math.abs(t.y)),i=e.n3(t.x*30,t.y*30,t.z*30)*.5;if(c+=a*(Math.sin((t.x*.8+t.z*.6)*r/900+i*6)*.5+.5)*70,c+=$(e,t,r,s,12,1500),o.h=c,c<0)return o.water=1,L(o,.08,.06,.05),o;let M=e.n3(t.x*500,t.y*500,t.z*500)*.04,h=a;return L(o,P(x(.42,.36,h)+M,0,1),P(x(.3,.24,h)+M,0,1),P(x(.18,.14,h)+M,0,1)),o}var B=32,Ht=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];function St(n,t,s,o){let e=Ht[n],r=e[0][0]+e[1][0]*t+e[2][0]*s,c=e[0][1]+e[1][1]*t+e[2][1]*s,a=e[0][2]+e[1][2]*t+e[2][2]*s,i=r*r,M=c*c,h=a*a;return o.x=r*Math.sqrt(1-M/2-h/2+M*h/3),o.y=c*Math.sqrt(1-h/2-i/2+h*i/3),o.z=a*Math.sqrt(1-i/2-M/2+i*M/3),o}function wt(n,t,s,o,e){let r=rt[n],c=r.R,a=B+1,i=B+3,M=c*Math.PI/2*(e/2),h=new Float64Array(i*i*3),f=new Float32Array(a*a*3),d=new Float32Array(a*a*2),u={h:0,r:0,g:0,b:0,water:0},z={x:0,y:0,z:0},q=M/B*1.2,R=n==="earth";for(let p=-1;p<=B+1;p++)for(let y=-1;y<=B+1;y++){let l=s+e*y/B,w=o+e*p/B;St(t,l,w,z);let G=y<0||p<0||y>B||p>B;qt(r,z,q,u);let O=u.water?Math.max(u.h,0):u.h,T=((p+1)*i+(y+1))*3;if(h[T]=z.x*(c+O),h[T+1]=z.y*(c+O),h[T+2]=z.z*(c+O),!G){let U=p*a+y;if(f[U*3]=u.r,f[U*3+1]=u.g,f[U*3+2]=u.b,d[U*2]=u.water,R&&!u.water){let Y=Math.sin(z.x*410)*Math.sin(z.y*380+1.3)*Math.sin(z.z*450+2.1),st=u.g>.05&&u.g<.32&&u.h<1500?Math.max(0,Y-.55)*4:0;d[U*2+1]=Math.min(1,st)}}}let g=((B/2+1)*i+(B/2+1))*3,v=h[g],b=h[g+1],F=h[g+2],m=a*a+4*a,A=new Float32Array(m*3),I=new Float32Array(m*3),j=new Float32Array(m*3),H=new Float32Array(m*2),S=new Float32Array(m*2),C=c*Math.PI/2,N=512,tt=Math.floor((s+1)/2*C/N)*N,nt=Math.floor((o+1)/2*C/N)*N,Z=0;for(let p=0;p<=B;p++)for(let y=0;y<=B;y++){let l=p*a+y,w=((p+1)*i+(y+1))*3,G=h[w]-v,O=h[w+1]-b,T=h[w+2]-F;A[l*3]=G,A[l*3+1]=O,A[l*3+2]=T,Z=Math.max(Z,G*G+O*O+T*T);let U=w-3,Y=w+3,st=w-i*3,ht=w+i*3,ft=h[Y]-h[U],yt=h[Y+1]-h[U+1],xt=h[Y+2]-h[U+2],ut=h[ht]-h[st],mt=h[ht+1]-h[st+1],zt=h[ht+2]-h[st+2],ot=yt*zt-xt*mt,et=xt*ut-ft*zt,at=ft*mt-yt*ut;ot*h[w]+et*h[w+1]+at*h[w+2]<0&&(ot=-ot,et=-et,at=-at);let it=Math.hypot(ot,et,at)||1;I[l*3]=ot/it,I[l*3+1]=et/it,I[l*3+2]=at/it,j[l*3]=f[l*3],j[l*3+1]=f[l*3+1],j[l*3+2]=f[l*3+2],H[l*2]=d[l*2],H[l*2+1]=d[l*2+1];let Rt=s+e*y/B,Pt=o+e*p/B;S[l*2]=(Rt+1)/2*C-tt,S[l*2+1]=(Pt+1)/2*C-nt}let W=Math.min(M*.012+4,1500),X=[p=>p,p=>B*a+p,p=>p*a,p=>p*a+B];for(let p=0;p<4;p++)for(let y=0;y<=B;y++){let l=X[p](y),w=a*a+p*a+y,G=A[l*3]+v,O=A[l*3+1]+b,T=A[l*3+2]+F,U=Math.hypot(G,O,T),Y=(U-W)/U;A[w*3]=G*Y-v,A[w*3+1]=O*Y-b,A[w*3+2]=T*Y-F,I[w*3]=I[l*3],I[w*3+1]=I[l*3+1],I[w*3+2]=I[l*3+2],j[w*3]=j[l*3],j[w*3+1]=j[l*3+1],j[w*3+2]=j[l*3+2],H[w*2]=H[l*2],H[w*2+1]=H[l*2+1],S[w*2]=S[l*2],S[w*2+1]=S[l*2+1]}return{pos:A,nor:I,col:j,ext:H,duv:S,center:[v,b,F],radius:Math.sqrt(Z)}}self.onmessage=n=>{let t=n.data,s=wt(t.body,t.face,t.x0,t.y0,t.size);self.postMessage({id:t.id,...s},[s.pos.buffer,s.nor.buffer,s.col.buffer,s.ext.buffer,s.duv.buffer])};})();
`],{type:"text/javascript"})),e=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1));for(let n=0;n<e;n++){let s=new Worker(t);s.onmessage=r=>{Oe.busy--;let a=Oe.cb.get(r.data.id);Oe.cb.delete(r.data.id),a&&a(r.data)},s.onerror=()=>{Oe.ok=!1},Oe.workers.push(s)}Oe.ok=!0}catch{Oe.ok=!1}})();var ey=0,zr=new Map;function ny(i,t,e){let n=Oe.nextId++;Oe.cb.set(n,s=>{zr.delete(n),t(s)}),zr.set(n,{t:performance.now(),node:e}),Oe.busy++,Oe.workers[ey++%Oe.workers.length].postMessage({...i,id:n})}function iy(){if(!Oe.ok)return;let i=performance.now();for(let[,t]of zr)if(i-t.t>6e3){Oe.ok=!1;for(let[,e]of zr)e.node.queued=!1;zr.clear(),Oe.cb.clear(),Oe.busy=0;for(let e of Oe.workers)e.terminate();return}}function vo(){return iy(),Oe.ok?Oe.workers.length:0}var as=class{constructor(t,e,n,s,r,a,o){this.qt=t,this.face=e,this.level=n,this.x0=s,this.y0=r,this.size=a,this.parent=o,this.children=null,this.mesh=null,this.ready=!1,this.queued=!1,this.lastUsed=0,this.alive=!0;let c=mh(e,s+a/2,r+a/2,{x:0,y:0,z:0});this.dir=c,this.worldSize=t.body.R*Math.PI/2*(a/2),this.center={x:c.x*t.body.R,y:c.y*t.body.R,z:c.z*t.body.R},this.angRad=a/2*Math.PI/4*1.5}},vh=class{constructor(t,e){this.body=t,this.pv=e,this.group=new Dt,this.material=ty(e),this.roots=[];for(let s=0;s<6;s++)this.roots.push(new as(this,s,0,-1,-1,2,null));this.queue=[];let n=t.R*Math.PI/2;this.maxLevel=Math.max(4,Math.min(15,Math.round(Math.log2(n/_e/2)))),this.frame=0,this.nodeCount=0,this.quality=1,this.maxH=t.id==="mars"?12e3:t.id==="earth"?7e3:6e3}build(t){this.makeMesh(t,Nd(this.body.id,t.face,t.x0,t.y0,t.size))}request(t){t.queued=!0,ny({body:this.body.id,face:t.face,x0:t.x0,y0:t.y0,size:t.size},e=>{t.queued=!1,t.alive&&this.makeMesh(t,e),this.pump()},t)}pump(){let t=vo()*2,e=this.wantList||[];for(let n of e){if(Oe.busy>=t)break;n.n.ready||n.n.queued||!n.n.alive||this.request(n.n)}}makeMesh(t,e){let n=new de;n.setAttribute("position",new re(e.pos,3)),n.setAttribute("normal",new re(e.nor,3)),n.setAttribute("color",new re(e.col,3)),n.setAttribute("extra",new re(e.ext,2)),n.setAttribute("duv",new re(e.duv,2)),n.setIndex(Kx()),n.boundingSphere=new Dn(new P,e.radius*1.05+10);let s=new kt(n,this.material);s.receiveShadow=!0,s.visible=!1,this.group.add(s),t.center={x:e.center[0],y:e.center[1],z:e.center[2]},t.mesh=s,t.ready=!0,t.queued=!1,t.radius=e.radius,this.nodeCount++}disposeNode(t){if(t.children){for(let e of t.children)this.disposeNode(e);t.children=null}t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.nodeCount--),t.ready=!1,t.alive=!1}update(t,e,n){this.frame++;let s=this.body.R,r=Math.hypot(t.x,t.y,t.z),a={x:t.x/r,y:t.y/r,z:t.z/r},o=r>s?Math.acos(Math.min(1,s/r)):.4,c=Math.acos(Math.min(1,s/(s+this.maxH))),l=[],h=[],d=1*this.quality,f=u=>{u.lastUsed=this.frame;let g=u.dir.x*a.x+u.dir.y*a.y+u.dir.z*a.z,v=Math.acos(Math.max(-1,Math.min(1,g)));if(r>s*1.0005&&v-u.angRad>o+c+.02)return;let m=u.center.x-t.x,p=u.center.y-t.y,y=u.center.z-t.z,M=Math.max(1,Math.hypot(m,p,y)-(u.radius||u.worldSize*.75)),_=u.level<this.maxLevel&&M<u.worldSize*d;if(_){if(!u.children){let T=u.size/2;u.children=[new as(this,u.face,u.level+1,u.x0,u.y0,T,u),new as(this,u.face,u.level+1,u.x0+T,u.y0,T,u),new as(this,u.face,u.level+1,u.x0,u.y0+T,T,u),new as(this,u.face,u.level+1,u.x0+T,u.y0+T,T,u)]}if(u.children.every(T=>T.ready)){for(let T of u.children)f(T);return}for(let T of u.children)T.ready||h.push({n:T,d:M})}else if(u.children&&(u.mergeAt=u.mergeAt||this.frame,this.frame-u.mergeAt>90)){for(let I of u.children)this.disposeNode(I);u.children=null,u.mergeAt=0}_?u.mergeAt=0:u.mergeAt=u.mergeAt||this.frame,u.ready?l.push(u):h.push({n:u,d:M})};for(let u of this.roots)u.ready||this.build(u),f(u);if(h.sort((u,g)=>u.d-g.d),vo()>0)this.wantList=h,this.pump();else{let u=performance.now();for(let g of h)if(!g.n.ready&&(this.build(g.n),performance.now()-u>n))break}for(let u of this.group.children)u.visible=!1;for(let u of l){let g=u.mesh;g.visible=!0,g.position.set(u.center.x+e.x,u.center.y+e.y,u.center.z+e.z)}return this.pending=h.length,l.length}busy(){return this.pending>0}},sy={jupiter:{c:[[.83,.72,.58],[.62,.45,.32],[.93,.88,.8],[.7,.55,.42]],bands:18,turb:.9,spot:[.9,.42,.28]},saturn:{c:[[.86,.78,.6],[.75,.65,.46],[.92,.86,.7],[.8,.7,.52]],bands:22,turb:.4,spot:null},uranus:{c:[[.62,.85,.88],[.58,.82,.86],[.68,.88,.9],[.6,.83,.87]],bands:8,turb:.15,spot:null},neptune:{c:[[.28,.45,.85],[.22,.36,.75],[.4,.58,.92],[.25,.4,.8]],bands:10,turb:.5,spot:[.1,.16,.4]}};function ry(i,t){let e=sy[i];return new ye({uniforms:{uC0:{value:new P(...e.c[0])},uC1:{value:new P(...e.c[1])},uC2:{value:new P(...e.c[2])},uC3:{value:new P(...e.c[3])},uBands:{value:e.bands},uTurb:{value:e.turb},uSpot:{value:new P(...e.spot||[0,0,0])},uHasSpot:{value:e.spot?1:0},uSun:t.sunDirU,uSunI:t.sunIU,uTime:t.timeU,uRing:{value:i==="saturn"?1:0}},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${gi}
      uniform vec3 uC0,uC1,uC2,uC3,uSpot,uSun; uniform float uBands,uTurb,uHasSpot,uSunI,uTime,uRing;
      varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 p = normalize(vP);
        float lat = p.y;
        float w = fbm3(p * vec3(2.0, 8.0, 2.0) + vec3(uTime * 0.00002, 0.0, 0.0), 5) * uTurb;
        float w2 = snoise(p * vec3(6.0, 30.0, 6.0)) * 0.15 * uTurb;
        float b = lat * uBands + w * 2.5 + w2;
        float s1 = sin(b), s2 = sin(b * 2.37 + 1.3);
        vec3 col = mix(uC0, uC1, smoothstep(-0.6, 0.6, s1));
        col = mix(col, uC2, smoothstep(0.55, 0.95, s2) * 0.7);
        col = mix(col, uC3, smoothstep(0.3, 0.9, snoise(p * 3.0 + w) ) * 0.35);
        // polar darkening
        col *= mix(1.0, 0.75, smoothstep(0.65, 0.98, abs(lat)));
        if (uHasSpot > 0.5) {
          vec3 sc = normalize(vec3(0.6, -0.36, 0.71));
          vec3 d = p - sc; d.y *= 2.2;
          float r = length(d);
          float swirl = snoise(p * 18.0 + vec3(r * 10.0)) * 0.3;
          col = mix(col, uSpot, smoothstep(0.17, 0.08, r + swirl * 0.04) * 0.85);
        }
        vec3 n = normalize(vN);
        float ndl = dot(n, uSun);
        float diff = smoothstep(-0.08, 0.5, ndl) * (0.4 + 0.6 * max(ndl, 0.0));
        float limb = pow(max(dot(n, normalize(vV)), 0.0), 0.35);
        vec3 c = col * diff * limb * uSunI;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function ay(i,t,e){return new ye({uniforms:{uSun:t.sunDirU,uSunI:t.sunIU,uPlanetPos:t.planetPosU,uR:{value:e},uIn:{value:i==="saturn"?1.25:1.6},uOut:{value:i==="saturn"?2.35:2},uFaint:{value:i==="saturn"?1:.25}},transparent:!0,side:Ie,depthWrite:!1,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vW; varying vec2 vL;
void main(){ vL = position.xy; vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
      uniform vec3 uSun, uPlanetPos; uniform float uSunI, uR, uIn, uOut, uFaint;
      varying vec3 vW; varying vec2 vL;
      float hash(float n){ return fract(sin(n)*43758.5453); }
      void main(){
        #include <logdepthbuf_fragment>
        float r = length(vL) / uR;
        if (r < uIn || r > uOut) discard;
        float x = (r - uIn) / (uOut - uIn);
        float d = 0.7 + 0.18 * sin(x * 61.0) * sin(x * 23.0 + 1.0) + 0.12 * sin(x * 9.0);
        d *= 0.8 + 0.2 * hash(floor(x * 140.0));
        d *= smoothstep(0.0, 0.05, x) * smoothstep(1.0, 0.92, x);
        d *= 1.0 - 0.9 * smoothstep(0.47, 0.49, x) * smoothstep(0.55, 0.53, x); // Cassini-like gap
        d *= 1.0 - 0.6 * smoothstep(0.82, 0.83, x) * smoothstep(0.86, 0.85, x);
        d *= uFaint;
        vec3 col = mix(vec3(0.78, 0.7, 0.58), vec3(0.95, 0.9, 0.8), hash(floor(x * 60.0)));
        // planet shadow
        vec3 p = vW - uPlanetPos;
        float tc = dot(-p, uSun);
        float sh = 1.0;
        if (tc > 0.0) { vec3 pc = p + uSun * tc; if (length(pc) < uR) sh = 0.12; }
        gl_FragColor = vec4(col * uSunI * sh * 0.8, d * 0.7);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function oy(i,t,e){return new ye({uniforms:{uSun:t.sunDirU,uSunI:t.sunIU,uTime:t.timeU,uOpaque:{value:e?1:0},uTint:{value:new P(...i==="venus"?[.95,.85,.6]:i==="titan"?[.85,.55,.22]:[1,1,1])},uInside:{value:0}},transparent:!0,depthWrite:!1,side:Ie,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vW;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${gi}
      uniform vec3 uSun, uTint; uniform float uSunI, uTime, uOpaque, uInside;
      varying vec3 vP; varying vec3 vN; varying vec3 vW;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 p = normalize(vP);
        float a;
        if (uOpaque > 0.5) {
          float w = fbm3(p * vec3(3.0, 9.0, 3.0) + vec3(uTime * 0.00001), 5);
          a = 0.97;
          vec3 col = uTint * (0.85 + 0.25 * w);
          float ndl = dot(normalize(vN), uSun);
          gl_FragColor = vec4(col * smoothstep(-0.1, 0.6, ndl) * uSunI, a);
        } else {
          vec3 q = p * 5.0 + vec3(uTime * 0.000004, 0.0, 0.0);
          float w = fbm3(q + fbm3(q * 0.7, 3) * 0.8, 6);
          float lat = abs(p.y);
          float cover = 0.2 + 0.12 * sin(lat * 9.0);
          a = smoothstep(cover, cover + 0.22, w) * 0.95;
          float fine = snoise(p * 260.0) * 0.08 + snoise(p * 1400.0) * 0.05;
          a = clamp(a + fine * a, 0.0, 1.0);
          float ndl = dot(normalize(vN), uSun);
          vec3 sunc = mix(vec3(1.0, 0.45, 0.2), vec3(1.0), smoothstep(-0.05, 0.35, ndl));
          vec3 col = sunc * smoothstep(-0.12, 0.25, ndl) * (0.85 + 0.15 * w);
          // from below: grazing fade
          if (uInside > 0.5) { a *= smoothstep(0.0, 0.25, abs(dot(normalize(vW), normalize(vN)))); col *= 0.8; }
          gl_FragColor = vec4(col * uSunI, a);
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function cy(i){return new ye({uniforms:{...i.atmoU,uSamples:{value:10}},transparent:!0,depthWrite:!1,side:Ne,blending:Wl,blendSrc:ql,blendDst:Tr,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vW;
void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${gh}
      uniform int uSamples;
      varying vec3 vW;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 rd = normalize(vW);
        vec3 T;
        vec3 c = aScatter(-uAPlanet, rd, 1e20, uSamples, T);
        float a = 1.0 - (T.r + T.g + T.b) / 3.0;
        gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function ly(i){return new ye({uniforms:{uTime:i.timeU},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${gi}
      uniform float uTime; varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 p = normalize(vP);
        float g = fbm3(p * 40.0 + vec3(uTime * 0.0003), 4) * 0.5 + 0.5;
        float s = snoise(p * 6.0 + vec3(uTime * 0.00005));
        float mu = max(dot(normalize(vN), normalize(vV)), 0.0);
        float limb = pow(mu, 0.45);
        vec3 col = mix(vec3(1.0, 0.55, 0.2), vec3(1.0, 0.95, 0.85), limb) * (0.8 + 0.35 * g) * (1.0 - 0.2 * smoothstep(0.5, 0.9, s));
        gl_FragColor = vec4(col * 40.0, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function hy(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,250,235,1)"),e.addColorStop(.08,"rgba(255,240,210,0.85)"),e.addColorStop(.25,"rgba(255,200,140,0.25)"),e.addColorStop(.6,"rgba(255,170,110,0.05)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);let n=new mn(i);return n.colorSpace=Ee,n}var xo=class{constructor(t,e){this.body=t,this.group=new Dt,e.add(this.group),this.sunDirU={value:new P(1,0,0)},this.sunIU={value:3},this.timeU={value:0},this.planetPosU={value:new P},this.sunTCamU={value:new P(1,1,1)},this.atmoU=Fd(),this.atmoU.uAPlanet.value=this.planetPosU.value,this.atmoU.uASun.value=this.sunDirU.value,this.atmoU.uABetaR.value=new P,this.atmoU.uABetaM.value=new P;let n=t.atmo,s=Jx[t.id];if(n&&s){let r=n.H,a=n.H*s.hm;this.atmoU.uAR.value=t.R,this.atmoU.uARA.value=t.R+n.h,this.atmoU.uAHR.value=r,this.atmoU.uAHM.value=a,this.atmoU.uABetaR.value.set(s.tauR[0]/r,s.tauR[1]/r,s.tauR[2]/r),this.atmoU.uABetaM.value.set(s.tauM[0]/a,s.tauM[1]/a,s.tauM[2]/a),this.atmoU.uAMieG.value=s.g,this.atmoU.uAOn.value=1}else this.atmoU.uAR.value=t.R,this.atmoU.uARA.value=t.R*1.01,this.atmoU.uAHR.value=1e3,this.atmoU.uAHM.value=1e3;if(t.type==="rocky")this.terrain=new vh(t,this),this.group.add(this.terrain.group);else if(t.type==="gas"){if(this.sphere=new kt(new Ce(t.R,128,64),ry(t.id,this)),this.group.add(this.sphere),t.rings||t.id==="uranus"){let r=new so(t.R*1.2,t.R*2.4,256,1);this.ring=new kt(r,ay(t.id,this,t.R)),this.ring.rotation.x=-Math.PI/2+(t.id==="saturn"?.45:1.45),this.group.add(this.ring)}}else t.type==="star"&&(this.sphere=new kt(new Ce(t.R,96,48),ly(this)),this.group.add(this.sphere),this.glow=new ks(new Qi({map:hy(),blending:Ln,depthWrite:!1,depthTest:!0,transparent:!0})),this.group.add(this.glow));if(n&&s&&(this.sky=new kt(new Ce(t.R+n.h,96,48),cy(this)),this.sky.renderOrder=5,this.group.add(this.sky)),t.id==="earth"||t.id==="venus"||t.id==="titan"){let r=t.id!=="earth",a=t.id==="earth"?7500:t.atmo.h*.55;this.clouds=new kt(new Ce(t.R+a,160,80),oy(t.id,this,r)),this.clouds.renderOrder=4,this.cloudH=a,this.group.add(this.clouds)}}update(t,e,n,s,r,a,o){this.planetPosU.value.set(t.x,t.y,t.z),this.sunDirU.value.set(e.x,e.y,e.z),this.sunIU.value=n,this.atmoU.uASunI.value=n*7.5,this.timeU.value=s;let c=Math.hypot(t.x,t.y,t.z),l=this.body.R/Math.max(c,1);if(this.group.visible=l>2e-5||this.body.type==="star",!!this.group.visible){if(this.terrain&&(this.terrain.quality=o,this.terrain.group.position.set(0,0,0),this.terrain.update(a,t,l>.002?r:r*.2)),this.sphere&&this.sphere.position.set(t.x,t.y,t.z),this.ring&&this.ring.position.set(t.x,t.y,t.z),this.sky&&this.sky.position.set(t.x,t.y,t.z),this.clouds){this.clouds.position.set(t.x,t.y,t.z),this.clouds.rotation.y=s*2e-6;let h=Math.hypot(a.x,a.y,a.z)-this.body.R;this.clouds.material.uniforms.uInside.value=h<this.cloudH?1:0,this.body.id!=="earth"&&(this.clouds.visible=h>this.cloudH)}if(this.glow){this.glow.position.set(t.x,t.y,t.z);let h=Math.max(this.body.R*9,c*.06);this.glow.scale.set(h,h,1)}}}};var xh=new P(.35,.82,-.45).normalize(),uy=new P(.88,-.1,.46).normalize(),yo=class{constructor(t){this.group=new Dt,this.group.renderOrder=-10,t.add(this.group),this.fade={value:1};let e=9e3,n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e),a=12345,o=()=>(a=a*16807%2147483647,a/2147483647),c=new P;for(let h=0;h<e;h++){do c.set(o()*2-1,o()*2-1,o()*2-1);while(c.lengthSq()>1||c.lengthSq()<.01);if(c.normalize(),o()<.45){let m=c.dot(xh);c.addScaledVector(xh,-m*.85).normalize()}let d=1e12;n[h*3]=c.x*d,n[h*3+1]=c.y*d,n[h*3+2]=c.z*d;let f=Math.pow(o(),3.2);r[h]=1+f*4.5;let u=o(),g;u<.12?g=[.62,.72,1]:u<.35?g=[.85,.9,1]:u<.7?g=[1,.98,.92]:u<.9?g=[1,.85,.65]:g=[1,.68,.48];let v=.35+f*2.2;s[h*3]=g[0]*v,s[h*3+1]=g[1]*v,s[h*3+2]=g[2]*v}let l=new de;l.setAttribute("position",new re(n,3)),l.setAttribute("color",new re(s,3)),l.setAttribute("size",new re(r,1)),this.starMat=new ye({uniforms:{uFade:this.fade,uPR:{value:1}},transparent:!0,depthWrite:!1,blending:Ln,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
attribute float size; attribute vec3 color; varying vec3 vC; uniform float uPR;
void main(){ vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; gl_PointSize = size * uPR;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 vC; uniform float uFade;
void main(){
#include <logdepthbuf_fragment>
 vec2 d = gl_PointCoord - 0.5; float r = length(d); float a = smoothstep(0.5, 0.0, r); a = a * a; gl_FragColor = vec4(vC * a * uFade, 1.0);
}`}),this.stars=new Gs(l,this.starMat),this.stars.frustumCulled=!1,this.group.add(this.stars),this.mwMat=new ye({uniforms:{uFade:this.fade,uPole:{value:xh},uCenter:{value:uy}},side:Ne,depthWrite:!1,transparent:!0,blending:Ln,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vD;
void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${gi}
        uniform float uFade; uniform vec3 uPole, uCenter; varying vec3 vD;
        void main(){
          #include <logdepthbuf_fragment>
          vec3 d = normalize(vD);
          float lat = dot(d, uPole);
          float band = exp(-lat * lat / 0.018);
          float core = pow(max(dot(d, uCenter), 0.0), 6.0);
          float n = fbm3(d * 6.0, 5) * 0.5 + 0.5;
          float dust = smoothstep(0.35, 0.75, fbm3(d * 11.0 + 3.0, 4) * 0.5 + 0.5) * exp(-lat * lat / 0.002);
          float I = band * (0.35 + 0.65 * n) * (1.0 + core * 2.5) * (1.0 - dust * 0.75);
          vec3 c = mix(vec3(0.75, 0.8, 1.0), vec3(1.0, 0.86, 0.68), core + 0.3) * I * 0.055;
          // faint coloured nebulae
          float neb = smoothstep(0.55, 0.9, fbm3(d * 2.5 + 11.0, 4) * 0.5 + 0.5);
          c += vec3(0.5, 0.15, 0.35) * neb * 0.012 + vec3(0.1, 0.25, 0.5) * smoothstep(0.6, 0.95, fbm3(d * 3.1 - 5.0, 3) * 0.5 + 0.5) * 0.01;
          gl_FragColor = vec4(c * uFade, 1.0);
        }`}),this.mw=new kt(new Ce(12e11,64,32),this.mwMat),this.mw.frustumCulled=!1,this.group.add(this.mw),this.stars.renderOrder=-9,this.mw.renderOrder=-10}setPixelRatio(t){this.starMat.uniforms.uPR.value=t}};var Qs={core:0,upper:39.5,lander:56,capsule:61.6};function kr(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new mn(s);return n&&(r.colorSpace=Ee),r.anisotropy=4,r}function yh({text:i="",soot:t=0,band:e=null,rollMarks:n=!1,flagSide:s=!1}){return kr(1024,2048,(r,a,o)=>{r.fillStyle="#f4f4f1",r.fillRect(0,0,a,o);for(let c=0;c<16;c++)r.fillStyle=`rgba(0,0,0,${.012+c%3*.006})`,r.fillRect(c*a/16,0,a/16,o);r.strokeStyle="rgba(80,80,80,0.28)",r.lineWidth=3;for(let c=1;c<10;c++)r.beginPath(),r.moveTo(0,c*o/10),r.lineTo(a,c*o/10),r.stroke();r.strokeStyle="rgba(80,80,80,0.12)",r.lineWidth=2;for(let c=0;c<8;c++)r.beginPath(),r.moveTo(c*a/8,0),r.lineTo(c*a/8,o),r.stroke();r.fillStyle="rgba(90,90,90,0.25)";for(let c=1;c<10;c++)for(let l=0;l<64;l++)r.fillRect(l*a/64,c*o/10-8,3,3);if(e&&(r.fillStyle=e.color,r.fillRect(0,e.y0*o,a,(e.y1-e.y0)*o)),n){r.fillStyle="#151515";for(let c=0;c<4;c++)r.fillRect(c*a/4,.06*o,a/8,.05*o)}if(i&&(r.save(),r.translate(a*.25,o*.55),r.rotate(-Math.PI/2),r.fillStyle="#16243f",r.font=`900 ${Math.round(a*.085)}px Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(i,0,0),r.restore(),r.save(),r.translate(a*.75,o*.3),r.fillStyle="#16243f",r.beginPath(),r.arc(0,0,a*.06,0,Math.PI*2),r.fill(),r.strokeStyle="#f0b429",r.lineWidth=8,r.beginPath(),r.ellipse(0,0,a*.075,a*.03,-.5,0,Math.PI*2),r.stroke(),r.fillStyle="#ffffff",r.beginPath(),r.arc(a*.02,-a*.015,a*.012,0,Math.PI*2),r.fill(),r.restore()),s){let c=a*.7,l=o*.5,h=a*.12,d=h*.6;r.fillStyle="#006a4e",r.fillRect(c,l,h,d),r.fillStyle="#f42a41",r.beginPath(),r.arc(c+h*.45,l+d/2,d*.33,0,Math.PI*2),r.fill()}if(t>0){let c=r.createLinearGradient(0,o,0,o*(1-.35*t));c.addColorStop(0,`rgba(40,30,20,${.6*t})`),c.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=c,r.fillRect(0,o*(1-.35*t),a,o*.35*t)}})}function dy(){let t=kr(512,512,n=>{let s=n.createImageData(512,512);for(let r=0;r<262144;r++){let a=.75+.25*Math.random();s.data[r*4]=230*a,s.data[r*4+1]=175*a,s.data[r*4+2]=70*a,s.data[r*4+3]=255}n.putImageData(s,0,0);for(let r=0;r<400;r++){n.strokeStyle=`rgba(${Math.random()<.5?"255,230,160":"120,80,20"},0.25)`,n.lineWidth=1+Math.random()*3,n.beginPath();let a=Math.random()*512,o=Math.random()*512;n.moveTo(a,o),n.lineTo(a+(Math.random()-.5)*80,o+(Math.random()-.5)*80),n.stroke()}}),e=kr(512,512,n=>{let s=n.createImageData(512,512);for(let r=0;r<512*512;r++)s.data[r*4]=128+(Math.random()-.5)*90,s.data[r*4+1]=128+(Math.random()-.5)*90,s.data[r*4+2]=255,s.data[r*4+3]=255;n.putImageData(s,0,0)},!1);return t.wrapS=t.wrapT=e.wrapS=e.wrapT=oi,t.repeat.set(3,2),e.repeat.set(3,2),{col:t,nrm:e}}function fy(){return kr(1024,512,(i,t,e)=>{i.fillStyle="#c9ccd0",i.fillRect(0,0,t,e),i.strokeStyle="rgba(40,40,45,0.35)",i.lineWidth=2;for(let n=0;n<24;n++)i.beginPath(),i.moveTo(n*t/24,0),i.lineTo(n*t/24,e),i.stroke();for(let n=1;n<6;n++)i.beginPath(),i.moveTo(0,n*e/6),i.lineTo(t,n*e/6),i.stroke();i.fillStyle="#0d1420";for(let n of[.1,.35,.6,.85])i.beginPath(),i.roundRect(n*t-30,e*.32,60,70,12),i.fill(),i.strokeStyle="#5a5f66",i.lineWidth=6,i.stroke();i.strokeStyle="#3d4248",i.lineWidth=5,i.strokeRect(t*.45,e*.55,t*.1,e*.3),i.fillStyle="#16243f",i.font="700 40px Arial",i.fillText("OV-1",t*.2,e*.85)})}function py(){return kr(512,256,(i,t,e)=>{for(let n=0;n<16;n++)i.fillStyle=n%2?"#f5f5f0":"#ff6a13",i.fillRect(n*t/16,0,t/16,e);i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(0,e*.9,t,e*.1)})}function Od(i,t,e,n=32){let s=[];for(let a=0;a<=16;a++){let o=a/16,c=i+(t-i)*Math.pow(o,.62);s.push(new ht(c,-o*e))}return new ji(s,n)}function Bd(i,t=48){return new ji(i.map(([e,n])=>new ht(e,n)),t)}var Hr=class{constructor(){this.root=new Dt,this.stack=new Dt,this.root.add(this.stack),this.parts={},this.plumes=[],this.time=0,this.buildMaterials(),this.build()}buildMaterials(){let t=dy();this.M={coreWhite:new Xt({map:yh({text:"ORBIT VOYAGER",soot:.8,rollMarks:!0,flagSide:!0}),roughness:.42,metalness:.05}),upperWhite:new Xt({map:yh({text:"OV",band:{color:"#16243f",y0:0,y1:.07}}),roughness:.42,metalness:.05}),boosterWhite:new Xt({map:yh({soot:.9,band:{color:"#1a1a1a",y0:0,y1:.05},rollMarks:!0}),roughness:.45,metalness:.05}),white:new Xt({color:15921902,roughness:.45,metalness:.05}),black:new Xt({color:1776670,roughness:.55,metalness:.2}),carbon:new Xt({color:2763824,roughness:.35,metalness:.4}),nozzle:new Xt({color:7169372,roughness:.32,metalness:.92,side:Ie}),nozzleVac:new Xt({color:3814962,roughness:.3,metalness:.9,side:Ie}),steel:new Xt({color:12106944,roughness:.3,metalness:.9}),silver:new Xt({color:14080476,roughness:.22,metalness:.95}),foil:new Xt({map:t.col,normalMap:t.nrm,normalScale:new ht(.6,.6),roughness:.32,metalness:.85}),capsule:new Xt({map:fy(),roughness:.3,metalness:.75}),shield:new Xt({color:5915440,roughness:.92,metalness:0}),chute:new Xt({map:py(),roughness:.85,side:Ie}),grid:new Xt({color:10132120,roughness:.4,metalness:.8})}}add(t,e,n,s=0,r=0,a=0){let o=new kt(e,n);return o.position.set(r,s,a),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}build(){let t=this.M,e=new Dt;e.name="core";let n=2.3;this.add(e,new Jt(n,n,35.8,64,1,!1),t.coreWhite,3.2+35.8/2),this.add(e,new Jt(n*1.005,n*1.005,5.5,64,1,!0),t.black,39+2.75),this.add(e,new Jt(n*1.01,n*1.03,1.8,64),t.black,1.6+.9),this.add(e,new Jt(n*.98,n*.98,.15,48),t.steel,1.62),this.add(e,new Jt(.18,.18,34,12),t.white,3.3+17,n+.05,0);let s=[],r=(w,R,b,S,C,D,F,H,Z=t.nozzle)=>{let X=this.add(w,Od(C,D,F),Z,S,R,b);return this.add(w,new Jt(C*1.25,C*1.4,.5,16),t.steel,S+.25,R,b),H.push({x:R,z:b,y:S-F,r:D}),X};r(e,0,0,1.75,.22,.5,1.7,s);for(let w=0;w<8;w++){let R=w/8*Math.PI*2;r(e,Math.cos(R)*1.5,Math.sin(R)*1.5,1.75,.22,.5,1.7,s)}for(let w=0;w<4;w++){let R=w/4*Math.PI*2+Math.PI/4,b=this.add(e,new Te(.7,9.5,.28),t.carbon,2.5+4.75,Math.cos(R)*(n+.15),Math.sin(R)*(n+.15));b.rotation.y=-R+Math.PI/2}for(let w=0;w<4;w++){let R=w/4*Math.PI*2,b=new Dt,S=this.add(b,new Te(1.4,1.6,.12),t.grid,0);for(let C=-2;C<=2;C++)this.add(b,new Te(1.35,.04,.16),t.black,C*.3),this.add(b,new Te(.04,1.55,.16),t.black,0,C*.27);S.visible=!0,b.position.set(Math.cos(R)*(n+.12),42.6,Math.sin(R)*(n+.12)),b.rotation.y=-R+Math.PI/2,e.add(b)}this.stack.add(e),this.parts.core=e;let a=new Dt;a.name="boosters";let o=[];this.boosterGroups=[];for(let w of[-1,1]){let R=new Dt,b=1.5,S=w*(n+b+.25);this.add(R,new Jt(b,b,29.5,48),t.boosterWhite,2.5+14.75,S),this.add(R,Bd([[.001,4.5],[.35,4.3],[.8,3.6],[1.2,2.4],[1.45,1],[b,0]]),t.white,32,S),this.add(R,new Jt(b*1.02,b*1.05,1.2,48),t.black,1.9,S);for(let C=0;C<3;C++){let D=C/3*Math.PI*2+.5;r(R,S+Math.cos(D)*.75,Math.sin(D)*.75,1.5,.18,.42,1.4,o)}for(let C of[6,30]){let D=this.add(R,new Jt(.12,.12,.6,8),t.steel,C,w*(n+.15));D.rotation.z=Math.PI/2}a.add(R),this.boosterGroups.push(R)}this.stack.add(a),this.parts.boosters=a;let c=new Dt;c.name="upper";let l=[];r(c,0,0,44,.35,1.3,4.3,l,t.nozzleVac),this.add(c,new Jt(n,n,11.5,64),t.upperWhite,44.5+5.75),this.add(c,new Jt(n*.9,n,.6,64),t.black,44.4);for(let w=0;w<6;w++){let R=w/6*Math.PI*2;this.add(c,new Jt(.08,.08,1.2,8),t.steel,44,Math.cos(R)*.6,Math.sin(R)*.6)}this.stack.add(c),this.parts.upper=c;let h=new Dt;h.name="fairing",this.petals=[];for(let w=0;w<4;w++){let R=new Dt;R.position.y=56;let b=this.add(R,new Jt(2.07,2.3,5.6,24,1,!0,w*Math.PI/2+.01,Math.PI/2-.02),t.white,2.8);b.material=t.white;let S=this.add(R,new Te(.06,5.6,.1),t.black,2.8,Math.cos(-w*Math.PI/2)*2.19,Math.sin(-w*Math.PI/2)*2.19);S.visible=!0,R.userData.angle=w*Math.PI/2+Math.PI/4,h.add(R),this.petals.push(R)}this.stack.add(h),this.parts.fairing=h,t.white.side=Ie;let d=new Dt;d.name="lander";let f=[];r(d,0,0,57.3,.25,.68,1.2,f,t.nozzleVac);let u=this.add(d,new Jt(1.75,1.75,3.3,8),t.foil,57.1+1.65);u.rotation.y=Math.PI/8,this.add(d,new Jt(1.6,1.75,.3,8),t.silver,60.55),this.add(d,new Jt(1,1.1,.9,32),t.silver,61.15);for(let w=0;w<4;w++){let R=w/4*Math.PI*2+Math.PI/4;this.add(d,new Ce(.55,20,14),t.silver,58.8,Math.cos(R)*1.45,Math.sin(R)*1.45)}for(let w=0;w<4;w++){let R=w/4*Math.PI*2,b=new Dt;b.position.set(Math.cos(R)*1.85,60,Math.sin(R)*1.85),this.add(b,new Te(.3,.3,.3),t.steel,0);for(let[S,C]of[[.25,0],[-.25,0],[0,.25],[0,-.25]]){let D=this.add(b,new Ws(.07,.2,8),t.black,C,S,0);D.rotation.z=S>0?-Math.PI/2:S<0?Math.PI/2:C<0?Math.PI:0}b.rotation.y=-R,d.add(b)}let g=this.add(d,new Jt(.03,.03,1,6),t.steel,61,1.2,.6),v=this.add(d,new Ce(.35,16,8,0,Math.PI*2,0,.9),t.silver,61.55,1.2,.6);v.rotation.x=Math.PI*.85,this.legs=[];for(let w=0;w<4;w++){let R=w/4*Math.PI*2+Math.PI/4,b=new Dt;b.position.set(Math.cos(R)*1.7,59.6,Math.sin(R)*1.7),b.rotation.y=-R;let S=new Dt;b.add(S);let C=Math.hypot(1.6,3.6),D=this.add(S,new Jt(.09,.11,C,10),t.steel,0);D.position.set(.8,-1.8,0),D.rotation.z=Math.atan2(1.6,3.6);let F=this.add(S,new Jt(.42,.48,.14,20),t.silver,-3.55,1.6,0);F.visible=!0;let H=this.add(S,new Jt(.05,.05,2,8),t.steel,-2.2,.75,0);H.rotation.z=Math.PI/2-.35,b.userData.leg=S,d.add(b),this.legs.push(S)}this.legDeploy=0,this.setLegs(0),this.stack.add(d),this.parts.lander=d;let m=new Dt;m.name="capsule";let p=this.add(m,new Ce(5,48,8,0,Math.PI*2,Math.PI-.41,.41),t.shield,66.45);p.scale.set(1,.18,1),p.position.y=61.6+5*.18*Math.cos(.41)*0+.85,this.add(m,new Jt(2,2,.25,48),t.shield,61.72),this.add(m,new Jt(.72,2,3,48),t.capsule,61.85+1.5),this.add(m,new Jt(.6,.72,.9,32),t.silver,64.85+.45),this.add(m,new Ws(.22,.4,16),t.steel,65.95);for(let w=0;w<4;w++){let R=w/4*Math.PI*2+.3,b=this.add(m,new Te(.28,.4,.15),t.black,63.9,Math.cos(R)*1.2,Math.sin(R)*1.2);b.rotation.y=-R}this.stack.add(m),this.parts.capsule=m;let y=new Dt;y.name="les",this.add(y,new Jt(.8,2.07,3.15,48,1,!0),t.white,61.85+1.575),this.add(y,new Jt(.66,.8,.95,32),t.white,65+.475);let M=t.steel,_=65.95,I=69.9;for(let w=0;w<4;w++){let R=w/4*Math.PI*2+Math.PI/4,b=Math.cos(R)*.62,S=Math.sin(R)*.62,C=Math.cos(R)*.26,D=Math.sin(R)*.26,F=Math.hypot(C-b,I-_,D-S),H=this.add(y,new Jt(.045,.045,F,6),M,(_+I)/2,(b+C)/2,(S+D)/2);H.lookAt(new P(C,I,D).add(new P(0,0,0))),H.quaternion.setFromUnitVectors(new P(0,1,0),new P(C-b,I-_,D-S).normalize())}for(let w=1;w<4;w++){let R=_+(I-_)*w/4,b=.62+(.26-.62)*w/4,S=this.add(y,new qs(b,.03,6,4),M,R);S.rotation.x=Math.PI/2,S.rotation.z=Math.PI/4}this.add(y,new Jt(.33,.33,3.5,24),t.white,I+1.75),this.add(y,new Ws(.33,1.4,24),t.black,I+3.5+.7),this.add(y,new Jt(.36,.33,.4,24),t.black,I+.2);for(let w=0;w<4;w++){let R=w/4*Math.PI*2,b=this.add(y,Od(.06,.13,.35,12),t.nozzle,I+.15,Math.cos(R)*.3,Math.sin(R)*.3);b.rotation.z=Math.cos(R)*.5,b.rotation.x=-Math.sin(R)*.5}this.stack.add(y),this.parts.les=y,this.chutes=this.buildChutes(),this.chutes.visible=!1,this.root.add(this.chutes),this.plumeGroups={core:this.makePlumes(s,"kero",1),boosters:this.makePlumes(o,"kero",.85),upper:this.makePlumes(l,"vac",1),lander:this.makePlumes(f,"vac",.6)},e.add(this.plumeGroups.core),a.add(this.plumeGroups.boosters),c.add(this.plumeGroups.upper),d.add(this.plumeGroups.lander),this.nozzles={core:s,boosters:o,upper:l,lander:f};let T=[];for(let w=0;w<=20;w++){let R=w/20;T.push(new ht(2.2+2.6*Math.pow(R,.6),-.8+R*16))}this.plasmaMat=new ye({uniforms:{uI:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:Ln,side:Ie,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying float vY; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ vY = (position.y + 0.8) / 16.0; vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = normalize(-wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${gi}
uniform float uI, uTime; varying float vY; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){
          #include <logdepthbuf_fragment>
          float rim = 1.0 - abs(dot(normalize(vN), vV));
          float n = snoise(vec3(vP.x * 0.6, vP.y * 0.25 - uTime * 9.0, vP.z * 0.6)) * 0.5 + 0.5;
          float a = pow(1.0 - vY, 2.6) * (0.15 + 0.85 * rim * rim) * (0.5 + 0.7 * n) * uI * 0.55;
          vec3 c = mix(vec3(1.0, 0.95, 0.8), vec3(1.0, 0.35, 0.1), smoothstep(0.0, 0.35, vY));
          c = mix(c, vec3(0.9, 0.3, 0.9), smoothstep(0.5, 1.0, vY) * 0.4);
          gl_FragColor = vec4(c * a * 2.5, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.plasma=new kt(new ji(T,40),this.plasmaMat),this.plasma.visible=!1,this.plasma.frustumCulled=!1,this.plasma.renderOrder=21,this.root.add(this.plasma),this.plasmaGlow=new kt(new Ce(2.6,24,12),new Ii({color:16756848,transparent:!0,opacity:0,blending:Ln,depthWrite:!1})),this.plasmaGlow.scale.set(1,.35,1),this.plasma.add(this.plasmaGlow),this.engineLight=new co(16754784,0,400,1.6),this.root.add(this.engineLight)}buildChutes(){let t=new Dt,e=Bd(Array.from({length:14},(r,a)=>{let c=a/13*Math.PI*.42;return[Math.sin(c)*9+.01,Math.cos(c)*4-4]}),32),n=[];this.canopies=[];for(let r=0;r<3;r++){let a=r/3*Math.PI*2,o=new Dt,c=Math.cos(a)*9,l=Math.sin(a)*9;o.position.set(c,38,l),o.rotation.z=-Math.cos(a)*.22,o.rotation.x=Math.sin(a)*.22;let h=new kt(e,this.M.chute);h.castShadow=!0,o.add(h),t.add(o),this.canopies.push(o);for(let d=0;d<12;d++){let f=d/12*Math.PI*2,u=new P(Math.cos(f)*8.7,-2.6,Math.sin(f)*8.7).applyEuler(o.rotation).add(o.position);n.push(0,0,0,u.x,u.y,u.z)}}let s=new de;return s.setAttribute("position",new te(n,3)),t.add(new Vs(s,new ui({color:14540253,transparent:!0,opacity:.7}))),t}makePlumes(t,e,n){let s=new Dt,r=new Jt(1,1,1,24,24,!0);r.translate(0,-.5,0);for(let a of t)for(let o of[0,1]){let c=new ye({uniforms:{uThr:{value:0},uP:{value:1},uTime:{value:0},uR0:{value:a.r*(o?.55:.95)},uLen:{value:10},uKind:{value:e==="kero"?0:1},uLayer:{value:o}},transparent:!0,depthWrite:!1,blending:Ln,side:Ie,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
            uniform float uR0, uLen, uP, uThr; varying float vS; varying vec3 vN; varying vec3 vV;
            void main(){
              float s = -position.y; vS = s;
              float expand = mix(3.2, 0.35, uP);
              float r = uR0 * (1.0 + s * expand * (0.6 + 0.4 * uThr)) * (0.7 + 0.3 * uThr);
              if (uP > 0.6) r *= 1.0 - 0.18 * sin(s * 20.0) * (uP - 0.6);
              vec3 p = vec3(position.x * r, -s * uLen, position.z * r);
              vec4 wp = modelMatrix * vec4(p, 1.0);
              vN = normalize(mat3(modelMatrix) * vec3(position.x, 0.0, position.z));
              vV = normalize(-wp.xyz);
              gl_Position = projectionMatrix * viewMatrix * wp;
              #include <logdepthbuf_vertex>
            }`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${gi}
            uniform float uThr, uP, uTime, uKind, uLayer, uLen; varying float vS; varying vec3 vN; varying vec3 vV;
            void main(){
              #include <logdepthbuf_fragment>
              float edge = pow(abs(dot(normalize(vN), vV)), 1.3);
              float fall = pow(1.0 - vS, uKind > 0.5 ? 1.6 : 2.2);
              float diamonds = 1.0;
              if (uKind < 0.5 && uP > 0.25) diamonds = 0.65 + 0.35 * pow(abs(cos(vS * uLen * 0.42)), 6.0) * uP + 0.2;
              float flick = 0.85 + 0.15 * snoise(vec3(vS * 6.0 - uTime * 18.0, uTime * 5.0, uLayer));
              vec3 core = uKind < 0.5 ? vec3(1.0, 0.92, 0.75) : vec3(0.75, 0.85, 1.0);
              vec3 outer = uKind < 0.5 ? vec3(1.0, 0.45, 0.12) : vec3(0.35, 0.5, 1.0);
              vec3 col = mix(core, outer, smoothstep(0.0, 0.5, vS) * (1.0 - uLayer * 0.7));
              float I = edge * fall * diamonds * flick * uThr * (uLayer > 0.5 ? 2.2 : 1.0);
              if (uKind > 0.5) I *= 0.45 + 0.4 * uP;
              if (uLayer > 0.5) I *= 1.0 - smoothstep(0.15, 0.45, vS);
              gl_FragColor = vec4(col * I * 2.2, 1.0);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`}),l=new kt(r,c);l.position.set(a.x,a.y,a.z),l.frustumCulled=!1,l.renderOrder=20,s.add(l),this.plumes.push(l)}return s.visible=!1,s}setLegs(t){this.legDeploy=t;for(let e of this.legs)e.rotation.z=-(1-t)*.45,e.position.y=(1-t)*.15}sync(t,e,n){this.time+=e;let s=t.parts;for(let g of["core","boosters","upper","fairing","lander","capsule","les"])this.parts[g]&&(this.parts[g].visible=!!s[g].attached&&this.parts[g].parent===this.stack);let r=Qs.capsule;s.core.attached?r=Qs.core:s.upper.attached?r=Qs.upper:s.lander.attached&&(r=Qs.lander),this.stack.position.y=-r,this.bottom=r;let a=s.lander.legs?1:0;Math.abs(this.legDeploy-a)>.001&&this.setLegs(this.legDeploy+Math.sign(a-this.legDeploy)*Math.min(Math.abs(a-this.legDeploy),e*.5));let o=t.activeStageKey(),c=t.throttle,l=g=>o===g&&s[g].lit&&c>0&&(s[g].fuel>0||t.unlimitedFuel),h=(g,v,m)=>{if(g.visible=v,!!v)for(let p of g.children){let y=p.material.uniforms;y.uThr.value=c,y.uP.value=n,y.uTime.value=this.time,y.uLen.value=m*(.5+.5*c)*(1+(1-n)*1.6)}};h(this.plumeGroups.core,l("core"),22),h(this.plumeGroups.boosters,o==="core"&&s.boosters.attached&&s.boosters.lit&&c>0&&s.boosters.fuel>0,18),h(this.plumeGroups.upper,l("upper"),26),h(this.plumeGroups.lander,l("lander"),9);let d=l("core")||l("upper")||l("lander");this.engineLight.intensity=d?(l("core")?9e3:1500)*c*(.85+Math.random()*.3):0,this.engineLight.position.set(0,-4,0);let f=Br.smoothstep(t.heat||0,15e5,16e6);if(this.plasma.visible=f>.01,this.plasma.visible){let g=new P(t.v.x,t.v.y,t.v.z).normalize().applyQuaternion(t.q.clone().invert());this.plasma.quaternion.setFromUnitVectors(new P(0,1,0),g.negate()),this.plasma.position.set(0,.2,0),this.plasmaMat.uniforms.uI.value=f*(.85+Math.random()*.3),this.plasmaMat.uniforms.uTime.value=this.time,this.plasmaGlow.material.opacity=f*.6}let u=t.chutesOn();if(this.chutes.visible=u,u){let g=t.chuteOpen||0,v=s.lander.attached?1.35:1,m=(s.capsule.attached?65.9:61.6)-r;this.chutes.position.set(0,m,0);let p=v*(.15+.85*g);this.chutes.scale.set(p,v*(.5+.5*g),p)}}detach(t){let e=this.parts[t];if(!e||e.parent!==this.stack)return null;let n=new Dt;return n.add(e),e.position.y=-(t==="boosters"||t==="core"?0:t==="upper"?Qs.upper:t==="lander"?Qs.lander:0),e.visible=!0,this.plumeGroups[t]&&(this.plumeGroups[t].visible=!1),n}activeNozzles(t){let e=t.activeStageKey(),n=[];if(!e)return n;let s=-this.bottom;for(let r of this.nozzles[e]||[])n.push({x:r.x,y:r.y+s,z:r.z,r:r.r});if(e==="core"&&t.parts.boosters.attached)for(let r of this.nozzles.boosters)n.push({x:r.x,y:r.y+s,z:r.z,r:r.r});return n}};function my(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.fillStyle="#9b9a95",t.fillRect(0,0,512,512);for(let s=0;s<3e3;s++){t.fillStyle=`rgba(${Math.random()<.5?"60,60,55":"200,200,195"},${Math.random()*.12})`;let r=2+Math.random()*14;t.fillRect(Math.random()*512,Math.random()*512,r,r)}t.strokeStyle="rgba(50,50,50,0.35)",t.lineWidth=2;for(let s=0;s<=8;s++)t.beginPath(),t.moveTo(s*64,0),t.lineTo(s*64,512),t.stroke(),t.beginPath(),t.moveTo(0,s*64),t.lineTo(512,s*64),t.stroke();let e=t.createRadialGradient(256,256,10,256,256,200);e.addColorStop(0,"rgba(30,25,20,0.55)"),e.addColorStop(1,"rgba(30,25,20,0)"),t.fillStyle=e,t.fillRect(0,0,512,512);let n=new mn(i);return n.colorSpace=Ee,n.wrapS=n.wrapT=oi,n.anisotropy=8,n}var _o=class{constructor(){this.group=new Dt;let t=this.group,e={concrete:new Xt({map:my(),roughness:.95}),dark:new Xt({color:2828840,roughness:.95}),steel:new Xt({color:9146259,roughness:.5,metalness:.7}),red:new Xt({color:11024427,roughness:.6,metalness:.3}),white:new Xt({color:15329764,roughness:.6}),building:new Xt({color:14211282,roughness:.8}),asphalt:new Xt({color:3487290,roughness:.95}),light:new Xt({color:16777215,emissive:16773840,emissiveIntensity:0})};this.M=e;let n=(C,D,F,H,Z,X,st)=>{let k=new kt(new Te(C,D,F),H);return k.position.set(Z,X,st),k.castShadow=!0,k.receiveShadow=!0,t.add(k),k};n(150,4,150,e.concrete,0,-2,0).material.map.repeat.set(1,1),n(12,.3,70,e.dark,0,.05,-45),n(160,.2,10,e.asphalt,0,.02,95),n(10,.2,400,e.asphalt,70,.02,280);let r=9.5;n(18,1.4,5.5,e.steel,0,r-.7,5.25),n(18,1.4,5.5,e.steel,0,r-.7,-5.25),n(3.3,1.4,5,e.steel,7.35,r-.7,0),n(3.3,1.4,5,e.steel,-7.35,r-.7,0);for(let[C,D]of[[-7.5,-6.5],[7.5,-6.5],[-7.5,6.5],[7.5,6.5]])n(2.4,r-1.4,2.4,e.concrete,C,(r-1.4)/2,D);for(let C=0;C<6;C++){let D=C/6*Math.PI*2;n(.5,1.2,.5,e.dark,Math.cos(D)*2.6,r+.3,Math.sin(D)*2.6)}let a=[],o=0,c=15,l=8,h=90,d=[[-l/2,-l/2],[l/2,-l/2],[l/2,l/2],[-l/2,l/2]];for(let[C,D]of d)a.push([o+C,0,c+D,o+C,h,c+D,.5]);for(let C=0;C<=h;C+=5)for(let D=0;D<4;D++){let F=d[D],H=d[(D+1)%4];a.push([o+F[0],C,c+F[1],o+H[0],C,c+H[1],.3]),C<h&&a.push([o+F[0],C,c+F[1],o+H[0],C+5,c+H[1],.18])}let f=new Hs(new Te(1,1,1),e.red,a.length),u=new Qt,g=new we,v=new P(0,1,0),m=new P,p=new P,y=new P;a.forEach((C,D)=>{m.set(C[3]-C[0],C[4]-C[1],C[5]-C[2]);let F=m.length();m.normalize(),g.setFromUnitVectors(v,m),y.set((C[0]+C[3])/2,(C[1]+C[4])/2,(C[2]+C[5])/2),p.set(C[6],F,C[6]),u.compose(y,g,p),f.setMatrixAt(D,u)}),f.castShadow=!0,f.receiveShadow=!0,t.add(f),n(l+2,1.5,l+2,e.steel,o,h+.75,c);for(let C of[r+20,r+46,r+62])n(l+1,.4,l+1,e.steel,o,C,c);this.crewArm=new Dt,this.crewArm.position.set(o-2,r+63.6,c-l/2);let M=new kt(new Te(2.4,2.6,8.6),e.white);M.position.set(0,0,-4.3),M.castShadow=!0,this.crewArm.add(M);let _=new kt(new Te(3.2,3,2.6),e.white);_.position.set(0,0,-9),this.crewArm.add(_),t.add(this.crewArm),this.umbilicals=[];for(let C of[r+30,r+47]){let D=new Dt;D.position.set(o+2,C,c-l/2);let F=new kt(new Te(1,1,9.2),e.steel);F.position.set(0,0,-4.6),F.castShadow=!0,D.add(F),t.add(D),this.umbilicals.push(D)}let I=[];for(let[C,D]of[[-45,-45],[45,-45],[-45,45],[45,45]])n(1.2,120,1.2,e.steel,C,60,D),n(.3,8,.3,e.steel,C,124,D),I.push(C,124,D,0,0,0);I.length=0;let T=[[-45,-45],[45,-45],[45,45],[-45,45]];for(let C=0;C<4;C++){let D=T[C],F=T[(C+1)%4];for(let H=0;H<12;H++){let Z=H/12,X=(H+1)/12,st=k=>124-Math.sin(k*Math.PI)*14;I.push(D[0]+(F[0]-D[0])*Z,st(Z),D[1]+(F[1]-D[1])*Z,D[0]+(F[0]-D[0])*X,st(X),D[1]+(F[1]-D[1])*X)}}let w=new de;w.setAttribute("position",new te(I,3)),t.add(new Vs(w,new ui({color:3355443})));let R=new kt(new Jt(6,6,14,32),e.white);R.position.set(75,52,-40),R.castShadow=!0,t.add(R);for(let[C,D]of[[-4,-4],[4,-4],[4,4],[-4,4]])n(.8,45,.8,e.steel,75+C,22.5,-40+D);for(let[C,D]of[[-60,30],[-60,60]]){let F=new kt(new Ce(9,32,20),e.white);F.position.set(C,12,D),F.castShadow=!0,F.receiveShadow=!0,t.add(F),n(1,6,1,e.steel,C-5,3,D),n(1,6,1,e.steel,C+5,3,D),n(1,6,1,e.steel,C,3,D-5),n(1,6,1,e.steel,C,3,D+5)}let b=new kt(new Jt(.5,.5,60,12),e.steel);b.rotation.z=Math.PI/2,b.position.set(-30,1,45),t.add(b),this.lights=[];for(let[C,D]of[[-70,-70],[70,-70],[-70,70],[70,70]]){n(.8,40,.8,e.steel,C,20,D);let F=n(4,2,1,e.light,C*.95,40,D*.95);F.lookAt(0,30,0),this.lights.push(F)}let S=n(160,150,200,e.building,900,75,-700);S.castShadow=!1,n(2,130,40,e.dark,820,65,-700),n(60,25,120,e.building,990,12.5,-560),this.armRetract=0,this.umbRetract=0}update(t,e,n){let s=t!==null&&t<25||e?1:0;this.armRetract+=(s-this.armRetract)*.02,this.crewArm.rotation.y=-this.armRetract*1.4;let r=e?1:0;this.umbRetract+=(r-this.umbRetract)*.08;for(let a of this.umbilicals)a.rotation.y=this.umbRetract*1.2;for(let a of this.lights)a.material.emissiveIntensity=n?4:0}};var He=2600,Mo=class{constructor(t){this.n=0,this.px=new Float64Array(He),this.py=new Float64Array(He),this.pz=new Float64Array(He),this.vx=new Float32Array(He),this.vy=new Float32Array(He),this.vz=new Float32Array(He),this.age=new Float32Array(He),this.life=new Float32Array(He),this.s0=new Float32Array(He),this.s1=new Float32Array(He),this.kind=new Uint8Array(He),this.drag=new Float32Array(He),this.rise=new Float32Array(He),this.body=null;let e=new de;this.aPos=new re(new Float32Array(He*3),3),this.aPos.setUsage(Or),this.aSize=new re(new Float32Array(He),1),this.aSize.setUsage(Or),this.aCol=new re(new Float32Array(He*4),4),this.aCol.setUsage(Or),this.aEm=new re(new Float32Array(He),1),this.aEm.setUsage(Or),e.setAttribute("position",this.aPos),e.setAttribute("aSize",this.aSize),e.setAttribute("aCol",this.aCol),e.setAttribute("aEm",this.aEm),this.mat=new ye({uniforms:{uScale:{value:500},uSun:{value:new P(1,1,1)},uSunDir:{value:new P(0,1,0)},uAmb:{value:new P(.3,.3,.35)}},transparent:!0,depthWrite:!1,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
        attribute float aSize; attribute vec4 aCol; attribute float aEm; uniform float uScale;
        varying vec4 vCol; varying float vEm; varying float vSeed;
        void main(){ vCol = aCol; vEm = aEm; vSeed = fract(float(gl_VertexID) * 0.618);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 900.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
        uniform vec3 uSun, uAmb; varying vec4 vCol; varying float vEm; varying float vSeed;
        void main(){
          #include <logdepthbuf_fragment>
          vec2 d = gl_PointCoord - 0.5;
          float r = length(d);
          float puff = 0.5 + 0.5 * sin(atan(d.y, d.x) * 5.0 + vSeed * 30.0) * 0.15;
          float a = smoothstep(0.5, 0.15, r + puff * 0.1);
          if (a <= 0.002) discard;
          float shade = 0.65 + 0.5 * (0.5 - d.y);
          vec3 lit = vCol.rgb * (uSun * shade * 0.9 + uAmb);
          vec3 c = mix(lit, vCol.rgb * 3.0, vEm);
          gl_FragColor = vec4(c, a * vCol.a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.points=new Gs(e,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=15,t.add(this.points)}clear(){this.n=0}emit(t,e,n,s,r,a,o,c=.6,l=0){this.body!==t&&(this.body=t,this.n=0);let h=this.n;h>=He?h=Math.floor(Math.random()*He):this.n++,this.px[h]=e.x,this.py[h]=e.y,this.pz[h]=e.z,this.vx[h]=n.x,this.vy[h]=n.y,this.vz[h]=n.z,this.age[h]=0,this.life[h]=s,this.s0[h]=r,this.s1[h]=a,this.kind[h]=o,this.drag[h]=c,this.rise[h]=l}update(t,e,n,s,r,a){let o=this.n,c=0,l=this.aPos.array,h=this.aSize.array,d=this.aCol.array,f=this.aEm.array;for(let u=0;u<o;u++){if(this.age[u]+=t,this.age[u]>=this.life[u])continue;let g=Math.exp(-this.drag[u]*t);if(this.vx[u]*=g,this.vy[u]*=g,this.vz[u]*=g,this.rise[u]){let T=Math.hypot(this.px[u],this.py[u],this.pz[u]);this.vx[u]+=this.px[u]/T*this.rise[u]*t,this.vy[u]+=this.py[u]/T*this.rise[u]*t,this.vz[u]+=this.pz[u]/T*this.rise[u]*t}this.px[u]+=this.vx[u]*t,this.py[u]+=this.vy[u]*t,this.pz[u]+=this.vz[u]*t,c!==u&&(this.px[c]=this.px[u],this.py[c]=this.py[u],this.pz[c]=this.pz[u],this.vx[c]=this.vx[u],this.vy[c]=this.vy[u],this.vz[c]=this.vz[u],this.age[c]=this.age[u],this.life[c]=this.life[u],this.s0[c]=this.s0[u],this.s1[c]=this.s1[u],this.kind[c]=this.kind[u],this.drag[c]=this.drag[u],this.rise[c]=this.rise[u]);let v=this.age[c]/this.life[c];l[c*3]=this.px[c]-e.x,l[c*3+1]=this.py[c]-e.y,l[c*3+2]=this.pz[c]-e.z,h[c]=this.s0[c]+(this.s1[c]-this.s0[c])*Math.sqrt(v);let m=this.kind[c],p,y,M,_,I=0;if(m===0)p=y=M=.92,_=(1-v)*Math.min(1,v*8)*.55;else if(m===1){let T=Math.max(0,1-v*2.5);p=1,y=.55+.35*T,M=.2+.5*T,I=Math.max(0,1-v*3),_=(1-v)*.8,v>.3&&(p=y=M=.72)}else m===2?(p=.62,y=.52,M=.42,_=(1-v)*Math.min(1,v*5)*.5):m===3?(p=1,y=.5,M=.2,I=1,_=(1-v)*.7):(p=.3,y=.29,M=.27,_=(1-v)*.55);d[c*4]=p,d[c*4+1]=y,d[c*4+2]=M,d[c*4+3]=_,f[c]=I,c++}this.n=c,this.points.geometry.setDrawRange(0,c),this.aPos.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aEm.needsUpdate=!0,this.mat.uniforms.uSun.value.copy(n),this.mat.uniforms.uAmb.value.copy(s),this.mat.uniforms.uScale.value=a}};var bo=class{constructor(){this.root=new Dt;let t=new Xt({color:15658730,roughness:.75}),e=new Xt({color:9277846,roughness:.6,metalness:.3}),n=new Xt({color:2763566,roughness:.6}),s=new Xt({color:16762475,roughness:.05,metalness:1}),r=new Xt({color:2772890,roughness:.6}),a=new Xt({color:12597547,roughness:.6}),o=(u,g,v,m,p,y)=>{let M=new kt(g,v);return M.position.set(m,p,y),M.castShadow=!0,M.receiveShadow=!0,u.add(M),M},c=new Dt;this.root.add(c),this.body=c,o(c,new Ur(.27,.42,6,16),t,0,1.22,0),o(c,new Te(.46,.2,.08),e,0,1.3,.26);for(let u=0;u<3;u++)o(c,new Te(.06,.04,.02),[a,r,n][u],-.12+u*.12,1.32,.31);o(c,new Te(.56,.7,.3),t,0,1.28,-.3),o(c,new Te(.5,.12,.28),e,0,1.68,-.3);let l=new Dt;l.position.set(-.29,1.42,.02),l.rotation.y=-Math.PI/2,c.add(l),o(l,new Ji(.14,.085),new Xt({color:27214,side:Ie}),0,0,.001),o(l,new no(.026,16),new Xt({color:16001601,side:Ie}),-.008,0,.002);let h=new Dt;h.position.set(0,1.72,.02),c.add(h),o(h,new Ce(.2,24,18),t,0,.08,0);let d=o(h,new Ce(.175,24,16,-Math.PI*.42,Math.PI*.84,Math.PI*.22,Math.PI*.5),s,0,.09,.04);d.rotation.y=0,o(h,new qs(.17,.03,8,24),e,0,-.08,0).rotation.x=Math.PI/2;let f=(u,g)=>new Ur(g,u,4,12);this.arms=[],this.legs=[];for(let u of[-1,1]){let g=new Dt;g.position.set(u*.36,1.5,0),c.add(g);let v=o(g,f(.26,.085),t,0,-.2,0),m=new Dt;m.position.set(0,-.4,0),g.add(m),o(m,f(.24,.075),t,0,-.17,0),o(m,new Ce(.075,12,10),e,0,-.38,0),v.visible=!0,this.arms.push({sh:g,el:m});let p=new Dt;p.position.set(u*.14,.92,0),c.add(p),o(p,f(.3,.11),t,0,-.22,0);let y=new Dt;y.position.set(0,-.45,0),p.add(y),o(y,f(.28,.095),t,0,-.2,0),o(y,new Te(.17,.12,.3),n,0,-.43,.05),this.legs.push({hip:p,kn:y})}this.phase=0}animate(t,e,n,s){let r=s?4:7;this.phase+=t*e*r*.5;let a=Math.sin(this.phase)*Math.min(1,e/2)*(s?.45:.75);for(let o=0;o<2;o++){let c=o?1:-1;this.legs[o].hip.rotation.x=n?-.35:a*c,this.legs[o].kn.rotation.x=n?.6:Math.max(0,-a*c)*.9+.05,this.arms[o].sh.rotation.x=n?-.5:-a*c*.8,this.arms[o].sh.rotation.z=c*.18,this.arms[o].el.rotation.x=-.35}this.body.position.y=s?Math.abs(Math.sin(this.phase))*.06*Math.min(1,e):0}};function zd(i="bd"){let t=new Dt,e=new kt(new Jt(.02,.02,2.2,8),new Xt({color:13421772,metalness:.8,roughness:.3}));e.position.y=1.1,e.castShadow=!0,t.add(e);let n=document.createElement("canvas");n.width=300,n.height=180;let s=n.getContext("2d");i==="bd"?(s.fillStyle="#006a4e",s.fillRect(0,0,300,180),s.fillStyle="#f42a41",s.beginPath(),s.arc(135,90,60,0,Math.PI*2),s.fill()):(s.fillStyle="#16243f",s.fillRect(0,0,300,180),s.strokeStyle="#f0b429",s.lineWidth=10,s.beginPath(),s.ellipse(150,90,90,34,-.4,0,Math.PI*2),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(150,90,22,0,Math.PI*2),s.fill());let r=new mn(n);r.colorSpace=Ee;let a=new Ji(1,.6,10,4),o=a.attributes.position;for(let h=0;h<o.count;h++){let d=o.getX(h);o.setZ(h,Math.sin(d*5)*.03)}let c=new kt(a,new Xt({map:r,side:Ie,roughness:.8}));c.position.set(.52,1.85,0),c.castShadow=!0,t.add(c);let l=new kt(new Jt(.01,.01,1.05,6),e.material);return l.rotation.z=Math.PI/2,l.position.set(.52,2.15,0),t.add(l),t}var So=class{constructor(){this.group=new Dt;let t=new io(1,1),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=.75+.5*Math.abs(Math.sin(n*12.9898)*43758.5453%1);e.setXYZ(n,e.getX(n)*s,e.getY(n)*s*.7,e.getZ(n)*s)}t.computeVertexNormals(),this.mat=new Xt({color:7829367,roughness:.95,flatShading:!0}),this.mesh=new Hs(t,this.mat,260),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.count=0,this.group.add(this.mesh),this.rocks=[]}rebuild(t,e,n,s){this.mat.color.setRGB(s[0],s[1],s[2]);let r=t.R,a=[],o=new P(e.x,e.y,e.z).normalize(),c=new P(0,1,0).cross(o);c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize();let l=o.clone().cross(c),h=9,d=Math.round(e.x*r/h),f=Math.round(e.y*r/h),u=Math.round(e.z*r/h);for(let g=-14;g<=14;g++)for(let v=-14;v<=14;v++){let m=c.clone().multiplyScalar(g*h).add(l.clone().multiplyScalar(v*h)),p=e.x*r+m.x,y=e.y*r+m.y,M=e.z*r+m.z,_=Nn(Math.round(p/h),Math.round(y/h),Math.round(M/h),t.R|0);if(_>.32||a.length>=260)continue;let I=(Nn(Math.round(p/h),1,Math.round(M/h),7)-.5)*h,T=(Nn(Math.round(y/h),2,Math.round(p/h),9)-.5)*h,R=new P(p,y,M).add(c.clone().multiplyScalar(I)).add(l.clone().multiplyScalar(T)).clone().normalize(),b=n(R),S=.12+Math.pow(Nn(g+d,v+u,f,3),3)*1.1;a.push({dir:R,r:r+b-S*.25,size:S,rot:_*40})}this.rocks=a,this.mesh.count=a.length}place(t){let e=new Qt,n=new we,s=new P,r=new P,a=new P(0,1,0);this.rocks.forEach((o,c)=>{r.set(o.dir.x*o.r-t.x,o.dir.y*o.r-t.y,o.dir.z*o.r-t.z),n.setFromUnitVectors(a,new P(o.dir.x,o.dir.y,o.dir.z)),n.multiply(new we().setFromAxisAngle(a,o.rot)),s.set(o.size,o.size,o.size),e.compose(r,n,s),this.mesh.setMatrixAt(c,e)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.computeBoundingSphere()}};function gy(){let e=document.createElement("canvas");e.width=1024,e.height=512;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,512/2);s.addColorStop(0,"#1d4f9c"),s.addColorStop(1,"#3d8be0"),n.fillStyle=s,n.fillRect(0,0,1024,512/2);let r=n.createLinearGradient(0,512/2,0,512);r.addColorStop(0,"#a0682e"),r.addColorStop(1,"#5a3512"),n.fillStyle=r,n.fillRect(0,512/2,1024,512/2),n.strokeStyle="#fff",n.lineWidth=4,n.beginPath(),n.moveTo(0,512/2),n.lineTo(1024,512/2),n.stroke(),n.lineWidth=2,n.fillStyle="#fff",n.font="bold 18px Arial",n.textAlign="center",n.textBaseline="middle";for(let c=-80;c<=80;c+=10){if(!c)continue;let l=512/2-c/90*512/2;for(let h=0;h<8;h++){let d=(h+.5)*1024/8;n.beginPath(),n.moveTo(d-(c%30?18:34),l),n.lineTo(d+(c%30?18:34),l),n.stroke(),c%30===0&&n.fillText(String(Math.abs(c)),d+52,l)}}let a={0:"W",.25:"S",.5:"E",.75:"N"};for(let c=0;c<360;c+=15){let h=c/360*1024;n.globalAlpha=c%45?.35:.7,n.beginPath(),n.moveTo(h,0),n.lineTo(h,512),n.stroke(),n.globalAlpha=1}n.font="bold 34px Arial";for(let c in a){let l=c*1024;n.fillStyle="#ffd54f",n.fillText(a[c],l||1006,512/2-26),n.fillText(a[c],l||18,512/2-26)}let o=new mn(e);return o.colorSpace=Ee,o.anisotropy=4,o}function vy(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.lineWidth=9,e.strokeStyle=i==="pro"||i==="retro"?"#d7f55a":"#56d6ff",e.translate(64,64),i==="pro"){e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,5,0,7),e.fillStyle=e.strokeStyle,e.fill();for(let s of[0,-Math.PI/2,Math.PI])e.beginPath(),e.moveTo(Math.cos(s)*26,Math.sin(s)*26),e.lineTo(Math.cos(s)*46,Math.sin(s)*46),e.stroke()}else if(i==="retro"){e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(-18,-18),e.lineTo(18,18),e.moveTo(18,-18),e.lineTo(-18,18),e.stroke();for(let s of[Math.PI/4,3*Math.PI/4,-Math.PI/2])e.beginPath(),e.moveTo(Math.cos(s)*26,Math.sin(s)*26),e.lineTo(Math.cos(s)*44,Math.sin(s)*44),e.stroke()}else e.beginPath(),e.arc(0,0,22,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(0,-22),e.lineTo(0,-46),e.stroke();let n=new mn(t);return n.colorSpace=Ee,n}var Eo=class{constructor(){this.scene=new Ki,this.camera=new We(30,1,.1,10),this.camera.position.set(0,0,3.9),this.camera.lookAt(0,0,0),this.ball=new kt(new Ce(1,64,32),new Ii({map:gy()})),this.scene.add(this.ball),this.markers={};for(let t of["pro","retro","tgt"]){let e=new ks(new Qi({map:vy(t),depthTest:!1,transparent:!0}));e.scale.set(.42,.42,1),e.renderOrder=2,this.scene.add(e),this.markers[t]=e}this.qTmp=new we}update(t,e,n,s){let r=new P(e.x,e.y,e.z).normalize(),a=new P(0,1,0).addScaledVector(r,-r.y);a.lengthSq()<1e-6&&a.set(1,0,0).addScaledVector(r,-r.x),a.normalize();let o=new P().crossVectors(a,r).normalize(),c=a.clone().negate(),l=new Qt().makeBasis(o,r,c),h=new we().setFromRotationMatrix(l),d=t.clone().invert(),f=new we().setFromUnitVectors(new P(0,1,0),new P(0,0,1)),g=new we().setFromAxisAngle(new P(0,0,1),Math.PI).multiply(f).multiply(d);this.ball.quaternion.copy(g).multiply(h);let v=(m,p)=>{if(!p){m.visible=!1;return}let y=new P(p.x,p.y,p.z).normalize().applyQuaternion(g);m.visible=y.z>.05,m.position.copy(y.multiplyScalar(1.02))};v(this.markers.pro,n),v(this.markers.retro,n?{x:-n.x,y:-n.y,z:-n.z}:null),v(this.markers.tgt,s)}render(t,e){let n=t,s=n.getPixelRatio();n.setScissorTest(!0),n.setViewport(e.x,e.y,e.w,e.h),n.setScissor(e.x,e.y,e.w,e.h),n.clearDepth();let r=n.toneMapping;n.toneMapping=kn,n.render(this.scene,this.camera),n.toneMapping=r,n.setScissorTest(!1)}};var wo=class{constructor(){this.ctx=null,this.enabled=!0,this.musicOn=!0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicOn?.22:0,this.musicGain.connect(this.master);let n=e.sampleRate*3,s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0),a=0;for(let l=0;l<n;l++){let h=Math.random()*2-1;a=(a+.02*h)/1.02,r[l]=a*3.5}this.brown=s;let o=e.createBuffer(1,n,e.sampleRate),c=o.getChannelData(0);for(let l=0;l<n;l++)c[l]=Math.random()*2-1;this.white=o,this.engSrc=this.loop(this.brown),this.engLP=e.createBiquadFilter(),this.engLP.type="lowpass",this.engLP.frequency.value=400,this.engGain=e.createGain(),this.engGain.gain.value=0,this.engSrc.connect(this.engLP),this.engLP.connect(this.engGain),this.engGain.connect(this.sfx),this.crackSrc=this.loop(this.white),this.crackBP=e.createBiquadFilter(),this.crackBP.type="bandpass",this.crackBP.frequency.value=1800,this.crackBP.Q.value=.6,this.crackGain=e.createGain(),this.crackGain.gain.value=0,this.crackSrc.connect(this.crackBP),this.crackBP.connect(this.crackGain),this.crackGain.connect(this.sfx),this.rumble=e.createOscillator(),this.rumble.type="sawtooth",this.rumble.frequency.value=38,this.rumLP=e.createBiquadFilter(),this.rumLP.type="lowpass",this.rumLP.frequency.value=90,this.rumGain=e.createGain(),this.rumGain.gain.value=0,this.rumble.connect(this.rumLP),this.rumLP.connect(this.rumGain),this.rumGain.connect(this.sfx),this.rumble.start(),this.windSrc=this.loop(this.white),this.windBP=e.createBiquadFilter(),this.windBP.type="bandpass",this.windBP.frequency.value=700,this.windBP.Q.value=.8,this.windGain=e.createGain(),this.windGain.gain.value=0,this.windSrc.connect(this.windBP),this.windBP.connect(this.windGain),this.windGain.connect(this.sfx),this.startMusic()}loop(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*2),e}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}setMusic(t){this.musicOn=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.22:0,this.ctx.currentTime,.5)}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=t.bigEngine?1:.45,s=1-t.pressure,r=t.thrust*(.25+.75*t.pressure)*n+t.thrust*s*.18;this.engGain.gain.setTargetAtTime(r*.9*t.near,e,.08),this.engLP.frequency.setTargetAtTime(200+1400*t.pressure*t.thrust+150*t.thrust,e,.1),this.crackGain.gain.setTargetAtTime(t.thrust*t.pressure*n*.25*t.near,e,.08),this.rumGain.gain.setTargetAtTime(t.thrust*n*(.35+.4*t.pressure)*t.near,e,.1),this.rumble.frequency.setTargetAtTime(32+10*t.thrust+Math.random()*3,e,.05);let a=Math.min(1,t.dynP/25e3)*.8+Math.min(1,t.heat/3e7)*.6;this.windGain.gain.setTargetAtTime(a*.6,e,.15),this.windBP.frequency.setTargetAtTime(400+Math.min(2500,t.speed*1.2),e,.2)}env(t,e,n,s){let r=this.ctx.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(e,r+n),t.gain.exponentialRampToValueAtTime(1e-4,r+n+s)}burst(t,e,n,s,r,a,o){if(!this.ctx)return;let c=this.ctx,l=c.createBufferSource();l.buffer=t;let h=c.createBiquadFilter();h.type=n,h.frequency.value=e,o&&h.frequency.exponentialRampToValueAtTime(o,c.currentTime+r+a);let d=c.createGain();this.env(d,s,r,a),l.connect(h),h.connect(d),d.connect(this.sfx),l.start(),l.stop(c.currentTime+r+a+.1)}tone(t,e,n,s="sine",r){if(!this.ctx)return;let a=this.ctx,o=a.createOscillator();o.type=s,o.frequency.value=t,r&&o.frequency.exponentialRampToValueAtTime(r,a.currentTime+n);let c=a.createGain();this.env(c,e,.005,n),o.connect(c),c.connect(this.sfx),o.start(),o.stop(a.currentTime+n+.05)}beep(t){this.tone(t?1320:880,.18,.18,"sine")}click(){this.tone(1800,.05,.04,"triangle")}clunk(){this.burst(this.brown,500,"lowpass",.9,.005,.5),this.tone(70,.6,.35,"sine",35),this.burst(this.white,3e3,"bandpass",.15,.002,.25)}pyro(){this.burst(this.white,2500,"bandpass",.5,.002,.18),this.tone(120,.3,.2,"square",60)}chute(){this.burst(this.white,400,"bandpass",.6,.05,1.2,1500)}thud(){this.tone(55,.8,.4,"sine",30),this.burst(this.brown,300,"lowpass",.7,.003,.5)}boom(){this.burst(this.brown,900,"lowpass",1.2,.01,2.5,80),this.tone(45,1,1.8,"sine",20),this.burst(this.white,2e3,"lowpass",.6,.005,1.2,200)}step(){this.burst(this.white,900,"bandpass",.12,.003,.09)}success(){[523,659,784,1046].forEach((t,e)=>setTimeout(()=>this.tone(t,.12,.35,"triangle"),e*120))}startMusic(){let t=this.ctx,e=t.createDelay(2);e.delayTime.value=.9;let n=t.createGain();n.gain.value=.45;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=1800,e.connect(n),n.connect(s),s.connect(e);let r=t.createGain();r.gain.value=1,r.connect(this.musicGain),e.connect(this.musicGain),this.musicOut=r,this.musicDelay=e;let a=[[220,261.6,329.6,493.9],[174.6,261.6,349.2,440],[196,246.9,293.7,392],[164.8,246.9,329.6,415.3],[146.8,220,293.7,370]],o=0,c=()=>{if(!this.ctx)return;let l=a[o++%a.length],h=t.currentTime;for(let f of l)for(let u of[-3,3]){let g=t.createOscillator();g.type="triangle",g.frequency.value=f/2,g.detune.value=u;let v=t.createGain();v.gain.setValueAtTime(1e-4,h),v.gain.exponentialRampToValueAtTime(.05,h+3.5),v.gain.exponentialRampToValueAtTime(1e-4,h+11),g.connect(v),v.connect(r),v.connect(e),g.start(h),g.stop(h+11.5)}let d=l[Math.floor(Math.random()*4)]*2;setTimeout(()=>{if(!this.ctx)return;let f=t.createOscillator();f.type="sine",f.frequency.value=d;let u=t.createGain();this.env(u,.04,.02,2.5),f.connect(u),u.connect(e),u.connect(r),f.start(),f.stop(t.currentTime+2.6)},3e3+Math.random()*3e3),setTimeout(c,8e3)};c()}};var Hd={title:"ORBIT VOYAGER",subtitle:"Explore the Solar System",newLaunch:"New Launch",continue:"Continue",explorerLog:"Explorer Log",settings:"Settings",language:"Language",graphics:"Graphics",low:"Low",medium:"Medium",high:"High",sound:"Sound",music:"Music",on:"On",off:"Off",fuel:"Fuel",realistic:"Realistic",unlimited:"Unlimited",flag:"Flag",flagBD:"Bangladesh",flagOV:"Orbit Voyager",close:"Close",altitude:"ALT",speed:"SPD",vspeed:"V/S",apoapsis:"AP",periapsis:"PE",orbit:"ORB",surface:"SRF",time:"T+",gforce:"G",deltaV:"\u0394v",throttle:"THR",stage:"STAGE",warp:"WARP",body:"SOI",eta:"ETA",inclination:"INC",heat:"HEAT",act_launch:"LAUNCH",act_boosters:"Boosters",act_core:"Stage 1",act_les:"Escape tower",act_fairing:"Adapter",act_upper:"Stage 2",act_lander:"Lander",act_chutes:"Parachute",autopilot:"Autopilot",ap_launchOrbit:"Launch to orbit",ap_launchOrbitD:"Countdown, gravity turn and circular orbit",ap_takeoff:"Take off to orbit",ap_takeoffD:"Lift off and reach low orbit",ap_circ:"Circularize",ap_circD:"Make the orbit circular at the next apsis",ap_goto:"Travel to\u2026",ap_gotoD:"Plan and fly a transfer to another world",ap_land:"Land here",ap_landD:"Deorbit and land with the lander",ap_home:"Return to Earth",ap_homeD:"Fly home and land with the capsule",ap_cancel:"Cancel autopilot",ap_off:"Manual control",ap_ascent:"Ascending to orbit",ap_depart:"Departure burn",ap_cruise:"Cruising",ap_capture:"Orbit insertion",ap_landmsg:"Landing",ap_planned:"Trajectory to {to} planned \xB7 \u0394v {dv} m/s",ap_orbit_reached:"Orbit reached!",ap_arrived:"Arrived in orbit",ap_landed:"Touchdown!",ap_no_fuel:"Out of fuel!",ap_fail:"No trajectory found",ap_need_orbit:"Need a stable orbit first",ap_cant_land:"Cannot land on a gas giant",ap_done:"Done",pickTarget:"Choose destination",travelTime:"Travel",needDv:"Needs about",available:"Available",days:"d",hours:"h",liftoff:"LIFTOFF!",soiIn:"Entering {body}",soiOut:"Leaving {body}",crash:"Vehicle destroyed",landedOn:"Landed on {body}",splash:"Splashdown!",sep:"Separation: {part}",chutesOut:"Parachutes deployed",maxq:"Max-Q",eva:"EVA",board:"Board",plantFlag:"Plant flag",sample:"Collect sample",jump:"Jump",flagPlanted:"Flag planted on {body}!",sampleGot:"Sample collected ({n})",map:"Map",camera:"Camera",cam_chase:"Chase",cam_free:"Orbit",cam_onboard:"Onboard",focus:"Focus",setTarget:"Fly here",paused:"Paused",resume:"Resume",revert:"Revert to launch",mainMenu:"Main menu",visited:"Visited",orbited:"Orbit",landed:"Landed",flags:"Flags",samples:"Samples",notYet:"Not yet",sas_hold:"Hold",sas_pro:"Prograde",sas_retro:"Retrograde",sas_up:"Radial out",sas_down:"Radial in",sas_off:"Free",tipLook:"Drag to look around \xB7 pinch to zoom",tipLaunch:"Press LAUNCH or use Autopilot",loading:"Preparing launch site\u2026",failed:"Mission failed",tryAgain:"Try again",cut:"Cut",full:"Full",sun:"Sun",mercury:"Mercury",venus:"Venus",earth:"Earth",moon:"Moon",mars:"Mars",jupiter:"Jupiter",europa:"Europa",saturn:"Saturn",titan:"Titan",uranus:"Uranus",neptune:"Neptune",km:"km",m:"m",ms:"m/s",Mm:"Mm",Gm:"Gm",t:"t",orbitAround:"Orbiting {body}",landedAt:"On {body}",flyingAt:"Flying over {body}",record:"Recording length",secs:"sec"},xy={title:"\u0985\u09B0\u09AC\u09BF\u099F \u09AD\u09AF\u09BC\u09C7\u099C\u09BE\u09B0",subtitle:"\u09B8\u09CC\u09B0\u099C\u0997\u09CE \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09CB",newLaunch:"\u09A8\u09A4\u09C1\u09A8 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",continue:"\u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0993",explorerLog:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09B2\u0997",settings:"\u09B8\u09C7\u099F\u09BF\u0982\u09B8",language:"\u09AD\u09BE\u09B7\u09BE",graphics:"\u0997\u09CD\u09B0\u09BE\u09AB\u09BF\u0995\u09CD\u09B8",low:"\u0995\u09AE",medium:"\u09AE\u09BE\u099D\u09BE\u09B0\u09BF",high:"\u0989\u099A\u09CD\u099A",sound:"\u09B8\u09BE\u0989\u09A8\u09CD\u09A1",music:"\u09AE\u09BF\u0989\u099C\u09BF\u0995",on:"\u099A\u09BE\u09B2\u09C1",off:"\u09AC\u09A8\u09CD\u09A7",fuel:"\u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF",realistic:"\u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09B8\u09AE\u09CD\u09AE\u09A4",unlimited:"\u0985\u09B8\u09C0\u09AE",flag:"\u09AA\u09A4\u09BE\u0995\u09BE",flagBD:"\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6",flagOV:"\u0985\u09B0\u09AC\u09BF\u099F \u09AD\u09AF\u09BC\u09C7\u099C\u09BE\u09B0",close:"\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09CB",altitude:"\u0989\u099A\u09CD\u099A\u09A4\u09BE",speed:"\u0997\u09A4\u09BF",vspeed:"\u0989\u09B2\u09CD\u09B2\u09AE\u09CD\u09AC",apoapsis:"\u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A",periapsis:"\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8",orbit:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5",surface:"\u09AD\u09C2\u09AE\u09BF",time:"\u09B8\u09AE\u09AF\u09BC",gforce:"G",deltaV:"\u0394v",throttle:"\u09A5\u09CD\u09B0\u099F\u09B2",stage:"\u09B8\u09CD\u099F\u09C7\u099C",warp:"\u09B8\u09AE\u09AF\u09BC \u09A6\u09CD\u09B0\u09C1\u09A4",body:"\u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8",eta:"\u09AC\u09BE\u0995\u09BF",inclination:"\u09A2\u09BE\u09B2",heat:"\u09A4\u09BE\u09AA",act_launch:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",act_boosters:"\u09AC\u09C1\u09B8\u09CD\u099F\u09BE\u09B0",act_core:"\u09B8\u09CD\u099F\u09C7\u099C \u09E7",act_les:"\u098F\u09B8\u09CD\u0995\u09C7\u09AA \u099F\u09BE\u0993\u09AF\u09BC\u09BE\u09B0",act_fairing:"\u0985\u09CD\u09AF\u09BE\u09A1\u09BE\u09AA\u09CD\u099F\u09BE\u09B0",act_upper:"\u09B8\u09CD\u099F\u09C7\u099C \u09E8",act_lander:"\u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0",act_chutes:"\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09B8\u09CD\u09AF\u09C1\u099F",autopilot:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F",ap_launchOrbit:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",ap_launchOrbitD:"\u0995\u09BE\u0989\u09A8\u09CD\u099F\u09A1\u09BE\u0989\u09A8, \u09AC\u09BE\u0981\u0995 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u0993 \u09AC\u09C3\u09A4\u09CD\u09A4\u09BE\u0995\u09BE\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5",ap_takeoff:"\u0989\u09A1\u09BC\u09C7 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AF\u09BE\u0993",ap_takeoffD:"\u09AD\u09C2\u09AE\u09BF \u099B\u09C7\u09A1\u09BC\u09C7 \u09A8\u09BF\u099A\u09C1 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09BE\u0993",ap_circ:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u0997\u09CB\u09B2 \u0995\u09B0\u09CB",ap_circD:"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A/\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09AC\u09BF\u09A8\u09CD\u09A6\u09C1\u09A4\u09C7 \u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u09AC\u09C3\u09A4\u09CD\u09A4\u09BE\u0995\u09BE\u09B0 \u0995\u09B0\u09CB",ap_goto:"\u0985\u09A8\u09CD\u09AF \u0997\u09CD\u09B0\u09B9\u09C7 \u09AF\u09BE\u0993\u2026",ap_gotoD:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE\u09AA\u09A5 \u09B9\u09BF\u09B8\u09BE\u09AC \u0995\u09B0\u09C7 \u0985\u09A8\u09CD\u09AF \u0997\u09CD\u09B0\u09B9\u09C7 \u0989\u09A1\u09BC\u09C7 \u09AF\u09BE\u0993",ap_land:"\u098F\u0996\u09BE\u09A8\u09C7 \u09A8\u09BE\u09AE\u09CB",ap_landD:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u099B\u09C7\u09A1\u09BC\u09C7 \u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3",ap_home:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09A4\u09C7 \u09AB\u09C7\u09B0\u09CB",ap_homeD:"\u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09BF\u09B0\u09C7 \u0995\u09CD\u09AF\u09BE\u09AA\u09B8\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BE\u09AE\u09CB",ap_cancel:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u09AC\u09A8\u09CD\u09A7",ap_off:"\u09A8\u09BF\u099C\u09C7 \u099A\u09BE\u09B2\u09BE\u0993",ap_ascent:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7\u09B0 \u09A6\u09BF\u0995\u09C7 \u0989\u09A0\u099B\u09C7",ap_depart:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE \u09B6\u09C1\u09B0\u09C1\u09B0 \u0987\u099E\u09CD\u099C\u09BF\u09A8 \u099A\u09B2\u099B\u09C7",ap_cruise:"\u09AE\u09B9\u09BE\u0995\u09BE\u09B6\u09C7 \u09AF\u09BE\u09A4\u09CD\u09B0\u09BE \u099A\u09B2\u099B\u09C7",ap_capture:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CD\u09B0\u09AC\u09C7\u09B6",ap_landmsg:"\u0985\u09AC\u09A4\u09B0\u09A3 \u099A\u09B2\u099B\u09C7",ap_planned:"{to}-\u098F\u09B0 \u09AA\u09A5 \u09A4\u09C8\u09B0\u09BF \xB7 \u0394v {dv} \u09AE\u09BF/\u09B8\u09C7",ap_orbit_reached:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7!",ap_arrived:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF\u09C7\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7",ap_landed:"\u09A8\u09BF\u09B0\u09BE\u09AA\u09A6\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3!",ap_no_fuel:"\u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u09B6\u09C7\u09B7!",ap_fail:"\u0995\u09CB\u09A8\u09CB \u09AA\u09A5 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF",ap_need_orbit:"\u0986\u0997\u09C7 \u09B8\u09CD\u09A5\u09BF\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u09A6\u09B0\u0995\u09BE\u09B0",ap_cant_land:"\u0997\u09CD\u09AF\u09BE\u09B8\u09C0\u09AF\u09BC \u0997\u09CD\u09B0\u09B9\u09C7 \u09A8\u09BE\u09AE\u09BE \u09AF\u09BE\u09AF\u09BC \u09A8\u09BE",ap_done:"\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8",pickTarget:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF \u09AC\u09C7\u099B\u09C7 \u09A8\u09BE\u0993",travelTime:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE",needDv:"\u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC",available:"\u0986\u099B\u09C7",days:"\u09A6\u09BF\u09A8",hours:"\u0998",liftoff:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3!",soiIn:"{body}-\u098F\u09B0 \u09AE\u09B9\u09BE\u0995\u09B0\u09CD\u09B7\u09C7 \u09AA\u09CD\u09B0\u09AC\u09C7\u09B6",soiOut:"{body} \u099B\u09C7\u09A1\u09BC\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7",crash:"\u09AF\u09BE\u09A8 \u09A7\u09CD\u09AC\u0982\u09B8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7",landedOn:"{body}-\u098F \u0985\u09AC\u09A4\u09B0\u09A3",splash:"\u09B8\u09BE\u0997\u09B0\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3!",sep:"\u09AC\u09BF\u099A\u09CD\u099B\u09BF\u09A8\u09CD\u09A8: {part}",chutesOut:"\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09B8\u09CD\u09AF\u09C1\u099F \u0996\u09C1\u09B2\u09C7\u099B\u09C7",maxq:"\u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A \u099A\u09BE\u09AA",eva:"\u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09BE\u0993",board:"\u09AF\u09BE\u09A8\u09C7 \u0993\u09A0\u09CB",plantFlag:"\u09AA\u09A4\u09BE\u0995\u09BE \u0997\u09BE\u09A1\u09BC\u09CB",sample:"\u09A8\u09AE\u09C1\u09A8\u09BE \u09A8\u09BE\u0993",jump:"\u09B2\u09BE\u09AB",flagPlanted:"{body}-\u098F \u09AA\u09A4\u09BE\u0995\u09BE \u0997\u09BE\u09A1\u09BC\u09BE \u09B9\u09B2\u09CB!",sampleGot:"\u09A8\u09AE\u09C1\u09A8\u09BE \u09B8\u0982\u0997\u09CD\u09B0\u09B9 ({n})",map:"\u09AE\u09CD\u09AF\u09BE\u09AA",camera:"\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE",cam_chase:"\u09AA\u09C7\u099B\u09A8 \u09A5\u09C7\u0995\u09C7",cam_free:"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6",cam_onboard:"\u09AF\u09BE\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7",focus:"\u09AB\u09CB\u0995\u09BE\u09B8",setTarget:"\u098F\u0996\u09BE\u09A8\u09C7 \u09AF\u09BE\u0993",paused:"\u09AC\u09BF\u09B0\u09A4\u09BF",resume:"\u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0993",revert:"\u0986\u09AC\u09BE\u09B0 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",mainMenu:"\u09AE\u09C2\u09B2 \u09AE\u09C7\u09A8\u09C1",visited:"\u0997\u09BF\u09AF\u09BC\u09C7\u099B\u09BF",orbited:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5",landed:"\u0985\u09AC\u09A4\u09B0\u09A3",flags:"\u09AA\u09A4\u09BE\u0995\u09BE",samples:"\u09A8\u09AE\u09C1\u09A8\u09BE",notYet:"\u098F\u0996\u09A8\u09CB \u09A8\u09BE",sas_hold:"\u09B8\u09CD\u09A5\u09BF\u09B0",sas_pro:"\u09B8\u09BE\u09AE\u09A8\u09C7",sas_retro:"\u09AA\u09C7\u099B\u09A8\u09C7",sas_up:"\u0989\u09AA\u09B0\u09C7",sas_down:"\u09A8\u09BF\u099A\u09C7",sas_off:"\u09AE\u09C1\u0995\u09CD\u09A4",tipLook:"\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6 \u09A6\u09C7\u0996\u09CB \xB7 \u09A6\u09C1\u0987 \u0986\u0999\u09C1\u09B2\u09C7 \u099C\u09C1\u09AE",tipLaunch:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3 \u099A\u09BE\u09AA\u09CB \u0985\u09A5\u09AC\u09BE \u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09CB",loading:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3 \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 \u09B9\u099A\u09CD\u099B\u09C7\u2026",failed:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09AC\u09CD\u09AF\u09B0\u09CD\u09A5",tryAgain:"\u0986\u09AC\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE",cut:"\u09AC\u09A8\u09CD\u09A7",full:"\u09AA\u09C2\u09B0\u09CD\u09A3",sun:"\u09B8\u09C2\u09B0\u09CD\u09AF",mercury:"\u09AC\u09C1\u09A7",venus:"\u09B6\u09C1\u0995\u09CD\u09B0",earth:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0",moon:"\u099A\u09BE\u0981\u09A6",mars:"\u09AE\u0999\u09CD\u0997\u09B2",jupiter:"\u09AC\u09C3\u09B9\u09B8\u09CD\u09AA\u09A4\u09BF",europa:"\u0987\u0989\u09B0\u09CB\u09AA\u09BE",saturn:"\u09B6\u09A8\u09BF",titan:"\u099F\u09BE\u0987\u099F\u09BE\u09A8",uranus:"\u0987\u0989\u09B0\u09C7\u09A8\u09BE\u09B8",neptune:"\u09A8\u09C7\u09AA\u099A\u09C1\u09A8",km:"\u0995\u09BF\u09AE\u09BF",m:"\u09AE\u09BF",ms:"\u09AE\u09BF/\u09B8\u09C7",Mm:"\u09AE\u09C7\u0997\u09BE\u09AE\u09BF",Gm:"\u0997\u09BF\u0997\u09BE\u09AE\u09BF",t:"\u099F\u09A8",orbitAround:"{body}-\u098F\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7",landedAt:"{body}-\u098F\u09B0 \u09AE\u09BE\u099F\u09BF\u09A4\u09C7",flyingAt:"{body}-\u098F\u09B0 \u0989\u09AA\u09B0 \u09A6\u09BF\u09AF\u09BC\u09C7",record:"\u09B0\u09C7\u0995\u09B0\u09CD\u09A1 \u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF",secs:"\u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1"},kd={en:Hd,bn:xy},js="en";try{js=localStorage.getItem("ov_lang")||"en"}catch{}var Vd=[];function To(){return js}function Ao(i){js=i;try{localStorage.setItem("ov_lang",i)}catch{}document.documentElement.lang=i,document.body.classList.toggle("bn",i==="bn");for(let t of Vd)t(i)}function Gd(i){Vd.push(i)}var yy="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF";function Xe(i){return js==="bn"?String(i).replace(/[0-9]/g,t=>yy[t]):String(i)}function ct(i,t){let e=kd[js]&&kd[js][i]||Hd[i]||i;if(t)for(let n in t){let s=t[n];(n==="body"||n==="to"||n==="part")&&(s=ct(s)),e=e.replace(`{${n}}`,typeof s=="number"?Xe(s):s)}return e}function Ro(i=document){i.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=ct(t.dataset.i18n)})}var at=i=>document.getElementById(i),Wd=136e8,Pe=Object.assign({gfx:"medium",sound:!0,music:!0,fuel:"realistic",flag:"bd"},Do("ov_settings")||{});function Do(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}function Yr(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}var Fn=Object.assign({bodies:{},flags:[]},Do("ov_log")||{}),_y=at("gl"),Ye=new Ya({canvas:_y,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});Ye.outputColorSpace=Ee;Ye.toneMapping=Xl;Ye.toneMappingExposure=1;Ye.shadowMap.enabled=!0;Ye.shadowMap.type=Gl;Ye.autoClear=!1;var Me=new Ki;Me.background=new It(0);var tn=new We(60,1,.25,3e13);Me.add(tn);var rn=new lo(16777215,3);rn.castShadow=!0;rn.shadow.bias=-4e-4;rn.shadow.normalBias=.05;Me.add(rn);Me.add(rn.target);var Vr=new ao(8952251,4469538,.3);Me.add(Vr);function Jd(){let i=window.devicePixelRatio||1,t=Pe.gfx;Ye.setPixelRatio(t==="low"?Math.min(i,.8):t==="medium"?Math.min(i,1.25):Math.min(i,2));let e=t==="low"?512:t==="medium"?1024:2048;rn.shadow.mapSize.set(e,e),rn.shadow.map&&(rn.shadow.map.dispose(),rn.shadow.map=null),rn.castShadow=t!=="low",Ah&&Ah.setPixelRatio(Ye.getPixelRatio());for(let n of Ph||[])n.sky&&(n.sky.material.uniforms.uSamples.value=t==="low"?6:t==="medium"?9:12);Ch()}function Ch(){let i=window.innerWidth,t=window.innerHeight;Ye.setSize(i,t,!1),tn.aspect=i/t,tn.updateProjectionMatrix()}window.addEventListener("resize",Ch);var My=new zs(Ye);function Co(i,t,e){let n=new Ki,s=new ye({side:Ne,uniforms:{a:{value:new It(i)},b:{value:new It(t)},c:{value:new It(e)}},vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 a,b,c; varying vec3 p; void main(){ float y=p.y; vec3 col = y>0.0 ? mix(b,a,pow(y,0.5)) : mix(b,c,pow(-y,0.4)); gl_FragColor=vec4(col,1.0);}"});return n.add(new kt(new Ce(10,32,16),s)),My.fromScene(n,.02).texture}var Kd={day:Co(6000600,14214901,6116422),space:Co(131846,724242,131587),mars:Co(13214332,15255968,7030320),dusk:Co(2373214,15968357,2958366)};Me.environment=Kd.space;var Ph=pi.map(i=>new xo(i,Me)),$r={};for(let i of Ph)$r[i.body.id]=i;var Ah=new yo(Me),en=new Hr;Me.add(en.root);var er=new _o;Me.add(er.group);var Yn=new Mo(Me),Oi=new bo;Oi.root.visible=!1;Me.add(Oi.root);var qr=new So;Me.add(qr.group);var Qd=new Eo,bt=new wo;bt.enabled=Pe.sound;bt.musicOn=Pe.music;var Io=[],os=[],Uo=new Dt;Me.add(Uo);Jd();var U={t:0,warp:1,warpEff:1,veh:new ss,mode:"menu",view:"flight",paused:!1,countdown:null,sas:"hold",joy:{x:0,y:0,on:!1},roll:0,throttleUI:0,launched:!1,failed:!1,notify(i,t){ln(ct(i,t))},startCountdown(){this.countdown===null&&this.veh.onPad&&!this.veh.parts.core.lit&&(this.countdown=10,this.lastBeep=11)},visit(i,t){Rh(i,t)},manualControl(i){Ey(i)},afterStep(){wy()}};U.ap=new rs(U);U.veh.unlimitedFuel=Pe.fuel==="unlimited";function Rh(i,t){let e=Fn.bodies[i]||(Fn.bodies[i]={visited:!1,orbit:!1,landed:!1,samples:0}),n=e[t];return t==="samples"?e.samples++:e[t]=!0,t==="visited"&&!n&&(e.visited=!0),(t==="landed"||t==="orbit")&&(e.visited=!0),Yr("ov_log",Fn),!n}var dt={mode:"free",yaw:2.4,pitch:.12,dist:120,mapYaw:.5,mapPitch:.6,mapDist:4e6,mapFocus:null,selected:null},De={x:0,y:0,z:0};function Fi(i){let t=x.norm(i),e=x.sub({x:0,y:1,z:0},x.scale(t,t.y));x.len(e)<1e-6&&(e=x.sub({x:1,y:0,z:0},x.scale(t,t.x))),e=x.norm(e);let n=x.norm(x.cross(e,t));return{U:t,N:e,E:n}}function by(){let i=U.veh,t=i.forward(),e=Math.max(i.stackHeight(),4),n=Fe(i.body,U.t);return x.add(x.add(n,i.r),x.scale(t,e*.45))}var ir=at("touch"),vi=new Map,nr=null;ir.addEventListener("pointerdown",i=>{if(bt.init(),vi.set(i.pointerId,{x:i.clientX,y:i.clientY}),ir.setPointerCapture(i.pointerId),vi.size===2){let[t,e]=[...vi.values()];nr={d:Math.hypot(t.x-e.x,t.y-e.y),dist:U.view==="map"?dt.mapDist:dt.dist}}});ir.addEventListener("pointermove",i=>{let t=vi.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,vi.size===1)U.view==="map"?(dt.mapYaw-=e*.006,dt.mapPitch=Math.max(-1.45,Math.min(1.45,dt.mapPitch+n*.006))):(dt.yaw-=e*.006,dt.pitch=Math.max(-1.4,Math.min(1.45,dt.pitch+n*.006)));else if(vi.size===2&&nr){let[s,r]=[...vi.values()],a=Math.hypot(s.x-r.x,s.y-r.y),o=nr.d/Math.max(a,1);U.view==="map"?dt.mapDist=Math.max(ef(),Math.min(4e12,nr.dist*o)):dt.dist=Math.max(tf(),Math.min(2e7,nr.dist*o))}});var jd=i=>{vi.delete(i.pointerId),vi.size<2&&(nr=null)};ir.addEventListener("pointerup",jd);ir.addEventListener("pointercancel",jd);ir.addEventListener("wheel",i=>{let t=Math.exp(i.deltaY*.0015);U.view==="map"?dt.mapDist=Math.max(ef(),Math.min(4e12,dt.mapDist*t)):dt.dist=Math.max(tf(),Math.min(2e7,dt.dist*t))},{passive:!0});function tf(){return U.mode==="eva"?3:8}function ef(){return(dt.mapFocus||U.veh.body).R*1.6}function nf(i,t){let e=i.querySelector(".stick"),n=null,s=a=>{let o=i.getBoundingClientRect(),c=(a.clientX-(o.left+o.width/2))/(o.width/2),l=(a.clientY-(o.top+o.height/2))/(o.height/2),h=Math.hypot(c,l);h>1&&(c/=h,l/=h),e.style.transform=`translate(${c*75}%, ${l*75}%)`,t(c,l,!0)};i.addEventListener("pointerdown",a=>{bt.init(),n=a.pointerId,i.setPointerCapture(n),s(a)}),i.addEventListener("pointermove",a=>{a.pointerId===n&&s(a)});let r=a=>{a.pointerId===n&&(n=null,e.style.transform="",t(0,0,!1))};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}nf(at("joy"),(i,t,e)=>{U.joy={x:i,y:t,on:e}});var Xr={x:0,y:0,on:!1};nf(at("evaJoy"),(i,t,e)=>{Xr.x=i,Xr.y=t,Xr.on=e});function sf(i,t,e){i.addEventListener("pointerdown",s=>{bt.init(),i.classList.add("down"),t(),i.setPointerCapture(s.pointerId)});let n=()=>{i.classList.remove("down"),e&&e()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}sf(at("rollL"),()=>{U.roll=-1},()=>{U.roll=0});sf(at("rollR"),()=>{U.roll=1},()=>{U.roll=0});(()=>{let i=at("thr"),t=null,e=n=>{let s=i.getBoundingClientRect(),r=1-(n.clientY-s.top)/s.height;Ih(Math.max(0,Math.min(1,r)))};i.addEventListener("pointerdown",n=>{bt.init(),t=n.pointerId,i.setPointerCapture(t),e(n)}),i.addEventListener("pointermove",n=>{n.pointerId===t&&e(n)}),i.addEventListener("pointerup",()=>{t=null})})();function Ih(i){U.throttleUI=i,!U.ap.active()&&(U.veh.throttle=U.veh.onPad&&!U.veh.parts.core.lit?0:i)}at("thrCut").onclick=()=>{bt.click(),U.ap.active()&&U.ap.stop(),Ih(0)};at("thrFull").onclick=()=>{bt.click(),Ih(1)};at("stageBtn").onclick=()=>{bt.init(),bt.click();let i=U.veh;if(!U.failed){if(i.onPad&&!i.parts.core.lit){U.startCountdown();return}i.stage()}};at("wUp").onclick=()=>{bt.click();let i=qn.indexOf(U.warp);U.warp=qn[Math.min(qn.length-1,i+1)]};at("wDown").onclick=()=>{bt.click();let i=qn.indexOf(U.warp);U.warp=qn[Math.max(0,i-1)]};at("bCam").onclick=()=>{bt.click();let i=["free","chase","onboard"];dt.mode=i[(i.indexOf(dt.mode)+1)%3],ln(ct("cam_"+dt.mode)),dt.mode==="free"&&(dt.dist=Math.max(dt.dist,60))};at("bMap").onclick=()=>{bt.click(),Jr()};at("bPause").onclick=()=>{bt.click(),Dh()};at("bPause2").onclick=()=>{bt.click(),Dh()};at("bAP").onclick=()=>{bt.click(),Ny()};var Sy=["hold","pro","retro","up","down","off"];function No(){let i=at("sas");i.innerHTML="";for(let t of Sy){let e=document.createElement("button");e.className="btn"+(U.sas===t?" on":""),e.textContent=ct("sas_"+t),e.onclick=()=>{bt.click(),U.sas=t,U.ap.active()&&t!=="hold"&&U.ap.stop(),No()},i.appendChild(e)}}function ln(i,t=""){let e=document.createElement("div");e.className="toast glass "+t,e.textContent=i;let n=at("toasts");for(n.appendChild(e);n.children.length>3;)n.firstChild.remove();setTimeout(()=>e.remove(),3800)}function Gr(i){if(!isFinite(i))return"\u221E";let t=Math.abs(i),e;return t<1e4?e=`${i.toFixed(0)} ${ct("m")}`:t<1e7?e=`${(i/1e3).toFixed(1)} ${ct("km")}`:t<1e10?e=`${(i/1e6).toFixed(2)} ${ct("Mm")}`:e=`${(i/1e9).toFixed(2)} ${ct("Gm")}`,Xe(e)}function _h(i){return Xe(`${Math.abs(i)<100?i.toFixed(1):i.toFixed(0)} ${ct("ms")}`)}function qd(i){if(!isFinite(i))return"\u2014";i=Math.max(0,i);let t=Math.floor(i/86400),e=Math.floor(i%86400/3600),n=Math.floor(i%3600/60),s=Math.floor(i%60),r=a=>String(a).padStart(2,"0");return Xe(t>0?`${t}${ct("days")} ${r(e)}:${r(n)}:${r(s)}`:`${r(e)}:${r(n)}:${r(s)}`)}function Ey(i){let t=U.veh;if(U.mode!=="flight"||t.landed&&!t.engineLit())return;let e=U.joy;if(e.on||U.roll){t.rotateBy(e.y*.7,-e.x*.7,U.roll*.7,i),U.sas!=="hold"&&U.sas!=="off"&&(U.sas="hold",No());return}let n=t.v,s=t.up(),r=null;x.len(n)>1&&(U.sas==="pro"?r=x.norm(n):U.sas==="retro"&&(r=x.scale(x.norm(n),-1))),U.sas==="up"?r=s:U.sas==="down"&&(r=x.scale(s,-1)),r&&t.rotateToward(r,i,.8)}function wy(){let t=U.veh.events.splice(0);for(let e of t)if(e.type==="soi"){U.ap.onSOI(e);let n=Ke[e.to];e.dir==="in"||e.dir==="out"&&n.id!=="sun"?ln(ct("soiIn",{body:e.to})):ln(ct("soiOut",{body:e.from})),Rh(e.to,"visited"),Yn.clear(),sr()}else if(e.type==="stage"){if(e.name==="launch")continue;if(e.name==="chutes"){bt.chute(),ln(ct("chutesOut"));continue}e.name==="les"?bt.pyro():bt.clunk(),ln(ct("sep",{part:"act_"+e.name})),e.debris&&Ay(e.debris)}else if(e.type==="liftoff")U.launched||(U.launched=!0,ln(ct("liftoff"),"big"));else if(e.type==="landed"){bt.thud();let n=Rh(e.body,"landed");ln(e.splash?ct("splash"):ct("landedOn",{body:e.body})),n&&bt.success(),sr()}else e.type==="crash"&&Ty(e)}function Ty(){let i=U.veh;bt.boom();let t=i.up();for(let e=0;e<120;e++){let n=x.norm({x:Math.random()-.5,y:Math.random()-.5,z:Math.random()-.5});Yn.emit(i.body,x.addScaled(i.r,t,3),x.addScaled(x.scale(n,15+Math.random()*50),t,10),2+Math.random()*4,4,30,e<70?1:4,1.2,2)}U.ap.stop(),U.failed=!0,en.root.visible=!1,ln(ct("crash"),"big"),setTimeout(()=>Uy(),2200)}function Ay(i){let t=i.kind==="fairing"?en.petals.map((e,n)=>({grp:e,i:n})):[{grp:null}];for(let e of t){let n;if(i.kind==="fairing"){n=new Dt;let c=e.grp;en.parts.fairing.remove(c),n.add(c),c.position.y=0,c.position.set(0,0,0),n.userData.spinAxis=new P(Math.cos(c.userData.angle),0,-Math.sin(c.userData.angle)).normalize()}else if(n=en.detach(i.kind),!n)continue;Me.add(n);let s=i.q.clone(),r=i.kind==="fairing"?x.norm(new P(Math.cos(e.grp.userData.angle),0,Math.sin(e.grp.userData.angle)).applyQuaternion(s)):i.side,a=i.kind==="fairing"?x.add(x.scale(U.veh.forward(),56-en.bottom),x.v()):x.v(),o=i.kind==="fairing"?x.scale(r,6):i.kind==="boosters"?x.scale(r,.5):x.v();os.push({holder:n,kind:i.kind,body:i.body,r:x.add(i.r,a),v:x.add(i.v,o),q:s,spin:new P((Math.random()-.5)*.3,(Math.random()-.5)*.2,(Math.random()-.5)*.3).multiplyScalar(i.kind==="fairing"?4:1),age:0,landed:!1,axis:n.userData.spinAxis})}}function Ry(i){for(let t=os.length-1;t>=0;t--){let e=os[t];if(e.age+=i,e.body!==U.veh.body||e.age>400){Me.remove(e.holder),os.splice(t,1);continue}if(!e.landed){let r=Math.min(20,Math.ceil(i/.05)),a=i/r;for(let c=0;c<r;c++){let l=x.len(e.r),h=x.scale(e.r,-e.body.mu/(l*l*l)),d=Zs(e.body,l-e.body.R),f=x.len(e.v),u=e.kind==="fairing"?.02:e.kind==="les"?.004:.0015,g=f>0?x.scale(e.v,-.5*d*f*u):x.v();e.v=x.add(e.v,x.scale(x.add(h,g),a)),e.r=x.add(e.r,x.scale(e.v,a));let v=x.scale(e.r,1/l);if(e.body.type==="rocky"&&l-e.body.R-je(e.body,v,2)<1){e.landed=!0,e.v=x.v();break}}let o=new we().setFromEuler(new cn(e.spin.x*i,e.spin.y*i,e.spin.z*i));e.q.multiply(o)}let n=x.sub(De,Fe(e.body,U.t)),s=x.sub(e.r,n);if(x.len(s)>3e5){Me.remove(e.holder),os.splice(t,1);continue}e.holder.position.set(s.x,s.y,s.z),e.holder.quaternion.copy(e.q)}}function rf(){for(let i of os)Me.remove(i.holder);os.length=0}var Ft={r:null,v:x.v(),heading:0,onGround:!0,flagged:!1};function Cy(){let i=U.veh;if(!i.landed||i.onPad||i.crashed||i.body.type!=="rocky")return!1;let t=mi(i.body,i.up(),1,{h:0,r:0,g:0,b:0,water:0});return!t.water||t.h>0}function af(){let i=U.veh,{U:t,E:e}=Fi(i.up()),n=x.add(i.r,x.scale(e,5)),s=x.norm(n);Ft.r=x.scale(s,i.body.R+je(i.body,s,.5)),Ft.v=x.v(),Ft.heading=0,Ft.onGround=!0,U.mode="eva",dt.dist=7,dt.pitch=.25,Oi.root.visible=!0,at("flightUI").classList.add("hide"),at("evaUI").classList.remove("hide")}function of(){U.mode="flight",Oi.root.visible=!1,dt.dist=60,at("flightUI").classList.remove("hide"),at("evaUI").classList.add("hide")}at("bJump").onclick=()=>{if(Ft.onGround){let i=x.norm(Ft.r),t=U.veh.body.g;Ft.v=x.add(Ft.v,x.scale(i,Math.min(4.5,2.2+4/Math.sqrt(t)))),Ft.onGround=!1}};at("bBoard").onclick=()=>{x.dist(Ft.r,U.veh.r)<12&&(bt.click(),of())};at("bFlag").onclick=()=>{bt.click();let i=U.veh.body,{N:t,E:e}=Fi(x.norm(Ft.r)),n=x.add(x.scale(e,Math.cos(Ft.heading)),x.scale(t,Math.sin(Ft.heading)));Fn.flags.push({body:i.id,dir:x.norm(x.add(Ft.r,x.scale(n,1.3))),kind:Pe.flag}),Yr("ov_log",Fn),cf(),ln(ct("flagPlanted",{body:i.id})),bt.success()};at("bSample").onclick=()=>{bt.click();let i=U.veh.body,t=Ft.r;if(!qr.rocks.some(s=>x.dist(x.scale(s.dir,s.r),t)<3.5)&&Math.random()<0)return;let n=Fn.bodies[i.id]||(Fn.bodies[i.id]={visited:!0,orbit:!1,landed:!0,samples:0});n.samples=(n.samples||0)+1,Yr("ov_log",Fn),ln(ct("sampleGot",{n:n.samples})),bt.step()};function Py(i){let t=U.veh.body,e=x.norm(Ft.r),{U:n,N:s,E:r}=Fi(e),a={x:Math.cos(dt.yaw),y:Math.sin(dt.yaw)},o=x.norm(x.add(x.scale(r,-a.x),x.scale(s,-a.y))),c=x.norm(x.cross(o,n)),l=t.g<3?2.2:3.2,h=x.add(x.scale(o,-Xr.y),x.scale(c,Xr.x)),d=x.len(h);d>1&&(h=x.scale(h,1/d));let f=t.mu/x.len2(Ft.r);if(Ft.onGround){let m=x.scale(h,l);Ft.v=m,d>.1&&(Ft.heading=Math.atan2(x.dot(h,s),x.dot(h,r)),Math.random()<i*3*d&&bt.step())}else Ft.v=x.add(Ft.v,x.scale(e,-f*i)),Ft.v=x.add(Ft.v,x.scale(h,l*i*.5));Ft.r=x.add(Ft.r,x.scale(Ft.v,i));let u=x.norm(Ft.r),g=je(t,u,.4),v=t.R+g;if(x.len(Ft.r)<=v){Ft.r=x.scale(u,v),Ft.onGround||(Ft.onGround=!0,bt.step());let m=x.dot(Ft.v,u);m<0&&(Ft.v=x.sub(Ft.v,x.scale(u,m)))}else x.len(Ft.r)>v+.05&&(Ft.onGround=!1);Oi.animate(i,Ft.onGround?d*l:0,!Ft.onGround,t.g<3),at("bBoard").classList.toggle("hide",x.dist(Ft.r,U.veh.r)>12)}function cf(){for(let i of Io)Me.remove(i.mesh);Io.length=0;for(let i of Fn.flags){let t=Ke[i.body],e=zd(i.kind||"bd"),n=je(t,i.dir,.4);Io.push({mesh:e,body:t,r:x.scale(i.dir,t.R+n-.15),dir:i.dir}),Me.add(e)}}var Zr={sun:"#ffd27a",mercury:"#b9a99a",venus:"#f0d39b",earth:"#5fa8ff",moon:"#cfcfcf",mars:"#ff8a5c",jupiter:"#e3b98d",europa:"#e8dccb",saturn:"#f2d99c",titan:"#f0a64a",uranus:"#9fe3ea",neptune:"#5c7cff"},Lo={};function lf(){let i=at("mapLabels");i.innerHTML="";for(let e of pi){let n=document.createElement("div");n.className="mlabel",n.style.color=Zr[e.id],n.innerHTML=`<i></i><span>${ct(e.id)}</span>`,n.onclick=s=>{s.stopPropagation(),bt.click(),Iy(e)},i.appendChild(n),Lo[e.id]=n}let t=document.createElement("div");t.className="mlabel ship",t.innerHTML="<i></i><span>\u25B2</span>",i.appendChild(t),Lo.ship=t,t.onclick=()=>{dt.mapFocus=U.veh.body,dt.selected=null,at("mapInfo").classList.add("hide")}}function Iy(i){dt.selected=i,dt.mapFocus=i,dt.mapDist=Math.max(dt.mapDist,i.R*4),i.children.length&&dt.mapDist<i.children.reduce((n,s)=>Math.max(n,s.a),0)*1.8&&(dt.mapDist=Math.max(i.R*6,Math.min(dt.mapDist,i.children.reduce((n,s)=>Math.max(n,s.a),0)*2.5)));let t=at("mapInfo");t.classList.remove("hide");let e=i!==U.veh.body&&i.id!=="sun";t.innerHTML=`<span style="color:${Zr[i.id]}">\u25CF ${ct(i.id)}</span><span style="color:#9fc0e0">${Gr(i.R)} \xB7 ${Xe(i.g.toFixed(2))} m/s\xB2</span>`+(e?`<button class="btn" id="mapGo">${ct("setTarget")}</button>`:""),e&&(at("mapGo").onclick=()=>{bt.click(),Uh(i),Jr(!1)})}function Jr(i){let t=i!==void 0?i:U.view!=="map";if(U.view=t?"map":"flight",at("mapUI").classList.toggle("hide",!t),at("left").classList.toggle("hide",t),at("navWrap").classList.toggle("hide",t),at("navInfo").classList.toggle("hide",t),at("right").classList.toggle("hide",t),Uo.visible=t,t){dt.mapFocus=U.veh.body;let e=U.veh.orbit();dt.mapDist=Math.max(U.veh.body.R*3.2,Math.min(isFinite(e.ra)?e.ra*2.6:U.veh.body.soi,U.veh.body.soi*1.2)),lf()}else at("mapInfo").classList.add("hide")}var Xd=new Map;function Mh(i,t,e=.6){let n=Xd.get(i);if(!n){let s=new de;s.setAttribute("position",new re(new Float32Array(3*600),3)),n=new Lr(s,new ui({color:t,transparent:!0,opacity:e,depthWrite:!1})),n.frustumCulled=!1,Uo.add(n),Xd.set(i,n)}return n}function Po(i,t){let e=i.geometry.attributes.position.array,n=Math.min(t.length,600);for(let s=0;s<n;s++)e[s*3]=t[s].x,e[s*3+1]=t[s].y,e[s*3+2]=t[s].z;i.geometry.setDrawRange(0,n),i.geometry.attributes.position.needsUpdate=!0}var bh=0;function Ly(i){let t=U.veh;for(let l of pi){if(!l.parentBody)continue;let h=Mh("o_"+l.id,Zr[l.id],.45);if(!h.userData.done){let f=[];for(let u=0;u<=256;u++){let g=u/256*Math.PI*2;f.push({x:Math.cos(g)*l.a,y:0,z:-Math.sin(g)*l.a})}Po(h,f),h.userData.done=!0}let d=x.sub(Fe(l.parentBody,U.t),De);h.position.set(d.x,d.y,d.z)}bh-=i;let e=Mh("traj",8316807,.95),n=Mh("traj2",16766287,.9);if(bh<=0)if(bh=.2,t.landed)Po(e,[]),n.visible=!1;else{Po(e,ah(t.r,t.v,t.body.mu,t.body.soi,300));let l=uh(t.r,t.v,t.body,U.t);if(n.visible=!1,l<1e11){let h=gn(t.r,t.v,l*1.0001,t.body.mu);for(let d of t.body.children){let f=ke(d,U.t+l);if(x.dist(h.r,f)<d.soi*1.01){let u=x.sub(h.r,f),g=x.sub(h.v,Mn(d,U.t+l));Po(n,ah(u,g,d.mu,d.soi,200)),n.userData.body=d,n.userData.tAt=U.t+l,n.visible=!0}}}}let s=x.sub(Fe(t.body,U.t),De);if(e.position.set(s.x,s.y,s.z),n.visible){let l=n.userData.body,h=x.sub(x.add(Fe(l.parentBody,U.t),ke(l,n.userData.tAt)),De);n.position.set(h.x,h.y,h.z)}let r=window.innerWidth,a=window.innerHeight,o=new P,c=(l,h)=>{if(o.set(h.x,h.y,h.z).project(tn),o.z>1||o.z<-1){l.style.display="none";return}l.style.display="",l.style.left=`${(o.x*.5+.5)*r}px`,l.style.top=`${(-o.y*.5+.5)*a}px`};for(let l of pi){let h=Lo[l.id];if(!h)continue;let d=x.sub(Fe(l,U.t),De),f=x.len(d);if(l.parentBody&&l.parentBody.id!=="sun"&&l.a/f<.012){h.style.display="none";continue}c(h,d),h.classList.toggle("sel",dt.selected===l)}c(Lo.ship,x.sub(x.add(Fe(t.body,U.t),t.r),De))}function rr(i,t){let e=at("modal"),n=at("panel");n.innerHTML=i,e.classList.remove("hide"),e.onclick=s=>{s.target===e&&wn()},t&&t(n)}function wn(){at("modal").classList.add("hide"),U.mode!=="menu"&&(U.paused=!1)}function tr(i,t,e){return`<div class="seg" data-seg="${i}">${t.map(([n,s])=>`<button class="btn ${e===n?"on":""}" data-v="${n}">${ct(s)}</button>`).join("")}</div>`}function Lh(){rr(`<h2>${ct("settings")}</h2>
    <div class="opt"><span>${ct("language")}</span>${tr("lang",[["en","English"],["bn","\u09AC\u09BE\u0982\u09B2\u09BE"]],To())}</div>
    <div class="opt"><span>${ct("graphics")}</span>${tr("gfx",[["low","low"],["medium","medium"],["high","high"]],Pe.gfx)}</div>
    <div class="opt"><span>${ct("sound")}</span>${tr("sound",[["1","on"],["0","off"]],Pe.sound?"1":"0")}</div>
    <div class="opt"><span>${ct("music")}</span>${tr("music",[["1","on"],["0","off"]],Pe.music?"1":"0")}</div>
    <div class="opt"><span>${ct("fuel")}</span>${tr("fuel",[["realistic","realistic"],["unlimited","unlimited"]],Pe.fuel)}</div>
    <div class="opt"><span>${ct("flag")}</span>${tr("flag",[["bd","flagBD"],["ov","flagOV"]],Pe.flag)}</div>
    <button class="btn" id="setClose">${ct("close")}</button>`,i=>{i.querySelectorAll("[data-seg]").forEach(t=>t.querySelectorAll("button").forEach(e=>e.onclick=()=>{bt.init(),bt.click();let n=t.dataset.seg,s=e.dataset.v;n==="lang"?Ao(s):n==="gfx"?(Pe.gfx=s,Jd()):n==="sound"?(Pe.sound=s==="1",bt.setEnabled(Pe.sound)):n==="music"?(Pe.music=s==="1",bt.setMusic(Pe.music)):n==="fuel"?(Pe.fuel=s,U.veh.unlimitedFuel=s==="unlimited"):n==="flag"&&(Pe.flag=s),Yr("ov_settings",Pe),Lh()})),at("setClose").onclick=()=>{bt.click(),wn()}})}function Dy(){let i=pi.filter(t=>t.id!=="sun").map(t=>{let e=Fn.bodies[t.id]||{},n=Fn.flags.filter(r=>r.body===t.id).length,s=r=>r?'<b style="color:#7ee787">\u2714</b>':'<span style="opacity:.35">\u2014</span>';return`<div class="opt"><span style="color:${Zr[t.id]}">\u25CF ${ct(t.id)}</span><span>${ct("visited")} ${s(e.visited)} \xB7 ${ct("orbited")} ${s(e.orbit)} \xB7 ${ct("landed")} ${s(e.landed)} \xB7 ${ct("flags")} ${Xe(n)} \xB7 ${ct("samples")} ${Xe(e.samples||0)}</span></div>`}).join("");rr(`<h2>${ct("explorerLog")}</h2>${i}<button class="btn" id="logClose">${ct("close")}</button>`,()=>{at("logClose").onclick=()=>{bt.click(),wn()}})}function Dh(){U.paused=!0,rr(`<h2>${ct("paused")}</h2>
    <button class="btn" id="pRes">${ct("resume")}</button>
    <button class="btn" id="pSet">${ct("settings")}</button>
    <button class="btn" id="pRev">${ct("revert")}</button>
    <button class="btn" id="pMenu">${ct("mainMenu")}</button>`,()=>{at("pRes").onclick=()=>{bt.click(),wn()},at("pSet").onclick=()=>{bt.click(),Lh()},at("pRev").onclick=()=>{bt.click(),wn(),Fo()},at("pMenu").onclick=()=>{bt.click(),wn(),sr(),Nh()}})}function Uy(){rr(`<h2>${ct("failed")}</h2><button class="btn" id="fRev">${ct("tryAgain")}</button><button class="btn" id="fMenu">${ct("mainMenu")}</button>`,()=>{at("fRev").onclick=()=>{bt.click(),wn(),Fo()},at("fMenu").onclick=()=>{bt.click(),wn(),Nh()}})}function Ny(){let i=U.veh,t=i.body,e=i.orbit(),n=!i.landed&&e.e<1&&e.rp>t.R+(t.atmo?t.atmo.h:0),s=[];U.ap.active()&&s.push(["cancel","ap_cancel",""]),i.onPad?s.push(["ascent","ap_launchOrbit","ap_launchOrbitD"]):i.landed&&s.push(["ascent","ap_takeoff","ap_takeoffD"]),!i.landed&&!i.onPad&&s.push(["circ","ap_circ","ap_circD"]),!i.landed&&t.type==="rocky"&&s.push(["land","ap_land","ap_landD"]),s.push(["goto","ap_goto","ap_gotoD"]),t.id!=="earth"&&s.push(["home","ap_home","ap_homeD"]);let r=`<h2>${ct("autopilot")}</h2>`+s.map(([a,o,c])=>{let l=a==="circ"&&e.e>=1&&!isFinite(e.ra)&&e.rp>t.soi||a==="land"&&!n&&!(i.altitude()<(t.atmo?t.atmo.h:3e4))?"disabled":"";return`<button class="btn apItem" data-ap="${a}" ${l}><span>${ct(o)}</span>${c?`<small>${ct(c)}</small>`:""}</button>`}).join("");rr(r,a=>{a.querySelectorAll("[data-ap]").forEach(o=>o.onclick=()=>{bt.click();let c=o.dataset.ap;wn(),c==="cancel"?U.ap.stop("ap_off"):c==="ascent"?U.ap.startAscent():c==="circ"?U.ap.startCirc():c==="land"?U.ap.startLand():c==="goto"?Oy():c==="home"&&Uh(Ke.earth,!0)})})}function Fy(i,t){let e=mo(i,t),n=0,s=0,r=i,a=i.R+ns(i),o=(c,l,h)=>Math.sqrt(l*l+2*c.mu/h)-Math.sqrt(c.mu/h);return e.forEach((c,l)=>{let h=c.to,d=e[l+1],f=dh(h,d,!1);if(c.type==="side"){let u=r.parentBody,g=r.a,v=h.a,m=u.mu,p=(g+v)/2,y=Math.abs(Math.sqrt(m/g)*(Math.sqrt(2*v/(g+v))-1)),M=Math.abs(Math.sqrt(m/v)*(1-Math.sqrt(2*g/(g+v))));n+=o(r,y,a)+o(h,M,f),s+=Math.PI*Math.sqrt(p*p*p/m)}else if(c.type==="up"){let u=h,g=r.a,v=Math.sqrt(2*u.mu*f/(g*(g+f)));n+=o(r,r.vOrb-v,a);let m=Math.sqrt(2*u.mu/f-2*u.mu/(g+f));u.id!=="earth"&&(n+=m-Math.sqrt(u.mu/f));let p=(g+f)/2;s+=Math.PI*Math.sqrt(p*p*p/u.mu)}else{let u=r,g=h.a,v=(a+g)/2;n+=Math.abs(Math.sqrt(u.mu/a)*(Math.sqrt(2*g/(a+g))-1));let m=Math.sqrt(u.mu/g)*Math.sqrt(2*a/(a+g));n+=o(h,Math.abs(Math.sqrt(u.mu/g)-m),f),s+=Math.PI*Math.sqrt(v*v*v/u.mu)}r=h,a=f}),{dv:n,time:s}}function Oy(){let i=U.veh,t=i.deltaV(),e=pi.filter(s=>s.id!=="sun"&&s!==i.body),n=`<h2>${ct("pickTarget")}</h2><div class="grid">`+e.map(s=>{let r=Fy(i.body,s),a=i.unlimitedFuel||r.dv<t,o=r.time/86400,c=o>=1?`${Xe(o.toFixed(0))} ${ct("days")}`:`${Xe((r.time/3600).toFixed(1))} ${ct("hours")}`;return`<button class="btn tgt" data-t="${s.id}"><i style="background:${Zr[s.id]}"></i><div><span>${ct(s.id)} <b style="color:${a?"#7ee787":"#ff6b6b"}">\u25CF</b></span><small>\u0394v \u2248 ${Xe(Math.round(r.dv))} ${ct("ms")} \xB7 ${c}</small></div></button>`}).join("")+`</div><div style="font-size:calc(var(--fs)*.85);color:#9fc0e0">${ct("available")}: \u0394v ${i.unlimitedFuel?"\u221E":Xe(Math.round(t))} ${ct("ms")} \xB7 <b style="color:#7ee787">\u25CF</b>/<b style="color:#ff6b6b">\u25CF</b></div><button class="btn" id="tClose">${ct("close")}</button>`;rr(n,s=>{s.querySelectorAll("[data-t]").forEach(r=>r.onclick=()=>{bt.click(),wn(),Uh(Ke[r.dataset.t])}),at("tClose").onclick=()=>{bt.click(),wn()}})}function Uh(i,t=!1){let e=U.veh;if(e.onPad){U.ap.startTransfer(i,t);return}let n=e.orbit();if(!e.landed&&n.e>=1&&e.body!==i){ln(ct("ap_need_orbit"));return}U.ap.startTransfer(i,t)||ln(ct("ap_fail"))}var Sh=0;function sr(){U.mode==="menu"||U.failed||U.veh.crashed||Yr("ov_save",{t:U.t,veh:U.veh.serialize(),launched:U.launched})}function By(){let i=Do("ov_save");return i?(U.veh=new ss,U.veh.load(i.veh),U.t=i.t,U.launched=i.launched,U.veh.unlimitedFuel=Pe.fuel==="unlimited",U.ap=new rs(U),!0):!1}function hf(){Me.remove(en.root);let i=new Hr;Object.assign(en,i),Me.add(en.root),en.root.visible=!0}function uf(){U.mode="flight",U.view="flight",U.paused=!1,U.failed=!1,U.countdown=null,U.warp=1,U.sas="hold",rf(),Yn.clear(),hf(),at("menu").classList.add("hide"),at("langSw").classList.add("hide"),at("hud").classList.remove("hide"),at("flightUI").classList.remove("hide"),at("evaUI").classList.add("hide"),Jr(!1),dt.mode="free",dt.dist=U.veh.onPad?140:60,dt.yaw=2.4,dt.pitch=.1,No(),Ro(),cf(),at("loading").classList.remove("hide"),Wr=0,df=performance.now(),at("tip").textContent=U.veh.onPad?ct("tipLaunch"):ct("tipLook"),setTimeout(()=>{at("tip").textContent=""},9e3)}var Wr=-1,df=0;function Fo(){U.veh=new ss,U.veh.unlimitedFuel=Pe.fuel==="unlimited",U.ap=new rs(U),U.launched=!1,U.throttleUI=0,uf()}function Nh(){U.mode="menu",U.view="flight",U.veh=new ss,U.ap=new rs(U),U.countdown=null,U.failed=!1,hf(),rf(),at("menu").classList.remove("hide"),at("langSw").classList.remove("hide"),at("hud").classList.add("hide"),at("mCont").classList.toggle("hide",!Do("ov_save")),dt.mode="free",dt.dist=190,dt.pitch=.05,dt.yaw=2.9,Oi.root.visible=!1,Uo.visible=!1}at("mNew").onclick=()=>{bt.init(),bt.click(),Fo()};at("mCont").onclick=()=>{bt.init(),bt.click(),By()&&uf()};at("mLog").onclick=()=>{bt.init(),bt.click(),Dy()};at("mSet").onclick=()=>{bt.init(),bt.click(),Lh()};document.querySelectorAll("#langSw [data-lang]").forEach(i=>i.onclick=()=>{bt.init(),bt.click(),Ao(i.dataset.lang)});Gd(()=>{Ro(),No(),document.querySelectorAll("#langSw [data-lang]").forEach(i=>i.classList.toggle("on",i.dataset.lang===To())),U.view==="map"&&lf()});window.onAndroidBack=()=>at("modal").classList.contains("hide")?U.view==="map"?(Jr(!1),!0):U.mode==="eva"?(of(),!0):U.mode==="flight"?(Dh(),!0):!1:(wn(),!0);window.ovSave=()=>sr();document.addEventListener("visibilitychange",()=>{document.hidden&&sr()});var Eh=0,En=null;function zy(){let i=U.veh,t=i.body,e=i.orbit(),n=i.landed?0:i.terrainAlt(),s=x.len(i.v),r=x.dot(i.v,i.up()),a=i.landed?ct("landedAt",{body:t.id}):e.e<1&&e.rp>t.R+(t.atmo?t.atmo.h:0)?ct("orbitAround",{body:t.id}):ct("flyingAt",{body:t.id}),o=(p,y)=>`<div class="row"><span class="k">${p}</span><span class="v">${y}</span></div>`,c=`<div class="hd">${a}</div>`;c+=o(ct("altitude"),Gr(i.altitude()>5e4?i.altitude():n)),c+=o(ct("speed"),_h(s)),c+=o(ct("vspeed"),_h(r)),i.landed||(c+=o(ct("apoapsis"),e.e<1?Gr(e.ra-t.R):"\u221E"),c+=o(ct("periapsis"),Gr(e.rp-t.R))),c+=o(ct("time"),qd(U.t)),i.gforce>.05&&!i.landed&&(c+=o(ct("gforce"),Xe(i.gforce.toFixed(1)))),at("data").innerHTML=c;let l=U.warpEff||1;at("wVal").textContent=Xe(l>=1e3?l>=1e6?`${l/1e6}M\xD7`:`${l/1e3}k\xD7`:`${l}\xD7`);let h=at("apmsg");if(U.ap.active()){h.classList.remove("hide");let p=U.ap.mode==="land"?"ap_landmsg":U.ap.msg||"autopilot",y=U.ap.eta!==void 0&&(U.ap.phase.includes("wait")||U.ap.phase==="coast")&&U.ap.eta<1e10?` \xB7 ${ct("eta")} ${qd(U.ap.eta)}`:"";h.textContent=`\u{1F916} ${ct(p)}${y}`}else h.classList.add("hide");let d=i.parts,f=[],u=(p,y)=>`<div class="fbar"><span class="nm">${ct(p)}</span><span class="bar"><i style="width:${Math.max(0,Math.min(100,y*100)).toFixed(0)}%"></i></span></div>`;d.boosters.attached&&f.push(u("act_boosters",d.boosters.fuel/d.boosters.maxFuel)),d.core.attached&&f.push(u("act_core",d.core.fuel/d.core.maxFuel)),d.upper.attached&&f.push(u("act_upper",d.upper.fuel/d.upper.maxFuel)),d.lander.attached&&f.push(u("act_lander",d.lander.fuel/d.lander.maxFuel)),at("fuel").innerHTML=f.join("")+`<div id="dv">${ct("deltaV")} ${i.unlimitedFuel?"\u221E":Xe(Math.round(i.deltaV()))} ${ct("ms")}</div>`;let g=i.nextAction();at("stageNext").textContent=g?ct("act_"+g):"\u2014",at("stageBtn").style.opacity=g?1:.4;let v=i.throttle;at("thrFill").style.height=`${v*100}%`,at("thrKnob").style.bottom=`${v*100}%`,at("thrTxt").textContent=Xe(`${Math.round(v*100)}%`),at("niSpd").textContent=_h(s),at("niAlt").textContent=Gr(n);let m=Cy()&&U.mode==="flight";m&&!En?(En=document.createElement("button"),En.className="btn",En.id="bEVA",En.textContent=ct("eva"),En.onclick=()=>{bt.click(),af()},at("topr").insertBefore(En,at("topr").firstChild)):!m&&En&&(En.remove(),En=null),En&&(En.textContent=ct("eva"))}var Yd={h:0,r:0,g:0,b:0,water:0},wh=null,$d=null;function ky(i,t,e){if(!i.atmo)return[1,1,1];let n=$r[i.id].atmoU,s=x.len(t),r=Math.max(0,s-i.R);if(r>i.atmo.h)return[1,1,1];let a=x.scale(t,1/s),o=x.dot(a,e),c=-x.dot(t,e);if(c>0){let y=x.add(t,x.scale(e,c));if(x.len(y)<i.R*.999)return[0,0,0]}let l=n.uAHR.value,h=n.uAHM.value,d=Math.sqrt(s/l*1.5708),f=Math.sqrt(s/h*1.5708),u=Math.max(o,0),g=Math.exp(-r/l)*l*d/((d-1)*u+1),v=Math.exp(-r/h)*h*f/((f-1)*u+1),m=n.uABetaR.value,p=n.uABetaM.value;return[Math.exp(-(m.x*g+p.x*1.1*v)),Math.exp(-(m.y*g+p.y*1.1*v)),Math.exp(-(m.z*g+p.z*1.1*v))]}function Hy(i){var $;let t=U.veh,e=U.t,n,s;if(U.view==="map"){let V=dt.mapFocus||t.body;n=Fe(V,e);let j=Math.cos(dt.mapPitch),nt={x:Math.cos(dt.mapYaw)*j*dt.mapDist,y:Math.sin(dt.mapPitch)*dt.mapDist,z:Math.sin(dt.mapYaw)*j*dt.mapDist};x.set(De,x.add(n,nt)),tn.up.set(0,1,0),tn.lookAt(-nt.x,-nt.y,-nt.z)}else{U.mode==="eva"?n=x.add(Fe(t.body,e),x.addScaled(Ft.r,x.norm(Ft.r),1.2)):n=by();let V=Fe(t.body,e);s=x.norm(x.sub(n,V));let{U:j,N:nt,E:Mt}=Fi(s),St,Lt=null,jt=j;if(dt.mode==="chase"&&U.mode==="flight"){let N=t.forward(),fe=x.norm(x.cross(N,j.y>.99?Mt:j));St=x.add(x.scale(N,-dt.dist*.9),x.scale(fe,dt.dist*.25)),St=x.add(St,x.scale(j,dt.dist*.15))}else if(dt.mode==="onboard"&&U.mode==="flight"){let N=t.forward(),fe=new P(1,0,0).applyQuaternion(t.q),Ot={x:fe.x,y:fe.y,z:fe.z},Bt=t.stackHeight(),At=t.parts.core.attached?2.6:2.4;St=x.add(x.scale(N,Bt*.42),x.scale(Ot,At+.6)),Lt=x.add(x.scale(N,-Bt*.9),x.scale(Ot,At*.3)),jt=Ot}else{let N=Math.cos(dt.pitch);St=x.add(x.add(x.scale(Mt,Math.cos(dt.yaw)*N*dt.dist),x.scale(nt,Math.sin(dt.yaw)*N*dt.dist)),x.scale(j,Math.sin(dt.pitch)*dt.dist))}let Ht=x.add(n,St);if(t.body.type==="rocky"){let N=x.sub(Ht,V),fe=x.len(N),Ot=je(t.body,x.scale(N,1/fe),2),Bt=t.body.R+Ot+2+Math.min(60,dt.dist*.04);fe<Bt&&(Ht=x.add(V,x.scale(N,Bt/fe)))}x.set(De,Ht),tn.up.set(jt.x,jt.y,jt.z);let oe=Lt?x.sub(x.add(n,Lt),De):x.sub(n,De);tn.lookAt(oe.x,oe.y,oe.z)}tn.position.set(0,0,0),tn.updateMatrixWorld();let r=U.view==="map"&&dt.mapFocus||t.body,a=x.sub(De,Fe(t.body,e)),o=x.len(a)-t.body.R;tn.near=U.view==="map"?Math.max(1,dt.mapDist*.001):o>2e5?5:.25,tn.far=3e13,tn.updateProjectionMatrix();let c={x:0,y:0,z:0},l=x.norm(x.sub(c,De)),h=x.len(De),d=3.2*Math.min(4,Math.pow(Wd/Math.max(h,1e9),.85)),f=t.body,u=ky(f,a,l),g=1;for(let V of[f,f.parentBody].filter(j=>j&&j.type!=="star")){let j=x.sub(De,Fe(V,e)),nt=-x.dot(j,l);if(nt>0){let Mt=x.add(j,x.scale(l,nt));x.len(Mt)<V.R*.998&&(g=0)}}let v=new It(u[0]*g,u[1]*g,u[2]*g);rn.color.copy(v),rn.intensity=d;let m=U.view==="map"?{x:0,y:0,z:0}:x.sub(n,De);rn.target.position.set(m.x,m.y,m.z),rn.position.set(m.x+l.x*400,m.y+l.y*400,m.z+l.z*400);let p=U.mode==="eva"?25:Math.max(45,t.stackHeight()*.9),y=rn.shadow.camera;y.left=-p,y.right=p,y.top=p,y.bottom=-p,y.near=50,y.far=900,y.updateProjectionMatrix();let M=x.norm(a),_=x.dot(M,l),I=Zs(f,o),T=Br.smoothstep(_,-.18,.25),w=new It(.02,.025,.035),R=new It(.01,.01,.01),b=1;if(f.atmo&&o<f.atmo.h){let V=$r[f.id].atmoU.uABetaR.value,j=Math.min(1,I/f.atmo.rho0*1.2+.1),nt=new It(V.x,V.y,V.z).multiplyScalar(1/Math.max(V.x,V.y,V.z));f.id!=="earth"&&nt.set(f.atmo.color[0],f.atmo.color[1],f.atmo.color[2]),w=nt.multiplyScalar(.55*T*j+.015),R=new It(.35,.3,.25).multiplyScalar(.35*T+.01)}else if((f.type==="rocky"||f.type==="gas")&&o<f.R*2){let V=mi(f,M,5e4,Yd),j=Math.min(1,f.R/Math.max(o,1)*.6);R=new It(V.r,V.g,V.b).multiplyScalar((.9*T+.01)*j),f.id==="earth"&&R.lerp(new It(.35,.5,.8).multiplyScalar(.9*T*j),.5)}Vr.color.copy(w),Vr.groundColor.copy(R),Vr.intensity=b*Math.min(1.5,d/3.2+.3),Vr.position.set(M.x,M.y,M.z);let S=f.atmo&&o<f.atmo.h?f.id==="earth"?T>.6?"day":T>.05?"dusk":"space":"mars":"space";Me.environment=Kd[S],Me.environmentIntensity=S==="space"?.35:.7*Math.max(.15,T);let C=f.atmo&&o<f.atmo.h?T*Math.min(1,Math.exp(-o/f.atmo.H)*(f.atmo.rho0>.5?6:30)):0;Ah.fade.value=Br.clamp(1-C*1.3,0,1)*(U.view==="map"?.7:1),Ye.toneMappingExposure=1+(1-T)*(f.atmo&&o<f.atmo.h?.6:0);for(let V of Ph){let j=V.body,nt=Fe(j,e),Mt=x.sub(nt,De),St=j.type==="star"?{x:1,y:0,z:0}:x.norm(x.scale(nt,-1)),Lt=j===t.body||U.view==="map"&&j===dt.mapFocus,jt=3.2*Math.min(4,Math.pow(Wd/Math.max(x.len(nt),1e9),.85)),Ht=Lt?Pe.gfx==="low"?4:7:1.2,oe=Pe.gfx==="low"?.7:Pe.gfx==="medium"?1:1.3;V.sunTCamU.value.set(Math.max(u[0],.03),Math.max(u[1],.03),Math.max(u[2],.03)),j!==t.body&&V.sunTCamU.value.set(1,1,1),V.update(Mt,St,jt,e,Ht,x.scale(Mt,-1),oe)}let D=x.add(Fe(t.body,e),t.r),F=x.sub(D,De);en.root.position.set(F.x,F.y,F.z),en.root.quaternion.copy(t.q);let H=t.pressureRatio();en.sync(t,i,H),en.root.visible=!U.failed&&U.view!=="map"||U.view==="map"&&!1;let Z=Fe(Ke.earth,e),X=je(Ke.earth,bn,1),st=x.add(Z,x.scale(bn,Ke.earth.R+X)),k=x.sub(st,De),K=x.len(k);if(er.group.visible=K<3e5&&U.view!=="map",er.group.visible){er.group.position.set(k.x,k.y,k.z);let{U:V,E:j}=Fi(bn),nt=new Qt().makeBasis(new P(j.x,j.y,j.z),new P(V.x,V.y,V.z),new P().crossVectors(new P(j.x,j.y,j.z),new P(V.x,V.y,V.z)));er.group.quaternion.setFromRotationMatrix(nt),er.update(U.countdown,U.launched||t.parts.core.lit,T<.2)}Vy(i,H);let J=x.sub(De,Fe(Yn.body||t.body,e));if(Yn.update(Math.min(i,.1)*Math.min(U.warpEff||1,4),J,new It(v.r*d*.35,v.g*d*.35,v.b*d*.35),new It(w.r*.8+.03,w.g*.8+.03,w.b*.8+.03),l,window.innerHeight*Ye.getPixelRatio()/(2*Math.tan(tn.fov*Math.PI/360))),Yn.points.visible=U.view!=="map",Ry(Math.min(i,.1)*Math.min(U.warpEff||1,4)),U.mode==="eva"){let V=x.sub(x.add(Fe(t.body,e),Ft.r),De);Oi.root.position.set(V.x,V.y,V.z);let{U:j,N:nt,E:Mt}=Fi(x.norm(Ft.r)),St=x.add(x.scale(Mt,Math.cos(Ft.heading)),x.scale(nt,Math.sin(Ft.heading))),Lt=new P(St.x,St.y,St.z),jt=new P(j.x,j.y,j.z),Ht=new P().crossVectors(jt,Lt);Oi.root.quaternion.setFromRotationMatrix(new Qt().makeBasis(Ht,jt,Lt))}let lt=t.body.type==="rocky"&&t.body.id!=="earth"&&(t.landed||t.terrainAlt()<400)&&U.view!=="map";if(qr.group.visible=lt,lt){let V=x.norm(U.mode==="eva"?Ft.r:t.r);if(!wh||$d!==t.body||x.dist(V,wh)*t.body.R>45){wh=V,$d=t.body;let j=mi(t.body,V,1,Yd);qr.rebuild(t.body,V,nt=>je(t.body,nt,.5),[Math.pow(j.r,.4545)*.85,Math.pow(j.g,.4545)*.85,Math.pow(j.b,.4545)*.85])}qr.place(a)}for(let V of Io){let j=V.body===t.body&&U.view!=="map";if(V.mesh.visible=j,!j)continue;let nt=x.sub(x.add(Fe(V.body,e),V.r),De);if(x.len(nt)>8e3){V.mesh.visible=!1;continue}V.mesh.position.set(nt.x,nt.y,nt.z),V.mesh.quaternion.setFromUnitVectors(new P(0,1,0),new P(V.dir.x,V.dir.y,V.dir.z))}let Ut=U.view==="map"?.25:Math.max(.15,Math.min(1,300/Math.max(x.len(F),1))),Yt=t.engineLit()&&((($=t.parts[t.activeStageKey()])==null?void 0:$.fuel)>0||t.unlimitedFuel);if(bt.update({thrust:Yt?t.throttle:0,pressure:H,bigEngine:t.parts.core.attached,near:Ut,dynP:t.dynP||0,heat:t.heat||0,speed:x.len(t.v)}),U.view!=="map"&&U.mode==="flight"){let V=x.len(t.v)>.5?x.norm(t.v):null;Qd.update(t.q,t.up(),V,null)}}function Vy(i,t){var l;let e=U.veh;if(U.failed||i<=0)return;let n=e.engineLit()&&e.throttle>0&&(((l=e.parts[e.activeStageKey()])==null?void 0:l.fuel)>0||e.unlimitedFuel),s=e.forward(),r=e.q,a=e.up(),o=e.terrainAlt(),c=e.body;if(n&&t>.01&&(U.warpEff||1)<=4){let h=en.activeNozzles(e),d=(e.parts.core.attached?70:25)*e.throttle*Math.min(1,t*3),f=Math.min(8,Math.floor(d*i+Math.random()));for(let u=0;u<f;u++){let g=h[Math.floor(Math.random()*h.length)],v=new P(g.x,g.y-3,g.z).applyQuaternion(r),m=x.add(e.r,{x:v.x,y:v.y,z:v.z}),p=x.add(x.scale(s,-(40+Math.random()*40)),{x:(Math.random()-.5)*8,y:(Math.random()-.5)*8,z:(Math.random()-.5)*8});Yn.emit(c,m,x.add(e.v,p),6+Math.random()*6,2+g.r*2,18+Math.random()*14,(o<3e3,0),1.4,.4)}}if(n&&e.parts.core.attached&&o<160&&c.id==="earth"){let{U:h,N:d}=Fi(a),f=Math.min(10,Math.floor(40*i+Math.random()));for(let u=0;u<f;u++){let g=Math.random()<.5?1:-1,v=x.scale(bn,c.R+je(c,bn,1)+3),m=x.add(v,x.scale(d,g*(5+Math.random()*10))),p=x.add(x.scale(d,g*(25+Math.random()*35)),x.add(x.scale(h,3+Math.random()*8),x.scale(x.norm(x.cross(h,d)),(Math.random()-.5)*20)));Yn.emit(c,m,p,10+Math.random()*8,8,40+Math.random()*30,u%6===0?1:0,.35,1.2)}}if(n&&c.type==="rocky"&&o<40&&!e.parts.core.attached&&c.id!=="earth"){let{U:h,N:d,E:f}=Fi(a),u=Math.min(6,Math.floor(30*i*e.throttle*(1-o/40)+Math.random()));for(let g=0;g<u;g++){let v=Math.random()*Math.PI*2,m=x.add(x.scale(f,Math.cos(v)),x.scale(d,Math.sin(v))),p=x.scale(a,c.R+je(c,a,1)+.5);Yn.emit(c,x.add(p,x.scale(m,2)),x.add(x.scale(m,15+Math.random()*20),x.scale(h,2)),2.5+Math.random()*2,2,12,2,c.atmo?.8:.15,0)}}if(e.heat>3e6&&!e.landed){let h=Math.min(6,Math.floor(Math.min(1,e.heat/3e7)*60*i+Math.random()));for(let d=0;d<h;d++){let f=x.norm(e.v);Yn.emit(c,x.addScaled(e.r,f,-3),x.add(e.v,x.scale(f,-300-Math.random()*200)),.8+Math.random()*.6,4,14,3,1.5,0)}}}function ff(i){if(U.countdown===null){at("countdown").classList.add("hide");return}U.countdown-=i;let t=Math.ceil(U.countdown),e=at("countdown");e.classList.remove("hide"),e.textContent=t>0?Xe(t):ct("liftoff"),t<U.lastBeep&&t>=0&&(U.lastBeep=t,bt.beep(t===0));let n=U.veh;U.countdown<=0&&!n.parts.core.lit&&(n.throttle=U.ap.active()?1:Math.max(U.throttleUI,1),U.throttleUI=n.throttle,n.doAction("launch")),U.countdown<-1.5&&(U.countdown=null,e.classList.add("hide"))}var Zd=performance.now(),Th=0,pf=0;function mf(i){requestAnimationFrame(mf),pf++;let t=Math.min(.1,(i-Zd)/1e3);if(Zd=i,U.mode==="menu"?(Th+=t,dt.yaw=2.9+Math.sin(Th*.05)*.6,dt.pitch=.04+Math.sin(Th*.07)*.03,U.t+=t*20):!U.paused&&Wr<0&&(ff(t),U.mode==="eva"?(Py(t),U.t+=t):ph(U,t),U.veh.parts.core.lit&&U.veh.onPad,Sh+=t,Sh>20&&(Sh=0,sr())),Hy(U.paused?0:t),U.view==="map"&&Ly(t),Wr>=0){Wr++;let e=$r[U.veh.body.id].terrain,n=e?e.pending:0,s=(performance.now()-df)/1e3;at("loadBar").style.width=`${Math.min(100,s/6*100)}%`,(s>.8&&n===0||s>7)&&(Wr=-1,at("loading").classList.add("hide"))}if(Eh-=t,Eh<=0&&U.mode!=="menu"&&(Eh=.1,zy()),Ye.setViewport(0,0,window.innerWidth,window.innerHeight),Ye.clear(),Ye.render(Me,tn),U.mode==="flight"&&U.view!=="map"&&!at("hud").classList.contains("hide")){let e=at("navWrap").getBoundingClientRect();Qd.render(Ye,{x:e.left,y:window.innerHeight-e.bottom,w:e.width,h:e.height})}}Ao(To());Ro();Nh();Ch();requestAnimationFrame(mf);function Gy(i,t,e){let n=Ke[i],s=U.veh,r=s.parts;r.boosters.attached=r.core.attached=r.les.attached=r.fairing.attached=!1,t!=="orbitFull"&&(r.upper.attached=!1),r.lander.lit=!0,s.onPad=!1,U.launched=!0,s.body=n;let a=x.norm(x.scale(Fe(n,U.t),-1)),o=x.norm(e||x.add(x.rotY(a,-.9),{x:0,y:.08,z:0}));if(t==="landed")s.r=x.scale(o,n.R+je(n,o,1)+.04),s.v=x.v(),s.landed=!0,r.lander.legs=!0,en.setLegs(1);else{let c=n.R+ns(n);s.r=x.scale(o,c),s.v=x.scale(x.norm(x.cross({x:0,y:1,z:0},o)),Math.sqrt(n.mu/c)),s.landed=!1}return s.q.setFromUnitVectors(new P(0,1,0),new P(o.x,o.y,o.z)),n.id}window.__ov={teleport:Gy,startEVA:af,sim:i=>{let t=Math.round(i*60);for(let e=0;e<t;e++)ff(1/60),ph(U,1/60);return U.veh.altitude()},terrainPoolSize:vo,frames:()=>pf,game:U,cam:dt,settings:Pe,toast:ln,newLaunch:Fo,toggleMap:Jr,pv:$r,renderer:Ye,scene:Me,camera:tn};})();
