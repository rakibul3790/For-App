(()=>{var gf=0,Hh=1,vf=2;var ed=1,Hl=2,ei=3,Ci=0,Ne=1,Le=2,Ri=0,As=1,oi=2,Vh=3,Gh=4,Vl=5,qi=100,xf=101,_f=102,yf=103,Mf=104,bf=200,Gl=201,Sf=202,Ef=203,vc=204,Tr=205,wf=206,Tf=207,Af=208,Rf=209,Cf=210,Pf=211,If=212,Lf=213,Df=214,xc=0,_c=1,yc=2,Is=3,Mc=4,bc=5,Sc=6,Ec=7,nd=0,Uf=1,Nf=2,kn=0,Ff=1,Of=2,Bf=3,Wl=4,zf=5,kf=6,Hf=7;var id=300,Ls=301,Ds=302,wc=303,Tc=304,co=306,ci=1e3,Yi=1001,Ac=1002,pn=1003,Vf=1004;var Kr=1005;var _n=1006,Fo=1007;var ii=1008;var li=1009,sd=1010,rd=1011,Ar=1012,ql=1013,$i=1014,zn=1015,Fr=1016,Xl=1017,Yl=1018,Us=1020,ad=35902,od=1021,cd=1022,fn=1023,ld=1024,hd=1025,Rs=1026,Ns=1027,$l=1028,Zl=1029,ud=1030,Jl=1031;var Kl=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,kc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,$c=37821,La=36492,Zc=36494,Jc=36495,dd=36283,Kc=36284,Qc=36285,jc=36286;var Da=2300,tl=2301,Oo=2302,Wh=2400,qh=2401,Xh=2402;var Gf=3200,Wf=3201;var fd=0,qf=1,Ti="",Se="srgb",Ys="srgb-linear",lo="linear",pe="srgb";var os=7680;var Yh=519,Xf=512,Yf=513,$f=514,pd=515,Zf=516,Jf=517,Kf=518,Qf=519,el=35044,Or=35048;var $h="300 es",si=2e3,Ua=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,Mr=Math.PI/180,Rr=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function Ql(i,t){return(i%t+t)%t}function jf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function tp(i,t,e){return i!==t?(e-i)/(t-i):0}function br(i,t,e){return(1-e)*i+e*t}function ep(i,t,e,n){return br(i,t,1-Math.exp(-e*n))}function np(i,t=1){return t-Math.abs(Ql(i,t*2)-t)}function ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ap(i,t){return i+Math.random()*(t-i)}function op(i){return i*(.5-Math.random())}function cp(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(i){return i*Mr}function hp(i){return i*Rr}function up(i){return(i&i-1)===0&&i!==0}function dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jl={DEG2RAD:Mr,RAD2DEG:Rr,generateUUID:ri,clamp:Ve,euclideanModulo:Ql,mapLinear:jf,inverseLerp:tp,lerp:br,damp:ep,pingpong:np,smoothstep:ip,smootherstep:sp,randInt:rp,randFloat:ap,randFloatSpread:op,seededRandom:cp,degToRad:lp,radToDeg:hp,isPowerOfTwo:up,ceilPowerOfTwo:dp,floorPowerOfTwo:fp,setQuaternionFromProperEuler:pp,normalize:ue,denormalize:In},ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],M=s[4],y=s[7],I=s[2],E=s[5],T=s[8];return r[0]=a*v+o*x+c*I,r[3]=a*m+o*M+c*E,r[6]=a*p+o*y+c*T,r[1]=l*v+h*x+d*I,r[4]=l*m+h*M+d*E,r[7]=l*p+h*y+d*T,r[2]=f*v+u*x+g*I,r[5]=f*m+u*M+g*E,r[8]=f*p+u*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new qt;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=Na("canvas");return i.style.display="block",i}var Jh={};function _r(i){i in Jh||(Jh[i]=!0,console.warn(i))}function gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function vp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?lo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kh=[.64,.33,.3,.6,.15,.06],Qh=[.2126,.7152,.0722],jh=[.3127,.329],tu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Ys]:{primaries:Kh,whitePoint:jh,transfer:lo,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:Qh,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:Kh,whitePoint:jh,transfer:pe,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:Qh,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var cs,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=Na("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,Fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zo(s[a].image)):r.push(zo(s[a]))}else r=zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yp=0,on=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=_n,a=ii,o=fn,c=li,l=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ri(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=id;on.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(u+1)/2,I=(p+1)/2,E=(h+f)/4,T=(d+v)/4,C=(g+m)/4;return M>y&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=T/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=C/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=T/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oa=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==g){let m=1-o,p=c*f+l*u+h*g+d*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),E=Math.atan2(I,p*x);m=Math.sin(m*E)/I,o=Math.sin(o*E)/I}let y=o*x;if(c=c*m+f*y,l=l*m+u*y,h=h*m+g*y,d=d*m+v*y,m===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=I,l*=I,h*=I,d*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-o*u,t[e+2]=l*g+h*u+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new P,nu=new Ee,ui=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),jr.subVectors(this.max,cr),ls.subVectors(t.a,cr),hs.subVectors(t.b,cr),us.subVectors(t.c,cr),yi.subVectors(hs,ls),Mi.subVectors(us,hs),Bi.subVectors(ls,us);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Bi.z,Bi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Bi.z,0,-Bi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Bi.y,Bi.x,0];return!Ho(e,ls,hs,us,jr)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,ls,hs,us,jr))?!1:(ta.crossVectors(yi,Mi),e=[ta.x,ta.y,ta.z],Ho(e,ls,hs,us,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new P,new P,new P,new P,new P,new P,new P,new P],Rn=new P,Qr=new ui,ls=new P,hs=new P,us=new P,yi=new P,Mi=new P,Bi=new P,cr=new P,jr=new P,ta=new P,zi=new P;function Ho(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Mp=new ui,lr=new P,Vo=new P,Ln=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Vo)),this.expandByPoint(lr.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new P,Go=new P,ea=new P,bi=new P,Wo=new P,na=new P,qo=new P,Cr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Go.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Go);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),o=bi.dot(this.direction),c=-bi.dot(ea),l=bi.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Go).addScaledVector(ea,f),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){Wo.subVectors(e,t),na.subVectors(n,t),qo.crossVectors(Wo,na);let a=this.direction.dot(qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,t);let c=o*this.direction.dot(na.crossVectors(bi,na));if(c<0)return null;let l=o*this.direction.dot(Wo.cross(bi));if(l<0||c+l>a)return null;let h=-o*bi.dot(qo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Sp)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Si.crossVectors(n,un),Si.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Si.crossVectors(n,un)),Si.normalize(),ia.crossVectors(un,Si),s[0]=Si.x,s[4]=ia.x,s[8]=un.x,s[1]=Si.y,s[5]=ia.y,s[9]=un.y,s[2]=Si.z,s[6]=ia.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],y=n[11],I=n[15],E=s[0],T=s[4],C=s[8],S=s[12],b=s[1],R=s[5],D=s[9],F=s[13],G=s[2],Z=s[6],X=s[10],st=s[14],k=s[3],K=s[7],J=s[11],lt=s[15];return r[0]=a*E+o*b+c*G+l*k,r[4]=a*T+o*R+c*Z+l*K,r[8]=a*C+o*D+c*X+l*J,r[12]=a*S+o*F+c*st+l*lt,r[1]=h*E+d*b+f*G+u*k,r[5]=h*T+d*R+f*Z+u*K,r[9]=h*C+d*D+f*X+u*J,r[13]=h*S+d*F+f*st+u*lt,r[2]=g*E+v*b+m*G+p*k,r[6]=g*T+v*R+m*Z+p*K,r[10]=g*C+v*D+m*X+p*J,r[14]=g*S+v*F+m*st+p*lt,r[3]=x*E+M*b+y*G+I*k,r[7]=x*T+M*R+y*Z+I*K,r[11]=x*C+M*D+y*X+I*J,r[15]=x*S+M*F+y*st+I*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*u-n*c*u)+v*(+e*c*u-e*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+m*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=d*m*l-v*f*l+v*c*u-o*m*u-d*c*p+o*f*p,M=g*f*l-h*m*l-g*c*u+a*m*u+h*c*p-a*f*p,y=h*v*l-g*d*l+g*o*u-a*v*u-h*o*p+a*d*p,I=g*d*c-h*v*c-g*o*f+a*v*f+h*o*m-a*d*m,E=e*x+n*M+s*y+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=x*T,t[1]=(v*f*r-d*m*r-v*s*u+n*m*u+d*s*p-n*f*p)*T,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*T,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*u-n*c*u)*T,t[4]=M*T,t[5]=(h*m*r-g*f*r+g*s*u-e*m*u-h*s*p+e*f*p)*T,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*T,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*u+e*c*u)*T,t[8]=y*T,t[9]=(g*d*r-h*v*r-g*n*u+e*v*u+h*n*p-e*d*p)*T,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*u-e*o*u)*T,t[12]=I*T,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*m+e*d*m)*T,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*T,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,v=a*h,m=a*d,p=o*d,x=c*l,M=c*h,y=c*d,I=n.x,E=n.y,T=n.z;return s[0]=(1-(v+p))*I,s[1]=(u+y)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(u-y)*E,s[5]=(1-(f+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+M)*T,s[9]=(m-x)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let l=1/r,h=1/a,d=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=si){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),u,g;if(o===si)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ua)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,u=(n+s)*h,g,v;if(o===si)g=(a+r)*d,v=-2*d;else if(o===Ua)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new P,Cn=new Qt,bp=new P(0,0,0),Sp=new P(1,1,1),Si=new P,ia=new P,un=new P,iu=new Qt,su=new Ee,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ep=0,ru=new P,fs=new Ee,Qn=new Qt,sa=new P,hr=new P,wp=new P,Tp=new Ee,au=new P(1,0,0),ou=new P(0,1,0),cu=new P(0,0,1),lu={type:"added"},Ap={type:"removed"},ps={type:"childadded",child:null},Xo={type:"childremoved",child:null},We=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new cn,n=new Ee,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new qt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(hr,sa,this.up):Qn.lookAt(sa,hr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Qn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};We.DEFAULT_UP=new P(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new P,jn=new P,Yo=new P,ti=new P,ms=new P,gs=new P,hu=new P,$o=new P,Zo=new P,Jo=new P,Ko=new me,Qo=new me,jo=new me,Ai=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),jn.subVectors(n,e),Yo.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(jn),c=Pn.dot(Yo),l=jn.dot(jn),h=jn.dot(Yo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ko.setScalar(0),Qo.setScalar(0),jo.setScalar(0),Ko.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(Qo,r.y),a.addScaledVector(jo,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),jn.subVectors(t,e),Pn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),$o.subVectors(t,n);let c=ms.dot($o),l=gs.dot($o);if(c<=0&&l<=0)return e.copy(n);Zo.subVectors(t,s);let h=ms.dot(Zo),d=gs.dot(Zo);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ms,a);Jo.subVectors(t,r);let u=ms.dot(Jo),g=gs.dot(Jo);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(gs,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return hu.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(hu,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ra={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ql(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tc(a,r,t+1/3),this.g=tc(a,r,t),this.b=tc(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ie.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Ve(Ze.r*255,0,255))*65536+Math.round(Ve(Ze.g*255,0,255))*256+Math.round(Ve(Ze.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Se){ie.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ra);let n=br(Ei.h,ra.h,e),s=br(Ei.s,ra.s,e),r=br(Ei.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new It;It.NAMES=gd;var Rp=0,Hn=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ri(),this.name="",this.blending=As,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=Tr,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Tr&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fs=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new P,aa=new ht,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}};var za=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ka=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cp=0,xn=new Qt,ec=new We,vs=new P,dn=new ui,ur=new ui,He=new P,de=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?ka:za)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(dn.min,ur.min),dn.expandByPoint(He),He.addVectors(dn.max,ur.max),dn.expandByPoint(He)):(dn.expandByPoint(ur.min),dn.expandByPoint(ur.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(t,l),He.add(vs)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let l=new P,h=new P,d=new P,f=new ht,u=new ht,g=new ht,v=new P,m=new P;function p(C,S,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let R=1/(u.x*g.y-g.x*u.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(R),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[S].add(v),o[b].add(v),c[C].add(m),c[S].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,S=x.length;C<S;++C){let b=x[C],R=b.start,D=b.count;for(let F=R,G=R+D;F<G;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new P,y=new P,I=new P,E=new P;function T(C){I.fromBufferAttribute(s,C),E.copy(I);let S=o[C];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),y.crossVectors(E,S);let R=y.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,S=x.length;C<S;++C){let b=x[C],R=b.start,D=b.count;for(let F=R,G=R+D;F<G;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new re(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uu=new Qt,ki=new Cr,oa=new Ln,du=new P,ca=new P,la=new P,ha=new P,nc=new P,ua=new P,fu=new P,da=new P,Vt=class extends We{constructor(t=new de,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(nc.fromBufferAttribute(d,t),a?ua.addScaledVector(nc,h):ua.addScaledVector(nc.sub(e),h))}e.add(ua)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(oa.containsPoint(ki.origin)===!1&&(ki.intersectSphere(oa,du)===null||ki.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(uu.copy(r).invert(),ki.copy(t.ray).applyMatrix4(uu),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,I=M;y<I;y+=3){let E=o.getX(y),T=o.getX(y+1),C=o.getX(y+2);s=fa(this,p,t,n,l,h,d,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=fa(this,a,t,n,l,h,d,x,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,I=M;y<I;y+=3){let E=y,T=y+1,C=y+2;s=fa(this,p,t,n,l,h,d,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let x=m,M=m+1,y=m+2;s=fa(this,a,t,n,l,h,d,x,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pp(i,t,e,n,s,r,a,o){let c;if(t.side===Ne?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ci,o),c===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(da);return l<e.near||l>e.far?null:{distance:l,point:da.clone(),object:i}}function fa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ca),i.getVertexPosition(c,la),i.getVertexPosition(l,ha);let h=Pp(i,t,e,n,ca,la,ha,fu);if(h){let d=new P;Ai.getBarycoord(fu,ca,la,ha,d),s&&(h.uv=Ai.getInterpolatedAttribute(s,o,c,l,d,new ht)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,o,c,l,d,new ht)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,c,l,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new P,materialIndex:0};Ai.getNormal(ca,la,ha,f.normal),h.face=f,h.barycoord=d}return h}var we=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(v,m,p,x,M,y,I,E,T,C,S){let b=y/T,R=I/C,D=y/2,F=I/2,G=E/2,Z=T+1,X=C+1,st=0,k=0,K=new P;for(let J=0;J<X;J++){let lt=J*R-F;for(let Ut=0;Ut<Z;Ut++){let Yt=Ut*b-D;K[v]=Yt*x,K[m]=lt*M,K[p]=G,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=E>0?1:-1,h.push(K.x,K.y,K.z),d.push(Ut/T),d.push(1-J/C),st+=1}}for(let J=0;J<C;J++)for(let lt=0;lt<T;lt++){let Ut=f+lt+Z*J,Yt=f+lt+Z*(J+1),$=f+(lt+1)+Z*(J+1),H=f+(lt+1)+Z*J;c.push(Ut,Yt,H),c.push(Yt,$,H),k+=6}o.addGroup(u,k,S),u+=k,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function Ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Lp={clone:Os,merge:je},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ha=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new P,pu=new ht,mu=new ht,Ge=class extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,pu,mu),e.subVectors(mu,pu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,_s=1,rl=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(xs,_s,t,e);s.layers=this.layers,this.add(s);let r=new Ge(xs,_s,t,e);r.layers=this.layers,this.add(r);let a=new Ge(xs,_s,t,e);a.layers=this.layers,this.add(a);let o=new Ge(xs,_s,t,e);o.layers=this.layers,this.add(o);let c=new Ge(xs,_s,t,e);c.layers=this.layers,this.add(c);let l=new Ge(xs,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Va=class extends on{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Ri});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=_n),new rl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ic=new P,Np=new P,Fp=new qt,ni=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Ln,pa=new P,Pr=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,m-u,y-p).normalize(),n[1].setComponents(c+r,f+l,m+u,y+p).normalize(),n[2].setComponents(c+a,f+h,m+g,y+x).normalize(),n[3].setComponents(c-a,f-h,m-g,y-x).normalize(),n[4].setComponents(c-o,f-d,m-v,y-M).normalize(),e===si)n[5].setComponents(c+o,f+d,m+v,y+M).normalize();else if(e===Ua)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Op(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],v=d[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let v=d[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Zi=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let M=0;M<l;M++){let y=M*d-r;g.push(y,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let M=x+l*p,y=x+l*(p+1),I=x+1+l*(p+1),E=x+1+l*p;u.push(M,y,E),u.push(y,I,E)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Bp,alphahash_pars_fragment:zp,alphamap_fragment:kp,alphamap_pars_fragment:Hp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Wp,aomap_pars_fragment:qp,batching_pars_vertex:Xp,batching_vertex:Yp,begin_vertex:$p,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:am,common:om,cube_uv_reflection_fragment:cm,defaultnormal_vertex:lm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:dm,emissivemap_pars_fragment:fm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:vm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Pm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:bm,fog_fragment:Sm,fog_pars_fragment:Em,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Im,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Um,lights_physical_fragment:Nm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:zm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Wm,map_pars_fragment:qm,map_particle_fragment:Xm,map_particle_pars_fragment:Ym,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:Qm,morphtarget_pars_vertex:jm,morphtarget_vertex:t0,normal_fragment_begin:e0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:d0,premultiplied_alpha_fragment:f0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:y0,shadowmap_vertex:M0,shadowmask_pars_fragment:b0,skinbase_vertex:S0,skinning_pars_vertex:E0,skinning_vertex:w0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:P0,transmission_fragment:I0,transmission_pars_fragment:L0,uv_pars_fragment:D0,uv_pars_vertex:U0,uv_vertex:N0,worldpos_vertex:F0,background_vert:O0,background_frag:B0,backgroundCube_vert:z0,backgroundCube_frag:k0,cube_vert:H0,cube_frag:V0,depth_vert:G0,depth_frag:W0,distanceRGBA_vert:q0,distanceRGBA_frag:X0,equirect_vert:Y0,equirect_frag:$0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:K0,meshbasic_frag:Q0,meshlambert_vert:j0,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:cg,meshtoon_vert:lg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Bn={basic:{uniforms:je([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:je([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:je([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:je([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:je([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:je([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:je([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:je([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:je([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:je([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:je([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:je([ut.common,ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:je([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Bn.physical={uniforms:je([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var ma={r:0,b:0,g:0},Vi=new cn,vg=new Qt;function xg(i,t,e,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function v(x){let M=!1,y=g(x);y===null?p(o,c):y&&y.isColor&&(p(y,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===co)?(h===void 0&&(h=new Vt(new we(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Os(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(M.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(Vi)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==pe,(d!==y||f!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Vt(new Zi(2,2),new Te({name:"BackgroundMaterial",uniforms:Os(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ie.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(ma,vd(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:v,addToRenderList:m}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,R,D,F,G){let Z=!1,X=d(F,D,R);r!==X&&(r=X,l(r.object)),Z=u(b,F,D,G),Z&&g(b,F,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(b,R,D,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,R,D){let F=D.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let Z=G[R.id];Z===void 0&&(Z={},G[R.id]=Z);let X=Z[F];return X===void 0&&(X=f(c()),Z[F]=X),X}function f(b){let R=[],D=[],F=[];for(let G=0;G<e;G++)R[G]=0,D[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function u(b,R,D,F){let G=r.attributes,Z=R.attributes,X=0,st=D.getAttributes();for(let k in st)if(st[k].location>=0){let J=G[k],lt=Z[k];if(lt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function g(b,R,D,F){let G={},Z=R.attributes,X=0,st=D.getAttributes();for(let k in st)if(st[k].location>=0){let J=Z[k];J===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),G[k]=lt,X++}r.attributes=G,r.attributesNum=X,r.index=F}function v(){let b=r.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){let D=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;D[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),G[b]!==R&&(i.vertexAttribDivisor(b,R),G[b]=R)}function x(){let b=r.newAttributes,R=r.enabledAttributes;for(let D=0,F=R.length;D<F;D++)R[D]!==b[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function M(b,R,D,F,G,Z,X){X===!0?i.vertexAttribIPointer(b,R,D,G,Z):i.vertexAttribPointer(b,R,D,F,G,Z)}function y(b,R,D,F){v();let G=F.attributes,Z=D.getAttributes(),X=R.defaultAttributeValues;for(let st in Z){let k=Z[st];if(k.location>=0){let K=G[st];if(K===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let J=K.normalized,lt=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let Yt=Ut.buffer,$=Ut.type,H=Ut.bytesPerElement,j=$===i.INT||$===i.UNSIGNED_INT||K.gpuType===ql;if(K.isInterleavedBufferAttribute){let nt=K.data,Mt=nt.stride,St=K.offset;if(nt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)p(k.location+Lt,nt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)m(k.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Lt=0;Lt<k.locationSize;Lt++)M(k.location+Lt,lt/k.locationSize,$,J,Mt*H,(St+lt/k.locationSize*Lt)*H,j)}else{if(K.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)p(k.location+nt,K.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let nt=0;nt<k.locationSize;nt++)m(k.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let nt=0;nt<k.locationSize;nt++)M(k.location+nt,lt/k.locationSize,$,J,lt*H,lt/k.locationSize*nt*H,j)}}else if(X!==void 0){let J=X[st];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}x()}function I(){C();for(let b in n){let R=n[b];for(let D in R){let F=R[D];for(let G in F)h(F[G].object),delete F[G];delete R[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let D in R){let F=R[D];for(let G in F)h(F[G].object),delete F[G];delete R[D]}delete n[b.id]}function T(b){for(let R in n){let D=n[R];if(D[b.id]===void 0)continue;let F=D[b.id];for(let G in F)h(F[G].object),delete F[G];delete D[b.id]}}function C(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function yg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==li&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:E}}function bg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,M=x*4,y=p.clippingState||null;c.value=y,y=h(g,f,M,u);for(let I=0;I!==M;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=u+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=u;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Sg(i){let t=new WeakMap;function e(a,o){return o===wc?a.mapping=Ls:o===Tc&&(a.mapping=Ds),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===wc||o===Tc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new al(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ga=class extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,gu=[.125,.215,.35,.446,.526,.582],Xi=20,sc=new Ga,vu=new It,rc=null,ac=0,oc=0,cc=!1,Wi=(1+Math.sqrt(5))/2,ys=1/Wi,xu=[new P(-Wi,ys,0),new P(Wi,ys,0),new P(-ys,0,Wi),new P(ys,0,Wi),new P(0,Wi,-ys),new P(0,Wi,ys),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,ac,oc),this._renderer.xr.enabled=cc,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Fr,format:fn,colorSpace:Ys,depthBuffer:!1},s=_u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=wg(r,t,e)}return s}_compileMaterial(t){let e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,s){let o=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(vu),h.toneMapping=kn,h.autoClear=!1;let u=new Fs({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Vt(new we,u),v=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,v=!0):(u.color.copy(vu),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;ga(s,x*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xu[(s-r-1)%xu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Vt(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Xi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let p=[],x=0;for(let T=0;T<Xi;++T){let C=T/v,S=Math.exp(-C*C/2);p.push(S),T===0?x+=S:T<m&&(x+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],I=3*y*(s>M-Ts?s-M+Ts:0),E=4*(this._cubeSize-y);ga(e,I,E,3*y,2*y),c.setRenderTarget(e),c.render(d,sc)}};function Eg(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+gu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ts?c=gu[a-i+Ts-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*u),M=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let E=0;E<u;E++){let T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(S,v*g*E),M.set(f,m*g*E);let b=[E,E,E,E,E,E];y.set(b,p*g*E)}let I=new de;I.setAttribute("position",new re(x,v)),I.setAttribute("uv",new re(M,m)),I.setAttribute("faceIndex",new re(y,p)),t.push(I),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _u(i,t,e){let n=new hi(i,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wg(i,t,e){let n=new Float32Array(Xi),s=new P(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function yu(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Mu(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function th(){return`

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
	`}function Tg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===wc||c===Tc,h=c===Ls||c===Ds;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Bs(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Bs(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let v=u[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,v=0;if(u!==null){let x=u.array;v=u.version;for(let M=0,y=x.length;M<y;M+=3){let I=x[M+0],E=x[M+1],T=x[M+2];f.push(I,E,E,T,T,I)}}else if(g!==void 0){let x=g.array;v=g.version;for(let M=0,y=x.length/3-1;M<y;M+=3){let I=M+0,E=M+1,T=M+2;f.push(I,E,E,T,T,I)}}else return;let m=new(md(f)?ka:za)(f,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Cg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=u[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Pg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){let n=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*I*4*d),T=new Oa(E,y,I,d);T.type=zn,T.needsUpdate=!0;let C=M*4;for(let b=0;b<d;b++){let R=m[b],D=p[b],F=x[b],G=y*I*4*b;for(let Z=0;Z<R.count;Z++){let X=Z*C;u===!0&&(s.fromBufferAttribute(R,Z),E[G+X+0]=s.x,E[G+X+1]=s.y,E[G+X+2]=s.z,E[G+X+3]=0),g===!0&&(s.fromBufferAttribute(D,Z),E[G+X+4]=s.x,E[G+X+5]=s.y,E[G+X+6]=s.z,E[G+X+7]=0),v===!0&&(s.fromBufferAttribute(F,Z),E[G+X+8]=s.x,E[G+X+9]=s.y,E[G+X+10]=s.z,E[G+X+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new ht(y,I)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Wa=class extends on{constructor(t,e,n,s,r,a,o,c,l,h=Rs){if(h!==Rs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=$i),n===void 0&&h===Ns&&(n=Us),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_d=new on,bu=new Wa(1,1),yd=new Oa,Md=new sl,bd=new Va,Su=[],Eu=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ho(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Oe(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Oe(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Oe(e,n)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bu.compareFunction=pd,r=bu):r=_d,e.setTexture2D(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bd,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function Qg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return qg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function jg(i,t){i.uniform1fv(this.addr,t)}function tv(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function ev(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function nv(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function iv(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sv(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rv(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function av(i,t){i.uniform1iv(this.addr,t)}function ov(i,t){i.uniform2iv(this.addr,t)}function cv(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function hv(i,t){i.uniform1uiv(this.addr,t)}function uv(i,t){i.uniform2uiv(this.addr,t)}function dv(i,t){i.uniform3uiv(this.addr,t)}function fv(i,t){i.uniform4uiv(this.addr,t)}function pv(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||_d,r[a])}function mv(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Md,r[a])}function gv(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||bd,r[a])}function vv(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yd,r[a])}function xv(i){switch(i){case 5126:return jg;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return vv}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}},cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function _v(i,t,e){let n=i.name,s=n.length;for(lc.lastIndex=0;;){let r=lc.exec(n),a=lc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ru(e,l===void 0?new ol(o,i,t):new cl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ll(o),Ru(e,d)),e=d}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_v(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yv=37297,Mv=0;function bv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pu=new qt;function Sv(i){ie._getMatrix(Pu,ie.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bv(i.getShaderSource(t),a)}else return s}function Ev(i,t){let e=Sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wv(i,t){let e;switch(t){case Ff:e="Linear";break;case Of:e="Reinhard";break;case Bf:e="Cineon";break;case Wl:e="ACESFilmic";break;case kf:e="AgX";break;case Hf:e="Neutral";break;case zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var va=new P;function Tv(){ie.getLuminanceCoefficients(va);let i=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function Rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function yr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Pv,Lv)}var Iv=new Map;function Lv(i,t){let e=Zt[t];if(e===void 0){let n=Iv.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(Dv,Uv)}function Uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Nv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Fv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ov(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ds&&(t="ENVMAP_MODE_REFRACTION"),t}function Bv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case Uf:t="ENVMAP_BLENDING_MIX";break;case Nf:t="ENVMAP_BLENDING_ADD";break}return t}function zv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Nv(e),l=Fv(e),h=Ov(e),d=Bv(e),f=zv(e),u=Av(e),g=Rv(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),p.length>0&&(p+=`
`)):(m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==kn?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Ev("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=hl(a),a=Lu(a,e),a=Du(a,e),o=hl(o),o=Lu(o,e),o=Du(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+a,y=x+p+o,I=Cu(s,s.VERTEX_SHADER,M),E=Cu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,I),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(I).trim(),G=s.getShaderInfoLog(E).trim(),Z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,E);else{let st=Iu(s,I,"vertex"),k=Iu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+st+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||G==="")&&(X=!1);X&&(R.diagnostics={runnable:Z,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(I),s.deleteShader(E),C=new Ps(s,v),S=Cv(s,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,yv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=E,this}var Hv=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dl(t),e.set(t,n)),n}},dl=class{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}};function Vv(i,t,e,n,s,r,a){let o=new Ba,c=new ul,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,R,D,F){let G=D.fog,Z=F.geometry,X=S.isMeshStandardMaterial?D.environment:null,st=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),k=st&&st.mapping===co?st.image.height:null,K=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,lt=J!==void 0?J.length:0,Ut=0;Z.morphAttributes.position!==void 0&&(Ut=1),Z.morphAttributes.normal!==void 0&&(Ut=2),Z.morphAttributes.color!==void 0&&(Ut=3);let Yt,$,H,j;if(K){let he=Bn[K];Yt=he.vertexShader,$=he.fragmentShader}else Yt=S.vertexShader,$=S.fragmentShader,c.update(S),H=c.getVertexShaderID(S),j=c.getFragmentShaderID(S);let nt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),St=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,jt=!!S.map,zt=!!S.matcap,oe=!!st,N=!!S.aoMap,fe=!!S.lightMap,Ft=!!S.bumpMap,Ot=!!S.normalMap,At=!!S.displacementMap,ge=!!S.emissiveMap,Pt=!!S.metalnessMap,L=!!S.roughnessMap,w=S.anisotropy>0,V=S.clearcoat>0,tt=S.dispersion>0,it=S.iridescence>0,Q=S.sheen>0,Rt=S.transmission>0,pt=w&&!!S.anisotropyMap,xt=V&&!!S.clearcoatMap,ne=V&&!!S.clearcoatNormalMap,rt=V&&!!S.clearcoatRoughnessMap,_t=it&&!!S.iridescenceMap,Nt=it&&!!S.iridescenceThicknessMap,Bt=Q&&!!S.sheenColorMap,yt=Q&&!!S.sheenRoughnessMap,ee=!!S.specularMap,$t=!!S.specularColorMap,ve=!!S.specularIntensityMap,O=Rt&&!!S.transmissionMap,dt=Rt&&!!S.thicknessMap,Y=!!S.gradientMap,et=!!S.alphaMap,vt=S.alphaTest>0,mt=!!S.alphaHash,Gt=!!S.extensions,Ie=kn;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let Ye={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:$,defines:S.defines,customVertexShaderID:H,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:St,instancingColor:St&&F.instanceColor!==null,instancingMorph:St&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:zt,envMap:oe,envMapMode:oe&&st.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:fe,bumpMap:Ft,normalMap:Ot,displacementMap:f&&At,emissiveMap:ge,normalMapObjectSpace:Ot&&S.normalMapType===qf,normalMapTangentSpace:Ot&&S.normalMapType===fd,metalnessMap:Pt,roughnessMap:L,anisotropy:w,anisotropyMap:pt,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:ne,clearcoatRoughnessMap:rt,dispersion:tt,iridescence:it,iridescenceMap:_t,iridescenceThicknessMap:Nt,sheen:Q,sheenColorMap:Bt,sheenRoughnessMap:yt,specularMap:ee,specularColorMap:$t,specularIntensityMap:ve,transmission:Rt,transmissionMap:O,thicknessMap:dt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===As&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:vt,alphaHash:mt,combine:S.combine,mapUv:jt&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:fe&&v(S.lightMap.channel),bumpMapUv:Ft&&v(S.bumpMap.channel),normalMapUv:Ot&&v(S.normalMap.channel),displacementMapUv:At&&v(S.displacementMap.channel),emissiveMapUv:ge&&v(S.emissiveMap.channel),metalnessMapUv:Pt&&v(S.metalnessMap.channel),roughnessMapUv:L&&v(S.roughnessMap.channel),anisotropyMapUv:pt&&v(S.anisotropyMap.channel),clearcoatMapUv:xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(S.sheenRoughnessMap.channel),specularMapUv:ee&&v(S.specularMap.channel),specularColorMapUv:$t&&v(S.specularColorMap.channel),specularIntensityMapUv:ve&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:dt&&v(S.thicknessMap.channel),alphaMapUv:et&&v(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ot||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(jt||et),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Le,flipSided:S.side===Ne,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(b,S),M(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let b=g[S.type],R;if(b){let D=Bn[b];R=Lp.clone(D.uniforms)}else R=S.uniforms;return R}function I(S,b){let R;for(let D=0,F=h.length;D<F;D++){let G=h[D];if(G.cacheKey===b){R=G,++R.usedTimes;break}}return R===void 0&&(R=new kv(i,b,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function Gv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Wv),n.length>1&&n.sort(f||Fu),s.length>1&&s.sort(f||Fu)}function h(){for(let d=t,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new It};break;case"SpotLight":e={position:new P,direction:new P,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $v=0;function Zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jv(i){let t=new Xv,e=Yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Qt,a=new Qt;function o(l){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,x=0,M=0,y=0,I=0,E=0,T=0;l.sort(Zv);for(let S=0,b=l.length;S<b;S++){let R=l[S],D=R.color,F=R.intensity,G=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*F,d+=D.g*F,f+=D.b*F;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],F);T++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,k=e.get(R);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=Z,n.directionalShadowMatrix[u]=R.shadow.matrix,x++}n.directional[u]=X,u++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(D).multiplyScalar(F),X.distance=G,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[v]=X;let st=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,st.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=st.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Z,y++}v++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(D).multiplyScalar(F),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=X,m++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let st=R.shadow,k=e.get(R);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,k.shadowCameraNear=st.camera.near,k.shadowCameraFar=st.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=X,g++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(F),X.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==u||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==I||C.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=u,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=I,C.numLightProbes=T,n.version=$v++)}function c(l,h){let d=0,f=0,u=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Bu(i){let t=new Jv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Kv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bu(i),t.set(s,[o])):r>=a.length?(o=new Bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fl=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`;function tx(i,t,e){let n=new Pr,s=new ht,r=new ht,a=new me,o=new fl({depthPacking:Wf}),c=new pl,l={},h=e.maxTextureSize,d={[Ci]:Ne,[Ne]:Ci,[Le]:Le},f=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Qv,fragmentShader:jv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Vt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let p=this.type;this.render=function(E,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ri),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==ei&&this.type===ei,G=p===ei&&this.type!==ei;for(let Z=0,X=E.length;Z<X;Z++){let st=E[Z],k=st.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();if(s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||F===!0||G===!0){let lt=this.type!==ei?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new hi(s.x,s.y,lt),k.map.texture.name=st.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let J=k.getViewportCount();for(let lt=0;lt<J;lt++){let Ut=k.getViewport(lt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),D.viewport(a),k.updateMatrices(st,lt),n=k.getFrustum(),y(T,C,k.camera,st,this.type)}k.isPointLightShadow!==!0&&this.type===ei&&x(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,R)};function x(E,T){let C=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,C,u,v,null)}function M(E,T,C,S){let b=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=b.uuid,F=T.uuid,G=l[D];G===void 0&&(G={},l[D]=G);let Z=G[F];Z===void 0&&(Z=b.clone(),G[F]=Z,T.addEventListener("dispose",I)),b=Z}if(b.visible=T.visible,b.wireframe=T.wireframe,S===ei?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=C}return b}function y(E,T,C,S,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ei)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let F=t.update(E),G=E.material;if(Array.isArray(G)){let Z=F.groups;for(let X=0,st=Z.length;X<st;X++){let k=Z[X],K=G[k.materialIndex];if(K&&K.visible){let J=M(E,K,S,b);E.onBeforeShadow(i,E,T,C,F,J,k),i.renderBufferDirect(C,null,F,J,E,k),E.onAfterShadow(i,E,T,C,F,J,k)}}}else if(G.visible){let Z=M(E,G,S,b);E.onBeforeShadow(i,E,T,C,F,Z,null),i.renderBufferDirect(C,null,F,Z,E,null),E.onAfterShadow(i,E,T,C,F,Z,null)}}let D=E.children;for(let F=0,G=D.length;F<G;F++)y(D[F],T,C,S,b)}function I(E){E.target.removeEventListener("dispose",I);for(let C in l){let S=l[C],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var ex={[xc]:_c,[yc]:Sc,[Mc]:Ec,[Is]:bc,[_c]:xc,[Sc]:yc,[Ec]:Mc,[bc]:Is};function nx(i,t){function e(){let O=!1,dt=new me,Y=null,et=new me(0,0,0,0);return{setMask:function(vt){Y!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),Y=vt)},setLocked:function(vt){O=vt},setClear:function(vt,mt,Gt,Ie,Ye){Ye===!0&&(vt*=Ie,mt*=Ie,Gt*=Ie),dt.set(vt,mt,Gt,Ie),et.equals(dt)===!1&&(i.clearColor(vt,mt,Gt,Ie),et.copy(dt))},reset:function(){O=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,Y=null,et=null,vt=null;return{setReversed:function(mt){if(dt!==mt){let Gt=t.get("EXT_clip_control");dt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=vt;vt=null,this.setClear(Ie)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?nt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(mt){Y!==mt&&!O&&(i.depthMask(mt),Y=mt)},setFunc:function(mt){if(dt&&(mt=ex[mt]),et!==mt){switch(mt){case xc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=mt}},setLocked:function(mt){O=mt},setClear:function(mt){vt!==mt&&(dt&&(mt=1-mt),i.clearDepth(mt),vt=mt)},reset:function(){O=!1,Y=null,et=null,vt=null,dt=!1}}}function s(){let O=!1,dt=null,Y=null,et=null,vt=null,mt=null,Gt=null,Ie=null,Ye=null;return{setTest:function(he){O||(he?nt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(he){dt!==he&&!O&&(i.stencilMask(he),dt=he)},setFunc:function(he,Tn,$n){(Y!==he||et!==Tn||vt!==$n)&&(i.stencilFunc(he,Tn,$n),Y=he,et=Tn,vt=$n)},setOp:function(he,Tn,$n){(mt!==he||Gt!==Tn||Ie!==$n)&&(i.stencilOp(he,Tn,$n),mt=he,Gt=Tn,Ie=$n)},setLocked:function(he){O=he},setClear:function(he){Ye!==he&&(i.clearStencil(he),Ye=he)},reset:function(){O=!1,dt=null,Y=null,et=null,vt=null,mt=null,Gt=null,Ie=null,Ye=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,x=null,M=null,y=null,I=null,E=null,T=new It(0,0,0),C=0,S=!1,b=null,R=null,D=null,F=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,st=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=st>=1):k.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=st>=2);let K=null,J={},lt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Yt=new me().fromArray(lt),$=new me().fromArray(Ut);function H(O,dt,Y,et){let vt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(O,mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Y;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(dt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return mt}let j={};j[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Is),Ft(!1),Ot(Hh),nt(i.CULL_FACE),N(Ri);function nt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Mt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function St(O,dt){return d[O]!==dt?(i.bindFramebuffer(O,dt),d[O]=dt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=dt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Lt(O,dt){let Y=u,et=!1;if(O){Y=f.get(dt),Y===void 0&&(Y=[],f.set(dt,Y));let vt=O.textures;if(Y.length!==vt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Gt=vt.length;mt<Gt;mt++)Y[mt]=i.COLOR_ATTACHMENT0+mt;Y.length=vt.length,et=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,et=!0);et&&i.drawBuffers(Y)}function jt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let zt={[qi]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};zt[yf]=i.MIN,zt[Mf]=i.MAX;let oe={[bf]:i.ZERO,[Gl]:i.ONE,[Sf]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[wf]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[Tr]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function N(O,dt,Y,et,vt,mt,Gt,Ie,Ye,he){if(O===Ri){v===!0&&(Mt(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),O!==Vl){if(O!==m||he!==S){if((p!==qi||y!==qi)&&(i.blendEquation(i.FUNC_ADD),p=qi,y=qi),he)switch(O){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,I=null,E=null,T.set(0,0,0),C=0,m=O,S=he}return}vt=vt||dt,mt=mt||Y,Gt=Gt||et,(dt!==p||vt!==y)&&(i.blendEquationSeparate(zt[dt],zt[vt]),p=dt,y=vt),(Y!==x||et!==M||mt!==I||Gt!==E)&&(i.blendFuncSeparate(oe[Y],oe[et],oe[mt],oe[Gt]),x=Y,M=et,I=mt,E=Gt),(Ie.equals(T)===!1||Ye!==C)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Ye),T.copy(Ie),C=Ye),m=O,S=!1}function fe(O,dt){O.side===Le?Mt(i.CULL_FACE):nt(i.CULL_FACE);let Y=O.side===Ne;dt&&(Y=!Y),Ft(Y),O.blending===As&&O.transparent===!1?N(Ri):N(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let et=O.stencilWrite;o.setTest(et),et&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ge(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function Ot(O){O!==gf?(nt(i.CULL_FACE),O!==R&&(O===Hh?i.cullFace(i.BACK):O===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),R=O}function At(O){O!==D&&(X&&i.lineWidth(O),D=O)}function ge(O,dt,Y){O?(nt(i.POLYGON_OFFSET_FILL),(F!==dt||G!==Y)&&(i.polygonOffset(dt,Y),F=dt,G=Y)):Mt(i.POLYGON_OFFSET_FILL)}function Pt(O){O?nt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function L(O){O===void 0&&(O=i.TEXTURE0+Z-1),K!==O&&(i.activeTexture(O),K=O)}function w(O,dt,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+Z-1:Y=K);let et=J[Y];et===void 0&&(et={type:void 0,texture:void 0},J[Y]=et),(et.type!==O||et.texture!==dt)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(O,dt||j[O]),et.type=O,et.texture=dt)}function V(){let O=J[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(O){Yt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Yt.copy(O))}function yt(O){$.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function ee(O,dt){let Y=l.get(dt);Y===void 0&&(Y=new WeakMap,l.set(dt,Y));let et=Y.get(O);et===void 0&&(et=i.getUniformBlockIndex(dt,O.name),Y.set(O,et))}function $t(O,dt){let et=l.get(dt).get(O);c.get(dt)!==et&&(i.uniformBlockBinding(dt,et,O.__bindingPointIndex),c.set(dt,et))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,J={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,x=null,M=null,y=null,I=null,E=null,T=new It(0,0,0),C=0,S=!1,b=null,R=null,D=null,F=null,G=null,Yt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:Mt,bindFramebuffer:St,drawBuffers:Lt,useProgram:jt,setBlending:N,setMaterial:fe,setFlipSided:Ft,setCullFace:Ot,setLineWidth:At,setPolygonOffset:ge,setScissorTest:Pt,activeTexture:L,bindTexture:w,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:_t,texImage3D:Nt,updateUBOMapping:ee,uniformBlockBinding:$t,texStorage2D:ne,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:Rt,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:Bt,viewport:yt,reset:ve}}function zu(i,t,e,n){let s=ix(n);switch(e){case od:return i*t;case ld:return i*t;case hd:return i*t*2;case $l:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case ud:return i*t*2/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case cd:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Pc:return Math.max(i,8)*Math.max(t,8)/2;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case La:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dd:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ix(i){switch(i){case li:case sd:return{byteLength:1,components:1};case Ar:case rd:case Fr:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case $i:case ql:case zn:return{byteLength:4,components:1};case ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return u?new OffscreenCanvas(L,w):Na("canvas")}function v(L,w,V){let tt=1,it=Pt(L);if((it.width>V||it.height>V)&&(tt=V/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(tt*it.width),Rt=Math.floor(tt*it.height);d===void 0&&(d=g(Q,Rt));let pt=w?g(Q,Rt):d;return pt.width=Q,pt.height=Rt,pt.getContext("2d").drawImage(L,0,0,Q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Rt+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,w,V,tt,it=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=w;if(w===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){let Rt=it?lo:ie.getTransfer(tt);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Rt===pe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(L,w){let V;return L?w===null||w===$i||w===Us?V=i.DEPTH24_STENCIL8:w===zn?V=i.DEPTH32F_STENCIL8:w===Ar&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===Us?V=i.DEPTH_COMPONENT24:w===zn?V=i.DEPTH_COMPONENT32F:w===Ar&&(V=i.DEPTH_COMPONENT16),V}function I(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){let w=L.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function T(L){let w=L.target;w.removeEventListener("dispose",T),b(w)}function C(L){let w=n.get(L);if(w.__webglInit===void 0)return;let V=L.source,tt=f.get(V);if(tt){let it=tt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(L),Object.keys(tt).length===0&&f.delete(V)}n.remove(L)}function S(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let V=L.source,tt=f.get(V);delete tt[w.__cacheKey],a.memory.textures--}function b(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let it=0;it<w.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=L.textures;for(let tt=0,it=V.length;tt<it;tt++){let Q=n.get(V[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[tt])}n.remove(L)}let R=0;function D(){R=0}function F(){let L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function G(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Z(L,w){let V=n.get(L);if(L.isVideoTexture&&At(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,L,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function X(L,w){let V=n.get(L);if(L.version>0&&V.__version!==L.version){$(V,L,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function st(L,w){let V=n.get(L);if(L.version>0&&V.__version!==L.version){$(V,L,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function k(L,w){let V=n.get(L);if(L.version>0&&V.__version!==L.version){H(V,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let K={[ci]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},J={[pn]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},lt={[Xf]:i.NEVER,[Qf]:i.ALWAYS,[Yf]:i.LESS,[pd]:i.LEQUAL,[$f]:i.EQUAL,[Kf]:i.GEQUAL,[Zf]:i.GREATER,[Jf]:i.NOTEQUAL};function Ut(L,w){if(w.type===zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===Fo||w.magFilter===Kr||w.magFilter===ii||w.minFilter===_n||w.minFilter===Fo||w.minFilter===Kr||w.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,K[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Kr&&w.minFilter!==ii||w.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Yt(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",E));let tt=w.source,it=f.get(tt);it===void 0&&(it={},f.set(tt,it));let Q=G(w);if(Q!==L.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[Q].usedTimes++;let Rt=it[L.__cacheKey];Rt!==void 0&&(it[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(w)),L.__cacheKey=Q,L.__webglTexture=it[Q].texture}return V}function $(L,w,V){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let it=Yt(L,w),Q=w.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+V);let Rt=n.get(Q);if(Q.version!==Rt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);let pt=ie.getPrimaries(ie.workingColorSpace),xt=w.colorSpace===Ti?null:ie.getPrimaries(w.colorSpace),ne=w.colorSpace===Ti||pt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let rt=v(w.image,!1,s.maxTextureSize);rt=ge(w,rt);let _t=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),Bt=M(w.internalFormat,_t,Nt,w.colorSpace,w.isVideoTexture);Ut(tt,w);let yt,ee=w.mipmaps,$t=w.isVideoTexture!==!0,ve=Rt.__version===void 0||it===!0,O=Q.dataReady,dt=I(w,rt);if(w.isDepthTexture)Bt=y(w.format===Ns,w.type),ve&&($t?e.texStorage2D(i.TEXTURE_2D,1,Bt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,_t,Nt,null));else if(w.isDataTexture)if(ee.length>0){$t&&ve&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,ee[0].width,ee[0].height);for(let Y=0,et=ee.length;Y<et;Y++)yt=ee[Y],$t?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Bt,yt.width,yt.height,0,_t,Nt,yt.data);w.generateMipmaps=!1}else $t?(ve&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,rt.width,rt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,_t,Nt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,_t,Nt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$t&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,ee[0].width,ee[0].height,rt.depth);for(let Y=0,et=ee.length;Y<et;Y++)if(yt=ee[Y],w.format!==fn)if(_t!==null)if($t){if(O)if(w.layerUpdates.size>0){let vt=zu(yt.width,yt.height,w.format,w.type);for(let mt of w.layerUpdates){let Gt=yt.data.subarray(mt*vt/yt.data.BYTES_PER_ELEMENT,(mt+1)*vt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,mt,yt.width,yt.height,1,_t,Gt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,rt.depth,_t,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Bt,yt.width,yt.height,rt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,rt.depth,_t,Nt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Bt,yt.width,yt.height,rt.depth,0,_t,Nt,yt.data)}else{$t&&ve&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,ee[0].width,ee[0].height);for(let Y=0,et=ee.length;Y<et;Y++)yt=ee[Y],w.format!==fn?_t!==null?$t?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Bt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Bt,yt.width,yt.height,0,_t,Nt,yt.data)}else if(w.isDataArrayTexture)if($t){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,rt.width,rt.height,rt.depth),O)if(w.layerUpdates.size>0){let Y=zu(rt.width,rt.height,w.format,w.type);for(let et of w.layerUpdates){let vt=rt.data.subarray(et*Y/rt.data.BYTES_PER_ELEMENT,(et+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,_t,Nt,vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,Nt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,rt.width,rt.height,rt.depth,0,_t,Nt,rt.data);else if(w.isData3DTexture)$t?(ve&&e.texStorage3D(i.TEXTURE_3D,dt,Bt,rt.width,rt.height,rt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,Nt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,rt.width,rt.height,rt.depth,0,_t,Nt,rt.data);else if(w.isFramebufferTexture){if(ve)if($t)e.texStorage2D(i.TEXTURE_2D,dt,Bt,rt.width,rt.height);else{let Y=rt.width,et=rt.height;for(let vt=0;vt<dt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Bt,Y,et,0,_t,Nt,null),Y>>=1,et>>=1}}else if(ee.length>0){if($t&&ve){let Y=Pt(ee[0]);e.texStorage2D(i.TEXTURE_2D,dt,Bt,Y.width,Y.height)}for(let Y=0,et=ee.length;Y<et;Y++)yt=ee[Y],$t?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t,Nt,yt):e.texImage2D(i.TEXTURE_2D,Y,Bt,_t,Nt,yt);w.generateMipmaps=!1}else if($t){if(ve){let Y=Pt(rt);e.texStorage2D(i.TEXTURE_2D,dt,Bt,Y.width,Y.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Nt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,_t,Nt,rt);m(w)&&p(tt),Rt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function H(L,w,V){if(w.image.length!==6)return;let tt=Yt(L,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let Q=n.get(it);if(it.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let Rt=ie.getPrimaries(ie.workingColorSpace),pt=w.colorSpace===Ti?null:ie.getPrimaries(w.colorSpace),xt=w.colorSpace===Ti||Rt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ne=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let et=0;et<6;et++)!ne&&!rt?_t[et]=v(w.image[et],!0,s.maxCubemapSize):_t[et]=rt?w.image[et].image:w.image[et],_t[et]=ge(w,_t[et]);let Nt=_t[0],Bt=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),ee=M(w.internalFormat,Bt,yt,w.colorSpace),$t=w.isVideoTexture!==!0,ve=Q.__version===void 0||tt===!0,O=it.dataReady,dt=I(w,Nt);Ut(i.TEXTURE_CUBE_MAP,w);let Y;if(ne){$t&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ee,Nt.width,Nt.height);for(let et=0;et<6;et++){Y=_t[et].mipmaps;for(let vt=0;vt<Y.length;vt++){let mt=Y[vt];w.format!==fn?Bt!==null?$t?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,mt.width,mt.height,Bt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,ee,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,mt.width,mt.height,Bt,yt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,ee,mt.width,mt.height,0,Bt,yt,mt.data)}}}else{if(Y=w.mipmaps,$t&&ve){Y.length>0&&dt++;let et=Pt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,ee,et.width,et.height)}for(let et=0;et<6;et++)if(rt){$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,_t[et].width,_t[et].height,Bt,yt,_t[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,_t[et].width,_t[et].height,0,Bt,yt,_t[et].data);for(let vt=0;vt<Y.length;vt++){let Gt=Y[vt].image[et].image;$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Gt.width,Gt.height,Bt,yt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,ee,Gt.width,Gt.height,0,Bt,yt,Gt.data)}}else{$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,yt,_t[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Bt,yt,_t[et]);for(let vt=0;vt<Y.length;vt++){let mt=Y[vt];$t?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Bt,yt,mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,ee,Bt,yt,mt.image[et])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),Q.__version=it.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function j(L,w,V,tt,it,Q){let Rt=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),xt=M(V.internalFormat,Rt,pt,V.colorSpace),ne=n.get(w),rt=n.get(V);if(rt.__renderTarget=w,!ne.__hasExternalTextures){let _t=Math.max(1,w.width>>Q),Nt=Math.max(1,w.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,xt,_t,Nt,w.depth,0,Rt,pt,null):e.texImage2D(it,Q,xt,_t,Nt,0,Rt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,rt.__webglTexture,0,Ft(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,rt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(L,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let tt=w.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,Q=y(w.stencilBuffer,it),Rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Ft(w);Ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Q,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let tt=w.textures;for(let it=0;it<tt.length;it++){let Q=tt[it],Rt=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),xt=M(Q.internalFormat,Rt,pt,Q.colorSpace),ne=Ft(w);V&&Ot(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,xt,w.width,w.height):Ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let it=tt.__webglTexture,Q=Ft(w);if(w.depthTexture.format===Rs)Ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(w.depthTexture.format===Ns)Ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function St(L){let w=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let tt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=tt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Mt(w.__webglFramebuffer,L)}else if(V){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),nt(w.__webglDepthbuffer[tt],L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),nt(w.__webglDepthbuffer,L,!1);else{let tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,w,V){let tt=n.get(L);w!==void 0&&j(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&St(L)}function jt(L){let w=L.texture,V=n.get(L),tt=n.get(w);L.addEventListener("dispose",T);let it=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let xt=0;xt<w.mipmaps.length;xt++)V.__webglFramebuffer[pt][xt]=i.createFramebuffer()}else V.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)V.__webglFramebuffer[pt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let pt=0,xt=it.length;pt<xt;pt++){let ne=n.get(it[pt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ot(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){let xt=it[pt];V.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);let ne=r.convert(xt.format,xt.colorSpace),rt=r.convert(xt.type),_t=M(xt.internalFormat,ne,rt,xt.colorSpace,L.isXRRenderTarget===!0),Nt=Ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,_t,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)j(V.__webglFramebuffer[pt][xt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else j(V.__webglFramebuffer[pt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let pt=0,xt=it.length;pt<xt;pt++){let ne=it[pt],rt=n.get(ne);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Ut(i.TEXTURE_2D,ne),j(V.__webglFramebuffer,L,ne,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),Ut(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)j(V.__webglFramebuffer[xt],L,w,i.COLOR_ATTACHMENT0,pt,xt);else j(V.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,pt,0);m(w)&&p(pt),e.unbindTexture()}L.depthBuffer&&St(L)}function zt(L){let w=L.textures;for(let V=0,tt=w.length;V<tt;V++){let it=w[V];if(m(it)){let Q=x(L),Rt=n.get(it).__webglTexture;e.bindTexture(Q,Rt),p(Q),e.unbindTexture()}}}let oe=[],N=[];function fe(L){if(L.samples>0){if(Ot(L)===!1){let w=L.textures,V=L.width,tt=L.height,it=i.COLOR_BUFFER_BIT,Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),pt=w.length>1;if(pt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let ne=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,it,i.NEAREST),c===!0&&(oe.length=0,N.length=0,oe.push(i.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(oe.push(Q),N.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let ne=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ft(L){return Math.min(s.maxSamples,L.samples)}function Ot(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function ge(L,w){let V=L.colorSpace,tt=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ys&&V!==Ti&&(ie.getTransfer(V)===pe?(tt!==fn||it!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ot}function rx(i,t){function e(n,s=Ti){let r,a=ie.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===od)return i.ALPHA;if(n===cd)return i.RGB;if(n===fn)return i.RGBA;if(n===ld)return i.LUMINANCE;if(n===hd)return i.LUMINANCE_ALPHA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Pa||n===Ia)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===Zc||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===La)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dd||n===Kc||n===Qc||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Dt=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new on,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:ox,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,v=new gl,m=e.getContextAttributes(),p=null,x=null,M=[],y=[],I=new ht,E=null,T=new Ge;T.viewport=new me;let C=new Ge;C.viewport=new me;let S=[T,C],b=new ml,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let H=M[$];return H===void 0&&(H=new Sr,M[$]=H),H.getTargetRaySpace()},this.getControllerGrip=function($){let H=M[$];return H===void 0&&(H=new Sr,M[$]=H),H.getGripSpace()},this.getHand=function($){let H=M[$];return H===void 0&&(H=new Sr,M[$]=H),H.getHandSpace()};function F($){let H=y.indexOf($.inputSource);if(H===-1)return;let j=M[H];j!==void 0&&(j.update($.inputSource,$.frame,l||a),j.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<M.length;$++){let H=y[$];H!==null&&(y[$]=null,M[$].disconnect(H))}R=null,D=null,v.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,x=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let H={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new hi(u.framebufferWidth,u.framebufferHeight,{format:fn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let H=null,j=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=m.stencil?Ns:Rs,j=m.stencil?Us:$i);let Mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new hi(f.textureWidth,f.textureHeight,{format:fn,type:li,depthTexture:new Wa(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z($){for(let H=0;H<$.removed.length;H++){let j=$.removed[H],nt=y.indexOf(j);nt>=0&&(y[nt]=null,M[nt].disconnect(j))}for(let H=0;H<$.added.length;H++){let j=$.added[H],nt=y.indexOf(j);if(nt===-1){for(let St=0;St<M.length;St++)if(St>=y.length){y.push(j),nt=St;break}else if(y[St]===null){y[St]=j,nt=St;break}if(nt===-1)break}let Mt=M[nt];Mt&&Mt.connect(j)}}let X=new P,st=new P;function k($,H,j){X.setFromMatrixPosition(H.matrixWorld),st.setFromMatrixPosition(j.matrixWorld);let nt=X.distanceTo(st),Mt=H.projectionMatrix.elements,St=j.projectionMatrix.elements,Lt=Mt[14]/(Mt[10]-1),jt=Mt[14]/(Mt[10]+1),zt=(Mt[9]+1)/Mt[5],oe=(Mt[9]-1)/Mt[5],N=(Mt[8]-1)/Mt[0],fe=(St[8]+1)/St[0],Ft=Lt*N,Ot=Lt*fe,At=nt/(-N+fe),ge=At*-N;if(H.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ge),$.translateZ(At),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Mt[10]===-1)$.projectionMatrix.copy(H.projectionMatrix),$.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Pt=Lt+At,L=jt+At,w=Ft-ge,V=Ot+(nt-ge),tt=zt*jt/L*Pt,it=oe*jt/L*Pt;$.projectionMatrix.makePerspective(w,V,tt,it,Pt,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,H){H===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(H.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let H=$.near,j=$.far;v.texture!==null&&(v.depthNear>0&&(H=v.depthNear),v.depthFar>0&&(j=v.depthFar)),b.near=C.near=T.near=H,b.far=C.far=T.far=j,(R!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,D=b.far),T.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,b.layers.mask=T.layers.mask|C.layers.mask;let nt=$.parent,Mt=b.cameras;K(b,nt);for(let St=0;St<Mt.length;St++)K(Mt[St],nt);Mt.length===2?k(b,T,C):b.projectionMatrix.copy(T.projectionMatrix),J($,b,nt)};function J($,H,j){j===null?$.matrix.copy(H.matrixWorld):($.matrix.copy(j.matrixWorld),$.matrix.invert(),$.matrix.multiply(H.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(H.projectionMatrix),$.projectionMatrixInverse.copy(H.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Rr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let lt=null;function Ut($,H){if(h=H.getViewerPose(l||a),g=H,h!==null){let j=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let nt=!1;j.length!==b.cameras.length&&(b.cameras.length=0,nt=!0);for(let St=0;St<j.length;St++){let Lt=j[St],jt=null;if(u!==null)jt=u.getViewport(Lt);else{let oe=d.getViewSubImage(f,Lt);jt=oe.viewport,St===0&&(t.setRenderTargetTextures(x,oe.colorTexture,f.ignoreDepthValues?void 0:oe.depthStencilTexture),t.setRenderTarget(x))}let zt=S[St];zt===void 0&&(zt=new Ge,zt.layers.enable(St),zt.viewport=new me,S[St]=zt),zt.matrix.fromArray(Lt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Lt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(jt.x,jt.y,jt.width,jt.height),St===0&&(b.matrix.copy(zt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),nt===!0&&b.cameras.push(zt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let St=d.getDepthInformation(j[0]);St&&St.isValid&&St.texture&&v.init(t,St,s.renderState)}}for(let j=0;j<M.length;j++){let nt=y[j],Mt=M[j];nt!==null&&Mt!==void 0&&Mt.update(nt,H,l||a)}lt&&lt($,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let Yt=new xd;Yt.setAnimationLoop(Ut),this.setAnimationLoop=function($){lt=$},this.dispose=function(){}}},Gi=new cn,lx=new Qt;function hx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,Gi.copy(y),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(Gi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){let y=M.program;n.uniformBlockBinding(x,y)}function l(x,M){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let I=M.program;n.updateUBOMapping(x,I);let E=t.render.frame;r[x.id]!==E&&(f(x),r[x.id]=E)}function h(x){let M=d();x.__bindingPointIndex=M;let y=i.createBuffer(),I=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let M=s[x.id],y=x.uniforms,I=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,T=y.length;E<T;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,b=C.length;S<b;S++){let R=C[S];if(u(R,E,S,I)===!0){let D=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],G=0;for(let Z=0;Z<F.length;Z++){let X=F[Z],st=v(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,D+G,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,G),G+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,M,y,I){let E=x.value,T=M+"_"+y;if(I[T]===void 0)return typeof E=="number"||typeof E=="boolean"?I[T]=E:I[T]=E.clone(),!0;{let C=I[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return I[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(x){let M=x.uniforms,y=0,I=16;for(let T=0,C=M.length;T<C;T++){let S=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,R=S.length;b<R;b++){let D=S[b],F=Array.isArray(D.value)?D.value:[D.value];for(let G=0,Z=F.length;G<Z;G++){let X=F[G],st=v(X),k=y%I,K=k%st.boundary,J=k+K;y+=K,J!==0&&I-J<st.storage&&(y+=I-J),D.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=st.storage}}}let E=y%I;return E>0&&(y+=I-E),x.__size=y,x.__cache={},this}function v(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var qa=class{constructor(t={}){let{canvas:e=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=kn,this.toneMappingExposure=1;let y=this,I=!1,E=0,T=0,C=null,S=-1,b=null,R=new me,D=new me,F=null,G=new It(0),Z=0,X=e.width,st=e.height,k=1,K=null,J=null,lt=new me(0,0,X,st),Ut=new me(0,0,X,st),Yt=!1,$=new Pr,H=!1,j=!1,nt=new Qt,Mt=new Qt,St=new P,Lt=new me,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function oe(){return C===null?k:1}let N=n;function fe(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){let B="webgl2";if(N=fe(B,A),N===null)throw fe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ft,Ot,At,ge,Pt,L,w,V,tt,it,Q,Rt,pt,xt,ne,rt,_t,Nt,Bt,yt,ee,$t,ve,O;function dt(){Ft=new Ag(N),Ft.init(),$t=new rx(N,Ft),Ot=new Mg(N,Ft,t,$t),At=new nx(N,Ft),Ot.reverseDepthBuffer&&f&&At.buffers.depth.setReversed(!0),ge=new Pg(N),Pt=new Gv,L=new sx(N,Ft,At,Pt,Ot,$t,ge),w=new Sg(y),V=new Tg(y),tt=new Op(N),ve=new _g(N,tt),it=new Rg(N,tt,ge,ve),Q=new Lg(N,it,tt,ge),Bt=new Ig(N,Ot,L),rt=new bg(Pt),Rt=new Vv(y,w,V,Ft,Ot,ve,rt),pt=new hx(y,Pt),xt=new qv,ne=new Kv(Ft),Nt=new xg(y,w,V,At,Q,u,c),_t=new tx(y,Q,Ot),O=new ux(N,ge,Ot,At),yt=new yg(N,Ft,ge),ee=new Cg(N,Ft,ge),ge.programs=Rt.programs,y.capabilities=Ot,y.extensions=Ft,y.properties=Pt,y.renderLists=xt,y.shadowMap=_t,y.state=At,y.info=ge}dt();let Y=new vl(y,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(X,st,!1))},this.getSize=function(A){return A.set(X,st)},this.setSize=function(A,B,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,st=B,e.width=Math.floor(A*k),e.height=Math.floor(B*k),W===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(X*k,st*k).floor()},this.setDrawingBufferSize=function(A,B,W){X=A,st=B,k=W,e.width=Math.floor(A*W),e.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,B,W,q){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,B,W,q),At.viewport(R.copy(lt).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(Ut)},this.setScissor=function(A,B,W,q){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,B,W,q),At.scissor(D.copy(Ut).multiplyScalar(k).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(A){At.setScissorTest(Yt=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(A=!0,B=!0,W=!0){let q=0;if(A){let z=!1;if(C!==null){let ot=C.texture.format;z=ot===Kl||ot===Jl||ot===Zl}if(z){let ot=C.texture.type,gt=ot===li||ot===$i||ot===Ar||ot===Us||ot===Xl||ot===Yl,Et=Nt.getClearColor(),wt=Nt.getClearAlpha(),kt=Et.r,Wt=Et.g,Tt=Et.b;gt?(g[0]=kt,g[1]=Wt,g[2]=Tt,g[3]=wt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=kt,v[1]=Wt,v[2]=Tt,v[3]=wt,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}B&&(q|=N.DEPTH_BUFFER_BIT),W&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),ne.dispose(),Pt.dispose(),w.dispose(),V.dispose(),Q.dispose(),ve.dispose(),O.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Dh),Y.removeEventListener("sessionend",Uh),Oi.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let A=ge.autoReset,B=_t.enabled,W=_t.autoUpdate,q=_t.needsUpdate,z=_t.type;dt(),ge.autoReset=A,_t.enabled=B,_t.autoUpdate=W,_t.needsUpdate=q,_t.type=z}function mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){let B=A.target;B.removeEventListener("dispose",Gt),Ie(B)}function Ie(A){Ye(A),Pt.remove(A)}function Ye(A){let B=Pt.get(A).programs;B!==void 0&&(B.forEach(function(W){Rt.releaseProgram(W)}),A.isShaderMaterial&&Rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,q,z,ot){B===null&&(B=jt);let gt=z.isMesh&&z.matrixWorld.determinant()<0,Et=ff(A,B,W,q,z);At.setMaterial(q,gt);let wt=W.index,kt=1;if(q.wireframe===!0){if(wt=it.getWireframeAttribute(W),wt===void 0)return;kt=2}let Wt=W.drawRange,Tt=W.attributes.position,se=Wt.start*kt,xe=(Wt.start+Wt.count)*kt;ot!==null&&(se=Math.max(se,ot.start*kt),xe=Math.min(xe,(ot.start+ot.count)*kt)),wt!==null?(se=Math.max(se,0),xe=Math.min(xe,wt.count)):Tt!=null&&(se=Math.max(se,0),xe=Math.min(xe,Tt.count));let Me=xe-se;if(Me<0||Me===1/0)return;ve.setup(z,q,Et,W,wt);let an,ce=yt;if(wt!==null&&(an=tt.get(wt),ce=ee,ce.setIndex(an)),z.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*oe()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(z.isLine){let Ct=q.linewidth;Ct===void 0&&(Ct=1),At.setLineWidth(Ct*oe()),z.isLineSegments?ce.setMode(N.LINES):z.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else z.isPoints?ce.setMode(N.POINTS):z.isSprite&&ce.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ce.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,Zn=z._multiDrawCounts,le=z._multiDrawCount,An=wt?tt.get(wt).bytesPerElement:1,as=Pt.get(q).currentProgram.getUniforms();for(let hn=0;hn<le;hn++)as.setValue(N,"_gl_DrawID",hn),ce.render(Ct[hn]/An,Zn[hn])}else if(z.isInstancedMesh)ce.renderInstances(se,Me,z.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Zn=Math.min(W.instanceCount,Ct);ce.renderInstances(se,Me,Zn)}else ce.render(se,Me)};function he(A,B,W){A.transparent===!0&&A.side===Le&&A.forceSinglePass===!1?(A.side=Ne,A.needsUpdate=!0,Jr(A,B,W),A.side=Ci,A.needsUpdate=!0,Jr(A,B,W),A.side=Le):Jr(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),p=ne.get(W),p.init(B),M.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==W&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){let Et=ot[gt];he(Et,W,z),q.add(Et)}else he(ot,W,z),q.add(ot)}),M.pop(),p=null,q},this.compileAsync=function(A,B,W=null){let q=this.compile(A,B,W);return new Promise(z=>{function ot(){if(q.forEach(function(gt){Pt.get(gt).currentProgram.isReady()&&q.delete(gt)}),q.size===0){z(A);return}setTimeout(ot,10)}Ft.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Tn=null;function $n(A){Tn&&Tn(A)}function Dh(){Oi.stop()}function Uh(){Oi.start()}let Oi=new xd;Oi.setAnimationLoop($n),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){Tn=A,Y.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},Y.addEventListener("sessionstart",Dh),Y.addEventListener("sessionend",Uh),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,B,C),p=ne.get(A,M.length),p.init(B),M.push(p),Mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(Mt),j=this.localClippingEnabled,H=rt.init(this.clippingPlanes,j),m=xt.get(A,x.length),m.init(),x.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ot=y.xr.getDepthSensingMesh();ot!==null&&No(ot,B,-1/0,y.sortObjects)}No(A,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,J),zt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,zt&&Nt.addToRenderList(m,A),this.info.render.frame++,H===!0&&rt.beginShadows();let W=p.state.shadowsArray;_t.render(W,A,B),H===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ot=B.cameras;if(z.length>0)for(let gt=0,Et=ot.length;gt<Et;gt++){let wt=ot[gt];Fh(q,z,A,wt)}zt&&Nt.render(A);for(let gt=0,Et=ot.length;gt<Et;gt++){let wt=ot[gt];Nh(m,A,wt,wt.viewport)}}else z.length>0&&Fh(q,z,A,B),zt&&Nt.render(A),Nh(m,A,B);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,B),ve.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],H===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function No(A,B,W,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){q&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let gt=Q.update(A),Et=A.material;Et.visible&&m.push(A,gt,Et,W,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){let gt=Q.update(A),Et=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Lt.copy(gt.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(Et)){let wt=gt.groups;for(let kt=0,Wt=wt.length;kt<Wt;kt++){let Tt=wt[kt],se=Et[Tt.materialIndex];se&&se.visible&&m.push(A,gt,se,W,Lt.z,Tt)}}else Et.visible&&m.push(A,gt,Et,W,Lt.z,null)}}let ot=A.children;for(let gt=0,Et=ot.length;gt<Et;gt++)No(ot[gt],B,W,q)}function Nh(A,B,W,q){let z=A.opaque,ot=A.transmissive,gt=A.transparent;p.setupLightsView(W),H===!0&&rt.setGlobalState(y.clippingPlanes,W),q&&At.viewport(R.copy(q)),z.length>0&&Zr(z,B,W),ot.length>0&&Zr(ot,B,W),gt.length>0&&Zr(gt,B,W),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Fh(A,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new hi(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Fr:li,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ot=p.state.transmissionRenderTarget[q.id],gt=q.viewport||R;ot.setSize(gt.z,gt.w);let Et=y.getRenderTarget();y.setRenderTarget(ot),y.getClearColor(G),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),zt&&Nt.render(W);let wt=y.toneMapping;y.toneMapping=kn;let kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),H===!0&&rt.setGlobalState(y.clippingPlanes,q),Zr(A,W,q),L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Tt=0,se=B.length;Tt<se;Tt++){let xe=B[Tt],Me=xe.object,an=xe.geometry,ce=xe.material,Ct=xe.group;if(ce.side===Le&&Me.layers.test(q.layers)){let Zn=ce.side;ce.side=Ne,ce.needsUpdate=!0,Oh(Me,W,q,an,ce,Ct),ce.side=Zn,ce.needsUpdate=!0,Wt=!0}}Wt===!0&&(L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot))}y.setRenderTarget(Et),y.setClearColor(G,Z),kt!==void 0&&(q.viewport=kt),y.toneMapping=wt}function Zr(A,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ot=A.length;z<ot;z++){let gt=A[z],Et=gt.object,wt=gt.geometry,kt=q===null?gt.material:q,Wt=gt.group;Et.layers.test(W.layers)&&Oh(Et,B,W,wt,kt,Wt)}}function Oh(A,B,W,q,z,ot){A.onBeforeRender(y,B,W,q,z,ot),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(y,B,W,q,A,ot),z.transparent===!0&&z.side===Le&&z.forceSinglePass===!1?(z.side=Ne,z.needsUpdate=!0,y.renderBufferDirect(W,B,q,z,A,ot),z.side=Ci,z.needsUpdate=!0,y.renderBufferDirect(W,B,q,z,A,ot),z.side=Le):y.renderBufferDirect(W,B,q,z,A,ot),A.onAfterRender(y,B,W,q,z,ot)}function Jr(A,B,W){B.isScene!==!0&&(B=jt);let q=Pt.get(A),z=p.state.lights,ot=p.state.shadowsArray,gt=z.state.version,Et=Rt.getParameters(A,z.state,ot,B,W),wt=Rt.getProgramCacheKey(Et),kt=q.programs;q.environment=A.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(A.isMeshStandardMaterial?V:w).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",Gt),kt=new Map,q.programs=kt);let Wt=kt.get(wt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===gt)return zh(A,Et),Wt}else Et.uniforms=Rt.getUniforms(A),A.onBeforeCompile(Et,y),Wt=Rt.acquireProgram(Et,wt),kt.set(wt,Wt),q.uniforms=Et.uniforms;let Tt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=rt.uniform),zh(A,Et),q.needsLights=mf(A),q.lightsStateVersion=gt,q.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.directionalShadowMap.value=z.state.directionalShadowMap,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotShadowMap.value=z.state.spotShadowMap,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMap.value=z.state.pointShadowMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Wt,q.uniformsList=null,Wt}function Bh(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function zh(A,B){let W=Pt.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function ff(A,B,W,q,z){B.isScene!==!0&&(B=jt),L.resetTextureUnits();let ot=B.fog,gt=q.isMeshStandardMaterial?B.environment:null,Et=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ys,wt=(q.isMeshStandardMaterial?V:w).get(q.envMap||gt),kt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Tt=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,xe=!!W.morphAttributes.color,Me=kn;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Me=y.toneMapping);let an=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ce=an!==void 0?an.length:0,Ct=Pt.get(q),Zn=p.state.lights;if(H===!0&&(j===!0||A!==b)){let vn=A===b&&q.id===S;rt.setState(q,A,vn)}let le=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Zn.state.version||Ct.outputColorSpace!==Et||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==wt||q.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==kt||Ct.vertexTangents!==Wt||Ct.morphTargets!==Tt||Ct.morphNormals!==se||Ct.morphColors!==xe||Ct.toneMapping!==Me||Ct.morphTargetsCount!==ce)&&(le=!0):(le=!0,Ct.__version=q.version);let An=Ct.currentProgram;le===!0&&(An=Jr(q,B,z));let as=!1,hn=!1,ar=!1,be=An.getUniforms(),On=Ct.uniforms;if(At.useProgram(An.program)&&(as=!0,hn=!0,ar=!0),q.id!==S&&(S=q.id,hn=!0),as||b!==A){At.buffers.depth.getReversed()?(nt.copy(A.projectionMatrix),vp(nt),xp(nt),be.setValue(N,"projectionMatrix",nt)):be.setValue(N,"projectionMatrix",A.projectionMatrix),be.setValue(N,"viewMatrix",A.matrixWorldInverse);let xi=be.map.cameraPosition;xi!==void 0&&xi.setValue(N,St.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&be.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&be.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,hn=!0,ar=!0)}if(z.isSkinnedMesh){be.setOptional(N,z,"bindMatrix"),be.setOptional(N,z,"bindMatrixInverse");let vn=z.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),be.setValue(N,"boneTexture",vn.boneTexture,L))}z.isBatchedMesh&&(be.setOptional(N,z,"batchingTexture"),be.setValue(N,"batchingTexture",z._matricesTexture,L),be.setOptional(N,z,"batchingIdTexture"),be.setValue(N,"batchingIdTexture",z._indirectTexture,L),be.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&be.setValue(N,"batchingColorTexture",z._colorsTexture,L));let or=W.morphAttributes;if((or.position!==void 0||or.normal!==void 0||or.color!==void 0)&&Bt.update(z,W,An),(hn||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,be.setValue(N,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(On.envMap.value=wt,On.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(On.envMapIntensity.value=B.environmentIntensity),hn&&(be.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&pf(On,ar),ot&&q.fog===!0&&pt.refreshFogUniforms(On,ot),pt.refreshMaterialUniforms(On,q,k,st,p.state.transmissionRenderTarget[A.id]),Ps.upload(N,Bh(Ct),On,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ps.upload(N,Bh(Ct),On,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&be.setValue(N,"center",z.center),be.setValue(N,"modelViewMatrix",z.modelViewMatrix),be.setValue(N,"normalMatrix",z.normalMatrix),be.setValue(N,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let vn=q.uniformsGroups;for(let xi=0,_i=vn.length;xi<_i;xi++){let kh=vn[xi];O.update(kh,An),O.bind(kh,An)}}return An}function pf(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function mf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,B,W){Pt.get(A.texture).__webglTexture=B,Pt.get(A.depthTexture).__webglTexture=W;let q=Pt.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){let W=Pt.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,W=0){C=A,E=B,T=W;let q=!0,z=null,ot=!1,gt=!1;if(A){let wt=Pt.get(A);if(wt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(wt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(wt.__hasExternalTextures)L.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Tt=A.depthTexture;if(wt.__boundDepthTexture!==Tt){if(Tt!==null&&Pt.has(Tt)&&(A.width!==Tt.image.width||A.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(gt=!0);let Wt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?z=Wt[B][W]:z=Wt[B],ot=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?z=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[W]:z=Wt,R.copy(A.viewport),D.copy(A.scissor),F=A.scissorTest}else R.copy(lt).multiplyScalar(k).floor(),D.copy(Ut).multiplyScalar(k).floor(),F=Yt;if(At.bindFramebuffer(N.FRAMEBUFFER,z)&&q&&At.drawBuffers(A,z),At.viewport(R),At.scissor(D),At.setScissorTest(F),ot){let wt=Pt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,W)}else if(gt){let wt=Pt.get(A.texture),kt=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.__webglTexture,W||0,kt)}S=-1},this.readRenderTargetPixels=function(A,B,W,q,z,ot,gt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){At.bindFramebuffer(N.FRAMEBUFFER,Et);try{let wt=A.texture,kt=wt.format,Wt=wt.type;if(!Ot.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&W>=0&&W<=A.height-z&&N.readPixels(B,W,q,z,$t.convert(kt),$t.convert(Wt),ot)}finally{let wt=C!==null?Pt.get(C).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,q,z,ot,gt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){let wt=A.texture,kt=wt.format,Wt=wt.type;if(!Ot.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-q&&W>=0&&W<=A.height-z){At.bindFramebuffer(N.FRAMEBUFFER,Et);let Tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.bufferData(N.PIXEL_PACK_BUFFER,ot.byteLength,N.STREAM_READ),N.readPixels(B,W,q,z,$t.convert(kt),$t.convert(Wt),0);let se=C!==null?Pt.get(C).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,se);let xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gp(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ot),N.deleteBuffer(Tt),N.deleteSync(xe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,W=0){A.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);let q=Math.pow(2,-W),z=Math.floor(A.image.width*q),ot=Math.floor(A.image.height*q),gt=B!==null?B.x:0,Et=B!==null?B.y:0;L.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,gt,Et,z,ot),At.unbindTexture()},this.copyTextureToTexture=function(A,B,W=null,q=null,z=0){A.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let ot,gt,Et,wt,kt,Wt,Tt,se,xe,Me=A.isCompressedTexture?A.mipmaps[z]:A.image;W!==null?(ot=W.max.x-W.min.x,gt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,kt=W.min.y,Wt=W.isBox3?W.min.z:0):(ot=Me.width,gt=Me.height,Et=Me.depth||1,wt=0,kt=0,Wt=0),q!==null?(Tt=q.x,se=q.y,xe=q.z):(Tt=0,se=0,xe=0);let an=$t.convert(B.format),ce=$t.convert(B.type),Ct;B.isData3DTexture?(L.setTexture3D(B,0),Ct=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Ct=N.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Ct=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let Zn=N.getParameter(N.UNPACK_ROW_LENGTH),le=N.getParameter(N.UNPACK_IMAGE_HEIGHT),An=N.getParameter(N.UNPACK_SKIP_PIXELS),as=N.getParameter(N.UNPACK_SKIP_ROWS),hn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,kt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wt);let ar=A.isDataArrayTexture||A.isData3DTexture,be=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let On=Pt.get(A),or=Pt.get(B),vn=Pt.get(On.__renderTarget),xi=Pt.get(or.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,vn.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let _i=0;_i<Et;_i++)ar&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,z,Wt+_i),A.isDepthTexture?(be&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,z,xe+_i),N.blitFramebuffer(wt,kt,ot,gt,Tt,se,ot,gt,N.DEPTH_BUFFER_BIT,N.NEAREST)):be?N.copyTexSubImage3D(Ct,z,Tt,se,xe+_i,wt,kt,ot,gt):N.copyTexSubImage2D(Ct,z,Tt,se,xe+_i,wt,kt,ot,gt);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else be?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ct,z,Tt,se,xe,ot,gt,Et,an,ce,Me.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,z,Tt,se,xe,ot,gt,Et,an,Me.data):N.texSubImage3D(Ct,z,Tt,se,xe,ot,gt,Et,an,ce,Me):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,Tt,se,ot,gt,an,ce,Me.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,Tt,se,Me.width,Me.height,an,Me.data):N.texSubImage2D(N.TEXTURE_2D,z,Tt,se,ot,gt,an,ce,Me);N.pixelStorei(N.UNPACK_ROW_LENGTH,Zn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le),N.pixelStorei(N.UNPACK_SKIP_PIXELS,An),N.pixelStorei(N.UNPACK_SKIP_ROWS,as),N.pixelStorei(N.UNPACK_SKIP_IMAGES,hn),z===0&&B.generateMipmaps&&N.generateMipmap(Ct),At.unbindTexture()},this.copyTextureToTexture3D=function(A,B,W=null,q=null,z=0){return A.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,A=arguments[2],B=arguments[3],z=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,W,q,z)},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),At.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,At.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ji=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},xl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qe=new P,Xa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ki=class extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,dr=new P,bs=new P,Ss=new P,Es=new ht,fr=new ht,Sd=new Qt,xa=new P,pr=new P,_a=new P,ku=new ht,hc=new ht,Hu=new ht,zs=class extends We{constructor(t=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xl(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Xa(n,3,0,!1)),Ms.setAttribute("uv",new Xa(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ya(xa.set(-.5,-.5,0),Ss,a,bs,s,r),ya(pr.set(.5,-.5,0),Ss,a,bs,s,r),ya(_a.set(.5,.5,0),Ss,a,bs,s,r),ku.set(0,0),hc.set(1,0),Hu.set(1,1);let o=t.ray.intersectTriangle(xa,pr,_a,!1,dr);if(o===null&&(ya(pr.set(-.5,.5,0),Ss,a,bs,s,r),hc.set(0,1),o=t.ray.intersectTriangle(xa,_a,pr,!1,dr),o===null))return;let c=t.ray.origin.distanceTo(dr);c<t.near||c>t.far||e.push({distance:c,point:dr.clone(),uv:Ai.getInterpolation(dr,xa,pr,_a,ku,hc,Hu,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ya(i,t,e,n,s,r){Es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fr.x=r*Es.x-s*Es.y,fr.y=s*Es.x+r*Es.y):fr.copy(Es),i.copy(t),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4(Sd)}var Ir=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,c,l=pn,h=pn,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ya=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new Qt,Vu=new Qt,Ma=[],Gu=new ui,dx=new Qt,mr=new Vt,gr=new Ln,ks=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Gu.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),gr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Vu.multiplyMatrices(n,ws),mr.matrixWorld=Vu,mr.raycast(t,Ma);for(let a=0,o=Ma.length;a<o;a++){let c=Ma[a];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(s*this.count),s,this.count,$l,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var di=class extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new P,Za=new P,Wu=new Qt,vr=new Cr,ba=new Ln,uc=new P,qu=new P,Lr=class extends We{constructor(t=new de,e=new di){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),Za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Za);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Wu.copy(s).invert(),vr.copy(t.ray).applyMatrix4(Wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=l){let p=h.getX(v),x=h.getX(v+1),M=Sa(this,t,vr,c,p,x);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(u),p=Sa(this,t,vr,c,v,m);p&&e.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=l){let p=Sa(this,t,vr,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=Sa(this,t,vr,c,g-1,u);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sa(i,t,e,n,s,r){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),Za.fromBufferAttribute(a,r),e.distanceSqToSegment($a,Za,uc,qu)>n)return;uc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uc);if(!(c<t.near||c>t.far))return{distance:c,point:qu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Xu=new P,Yu=new P,Hs=class extends Lr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xu.fromBufferAttribute(e,s),Yu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(Yu);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _l=class extends Hn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$u=new Qt,yl=new Cr,Ea=new Ln,wa=new P,Vs=class extends We{constructor(t=new de,e=new _l){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;$u.copy(s).invert(),yl.copy(t.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,v=u;g<v;g++){let m=l.getX(g);wa.fromBufferAttribute(d,m),Zu(wa,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,v=u;g<v;g++)wa.fromBufferAttribute(d,g),Zu(wa,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zu(i,t,e,n,s,r,a){let o=yl.distanceSqToPoint(i);if(o<e){let c=new P;yl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var mn=class extends on{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new Qt;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ve(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ve(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ml=class extends Dr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ta=new P,dc=new eh,fc=new eh,pc=new eh,bl=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),l=Ta);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),dc.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,v,m),fc.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,v,m),pc.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),fc.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),pc.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(dc.calc(c),fc.calc(c),pc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function fx(i,t){let e=1-i;return e*e*t}function px(i,t){return 2*(1-i)*i*t}function mx(i,t){return i*i*t}function Er(i,t,e,n){return fx(i,t)+px(i,e)+mx(i,n)}function gx(i,t){let e=1-i;return e*e*e*t}function vx(i,t){let e=1-i;return 3*e*e*i*t}function xx(i,t){return 3*(1-i)*i*i*t}function _x(i,t){return i*i*i*t}function wr(i,t,e,n,s){return gx(i,t)+vx(i,e)+xx(i,n)+_x(i,s)}var Ja=class extends yn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sl=class extends yn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y),wr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends yn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends yn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends yn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends yn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y),Er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ju(o,c.x,l.x,h.x,d.x),Ju(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Ku=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:bl,CubicBezierCurve:Ja,CubicBezierCurve3:Sl,EllipseCurve:Dr,LineCurve:Ka,LineCurve3:El,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:wl,SplineCurve:ja}),Tl=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ku[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ku[s.type]().fromJSON(s))}return this}},Al=class extends Tl{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qa(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ja(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Dr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gs=class i extends de{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new P,f=new ht,u=new P,g=new P,v=new P,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(g)}for(let x=0;x<=e;x++){let M=n+x*h*s,y=Math.sin(M),I=Math.cos(M);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*y,d.y=t[E].y,d.z=t[E].x*I,a.push(d.x,d.y,d.z),f.x=x/e,f.y=E/(t.length-1),o.push(f.x,f.y);let T=c[3*E+0]*y,C=c[3*E+1],S=c[3*E+0]*I;l.push(T,C,S)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let y=M+x*t.length,I=y,E=y+t.length,T=y+t.length+1,C=y+1;r.push(I,E,C),r.push(T,C,E)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ur=class i extends Gs{constructor(t=1,e=1,n=4,s=8){let r=new Al;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},to=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jt=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(u,2));function x(){let y=new P,I=new P,E=0,T=(e-t)/n;for(let C=0;C<=r;C++){let S=[],b=C/r,R=b*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,G=F*c+o,Z=Math.sin(G),X=Math.cos(G);I.x=R*Z,I.y=-b*n+m,I.z=R*X,d.push(I.x,I.y,I.z),y.set(Z,T,X).normalize(),f.push(y.x,y.y,y.z),u.push(F,1-b),S.push(g++)}v.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let b=v[S][C],R=v[S+1][C],D=v[S+1][C+1],F=v[S][C+1];(t>0||S!==0)&&(h.push(b,R,F),E+=3),(e>0||S!==r-1)&&(h.push(R,D,F),E+=3)}l.addGroup(p,E,0),p+=E}function M(y){let I=g,E=new ht,T=new P,C=0,S=y===!0?t:e,b=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*b,0),f.push(0,b,0),u.push(.5,.5),g++;let R=g;for(let D=0;D<=s;D++){let G=D/s*c+o,Z=Math.cos(G),X=Math.sin(G);T.x=S*X,T.y=m*b,T.z=S*Z,d.push(T.x,T.y,T.z),f.push(0,b,0),E.x=Z*.5+.5,E.y=X*.5*b+.5,u.push(E.x,E.y),g++}for(let D=0;D<s;D++){let F=I+D,G=R+D;y===!0?h.push(G,G+1,F):h.push(G+1,G,F),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends Jt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new P,y=new P,I=new P;for(let E=0;E<e.length;E+=3)u(e[E+0],M),u(e[E+1],y),u(e[E+2],I),c(M,y,I,x)}function c(x,M,y,I){let E=I+1,T=[];for(let C=0;C<=E;C++){T[C]=[];let S=x.clone().lerp(y,C/E),b=M.clone().lerp(y,C/E),R=E-C;for(let D=0;D<=R;D++)D===0&&C===E?T[C][D]=S:T[C][D]=S.clone().lerp(b,D/R)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){let b=Math.floor(S/2);S%2===0?(f(T[C][b+1]),f(T[C+1][b]),f(T[C][b])):(f(T[C][b+1]),f(T[C+1][b+1]),f(T[C+1][b]))}}function l(x){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let x=new P;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=m(x)/2/Math.PI+.5,I=p(x)/Math.PI+.5;a.push(y,1-I)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let M=a[x+0],y=a[x+2],I=a[x+4],E=Math.max(M,y,I),T=Math.min(M,y,I);E>.9&&T<.1&&(M<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),I<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,M){let y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let x=new P,M=new P,y=new P,I=new P,E=new ht,T=new ht,C=new ht;for(let S=0,b=0;S<r.length;S+=9,b+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),E.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),I.copy(x).add(M).add(y).divideScalar(3);let R=m(I);v(E,b+0,x,R),v(T,b+2,M,R),v(C,b+4,y,R)}}function v(x,M,y,I){I<0&&x.x===1&&(a[M]=x.x-1),y.x===0&&y.z===0&&(a[M]=I/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var eo=class i extends Rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var no=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,f=(e-t)/s,u=new P,g=new ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let x=p+m,M=x,y=x+n+1,I=x+n+2,E=x+1;o.push(M,y,E),o.push(y,I,E)}}this.setIndex(o),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pe=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new P,f=new P,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let E=I/e;d.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(E+y,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let M=h[p][x+1],y=h[p][x],I=h[p+1][x],E=h[p+1][x+1];(p!==0||a>0)&&u.push(M,y,E),(p!==n-1||c<Math.PI)&&u.push(y,I,E)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new P,d=new P,f=new P;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,x=(s+1)*u+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xt=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fd,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-n;break;case Xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,c=2*n-e;break;case Xh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-u)*m+(1.5+u)*v+.5*g,y=u*m-u*v;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+x*a[l+I]+M*a[c+I]+y*a[d+I];return r}},Pl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Il=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&yx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=tl;var Qi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Da;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Dn{};Ll.prototype.ValueTypeName="color";var Dl=class extends Dn{};Dl.prototype.ValueTypeName="number";var Ul=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ee.slerpFlat(r,0,a,l-o,a,l,c);return r}},io=class extends Dn{InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Dn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Da;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Dn{};Nl.prototype.ValueTypeName="vector";var Fl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Mx=new Fl,Ol=class{constructor(t){this.manager=t!==void 0?t:Mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},so=class extends Nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},mc=new Qt,Qu=new P,ju=new P,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var td=new Qt,xr=new P,gc=new P,Bl=class extends ro{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(xr),gc.copy(n.position),gc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(gc),n.updateMatrixWorld(),s.makeTranslation(-xr.x,-xr.y,-xr.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}},ao=class extends Nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},zl=class extends ro{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nh="\\[\\]\\.:\\/",bx=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Sx="[^"+nh.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",ih),wx=/(WCOD+)?/.source.replace("WCOD",Sx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Rx=new RegExp("^"+Ex+wx+Tx+Ax+"$"),Cx=["material","materials","bones","map"],kl=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(t){let e=Rx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=kl;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _={v:(i=0,t=0,e=0)=>({x:i,y:t,z:e}),copy:i=>({x:i.x,y:i.y,z:i.z}),set:(i,t)=>(i.x=t.x,i.y=t.y,i.z=t.z,i),add:(i,t)=>({x:i.x+t.x,y:i.y+t.y,z:i.z+t.z}),sub:(i,t)=>({x:i.x-t.x,y:i.y-t.y,z:i.z-t.z}),scale:(i,t)=>({x:i.x*t,y:i.y*t,z:i.z*t}),addScaled:(i,t,e)=>({x:i.x+t.x*e,y:i.y+t.y*e,z:i.z+t.z*e}),dot:(i,t)=>i.x*t.x+i.y*t.y+i.z*t.z,cross:(i,t)=>({x:i.y*t.z-i.z*t.y,y:i.z*t.x-i.x*t.z,z:i.x*t.y-i.y*t.x}),len:i=>Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z),len2:i=>i.x*i.x+i.y*i.y+i.z*i.z,norm:i=>{let t=Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z)||1;return{x:i.x/t,y:i.y/t,z:i.z/t}},dist:(i,t)=>Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),lerp:(i,t,e)=>({x:i.x+(t.x-i.x)*e,y:i.y+(t.y-i.y)*e,z:i.z+(t.z-i.z)*e}),rotY:(i,t)=>{let e=Math.cos(t),n=Math.sin(t);return{x:i.x*e+i.z*n,y:i.y,z:-i.x*n+i.z*e}}},sh=i=>Math.atan2(-i.z,i.x);var wd=i=>(i%=2*Math.PI,i<0?i+2*Math.PI:i);function uo(i){let t,e;if(i>1e-6){let n=Math.sqrt(i);t=(1-Math.cos(n))/i,e=(n-Math.sin(n))/(n*i)}else if(i<-1e-6){let n=Math.sqrt(-i);t=(1-Math.cosh(n))/i,e=(Math.sinh(n)-n)/Math.sqrt(-i*i*i)}else t=.5-i/24+i*i/720,e=1/6-i/120+i*i/5040;return[t,e]}function gn(i,t,e,n){if(e===0)return{r:_.copy(i),v:_.copy(t)};let s=_.len(i),r=_.cross(i,t),a=_.len(r),o=_.len2(t);if(a<1e-6*s*Math.sqrt(o+1e-9))return Ed(i,t,e,n);let c=_.sub(_.scale(_.cross(t,r),1/n),_.scale(i,1/s)),l=_.len(c);if(Math.abs(l-1)<1e-5)return Ed(i,t,e,n);let h=a*a/n,d=_.scale(r,1/a),f,u;l>1e-10?f=_.scale(c,1/l):f=_.scale(i,1/s),u=_.cross(d,f);let g=Math.atan2(_.dot(u,i),_.dot(f,i)),v;if(l<1){let y=h/(1-l*l),I=Math.sqrt(n/(y*y*y)),E=2*Math.atan2(Math.sqrt(1-l)*Math.sin(g/2),Math.sqrt(1+l)*Math.cos(g/2)),C=(E-l*Math.sin(E)+I*e)%(2*Math.PI);C>Math.PI?C-=2*Math.PI:C<-Math.PI&&(C+=2*Math.PI);let S=l<.8?C:C>=0?Math.PI:-Math.PI;for(let b=0;b<60;b++){let D=(S-l*Math.sin(S)-C)/(1-l*Math.cos(S));if(S-=D,Math.abs(D)<1e-13)break}v=2*Math.atan2(Math.sqrt(1+l)*Math.sin(S/2),Math.sqrt(1-l)*Math.cos(S/2))}else{let y=h/(1-l*l),I=Math.sqrt(n/(-y*y*y)),E=2*Math.atanh(Math.max(-.999999999999,Math.min(.999999999999,Math.sqrt((l-1)/(l+1))*Math.tan(g/2)))),C=l*Math.sinh(E)-E+I*e,S=Math.abs(C)<6*l?Math.asinh(C/l):Math.sign(C)*Math.log(2*Math.abs(C)/l+1.8);for(let b=0;b<80;b++){let D=(l*Math.sinh(S)-S-C)/(l*Math.cosh(S)-1);if(D>1?D=1:D<-1&&(D=-1),S-=D,Math.abs(D)<1e-13*Math.max(1,Math.abs(S)))break}v=2*Math.atan(Math.sqrt((l+1)/(l-1))*Math.tanh(S/2))}let m=Math.cos(v),p=Math.sin(v),x=h/(1+l*m),M=Math.sqrt(n/h);return{r:_.add(_.scale(f,x*m),_.scale(u,x*p)),v:_.add(_.scale(f,-M*p),_.scale(u,M*(l+m)))}}function Ed(i,t,e,n){if(e===0)return{r:_.copy(i),v:_.copy(t)};let s=_.len(i),r=_.len2(t),a=Math.sqrt(n),o=_.dot(i,t),c=2/s-r/n;if(c>1e-12){let x=1/c,M=2*Math.PI*Math.sqrt(x*x*x/n);Math.abs(e)>M&&(e=e%M)}let l;if(c>1e-12)l=a*e*c;else if(c<-1e-12){let x=1/c,M=Math.sign(e),y=-2*n*c*e/(o+M*Math.sqrt(-n*x)*(1-s*c));l=M*Math.sqrt(-x)*Math.log(Math.max(y,1e-12)),isFinite(l)||(l=M*Math.sqrt(-x))}else{let x=_.cross(i,t),M=_.len2(x)/n,y=.5*Math.atan(1/(3*Math.sqrt(n/(M*M*M))*e)),I=Math.atan(Math.cbrt(Math.tan(y)));l=Math.sqrt(M)*2/Math.tan(2*I)}let h=s,d=0,f=.5,u=1/6;for(let x=0;x<60;x++){d=l*l*c,[f,u]=uo(d),h=l*l*f+o/a*l*(1-d*u)+s*(1-d*f);let y=(a*e-l*l*l*u-o/a*l*l*f-s*l*(1-d*u))/h;if(Math.abs(y)>Math.abs(l)+1e3&&x>0&&(y=Math.sign(y)*(Math.abs(l)+1e3)),l+=y,Math.abs(y)<1e-9*Math.max(1,Math.abs(l)))break}d=l*l*c,[f,u]=uo(d),h=l*l*f+o/a*l*(1-d*u)+s*(1-d*f);let g=1-l*l/s*f,v=e-l*l*l/a*u,m=1-l*l/h*f,p=a/(h*s)*l*(d*u-1);return{r:{x:g*i.x+v*t.x,y:g*i.y+v*t.y,z:g*i.z+v*t.z},v:{x:p*i.x+m*t.x,y:p*i.y+m*t.y,z:p*i.z+m*t.z}}}function Ii(i,t,e,n,s={x:0,y:1,z:0}){let r=_.len(i),a=_.len(t),o=Math.max(-1,Math.min(1,_.dot(i,t)/(r*a))),c=_.cross(i,t),h=(_.dot(c,s)>=0?1:-1)*Math.sqrt(r*a*(1+o));if(Math.abs(h)<1e-9||e<=0)return null;let d=Math.sqrt(n),f=0,u=-4*Math.PI,g=4*Math.PI*Math.PI,v=.5,m=1/6,p=0;for(let T=0;T<300;T++){if(p=r+a+h*(f*m-1)/Math.sqrt(v),h>0&&p<0){let b=0;for(;p<0&&b<200;)f+=.1,[v,m]=uo(f),p=r+a+h*(f*m-1)/Math.sqrt(v),b++;u=f}let C=Math.sqrt(p/v),S=(C*C*C*m+h*Math.sqrt(p))/d;if(Math.abs(S-e)<1e-7*e)break;S<=e?u=f:g=f,f=.5*(u+g),[v,m]=uo(f)}if(!(p>0))return null;let x=1-p/r,M=h*Math.sqrt(p/n),y=1-p/a;if(!isFinite(M)||Math.abs(M)<1e-12)return null;let I=_.scale(_.sub(t,_.scale(i,x)),1/M),E=_.scale(_.sub(_.scale(t,y),i),1/M);return!isFinite(I.x)||!isFinite(E.x)?null:{v1:I,v2:E}}function pi(i,t,e){let n=_.len(i),s=_.len2(t),r=_.cross(i,t),a=_.len(r),o=_.sub(_.scale(_.cross(t,r),1/e),_.scale(i,1/n)),c=_.len(o),l=s/2-e/n,h=Math.abs(l)>1e-12?-e/(2*l):1/0,d=a*a/e,f=d/(1+c),u=c<1?2*h-f:1/0,g;c>1e-9?(g=Math.acos(Math.max(-1,Math.min(1,_.dot(o,i)/(c*n)))),_.dot(i,t)<0&&(g=2*Math.PI-g)):g=0;let v=1/0,m=1/0,p=1/0;if(c<1&&h>0){v=2*Math.PI*Math.sqrt(h*h*h/e);let x=2*Math.atan2(Math.sqrt(1-c)*Math.sin(g/2),Math.sqrt(1+c)*Math.cos(g/2)),M=x-c*Math.sin(x);M<0&&(M+=2*Math.PI);let y=2*Math.PI/v;m=(2*Math.PI-M)/y,m>=v&&(m-=v),p=(Math.PI-M)/y,p<0&&(p+=v)}else if(c>1){let x=2*Math.atanh(Math.sqrt((c-1)/(c+1))*Math.tan(g/2)),M=c*Math.sinh(x)-x,y=Math.sqrt(e/Math.pow(-h,3));m=-M/y}return{a:h,e:c,ev:o,h:r,hn:a,rp:f,ra:u,nu:g,period:v,tPe:m,tAp:p,energy:l,p:d}}function rh(i,t,e,n,s=160){let r=pi(i,t,e),a=[];if(r.e<1&&r.ra<n){let o=r.period;for(let c=0;c<=s;c++)a.push(gn(i,t,o*c/s,e).r)}else{let o=_.norm(r.h),c=r.e>1e-9?_.scale(r.ev,1/r.e):_.norm(i),l=_.cross(o,c),h=(r.e>=1,Math.acos(Math.max(-1,Math.min(1,(r.p/n-1)/r.e)))),d=r.nu>Math.PI?r.nu-2*Math.PI:r.nu;for(let f=0;f<=s;f++){let u=d+(h-d)*(f/s),g=r.p/(1+r.e*Math.cos(u));g<0||g>n*1.01||a.push(_.add(_.scale(c,g*Math.cos(u)),_.scale(l,g*Math.sin(u))))}}return a}var Li=136e8,ae=1e3,Px=[{id:"sun",type:"star",R:65600*ae,g:274,parent:null,color:16773576},{id:"mercury",type:"rocky",R:230*ae,g:3.7,parent:"sun",a:.387*Li,phase:2.1,landable:!0},{id:"venus",type:"rocky",R:571*ae,g:8.87,parent:"sun",a:.723*Li,phase:4.4,landable:!0,atmo:{h:110*ae,rho0:30,H:9*ae,color:[1,.82,.45],density:1.6,opaqueClouds:!0}},{id:"earth",type:"rocky",R:600*ae,g:9.81,parent:"sun",a:1*Li,phase:0,landable:!0,atmo:{h:70*ae,rho0:1.225,H:5.6*ae,color:[.3,.55,1],density:1}},{id:"moon",type:"rocky",R:164*ae,g:1.62,parent:"earth",a:36e3*ae,phase:1.3,landable:!0},{id:"mars",type:"rocky",R:320*ae,g:3.72,parent:"sun",a:1.524*Li,phase:.9,landable:!0,atmo:{h:45*ae,rho0:.03,H:6*ae,color:[.95,.62,.4],density:.35}},{id:"jupiter",type:"gas",R:6590*ae,g:24.8,parent:"sun",a:5.203*Li,phase:3.3,atmo:{h:250*ae,rho0:.2,H:25*ae,color:[.85,.75,.6],density:.6}},{id:"europa",type:"rocky",R:147*ae,g:1.31,parent:"jupiter",a:63300*ae,phase:.4,landable:!0},{id:"saturn",type:"gas",R:5490*ae,g:10.4,parent:"sun",a:9.537*Li,phase:5.2,rings:!0,atmo:{h:250*ae,rho0:.2,H:25*ae,color:[.9,.82,.62],density:.6}},{id:"titan",type:"rocky",R:243*ae,g:1.35,parent:"saturn",a:111400*ae,phase:2.6,landable:!0,atmo:{h:120*ae,rho0:5.3,H:14*ae,color:[1,.65,.25],density:2.2,opaqueClouds:!0}},{id:"uranus",type:"gas",R:2390*ae,g:8.87,parent:"sun",a:19.19*Li,phase:1.7,atmo:{h:150*ae,rho0:.2,H:20*ae,color:[.55,.85,.9],density:.6}},{id:"neptune",type:"gas",R:2320*ae,g:11.15,parent:"sun",a:30.07*Li,phase:4,atmo:{h:150*ae,rho0:.2,H:20*ae,color:[.35,.5,1],density:.6}}],tn={},mi=[];for(let i of Px){let t={...i,children:[]};t.mu=t.g*t.R*t.R,tn[t.id]=t,mi.push(t)}for(let i of mi)i.parent?(i.parentBody=tn[i.parent],i.parentBody.children.push(i),i.n=Math.sqrt(i.parentBody.mu/(i.a*i.a*i.a)),i.period=2*Math.PI/i.n,i.soi=i.a*Math.pow(i.mu/i.parentBody.mu,.4),i.vOrb=Math.sqrt(i.parentBody.mu/i.a)):i.soi=1e14;function Be(i,t){let e=i.phase+i.n*t;return{x:i.a*Math.cos(e),y:0,z:-i.a*Math.sin(e)}}function Mn(i,t){let e=i.phase+i.n*t,n=i.a*i.n;return{x:-n*Math.sin(e),y:0,z:-n*Math.cos(e)}}function ze(i,t){let e={x:0,y:0,z:0};for(;i&&i.parentBody;){let n=Be(i,t);e.x+=n.x,e.y+=n.y,e.z+=n.z,i=i.parentBody}return e}function ah(i){let t=[];for(;i;)t.unshift(i),i=i.parentBody;return t}function Zs(i,t){return!i.atmo||t>i.atmo.h?0:i.atmo.rho0*Math.exp(-Math.max(t,0)/i.atmo.H)}function Un(i){return i.type==="gas"?i.R*.25:i.atmo?i.atmo.h+Math.max(1e4,i.R*.02):Math.max(12e3,i.R*.07)}var bn=_.norm({x:-.8,y:0,z:.6});var Sn=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Vn=class{constructor(t=1){let e=new Uint8Array(256);for(let r=0;r<256;r++)e[r]=r;let n=t*2654435761>>>0,s=()=>(n^=n<<13,n>>>=0,n^=n>>>17,n^=n<<5,n>>>=0,n/4294967296);for(let r=255;r>0;r--){let a=Math.floor(s()*(r+1)),o=e[r];e[r]=e[a],e[a]=o}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let r=0;r<512;r++)this.perm[r]=e[r&255],this.permMod12[r]=this.perm[r]%12;this.seed=t}n3(t,e,n){let s=this.perm,r=this.permMod12,a=1/3,o=1/6,c=(t+e+n)*a,l=Math.floor(t+c),h=Math.floor(e+c),d=Math.floor(n+c),f=(l+h+d)*o,u=t-(l-f),g=e-(h-f),v=n-(d-f),m,p,x,M,y,I;u>=g?g>=v?(m=1,p=0,x=0,M=1,y=1,I=0):u>=v?(m=1,p=0,x=0,M=1,y=0,I=1):(m=0,p=0,x=1,M=1,y=0,I=1):g<v?(m=0,p=0,x=1,M=0,y=1,I=1):u<v?(m=0,p=1,x=0,M=0,y=1,I=1):(m=0,p=1,x=0,M=1,y=1,I=0);let E=u-m+o,T=g-p+o,C=v-x+o,S=u-M+2*o,b=g-y+2*o,R=v-I+2*o,D=u-1+.5,F=g-1+.5,G=v-1+.5,Z=l&255,X=h&255,st=d&255,k=0,K,J;return K=.6-u*u-g*g-v*v,K>0&&(J=r[Z+s[X+s[st]]]*3,K*=K,k+=K*K*(Sn[J]*u+Sn[J+1]*g+Sn[J+2]*v)),K=.6-E*E-T*T-C*C,K>0&&(J=r[Z+m+s[X+p+s[st+x]]]*3,K*=K,k+=K*K*(Sn[J]*E+Sn[J+1]*T+Sn[J+2]*C)),K=.6-S*S-b*b-R*R,K>0&&(J=r[Z+M+s[X+y+s[st+I]]]*3,K*=K,k+=K*K*(Sn[J]*S+Sn[J+1]*b+Sn[J+2]*R)),K=.6-D*D-F*F-G*G,K>0&&(J=r[Z+1+s[X+1+s[st+1]]]*3,K*=K,k+=K*K*(Sn[J]*D+Sn[J+1]*F+Sn[J+2]*G)),32*k}fbm(t,e,n,s,r=2,a=.5){let o=0,c=1,l=1,h=0;for(let d=0;d<s;d++)o+=c*this.n3(t*l+d*17.1,e*l-d*9.3,n*l+d*3.7),h+=c,c*=a,l*=r;return o/h}fbmF(t,e,n,s,r=.5){let a=Math.ceil(s),o=0,c=1,l=1,h=0;for(let d=0;d<a;d++){let f=d===a-1?s-d:1;if(f<=0)break;o+=c*f*this.n3(t*l+d*17.1,e*l-d*9.3,n*l+d*3.7),h+=c,c*=r,l*=2}return h?o/h:0}ridged(t,e,n,s,r=.5){let a=0,o=1,c=1,l=0,h=1;for(let d=0;d<s;d++){let f=1-Math.abs(this.n3(t*c+d*5.3,e*c+d*1.9,n*c-d*7.7));f*=f,a+=f*o*h,h=f,l+=o,o*=r,c*=2}return a/l}};function Nn(i,t,e,n){let s=i*374761393+t*668265263+e*2147483647+n*1274126177|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296}var Je=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ae=(i,t,e)=>i<t?t:i>e?e:i,Kt=(i,t,e)=>i+(t-i)*e;var ts={earth:new Vn(11),moon:new Vn(23),mars:new Vn(37),mercury:new Vn(41),venus:new Vn(53),europa:new Vn(67),titan:new Vn(79)},oh=i=>Math.pow(i,2.2);function Gn(i,t,e,n){i.r=oh(t),i.g=oh(e),i.b=oh(n)}function Wn(i,t,e,n=14){let s=i/t;return Ae(Math.log2(s/Math.max(e,.5)),1,n)}function ch(i,t,e,n,s){let r=0;for(let a=0;a<s.length;a++){let o=s[a],c=t/o.f;if(c*.35<e*2)break;let l=i.x*o.f,h=i.y*o.f,d=i.z*o.f,f=Math.floor(l),u=Math.floor(h),g=Math.floor(d);if(Nn(f,u,g,n+a*7)>o.p)continue;let m=f+.3+.4*Nn(f,u,g,n+101+a),p=u+.3+.4*Nn(f,u,g,n+211+a),x=g+.3+.4*Nn(f,u,g,n+307+a),M=.07+.2*Nn(f,u,g,n+401+a),y=l-m,I=h-p,E=d-x,T=Math.sqrt(y*y+I*I+E*E)/M;if(T>=1.7)continue;let S=2*M*c*o.k,b=S*.28,R;if(T<1)R=Math.max(S*(T*T-1),-S*.82)+b*Math.pow(T,6);else{let D=1-(T-1)/.7;R=b*D*D}r+=R}return r}var Td=[{f:3,p:.45,k:.06},{f:8,p:.5,k:.08},{f:21,p:.5,k:.1},{f:55,p:.55,k:.13},{f:144,p:.55,k:.16},{f:377,p:.6,k:.18},{f:987,p:.6,k:.19},{f:2584,p:.6,k:.2},{f:6765,p:.6,k:.2},{f:17711,p:.55,k:.2},{f:46368,p:.5,k:.2}],Ix=[{f:4,p:.3,k:.05},{f:11,p:.35,k:.07},{f:29,p:.4,k:.09},{f:76,p:.4,k:.11},{f:199,p:.4,k:.13},{f:521,p:.35,k:.14},{f:1364,p:.3,k:.15},{f:3571,p:.3,k:.15},{f:9349,p:.25,k:.15}],Lx=[{f:30,p:.12,k:.05},{f:120,p:.15,k:.08},{f:480,p:.15,k:.1},{f:1920,p:.12,k:.1}];function Js(i,t,e,n,s,r){let a=Wn(e,r,n,6);return a<=1.01?0:i.fbmF(t.x*r,t.y*r,t.z*r,a)*s}function gi(i,t,e,n){let s=i.R;switch(n.water=0,i.id){case"earth":return Dx(i,t,e,n);case"moon":return Ad(i,t,e,n,ts.moon,Td,1);case"mercury":return Ad(i,t,e,n,ts.mercury,Td,2);case"mars":return Ux(i,t,e,n);case"venus":return Nx(i,t,e,n);case"europa":return Fx(i,t,e,n);case"titan":return Ox(i,t,e,n);default:return n.h=0,Gn(n,.5,.5,.5),n}}function Dx(i,t,e,n){let s=ts.earth,r=i.R,a=t.x*bn.x+t.y*bn.y+t.z*bn.z,o=Math.acos(Ae(a,-1,1)),c=s.fbmF(t.x*1.4,t.y*1.4,t.z*1.4,Math.min(7,Wn(r,1.4,e,7)))+.06;c+=.55*Math.exp(-(o*o)/.03);let l,h=Je(0,.25,c);if(c>0){let I=s.ridged(t.x*5+3,t.y*5,t.z*5,Math.min(8,Wn(r,5,e,8))),E=Je(.02,.09,o);l=c*1800*(.25+.75*E)+I*I*4200*h*E+60}else l=c*5e3-30;l+=Js(s,t,r,e,160,220);let d=1-Je(.0035,.009,o);d>0&&(l=Kt(l,18,d)),n.h=l;let f=Math.abs(t.y);if(l<=0){n.water=1;let I=Ae(-l/2500,0,1);return Gn(n,Kt(.09,.02,I),Kt(.33,.07,I),Kt(.42,.2,I)),n}let u=s.fbm(t.x*2.6+9,t.y*2.6,t.z*2.6,4)+(.5-Math.abs(f-0))*.35-(f>.15&&f<.45?.25:0),g=s.n3(t.x*900,t.y*900,t.z*900)*.04+s.n3(t.x*9e3,t.y*9e3,t.z*9e3)*.03,v,m,p;if(u<-.12)v=.76,m=.64,p=.44;else if(u<.05){let I=Je(-.12,.05,u);v=Kt(.6,.33,I),m=Kt(.58,.47,I),p=Kt(.35,.2,I)}else{let I=Je(.05,.4,u);v=Kt(.26,.11,I),m=Kt(.42,.27,I),p=Kt(.17,.1,I)}let x=1-Je(4,14,l);v=Kt(v,.78,x*.7),m=Kt(m,.72,x*.7),p=Kt(p,.55,x*.7);let M=Je(1800,3e3,l);v=Kt(v,.42,M),m=Kt(m,.39,M),p=Kt(p,.36,M);let y=Math.max(Je(3300,4200,l+s.n3(t.x*80,t.y*80,t.z*80)*400),Je(.82,.9,f));if(v=Kt(v,.93,y),m=Kt(m,.95,y),p=Kt(p,.98,y),d>.2){let I=(d-.2)/.8;v=Kt(v,.3,I),m=Kt(m,.42,I),p=Kt(p,.2,I)}return Gn(n,Ae(v+g,0,1),Ae(m+g,0,1),Ae(p+g,0,1)),n}function Ad(i,t,e,n,s,r,a){let o=i.R,c=Je(-.05,-.25,s.fbm(t.x*1.3,t.y*1.3,t.z*1.3,4)),l=s.fbmF(t.x*2,t.y*2,t.z*2,Math.min(8,Wn(o,2,e,8)))*2200*(1-c*.7)-c*900;l+=ch(t,o,e,a*1e3,r)*(1-c*.5),l+=Js(s,t,o,e,25,1500),n.h=l;let h=s.n3(t.x*400,t.y*400,t.z*400)*.05+s.n3(t.x*5e3,t.y*5e3,t.z*5e3)*.04,d=Kt(.6,.33,c)+h;return a===1?Gn(n,Ae(d,0,1),Ae(d*.99,0,1),Ae(d*.97,0,1)):Gn(n,Ae(d*.92+.02,0,1),Ae(d*.85,0,1),Ae(d*.78,0,1)),n}function Ux(i,t,e,n){let s=ts.mars,r=i.R,a=s.fbmF(t.x*1.6,t.y*1.6,t.z*1.6,Math.min(9,Wn(r,1.6,e,9)))*3500,o=s.ridged(t.x*2.2+4,t.y*2.2,t.z*2.2,4);a-=Math.pow(o,6)*4500*Je(.4,0,Math.abs(t.y));let c=Math.max(0,1-Math.hypot(t.x-.7,t.y-.3,t.z+.64)/.25);a+=c*c*9e3,a+=ch(t,r,e,3e3,Ix),a+=Js(s,t,r,e,30,1200),n.h=a;let l=Je(0,.3,s.fbm(t.x*2.4+7,t.y*2.4,t.z*2.4,4)),h=s.n3(t.x*600,t.y*600,t.z*600)*.05+s.n3(t.x*7e3,t.y*7e3,t.z*7e3)*.04,d=Kt(.74,.45,l)+h,f=Kt(.42,.27,l)+h*.7,u=Kt(.24,.17,l)+h*.5,g=Je(.86,.92,Math.abs(t.y)+s.n3(t.x*20,t.y*20,t.z*20)*.03);return d=Kt(d,.92,g),f=Kt(f,.9,g),u=Kt(u,.88,g),Gn(n,Ae(d,0,1),Ae(f,0,1),Ae(u,0,1)),n}function Nx(i,t,e,n){let s=ts.venus,r=i.R,a=s.fbmF(t.x*1.8,t.y*1.8,t.z*1.8,Math.min(9,Wn(r,1.8,e,9)))*2500;a+=s.ridged(t.x*6,t.y*6,t.z*6,Math.min(6,Wn(r,6,e,6)))*1500,a+=Js(s,t,r,e,25,1500),n.h=a;let o=s.n3(t.x*500,t.y*500,t.z*500)*.06,c=Je(-1500,2500,a);return Gn(n,Ae(Kt(.45,.62,c)+o,0,1),Ae(Kt(.34,.46,c)+o,0,1),Ae(Kt(.2,.26,c)+o,0,1)),n}function Fx(i,t,e,n){let s=ts.europa,r=i.R,a=s.ridged(t.x*4,t.y*4,t.z*4,Math.min(7,Wn(r,4,e,7))),o=s.fbmF(t.x*3,t.y*3,t.z*3,Math.min(6,Wn(r,3,e,6)))*250+Math.pow(a,8)*220;o+=ch(t,r,e,5e3,Lx),o+=Js(s,t,r,e,6,2500),n.h=o;let c=Math.pow(a,5),l=s.n3(t.x*800,t.y*800,t.z*800)*.04;return Gn(n,Ae(Kt(.86,.6,c)+l,0,1),Ae(Kt(.84,.42,c)+l,0,1),Ae(Kt(.8,.3,c)+l,0,1)),n}function Ox(i,t,e,n){let s=ts.titan,r=i.R,a=s.fbmF(t.x*1.7,t.y*1.7,t.z*1.7,Math.min(8,Wn(r,1.7,e,8)))*1600+150,o=Je(.35,.1,Math.abs(t.y)),c=s.n3(t.x*30,t.y*30,t.z*30)*.5;if(a+=o*(Math.sin((t.x*.8+t.z*.6)*r/900+c*6)*.5+.5)*70,a+=Js(s,t,r,e,12,1500),n.h=a,a<0)return n.water=1,Gn(n,.08,.06,.05),n;let l=s.n3(t.x*500,t.y*500,t.z*500)*.04,h=o;return Gn(n,Ae(Kt(.42,.36,h)+l,0,1),Ae(Kt(.3,.24,h)+l,0,1),Ae(Kt(.18,.14,h)+l,0,1)),n}var Di=9.80665;function Bx(){return{boosters:{attached:!0,dry:8e3,fuel:8e4,maxFuel:8e4,thrust:18e5,ispSL:268,ispVac:290,height:36,lit:!1},core:{attached:!0,dry:15e3,fuel:15e4,maxFuel:15e4,thrust:25e5,thrustVac:275e4,ispSL:290,ispVac:320,height:39.5,lit:!1},upper:{attached:!0,dry:4e3,fuel:4e4,maxFuel:4e4,thrust:4e5,ispSL:250,ispVac:350,height:16.5,lit:!1},fairing:{attached:!0,dry:1500,height:0},lander:{attached:!0,dry:4e3,fuel:16e3,maxFuel:16e3,thrust:15e4,ispSL:280,ispVac:340,height:5.6,lit:!1,legs:!1,chutes:!1,chutesUsed:!1},capsule:{attached:!0,dry:3e3,height:4.2,chutes:!1,chutesUsed:!1},les:{attached:!0,dry:1e3,height:0}}}var zx=["core","upper","lander"],kx=["launch","boosters","core","les","fairing","upper","lander","chutes"],Rd={h:0,r:0,g:0,b:0,water:0};function en(i,t,e=1){if(i.type!=="rocky")return 0;let n=gi(i,t,e,Rd);return n.water?Math.max(0,n.h):n.h}var es=class{constructor(){this.reset()}reset(){this.parts=Bx(),this.body=tn.earth;let t=bn;this.padTop=9.5;let e=en(this.body,t);this.r=_.scale(t,this.body.R+e+this.padTop),this.v=_.v(),this.q=new Ee().setFromUnitVectors(new P(0,1,0),new P(t.x,t.y,t.z)),this.throttle=0,this.landed=!0,this.onPad=!0,this.crashed=!1,this.events=[],this.angVel=new P,this.heat=0,this.dynP=0,this.gforce=1,this.rails=!1,this.unlimitedFuel=!1,this.debris=[],this.lastAccel=0}mass(){let t=0;for(let e in this.parts){let n=this.parts[e];n.attached&&(t+=n.dry+(n.fuel||0))}return t}stackHeight(){let t=this.parts,e=0;return t.core.attached&&(e+=t.core.height),t.upper.attached&&(e+=t.upper.height),t.lander.attached&&(e+=t.lander.height),t.capsule.attached&&(e+=t.capsule.height),t.les.attached&&(e+=9.2),e}activeStageKey(){for(let t of zx)if(this.parts[t].attached)return t;return null}engineLit(){let t=this.activeStageKey();return t&&this.parts[t].lit}stageFuelFrac(t){let e=this.parts[t];return e&&e.maxFuel?e.fuel/e.maxFuel:0}pressureRatio(){let t=_.len(this.r)-this.body.R;return Math.min(1,Zs(this.body,t)/1.225)}thrustInfo(){let t=this.parts,e=this.pressureRatio(),n=0,s=0,r=(o,c,l)=>{if(!o.attached||!o.lit||o.fuel<=0&&!this.unlimitedFuel)return;let h=o.ispVac+(o.ispSL-o.ispVac)*e,d=l!==void 0?l+(c-l)*(1-e):c*(h/o.ispVac);n+=d,s+=d/(h*Di)},a=this.activeStageKey();return a==="core"?(r(t.core,t.core.thrustVac,t.core.thrust),t.boosters.attached&&r(t.boosters,t.boosters.thrust*1.08,t.boosters.thrust)):a&&r(t[a],t[a].thrust),{F:n,mdot:s}}deltaV(){let t=this.parts,e=this.mass(),n=0,s=[];t.core.attached&&(t.boosters.attached&&s.push({fuel:t.boosters.fuel,dry:t.boosters.dry,isp:290,extraFuel:0}),s.push({fuel:t.core.fuel,dry:t.core.dry,isp:t.core.ispVac})),t.upper.attached&&s.push({fuel:t.upper.fuel,dry:t.upper.dry+(t.fairing.attached?t.fairing.dry:0)+(t.les.attached?t.les.dry:0),isp:t.upper.ispVac}),t.lander.attached&&s.push({fuel:t.lander.fuel,dry:t.lander.dry,isp:t.lander.ispVac});for(let r of s){let a=e-r.fuel;r.fuel>0&&(n+=r.isp*Di*Math.log(e/a)),e=a-r.dry}return n}stageDeltaV(){let t=this.activeStageKey();if(!t)return 0;let e=this.parts[t],n=this.mass(),s=e.fuel;return t==="core"&&this.parts.boosters.attached&&(s+=this.parts.boosters.fuel),e.ispVac*Di*Math.log(n/(n-s))}forward(){let t=new P(0,1,0).applyQuaternion(this.q);return{x:t.x,y:t.y,z:t.z}}up(){return _.norm(this.r)}altitude(){return _.len(this.r)-this.body.R}terrainAlt(){let t=this.up();return this.altitude()-en(this.body,t,1)}chutePart(){let t=this.parts;return t.lander.attached?t.lander:t.capsule.attached?t.capsule:null}chutesOn(){let t=this.chutePart();return!!(t&&t.chutes)}chutesAvailable(){let t=this.chutePart();return!!(t&&!t.chutesUsed)&&!this.parts.core.attached&&!this.parts.upper.attached}actionValid(t){let e=this.parts;switch(t){case"launch":return e.core.attached&&!e.core.lit;case"boosters":return e.boosters.attached&&e.core.lit;case"core":return e.core.attached&&e.core.lit;case"les":return e.les.attached&&!e.core.attached;case"fairing":return e.fairing.attached&&!e.core.attached;case"upper":return e.upper.attached&&!e.core.attached;case"lander":return e.lander.attached&&!e.upper.attached&&!e.core.attached;case"chutes":return!e.core.attached&&!e.upper.attached&&!!this.chutePart()&&!this.chutePart().chutesUsed}return!1}nextAction(){for(let t of kx)if(this.actionValid(t))return t;return null}stage(){let t=this.nextAction();return t&&this.doAction(t),t}doAction(t){let e=this.parts,n=this.forward(),s=(r,a)=>{this.events.push({type:"stage",name:r,...a})};switch(t){case"launch":e.core.lit=!0,e.boosters.lit=!0,this.throttle===0&&(this.throttle=1),s("launch");break;case"boosters":if(!e.boosters.attached)break;e.boosters.attached=!1,s("boosters",{debris:this.makeDebris("boosters")});break;case"core":if(!e.core.attached)break;e.boosters.attached&&(e.boosters.attached=!1,s("boosters",{debris:this.makeDebris("boosters")})),e.core.attached=!1,e.core.lit=!1,this.r=_.addScaled(this.r,n,e.core.height),s("core",{debris:this.makeDebris("core",-e.core.height)}),e.upper.lit=!0;break;case"les":if(!e.les.attached)break;e.les.attached=!1,s("les",{debris:this.makeDebris("les")});break;case"fairing":if(!e.fairing.attached)break;e.fairing.attached=!1,s("fairing",{debris:this.makeDebris("fairing")});break;case"upper":if(!e.upper.attached)break;e.les.attached&&(e.les.attached=!1,s("les",{debris:this.makeDebris("les")})),e.fairing.attached&&(e.fairing.attached=!1,s("fairing",{debris:this.makeDebris("fairing")})),e.upper.attached=!1,e.upper.lit=!1,this.r=_.addScaled(this.r,n,e.upper.height),s("upper",{debris:this.makeDebris("upper",-e.upper.height)}),e.lander.lit=!0;break;case"lander":if(!e.lander.attached)break;e.lander.attached=!1,e.lander.lit=!1,this.chuteOpen=0,this.r=_.addScaled(this.r,n,e.lander.height),s("lander",{debris:this.makeDebris("lander",-e.lander.height)}),this.throttle=0;break;case"chutes":{let r=this.chutePart();if(!r||r.chutesUsed)break;r.chutes=!0,r.chutesUsed=!0,this.chuteOpen=0,s("chutes")}break}return t}makeDebris(t,e=0){let n=this.forward(),s=_.norm(_.cross(n,{x:.3,y:.9,z:.2}));return{kind:t,body:this.body,r:_.addScaled(this.r,n,e),v:_.addScaled(_.copy(this.v),n,t==="les"?25:t==="fairing"?2:-1.5),q:this.q.clone(),side:s,age:0}}dragArea(){let t=this.parts,e,n;t.core.attached?(e=t.boosters.attached?30:16.6,n=.35):t.upper.attached?(e=16.6,n=.32):t.lander.attached?(e=12.6,n=.55):(e=12.6,n=1.2);let s=e*n;return this.chutesOn()&&(s+=this.chuteOpen*(t.lander.attached?2400:1357)*1.3),s}physStep(t){let e=this.body,n=this.parts;if(this.crashed)return;this.chutesOn()&&(this.chuteOpen=Math.min(1,(this.chuteOpen||0)+t/4));let s=_.len(this.r),r=s-e.R,a=this.mass(),{F:o,mdot:c}=this.thrustInfo(),l=this.throttle;o*=l,c*=l;let h=this.forward(),d=_.scale(h,o/a),f=e.mu/(s*s),u=_.scale(this.r,1/s),g=_.scale(u,-f),v=Zs(e,r),m=_.v(),p=_.len(this.v);if(this.dynP=.5*v*p*p,v>0&&p>.01){let T=this.dynP*this.dragArea();m=_.scale(this.v,-T/(a*p))}if(this.heat=.5*v*p*p*p,this.lastAccel=_.len(_.add(d,m)),this.landed){let T=_.dot(d,u);if(this.onPad&&!n.core.lit)return this.consume(0,t);if(T<=f*1.001){this.consume(c,t),this.v=_.v();return}this.landed=!1,this.onPad=!1,this.events.push({type:"liftoff"})}let x=_.add(_.add(d,g),m),M=_.add(this.r,_.add(_.scale(this.v,t),_.scale(x,.5*t*t))),y=_.len(M),I=_.scale(M,-e.mu/(y*y*y)),E=_.add(_.add(d,I),m);this.v=_.add(this.v,_.scale(_.add(x,E),.5*t)),this.r=M,this.gforce=_.len(_.add(d,m))/Di,this.consume(c,t),this.checkGround()}consume(t,e){if(t<=0||this.unlimitedFuel)return;let n=this.parts,s=this.activeStageKey();if(!s)return;let r=t*e;if(s==="core"&&n.boosters.attached&&n.boosters.lit&&n.boosters.fuel>0){let a=n.boosters.thrust/(n.boosters.thrust+n.core.thrust),o=r*a;n.boosters.fuel=Math.max(0,n.boosters.fuel-o),r-=o}n[s].fuel=Math.max(0,n[s].fuel-r)}checkGround(){let t=this.body;if(t.type!=="rocky"&&t.type!=="gas"&&t.type!=="star")return;let e=_.len(this.r),n=_.scale(this.r,1/e),s=t.type==="rocky"?en(t,n,1):0;if(e-t.R-s>.05)return;if(t.type!=="rocky"){this.crash("gas");return}let a=_.dot(this.v,n);if(a>=0){this.r=_.scale(n,t.R+s+.06);return}let o=_.len(_.sub(this.v,_.scale(n,a))),c=this.forward(),l=Math.acos(Math.max(-1,Math.min(1,_.dot(c,n))))*180/Math.PI,h=this.parts,d=!h.lander.attached&&!h.upper.attached&&!h.core.attached,f=d?14:9;-a<=f&&o<=5&&(l<25||d)?(this.r=_.scale(n,t.R+s+.04),this.v=_.v(),this.landed=!0,this.throttle=0,this.chutesOn()&&(this.chutePart().chutes=!1,this.chuteOpen=0,this.events.push({type:"chutecut"})),this.events.push({type:"landed",body:t.id,splash:gi(t,n,1,Rd).water===1})):this.crash("impact",-a,o)}crash(t,e=0,n=0){this.crashed||(this.crashed=!0,this.throttle=0,this.events.push({type:"crash",reason:t,vv:e,vh:n}))}canRails(){if(this.landed||this.crashed||this.throttle>0&&this.engineLit())return!1;let t=this.body,e=this.altitude();return!(t.atmo&&e<t.atmo.h||t.type==="rocky"&&!t.atmo&&e<Math.max(3e3,t.R*.012)+5e3)}railsAdvance(t,e){let n=e,s=t,r=0,a=null;for(;n>1e-6&&r++<4e3;){let o=this.body,c=_.len(this.r),l=_.len(this.v),h=o.parentBody?o.soi-c:1e15;for(let g of o.children){let v=Be(g,s),m=_.dist(this.r,v)-g.soi,p=l+g.vOrb;h=Math.min(h,m*l/p)}let d=o.atmo?o.atmo.h:o.type==="rocky"?Math.max(3e3,o.R*.012)+5e3:0;if(a===null&&(a=pi(this.r,this.v,o.mu).rp),a<o.R+d+50){let g=c-o.R-d;h=Math.min(h,g>0?g:0)}let f=Math.max(h,0)/(l+1)*.5;f=Math.max(f,.02),f=Math.min(f,n);let u=gn(this.r,this.v,f,o.mu);if(this.r=u.r,this.v=u.v,s+=f,n-=f,this.checkSOI(s)||!this.canRails())break}return s-t}checkSOI(t){let e=this.body,n=_.len(this.r);if(e.parentBody&&n>e.soi)return this.r=_.add(this.r,Be(e,t)),this.v=_.add(this.v,Mn(e,t)),this.body=e.parentBody,this.events.push({type:"soi",from:e.id,to:this.body.id,dir:"out"}),!0;for(let s of e.children){let r=Be(s,t);if(_.dist(this.r,r)<s.soi)return this.r=_.sub(this.r,r),this.v=_.sub(this.v,Mn(s,t)),this.body=s,this.events.push({type:"soi",from:e.id,to:s.id,dir:"in"}),!0}return!1}orbit(){return pi(this.r,this.v,this.body.mu)}rotateToward(t,e,n=.6,s=null){let r=new P(0,1,0).applyQuaternion(this.q),a=new P(t.x,t.y,t.z).normalize(),o=r.angleTo(a);if(o>1e-5){let c=Math.min(1,n*e/o),l=new Ee().setFromUnitVectors(r,a),h=new Ee().slerp(l,c);this.q.premultiply(h).normalize()}return o}rotateBy(t,e,n,s){let r=new Ee().setFromEuler(new cn(t*s,n*s,e*s,"XYZ"));this.q.multiply(r).normalize()}serialize(){return{body:this.body.id,r:this.r,v:this.v,q:this.q.toArray(),parts:this.parts,landed:this.landed,onPad:this.onPad,throttle:0}}load(t){this.reset(),this.body=tn[t.body],this.r=t.r,this.v=t.v,this.q.fromArray(t.q),this.parts=t.parts,this.landed=t.landed,this.onPad=t.onPad,this.chutesOn()&&(this.chuteOpen=1)}};var Id={x:0,y:1,z:0},Ks=i=>_.norm(_.cross(Id,i)),Cd=()=>typeof performance<"u"?performance.now():Date.now();function hh(i,t,e,n){let s=pi(i,t,e.mu),r=isFinite(s.period)?s.period*1.02:Math.max(1e5,4*e.soi/Math.max(_.len(t),1)),a=400,o=0;for(let c=1;c<=a;c++){let l=r*c/a,h=gn(i,t,l,e.mu),d=e.parentBody&&_.len(h.r)>e.soi;if(!d){for(let f of e.children)if(_.dist(h.r,Be(f,n+l))<f.soi){d=!0;break}}if(d){let f=o,u=l;for(let g=0;g<30;g++){let v=(f+u)/2,m=gn(i,t,v,e.mu),p=e.parentBody&&_.len(m.r)>e.soi;if(!p){for(let x of e.children)if(_.dist(m.r,Be(x,n+v))<x.soi){p=!0;break}}p?u=v:f=v}return f}o=l}return 1e12}var qn=[1,2,4,10,30,100,300,1e3,3e3,1e4,3e4,1e5,3e5,1e6,3e6,1e7];function Ui(i,t=1.6){let e=1;for(let n of qn)n*t<=i&&(e=n);return e}function fo(i,t){if(i===t)return[];let e=ah(i),n=ah(t),s=0;for(;s<e.length&&s<n.length&&e[s]===n[s];)s++;let r=e[s-1],a=[],o=i;for(;o!==r&&o.parentBody!==r;)a.push({type:"up",to:o.parentBody}),o=o.parentBody;let c=n.slice(s);o!==r&&(c.length&&c[0]!==o?(a.push({type:"side",to:c[0]}),o=c[0],c.shift()):c.length?c.shift():(a.push({type:"up",to:r}),o=r));for(let l of c)a.push({type:"down",to:l}),o=l;return a}function Hx(i,t,e){return e&&i.id==="earth"&&!t?i.R+32e3:t&&t.type==="down"?t.to.a*.8:i.R+Un(i)}function uh(i,t,e){return Math.sqrt(t*t+2*i.mu/e)-Math.sqrt(i.mu/e)}function lh(i,t,e){return Math.sqrt(t*t+2*i.mu/e)-Math.sqrt(i.mu/e)}function Vx(i,t,e,n,s,r=!1){let a=i.parentBody,o=a.mu,c=(i.a+t.a)/2,l=Math.PI*Math.sqrt(c*c*c/o),h=2*Math.PI/Math.abs(i.n-t.n),d=null,f=(v,m)=>{let p=Be(i,v),x=Be(t,v+m),M=Ii(p,x,m,o);if(!M)return null;let y=_.sub(M.v1,Mn(i,v)),I=_.sub(M.v2,Mn(t,v+m)),E=lh(i,_.len(y),n),T=r?0:uh(t,_.len(I),s);return{td:v,tof:m,cost:E+T+(v-e)*1e-9,dvD:E,dvA:T,vinfD:y,vinfA:_.len(I)}},u=(v,m,p,x,M,y)=>{for(let I=0;I<=p;I++){let E=v+(m-v)*I/p;for(let T=0;T<=y;T++){let C=x+(M-x)*T/y,S=f(E,C);S&&(!d||S.cost<d.cost)&&(d=S)}}},g=e+600;if(u(g,g+Math.min(h,40*l),140,.55*l,1.5*l,18),!d)return null;for(let v=0;v<3;v++){let m=Math.min(h,40*l)/140/Math.pow(4,v),p=l/18/Math.pow(4,v),x=d;u(Math.max(g,x.td-2*m),x.td+2*m,16,Math.max(.3*l,x.tof-2*p),x.tof+2*p,16)}return d.tArr=d.td+d.tof,d}function Gx(i,t,e,n,s,r){let a=i.mu,o=pi(e,n,a),l=(_.len(e)+t.a)/2,h=Math.PI*Math.sqrt(l*l*l/a),d=isFinite(o.period)?o.period:3600,f=null,u=(p,x)=>{let M=gn(e,n,p-s,a),y=Be(t,p+x),I=Ii(M.r,y,x,a);if(!I)return null;let E=_.len(_.sub(I.v2,Mn(t,p+x))),T=_.len(_.sub(I.v1,M.v)),C=uh(t,E,r);return{td:p,tof:x,cost:T+C,dvD:T,dvA:C,vinfA:E}},g=(p,x,M,y,I,E)=>{for(let T=0;T<=M;T++){let C=p+(x-p)*T/M;for(let S=0;S<=E;S++){let b=y+(I-y)*S/E,R=u(C,b);R&&(!f||R.cost<f.cost)&&(f=R)}}},v=s+240,m=Math.max(d*1.05,1);if(g(v,v+m,72,.6*h,1.4*h,20),!f)return null;for(let p=0;p<3;p++){let x=m/72/Math.pow(4,p),M=.8*h/20/Math.pow(4,p),y=f;g(Math.max(v,y.td-2*x),y.td+2*x,12,Math.max(.3*h,y.tof-2*M),y.tof+2*M,12)}return f.tArr=f.td+f.tof,f}function Pd(i,t,e,n){let s=_.len(e),r=n*Math.sqrt(1+2*i.mu/(n*s*s)),a=_.norm(_.cross(e,Id));return _.add(Be(i,t),_.scale(a,r))}function Wx(i,t,e,n){let s=_.len(i),r=_.len(t),a=r*r-2*e/s+2*e/n;if(a<=0)return t;let c=n*Math.sqrt(a)/(s*r);c>1&&(c=1);let l=Math.PI-Math.asin(c),h=_.scale(i,1/s),d=Ks(i);return _.scale(_.add(_.scale(h,Math.cos(l)),_.scale(d,Math.sin(l))),r)}var ns=class{constructor(t){this.game=t,this.mode=null,this.phase="",this.msg="",this.dir=null,this.desiredWarp=1,this.legs=[],this.plan=null}get veh(){return this.game.veh}get t(){return this.game.t}active(){return!!this.mode}stop(t){this.mode=null,this.phase="",this.dir=null,this.desiredWarp=1,this.veh.throttle=0,t&&this.game.notify(t)}startAscent(){let t=this.veh;this.mode="ascent",this.phase="pre",this.targetAlt=Un(t.body),this.after=null}startCirc(){this.mode="circ",this.phase="wait"}startLand(){this.mode="land",this.phase="init"}startTransfer(t,e=!1){let n=this.veh;this.finalTarget=t,this.landHome=e;let s=fo(n.body,t);return s.length?(this.legs=s,this.legIdx=0,this.mode="transfer",this.phase="leg",n.landed&&(this.pendingTransfer=!0,this.mode="ascent",this.phase="pre",this.targetAlt=Un(n.body)),!0):!1}burnTime(t){let e=this.veh,{F:n}=e.thrustInfo(),s=n;if(!s){let h=e.activeStageKey();if(!h)return 1/0;s=e.parts[h].thrust}let r=e.mass(),a=e.activeStageKey(),o=a?e.parts[a].ispVac:300,c=s/(o*Di),l=r/Math.exp(t/(o*Di));return(r-l)/c}ensureEngine(){var r;let t=this.veh,e=t.activeStageKey();if(!e)return!1;let n=t.parts,s=t.unlimitedFuel?!1:e==="core"?n.core.fuel<=0:n[e].fuel<=0;if(n.boosters.attached&&n.boosters.lit&&n.boosters.fuel<=0&&!t.unlimitedFuel&&this.stageTo("boosters"),s)if(e==="core")this.stageTo("core");else if(e==="upper")this.stageTo("upper");else return!1;if(!((r=n[t.activeStageKey()])!=null&&r.lit)){let a=t.activeStageKey();a&&(n[a].lit=!0)}return!0}stageTo(t){this.veh.doAction(t)}update(t){if(!this.mode)return;if(this.veh.crashed){this.stop();return}switch(this.desiredWarp=1,this.mode){case"ascent":this.ascent(t);break;case"circ":this.circ(t);break;case"transfer":this.transfer(t);break;case"land":this.land(t);break}}point(t){this.dir=t}aligned(t=.08){if(!this.dir)return!0;let e=this.veh.forward();return Math.acos(Math.max(-1,Math.min(1,_.dot(e,_.norm(this.dir)))))<t}ascent(t){let e=this.veh,n=e.body,s=e.up(),r=e.altitude(),a=Ks(e.r),o=e.orbit(),c=o.ra-n.R,l=n.atmo&&n.atmo.rho0>=.5,h=l?n.atmo.h*.72:n.atmo?Math.max(9e3,n.atmo.h*.3):Math.max(2500,n.R*.03);if(this.msg="ap_ascent",this.phase==="pre"){if(e.onPad){this.game.startCountdown(),this.phase="countdown";return}e.parts[e.activeStageKey()].lit=!0,e.throttle=1,this.phase="climb"}if(this.phase==="countdown"){this.point(s),(!e.onPad||e.parts.core.lit)&&(this.phase="climb");return}if(this.phase==="climb"){this.ensureEngine();let d=_.len(e.v),f=0,u=l?900:n.atmo?400:120;r>u&&d>(l?60:15)&&(f=Math.PI/2*Math.pow(Math.min(1,(r-u)/(h-u)),l?.5:.45)),n.atmo||(f=Math.max(f,Math.min(1.4,(r-u)/300))),f=Math.min(f,1.48);let g=_.add(_.scale(s,Math.cos(f)),_.scale(a,Math.sin(f))),v=_.dot(e.v,s);r>h&&v<0&&(g=_.add(_.scale(s,.25),a)),this.point(g);let{F:m}=e.thrustInfo(),p=e.mass(),x=(n.atmo&&r<25e3?2.4:3.2)*Di;e.throttle=m>0?Math.max(.3,Math.min(1,x*p/m)):1;let M=n.atmo?n.atmo.h:0;e.parts.les.attached&&!e.parts.core.attached&&r>M*.6&&this.stageTo("les"),e.parts.fairing.attached&&r>M*.8&&!e.parts.core.attached&&this.stageTo("fairing"),c>=this.targetAlt&&r>this.targetAlt*.25&&(e.throttle=0,this.phase="coast");return}if(this.phase==="coast"){this.point(_.norm(e.v)),n.atmo&&r<n.atmo.h&&c<this.targetAlt-300?(this.ensureEngine(),e.throttle=.25):e.throttle=0,e.parts.les.attached&&!e.parts.core.attached&&r>(n.atmo?n.atmo.h*.6:0)&&this.stageTo("les"),e.parts.fairing.attached&&(!n.atmo||r>n.atmo.h*.85)&&(e.parts.core.attached&&this.stageTo("core"),this.stageTo("fairing"));let d=Math.sqrt(n.mu/o.ra)-Math.sqrt(n.mu*(2/o.ra-1/o.a)),f=this.burnTime(Math.max(d,1));l&&r<n.atmo.h?this.desiredWarp=4:this.desiredWarp=Ui(o.tAp-f/2-6),(o.tAp<f/2+2||_.dot(e.v,s)<0)&&(this.phase="circ",this.circState=null);return}if(this.phase==="circ"){this.circBurn(t,"now")&&this.finishAscent();return}}finishAscent(){let t=this.veh;if(t.throttle=0,t.parts.les.attached&&this.stageTo("les"),t.parts.fairing.attached&&this.stageTo("fairing"),this.pendingTransfer){this.pendingTransfer=!1,this.legs=fo(t.body,this.finalTarget),this.legIdx=0,this.mode="transfer",this.phase="leg",this.game.notify("ap_orbit_reached");return}this.stop("ap_orbit_reached")}circBurn(t,e="now"){let n=this.veh,s=n.body,r=_.len(n.r),a=_.scale(Ks(n.r),Math.sqrt(s.mu/r)),o=_.sub(a,n.v),c=_.len(o);if(!this.ensureEngine())return n.throttle=0,!0;this.point(o);let{F:l}=n.thrustInfo(),h=n.mass();if(c<.6)return n.throttle=0,!0;if(!this.aligned(.12))return n.throttle=0,!1;let d=l/h||1;return n.throttle=Math.max(.03,Math.min(1,c/(d*.6))),!1}circ(t){let e=this.veh,n=e.body,s=e.orbit();if(this.msg="ap_circ",this.phase==="wait"){let r=s.e<1&&isFinite(s.ra)&&s.ra<n.soi,a=r?s.tAp:s.tPe,o=r?s.ra:s.rp,c=Math.sqrt(n.mu*(2/o-1/s.a)),l=Math.abs(Math.sqrt(n.mu/o)-c),h=this.burnTime(l),d=gn(e.r,e.v,Math.max(0,a),n.mu);this.point(_.sub(_.scale(Ks(d.r),Math.sqrt(n.mu/_.len(d.r))),d.v)),this.desiredWarp=this.aligned(.2)?Ui(a-h/2-6):1,(a<=h/2+1||s.e<.002)&&(this.phase="burn");return}this.circBurn(t)&&this.stop("ap_done")}transfer(t){let e=this.veh,n=this.legs[this.legIdx];if(!n){this.stop("ap_arrived");return}let s=this.legs[this.legIdx+1],r=this.t;if(this.phase==="leg"){if(e.orbit().e>=1||e.landed){this.stop("ap_need_orbit");return}if(this.legRp=Hx(n.to,s,this.landHome),this.plan=null,n.type==="side"){let o=e.body,c=Vx(o,n.to,r,_.len(e.r),this.legRp,this.landHome&&n.to.id==="earth"&&!s);if(!c){this.stop("ap_fail");return}this.plan=c,this.vinfVec=c.vinfD,this.phase="escape-wait"}else if(n.type==="up"){let o=e.body,c=o.parentBody,l=Mn(o,r),h=Math.sqrt(2*c.mu*this.legRp/(o.a*(o.a+this.legRp)));this.vinfVec=_.scale(_.norm(l),h-_.len(l)),this.plan={td:r+120,dvD:lh(o,_.len(this.vinfVec),_.len(e.r))},this.phase="escape-wait"}else{let o=Gx(e.body,n.to,e.r,e.v,r,this.legRp);if(!o){this.stop("ap_fail");return}this.plan=o,this.phase="down-wait"}this.game.notify("ap_planned",{to:n.to.id,dv:Math.round(this.plan.dvD+(this.plan.dvA||0))});return}if(this.phase==="escape-wait"||this.phase==="escape-burn")return this.escapeLeg(t,n);if(this.phase==="down-wait"||this.phase==="down-burn")return this.downLeg(t,n);if(this.phase==="coast")return this.coastLeg(t,n,s);if(this.phase==="capture-wait"||this.phase==="capture")return this.captureLeg(t,n,s)}onSOI(t){if(globalThis.DEBUG_AP&&console.log("onSOI",t.dir,t.to,this.mode,this.phase),this.mode!=="transfer"||this.phase!=="coast")return;let e=this.veh,n=this.t,s=this.legs[this.legIdx];if(t.dir==="out"){let r=e.body;if(s.type==="up"&&r===s.to){let a=_.len(e.r),o=Math.sqrt(2*r.mu*this.legRp/(a*(a+this.legRp)));e.v=_.scale(Ks(e.r),o),this.arrived=!0}else if(s.type==="side"&&r===s.to.parentBody){let a=s.to,o=(_.len(e.r)+a.a)/2,c=Math.PI*Math.sqrt(o*o*o/r.mu),l=null;for(let h=0;h<=60;h++){let d=c*(.5+h/60),f=Ii(e.r,Be(a,n+d),d,r.mu);if(!f)continue;let u=_.sub(f.v2,Mn(a,n+d)),g=Pd(a,n+d,u,this.legRp),v=Ii(e.r,g,d,r.mu);if(!v)continue;let m=_.len(_.sub(v.v1,e.v))+(this.landHome&&a.id==="earth"?0:uh(a,_.len(u),this.legRp));(!l||m<l.c)&&(l={c:m,v:v.v1})}l&&(e.v=l.v)}}else if(t.dir==="in"&&e.body===s.to){let r=pi(e.r,e.v,e.body.mu);e.v=Wx(e.r,e.v,e.body.mu,this.legRp);let a=pi(e.r,e.v,e.body.mu);globalThis.DEBUG_AP&&console.log("FIX",e.body.id,"rp before",(r.rp/1e3).toFixed(0),"after",(a.rp/1e3).toFixed(0),"e",a.e.toFixed(3),"tPe",a.tPe.toFixed(0),"r",(_.len(e.r)/1e3).toFixed(0),"v",_.len(e.v).toFixed(0)),this.arrived=!0}}escapeLeg(t,e){let n=this.veh,s=n.body,r=this.t,a=n.orbit(),o=_.len(n.r),c=_.len(this.vinfVec),l=1+o*c*c/s.mu,h=Math.acos(-1/l),d=sh(this.vinfVec)-h,f=lh(s,c,o),u=this.burnTime(f),g=2*Math.PI/a.period;if(this.msg="ap_depart",this.phase==="escape-wait"){let I=sh(n.r),T=wd(d-I-u/2*g)/g;r+T<this.plan.td-a.period*.5&&(T+=Math.ceil((this.plan.td-a.period*.5-r-T)/a.period)*a.period),this.point(_.norm(n.v)),this.desiredWarp=Ui(T-6),this.eta=T,(T<1||T>a.period-1&&r>this.plan.td-a.period)&&(this.phase="escape-burn");return}if(!this.ensureEngine()){n.throttle=0,this.stop("ap_no_fuel");return}this.point(_.norm(n.v));let v=_.len(n.v),m=v*v-2*s.mu/_.len(n.r),p=m>0?Math.sqrt(m):-Math.sqrt(-m);if(p>=c){n.throttle=0,this.phase="coast",this.arrived=!1;return}if(!this.aligned(.1)){n.throttle=0;return}let{F:x}=n.thrustInfo(),M=x/n.mass()||1,y=(c-p)*c/Math.max(v,1);n.throttle=Math.max(.05,Math.min(1,y/(M*.8)))}downLeg(t,e){let n=this.veh,s=n.body,r=this.t,a=this.plan;this.msg="ap_depart";let o=a.dvD,c=this.burnTime(o);if(this.phase==="down-wait"){let v=a.td-c/2-r,m=gn(n.r,n.v,Math.max(0,a.td-r),s.mu),p=Ii(m.r,Be(e.to,a.tArr),a.tArr-a.td,s.mu);if(p&&this.point(_.sub(p.v1,m.v)),this.desiredWarp=this.aligned(.2)?Ui(v-6):1,this.eta=v,v<=.5){this.phase="down-burn";let x=Ii(m.r,Be(e.to,a.tArr),a.tArr-a.td,s.mu);this.aim=x?Pd(e.to,a.tArr,_.sub(x.v2,Mn(e.to,a.tArr)),this.legRp):Be(e.to,a.tArr)}return}if(!this.ensureEngine()){n.throttle=0,this.stop("ap_no_fuel");return}let l=a.tArr-r,h=l>10?Ii(n.r,this.aim,l,s.mu):null;if(!h){n.throttle=0,this.phase="coast",this.arrived=!1;return}let d=_.sub(h.v1,n.v),f=_.len(d);if(this.point(d),f<.5){n.throttle=0,this.phase="coast",this.arrived=!1;return}if(!this.aligned(.12)){n.throttle=0;return}let{F:u}=n.thrustInfo(),g=u/n.mass()||1;n.throttle=Math.max(.03,Math.min(1,f/(g*.6)))}coastLeg(t,e,n){let s=this.veh,r=s.body;if(s.throttle=0,this.msg="ap_cruise",this.point(_.norm(s.v)),r===e.to&&this.arrived){this.phase="capture-wait";return}let a=1e12,o=this.t;(!this.evCache||this.evCache.body!==r||this.evCache.legIdx!==this.legIdx||Cd()-this.evCache.at>250)&&(this.evCache={body:r,legIdx:this.legIdx,at:Cd(),tAbs:o+hh(s.r,s.v,r,o)}),a=this.evCache.tAbs-o,this.eta=a,this.desiredWarp=Math.max(Ui(a,1.2),10),e.type==="up"&&this.arrived&&(this.phase="capture-wait")}captureLeg(t,e,n){let s=this.veh,r=s.body,a=s.orbit();if(this.msg="ap_capture",this.landHome&&!n&&r.id==="earth"){this.mode="land",this.phase="reentry-prep";return}if(this.phase==="capture-wait"){let o=a.rp,c=Math.sqrt(r.mu*(2/o-1/a.a)),l=Math.abs(c-Math.sqrt(r.mu/o)),h=this.burnTime(l),d=gn(s.r,s.v,Math.max(0,a.tPe),r.mu);this.point(_.sub(_.scale(Ks(d.r),Math.sqrt(r.mu/_.len(d.r))),d.v)),this.desiredWarp=this.aligned(.25)?Ui(a.tPe-h/2-6):1,this.eta=a.tPe,a.tPe<=h/2+1&&(this.phase="capture");return}this.circBurn(t)&&(this.game.visit(r.id,"orbit"),this.legIdx++,this.legIdx>=this.legs.length?this.stop("ap_arrived"):this.phase="leg")}land(t){let e=this.veh,n=e.body,s=e.up(),r=_.len(e.r),a=_.dot(e.v,s),o=_.sub(e.v,_.scale(s,a)),c=_.len(o),l=n.mu/(r*r),h=e.terrainAlt(),d=e.parts;if(e.landed){e.throttle=0,this.stop("ap_landed");return}if(n.type!=="rocky"){this.stop("ap_cant_land");return}let f=n.id==="earth",u=n.atmo&&n.atmo.rho0>2;if(this.msg="ap_land",this.phase==="init"){if(e.orbit().e>=1){this.stop("ap_need_orbit");return}!f&&d.upper.attached&&d.lander.attached&&this.stageTo("upper"),this.phase="deorbit"}if(this.phase==="deorbit"||this.phase==="reentry-prep"){let g=e.orbit(),v=n.atmo&&n.atmo.rho0>=.5;(this.targetPe===void 0||this.phase==="reentry-prep")&&(this.targetPe=v?f?32e3:n.atmo.h*.45:this.safeAlt());let m=this.targetPe;if(this.phase==="reentry-prep"||g.rp-n.R<=m+500){e.throttle=0,this.phase=v?"entry":"descent",this.targetPe=void 0;return}if(this.point(_.scale(e.v,-1)),!this.ensureEngine()){this.stop("ap_no_fuel");return}if(!this.aligned(.1)){e.throttle=0;return}let{F:p}=e.thrustInfo(),x=p/e.mass(),M=Math.max(1,(g.rp-n.R-m)*.0015);e.throttle=Math.max(.05,Math.min(1,M/x));return}if(this.phase==="entry"){this.point(_.scale(e.v,-1)),e.throttle=0;let g=e.altitude();f&&d.lander.attached&&g<n.atmo.h*1.5&&(d.upper.attached&&this.stageTo("upper"),this.stageTo("lander")),g>n.atmo.h?this.desiredWarp=Ui(e.orbit().tPe*.6,3):e.chutesOn()?this.desiredWarp=h>400?100:4:this.desiredWarp=g>3e4?4:2;let v=_.len(e.v);if(e.chutesAvailable()&&v<(u?450:f?300:380)&&g<n.atmo.h*(u?.6:f?.13:.3)&&this.stageTo("chutes"),f){e.chutesOn()&&h<3e3&&this.point(s);return}let p=(e.thrustInfoMax,0||this.maxAccel()),x=a*a/(2*Math.max(p-l,.3))+200;h<x*1.25+300&&a<-2?this.phase="final":u&&e.chutesOn()&&h<120&&(this.phase="final");return}if(this.phase==="descent"){this.point(_.scale(e.v,-1)),e.throttle=0;let g=this.maxAccel(),v=c/Math.max(g,.1),m=e.orbit(),p=m.tPe<m.period/2?m.tPe:-1;this.desiredWarp=this.aligned(.2)?Ui(Math.min(p>0?p-v*.6:1e9,1e9),3):1;let x=a*a/(2*Math.max(g-l,.2));(p>=0&&p<=v*.55||h<x*1.2+400||a<-5&&h<this.safeAlt()*.6)&&(this.phase="brake");return}if(n.atmo&&e.chutesAvailable()&&_.len(e.v)<380&&e.altitude()<n.atmo.h*.3&&this.phase!=="deorbit"&&this.stageTo("chutes"),this.phase==="brake"){if(!this.ensureEngine()){this.stop("ap_no_fuel");return}let g=this.maxAccel(),v=this.brakeHold,m=Math.max(-40,Math.min(15,(Math.min(h,5e3)-1200)*-0)-Math.min(h*.012,40)),p=l-c*c/r+.6*(m-a);p=Math.max(0,Math.min(g*.97,p));let x=Math.sqrt(Math.max(g*g-p*p,0)),M=c>.1?_.scale(o,-1/c):_.v(),y=_.add(_.scale(s,p),_.scale(M,x));this.point(y),e.throttle=this.aligned(.35)?1:0;let I=a*a/(2*Math.max(g-l,.2));(c<35||h<I*1.1+150)&&(this.phase="final");return}if(this.phase==="final"){if(u&&e.chutesOn()&&h>150){e.throttle=0,this.point(s),this.desiredWarp=h>400?100:10,d.lander.attached&&h<3e3&&(d.lander.legs=!0);return}if(!this.ensureEngine()){e.chutesOn()||this.stop("ap_no_fuel");return}d.lander.attached&&h<3e3&&(d.lander.legs=!0),e.chutesOn()&&e.chuteOpen>=1&&a>-12&&h>400&&(this.desiredWarp=100);let g=this.maxAccel(),v=Math.max(g-l,.2),m=-Math.sqrt(2*.55*v*Math.max(h-12,0));m=Math.max(m,-250),h<40&&(m=-Math.max(1.2,h*.08)),m>-1.2&&(m=-1.2);let p=l+1.8*(m-a),x=_.scale(o,-.9),M=_.len(x),y=Math.max(p,l)*.6,I=M>y?_.scale(x,y/M):x,E=_.add(_.scale(s,Math.max(p,.05)),I);this.point(h<8?_.add(s,_.scale(I,.05)):E);let T=_.len(E);e.throttle=p<=0?0:Math.max(0,Math.min(1,T/g)),this.aligned(.5)||(e.throttle*=.3);return}}maxAccel(){let t=this.veh,e=t.activeStageKey();if(!e)return 0;let n=t.parts[e].lit;t.parts[e].lit=!0;let{F:s}=t.thrustInfo();return t.parts[e].lit=n,s/t.mass()}safeAlt(){let t=this.veh,e=t.body,n=0,s=t.r,r=t.v;for(let a=0;a<40;a++){let o=gn(s,r,a*30,e.mu);n=Math.max(n,en(e,_.norm(o.r),500))}return this.brakeHold=n+1500,n+2500}};var qx=1/50;function Xx(i){if(i.crashed)return 1;if(i.landed)return i.onPad?1:1e3;if(i.canRails())return qn[qn.length-1];let t=i.body;return i.throttle>0&&i.engineLit()?4:i.chutesOn()&&i.chuteOpen>=1?i.terrainAlt()>400?100:10:t.atmo&&t.atmo.rho0>=.5&&i.altitude()<t.atmo.h?4:10}function dh(i,t){let e=i.veh,n=i.ap;t=Math.min(t,.1);let s=i.warp;if(n.active()&&(s=n.desiredWarp,s===1&&e.throttle>0&&e.engineLit())){let c=e.body,l=e.altitude(),h=!c.atmo||c.atmo.rho0<.5||l>c.atmo.h*.25?2:1;s=Math.min(4,Math.max(h,i.warp))}s=Math.min(s,Xx(e)),i.warpEff=s;let r=t*s;if(e.landed&&!e.onPad&&s>4){i.t+=r;return}if(s>4&&e.canRails()){n.dir&&e.rotateToward(n.dir,1,10),n.update(r);let c=e.railsAdvance(i.t,r);i.t+=c,i.afterStep();return}let a=Math.max(1,Math.ceil(r/qx));a>40&&(a=40);let o=r/a;for(let c=0;c<a&&(n.update(o),n.active()&&n.dir?e.rotateToward(n.dir,o,.9):i.manualControl(o),e.canRails()&&!(e.throttle>0)?i.t+=e.railsAdvance(i.t,o):(e.physStep(o),i.t+=o,e.checkSOI(i.t)),i.afterStep(),!e.crashed);c++);}var _e=32,Yx=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];function fh(i,t,e,n){let s=Yx[i],r=s[0][0]+s[1][0]*t+s[2][0]*e,a=s[0][1]+s[1][1]*t+s[2][1]*e,o=s[0][2]+s[1][2]*t+s[2][2]*e,c=r*r,l=a*a,h=o*o;return n.x=r*Math.sqrt(1-l/2-h/2+l*h/3),n.y=a*Math.sqrt(1-h/2-c/2+h*c/3),n.z=o*Math.sqrt(1-c/2-l/2+c*l/3),n}function Ld(i,t,e,n,s){let r=tn[i],a=r.R,o=_e+1,c=_e+3,l=a*Math.PI/2*(s/2),h=new Float64Array(c*c*3),d=new Float32Array(o*o*3),f=new Float32Array(o*o*2),u={h:0,r:0,g:0,b:0,water:0},g={x:0,y:0,z:0},v=l/_e*1.2,m=i==="earth";for(let k=-1;k<=_e+1;k++)for(let K=-1;K<=_e+1;K++){let J=e+s*K/_e,lt=n+s*k/_e;fh(t,J,lt,g);let Ut=K<0||k<0||K>_e||k>_e;gi(r,g,v,u);let Yt=u.water?Math.max(u.h,0):u.h,$=((k+1)*c+(K+1))*3;if(h[$]=g.x*(a+Yt),h[$+1]=g.y*(a+Yt),h[$+2]=g.z*(a+Yt),!Ut){let H=k*o+K;if(d[H*3]=u.r,d[H*3+1]=u.g,d[H*3+2]=u.b,f[H*2]=u.water,m&&!u.water){let j=Math.sin(g.x*410)*Math.sin(g.y*380+1.3)*Math.sin(g.z*450+2.1),nt=u.g>.05&&u.g<.32&&u.h<1500?Math.max(0,j-.55)*4:0;f[H*2+1]=Math.min(1,nt)}}}let p=((_e/2+1)*c+(_e/2+1))*3,x=h[p],M=h[p+1],y=h[p+2],I=o*o+4*o,E=new Float32Array(I*3),T=new Float32Array(I*3),C=new Float32Array(I*3),S=new Float32Array(I*2),b=new Float32Array(I*2),R=a*Math.PI/2,D=512,F=Math.floor((e+1)/2*R/D)*D,G=Math.floor((n+1)/2*R/D)*D,Z=0;for(let k=0;k<=_e;k++)for(let K=0;K<=_e;K++){let J=k*o+K,lt=((k+1)*c+(K+1))*3,Ut=h[lt]-x,Yt=h[lt+1]-M,$=h[lt+2]-y;E[J*3]=Ut,E[J*3+1]=Yt,E[J*3+2]=$,Z=Math.max(Z,Ut*Ut+Yt*Yt+$*$);let H=lt-3,j=lt+3,nt=lt-c*3,Mt=lt+c*3,St=h[j]-h[H],Lt=h[j+1]-h[H+1],jt=h[j+2]-h[H+2],zt=h[Mt]-h[nt],oe=h[Mt+1]-h[nt+1],N=h[Mt+2]-h[nt+2],fe=Lt*N-jt*oe,Ft=jt*zt-St*N,Ot=St*oe-Lt*zt;fe*h[lt]+Ft*h[lt+1]+Ot*h[lt+2]<0&&(fe=-fe,Ft=-Ft,Ot=-Ot);let At=Math.hypot(fe,Ft,Ot)||1;T[J*3]=fe/At,T[J*3+1]=Ft/At,T[J*3+2]=Ot/At,C[J*3]=d[J*3],C[J*3+1]=d[J*3+1],C[J*3+2]=d[J*3+2],S[J*2]=f[J*2],S[J*2+1]=f[J*2+1];let ge=e+s*K/_e,Pt=n+s*k/_e;b[J*2]=(ge+1)/2*R-F,b[J*2+1]=(Pt+1)/2*R-G}let X=Math.min(l*.012+4,1500),st=[k=>k,k=>_e*o+k,k=>k*o,k=>k*o+_e];for(let k=0;k<4;k++)for(let K=0;K<=_e;K++){let J=st[k](K),lt=o*o+k*o+K,Ut=E[J*3]+x,Yt=E[J*3+1]+M,$=E[J*3+2]+y,H=Math.hypot(Ut,Yt,$),j=(H-X)/H;E[lt*3]=Ut*j-x,E[lt*3+1]=Yt*j-M,E[lt*3+2]=$*j-y,T[lt*3]=T[J*3],T[lt*3+1]=T[J*3+1],T[lt*3+2]=T[J*3+2],C[lt*3]=C[J*3],C[lt*3+1]=C[J*3+1],C[lt*3+2]=C[J*3+2],S[lt*2]=S[J*2],S[lt*2+1]=S[J*2+1],b[lt*2]=b[J*2],b[lt*2+1]=b[J*2+1]}return{pos:E,nor:T,col:C,ext:S,duv:b,center:[x,M,y],radius:Math.sqrt(Z)}}var Ni=`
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
`,ph=`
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
`;function Dd(){return{uAPlanet:{value:null},uAR:{value:1},uARA:{value:1},uABetaR:{value:null},uABetaM:{value:null},uAHR:{value:1},uAHM:{value:1},uASun:{value:null},uASunI:{value:20},uAMieG:{value:.76},uAOn:{value:0}}}var $x={earth:{tauR:[.05,.115,.26],tauM:[.035,.035,.035],hm:.2,g:.76},mars:{tauR:[.006,.008,.012],tauM:[.32,.2,.12],hm:.7,g:.65},venus:{tauR:[1.4,1.1,.55],tauM:[2.4,1.9,1.1],hm:.9,g:.7},titan:{tauR:[.9,.55,.2],tauM:[1.6,1,.45],hm:.9,g:.7},jupiter:{tauR:[.25,.22,.18],tauM:[.1,.09,.07],hm:.5,g:.7},saturn:{tauR:[.25,.23,.17],tauM:[.1,.09,.07],hm:.5,g:.7},uranus:{tauR:[.12,.25,.3],tauM:[.05,.06,.07],hm:.5,g:.7},neptune:{tauR:[.08,.15,.35],tauM:[.05,.06,.08],hm:.5,g:.7}},po=null;function Zx(){if(po)return po;let i=[],t=_e+1;for(let s=0;s<_e;s++)for(let r=0;r<_e;r++){let a=s*t+r,o=a+1,c=a+t,l=c+1;i.push(a,o,c,o,l,c)}let e=t*t,n=(s,r)=>{for(let a=0;a<_e;a++){let o=s(a),c=s(a+1),l=r+a,h=r+a+1;i.push(o,c,l,c,h,l),i.push(o,l,c,c,l,h)}};return n(s=>s,e),n(s=>_e*t+s,e+t),n(s=>s*t,e+2*t),n(s=>s*t+_e,e+3*t),po=new re(new Uint32Array(i),1),po}var Xn=null;function Jx(){if(Xn)return Xn;let i=256,t=new Float32Array(i*i),e=7,n=()=>(e=e*16807%2147483647,e/2147483647);for(let o=2;o<=7;o++){let c=1<<o,l=1/Math.pow(1.7,o-2),h=new Float32Array(c*c).map(()=>n());for(let d=0;d<i;d++)for(let f=0;f<i;f++){let u=f/i*c,g=d/i*c,v=Math.floor(u),m=Math.floor(g),p=u-v,x=g-m,M=p*p*(3-2*p),y=x*x*(3-2*x),I=(T,C)=>h[C%c*c+T%c],E=I(v,m)*(1-M)*(1-y)+I(v+1,m)*M*(1-y)+I(v,m+1)*(1-M)*y+I(v+1,m+1)*M*y;t[d*i+f]+=E*l}}let s=1e9,r=-1e9;for(let o of t)s=Math.min(s,o),r=Math.max(r,o);let a=new Uint8Array(i*i*4);for(let o=0;o<i*i;o++){let c=Math.round((t[o]-s)/(r-s)*255);a[o*4]=a[o*4+1]=a[o*4+2]=c,a[o*4+3]=255}return Xn=new Ir(a,i,i,fn),Xn.wrapS=Xn.wrapT=ci,Xn.magFilter=_n,Xn.minFilter=ii,Xn.generateMipmaps=!0,Xn.needsUpdate=!0,Xn}function Kx(i,t){Object.assign(i,t)}function Qx(i){let t=new Xt({vertexColors:!0,roughness:.93,metalness:0});return t.onBeforeCompile=e=>{Kx(e.uniforms,i.atmoU),e.uniforms.uDetail={value:Jx()},e.uniforms.uSunTCam=i.sunTCamU,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 extra;
attribute vec2 duv;
varying vec2 vExtra;
varying vec2 vDuv;
varying vec3 vInsc;
varying vec3 vExt;
varying vec3 vSunT;
varying vec3 vWN;
varying float vDist;
`+ph).replace("#include <fog_vertex>",`#include <fog_vertex>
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
        gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(1.0), ratioA, 0.9) * vExt + vInsc;`)},t.customProgramCacheKey=()=>"terrainA",t}var nn={workers:[],busy:0,cb:new Map,nextId:1,ok:!1};(function(){try{if(typeof Worker>"u")return;let t=URL.createObjectURL(new Blob([`(()=>{var _=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),D=class{constructor(t=1){let s=new Uint8Array(256);for(let r=0;r<256;r++)s[r]=r;let o=t*2654435761>>>0,e=()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296);for(let r=255;r>0;r--){let c=Math.floor(e()*(r+1)),a=s[r];s[r]=s[c],s[c]=a}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let r=0;r<512;r++)this.perm[r]=s[r&255],this.permMod12[r]=this.perm[r]%12;this.seed=t}n3(t,s,o){let e=this.perm,r=this.permMod12,c=1/3,a=1/6,i=(t+s+o)*c,M=Math.floor(t+i),h=Math.floor(s+i),f=Math.floor(o+i),d=(M+h+f)*a,u=t-(M-d),z=s-(h-d),q=o-(f-d),R,g,v,b,F,m;u>=z?z>=q?(R=1,g=0,v=0,b=1,F=1,m=0):u>=q?(R=1,g=0,v=0,b=1,F=0,m=1):(R=0,g=0,v=1,b=1,F=0,m=1):z<q?(R=0,g=0,v=1,b=0,F=1,m=1):u<q?(R=0,g=1,v=0,b=0,F=1,m=1):(R=0,g=1,v=0,b=1,F=1,m=0);let A=u-R+a,I=z-g+a,j=q-v+a,H=u-b+2*a,S=z-F+2*a,C=q-m+2*a,N=u-1+.5,tt=z-1+.5,nt=q-1+.5,Z=M&255,W=h&255,X=f&255,p=0,y,l;return y=.6-u*u-z*z-q*q,y>0&&(l=r[Z+e[W+e[X]]]*3,y*=y,p+=y*y*(_[l]*u+_[l+1]*z+_[l+2]*q)),y=.6-A*A-I*I-j*j,y>0&&(l=r[Z+R+e[W+g+e[X+v]]]*3,y*=y,p+=y*y*(_[l]*A+_[l+1]*I+_[l+2]*j)),y=.6-H*H-S*S-C*C,y>0&&(l=r[Z+b+e[W+F+e[X+m]]]*3,y*=y,p+=y*y*(_[l]*H+_[l+1]*S+_[l+2]*C)),y=.6-N*N-tt*tt-nt*nt,y>0&&(l=r[Z+1+e[W+1+e[X+1]]]*3,y*=y,p+=y*y*(_[l]*N+_[l+1]*tt+_[l+2]*nt)),32*p}fbm(t,s,o,e,r=2,c=.5){let a=0,i=1,M=1,h=0;for(let f=0;f<e;f++)a+=i*this.n3(t*M+f*17.1,s*M-f*9.3,o*M+f*3.7),h+=i,i*=c,M*=r;return a/h}fbmF(t,s,o,e,r=.5){let c=Math.ceil(e),a=0,i=1,M=1,h=0;for(let f=0;f<c;f++){let d=f===c-1?e-f:1;if(d<=0)break;a+=i*d*this.n3(t*M+f*17.1,s*M-f*9.3,o*M+f*3.7),h+=i,i*=r,M*=2}return h?a/h:0}ridged(t,s,o,e,r=.5){let c=0,a=1,i=1,M=0,h=1;for(let f=0;f<e;f++){let d=1-Math.abs(this.n3(t*i+f*5.3,s*i+f*1.9,o*i-f*7.7));d*=d,c+=d*a*h,h=d,M+=a,a*=r,i*=2}return c/M}};function J(n,t,s,o){let e=n*374761393+t*668265263+s*2147483647+o*1274126177|0;return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296}var E=(n,t,s)=>{let o=Math.max(0,Math.min(1,(s-n)/(t-n)));return o*o*(3-2*o)},P=(n,t,s)=>n<t?t:n>s?s:n,x=(n,t,s)=>n+(t-n)*s;var dt={v:(n=0,t=0,s=0)=>({x:n,y:t,z:s}),copy:n=>({x:n.x,y:n.y,z:n.z}),set:(n,t)=>(n.x=t.x,n.y=t.y,n.z=t.z,n),add:(n,t)=>({x:n.x+t.x,y:n.y+t.y,z:n.z+t.z}),sub:(n,t)=>({x:n.x-t.x,y:n.y-t.y,z:n.z-t.z}),scale:(n,t)=>({x:n.x*t,y:n.y*t,z:n.z*t}),addScaled:(n,t,s)=>({x:n.x+t.x*s,y:n.y+t.y*s,z:n.z+t.z*s}),dot:(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,cross:(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x}),len:n=>Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z),len2:n=>n.x*n.x+n.y*n.y+n.z*n.z,norm:n=>{let t=Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z)||1;return{x:n.x/t,y:n.y/t,z:n.z/t}},dist:(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),lerp:(n,t,s)=>({x:n.x+(t.x-n.x)*s,y:n.y+(t.y-n.y)*s,z:n.z+(t.z-n.z)*s}),rotY:(n,t)=>{let s=Math.cos(t),o=Math.sin(t);return{x:n.x*s+n.z*o,y:n.y,z:-n.x*o+n.z*s}}};var K=136e8,k=1e3,It=[{id:"sun",type:"star",R:65600*k,g:274,parent:null,color:16773576},{id:"mercury",type:"rocky",R:230*k,g:3.7,parent:"sun",a:.387*K,phase:2.1,landable:!0},{id:"venus",type:"rocky",R:571*k,g:8.87,parent:"sun",a:.723*K,phase:4.4,landable:!0,atmo:{h:110*k,rho0:30,H:9*k,color:[1,.82,.45],density:1.6,opaqueClouds:!0}},{id:"earth",type:"rocky",R:600*k,g:9.81,parent:"sun",a:1*K,phase:0,landable:!0,atmo:{h:70*k,rho0:1.225,H:5.6*k,color:[.3,.55,1],density:1}},{id:"moon",type:"rocky",R:164*k,g:1.62,parent:"earth",a:36e3*k,phase:1.3,landable:!0},{id:"mars",type:"rocky",R:320*k,g:3.72,parent:"sun",a:1.524*K,phase:.9,landable:!0,atmo:{h:45*k,rho0:.03,H:6*k,color:[.95,.62,.4],density:.35}},{id:"jupiter",type:"gas",R:6590*k,g:24.8,parent:"sun",a:5.203*K,phase:3.3,atmo:{h:250*k,rho0:.2,H:25*k,color:[.85,.75,.6],density:.6}},{id:"europa",type:"rocky",R:147*k,g:1.31,parent:"jupiter",a:63300*k,phase:.4,landable:!0},{id:"saturn",type:"gas",R:5490*k,g:10.4,parent:"sun",a:9.537*K,phase:5.2,rings:!0,atmo:{h:250*k,rho0:.2,H:25*k,color:[.9,.82,.62],density:.6}},{id:"titan",type:"rocky",R:243*k,g:1.35,parent:"saturn",a:111400*k,phase:2.6,landable:!0,atmo:{h:120*k,rho0:5.3,H:14*k,color:[1,.65,.25],density:2.2,opaqueClouds:!0}},{id:"uranus",type:"gas",R:2390*k,g:8.87,parent:"sun",a:19.19*K,phase:1.7,atmo:{h:150*k,rho0:.2,H:20*k,color:[.55,.85,.9],density:.6}},{id:"neptune",type:"gas",R:2320*k,g:11.15,parent:"sun",a:30.07*K,phase:4,atmo:{h:150*k,rho0:.2,H:20*k,color:[.35,.5,1],density:.6}}],rt={},pt=[];for(let n of It){let t={...n,children:[]};t.mu=t.g*t.R*t.R,rt[t.id]=t,pt.push(t)}for(let n of pt)n.parent?(n.parentBody=rt[n.parent],n.parentBody.children.push(n),n.n=Math.sqrt(n.parentBody.mu/(n.a*n.a*n.a)),n.period=2*Math.PI/n.n,n.soi=n.a*Math.pow(n.mu/n.parentBody.mu,.4),n.vOrb=Math.sqrt(n.parentBody.mu/n.a)):n.soi=1e14;var ct=dt.norm({x:-.8,y:0,z:.6});var Q={earth:new D(11),moon:new D(23),mars:new D(37),mercury:new D(41),venus:new D(53),europa:new D(67),titan:new D(79)},Mt=n=>Math.pow(n,2.2);function L(n,t,s,o){n.r=Mt(t),n.g=Mt(s),n.b=Mt(o)}function V(n,t,s,o=14){let e=n/t;return P(Math.log2(e/Math.max(s,.5)),1,o)}function lt(n,t,s,o,e){let r=0;for(let c=0;c<e.length;c++){let a=e[c],i=t/a.f;if(i*.35<s*2)break;let M=n.x*a.f,h=n.y*a.f,f=n.z*a.f,d=Math.floor(M),u=Math.floor(h),z=Math.floor(f);if(J(d,u,z,o+c*7)>a.p)continue;let R=d+.3+.4*J(d,u,z,o+101+c),g=u+.3+.4*J(d,u,z,o+211+c),v=z+.3+.4*J(d,u,z,o+307+c),b=.07+.2*J(d,u,z,o+401+c),F=M-R,m=h-g,A=f-v,I=Math.sqrt(F*F+m*m+A*A)/b;if(I>=1.7)continue;let H=2*b*i*a.k,S=H*.28,C;if(I<1)C=Math.max(H*(I*I-1),-H*.82)+S*Math.pow(I,6);else{let N=1-(I-1)/.7;C=S*N*N}r+=C}return r}var kt=[{f:3,p:.45,k:.06},{f:8,p:.5,k:.08},{f:21,p:.5,k:.1},{f:55,p:.55,k:.13},{f:144,p:.55,k:.16},{f:377,p:.6,k:.18},{f:987,p:.6,k:.19},{f:2584,p:.6,k:.2},{f:6765,p:.6,k:.2},{f:17711,p:.55,k:.2},{f:46368,p:.5,k:.2}],bt=[{f:4,p:.3,k:.05},{f:11,p:.35,k:.07},{f:29,p:.4,k:.09},{f:76,p:.4,k:.11},{f:199,p:.4,k:.13},{f:521,p:.35,k:.14},{f:1364,p:.3,k:.15},{f:3571,p:.3,k:.15},{f:9349,p:.25,k:.15}],Ft=[{f:30,p:.12,k:.05},{f:120,p:.15,k:.08},{f:480,p:.15,k:.1},{f:1920,p:.12,k:.1}];function $(n,t,s,o,e,r){let c=V(s,r,o,6);return c<=1.01?0:n.fbmF(t.x*r,t.y*r,t.z*r,c)*e}function qt(n,t,s,o){let e=n.R;switch(o.water=0,n.id){case"earth":return At(n,t,s,o);case"moon":return gt(n,t,s,o,Q.moon,kt,1);case"mercury":return gt(n,t,s,o,Q.mercury,kt,2);case"mars":return vt(n,t,s,o);case"venus":return Bt(n,t,s,o);case"europa":return Et(n,t,s,o);case"titan":return jt(n,t,s,o);default:return o.h=0,L(o,.5,.5,.5),o}}function At(n,t,s,o){let e=Q.earth,r=n.R,c=t.x*ct.x+t.y*ct.y+t.z*ct.z,a=Math.acos(P(c,-1,1)),i=e.fbmF(t.x*1.4,t.y*1.4,t.z*1.4,Math.min(7,V(r,1.4,s,7)))+.06;i+=.55*Math.exp(-(a*a)/.03);let M,h=E(0,.25,i);if(i>0){let m=e.ridged(t.x*5+3,t.y*5,t.z*5,Math.min(8,V(r,5,s,8))),A=E(.02,.09,a);M=i*1800*(.25+.75*A)+m*m*4200*h*A+60}else M=i*5e3-30;M+=$(e,t,r,s,160,220);let f=1-E(.0035,.009,a);f>0&&(M=x(M,18,f)),o.h=M;let d=Math.abs(t.y);if(M<=0){o.water=1;let m=P(-M/2500,0,1);return L(o,x(.09,.02,m),x(.33,.07,m),x(.42,.2,m)),o}let u=e.fbm(t.x*2.6+9,t.y*2.6,t.z*2.6,4)+(.5-Math.abs(d-0))*.35-(d>.15&&d<.45?.25:0),z=e.n3(t.x*900,t.y*900,t.z*900)*.04+e.n3(t.x*9e3,t.y*9e3,t.z*9e3)*.03,q,R,g;if(u<-.12)q=.76,R=.64,g=.44;else if(u<.05){let m=E(-.12,.05,u);q=x(.6,.33,m),R=x(.58,.47,m),g=x(.35,.2,m)}else{let m=E(.05,.4,u);q=x(.26,.11,m),R=x(.42,.27,m),g=x(.17,.1,m)}let v=1-E(4,14,M);q=x(q,.78,v*.7),R=x(R,.72,v*.7),g=x(g,.55,v*.7);let b=E(1800,3e3,M);q=x(q,.42,b),R=x(R,.39,b),g=x(g,.36,b);let F=Math.max(E(3300,4200,M+e.n3(t.x*80,t.y*80,t.z*80)*400),E(.82,.9,d));if(q=x(q,.93,F),R=x(R,.95,F),g=x(g,.98,F),f>.2){let m=(f-.2)/.8;q=x(q,.3,m),R=x(R,.42,m),g=x(g,.2,m)}return L(o,P(q+z,0,1),P(R+z,0,1),P(g+z,0,1)),o}function gt(n,t,s,o,e,r,c){let a=n.R,i=E(-.05,-.25,e.fbm(t.x*1.3,t.y*1.3,t.z*1.3,4)),M=e.fbmF(t.x*2,t.y*2,t.z*2,Math.min(8,V(a,2,s,8)))*2200*(1-i*.7)-i*900;M+=lt(t,a,s,c*1e3,r)*(1-i*.5),M+=$(e,t,a,s,25,1500),o.h=M;let h=e.n3(t.x*400,t.y*400,t.z*400)*.05+e.n3(t.x*5e3,t.y*5e3,t.z*5e3)*.04,f=x(.6,.33,i)+h;return c===1?L(o,P(f,0,1),P(f*.99,0,1),P(f*.97,0,1)):L(o,P(f*.92+.02,0,1),P(f*.85,0,1),P(f*.78,0,1)),o}function vt(n,t,s,o){let e=Q.mars,r=n.R,c=e.fbmF(t.x*1.6,t.y*1.6,t.z*1.6,Math.min(9,V(r,1.6,s,9)))*3500,a=e.ridged(t.x*2.2+4,t.y*2.2,t.z*2.2,4);c-=Math.pow(a,6)*4500*E(.4,0,Math.abs(t.y));let i=Math.max(0,1-Math.hypot(t.x-.7,t.y-.3,t.z+.64)/.25);c+=i*i*9e3,c+=lt(t,r,s,3e3,bt),c+=$(e,t,r,s,30,1200),o.h=c;let M=E(0,.3,e.fbm(t.x*2.4+7,t.y*2.4,t.z*2.4,4)),h=e.n3(t.x*600,t.y*600,t.z*600)*.05+e.n3(t.x*7e3,t.y*7e3,t.z*7e3)*.04,f=x(.74,.45,M)+h,d=x(.42,.27,M)+h*.7,u=x(.24,.17,M)+h*.5,z=E(.86,.92,Math.abs(t.y)+e.n3(t.x*20,t.y*20,t.z*20)*.03);return f=x(f,.92,z),d=x(d,.9,z),u=x(u,.88,z),L(o,P(f,0,1),P(d,0,1),P(u,0,1)),o}function Bt(n,t,s,o){let e=Q.venus,r=n.R,c=e.fbmF(t.x*1.8,t.y*1.8,t.z*1.8,Math.min(9,V(r,1.8,s,9)))*2500;c+=e.ridged(t.x*6,t.y*6,t.z*6,Math.min(6,V(r,6,s,6)))*1500,c+=$(e,t,r,s,25,1500),o.h=c;let a=e.n3(t.x*500,t.y*500,t.z*500)*.06,i=E(-1500,2500,c);return L(o,P(x(.45,.62,i)+a,0,1),P(x(.34,.46,i)+a,0,1),P(x(.2,.26,i)+a,0,1)),o}function Et(n,t,s,o){let e=Q.europa,r=n.R,c=e.ridged(t.x*4,t.y*4,t.z*4,Math.min(7,V(r,4,s,7))),a=e.fbmF(t.x*3,t.y*3,t.z*3,Math.min(6,V(r,3,s,6)))*250+Math.pow(c,8)*220;a+=lt(t,r,s,5e3,Ft),a+=$(e,t,r,s,6,2500),o.h=a;let i=Math.pow(c,5),M=e.n3(t.x*800,t.y*800,t.z*800)*.04;return L(o,P(x(.86,.6,i)+M,0,1),P(x(.84,.42,i)+M,0,1),P(x(.8,.3,i)+M,0,1)),o}function jt(n,t,s,o){let e=Q.titan,r=n.R,c=e.fbmF(t.x*1.7,t.y*1.7,t.z*1.7,Math.min(8,V(r,1.7,s,8)))*1600+150,a=E(.35,.1,Math.abs(t.y)),i=e.n3(t.x*30,t.y*30,t.z*30)*.5;if(c+=a*(Math.sin((t.x*.8+t.z*.6)*r/900+i*6)*.5+.5)*70,c+=$(e,t,r,s,12,1500),o.h=c,c<0)return o.water=1,L(o,.08,.06,.05),o;let M=e.n3(t.x*500,t.y*500,t.z*500)*.04,h=a;return L(o,P(x(.42,.36,h)+M,0,1),P(x(.3,.24,h)+M,0,1),P(x(.18,.14,h)+M,0,1)),o}var B=32,Ht=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];function St(n,t,s,o){let e=Ht[n],r=e[0][0]+e[1][0]*t+e[2][0]*s,c=e[0][1]+e[1][1]*t+e[2][1]*s,a=e[0][2]+e[1][2]*t+e[2][2]*s,i=r*r,M=c*c,h=a*a;return o.x=r*Math.sqrt(1-M/2-h/2+M*h/3),o.y=c*Math.sqrt(1-h/2-i/2+h*i/3),o.z=a*Math.sqrt(1-i/2-M/2+i*M/3),o}function wt(n,t,s,o,e){let r=rt[n],c=r.R,a=B+1,i=B+3,M=c*Math.PI/2*(e/2),h=new Float64Array(i*i*3),f=new Float32Array(a*a*3),d=new Float32Array(a*a*2),u={h:0,r:0,g:0,b:0,water:0},z={x:0,y:0,z:0},q=M/B*1.2,R=n==="earth";for(let p=-1;p<=B+1;p++)for(let y=-1;y<=B+1;y++){let l=s+e*y/B,w=o+e*p/B;St(t,l,w,z);let G=y<0||p<0||y>B||p>B;qt(r,z,q,u);let O=u.water?Math.max(u.h,0):u.h,T=((p+1)*i+(y+1))*3;if(h[T]=z.x*(c+O),h[T+1]=z.y*(c+O),h[T+2]=z.z*(c+O),!G){let U=p*a+y;if(f[U*3]=u.r,f[U*3+1]=u.g,f[U*3+2]=u.b,d[U*2]=u.water,R&&!u.water){let Y=Math.sin(z.x*410)*Math.sin(z.y*380+1.3)*Math.sin(z.z*450+2.1),st=u.g>.05&&u.g<.32&&u.h<1500?Math.max(0,Y-.55)*4:0;d[U*2+1]=Math.min(1,st)}}}let g=((B/2+1)*i+(B/2+1))*3,v=h[g],b=h[g+1],F=h[g+2],m=a*a+4*a,A=new Float32Array(m*3),I=new Float32Array(m*3),j=new Float32Array(m*3),H=new Float32Array(m*2),S=new Float32Array(m*2),C=c*Math.PI/2,N=512,tt=Math.floor((s+1)/2*C/N)*N,nt=Math.floor((o+1)/2*C/N)*N,Z=0;for(let p=0;p<=B;p++)for(let y=0;y<=B;y++){let l=p*a+y,w=((p+1)*i+(y+1))*3,G=h[w]-v,O=h[w+1]-b,T=h[w+2]-F;A[l*3]=G,A[l*3+1]=O,A[l*3+2]=T,Z=Math.max(Z,G*G+O*O+T*T);let U=w-3,Y=w+3,st=w-i*3,ht=w+i*3,ft=h[Y]-h[U],yt=h[Y+1]-h[U+1],xt=h[Y+2]-h[U+2],ut=h[ht]-h[st],mt=h[ht+1]-h[st+1],zt=h[ht+2]-h[st+2],ot=yt*zt-xt*mt,et=xt*ut-ft*zt,at=ft*mt-yt*ut;ot*h[w]+et*h[w+1]+at*h[w+2]<0&&(ot=-ot,et=-et,at=-at);let it=Math.hypot(ot,et,at)||1;I[l*3]=ot/it,I[l*3+1]=et/it,I[l*3+2]=at/it,j[l*3]=f[l*3],j[l*3+1]=f[l*3+1],j[l*3+2]=f[l*3+2],H[l*2]=d[l*2],H[l*2+1]=d[l*2+1];let Rt=s+e*y/B,Pt=o+e*p/B;S[l*2]=(Rt+1)/2*C-tt,S[l*2+1]=(Pt+1)/2*C-nt}let W=Math.min(M*.012+4,1500),X=[p=>p,p=>B*a+p,p=>p*a,p=>p*a+B];for(let p=0;p<4;p++)for(let y=0;y<=B;y++){let l=X[p](y),w=a*a+p*a+y,G=A[l*3]+v,O=A[l*3+1]+b,T=A[l*3+2]+F,U=Math.hypot(G,O,T),Y=(U-W)/U;A[w*3]=G*Y-v,A[w*3+1]=O*Y-b,A[w*3+2]=T*Y-F,I[w*3]=I[l*3],I[w*3+1]=I[l*3+1],I[w*3+2]=I[l*3+2],j[w*3]=j[l*3],j[w*3+1]=j[l*3+1],j[w*3+2]=j[l*3+2],H[w*2]=H[l*2],H[w*2+1]=H[l*2+1],S[w*2]=S[l*2],S[w*2+1]=S[l*2+1]}return{pos:A,nor:I,col:j,ext:H,duv:S,center:[v,b,F],radius:Math.sqrt(Z)}}self.onmessage=n=>{let t=n.data,s=wt(t.body,t.face,t.x0,t.y0,t.size);self.postMessage({id:t.id,...s},[s.pos.buffer,s.nor.buffer,s.col.buffer,s.ext.buffer,s.duv.buffer])};})();
`],{type:"text/javascript"})),e=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1));for(let n=0;n<e;n++){let s=new Worker(t);s.onmessage=r=>{nn.busy--;let a=nn.cb.get(r.data.id);nn.cb.delete(r.data.id),a&&a(r.data)},s.onerror=()=>{nn.ok=!1},nn.workers.push(s)}nn.ok=!0}catch{nn.ok=!1}})();var jx=0;function t_(i,t){let e=nn.nextId++;nn.cb.set(e,t),nn.busy++,nn.workers[jx++%nn.workers.length].postMessage({...i,id:e})}function mo(){return nn.ok?nn.workers.length:0}var is=class{constructor(t,e,n,s,r,a,o){this.qt=t,this.face=e,this.level=n,this.x0=s,this.y0=r,this.size=a,this.parent=o,this.children=null,this.mesh=null,this.ready=!1,this.queued=!1,this.lastUsed=0,this.alive=!0;let c=fh(e,s+a/2,r+a/2,{x:0,y:0,z:0});this.dir=c,this.worldSize=t.body.R*Math.PI/2*(a/2),this.center={x:c.x*t.body.R,y:c.y*t.body.R,z:c.z*t.body.R},this.angRad=a/2*Math.PI/4*1.5}},mh=class{constructor(t,e){this.body=t,this.pv=e,this.group=new Dt,this.material=Qx(e),this.roots=[];for(let s=0;s<6;s++)this.roots.push(new is(this,s,0,-1,-1,2,null));this.queue=[];let n=t.R*Math.PI/2;this.maxLevel=Math.max(4,Math.min(15,Math.round(Math.log2(n/_e/2)))),this.frame=0,this.nodeCount=0,this.quality=1,this.maxH=t.id==="mars"?12e3:t.id==="earth"?7e3:6e3}build(t){this.makeMesh(t,Ld(this.body.id,t.face,t.x0,t.y0,t.size))}request(t){t.queued=!0,t_({body:this.body.id,face:t.face,x0:t.x0,y0:t.y0,size:t.size},e=>{t.queued=!1,t.alive&&this.makeMesh(t,e),this.pump()})}pump(){let t=mo()*2,e=this.wantList||[];for(let n of e){if(nn.busy>=t)break;n.n.ready||n.n.queued||!n.n.alive||this.request(n.n)}}makeMesh(t,e){let n=new de;n.setAttribute("position",new re(e.pos,3)),n.setAttribute("normal",new re(e.nor,3)),n.setAttribute("color",new re(e.col,3)),n.setAttribute("extra",new re(e.ext,2)),n.setAttribute("duv",new re(e.duv,2)),n.setIndex(Zx()),n.boundingSphere=new Ln(new P,e.radius*1.05+10);let s=new Vt(n,this.material);s.receiveShadow=!0,s.visible=!1,this.group.add(s),t.center={x:e.center[0],y:e.center[1],z:e.center[2]},t.mesh=s,t.ready=!0,t.queued=!1,t.radius=e.radius,this.nodeCount++}disposeNode(t){if(t.children){for(let e of t.children)this.disposeNode(e);t.children=null}t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.nodeCount--),t.ready=!1,t.alive=!1}update(t,e,n){this.frame++;let s=this.body.R,r=Math.hypot(t.x,t.y,t.z),a={x:t.x/r,y:t.y/r,z:t.z/r},o=r>s?Math.acos(Math.min(1,s/r)):.4,c=Math.acos(Math.min(1,s/(s+this.maxH))),l=[],h=[],d=1*this.quality,f=u=>{u.lastUsed=this.frame;let g=u.dir.x*a.x+u.dir.y*a.y+u.dir.z*a.z,v=Math.acos(Math.max(-1,Math.min(1,g)));if(r>s*1.0005&&v-u.angRad>o+c+.02)return;let m=u.center.x-t.x,p=u.center.y-t.y,x=u.center.z-t.z,M=Math.max(1,Math.hypot(m,p,x)-(u.radius||u.worldSize*.75)),y=u.level<this.maxLevel&&M<u.worldSize*d;if(y){if(!u.children){let E=u.size/2;u.children=[new is(this,u.face,u.level+1,u.x0,u.y0,E,u),new is(this,u.face,u.level+1,u.x0+E,u.y0,E,u),new is(this,u.face,u.level+1,u.x0,u.y0+E,E,u),new is(this,u.face,u.level+1,u.x0+E,u.y0+E,E,u)]}if(u.children.every(E=>E.ready)){for(let E of u.children)f(E);return}for(let E of u.children)E.ready||h.push({n:E,d:M})}else if(u.children&&(u.mergeAt=u.mergeAt||this.frame,this.frame-u.mergeAt>90)){for(let I of u.children)this.disposeNode(I);u.children=null,u.mergeAt=0}y?u.mergeAt=0:u.mergeAt=u.mergeAt||this.frame,u.ready?l.push(u):h.push({n:u,d:M})};for(let u of this.roots)u.ready||this.build(u),f(u);if(h.sort((u,g)=>u.d-g.d),mo()>0)this.wantList=h,this.pump();else{let u=performance.now();for(let g of h)if(!g.n.ready&&(this.build(g.n),performance.now()-u>n))break}for(let u of this.group.children)u.visible=!1;for(let u of l){let g=u.mesh;g.visible=!0,g.position.set(u.center.x+e.x,u.center.y+e.y,u.center.z+e.z)}return this.pending=h.length,l.length}busy(){return this.pending>0}},e_={jupiter:{c:[[.83,.72,.58],[.62,.45,.32],[.93,.88,.8],[.7,.55,.42]],bands:18,turb:.9,spot:[.9,.42,.28]},saturn:{c:[[.86,.78,.6],[.75,.65,.46],[.92,.86,.7],[.8,.7,.52]],bands:22,turb:.4,spot:null},uranus:{c:[[.62,.85,.88],[.58,.82,.86],[.68,.88,.9],[.6,.83,.87]],bands:8,turb:.15,spot:null},neptune:{c:[[.28,.45,.85],[.22,.36,.75],[.4,.58,.92],[.25,.4,.8]],bands:10,turb:.5,spot:[.1,.16,.4]}};function n_(i,t){let e=e_[i];return new Te({uniforms:{uC0:{value:new P(...e.c[0])},uC1:{value:new P(...e.c[1])},uC2:{value:new P(...e.c[2])},uC3:{value:new P(...e.c[3])},uBands:{value:e.bands},uTurb:{value:e.turb},uSpot:{value:new P(...e.spot||[0,0,0])},uHasSpot:{value:e.spot?1:0},uSun:t.sunDirU,uSunI:t.sunIU,uTime:t.timeU,uRing:{value:i==="saturn"?1:0}},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${Ni}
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
      }`})}function i_(i,t,e){return new Te({uniforms:{uSun:t.sunDirU,uSunI:t.sunIU,uPlanetPos:t.planetPosU,uR:{value:e},uIn:{value:i==="saturn"?1.25:1.6},uOut:{value:i==="saturn"?2.35:2},uFaint:{value:i==="saturn"?1:.25}},transparent:!0,side:Le,depthWrite:!1,vertexShader:`#include <common>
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
        float d = 0.55 + 0.45 * sin(x * 140.0) * sin(x * 37.0 + 1.0);
        d *= 0.6 + 0.4 * hash(floor(x * 300.0));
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
        gl_FragColor = vec4(col * uSunI * sh * 0.9, d * 0.85);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function s_(i,t,e){return new Te({uniforms:{uSun:t.sunDirU,uSunI:t.sunIU,uTime:t.timeU,uOpaque:{value:e?1:0},uTint:{value:new P(...i==="venus"?[.95,.85,.6]:i==="titan"?[.85,.55,.22]:[1,1,1])},uInside:{value:0}},transparent:!0,depthWrite:!1,side:Le,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vW;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${Ni}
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
      }`})}function r_(i){return new Te({uniforms:{...i.atmoU,uSamples:{value:10}},transparent:!0,depthWrite:!1,side:Ne,blending:Vl,blendSrc:Gl,blendDst:Tr,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vW;
void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${ph}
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
      }`})}function a_(i){return new Te({uniforms:{uTime:i.timeU},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${Ni}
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
      }`})}function o_(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,250,235,1)"),e.addColorStop(.08,"rgba(255,240,210,0.85)"),e.addColorStop(.25,"rgba(255,200,140,0.25)"),e.addColorStop(.6,"rgba(255,170,110,0.05)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);let n=new mn(i);return n.colorSpace=Se,n}var go=class{constructor(t,e){this.body=t,this.group=new Dt,e.add(this.group),this.sunDirU={value:new P(1,0,0)},this.sunIU={value:3},this.timeU={value:0},this.planetPosU={value:new P},this.sunTCamU={value:new P(1,1,1)},this.atmoU=Dd(),this.atmoU.uAPlanet.value=this.planetPosU.value,this.atmoU.uASun.value=this.sunDirU.value,this.atmoU.uABetaR.value=new P,this.atmoU.uABetaM.value=new P;let n=t.atmo,s=$x[t.id];if(n&&s){let r=n.H,a=n.H*s.hm;this.atmoU.uAR.value=t.R,this.atmoU.uARA.value=t.R+n.h,this.atmoU.uAHR.value=r,this.atmoU.uAHM.value=a,this.atmoU.uABetaR.value.set(s.tauR[0]/r,s.tauR[1]/r,s.tauR[2]/r),this.atmoU.uABetaM.value.set(s.tauM[0]/a,s.tauM[1]/a,s.tauM[2]/a),this.atmoU.uAMieG.value=s.g,this.atmoU.uAOn.value=1}else this.atmoU.uAR.value=t.R,this.atmoU.uARA.value=t.R*1.01,this.atmoU.uAHR.value=1e3,this.atmoU.uAHM.value=1e3;if(t.type==="rocky")this.terrain=new mh(t,this),this.group.add(this.terrain.group);else if(t.type==="gas"){if(this.sphere=new Vt(new Pe(t.R,128,64),n_(t.id,this)),this.group.add(this.sphere),t.rings||t.id==="uranus"){let r=new no(t.R*1.2,t.R*2.4,256,1);this.ring=new Vt(r,i_(t.id,this,t.R)),this.ring.rotation.x=-Math.PI/2+(t.id==="saturn"?.45:1.45),this.group.add(this.ring)}}else t.type==="star"&&(this.sphere=new Vt(new Pe(t.R,96,48),a_(this)),this.group.add(this.sphere),this.glow=new zs(new Ki({map:o_(),blending:oi,depthWrite:!1,depthTest:!0,transparent:!0})),this.group.add(this.glow));if(n&&s&&(this.sky=new Vt(new Pe(t.R+n.h,96,48),r_(this)),this.sky.renderOrder=5,this.group.add(this.sky)),t.id==="earth"||t.id==="venus"||t.id==="titan"){let r=t.id!=="earth",a=t.id==="earth"?7500:t.atmo.h*.55;this.clouds=new Vt(new Pe(t.R+a,160,80),s_(t.id,this,r)),this.clouds.renderOrder=4,this.cloudH=a,this.group.add(this.clouds)}}update(t,e,n,s,r,a,o){this.planetPosU.value.set(t.x,t.y,t.z),this.sunDirU.value.set(e.x,e.y,e.z),this.sunIU.value=n,this.atmoU.uASunI.value=n*7.5,this.timeU.value=s;let c=Math.hypot(t.x,t.y,t.z),l=this.body.R/Math.max(c,1);if(this.group.visible=l>2e-5||this.body.type==="star",!!this.group.visible){if(this.terrain&&(this.terrain.quality=o,this.terrain.group.position.set(0,0,0),this.terrain.update(a,t,l>.002?r:r*.2)),this.sphere&&this.sphere.position.set(t.x,t.y,t.z),this.ring&&this.ring.position.set(t.x,t.y,t.z),this.sky&&this.sky.position.set(t.x,t.y,t.z),this.clouds){this.clouds.position.set(t.x,t.y,t.z),this.clouds.rotation.y=s*2e-6;let h=Math.hypot(a.x,a.y,a.z)-this.body.R;this.clouds.material.uniforms.uInside.value=h<this.cloudH?1:0,this.body.id!=="earth"&&(this.clouds.visible=h>this.cloudH)}if(this.glow){this.glow.position.set(t.x,t.y,t.z);let h=Math.max(this.body.R*9,c*.06);this.glow.scale.set(h,h,1)}}}};var gh=new P(.35,.82,-.45).normalize(),c_=new P(.88,-.1,.46).normalize(),vo=class{constructor(t){this.group=new Dt,this.group.renderOrder=-10,t.add(this.group),this.fade={value:1};let e=9e3,n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e),a=12345,o=()=>(a=a*16807%2147483647,a/2147483647),c=new P;for(let h=0;h<e;h++){do c.set(o()*2-1,o()*2-1,o()*2-1);while(c.lengthSq()>1||c.lengthSq()<.01);if(c.normalize(),o()<.45){let m=c.dot(gh);c.addScaledVector(gh,-m*.85).normalize()}let d=1e12;n[h*3]=c.x*d,n[h*3+1]=c.y*d,n[h*3+2]=c.z*d;let f=Math.pow(o(),3.2);r[h]=1+f*4.5;let u=o(),g;u<.12?g=[.62,.72,1]:u<.35?g=[.85,.9,1]:u<.7?g=[1,.98,.92]:u<.9?g=[1,.85,.65]:g=[1,.68,.48];let v=.35+f*2.2;s[h*3]=g[0]*v,s[h*3+1]=g[1]*v,s[h*3+2]=g[2]*v}let l=new de;l.setAttribute("position",new re(n,3)),l.setAttribute("color",new re(s,3)),l.setAttribute("size",new re(r,1)),this.starMat=new Te({uniforms:{uFade:this.fade,uPR:{value:1}},transparent:!0,depthWrite:!1,blending:oi,vertexShader:`#include <common>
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
}`}),this.stars=new Vs(l,this.starMat),this.stars.frustumCulled=!1,this.group.add(this.stars),this.mwMat=new Te({uniforms:{uFade:this.fade,uPole:{value:gh},uCenter:{value:c_}},side:Ne,depthWrite:!1,transparent:!0,blending:oi,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vD;
void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${Ni}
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
        }`}),this.mw=new Vt(new Pe(12e11,64,32),this.mwMat),this.mw.frustumCulled=!1,this.group.add(this.mw),this.stars.renderOrder=-9,this.mw.renderOrder=-10}setPixelRatio(t){this.starMat.uniforms.uPR.value=t}};var Qs={core:0,upper:39.5,lander:56,capsule:61.6};function Br(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new mn(s);return n&&(r.colorSpace=Se),r.anisotropy=4,r}function vh({text:i="",soot:t=0,band:e=null,rollMarks:n=!1,flagSide:s=!1}){return Br(1024,2048,(r,a,o)=>{r.fillStyle="#f4f4f1",r.fillRect(0,0,a,o);for(let c=0;c<16;c++)r.fillStyle=`rgba(0,0,0,${.012+c%3*.006})`,r.fillRect(c*a/16,0,a/16,o);r.strokeStyle="rgba(80,80,80,0.28)",r.lineWidth=3;for(let c=1;c<10;c++)r.beginPath(),r.moveTo(0,c*o/10),r.lineTo(a,c*o/10),r.stroke();r.strokeStyle="rgba(80,80,80,0.12)",r.lineWidth=2;for(let c=0;c<8;c++)r.beginPath(),r.moveTo(c*a/8,0),r.lineTo(c*a/8,o),r.stroke();r.fillStyle="rgba(90,90,90,0.25)";for(let c=1;c<10;c++)for(let l=0;l<64;l++)r.fillRect(l*a/64,c*o/10-8,3,3);if(e&&(r.fillStyle=e.color,r.fillRect(0,e.y0*o,a,(e.y1-e.y0)*o)),n){r.fillStyle="#151515";for(let c=0;c<4;c++)r.fillRect(c*a/4,.06*o,a/8,.05*o)}if(i&&(r.save(),r.translate(a*.25,o*.55),r.rotate(-Math.PI/2),r.fillStyle="#16243f",r.font=`900 ${Math.round(a*.085)}px Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(i,0,0),r.restore(),r.save(),r.translate(a*.75,o*.3),r.fillStyle="#16243f",r.beginPath(),r.arc(0,0,a*.06,0,Math.PI*2),r.fill(),r.strokeStyle="#f0b429",r.lineWidth=8,r.beginPath(),r.ellipse(0,0,a*.075,a*.03,-.5,0,Math.PI*2),r.stroke(),r.fillStyle="#ffffff",r.beginPath(),r.arc(a*.02,-a*.015,a*.012,0,Math.PI*2),r.fill(),r.restore()),s){let c=a*.7,l=o*.5,h=a*.12,d=h*.6;r.fillStyle="#006a4e",r.fillRect(c,l,h,d),r.fillStyle="#f42a41",r.beginPath(),r.arc(c+h*.45,l+d/2,d*.33,0,Math.PI*2),r.fill()}if(t>0){let c=r.createLinearGradient(0,o,0,o*(1-.35*t));c.addColorStop(0,`rgba(40,30,20,${.6*t})`),c.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=c,r.fillRect(0,o*(1-.35*t),a,o*.35*t)}})}function l_(){let t=Br(512,512,n=>{let s=n.createImageData(512,512);for(let r=0;r<262144;r++){let a=.75+.25*Math.random();s.data[r*4]=230*a,s.data[r*4+1]=175*a,s.data[r*4+2]=70*a,s.data[r*4+3]=255}n.putImageData(s,0,0);for(let r=0;r<400;r++){n.strokeStyle=`rgba(${Math.random()<.5?"255,230,160":"120,80,20"},0.25)`,n.lineWidth=1+Math.random()*3,n.beginPath();let a=Math.random()*512,o=Math.random()*512;n.moveTo(a,o),n.lineTo(a+(Math.random()-.5)*80,o+(Math.random()-.5)*80),n.stroke()}}),e=Br(512,512,n=>{let s=n.createImageData(512,512);for(let r=0;r<512*512;r++)s.data[r*4]=128+(Math.random()-.5)*90,s.data[r*4+1]=128+(Math.random()-.5)*90,s.data[r*4+2]=255,s.data[r*4+3]=255;n.putImageData(s,0,0)},!1);return t.wrapS=t.wrapT=e.wrapS=e.wrapT=ci,t.repeat.set(3,2),e.repeat.set(3,2),{col:t,nrm:e}}function h_(){return Br(1024,512,(i,t,e)=>{i.fillStyle="#c9ccd0",i.fillRect(0,0,t,e),i.strokeStyle="rgba(40,40,45,0.35)",i.lineWidth=2;for(let n=0;n<24;n++)i.beginPath(),i.moveTo(n*t/24,0),i.lineTo(n*t/24,e),i.stroke();for(let n=1;n<6;n++)i.beginPath(),i.moveTo(0,n*e/6),i.lineTo(t,n*e/6),i.stroke();i.fillStyle="#0d1420";for(let n of[.1,.35,.6,.85])i.beginPath(),i.roundRect(n*t-30,e*.32,60,70,12),i.fill(),i.strokeStyle="#5a5f66",i.lineWidth=6,i.stroke();i.strokeStyle="#3d4248",i.lineWidth=5,i.strokeRect(t*.45,e*.55,t*.1,e*.3),i.fillStyle="#16243f",i.font="700 40px Arial",i.fillText("OV-1",t*.2,e*.85)})}function u_(){return Br(512,256,(i,t,e)=>{for(let n=0;n<16;n++)i.fillStyle=n%2?"#f5f5f0":"#ff6a13",i.fillRect(n*t/16,0,t/16,e);i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(0,e*.9,t,e*.1)})}function Ud(i,t,e,n=32){let s=[];for(let a=0;a<=16;a++){let o=a/16,c=i+(t-i)*Math.pow(o,.62);s.push(new ht(c,-o*e))}return new Gs(s,n)}function Nd(i,t=48){return new Gs(i.map(([e,n])=>new ht(e,n)),t)}var zr=class{constructor(){this.root=new Dt,this.stack=new Dt,this.root.add(this.stack),this.parts={},this.plumes=[],this.time=0,this.buildMaterials(),this.build()}buildMaterials(){let t=l_();this.M={coreWhite:new Xt({map:vh({text:"ORBIT VOYAGER",soot:.8,rollMarks:!0,flagSide:!0}),roughness:.42,metalness:.05}),upperWhite:new Xt({map:vh({text:"OV",band:{color:"#16243f",y0:0,y1:.07}}),roughness:.42,metalness:.05}),boosterWhite:new Xt({map:vh({soot:.9,band:{color:"#1a1a1a",y0:0,y1:.05},rollMarks:!0}),roughness:.45,metalness:.05}),white:new Xt({color:15921902,roughness:.45,metalness:.05}),black:new Xt({color:1776670,roughness:.55,metalness:.2}),carbon:new Xt({color:2763824,roughness:.35,metalness:.4}),nozzle:new Xt({color:7169372,roughness:.32,metalness:.92,side:Le}),nozzleVac:new Xt({color:3814962,roughness:.3,metalness:.9,side:Le}),steel:new Xt({color:12106944,roughness:.3,metalness:.9}),silver:new Xt({color:14080476,roughness:.22,metalness:.95}),foil:new Xt({map:t.col,normalMap:t.nrm,normalScale:new ht(.6,.6),roughness:.32,metalness:.85}),capsule:new Xt({map:h_(),roughness:.3,metalness:.75}),shield:new Xt({color:5915440,roughness:.92,metalness:0}),chute:new Xt({map:u_(),roughness:.85,side:Le}),grid:new Xt({color:10132120,roughness:.4,metalness:.8})}}add(t,e,n,s=0,r=0,a=0){let o=new Vt(e,n);return o.position.set(r,s,a),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}build(){let t=this.M,e=new Dt;e.name="core";let n=2.3;this.add(e,new Jt(n,n,35.8,64,1,!1),t.coreWhite,3.2+35.8/2),this.add(e,new Jt(n*1.005,n*1.005,5.5,64,1,!0),t.black,39+2.75),this.add(e,new Jt(n*1.01,n*1.03,1.8,64),t.black,1.6+.9),this.add(e,new Jt(n*.98,n*.98,.15,48),t.steel,1.62),this.add(e,new Jt(.18,.18,34,12),t.white,3.3+17,n+.05,0);let s=[],r=(E,T,C,S,b,R,D,F,G=t.nozzle)=>{let Z=this.add(E,Ud(b,R,D),G,S,T,C);return this.add(E,new Jt(b*1.25,b*1.4,.5,16),t.steel,S+.25,T,C),F.push({x:T,z:C,y:S-D,r:R}),Z};r(e,0,0,1.75,.22,.5,1.7,s);for(let E=0;E<8;E++){let T=E/8*Math.PI*2;r(e,Math.cos(T)*1.5,Math.sin(T)*1.5,1.75,.22,.5,1.7,s)}for(let E=0;E<4;E++){let T=E/4*Math.PI*2+Math.PI/4,C=this.add(e,new we(.7,9.5,.28),t.carbon,2.5+4.75,Math.cos(T)*(n+.15),Math.sin(T)*(n+.15));C.rotation.y=-T+Math.PI/2}for(let E=0;E<4;E++){let T=E/4*Math.PI*2,C=new Dt,S=this.add(C,new we(1.4,1.6,.12),t.grid,0);for(let b=-2;b<=2;b++)this.add(C,new we(1.35,.04,.16),t.black,b*.3),this.add(C,new we(.04,1.55,.16),t.black,0,b*.27);S.visible=!0,C.position.set(Math.cos(T)*(n+.12),42.6,Math.sin(T)*(n+.12)),C.rotation.y=-T+Math.PI/2,e.add(C)}this.stack.add(e),this.parts.core=e;let a=new Dt;a.name="boosters";let o=[];this.boosterGroups=[];for(let E of[-1,1]){let T=new Dt,C=1.5,S=E*(n+C+.25);this.add(T,new Jt(C,C,29.5,48),t.boosterWhite,2.5+14.75,S),this.add(T,Nd([[.001,4.5],[.35,4.3],[.8,3.6],[1.2,2.4],[1.45,1],[C,0]]),t.white,32,S),this.add(T,new Jt(C*1.02,C*1.05,1.2,48),t.black,1.9,S);for(let b=0;b<3;b++){let R=b/3*Math.PI*2+.5;r(T,S+Math.cos(R)*.75,Math.sin(R)*.75,1.5,.18,.42,1.4,o)}for(let b of[6,30]){let R=this.add(T,new Jt(.12,.12,.6,8),t.steel,b,E*(n+.15));R.rotation.z=Math.PI/2}a.add(T),this.boosterGroups.push(T)}this.stack.add(a),this.parts.boosters=a;let c=new Dt;c.name="upper";let l=[];r(c,0,0,44,.35,1.3,4.3,l,t.nozzleVac),this.add(c,new Jt(n,n,11.5,64),t.upperWhite,44.5+5.75),this.add(c,new Jt(n*.9,n,.6,64),t.black,44.4);for(let E=0;E<6;E++){let T=E/6*Math.PI*2;this.add(c,new Jt(.08,.08,1.2,8),t.steel,44,Math.cos(T)*.6,Math.sin(T)*.6)}this.stack.add(c),this.parts.upper=c;let h=new Dt;h.name="fairing",this.petals=[];for(let E=0;E<4;E++){let T=new Dt;T.position.y=56;let C=this.add(T,new Jt(2.07,2.3,5.6,24,1,!0,E*Math.PI/2+.01,Math.PI/2-.02),t.white,2.8);C.material=t.white;let S=this.add(T,new we(.06,5.6,.1),t.black,2.8,Math.cos(-E*Math.PI/2)*2.19,Math.sin(-E*Math.PI/2)*2.19);S.visible=!0,T.userData.angle=E*Math.PI/2+Math.PI/4,h.add(T),this.petals.push(T)}this.stack.add(h),this.parts.fairing=h,t.white.side=Le;let d=new Dt;d.name="lander";let f=[];r(d,0,0,57.3,.25,.68,1.2,f,t.nozzleVac);let u=this.add(d,new Jt(1.75,1.75,3.3,8),t.foil,57.1+1.65);u.rotation.y=Math.PI/8,this.add(d,new Jt(1.6,1.75,.3,8),t.silver,60.55),this.add(d,new Jt(1,1.1,.9,32),t.silver,61.15);for(let E=0;E<4;E++){let T=E/4*Math.PI*2+Math.PI/4;this.add(d,new Pe(.55,20,14),t.silver,58.8,Math.cos(T)*1.45,Math.sin(T)*1.45)}for(let E=0;E<4;E++){let T=E/4*Math.PI*2,C=new Dt;C.position.set(Math.cos(T)*1.85,60,Math.sin(T)*1.85),this.add(C,new we(.3,.3,.3),t.steel,0);for(let[S,b]of[[.25,0],[-.25,0],[0,.25],[0,-.25]]){let R=this.add(C,new Ws(.07,.2,8),t.black,b,S,0);R.rotation.z=S>0?-Math.PI/2:S<0?Math.PI/2:b<0?Math.PI:0}C.rotation.y=-T,d.add(C)}let g=this.add(d,new Jt(.03,.03,1,6),t.steel,61,1.2,.6),v=this.add(d,new Pe(.35,16,8,0,Math.PI*2,0,.9),t.silver,61.55,1.2,.6);v.rotation.x=Math.PI*.85,this.legs=[];for(let E=0;E<4;E++){let T=E/4*Math.PI*2+Math.PI/4,C=new Dt;C.position.set(Math.cos(T)*1.7,59.6,Math.sin(T)*1.7),C.rotation.y=-T;let S=new Dt;C.add(S);let b=Math.hypot(1.6,3.6),R=this.add(S,new Jt(.09,.11,b,10),t.steel,0);R.position.set(.8,-1.8,0),R.rotation.z=Math.atan2(1.6,3.6);let D=this.add(S,new Jt(.42,.48,.14,20),t.silver,-3.55,1.6,0);D.visible=!0;let F=this.add(S,new Jt(.05,.05,2,8),t.steel,-2.2,.75,0);F.rotation.z=Math.PI/2-.35,C.userData.leg=S,d.add(C),this.legs.push(S)}this.legDeploy=0,this.setLegs(0),this.stack.add(d),this.parts.lander=d;let m=new Dt;m.name="capsule";let p=this.add(m,new Pe(5,48,8,0,Math.PI*2,Math.PI-.41,.41),t.shield,66.45);p.scale.set(1,.18,1),p.position.y=61.6+5*.18*Math.cos(.41)*0+.85,this.add(m,new Jt(2,2,.25,48),t.shield,61.72),this.add(m,new Jt(.72,2,3,48),t.capsule,61.85+1.5),this.add(m,new Jt(.6,.72,.9,32),t.silver,64.85+.45),this.add(m,new Ws(.22,.4,16),t.steel,65.95);for(let E=0;E<4;E++){let T=E/4*Math.PI*2+.3,C=this.add(m,new we(.28,.4,.15),t.black,63.9,Math.cos(T)*1.2,Math.sin(T)*1.2);C.rotation.y=-T}this.stack.add(m),this.parts.capsule=m;let x=new Dt;x.name="les",this.add(x,new Jt(.8,2.07,3.15,48,1,!0),t.white,61.85+1.575),this.add(x,new Jt(.66,.8,.95,32),t.white,65+.475);let M=t.steel,y=65.95,I=69.9;for(let E=0;E<4;E++){let T=E/4*Math.PI*2+Math.PI/4,C=Math.cos(T)*.62,S=Math.sin(T)*.62,b=Math.cos(T)*.26,R=Math.sin(T)*.26,D=Math.hypot(b-C,I-y,R-S),F=this.add(x,new Jt(.045,.045,D,6),M,(y+I)/2,(C+b)/2,(S+R)/2);F.lookAt(new P(b,I,R).add(new P(0,0,0))),F.quaternion.setFromUnitVectors(new P(0,1,0),new P(b-C,I-y,R-S).normalize())}for(let E=1;E<4;E++){let T=y+(I-y)*E/4,C=.62+(.26-.62)*E/4,S=this.add(x,new qs(C,.03,6,4),M,T);S.rotation.x=Math.PI/2,S.rotation.z=Math.PI/4}this.add(x,new Jt(.33,.33,3.5,24),t.white,I+1.75),this.add(x,new Ws(.33,1.4,24),t.black,I+3.5+.7),this.add(x,new Jt(.36,.33,.4,24),t.black,I+.2);for(let E=0;E<4;E++){let T=E/4*Math.PI*2,C=this.add(x,Ud(.06,.13,.35,12),t.nozzle,I+.15,Math.cos(T)*.3,Math.sin(T)*.3);C.rotation.z=Math.cos(T)*.5,C.rotation.x=-Math.sin(T)*.5}this.stack.add(x),this.parts.les=x,this.chutes=this.buildChutes(),this.chutes.visible=!1,this.root.add(this.chutes),this.plumeGroups={core:this.makePlumes(s,"kero",1),boosters:this.makePlumes(o,"kero",.85),upper:this.makePlumes(l,"vac",1),lander:this.makePlumes(f,"vac",.6)},e.add(this.plumeGroups.core),a.add(this.plumeGroups.boosters),c.add(this.plumeGroups.upper),d.add(this.plumeGroups.lander),this.nozzles={core:s,boosters:o,upper:l,lander:f},this.engineLight=new ao(16754784,0,400,1.6),this.root.add(this.engineLight)}buildChutes(){let t=new Dt,e=Nd(Array.from({length:14},(r,a)=>{let c=a/13*Math.PI*.42;return[Math.sin(c)*9+.01,Math.cos(c)*4-4]}),32),n=[];this.canopies=[];for(let r=0;r<3;r++){let a=r/3*Math.PI*2,o=new Dt,c=Math.cos(a)*9,l=Math.sin(a)*9;o.position.set(c,38,l),o.rotation.z=-Math.cos(a)*.22,o.rotation.x=Math.sin(a)*.22;let h=new Vt(e,this.M.chute);h.castShadow=!0,o.add(h),t.add(o),this.canopies.push(o);for(let d=0;d<12;d++){let f=d/12*Math.PI*2,u=new P(Math.cos(f)*8.7,-2.6,Math.sin(f)*8.7).applyEuler(o.rotation).add(o.position);n.push(0,0,0,u.x,u.y,u.z)}}let s=new de;return s.setAttribute("position",new te(n,3)),t.add(new Hs(s,new di({color:14540253,transparent:!0,opacity:.7}))),t}makePlumes(t,e,n){let s=new Dt,r=new Jt(1,1,1,24,24,!0);r.translate(0,-.5,0);for(let a of t)for(let o of[0,1]){let c=new Te({uniforms:{uThr:{value:0},uP:{value:1},uTime:{value:0},uR0:{value:a.r*(o?.55:.95)},uLen:{value:10},uKind:{value:e==="kero"?0:1},uLayer:{value:o}},transparent:!0,depthWrite:!1,blending:oi,side:Le,vertexShader:`#include <common>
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
${Ni}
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
            }`}),l=new Vt(r,c);l.position.set(a.x,a.y,a.z),l.frustumCulled=!1,l.renderOrder=20,s.add(l),this.plumes.push(l)}return s.visible=!1,s}setLegs(t){this.legDeploy=t;for(let e of this.legs)e.rotation.z=(1-t)*.62,e.position.y=(1-t)*.2}sync(t,e,n){this.time+=e;let s=t.parts;for(let u of["core","boosters","upper","fairing","lander","capsule","les"])this.parts[u]&&(this.parts[u].visible=!!s[u].attached&&this.parts[u].parent===this.stack);let r=Qs.capsule;s.core.attached?r=Qs.core:s.upper.attached?r=Qs.upper:s.lander.attached&&(r=Qs.lander),this.stack.position.y=-r,this.bottom=r;let a=s.lander.legs?1:0;Math.abs(this.legDeploy-a)>.001&&this.setLegs(this.legDeploy+Math.sign(a-this.legDeploy)*Math.min(Math.abs(a-this.legDeploy),e*.5));let o=t.activeStageKey(),c=t.throttle,l=u=>o===u&&s[u].lit&&c>0&&(s[u].fuel>0||t.unlimitedFuel),h=(u,g,v)=>{if(u.visible=g,!!g)for(let m of u.children){let p=m.material.uniforms;p.uThr.value=c,p.uP.value=n,p.uTime.value=this.time,p.uLen.value=v*(.5+.5*c)*(1+(1-n)*1.6)}};h(this.plumeGroups.core,l("core"),22),h(this.plumeGroups.boosters,o==="core"&&s.boosters.attached&&s.boosters.lit&&c>0&&s.boosters.fuel>0,18),h(this.plumeGroups.upper,l("upper"),26),h(this.plumeGroups.lander,l("lander"),9);let d=l("core")||l("upper")||l("lander");this.engineLight.intensity=d?(l("core")?9e3:1500)*c*(.85+Math.random()*.3):0,this.engineLight.position.set(0,-4,0);let f=t.chutesOn();if(this.chutes.visible=f,f){let u=t.chuteOpen||0,g=s.lander.attached?1.35:1,v=(s.capsule.attached?65.9:61.6)-r;this.chutes.position.set(0,v,0);let m=g*(.15+.85*u);this.chutes.scale.set(m,g*(.5+.5*u),m)}}detach(t){let e=this.parts[t];if(!e||e.parent!==this.stack)return null;let n=new Dt;return n.add(e),e.position.y=-(t==="boosters"||t==="core"?0:t==="upper"?Qs.upper:t==="lander"?Qs.lander:0),e.visible=!0,this.plumeGroups[t]&&(this.plumeGroups[t].visible=!1),n}activeNozzles(t){let e=t.activeStageKey(),n=[];if(!e)return n;let s=-this.bottom;for(let r of this.nozzles[e]||[])n.push({x:r.x,y:r.y+s,z:r.z,r:r.r});if(e==="core"&&t.parts.boosters.attached)for(let r of this.nozzles.boosters)n.push({x:r.x,y:r.y+s,z:r.z,r:r.r});return n}};function d_(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.fillStyle="#9b9a95",t.fillRect(0,0,512,512);for(let s=0;s<3e3;s++){t.fillStyle=`rgba(${Math.random()<.5?"60,60,55":"200,200,195"},${Math.random()*.12})`;let r=2+Math.random()*14;t.fillRect(Math.random()*512,Math.random()*512,r,r)}t.strokeStyle="rgba(50,50,50,0.35)",t.lineWidth=2;for(let s=0;s<=8;s++)t.beginPath(),t.moveTo(s*64,0),t.lineTo(s*64,512),t.stroke(),t.beginPath(),t.moveTo(0,s*64),t.lineTo(512,s*64),t.stroke();let e=t.createRadialGradient(256,256,10,256,256,200);e.addColorStop(0,"rgba(30,25,20,0.55)"),e.addColorStop(1,"rgba(30,25,20,0)"),t.fillStyle=e,t.fillRect(0,0,512,512);let n=new mn(i);return n.colorSpace=Se,n.wrapS=n.wrapT=ci,n.anisotropy=8,n}var xo=class{constructor(){this.group=new Dt;let t=this.group,e={concrete:new Xt({map:d_(),roughness:.95}),dark:new Xt({color:2828840,roughness:.95}),steel:new Xt({color:9146259,roughness:.5,metalness:.7}),red:new Xt({color:11024427,roughness:.6,metalness:.3}),white:new Xt({color:15329764,roughness:.6}),building:new Xt({color:14211282,roughness:.8}),asphalt:new Xt({color:3487290,roughness:.95}),light:new Xt({color:16777215,emissive:16773840,emissiveIntensity:0})};this.M=e;let n=(R,D,F,G,Z,X,st)=>{let k=new Vt(new we(R,D,F),G);return k.position.set(Z,X,st),k.castShadow=!0,k.receiveShadow=!0,t.add(k),k};n(150,4,150,e.concrete,0,-2,0).material.map.repeat.set(1,1),n(12,.3,70,e.dark,0,.05,-45),n(160,.2,10,e.asphalt,0,.02,95),n(10,.2,400,e.asphalt,70,.02,280);let r=9.5;n(18,1.4,5.5,e.steel,0,r-.7,5.25),n(18,1.4,5.5,e.steel,0,r-.7,-5.25),n(3.3,1.4,5,e.steel,7.35,r-.7,0),n(3.3,1.4,5,e.steel,-7.35,r-.7,0);for(let[R,D]of[[-7.5,-6.5],[7.5,-6.5],[-7.5,6.5],[7.5,6.5]])n(2.4,r-1.4,2.4,e.concrete,R,(r-1.4)/2,D);for(let R=0;R<6;R++){let D=R/6*Math.PI*2;n(.5,1.2,.5,e.dark,Math.cos(D)*2.6,r+.3,Math.sin(D)*2.6)}let a=[],o=0,c=15,l=8,h=90,d=[[-l/2,-l/2],[l/2,-l/2],[l/2,l/2],[-l/2,l/2]];for(let[R,D]of d)a.push([o+R,0,c+D,o+R,h,c+D,.5]);for(let R=0;R<=h;R+=5)for(let D=0;D<4;D++){let F=d[D],G=d[(D+1)%4];a.push([o+F[0],R,c+F[1],o+G[0],R,c+G[1],.3]),R<h&&a.push([o+F[0],R,c+F[1],o+G[0],R+5,c+G[1],.18])}let f=new ks(new we(1,1,1),e.red,a.length),u=new Qt,g=new Ee,v=new P(0,1,0),m=new P,p=new P,x=new P;a.forEach((R,D)=>{m.set(R[3]-R[0],R[4]-R[1],R[5]-R[2]);let F=m.length();m.normalize(),g.setFromUnitVectors(v,m),x.set((R[0]+R[3])/2,(R[1]+R[4])/2,(R[2]+R[5])/2),p.set(R[6],F,R[6]),u.compose(x,g,p),f.setMatrixAt(D,u)}),f.castShadow=!0,f.receiveShadow=!0,t.add(f),n(l+2,1.5,l+2,e.steel,o,h+.75,c);for(let R of[r+20,r+46,r+62])n(l+1,.4,l+1,e.steel,o,R,c);this.crewArm=new Dt,this.crewArm.position.set(o-2,r+63.6,c-l/2);let M=new Vt(new we(2.4,2.6,8.6),e.white);M.position.set(0,0,-4.3),M.castShadow=!0,this.crewArm.add(M);let y=new Vt(new we(3.2,3,2.6),e.white);y.position.set(0,0,-9),this.crewArm.add(y),t.add(this.crewArm),this.umbilicals=[];for(let R of[r+30,r+47]){let D=new Dt;D.position.set(o+2,R,c-l/2);let F=new Vt(new we(1,1,9.2),e.steel);F.position.set(0,0,-4.6),F.castShadow=!0,D.add(F),t.add(D),this.umbilicals.push(D)}let I=[];for(let[R,D]of[[-45,-45],[45,-45],[-45,45],[45,45]])n(1.2,120,1.2,e.steel,R,60,D),n(.3,8,.3,e.steel,R,124,D),I.push(R,124,D,0,0,0);I.length=0;let E=[[-45,-45],[45,-45],[45,45],[-45,45]];for(let R=0;R<4;R++){let D=E[R],F=E[(R+1)%4];for(let G=0;G<12;G++){let Z=G/12,X=(G+1)/12,st=k=>124-Math.sin(k*Math.PI)*14;I.push(D[0]+(F[0]-D[0])*Z,st(Z),D[1]+(F[1]-D[1])*Z,D[0]+(F[0]-D[0])*X,st(X),D[1]+(F[1]-D[1])*X)}}let T=new de;T.setAttribute("position",new te(I,3)),t.add(new Hs(T,new di({color:3355443})));let C=new Vt(new Jt(6,6,14,32),e.white);C.position.set(75,52,-40),C.castShadow=!0,t.add(C);for(let[R,D]of[[-4,-4],[4,-4],[4,4],[-4,4]])n(.8,45,.8,e.steel,75+R,22.5,-40+D);for(let[R,D]of[[-60,30],[-60,60]]){let F=new Vt(new Pe(9,32,20),e.white);F.position.set(R,12,D),F.castShadow=!0,F.receiveShadow=!0,t.add(F),n(1,6,1,e.steel,R-5,3,D),n(1,6,1,e.steel,R+5,3,D),n(1,6,1,e.steel,R,3,D-5),n(1,6,1,e.steel,R,3,D+5)}let S=new Vt(new Jt(.5,.5,60,12),e.steel);S.rotation.z=Math.PI/2,S.position.set(-30,1,45),t.add(S),this.lights=[];for(let[R,D]of[[-70,-70],[70,-70],[-70,70],[70,70]]){n(.8,40,.8,e.steel,R,20,D);let F=n(4,2,1,e.light,R*.95,40,D*.95);F.lookAt(0,30,0),this.lights.push(F)}let b=n(160,150,200,e.building,900,75,-700);b.castShadow=!1,n(2,130,40,e.dark,820,65,-700),n(60,25,120,e.building,990,12.5,-560),this.armRetract=0,this.umbRetract=0}update(t,e,n){let s=t!==null&&t<25||e?1:0;this.armRetract+=(s-this.armRetract)*.02,this.crewArm.rotation.y=-this.armRetract*1.4;let r=e?1:0;this.umbRetract+=(r-this.umbRetract)*.08;for(let a of this.umbilicals)a.rotation.y=this.umbRetract*1.2;for(let a of this.lights)a.material.emissiveIntensity=n?4:0}};var ke=2600,_o=class{constructor(t){this.n=0,this.px=new Float64Array(ke),this.py=new Float64Array(ke),this.pz=new Float64Array(ke),this.vx=new Float32Array(ke),this.vy=new Float32Array(ke),this.vz=new Float32Array(ke),this.age=new Float32Array(ke),this.life=new Float32Array(ke),this.s0=new Float32Array(ke),this.s1=new Float32Array(ke),this.kind=new Uint8Array(ke),this.drag=new Float32Array(ke),this.rise=new Float32Array(ke),this.body=null;let e=new de;this.aPos=new re(new Float32Array(ke*3),3),this.aPos.setUsage(Or),this.aSize=new re(new Float32Array(ke),1),this.aSize.setUsage(Or),this.aCol=new re(new Float32Array(ke*4),4),this.aCol.setUsage(Or),this.aEm=new re(new Float32Array(ke),1),this.aEm.setUsage(Or),e.setAttribute("position",this.aPos),e.setAttribute("aSize",this.aSize),e.setAttribute("aCol",this.aCol),e.setAttribute("aEm",this.aEm),this.mat=new Te({uniforms:{uScale:{value:500},uSun:{value:new P(1,1,1)},uSunDir:{value:new P(0,1,0)},uAmb:{value:new P(.3,.3,.35)}},transparent:!0,depthWrite:!1,vertexShader:`#include <common>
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
        }`}),this.points=new Vs(e,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=15,t.add(this.points)}clear(){this.n=0}emit(t,e,n,s,r,a,o,c=.6,l=0){this.body!==t&&(this.body=t,this.n=0);let h=this.n;h>=ke?h=Math.floor(Math.random()*ke):this.n++,this.px[h]=e.x,this.py[h]=e.y,this.pz[h]=e.z,this.vx[h]=n.x,this.vy[h]=n.y,this.vz[h]=n.z,this.age[h]=0,this.life[h]=s,this.s0[h]=r,this.s1[h]=a,this.kind[h]=o,this.drag[h]=c,this.rise[h]=l}update(t,e,n,s,r,a){let o=this.n,c=0,l=this.aPos.array,h=this.aSize.array,d=this.aCol.array,f=this.aEm.array;for(let u=0;u<o;u++){if(this.age[u]+=t,this.age[u]>=this.life[u])continue;let g=Math.exp(-this.drag[u]*t);if(this.vx[u]*=g,this.vy[u]*=g,this.vz[u]*=g,this.rise[u]){let E=Math.hypot(this.px[u],this.py[u],this.pz[u]);this.vx[u]+=this.px[u]/E*this.rise[u]*t,this.vy[u]+=this.py[u]/E*this.rise[u]*t,this.vz[u]+=this.pz[u]/E*this.rise[u]*t}this.px[u]+=this.vx[u]*t,this.py[u]+=this.vy[u]*t,this.pz[u]+=this.vz[u]*t,c!==u&&(this.px[c]=this.px[u],this.py[c]=this.py[u],this.pz[c]=this.pz[u],this.vx[c]=this.vx[u],this.vy[c]=this.vy[u],this.vz[c]=this.vz[u],this.age[c]=this.age[u],this.life[c]=this.life[u],this.s0[c]=this.s0[u],this.s1[c]=this.s1[u],this.kind[c]=this.kind[u],this.drag[c]=this.drag[u],this.rise[c]=this.rise[u]);let v=this.age[c]/this.life[c];l[c*3]=this.px[c]-e.x,l[c*3+1]=this.py[c]-e.y,l[c*3+2]=this.pz[c]-e.z,h[c]=this.s0[c]+(this.s1[c]-this.s0[c])*Math.sqrt(v);let m=this.kind[c],p,x,M,y,I=0;if(m===0)p=x=M=.92,y=(1-v)*Math.min(1,v*8)*.55;else if(m===1){let E=Math.max(0,1-v*2.5);p=1,x=.55+.35*E,M=.2+.5*E,I=Math.max(0,1-v*3),y=(1-v)*.8,v>.3&&(p=x=M=.72)}else m===2?(p=.62,x=.52,M=.42,y=(1-v)*Math.min(1,v*5)*.5):m===3?(p=1,x=.5,M=.2,I=1,y=(1-v)*.7):(p=.3,x=.29,M=.27,y=(1-v)*.55);d[c*4]=p,d[c*4+1]=x,d[c*4+2]=M,d[c*4+3]=y,f[c]=I,c++}this.n=c,this.points.geometry.setDrawRange(0,c),this.aPos.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aEm.needsUpdate=!0,this.mat.uniforms.uSun.value.copy(n),this.mat.uniforms.uAmb.value.copy(s),this.mat.uniforms.uScale.value=a}};var yo=class{constructor(){this.root=new Dt;let t=new Xt({color:15658730,roughness:.75}),e=new Xt({color:9277846,roughness:.6,metalness:.3}),n=new Xt({color:2763566,roughness:.6}),s=new Xt({color:16762475,roughness:.05,metalness:1}),r=new Xt({color:2772890,roughness:.6}),a=new Xt({color:12597547,roughness:.6}),o=(u,g,v,m,p,x)=>{let M=new Vt(g,v);return M.position.set(m,p,x),M.castShadow=!0,M.receiveShadow=!0,u.add(M),M},c=new Dt;this.root.add(c),this.body=c,o(c,new Ur(.27,.42,6,16),t,0,1.22,0),o(c,new we(.46,.2,.08),e,0,1.3,.26);for(let u=0;u<3;u++)o(c,new we(.06,.04,.02),[a,r,n][u],-.12+u*.12,1.32,.31);o(c,new we(.56,.7,.3),t,0,1.28,-.3),o(c,new we(.5,.12,.28),e,0,1.68,-.3);let l=new Dt;l.position.set(-.29,1.42,.02),l.rotation.y=-Math.PI/2,c.add(l),o(l,new Zi(.14,.085),new Xt({color:27214,side:Le}),0,0,.001),o(l,new to(.026,16),new Xt({color:16001601,side:Le}),-.008,0,.002);let h=new Dt;h.position.set(0,1.72,.02),c.add(h),o(h,new Pe(.2,24,18),t,0,.08,0);let d=o(h,new Pe(.175,24,16,-Math.PI*.42,Math.PI*.84,Math.PI*.22,Math.PI*.5),s,0,.09,.04);d.rotation.y=0,o(h,new qs(.17,.03,8,24),e,0,-.08,0).rotation.x=Math.PI/2;let f=(u,g)=>new Ur(g,u,4,12);this.arms=[],this.legs=[];for(let u of[-1,1]){let g=new Dt;g.position.set(u*.36,1.5,0),c.add(g);let v=o(g,f(.26,.085),t,0,-.2,0),m=new Dt;m.position.set(0,-.4,0),g.add(m),o(m,f(.24,.075),t,0,-.17,0),o(m,new Pe(.075,12,10),e,0,-.38,0),v.visible=!0,this.arms.push({sh:g,el:m});let p=new Dt;p.position.set(u*.14,.92,0),c.add(p),o(p,f(.3,.11),t,0,-.22,0);let x=new Dt;x.position.set(0,-.45,0),p.add(x),o(x,f(.28,.095),t,0,-.2,0),o(x,new we(.17,.12,.3),n,0,-.43,.05),this.legs.push({hip:p,kn:x})}this.phase=0}animate(t,e,n,s){let r=s?4:7;this.phase+=t*e*r*.5;let a=Math.sin(this.phase)*Math.min(1,e/2)*(s?.45:.75);for(let o=0;o<2;o++){let c=o?1:-1;this.legs[o].hip.rotation.x=n?-.35:a*c,this.legs[o].kn.rotation.x=n?.6:Math.max(0,-a*c)*.9+.05,this.arms[o].sh.rotation.x=n?-.5:-a*c*.8,this.arms[o].sh.rotation.z=c*.18,this.arms[o].el.rotation.x=-.35}this.body.position.y=s?Math.abs(Math.sin(this.phase))*.06*Math.min(1,e):0}};function Fd(i="bd"){let t=new Dt,e=new Vt(new Jt(.02,.02,2.2,8),new Xt({color:13421772,metalness:.8,roughness:.3}));e.position.y=1.1,e.castShadow=!0,t.add(e);let n=document.createElement("canvas");n.width=300,n.height=180;let s=n.getContext("2d");i==="bd"?(s.fillStyle="#006a4e",s.fillRect(0,0,300,180),s.fillStyle="#f42a41",s.beginPath(),s.arc(135,90,60,0,Math.PI*2),s.fill()):(s.fillStyle="#16243f",s.fillRect(0,0,300,180),s.strokeStyle="#f0b429",s.lineWidth=10,s.beginPath(),s.ellipse(150,90,90,34,-.4,0,Math.PI*2),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(150,90,22,0,Math.PI*2),s.fill());let r=new mn(n);r.colorSpace=Se;let a=new Zi(1,.6,10,4),o=a.attributes.position;for(let h=0;h<o.count;h++){let d=o.getX(h);o.setZ(h,Math.sin(d*5)*.03)}let c=new Vt(a,new Xt({map:r,side:Le,roughness:.8}));c.position.set(.52,1.85,0),c.castShadow=!0,t.add(c);let l=new Vt(new Jt(.01,.01,1.05,6),e.material);return l.rotation.z=Math.PI/2,l.position.set(.52,2.15,0),t.add(l),t}var Mo=class{constructor(){this.group=new Dt;let t=new eo(1,1),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=.75+.5*Math.abs(Math.sin(n*12.9898)*43758.5453%1);e.setXYZ(n,e.getX(n)*s,e.getY(n)*s*.7,e.getZ(n)*s)}t.computeVertexNormals(),this.mat=new Xt({color:7829367,roughness:.95,flatShading:!0}),this.mesh=new ks(t,this.mat,260),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.count=0,this.group.add(this.mesh),this.rocks=[]}rebuild(t,e,n,s){this.mat.color.setRGB(s[0],s[1],s[2]);let r=t.R,a=[],o=new P(e.x,e.y,e.z).normalize(),c=new P(0,1,0).cross(o);c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize();let l=o.clone().cross(c),h=9,d=Math.round(e.x*r/h),f=Math.round(e.y*r/h),u=Math.round(e.z*r/h);for(let g=-14;g<=14;g++)for(let v=-14;v<=14;v++){let m=c.clone().multiplyScalar(g*h).add(l.clone().multiplyScalar(v*h)),p=e.x*r+m.x,x=e.y*r+m.y,M=e.z*r+m.z,y=Nn(Math.round(p/h),Math.round(x/h),Math.round(M/h),t.R|0);if(y>.32||a.length>=260)continue;let I=(Nn(Math.round(p/h),1,Math.round(M/h),7)-.5)*h,E=(Nn(Math.round(x/h),2,Math.round(p/h),9)-.5)*h,C=new P(p,x,M).add(c.clone().multiplyScalar(I)).add(l.clone().multiplyScalar(E)).clone().normalize(),S=n(C),b=.12+Math.pow(Nn(g+d,v+u,f,3),3)*1.1;a.push({dir:C,r:r+S-b*.25,size:b,rot:y*40})}this.rocks=a,this.mesh.count=a.length}place(t){let e=new Qt,n=new Ee,s=new P,r=new P,a=new P(0,1,0);this.rocks.forEach((o,c)=>{r.set(o.dir.x*o.r-t.x,o.dir.y*o.r-t.y,o.dir.z*o.r-t.z),n.setFromUnitVectors(a,new P(o.dir.x,o.dir.y,o.dir.z)),n.multiply(new Ee().setFromAxisAngle(a,o.rot)),s.set(o.size,o.size,o.size),e.compose(r,n,s),this.mesh.setMatrixAt(c,e)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.computeBoundingSphere()}};function f_(){let e=document.createElement("canvas");e.width=1024,e.height=512;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,512/2);s.addColorStop(0,"#1d4f9c"),s.addColorStop(1,"#3d8be0"),n.fillStyle=s,n.fillRect(0,0,1024,512/2);let r=n.createLinearGradient(0,512/2,0,512);r.addColorStop(0,"#a0682e"),r.addColorStop(1,"#5a3512"),n.fillStyle=r,n.fillRect(0,512/2,1024,512/2),n.strokeStyle="#fff",n.lineWidth=4,n.beginPath(),n.moveTo(0,512/2),n.lineTo(1024,512/2),n.stroke(),n.lineWidth=2,n.fillStyle="#fff",n.font="bold 18px Arial",n.textAlign="center",n.textBaseline="middle";for(let c=-80;c<=80;c+=10){if(!c)continue;let l=512/2-c/90*512/2;for(let h=0;h<8;h++){let d=(h+.5)*1024/8;n.beginPath(),n.moveTo(d-(c%30?18:34),l),n.lineTo(d+(c%30?18:34),l),n.stroke(),c%30===0&&n.fillText(String(Math.abs(c)),d+52,l)}}let a={0:"W",.25:"S",.5:"E",.75:"N"};for(let c=0;c<360;c+=15){let h=c/360*1024;n.globalAlpha=c%45?.35:.7,n.beginPath(),n.moveTo(h,0),n.lineTo(h,512),n.stroke(),n.globalAlpha=1}n.font="bold 34px Arial";for(let c in a){let l=c*1024;n.fillStyle="#ffd54f",n.fillText(a[c],l||1006,512/2-26),n.fillText(a[c],l||18,512/2-26)}let o=new mn(e);return o.colorSpace=Se,o.anisotropy=4,o}function p_(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.lineWidth=9,e.strokeStyle=i==="pro"||i==="retro"?"#d7f55a":"#56d6ff",e.translate(64,64),i==="pro"){e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,5,0,7),e.fillStyle=e.strokeStyle,e.fill();for(let s of[0,-Math.PI/2,Math.PI])e.beginPath(),e.moveTo(Math.cos(s)*26,Math.sin(s)*26),e.lineTo(Math.cos(s)*46,Math.sin(s)*46),e.stroke()}else if(i==="retro"){e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(-18,-18),e.lineTo(18,18),e.moveTo(18,-18),e.lineTo(-18,18),e.stroke();for(let s of[Math.PI/4,3*Math.PI/4,-Math.PI/2])e.beginPath(),e.moveTo(Math.cos(s)*26,Math.sin(s)*26),e.lineTo(Math.cos(s)*44,Math.sin(s)*44),e.stroke()}else e.beginPath(),e.arc(0,0,22,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(0,-22),e.lineTo(0,-46),e.stroke();let n=new mn(t);return n.colorSpace=Se,n}var bo=class{constructor(){this.scene=new Ji,this.camera=new Ge(30,1,.1,10),this.camera.position.set(0,0,3.9),this.camera.lookAt(0,0,0),this.ball=new Vt(new Pe(1,64,32),new Fs({map:f_()})),this.scene.add(this.ball),this.markers={};for(let t of["pro","retro","tgt"]){let e=new zs(new Ki({map:p_(t),depthTest:!1,transparent:!0}));e.scale.set(.42,.42,1),e.renderOrder=2,this.scene.add(e),this.markers[t]=e}this.qTmp=new Ee}update(t,e,n,s){let r=new P(e.x,e.y,e.z).normalize(),a=new P(0,1,0).addScaledVector(r,-r.y);a.lengthSq()<1e-6&&a.set(1,0,0).addScaledVector(r,-r.x),a.normalize();let o=new P().crossVectors(a,r).normalize(),c=a.clone().negate(),l=new Qt().makeBasis(o,r,c),h=new Ee().setFromRotationMatrix(l),d=t.clone().invert(),f=new Ee().setFromUnitVectors(new P(0,1,0),new P(0,0,1)),g=new Ee().setFromAxisAngle(new P(0,0,1),Math.PI).multiply(f).multiply(d);this.ball.quaternion.copy(g).multiply(h);let v=(m,p)=>{if(!p){m.visible=!1;return}let x=new P(p.x,p.y,p.z).normalize().applyQuaternion(g);m.visible=x.z>.05,m.position.copy(x.multiplyScalar(1.02))};v(this.markers.pro,n),v(this.markers.retro,n?{x:-n.x,y:-n.y,z:-n.z}:null),v(this.markers.tgt,s)}render(t,e){let n=t,s=n.getPixelRatio();n.setScissorTest(!0),n.setViewport(e.x,e.y,e.w,e.h),n.setScissor(e.x,e.y,e.w,e.h),n.clearDepth();let r=n.toneMapping;n.toneMapping=kn,n.render(this.scene,this.camera),n.toneMapping=r,n.setScissorTest(!1)}};var So=class{constructor(){this.ctx=null,this.enabled=!0,this.musicOn=!0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicOn?.22:0,this.musicGain.connect(this.master);let n=e.sampleRate*3,s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0),a=0;for(let l=0;l<n;l++){let h=Math.random()*2-1;a=(a+.02*h)/1.02,r[l]=a*3.5}this.brown=s;let o=e.createBuffer(1,n,e.sampleRate),c=o.getChannelData(0);for(let l=0;l<n;l++)c[l]=Math.random()*2-1;this.white=o,this.engSrc=this.loop(this.brown),this.engLP=e.createBiquadFilter(),this.engLP.type="lowpass",this.engLP.frequency.value=400,this.engGain=e.createGain(),this.engGain.gain.value=0,this.engSrc.connect(this.engLP),this.engLP.connect(this.engGain),this.engGain.connect(this.sfx),this.crackSrc=this.loop(this.white),this.crackBP=e.createBiquadFilter(),this.crackBP.type="bandpass",this.crackBP.frequency.value=1800,this.crackBP.Q.value=.6,this.crackGain=e.createGain(),this.crackGain.gain.value=0,this.crackSrc.connect(this.crackBP),this.crackBP.connect(this.crackGain),this.crackGain.connect(this.sfx),this.rumble=e.createOscillator(),this.rumble.type="sawtooth",this.rumble.frequency.value=38,this.rumLP=e.createBiquadFilter(),this.rumLP.type="lowpass",this.rumLP.frequency.value=90,this.rumGain=e.createGain(),this.rumGain.gain.value=0,this.rumble.connect(this.rumLP),this.rumLP.connect(this.rumGain),this.rumGain.connect(this.sfx),this.rumble.start(),this.windSrc=this.loop(this.white),this.windBP=e.createBiquadFilter(),this.windBP.type="bandpass",this.windBP.frequency.value=700,this.windBP.Q.value=.8,this.windGain=e.createGain(),this.windGain.gain.value=0,this.windSrc.connect(this.windBP),this.windBP.connect(this.windGain),this.windGain.connect(this.sfx),this.startMusic()}loop(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*2),e}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}setMusic(t){this.musicOn=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.22:0,this.ctx.currentTime,.5)}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=t.bigEngine?1:.45,s=1-t.pressure,r=t.thrust*(.25+.75*t.pressure)*n+t.thrust*s*.18;this.engGain.gain.setTargetAtTime(r*.9*t.near,e,.08),this.engLP.frequency.setTargetAtTime(200+1400*t.pressure*t.thrust+150*t.thrust,e,.1),this.crackGain.gain.setTargetAtTime(t.thrust*t.pressure*n*.25*t.near,e,.08),this.rumGain.gain.setTargetAtTime(t.thrust*n*(.35+.4*t.pressure)*t.near,e,.1),this.rumble.frequency.setTargetAtTime(32+10*t.thrust+Math.random()*3,e,.05);let a=Math.min(1,t.dynP/25e3)*.8+Math.min(1,t.heat/3e7)*.6;this.windGain.gain.setTargetAtTime(a*.6,e,.15),this.windBP.frequency.setTargetAtTime(400+Math.min(2500,t.speed*1.2),e,.2)}env(t,e,n,s){let r=this.ctx.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(e,r+n),t.gain.exponentialRampToValueAtTime(1e-4,r+n+s)}burst(t,e,n,s,r,a,o){if(!this.ctx)return;let c=this.ctx,l=c.createBufferSource();l.buffer=t;let h=c.createBiquadFilter();h.type=n,h.frequency.value=e,o&&h.frequency.exponentialRampToValueAtTime(o,c.currentTime+r+a);let d=c.createGain();this.env(d,s,r,a),l.connect(h),h.connect(d),d.connect(this.sfx),l.start(),l.stop(c.currentTime+r+a+.1)}tone(t,e,n,s="sine",r){if(!this.ctx)return;let a=this.ctx,o=a.createOscillator();o.type=s,o.frequency.value=t,r&&o.frequency.exponentialRampToValueAtTime(r,a.currentTime+n);let c=a.createGain();this.env(c,e,.005,n),o.connect(c),c.connect(this.sfx),o.start(),o.stop(a.currentTime+n+.05)}beep(t){this.tone(t?1320:880,.18,.18,"sine")}click(){this.tone(1800,.05,.04,"triangle")}clunk(){this.burst(this.brown,500,"lowpass",.9,.005,.5),this.tone(70,.6,.35,"sine",35),this.burst(this.white,3e3,"bandpass",.15,.002,.25)}pyro(){this.burst(this.white,2500,"bandpass",.5,.002,.18),this.tone(120,.3,.2,"square",60)}chute(){this.burst(this.white,400,"bandpass",.6,.05,1.2,1500)}thud(){this.tone(55,.8,.4,"sine",30),this.burst(this.brown,300,"lowpass",.7,.003,.5)}boom(){this.burst(this.brown,900,"lowpass",1.2,.01,2.5,80),this.tone(45,1,1.8,"sine",20),this.burst(this.white,2e3,"lowpass",.6,.005,1.2,200)}step(){this.burst(this.white,900,"bandpass",.12,.003,.09)}success(){[523,659,784,1046].forEach((t,e)=>setTimeout(()=>this.tone(t,.12,.35,"triangle"),e*120))}startMusic(){let t=this.ctx,e=t.createDelay(2);e.delayTime.value=.9;let n=t.createGain();n.gain.value=.45;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=1800,e.connect(n),n.connect(s),s.connect(e);let r=t.createGain();r.gain.value=1,r.connect(this.musicGain),e.connect(this.musicGain),this.musicOut=r,this.musicDelay=e;let a=[[220,261.6,329.6,493.9],[174.6,261.6,349.2,440],[196,246.9,293.7,392],[164.8,246.9,329.6,415.3],[146.8,220,293.7,370]],o=0,c=()=>{if(!this.ctx)return;let l=a[o++%a.length],h=t.currentTime;for(let f of l)for(let u of[-3,3]){let g=t.createOscillator();g.type="triangle",g.frequency.value=f/2,g.detune.value=u;let v=t.createGain();v.gain.setValueAtTime(1e-4,h),v.gain.exponentialRampToValueAtTime(.05,h+3.5),v.gain.exponentialRampToValueAtTime(1e-4,h+11),g.connect(v),v.connect(r),v.connect(e),g.start(h),g.stop(h+11.5)}let d=l[Math.floor(Math.random()*4)]*2;setTimeout(()=>{if(!this.ctx)return;let f=t.createOscillator();f.type="sine",f.frequency.value=d;let u=t.createGain();this.env(u,.04,.02,2.5),f.connect(u),u.connect(e),u.connect(r),f.start(),f.stop(t.currentTime+2.6)},3e3+Math.random()*3e3),setTimeout(c,8e3)};c()}};var Bd={title:"ORBIT VOYAGER",subtitle:"Explore the Solar System",newLaunch:"New Launch",continue:"Continue",explorerLog:"Explorer Log",settings:"Settings",language:"Language",graphics:"Graphics",low:"Low",medium:"Medium",high:"High",sound:"Sound",music:"Music",on:"On",off:"Off",fuel:"Fuel",realistic:"Realistic",unlimited:"Unlimited",flag:"Flag",flagBD:"Bangladesh",flagOV:"Orbit Voyager",close:"Close",altitude:"ALT",speed:"SPD",vspeed:"V/S",apoapsis:"AP",periapsis:"PE",orbit:"ORB",surface:"SRF",time:"T+",gforce:"G",deltaV:"\u0394v",throttle:"THR",stage:"STAGE",warp:"WARP",body:"SOI",eta:"ETA",inclination:"INC",heat:"HEAT",act_launch:"LAUNCH",act_boosters:"Boosters",act_core:"Stage 1",act_les:"Escape tower",act_fairing:"Adapter",act_upper:"Stage 2",act_lander:"Lander",act_chutes:"Parachute",autopilot:"Autopilot",ap_launchOrbit:"Launch to orbit",ap_launchOrbitD:"Countdown, gravity turn and circular orbit",ap_takeoff:"Take off to orbit",ap_takeoffD:"Lift off and reach low orbit",ap_circ:"Circularize",ap_circD:"Make the orbit circular at the next apsis",ap_goto:"Travel to\u2026",ap_gotoD:"Plan and fly a transfer to another world",ap_land:"Land here",ap_landD:"Deorbit and land with the lander",ap_home:"Return to Earth",ap_homeD:"Fly home and land with the capsule",ap_cancel:"Cancel autopilot",ap_off:"Manual control",ap_ascent:"Ascending to orbit",ap_depart:"Departure burn",ap_cruise:"Cruising",ap_capture:"Orbit insertion",ap_landmsg:"Landing",ap_planned:"Trajectory to {to} planned \xB7 \u0394v {dv} m/s",ap_orbit_reached:"Orbit reached!",ap_arrived:"Arrived in orbit",ap_landed:"Touchdown!",ap_no_fuel:"Out of fuel!",ap_fail:"No trajectory found",ap_need_orbit:"Need a stable orbit first",ap_cant_land:"Cannot land on a gas giant",ap_done:"Done",pickTarget:"Choose destination",travelTime:"Travel",needDv:"Needs about",available:"Available",days:"d",hours:"h",liftoff:"LIFTOFF!",soiIn:"Entering {body}",soiOut:"Leaving {body}",crash:"Vehicle destroyed",landedOn:"Landed on {body}",splash:"Splashdown!",sep:"Separation: {part}",chutesOut:"Parachutes deployed",maxq:"Max-Q",eva:"EVA",board:"Board",plantFlag:"Plant flag",sample:"Collect sample",jump:"Jump",flagPlanted:"Flag planted on {body}!",sampleGot:"Sample collected ({n})",map:"Map",camera:"Camera",cam_chase:"Chase",cam_free:"Orbit",cam_onboard:"Onboard",focus:"Focus",setTarget:"Fly here",paused:"Paused",resume:"Resume",revert:"Revert to launch",mainMenu:"Main menu",visited:"Visited",orbited:"Orbit",landed:"Landed",flags:"Flags",samples:"Samples",notYet:"Not yet",sas_hold:"Hold",sas_pro:"Prograde",sas_retro:"Retrograde",sas_up:"Radial out",sas_down:"Radial in",sas_off:"Free",tipLook:"Drag to look around \xB7 pinch to zoom",tipLaunch:"Press LAUNCH or use Autopilot",loading:"Preparing launch site\u2026",failed:"Mission failed",tryAgain:"Try again",cut:"Cut",full:"Full",sun:"Sun",mercury:"Mercury",venus:"Venus",earth:"Earth",moon:"Moon",mars:"Mars",jupiter:"Jupiter",europa:"Europa",saturn:"Saturn",titan:"Titan",uranus:"Uranus",neptune:"Neptune",km:"km",m:"m",ms:"m/s",Mm:"Mm",Gm:"Gm",t:"t",orbitAround:"Orbiting {body}",landedAt:"On {body}",flyingAt:"Flying over {body}",record:"Recording length",secs:"sec"},m_={title:"\u0985\u09B0\u09AC\u09BF\u099F \u09AD\u09AF\u09BC\u09C7\u099C\u09BE\u09B0",subtitle:"\u09B8\u09CC\u09B0\u099C\u0997\u09CE \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09CB",newLaunch:"\u09A8\u09A4\u09C1\u09A8 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",continue:"\u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0993",explorerLog:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09B2\u0997",settings:"\u09B8\u09C7\u099F\u09BF\u0982\u09B8",language:"\u09AD\u09BE\u09B7\u09BE",graphics:"\u0997\u09CD\u09B0\u09BE\u09AB\u09BF\u0995\u09CD\u09B8",low:"\u0995\u09AE",medium:"\u09AE\u09BE\u099D\u09BE\u09B0\u09BF",high:"\u0989\u099A\u09CD\u099A",sound:"\u09B8\u09BE\u0989\u09A8\u09CD\u09A1",music:"\u09AE\u09BF\u0989\u099C\u09BF\u0995",on:"\u099A\u09BE\u09B2\u09C1",off:"\u09AC\u09A8\u09CD\u09A7",fuel:"\u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF",realistic:"\u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09B8\u09AE\u09CD\u09AE\u09A4",unlimited:"\u0985\u09B8\u09C0\u09AE",flag:"\u09AA\u09A4\u09BE\u0995\u09BE",flagBD:"\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6",flagOV:"\u0985\u09B0\u09AC\u09BF\u099F \u09AD\u09AF\u09BC\u09C7\u099C\u09BE\u09B0",close:"\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09CB",altitude:"\u0989\u099A\u09CD\u099A\u09A4\u09BE",speed:"\u0997\u09A4\u09BF",vspeed:"\u0989\u09B2\u09CD\u09B2\u09AE\u09CD\u09AC",apoapsis:"\u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A",periapsis:"\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8",orbit:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5",surface:"\u09AD\u09C2\u09AE\u09BF",time:"\u09B8\u09AE\u09AF\u09BC",gforce:"G",deltaV:"\u0394v",throttle:"\u09A5\u09CD\u09B0\u099F\u09B2",stage:"\u09B8\u09CD\u099F\u09C7\u099C",warp:"\u09B8\u09AE\u09AF\u09BC \u09A6\u09CD\u09B0\u09C1\u09A4",body:"\u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8",eta:"\u09AC\u09BE\u0995\u09BF",inclination:"\u09A2\u09BE\u09B2",heat:"\u09A4\u09BE\u09AA",act_launch:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",act_boosters:"\u09AC\u09C1\u09B8\u09CD\u099F\u09BE\u09B0",act_core:"\u09B8\u09CD\u099F\u09C7\u099C \u09E7",act_les:"\u098F\u09B8\u09CD\u0995\u09C7\u09AA \u099F\u09BE\u0993\u09AF\u09BC\u09BE\u09B0",act_fairing:"\u0985\u09CD\u09AF\u09BE\u09A1\u09BE\u09AA\u09CD\u099F\u09BE\u09B0",act_upper:"\u09B8\u09CD\u099F\u09C7\u099C \u09E8",act_lander:"\u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0",act_chutes:"\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09B8\u09CD\u09AF\u09C1\u099F",autopilot:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F",ap_launchOrbit:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",ap_launchOrbitD:"\u0995\u09BE\u0989\u09A8\u09CD\u099F\u09A1\u09BE\u0989\u09A8, \u09AC\u09BE\u0981\u0995 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u0993 \u09AC\u09C3\u09A4\u09CD\u09A4\u09BE\u0995\u09BE\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5",ap_takeoff:"\u0989\u09A1\u09BC\u09C7 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AF\u09BE\u0993",ap_takeoffD:"\u09AD\u09C2\u09AE\u09BF \u099B\u09C7\u09A1\u09BC\u09C7 \u09A8\u09BF\u099A\u09C1 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09BE\u0993",ap_circ:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u0997\u09CB\u09B2 \u0995\u09B0\u09CB",ap_circD:"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A/\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09AC\u09BF\u09A8\u09CD\u09A6\u09C1\u09A4\u09C7 \u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u09AC\u09C3\u09A4\u09CD\u09A4\u09BE\u0995\u09BE\u09B0 \u0995\u09B0\u09CB",ap_goto:"\u0985\u09A8\u09CD\u09AF \u0997\u09CD\u09B0\u09B9\u09C7 \u09AF\u09BE\u0993\u2026",ap_gotoD:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE\u09AA\u09A5 \u09B9\u09BF\u09B8\u09BE\u09AC \u0995\u09B0\u09C7 \u0985\u09A8\u09CD\u09AF \u0997\u09CD\u09B0\u09B9\u09C7 \u0989\u09A1\u09BC\u09C7 \u09AF\u09BE\u0993",ap_land:"\u098F\u0996\u09BE\u09A8\u09C7 \u09A8\u09BE\u09AE\u09CB",ap_landD:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u099B\u09C7\u09A1\u09BC\u09C7 \u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3",ap_home:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09A4\u09C7 \u09AB\u09C7\u09B0\u09CB",ap_homeD:"\u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09BF\u09B0\u09C7 \u0995\u09CD\u09AF\u09BE\u09AA\u09B8\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BE\u09AE\u09CB",ap_cancel:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u09AC\u09A8\u09CD\u09A7",ap_off:"\u09A8\u09BF\u099C\u09C7 \u099A\u09BE\u09B2\u09BE\u0993",ap_ascent:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7\u09B0 \u09A6\u09BF\u0995\u09C7 \u0989\u09A0\u099B\u09C7",ap_depart:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE \u09B6\u09C1\u09B0\u09C1\u09B0 \u0987\u099E\u09CD\u099C\u09BF\u09A8 \u099A\u09B2\u099B\u09C7",ap_cruise:"\u09AE\u09B9\u09BE\u0995\u09BE\u09B6\u09C7 \u09AF\u09BE\u09A4\u09CD\u09B0\u09BE \u099A\u09B2\u099B\u09C7",ap_capture:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CD\u09B0\u09AC\u09C7\u09B6",ap_landmsg:"\u0985\u09AC\u09A4\u09B0\u09A3 \u099A\u09B2\u099B\u09C7",ap_planned:"{to}-\u098F\u09B0 \u09AA\u09A5 \u09A4\u09C8\u09B0\u09BF \xB7 \u0394v {dv} \u09AE\u09BF/\u09B8\u09C7",ap_orbit_reached:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7!",ap_arrived:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF\u09C7\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7",ap_landed:"\u09A8\u09BF\u09B0\u09BE\u09AA\u09A6\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3!",ap_no_fuel:"\u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u09B6\u09C7\u09B7!",ap_fail:"\u0995\u09CB\u09A8\u09CB \u09AA\u09A5 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF",ap_need_orbit:"\u0986\u0997\u09C7 \u09B8\u09CD\u09A5\u09BF\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u09A6\u09B0\u0995\u09BE\u09B0",ap_cant_land:"\u0997\u09CD\u09AF\u09BE\u09B8\u09C0\u09AF\u09BC \u0997\u09CD\u09B0\u09B9\u09C7 \u09A8\u09BE\u09AE\u09BE \u09AF\u09BE\u09AF\u09BC \u09A8\u09BE",ap_done:"\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8",pickTarget:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF \u09AC\u09C7\u099B\u09C7 \u09A8\u09BE\u0993",travelTime:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE",needDv:"\u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC",available:"\u0986\u099B\u09C7",days:"\u09A6\u09BF\u09A8",hours:"\u0998",liftoff:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3!",soiIn:"{body}-\u098F\u09B0 \u09AE\u09B9\u09BE\u0995\u09B0\u09CD\u09B7\u09C7 \u09AA\u09CD\u09B0\u09AC\u09C7\u09B6",soiOut:"{body} \u099B\u09C7\u09A1\u09BC\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7",crash:"\u09AF\u09BE\u09A8 \u09A7\u09CD\u09AC\u0982\u09B8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7",landedOn:"{body}-\u098F \u0985\u09AC\u09A4\u09B0\u09A3",splash:"\u09B8\u09BE\u0997\u09B0\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3!",sep:"\u09AC\u09BF\u099A\u09CD\u099B\u09BF\u09A8\u09CD\u09A8: {part}",chutesOut:"\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09B8\u09CD\u09AF\u09C1\u099F \u0996\u09C1\u09B2\u09C7\u099B\u09C7",maxq:"\u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A \u099A\u09BE\u09AA",eva:"\u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09BE\u0993",board:"\u09AF\u09BE\u09A8\u09C7 \u0993\u09A0\u09CB",plantFlag:"\u09AA\u09A4\u09BE\u0995\u09BE \u0997\u09BE\u09A1\u09BC\u09CB",sample:"\u09A8\u09AE\u09C1\u09A8\u09BE \u09A8\u09BE\u0993",jump:"\u09B2\u09BE\u09AB",flagPlanted:"{body}-\u098F \u09AA\u09A4\u09BE\u0995\u09BE \u0997\u09BE\u09A1\u09BC\u09BE \u09B9\u09B2\u09CB!",sampleGot:"\u09A8\u09AE\u09C1\u09A8\u09BE \u09B8\u0982\u0997\u09CD\u09B0\u09B9 ({n})",map:"\u09AE\u09CD\u09AF\u09BE\u09AA",camera:"\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE",cam_chase:"\u09AA\u09C7\u099B\u09A8 \u09A5\u09C7\u0995\u09C7",cam_free:"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6",cam_onboard:"\u09AF\u09BE\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7",focus:"\u09AB\u09CB\u0995\u09BE\u09B8",setTarget:"\u098F\u0996\u09BE\u09A8\u09C7 \u09AF\u09BE\u0993",paused:"\u09AC\u09BF\u09B0\u09A4\u09BF",resume:"\u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0993",revert:"\u0986\u09AC\u09BE\u09B0 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",mainMenu:"\u09AE\u09C2\u09B2 \u09AE\u09C7\u09A8\u09C1",visited:"\u0997\u09BF\u09AF\u09BC\u09C7\u099B\u09BF",orbited:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5",landed:"\u0985\u09AC\u09A4\u09B0\u09A3",flags:"\u09AA\u09A4\u09BE\u0995\u09BE",samples:"\u09A8\u09AE\u09C1\u09A8\u09BE",notYet:"\u098F\u0996\u09A8\u09CB \u09A8\u09BE",sas_hold:"\u09B8\u09CD\u09A5\u09BF\u09B0",sas_pro:"\u09B8\u09BE\u09AE\u09A8\u09C7",sas_retro:"\u09AA\u09C7\u099B\u09A8\u09C7",sas_up:"\u0989\u09AA\u09B0\u09C7",sas_down:"\u09A8\u09BF\u099A\u09C7",sas_off:"\u09AE\u09C1\u0995\u09CD\u09A4",tipLook:"\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6 \u09A6\u09C7\u0996\u09CB \xB7 \u09A6\u09C1\u0987 \u0986\u0999\u09C1\u09B2\u09C7 \u099C\u09C1\u09AE",tipLaunch:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3 \u099A\u09BE\u09AA\u09CB \u0985\u09A5\u09AC\u09BE \u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09CB",loading:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3 \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 \u09B9\u099A\u09CD\u099B\u09C7\u2026",failed:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09AC\u09CD\u09AF\u09B0\u09CD\u09A5",tryAgain:"\u0986\u09AC\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE",cut:"\u09AC\u09A8\u09CD\u09A7",full:"\u09AA\u09C2\u09B0\u09CD\u09A3",sun:"\u09B8\u09C2\u09B0\u09CD\u09AF",mercury:"\u09AC\u09C1\u09A7",venus:"\u09B6\u09C1\u0995\u09CD\u09B0",earth:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0",moon:"\u099A\u09BE\u0981\u09A6",mars:"\u09AE\u0999\u09CD\u0997\u09B2",jupiter:"\u09AC\u09C3\u09B9\u09B8\u09CD\u09AA\u09A4\u09BF",europa:"\u0987\u0989\u09B0\u09CB\u09AA\u09BE",saturn:"\u09B6\u09A8\u09BF",titan:"\u099F\u09BE\u0987\u099F\u09BE\u09A8",uranus:"\u0987\u0989\u09B0\u09C7\u09A8\u09BE\u09B8",neptune:"\u09A8\u09C7\u09AA\u099A\u09C1\u09A8",km:"\u0995\u09BF\u09AE\u09BF",m:"\u09AE\u09BF",ms:"\u09AE\u09BF/\u09B8\u09C7",Mm:"\u09AE\u09C7\u0997\u09BE\u09AE\u09BF",Gm:"\u0997\u09BF\u0997\u09BE\u09AE\u09BF",t:"\u099F\u09A8",orbitAround:"{body}-\u098F\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7",landedAt:"{body}-\u098F\u09B0 \u09AE\u09BE\u099F\u09BF\u09A4\u09C7",flyingAt:"{body}-\u098F\u09B0 \u0989\u09AA\u09B0 \u09A6\u09BF\u09AF\u09BC\u09C7",record:"\u09B0\u09C7\u0995\u09B0\u09CD\u09A1 \u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF",secs:"\u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1"},Od={en:Bd,bn:m_},js="en";try{js=localStorage.getItem("ov_lang")||"en"}catch{}var zd=[];function Eo(){return js}function wo(i){js=i;try{localStorage.setItem("ov_lang",i)}catch{}document.documentElement.lang=i,document.body.classList.toggle("bn",i==="bn");for(let t of zd)t(i)}function kd(i){zd.push(i)}var g_="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF";function qe(i){return js==="bn"?String(i).replace(/[0-9]/g,t=>g_[t]):String(i)}function at(i,t){let e=Od[js]&&Od[js][i]||Bd[i]||i;if(t)for(let n in t){let s=t[n];(n==="body"||n==="to"||n==="part")&&(s=at(s)),e=e.replace(`{${n}}`,typeof s=="number"?qe(s):s)}return e}function To(i=document){i.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=at(t.dataset.i18n)})}var ct=i=>document.getElementById(i),Hd=136e8,Ce=Object.assign({gfx:"medium",sound:!0,music:!0,fuel:"realistic",flag:"bd"},Io("ov_settings")||{});function Io(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}function qr(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}var Fn=Object.assign({bodies:{},flags:[]},Io("ov_log")||{}),v_=ct("gl"),Xe=new qa({canvas:v_,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});Xe.outputColorSpace=Se;Xe.toneMapping=Wl;Xe.toneMappingExposure=1;Xe.shadowMap.enabled=!0;Xe.shadowMap.type=Hl;Xe.autoClear=!1;var ye=new Ji;ye.background=new It(0);var Ke=new Ge(60,1,.25,3e13);ye.add(Ke);var sn=new oo(16777215,3);sn.castShadow=!0;sn.shadow.bias=-4e-4;sn.shadow.normalBias=.05;ye.add(sn);ye.add(sn.target);var kr=new so(8952251,4469538,.3);ye.add(kr);function Yd(){let i=window.devicePixelRatio||1,t=Ce.gfx;Xe.setPixelRatio(t==="low"?Math.min(i,.8):t==="medium"?Math.min(i,1.25):Math.min(i,2));let e=t==="low"?512:t==="medium"?1024:2048;sn.shadow.mapSize.set(e,e),sn.shadow.map&&(sn.shadow.map.dispose(),sn.shadow.map=null),sn.castShadow=t!=="low",wh&&wh.setPixelRatio(Xe.getPixelRatio());for(let n of Rh||[])n.sky&&(n.sky.material.uniforms.uSamples.value=t==="low"?6:t==="medium"?9:12);Ah()}function Ah(){let i=window.innerWidth,t=window.innerHeight;Xe.setSize(i,t,!1),Ke.aspect=i/t,Ke.updateProjectionMatrix()}window.addEventListener("resize",Ah);var x_=new Bs(Xe);function Ao(i,t,e){let n=new Ji,s=new Te({side:Ne,uniforms:{a:{value:new It(i)},b:{value:new It(t)},c:{value:new It(e)}},vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 a,b,c; varying vec3 p; void main(){ float y=p.y; vec3 col = y>0.0 ? mix(b,a,pow(y,0.5)) : mix(b,c,pow(-y,0.4)); gl_FragColor=vec4(col,1.0);}"});return n.add(new Vt(new Pe(10,32,16),s)),x_.fromScene(n,.02).texture}var $d={day:Ao(6000600,14214901,6116422),space:Ao(131846,724242,131587),mars:Ao(13214332,15255968,7030320),dusk:Ao(2373214,15968357,2958366)};ye.environment=$d.space;var Rh=mi.map(i=>new go(i,ye)),Xr={};for(let i of Rh)Xr[i.body.id]=i;var wh=new vo(ye),rn=new zr;ye.add(rn.root);var er=new xo;ye.add(er.group);var Yn=new _o(ye),Fi=new yo;Fi.root.visible=!1;ye.add(Fi.root);var Gr=new Mo;ye.add(Gr.group);var Zd=new bo,bt=new So;bt.enabled=Ce.sound;bt.musicOn=Ce.music;var Co=[],ss=[],Lo=new Dt;ye.add(Lo);Yd();var U={t:0,warp:1,warpEff:1,veh:new es,mode:"menu",view:"flight",paused:!1,countdown:null,sas:"hold",joy:{x:0,y:0,on:!1},roll:0,throttleUI:0,launched:!1,failed:!1,notify(i,t){ln(at(i,t))},startCountdown(){this.countdown===null&&this.veh.onPad&&!this.veh.parts.core.lit&&(this.countdown=10,this.lastBeep=11)},visit(i,t){Th(i,t)},manualControl(i){M_(i)},afterStep(){b_()}};U.ap=new ns(U);U.veh.unlimitedFuel=Ce.fuel==="unlimited";function Th(i,t){let e=Fn.bodies[i]||(Fn.bodies[i]={visited:!1,orbit:!1,landed:!1,samples:0}),n=e[t];return t==="samples"?e.samples++:e[t]=!0,t==="visited"&&!n&&(e.visited=!0),(t==="landed"||t==="orbit")&&(e.visited=!0),qr("ov_log",Fn),!n}var ft={mode:"free",yaw:2.4,pitch:.12,dist:120,mapYaw:.5,mapPitch:.6,mapDist:4e6,mapFocus:null,selected:null},De={x:0,y:0,z:0};function rs(i){let t=_.norm(i),e=_.sub({x:0,y:1,z:0},_.scale(t,t.y));_.len(e)<1e-6&&(e=_.sub({x:1,y:0,z:0},_.scale(t,t.x))),e=_.norm(e);let n=_.norm(_.cross(e,t));return{U:t,N:e,E:n}}function __(){let i=U.veh,t=i.forward(),e=Math.max(i.stackHeight(),4),n=ze(i.body,U.t);return _.add(_.add(n,i.r),_.scale(t,e*.45))}var ir=ct("touch"),vi=new Map,nr=null;ir.addEventListener("pointerdown",i=>{if(bt.init(),vi.set(i.pointerId,{x:i.clientX,y:i.clientY}),ir.setPointerCapture(i.pointerId),vi.size===2){let[t,e]=[...vi.values()];nr={d:Math.hypot(t.x-e.x,t.y-e.y),dist:U.view==="map"?ft.mapDist:ft.dist}}});ir.addEventListener("pointermove",i=>{let t=vi.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,vi.size===1)U.view==="map"?(ft.mapYaw-=e*.006,ft.mapPitch=Math.max(-1.45,Math.min(1.45,ft.mapPitch+n*.006))):(ft.yaw-=e*.006,ft.pitch=Math.max(-1.4,Math.min(1.45,ft.pitch+n*.006)));else if(vi.size===2&&nr){let[s,r]=[...vi.values()],a=Math.hypot(s.x-r.x,s.y-r.y),o=nr.d/Math.max(a,1);U.view==="map"?ft.mapDist=Math.max(Qd(),Math.min(4e12,nr.dist*o)):ft.dist=Math.max(Kd(),Math.min(2e7,nr.dist*o))}});var Jd=i=>{vi.delete(i.pointerId),vi.size<2&&(nr=null)};ir.addEventListener("pointerup",Jd);ir.addEventListener("pointercancel",Jd);ir.addEventListener("wheel",i=>{let t=Math.exp(i.deltaY*.0015);U.view==="map"?ft.mapDist=Math.max(Qd(),Math.min(4e12,ft.mapDist*t)):ft.dist=Math.max(Kd(),Math.min(2e7,ft.dist*t))},{passive:!0});function Kd(){return U.mode==="eva"?3:8}function Qd(){return(ft.mapFocus||U.veh.body).R*1.6}function jd(i,t){let e=i.querySelector(".stick"),n=null,s=a=>{let o=i.getBoundingClientRect(),c=(a.clientX-(o.left+o.width/2))/(o.width/2),l=(a.clientY-(o.top+o.height/2))/(o.height/2),h=Math.hypot(c,l);h>1&&(c/=h,l/=h),e.style.transform=`translate(${c*75}%, ${l*75}%)`,t(c,l,!0)};i.addEventListener("pointerdown",a=>{bt.init(),n=a.pointerId,i.setPointerCapture(n),s(a)}),i.addEventListener("pointermove",a=>{a.pointerId===n&&s(a)});let r=a=>{a.pointerId===n&&(n=null,e.style.transform="",t(0,0,!1))};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}jd(ct("joy"),(i,t,e)=>{U.joy={x:i,y:t,on:e}});var Wr={x:0,y:0,on:!1};jd(ct("evaJoy"),(i,t,e)=>{Wr.x=i,Wr.y=t,Wr.on=e});function tf(i,t,e){i.addEventListener("pointerdown",s=>{bt.init(),i.classList.add("down"),t(),i.setPointerCapture(s.pointerId)});let n=()=>{i.classList.remove("down"),e&&e()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}tf(ct("rollL"),()=>{U.roll=-1},()=>{U.roll=0});tf(ct("rollR"),()=>{U.roll=1},()=>{U.roll=0});(()=>{let i=ct("thr"),t=null,e=n=>{let s=i.getBoundingClientRect(),r=1-(n.clientY-s.top)/s.height;Ch(Math.max(0,Math.min(1,r)))};i.addEventListener("pointerdown",n=>{bt.init(),t=n.pointerId,i.setPointerCapture(t),e(n)}),i.addEventListener("pointermove",n=>{n.pointerId===t&&e(n)}),i.addEventListener("pointerup",()=>{t=null})})();function Ch(i){U.throttleUI=i,!U.ap.active()&&(U.veh.throttle=U.veh.onPad&&!U.veh.parts.core.lit?0:i)}ct("thrCut").onclick=()=>{bt.click(),U.ap.active()&&U.ap.stop(),Ch(0)};ct("thrFull").onclick=()=>{bt.click(),Ch(1)};ct("stageBtn").onclick=()=>{bt.init(),bt.click();let i=U.veh;if(!U.failed){if(i.onPad&&!i.parts.core.lit){U.startCountdown();return}i.stage()}};ct("wUp").onclick=()=>{bt.click();let i=qn.indexOf(U.warp);U.warp=qn[Math.min(qn.length-1,i+1)]};ct("wDown").onclick=()=>{bt.click();let i=qn.indexOf(U.warp);U.warp=qn[Math.max(0,i-1)]};ct("bCam").onclick=()=>{bt.click();let i=["free","chase","onboard"];ft.mode=i[(i.indexOf(ft.mode)+1)%3],ln(at("cam_"+ft.mode)),ft.mode==="free"&&(ft.dist=Math.max(ft.dist,60))};ct("bMap").onclick=()=>{bt.click(),$r()};ct("bPause").onclick=()=>{bt.click(),af()};ct("bAP").onclick=()=>{bt.click(),D_()};var y_=["hold","pro","retro","up","down","off"];function Do(){let i=ct("sas");i.innerHTML="";for(let t of y_){let e=document.createElement("button");e.className="btn"+(U.sas===t?" on":""),e.textContent=at("sas_"+t),e.onclick=()=>{bt.click(),U.sas=t,U.ap.active()&&t!=="hold"&&U.ap.stop(),Do()},i.appendChild(e)}}function ln(i,t=""){let e=document.createElement("div");e.className="toast glass "+t,e.textContent=i;let n=ct("toasts");for(n.appendChild(e);n.children.length>3;)n.firstChild.remove();setTimeout(()=>e.remove(),3800)}function Hr(i){if(!isFinite(i))return"\u221E";let t=Math.abs(i),e;return t<1e4?e=`${i.toFixed(0)} ${at("m")}`:t<1e7?e=`${(i/1e3).toFixed(1)} ${at("km")}`:t<1e10?e=`${(i/1e6).toFixed(2)} ${at("Mm")}`:e=`${(i/1e9).toFixed(2)} ${at("Gm")}`,qe(e)}function xh(i){return qe(`${Math.abs(i)<100?i.toFixed(1):i.toFixed(0)} ${at("ms")}`)}function Vd(i){if(!isFinite(i))return"\u2014";i=Math.max(0,i);let t=Math.floor(i/86400),e=Math.floor(i%86400/3600),n=Math.floor(i%3600/60),s=Math.floor(i%60),r=a=>String(a).padStart(2,"0");return qe(t>0?`${t}${at("days")} ${r(e)}:${r(n)}:${r(s)}`:`${r(e)}:${r(n)}:${r(s)}`)}function M_(i){let t=U.veh;if(U.mode!=="flight"||t.landed&&!t.engineLit())return;let e=U.joy;if(e.on||U.roll){t.rotateBy(e.y*.7,-e.x*.7,U.roll*.7,i),U.sas!=="hold"&&U.sas!=="off"&&(U.sas="hold",Do());return}let n=t.v,s=t.up(),r=null;_.len(n)>1&&(U.sas==="pro"?r=_.norm(n):U.sas==="retro"&&(r=_.scale(_.norm(n),-1))),U.sas==="up"?r=s:U.sas==="down"&&(r=_.scale(s,-1)),r&&t.rotateToward(r,i,.8)}function b_(){let t=U.veh.events.splice(0);for(let e of t)if(e.type==="soi"){U.ap.onSOI(e);let n=tn[e.to];e.dir==="in"||e.dir==="out"&&n.id!=="sun"?ln(at("soiIn",{body:e.to})):ln(at("soiOut",{body:e.from})),Th(e.to,"visited"),Yn.clear(),sr()}else if(e.type==="stage"){if(e.name==="launch")continue;if(e.name==="chutes"){bt.chute(),ln(at("chutesOut"));continue}e.name==="les"?bt.pyro():bt.clunk(),ln(at("sep",{part:"act_"+e.name})),e.debris&&E_(e.debris)}else if(e.type==="liftoff")U.launched||(U.launched=!0,ln(at("liftoff"),"big"));else if(e.type==="landed"){bt.thud();let n=Th(e.body,"landed");ln(e.splash?at("splash"):at("landedOn",{body:e.body})),n&&bt.success(),sr()}else e.type==="crash"&&S_(e)}function S_(){let i=U.veh;bt.boom();let t=i.up();for(let e=0;e<120;e++){let n=_.norm({x:Math.random()-.5,y:Math.random()-.5,z:Math.random()-.5});Yn.emit(i.body,_.addScaled(i.r,t,3),_.addScaled(_.scale(n,15+Math.random()*50),t,10),2+Math.random()*4,4,30,e<70?1:4,1.2,2)}U.ap.stop(),U.failed=!0,rn.root.visible=!1,ln(at("crash"),"big"),setTimeout(()=>L_(),2200)}function E_(i){let t=i.kind==="fairing"?rn.petals.map((e,n)=>({grp:e,i:n})):[{grp:null}];for(let e of t){let n;if(i.kind==="fairing"){n=new Dt;let c=e.grp;rn.parts.fairing.remove(c),n.add(c),c.position.y=0,c.position.set(0,0,0),n.userData.spinAxis=new P(Math.cos(c.userData.angle),0,-Math.sin(c.userData.angle)).normalize()}else if(n=rn.detach(i.kind),!n)continue;ye.add(n);let s=i.q.clone(),r=i.kind==="fairing"?_.norm(new P(Math.cos(e.grp.userData.angle),0,Math.sin(e.grp.userData.angle)).applyQuaternion(s)):i.side,a=i.kind==="fairing"?_.add(_.scale(U.veh.forward(),56-rn.bottom),_.v()):_.v(),o=i.kind==="fairing"?_.scale(r,6):i.kind==="boosters"?_.scale(r,.5):_.v();ss.push({holder:n,kind:i.kind,body:i.body,r:_.add(i.r,a),v:_.add(i.v,o),q:s,spin:new P((Math.random()-.5)*.3,(Math.random()-.5)*.2,(Math.random()-.5)*.3).multiplyScalar(i.kind==="fairing"?4:1),age:0,landed:!1,axis:n.userData.spinAxis})}}function w_(i){for(let t=ss.length-1;t>=0;t--){let e=ss[t];if(e.age+=i,e.body!==U.veh.body||e.age>400){ye.remove(e.holder),ss.splice(t,1);continue}if(!e.landed){let r=Math.min(20,Math.ceil(i/.05)),a=i/r;for(let c=0;c<r;c++){let l=_.len(e.r),h=_.scale(e.r,-e.body.mu/(l*l*l)),d=Zs(e.body,l-e.body.R),f=_.len(e.v),u=e.kind==="fairing"?.02:e.kind==="les"?.004:.0015,g=f>0?_.scale(e.v,-.5*d*f*u):_.v();e.v=_.add(e.v,_.scale(_.add(h,g),a)),e.r=_.add(e.r,_.scale(e.v,a));let v=_.scale(e.r,1/l);if(e.body.type==="rocky"&&l-e.body.R-en(e.body,v,2)<1){e.landed=!0,e.v=_.v();break}}let o=new Ee().setFromEuler(new cn(e.spin.x*i,e.spin.y*i,e.spin.z*i));e.q.multiply(o)}let n=_.sub(De,ze(e.body,U.t)),s=_.sub(e.r,n);if(_.len(s)>3e5){ye.remove(e.holder),ss.splice(t,1);continue}e.holder.position.set(s.x,s.y,s.z),e.holder.quaternion.copy(e.q)}}function ef(){for(let i of ss)ye.remove(i.holder);ss.length=0}var Ht={r:null,v:_.v(),heading:0,onGround:!0,flagged:!1};function T_(){let i=U.veh;if(!i.landed||i.onPad||i.crashed||i.body.type!=="rocky")return!1;let t=gi(i.body,i.up(),1,{h:0,r:0,g:0,b:0,water:0});return!t.water||t.h>0}function A_(){let i=U.veh,{U:t,E:e}=rs(i.up()),n=_.add(i.r,_.scale(e,5)),s=_.norm(n);Ht.r=_.scale(s,i.body.R+en(i.body,s,.5)),Ht.v=_.v(),Ht.heading=0,Ht.onGround=!0,U.mode="eva",ft.dist=7,ft.pitch=.25,Fi.root.visible=!0,ct("flightUI").classList.add("hide"),ct("evaUI").classList.remove("hide")}function nf(){U.mode="flight",Fi.root.visible=!1,ft.dist=60,ct("flightUI").classList.remove("hide"),ct("evaUI").classList.add("hide")}ct("bJump").onclick=()=>{if(Ht.onGround){let i=_.norm(Ht.r),t=U.veh.body.g;Ht.v=_.add(Ht.v,_.scale(i,Math.min(4.5,2.2+4/Math.sqrt(t)))),Ht.onGround=!1}};ct("bBoard").onclick=()=>{_.dist(Ht.r,U.veh.r)<12&&(bt.click(),nf())};ct("bFlag").onclick=()=>{bt.click();let i=U.veh.body;Fn.flags.push({body:i.id,dir:_.norm(Ht.r),kind:Ce.flag}),qr("ov_log",Fn),sf(),ln(at("flagPlanted",{body:i.id})),bt.success()};ct("bSample").onclick=()=>{bt.click();let i=U.veh.body,t=Ht.r;if(!Gr.rocks.some(s=>_.dist(_.scale(s.dir,s.r),t)<3.5)&&Math.random()<0)return;let n=Fn.bodies[i.id]||(Fn.bodies[i.id]={visited:!0,orbit:!1,landed:!0,samples:0});n.samples=(n.samples||0)+1,qr("ov_log",Fn),ln(at("sampleGot",{n:n.samples})),bt.step()};function R_(i){let t=U.veh.body,e=_.norm(Ht.r),{U:n,N:s,E:r}=rs(e),a={x:Math.cos(ft.yaw),y:Math.sin(ft.yaw)},o=_.norm(_.add(_.scale(r,-a.x),_.scale(s,-a.y))),c=_.norm(_.cross(o,n)),l=t.g<3?2.2:3.2,h=_.add(_.scale(o,-Wr.y),_.scale(c,Wr.x)),d=_.len(h);d>1&&(h=_.scale(h,1/d));let f=t.mu/_.len2(Ht.r);if(Ht.onGround){let m=_.scale(h,l);Ht.v=m,d>.1&&(Ht.heading=Math.atan2(_.dot(h,s),_.dot(h,r)),Math.random()<i*3*d&&bt.step())}else Ht.v=_.add(Ht.v,_.scale(e,-f*i)),Ht.v=_.add(Ht.v,_.scale(h,l*i*.5));Ht.r=_.add(Ht.r,_.scale(Ht.v,i));let u=_.norm(Ht.r),g=en(t,u,.4),v=t.R+g;if(_.len(Ht.r)<=v){Ht.r=_.scale(u,v),Ht.onGround||(Ht.onGround=!0,bt.step());let m=_.dot(Ht.v,u);m<0&&(Ht.v=_.sub(Ht.v,_.scale(u,m)))}else _.len(Ht.r)>v+.05&&(Ht.onGround=!1);Fi.animate(i,Ht.onGround?d*l:0,!Ht.onGround,t.g<3),ct("bBoard").classList.toggle("hide",_.dist(Ht.r,U.veh.r)>12)}function sf(){for(let i of Co)ye.remove(i.mesh);Co.length=0;for(let i of Fn.flags){let t=tn[i.body],e=Fd(i.kind||"bd"),n=en(t,i.dir,.4);Co.push({mesh:e,body:t,r:_.scale(i.dir,t.R+n-.15),dir:i.dir}),ye.add(e)}}var Yr={sun:"#ffd27a",mercury:"#b9a99a",venus:"#f0d39b",earth:"#5fa8ff",moon:"#cfcfcf",mars:"#ff8a5c",jupiter:"#e3b98d",europa:"#e8dccb",saturn:"#f2d99c",titan:"#f0a64a",uranus:"#9fe3ea",neptune:"#5c7cff"},Po={};function rf(){let i=ct("mapLabels");i.innerHTML="";for(let e of mi){let n=document.createElement("div");n.className="mlabel",n.style.color=Yr[e.id],n.innerHTML=`<i></i><span>${at(e.id)}</span>`,n.onclick=s=>{s.stopPropagation(),bt.click(),C_(e)},i.appendChild(n),Po[e.id]=n}let t=document.createElement("div");t.className="mlabel ship",t.innerHTML="<i></i><span>\u25B2</span>",i.appendChild(t),Po.ship=t,t.onclick=()=>{ft.mapFocus=U.veh.body,ft.selected=null,ct("mapInfo").classList.add("hide")}}function C_(i){ft.selected=i,ft.mapFocus=i,ft.mapDist=Math.max(ft.mapDist,i.R*4),i.children.length&&ft.mapDist<i.children.reduce((n,s)=>Math.max(n,s.a),0)*1.8&&(ft.mapDist=Math.max(i.R*6,Math.min(ft.mapDist,i.children.reduce((n,s)=>Math.max(n,s.a),0)*2.5)));let t=ct("mapInfo");t.classList.remove("hide");let e=i!==U.veh.body&&i.id!=="sun";t.innerHTML=`<span style="color:${Yr[i.id]}">\u25CF ${at(i.id)}</span><span style="color:#9fc0e0">${Hr(i.R)} \xB7 ${qe(i.g.toFixed(2))} m/s\xB2</span>`+(e?`<button class="btn" id="mapGo">${at("setTarget")}</button>`:""),e&&(ct("mapGo").onclick=()=>{bt.click(),Ih(i),$r(!1)})}function $r(i){let t=i!==void 0?i:U.view!=="map";if(U.view=t?"map":"flight",ct("mapUI").classList.toggle("hide",!t),ct("left").classList.toggle("hide",t),ct("navWrap").classList.toggle("hide",t),ct("navInfo").classList.toggle("hide",t),ct("right").classList.toggle("hide",t),Lo.visible=t,t){ft.mapFocus=U.veh.body;let e=U.veh.orbit();ft.mapDist=Math.max(U.veh.body.R*3.2,Math.min(isFinite(e.ra)?e.ra*2.6:U.veh.body.soi,U.veh.body.soi*1.2)),rf()}else ct("mapInfo").classList.add("hide")}var Gd=new Map;function _h(i,t,e=.6){let n=Gd.get(i);if(!n){let s=new de;s.setAttribute("position",new re(new Float32Array(3*600),3)),n=new Lr(s,new di({color:t,transparent:!0,opacity:e,depthWrite:!1})),n.frustumCulled=!1,Lo.add(n),Gd.set(i,n)}return n}function Ro(i,t){let e=i.geometry.attributes.position.array,n=Math.min(t.length,600);for(let s=0;s<n;s++)e[s*3]=t[s].x,e[s*3+1]=t[s].y,e[s*3+2]=t[s].z;i.geometry.setDrawRange(0,n),i.geometry.attributes.position.needsUpdate=!0}var yh=0;function P_(i){let t=U.veh;for(let l of mi){if(!l.parentBody)continue;let h=_h("o_"+l.id,Yr[l.id],.45);if(!h.userData.done){let f=[];for(let u=0;u<=256;u++){let g=u/256*Math.PI*2;f.push({x:Math.cos(g)*l.a,y:0,z:-Math.sin(g)*l.a})}Ro(h,f),h.userData.done=!0}let d=_.sub(ze(l.parentBody,U.t),De);h.position.set(d.x,d.y,d.z)}yh-=i;let e=_h("traj",8316807,.95),n=_h("traj2",16766287,.9);if(yh<=0)if(yh=.2,t.landed)Ro(e,[]),n.visible=!1;else{Ro(e,rh(t.r,t.v,t.body.mu,t.body.soi,300));let l=hh(t.r,t.v,t.body,U.t);if(n.visible=!1,l<1e11){let h=gn(t.r,t.v,l*1.0001,t.body.mu);for(let d of t.body.children){let f=Be(d,U.t+l);if(_.dist(h.r,f)<d.soi*1.01){let u=_.sub(h.r,f),g=_.sub(h.v,Mn(d,U.t+l));Ro(n,rh(u,g,d.mu,d.soi,200)),n.userData.body=d,n.userData.tAt=U.t+l,n.visible=!0}}}}let s=_.sub(ze(t.body,U.t),De);if(e.position.set(s.x,s.y,s.z),n.visible){let l=n.userData.body,h=_.sub(_.add(ze(l.parentBody,U.t),Be(l,n.userData.tAt)),De);n.position.set(h.x,h.y,h.z)}let r=window.innerWidth,a=window.innerHeight,o=new P,c=(l,h)=>{if(o.set(h.x,h.y,h.z).project(Ke),o.z>1||o.z<-1){l.style.display="none";return}l.style.display="",l.style.left=`${(o.x*.5+.5)*r}px`,l.style.top=`${(-o.y*.5+.5)*a}px`};for(let l of mi){let h=Po[l.id];if(!h)continue;let d=_.sub(ze(l,U.t),De),f=_.len(d);if(l.parentBody&&l.parentBody.id!=="sun"&&l.a/f<.012){h.style.display="none";continue}c(h,d),h.classList.toggle("sel",ft.selected===l)}c(Po.ship,_.sub(_.add(ze(t.body,U.t),t.r),De))}function rr(i,t){let e=ct("modal"),n=ct("panel");n.innerHTML=i,e.classList.remove("hide"),e.onclick=s=>{s.target===e&&wn()},t&&t(n)}function wn(){ct("modal").classList.add("hide"),U.mode!=="menu"&&(U.paused=!1)}function tr(i,t,e){return`<div class="seg" data-seg="${i}">${t.map(([n,s])=>`<button class="btn ${e===n?"on":""}" data-v="${n}">${at(s)}</button>`).join("")}</div>`}function Ph(){rr(`<h2>${at("settings")}</h2>
    <div class="opt"><span>${at("language")}</span>${tr("lang",[["en","English"],["bn","\u09AC\u09BE\u0982\u09B2\u09BE"]],Eo())}</div>
    <div class="opt"><span>${at("graphics")}</span>${tr("gfx",[["low","low"],["medium","medium"],["high","high"]],Ce.gfx)}</div>
    <div class="opt"><span>${at("sound")}</span>${tr("sound",[["1","on"],["0","off"]],Ce.sound?"1":"0")}</div>
    <div class="opt"><span>${at("music")}</span>${tr("music",[["1","on"],["0","off"]],Ce.music?"1":"0")}</div>
    <div class="opt"><span>${at("fuel")}</span>${tr("fuel",[["realistic","realistic"],["unlimited","unlimited"]],Ce.fuel)}</div>
    <div class="opt"><span>${at("flag")}</span>${tr("flag",[["bd","flagBD"],["ov","flagOV"]],Ce.flag)}</div>
    <button class="btn" id="setClose">${at("close")}</button>`,i=>{i.querySelectorAll("[data-seg]").forEach(t=>t.querySelectorAll("button").forEach(e=>e.onclick=()=>{bt.init(),bt.click();let n=t.dataset.seg,s=e.dataset.v;n==="lang"?wo(s):n==="gfx"?(Ce.gfx=s,Yd()):n==="sound"?(Ce.sound=s==="1",bt.setEnabled(Ce.sound)):n==="music"?(Ce.music=s==="1",bt.setMusic(Ce.music)):n==="fuel"?(Ce.fuel=s,U.veh.unlimitedFuel=s==="unlimited"):n==="flag"&&(Ce.flag=s),qr("ov_settings",Ce),Ph()})),ct("setClose").onclick=()=>{bt.click(),wn()}})}function I_(){let i=mi.filter(t=>t.id!=="sun").map(t=>{let e=Fn.bodies[t.id]||{},n=Fn.flags.filter(r=>r.body===t.id).length,s=r=>r?'<b style="color:#7ee787">\u2714</b>':'<span style="opacity:.35">\u2014</span>';return`<div class="opt"><span style="color:${Yr[t.id]}">\u25CF ${at(t.id)}</span><span>${at("visited")} ${s(e.visited)} \xB7 ${at("orbited")} ${s(e.orbit)} \xB7 ${at("landed")} ${s(e.landed)} \xB7 ${at("flags")} ${qe(n)} \xB7 ${at("samples")} ${qe(e.samples||0)}</span></div>`}).join("");rr(`<h2>${at("explorerLog")}</h2>${i}<button class="btn" id="logClose">${at("close")}</button>`,()=>{ct("logClose").onclick=()=>{bt.click(),wn()}})}function af(){U.paused=!0,rr(`<h2>${at("paused")}</h2>
    <button class="btn" id="pRes">${at("resume")}</button>
    <button class="btn" id="pSet">${at("settings")}</button>
    <button class="btn" id="pRev">${at("revert")}</button>
    <button class="btn" id="pMenu">${at("mainMenu")}</button>`,()=>{ct("pRes").onclick=()=>{bt.click(),wn()},ct("pSet").onclick=()=>{bt.click(),Ph()},ct("pRev").onclick=()=>{bt.click(),wn(),Uo()},ct("pMenu").onclick=()=>{bt.click(),wn(),sr(),Lh()}})}function L_(){rr(`<h2>${at("failed")}</h2><button class="btn" id="fRev">${at("tryAgain")}</button><button class="btn" id="fMenu">${at("mainMenu")}</button>`,()=>{ct("fRev").onclick=()=>{bt.click(),wn(),Uo()},ct("fMenu").onclick=()=>{bt.click(),wn(),Lh()}})}function D_(){let i=U.veh,t=i.body,e=i.orbit(),n=!i.landed&&e.e<1&&e.rp>t.R+(t.atmo?t.atmo.h:0),s=[];U.ap.active()&&s.push(["cancel","ap_cancel",""]),i.onPad?s.push(["ascent","ap_launchOrbit","ap_launchOrbitD"]):i.landed&&s.push(["ascent","ap_takeoff","ap_takeoffD"]),!i.landed&&!i.onPad&&s.push(["circ","ap_circ","ap_circD"]),!i.landed&&t.type==="rocky"&&s.push(["land","ap_land","ap_landD"]),s.push(["goto","ap_goto","ap_gotoD"]),t.id!=="earth"&&s.push(["home","ap_home","ap_homeD"]);let r=`<h2>${at("autopilot")}</h2>`+s.map(([a,o,c])=>{let l=a==="circ"&&e.e>=1&&!isFinite(e.ra)&&e.rp>t.soi||a==="land"&&!n&&!(i.altitude()<(t.atmo?t.atmo.h:3e4))?"disabled":"";return`<button class="btn apItem" data-ap="${a}" ${l}><span>${at(o)}</span>${c?`<small>${at(c)}</small>`:""}</button>`}).join("");rr(r,a=>{a.querySelectorAll("[data-ap]").forEach(o=>o.onclick=()=>{bt.click();let c=o.dataset.ap;wn(),c==="cancel"?U.ap.stop("ap_off"):c==="ascent"?U.ap.startAscent():c==="circ"?U.ap.startCirc():c==="land"?U.ap.startLand():c==="goto"?N_():c==="home"&&Ih(tn.earth,!0)})})}function U_(i,t){let e=fo(i,t),n=0,s=0,r=i;for(let a of e){let o=a.to;if(a.type==="side"){let c=r.parentBody,l=r.a,h=o.a,d=c.mu,f=(l+h)/2,u=Math.abs(Math.sqrt(d/l)*(Math.sqrt(2*h/(l+h))-1)),g=Math.abs(Math.sqrt(d/h)*(1-Math.sqrt(2*l/(l+h)))),v=r.R+Un(r),m=o.R+Un(o);n+=Math.sqrt(u*u+2*r.mu/v)-Math.sqrt(r.mu/v)+Math.sqrt(g*g+2*o.mu/m)-Math.sqrt(o.mu/m),s+=Math.PI*Math.sqrt(f*f*f/d)}else if(a.type==="up"){let c=o,l=c.R+Un(c),h=r.a,d=Math.sqrt(2*c.mu*l/(h*(h+l))),f=r.vOrb-d,u=r.R+Un(r);n+=Math.sqrt(f*f+2*r.mu/u)-Math.sqrt(r.mu/u);let g=Math.sqrt(2*c.mu/l-2*c.mu/(h+l));c.id!=="earth"&&(n+=g-Math.sqrt(c.mu/l));let v=(h+l)/2;s+=Math.PI*Math.sqrt(v*v*v/c.mu)}else{let c=r,l=c.R+Un(c),h=o.a,d=(l+h)/2;n+=Math.sqrt(c.mu/l)*(Math.sqrt(2*h/(l+h))-1);let f=Math.sqrt(c.mu/h)*Math.sqrt(2*l/(l+h)),u=Math.abs(Math.sqrt(c.mu/h)-f),g=o.R+Un(o);n+=Math.sqrt(u*u+2*o.mu/g)-Math.sqrt(o.mu/g),s+=Math.PI*Math.sqrt(d*d*d/c.mu)}r=o}return{dv:n,time:s}}function N_(){let i=U.veh,t=i.deltaV(),e=mi.filter(s=>s.id!=="sun"&&s!==i.body),n=`<h2>${at("pickTarget")}</h2><div class="grid">`+e.map(s=>{let r=U_(i.body,s),a=i.unlimitedFuel||r.dv<t,o=r.time/86400,c=o>=1?`${qe(o.toFixed(0))} ${at("days")}`:`${qe((r.time/3600).toFixed(1))} ${at("hours")}`;return`<button class="btn tgt" data-t="${s.id}"><i style="background:${Yr[s.id]}"></i><div><span>${at(s.id)}</span><small>${at("needDv")} ${qe(Math.round(r.dv))} ${at("ms")} \xB7 ${at("travelTime")} ${c}</small><small style="color:${a?"#7ee787":"#ff6b6b"}">${at("available")} ${i.unlimitedFuel?"\u221E":qe(Math.round(t))} ${at("ms")}</small></div></button>`}).join("")+`</div><button class="btn" id="tClose">${at("close")}</button>`;rr(n,s=>{s.querySelectorAll("[data-t]").forEach(r=>r.onclick=()=>{bt.click(),wn(),Ih(tn[r.dataset.t])}),ct("tClose").onclick=()=>{bt.click(),wn()}})}function Ih(i,t=!1){let e=U.veh;if(e.onPad){U.ap.startTransfer(i,t);return}let n=e.orbit();if(!e.landed&&n.e>=1&&e.body!==i){ln(at("ap_need_orbit"));return}U.ap.startTransfer(i,t)||ln(at("ap_fail"))}var Mh=0;function sr(){U.mode==="menu"||U.failed||U.veh.crashed||qr("ov_save",{t:U.t,veh:U.veh.serialize(),launched:U.launched})}function F_(){let i=Io("ov_save");return i?(U.veh=new es,U.veh.load(i.veh),U.t=i.t,U.launched=i.launched,U.veh.unlimitedFuel=Ce.fuel==="unlimited",U.ap=new ns(U),!0):!1}function of(){ye.remove(rn.root);let i=new zr;Object.assign(rn,i),ye.add(rn.root),rn.root.visible=!0}function cf(){U.mode="flight",U.view="flight",U.paused=!1,U.failed=!1,U.countdown=null,U.warp=1,U.sas="hold",ef(),Yn.clear(),of(),ct("menu").classList.add("hide"),ct("langSw").classList.add("hide"),ct("hud").classList.remove("hide"),ct("flightUI").classList.remove("hide"),ct("evaUI").classList.add("hide"),$r(!1),ft.mode="free",ft.dist=U.veh.onPad?140:60,ft.yaw=2.4,ft.pitch=.1,Do(),To(),sf(),ct("loading").classList.remove("hide"),Vr=0,lf=performance.now(),ct("tip").textContent=U.veh.onPad?at("tipLaunch"):at("tipLook"),setTimeout(()=>{ct("tip").textContent=""},9e3)}var Vr=-1,lf=0;function Uo(){U.veh=new es,U.veh.unlimitedFuel=Ce.fuel==="unlimited",U.ap=new ns(U),U.launched=!1,U.throttleUI=0,cf()}function Lh(){U.mode="menu",U.view="flight",U.veh=new es,U.ap=new ns(U),U.countdown=null,U.failed=!1,of(),ef(),ct("menu").classList.remove("hide"),ct("langSw").classList.remove("hide"),ct("hud").classList.add("hide"),ct("mCont").classList.toggle("hide",!Io("ov_save")),ft.mode="free",ft.dist=190,ft.pitch=.05,ft.yaw=2.9,Fi.root.visible=!1,Lo.visible=!1}ct("mNew").onclick=()=>{bt.init(),bt.click(),Uo()};ct("mCont").onclick=()=>{bt.init(),bt.click(),F_()&&cf()};ct("mLog").onclick=()=>{bt.init(),bt.click(),I_()};ct("mSet").onclick=()=>{bt.init(),bt.click(),Ph()};document.querySelectorAll("#langSw [data-lang]").forEach(i=>i.onclick=()=>{bt.init(),bt.click(),wo(i.dataset.lang)});kd(()=>{To(),Do(),document.querySelectorAll("#langSw [data-lang]").forEach(i=>i.classList.toggle("on",i.dataset.lang===Eo())),U.view==="map"&&rf()});window.onAndroidBack=()=>ct("modal").classList.contains("hide")?U.view==="map"?($r(!1),!0):U.mode==="eva"?(nf(),!0):U.mode==="flight"?(af(),!0):!1:(wn(),!0);window.ovSave=()=>sr();document.addEventListener("visibilitychange",()=>{document.hidden&&sr()});var bh=0,En=null;function O_(){let i=U.veh,t=i.body,e=i.orbit(),n=i.landed?0:i.terrainAlt(),s=_.len(i.v),r=_.dot(i.v,i.up()),a=i.landed?at("landedAt",{body:t.id}):e.e<1&&e.rp>t.R+(t.atmo?t.atmo.h:0)?at("orbitAround",{body:t.id}):at("flyingAt",{body:t.id}),o=(p,x)=>`<div class="row"><span class="k">${p}</span><span class="v">${x}</span></div>`,c=`<div class="hd">${a}</div>`;c+=o(at("altitude"),Hr(i.altitude()>5e4?i.altitude():n)),c+=o(at("speed"),xh(s)),c+=o(at("vspeed"),xh(r)),i.landed||(c+=o(at("apoapsis"),e.e<1?Hr(e.ra-t.R):"\u221E"),c+=o(at("periapsis"),Hr(e.rp-t.R))),c+=o(at("time"),Vd(U.t)),i.gforce>.05&&!i.landed&&(c+=o(at("gforce"),qe(i.gforce.toFixed(1)))),ct("data").innerHTML=c;let l=U.warpEff||1;ct("wVal").textContent=qe(l>=1e3?l>=1e6?`${l/1e6}M\xD7`:`${l/1e3}k\xD7`:`${l}\xD7`);let h=ct("apmsg");if(U.ap.active()){h.classList.remove("hide");let p=U.ap.mode==="land"?"ap_landmsg":U.ap.msg||"autopilot",x=U.ap.eta!==void 0&&(U.ap.phase.includes("wait")||U.ap.phase==="coast")&&U.ap.eta<1e10?` \xB7 ${at("eta")} ${Vd(U.ap.eta)}`:"";h.textContent=`\u{1F916} ${at(p)}${x}`}else h.classList.add("hide");let d=i.parts,f=[],u=(p,x)=>`<div class="fbar"><span class="nm">${at(p)}</span><span class="bar"><i style="width:${Math.max(0,Math.min(100,x*100)).toFixed(0)}%"></i></span></div>`;d.boosters.attached&&f.push(u("act_boosters",d.boosters.fuel/d.boosters.maxFuel)),d.core.attached&&f.push(u("act_core",d.core.fuel/d.core.maxFuel)),d.upper.attached&&f.push(u("act_upper",d.upper.fuel/d.upper.maxFuel)),d.lander.attached&&f.push(u("act_lander",d.lander.fuel/d.lander.maxFuel)),ct("fuel").innerHTML=f.join("")+`<div id="dv">${at("deltaV")} ${i.unlimitedFuel?"\u221E":qe(Math.round(i.deltaV()))} ${at("ms")}</div>`;let g=i.nextAction();ct("stageNext").textContent=g?at("act_"+g):"\u2014",ct("stageBtn").style.opacity=g?1:.4;let v=i.throttle;ct("thrFill").style.height=`${v*100}%`,ct("thrKnob").style.bottom=`${v*100}%`,ct("thrTxt").textContent=qe(`${Math.round(v*100)}%`),ct("niSpd").textContent=xh(s),ct("niAlt").textContent=Hr(n);let m=T_()&&U.mode==="flight";m&&!En?(En=document.createElement("button"),En.className="btn",En.id="bEVA",En.textContent=at("eva"),En.onclick=()=>{bt.click(),A_()},ct("topr").insertBefore(En,ct("topr").firstChild)):!m&&En&&(En.remove(),En=null),En&&(En.textContent=at("eva"))}var Wd={h:0,r:0,g:0,b:0,water:0},Sh=null,qd=null;function B_(i,t,e){if(!i.atmo)return[1,1,1];let n=Xr[i.id].atmoU,s=_.len(t),r=Math.max(0,s-i.R);if(r>i.atmo.h)return[1,1,1];let a=_.scale(t,1/s),o=_.dot(a,e),c=-_.dot(t,e);if(c>0){let x=_.add(t,_.scale(e,c));if(_.len(x)<i.R*.999)return[0,0,0]}let l=n.uAHR.value,h=n.uAHM.value,d=Math.sqrt(s/l*1.5708),f=Math.sqrt(s/h*1.5708),u=Math.max(o,0),g=Math.exp(-r/l)*l*d/((d-1)*u+1),v=Math.exp(-r/h)*h*f/((f-1)*u+1),m=n.uABetaR.value,p=n.uABetaM.value;return[Math.exp(-(m.x*g+p.x*1.1*v)),Math.exp(-(m.y*g+p.y*1.1*v)),Math.exp(-(m.z*g+p.z*1.1*v))]}function z_(i){var $;let t=U.veh,e=U.t,n,s;if(U.view==="map"){let H=ft.mapFocus||t.body;n=ze(H,e);let j=Math.cos(ft.mapPitch),nt={x:Math.cos(ft.mapYaw)*j*ft.mapDist,y:Math.sin(ft.mapPitch)*ft.mapDist,z:Math.sin(ft.mapYaw)*j*ft.mapDist};_.set(De,_.add(n,nt)),Ke.up.set(0,1,0),Ke.lookAt(-nt.x,-nt.y,-nt.z)}else{U.mode==="eva"?n=_.add(ze(t.body,e),_.addScaled(Ht.r,_.norm(Ht.r),1.2)):n=__();let H=ze(t.body,e);s=_.norm(_.sub(n,H));let{U:j,N:nt,E:Mt}=rs(s),St,Lt=null,jt=j;if(ft.mode==="chase"&&U.mode==="flight"){let N=t.forward(),fe=_.norm(_.cross(N,j.y>.99?Mt:j));St=_.add(_.scale(N,-ft.dist*.9),_.scale(fe,ft.dist*.25)),St=_.add(St,_.scale(j,ft.dist*.15))}else if(ft.mode==="onboard"&&U.mode==="flight"){let N=t.forward(),fe=new P(1,0,0).applyQuaternion(t.q),Ft={x:fe.x,y:fe.y,z:fe.z},Ot=t.stackHeight(),At=t.parts.core.attached?2.6:2.4;St=_.add(_.scale(N,Ot*.42),_.scale(Ft,At+.6)),Lt=_.add(_.scale(N,-Ot*.9),_.scale(Ft,At*.3)),jt=Ft}else{let N=Math.cos(ft.pitch);St=_.add(_.add(_.scale(Mt,Math.cos(ft.yaw)*N*ft.dist),_.scale(nt,Math.sin(ft.yaw)*N*ft.dist)),_.scale(j,Math.sin(ft.pitch)*ft.dist))}let zt=_.add(n,St);if(t.body.type==="rocky"){let N=_.sub(zt,H),fe=_.len(N),Ft=en(t.body,_.scale(N,1/fe),2),Ot=t.body.R+Ft+2;fe<Ot&&(zt=_.add(H,_.scale(N,Ot/fe)))}_.set(De,zt),Ke.up.set(jt.x,jt.y,jt.z);let oe=Lt?_.sub(_.add(n,Lt),De):_.sub(n,De);Ke.lookAt(oe.x,oe.y,oe.z)}Ke.position.set(0,0,0),Ke.updateMatrixWorld();let r=U.view==="map"&&ft.mapFocus||t.body,a=_.sub(De,ze(t.body,e)),o=_.len(a)-t.body.R;Ke.near=U.view==="map"?Math.max(1,ft.mapDist*.001):o>2e5?5:.25,Ke.far=3e13,Ke.updateProjectionMatrix();let c={x:0,y:0,z:0},l=_.norm(_.sub(c,De)),h=_.len(De),d=3.2*Math.min(4,Math.pow(Hd/Math.max(h,1e9),.85)),f=t.body,u=B_(f,a,l),g=1;for(let H of[f,f.parentBody].filter(j=>j&&j.type!=="star")){let j=_.sub(De,ze(H,e)),nt=-_.dot(j,l);if(nt>0){let Mt=_.add(j,_.scale(l,nt));_.len(Mt)<H.R*.998&&(g=0)}}let v=new It(u[0]*g,u[1]*g,u[2]*g);sn.color.copy(v),sn.intensity=d;let m=U.view==="map"?{x:0,y:0,z:0}:_.sub(n,De);sn.target.position.set(m.x,m.y,m.z),sn.position.set(m.x+l.x*400,m.y+l.y*400,m.z+l.z*400);let p=U.mode==="eva"?25:Math.max(45,t.stackHeight()*.9),x=sn.shadow.camera;x.left=-p,x.right=p,x.top=p,x.bottom=-p,x.near=50,x.far=900,x.updateProjectionMatrix();let M=_.norm(a),y=_.dot(M,l),I=Zs(f,o),E=jl.smoothstep(y,-.18,.25),T=new It(.02,.025,.035),C=new It(.01,.01,.01),S=1;if(f.atmo&&o<f.atmo.h){let H=Xr[f.id].atmoU.uABetaR.value,j=Math.min(1,I/f.atmo.rho0*1.2+.1),nt=new It(H.x,H.y,H.z).multiplyScalar(1/Math.max(H.x,H.y,H.z));f.id!=="earth"&&nt.set(f.atmo.color[0],f.atmo.color[1],f.atmo.color[2]),T=nt.multiplyScalar(.55*E*j+.015),C=new It(.35,.3,.25).multiplyScalar(.35*E+.01)}else if(f.type==="rocky"&&o<f.R*2){let H=gi(f,M,5e4,Wd);C=new It(H.r,H.g,H.b).multiplyScalar(.25*E+.01)}kr.color.copy(T),kr.groundColor.copy(C),kr.intensity=S*Math.min(1.5,d/3.2+.3),kr.position.set(M.x,M.y,M.z);let b=f.atmo&&o<f.atmo.h?f.id==="earth"?E>.6?"day":E>.05?"dusk":"space":"mars":"space";ye.environment=$d[b],ye.environmentIntensity=b==="space"?.35:.7*Math.max(.15,E);let R=f.atmo&&o<f.atmo.h?E*Math.min(1,Math.exp(-o/f.atmo.H)*(f.atmo.rho0>.5?6:30)):0;wh.fade.value=jl.clamp(1-R*1.3,0,1)*(U.view==="map"?.7:1),Xe.toneMappingExposure=1+(1-E)*(f.atmo&&o<f.atmo.h?.6:0);for(let H of Rh){let j=H.body,nt=ze(j,e),Mt=_.sub(nt,De),St=j.type==="star"?{x:1,y:0,z:0}:_.norm(_.scale(nt,-1)),Lt=j===t.body||U.view==="map"&&j===ft.mapFocus,jt=3.2*Math.min(4,Math.pow(Hd/Math.max(_.len(nt),1e9),.85)),zt=Lt?Ce.gfx==="low"?4:7:1.2,oe=Ce.gfx==="low"?.7:Ce.gfx==="medium"?1:1.3;H.sunTCamU.value.set(Math.max(u[0],.03),Math.max(u[1],.03),Math.max(u[2],.03)),j!==t.body&&H.sunTCamU.value.set(1,1,1),H.update(Mt,St,jt,e,zt,_.scale(Mt,-1),oe)}let D=_.add(ze(t.body,e),t.r),F=_.sub(D,De);rn.root.position.set(F.x,F.y,F.z),rn.root.quaternion.copy(t.q);let G=t.pressureRatio();rn.sync(t,i,G),rn.root.visible=!U.failed&&U.view!=="map"||U.view==="map"&&!1;let Z=ze(tn.earth,e),X=en(tn.earth,bn,1),st=_.add(Z,_.scale(bn,tn.earth.R+X)),k=_.sub(st,De),K=_.len(k);if(er.group.visible=K<3e5&&U.view!=="map",er.group.visible){er.group.position.set(k.x,k.y,k.z);let{U:H,E:j}=rs(bn),nt=new Qt().makeBasis(new P(j.x,j.y,j.z),new P(H.x,H.y,H.z),new P().crossVectors(new P(j.x,j.y,j.z),new P(H.x,H.y,H.z)));er.group.quaternion.setFromRotationMatrix(nt),er.update(U.countdown,U.launched||t.parts.core.lit,E<.2)}k_(i,G);let J=_.sub(De,ze(Yn.body||t.body,e));if(Yn.update(Math.min(i,.1)*Math.min(U.warpEff||1,4),J,new It(v.r*d*.35,v.g*d*.35,v.b*d*.35),new It(T.r*.8+.03,T.g*.8+.03,T.b*.8+.03),l,window.innerHeight*Xe.getPixelRatio()/(2*Math.tan(Ke.fov*Math.PI/360))),Yn.points.visible=U.view!=="map",w_(Math.min(i,.1)*Math.min(U.warpEff||1,4)),U.mode==="eva"){let H=_.sub(_.add(ze(t.body,e),Ht.r),De);Fi.root.position.set(H.x,H.y,H.z);let{U:j,N:nt,E:Mt}=rs(_.norm(Ht.r)),St=_.add(_.scale(Mt,Math.cos(Ht.heading)),_.scale(nt,Math.sin(Ht.heading))),Lt=new P(St.x,St.y,St.z),jt=new P(j.x,j.y,j.z),zt=new P().crossVectors(jt,Lt);Fi.root.quaternion.setFromRotationMatrix(new Qt().makeBasis(zt,jt,Lt))}let lt=t.body.type==="rocky"&&t.body.id!=="earth"&&(t.landed||t.terrainAlt()<400)&&U.view!=="map";if(Gr.group.visible=lt,lt){let H=_.norm(U.mode==="eva"?Ht.r:t.r);if(!Sh||qd!==t.body||_.dist(H,Sh)*t.body.R>45){Sh=H,qd=t.body;let j=gi(t.body,H,1,Wd);Gr.rebuild(t.body,H,nt=>en(t.body,nt,.5),[Math.pow(j.r,.4545)*.85,Math.pow(j.g,.4545)*.85,Math.pow(j.b,.4545)*.85])}Gr.place(a)}for(let H of Co){let j=H.body===t.body&&U.view!=="map";if(H.mesh.visible=j,!j)continue;let nt=_.sub(_.add(ze(H.body,e),H.r),De);if(_.len(nt)>8e3){H.mesh.visible=!1;continue}H.mesh.position.set(nt.x,nt.y,nt.z),H.mesh.quaternion.setFromUnitVectors(new P(0,1,0),new P(H.dir.x,H.dir.y,H.dir.z))}let Ut=U.view==="map"?.25:Math.max(.15,Math.min(1,300/Math.max(_.len(F),1))),Yt=t.engineLit()&&((($=t.parts[t.activeStageKey()])==null?void 0:$.fuel)>0||t.unlimitedFuel);if(bt.update({thrust:Yt?t.throttle:0,pressure:G,bigEngine:t.parts.core.attached,near:Ut,dynP:t.dynP||0,heat:t.heat||0,speed:_.len(t.v)}),U.view!=="map"&&U.mode==="flight"){let H=_.len(t.v)>.5?_.norm(t.v):null;Zd.update(t.q,t.up(),H,null)}}function k_(i,t){var l;let e=U.veh;if(U.failed||i<=0)return;let n=e.engineLit()&&e.throttle>0&&(((l=e.parts[e.activeStageKey()])==null?void 0:l.fuel)>0||e.unlimitedFuel),s=e.forward(),r=e.q,a=e.up(),o=e.terrainAlt(),c=e.body;if(n&&t>.01&&(U.warpEff||1)<=4){let h=rn.activeNozzles(e),d=(e.parts.core.attached?70:25)*e.throttle*Math.min(1,t*3),f=Math.min(8,Math.floor(d*i+Math.random()));for(let u=0;u<f;u++){let g=h[Math.floor(Math.random()*h.length)],v=new P(g.x,g.y-3,g.z).applyQuaternion(r),m=_.add(e.r,{x:v.x,y:v.y,z:v.z}),p=_.add(_.scale(s,-(40+Math.random()*40)),{x:(Math.random()-.5)*8,y:(Math.random()-.5)*8,z:(Math.random()-.5)*8});Yn.emit(c,m,_.add(e.v,p),6+Math.random()*6,2+g.r*2,18+Math.random()*14,(o<3e3,0),1.4,.4)}}if(n&&e.parts.core.attached&&o<160&&c.id==="earth"){let{U:h,N:d}=rs(a),f=Math.min(10,Math.floor(40*i+Math.random()));for(let u=0;u<f;u++){let g=Math.random()<.5?1:-1,v=_.scale(bn,c.R+en(c,bn,1)+3),m=_.add(v,_.scale(d,g*(5+Math.random()*10))),p=_.add(_.scale(d,g*(25+Math.random()*35)),_.add(_.scale(h,3+Math.random()*8),_.scale(_.norm(_.cross(h,d)),(Math.random()-.5)*20)));Yn.emit(c,m,p,10+Math.random()*8,8,40+Math.random()*30,u%6===0?1:0,.35,1.2)}}if(n&&c.type==="rocky"&&o<40&&!e.parts.core.attached&&c.id!=="earth"){let{U:h,N:d,E:f}=rs(a),u=Math.min(6,Math.floor(30*i*e.throttle*(1-o/40)+Math.random()));for(let g=0;g<u;g++){let v=Math.random()*Math.PI*2,m=_.add(_.scale(f,Math.cos(v)),_.scale(d,Math.sin(v))),p=_.scale(a,c.R+en(c,a,1)+.5);Yn.emit(c,_.add(p,_.scale(m,2)),_.add(_.scale(m,15+Math.random()*20),_.scale(h,2)),2.5+Math.random()*2,2,12,2,c.atmo?.8:.15,0)}}if(e.heat>3e6&&!e.landed){let h=Math.min(6,Math.floor(Math.min(1,e.heat/3e7)*60*i+Math.random()));for(let d=0;d<h;d++){let f=_.norm(e.v);Yn.emit(c,_.addScaled(e.r,f,2),_.add(e.v,_.scale(f,-120-Math.random()*100)),.6+Math.random()*.5,2,6,3,2.5,0)}}}function hf(i){if(U.countdown===null){ct("countdown").classList.add("hide");return}U.countdown-=i;let t=Math.ceil(U.countdown),e=ct("countdown");e.classList.remove("hide"),e.textContent=t>0?qe(t):at("liftoff"),t<U.lastBeep&&t>=0&&(U.lastBeep=t,bt.beep(t===0));let n=U.veh;U.countdown<=0&&!n.parts.core.lit&&(n.throttle=U.ap.active()?1:Math.max(U.throttleUI,1),U.throttleUI=n.throttle,n.doAction("launch")),U.countdown<-1.5&&(U.countdown=null,e.classList.add("hide"))}var Xd=performance.now(),Eh=0,uf=0;function df(i){requestAnimationFrame(df),uf++;let t=Math.min(.1,(i-Xd)/1e3);if(Xd=i,U.mode==="menu"?(Eh+=t,ft.yaw=2.9+Math.sin(Eh*.05)*.6,ft.pitch=.04+Math.sin(Eh*.07)*.03,U.t+=t*20):!U.paused&&Vr<0&&(hf(t),U.mode==="eva"?(R_(t),U.t+=t):dh(U,t),U.veh.parts.core.lit&&U.veh.onPad,Mh+=t,Mh>20&&(Mh=0,sr())),z_(U.paused?0:t),U.view==="map"&&P_(t),Vr>=0){Vr++;let e=Xr[U.veh.body.id].terrain,n=e?e.pending:0,s=(performance.now()-lf)/1e3;ct("loadBar").style.width=`${Math.min(100,s/6*100)}%`,(s>.8&&n===0||s>7)&&(Vr=-1,ct("loading").classList.add("hide"))}if(bh-=t,bh<=0&&U.mode!=="menu"&&(bh=.1,O_()),Xe.setViewport(0,0,window.innerWidth,window.innerHeight),Xe.clear(),Xe.render(ye,Ke),U.mode==="flight"&&U.view!=="map"&&!ct("hud").classList.contains("hide")){let e=ct("navWrap").getBoundingClientRect();Zd.render(Xe,{x:e.left,y:window.innerHeight-e.bottom,w:e.width,h:e.height})}}wo(Eo());To();Lh();Ah();requestAnimationFrame(df);window.__ov={sim:i=>{let t=Math.round(i*60);for(let e=0;e<t;e++)hf(1/60),dh(U,1/60);return U.veh.altitude()},terrainPoolSize:mo,frames:()=>uf,game:U,cam:ft,settings:Ce,toast:ln,newLaunch:Uo,toggleMap:$r,pv:Xr,renderer:Xe,scene:ye,camera:Ke};})();
