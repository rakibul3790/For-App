(()=>{var Xp=0,ju=1,Yp=2;var vf=1,Hh=2,Pi=3,es=0,ke=1,pe=2,hi=0,or=1,sn=2,td=3,ed=4,zh=5,Ms=100,$p=101,Zp=102,Jp=103,Kp=104,Qp=200,kh=201,jp=202,tm=203,pc=204,aa=205,em=206,nm=207,im=208,sm=209,rm=210,am=211,om=212,lm=213,cm=214,mc=0,gc=1,vc=2,ur=3,xc=4,yc=5,_c=6,Mc=7,xf=0,hm=1,um=2,ui=0,Vh=1,Gh=2,Wh=3,pa=4,dm=5,qh=6,Xh=7;var yf=300,dr=301,fr=302,bc=303,Ec=304,qo=306,rn=1e3,Es=1001,Sc=1002,Cn=1003,fm=1004;var Oa=1005;var Rn=1006,Dl=1007;var li=1008;var Ni=1009,_f=1010,Mf=1011,oa=1012,Yh=1013,Ss=1014,ci=1015,Sn=1016,$h=1017,Zh=1018,pr=1020,bf=35902,Ef=1021,Sf=1022,Mn=1023,wf=1024,Tf=1025,lr=1026,mr=1027,Jh=1028,Kh=1029,Af=1030,Qh=1031;var jh=1033,mo=33776,go=33777,vo=33778,xo=33779,wc=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37808,Dc=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,Bc=37814,Hc=37815,zc=37816,kc=37817,Vc=37818,Gc=37819,Wc=37820,qc=37821,yo=36492,Xc=36494,Yc=36495,Rf=36283,$c=36284,Zc=36285,Jc=36286;var _o=2300,Kc=2301,Ul=2302,nd=2400,id=2401,sd=2402;var pm=3200,mm=3201;var Cf=0,gm=1,ji="",ie="srgb",Sr="srgb-linear",Xo="linear",ye="srgb";var ks=7680;var rd=519,vm=512,xm=513,ym=514,Pf=515,_m=516,Mm=517,bm=518,Em=519,Qc=35044,ma=35048;var ad="300 es",Li=2e3,Mo=2001,ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,ea=Math.PI/180,la=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function tu(i,t){return(i%t+t)%t}function Sm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wm(i,t,e){return i!==t?(e-i)/(t-i):0}function na(i,t,e){return(1-e)*i+e*t}function Tm(i,t,e,n){return na(i,t,1-Math.exp(-e*n))}function Am(i,t=1){return t-Math.abs(tu(i,t*2)-t)}function Rm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Im(i,t){return i+Math.random()*(t-i)}function Lm(i){return i*(.5-Math.random())}function Dm(i){i!==void 0&&(od=i);let t=od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Um(i){return i*ea}function Nm(i){return i*la}function Fm(i){return(i&i-1)===0&&i!==0}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),p=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ga={DEG2RAD:ea,RAD2DEG:la,generateUUID:Di,clamp:nn,euclideanModulo:tu,mapLinear:Sm,inverseLerp:wm,lerp:na,damp:Tm,pingpong:Am,smoothstep:Rm,smootherstep:Cm,randInt:Pm,randFloat:Im,randFloatSpread:Lm,seededRandom:Dm,degToRad:Um,radToDeg:Nm,isPowerOfTwo:Fm,ceilPowerOfTwo:Om,floorPowerOfTwo:Bm,setQuaternionFromProperEuler:Hm,normalize:be,denormalize:Zn},ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],v=s[0],m=s[3],f=s[6],y=s[1],M=s[4],_=s[7],C=s[2],S=s[5],R=s[8];return r[0]=a*v+o*y+l*C,r[3]=a*m+o*M+l*S,r[6]=a*f+o*_+l*R,r[1]=c*v+h*y+u*C,r[4]=c*m+h*M+u*S,r[7]=c*f+h*_+u*R,r[2]=p*v+d*y+g*C,r[5]=p*m+d*M+g*S,r[8]=p*f+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,d=c*r-a*l,g=e*u+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Jt;function If(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){let i=bo("canvas");return i.style.display="block",i}var ld={};function jr(i){i in ld||(ld[i]=!0,console.warn(i))}function km(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ji?Xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cd=[.64,.33,.3,.6,.15,.06],hd=[.2126,.7152,.0722],ud=[.3127,.329],dd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Sr]:{primaries:cd,whitePoint:ud,transfer:Xo,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:hd,workingColorSpaceConfig:{unpackColorSpace:ie},outputColorSpaceConfig:{drawingBufferColorSpace:ie}},[ie]:{primaries:cd,whitePoint:ud,transfer:ye,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:hd,outputColorSpaceConfig:{drawingBufferColorSpace:ie}}});var Vs,jc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=bo("canvas")),Vs.width=t.width,Vs.height=t.height;let n=Vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wm=0,Eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fl(s[a].image)):r.push(Fl(s[a]))}else r=Fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qm=0,bn=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Es,s=Es,r=Rn,a=li,o=Mn,l=Ni,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Di(),this.name="",this.source=new Eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rn:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rn:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=yf;bn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,C=(f+1)/2,S=(h+p)/4,R=(u+v)/4,w=(g+m)/4;return M>_&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=R/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Eo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},So=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==p||c!==d||h!==g){let m=1-o,f=l*p+c*d+h*g+u*v,y=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let C=Math.sqrt(M),S=Math.atan2(C,f*y);m=Math.sin(m*S)/C,o=Math.sin(o*S)/C}let _=o*y;if(l=l*m+p*_,c=c*m+d*_,h=h*m+g*_,u=u*m+v*_,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*p,t[e+1]=l*g+h*p+c*u-o*d,t[e+2]=c*g+h*d+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new T,pd=new _e,Fi=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),Ha.subVectors(this.max,Vr),Gs.subVectors(t.a,Vr),Ws.subVectors(t.b,Vr),qs.subVectors(t.c,Vr),Yi.subVectors(Ws,Gs),$i.subVectors(qs,Ws),ps.subVectors(Gs,qs);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-ps.y,ps.x,0];return!Bl(e,Gs,Ws,qs,Ha)||(e=[1,0,0,0,1,0,0,0,1],!Bl(e,Gs,Ws,qs,Ha))?!1:(za.crossVectors(Yi,$i),e=[za.x,za.y,za.z],Bl(e,Gs,Ws,qs,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},wi=[new T,new T,new T,new T,new T,new T,new T,new T],Xn=new T,Ba=new Fi,Gs=new T,Ws=new T,qs=new T,Yi=new T,$i=new T,ps=new T,Vr=new T,Ha=new T,za=new T,ms=new T;function Bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xm=new Fi,Gr=new T,Hl=new T,Jn=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Hl)),this.expandByPoint(Gr.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new T,zl=new T,ka=new T,Zi=new T,kl=new T,Va=new T,Vl=new T,gr=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zl.copy(t).add(e).multiplyScalar(.5),ka.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ka),o=Zi.dot(this.direction),l=-Zi.dot(ka),c=Zi.lengthSq(),h=Math.abs(1-a*a),u,p,d,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let v=1/h;u*=v,p*=v,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zl).addScaledVector(ka,p),d}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){kl.subVectors(e,t),Va.subVectors(n,t),Vl.crossVectors(kl,Va);let a=this.direction.dot(Vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);let l=o*this.direction.dot(Va.crossVectors(Zi,Va));if(l<0)return null;let c=o*this.direction.dot(kl.cross(Zi));if(c<0||l+c>a)return null;let h=-o*Zi.dot(Vl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,p,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,p,d,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,g=c*h,v=c*u;e[0]=p+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,g=c*h,v=c*u;e[0]=p-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-p*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=p-v*u}else if(t.order==="XZY"){let p=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ym,t,$m)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ji.crossVectors(n,Tn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ji.crossVectors(n,Tn)),Ji.normalize(),Ga.crossVectors(Tn,Ji),s[0]=Ji.x,s[4]=Ga.x,s[8]=Tn.x,s[1]=Ji.y,s[5]=Ga.y,s[9]=Tn.y,s[2]=Ji.z,s[6]=Ga.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],v=n[6],m=n[10],f=n[14],y=n[3],M=n[7],_=n[11],C=n[15],S=s[0],R=s[4],w=s[8],b=s[12],E=s[1],P=s[5],U=s[9],N=s[13],V=s[2],J=s[6],X=s[10],rt=s[14],k=s[3],et=s[7],tt=s[11],ht=s[15];return r[0]=a*S+o*E+l*V+c*k,r[4]=a*R+o*P+l*J+c*et,r[8]=a*w+o*U+l*X+c*tt,r[12]=a*b+o*N+l*rt+c*ht,r[1]=h*S+u*E+p*V+d*k,r[5]=h*R+u*P+p*J+d*et,r[9]=h*w+u*U+p*X+d*tt,r[13]=h*b+u*N+p*rt+d*ht,r[2]=g*S+v*E+m*V+f*k,r[6]=g*R+v*P+m*J+f*et,r[10]=g*w+v*U+m*X+f*tt,r[14]=g*b+v*N+m*rt+f*ht,r[3]=y*S+M*E+_*V+C*k,r[7]=y*R+M*P+_*J+C*et,r[11]=y*w+M*U+_*X+C*tt,r[15]=y*b+M*N+_*rt+C*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*d-n*l*d)+v*(+e*l*d-e*c*p+r*a*p-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],f=t[15],y=u*m*c-v*p*c+v*l*d-o*m*d-u*l*f+o*p*f,M=g*p*c-h*m*c-g*l*d+a*m*d+h*l*f-a*p*f,_=h*v*c-g*u*c+g*o*d-a*v*d-h*o*f+a*u*f,C=g*u*l-h*v*l-g*o*p+a*v*p+h*o*m-a*u*m,S=e*y+n*M+s*_+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=y*R,t[1]=(v*p*r-u*m*r-v*s*d+n*m*d+u*s*f-n*p*f)*R,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*R,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*d-n*l*d)*R,t[4]=M*R,t[5]=(h*m*r-g*p*r+g*s*d-e*m*d-h*s*f+e*p*f)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*R,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*d+e*l*d)*R,t[8]=_*R,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*f-e*u*f)*R,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*R,t[12]=C*R,t[13]=(h*v*s-g*u*s+g*n*p-e*v*p-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,d=r*h,g=r*u,v=a*h,m=a*u,f=o*u,y=l*c,M=l*h,_=l*u,C=n.x,S=n.y,R=n.z;return s[0]=(1-(v+f))*C,s[1]=(d+_)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(p+f))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+M)*R,s[9]=(m-y)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),o=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let c=1/r,h=1/a,u=1/o;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Li){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,g;if(o===Li)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Mo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Li){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),p=(e+t)*c,d=(n+s)*h,g,v;if(o===Li)g=(a+r)*u,v=-2*u;else if(o===Mo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new T,Yn=new Xt,Ym=new T(0,0,0),$m=new T(1,1,1),Ji=new T,Ga=new T,Tn=new T,md=new Xt,gd=new _e,En=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zm=0,vd=new T,Ys=new _e,Ai=new Xt,Wa=new T,Wr=new T,Jm=new T,Km=new _e,xd=new T(1,0,0),yd=new T(0,1,0),_d=new T(0,0,1),Md={type:"added"},Qm={type:"removed"},$s={type:"childadded",child:null},Gl={type:"childremoved",child:null},qe=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new T,e=new En,n=new _e,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Jt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Wr,Wa,this.up):Ai.lookAt(Wa,Wr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qm),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Km,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new T(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new T,Ri=new T,Wl=new T,Ci=new T,Zs=new T,Js=new T,bd=new T,ql=new T,Xl=new T,Yl=new T,$l=new Te,Zl=new Te,Jl=new Te,ts=class i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ri.subVectors(n,e),Wl.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Ri),l=$n.dot(Wl),c=Ri.dot(Ri),h=Ri.dot(Wl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return $l.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),$l.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),Jl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector(Jl,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ri.subVectors(t,e),$n.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),$n.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),Js.subVectors(r,n),ql.subVectors(t,n);let l=Zs.dot(ql),c=Js.dot(ql);if(l<=0&&c<=0)return e.copy(n);Xl.subVectors(t,s);let h=Zs.dot(Xl),u=Js.dot(Xl);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Zs,a);Yl.subVectors(t,r);let d=Zs.dot(Yl),g=Js.dot(Yl);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Js,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return bd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(bd,o);let f=1/(m+v+p);return a=v*f,o=p*f,e.copy(n).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=tu(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ie){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ie){return se.fromWorkingColorSpace(fn.copy(this),t),Math.round(nn(fn.r*255,0,255))*65536+Math.round(nn(fn.g*255,0,255))*256+Math.round(nn(fn.b*255,0,255))}getHexString(t=ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=ie){se.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(qa);let n=na(Ki.h,qa.h,e),s=na(Ki.s,qa.s,e),r=na(Ki.l,qa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Rt;Rt.NAMES=Lf;var jm=0,di=class extends ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Di(),this.name="",this.blending=or,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=aa,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ie=class extends di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new T,Xa=new ot,ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qc&&(t.usage=this.usage),t}};var wo=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var To=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},t0=0,Nn=new Xt,Ql=new qe,Ks=new T,An=new Fi,qr=new Fi,en=new T,le=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?To:wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(An.min,qr.min),An.expandByPoint(en),en.addVectors(An.max,qr.max),An.expandByPoint(en)):(An.expandByPoint(qr.min),An.expandByPoint(qr.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(t,c),en.add(Ks)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new T,l[w]=new T;let c=new T,h=new T,u=new T,p=new ot,d=new ot,g=new ot,v=new T,m=new T;function f(w,b,E){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,E),p.fromBufferAttribute(r,w),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(p),g.sub(p);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[w].add(v),o[b].add(v),o[E].add(v),l[w].add(m),l[b].add(m),l[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,b=y.length;w<b;++w){let E=y[w],P=E.start,U=E.count;for(let N=P,V=P+U;N<V;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new T,_=new T,C=new T,S=new T;function R(w){C.fromBufferAttribute(s,w),S.copy(C);let b=o[w];M.copy(b),M.sub(C.multiplyScalar(C.dot(b))).normalize(),_.crossVectors(S,b);let P=_.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,P)}for(let w=0,b=y.length;w<b;++w){let E=y[w],P=E.start,U=E.count;for(let N=P,V=P+U;N<V;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new T,r=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new ne(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new Xt,gs=new gr,Ya=new Jn,Sd=new T,$a=new T,Za=new T,Ja=new T,jl=new T,Ka=new T,wd=new T,Qa=new T,Et=class extends qe{constructor(t=new le,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(jl.fromBufferAttribute(u,t),a?Ka.addScaledVector(jl,h):Ka.addScaledVector(jl.sub(e),h))}e.add(Ka)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Ya.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ya,Sd)===null||gs.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let m=p[g],f=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,C=M;_<C;_+=3){let S=o.getX(_),R=o.getX(_+1),w=o.getX(_+2);s=ja(this,f,t,n,c,h,u,S,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=ja(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let m=p[g],f=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,C=M;_<C;_+=3){let S=_,R=_+1,w=_+2;s=ja(this,f,t,n,c,h,u,S,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,f=v;m<f;m+=3){let y=m,M=m+1,_=m+2;s=ja(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function e0(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:i}}function ja(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,$a),i.getVertexPosition(l,Za),i.getVertexPosition(c,Ja);let h=e0(i,t,e,n,$a,Za,Ja,wd);if(h){let u=new T;ts.getBarycoord(wd,$a,Za,Ja,u),s&&(h.uv=ts.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=ts.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new T,materialIndex:0};ts.getNormal($a,Za,Ja,p.normal),h.face=p,h.barycoord=u}return h}var Ft=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(v,m,f,y,M,_,C,S,R,w,b){let E=_/R,P=C/w,U=_/2,N=C/2,V=S/2,J=R+1,X=w+1,rt=0,k=0,et=new T;for(let tt=0;tt<X;tt++){let ht=tt*P-N;for(let Bt=0;Bt<J;Bt++){let Kt=Bt*E-U;et[v]=Kt*y,et[m]=ht*M,et[f]=V,c.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[f]=S>0?1:-1,h.push(et.x,et.y,et.z),u.push(Bt/R),u.push(1-tt/w),rt+=1}}for(let tt=0;tt<w;tt++)for(let ht=0;ht<R;ht++){let Bt=p+ht+J*tt,Kt=p+ht+J*(tt+1),K=p+(ht+1)+J*(tt+1),z=p+(ht+1)+J*tt;l.push(Bt,Kt,z),l.push(Kt,K,z),k+=6}o.addGroup(d,k,b),d+=k,p+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function n0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Df(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var rs={clone:vr,merge:xn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=n0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ao=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new T,Td=new ot,Ad=new ot,We=class extends Ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ad),e.subVectors(Ad,Td)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ea*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qs=-90,js=1,nh=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Qs,js,t,e);s.layers=this.layers,this.add(s);let r=new We(Qs,js,t,e);r.layers=this.layers,this.add(r);let a=new We(Qs,js,t,e);a.layers=this.layers,this.add(a);let o=new We(Qs,js,t,e);o.layers=this.layers,this.add(o);let l=new We(Qs,js,t,e);l.layers=this.layers,this.add(l);let c=new We(Qs,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ro=class extends bn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:dr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ih=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:hi});r.uniforms.tEquirect.value=e;let a=new Et(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=Rn),new nh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tc=new T,r0=new T,a0=new Jt,Ii=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a0.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Jn,to=new T,ha=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],d=s[8],g=s[9],v=s[10],m=s[11],f=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,p-c,m-d,_-f).normalize(),n[1].setComponents(l+r,p+c,m+d,_+f).normalize(),n[2].setComponents(l+a,p+h,m+g,_+y).normalize(),n[3].setComponents(l-a,p-h,m-g,_-y).normalize(),n[4].setComponents(l-o,p-u,m-v,_-M).normalize(),e===Li)n[5].setComponents(l+o,p+u,m+v,_+M).normalize();else if(e===Mo)n[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ae=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,d=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let y=f*p-a;for(let M=0;M<c;M++){let _=M*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let M=y+c*f,_=y+c*(f+1),C=y+1+c*(f+1),S=y+1+c*f;d.push(M,_,S),d.push(_,C,S)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,og=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,Ev=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,Nv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,Hv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:v0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:_0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:I0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:U0,displacementmap_vertex:N0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:H0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:V0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:tg,envmap_vertex:W0,fog_vertex:q0,fog_pars_vertex:X0,fog_fragment:Y0,fog_pars_fragment:$0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:J0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Q0,lights_pars_begin:j0,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:ag,lights_fragment_begin:og,lights_fragment_maps:lg,lights_fragment_end:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:fg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:vg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:yg,morphinstance_vertex:_g,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Eg,morphtarget_vertex:Sg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:Hg,dithering_pars_fragment:zg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:qg,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:$g,skinning_vertex:Zg,skinnormal_vertex:Jg,specularmap_fragment:Kg,specularmap_pars_fragment:Qg,tonemapping_fragment:jg,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:av,background_vert:ov,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:dv,depth_vert:fv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:vv,equirect_frag:xv,linedashed_vert:yv,linedashed_frag:_v,meshbasic_vert:Mv,meshbasic_frag:bv,meshlambert_vert:Ev,meshlambert_frag:Sv,meshmatcap_vert:wv,meshmatcap_frag:Tv,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Uv,points_vert:Nv,points_frag:Fv,shadow_vert:Ov,shadow_frag:Bv,sprite_vert:Hv,sprite_frag:zv},gt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},oi={basic:{uniforms:xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:xn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:xn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:xn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:xn([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:xn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:xn([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:xn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:xn([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:xn([gt.common,gt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:xn([gt.lights,gt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};oi.physical={uniforms:xn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var eo={r:0,b:0,g:0},xs=new En,kv=new Xt;function Vv(i,t,e,n,s,r,a){let o=new Rt(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1,_=g(y);_===null?f(o,l):_&&_.isColor&&(f(_,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===qo)?(h===void 0&&(h=new Et(new Ft(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:vr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(M.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(xs)),h.material.toneMapped=se.getTransfer(_.colorSpace)!==ye,(u!==_||p!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Et(new Ae(2,2),new re({name:"BackgroundMaterial",uniforms:vr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=se.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,M){y.getRGB(eo,Df(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:v,addToRenderList:m}}function Gv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(E,P,U,N,V){let J=!1,X=u(N,U,P);r!==X&&(r=X,c(r.object)),J=d(E,N,U,V),J&&g(E,N,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(E,P,U,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,P,U){let N=U.wireframe===!0,V=n[E.id];V===void 0&&(V={},n[E.id]=V);let J=V[P.id];J===void 0&&(J={},V[P.id]=J);let X=J[N];return X===void 0&&(X=p(l()),J[N]=X),X}function p(E){let P=[],U=[],N=[];for(let V=0;V<e;V++)P[V]=0,U[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:N,object:E,attributes:{},index:null}}function d(E,P,U,N){let V=r.attributes,J=P.attributes,X=0,rt=U.getAttributes();for(let k in rt)if(rt[k].location>=0){let tt=V[k],ht=J[k];if(ht===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor)),tt===void 0||tt.attribute!==ht||ht&&tt.data!==ht.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(E,P,U,N){let V={},J=P.attributes,X=0,rt=U.getAttributes();for(let k in rt)if(rt[k].location>=0){let tt=J[k];tt===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor));let ht={};ht.attribute=tt,tt&&tt.data&&(ht.data=tt.data),V[k]=ht,X++}r.attributes=V,r.attributesNum=X,r.index=N}function v(){let E=r.newAttributes;for(let P=0,U=E.length;P<U;P++)E[P]=0}function m(E){f(E,0)}function f(E,P){let U=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;U[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),V[E]!==P&&(i.vertexAttribDivisor(E,P),V[E]=P)}function y(){let E=r.newAttributes,P=r.enabledAttributes;for(let U=0,N=P.length;U<N;U++)P[U]!==E[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function M(E,P,U,N,V,J,X){X===!0?i.vertexAttribIPointer(E,P,U,V,J):i.vertexAttribPointer(E,P,U,N,V,J)}function _(E,P,U,N){v();let V=N.attributes,J=U.getAttributes(),X=P.defaultAttributeValues;for(let rt in J){let k=J[rt];if(k.location>=0){let et=V[rt];if(et===void 0&&(rt==="instanceMatrix"&&E.instanceMatrix&&(et=E.instanceMatrix),rt==="instanceColor"&&E.instanceColor&&(et=E.instanceColor)),et!==void 0){let tt=et.normalized,ht=et.itemSize,Bt=t.get(et);if(Bt===void 0)continue;let Kt=Bt.buffer,K=Bt.type,z=Bt.bytesPerElement,Y=K===i.INT||K===i.UNSIGNED_INT||et.gpuType===Yh;if(et.isInterleavedBufferAttribute){let j=et.data,pt=j.stride,mt=et.offset;if(j.isInstancedInterleavedBuffer){for(let St=0;St<k.locationSize;St++)f(k.location+St,j.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<k.locationSize;St++)m(k.location+St);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let St=0;St<k.locationSize;St++)M(k.location+St,ht/k.locationSize,K,tt,pt*z,(mt+ht/k.locationSize*St)*z,Y)}else{if(et.isInstancedBufferAttribute){for(let j=0;j<k.locationSize;j++)f(k.location+j,et.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let j=0;j<k.locationSize;j++)m(k.location+j);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let j=0;j<k.locationSize;j++)M(k.location+j,ht/k.locationSize,K,tt,ht*z,ht/k.locationSize*j*z,Y)}}else if(X!==void 0){let tt=X[rt];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(k.location,tt);break;case 3:i.vertexAttrib3fv(k.location,tt);break;case 4:i.vertexAttrib4fv(k.location,tt);break;default:i.vertexAttrib1fv(k.location,tt)}}}}y()}function C(){w();for(let E in n){let P=n[E];for(let U in P){let N=P[U];for(let V in N)h(N[V].object),delete N[V];delete P[U]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let U in P){let N=P[U];for(let V in N)h(N[V].object),delete N[V];delete P[U]}delete n[E.id]}function R(E){for(let P in n){let U=n[P];if(U[E.id]===void 0)continue;let N=U[E.id];for(let V in N)h(N[V].object),delete N[V];delete U[E.id]}}function w(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Wv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let w=R===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ni&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!w)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:S}}function Xv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ii,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=f.clippingState||null;l.value=_,_=h(g,p,M,d);for(let C=0;C!==M;++C)_[C]=e[C];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=d+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=d;M!==v;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Yv(i){let t=new WeakMap;function e(a,o){return o===bc?a.mapping=dr:o===Ec&&(a.mapping=fr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===bc||o===Ec)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ih(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var is=class extends Ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ar=4,Rd=[.125,.215,.35,.446,.526,.582],bs=20,ec=new is,Cd=new Rt,nc=null,ic=0,sc=0,rc=!1,_s=(1+Math.sqrt(5))/2,tr=1/_s,Pd=[new T(-_s,tr,0),new T(_s,tr,0),new T(-tr,0,_s),new T(tr,0,_s),new T(0,_s,-tr),new T(0,_s,tr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],xr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dr||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Sn,format:Mn,colorSpace:Sr,depthBuffer:!1},s=Id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$v(r)),this._blurMaterial=Zv(r,t,e)}return s}_compileMaterial(t){let e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,ec)}_sceneToCubeUV(t,e,n,s){let o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Cd),h.toneMapping=ui,h.autoClear=!1;let d=new Ie({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new Et(new Ft,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Cd),v=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let M=this._cubeSize;no(s,y*M,f>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===dr||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;no(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pd[(s-r-1)%Pd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let f=[],y=0;for(let R=0;R<bs;++R){let w=R/v,b=Math.exp(-w*w/2);f.push(b),R===0?y+=b:R<m&&(y+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let _=this._sizeLods[s],C=3*_*(s>M-ar?s-M+ar:0),S=4*(this._cubeSize-_);no(e,C,S,3*_,2*_),l.setRenderTarget(e),l.render(u,ec)}};function $v(i){let t=[],e=[],n=[],s=i,r=i-ar+1+Rd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ar?l=Rd[a-i+ar-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*d),M=new Float32Array(m*g*d),_=new Float32Array(f*g*d);for(let S=0;S<d;S++){let R=S%3*2/3-1,w=S>2?0:-1,b=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];y.set(b,v*g*S),M.set(p,m*g*S);let E=[S,S,S,S,S,S];_.set(E,f*g*S)}let C=new le;C.setAttribute("position",new ne(y,v)),C.setAttribute("uv",new ne(M,m)),C.setAttribute("faceIndex",new ne(_,f)),t.push(C),s>ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Id(i,t,e){let n=new an(i,t,e);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zv(i,t,e){let n=new Float32Array(bs),s=new T(0,1,0);return new re({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eu(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ld(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Dd(){return new re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function eu(){return`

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
	`}function Jv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===bc||l===Ec,h=l===dr||l===fr;if(c||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new xr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Kv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let v=p.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let p=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let M=0,_=y.length;M<_;M+=3){let C=y[M+0],S=y[M+1],R=y[M+2];p.push(C,S,S,R,R,C)}}else if(g!==void 0){let y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let C=M+0,S=M+1,R=M+2;p.push(C,S,S,R,R,C)}}else return;let m=new(If(p)?To:wo)(p,1);m.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function jv(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*a,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];e.update(m,n,1)}function u(p,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/a,d[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=d[y]*v[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ex(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*C*4*u),R=new So(S,_,C,u);R.type=ci,R.needsUpdate=!0;let w=M*4;for(let E=0;E<u;E++){let P=m[E],U=f[E],N=y[E],V=_*C*4*E;for(let J=0;J<P.count;J++){let X=J*w;d===!0&&(s.fromBufferAttribute(P,J),S[V+X+0]=s.x,S[V+X+1]=s.y,S[V+X+2]=s.z,S[V+X+3]=0),g===!0&&(s.fromBufferAttribute(U,J),S[V+X+4]=s.x,S[V+X+5]=s.y,S[V+X+6]=s.z,S[V+X+7]=0),v===!0&&(s.fromBufferAttribute(N,J),S[V+X+8]=s.x,S[V+X+9]=s.y,S[V+X+10]=s.z,S[V+X+11]=N.itemSize===4?s.w:1)}}p={count:u,texture:R,size:new ot(_,C)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function nx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Co=class extends bn{constructor(t,e,n,s,r,a,o,l,c,h=lr){if(h!==lr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=Ss),n===void 0&&h===mr&&(n=pr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nf=new bn,Ud=new Co(1,1),Ff=new So,Of=new eh,Bf=new Ro,Nd=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),Hd=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yo(i,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),Ze(e,n)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),Ze(e,n)}}function cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),Ze(e,n)}}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ud.compareFunction=Pf,r=Ud):r=Nf,e.setTexture2D(t||r,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Of,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bf,s)}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ff,s)}function bx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return Mx}}function Ex(i,t){i.uniform1fv(this.addr,t)}function Sx(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function wx(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Tx(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ax(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rx(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cx(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Px(i,t){i.uniform1iv(this.addr,t)}function Ix(i,t){i.uniform2iv(this.addr,t)}function Lx(i,t){i.uniform3iv(this.addr,t)}function Dx(i,t){i.uniform4iv(this.addr,t)}function Ux(i,t){i.uniform1uiv(this.addr,t)}function Nx(i,t){i.uniform2uiv(this.addr,t)}function Fx(i,t){i.uniform3uiv(this.addr,t)}function Ox(i,t){i.uniform4uiv(this.addr,t)}function Bx(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Nf,r[a])}function Hx(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Of,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bf,r[a])}function kx(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ff,r[a])}function Vx(i){switch(i){case 5126:return Ex;case 35664:return Sx;case 35665:return wx;case 35666:return Tx;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Ux;case 36294:return Nx;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}var sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bx(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vx(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}function Gx(i,t,e){let n=i.name,s=n.length;for(ac.lastIndex=0;;){let r=ac.exec(n),a=ac.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zd(e,c===void 0?new sh(o,i,t):new rh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ah(o),zd(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Gx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wx=37297,qx=0;function Xx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vd=new Jt;function Yx(i){se._getMatrix(Vd,se.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Xo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xx(i.getShaderSource(t),a)}else return s}function $x(i,t){let e=Yx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zx(i,t){let e;switch(t){case Vh:e="Linear";break;case Gh:e="Reinhard";break;case Wh:e="Cineon";break;case pa:e="ACESFilmic";break;case qh:e="AgX";break;case Xh:e="Neutral";break;case dm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var io=new T;function Jx(){se.getLuminanceCoefficients(io);let i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ta(i){return i!==""}function Wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(ty,ny)}var ey=new Map;function ny(i,t){let e=jt[t];if(e===void 0){let n=ey.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oh(e)}var iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(iy,sy)}function sy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ry(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function ay(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case fr:t="ENVMAP_TYPE_CUBE";break;case qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function ly(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xf:t="ENVMAP_BLENDING_MULTIPLY";break;case hm:t="ENVMAP_BLENDING_MIX";break;case um:t="ENVMAP_BLENDING_ADD";break}return t}function cy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ry(e),c=ay(e),h=oy(e),u=ly(e),p=cy(e),d=Kx(e),g=Qx(r),v=s.createProgram(),m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ta).join(`
`),f.length>0&&(f+=`
`)):(m=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),f=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?jt.tonemapping_pars_fragment:"",e.toneMapping!==ui?Zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),Jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),a=oh(a),a=Wd(a,e),a=qd(a,e),o=oh(o),o=Wd(o,e),o=qd(o,e),a=Xd(a),o=Xd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=y+m+a,_=y+f+o,C=kd(s,s.VERTEX_SHADER,M),S=kd(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(S).trim(),J=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,S);else{let rt=Gd(s,C,"vertex"),k=Gd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+rt+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||V==="")&&(X=!1);X&&(P.diagnostics={runnable:J,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:f}})}s.deleteShader(C),s.deleteShader(S),w=new hr(s,v),b=jx(s,v)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,Wx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=S,this}var uy=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ch(t),e.set(t,n)),n}},ch=class{constructor(t){this.id=uy++,this.code=t,this.usedTimes=0}};function dy(i,t,e,n,s,r,a){let o=new ca,l=new lh,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,E,P,U,N){let V=U.fog,J=N.geometry,X=b.isMeshStandardMaterial?U.environment:null,rt=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),k=rt&&rt.mapping===qo?rt.image.height:null,et=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ht=tt!==void 0?tt.length:0,Bt=0;J.morphAttributes.position!==void 0&&(Bt=1),J.morphAttributes.normal!==void 0&&(Bt=2),J.morphAttributes.color!==void 0&&(Bt=3);let Kt,K,z,Y;if(et){let Me=oi[et];Kt=Me.vertexShader,K=Me.fragmentShader}else Kt=b.vertexShader,K=b.fragmentShader,l.update(b),z=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let j=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),mt=N.isInstancedMesh===!0,St=N.isBatchedMesh===!0,Yt=!!b.map,Ht=!!b.matcap,he=!!rt,F=!!b.aoMap,we=!!b.lightMap,Vt=!!b.bumpMap,Gt=!!b.normalMap,Dt=!!b.displacementMap,Re=!!b.emissiveMap,Ot=!!b.metalnessMap,D=!!b.roughnessMap,A=b.anisotropy>0,G=b.clearcoat>0,it=b.dispersion>0,at=b.iridescence>0,nt=b.sheen>0,Ut=b.transmission>0,xt=A&&!!b.anisotropyMap,wt=G&&!!b.clearcoatMap,oe=G&&!!b.clearcoatNormalMap,lt=G&&!!b.clearcoatRoughnessMap,Tt=at&&!!b.iridescenceMap,zt=at&&!!b.iridescenceThicknessMap,Wt=nt&&!!b.sheenColorMap,At=nt&&!!b.sheenRoughnessMap,ae=!!b.specularMap,Qt=!!b.specularColorMap,Ce=!!b.specularIntensityMap,O=Ut&&!!b.transmissionMap,vt=Ut&&!!b.thicknessMap,Z=!!b.gradientMap,st=!!b.alphaMap,bt=b.alphaTest>0,yt=!!b.alphaHash,$t=!!b.extensions,ze=ui;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ze=i.toneMapping);let un={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:K,defines:b.defines,customVertexShaderID:z,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:St,batchingColor:St&&N._colorsTexture!==null,instancing:mt,instancingColor:mt&&N.instanceColor!==null,instancingMorph:mt&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Sr,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:Ht,envMap:he,envMapMode:he&&rt.mapping,envMapCubeUVHeight:k,aoMap:F,lightMap:we,bumpMap:Vt,normalMap:Gt,displacementMap:p&&Dt,emissiveMap:Re,normalMapObjectSpace:Gt&&b.normalMapType===gm,normalMapTangentSpace:Gt&&b.normalMapType===Cf,metalnessMap:Ot,roughnessMap:D,anisotropy:A,anisotropyMap:xt,clearcoat:G,clearcoatMap:wt,clearcoatNormalMap:oe,clearcoatRoughnessMap:lt,dispersion:it,iridescence:at,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:nt,sheenColorMap:Wt,sheenRoughnessMap:At,specularMap:ae,specularColorMap:Qt,specularIntensityMap:Ce,transmission:Ut,transmissionMap:O,thicknessMap:vt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===or&&b.alphaToCoverage===!1,alphaMap:st,alphaTest:bt,alphaHash:yt,combine:b.combine,mapUv:Yt&&v(b.map.channel),aoMapUv:F&&v(b.aoMap.channel),lightMapUv:we&&v(b.lightMap.channel),bumpMapUv:Vt&&v(b.bumpMap.channel),normalMapUv:Gt&&v(b.normalMap.channel),displacementMapUv:Dt&&v(b.displacementMap.channel),emissiveMapUv:Re&&v(b.emissiveMap.channel),metalnessMapUv:Ot&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:xt&&v(b.anisotropyMap.channel),clearcoatMapUv:wt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(b.sheenRoughnessMap.channel),specularMapUv:ae&&v(b.specularMap.channel),specularColorMapUv:Qt&&v(b.specularColorMap.channel),specularIntensityMapUv:Ce&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:vt&&v(b.thicknessMap.channel),alphaMapUv:st&&v(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Gt||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(Yt||st),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===ye,decodeVideoTextureEmissive:Re&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===ye,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pe,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$t&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return un.vertexUv1s=c.has(1),un.vertexUv2s=c.has(2),un.vertexUv3s=c.has(3),c.clear(),un}function f(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)E.push(P),E.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(E,b),M(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function y(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function M(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let E=g[b.type],P;if(E){let U=oi[E];P=rs.clone(U.uniforms)}else P=b.uniforms;return P}function C(b,E){let P;for(let U=0,N=h.length;U<N;U++){let V=h[U];if(V.cacheKey===E){P=V,++P.usedTimes;break}}return P===void 0&&(P=new hy(i,E,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:C,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:w}}function fy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function py(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,d,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,p,d,g,v,m){let f=a(u,p,d,g,v,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(u,p,d,g,v,m){let f=a(u,p,d,g,v,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||py),n.length>1&&n.sort(p||$d),s.length>1&&s.sort(p||$d)}function h(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function my(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zd,i.set(n,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Rt};break;case"SpotLight":e={position:new T,direction:new T,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function vy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xy=0;function yy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _y(i){let t=new gy,e=vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let s=new T,r=new Xt,a=new Xt;function o(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,f=0,y=0,M=0,_=0,C=0,S=0,R=0;c.sort(yy);for(let b=0,E=c.length;b<E;b++){let P=c[b],U=P.color,N=P.intensity,V=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*N,u+=U.g*N,p+=U.b*N;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],N);R++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let rt=P.shadow,k=e.get(P);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=X,d++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(U).multiplyScalar(N),X.distance=V,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;let rt=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,rt.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[v]=rt.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=J,_++}v++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(U).multiplyScalar(N),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let rt=P.shadow,k=e.get(P);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,k.shadowCameraNear=rt.camera.near,k.shadowCameraFar=rt.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(N),X.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==y||w.numPointShadows!==M||w.numSpotShadows!==_||w.numSpotMaps!==C||w.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,w.directionalLength=d,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=y,w.numPointShadows=M,w.numSpotShadows=_,w.numSpotMaps=C,w.numLightProbes=R,n.version=xy++)}function l(c,h){let u=0,p=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let M=c[f];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Jd(i){let t=new _y(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function My(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Jd(i),t.set(s,[o])):r>=a.length?(o=new Jd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var hh=class extends di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uh=class extends di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`;function Sy(i,t,e){let n=new ha,s=new ot,r=new ot,a=new Te,o=new hh({depthPacking:mm}),l=new uh,c={},h=e.maxTextureSize,u={[es]:ke,[ke]:es,[pe]:pe},p=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:by,fragmentShader:Ey}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let f=this.type;this.render=function(S,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=f!==Pi&&this.type===Pi,V=f===Pi&&this.type!==Pi;for(let J=0,X=S.length;J<X;J++){let rt=S[J],k=rt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let et=k.getFrameExtents();if(s.multiply(et),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,k.mapSize.y=r.y)),k.map===null||N===!0||V===!0){let ht=this.type!==Pi?{minFilter:Cn,magFilter:Cn}:{};k.map!==null&&k.map.dispose(),k.map=new an(s.x,s.y,ht),k.map.texture.name=rt.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let tt=k.getViewportCount();for(let ht=0;ht<tt;ht++){let Bt=k.getViewport(ht);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),U.viewport(a),k.updateMatrices(rt,ht),n=k.getFrustum(),_(R,w,k.camera,rt,this.type)}k.isPointLightShadow!==!0&&this.type===Pi&&y(k,w),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,E,P)};function y(S,R){let w=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new an(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,w,p,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,w,d,v,null)}function M(S,R,w,b){let E=null,P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let U=E.uuid,N=R.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let J=V[N];J===void 0&&(J=E.clone(),V[N]=J,R.addEventListener("dispose",C)),E=J}if(E.visible=R.visible,E.wireframe=R.wireframe,b===Pi?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:u[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=w}return E}function _(S,R,w,b,E){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let N=t.update(S),V=S.material;if(Array.isArray(V)){let J=N.groups;for(let X=0,rt=J.length;X<rt;X++){let k=J[X],et=V[k.materialIndex];if(et&&et.visible){let tt=M(S,et,b,E);S.onBeforeShadow(i,S,R,w,N,tt,k),i.renderBufferDirect(w,null,N,tt,S,k),S.onAfterShadow(i,S,R,w,N,tt,k)}}}else if(V.visible){let J=M(S,V,b,E);S.onBeforeShadow(i,S,R,w,N,J,null),i.renderBufferDirect(w,null,N,J,S,null),S.onAfterShadow(i,S,R,w,N,J,null)}}let U=S.children;for(let N=0,V=U.length;N<V;N++)_(U[N],R,w,b,E)}function C(S){S.target.removeEventListener("dispose",C);for(let w in c){let b=c[w],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var wy={[mc]:gc,[vc]:_c,[xc]:Mc,[ur]:yc,[gc]:mc,[_c]:vc,[Mc]:xc,[yc]:ur};function Ty(i,t){function e(){let O=!1,vt=new Te,Z=null,st=new Te(0,0,0,0);return{setMask:function(bt){Z!==bt&&!O&&(i.colorMask(bt,bt,bt,bt),Z=bt)},setLocked:function(bt){O=bt},setClear:function(bt,yt,$t,ze,un){un===!0&&(bt*=ze,yt*=ze,$t*=ze),vt.set(bt,yt,$t,ze),st.equals(vt)===!1&&(i.clearColor(bt,yt,$t,ze),st.copy(vt))},reset:function(){O=!1,Z=null,st.set(-1,0,0,0)}}}function n(){let O=!1,vt=!1,Z=null,st=null,bt=null;return{setReversed:function(yt){if(vt!==yt){let $t=t.get("EXT_clip_control");vt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let ze=bt;bt=null,this.setClear(ze)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?j(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(yt){Z!==yt&&!O&&(i.depthMask(yt),Z=yt)},setFunc:function(yt){if(vt&&(yt=wy[yt]),st!==yt){switch(yt){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=yt}},setLocked:function(yt){O=yt},setClear:function(yt){bt!==yt&&(vt&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){O=!1,Z=null,st=null,bt=null,vt=!1}}}function s(){let O=!1,vt=null,Z=null,st=null,bt=null,yt=null,$t=null,ze=null,un=null;return{setTest:function(Me){O||(Me?j(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Me){vt!==Me&&!O&&(i.stencilMask(Me),vt=Me)},setFunc:function(Me,Wn,Ei){(Z!==Me||st!==Wn||bt!==Ei)&&(i.stencilFunc(Me,Wn,Ei),Z=Me,st=Wn,bt=Ei)},setOp:function(Me,Wn,Ei){(yt!==Me||$t!==Wn||ze!==Ei)&&(i.stencilOp(Me,Wn,Ei),yt=Me,$t=Wn,ze=Ei)},setLocked:function(Me){O=Me},setClear:function(Me){un!==Me&&(i.clearStencil(Me),un=Me)},reset:function(){O=!1,vt=null,Z=null,st=null,bt=null,yt=null,$t=null,ze=null,un=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,y=null,M=null,_=null,C=null,S=null,R=new Rt(0,0,0),w=0,b=!1,E=null,P=null,U=null,N=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,rt=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=rt>=1):k.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=rt>=2);let et=null,tt={},ht=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Kt=new Te().fromArray(ht),K=new Te().fromArray(Bt);function z(O,vt,Z,st){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(O,yt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Z;$t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(vt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let Y={};Y[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ur),Vt(!1),Gt(ju),j(i.CULL_FACE),F(hi);function j(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function pt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function mt(O,vt){return u[O]!==vt?(i.bindFramebuffer(O,vt),u[O]=vt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function St(O,vt){let Z=d,st=!1;if(O){Z=p.get(vt),Z===void 0&&(Z=[],p.set(vt,Z));let bt=O.textures;if(Z.length!==bt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,$t=bt.length;yt<$t;yt++)Z[yt]=i.COLOR_ATTACHMENT0+yt;Z.length=bt.length,st=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,st=!0);st&&i.drawBuffers(Z)}function Yt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Ht={[Ms]:i.FUNC_ADD,[$p]:i.FUNC_SUBTRACT,[Zp]:i.FUNC_REVERSE_SUBTRACT};Ht[Jp]=i.MIN,Ht[Kp]=i.MAX;let he={[Qp]:i.ZERO,[kh]:i.ONE,[jp]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[rm]:i.SRC_ALPHA_SATURATE,[im]:i.DST_COLOR,[em]:i.DST_ALPHA,[tm]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[sm]:i.ONE_MINUS_DST_COLOR,[nm]:i.ONE_MINUS_DST_ALPHA,[am]:i.CONSTANT_COLOR,[om]:i.ONE_MINUS_CONSTANT_COLOR,[lm]:i.CONSTANT_ALPHA,[cm]:i.ONE_MINUS_CONSTANT_ALPHA};function F(O,vt,Z,st,bt,yt,$t,ze,un,Me){if(O===hi){v===!0&&(pt(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),O!==zh){if(O!==m||Me!==b){if((f!==Ms||_!==Ms)&&(i.blendEquation(i.FUNC_ADD),f=Ms,_=Ms),Me)switch(O){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,C=null,S=null,R.set(0,0,0),w=0,m=O,b=Me}return}bt=bt||vt,yt=yt||Z,$t=$t||st,(vt!==f||bt!==_)&&(i.blendEquationSeparate(Ht[vt],Ht[bt]),f=vt,_=bt),(Z!==y||st!==M||yt!==C||$t!==S)&&(i.blendFuncSeparate(he[Z],he[st],he[yt],he[$t]),y=Z,M=st,C=yt,S=$t),(ze.equals(R)===!1||un!==w)&&(i.blendColor(ze.r,ze.g,ze.b,un),R.copy(ze),w=un),m=O,b=!1}function we(O,vt){O.side===pe?pt(i.CULL_FACE):j(i.CULL_FACE);let Z=O.side===ke;vt&&(Z=!Z),Vt(Z),O.blending===or&&O.transparent===!1?F(hi):F(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let st=O.stencilWrite;o.setTest(st),st&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(O){E!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),E=O)}function Gt(O){O!==Xp?(j(i.CULL_FACE),O!==P&&(O===ju?i.cullFace(i.BACK):O===Yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),P=O}function Dt(O){O!==U&&(X&&i.lineWidth(O),U=O)}function Re(O,vt,Z){O?(j(i.POLYGON_OFFSET_FILL),(N!==vt||V!==Z)&&(i.polygonOffset(vt,Z),N=vt,V=Z)):pt(i.POLYGON_OFFSET_FILL)}function Ot(O){O?j(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function D(O){O===void 0&&(O=i.TEXTURE0+J-1),et!==O&&(i.activeTexture(O),et=O)}function A(O,vt,Z){Z===void 0&&(et===null?Z=i.TEXTURE0+J-1:Z=et);let st=tt[Z];st===void 0&&(st={type:void 0,texture:void 0},tt[Z]=st),(st.type!==O||st.texture!==vt)&&(et!==Z&&(i.activeTexture(Z),et=Z),i.bindTexture(O,vt||Y[O]),st.type=O,st.texture=vt)}function G(){let O=tt[et];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(O){Kt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Kt.copy(O))}function At(O){K.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function ae(O,vt){let Z=c.get(vt);Z===void 0&&(Z=new WeakMap,c.set(vt,Z));let st=Z.get(O);st===void 0&&(st=i.getUniformBlockIndex(vt,O.name),Z.set(O,st))}function Qt(O,vt){let st=c.get(vt).get(O);l.get(vt)!==st&&(i.uniformBlockBinding(vt,st,O.__bindingPointIndex),l.set(vt,st))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,tt={},u={},p=new WeakMap,d=[],g=null,v=!1,m=null,f=null,y=null,M=null,_=null,C=null,S=null,R=new Rt(0,0,0),w=0,b=!1,E=null,P=null,U=null,N=null,V=null,Kt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:pt,bindFramebuffer:mt,drawBuffers:St,useProgram:Yt,setBlending:F,setMaterial:we,setFlipSided:Vt,setCullFace:Gt,setLineWidth:Dt,setPolygonOffset:Re,setScissorTest:Ot,activeTexture:D,bindTexture:A,unbindTexture:G,compressedTexImage2D:it,compressedTexImage3D:at,texImage2D:Tt,texImage3D:zt,updateUBOMapping:ae,uniformBlockBinding:Qt,texStorage2D:oe,texStorage3D:lt,texSubImage2D:nt,texSubImage3D:Ut,compressedTexSubImage2D:xt,compressedTexSubImage3D:wt,scissor:Wt,viewport:At,reset:Ce}}function Kd(i,t,e,n){let s=Ay(n);switch(e){case Ef:return i*t;case wf:return i*t;case Tf:return i*t*2;case Jh:return i*t/s.components*s.byteLength;case Kh:return i*t/s.components*s.byteLength;case Af:return i*t*2/s.components*s.byteLength;case Qh:return i*t*2/s.components*s.byteLength;case Sf:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case jh:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yo:case Xc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rf:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ay(i){switch(i){case Ni:case _f:return{byteLength:1,components:1};case oa:case Mf:case Sn:return{byteLength:2,components:1};case $h:case Zh:return{byteLength:2,components:4};case Ss:case Yh:case ci:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ry(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return d?new OffscreenCanvas(D,A):bo("canvas")}function v(D,A,G){let it=1,at=Ot(D);if((at.width>G||at.height>G)&&(it=G/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let nt=Math.floor(it*at.width),Ut=Math.floor(it*at.height);u===void 0&&(u=g(nt,Ut));let xt=A?g(nt,Ut):u;return xt.width=nt,xt.height=Ut,xt.getContext("2d").drawImage(D,0,0,nt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Ut+")."),xt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,A,G,it,at=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=A;if(A===i.RED&&(G===i.FLOAT&&(nt=i.R32F),G===i.HALF_FLOAT&&(nt=i.R16F),G===i.UNSIGNED_BYTE&&(nt=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.R8UI),G===i.UNSIGNED_SHORT&&(nt=i.R16UI),G===i.UNSIGNED_INT&&(nt=i.R32UI),G===i.BYTE&&(nt=i.R8I),G===i.SHORT&&(nt=i.R16I),G===i.INT&&(nt=i.R32I)),A===i.RG&&(G===i.FLOAT&&(nt=i.RG32F),G===i.HALF_FLOAT&&(nt=i.RG16F),G===i.UNSIGNED_BYTE&&(nt=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RG8UI),G===i.UNSIGNED_SHORT&&(nt=i.RG16UI),G===i.UNSIGNED_INT&&(nt=i.RG32UI),G===i.BYTE&&(nt=i.RG8I),G===i.SHORT&&(nt=i.RG16I),G===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),G===i.UNSIGNED_INT&&(nt=i.RGB32UI),G===i.BYTE&&(nt=i.RGB8I),G===i.SHORT&&(nt=i.RGB16I),G===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),G===i.UNSIGNED_INT&&(nt=i.RGBA32UI),G===i.BYTE&&(nt=i.RGBA8I),G===i.SHORT&&(nt=i.RGBA16I),G===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),A===i.RGBA){let Ut=at?Xo:se.getTransfer(it);G===i.FLOAT&&(nt=i.RGBA32F),G===i.HALF_FLOAT&&(nt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(nt=Ut===ye?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(D,A){let G;return D?A===null||A===Ss||A===pr?G=i.DEPTH24_STENCIL8:A===ci?G=i.DEPTH32F_STENCIL8:A===oa&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ss||A===pr?G=i.DEPTH_COMPONENT24:A===ci?G=i.DEPTH_COMPONENT32F:A===oa&&(G=i.DEPTH_COMPONENT16),G}function C(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Cn&&D.minFilter!==Rn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function S(D){let A=D.target;A.removeEventListener("dispose",S),w(A),A.isVideoTexture&&h.delete(A)}function R(D){let A=D.target;A.removeEventListener("dispose",R),E(A)}function w(D){let A=n.get(D);if(A.__webglInit===void 0)return;let G=D.source,it=p.get(G);if(it){let at=it[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(D),Object.keys(it).length===0&&p.delete(G)}n.remove(D)}function b(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let G=D.source,it=p.get(G);delete it[A.__cacheKey],a.memory.textures--}function E(D){let A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let at=0;at<A.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(A.__webglFramebuffer[it][at]);else i.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)i.deleteFramebuffer(A.__webglFramebuffer[it]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=D.textures;for(let it=0,at=G.length;it<at;it++){let nt=n.get(G[it]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(G[it])}n.remove(D)}let P=0;function U(){P=0}function N(){let D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function V(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function J(D,A){let G=n.get(D);if(D.isVideoTexture&&Dt(D),D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){let it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,D,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function X(D,A){let G=n.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function rt(D,A){let G=n.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function k(D,A){let G=n.get(D);if(D.version>0&&G.__version!==D.version){z(G,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let et={[rn]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Sc]:i.MIRRORED_REPEAT},tt={[Cn]:i.NEAREST,[fm]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Dl]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},ht={[vm]:i.NEVER,[Em]:i.ALWAYS,[xm]:i.LESS,[Pf]:i.LEQUAL,[ym]:i.EQUAL,[bm]:i.GEQUAL,[_m]:i.GREATER,[Mm]:i.NOTEQUAL};function Bt(D,A){if(A.type===ci&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Rn||A.magFilter===Dl||A.magFilter===Oa||A.magFilter===li||A.minFilter===Rn||A.minFilter===Dl||A.minFilter===Oa||A.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,et[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,et[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,et[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,tt[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,tt[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Cn||A.minFilter!==Oa&&A.minFilter!==li||A.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Kt(D,A){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",S));let it=A.source,at=p.get(it);at===void 0&&(at={},p.set(it,at));let nt=V(A);if(nt!==D.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),at[nt].usedTimes++;let Ut=at[D.__cacheKey];Ut!==void 0&&(at[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(A)),D.__cacheKey=nt,D.__webglTexture=at[nt].texture}return G}function K(D,A,G){let it=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=i.TEXTURE_3D);let at=Kt(D,A),nt=A.source;e.bindTexture(it,D.__webglTexture,i.TEXTURE0+G);let Ut=n.get(nt);if(nt.version!==Ut.__version||at===!0){e.activeTexture(i.TEXTURE0+G);let xt=se.getPrimaries(se.workingColorSpace),wt=A.colorSpace===ji?null:se.getPrimaries(A.colorSpace),oe=A.colorSpace===ji||xt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let lt=v(A.image,!1,s.maxTextureSize);lt=Re(A,lt);let Tt=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),Wt=M(A.internalFormat,Tt,zt,A.colorSpace,A.isVideoTexture);Bt(it,A);let At,ae=A.mipmaps,Qt=A.isVideoTexture!==!0,Ce=Ut.__version===void 0||at===!0,O=nt.dataReady,vt=C(A,lt);if(A.isDepthTexture)Wt=_(A.format===mr,A.type),Ce&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Wt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,lt.width,lt.height,0,Tt,zt,null));else if(A.isDataTexture)if(ae.length>0){Qt&&Ce&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,ae[0].width,ae[0].height);for(let Z=0,st=ae.length;Z<st;Z++)At=ae[Z],Qt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Z,Wt,At.width,At.height,0,Tt,zt,At.data);A.generateMipmaps=!1}else Qt?(Ce&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,lt.width,lt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Tt,zt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,lt.width,lt.height,0,Tt,zt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Qt&&Ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Wt,ae[0].width,ae[0].height,lt.depth);for(let Z=0,st=ae.length;Z<st;Z++)if(At=ae[Z],A.format!==Mn)if(Tt!==null)if(Qt){if(O)if(A.layerUpdates.size>0){let bt=Kd(At.width,At.height,A.format,A.type);for(let yt of A.layerUpdates){let $t=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,yt,At.width,At.height,1,Tt,$t)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,lt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Wt,At.width,At.height,lt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,lt.depth,Tt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Wt,At.width,At.height,lt.depth,0,Tt,zt,At.data)}else{Qt&&Ce&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,ae[0].width,ae[0].height);for(let Z=0,st=ae.length;Z<st;Z++)At=ae[Z],A.format!==Mn?Tt!==null?Qt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Wt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Z,Wt,At.width,At.height,0,Tt,zt,At.data)}else if(A.isDataArrayTexture)if(Qt){if(Ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Wt,lt.width,lt.height,lt.depth),O)if(A.layerUpdates.size>0){let Z=Kd(lt.width,lt.height,A.format,A.type);for(let st of A.layerUpdates){let bt=lt.data.subarray(st*Z/lt.data.BYTES_PER_ELEMENT,(st+1)*Z/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,Tt,zt,bt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,zt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,lt.width,lt.height,lt.depth,0,Tt,zt,lt.data);else if(A.isData3DTexture)Qt?(Ce&&e.texStorage3D(i.TEXTURE_3D,vt,Wt,lt.width,lt.height,lt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,zt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,lt.width,lt.height,lt.depth,0,Tt,zt,lt.data);else if(A.isFramebufferTexture){if(Ce)if(Qt)e.texStorage2D(i.TEXTURE_2D,vt,Wt,lt.width,lt.height);else{let Z=lt.width,st=lt.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Wt,Z,st,0,Tt,zt,null),Z>>=1,st>>=1}}else if(ae.length>0){if(Qt&&Ce){let Z=Ot(ae[0]);e.texStorage2D(i.TEXTURE_2D,vt,Wt,Z.width,Z.height)}for(let Z=0,st=ae.length;Z<st;Z++)At=ae[Z],Qt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt,zt,At):e.texImage2D(i.TEXTURE_2D,Z,Wt,Tt,zt,At);A.generateMipmaps=!1}else if(Qt){if(Ce){let Z=Ot(lt);e.texStorage2D(i.TEXTURE_2D,vt,Wt,Z.width,Z.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Tt,zt,lt);m(A)&&f(it),Ut.__version=nt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function z(D,A,G){if(A.image.length!==6)return;let it=Kt(D,A),at=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);let nt=n.get(at);if(at.version!==nt.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let Ut=se.getPrimaries(se.workingColorSpace),xt=A.colorSpace===ji?null:se.getPrimaries(A.colorSpace),wt=A.colorSpace===ji||Ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let oe=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,Tt=[];for(let st=0;st<6;st++)!oe&&!lt?Tt[st]=v(A.image[st],!0,s.maxCubemapSize):Tt[st]=lt?A.image[st].image:A.image[st],Tt[st]=Re(A,Tt[st]);let zt=Tt[0],Wt=r.convert(A.format,A.colorSpace),At=r.convert(A.type),ae=M(A.internalFormat,Wt,At,A.colorSpace),Qt=A.isVideoTexture!==!0,Ce=nt.__version===void 0||it===!0,O=at.dataReady,vt=C(A,zt);Bt(i.TEXTURE_CUBE_MAP,A);let Z;if(oe){Qt&&Ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ae,zt.width,zt.height);for(let st=0;st<6;st++){Z=Tt[st].mipmaps;for(let bt=0;bt<Z.length;bt++){let yt=Z[bt];A.format!==Mn?Wt!==null?Qt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,Wt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,ae,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,Wt,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,ae,yt.width,yt.height,0,Wt,At,yt.data)}}}else{if(Z=A.mipmaps,Qt&&Ce){Z.length>0&&vt++;let st=Ot(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ae,st.width,st.height)}for(let st=0;st<6;st++)if(lt){Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Tt[st].width,Tt[st].height,Wt,At,Tt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ae,Tt[st].width,Tt[st].height,0,Wt,At,Tt[st].data);for(let bt=0;bt<Z.length;bt++){let $t=Z[bt].image[st].image;Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,$t.width,$t.height,Wt,At,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,ae,$t.width,$t.height,0,Wt,At,$t.data)}}else{Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Wt,At,Tt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ae,Wt,At,Tt[st]);for(let bt=0;bt<Z.length;bt++){let yt=Z[bt];Qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,Wt,At,yt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,ae,Wt,At,yt.image[st])}}}m(A)&&f(i.TEXTURE_CUBE_MAP),nt.__version=at.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Y(D,A,G,it,at,nt){let Ut=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),wt=M(G.internalFormat,Ut,xt,G.colorSpace),oe=n.get(A),lt=n.get(G);if(lt.__renderTarget=A,!oe.__hasExternalTextures){let Tt=Math.max(1,A.width>>nt),zt=Math.max(1,A.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,wt,Tt,zt,A.depth,0,Ut,xt,null):e.texImage2D(at,nt,wt,Tt,zt,0,Ut,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,at,lt.__webglTexture,0,Vt(A)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,at,lt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let it=A.depthTexture,at=it&&it.isDepthTexture?it.type:null,nt=_(A.stencilBuffer,at),Ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Vt(A);Gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,nt,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,D)}else{let it=A.textures;for(let at=0;at<it.length;at++){let nt=it[at],Ut=r.convert(nt.format,nt.colorSpace),xt=r.convert(nt.type),wt=M(nt.internalFormat,Ut,xt,nt.colorSpace),oe=Vt(A);G&&Gt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,wt,A.width,A.height):Gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,wt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,wt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(A.depthTexture);it.__renderTarget=A,(!it.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),J(A.depthTexture,0);let at=it.__webglTexture,nt=Vt(A);if(A.depthTexture.format===lr)Gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(A.depthTexture.format===mr)Gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function mt(D){let A=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let it=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=it}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");pt(A.__webglFramebuffer,D)}else if(G){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=i.createRenderbuffer(),j(A.__webglDepthbuffer[it],D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),j(A.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(D,A,G){let it=n.get(D);A!==void 0&&Y(it.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&mt(D)}function Yt(D){let A=D.texture,G=n.get(D),it=n.get(A);D.addEventListener("dispose",R);let at=D.textures,nt=D.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=A.version,a.memory.textures++),nt){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let wt=0;wt<A.mipmaps.length;wt++)G.__webglFramebuffer[xt][wt]=i.createFramebuffer()}else G.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)G.__webglFramebuffer[xt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let xt=0,wt=at.length;xt<wt;xt++){let oe=n.get(at[xt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Gt(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<at.length;xt++){let wt=at[xt];G.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let oe=r.convert(wt.format,wt.colorSpace),lt=r.convert(wt.type),Tt=M(wt.internalFormat,oe,lt,wt.colorSpace,D.isXRRenderTarget===!0),zt=Vt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Tt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),j(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)Y(G.__webglFramebuffer[xt][wt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,wt);else Y(G.__webglFramebuffer[xt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,wt=at.length;xt<wt;xt++){let oe=at[xt],lt=n.get(oe);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Bt(i.TEXTURE_2D,oe),Y(G.__webglFramebuffer,D,oe,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(oe)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,it.__webglTexture),Bt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)Y(G.__webglFramebuffer[wt],D,A,i.COLOR_ATTACHMENT0,xt,wt);else Y(G.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,xt,0);m(A)&&f(xt),e.unbindTexture()}D.depthBuffer&&mt(D)}function Ht(D){let A=D.textures;for(let G=0,it=A.length;G<it;G++){let at=A[G];if(m(at)){let nt=y(D),Ut=n.get(at).__webglTexture;e.bindTexture(nt,Ut),f(nt),e.unbindTexture()}}}let he=[],F=[];function we(D){if(D.samples>0){if(Gt(D)===!1){let A=D.textures,G=D.width,it=D.height,at=i.COLOR_BUFFER_BIT,nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(D),xt=A.length>1;if(xt)for(let wt=0;wt<A.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let wt=0;wt<A.length;wt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[wt]);let oe=n.get(A[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,at,i.NEAREST),l===!0&&(he.length=0,F.length=0,he.push(i.COLOR_ATTACHMENT0+wt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(he.push(nt),F.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let wt=0;wt<A.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[wt]);let oe=n.get(A[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Vt(D){return Math.min(s.maxSamples,D.samples)}function Gt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Dt(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Re(D,A){let G=D.colorSpace,it=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Sr&&G!==ji&&(se.getTransfer(G)===ye?(it!==Mn||at!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Ot(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=k,this.rebindTextures=St,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Gt}function Cy(i,t){function e(n,s=ji){let r,a=se.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===$h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.BYTE;if(n===Mf)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Ef)return i.ALPHA;if(n===Sf)return i.RGB;if(n===Mn)return i.RGBA;if(n===wf)return i.LUMINANCE;if(n===Tf)return i.LUMINANCE_ALPHA;if(n===lr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Jh)return i.RED;if(n===Kh)return i.RED_INTEGER;if(n===Af)return i.RG;if(n===Qh)return i.RG_INTEGER;if(n===jh)return i.RGBA_INTEGER;if(n===mo||n===go||n===vo||n===xo)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===Hc||n===zc||n===kc||n===Vc||n===Gc||n===Wc||n===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===Xc||n===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rf||n===$c||n===Zc||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dh=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ct=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Py={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Py)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new re({vertexShader:Iy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,v=new fh,m=e.getContextAttributes(),f=null,y=null,M=[],_=[],C=new ot,S=null,R=new We;R.viewport=new Te;let w=new We;w.viewport=new Te;let b=[R,w],E=new dh,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let z=M[K];return z===void 0&&(z=new ia,M[K]=z),z.getTargetRaySpace()},this.getControllerGrip=function(K){let z=M[K];return z===void 0&&(z=new ia,M[K]=z),z.getGripSpace()},this.getHand=function(K){let z=M[K];return z===void 0&&(z=new ia,M[K]=z),z.getHandSpace()};function N(K){let z=_.indexOf(K.inputSource);if(z===-1)return;let Y=M[z];Y!==void 0&&(Y.update(K.inputSource,K.frame,c||a),Y.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let K=0;K<M.length;K++){let z=_[K];z!==null&&(_[K]=null,M[K].disconnect(z))}P=null,U=null,v.reset(),t.setRenderTarget(f),d=null,p=null,u=null,s=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new an(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let z=null,Y=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=m.stencil?mr:lr,Y=m.stencil?pr:Ss);let pt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(pt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new an(p.textureWidth,p.textureHeight,{format:Mn,type:Ni,depthTexture:new Co(p.textureWidth,p.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(K){for(let z=0;z<K.removed.length;z++){let Y=K.removed[z],j=_.indexOf(Y);j>=0&&(_[j]=null,M[j].disconnect(Y))}for(let z=0;z<K.added.length;z++){let Y=K.added[z],j=_.indexOf(Y);if(j===-1){for(let mt=0;mt<M.length;mt++)if(mt>=_.length){_.push(Y),j=mt;break}else if(_[mt]===null){_[mt]=Y,j=mt;break}if(j===-1)break}let pt=M[j];pt&&pt.connect(Y)}}let X=new T,rt=new T;function k(K,z,Y){X.setFromMatrixPosition(z.matrixWorld),rt.setFromMatrixPosition(Y.matrixWorld);let j=X.distanceTo(rt),pt=z.projectionMatrix.elements,mt=Y.projectionMatrix.elements,St=pt[14]/(pt[10]-1),Yt=pt[14]/(pt[10]+1),Ht=(pt[9]+1)/pt[5],he=(pt[9]-1)/pt[5],F=(pt[8]-1)/pt[0],we=(mt[8]+1)/mt[0],Vt=St*F,Gt=St*we,Dt=j/(-F+we),Re=Dt*-F;if(z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Re),K.translateZ(Dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),pt[10]===-1)K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Ot=St+Dt,D=Yt+Dt,A=Vt-Re,G=Gt+(j-Re),it=Ht*Yt/D*Ot,at=he*Yt/D*Ot;K.projectionMatrix.makePerspective(A,G,it,at,Ot,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function et(K,z){z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let z=K.near,Y=K.far;v.texture!==null&&(v.depthNear>0&&(z=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),E.near=w.near=R.near=z,E.far=w.far=R.far=Y,(P!==E.near||U!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,U=E.far),R.layers.mask=K.layers.mask|2,w.layers.mask=K.layers.mask|4,E.layers.mask=R.layers.mask|w.layers.mask;let j=K.parent,pt=E.cameras;et(E,j);for(let mt=0;mt<pt.length;mt++)et(pt[mt],j);pt.length===2?k(E,R,w):E.projectionMatrix.copy(R.projectionMatrix),tt(K,E,j)};function tt(K,z,Y){Y===null?K.matrix.copy(z.matrixWorld):(K.matrix.copy(Y.matrixWorld),K.matrix.invert(),K.matrix.multiply(z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=la*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let ht=null;function Bt(K,z){if(h=z.getViewerPose(c||a),g=z,h!==null){let Y=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let j=!1;Y.length!==E.cameras.length&&(E.cameras.length=0,j=!0);for(let mt=0;mt<Y.length;mt++){let St=Y[mt],Yt=null;if(d!==null)Yt=d.getViewport(St);else{let he=u.getViewSubImage(p,St);Yt=he.viewport,mt===0&&(t.setRenderTargetTextures(y,he.colorTexture,p.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(y))}let Ht=b[mt];Ht===void 0&&(Ht=new We,Ht.layers.enable(mt),Ht.viewport=new Te,b[mt]=Ht),Ht.matrix.fromArray(St.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(St.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),mt===0&&(E.matrix.copy(Ht.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),j===!0&&E.cameras.push(Ht)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let mt=u.getDepthInformation(Y[0]);mt&&mt.isValid&&mt.texture&&v.init(t,mt,s.renderState)}}for(let Y=0;Y<M.length;Y++){let j=_[Y],pt=M[Y];j!==null&&pt!==void 0&&pt.update(j,z,c||a)}ht&&ht(K,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let Kt=new Uf;Kt.setAnimationLoop(Bt),this.setAnimationLoop=function(K){ht=K},this.dispose=function(){}}},ys=new En,Dy=new Xt;function Uy(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Df(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,ys.copy(_),ys.x*=-1,ys.y*=-1,ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(ys)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ny(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(y,C);let S=t.render.frame;r[y.id]!==S&&(p(y),r[y.id]=S)}function h(y){let M=u();y.__bindingPointIndex=M;let _=i.createBuffer(),C=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let M=s[y.id],_=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,R=_.length;S<R;S++){let w=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,E=w.length;b<E;b++){let P=w[b];if(d(P,S,b,C)===!0){let U=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],V=0;for(let J=0;J<N.length;J++){let X=N[J],rt=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+V,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,V),V+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,_,C){let S=y.value,R=M+"_"+_;if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:C[R]=S.clone(),!0;{let w=C[R];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return C[R]=S,!0}else if(w.equals(S)===!1)return w.copy(S),!0}return!1}function g(y){let M=y.uniforms,_=0,C=16;for(let R=0,w=M.length;R<w;R++){let b=Array.isArray(M[R])?M[R]:[M[R]];for(let E=0,P=b.length;E<P;E++){let U=b[E],N=Array.isArray(U.value)?U.value:[U.value];for(let V=0,J=N.length;V<J;V++){let X=N[V],rt=v(X),k=_%C,et=k%rt.boundary,tt=k+et;_+=et,tt!==0&&C-tt<rt.storage&&(_+=C-tt),U.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=rt.storage}}}let S=_%C;return S>0&&(_+=C-S),y.__size=_,y.__cache={},this}function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Po=class{constructor(t={}){let{canvas:e=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ie,this.toneMapping=ui,this.toneMappingExposure=1;let _=this,C=!1,S=0,R=0,w=null,b=-1,E=null,P=new Te,U=new Te,N=null,V=new Rt(0),J=0,X=e.width,rt=e.height,k=1,et=null,tt=null,ht=new Te(0,0,X,rt),Bt=new Te(0,0,X,rt),Kt=!1,K=new ha,z=!1,Y=!1,j=new Xt,pt=new Xt,mt=new T,St=new Te,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function he(){return w===null?k:1}let F=n;function we(I,B){return e.getContext(I,B)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),F===null){let B="webgl2";if(F=we(B,I),F===null)throw we(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Vt,Gt,Dt,Re,Ot,D,A,G,it,at,nt,Ut,xt,wt,oe,lt,Tt,zt,Wt,At,ae,Qt,Ce,O;function vt(){Vt=new Kv(F),Vt.init(),Qt=new Cy(F,Vt),Gt=new qv(F,Vt,t,Qt),Dt=new Ty(F,Vt),Gt.reverseDepthBuffer&&p&&Dt.buffers.depth.setReversed(!0),Re=new tx(F),Ot=new fy,D=new Ry(F,Vt,Dt,Ot,Gt,Qt,Re),A=new Yv(_),G=new Jv(_),it=new o0(F),Ce=new Gv(F,it),at=new Qv(F,it,Re,Ce),nt=new nx(F,at,it,Re),Wt=new ex(F,Gt,D),lt=new Xv(Ot),Ut=new dy(_,A,G,Vt,Gt,Ce,lt),xt=new Uy(_,Ot),wt=new my,oe=new My(Vt),zt=new Vv(_,A,G,Dt,nt,d,l),Tt=new Sy(_,nt,Gt),O=new Ny(F,Re,Gt,Dt),At=new Wv(F,Vt,Re),ae=new jv(F,Vt,Re),Re.programs=Ut.programs,_.capabilities=Gt,_.extensions=Vt,_.properties=Ot,_.renderLists=wt,_.shadowMap=Tt,_.state=Dt,_.info=Re}vt();let Z=new ph(_,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Vt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Vt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(X,rt,!1))},this.getSize=function(I){return I.set(X,rt)},this.setSize=function(I,B,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=I,rt=B,e.width=Math.floor(I*k),e.height=Math.floor(B*k),W===!0&&(e.style.width=I+"px",e.style.height=B+"px"),this.setViewport(0,0,I,B)},this.getDrawingBufferSize=function(I){return I.set(X*k,rt*k).floor()},this.setDrawingBufferSize=function(I,B,W){X=I,rt=B,k=W,e.width=Math.floor(I*W),e.height=Math.floor(B*W),this.setViewport(0,0,I,B)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(ht)},this.setViewport=function(I,B,W,q){I.isVector4?ht.set(I.x,I.y,I.z,I.w):ht.set(I,B,W,q),Dt.viewport(P.copy(ht).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(Bt)},this.setScissor=function(I,B,W,q){I.isVector4?Bt.set(I.x,I.y,I.z,I.w):Bt.set(I,B,W,q),Dt.scissor(U.copy(Bt).multiplyScalar(k).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(I){Dt.setScissorTest(Kt=I)},this.setOpaqueSort=function(I){et=I},this.setTransparentSort=function(I){tt=I},this.getClearColor=function(I){return I.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(I=!0,B=!0,W=!0){let q=0;if(I){let H=!1;if(w!==null){let ct=w.texture.format;H=ct===jh||ct===Qh||ct===Kh}if(H){let ct=w.texture.type,_t=ct===Ni||ct===Ss||ct===oa||ct===pr||ct===$h||ct===Zh,Pt=zt.getClearColor(),It=zt.getClearAlpha(),qt=Pt.r,Zt=Pt.g,Lt=Pt.b;_t?(g[0]=qt,g[1]=Zt,g[2]=Lt,g[3]=It,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=qt,v[1]=Zt,v[2]=Lt,v[3]=It,F.clearBufferiv(F.COLOR,0,v))}else q|=F.COLOR_BUFFER_BIT}B&&(q|=F.DEPTH_BUFFER_BIT),W&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),wt.dispose(),oe.dispose(),Ot.dispose(),A.dispose(),G.dispose(),nt.dispose(),Ce.dispose(),O.dispose(),Ut.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",qu),Z.removeEventListener("sessionend",Xu),fs.stop()};function st(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let I=Re.autoReset,B=Tt.enabled,W=Tt.autoUpdate,q=Tt.needsUpdate,H=Tt.type;vt(),Re.autoReset=I,Tt.enabled=B,Tt.autoUpdate=W,Tt.needsUpdate=q,Tt.type=H}function yt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $t(I){let B=I.target;B.removeEventListener("dispose",$t),ze(B)}function ze(I){un(I),Ot.remove(I)}function un(I){let B=Ot.get(I).programs;B!==void 0&&(B.forEach(function(W){Ut.releaseProgram(W)}),I.isShaderMaterial&&Ut.releaseShaderCache(I))}this.renderBufferDirect=function(I,B,W,q,H,ct){B===null&&(B=Yt);let _t=H.isMesh&&H.matrixWorld.determinant()<0,Pt=Gp(I,B,W,q,H);Dt.setMaterial(q,_t);let It=W.index,qt=1;if(q.wireframe===!0){if(It=at.getWireframeAttribute(W),It===void 0)return;qt=2}let Zt=W.drawRange,Lt=W.attributes.position,ue=Zt.start*qt,Pe=(Zt.start+Zt.count)*qt;ct!==null&&(ue=Math.max(ue,ct.start*qt),Pe=Math.min(Pe,(ct.start+ct.count)*qt)),It!==null?(ue=Math.max(ue,0),Pe=Math.min(Pe,It.count)):Lt!=null&&(ue=Math.max(ue,0),Pe=Math.min(Pe,Lt.count));let De=Pe-ue;if(De<0||De===1/0)return;Ce.setup(H,q,Pt,W,It);let _n,ve=At;if(It!==null&&(_n=it.get(It),ve=ae,ve.setIndex(_n)),H.isMesh)q.wireframe===!0?(Dt.setLineWidth(q.wireframeLinewidth*he()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(H.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),Dt.setLineWidth(Nt*he()),H.isLineSegments?ve.setMode(F.LINES):H.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else H.isPoints?ve.setMode(F.POINTS):H.isSprite&&ve.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ve.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Nt=H._multiDrawStarts,Si=H._multiDrawCounts,xe=H._multiDrawCount,qn=It?it.get(It).bytesPerElement:1,zs=Ot.get(q).currentProgram.getUniforms();for(let wn=0;wn<xe;wn++)zs.setValue(F,"_gl_DrawID",wn),ve.render(Nt[wn]/qn,Si[wn])}else if(H.isInstancedMesh)ve.renderInstances(ue,De,H.count);else if(W.isInstancedBufferGeometry){let Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Si=Math.min(W.instanceCount,Nt);ve.renderInstances(ue,De,Si)}else ve.render(ue,De)};function Me(I,B,W){I.transparent===!0&&I.side===pe&&I.forceSinglePass===!1?(I.side=ke,I.needsUpdate=!0,Fa(I,B,W),I.side=es,I.needsUpdate=!0,Fa(I,B,W),I.side=pe):Fa(I,B,W)}this.compile=function(I,B,W=null){W===null&&(W=I),f=oe.get(W),f.init(B),M.push(f),W.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),I!==W&&I.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let q=new Set;return I.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){let Pt=ct[_t];Me(Pt,W,H),q.add(Pt)}else Me(ct,W,H),q.add(ct)}),M.pop(),f=null,q},this.compileAsync=function(I,B,W=null){let q=this.compile(I,B,W);return new Promise(H=>{function ct(){if(q.forEach(function(_t){Ot.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){H(I);return}setTimeout(ct,10)}Vt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Wn=null;function Ei(I){Wn&&Wn(I)}function qu(){fs.stop()}function Xu(){fs.start()}let fs=new Uf;fs.setAnimationLoop(Ei),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(I){Wn=I,Z.setAnimationLoop(I),I===null?fs.stop():fs.start()},Z.addEventListener("sessionstart",qu),Z.addEventListener("sessionend",Xu),this.render=function(I,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,B,w),f=oe.get(I,M.length),f.init(B),M.push(f),pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(pt),Y=this.localClippingEnabled,z=lt.init(this.clippingPlanes,Y),m=wt.get(I,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&Ll(ct,B,-1/0,_.sortObjects)}Ll(I,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,tt),Ht=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ht&&zt.addToRenderList(m,I),this.info.render.frame++,z===!0&&lt.beginShadows();let W=f.state.shadowsArray;Tt.render(W,I,B),z===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,H=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ct=B.cameras;if(H.length>0)for(let _t=0,Pt=ct.length;_t<Pt;_t++){let It=ct[_t];$u(q,H,I,It)}Ht&&zt.render(I);for(let _t=0,Pt=ct.length;_t<Pt;_t++){let It=ct[_t];Yu(m,I,It,It.viewport)}}else H.length>0&&$u(q,H,I,B),Ht&&zt.render(I),Yu(m,I,B);w!==null&&(D.updateMultisampleRenderTarget(w),D.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(_,I,B),Ce.resetDefaultState(),b=-1,E=null,M.pop(),M.length>0?(f=M[M.length-1],z===!0&&lt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ll(I,B,W,q){if(I.visible===!1)return;if(I.layers.test(B.layers)){if(I.isGroup)W=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(B);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||K.intersectsSprite(I)){q&&St.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);let _t=nt.update(I),Pt=I.material;Pt.visible&&m.push(I,_t,Pt,W,St.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||K.intersectsObject(I))){let _t=nt.update(I),Pt=I.material;if(q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),St.copy(I.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),St.copy(_t.boundingSphere.center)),St.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(Pt)){let It=_t.groups;for(let qt=0,Zt=It.length;qt<Zt;qt++){let Lt=It[qt],ue=Pt[Lt.materialIndex];ue&&ue.visible&&m.push(I,_t,ue,W,St.z,Lt)}}else Pt.visible&&m.push(I,_t,Pt,W,St.z,null)}}let ct=I.children;for(let _t=0,Pt=ct.length;_t<Pt;_t++)Ll(ct[_t],B,W,q)}function Yu(I,B,W,q){let H=I.opaque,ct=I.transmissive,_t=I.transparent;f.setupLightsView(W),z===!0&&lt.setGlobalState(_.clippingPlanes,W),q&&Dt.viewport(P.copy(q)),H.length>0&&Na(H,B,W),ct.length>0&&Na(ct,B,W),_t.length>0&&Na(_t,B,W),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function $u(I,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new an(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Sn:Ni,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let ct=f.state.transmissionRenderTarget[q.id],_t=q.viewport||P;ct.setSize(_t.z,_t.w);let Pt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(V),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),Ht&&zt.render(W);let It=_.toneMapping;_.toneMapping=ui;let qt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),z===!0&&lt.setGlobalState(_.clippingPlanes,q),Na(I,W,q),D.updateMultisampleRenderTarget(ct),D.updateRenderTargetMipmap(ct),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Lt=0,ue=B.length;Lt<ue;Lt++){let Pe=B[Lt],De=Pe.object,_n=Pe.geometry,ve=Pe.material,Nt=Pe.group;if(ve.side===pe&&De.layers.test(q.layers)){let Si=ve.side;ve.side=ke,ve.needsUpdate=!0,Zu(De,W,q,_n,ve,Nt),ve.side=Si,ve.needsUpdate=!0,Zt=!0}}Zt===!0&&(D.updateMultisampleRenderTarget(ct),D.updateRenderTargetMipmap(ct))}_.setRenderTarget(Pt),_.setClearColor(V,J),qt!==void 0&&(q.viewport=qt),_.toneMapping=It}function Na(I,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ct=I.length;H<ct;H++){let _t=I[H],Pt=_t.object,It=_t.geometry,qt=q===null?_t.material:q,Zt=_t.group;Pt.layers.test(W.layers)&&Zu(Pt,B,W,It,qt,Zt)}}function Zu(I,B,W,q,H,ct){I.onBeforeRender(_,B,W,q,H,ct),I.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),H.onBeforeRender(_,B,W,q,I,ct),H.transparent===!0&&H.side===pe&&H.forceSinglePass===!1?(H.side=ke,H.needsUpdate=!0,_.renderBufferDirect(W,B,q,H,I,ct),H.side=es,H.needsUpdate=!0,_.renderBufferDirect(W,B,q,H,I,ct),H.side=pe):_.renderBufferDirect(W,B,q,H,I,ct),I.onAfterRender(_,B,W,q,H,ct)}function Fa(I,B,W){B.isScene!==!0&&(B=Yt);let q=Ot.get(I),H=f.state.lights,ct=f.state.shadowsArray,_t=H.state.version,Pt=Ut.getParameters(I,H.state,ct,B,W),It=Ut.getProgramCacheKey(Pt),qt=q.programs;q.environment=I.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(I.isMeshStandardMaterial?G:A).get(I.envMap||q.environment),q.envMapRotation=q.environment!==null&&I.envMap===null?B.environmentRotation:I.envMapRotation,qt===void 0&&(I.addEventListener("dispose",$t),qt=new Map,q.programs=qt);let Zt=qt.get(It);if(Zt!==void 0){if(q.currentProgram===Zt&&q.lightsStateVersion===_t)return Ku(I,Pt),Zt}else Pt.uniforms=Ut.getUniforms(I),I.onBeforeCompile(Pt,_),Zt=Ut.acquireProgram(Pt,It),qt.set(It,Zt),q.uniforms=Pt.uniforms;let Lt=q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Lt.clippingPlanes=lt.uniform),Ku(I,Pt),q.needsLights=qp(I),q.lightsStateVersion=_t,q.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.lightProbe.value=H.state.probe,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.directionalShadowMap.value=H.state.directionalShadowMap,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotShadowMap.value=H.state.spotShadowMap,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMap.value=H.state.pointShadowMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Zt,q.uniformsList=null,Zt}function Ju(I){if(I.uniformsList===null){let B=I.currentProgram.getUniforms();I.uniformsList=hr.seqWithValue(B.seq,I.uniforms)}return I.uniformsList}function Ku(I,B){let W=Ot.get(I);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Gp(I,B,W,q,H){B.isScene!==!0&&(B=Yt),D.resetTextureUnits();let ct=B.fog,_t=q.isMeshStandardMaterial?B.environment:null,Pt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Sr,It=(q.isMeshStandardMaterial?G:A).get(q.envMap||_t),qt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Zt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,Pe=!!W.morphAttributes.color,De=ui;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(De=_.toneMapping);let _n=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ve=_n!==void 0?_n.length:0,Nt=Ot.get(q),Si=f.state.lights;if(z===!0&&(Y===!0||I!==E)){let Un=I===E&&q.id===b;lt.setState(q,I,Un)}let xe=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Si.state.version||Nt.outputColorSpace!==Pt||H.isBatchedMesh&&Nt.batching===!1||!H.isBatchedMesh&&Nt.batching===!0||H.isBatchedMesh&&Nt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Nt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Nt.instancing===!1||!H.isInstancedMesh&&Nt.instancing===!0||H.isSkinnedMesh&&Nt.skinning===!1||!H.isSkinnedMesh&&Nt.skinning===!0||H.isInstancedMesh&&Nt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Nt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Nt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Nt.instancingMorph===!1&&H.morphTexture!==null||Nt.envMap!==It||q.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==lt.numPlanes||Nt.numIntersection!==lt.numIntersection)||Nt.vertexAlphas!==qt||Nt.vertexTangents!==Zt||Nt.morphTargets!==Lt||Nt.morphNormals!==ue||Nt.morphColors!==Pe||Nt.toneMapping!==De||Nt.morphTargetsCount!==ve)&&(xe=!0):(xe=!0,Nt.__version=q.version);let qn=Nt.currentProgram;xe===!0&&(qn=Fa(q,B,H));let zs=!1,wn=!1,zr=!1,Ue=qn.getUniforms(),ai=Nt.uniforms;if(Dt.useProgram(qn.program)&&(zs=!0,wn=!0,zr=!0),q.id!==b&&(b=q.id,wn=!0),zs||E!==I){Dt.buffers.depth.getReversed()?(j.copy(I.projectionMatrix),Vm(j),Gm(j),Ue.setValue(F,"projectionMatrix",j)):Ue.setValue(F,"projectionMatrix",I.projectionMatrix),Ue.setValue(F,"viewMatrix",I.matrixWorldInverse);let qi=Ue.map.cameraPosition;qi!==void 0&&qi.setValue(F,mt.setFromMatrixPosition(I.matrixWorld)),Gt.logarithmicDepthBuffer&&Ue.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ue.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),E!==I&&(E=I,wn=!0,zr=!0)}if(H.isSkinnedMesh){Ue.setOptional(F,H,"bindMatrix"),Ue.setOptional(F,H,"bindMatrixInverse");let Un=H.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Ue.setValue(F,"boneTexture",Un.boneTexture,D))}H.isBatchedMesh&&(Ue.setOptional(F,H,"batchingTexture"),Ue.setValue(F,"batchingTexture",H._matricesTexture,D),Ue.setOptional(F,H,"batchingIdTexture"),Ue.setValue(F,"batchingIdTexture",H._indirectTexture,D),Ue.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Ue.setValue(F,"batchingColorTexture",H._colorsTexture,D));let kr=W.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&Wt.update(H,W,qn),(wn||Nt.receiveShadow!==H.receiveShadow)&&(Nt.receiveShadow=H.receiveShadow,Ue.setValue(F,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ai.envMap.value=It,ai.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(ai.envMapIntensity.value=B.environmentIntensity),wn&&(Ue.setValue(F,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&Wp(ai,zr),ct&&q.fog===!0&&xt.refreshFogUniforms(ai,ct),xt.refreshMaterialUniforms(ai,q,k,rt,f.state.transmissionRenderTarget[I.id]),hr.upload(F,Ju(Nt),ai,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(hr.upload(F,Ju(Nt),ai,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ue.setValue(F,"center",H.center),Ue.setValue(F,"modelViewMatrix",H.modelViewMatrix),Ue.setValue(F,"normalMatrix",H.normalMatrix),Ue.setValue(F,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Un=q.uniformsGroups;for(let qi=0,Xi=Un.length;qi<Xi;qi++){let Qu=Un[qi];O.update(Qu,qn),O.bind(Qu,qn)}}return qn}function Wp(I,B){I.ambientLightColor.needsUpdate=B,I.lightProbe.needsUpdate=B,I.directionalLights.needsUpdate=B,I.directionalLightShadows.needsUpdate=B,I.pointLights.needsUpdate=B,I.pointLightShadows.needsUpdate=B,I.spotLights.needsUpdate=B,I.spotLightShadows.needsUpdate=B,I.rectAreaLights.needsUpdate=B,I.hemisphereLights.needsUpdate=B}function qp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,B,W){Ot.get(I.texture).__webglTexture=B,Ot.get(I.depthTexture).__webglTexture=W;let q=Ot.get(I);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,B){let W=Ot.get(I);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(I,B=0,W=0){w=I,S=B,R=W;let q=!0,H=null,ct=!1,_t=!1;if(I){let It=Ot.get(I);if(It.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(It.__hasExternalTextures)D.rebindTextures(I,Ot.get(I.texture).__webglTexture,Ot.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Lt=I.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&Ot.has(Lt)&&(I.width!==Lt.image.width||I.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(_t=!0);let Zt=Ot.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?H=Zt[B][W]:H=Zt[B],ct=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?H=Ot.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?H=Zt[W]:H=Zt,P.copy(I.viewport),U.copy(I.scissor),N=I.scissorTest}else P.copy(ht).multiplyScalar(k).floor(),U.copy(Bt).multiplyScalar(k).floor(),N=Kt;if(Dt.bindFramebuffer(F.FRAMEBUFFER,H)&&q&&Dt.drawBuffers(I,H),Dt.viewport(P),Dt.scissor(U),Dt.setScissorTest(N),ct){let It=Ot.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,W)}else if(_t){let It=Ot.get(I.texture),qt=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,W||0,qt)}b=-1},this.readRenderTargetPixels=function(I,B,W,q,H,ct,_t){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&_t!==void 0&&(Pt=Pt[_t]),Pt){Dt.bindFramebuffer(F.FRAMEBUFFER,Pt);try{let It=I.texture,qt=It.format,Zt=It.type;if(!Gt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=I.width-q&&W>=0&&W<=I.height-H&&F.readPixels(B,W,q,H,Qt.convert(qt),Qt.convert(Zt),ct)}finally{let It=w!==null?Ot.get(w).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(I,B,W,q,H,ct,_t){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&_t!==void 0&&(Pt=Pt[_t]),Pt){let It=I.texture,qt=It.format,Zt=It.type;if(!Gt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=I.width-q&&W>=0&&W<=I.height-H){Dt.bindFramebuffer(F.FRAMEBUFFER,Pt);let Lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),F.readPixels(B,W,q,H,Qt.convert(qt),Qt.convert(Zt),0);let ue=w!==null?Ot.get(w).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,ue);let Pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await km(F,Pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.deleteBuffer(Lt),F.deleteSync(Pe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,B=null,W=0){I.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,I=arguments[1]);let q=Math.pow(2,-W),H=Math.floor(I.image.width*q),ct=Math.floor(I.image.height*q),_t=B!==null?B.x:0,Pt=B!==null?B.y:0;D.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,_t,Pt,H,ct),Dt.unbindTexture()},this.copyTextureToTexture=function(I,B,W=null,q=null,H=0){I.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,I=arguments[1],B=arguments[2],H=arguments[3]||0,W=null);let ct,_t,Pt,It,qt,Zt,Lt,ue,Pe,De=I.isCompressedTexture?I.mipmaps[H]:I.image;W!==null?(ct=W.max.x-W.min.x,_t=W.max.y-W.min.y,Pt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,qt=W.min.y,Zt=W.isBox3?W.min.z:0):(ct=De.width,_t=De.height,Pt=De.depth||1,It=0,qt=0,Zt=0),q!==null?(Lt=q.x,ue=q.y,Pe=q.z):(Lt=0,ue=0,Pe=0);let _n=Qt.convert(B.format),ve=Qt.convert(B.type),Nt;B.isData3DTexture?(D.setTexture3D(B,0),Nt=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),Nt=F.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),Nt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Si=F.getParameter(F.UNPACK_ROW_LENGTH),xe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),qn=F.getParameter(F.UNPACK_SKIP_PIXELS),zs=F.getParameter(F.UNPACK_SKIP_ROWS),wn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,It),F.pixelStorei(F.UNPACK_SKIP_ROWS,qt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);let zr=I.isDataArrayTexture||I.isData3DTexture,Ue=B.isDataArrayTexture||B.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ai=Ot.get(I),kr=Ot.get(B),Un=Ot.get(ai.__renderTarget),qi=Ot.get(kr.__renderTarget);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,Un.__webglFramebuffer),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Xi=0;Xi<Pt;Xi++)zr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(I).__webglTexture,H,Zt+Xi),I.isDepthTexture?(Ue&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(B).__webglTexture,H,Pe+Xi),F.blitFramebuffer(It,qt,ct,_t,Lt,ue,ct,_t,F.DEPTH_BUFFER_BIT,F.NEAREST)):Ue?F.copyTexSubImage3D(Nt,H,Lt,ue,Pe+Xi,It,qt,ct,_t):F.copyTexSubImage2D(Nt,H,Lt,ue,Pe+Xi,It,qt,ct,_t);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ue?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Nt,H,Lt,ue,Pe,ct,_t,Pt,_n,ve,De.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,H,Lt,ue,Pe,ct,_t,Pt,_n,De.data):F.texSubImage3D(Nt,H,Lt,ue,Pe,ct,_t,Pt,_n,ve,De):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,H,Lt,ue,ct,_t,_n,ve,De.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,H,Lt,ue,De.width,De.height,_n,De.data):F.texSubImage2D(F.TEXTURE_2D,H,Lt,ue,ct,_t,_n,ve,De);F.pixelStorei(F.UNPACK_ROW_LENGTH,Si),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qn),F.pixelStorei(F.UNPACK_SKIP_ROWS,zs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,wn),H===0&&B.generateMipmaps&&F.generateMipmap(Nt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(I,B,W=null,q=null,H=0){return I.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,I=arguments[2],B=arguments[3],H=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,B,W,q,H)},this.initRenderTarget=function(I){Ot.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),Dt.unbindTexture()},this.resetState=function(){S=0,R=0,w=null,Dt.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Fn=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},mh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new T,Io=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kn=class extends di{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},er,Xr=new T,nr=new T,ir=new T,sr=new ot,Yr=new ot,Hf=new Xt,so=new T,$r=new T,ro=new T,Qd=new ot,oc=new ot,jd=new ot,fi=class extends qe{constructor(t=new Kn){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mh(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new Io(n,3,0,!1)),er.setAttribute("uv",new Io(n,2,3,!1))}this.geometry=er,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ao(so.set(-.5,-.5,0),ir,a,nr,s,r),ao($r.set(.5,-.5,0),ir,a,nr,s,r),ao(ro.set(.5,.5,0),ir,a,nr,s,r),Qd.set(0,0),oc.set(1,0),jd.set(1,1);let o=t.ray.intersectTriangle(so,$r,ro,!1,Xr);if(o===null&&(ao($r.set(-.5,.5,0),ir,a,nr,s,r),oc.set(0,1),o=t.ray.intersectTriangle(so,ro,$r,!1,Xr),o===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:ts.getInterpolation(Xr,so,$r,ro,Qd,oc,jd,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ao(i,t,e,n,s,r){sr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*sr.x-s*sr.y,Yr.y=s*sr.x+r*sr.y):Yr.copy(sr),i.copy(t),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(Hf)}var yr=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Cn,h=Cn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lo=class extends ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Xt,tf=new Xt,oo=[],ef=new Fi,Fy=new Xt,Zr=new Et,Jr=new Jn,pi=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),ef.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Jr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),tf.multiplyMatrices(n,rr),Zr.matrixWorld=tf,Zr.raycast(t,oo);for(let a=0,o=oo.length;a<o;a++){let l=oo[a];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,Jh,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Oi=class extends di{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Do=new T,Uo=new T,nf=new Xt,Kr=new gr,lo=new Jn,lc=new T,sf=new T,ua=class extends qe{constructor(t=new le,e=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Do.fromBufferAttribute(e,s-1),Uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Do.distanceTo(Uo);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;nf.copy(s).invert(),Kr.copy(t.ray).applyMatrix4(nf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let f=h.getX(v),y=h.getX(v+1),M=co(this,t,Kr,l,f,y);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),f=co(this,t,Kr,l,v,m);f&&e.push(f)}}else{let d=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let f=co(this,t,Kr,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){let v=co(this,t,Kr,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function co(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Do.fromBufferAttribute(a,s),Uo.fromBufferAttribute(a,r),e.distanceSqToSegment(Do,Uo,lc,sf)>n)return;lc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(lc);if(!(l<t.near||l>t.far))return{distance:l,point:sf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var rf=new T,af=new T,_r=class extends ua{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rf.fromBufferAttribute(e,s),af.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rf.distanceTo(af);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gh=class extends di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},of=new Xt,vh=new gr,ho=new Jn,uo=new T,Mr=class extends qe{constructor(t=new le,e=new gh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;of.copy(s).invert(),vh.copy(t.ray).applyMatrix4(of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=p,v=d;g<v;g++){let m=c.getX(g);uo.fromBufferAttribute(u,m),lf(uo,m,l,s,t,e,this)}}else{let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=p,v=d;g<v;g++)uo.fromBufferAttribute(u,g),lf(uo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lf(i,t,e,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<e){let l=new T;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Oe=class extends bn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,s=[],r=[],a=[],o=new T,l=new Xt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new T)}r[0]=new T,a[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},da=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xh=class extends da{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var fo=new T,cc=new nu,hc=new nu,uc=new nu,yh=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fo.subVectors(s[0],s[1]).add(s[0]),c=fo);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),cc.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,v,m),hc.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,v,m),uc.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),hc.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),uc.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(cc.calc(l),hc.calc(l),uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Oy(i,t){let e=1-i;return e*e*t}function By(i,t){return 2*(1-i)*i*t}function Hy(i,t){return i*i*t}function sa(i,t,e,n){return Oy(i,t)+By(i,e)+Hy(i,n)}function zy(i,t){let e=1-i;return e*e*e*t}function ky(i,t){let e=1-i;return 3*e*e*i*t}function Vy(i,t){return 3*(1-i)*i*i*t}function Gy(i,t){return i*i*i*t}function ra(i,t,e,n,s){return zy(i,t)+ky(i,e)+Vy(i,n)+Gy(i,s)}var No=class extends On{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_h=class extends On{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y),ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends On{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mh=class extends On{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends On{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends On{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y),sa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cf(o,l.x,c.x,h.x,u.x),cf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},hf=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:yh,CubicBezierCurve:No,CubicBezierCurve3:_h,EllipseCurve:da,LineCurve:Fo,LineCurve3:Mh,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:bh,SplineCurve:Bo}),Eh=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hf[s.type]().fromJSON(s))}return this}},Sh=class extends Eh{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oo(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new No(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Bo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new da(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ws=class i extends le{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new T,p=new ot,d=new T,g=new T,v=new T,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-m,d.z=f*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=e;y++){let M=n+y*h*s,_=Math.sin(M),C=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*C,a.push(u.x,u.y,u.z),p.x=y/e,p.y=S/(t.length-1),o.push(p.x,p.y);let R=l[3*S+0]*_,w=l[3*S+1],b=l[3*S+0]*C;c.push(R,w,b)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,C=_,S=_+t.length,R=_+t.length+1,w=_+1;r.push(C,S,w),r.push(R,w,S)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Qn=class i extends ws{constructor(t=1,e=1,n=4,s=8){let r=new Sh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},jn=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new T,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mt=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],g=0,v=[],m=n/2,f=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(p,3)),this.setAttribute("uv",new te(d,2));function y(){let _=new T,C=new T,S=0,R=(e-t)/n;for(let w=0;w<=r;w++){let b=[],E=w/r,P=E*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,V=N*l+o,J=Math.sin(V),X=Math.cos(V);C.x=P*J,C.y=-E*n+m,C.z=P*X,u.push(C.x,C.y,C.z),_.set(J,R,X).normalize(),p.push(_.x,_.y,_.z),d.push(N,1-E),b.push(g++)}v.push(b)}for(let w=0;w<s;w++)for(let b=0;b<r;b++){let E=v[b][w],P=v[b+1][w],U=v[b+1][w+1],N=v[b][w+1];(t>0||b!==0)&&(h.push(E,P,N),S+=3),(e>0||b!==r-1)&&(h.push(P,U,N),S+=3)}c.addGroup(f,S,0),f+=S}function M(_){let C=g,S=new ot,R=new T,w=0,b=_===!0?t:e,E=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*E,0),p.push(0,E,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let V=U/s*l+o,J=Math.cos(V),X=Math.sin(V);R.x=b*X,R.y=m*E,R.z=b*J,u.push(R.x,R.y,R.z),p.push(0,E,0),S.x=J*.5+.5,S.y=X*.5*E+.5,d.push(S.x,S.y),g++}for(let U=0;U<s;U++){let N=C+U,V=P+U;_===!0?h.push(V,V+1,N):h.push(V+1,V,N),w+=3}c.addGroup(f,w,_===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ti=class i extends Mt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wh=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new T,_=new T,C=new T;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],C),l(M,_,C,y)}function l(y,M,_,C){let S=C+1,R=[];for(let w=0;w<=S;w++){R[w]=[];let b=y.clone().lerp(_,w/S),E=M.clone().lerp(_,w/S),P=S-w;for(let U=0;U<=P;U++)U===0&&w===S?R[w][U]=b:R[w][U]=b.clone().lerp(E,U/P)}for(let w=0;w<S;w++)for(let b=0;b<2*(S-w)-1;b++){let E=Math.floor(b/2);b%2===0?(p(R[w][E+1]),p(R[w+1][E]),p(R[w][E])):(p(R[w][E+1]),p(R[w+1][E+1]),p(R[w+1][E]))}}function c(y){let M=new T;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new T;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,C=f(y)/Math.PI+.5;a.push(_,1-C)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],C=a[y+4],S=Math.max(M,_,C),R=Math.min(M,_,C);S>.9&&R<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let y=new T,M=new T,_=new T,C=new T,S=new ot,R=new ot,w=new ot;for(let b=0,E=0;b<r.length;b+=9,E+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),S.set(a[E+0],a[E+1]),R.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),C.copy(y).add(M).add(_).divideScalar(3);let P=m(C);v(S,E+0,y,P),v(R,E+2,M,P),v(w,E+4,_,P)}}function v(y,M,_,C){C<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ss=class i extends wh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var br=class i extends le{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/s,d=new T,g=new ot;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let y=f+m,M=y,_=y+n+1,C=y+n+2,S=y+1;o.push(M,_,S),o.push(_,C,S)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ce=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new T,p=new T,d=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let y=[],M=f/n,_=0;f===0&&a===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let S=C/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(S+_,1-M),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let M=h[f][y+1],_=h[f][y],C=h[f+1][y],S=h[f+1][y+1];(f!==0||a>0)&&d.push(M,_,S),(f!==n-1||l<Math.PI)&&d.push(_,C,S)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bn=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new T,u=new T,p=new T;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,y=(s+1)*d+g;a.push(v,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ho=class extends re{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},dt=class extends di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function po(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Th=class extends Er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nd,endingEnd:nd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case id:r=t,o=2*e-n;break;case sd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case id:a=t,l=2*n-e;break;case sd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,f=-p*m+2*p*v-p*g,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+y*a[c+C]+M*a[l+C]+_*a[u+C];return r}},Ah=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Rh=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=po(e,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:po(t.times,Array),values:po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Th(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case Kc:e=this.InterpolantFactoryMethodLinear;break;case Ul:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ul,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[p+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Kc;var Ts=class extends ei{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=_o;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends ei{};Ch.prototype.ValueTypeName="color";var Ph=class extends ei{};Ph.prototype.ValueTypeName="number";var Ih=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)_e.slerpFlat(r,0,a,c-o,a,c,l);return r}},zo=class extends ei{InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends ei{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=_o;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends ei{};Lh.prototype.ValueTypeName="vector";var Dh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},qy=new Dh,Uh=class{constructor(t){this.manager=t!==void 0?t:qy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Rs=class extends fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dc=new Xt,uf=new T,df=new T,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(df),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ff=new Xt,Qr=new T,fc=new T,Nh=class extends ko{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qr),fc.copy(n.position),fc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fc),n.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff)}},mi=class extends fa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fh=class extends ko{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vo=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Fh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Go=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=pf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function pf(){return performance.now()}var iu="\\[\\]\\.:\\/",Xy=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Yy="[^"+iu.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",su),Zy=/(WCOD+)?/.source.replace("WCOD",Yy),Jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Qy=new RegExp("^"+$y+Zy+Jy+Ky+"$"),jy=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xy,"")}static parseTrackName(t){let e=Qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Oh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var mf=new Xt,Wo=class{constructor(t,e,n=0,s=1/0){this.ray=new gr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mf),this}intersectObject(t,e=!0,n=[]){return Bh(t,this,n,e),n.sort(gf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bh(t[s],this,n,e);return n.sort(gf),n}};function gf(i,t){return i.distance-t.distance}function Bh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var x={v:(i=0,t=0,e=0)=>({x:i,y:t,z:e}),copy:i=>({x:i.x,y:i.y,z:i.z}),set:(i,t)=>(i.x=t.x,i.y=t.y,i.z=t.z,i),add:(i,t)=>({x:i.x+t.x,y:i.y+t.y,z:i.z+t.z}),sub:(i,t)=>({x:i.x-t.x,y:i.y-t.y,z:i.z-t.z}),scale:(i,t)=>({x:i.x*t,y:i.y*t,z:i.z*t}),addScaled:(i,t,e)=>({x:i.x+t.x*e,y:i.y+t.y*e,z:i.z+t.z*e}),dot:(i,t)=>i.x*t.x+i.y*t.y+i.z*t.z,cross:(i,t)=>({x:i.y*t.z-i.z*t.y,y:i.z*t.x-i.x*t.z,z:i.x*t.y-i.y*t.x}),len:i=>Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z),len2:i=>i.x*i.x+i.y*i.y+i.z*i.z,norm:i=>{let t=Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z)||1;return{x:i.x/t,y:i.y/t,z:i.z/t}},dist:(i,t)=>Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),lerp:(i,t,e)=>({x:i.x+(t.x-i.x)*e,y:i.y+(t.y-i.y)*e,z:i.z+(t.z-i.z)*e}),rotY:(i,t)=>{let e=Math.cos(t),n=Math.sin(t);return{x:i.x*e+i.z*n,y:i.y,z:-i.x*n+i.z*e}}},ru=i=>Math.atan2(-i.z,i.x);var Zo=i=>(i%=2*Math.PI,i<0?i+2*Math.PI:i);function $o(i){let t,e;if(i>1e-6){let n=Math.sqrt(i);t=(1-Math.cos(n))/i,e=(n-Math.sin(n))/(n*i)}else if(i<-1e-6){let n=Math.sqrt(-i);t=(1-Math.cosh(n))/i,e=(Math.sinh(n)-n)/Math.sqrt(-i*i*i)}else t=.5-i/24+i*i/720,e=1/6-i/120+i*i/5040;return[t,e]}function on(i,t,e,n){if(e===0)return{r:x.copy(i),v:x.copy(t)};let s=x.len(i),r=x.cross(i,t),a=x.len(r),o=x.len2(t);if(a<1e-6*s*Math.sqrt(o+1e-9))return zf(i,t,e,n);let l=x.sub(x.scale(x.cross(t,r),1/n),x.scale(i,1/s)),c=x.len(l);if(Math.abs(c-1)<1e-5)return zf(i,t,e,n);let h=a*a/n,u=x.scale(r,1/a),p,d;c>1e-10?p=x.scale(l,1/c):p=x.scale(i,1/s),d=x.cross(u,p);let g=Math.atan2(x.dot(d,i),x.dot(p,i)),v;if(c<1){let _=h/(1-c*c),C=Math.sqrt(n/(_*_*_)),S=2*Math.atan2(Math.sqrt(1-c)*Math.sin(g/2),Math.sqrt(1+c)*Math.cos(g/2)),w=(S-c*Math.sin(S)+C*e)%(2*Math.PI);w>Math.PI?w-=2*Math.PI:w<-Math.PI&&(w+=2*Math.PI);let b=c<.8?w:w>=0?Math.PI:-Math.PI;for(let E=0;E<60;E++){let U=(b-c*Math.sin(b)-w)/(1-c*Math.cos(b));if(b-=U,Math.abs(U)<1e-13)break}v=2*Math.atan2(Math.sqrt(1+c)*Math.sin(b/2),Math.sqrt(1-c)*Math.cos(b/2))}else{let _=h/(1-c*c),C=Math.sqrt(n/(-_*_*_)),S=2*Math.atanh(Math.max(-.999999999999,Math.min(.999999999999,Math.sqrt((c-1)/(c+1))*Math.tan(g/2)))),w=c*Math.sinh(S)-S+C*e,b=Math.abs(w)<6*c?Math.asinh(w/c):Math.sign(w)*Math.log(2*Math.abs(w)/c+1.8);for(let E=0;E<80;E++){let U=(c*Math.sinh(b)-b-w)/(c*Math.cosh(b)-1);if(U>1?U=1:U<-1&&(U=-1),b-=U,Math.abs(U)<1e-13*Math.max(1,Math.abs(b)))break}v=2*Math.atan(Math.sqrt((c+1)/(c-1))*Math.tanh(b/2))}let m=Math.cos(v),f=Math.sin(v),y=h/(1+c*m),M=Math.sqrt(n/h);return{r:x.add(x.scale(p,y*m),x.scale(d,y*f)),v:x.add(x.scale(p,-M*f),x.scale(d,M*(c+m)))}}function zf(i,t,e,n){if(e===0)return{r:x.copy(i),v:x.copy(t)};let s=x.len(i),r=x.len2(t),a=Math.sqrt(n),o=x.dot(i,t),l=2/s-r/n;if(l>1e-12){let y=1/l,M=2*Math.PI*Math.sqrt(y*y*y/n);Math.abs(e)>M&&(e=e%M)}let c;if(l>1e-12)c=a*e*l;else if(l<-1e-12){let y=1/l,M=Math.sign(e),_=-2*n*l*e/(o+M*Math.sqrt(-n*y)*(1-s*l));c=M*Math.sqrt(-y)*Math.log(Math.max(_,1e-12)),isFinite(c)||(c=M*Math.sqrt(-y))}else{let y=x.cross(i,t),M=x.len2(y)/n,_=.5*Math.atan(1/(3*Math.sqrt(n/(M*M*M))*e)),C=Math.atan(Math.cbrt(Math.tan(_)));c=Math.sqrt(M)*2/Math.tan(2*C)}let h=s,u=0,p=.5,d=1/6;for(let y=0;y<60;y++){u=c*c*l,[p,d]=$o(u),h=c*c*p+o/a*c*(1-u*d)+s*(1-u*p);let _=(a*e-c*c*c*d-o/a*c*c*p-s*c*(1-u*d))/h;if(Math.abs(_)>Math.abs(c)+1e3&&y>0&&(_=Math.sign(_)*(Math.abs(c)+1e3)),c+=_,Math.abs(_)<1e-9*Math.max(1,Math.abs(c)))break}u=c*c*l,[p,d]=$o(u),h=c*c*p+o/a*c*(1-u*d)+s*(1-u*p);let g=1-c*c/s*p,v=e-c*c*c/a*d,m=1-c*c/h*p,f=a/(h*s)*c*(u*d-1);return{r:{x:g*i.x+v*t.x,y:g*i.y+v*t.y,z:g*i.z+v*t.z},v:{x:f*i.x+m*t.x,y:f*i.y+m*t.y,z:f*i.z+m*t.z}}}function ni(i,t,e,n,s={x:0,y:1,z:0}){let r=x.len(i),a=x.len(t),o=Math.max(-1,Math.min(1,x.dot(i,t)/(r*a))),l=x.cross(i,t),h=(x.dot(l,s)>=0?1:-1)*Math.sqrt(r*a*(1+o));if(Math.abs(h)<1e-9||e<=0)return null;let u=Math.sqrt(n),p=0,d=-4*Math.PI,g=4*Math.PI*Math.PI,v=.5,m=1/6,f=0;for(let R=0;R<300;R++){if(f=r+a+h*(p*m-1)/Math.sqrt(v),h>0&&f<0){let E=0;for(;f<0&&E<200;)p+=.1,[v,m]=$o(p),f=r+a+h*(p*m-1)/Math.sqrt(v),E++;d=p}let w=Math.sqrt(f/v),b=(w*w*w*m+h*Math.sqrt(f))/u;if(Math.abs(b-e)<1e-7*e)break;b<=e?d=p:g=p,p=.5*(d+g),[v,m]=$o(p)}if(!(f>0))return null;let y=1-f/r,M=h*Math.sqrt(f/n),_=1-f/a;if(!isFinite(M)||Math.abs(M)<1e-12)return null;let C=x.scale(x.sub(t,x.scale(i,y)),1/M),S=x.scale(x.sub(x.scale(t,_),i),1/M);return!isFinite(C.x)||!isFinite(S.x)?null:{v1:C,v2:S}}function Bi(i,t,e){let n=x.len(i),s=x.len2(t),r=x.cross(i,t),a=x.len(r),o=x.sub(x.scale(x.cross(t,r),1/e),x.scale(i,1/n)),l=x.len(o),c=s/2-e/n,h=Math.abs(c)>1e-12?-e/(2*c):1/0,u=a*a/e,p=u/(1+l),d=l<1?2*h-p:1/0,g;l>1e-9?(g=Math.acos(Math.max(-1,Math.min(1,x.dot(o,i)/(l*n)))),x.dot(i,t)<0&&(g=2*Math.PI-g)):g=0;let v=1/0,m=1/0,f=1/0;if(l<1&&h>0){v=2*Math.PI*Math.sqrt(h*h*h/e);let y=2*Math.atan2(Math.sqrt(1-l)*Math.sin(g/2),Math.sqrt(1+l)*Math.cos(g/2)),M=y-l*Math.sin(y);M<0&&(M+=2*Math.PI);let _=2*Math.PI/v;m=(2*Math.PI-M)/_,m>=v&&(m-=v),f=(Math.PI-M)/_,f<0&&(f+=v)}else if(l>1){let y=2*Math.atanh(Math.sqrt((l-1)/(l+1))*Math.tan(g/2)),M=l*Math.sinh(y)-y,_=Math.sqrt(e/Math.pow(-h,3));m=-M/_}return{a:h,e:l,ev:o,h:r,hn:a,rp:p,ra:d,nu:g,period:v,tPe:m,tAp:f,energy:c,p:u}}function au(i,t,e,n,s=160){let r=Bi(i,t,e),a=[];if(r.e<1&&r.ra<n){let o=r.period;for(let l=0;l<=s;l++)a.push(on(i,t,o*l/s,e).r)}else{let o=x.norm(r.h),l=r.e>1e-9?x.scale(r.ev,1/r.e):x.norm(i),c=x.cross(o,l),h=(r.e>=1,Math.acos(Math.max(-1,Math.min(1,(r.p/n-1)/r.e)))),u=r.nu>Math.PI?r.nu-2*Math.PI:r.nu;for(let p=0;p<=s;p++){let d=u+(h-u)*(p/s),g=r.p/(1+r.e*Math.cos(d));g<0||g>n*1.01||a.push(x.add(x.scale(l,g*Math.cos(d)),x.scale(c,g*Math.sin(d))))}}return a}var as=136e8,me=1e3,t_=[{id:"sun",type:"star",R:65600*me,g:274,parent:null,color:16773576},{id:"mercury",type:"rocky",R:230*me,g:3.7,parent:"sun",a:.387*as,phase:2.1,landable:!0},{id:"venus",type:"rocky",R:571*me,g:8.87,parent:"sun",a:.723*as,phase:4.4,landable:!0,atmo:{h:110*me,rho0:30,H:9*me,color:[1,.82,.45],density:1.6,opaqueClouds:!0}},{id:"earth",type:"rocky",R:600*me,g:9.81,parent:"sun",a:1*as,phase:0,landable:!0,atmo:{h:70*me,rho0:1.225,H:5.6*me,color:[.3,.55,1],density:1}},{id:"moon",type:"rocky",R:164*me,g:1.62,parent:"earth",a:36e3*me,phase:1.3,landable:!0},{id:"mars",type:"rocky",R:320*me,g:3.72,parent:"sun",a:1.524*as,phase:.9,landable:!0,atmo:{h:45*me,rho0:.03,H:6*me,color:[.95,.62,.4],density:.35}},{id:"jupiter",type:"gas",R:6590*me,g:24.8,parent:"sun",a:5.203*as,phase:3.3,atmo:{h:250*me,rho0:.2,H:25*me,color:[.85,.75,.6],density:.6}},{id:"europa",type:"rocky",R:147*me,g:1.31,parent:"jupiter",a:63300*me,phase:.4,landable:!0},{id:"saturn",type:"gas",R:5490*me,g:10.4,parent:"sun",a:9.537*as,phase:5.2,rings:!0,atmo:{h:250*me,rho0:.2,H:25*me,color:[.9,.82,.62],density:.6}},{id:"titan",type:"rocky",R:243*me,g:1.35,parent:"saturn",a:111400*me,phase:2.6,landable:!0,atmo:{h:120*me,rho0:5.3,H:14*me,color:[1,.65,.25],density:2.2,opaqueClouds:!0}},{id:"uranus",type:"gas",R:2390*me,g:8.87,parent:"sun",a:19.19*as,phase:1.7,atmo:{h:150*me,rho0:.2,H:20*me,color:[.55,.85,.9],density:.6}},{id:"neptune",type:"gas",R:2320*me,g:11.15,parent:"sun",a:30.07*as,phase:4,atmo:{h:150*me,rho0:.2,H:20*me,color:[.35,.5,1],density:.6}}],Ee={},Pn=[];for(let i of t_){let t={...i,children:[]};t.mu=t.g*t.R*t.R,Ee[t.id]=t,Pn.push(t)}for(let i of Pn)i.parent?(i.parentBody=Ee[i.parent],i.parentBody.children.push(i),i.n=Math.sqrt(i.parentBody.mu/(i.a*i.a*i.a)),i.period=2*Math.PI/i.n,i.soi=i.a*Math.pow(i.mu/i.parentBody.mu,.4),i.vOrb=Math.sqrt(i.parentBody.mu/i.a)):i.soi=1e14;function Je(i,t){let e=i.phase+i.n*t;return{x:i.a*Math.cos(e),y:0,z:-i.a*Math.sin(e)}}function zn(i,t){let e=i.phase+i.n*t,n=i.a*i.n;return{x:-n*Math.sin(e),y:0,z:-n*Math.cos(e)}}function ge(i,t){let e={x:0,y:0,z:0};for(;i&&i.parentBody;){let n=Je(i,t);e.x+=n.x,e.y+=n.y,e.z+=n.z,i=i.parentBody}return e}function ou(i){let t=[];for(;i;)t.unshift(i),i=i.parentBody;return t}function Tr(i,t){return!i.atmo||t>i.atmo.h?0:i.atmo.rho0*Math.exp(-Math.max(t,0)/i.atmo.H)}function os(i){return i.type==="gas"?i.R*.25:i.atmo?i.atmo.h+Math.max(1e4,i.R*.02):Math.max(12e3,i.R*.07)}var Ke=x.norm({x:-.8,y:0,z:.6});var kn=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),gi=class{constructor(t=1){let e=new Uint8Array(256);for(let r=0;r<256;r++)e[r]=r;let n=t*2654435761>>>0,s=()=>(n^=n<<13,n>>>=0,n^=n>>>17,n^=n<<5,n>>>=0,n/4294967296);for(let r=255;r>0;r--){let a=Math.floor(s()*(r+1)),o=e[r];e[r]=e[a],e[a]=o}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let r=0;r<512;r++)this.perm[r]=e[r&255],this.permMod12[r]=this.perm[r]%12;this.seed=t}n3(t,e,n){let s=this.perm,r=this.permMod12,a=1/3,o=1/6,l=(t+e+n)*a,c=Math.floor(t+l),h=Math.floor(e+l),u=Math.floor(n+l),p=(c+h+u)*o,d=t-(c-p),g=e-(h-p),v=n-(u-p),m,f,y,M,_,C;d>=g?g>=v?(m=1,f=0,y=0,M=1,_=1,C=0):d>=v?(m=1,f=0,y=0,M=1,_=0,C=1):(m=0,f=0,y=1,M=1,_=0,C=1):g<v?(m=0,f=0,y=1,M=0,_=1,C=1):d<v?(m=0,f=1,y=0,M=0,_=1,C=1):(m=0,f=1,y=0,M=1,_=1,C=0);let S=d-m+o,R=g-f+o,w=v-y+o,b=d-M+2*o,E=g-_+2*o,P=v-C+2*o,U=d-1+.5,N=g-1+.5,V=v-1+.5,J=c&255,X=h&255,rt=u&255,k=0,et,tt;return et=.6-d*d-g*g-v*v,et>0&&(tt=r[J+s[X+s[rt]]]*3,et*=et,k+=et*et*(kn[tt]*d+kn[tt+1]*g+kn[tt+2]*v)),et=.6-S*S-R*R-w*w,et>0&&(tt=r[J+m+s[X+f+s[rt+y]]]*3,et*=et,k+=et*et*(kn[tt]*S+kn[tt+1]*R+kn[tt+2]*w)),et=.6-b*b-E*E-P*P,et>0&&(tt=r[J+M+s[X+_+s[rt+C]]]*3,et*=et,k+=et*et*(kn[tt]*b+kn[tt+1]*E+kn[tt+2]*P)),et=.6-U*U-N*N-V*V,et>0&&(tt=r[J+1+s[X+1+s[rt+1]]]*3,et*=et,k+=et*et*(kn[tt]*U+kn[tt+1]*N+kn[tt+2]*V)),32*k}fbm(t,e,n,s,r=2,a=.5){let o=0,l=1,c=1,h=0;for(let u=0;u<s;u++)o+=l*this.n3(t*c+u*17.1,e*c-u*9.3,n*c+u*3.7),h+=l,l*=a,c*=r;return o/h}fbmF(t,e,n,s,r=.5){let a=Math.ceil(s),o=0,l=1,c=1,h=0;for(let u=0;u<a;u++){let p=u===a-1?s-u:1;if(p<=0)break;o+=l*p*this.n3(t*c+u*17.1,e*c-u*9.3,n*c+u*3.7),h+=l,l*=r,c*=2}return h?o/h:0}ridged(t,e,n,s,r=.5){let a=0,o=1,l=1,c=0,h=1;for(let u=0;u<s;u++){let p=1-Math.abs(this.n3(t*l+u*5.3,e*l+u*1.9,n*l-u*7.7));p*=p,a+=p*o*h,h=p,c+=o,o*=r,l*=2}return a/c}};function ln(i,t,e,n){let s=i*374761393+t*668265263+e*2147483647+n*1274126177|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296}var pn=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ne=(i,t,e)=>i<t?t:i>e?e:i,ee=(i,t,e)=>i+(t-i)*e;var Cs={earth:new gi(11),moon:new gi(23),mars:new gi(37),mercury:new gi(41),venus:new gi(53),europa:new gi(67),titan:new gi(79)},lu=i=>Math.pow(i,2.2);function vi(i,t,e,n){i.r=lu(t),i.g=lu(e),i.b=lu(n)}function xi(i,t,e,n=14){let s=i/t;return Ne(Math.log2(s/Math.max(e,.5)),1,n)}function cu(i,t,e,n,s){let r=0;for(let a=0;a<s.length;a++){let o=s[a],l=t/o.f;if(l*.35<e*2)break;let c=i.x*o.f,h=i.y*o.f,u=i.z*o.f,p=Math.floor(c),d=Math.floor(h),g=Math.floor(u);if(ln(p,d,g,n+a*7)>o.p)continue;let m=p+.3+.4*ln(p,d,g,n+101+a),f=d+.3+.4*ln(p,d,g,n+211+a),y=g+.3+.4*ln(p,d,g,n+307+a),M=.07+.2*ln(p,d,g,n+401+a),_=c-m,C=h-f,S=u-y,R=Math.sqrt(_*_+C*C+S*S)/M;if(R>=1.7)continue;let b=2*M*l*o.k,E=b*.28,P;if(R<1)P=Math.max(b*(R*R-1),-b*.82)+E*Math.pow(R,6);else{let U=1-(R-1)/.7;P=E*U*U}r+=P}return r}var kf=[{f:3,p:.45,k:.06},{f:8,p:.5,k:.08},{f:21,p:.5,k:.1},{f:55,p:.55,k:.13},{f:144,p:.55,k:.16},{f:377,p:.6,k:.18},{f:987,p:.6,k:.19},{f:2584,p:.6,k:.2},{f:6765,p:.6,k:.2},{f:17711,p:.55,k:.2},{f:46368,p:.5,k:.2}],e_=[{f:4,p:.3,k:.05},{f:11,p:.35,k:.07},{f:29,p:.4,k:.09},{f:76,p:.4,k:.11},{f:199,p:.4,k:.13},{f:521,p:.35,k:.14},{f:1364,p:.3,k:.15},{f:3571,p:.3,k:.15},{f:9349,p:.25,k:.15}],n_=[{f:30,p:.12,k:.05},{f:120,p:.15,k:.08},{f:480,p:.15,k:.1},{f:1920,p:.12,k:.1}];function Ar(i,t,e,n,s,r){let a=xi(e,r,n,6);return a<=1.01?0:i.fbmF(t.x*r,t.y*r,t.z*r,a)*s}function ii(i,t,e,n){let s=i.R;switch(n.water=0,i.id){case"earth":return i_(i,t,e,n);case"moon":return Vf(i,t,e,n,Cs.moon,kf,1);case"mercury":return Vf(i,t,e,n,Cs.mercury,kf,2);case"mars":return s_(i,t,e,n);case"venus":return r_(i,t,e,n);case"europa":return a_(i,t,e,n);case"titan":return o_(i,t,e,n);default:return n.h=0,vi(n,.5,.5,.5),n}}function i_(i,t,e,n){let s=Cs.earth,r=i.R,a=t.x*Ke.x+t.y*Ke.y+t.z*Ke.z,o=Math.acos(Ne(a,-1,1)),l=s.fbmF(t.x*1.4,t.y*1.4,t.z*1.4,Math.min(7,xi(r,1.4,e,7)))+.06;l+=.55*Math.exp(-(o*o)/.03);let c,h=pn(0,.25,l);if(l>0){let C=s.ridged(t.x*5+3,t.y*5,t.z*5,Math.min(8,xi(r,5,e,8))),S=pn(.02,.09,o);c=l*1800*(.25+.75*S)+C*C*4200*h*S+60}else c=l*5e3-30;c+=Ar(s,t,r,e,160,220);let u=1-pn(.0035,.009,o);u>0&&(c=ee(c,18,u)),n.h=c;let p=Math.abs(t.y);if(c<=0){n.water=1;let C=Ne(-c/2500,0,1);return vi(n,ee(.09,.02,C),ee(.33,.07,C),ee(.42,.2,C)),n}let d=s.fbm(t.x*2.6+9,t.y*2.6,t.z*2.6,4)+(.5-Math.abs(p-0))*.35-(p>.15&&p<.45?.25:0),g=s.n3(t.x*900,t.y*900,t.z*900)*.04+s.n3(t.x*9e3,t.y*9e3,t.z*9e3)*.03,v,m,f;if(d<-.12)v=.76,m=.64,f=.44;else if(d<.05){let C=pn(-.12,.05,d);v=ee(.6,.33,C),m=ee(.58,.47,C),f=ee(.35,.2,C)}else{let C=pn(.05,.4,d);v=ee(.26,.11,C),m=ee(.42,.27,C),f=ee(.17,.1,C)}let y=1-pn(4,14,c);v=ee(v,.78,y*.7),m=ee(m,.72,y*.7),f=ee(f,.55,y*.7);let M=pn(1800,3e3,c);v=ee(v,.42,M),m=ee(m,.39,M),f=ee(f,.36,M);let _=Math.max(pn(3300,4200,c+s.n3(t.x*80,t.y*80,t.z*80)*400),pn(.82,.9,p));if(v=ee(v,.93,_),m=ee(m,.95,_),f=ee(f,.98,_),u>.2){let C=(u-.2)/.8;v=ee(v,.3,C),m=ee(m,.42,C),f=ee(f,.2,C)}return vi(n,Ne(v+g,0,1),Ne(m+g,0,1),Ne(f+g,0,1)),n}function Vf(i,t,e,n,s,r,a){let o=i.R,l=pn(-.05,-.25,s.fbm(t.x*1.3,t.y*1.3,t.z*1.3,4)),c=s.fbmF(t.x*2,t.y*2,t.z*2,Math.min(8,xi(o,2,e,8)))*2200*(1-l*.7)-l*900;c+=cu(t,o,e,a*1e3,r)*(1-l*.5),c+=Ar(s,t,o,e,25,1500),n.h=c;let h=s.n3(t.x*400,t.y*400,t.z*400)*.05+s.n3(t.x*5e3,t.y*5e3,t.z*5e3)*.04,u=ee(.6,.33,l)+h;return a===1?vi(n,Ne(u,0,1),Ne(u*.99,0,1),Ne(u*.97,0,1)):vi(n,Ne(u*.92+.02,0,1),Ne(u*.85,0,1),Ne(u*.78,0,1)),n}function s_(i,t,e,n){let s=Cs.mars,r=i.R,a=s.fbmF(t.x*1.6,t.y*1.6,t.z*1.6,Math.min(9,xi(r,1.6,e,9)))*3500,o=s.ridged(t.x*2.2+4,t.y*2.2,t.z*2.2,4);a-=Math.pow(o,6)*4500*pn(.4,0,Math.abs(t.y));let l=Math.max(0,1-Math.hypot(t.x-.7,t.y-.3,t.z+.64)/.25);a+=l*l*9e3,a+=cu(t,r,e,3e3,e_),a+=Ar(s,t,r,e,30,1200),n.h=a;let c=pn(0,.3,s.fbm(t.x*2.4+7,t.y*2.4,t.z*2.4,4)),h=s.n3(t.x*600,t.y*600,t.z*600)*.05+s.n3(t.x*7e3,t.y*7e3,t.z*7e3)*.04,u=ee(.74,.45,c)+h,p=ee(.42,.27,c)+h*.7,d=ee(.24,.17,c)+h*.5,g=pn(.86,.92,Math.abs(t.y)+s.n3(t.x*20,t.y*20,t.z*20)*.03);return u=ee(u,.92,g),p=ee(p,.9,g),d=ee(d,.88,g),vi(n,Ne(u,0,1),Ne(p,0,1),Ne(d,0,1)),n}function r_(i,t,e,n){let s=Cs.venus,r=i.R,a=s.fbmF(t.x*1.8,t.y*1.8,t.z*1.8,Math.min(9,xi(r,1.8,e,9)))*2500;a+=s.ridged(t.x*6,t.y*6,t.z*6,Math.min(6,xi(r,6,e,6)))*1500,a+=Ar(s,t,r,e,25,1500),n.h=a;let o=s.n3(t.x*500,t.y*500,t.z*500)*.06,l=pn(-1500,2500,a);return vi(n,Ne(ee(.45,.62,l)+o,0,1),Ne(ee(.34,.46,l)+o,0,1),Ne(ee(.2,.26,l)+o,0,1)),n}function a_(i,t,e,n){let s=Cs.europa,r=i.R,a=s.ridged(t.x*4,t.y*4,t.z*4,Math.min(7,xi(r,4,e,7))),o=s.fbmF(t.x*3,t.y*3,t.z*3,Math.min(6,xi(r,3,e,6)))*250+Math.pow(a,8)*220;o+=cu(t,r,e,5e3,n_),o+=Ar(s,t,r,e,6,2500),n.h=o;let l=Math.pow(a,5),c=s.n3(t.x*800,t.y*800,t.z*800)*.04;return vi(n,Ne(ee(.86,.6,l)+c,0,1),Ne(ee(.84,.42,l)+c,0,1),Ne(ee(.8,.3,l)+c,0,1)),n}function o_(i,t,e,n){let s=Cs.titan,r=i.R,a=s.fbmF(t.x*1.7,t.y*1.7,t.z*1.7,Math.min(8,xi(r,1.7,e,8)))*1600+150,o=pn(.35,.1,Math.abs(t.y)),l=s.n3(t.x*30,t.y*30,t.z*30)*.5;if(a+=o*(Math.sin((t.x*.8+t.z*.6)*r/900+l*6)*.5+.5)*70,a+=Ar(s,t,r,e,12,1500),n.h=a,a<0)return n.water=1,vi(n,.08,.06,.05),n;let c=s.n3(t.x*500,t.y*500,t.z*500)*.04,h=o;return vi(n,Ne(ee(.42,.36,h)+c,0,1),Ne(ee(.3,.24,h)+c,0,1),Ne(ee(.18,.14,h)+c,0,1)),n}var Hi=9.80665;function l_(){return{boosters:{attached:!0,dry:8e3,fuel:8e4,maxFuel:8e4,thrust:18e5,ispSL:268,ispVac:290,height:36,lit:!1},core:{attached:!0,dry:15e3,fuel:15e4,maxFuel:15e4,thrust:25e5,thrustVac:275e4,ispSL:290,ispVac:320,height:39.5,lit:!1},upper:{attached:!0,dry:4e3,fuel:4e4,maxFuel:4e4,thrust:4e5,ispSL:250,ispVac:350,height:16.5,lit:!1},fairing:{attached:!0,dry:1500,height:0},lander:{attached:!0,dry:4e3,fuel:16e3,maxFuel:16e3,thrust:15e4,ispSL:280,ispVac:340,height:5.6,lit:!1,legs:!1,chutes:!1,chutesUsed:!1},capsule:{attached:!0,dry:3e3,height:4.2,chutes:!1,chutesUsed:!1},les:{attached:!0,dry:1e3,height:0}}}var c_=["core","upper","lander"],h_=["launch","boosters","core","les","fairing","upper","lander","chutes"],Gf={h:0,r:0,g:0,b:0,water:0};function Qe(i,t,e=1){if(i.type!=="rocky")return 0;let n=ii(i,t,e,Gf);return n.water?Math.max(0,n.h):n.h}var ls=class{constructor(){this.reset()}reset(){this.parts=l_(),this.body=Ee.earth;let t=Ke;this.padTop=9.5;let e=Qe(this.body,t);this.r=x.scale(t,this.body.R+e+this.padTop),this.v=x.v(),this.q=new _e().setFromUnitVectors(new T(0,1,0),new T(t.x,t.y,t.z)),this.throttle=0,this.landed=!0,this.onPad=!0,this.crashed=!1,this.events=[],this.angVel=new T,this.heat=0,this.dynP=0,this.gforce=1,this.rails=!1,this.unlimitedFuel=!1,this.debris=[],this.lastAccel=0,this.rcs=null,this.docked=!1,this.nearStation=!1}mass(){let t=0;for(let e in this.parts){let n=this.parts[e];n.attached&&(t+=n.dry+(n.fuel||0))}return t}stackHeight(){let t=this.parts,e=0;return t.core.attached&&(e+=t.core.height),t.upper.attached&&(e+=t.upper.height),t.lander.attached&&(e+=t.lander.height),t.capsule.attached&&(e+=t.capsule.height),t.les.attached&&(e+=9.2),e}activeStageKey(){for(let t of c_)if(this.parts[t].attached)return t;return null}engineLit(){let t=this.activeStageKey();return t&&this.parts[t].lit}stageFuelFrac(t){let e=this.parts[t];return e&&e.maxFuel?e.fuel/e.maxFuel:0}pressureRatio(){let t=x.len(this.r)-this.body.R;return Math.min(1,Tr(this.body,t)/1.225)}thrustInfo(){let t=this.parts,e=this.pressureRatio(),n=0,s=0,r=(o,l,c)=>{if(!o.attached||!o.lit||o.fuel<=0&&!this.unlimitedFuel)return;let h=o.ispVac+(o.ispSL-o.ispVac)*e,u=c!==void 0?c+(l-c)*(1-e):l*(h/o.ispVac);n+=u,s+=u/(h*Hi)},a=this.activeStageKey();return a==="core"?(r(t.core,t.core.thrustVac,t.core.thrust),t.boosters.attached&&r(t.boosters,t.boosters.thrust*1.08,t.boosters.thrust)):a&&r(t[a],t[a].thrust),{F:n,mdot:s}}deltaV(){let t=this.parts,e=this.mass(),n=0,s=[];t.core.attached&&(t.boosters.attached&&s.push({fuel:t.boosters.fuel,dry:t.boosters.dry,isp:290,extraFuel:0}),s.push({fuel:t.core.fuel,dry:t.core.dry,isp:t.core.ispVac})),t.upper.attached&&s.push({fuel:t.upper.fuel,dry:t.upper.dry+(t.fairing.attached?t.fairing.dry:0)+(t.les.attached?t.les.dry:0),isp:t.upper.ispVac}),t.lander.attached&&s.push({fuel:t.lander.fuel,dry:t.lander.dry,isp:t.lander.ispVac});for(let r of s){let a=e-r.fuel;r.fuel>0&&(n+=r.isp*Hi*Math.log(e/a)),e=a-r.dry}return n}stageDeltaV(){let t=this.activeStageKey();if(!t)return 0;let e=this.parts[t],n=this.mass(),s=e.fuel;return t==="core"&&this.parts.boosters.attached&&(s+=this.parts.boosters.fuel),e.ispVac*Hi*Math.log(n/(n-s))}forward(){let t=new T(0,1,0).applyQuaternion(this.q);return{x:t.x,y:t.y,z:t.z}}up(){return x.norm(this.r)}altitude(){return x.len(this.r)-this.body.R}terrainAlt(){let t=this.up();return this.altitude()-Qe(this.body,t,1)}chutePart(){let t=this.parts;return t.lander.attached?t.lander:t.capsule.attached?t.capsule:null}chutesOn(){let t=this.chutePart();return!!(t&&t.chutes)}chutesAvailable(){let t=this.chutePart();return!!(t&&!t.chutesUsed)&&!this.parts.core.attached&&!this.parts.upper.attached}actionValid(t){let e=this.parts;switch(t){case"launch":return e.core.attached&&!e.core.lit;case"boosters":return e.boosters.attached&&e.core.lit;case"core":return e.core.attached&&e.core.lit;case"les":return e.les.attached&&!e.core.attached;case"fairing":return e.fairing.attached&&!e.core.attached;case"upper":return e.upper.attached&&!e.core.attached;case"lander":return e.lander.attached&&!e.upper.attached&&!e.core.attached;case"chutes":return!e.core.attached&&!e.upper.attached&&!!this.chutePart()&&!this.chutePart().chutesUsed}return!1}nextAction(){for(let t of h_)if(this.actionValid(t))return t;return null}stage(){let t=this.nextAction();return t&&this.doAction(t),t}doAction(t){let e=this.parts,n=this.forward(),s=(r,a)=>{this.events.push({type:"stage",name:r,...a})};switch(t){case"launch":e.core.lit=!0,e.boosters.lit=!0,this.throttle===0&&(this.throttle=1),s("launch");break;case"boosters":if(!e.boosters.attached)break;e.boosters.attached=!1,s("boosters",{debris:this.makeDebris("boosters")});break;case"core":if(!e.core.attached)break;e.boosters.attached&&(e.boosters.attached=!1,s("boosters",{debris:this.makeDebris("boosters")})),e.core.attached=!1,e.core.lit=!1,this.r=x.addScaled(this.r,n,e.core.height),s("core",{debris:this.makeDebris("core",-e.core.height)}),e.upper.lit=!0;break;case"les":if(!e.les.attached)break;e.les.attached=!1,s("les",{debris:this.makeDebris("les")});break;case"fairing":if(!e.fairing.attached)break;e.fairing.attached=!1,s("fairing",{debris:this.makeDebris("fairing")});break;case"upper":if(!e.upper.attached)break;e.les.attached&&(e.les.attached=!1,s("les",{debris:this.makeDebris("les")})),e.fairing.attached&&(e.fairing.attached=!1,s("fairing",{debris:this.makeDebris("fairing")})),e.upper.attached=!1,e.upper.lit=!1,this.r=x.addScaled(this.r,n,e.upper.height),s("upper",{debris:this.makeDebris("upper",-e.upper.height)}),e.lander.lit=!0;break;case"lander":if(!e.lander.attached)break;e.lander.attached=!1,e.lander.lit=!1,this.chuteOpen=0,this.r=x.addScaled(this.r,n,e.lander.height),s("lander",{debris:this.makeDebris("lander",-e.lander.height)}),this.throttle=0;break;case"chutes":{let r=this.chutePart();if(!r||r.chutesUsed)break;r.chutes=!0,r.chutesUsed=!0,this.chuteOpen=0,s("chutes")}break}return t}makeDebris(t,e=0){let n=this.forward(),s=x.norm(x.cross(n,{x:.3,y:.9,z:.2}));return{kind:t,body:this.body,r:x.addScaled(this.r,n,e),v:x.addScaled(x.copy(this.v),n,t==="les"?25:t==="fairing"?2:-1.5),q:this.q.clone(),side:s,age:0}}dragArea(){let t=this.parts,e,n;t.core.attached?(e=t.boosters.attached?30:16.6,n=.35):t.upper.attached?(e=16.6,n=.32):t.lander.attached?(e=12.6,n=.55):(e=12.6,n=1.2);let s=e*n;return this.chutesOn()&&(s+=this.chuteOpen*(t.lander.attached?2400:1357)*1.3),s}physStep(t){let e=this.body,n=this.parts;if(this.crashed)return;this.chutesOn()&&(this.chuteOpen=Math.min(1,(this.chuteOpen||0)+t/4));let s=x.len(this.r),r=s-e.R,a=this.mass(),{F:o,mdot:l}=this.thrustInfo(),c=this.throttle;o*=c,l*=c;let h=this.forward(),u=x.scale(h,o/a);if(this.rcs){u=x.add(u,this.rcs);let R=x.len(this.rcs)*a/(220*Hi),w=this.activeStageKey();w&&!this.unlimitedFuel&&(this.parts[w].fuel=Math.max(0,this.parts[w].fuel-R*t))}let p=e.mu/(s*s),d=x.scale(this.r,1/s),g=x.scale(d,-p),v=Tr(e,r),m=x.v(),f=x.len(this.v);if(this.dynP=.5*v*f*f,v>0&&f>.01){let R=this.dynP*this.dragArea();m=x.scale(this.v,-R/(a*f))}if(this.heat=.5*v*f*f*f,this.lastAccel=x.len(x.add(u,m)),this.landed){let R=x.dot(u,d);if(this.onPad&&!n.core.lit)return this.consume(0,t);if(R<=p*1.001){this.consume(l,t),this.v=x.v();return}this.landed=!1,this.onPad=!1,this.events.push({type:"liftoff"})}let y=x.add(x.add(u,g),m),M=x.add(this.r,x.add(x.scale(this.v,t),x.scale(y,.5*t*t))),_=x.len(M),C=x.scale(M,-e.mu/(_*_*_)),S=x.add(x.add(u,C),m);this.v=x.add(this.v,x.scale(x.add(y,S),.5*t)),this.r=M,this.gforce=x.len(x.add(u,m))/Hi,this.consume(l,t),this.checkGround()}consume(t,e){if(t<=0||this.unlimitedFuel)return;let n=this.parts,s=this.activeStageKey();if(!s)return;let r=t*e;if(s==="core"&&n.boosters.attached&&n.boosters.lit&&n.boosters.fuel>0){let a=n.boosters.thrust/(n.boosters.thrust+n.core.thrust),o=r*a;n.boosters.fuel=Math.max(0,n.boosters.fuel-o),r-=o}n[s].fuel=Math.max(0,n[s].fuel-r)}checkGround(){let t=this.body;if(t.type!=="rocky"&&t.type!=="gas"&&t.type!=="star")return;let e=x.len(this.r),n=x.scale(this.r,1/e),s=t.type==="rocky"?Qe(t,n,1):0;if(e-t.R-s>.05)return;if(t.type!=="rocky"){this.crash("gas");return}let a=x.dot(this.v,n);if(a>=0){this.r=x.scale(n,t.R+s+.06);return}let o=x.len(x.sub(this.v,x.scale(n,a))),l=this.forward(),c=Math.acos(Math.max(-1,Math.min(1,x.dot(l,n))))*180/Math.PI,h=this.parts,u=!h.lander.attached&&!h.upper.attached&&!h.core.attached,p=u?14:9;-a<=p&&o<=5&&(c<25||u)?(this.r=x.scale(n,t.R+s+.04),this.v=x.v(),this.landed=!0,this.throttle=0,this.chutesOn()&&(this.chutePart().chutes=!1,this.chuteOpen=0,this.events.push({type:"chutecut"})),this.events.push({type:"landed",body:t.id,splash:ii(t,n,1,Gf).water===1})):this.crash("impact",-a,o)}crash(t,e=0,n=0){this.crashed||(this.crashed=!0,this.throttle=0,this.events.push({type:"crash",reason:t,vv:e,vh:n}))}canRails(){if(this.landed||this.crashed||this.docked||this.rcs||this.nearStation||this.throttle>0&&this.engineLit())return!1;let t=this.body,e=this.altitude();return!(t.atmo&&e<t.atmo.h||t.type==="rocky"&&!t.atmo&&e<Math.max(3e3,t.R*.012)+5e3)}railsAdvance(t,e){this.gforce=0,this.dynP=0,this.heat=0;let n=e,s=t,r=0,a=null;for(;n>1e-6&&r++<4e3;){let o=this.body,l=x.len(this.r),c=x.len(this.v),h=o.parentBody?o.soi-l:1e15;for(let g of o.children){let v=Je(g,s),m=x.dist(this.r,v)-g.soi,f=c+g.vOrb;h=Math.min(h,m*c/f)}let u=o.atmo?o.atmo.h:o.type==="rocky"?Math.max(3e3,o.R*.012)+5e3:0;if(a===null&&(a=Bi(this.r,this.v,o.mu).rp),a<o.R+u+50){let g=l-o.R-u;h=Math.min(h,g>0?g:0)}let p=Math.max(h,0)/(c+1)*.5;p=Math.max(p,.02),p=Math.min(p,n);let d=on(this.r,this.v,p,o.mu);if(this.r=d.r,this.v=d.v,s+=p,n-=p,this.checkSOI(s)||!this.canRails())break}return s-t}checkSOI(t){let e=this.body,n=x.len(this.r);if(e.parentBody&&n>e.soi)return this.r=x.add(this.r,Je(e,t)),this.v=x.add(this.v,zn(e,t)),this.body=e.parentBody,this.events.push({type:"soi",from:e.id,to:this.body.id,dir:"out"}),!0;for(let s of e.children){let r=Je(s,t);if(x.dist(this.r,r)<s.soi)return this.r=x.sub(this.r,r),this.v=x.sub(this.v,zn(s,t)),this.body=s,this.events.push({type:"soi",from:e.id,to:s.id,dir:"in"}),!0}return!1}orbit(){return Bi(this.r,this.v,this.body.mu)}rotateToward(t,e,n=.6,s=null){let r=new T(0,1,0).applyQuaternion(this.q),a=new T(t.x,t.y,t.z).normalize(),o=r.angleTo(a);if(o>1e-5){let l=Math.min(1,n*e/o),c=new _e().setFromUnitVectors(r,a),h=new _e().slerp(c,l);this.q.premultiply(h).normalize()}return o}rotateBy(t,e,n,s){let r=new _e().setFromEuler(new En(t*s,n*s,e*s,"XYZ"));this.q.multiply(r).normalize()}serialize(){return{body:this.body.id,r:this.r,v:this.v,q:this.q.toArray(),parts:this.parts,landed:this.landed,onPad:this.onPad,docked:this.docked,throttle:0}}load(t){this.reset(),this.body=Ee[t.body],this.r=t.r,this.v=t.v,this.q.fromArray(t.q),this.parts=t.parts,this.landed=t.landed,this.onPad=t.onPad,this.docked=!!t.docked,this.chutesOn()&&(this.chuteOpen=1)}};var Jo=Ee.earth,Ve={body:Jo,a:Jo.R+12e4,phase:2.2,portDist:21.5};Ve.n=Math.sqrt(Jo.mu/Math.pow(Ve.a,3));Ve.period=2*Math.PI/Ve.n;Ve.v=Math.sqrt(Jo.mu/Ve.a);function yi(i){let t=Ve.phase+Ve.n*i;return{x:Ve.a*Math.cos(t),y:0,z:-Ve.a*Math.sin(t)}}function yn(i){let t=Ve.phase+Ve.n*i;return{x:-Ve.v*Math.sin(t),y:0,z:-Ve.v*Math.cos(t)}}function u_(i){let t=yi(i),e=yn(i),n=x.norm(e),s=x.norm(t);return{fwd:n,up:s,side:{x:0,y:1,z:0}}}function va(i){let t=yi(i);return x.add(t,x.scale(x.norm(yn(i)),Ve.portDist))}function qf(i){let{fwd:t,up:e}=u_(i),n=new T(t.x,t.y,t.z),s=new T(e.x,e.y,e.z),r=new T().crossVectors(n,s);return new _e().setFromRotationMatrix(new Xt().makeBasis(n,s,r))}function Wf(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Oe(s);return n&&(r.colorSpace=ie),r.anisotropy=4,r}function Xf(){let i=new Ct,t=Wf(512,256,(f,y,M)=>{f.fillStyle="#e6e6e0",f.fillRect(0,0,y,M);for(let _=0;_<16;_++)for(let C=0;C<8;C++)f.fillStyle=`rgba(0,0,0,${.02+Math.random()*.05})`,f.fillRect(_*32+1,C*32+1,30,30);f.strokeStyle="rgba(70,70,70,.35)",f.lineWidth=2;for(let _=0;_<=16;_++)f.beginPath(),f.moveTo(_*32,0),f.lineTo(_*32,M),f.stroke();for(let _=0;_<=8;_++)f.beginPath(),f.moveTo(0,_*32),f.lineTo(y,_*32),f.stroke();f.fillStyle="#c9a646";for(let _=0;_<6;_++)f.fillRect(Math.random()*y,Math.random()*M,18,6)});t.wrapS=t.wrapT=rn;let e=Wf(512,512,(f,y,M)=>{f.fillStyle="#0b1838",f.fillRect(0,0,y,M);for(let _=0;_<16;_++)for(let C=0;C<16;C++){let S=f.createLinearGradient(_*32,C*32,_*32+32,C*32+32);S.addColorStop(0,"#1a3a7a"),S.addColorStop(1,"#0d2150"),f.fillStyle=S,f.fillRect(_*32+1,C*32+1,30,30)}f.strokeStyle="rgba(200,170,90,.55)",f.lineWidth=2;for(let _=0;_<=4;_++)f.beginPath(),f.moveTo(0,_*128),f.lineTo(y,_*128),f.stroke()});e.wrapS=e.wrapT=rn;let n={hull:new dt({map:t,roughness:.55,metalness:.25}),white:new dt({color:15790314,roughness:.5,metalness:.1}),truss:new dt({color:12172480,roughness:.4,metalness:.8}),solar:new dt({map:e,roughness:.25,metalness:.6,side:pe,emissive:330522}),gold:new dt({color:14199356,roughness:.35,metalness:1}),glass:new dt({color:2241348,roughness:.05,metalness:.9}),radiator:new dt({color:16119280,roughness:.7,side:pe}),light:new Ie({color:16724016}),lightG:new Ie({color:3211104})},s=(f,y,M=0,_=0,C=0,S=0,R=0,w=0,b=i)=>{let E=new Et(f,y);return E.position.set(M,_,C),E.rotation.set(S,R,w),E.castShadow=!0,E.receiveShadow=!0,b.add(E),E},r=(f,y,M,_,C=0,S=0)=>s(new Mt(f,f,y,32),M,_,C,S,0,0,Math.PI/2);r(2.1,8,n.hull,15),r(1.2,1.4,n.truss,19.7),s(new Bn(1.05,.12,10,24),n.gold,20.6,0,0,0,Math.PI/2,0),r(2.2,10,n.hull,6),r(2.3,4.4,n.white,-1.2),r(2.2,9,n.hull,-8),r(2,6,n.hull,-15.5);let a=s(new Mt(1.4,1.7,1.4,7),n.white,-1.2,-2.9,0);s(new jn(.7,7),n.glass,-1.2,-3.62,0,Math.PI/2,0,0);for(let f=0;f<7;f++){let y=f/7*Math.PI*2;s(new Ae(.9,.7),n.glass,-1.2+Math.cos(y)*1.56,-2.9,Math.sin(y)*1.56).lookAt(new T(-1.2+Math.cos(y)*4,-3.4,Math.sin(y)*4))}let o=s(new Mt(2,2,7,32),n.hull,-1.2,0,5.8,Math.PI/2,0,0);s(new Mt(2,2,7,32),n.hull,-1.2,0,-5.8,Math.PI/2,0,0);let l=90,c=new Ct;c.position.set(-1.2,3.6,0),i.add(c);let h=new Mt(.09,.09,1,6),u=new qe,p=[],d=1.4;for(let f=-l/2;f<l/2;f+=3){let y=[[-d,-d],[d,-d],[d,d],[-d,d]];for(let[M,_]of y)p.push([M,_,f,M,_,f+3]);for(let M=0;M<4;M++){let _=y[M],C=y[(M+1)%4];p.push([_[0],_[1],f,C[0],C[1],f]),p.push([_[0],_[1],f,C[0],C[1],f+3])}}let g=new pi(h,n.truss,p.length);p.forEach((f,y)=>{let M=new T(f[0],f[1],f[2]),_=new T(f[3],f[4],f[5]);u.position.copy(M).add(_).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new T(0,1,0),_.clone().sub(M).normalize()),u.scale.set(1,M.distanceTo(_),1),u.updateMatrix(),g.setMatrixAt(y,u.matrix)}),g.castShadow=!0,c.add(g);let v=[];for(let f of[-l/2-1,l/2+1]){let y=new Ct;y.position.set(0,0,f),c.add(y);for(let M of[-1,1]){let _=new Ct;_.position.set(0,0,M*0),y.add(_);for(let C of[-1,1])s(new Ft(34,.08,11),n.solar,C*19,0,M*6.2,0,0,0,_).material.map.repeat.set(4,1),s(new Ft(34,.12,.25),n.truss,C*19,0,M*6.2+5.6,0,0,0,_);s(new Mt(.25,.25,4,8),n.truss,0,0,M*2.5,Math.PI/2,0,0,_)}v.push(y)}for(let f of[-14,14]){let y=s(new Ft(3.4,.06,13),n.radiator,0,-2.5,f,0,0,0,c);y.rotation.x=0}let m=s(new ce(1.1,20,10,0,Math.PI*2,0,1),n.white,6,3.4,0,Math.PI,0,0);s(new Mt(.06,.06,1.6,6),n.truss,6,2.6,0),s(new ce(.18,8,6),n.light,-1.2,3.6,-l/2),s(new ce(.18,8,6),n.lightG,-1.2,3.6,l/2);for(let f=10;f<20;f+=1.2)s(new Ft(.08,.08,.6),n.gold,f,2.15,.5);return i.userData.wings=v,i}var Jf={x:0,y:1,z:0},Rr=i=>x.norm(x.cross(Jf,i)),Yf=()=>typeof performance<"u"?performance.now():Date.now();function uu(i,t,e,n){let s=Bi(i,t,e.mu),r=isFinite(s.period)?s.period*1.02:Math.max(1e5,4*e.soi/Math.max(x.len(t),1)),a=400,o=0;for(let l=1;l<=a;l++){let c=r*l/a,h=on(i,t,c,e.mu),u=e.parentBody&&x.len(h.r)>e.soi;if(!u){for(let p of e.children)if(x.dist(h.r,Je(p,n+c))<p.soi){u=!0;break}}if(u){let p=o,d=c;for(let g=0;g<30;g++){let v=(p+d)/2,m=on(i,t,v,e.mu),f=e.parentBody&&x.len(m.r)>e.soi;if(!f){for(let y of e.children)if(x.dist(m.r,Je(y,n+v))<y.soi){f=!0;break}}f?d=v:p=v}return p}o=c}return 1e12}var _i=[1,2,4,10,30,100,300,1e3,3e3,1e4,3e4,1e5,3e5,1e6,3e6,1e7];function Vn(i,t=1.6){let e=1;for(let n of _i)n*t<=i&&(e=n);return e}function Ko(i,t){if(i===t)return[];let e=ou(i),n=ou(t),s=0;for(;s<e.length&&s<n.length&&e[s]===n[s];)s++;let r=e[s-1],a=[],o=i;for(;o!==r&&o.parentBody!==r;)a.push({type:"up",to:o.parentBody}),o=o.parentBody;let l=n.slice(s);o!==r&&(l.length&&l[0]!==o?(a.push({type:"side",to:l[0]}),o=l[0],l.shift()):l.length?l.shift():(a.push({type:"up",to:r}),o=r));for(let c of l)a.push({type:"down",to:c}),o=c;return a}function du(i,t,e){return e&&i.id==="earth"&&!t?i.R+32e3:t&&t.type==="down"?t.to.a*.8:i.R+os(i)}function fu(i,t,e){return Math.sqrt(t*t+2*i.mu/e)-Math.sqrt(i.mu/e)}function hu(i,t,e){return Math.sqrt(t*t+2*i.mu/e)-Math.sqrt(i.mu/e)}function d_(i,t,e,n,s,r=!1){let a=i.parentBody,o=a.mu,l=(i.a+t.a)/2,c=Math.PI*Math.sqrt(l*l*l/o),h=2*Math.PI/Math.abs(i.n-t.n),u=null,p=(v,m)=>{let f=Je(i,v),y=Je(t,v+m),M=ni(f,y,m,o);if(!M)return null;let _=x.sub(M.v1,zn(i,v)),C=x.sub(M.v2,zn(t,v+m)),S=hu(i,x.len(_),n),R=r?0:fu(t,x.len(C),s);return{td:v,tof:m,cost:S+R+(v-e)*1e-9,dvD:S,dvA:R,vinfD:_,vinfA:x.len(C)}},d=(v,m,f,y,M,_)=>{for(let C=0;C<=f;C++){let S=v+(m-v)*C/f;for(let R=0;R<=_;R++){let w=y+(M-y)*R/_,b=p(S,w);b&&(!u||b.cost<u.cost)&&(u=b)}}},g=e+600;if(d(g,g+Math.min(h,40*c),140,.55*c,1.5*c,18),!u)return null;for(let v=0;v<3;v++){let m=Math.min(h,40*c)/140/Math.pow(4,v),f=c/18/Math.pow(4,v),y=u;d(Math.max(g,y.td-2*m),y.td+2*m,16,Math.max(.3*c,y.tof-2*f),y.tof+2*f,16)}return u.tArr=u.td+u.tof,u}function f_(i,t,e,n,s,r){let a=i.mu,o=Bi(e,n,a),c=(x.len(e)+t.a)/2,h=Math.PI*Math.sqrt(c*c*c/a),u=isFinite(o.period)?o.period:3600,p=null,d=(f,y)=>{let M=on(e,n,f-s,a),_=Je(t,f+y),C=ni(M.r,_,y,a);if(!C)return null;let S=x.len(x.sub(C.v2,zn(t,f+y))),R=x.len(x.sub(C.v1,M.v)),w=fu(t,S,r);return{td:f,tof:y,cost:R+w,dvD:R,dvA:w,vinfA:S}},g=(f,y,M,_,C,S)=>{for(let R=0;R<=M;R++){let w=f+(y-f)*R/M;for(let b=0;b<=S;b++){let E=_+(C-_)*b/S,P=d(w,E);P&&(!p||P.cost<p.cost)&&(p=P)}}},v=s+240,m=Math.max(u*1.05,1);if(g(v,v+m,72,.6*h,1.4*h,20),!p)return null;for(let f=0;f<3;f++){let y=m/72/Math.pow(4,f),M=.8*h/20/Math.pow(4,f),_=p;g(Math.max(v,_.td-2*y),_.td+2*y,12,Math.max(.3*h,_.tof-2*M),_.tof+2*M,12)}return p.tArr=p.td+p.tof,p}function $f(i,t,e,n){let s=x.len(e),r=n*Math.sqrt(1+2*i.mu/(n*s*s)),a=x.norm(x.cross(e,Jf));return x.add(Je(i,t),x.scale(a,r))}function Zf(i,t,e,n){let s=x.len(i),r=x.len(t),a=r*r-2*e/s+2*e/n;if(a<=0)return t;let l=n*Math.sqrt(a)/(s*r);l>1&&(l=1);let c=Math.PI-Math.asin(l),h=x.scale(i,1/s),u=Rr(i);return x.scale(x.add(x.scale(h,Math.cos(c)),x.scale(u,Math.sin(c))),r)}var cs=class{constructor(t){this.game=t,this.mode=null,this.phase="",this.msg="",this.dir=null,this.desiredWarp=1,this.legs=[],this.plan=null}get veh(){return this.game.veh}get t(){return this.game.t}active(){return!!this.mode}stop(t){this.mode=null,this.phase="",this.dir=null,this.desiredWarp=1,this.queue=[],this.veh.throttle=0,this.veh.rcs=null,t&&this.game.notify(t)}done(t){this.queue&&this.queue.length?(t&&this.game.notify(t),this.veh.throttle=0,this.runNext()):this.stop(t)}runNext(){let t=this.queue.shift();if(!t){this.stop("ap_done");return}let e=this.veh;switch(this.phase="",t.type){case"ascent":this.mode="ascent",this.phase="pre",this.targetAlt=os(e.body);break;case"circ":this.mode="circ",this.phase="wait";break;case"raisePe":this.mode="raisePe",this.phase="burn";break;case"land":this.mode="land",this.phase="init",this.site=t.site||null,this.targetPe=void 0;break;case"rdv":this.mode="rdv",this.phase="plan";break;case"transfer":{this.finalTarget=t.target,this.landHome=!!t.landHome;let n=Ko(e.body,t.target);if(!n.length){this.runNext();return}this.legs=n,this.legIdx=0,this.mode="transfer",this.phase="leg";break}}}startMission(t,e={}){let n=this.veh,s=n.body,r=[],a=!!n.activeStageKey(),o=e.land&&t.id==="earth"&&s.id!=="earth"&&!e.station;if(!a)return s.type==="rocky"&&!n.landed&&r.push({type:"land"}),this.queue=r,r.length?this.runNext():this.stop("ap_no_fuel"),r.length>0;if(n.landed)t===s&&e.land&&!e.site&&!e.station||r.push({type:"ascent"});else{let l=n.orbit(),c=s.R+(s.atmo?s.atmo.h:0)+(s.type==="rocky"?4e3:0),h=l.e<1&&l.ra<s.soi*.9;if(!(h&&l.rp>c))if(h||x.dot(n.r,n.v)>0&&l.rp<=c){if(t===s&&e.land&&!e.site&&l.ra-s.R<os(s)*.6)return r.push({type:"land"}),this.queue=r,this.runNext(),!0;r.push({type:"ascent"})}else l.rp<=c&&r.push({type:"raisePe"}),t!==s&&s.parentBody&&l.e>=1?r.push({type:"circ"}):r.push({type:"circ"})}return t!==s&&r.push({type:"transfer",target:t,landHome:o}),e.station&&r.push({type:"rdv"}),e.land&&!o&&r.push({type:"land",site:e.site||null}),this.queue=r,r.length?(this.runNext(),!0):(this.stop(e.land&&n.landed?"ap_landed":"ap_done"),!1)}startAscent(){this.queue=[{type:"ascent"}],this.runNext()}startCirc(){this.queue=[{type:"circ"}],this.runNext()}startLand(t){return this.startMission(this.veh.body,{land:!0,site:t})}startTransfer(t,e=!1){return!Ko(this.veh.body,t).length&&!e?!1:this.startMission(t,{land:e})}startStation(){return this.startMission(Ve.body,{station:!0})}burnTime(t){let e=this.veh,{F:n}=e.thrustInfo(),s=n;if(!s){let h=e.activeStageKey();if(!h)return 1/0;s=e.parts[h].thrust}let r=e.mass(),a=e.activeStageKey(),o=a?e.parts[a].ispVac:300,l=s/(o*Hi),c=r/Math.exp(t/(o*Hi));return(r-c)/l}ensureEngine(){var r;let t=this.veh,e=t.activeStageKey();if(!e)return!1;let n=t.parts,s=t.unlimitedFuel?!1:e==="core"?n.core.fuel<=0:n[e].fuel<=0;if(n.boosters.attached&&n.boosters.lit&&n.boosters.fuel<=0&&!t.unlimitedFuel&&this.stageTo("boosters"),s)if(e==="core")this.stageTo("core");else if(e==="upper")this.stageTo("upper");else return!1;if(!((r=n[t.activeStageKey()])!=null&&r.lit)){let a=t.activeStageKey();a&&(n[a].lit=!0)}return!0}stageTo(t){this.veh.doAction(t)}update(t){if(!this.mode)return;if(this.veh.crashed){this.stop();return}switch(this.desiredWarp=1,this.mode){case"ascent":this.ascent(t);break;case"circ":this.circ(t);break;case"transfer":this.transfer(t);break;case"land":this.land(t);break;case"raisePe":this.raisePe(t);break;case"rdv":this.rdv(t);break}}point(t){this.dir=t}aligned(t=.08){if(!this.dir)return!0;let e=this.veh.forward();return Math.acos(Math.max(-1,Math.min(1,x.dot(e,x.norm(this.dir)))))<t}ascent(t){let e=this.veh,n=e.body,s=e.up(),r=e.altitude(),a=Rr(e.r),o=e.orbit(),l=o.ra-n.R,c=n.atmo&&n.atmo.rho0>=.5,h=c?n.atmo.h*.72:n.atmo?Math.max(9e3,n.atmo.h*.3):Math.max(2500,n.R*.03);if(this.msg="ap_ascent",this.phase==="pre"){if(e.onPad){this.game.startCountdown(),this.phase="countdown";return}e.parts[e.activeStageKey()].lit=!0,e.throttle=1,this.phase="climb"}if(this.phase==="countdown"){this.point(s),(!e.onPad||e.parts.core.lit)&&(this.phase="climb");return}if(this.phase==="climb"){this.ensureEngine();let u=x.len(e.v),p=0,d=c?900:n.atmo?400:120;r>d&&u>(c?60:15)&&(p=Math.PI/2*Math.pow(Math.min(1,(r-d)/(h-d)),c?.5:.45)),n.atmo||(p=Math.max(p,Math.min(1.4,(r-d)/300))),p=Math.min(p,1.48);let g=x.add(x.scale(s,Math.cos(p)),x.scale(a,Math.sin(p))),v=x.dot(e.v,s);r>h&&v<0&&(g=x.add(x.scale(s,.25),a)),this.point(g);let{F:m}=e.thrustInfo(),f=e.mass(),y=(n.atmo&&r<25e3?2.4:3.2)*Hi;e.throttle=m>0?Math.max(.3,Math.min(1,y*f/m)):1;let M=n.atmo?n.atmo.h:0;e.parts.les.attached&&!e.parts.core.attached&&r>M*.6&&this.stageTo("les"),e.parts.fairing.attached&&r>M*.8&&!e.parts.core.attached&&this.stageTo("fairing"),l>=this.targetAlt&&r>this.targetAlt*.25&&(e.throttle=0,this.phase="coast");return}if(this.phase==="coast"){this.point(x.norm(e.v)),n.atmo&&r<n.atmo.h&&l<this.targetAlt-300?(this.ensureEngine(),e.throttle=.25):e.throttle=0,e.parts.les.attached&&!e.parts.core.attached&&r>(n.atmo?n.atmo.h*.6:0)&&this.stageTo("les"),e.parts.fairing.attached&&(!n.atmo||r>n.atmo.h*.85)&&(e.parts.core.attached&&this.stageTo("core"),this.stageTo("fairing"));let u=Math.sqrt(n.mu/o.ra)-Math.sqrt(n.mu*(2/o.ra-1/o.a)),p=this.burnTime(Math.max(u,1));c&&r<n.atmo.h?this.desiredWarp=4:this.desiredWarp=Vn(o.tAp-p/2-6),(o.tAp<p/2+2||x.dot(e.v,s)<0)&&(this.phase="circ",this.circState=null);return}if(this.phase==="circ"){this.circBurn(t,"now")&&this.finishAscent();return}}finishAscent(){let t=this.veh;t.throttle=0,t.parts.les.attached&&this.stageTo("les"),t.parts.fairing.attached&&this.stageTo("fairing"),this.done("ap_orbit_reached")}circBurn(t,e="now"){let n=this.veh,s=n.body,r=x.len(n.r),a=x.scale(Rr(n.r),Math.sqrt(s.mu/r)),o=x.sub(a,n.v),l=x.len(o);if(!this.ensureEngine())return n.throttle=0,!0;this.point(o);let{F:c}=n.thrustInfo(),h=n.mass();if(l<.6)return n.throttle=0,!0;if(!this.aligned(.12))return n.throttle=0,!1;let u=c/h||1;return n.throttle=Math.max(.03,Math.min(1,l/(u*.6))),!1}circ(t){let e=this.veh,n=e.body,s=e.orbit();if(this.msg="ap_circ",this.phase==="wait"){let r=s.e<1&&isFinite(s.ra)&&s.ra<n.soi,a=r?s.tAp:s.tPe,o=r?s.ra:s.rp,l=Math.sqrt(n.mu*(2/o-1/s.a)),c=Math.abs(Math.sqrt(n.mu/o)-l),h=this.burnTime(c),u=on(e.r,e.v,Math.max(0,a),n.mu);this.point(x.sub(x.scale(Rr(u.r),Math.sqrt(n.mu/x.len(u.r))),u.v)),this.desiredWarp=this.aligned(.2)?Vn(a-h/2-6):1,(a<=h/2+1||s.e<.002)&&(this.phase="burn");return}this.circBurn(t)&&this.done("ap_done")}transfer(t){let e=this.veh,n=this.legs[this.legIdx];if(!n){this.done("ap_arrived");return}let s=this.legs[this.legIdx+1],r=this.t;if(this.phase==="leg"){if(e.orbit().e>=1||e.landed){this.stop("ap_need_orbit");return}if(this.legRp=du(n.to,s,this.landHome),this.plan=null,n.type==="side"){let o=e.body,l=d_(o,n.to,r,x.len(e.r),this.legRp,this.landHome&&n.to.id==="earth"&&!s);if(!l){this.stop("ap_fail");return}this.plan=l,this.vinfVec=l.vinfD,this.phase="escape-wait"}else if(n.type==="up"){let o=e.body,l=o.parentBody,c=zn(o,r),h=Math.sqrt(2*l.mu*this.legRp/(o.a*(o.a+this.legRp)));this.vinfVec=x.scale(x.norm(c),h-x.len(c)),this.plan={td:r+120,dvD:hu(o,x.len(this.vinfVec),x.len(e.r))},this.phase="escape-wait"}else{let o=f_(e.body,n.to,e.r,e.v,r,this.legRp);if(!o){this.stop("ap_fail");return}this.plan=o,this.phase="down-wait"}this.game.notify("ap_planned",{to:n.to.id,dv:Math.round(this.plan.dvD+(this.plan.dvA||0))});return}if(this.phase==="escape-wait"||this.phase==="escape-burn")return this.escapeLeg(t,n);if(this.phase==="down-wait"||this.phase==="down-burn")return this.downLeg(t,n);if(this.phase==="coast")return this.coastLeg(t,n,s);if(this.phase==="capture-wait"||this.phase==="capture")return this.captureLeg(t,n,s)}onSOI(t){if(globalThis.DEBUG_AP&&console.log("onSOI",t.dir,t.to,this.mode,this.phase),this.mode!=="transfer"||this.phase!=="coast")return;let e=this.veh,n=this.t,s=this.legs[this.legIdx];if(t.dir==="out"){let r=e.body;if(s.type==="up"&&r===s.to){let a=x.len(e.r),o=Math.sqrt(2*r.mu*this.legRp/(a*(a+this.legRp)));e.v=x.scale(Rr(e.r),o),this.arrived=!0}else if(s.type==="side"&&r===s.to.parentBody){let a=s.to,o=(x.len(e.r)+a.a)/2,l=Math.PI*Math.sqrt(o*o*o/r.mu),c=null;for(let h=0;h<=60;h++){let u=l*(.5+h/60),p=ni(e.r,Je(a,n+u),u,r.mu);if(!p)continue;let d=x.sub(p.v2,zn(a,n+u)),g=$f(a,n+u,d,this.legRp),v=ni(e.r,g,u,r.mu);if(!v)continue;let m=x.len(x.sub(v.v1,e.v))+(this.landHome&&a.id==="earth"?0:fu(a,x.len(d),this.legRp));(!c||m<c.c)&&(c={c:m,v:v.v1})}c&&(e.v=c.v)}}else if(t.dir==="in"&&e.body===s.to){let r=Bi(e.r,e.v,e.body.mu);e.v=Zf(e.r,e.v,e.body.mu,this.legRp);let a=Bi(e.r,e.v,e.body.mu);globalThis.DEBUG_AP&&console.log("FIX",e.body.id,"rp before",(r.rp/1e3).toFixed(0),"after",(a.rp/1e3).toFixed(0),"e",a.e.toFixed(3),"tPe",a.tPe.toFixed(0),"r",(x.len(e.r)/1e3).toFixed(0),"v",x.len(e.v).toFixed(0)),this.arrived=!0}}escapeLeg(t,e){let n=this.veh,s=n.body,r=this.t,a=n.orbit(),o=x.len(n.r),l=x.len(this.vinfVec),c=1+o*l*l/s.mu,h=Math.acos(-1/c),u=ru(this.vinfVec)-h,p=hu(s,l,o),d=this.burnTime(p),g=2*Math.PI/a.period;if(this.msg="ap_depart",this.phase==="escape-wait"){let C=ru(n.r),R=Zo(u-C-d/2*g)/g;r+R<this.plan.td-a.period*.5&&(R+=Math.ceil((this.plan.td-a.period*.5-r-R)/a.period)*a.period),this.point(x.norm(n.v)),this.desiredWarp=Vn(R-6),this.eta=R,(R<1||R>a.period-1&&r>this.plan.td-a.period)&&(this.phase="escape-burn");return}if(!this.ensureEngine()){n.throttle=0,this.stop("ap_no_fuel");return}this.point(x.norm(n.v));let v=x.len(n.v),m=v*v-2*s.mu/x.len(n.r),f=m>0?Math.sqrt(m):-Math.sqrt(-m);if(f>=l){n.throttle=0,this.phase="coast",this.arrived=!1;return}if(!this.aligned(.1)){n.throttle=0;return}let{F:y}=n.thrustInfo(),M=y/n.mass()||1,_=(l-f)*l/Math.max(v,1);n.throttle=Math.max(.05,Math.min(1,_/(M*.8)))}downLeg(t,e){let n=this.veh,s=n.body,r=this.t,a=this.plan;this.msg="ap_depart";let o=a.dvD,l=this.burnTime(o);if(this.phase==="down-wait"){let v=a.td-l/2-r,m=on(n.r,n.v,Math.max(0,a.td-r),s.mu),f=ni(m.r,Je(e.to,a.tArr),a.tArr-a.td,s.mu);if(f&&this.point(x.sub(f.v1,m.v)),this.desiredWarp=this.aligned(.2)?Vn(v-6):1,this.eta=v,v<=.5){this.phase="down-burn";let y=ni(m.r,Je(e.to,a.tArr),a.tArr-a.td,s.mu);this.aim=y?$f(e.to,a.tArr,x.sub(y.v2,zn(e.to,a.tArr)),this.legRp):Je(e.to,a.tArr)}return}if(!this.ensureEngine()){n.throttle=0,this.stop("ap_no_fuel");return}let c=a.tArr-r,h=c>10?ni(n.r,this.aim,c,s.mu):null;if(!h){n.throttle=0,this.phase="coast",this.arrived=!1;return}let u=x.sub(h.v1,n.v),p=x.len(u);if(this.point(u),p<.5){n.throttle=0,this.phase="coast",this.arrived=!1;return}if(!this.aligned(.12)){n.throttle=0;return}let{F:d}=n.thrustInfo(),g=d/n.mass()||1;n.throttle=Math.max(.03,Math.min(1,p/(g*.6)))}coastLeg(t,e,n){let s=this.veh,r=s.body;if(s.throttle=0,this.msg="ap_cruise",this.point(x.norm(s.v)),r===e.to&&this.arrived){this.phase="capture-wait";return}let a=1e12,o=this.t;(!this.evCache||this.evCache.body!==r||this.evCache.legIdx!==this.legIdx||Yf()-this.evCache.at>250)&&(this.evCache={body:r,legIdx:this.legIdx,at:Yf(),tAbs:o+uu(s.r,s.v,r,o)}),a=this.evCache.tAbs-o,this.eta=a,this.desiredWarp=Math.max(Vn(a,1.2),10),e.type==="up"&&this.arrived&&(this.phase="capture-wait")}captureLeg(t,e,n){let s=this.veh,r=s.body,a=s.orbit();if(this.msg="ap_capture",this.landHome&&!n&&r.id==="earth"){this.mode="land",this.phase="reentry-prep";return}if(this.phase==="capture-wait"){let o=a.rp,l=Math.sqrt(r.mu*(2/o-1/a.a)),c=Math.abs(l-Math.sqrt(r.mu/o)),h=this.burnTime(c),u=on(s.r,s.v,Math.max(0,a.tPe),r.mu);this.point(x.sub(x.scale(Rr(u.r),Math.sqrt(r.mu/x.len(u.r))),u.v)),this.desiredWarp=this.aligned(.25)?Vn(a.tPe-h/2-6):1,this.eta=a.tPe,a.tPe<=h/2+1&&(this.phase="capture");return}this.circBurn(t)&&(this.game.visit(r.id,"orbit"),this.legIdx++,this.legIdx>=this.legs.length?this.done("ap_arrived"):this.phase="leg")}land(t){let e=this.veh,n=e.body,s=e.up(),r=x.len(e.r),a=x.dot(e.v,s),o=x.sub(e.v,x.scale(s,a)),l=x.len(o),c=n.mu/(r*r),h=e.terrainAlt(),u=e.parts;if(e.landed){e.throttle=0,this.done("ap_landed");return}if(n.type!=="rocky"){this.stop("ap_cant_land");return}let p=n.id==="earth",d=n.atmo&&n.atmo.rho0>2;if(this.msg="ap_land",this.phase==="init"){let g=e.orbit(),v=n.atmo&&n.atmo.rho0>=.5;if(!p&&u.upper.attached&&u.lander.attached&&this.stageTo("upper"),g.e>=1){this.stop("ap_need_orbit");return}if(g.rp-n.R<(v?n.atmo.h*.6:this.safeAlt()+600)){this.phase=v?"entry":"descent";return}this.phase=this.site?"align":"deorbit"}if(this.phase==="align"||this.phase==="alignBurn"){this.alignPlane(t);return}if(this.phase==="timing"){let g=e.orbit(),v=this.angleToSite(),m=this.landArc(),f=2*Math.PI/g.period,y=this.burnTime(Math.max(20,x.len(e.v)*.03)),M=Zo(v-m)/f-y/2;M<0&&(M+=g.period),this.eta=M,this.point(x.scale(e.v,-1)),this.desiredWarp=this.aligned(.2)?Vn(M-5):1,(M<.6||M>g.period-1.5)&&(this.phase="deorbit");return}if(this.phase==="deorbit"||this.phase==="reentry-prep"){let g=e.orbit(),v=n.atmo&&n.atmo.rho0>=.5;(this.targetPe===void 0||this.phase==="reentry-prep")&&(this.targetPe=v?p?32e3:n.atmo.h*.45:this.safeAlt());let m=this.targetPe;if(this.phase==="reentry-prep"||g.rp-n.R<=m+500){e.throttle=0,this.phase=v?"entry":"descent",this.targetPe=void 0;return}if(this.point(x.scale(e.v,-1)),!this.ensureEngine()){this.stop("ap_no_fuel");return}if(!this.aligned(.1)){e.throttle=0;return}let{F:f}=e.thrustInfo(),y=f/e.mass(),M=Math.max(1,(g.rp-n.R-m)*.0015);e.throttle=Math.max(.05,Math.min(1,M/y));return}if(this.phase==="entry"){this.point(x.scale(e.v,-1)),e.throttle=0;let g=e.altitude();p&&u.lander.attached&&g<n.atmo.h*1.5&&(u.upper.attached&&this.stageTo("upper"),this.stageTo("lander")),g>n.atmo.h?this.desiredWarp=Vn(e.orbit().tPe*.6,3):e.chutesOn()?this.desiredWarp=h>400?100:4:this.desiredWarp=g>3e4?4:2;let v=x.len(e.v);if(e.chutesAvailable()&&v<(d?450:p?300:380)&&g<n.atmo.h*(d?.6:p?.13:.3)&&this.stageTo("chutes"),p){e.chutesOn()&&h<3e3&&this.point(s);return}let f=(e.thrustInfoMax,0||this.maxAccel()),y=a*a/(2*Math.max(f-c,.3))+200;h<y*1.25+300&&a<-2?this.phase="final":d&&e.chutesOn()&&h<120&&(this.phase="final");return}if(this.phase==="descent"){this.point(x.scale(e.v,-1)),e.throttle=0;let g=this.maxAccel(),v=l/Math.max(g,.1),m=e.orbit(),f=m.tPe<m.period/2?m.tPe:-1;this.desiredWarp=this.aligned(.2)?Vn(Math.min(f>0?f-v*.6:1e9,1e9),3):1;let y=a*a/(2*Math.max(g-c,.2));(f>=0&&f<=v*.55||h<y*1.2+400||a<-5&&h<this.safeAlt()*.6)&&(this.phase="brake");return}if(n.atmo&&e.chutesAvailable()&&x.len(e.v)<380&&e.altitude()<n.atmo.h*.3&&this.phase!=="deorbit"&&this.stageTo("chutes"),this.phase==="brake"){if(!this.ensureEngine()){this.stop("ap_no_fuel");return}let g=this.maxAccel(),v=this.brakeHold,m=Math.max(-40,Math.min(15,(Math.min(h,5e3)-1200)*-0)-Math.min(h*.012,40));this.site&&(this.brakeHold===void 0&&this.safeAlt(),m=Math.max(-25,Math.min(15,(this.brakeHold-e.altitude())*.04)),h<700&&(m=Math.max(m,8)));let f=c-l*l/r+.6*(m-a);f=Math.max(0,Math.min(g*.97,f));let y=Math.sqrt(Math.max(g*g-f*f,0)),M=l>.1?x.scale(o,-y/l):x.v();if(this.site){let w=this.siteInfo(s),b=Math.min(l*1.02,Math.sqrt(2*y*.85*Math.max(w.d-150,0))),E=x.sub(x.scale(w.dir,b),o),P=x.len(E);M=P>.001?x.scale(E,Math.min(y,P*.8)/P):x.v()}let _=x.add(x.scale(s,f),M);this.point(_);let C=Math.hypot(f,x.len(M));e.throttle=this.aligned(.35)?Math.max(.15,Math.min(1,C/g)):0;let S=a*a/(2*Math.max(g-c,.2)),R=!this.site||this.siteInfo(s).d<1500;(l<35&&R||l<8||h<S*1.1+150)&&(this.phase="final");return}if(this.phase==="final"){if(d&&e.chutesOn()&&h>150){e.throttle=0,this.point(s),this.desiredWarp=h>400?100:10,u.lander.attached&&h<3e3&&(u.lander.legs=!0);return}if(!this.ensureEngine()){e.chutesOn()?(e.throttle=0,this.point(s)):this.stop("ap_no_fuel");return}u.lander.attached&&h<3e3&&(u.lander.legs=!0),e.chutesOn()&&e.chuteOpen>=1&&a>-12&&h>400&&(this.desiredWarp=100);let g=this.maxAccel(),v=Math.max(g-c,.2),m=-Math.sqrt(2*.55*v*Math.max(h-12,0));m=Math.max(m,-250),h<40&&(m=-Math.max(1.2,h*.08)),m>-1.2&&(m=-1.2);let f=x.v();if(!d&&e.chutesOn()&&h<2500){let b=e.chutePart();b.chutes=!1,e.chuteOpen=0,e.events.push({type:"chutecut"})}if(this.site&&!e.chutesOn()){let b=this.siteInfo(s);b.d<2e4&&(f=x.scale(b.dir,Math.min(b.d>3e3?70:30,Math.sqrt(2*1.2*Math.max(b.d-2,0)))),b.d>25&&(m=Math.max(m,h>300?-Math.min(40,(h-250)*.08):h>60?-3:.5*(60-h)*.1)))}let y=c+1.8*(m-a),M=x.scale(x.sub(f,o),.9),_=x.len(M),C=Math.max(y,c)*.6,S=_>C?x.scale(M,C/_):M,R=x.add(x.scale(s,Math.max(y,.05)),S);this.point(h<8?x.add(s,x.scale(S,.05)):R);let w=x.len(R);e.throttle=y<=0?0:Math.max(0,Math.min(1,w/g)),this.aligned(.5)||(e.throttle*=.3);return}}siteInfo(t){let e=this.veh.body,n=this.site,s=Math.max(-1,Math.min(1,x.dot(t,n))),r=Math.acos(s)*e.R,a=x.sub(n,x.scale(t,s)),o=x.len(a);return a=o>1e-9?x.scale(a,1/o):x.v(),{d:r,dir:a}}angleToSite(){let t=this.veh,e=x.norm(x.cross(t.r,t.v)),n=x.sub(this.site,x.scale(e,x.dot(e,this.site))),s=x.norm(t.r);return Zo(Math.atan2(x.dot(x.cross(s,n),e),x.dot(s,n)))}landArc(){return{moon:3.135,mercury:3.11,europa:3.14,mars:2.71,earth:2.15,venus:1.97,titan:1.67}[this.veh.body.id]||3.1}alignPlane(t){let e=this.veh,n=e.body,s=e.orbit(),r=x.norm(s.h),a=Math.asin(Math.min(1,Math.abs(x.dot(r,this.site))));if(this.msg="ap_land",this.phase==="align"){if(a<.003){this.phase="timing";return}if(!this.alignPlan||this.alignPlan.t0<this.t-s.period){let v=null;for(let m=0;m<96;m++){let f=40+s.period*m/96,y=on(e.r,e.v,f,n.mu),M=x.norm(x.cross(y.r,this.site));x.dot(M,r)<0&&(M=x.scale(M,-1));let _=Math.acos(Math.max(-1,Math.min(1,x.dot(M,r))));(!v||_<v.ang)&&(v={ang:_,tb:this.t+f})}this.alignPlan={tb:v.tb,t0:this.t}}let u=2*x.len(e.v)*Math.sin(Math.max(a,.01)/2),p=this.burnTime(u),d=this.alignPlan.tb-this.t-p/2,g=on(e.r,e.v,Math.max(0,this.alignPlan.tb-this.t),n.mu);this.point(x.sub(this.planeVel(g.r,g.v),g.v)),this.eta=d,this.desiredWarp=this.aligned(.25)?Vn(d-5):1,d<=.5&&(this.phase="alignBurn");return}if(!this.ensureEngine()){this.stop("ap_no_fuel");return}let o=x.sub(this.planeVel(e.r,e.v),e.v),l=x.len(o);if(this.point(o),l<.6){e.throttle=0,this.alignPlan=null,this.phase="timing";return}if(!this.aligned(.12)){e.throttle=0;return}let{F:c}=e.thrustInfo(),h=c/e.mass()||1;e.throttle=Math.max(.03,Math.min(1,l/(h*.6)))}planeVel(t,e){let n=x.cross(t,e),s=x.norm(x.cross(t,this.site));return x.dot(s,n)<0&&(s=x.scale(s,-1)),x.scale(x.norm(x.cross(s,t)),Math.sqrt(this.veh.body.mu/x.len(t)))}raisePe(t){let e=this.veh,n=e.body;if(this.msg="ap_circ",!this.ensureEngine()){this.stop("ap_no_fuel");return}let s=n.R+os(n);if(e.orbit().rp>=s*.98){e.throttle=0,this.done();return}let a=Zf(e.r,e.v,n.mu,s),o=x.sub(a,e.v),l=x.len(o);if(this.point(o),l<.5){e.throttle=0,this.done();return}if(!this.aligned(.12)){e.throttle=0;return}let{F:c}=e.thrustInfo();e.throttle=Math.max(.05,Math.min(1,l/((c/e.mass()||1)*.6)))}rdv(t){let e=this.veh,n=e.body,s=this.t;if(n!==Ve.body){this.stop("ap_fail");return}if(e.docked){this.done("ap_docked");return}let r=x.sub(e.r,yi(s)),a=x.len(r);if(this.msg="ap_rdv",this.phase==="plan"){let c=e.orbit();if(c.e>=1){this.stop("ap_need_orbit");return}if(a<3e3){this.phase="approach";return}let h=c.period,u=n.mu,p=null,d=g=>x.add(va(g),x.scale(x.norm(yn(g)),160));for(let g=0;g<=80;g++){let v=s+120+h*1.6*g/80,m=on(e.r,e.v,v-s,u);for(let f=0;f<=16;f++){let y=h*(.35+.5*f/16),M=ni(m.r,d(v+y),y,u);if(!M)continue;let _=x.len(x.sub(M.v1,m.v))+x.len(x.sub(yn(v+y),M.v2));(!p||_<p.c)&&(p={c:_,td:v,tArr:v+y})}}if(!p){this.stop("ap_fail");return}this.plan=p,this.holdOff=d,this.game.notify("ap_planned",{to:"station",dv:Math.round(p.c)}),this.phase="wait1";return}let o=this.plan;if(this.phase==="wait1"){let c=on(e.r,e.v,Math.max(0,o.td-s),n.mu),h=ni(c.r,this.holdOff(o.tArr),o.tArr-o.td,n.mu);h&&this.point(x.sub(h.v1,c.v));let u=h?this.burnTime(x.len(x.sub(h.v1,c.v))):0;this.eta=o.td-s-u/2,this.desiredWarp=this.aligned(.2)?Vn(this.eta-5):1,this.eta<=.5&&(this.phase="burn1");return}if(this.phase==="burn1"){if(!this.ensureEngine()){this.stop("ap_no_fuel");return}let c=o.tArr-s,h=c>20?ni(e.r,this.holdOff(o.tArr),c,n.mu):null;if(!h){e.throttle=0,this.phase="coast";return}let u=x.sub(h.v1,e.v),p=x.len(u);if(this.point(u),p<.3){e.throttle=0,this.phase="coast";return}if(!this.aligned(.12)){e.throttle=0;return}let{F:d}=e.thrustInfo();e.throttle=Math.max(.02,Math.min(1,p/((d/e.mass()||1)*.6)));return}if(this.phase==="coast"){let c=x.sub(yn(o.tArr),on(e.r,e.v,Math.max(0,o.tArr-s),n.mu).v),h=this.burnTime(x.len(c));this.point(c),this.eta=o.tArr-s-h/2,this.desiredWarp=this.aligned(.25)?Vn(this.eta-5):1,(this.eta<=.5||a<2500)&&(this.phase="match");return}let l=x.sub(e.v,yn(s));if(this.phase==="match"){if(!this.ensureEngine()){this.stop("ap_no_fuel");return}let c=x.len(l);if(this.point(x.scale(l,-1)),c<1){e.throttle=0,this.phase="approach";return}if(!this.aligned(.15)){e.throttle=0;return}let{F:h}=e.thrustInfo();e.throttle=Math.max(.02,Math.min(1,c/((h/e.mass()||1)*.6)));return}if(this.phase==="approach"){e.throttle=0;let c=x.norm(yn(s));this.point(x.scale(c,-1));let h=x.add(e.r,x.scale(e.forward(),e.stackHeight())),u=yi(s),p={x:0,y:Ve.n,z:0},d=N=>x.add(yn(s),x.cross(p,x.sub(N,u))),g=va(s),v=x.sub(h,g),m=x.len(v),f=x.sub(e.v,d(h)),y=x.sub(v,x.scale(c,x.dot(v,c))),M=x.dot(v,c),C=x.len(y)<Math.max(1.5,M*.08)&&M>-.5?g:x.add(g,x.scale(c,Math.max(25,M))),S=x.sub(C,h),R=x.len(S),w=Math.min(8,.06*R+.15)*(this.aligned(.2)?1:.4),b=R>.05?x.scale(S,w/R):x.v(),E=x.scale(x.sub(b,f),.7),P=x.len(E),U=1;e.rcs=P>U?x.scale(E,U/P):E,this.eta=m/Math.max(w,.1),this.desiredWarp=m>80?4:m>20?2:1,m<2.2&&x.len(f)<.9&&(e.rcs=null,this.game.dock(),this.done("ap_docked"));return}}maxAccel(){let t=this.veh,e=t.activeStageKey();if(!e)return 0;let n=t.parts[e].lit;t.parts[e].lit=!0;let{F:s}=t.thrustInfo();return t.parts[e].lit=n,s/t.mass()}safeAlt(){let t=this.veh,e=t.body,n=0,s=t.r,r=t.v;for(let a=0;a<40;a++){let o=on(s,r,a*30,e.mu);n=Math.max(n,Qe(e,x.norm(o.r),500))}return this.brakeHold=n+1500,n+2500}};var p_=1/50;function m_(i){if(i.crashed)return 1;if(i.landed)return i.onPad?1:1e3;if(i.docked)return 1e5;if(i.canRails())return _i[_i.length-1];let t=i.body;return i.throttle>0&&i.engineLit()?30:i.chutesOn()&&i.chuteOpen>=1?i.terrainAlt()>400?100:10:30}function Qo(i,t){let e=i.veh,n=i.ap;t=Math.min(t,.1);let s=i.warp;if(n.active()&&(s=n.desiredWarp,s===1&&e.throttle>0&&e.engineLit())){let l=e.body,c=e.altitude(),h=!l.atmo||l.atmo.rho0<.5||c>l.atmo.h*.25?2:1;n.mode==="land"&&e.terrainAlt()<2500&&(h=1),s=Math.min(30,Math.max(h,i.warp))}s=Math.min(s,m_(e)),i.warpEff=s;let r=t*s;if(e.landed&&!e.onPad&&s>4){i.t+=r;return}if(e.docked){i.t+=r,i.syncDocked&&i.syncDocked(),n.update(r),i.afterStep();return}if(s>4&&e.canRails()){n.dir&&e.rotateToward(n.dir,1,10),n.update(r);let l=e.railsAdvance(i.t,r);i.t+=l,i.afterStep();return}let a=Math.max(1,Math.ceil(r/p_));a>40&&(a=40);let o=r/a;for(let l=0;l<a&&(n.update(o),n.active()&&n.dir?e.rotateToward(n.dir,o,.9):i.manualControl(o),e.canRails()&&!(e.throttle>0)?i.t+=e.railsAdvance(i.t,o):(e.physStep(o),i.t+=o,e.checkSOI(i.t)),i.afterStep(),!e.crashed);l++);}var Le=32,g_=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];function pu(i,t,e,n){let s=g_[i],r=s[0][0]+s[1][0]*t+s[2][0]*e,a=s[0][1]+s[1][1]*t+s[2][1]*e,o=s[0][2]+s[1][2]*t+s[2][2]*e,l=r*r,c=a*a,h=o*o;return n.x=r*Math.sqrt(1-c/2-h/2+c*h/3),n.y=a*Math.sqrt(1-h/2-l/2+h*l/3),n.z=o*Math.sqrt(1-l/2-c/2+l*c/3),n}function Kf(i,t,e,n,s){let r=Ee[i],a=r.R,o=Le+1,l=Le+3,c=a*Math.PI/2*(s/2),h=new Float64Array(l*l*3),u=new Float32Array(o*o*3),p=new Float32Array(o*o*2),d={h:0,r:0,g:0,b:0,water:0},g={x:0,y:0,z:0},v=c/Le*1.2,m=i==="earth";for(let k=-1;k<=Le+1;k++)for(let et=-1;et<=Le+1;et++){let tt=e+s*et/Le,ht=n+s*k/Le;pu(t,tt,ht,g);let Bt=et<0||k<0||et>Le||k>Le;ii(r,g,v,d);let Kt=d.water?Math.max(d.h,0):d.h,K=((k+1)*l+(et+1))*3;if(h[K]=g.x*(a+Kt),h[K+1]=g.y*(a+Kt),h[K+2]=g.z*(a+Kt),!Bt){let z=k*o+et;if(u[z*3]=d.r,u[z*3+1]=d.g,u[z*3+2]=d.b,p[z*2]=d.water,m&&!d.water){let Y=Math.sin(g.x*410)*Math.sin(g.y*380+1.3)*Math.sin(g.z*450+2.1),j=d.g>.05&&d.g<.32&&d.h<1500?Math.max(0,Y-.55)*4:0;p[z*2+1]=Math.min(1,j)}}}let f=((Le/2+1)*l+(Le/2+1))*3,y=h[f],M=h[f+1],_=h[f+2],C=o*o+4*o,S=new Float32Array(C*3),R=new Float32Array(C*3),w=new Float32Array(C*3),b=new Float32Array(C*2),E=new Float32Array(C*2),P=a*Math.PI/2,U=512,N=Math.floor((e+1)/2*P/U)*U,V=Math.floor((n+1)/2*P/U)*U,J=0;for(let k=0;k<=Le;k++)for(let et=0;et<=Le;et++){let tt=k*o+et,ht=((k+1)*l+(et+1))*3,Bt=h[ht]-y,Kt=h[ht+1]-M,K=h[ht+2]-_;S[tt*3]=Bt,S[tt*3+1]=Kt,S[tt*3+2]=K,J=Math.max(J,Bt*Bt+Kt*Kt+K*K);let z=ht-3,Y=ht+3,j=ht-l*3,pt=ht+l*3,mt=h[Y]-h[z],St=h[Y+1]-h[z+1],Yt=h[Y+2]-h[z+2],Ht=h[pt]-h[j],he=h[pt+1]-h[j+1],F=h[pt+2]-h[j+2],we=St*F-Yt*he,Vt=Yt*Ht-mt*F,Gt=mt*he-St*Ht;we*h[ht]+Vt*h[ht+1]+Gt*h[ht+2]<0&&(we=-we,Vt=-Vt,Gt=-Gt);let Dt=Math.hypot(we,Vt,Gt)||1;R[tt*3]=we/Dt,R[tt*3+1]=Vt/Dt,R[tt*3+2]=Gt/Dt,w[tt*3]=u[tt*3],w[tt*3+1]=u[tt*3+1],w[tt*3+2]=u[tt*3+2],b[tt*2]=p[tt*2],b[tt*2+1]=p[tt*2+1];let Re=e+s*et/Le,Ot=n+s*k/Le;E[tt*2]=(Re+1)/2*P-N,E[tt*2+1]=(Ot+1)/2*P-V}let X=Math.min(c*.012+4,1500),rt=[k=>k,k=>Le*o+k,k=>k*o,k=>k*o+Le];for(let k=0;k<4;k++)for(let et=0;et<=Le;et++){let tt=rt[k](et),ht=o*o+k*o+et,Bt=S[tt*3]+y,Kt=S[tt*3+1]+M,K=S[tt*3+2]+_,z=Math.hypot(Bt,Kt,K),Y=(z-X)/z;S[ht*3]=Bt*Y-y,S[ht*3+1]=Kt*Y-M,S[ht*3+2]=K*Y-_,R[ht*3]=R[tt*3],R[ht*3+1]=R[tt*3+1],R[ht*3+2]=R[tt*3+2],w[ht*3]=w[tt*3],w[ht*3+1]=w[tt*3+1],w[ht*3+2]=w[tt*3+2],b[ht*2]=b[tt*2],b[ht*2+1]=b[tt*2+1],E[ht*2]=E[tt*2],E[ht*2+1]=E[tt*2+1]}return{pos:S,nor:R,col:w,ext:b,duv:E,center:[y,M,_],radius:Math.sqrt(J)}}var zi=`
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
`,mu=`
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
`;function Qf(){return{uAPlanet:{value:null},uAR:{value:1},uARA:{value:1},uABetaR:{value:null},uABetaM:{value:null},uAHR:{value:1},uAHM:{value:1},uASun:{value:null},uASunI:{value:20},uAMieG:{value:.76},uAOn:{value:0}}}var v_={earth:{tauR:[.05,.115,.26],tauM:[.035,.035,.035],hm:.2,g:.76},mars:{tauR:[.006,.008,.012],tauM:[.32,.2,.12],hm:.7,g:.65},venus:{tauR:[1.4,1.1,.55],tauM:[2.4,1.9,1.1],hm:.9,g:.7},titan:{tauR:[.9,.55,.2],tauM:[1.6,1,.45],hm:.9,g:.7},jupiter:{tauR:[.25,.22,.18],tauM:[.1,.09,.07],hm:.5,g:.7},saturn:{tauR:[.25,.23,.17],tauM:[.1,.09,.07],hm:.5,g:.7},uranus:{tauR:[.12,.25,.3],tauM:[.05,.06,.07],hm:.5,g:.7},neptune:{tauR:[.08,.15,.35],tauM:[.05,.06,.08],hm:.5,g:.7}},jo=null;function x_(){if(jo)return jo;let i=[],t=Le+1;for(let s=0;s<Le;s++)for(let r=0;r<Le;r++){let a=s*t+r,o=a+1,l=a+t,c=l+1;i.push(a,o,l,o,c,l)}let e=t*t,n=(s,r)=>{for(let a=0;a<Le;a++){let o=s(a),l=s(a+1),c=r+a,h=r+a+1;i.push(o,l,c,l,h,c),i.push(o,c,l,l,c,h)}};return n(s=>s,e),n(s=>Le*t+s,e+t),n(s=>s*t,e+2*t),n(s=>s*t+Le,e+3*t),jo=new ne(new Uint32Array(i),1),jo}var Mi=null;function nl(){if(Mi)return Mi;let i=256,t=new Float32Array(i*i),e=7,n=()=>(e=e*16807%2147483647,e/2147483647);for(let o=2;o<=7;o++){let l=1<<o,c=1/Math.pow(1.7,o-2),h=new Float32Array(l*l).map(()=>n());for(let u=0;u<i;u++)for(let p=0;p<i;p++){let d=p/i*l,g=u/i*l,v=Math.floor(d),m=Math.floor(g),f=d-v,y=g-m,M=f*f*(3-2*f),_=y*y*(3-2*y),C=(R,w)=>h[w%l*l+R%l],S=C(v,m)*(1-M)*(1-_)+C(v+1,m)*M*(1-_)+C(v,m+1)*(1-M)*_+C(v+1,m+1)*M*_;t[u*i+p]+=S*c}}let s=1e9,r=-1e9;for(let o of t)s=Math.min(s,o),r=Math.max(r,o);let a=new Uint8Array(i*i*4);for(let o=0;o<i*i;o++){let l=Math.round((t[o]-s)/(r-s)*255);a[o*4]=a[o*4+1]=a[o*4+2]=l,a[o*4+3]=255}return Mi=new yr(a,i,i,Mn),Mi.wrapS=Mi.wrapT=rn,Mi.magFilter=Rn,Mi.minFilter=li,Mi.generateMipmaps=!0,Mi.needsUpdate=!0,Mi}var si=null;function vu(){if(si)return si;let i=nl().image,t=i.width,e=i.data,n=new Uint8Array(t*t*4),s=(r,a)=>e[((a+t)%t*t+(r+t)%t)*4]/255;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(s(a+1,r)-s(a-1,r))*3.2,l=(s(a,r+1)-s(a,r-1))*3.2,c=Math.hypot(o,l,1),h=(r*t+a)*4;n[h]=(-o/c*.5+.5)*255,n[h+1]=(-l/c*.5+.5)*255,n[h+2]=(1/c*.5+.5)*255,n[h+3]=255}return si=new yr(n,t,t,Mn),si.wrapS=si.wrapT=rn,si.magFilter=Rn,si.minFilter=li,si.generateMipmaps=!0,si.repeat.set(1/7,1/7),si.needsUpdate=!0,si}var jf={value:0};function tp(i){jf.value=i}function y_(i,t){Object.assign(i,t)}function __(i){let t=new dt({vertexColors:!0,roughness:.93,metalness:0,normalMap:vu(),normalScale:new ot(.9,.9)});return t.onBeforeCompile=e=>{y_(e.uniforms,i.atmoU),e.uniforms.uDetail={value:nl()},e.uniforms.uTime=jf,e.uniforms.uSunTCam=i.sunTCamU,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 extra;
varying vec2 vExtra;
varying vec2 vDuv;
varying vec3 vInsc;
varying vec3 vExt;
varying vec3 vSunT;
varying vec3 vWN;
varying float vDist;
`+mu).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec4 wpA = modelMatrix * vec4(transformed, 1.0);
        vec3 roA = -uAPlanet;
        float tA = length(wpA.xyz);
        vInsc = aScatter(roA, wpA.xyz / tA, tA, 5, vExt);
        vSunT = uAOn > 0.5 ? aSunT(wpA.xyz - uAPlanet) : vec3(1.0);
        vExtra = extra; vDuv = uv; vDist = tA;
        vWN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetail;
uniform float uTime;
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
        diffuseColor.rgb *= mix(det, 1.0, vExtra.x);
        float mA = texture2D(uDetail, vDuv / 640.0).r, mB = texture2D(uDetail, vDuv / 3100.0 + 0.37).r;
        float macro = mix(0.86, 1.14, mA * 0.55 + mB * 0.45);
        diffuseColor.rgb *= mix(macro, 1.0, vExtra.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 0.98, 0.92), (mB - 0.5) * 0.6 * (1.0 - vExtra.x));`).replace("#include <normal_fragment_maps>",`
        vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        float nfade = 1.0 - smoothstep(150.0, 1400.0, vDist);
        mapN.xy *= normalScale * nfade;
        if (vExtra.x > 0.5) {
          vec2 w1 = texture2D(normalMap, vDuv / 31.0 + vec2(uTime * 0.011, uTime * 0.006)).xy * 2.0 - 1.0;
          vec2 w2 = texture2D(normalMap, vDuv / 87.0 - vec2(uTime * 0.007, uTime * 0.012)).xy * 2.0 - 1.0;
          mapN = vec3((w1 + w2) * 0.22 * (0.3 + 0.7 * nfade), 1.0);
        }
        normal = normalize( tbn * mapN );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.12, vExtra.x);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float nightA = smoothstep(0.02, -0.18, dot(normalize(vWN), uASun));
        totalEmissiveRadiance += vec3(1.0, 0.72, 0.38) * vExtra.y * nightA * 0.9;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
        vec3 ratioA = clamp(vSunT / max(uSunTCam, vec3(0.03)), 0.0, 2.5);
        gl_FragColor.rgb = gl_FragColor.rgb * mix(vec3(1.0), ratioA, 0.9) * vExt + vInsc;`)},t.customProgramCacheKey=()=>"terrainA",t}var Xe={workers:[],busy:0,cb:new Map,nextId:1,ok:!1};(function(){try{if(typeof Worker>"u")return;let t=URL.createObjectURL(new Blob([`(()=>{var _=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),D=class{constructor(t=1){let s=new Uint8Array(256);for(let r=0;r<256;r++)s[r]=r;let o=t*2654435761>>>0,e=()=>(o^=o<<13,o>>>=0,o^=o>>>17,o^=o<<5,o>>>=0,o/4294967296);for(let r=255;r>0;r--){let c=Math.floor(e()*(r+1)),a=s[r];s[r]=s[c],s[c]=a}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let r=0;r<512;r++)this.perm[r]=s[r&255],this.permMod12[r]=this.perm[r]%12;this.seed=t}n3(t,s,o){let e=this.perm,r=this.permMod12,c=1/3,a=1/6,i=(t+s+o)*c,M=Math.floor(t+i),h=Math.floor(s+i),f=Math.floor(o+i),d=(M+h+f)*a,u=t-(M-d),z=s-(h-d),q=o-(f-d),R,g,v,b,F,m;u>=z?z>=q?(R=1,g=0,v=0,b=1,F=1,m=0):u>=q?(R=1,g=0,v=0,b=1,F=0,m=1):(R=0,g=0,v=1,b=1,F=0,m=1):z<q?(R=0,g=0,v=1,b=0,F=1,m=1):u<q?(R=0,g=1,v=0,b=0,F=1,m=1):(R=0,g=1,v=0,b=1,F=1,m=0);let A=u-R+a,I=z-g+a,j=q-v+a,H=u-b+2*a,S=z-F+2*a,C=q-m+2*a,N=u-1+.5,tt=z-1+.5,nt=q-1+.5,Z=M&255,W=h&255,X=f&255,p=0,y,l;return y=.6-u*u-z*z-q*q,y>0&&(l=r[Z+e[W+e[X]]]*3,y*=y,p+=y*y*(_[l]*u+_[l+1]*z+_[l+2]*q)),y=.6-A*A-I*I-j*j,y>0&&(l=r[Z+R+e[W+g+e[X+v]]]*3,y*=y,p+=y*y*(_[l]*A+_[l+1]*I+_[l+2]*j)),y=.6-H*H-S*S-C*C,y>0&&(l=r[Z+b+e[W+F+e[X+m]]]*3,y*=y,p+=y*y*(_[l]*H+_[l+1]*S+_[l+2]*C)),y=.6-N*N-tt*tt-nt*nt,y>0&&(l=r[Z+1+e[W+1+e[X+1]]]*3,y*=y,p+=y*y*(_[l]*N+_[l+1]*tt+_[l+2]*nt)),32*p}fbm(t,s,o,e,r=2,c=.5){let a=0,i=1,M=1,h=0;for(let f=0;f<e;f++)a+=i*this.n3(t*M+f*17.1,s*M-f*9.3,o*M+f*3.7),h+=i,i*=c,M*=r;return a/h}fbmF(t,s,o,e,r=.5){let c=Math.ceil(e),a=0,i=1,M=1,h=0;for(let f=0;f<c;f++){let d=f===c-1?e-f:1;if(d<=0)break;a+=i*d*this.n3(t*M+f*17.1,s*M-f*9.3,o*M+f*3.7),h+=i,i*=r,M*=2}return h?a/h:0}ridged(t,s,o,e,r=.5){let c=0,a=1,i=1,M=0,h=1;for(let f=0;f<e;f++){let d=1-Math.abs(this.n3(t*i+f*5.3,s*i+f*1.9,o*i-f*7.7));d*=d,c+=d*a*h,h=d,M+=a,a*=r,i*=2}return c/M}};function J(n,t,s,o){let e=n*374761393+t*668265263+s*2147483647+o*1274126177|0;return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296}var E=(n,t,s)=>{let o=Math.max(0,Math.min(1,(s-n)/(t-n)));return o*o*(3-2*o)},P=(n,t,s)=>n<t?t:n>s?s:n,x=(n,t,s)=>n+(t-n)*s;var dt={v:(n=0,t=0,s=0)=>({x:n,y:t,z:s}),copy:n=>({x:n.x,y:n.y,z:n.z}),set:(n,t)=>(n.x=t.x,n.y=t.y,n.z=t.z,n),add:(n,t)=>({x:n.x+t.x,y:n.y+t.y,z:n.z+t.z}),sub:(n,t)=>({x:n.x-t.x,y:n.y-t.y,z:n.z-t.z}),scale:(n,t)=>({x:n.x*t,y:n.y*t,z:n.z*t}),addScaled:(n,t,s)=>({x:n.x+t.x*s,y:n.y+t.y*s,z:n.z+t.z*s}),dot:(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,cross:(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x}),len:n=>Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z),len2:n=>n.x*n.x+n.y*n.y+n.z*n.z,norm:n=>{let t=Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z)||1;return{x:n.x/t,y:n.y/t,z:n.z/t}},dist:(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),lerp:(n,t,s)=>({x:n.x+(t.x-n.x)*s,y:n.y+(t.y-n.y)*s,z:n.z+(t.z-n.z)*s}),rotY:(n,t)=>{let s=Math.cos(t),o=Math.sin(t);return{x:n.x*s+n.z*o,y:n.y,z:-n.x*o+n.z*s}}};var K=136e8,k=1e3,It=[{id:"sun",type:"star",R:65600*k,g:274,parent:null,color:16773576},{id:"mercury",type:"rocky",R:230*k,g:3.7,parent:"sun",a:.387*K,phase:2.1,landable:!0},{id:"venus",type:"rocky",R:571*k,g:8.87,parent:"sun",a:.723*K,phase:4.4,landable:!0,atmo:{h:110*k,rho0:30,H:9*k,color:[1,.82,.45],density:1.6,opaqueClouds:!0}},{id:"earth",type:"rocky",R:600*k,g:9.81,parent:"sun",a:1*K,phase:0,landable:!0,atmo:{h:70*k,rho0:1.225,H:5.6*k,color:[.3,.55,1],density:1}},{id:"moon",type:"rocky",R:164*k,g:1.62,parent:"earth",a:36e3*k,phase:1.3,landable:!0},{id:"mars",type:"rocky",R:320*k,g:3.72,parent:"sun",a:1.524*K,phase:.9,landable:!0,atmo:{h:45*k,rho0:.03,H:6*k,color:[.95,.62,.4],density:.35}},{id:"jupiter",type:"gas",R:6590*k,g:24.8,parent:"sun",a:5.203*K,phase:3.3,atmo:{h:250*k,rho0:.2,H:25*k,color:[.85,.75,.6],density:.6}},{id:"europa",type:"rocky",R:147*k,g:1.31,parent:"jupiter",a:63300*k,phase:.4,landable:!0},{id:"saturn",type:"gas",R:5490*k,g:10.4,parent:"sun",a:9.537*K,phase:5.2,rings:!0,atmo:{h:250*k,rho0:.2,H:25*k,color:[.9,.82,.62],density:.6}},{id:"titan",type:"rocky",R:243*k,g:1.35,parent:"saturn",a:111400*k,phase:2.6,landable:!0,atmo:{h:120*k,rho0:5.3,H:14*k,color:[1,.65,.25],density:2.2,opaqueClouds:!0}},{id:"uranus",type:"gas",R:2390*k,g:8.87,parent:"sun",a:19.19*K,phase:1.7,atmo:{h:150*k,rho0:.2,H:20*k,color:[.55,.85,.9],density:.6}},{id:"neptune",type:"gas",R:2320*k,g:11.15,parent:"sun",a:30.07*K,phase:4,atmo:{h:150*k,rho0:.2,H:20*k,color:[.35,.5,1],density:.6}}],rt={},pt=[];for(let n of It){let t={...n,children:[]};t.mu=t.g*t.R*t.R,rt[t.id]=t,pt.push(t)}for(let n of pt)n.parent?(n.parentBody=rt[n.parent],n.parentBody.children.push(n),n.n=Math.sqrt(n.parentBody.mu/(n.a*n.a*n.a)),n.period=2*Math.PI/n.n,n.soi=n.a*Math.pow(n.mu/n.parentBody.mu,.4),n.vOrb=Math.sqrt(n.parentBody.mu/n.a)):n.soi=1e14;var ct=dt.norm({x:-.8,y:0,z:.6});var Q={earth:new D(11),moon:new D(23),mars:new D(37),mercury:new D(41),venus:new D(53),europa:new D(67),titan:new D(79)},Mt=n=>Math.pow(n,2.2);function L(n,t,s,o){n.r=Mt(t),n.g=Mt(s),n.b=Mt(o)}function V(n,t,s,o=14){let e=n/t;return P(Math.log2(e/Math.max(s,.5)),1,o)}function lt(n,t,s,o,e){let r=0;for(let c=0;c<e.length;c++){let a=e[c],i=t/a.f;if(i*.35<s*2)break;let M=n.x*a.f,h=n.y*a.f,f=n.z*a.f,d=Math.floor(M),u=Math.floor(h),z=Math.floor(f);if(J(d,u,z,o+c*7)>a.p)continue;let R=d+.3+.4*J(d,u,z,o+101+c),g=u+.3+.4*J(d,u,z,o+211+c),v=z+.3+.4*J(d,u,z,o+307+c),b=.07+.2*J(d,u,z,o+401+c),F=M-R,m=h-g,A=f-v,I=Math.sqrt(F*F+m*m+A*A)/b;if(I>=1.7)continue;let H=2*b*i*a.k,S=H*.28,C;if(I<1)C=Math.max(H*(I*I-1),-H*.82)+S*Math.pow(I,6);else{let N=1-(I-1)/.7;C=S*N*N}r+=C}return r}var kt=[{f:3,p:.45,k:.06},{f:8,p:.5,k:.08},{f:21,p:.5,k:.1},{f:55,p:.55,k:.13},{f:144,p:.55,k:.16},{f:377,p:.6,k:.18},{f:987,p:.6,k:.19},{f:2584,p:.6,k:.2},{f:6765,p:.6,k:.2},{f:17711,p:.55,k:.2},{f:46368,p:.5,k:.2}],bt=[{f:4,p:.3,k:.05},{f:11,p:.35,k:.07},{f:29,p:.4,k:.09},{f:76,p:.4,k:.11},{f:199,p:.4,k:.13},{f:521,p:.35,k:.14},{f:1364,p:.3,k:.15},{f:3571,p:.3,k:.15},{f:9349,p:.25,k:.15}],Ft=[{f:30,p:.12,k:.05},{f:120,p:.15,k:.08},{f:480,p:.15,k:.1},{f:1920,p:.12,k:.1}];function $(n,t,s,o,e,r){let c=V(s,r,o,6);return c<=1.01?0:n.fbmF(t.x*r,t.y*r,t.z*r,c)*e}function qt(n,t,s,o){let e=n.R;switch(o.water=0,n.id){case"earth":return At(n,t,s,o);case"moon":return gt(n,t,s,o,Q.moon,kt,1);case"mercury":return gt(n,t,s,o,Q.mercury,kt,2);case"mars":return vt(n,t,s,o);case"venus":return Bt(n,t,s,o);case"europa":return Et(n,t,s,o);case"titan":return jt(n,t,s,o);default:return o.h=0,L(o,.5,.5,.5),o}}function At(n,t,s,o){let e=Q.earth,r=n.R,c=t.x*ct.x+t.y*ct.y+t.z*ct.z,a=Math.acos(P(c,-1,1)),i=e.fbmF(t.x*1.4,t.y*1.4,t.z*1.4,Math.min(7,V(r,1.4,s,7)))+.06;i+=.55*Math.exp(-(a*a)/.03);let M,h=E(0,.25,i);if(i>0){let m=e.ridged(t.x*5+3,t.y*5,t.z*5,Math.min(8,V(r,5,s,8))),A=E(.02,.09,a);M=i*1800*(.25+.75*A)+m*m*4200*h*A+60}else M=i*5e3-30;M+=$(e,t,r,s,160,220);let f=1-E(.0035,.009,a);f>0&&(M=x(M,18,f)),o.h=M;let d=Math.abs(t.y);if(M<=0){o.water=1;let m=P(-M/2500,0,1);return L(o,x(.09,.02,m),x(.33,.07,m),x(.42,.2,m)),o}let u=e.fbm(t.x*2.6+9,t.y*2.6,t.z*2.6,4)+(.5-Math.abs(d-0))*.35-(d>.15&&d<.45?.25:0),z=e.n3(t.x*900,t.y*900,t.z*900)*.04+e.n3(t.x*9e3,t.y*9e3,t.z*9e3)*.03,q,R,g;if(u<-.12)q=.76,R=.64,g=.44;else if(u<.05){let m=E(-.12,.05,u);q=x(.6,.33,m),R=x(.58,.47,m),g=x(.35,.2,m)}else{let m=E(.05,.4,u);q=x(.26,.11,m),R=x(.42,.27,m),g=x(.17,.1,m)}let v=1-E(4,14,M);q=x(q,.78,v*.7),R=x(R,.72,v*.7),g=x(g,.55,v*.7);let b=E(1800,3e3,M);q=x(q,.42,b),R=x(R,.39,b),g=x(g,.36,b);let F=Math.max(E(3300,4200,M+e.n3(t.x*80,t.y*80,t.z*80)*400),E(.82,.9,d));if(q=x(q,.93,F),R=x(R,.95,F),g=x(g,.98,F),f>.2){let m=(f-.2)/.8;q=x(q,.3,m),R=x(R,.42,m),g=x(g,.2,m)}return L(o,P(q+z,0,1),P(R+z,0,1),P(g+z,0,1)),o}function gt(n,t,s,o,e,r,c){let a=n.R,i=E(-.05,-.25,e.fbm(t.x*1.3,t.y*1.3,t.z*1.3,4)),M=e.fbmF(t.x*2,t.y*2,t.z*2,Math.min(8,V(a,2,s,8)))*2200*(1-i*.7)-i*900;M+=lt(t,a,s,c*1e3,r)*(1-i*.5),M+=$(e,t,a,s,25,1500),o.h=M;let h=e.n3(t.x*400,t.y*400,t.z*400)*.05+e.n3(t.x*5e3,t.y*5e3,t.z*5e3)*.04,f=x(.6,.33,i)+h;return c===1?L(o,P(f,0,1),P(f*.99,0,1),P(f*.97,0,1)):L(o,P(f*.92+.02,0,1),P(f*.85,0,1),P(f*.78,0,1)),o}function vt(n,t,s,o){let e=Q.mars,r=n.R,c=e.fbmF(t.x*1.6,t.y*1.6,t.z*1.6,Math.min(9,V(r,1.6,s,9)))*3500,a=e.ridged(t.x*2.2+4,t.y*2.2,t.z*2.2,4);c-=Math.pow(a,6)*4500*E(.4,0,Math.abs(t.y));let i=Math.max(0,1-Math.hypot(t.x-.7,t.y-.3,t.z+.64)/.25);c+=i*i*9e3,c+=lt(t,r,s,3e3,bt),c+=$(e,t,r,s,30,1200),o.h=c;let M=E(0,.3,e.fbm(t.x*2.4+7,t.y*2.4,t.z*2.4,4)),h=e.n3(t.x*600,t.y*600,t.z*600)*.05+e.n3(t.x*7e3,t.y*7e3,t.z*7e3)*.04,f=x(.74,.45,M)+h,d=x(.42,.27,M)+h*.7,u=x(.24,.17,M)+h*.5,z=E(.86,.92,Math.abs(t.y)+e.n3(t.x*20,t.y*20,t.z*20)*.03);return f=x(f,.92,z),d=x(d,.9,z),u=x(u,.88,z),L(o,P(f,0,1),P(d,0,1),P(u,0,1)),o}function Bt(n,t,s,o){let e=Q.venus,r=n.R,c=e.fbmF(t.x*1.8,t.y*1.8,t.z*1.8,Math.min(9,V(r,1.8,s,9)))*2500;c+=e.ridged(t.x*6,t.y*6,t.z*6,Math.min(6,V(r,6,s,6)))*1500,c+=$(e,t,r,s,25,1500),o.h=c;let a=e.n3(t.x*500,t.y*500,t.z*500)*.06,i=E(-1500,2500,c);return L(o,P(x(.45,.62,i)+a,0,1),P(x(.34,.46,i)+a,0,1),P(x(.2,.26,i)+a,0,1)),o}function Et(n,t,s,o){let e=Q.europa,r=n.R,c=e.ridged(t.x*4,t.y*4,t.z*4,Math.min(7,V(r,4,s,7))),a=e.fbmF(t.x*3,t.y*3,t.z*3,Math.min(6,V(r,3,s,6)))*250+Math.pow(c,8)*220;a+=lt(t,r,s,5e3,Ft),a+=$(e,t,r,s,6,2500),o.h=a;let i=Math.pow(c,5),M=e.n3(t.x*800,t.y*800,t.z*800)*.04;return L(o,P(x(.86,.6,i)+M,0,1),P(x(.84,.42,i)+M,0,1),P(x(.8,.3,i)+M,0,1)),o}function jt(n,t,s,o){let e=Q.titan,r=n.R,c=e.fbmF(t.x*1.7,t.y*1.7,t.z*1.7,Math.min(8,V(r,1.7,s,8)))*1600+150,a=E(.35,.1,Math.abs(t.y)),i=e.n3(t.x*30,t.y*30,t.z*30)*.5;if(c+=a*(Math.sin((t.x*.8+t.z*.6)*r/900+i*6)*.5+.5)*70,c+=$(e,t,r,s,12,1500),o.h=c,c<0)return o.water=1,L(o,.08,.06,.05),o;let M=e.n3(t.x*500,t.y*500,t.z*500)*.04,h=a;return L(o,P(x(.42,.36,h)+M,0,1),P(x(.3,.24,h)+M,0,1),P(x(.18,.14,h)+M,0,1)),o}var B=32,Ht=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];function St(n,t,s,o){let e=Ht[n],r=e[0][0]+e[1][0]*t+e[2][0]*s,c=e[0][1]+e[1][1]*t+e[2][1]*s,a=e[0][2]+e[1][2]*t+e[2][2]*s,i=r*r,M=c*c,h=a*a;return o.x=r*Math.sqrt(1-M/2-h/2+M*h/3),o.y=c*Math.sqrt(1-h/2-i/2+h*i/3),o.z=a*Math.sqrt(1-i/2-M/2+i*M/3),o}function wt(n,t,s,o,e){let r=rt[n],c=r.R,a=B+1,i=B+3,M=c*Math.PI/2*(e/2),h=new Float64Array(i*i*3),f=new Float32Array(a*a*3),d=new Float32Array(a*a*2),u={h:0,r:0,g:0,b:0,water:0},z={x:0,y:0,z:0},q=M/B*1.2,R=n==="earth";for(let p=-1;p<=B+1;p++)for(let y=-1;y<=B+1;y++){let l=s+e*y/B,w=o+e*p/B;St(t,l,w,z);let G=y<0||p<0||y>B||p>B;qt(r,z,q,u);let O=u.water?Math.max(u.h,0):u.h,T=((p+1)*i+(y+1))*3;if(h[T]=z.x*(c+O),h[T+1]=z.y*(c+O),h[T+2]=z.z*(c+O),!G){let U=p*a+y;if(f[U*3]=u.r,f[U*3+1]=u.g,f[U*3+2]=u.b,d[U*2]=u.water,R&&!u.water){let Y=Math.sin(z.x*410)*Math.sin(z.y*380+1.3)*Math.sin(z.z*450+2.1),st=u.g>.05&&u.g<.32&&u.h<1500?Math.max(0,Y-.55)*4:0;d[U*2+1]=Math.min(1,st)}}}let g=((B/2+1)*i+(B/2+1))*3,v=h[g],b=h[g+1],F=h[g+2],m=a*a+4*a,A=new Float32Array(m*3),I=new Float32Array(m*3),j=new Float32Array(m*3),H=new Float32Array(m*2),S=new Float32Array(m*2),C=c*Math.PI/2,N=512,tt=Math.floor((s+1)/2*C/N)*N,nt=Math.floor((o+1)/2*C/N)*N,Z=0;for(let p=0;p<=B;p++)for(let y=0;y<=B;y++){let l=p*a+y,w=((p+1)*i+(y+1))*3,G=h[w]-v,O=h[w+1]-b,T=h[w+2]-F;A[l*3]=G,A[l*3+1]=O,A[l*3+2]=T,Z=Math.max(Z,G*G+O*O+T*T);let U=w-3,Y=w+3,st=w-i*3,ht=w+i*3,ft=h[Y]-h[U],yt=h[Y+1]-h[U+1],xt=h[Y+2]-h[U+2],ut=h[ht]-h[st],mt=h[ht+1]-h[st+1],zt=h[ht+2]-h[st+2],ot=yt*zt-xt*mt,et=xt*ut-ft*zt,at=ft*mt-yt*ut;ot*h[w]+et*h[w+1]+at*h[w+2]<0&&(ot=-ot,et=-et,at=-at);let it=Math.hypot(ot,et,at)||1;I[l*3]=ot/it,I[l*3+1]=et/it,I[l*3+2]=at/it,j[l*3]=f[l*3],j[l*3+1]=f[l*3+1],j[l*3+2]=f[l*3+2],H[l*2]=d[l*2],H[l*2+1]=d[l*2+1];let Rt=s+e*y/B,Pt=o+e*p/B;S[l*2]=(Rt+1)/2*C-tt,S[l*2+1]=(Pt+1)/2*C-nt}let W=Math.min(M*.012+4,1500),X=[p=>p,p=>B*a+p,p=>p*a,p=>p*a+B];for(let p=0;p<4;p++)for(let y=0;y<=B;y++){let l=X[p](y),w=a*a+p*a+y,G=A[l*3]+v,O=A[l*3+1]+b,T=A[l*3+2]+F,U=Math.hypot(G,O,T),Y=(U-W)/U;A[w*3]=G*Y-v,A[w*3+1]=O*Y-b,A[w*3+2]=T*Y-F,I[w*3]=I[l*3],I[w*3+1]=I[l*3+1],I[w*3+2]=I[l*3+2],j[w*3]=j[l*3],j[w*3+1]=j[l*3+1],j[w*3+2]=j[l*3+2],H[w*2]=H[l*2],H[w*2+1]=H[l*2+1],S[w*2]=S[l*2],S[w*2+1]=S[l*2+1]}return{pos:A,nor:I,col:j,ext:H,duv:S,center:[v,b,F],radius:Math.sqrt(Z)}}self.onmessage=n=>{let t=n.data,s=wt(t.body,t.face,t.x0,t.y0,t.size);self.postMessage({id:t.id,...s},[s.pos.buffer,s.nor.buffer,s.col.buffer,s.ext.buffer,s.duv.buffer])};})();
`],{type:"text/javascript"})),e=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1));for(let n=0;n<e;n++){let s=new Worker(t);s.onmessage=r=>{Xe.busy--;let a=Xe.cb.get(r.data.id);Xe.cb.delete(r.data.id),a&&a(r.data)},s.onerror=()=>{Xe.ok=!1},Xe.workers.push(s)}Xe.ok=!0}catch{Xe.ok=!1}})();var M_=0,xa=new Map;function b_(i,t,e){let n=Xe.nextId++;Xe.cb.set(n,s=>{xa.delete(n),t(s)}),xa.set(n,{t:performance.now(),node:e}),Xe.busy++,Xe.workers[M_++%Xe.workers.length].postMessage({...i,id:n})}function E_(){if(!Xe.ok)return;let i=performance.now();for(let[,t]of xa)if(i-t.t>6e3){Xe.ok=!1;for(let[,e]of xa)e.node.queued=!1;xa.clear(),Xe.cb.clear(),Xe.busy=0;for(let e of Xe.workers)e.terminate();return}}function tl(){return E_(),Xe.ok?Xe.workers.length:0}var Ps=class{constructor(t,e,n,s,r,a,o){this.qt=t,this.face=e,this.level=n,this.x0=s,this.y0=r,this.size=a,this.parent=o,this.children=null,this.mesh=null,this.ready=!1,this.queued=!1,this.lastUsed=0,this.alive=!0;let l=pu(e,s+a/2,r+a/2,{x:0,y:0,z:0});this.dir=l,this.worldSize=t.body.R*Math.PI/2*(a/2),this.center={x:l.x*t.body.R,y:l.y*t.body.R,z:l.z*t.body.R},this.angRad=a/2*Math.PI/4*1.5}},gu=class{constructor(t,e){this.body=t,this.pv=e,this.group=new Ct,this.material=__(e),this.roots=[];for(let s=0;s<6;s++)this.roots.push(new Ps(this,s,0,-1,-1,2,null));this.queue=[];let n=t.R*Math.PI/2;this.maxLevelBase=Math.max(4,Math.min(15,Math.round(Math.log2(n/Le/2)))),this.maxLevel=this.maxLevelBase,this.frame=0,this.nodeCount=0,this.quality=1,this.maxH=t.id==="mars"?12e3:t.id==="earth"?7e3:6e3}build(t){this.makeMesh(t,Kf(this.body.id,t.face,t.x0,t.y0,t.size))}request(t){t.queued=!0,b_({body:this.body.id,face:t.face,x0:t.x0,y0:t.y0,size:t.size},e=>{t.queued=!1,t.alive&&this.makeMesh(t,e),this.pump()},t)}setUltra(t){this.maxLevel=this.maxLevelBase+(t?1:0)}pump(){let t=tl()*2,e=this.wantList||[];for(let n of e){if(Xe.busy>=t)break;n.n.ready||n.n.queued||!n.n.alive||this.request(n.n)}}makeMesh(t,e){let n=new le;n.setAttribute("position",new ne(e.pos,3)),n.setAttribute("normal",new ne(e.nor,3)),n.setAttribute("color",new ne(e.col,3)),n.setAttribute("extra",new ne(e.ext,2)),n.setAttribute("uv",new ne(e.duv,2)),n.setIndex(x_()),n.boundingSphere=new Jn(new T,e.radius*1.05+10);let s=new Et(n,this.material);s.receiveShadow=!0,s.visible=!1,this.group.add(s),t.center={x:e.center[0],y:e.center[1],z:e.center[2]},t.mesh=s,t.ready=!0,t.queued=!1,t.radius=e.radius,this.nodeCount++}disposeNode(t){if(t.children){for(let e of t.children)this.disposeNode(e);t.children=null}t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.nodeCount--),t.ready=!1,t.alive=!1}update(t,e,n){this.frame++;let s=this.body.R,r=Math.hypot(t.x,t.y,t.z),a={x:t.x/r,y:t.y/r,z:t.z/r},o=r>s?Math.acos(Math.min(1,s/r)):.4,l=Math.acos(Math.min(1,s/(s+this.maxH))),c=[],h=[],u=1*this.quality,p=d=>{d.lastUsed=this.frame;let g=d.dir.x*a.x+d.dir.y*a.y+d.dir.z*a.z,v=Math.acos(Math.max(-1,Math.min(1,g)));if(r>s*1.0005&&v-d.angRad>o+l+.02)return;let m=d.center.x-t.x,f=d.center.y-t.y,y=d.center.z-t.z,M=Math.max(1,Math.hypot(m,f,y)-(d.radius||d.worldSize*.75)),_=d.level<this.maxLevel&&M<d.worldSize*u;if(_){if(!d.children){let S=d.size/2;d.children=[new Ps(this,d.face,d.level+1,d.x0,d.y0,S,d),new Ps(this,d.face,d.level+1,d.x0+S,d.y0,S,d),new Ps(this,d.face,d.level+1,d.x0,d.y0+S,S,d),new Ps(this,d.face,d.level+1,d.x0+S,d.y0+S,S,d)]}if(d.children.every(S=>S.ready)){for(let S of d.children)p(S);return}for(let S of d.children)S.ready||h.push({n:S,d:M})}else if(d.children&&(d.mergeAt=d.mergeAt||this.frame,this.frame-d.mergeAt>90)){for(let C of d.children)this.disposeNode(C);d.children=null,d.mergeAt=0}_?d.mergeAt=0:d.mergeAt=d.mergeAt||this.frame,d.ready?c.push(d):h.push({n:d,d:M})};for(let d of this.roots)d.ready||this.build(d),p(d);if(h.sort((d,g)=>d.d-g.d),tl()>0)this.wantList=h,this.pump();else{let d=performance.now();for(let g of h)if(!g.n.ready&&(this.build(g.n),performance.now()-d>n))break}for(let d of this.group.children)d.visible=!1;for(let d of c){let g=d.mesh;g.visible=!0,g.position.set(d.center.x+e.x,d.center.y+e.y,d.center.z+e.z)}return this.pending=h.length,c.length}busy(){return this.pending>0}},S_={jupiter:{c:[[.83,.72,.58],[.62,.45,.32],[.93,.88,.8],[.7,.55,.42]],bands:18,turb:.9,spot:[.9,.42,.28]},saturn:{c:[[.86,.78,.6],[.75,.65,.46],[.92,.86,.7],[.8,.7,.52]],bands:22,turb:.4,spot:null},uranus:{c:[[.62,.85,.88],[.58,.82,.86],[.68,.88,.9],[.6,.83,.87]],bands:8,turb:.15,spot:null},neptune:{c:[[.28,.45,.85],[.22,.36,.75],[.4,.58,.92],[.25,.4,.8]],bands:10,turb:.5,spot:[.1,.16,.4]}};function w_(i,t){let e=S_[i];return new re({uniforms:{uC0:{value:new T(...e.c[0])},uC1:{value:new T(...e.c[1])},uC2:{value:new T(...e.c[2])},uC3:{value:new T(...e.c[3])},uBands:{value:e.bands},uTurb:{value:e.turb},uSpot:{value:new T(...e.spot||[0,0,0])},uHasSpot:{value:e.spot?1:0},uSun:t.sunDirU,uSunI:t.sunIU,uTime:t.timeU,uRing:{value:i==="saturn"?1:0}},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${zi}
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
      }`})}function T_(i,t,e){return new re({uniforms:{uSun:t.sunDirU,uSunI:t.sunIU,uPlanetPos:t.planetPosU,uR:{value:e},uIn:{value:i==="saturn"?1.25:1.6},uOut:{value:i==="saturn"?2.35:2},uFaint:{value:i==="saturn"?1:.25}},transparent:!0,side:pe,depthWrite:!1,vertexShader:`#include <common>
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
      }`})}function A_(i,t,e){return new re({uniforms:{uSun:t.sunDirU,uSunI:t.sunIU,uTime:t.timeU,uOpaque:{value:e?1:0},uTint:{value:new T(...i==="venus"?[.95,.85,.6]:i==="titan"?[.85,.55,.22]:[1,1,1])},uInside:{value:0}},transparent:!0,depthWrite:!1,side:pe,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vW;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${zi}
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
          float cover = 0.27 + 0.12 * sin(lat * 9.0);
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
      }`})}function R_(i){return new re({uniforms:{...i.atmoU,uSamples:{value:10}},transparent:!0,depthWrite:!1,side:ke,blending:zh,blendSrc:kh,blendDst:aa,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vW;
void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${mu}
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
      }`})}function C_(i){return new re({uniforms:{uTime:i.timeU},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){ vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = -wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${zi}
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
      }`})}function P_(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,250,235,1)"),e.addColorStop(.08,"rgba(255,240,210,0.85)"),e.addColorStop(.25,"rgba(255,200,140,0.25)"),e.addColorStop(.6,"rgba(255,170,110,0.05)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);let n=new Oe(i);return n.colorSpace=ie,n}var el=class{constructor(t,e){this.body=t,this.group=new Ct,e.add(this.group),this.sunDirU={value:new T(1,0,0)},this.sunIU={value:3},this.timeU={value:0},this.planetPosU={value:new T},this.sunTCamU={value:new T(1,1,1)},this.atmoU=Qf(),this.atmoU.uAPlanet.value=this.planetPosU.value,this.atmoU.uASun.value=this.sunDirU.value,this.atmoU.uABetaR.value=new T,this.atmoU.uABetaM.value=new T;let n=t.atmo,s=v_[t.id];if(n&&s){let r=n.H,a=n.H*s.hm;this.atmoU.uAR.value=t.R,this.atmoU.uARA.value=t.R+n.h,this.atmoU.uAHR.value=r,this.atmoU.uAHM.value=a,this.atmoU.uABetaR.value.set(s.tauR[0]/r,s.tauR[1]/r,s.tauR[2]/r),this.atmoU.uABetaM.value.set(s.tauM[0]/a,s.tauM[1]/a,s.tauM[2]/a),this.atmoU.uAMieG.value=s.g,this.atmoU.uAOn.value=1}else this.atmoU.uAR.value=t.R,this.atmoU.uARA.value=t.R*1.01,this.atmoU.uAHR.value=1e3,this.atmoU.uAHM.value=1e3;if(t.type==="rocky")this.terrain=new gu(t,this),this.group.add(this.terrain.group);else if(t.type==="gas"){if(this.sphere=new Et(new ce(t.R,128,64),w_(t.id,this)),this.group.add(this.sphere),t.rings||t.id==="uranus"){let r=new br(t.R*1.2,t.R*2.4,256,1);this.ring=new Et(r,T_(t.id,this,t.R)),this.ring.rotation.x=-Math.PI/2+(t.id==="saturn"?.45:1.45),this.group.add(this.ring)}}else t.type==="star"&&(this.sphere=new Et(new ce(t.R,96,48),C_(this)),this.group.add(this.sphere),this.glow=new fi(new Kn({map:P_(),blending:sn,depthWrite:!1,depthTest:!0,transparent:!0})),this.group.add(this.glow));if(n&&s&&(this.sky=new Et(new ce(t.R+n.h,96,48),R_(this)),this.sky.renderOrder=5,this.group.add(this.sky)),t.id==="earth"||t.id==="venus"||t.id==="titan"){let r=t.id!=="earth",a=t.id==="earth"?7500:t.atmo.h*.55;this.clouds=new Et(new ce(t.R+a,160,80),A_(t.id,this,r)),this.clouds.renderOrder=4,this.cloudH=a,this.group.add(this.clouds)}}update(t,e,n,s,r,a,o){this.planetPosU.value.set(t.x,t.y,t.z),this.sunDirU.value.set(e.x,e.y,e.z),this.sunIU.value=n,this.atmoU.uASunI.value=n*7.5,this.timeU.value=s;let l=Math.hypot(t.x,t.y,t.z),c=this.body.R/Math.max(l,1);if(this.group.visible=c>2e-5||this.body.type==="star",!!this.group.visible){if(this.terrain&&(this.terrain.quality=o,this.terrain.group.position.set(0,0,0),this.terrain.update(a,t,c>.002?r:r*.2)),this.sphere&&this.sphere.position.set(t.x,t.y,t.z),this.ring&&this.ring.position.set(t.x,t.y,t.z),this.sky&&this.sky.position.set(t.x,t.y,t.z),this.clouds){this.clouds.position.set(t.x,t.y,t.z),this.clouds.rotation.y=s*2e-6;let h=Math.hypot(a.x,a.y,a.z)-this.body.R;this.clouds.material.uniforms.uInside.value=h<this.cloudH?1:0,this.body.id!=="earth"&&(this.clouds.visible=h>this.cloudH)}if(this.glow){this.glow.position.set(t.x,t.y,t.z);let h=Math.max(this.body.R*9,l*.06);this.glow.scale.set(h,h,1)}}}};function hs(i,t){let e=i.index?i.toNonIndexed():i,n=e.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++){let a=.85+.3*(r*7919%13)/13;s[r*3]=t[0]*a,s[r*3+1]=t[1]*a,s[r*3+2]=t[2]*a}return e.setAttribute("color",new ne(s,3)),e}function xu(i){let t=0;for(let o of i)t+=o.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=0;for(let o of i)e.set(o.attributes.position.array,r*3),n.set(o.attributes.normal.array,r*3),s.set(o.attributes.color.array,r*3),r+=o.attributes.position.count;let a=new le;return a.setAttribute("position",new ne(e,3)),a.setAttribute("normal",new ne(n,3)),a.setAttribute("color",new ne(s,3)),a}var il=class{constructor(){this.group=new Ct;let t=[.32,.22,.14],e=[];e.push(hs(new Mt(.12,.18,2.4,6).translate(0,1.2,0),t));for(let c=0;c<4;c++)e.push(hs(new ti(1.6-c*.32,2.6,8).translate(0,2.6+c*1.5,0),[.05,.14,.07]));let n=xu(e);n.computeVertexNormals();let s=[];s.push(hs(new Mt(.15,.25,3.2,6).translate(0,1.6,0),t)),s.push(hs(new ss(2.1,1).translate(0,4.4,0),[.1,.21,.06])),s.push(hs(new ss(1.5,1).translate(1.1,3.8,.4),[.13,.24,.07])),s.push(hs(new ss(1.4,1).translate(-1,3.9,-.5),[.09,.19,.05]));let r=xu(s);r.computeVertexNormals();let a=[];a.push(hs(new Mt(.12,.2,6,6).translate(0,3,0),[.45,.36,.24]));for(let c=0;c<7;c++){let h=c/7*Math.PI*2;a.push(hs(new ti(.35,3.2,4).rotateZ(Math.PI/2+.5).translate(1.5,5.6,0).rotateY(h),[.2,.42,.14]))}let o=xu(a);o.computeVertexNormals();let l=new dt({vertexColors:!0,roughness:.9,flatShading:!0});this.kinds=[n,r,o].map(c=>{let h=new pi(c,l,1600);return h.count=0,h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,this.group.add(h),h}),this.items=[[],[],[]],this.center=null}rebuild(t,e,n){let s=t.R,r=[[],[],[]],a=22,o=new T(e.x,e.y,e.z),l=new T(0,1,0).cross(o);l.lengthSq()<1e-8&&l.set(1,0,0),l.normalize();let c=o.clone().cross(l),h={h:0,r:0,g:0,b:0,water:0},u=46,p=new T(Ke.x,Ke.y,Ke.z);for(let d=-u;d<=u;d++)for(let g=-u;g<=u;g++){if(d*d+g*g>u*u)continue;let v=o.clone().multiplyScalar(s).addScaledVector(l,d*a).addScaledVector(c,g*a),m=Math.round(v.x/a),f=Math.round(v.y/a),y=Math.round(v.z/a),M=ln(m,f,y,77);if(M>.55)continue;let _=(ln(m,f,y,5)-.5)*a,C=(ln(m,f,y,9)-.5)*a;v.addScaledVector(l,_).addScaledVector(c,C);let S=v.clone().normalize();if(S.angleTo(p)*s<420||(ii(t,S,2,h),h.water||h.h<6||h.h>2600))continue;let R=Math.pow(h.g,.4545)-Math.pow(h.r,.4545)*.75,w=Math.max(0,Math.min(1,R*6+.1));if(M>w*.55)continue;let b=h.h<40&&ln(m,y,f,3)<.6?2:h.h>900||ln(m,f,y,11)<.35?0:1;if(r[b].length>=1600)continue;let E=.8+ln(y,m,f,13)*1.1;r[b].push({d:S,r:s+n(S)-.3,sc:E,rot:M*50})}this.items=r,this.center=o.clone()}place(t){let e=new Xt,n=new _e,s=new T,r=new T,a=new T(0,1,0),o=new T;this.kinds.forEach((l,c)=>{let h=this.items[c];h.forEach((u,p)=>{r.set(u.d.x*u.r-t.x,u.d.y*u.r-t.y,u.d.z*u.r-t.z),o.set(u.d.x,u.d.y,u.d.z),n.setFromUnitVectors(a,o).multiply(new _e().setFromAxisAngle(a,u.rot)),s.set(u.sc,u.sc,u.sc),e.compose(r,n,s),l.setMatrixAt(p,e)}),l.count=h.length,l.instanceMatrix.needsUpdate=!0})}};var yu=new T(.35,.82,-.45).normalize(),I_=new T(.88,-.1,.46).normalize(),sl=class{constructor(t){this.group=new Ct,this.group.renderOrder=-10,t.add(this.group),this.fade={value:1};let e=9e3,n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e),a=12345,o=()=>(a=a*16807%2147483647,a/2147483647),l=new T;for(let p=0;p<e;p++){do l.set(o()*2-1,o()*2-1,o()*2-1);while(l.lengthSq()>1||l.lengthSq()<.01);if(l.normalize(),o()<.45){let y=l.dot(yu);l.addScaledVector(yu,-y*.85).normalize()}let d=1e12;n[p*3]=l.x*d,n[p*3+1]=l.y*d,n[p*3+2]=l.z*d;let g=Math.pow(o(),3.2);r[p]=1+g*4.5;let v=o(),m;v<.12?m=[.62,.72,1]:v<.35?m=[.85,.9,1]:v<.7?m=[1,.98,.92]:v<.9?m=[1,.85,.65]:m=[1,.68,.48];let f=.35+g*2.2;s[p*3]=m[0]*f,s[p*3+1]=m[1]*f,s[p*3+2]=m[2]*f}let c=new le;c.setAttribute("position",new ne(n,3)),c.setAttribute("color",new ne(s,3)),c.setAttribute("size",new ne(r,1)),this.starMat=new re({uniforms:{uFade:this.fade,uPR:{value:1}},transparent:!0,depthWrite:!1,blending:sn,vertexShader:`#include <common>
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
}`}),this.stars=new Mr(c,this.starMat),this.stars.frustumCulled=!1,this.group.add(this.stars),this.mwMat=new re({uniforms:{uFade:this.fade,uPole:{value:yu},uCenter:{value:I_}},side:ke,depthWrite:!1,transparent:!0,blending:sn,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vD;
void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${zi}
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
        }`}),this.mw=new Et(new ce(12e11,64,32),this.mwMat),this.mw.frustumCulled=!1,this.group.add(this.mw),this.stars.renderOrder=-9,this.mw.renderOrder=-10;let h=(p,d)=>{let g=document.createElement("canvas");g.width=g.height=256;let v=g.getContext("2d");v.translate(128,128),v.scale(1,d);let m=v.createRadialGradient(0,0,0,0,0,40);m.addColorStop(0,"rgba(255,240,215,1)"),m.addColorStop(1,"rgba(255,220,180,0)"),v.fillStyle=m,v.beginPath(),v.arc(0,0,40,0,7),v.fill();let f=p,y=()=>(f=f*16807%2147483647,f/2147483647);for(let _=0;_<2;_++)for(let C=0;C<700;C++){let S=y(),R=_*Math.PI+S*4.2,w=10+S*105,b=Math.cos(R)*w+(y()-.5)*16*(1-S*.5),E=Math.sin(R)*w+(y()-.5)*16;v.fillStyle=y()<.25?`rgba(160,190,255,${.5*(1-S)})`:`rgba(255,230,200,${.35*(1-S)})`,v.fillRect(b,E,2,2)}let M=new Oe(g);return M.colorSpace=ie,M},u=[[new T(-.5,.42,-.75),.035,.38,3],[new T(.6,-.55,.58),.02,.8,11],[new T(-.2,-.8,.55),.014,.5,23],[new T(.75,.6,-.2),.012,.9,37]];this.galMats=[];for(let[p,d,g,v]of u){let m=new Kn({map:h(v,g),blending:sn,transparent:!0,depthWrite:!1,opacity:.85,rotation:v}),f=new fi(m),y=1e12;p.normalize(),f.position.copy(p.multiplyScalar(y)),f.scale.set(y*d,y*d,1),f.renderOrder=-9,this.group.add(f),this.galMats.push(m)}}setPixelRatio(t){this.starMat.uniforms.uPR.value=t}update(){for(let t of this.galMats||[])t.opacity=.85*this.fade.value}};var Cr={core:0,upper:39.5,lander:56,capsule:61.6};function Pr(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Oe(s);return n&&(r.colorSpace=ie),r.anisotropy=4,r}function _u({text:i="",soot:t=0,band:e=null,rollMarks:n=!1,flagSide:s=!1}){return Pr(1024,2048,(r,a,o)=>{r.fillStyle="#f4f4f1",r.fillRect(0,0,a,o);for(let l=0;l<16;l++)r.fillStyle=`rgba(0,0,0,${.012+l%3*.006})`,r.fillRect(l*a/16,0,a/16,o);r.strokeStyle="rgba(80,80,80,0.28)",r.lineWidth=3;for(let l=1;l<10;l++)r.beginPath(),r.moveTo(0,l*o/10),r.lineTo(a,l*o/10),r.stroke();r.strokeStyle="rgba(80,80,80,0.12)",r.lineWidth=2;for(let l=0;l<8;l++)r.beginPath(),r.moveTo(l*a/8,0),r.lineTo(l*a/8,o),r.stroke();r.fillStyle="rgba(90,90,90,0.25)";for(let l=1;l<10;l++)for(let c=0;c<64;c++)r.fillRect(c*a/64,l*o/10-8,3,3);if(e&&(r.fillStyle=e.color,r.fillRect(0,e.y0*o,a,(e.y1-e.y0)*o)),n){r.fillStyle="#151515";for(let l=0;l<4;l++)r.fillRect(l*a/4,.06*o,a/8,.05*o)}if(i&&(r.save(),r.translate(a*.25,o*.55),r.rotate(-Math.PI/2),r.fillStyle="#16243f",r.font=`900 ${Math.round(a*.085)}px Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(i,0,0),r.restore(),r.save(),r.translate(a*.75,o*.3),r.fillStyle="#16243f",r.beginPath(),r.arc(0,0,a*.06,0,Math.PI*2),r.fill(),r.strokeStyle="#f0b429",r.lineWidth=8,r.beginPath(),r.ellipse(0,0,a*.075,a*.03,-.5,0,Math.PI*2),r.stroke(),r.fillStyle="#ffffff",r.beginPath(),r.arc(a*.02,-a*.015,a*.012,0,Math.PI*2),r.fill(),r.restore()),s){let l=a*.7,c=o*.5,h=a*.12,u=h*.6;r.fillStyle="#006a4e",r.fillRect(l,c,h,u),r.fillStyle="#f42a41",r.beginPath(),r.arc(l+h*.45,c+u/2,u*.33,0,Math.PI*2),r.fill()}if(t>0){let l=r.createLinearGradient(0,o,0,o*(1-.35*t));l.addColorStop(0,`rgba(40,30,20,${.6*t})`),l.addColorStop(1,"rgba(40,30,20,0)"),r.fillStyle=l,r.fillRect(0,o*(1-.35*t),a,o*.35*t)}})}function L_(){let t=Pr(512,512,n=>{let s=n.createImageData(512,512);for(let r=0;r<262144;r++){let a=.75+.25*Math.random();s.data[r*4]=230*a,s.data[r*4+1]=175*a,s.data[r*4+2]=70*a,s.data[r*4+3]=255}n.putImageData(s,0,0);for(let r=0;r<400;r++){n.strokeStyle=`rgba(${Math.random()<.5?"255,230,160":"120,80,20"},0.25)`,n.lineWidth=1+Math.random()*3,n.beginPath();let a=Math.random()*512,o=Math.random()*512;n.moveTo(a,o),n.lineTo(a+(Math.random()-.5)*80,o+(Math.random()-.5)*80),n.stroke()}}),e=Pr(512,512,n=>{let s=n.createImageData(512,512);for(let r=0;r<512*512;r++)s.data[r*4]=128+(Math.random()-.5)*90,s.data[r*4+1]=128+(Math.random()-.5)*90,s.data[r*4+2]=255,s.data[r*4+3]=255;n.putImageData(s,0,0)},!1);return t.wrapS=t.wrapT=e.wrapS=e.wrapT=rn,t.repeat.set(3,2),e.repeat.set(3,2),{col:t,nrm:e}}function D_(){return Pr(1024,512,(i,t,e)=>{i.fillStyle="#c9ccd0",i.fillRect(0,0,t,e),i.strokeStyle="rgba(40,40,45,0.35)",i.lineWidth=2;for(let n=0;n<24;n++)i.beginPath(),i.moveTo(n*t/24,0),i.lineTo(n*t/24,e),i.stroke();for(let n=1;n<6;n++)i.beginPath(),i.moveTo(0,n*e/6),i.lineTo(t,n*e/6),i.stroke();i.fillStyle="#0d1420";for(let n of[.1,.35,.6,.85])i.beginPath(),i.roundRect(n*t-30,e*.32,60,70,12),i.fill(),i.strokeStyle="#5a5f66",i.lineWidth=6,i.stroke();i.strokeStyle="#3d4248",i.lineWidth=5,i.strokeRect(t*.45,e*.55,t*.1,e*.3),i.fillStyle="#16243f",i.font="700 40px Arial",i.fillText("OV-1",t*.2,e*.85)})}function U_(){return Pr(512,256,(i,t,e)=>{for(let n=0;n<16;n++)i.fillStyle=n%2?"#f5f5f0":"#ff6a13",i.fillRect(n*t/16,0,t/16,e);i.fillStyle="rgba(0,0,0,0.15)",i.fillRect(0,e*.9,t,e*.1)})}function ep(i,t,e,n=32){let s=[];for(let a=0;a<=16;a++){let o=a/16,l=i+(t-i)*Math.pow(o,.62);s.push(new ot(l,-o*e))}return new ws(s,n)}function np(i,t=48){return new ws(i.map(([e,n])=>new ot(e,n)),t)}var ya=class{constructor(){this.root=new Ct,this.stack=new Ct,this.root.add(this.stack),this.parts={},this.plumes=[],this.time=0,this.buildMaterials(),this.build()}buildMaterials(){let t=L_();this.M={coreWhite:new dt({map:_u({text:"ORBIT VOYAGER",soot:.8,rollMarks:!0,flagSide:!0}),roughness:.42,metalness:.05}),upperWhite:new dt({map:_u({text:"OV",band:{color:"#16243f",y0:0,y1:.07}}),roughness:.42,metalness:.05}),boosterWhite:new dt({map:_u({soot:.9,band:{color:"#1a1a1a",y0:0,y1:.05},rollMarks:!0}),roughness:.45,metalness:.05}),white:new dt({color:15921902,roughness:.45,metalness:.05}),black:new dt({color:1776670,roughness:.55,metalness:.2}),carbon:new dt({color:2763824,roughness:.35,metalness:.4}),nozzle:new dt({color:7169372,roughness:.32,metalness:.92,side:pe}),nozzleVac:new dt({color:3814962,roughness:.3,metalness:.9,side:pe}),steel:new dt({color:12106944,roughness:.3,metalness:.9}),silver:new dt({color:14080476,roughness:.22,metalness:.95}),foil:new dt({map:t.col,normalMap:t.nrm,normalScale:new ot(.6,.6),roughness:.32,metalness:.85}),capsule:new dt({map:D_(),roughness:.3,metalness:.75}),shield:new dt({color:5915440,roughness:.92,metalness:0}),chute:new dt({map:U_(),roughness:.85,side:pe}),grid:new dt({color:10132120,roughness:.4,metalness:.8})}}add(t,e,n,s=0,r=0,a=0){let o=new Et(e,n);return o.position.set(r,s,a),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}build(){let t=this.M,e=new Ct;e.name="core";let n=2.3;this.add(e,new Mt(n,n,35.8,64,1,!1),t.coreWhite,3.2+35.8/2),this.add(e,new Mt(n*1.005,n*1.005,5.5,64,1,!0),t.black,39+2.75),this.add(e,new Mt(n*1.01,n*1.03,1.8,64),t.black,1.6+.9),this.add(e,new Mt(n*.98,n*.98,.15,48),t.steel,1.62),this.add(e,new Mt(.18,.18,34,12),t.white,3.3+17,n+.05,0);let s=[],r=(w,b,E,P,U,N,V,J,X=t.nozzle)=>{let rt=this.add(w,ep(U,N,V),X,P,b,E);return this.add(w,new Mt(U*1.25,U*1.4,.5,16),t.steel,P+.25,b,E),J.push({x:b,z:E,y:P-V,r:N}),rt};r(e,0,0,1.75,.22,.5,1.7,s);for(let w=0;w<8;w++){let b=w/8*Math.PI*2;r(e,Math.cos(b)*1.5,Math.sin(b)*1.5,1.75,.22,.5,1.7,s)}for(let w=0;w<4;w++){let b=w/4*Math.PI*2+Math.PI/4,E=this.add(e,new Ft(.7,9.5,.28),t.carbon,2.5+4.75,Math.cos(b)*(n+.15),Math.sin(b)*(n+.15));E.rotation.y=-b+Math.PI/2}for(let w=0;w<4;w++){let b=w/4*Math.PI*2,E=new Ct,P=this.add(E,new Ft(1.4,1.6,.12),t.grid,0);for(let U=-2;U<=2;U++)this.add(E,new Ft(1.35,.04,.16),t.black,U*.3),this.add(E,new Ft(.04,1.55,.16),t.black,0,U*.27);P.visible=!0,E.position.set(Math.cos(b)*(n+.12),42.6,Math.sin(b)*(n+.12)),E.rotation.y=-b+Math.PI/2,e.add(E)}let a=Pr(256,512,(w,b,E)=>{w.clearRect(0,0,b,E);for(let U=0;U<900;U++){let N=Math.random()*.5;w.fillStyle=`rgba(255,255,255,${N})`;let V=Math.random()*b,J=Math.random()*E;w.fillRect(V,J,2+Math.random()*3,6+Math.random()*40)}let P=w.createLinearGradient(0,0,0,E);P.addColorStop(0,"rgba(255,255,255,.55)"),P.addColorStop(.5,"rgba(240,248,255,.35)"),P.addColorStop(1,"rgba(255,255,255,.15)"),w.fillStyle=P,w.fillRect(0,0,b,E)});a.wrapS=rn,a.repeat.set(4,1),this.frostMat=new dt({map:a,transparent:!0,opacity:.9,roughness:.9,depthWrite:!1}),this.add(e,new Mt(n*1.006,n*1.006,15,64,1,!0),this.frostMat,23.5+7.5),this.add(e,new Mt(n*1.006,n*1.006,9,64,1,!0),this.frostMat,6+4.5),this.frost=1,this.stack.add(e),this.parts.core=e;let o=new Ct;o.name="boosters";let l=[];this.boosterGroups=[];for(let w of[-1,1]){let b=new Ct,E=1.5,P=w*(n+E+.25);this.add(b,new Mt(E,E,29.5,48),t.boosterWhite,2.5+14.75,P),this.add(b,np([[.001,4.5],[.35,4.3],[.8,3.6],[1.2,2.4],[1.45,1],[E,0]]),t.white,32,P),this.add(b,new Mt(E*1.02,E*1.05,1.2,48),t.black,1.9,P);for(let U=0;U<3;U++){let N=U/3*Math.PI*2+.5;r(b,P+Math.cos(N)*.75,Math.sin(N)*.75,1.5,.18,.42,1.4,l)}for(let U of[6,30]){let N=this.add(b,new Mt(.12,.12,.6,8),t.steel,U,w*(n+.15));N.rotation.z=Math.PI/2}o.add(b),this.boosterGroups.push(b)}this.stack.add(o),this.parts.boosters=o;let c=new Ct;c.name="upper";let h=[];r(c,0,0,44,.35,1.3,4.3,h,t.nozzleVac),this.add(c,new Mt(n,n,11.5,64),t.upperWhite,44.5+5.75),this.add(c,new Mt(n*.9,n,.6,64),t.black,44.4);for(let w=0;w<6;w++){let b=w/6*Math.PI*2;this.add(c,new Mt(.08,.08,1.2,8),t.steel,44,Math.cos(b)*.6,Math.sin(b)*.6)}this.stack.add(c),this.parts.upper=c;let u=new Ct;u.name="fairing",this.petals=[];for(let w=0;w<4;w++){let b=new Ct;b.position.y=56;let E=this.add(b,new Mt(2.07,2.3,5.6,24,1,!0,w*Math.PI/2+.01,Math.PI/2-.02),t.white,2.8);E.material=t.white;let P=this.add(b,new Ft(.06,5.6,.1),t.black,2.8,Math.cos(-w*Math.PI/2)*2.19,Math.sin(-w*Math.PI/2)*2.19);P.visible=!0,b.userData.angle=w*Math.PI/2+Math.PI/4,u.add(b),this.petals.push(b)}this.stack.add(u),this.parts.fairing=u,t.white.side=pe;let p=new Ct;p.name="lander";let d=[];r(p,0,0,57.3,.25,.68,1.2,d,t.nozzleVac);let g=this.add(p,new Mt(1.75,1.75,3.3,8),t.foil,57.1+1.65);g.rotation.y=Math.PI/8,this.add(p,new Mt(1.6,1.75,.3,8),t.silver,60.55),this.add(p,new Mt(1,1.1,.9,32),t.silver,61.15);for(let w=0;w<4;w++){let b=w/4*Math.PI*2+Math.PI/4;this.add(p,new ce(.55,20,14),t.silver,58.8,Math.cos(b)*1.45,Math.sin(b)*1.45)}for(let w=0;w<4;w++){let b=w/4*Math.PI*2,E=new Ct;E.position.set(Math.cos(b)*1.85,60,Math.sin(b)*1.85),this.add(E,new Ft(.3,.3,.3),t.steel,0);for(let[P,U]of[[.25,0],[-.25,0],[0,.25],[0,-.25]]){let N=this.add(E,new ti(.07,.2,8),t.black,U,P,0);N.rotation.z=P>0?-Math.PI/2:P<0?Math.PI/2:U<0?Math.PI:0}E.rotation.y=-b,p.add(E)}let v=this.add(p,new Mt(.03,.03,1,6),t.steel,61,1.2,.6),m=this.add(p,new ce(.35,16,8,0,Math.PI*2,0,.9),t.silver,61.55,1.2,.6);m.rotation.x=Math.PI*.85,this.legs=[];for(let w=0;w<4;w++){let b=w/4*Math.PI*2+Math.PI/4,E=new Ct;E.position.set(Math.cos(b)*1.7,59.6,Math.sin(b)*1.7),E.rotation.y=-b;let P=new Ct;E.add(P);let U=Math.hypot(1.6,3.6),N=this.add(P,new Mt(.09,.11,U,10),t.steel,0);N.position.set(.8,-1.8,0),N.rotation.z=Math.atan2(1.6,3.6);let V=this.add(P,new Mt(.42,.48,.14,20),t.silver,-3.55,1.6,0);V.visible=!0;let J=this.add(P,new Mt(.05,.05,2,8),t.steel,-2.2,.75,0);J.rotation.z=Math.PI/2-.35,E.userData.leg=P,p.add(E),this.legs.push(P)}this.legDeploy=0,this.setLegs(0),this.stack.add(p),this.parts.lander=p;let f=new Ct;f.name="capsule";let y=this.add(f,new ce(5,48,8,0,Math.PI*2,Math.PI-.41,.41),t.shield,66.45);y.scale.set(1,.18,1),y.position.y=61.6+5*.18*Math.cos(.41)*0+.85,this.add(f,new Mt(2,2,.25,48),t.shield,61.72),this.add(f,new Mt(.72,2,3,48),t.capsule,61.85+1.5),this.add(f,new Mt(.6,.72,.9,32),t.silver,64.85+.45),this.add(f,new ti(.22,.4,16),t.steel,65.95);for(let w=0;w<4;w++){let b=w/4*Math.PI*2+.3,E=this.add(f,new Ft(.28,.4,.15),t.black,63.9,Math.cos(b)*1.2,Math.sin(b)*1.2);E.rotation.y=-b}this.stack.add(f),this.parts.capsule=f;let M=new Ct;M.name="les",this.add(M,new Mt(.8,2.07,3.15,48,1,!0),t.white,61.85+1.575),this.add(M,new Mt(.66,.8,.95,32),t.white,65+.475);let _=t.steel,C=65.95,S=69.9;for(let w=0;w<4;w++){let b=w/4*Math.PI*2+Math.PI/4,E=Math.cos(b)*.62,P=Math.sin(b)*.62,U=Math.cos(b)*.26,N=Math.sin(b)*.26,V=Math.hypot(U-E,S-C,N-P),J=this.add(M,new Mt(.045,.045,V,6),_,(C+S)/2,(E+U)/2,(P+N)/2);J.lookAt(new T(U,S,N).add(new T(0,0,0))),J.quaternion.setFromUnitVectors(new T(0,1,0),new T(U-E,S-C,N-P).normalize())}for(let w=1;w<4;w++){let b=C+(S-C)*w/4,E=.62+(.26-.62)*w/4,P=this.add(M,new Bn(E,.03,6,4),_,b);P.rotation.x=Math.PI/2,P.rotation.z=Math.PI/4}this.add(M,new Mt(.33,.33,3.5,24),t.white,S+1.75),this.add(M,new ti(.33,1.4,24),t.black,S+3.5+.7),this.add(M,new Mt(.36,.33,.4,24),t.black,S+.2);for(let w=0;w<4;w++){let b=w/4*Math.PI*2,E=this.add(M,ep(.06,.13,.35,12),t.nozzle,S+.15,Math.cos(b)*.3,Math.sin(b)*.3);E.rotation.z=Math.cos(b)*.5,E.rotation.x=-Math.sin(b)*.5}this.stack.add(M),this.parts.les=M,this.chutes=this.buildChutes(),this.chutes.visible=!1,this.root.add(this.chutes),this.plumeGroups={core:this.makePlumes(s,"kero",1),boosters:this.makePlumes(l,"kero",.85),upper:this.makePlumes(h,"vac",1),lander:this.makePlumes(d,"vac",.6)},e.add(this.plumeGroups.core),o.add(this.plumeGroups.boosters),c.add(this.plumeGroups.upper),p.add(this.plumeGroups.lander),this.nozzles={core:s,boosters:l,upper:h,lander:d};let R=[];for(let w=0;w<=20;w++){let b=w/20;R.push(new ot(2.2+2.6*Math.pow(b,.6),-.8+b*16))}this.plasmaMat=new re({uniforms:{uI:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:sn,side:pe,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying float vY; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ vY = (position.y + 0.8) / 16.0; vP = position; vN = normalize(mat3(modelMatrix)*normal); vec4 wp = modelMatrix*vec4(position,1.0); vV = normalize(-wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
${zi}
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
        }`}),this.plasma=new Et(new ws(R,40),this.plasmaMat),this.plasma.visible=!1,this.plasma.frustumCulled=!1,this.plasma.renderOrder=21,this.root.add(this.plasma),this.plasmaGlow=new Et(new ce(2.6,24,12),new Ie({color:16756848,transparent:!0,opacity:0,blending:sn,depthWrite:!1})),this.plasmaGlow.scale.set(1,.35,1),this.plasma.add(this.plasmaGlow),this.engineLight=new mi(16754784,0,400,1.6),this.root.add(this.engineLight)}buildChutes(){let t=new Ct,e=np(Array.from({length:14},(r,a)=>{let l=a/13*Math.PI*.42;return[Math.sin(l)*9+.01,Math.cos(l)*4-4]}),32),n=[];this.canopies=[];for(let r=0;r<3;r++){let a=r/3*Math.PI*2,o=new Ct,l=Math.cos(a)*9,c=Math.sin(a)*9;o.position.set(l,38,c),o.rotation.z=-Math.cos(a)*.22,o.rotation.x=Math.sin(a)*.22;let h=new Et(e,this.M.chute);h.castShadow=!0,o.add(h),t.add(o),this.canopies.push(o);for(let u=0;u<12;u++){let p=u/12*Math.PI*2,d=new T(Math.cos(p)*8.7,-2.6,Math.sin(p)*8.7).applyEuler(o.rotation).add(o.position);n.push(0,0,0,d.x,d.y,d.z)}}let s=new le;return s.setAttribute("position",new te(n,3)),t.add(new _r(s,new Oi({color:14540253,transparent:!0,opacity:.7}))),t}makePlumes(t,e,n){let s=new Ct,r=new Mt(1,1,1,24,24,!0);r.translate(0,-.5,0);for(let a of t)for(let o of[0,1]){let l=new re({uniforms:{uThr:{value:0},uP:{value:1},uTime:{value:0},uR0:{value:a.r*(o?.55:.95)},uLen:{value:10},uKind:{value:e==="kero"?0:1},uLayer:{value:o}},transparent:!0,depthWrite:!1,blending:sn,side:pe,vertexShader:`#include <common>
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
${zi}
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
            }`}),c=new Et(r,l);c.position.set(a.x,a.y,a.z),c.frustumCulled=!1,c.renderOrder=20,s.add(c),this.plumes.push(c)}return s.visible=!1,s}setLegs(t){this.legDeploy=t;for(let e of this.legs)e.rotation.z=-(1-t)*.45,e.position.y=(1-t)*.15}sync(t,e,n){this.time+=e;let s=t.parts;for(let v of["core","boosters","upper","fairing","lander","capsule","les"])this.parts[v]&&(this.parts[v].visible=!!s[v].attached&&this.parts[v].parent===this.stack);let r=Cr.capsule;s.core.attached?r=Cr.core:s.upper.attached?r=Cr.upper:s.lander.attached&&(r=Cr.lander),this.stack.position.y=-r,this.bottom=r;let a=s.lander.legs?1:0;Math.abs(this.legDeploy-a)>.001&&this.setLegs(this.legDeploy+Math.sign(a-this.legDeploy)*Math.min(Math.abs(a-this.legDeploy),e*.5));let o=t.activeStageKey(),l=t.throttle,c=v=>o===v&&s[v].lit&&l>0&&(s[v].fuel>0||t.unlimitedFuel),h=(v,m,f)=>{if(v.visible=m,!!m)for(let y of v.children){let M=y.material.uniforms;M.uThr.value=l,M.uP.value=n,M.uTime.value=this.time,M.uLen.value=f*(.5+.5*l)*(1+(1-n)*1.6)}};h(this.plumeGroups.core,c("core"),22),h(this.plumeGroups.boosters,o==="core"&&s.boosters.attached&&s.boosters.lit&&l>0&&s.boosters.fuel>0,18),h(this.plumeGroups.upper,c("upper"),26),h(this.plumeGroups.lander,c("lander"),9);let u=c("core")||c("upper")||c("lander"),p=(v,m)=>{v.emissive.setRGB(1,.36,.1),v.emissiveIntensity+=((m?.9*l:0)-v.emissiveIntensity)*Math.min(1,e*.8)};p(this.M.nozzle,c("core")),p(this.M.nozzleVac,c("upper")||c("lander")),s.core.lit&&(this.frost=Math.max(0,this.frost-e*.03)),this.frostMat.opacity=.9*this.frost,this.engineLight.intensity=u?(c("core")?9e3:1500)*l*(.85+Math.random()*.3):0,this.engineLight.position.set(0,-4,0);let d=ga.smoothstep(t.heat||0,15e5,16e6);if(this.plasma.visible=d>.01,this.plasma.visible){let v=new T(t.v.x,t.v.y,t.v.z).normalize().applyQuaternion(t.q.clone().invert());this.plasma.quaternion.setFromUnitVectors(new T(0,1,0),v.negate()),this.plasma.position.set(0,.2,0),this.plasmaMat.uniforms.uI.value=d*(.85+Math.random()*.3),this.plasmaMat.uniforms.uTime.value=this.time,this.plasmaGlow.material.opacity=d*.6}let g=t.chutesOn();if(this.chutes.visible=g,g){let v=t.chuteOpen||0,m=s.lander.attached?1.35:1,f=(s.capsule.attached?65.9:61.6)-r;this.chutes.position.set(0,f,0);let y=m*(.15+.85*v);this.chutes.scale.set(y,m*(.5+.5*v),y)}}detach(t){let e=this.parts[t];if(!e||e.parent!==this.stack)return null;let n=new Ct;return n.add(e),e.position.y=-(t==="boosters"||t==="core"?0:t==="upper"?Cr.upper:t==="lander"?Cr.lander:0),e.visible=!0,this.plumeGroups[t]&&(this.plumeGroups[t].visible=!1),n}activeNozzles(t){let e=t.activeStageKey(),n=[];if(!e)return n;let s=-this.bottom;for(let r of this.nozzles[e]||[])n.push({x:r.x,y:r.y+s,z:r.z,r:r.r});if(e==="core"&&t.parts.boosters.attached)for(let r of this.nozzles.boosters)n.push({x:r.x,y:r.y+s,z:r.z,r:r.r});return n}};function N_(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.fillStyle="#9b9a95",t.fillRect(0,0,512,512);for(let s=0;s<3e3;s++){t.fillStyle=`rgba(${Math.random()<.5?"60,60,55":"200,200,195"},${Math.random()*.12})`;let r=2+Math.random()*14;t.fillRect(Math.random()*512,Math.random()*512,r,r)}t.strokeStyle="rgba(50,50,50,0.35)",t.lineWidth=2;for(let s=0;s<=8;s++)t.beginPath(),t.moveTo(s*64,0),t.lineTo(s*64,512),t.stroke(),t.beginPath(),t.moveTo(0,s*64),t.lineTo(512,s*64),t.stroke();let e=t.createRadialGradient(256,256,10,256,256,200);e.addColorStop(0,"rgba(30,25,20,0.55)"),e.addColorStop(1,"rgba(30,25,20,0)"),t.fillStyle=e,t.fillRect(0,0,512,512);let n=new Oe(i);return n.colorSpace=ie,n.wrapS=n.wrapT=rn,n.anisotropy=8,n}var rl=class{constructor(){this.group=new Ct;let t=this.group,e={concrete:new dt({map:N_(),roughness:.95}),dark:new dt({color:2828840,roughness:.95}),steel:new dt({color:9146259,roughness:.5,metalness:.7}),red:new dt({color:11024427,roughness:.6,metalness:.3}),white:new dt({color:15329764,roughness:.6}),building:new dt({color:14211282,roughness:.8}),asphalt:new dt({color:3487290,roughness:.95}),light:new dt({color:16777215,emissive:16773840,emissiveIntensity:0})};this.M=e;let n=(P,U,N,V,J,X,rt)=>{let k=new Et(new Ft(P,U,N),V);return k.position.set(J,X,rt),k.castShadow=!0,k.receiveShadow=!0,t.add(k),k};n(150,4,150,e.concrete,0,-2,0).material.map.repeat.set(1,1),n(12,.3,70,e.dark,0,.05,-45),n(160,.2,10,e.asphalt,0,.02,95),n(10,.2,400,e.asphalt,70,.02,280);let r=9.5;n(18,1.4,5.5,e.steel,0,r-.7,5.25),n(18,1.4,5.5,e.steel,0,r-.7,-5.25),n(3.3,1.4,5,e.steel,7.35,r-.7,0),n(3.3,1.4,5,e.steel,-7.35,r-.7,0);for(let[P,U]of[[-7.5,-6.5],[7.5,-6.5],[-7.5,6.5],[7.5,6.5]])n(2.4,r-1.4,2.4,e.concrete,P,(r-1.4)/2,U);for(let P=0;P<6;P++){let U=P/6*Math.PI*2;n(.5,1.2,.5,e.dark,Math.cos(U)*2.6,r+.3,Math.sin(U)*2.6)}let a=[],o=0,l=15,c=8,h=90,u=[[-c/2,-c/2],[c/2,-c/2],[c/2,c/2],[-c/2,c/2]];for(let[P,U]of u)a.push([o+P,0,l+U,o+P,h,l+U,.5]);for(let P=0;P<=h;P+=5)for(let U=0;U<4;U++){let N=u[U],V=u[(U+1)%4];a.push([o+N[0],P,l+N[1],o+V[0],P,l+V[1],.3]),P<h&&a.push([o+N[0],P,l+N[1],o+V[0],P+5,l+V[1],.18])}let p=new pi(new Ft(1,1,1),e.red,a.length),d=new Xt,g=new _e,v=new T(0,1,0),m=new T,f=new T,y=new T;a.forEach((P,U)=>{m.set(P[3]-P[0],P[4]-P[1],P[5]-P[2]);let N=m.length();m.normalize(),g.setFromUnitVectors(v,m),y.set((P[0]+P[3])/2,(P[1]+P[4])/2,(P[2]+P[5])/2),f.set(P[6],N,P[6]),d.compose(y,g,f),p.setMatrixAt(U,d)}),p.castShadow=!0,p.receiveShadow=!0,t.add(p),n(c+2,1.5,c+2,e.steel,o,h+.75,l);for(let P of[r+20,r+46,r+62])n(c+1,.4,c+1,e.steel,o,P,l);this.crewArm=new Ct,this.crewArm.position.set(o-2,r+63.6,l-c/2);let M=new Et(new Ft(2.4,2.6,8.6),e.white);M.position.set(0,0,-4.3),M.castShadow=!0,this.crewArm.add(M);let _=new Et(new Ft(3.2,3,2.6),e.white);_.position.set(0,0,-9),this.crewArm.add(_),t.add(this.crewArm),this.umbilicals=[];for(let P of[r+30,r+47]){let U=new Ct;U.position.set(o+2,P,l-c/2);let N=new Et(new Ft(1,1,9.2),e.steel);N.position.set(0,0,-4.6),N.castShadow=!0,U.add(N),t.add(U),this.umbilicals.push(U)}let C=[];for(let[P,U]of[[-45,-45],[45,-45],[-45,45],[45,45]])n(1.2,120,1.2,e.steel,P,60,U),n(.3,8,.3,e.steel,P,124,U),C.push(P,124,U,0,0,0);C.length=0;let S=[[-45,-45],[45,-45],[45,45],[-45,45]];for(let P=0;P<4;P++){let U=S[P],N=S[(P+1)%4];for(let V=0;V<12;V++){let J=V/12,X=(V+1)/12,rt=k=>124-Math.sin(k*Math.PI)*14;C.push(U[0]+(N[0]-U[0])*J,rt(J),U[1]+(N[1]-U[1])*J,U[0]+(N[0]-U[0])*X,rt(X),U[1]+(N[1]-U[1])*X)}}let R=new le;R.setAttribute("position",new te(C,3)),t.add(new _r(R,new Oi({color:3355443})));let w=new Et(new Mt(6,6,14,32),e.white);w.position.set(75,52,-40),w.castShadow=!0,t.add(w);for(let[P,U]of[[-4,-4],[4,-4],[4,4],[-4,4]])n(.8,45,.8,e.steel,75+P,22.5,-40+U);for(let[P,U]of[[-60,30],[-60,60]]){let N=new Et(new ce(9,32,20),e.white);N.position.set(P,12,U),N.castShadow=!0,N.receiveShadow=!0,t.add(N),n(1,6,1,e.steel,P-5,3,U),n(1,6,1,e.steel,P+5,3,U),n(1,6,1,e.steel,P,3,U-5),n(1,6,1,e.steel,P,3,U+5)}let b=new Et(new Mt(.5,.5,60,12),e.steel);b.rotation.z=Math.PI/2,b.position.set(-30,1,45),t.add(b),this.lights=[];for(let[P,U]of[[-70,-70],[70,-70],[-70,70],[70,70]]){n(.8,40,.8,e.steel,P,20,U);let N=n(4,2,1,e.light,P*.95,40,U*.95);N.lookAt(0,30,0),this.lights.push(N)}let E=n(160,150,200,e.building,900,75,-700);E.castShadow=!1,n(2,130,40,e.dark,820,65,-700),n(60,25,120,e.building,990,12.5,-560),this.armRetract=0,this.umbRetract=0}update(t,e,n){let s=t!==null&&t<25||e?1:0;this.armRetract+=(s-this.armRetract)*.02,this.crewArm.rotation.y=-this.armRetract*1.4;let r=e?1:0;this.umbRetract+=(r-this.umbRetract)*.08;for(let a of this.umbilicals)a.rotation.y=this.umbRetract*1.2;for(let a of this.lights)a.material.emissiveIntensity=n?4:0}};var je=2600,al=class{constructor(t){this.n=0,this.px=new Float64Array(je),this.py=new Float64Array(je),this.pz=new Float64Array(je),this.vx=new Float32Array(je),this.vy=new Float32Array(je),this.vz=new Float32Array(je),this.age=new Float32Array(je),this.life=new Float32Array(je),this.s0=new Float32Array(je),this.s1=new Float32Array(je),this.kind=new Uint8Array(je),this.drag=new Float32Array(je),this.rise=new Float32Array(je),this.body=null;let e=new le;this.aPos=new ne(new Float32Array(je*3),3),this.aPos.setUsage(ma),this.aSize=new ne(new Float32Array(je),1),this.aSize.setUsage(ma),this.aCol=new ne(new Float32Array(je*4),4),this.aCol.setUsage(ma),this.aEm=new ne(new Float32Array(je),1),this.aEm.setUsage(ma),e.setAttribute("position",this.aPos),e.setAttribute("aSize",this.aSize),e.setAttribute("aCol",this.aCol),e.setAttribute("aEm",this.aEm),this.mat=new re({uniforms:{uScale:{value:500},uSun:{value:new T(1,1,1)},uSunDir:{value:new T(0,1,0)},uAmb:{value:new T(.3,.3,.35)}},transparent:!0,depthWrite:!1,vertexShader:`#include <common>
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
        }`}),this.points=new Mr(e,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=15,t.add(this.points)}clear(){this.n=0}emit(t,e,n,s,r,a,o,l=.6,c=0){this.body!==t&&(this.body=t,this.n=0);let h=this.n;h>=je?h=Math.floor(Math.random()*je):this.n++,this.px[h]=e.x,this.py[h]=e.y,this.pz[h]=e.z,this.vx[h]=n.x,this.vy[h]=n.y,this.vz[h]=n.z,this.age[h]=0,this.life[h]=s,this.s0[h]=r,this.s1[h]=a,this.kind[h]=o,this.drag[h]=l,this.rise[h]=c}update(t,e,n,s,r,a){let o=this.n,l=0,c=this.aPos.array,h=this.aSize.array,u=this.aCol.array,p=this.aEm.array;for(let d=0;d<o;d++){if(this.age[d]+=t,this.age[d]>=this.life[d])continue;let g=Math.exp(-this.drag[d]*t);if(this.vx[d]*=g,this.vy[d]*=g,this.vz[d]*=g,this.rise[d]){let S=Math.hypot(this.px[d],this.py[d],this.pz[d]);this.vx[d]+=this.px[d]/S*this.rise[d]*t,this.vy[d]+=this.py[d]/S*this.rise[d]*t,this.vz[d]+=this.pz[d]/S*this.rise[d]*t}this.px[d]+=this.vx[d]*t,this.py[d]+=this.vy[d]*t,this.pz[d]+=this.vz[d]*t,l!==d&&(this.px[l]=this.px[d],this.py[l]=this.py[d],this.pz[l]=this.pz[d],this.vx[l]=this.vx[d],this.vy[l]=this.vy[d],this.vz[l]=this.vz[d],this.age[l]=this.age[d],this.life[l]=this.life[d],this.s0[l]=this.s0[d],this.s1[l]=this.s1[d],this.kind[l]=this.kind[d],this.drag[l]=this.drag[d],this.rise[l]=this.rise[d]);let v=this.age[l]/this.life[l];c[l*3]=this.px[l]-e.x,c[l*3+1]=this.py[l]-e.y,c[l*3+2]=this.pz[l]-e.z,h[l]=this.s0[l]+(this.s1[l]-this.s0[l])*Math.sqrt(v);let m=this.kind[l],f,y,M,_,C=0;if(m===0)f=y=M=.92,_=(1-v)*Math.min(1,v*8)*.55;else if(m===1){let S=Math.max(0,1-v*2.5);f=1,y=.55+.35*S,M=.2+.5*S,C=Math.max(0,1-v*3),_=(1-v)*.8,v>.3&&(f=y=M=.72)}else m===2?(f=.62,y=.52,M=.42,_=(1-v)*Math.min(1,v*5)*.5):m===3?(f=1,y=.5,M=.2,C=1,_=(1-v)*.7):(f=.3,y=.29,M=.27,_=(1-v)*.55);u[l*4]=f,u[l*4+1]=y,u[l*4+2]=M,u[l*4+3]=_,p[l]=C,l++}this.n=l,this.points.geometry.setDrawRange(0,l),this.aPos.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aEm.needsUpdate=!0,this.mat.uniforms.uSun.value.set(n.r,n.g,n.b),this.mat.uniforms.uAmb.value.set(s.r,s.g,s.b),this.mat.uniforms.uScale.value=a}};var ol=class{constructor(){this.root=new Ct;let t=new dt({color:15658730,roughness:.75}),e=new dt({color:9277846,roughness:.6,metalness:.3}),n=new dt({color:2763566,roughness:.6}),s=new dt({color:16762475,roughness:.05,metalness:1}),r=new dt({color:2772890,roughness:.6}),a=new dt({color:12597547,roughness:.6}),o=(f,y,M,_,C,S)=>{let R=new Et(y,M);return R.position.set(_,C,S),R.castShadow=!0,R.receiveShadow=!0,f.add(R),R},l=new Ct;this.root.add(l),this.body=l,o(l,new Qn(.27,.42,6,16),t,0,1.22,0),o(l,new Ft(.46,.2,.08),e,0,1.3,.26);for(let f=0;f<3;f++)o(l,new Ft(.06,.04,.02),[a,r,n][f],-.12+f*.12,1.32,.31);o(l,new Ft(.56,.7,.3),t,0,1.28,-.3),o(l,new Ft(.5,.12,.28),e,0,1.68,-.3);let c=new Ct;c.position.set(-.29,1.42,.02),c.rotation.y=-Math.PI/2,l.add(c),o(c,new Ae(.14,.085),new dt({color:27214,side:pe}),0,0,.001),o(c,new jn(.026,16),new dt({color:16001601,side:pe}),-.008,0,.002);let h=new Ct;h.position.set(0,1.72,.02),l.add(h),o(h,new ce(.2,24,18),t,0,.08,0);let u=o(h,new ce(.175,24,16,-Math.PI*.42,Math.PI*.84,Math.PI*.22,Math.PI*.5),s,0,.09,.04);u.rotation.y=0,o(h,new Bn(.17,.03,8,24),e,0,-.08,0).rotation.x=Math.PI/2;let p=(f,y)=>new Qn(y,f,4,12);this.arms=[],this.legs=[];for(let f of[-1,1]){let y=new Ct;y.position.set(f*.36,1.5,0),l.add(y);let M=o(y,p(.26,.085),t,0,-.2,0),_=new Ct;_.position.set(0,-.4,0),y.add(_),o(_,p(.24,.075),t,0,-.17,0),o(_,new ce(.075,12,10),e,0,-.38,0),M.visible=!0,this.arms.push({sh:y,el:_});let C=new Ct;C.position.set(f*.14,.92,0),l.add(C),o(C,p(.3,.11),t,0,-.22,0);let S=new Ct;S.position.set(0,-.45,0),C.add(S),o(S,p(.28,.095),t,0,-.2,0),o(S,new Ft(.17,.12,.3),n,0,-.43,.05),this.legs.push({hip:C,kn:S})}let d=(f,y,M)=>{let _=o(f,new Bn(y,.022,6,20),e,0,M,0);return _.rotation.x=Math.PI/2,_};d(l,.29,.98),o(l,new Mt(.3,.29,.1,20),e,0,.98,0);for(let f of this.arms)d(f.el,.085,.02),d(f.el,.07,-.32),d(f.sh,.095,-.02);for(let f of this.legs)d(f.kn,.105,.02);for(let f of this.arms)o(f.el,new Qn(.025,.06,3,6),e,.06,-.38,.03).rotation.z=-.6;for(let f of[-1,1]){let y=o(l,new Bn(.16,.02,6,12,Math.PI),e,f*.22,1.2,-.12);y.rotation.y=Math.PI/2}o(l,new Mt(.008,.008,.45,4),e,.2,1.85,-.38);for(let f of[-1,1])o(h,new Ft(.06,.05,.08),e,f*.19,.18,.05),o(h,new jn(.018,10),new dt({color:16777215,emissive:16774102,emissiveIntensity:3}),f*.19,.18,.091);let g=document.createElement("canvas");g.width=g.height=128;let v=g.getContext("2d");v.fillStyle="#16243f",v.beginPath(),v.arc(64,64,62,0,7),v.fill(),v.strokeStyle="#f0b429",v.lineWidth=8,v.beginPath(),v.ellipse(64,64,48,18,-.5,0,7),v.stroke(),v.fillStyle="#fff",v.beginPath(),v.arc(64,64,14,0,7),v.fill();let m=new Oe(g);m.colorSpace=ie,o(l,new jn(.055,20),new dt({map:m}),.15,1.45,.275);for(let f of this.legs)o(f.kn,new Ft(.19,.05,.33),n,0,-.5,.05);this.phase=0}animate(t,e,n,s){let r=s?4:7;this.phase+=t*e*r*.5;let a=Math.sin(this.phase)*Math.min(1,e/2)*(s?.45:.75);for(let o=0;o<2;o++){let l=o?1:-1;this.legs[o].hip.rotation.x=n?-.35:a*l,this.legs[o].kn.rotation.x=n?.6:Math.max(0,-a*l)*.9+.05,this.arms[o].sh.rotation.x=n?-.5:-a*l*.8,this.arms[o].sh.rotation.z=l*.18,this.arms[o].el.rotation.x=-.35}this.body.position.y=s?Math.abs(Math.sin(this.phase))*.06*Math.min(1,e):0}};function ip(i="bd"){let t=new Ct,e=new Et(new Mt(.02,.02,2.2,8),new dt({color:13421772,metalness:.8,roughness:.3}));e.position.y=1.1,e.castShadow=!0,t.add(e);let n=document.createElement("canvas");n.width=300,n.height=180;let s=n.getContext("2d");i==="bd"?(s.fillStyle="#006a4e",s.fillRect(0,0,300,180),s.fillStyle="#f42a41",s.beginPath(),s.arc(135,90,60,0,Math.PI*2),s.fill()):(s.fillStyle="#16243f",s.fillRect(0,0,300,180),s.strokeStyle="#f0b429",s.lineWidth=10,s.beginPath(),s.ellipse(150,90,90,34,-.4,0,Math.PI*2),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(150,90,22,0,Math.PI*2),s.fill());let r=new Oe(n);r.colorSpace=ie;let a=new Ae(1,.6,10,4),o=a.attributes.position;for(let h=0;h<o.count;h++){let u=o.getX(h);o.setZ(h,Math.sin(u*5)*.03)}let l=new Et(a,new dt({map:r,side:pe,roughness:.8}));l.position.set(.52,1.85,0),l.castShadow=!0,t.add(l);let c=new Et(new Mt(.01,.01,1.05,6),e.material);return c.rotation.z=Math.PI/2,c.position.set(.52,2.15,0),t.add(c),t}var ll=class{constructor(){this.group=new Ct;let t=new ss(1,1),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=.75+.5*Math.abs(Math.sin(n*12.9898)*43758.5453%1);e.setXYZ(n,e.getX(n)*s,e.getY(n)*s*.7,e.getZ(n)*s)}t.computeVertexNormals(),this.mat=new dt({color:7829367,roughness:.95,flatShading:!0}),this.mesh=new pi(t,this.mat,260),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.count=0,this.group.add(this.mesh),this.rocks=[]}rebuild(t,e,n,s){this.mat.color.setRGB(s[0],s[1],s[2]);let r=t.R,a=[],o=new T(e.x,e.y,e.z).normalize(),l=new T(0,1,0).cross(o);l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize();let c=o.clone().cross(l),h=9,u=Math.round(e.x*r/h),p=Math.round(e.y*r/h),d=Math.round(e.z*r/h);for(let g=-14;g<=14;g++)for(let v=-14;v<=14;v++){let m=l.clone().multiplyScalar(g*h).add(c.clone().multiplyScalar(v*h)),f=e.x*r+m.x,y=e.y*r+m.y,M=e.z*r+m.z,_=ln(Math.round(f/h),Math.round(y/h),Math.round(M/h),t.R|0);if(_>.32||a.length>=260)continue;let C=(ln(Math.round(f/h),1,Math.round(M/h),7)-.5)*h,S=(ln(Math.round(y/h),2,Math.round(f/h),9)-.5)*h,w=new T(f,y,M).add(l.clone().multiplyScalar(C)).add(c.clone().multiplyScalar(S)).clone().normalize(),b=n(w),E=.12+Math.pow(ln(g+u,v+d,p,3),3)*1.1;a.push({dir:w,r:r+b-E*.25,size:E,rot:_*40})}this.rocks=a,this.mesh.count=a.length}place(t){let e=new Xt,n=new _e,s=new T,r=new T,a=new T(0,1,0);this.rocks.forEach((o,l)=>{r.set(o.dir.x*o.r-t.x,o.dir.y*o.r-t.y,o.dir.z*o.r-t.z),n.setFromUnitVectors(a,new T(o.dir.x,o.dir.y,o.dir.z)),n.multiply(new _e().setFromAxisAngle(a,o.rot)),s.set(o.size,o.size,o.size),e.compose(r,n,s),this.mesh.setMatrixAt(l,e)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.computeBoundingSphere()}};function F_(){let e=document.createElement("canvas");e.width=1024,e.height=512;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,512/2);s.addColorStop(0,"#1d4f9c"),s.addColorStop(1,"#3d8be0"),n.fillStyle=s,n.fillRect(0,0,1024,512/2);let r=n.createLinearGradient(0,512/2,0,512);r.addColorStop(0,"#a0682e"),r.addColorStop(1,"#5a3512"),n.fillStyle=r,n.fillRect(0,512/2,1024,512/2),n.strokeStyle="#fff",n.lineWidth=4,n.beginPath(),n.moveTo(0,512/2),n.lineTo(1024,512/2),n.stroke(),n.lineWidth=2,n.fillStyle="#fff",n.font="bold 18px Arial",n.textAlign="center",n.textBaseline="middle";for(let l=-80;l<=80;l+=10){if(!l)continue;let c=512/2-l/90*512/2;for(let h=0;h<8;h++){let u=(h+.5)*1024/8;n.beginPath(),n.moveTo(u-(l%30?18:34),c),n.lineTo(u+(l%30?18:34),c),n.stroke(),l%30===0&&n.fillText(String(Math.abs(l)),u+52,c)}}let a={0:"W",.25:"S",.5:"E",.75:"N"};for(let l=0;l<360;l+=15){let h=l/360*1024;n.globalAlpha=l%45?.35:.7,n.beginPath(),n.moveTo(h,0),n.lineTo(h,512),n.stroke(),n.globalAlpha=1}n.font="bold 34px Arial";for(let l in a){let c=l*1024;n.fillStyle="#ffd54f",n.fillText(a[l],c||1006,512/2-26),n.fillText(a[l],c||18,512/2-26)}let o=new Oe(e);return o.colorSpace=ie,o.anisotropy=4,o}function O_(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.lineWidth=9,e.strokeStyle=i==="pro"||i==="retro"?"#d7f55a":"#56d6ff",e.translate(64,64),i==="pro"){e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,5,0,7),e.fillStyle=e.strokeStyle,e.fill();for(let s of[0,-Math.PI/2,Math.PI])e.beginPath(),e.moveTo(Math.cos(s)*26,Math.sin(s)*26),e.lineTo(Math.cos(s)*46,Math.sin(s)*46),e.stroke()}else if(i==="retro"){e.beginPath(),e.arc(0,0,26,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(-18,-18),e.lineTo(18,18),e.moveTo(18,-18),e.lineTo(-18,18),e.stroke();for(let s of[Math.PI/4,3*Math.PI/4,-Math.PI/2])e.beginPath(),e.moveTo(Math.cos(s)*26,Math.sin(s)*26),e.lineTo(Math.cos(s)*44,Math.sin(s)*44),e.stroke()}else e.beginPath(),e.arc(0,0,22,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(0,-22),e.lineTo(0,-46),e.stroke();let n=new Oe(t);return n.colorSpace=ie,n}var cl=class{constructor(){this.scene=new Fn,this.camera=new We(30,1,.1,10),this.camera.position.set(0,0,3.9),this.camera.lookAt(0,0,0),this.ball=new Et(new ce(1,64,32),new Ie({map:F_()})),this.scene.add(this.ball),this.markers={};for(let t of["pro","retro","tgt"]){let e=new fi(new Kn({map:O_(t),depthTest:!1,transparent:!0}));e.scale.set(.42,.42,1),e.renderOrder=2,this.scene.add(e),this.markers[t]=e}this.qTmp=new _e}update(t,e,n,s){let r=new T(e.x,e.y,e.z).normalize(),a=new T(0,1,0).addScaledVector(r,-r.y);a.lengthSq()<1e-6&&a.set(1,0,0).addScaledVector(r,-r.x),a.normalize();let o=new T().crossVectors(a,r).normalize(),l=a.clone().negate(),c=new Xt().makeBasis(o,r,l),h=new _e().setFromRotationMatrix(c),u=t.clone().invert(),p=new _e().setFromUnitVectors(new T(0,1,0),new T(0,0,1)),g=new _e().setFromAxisAngle(new T(0,0,1),Math.PI).multiply(p).multiply(u);this.ball.quaternion.copy(g).multiply(h);let v=(m,f)=>{if(!f){m.visible=!1;return}let y=new T(f.x,f.y,f.z).normalize().applyQuaternion(g);m.visible=y.z>.05,m.position.copy(y.multiplyScalar(1.02))};v(this.markers.pro,n),v(this.markers.retro,n?{x:-n.x,y:-n.y,z:-n.z}:null),v(this.markers.tgt,s)}render(t,e){let n=t,s=n.getPixelRatio();n.setScissorTest(!0),n.setViewport(e.x,e.y,e.w,e.h),n.setScissor(e.x,e.y,e.w,e.h),n.clearDepth();let r=n.toneMapping;n.toneMapping=ui,n.render(this.scene,this.camera),n.toneMapping=r,n.setScissorTest(!1)}};var hl=class{constructor(){this.ctx=null,this.enabled=!0,this.musicOn=!0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicOn?.22:0,this.musicGain.connect(this.master);let n=e.sampleRate*3,s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0),a=0;for(let c=0;c<n;c++){let h=Math.random()*2-1;a=(a+.02*h)/1.02,r[c]=a*3.5}this.brown=s;let o=e.createBuffer(1,n,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<n;c++)l[c]=Math.random()*2-1;this.white=o,this.engSrc=this.loop(this.brown),this.engLP=e.createBiquadFilter(),this.engLP.type="lowpass",this.engLP.frequency.value=400,this.engGain=e.createGain(),this.engGain.gain.value=0,this.engSrc.connect(this.engLP),this.engLP.connect(this.engGain),this.engGain.connect(this.sfx),this.crackSrc=this.loop(this.white),this.crackBP=e.createBiquadFilter(),this.crackBP.type="bandpass",this.crackBP.frequency.value=1800,this.crackBP.Q.value=.6,this.crackGain=e.createGain(),this.crackGain.gain.value=0,this.crackSrc.connect(this.crackBP),this.crackBP.connect(this.crackGain),this.crackGain.connect(this.sfx),this.rumble=e.createOscillator(),this.rumble.type="sawtooth",this.rumble.frequency.value=38,this.rumLP=e.createBiquadFilter(),this.rumLP.type="lowpass",this.rumLP.frequency.value=90,this.rumGain=e.createGain(),this.rumGain.gain.value=0,this.rumble.connect(this.rumLP),this.rumLP.connect(this.rumGain),this.rumGain.connect(this.sfx),this.rumble.start(),this.windSrc=this.loop(this.white),this.windBP=e.createBiquadFilter(),this.windBP.type="bandpass",this.windBP.frequency.value=700,this.windBP.Q.value=.8,this.windGain=e.createGain(),this.windGain.gain.value=0,this.windSrc.connect(this.windBP),this.windBP.connect(this.windGain),this.windGain.connect(this.sfx),this.startMusic()}loop(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*2),e}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}setMusic(t){this.musicOn=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.22:0,this.ctx.currentTime,.5)}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=t.bigEngine?1:.45,s=1-t.pressure,r=t.thrust*(.25+.75*t.pressure)*n+t.thrust*s*.18;this.engGain.gain.setTargetAtTime(r*.9*t.near,e,.08),this.engLP.frequency.setTargetAtTime(200+1400*t.pressure*t.thrust+150*t.thrust,e,.1),this.crackGain.gain.setTargetAtTime(t.thrust*t.pressure*n*.25*t.near,e,.08),this.rumGain.gain.setTargetAtTime(t.thrust*n*(.35+.4*t.pressure)*t.near,e,.1),this.rumble.frequency.setTargetAtTime(32+10*t.thrust+Math.random()*3,e,.05);let a=Math.min(1,t.dynP/25e3)*.8+Math.min(1,t.heat/3e7)*.6;this.windGain.gain.setTargetAtTime(a*.6,e,.15),this.windBP.frequency.setTargetAtTime(400+Math.min(2500,t.speed*1.2),e,.2)}env(t,e,n,s){let r=this.ctx.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(e,r+n),t.gain.exponentialRampToValueAtTime(1e-4,r+n+s)}burst(t,e,n,s,r,a,o){if(!this.ctx)return;let l=this.ctx,c=l.createBufferSource();c.buffer=t;let h=l.createBiquadFilter();h.type=n,h.frequency.value=e,o&&h.frequency.exponentialRampToValueAtTime(o,l.currentTime+r+a);let u=l.createGain();this.env(u,s,r,a),c.connect(h),h.connect(u),u.connect(this.sfx),c.start(),c.stop(l.currentTime+r+a+.1)}tone(t,e,n,s="sine",r){if(!this.ctx)return;let a=this.ctx,o=a.createOscillator();o.type=s,o.frequency.value=t,r&&o.frequency.exponentialRampToValueAtTime(r,a.currentTime+n);let l=a.createGain();this.env(l,e,.005,n),o.connect(l),l.connect(this.sfx),o.start(),o.stop(a.currentTime+n+.05)}beep(t){this.tone(t?1320:880,.18,.18,"sine")}click(){this.tone(1800,.05,.04,"triangle")}clunk(){this.burst(this.brown,500,"lowpass",.9,.005,.5),this.tone(70,.6,.35,"sine",35),this.burst(this.white,3e3,"bandpass",.15,.002,.25)}pyro(){this.burst(this.white,2500,"bandpass",.5,.002,.18),this.tone(120,.3,.2,"square",60)}chute(){this.burst(this.white,400,"bandpass",.6,.05,1.2,1500)}thud(){this.tone(55,.8,.4,"sine",30),this.burst(this.brown,300,"lowpass",.7,.003,.5)}boom(){this.burst(this.brown,900,"lowpass",1.2,.01,2.5,80),this.tone(45,1,1.8,"sine",20),this.burst(this.white,2e3,"lowpass",.6,.005,1.2,200)}step(){this.burst(this.white,900,"bandpass",.12,.003,.09)}success(){[523,659,784,1046].forEach((t,e)=>setTimeout(()=>this.tone(t,.12,.35,"triangle"),e*120))}startMusic(){let t=this.ctx,e=t.createDelay(2);e.delayTime.value=.9;let n=t.createGain();n.gain.value=.45;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=1800,e.connect(n),n.connect(s),s.connect(e);let r=t.createGain();r.gain.value=1,r.connect(this.musicGain),e.connect(this.musicGain),this.musicOut=r,this.musicDelay=e;let a=[[220,261.6,329.6,493.9],[174.6,261.6,349.2,440],[196,246.9,293.7,392],[164.8,246.9,329.6,415.3],[146.8,220,293.7,370]],o=0,l=()=>{if(!this.ctx)return;let c=a[o++%a.length],h=t.currentTime;for(let p of c)for(let d of[-3,3]){let g=t.createOscillator();g.type="triangle",g.frequency.value=p/2,g.detune.value=d;let v=t.createGain();v.gain.setValueAtTime(1e-4,h),v.gain.exponentialRampToValueAtTime(.05,h+3.5),v.gain.exponentialRampToValueAtTime(1e-4,h+11),g.connect(v),v.connect(r),v.connect(e),g.start(h),g.stop(h+11.5)}let u=c[Math.floor(Math.random()*4)]*2;setTimeout(()=>{if(!this.ctx)return;let p=t.createOscillator();p.type="sine",p.frequency.value=u;let d=t.createGain();this.env(d,.04,.02,2.5),p.connect(d),d.connect(e),d.connect(r),p.start(),p.stop(t.currentTime+2.6)},3e3+Math.random()*3e3),setTimeout(l,8e3)};l()}};var rp={title:"ORBIT VOYAGER",subtitle:"Explore the Solar System",newLaunch:"New Launch",continue:"Continue",explorerLog:"Explorer Log",settings:"Settings",language:"Language",graphics:"Graphics",low:"Low",medium:"Medium",high:"High",ultra:"Ultra",sound:"Sound",music:"Music",on:"On",off:"Off",fuel:"Fuel",realistic:"Realistic",unlimited:"Unlimited",flag:"Flag",flagBD:"Bangladesh",flagOV:"Orbit Voyager",close:"Close",altitude:"ALT",speed:"SPD",vspeed:"V/S",apoapsis:"AP",periapsis:"PE",orbit:"ORB",surface:"SRF",time:"T+",gforce:"G",deltaV:"\u0394v",throttle:"THR",stage:"STAGE",warp:"WARP",body:"SOI",eta:"ETA",inclination:"INC",heat:"HEAT",act_launch:"LAUNCH",act_boosters:"Boosters",act_core:"Stage 1",act_les:"Escape tower",act_fairing:"Adapter",act_upper:"Stage 2",act_lander:"Lander",act_chutes:"Parachute",autopilot:"Autopilot",ap_launchOrbit:"Launch to orbit",ap_launchOrbitD:"Countdown, gravity turn and circular orbit",ap_takeoff:"Take off to orbit",ap_takeoffD:"Lift off and reach low orbit",ap_circ:"Circularize",ap_circD:"Make the orbit circular at the next apsis",ap_goto:"Travel to\u2026",ap_gotoD:"Plan and fly a transfer to another world",ap_land:"Land here",ap_landD:"Deorbit and land with the lander",ap_home:"Return to Earth",ap_homeD:"Fly home and land with the capsule",ap_cancel:"Cancel autopilot",ap_off:"Manual control",ap_ascent:"Ascending to orbit",ap_depart:"Departure burn",ap_cruise:"Cruising",ap_capture:"Orbit insertion",ap_landmsg:"Landing",ap_planned:"Trajectory to {to} planned \xB7 \u0394v {dv} m/s",ap_orbit_reached:"Orbit reached!",ap_arrived:"Arrived in orbit",ap_landed:"Touchdown!",ap_no_fuel:"Out of fuel!",ap_fail:"No trajectory found",ap_need_orbit:"Need a stable orbit first",ap_cant_land:"Cannot land on a gas giant",ap_done:"Done",pickTarget:"Choose destination",travelTime:"Travel",needDv:"Needs about",available:"Available",days:"d",hours:"h",liftoff:"LIFTOFF!",soiIn:"Entering {body}",soiOut:"Leaving {body}",crash:"Vehicle destroyed",landedOn:"Landed on {body}",splash:"Splashdown!",sep:"Separation: {part}",chutesOut:"Parachutes deployed",maxq:"Max-Q",eva:"EVA",board:"Board",plantFlag:"Plant flag",sample:"Collect sample",jump:"Jump",flagPlanted:"Flag planted on {body}!",sampleGot:"Sample collected ({n})",map:"Map",camera:"Camera",cam_chase:"Chase",cam_free:"Orbit",cam_onboard:"Onboard",focus:"Focus",setTarget:"Fly here",paused:"Paused",resume:"Resume",revert:"Revert to launch",mainMenu:"Main menu",visited:"Visited",orbited:"Orbit",landed:"Landed",flags:"Flags",samples:"Samples",notYet:"Not yet",sas_hold:"Hold",sas_pro:"Prograde",sas_retro:"Retrograde",sas_up:"Radial out",sas_down:"Radial in",sas_off:"Free",tipLook:"Drag to look around \xB7 pinch to zoom",tipLaunch:"Press LAUNCH or use Autopilot",loading:"Preparing launch site\u2026",failed:"Mission failed",tryAgain:"Try again",cut:"Cut",full:"Full",sun:"Sun",mercury:"Mercury",venus:"Venus",earth:"Earth",moon:"Moon",mars:"Mars",jupiter:"Jupiter",europa:"Europa",saturn:"Saturn",titan:"Titan",uranus:"Uranus",neptune:"Neptune",km:"km",m:"m",ms:"m/s",Mm:"Mm",Gm:"Gm",t:"t",orbitAround:"Orbiting {body}",landedAt:"On {body}",flyingAt:"Flying over {body}",record:"Recording length",secs:"sec",controlCenter:"Control Center",quickLaunch:"Quick Launch",ssMap:"SOLAR SYSTEM",missionStatus:"MISSION STATUS",destination:"Destination",landing:"Landing",vehicle:"Vehicle",weather:"Weather",range:"Range",readyForLaunch:"READY FOR LAUNCH",station:"Space Station",siteChosen:"site selected",auto:"automatic",hs_plan:"Mission planning",hs_pad:"Go to launch pad",hs_sleep:"Rest (8 hours)",hs_cook:"Make coffee",hs_eat:"Eat a meal",hs_ship:"Return to ship",rested:"You feel rested. 8 hours passed.",ateMeal:"Delicious! Crew morale +1",coffee:"Fresh coffee ready \u2615",whereBase:"MISSION CONTROL CENTER",whereStation:"ORBITAL STATION",plan:"Mission plan",planLand:"Land on the surface",pickSite:"Choose landing site on map",siteSet:"Landing site: chosen \u2714",siteAuto:"Landing site: automatic",launchAuto:"Launch with autopilot",goPad:"Go to pad (manual)",startMission:"Start autopilot mission",earthOrbit:"Earth orbit",tapSite:"Tap the surface to choose a landing site",confirm:"Confirm",ap_mission:"Mission\u2026",ap_missionD:"Choose a destination and land anywhere \u2014 autopilot does the rest",ap_station:"Dock with Space Station",ap_stationD:"Rendezvous and dock with the orbital station",ap_rdv:"Rendezvous",ap_docked:"Docked with the station!",ap_landSite:"Land at chosen site",ap_landSiteD:"Pick a spot on the map, autopilot lands there",enterStation:"Enter station",undock:"Undock",undocked:"Undocked",speedLimit:"Speed"},B_={title:"\u0985\u09B0\u09AC\u09BF\u099F \u09AD\u09AF\u09BC\u09C7\u099C\u09BE\u09B0",subtitle:"\u09B8\u09CC\u09B0\u099C\u0997\u09CE \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09CB",newLaunch:"\u09A8\u09A4\u09C1\u09A8 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",continue:"\u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0993",explorerLog:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09B2\u0997",settings:"\u09B8\u09C7\u099F\u09BF\u0982\u09B8",language:"\u09AD\u09BE\u09B7\u09BE",graphics:"\u0997\u09CD\u09B0\u09BE\u09AB\u09BF\u0995\u09CD\u09B8",low:"\u0995\u09AE",medium:"\u09AE\u09BE\u099D\u09BE\u09B0\u09BF",high:"\u0989\u099A\u09CD\u099A",ultra:"\u0986\u09B2\u09CD\u099F\u09CD\u09B0\u09BE",sound:"\u09B8\u09BE\u0989\u09A8\u09CD\u09A1",music:"\u09AE\u09BF\u0989\u099C\u09BF\u0995",on:"\u099A\u09BE\u09B2\u09C1",off:"\u09AC\u09A8\u09CD\u09A7",fuel:"\u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF",realistic:"\u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09B8\u09AE\u09CD\u09AE\u09A4",unlimited:"\u0985\u09B8\u09C0\u09AE",flag:"\u09AA\u09A4\u09BE\u0995\u09BE",flagBD:"\u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6",flagOV:"\u0985\u09B0\u09AC\u09BF\u099F \u09AD\u09AF\u09BC\u09C7\u099C\u09BE\u09B0",close:"\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09CB",altitude:"\u0989\u099A\u09CD\u099A\u09A4\u09BE",speed:"\u0997\u09A4\u09BF",vspeed:"\u0989\u09B2\u09CD\u09B2\u09AE\u09CD\u09AC",apoapsis:"\u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A",periapsis:"\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8",orbit:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5",surface:"\u09AD\u09C2\u09AE\u09BF",time:"\u09B8\u09AE\u09AF\u09BC",gforce:"G",deltaV:"\u0394v",throttle:"\u09A5\u09CD\u09B0\u099F\u09B2",stage:"\u09B8\u09CD\u099F\u09C7\u099C",warp:"\u09B8\u09AE\u09AF\u09BC \u09A6\u09CD\u09B0\u09C1\u09A4",body:"\u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8",eta:"\u09AC\u09BE\u0995\u09BF",inclination:"\u09A2\u09BE\u09B2",heat:"\u09A4\u09BE\u09AA",act_launch:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",act_boosters:"\u09AC\u09C1\u09B8\u09CD\u099F\u09BE\u09B0",act_core:"\u09B8\u09CD\u099F\u09C7\u099C \u09E7",act_les:"\u098F\u09B8\u09CD\u0995\u09C7\u09AA \u099F\u09BE\u0993\u09AF\u09BC\u09BE\u09B0",act_fairing:"\u0985\u09CD\u09AF\u09BE\u09A1\u09BE\u09AA\u09CD\u099F\u09BE\u09B0",act_upper:"\u09B8\u09CD\u099F\u09C7\u099C \u09E8",act_lander:"\u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0",act_chutes:"\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09B8\u09CD\u09AF\u09C1\u099F",autopilot:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F",ap_launchOrbit:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",ap_launchOrbitD:"\u0995\u09BE\u0989\u09A8\u09CD\u099F\u09A1\u09BE\u0989\u09A8, \u09AC\u09BE\u0981\u0995 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u0993 \u09AC\u09C3\u09A4\u09CD\u09A4\u09BE\u0995\u09BE\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5",ap_takeoff:"\u0989\u09A1\u09BC\u09C7 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AF\u09BE\u0993",ap_takeoffD:"\u09AD\u09C2\u09AE\u09BF \u099B\u09C7\u09A1\u09BC\u09C7 \u09A8\u09BF\u099A\u09C1 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09BE\u0993",ap_circ:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u0997\u09CB\u09B2 \u0995\u09B0\u09CB",ap_circD:"\u09AA\u09B0\u09C7\u09B0 \u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A/\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09AC\u09BF\u09A8\u09CD\u09A6\u09C1\u09A4\u09C7 \u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u09AC\u09C3\u09A4\u09CD\u09A4\u09BE\u0995\u09BE\u09B0 \u0995\u09B0\u09CB",ap_goto:"\u0985\u09A8\u09CD\u09AF \u0997\u09CD\u09B0\u09B9\u09C7 \u09AF\u09BE\u0993\u2026",ap_gotoD:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE\u09AA\u09A5 \u09B9\u09BF\u09B8\u09BE\u09AC \u0995\u09B0\u09C7 \u0985\u09A8\u09CD\u09AF \u0997\u09CD\u09B0\u09B9\u09C7 \u0989\u09A1\u09BC\u09C7 \u09AF\u09BE\u0993",ap_land:"\u098F\u0996\u09BE\u09A8\u09C7 \u09A8\u09BE\u09AE\u09CB",ap_landD:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u099B\u09C7\u09A1\u09BC\u09C7 \u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3",ap_home:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09A4\u09C7 \u09AB\u09C7\u09B0\u09CB",ap_homeD:"\u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09BF\u09B0\u09C7 \u0995\u09CD\u09AF\u09BE\u09AA\u09B8\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BE\u09AE\u09CB",ap_cancel:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u09AC\u09A8\u09CD\u09A7",ap_off:"\u09A8\u09BF\u099C\u09C7 \u099A\u09BE\u09B2\u09BE\u0993",ap_ascent:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7\u09B0 \u09A6\u09BF\u0995\u09C7 \u0989\u09A0\u099B\u09C7",ap_depart:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE \u09B6\u09C1\u09B0\u09C1\u09B0 \u0987\u099E\u09CD\u099C\u09BF\u09A8 \u099A\u09B2\u099B\u09C7",ap_cruise:"\u09AE\u09B9\u09BE\u0995\u09BE\u09B6\u09C7 \u09AF\u09BE\u09A4\u09CD\u09B0\u09BE \u099A\u09B2\u099B\u09C7",ap_capture:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CD\u09B0\u09AC\u09C7\u09B6",ap_landmsg:"\u0985\u09AC\u09A4\u09B0\u09A3 \u099A\u09B2\u099B\u09C7",ap_planned:"{to}-\u098F\u09B0 \u09AA\u09A5 \u09A4\u09C8\u09B0\u09BF \xB7 \u0394v {dv} \u09AE\u09BF/\u09B8\u09C7",ap_orbit_reached:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7!",ap_arrived:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF\u09C7\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7 \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7",ap_landed:"\u09A8\u09BF\u09B0\u09BE\u09AA\u09A6\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3!",ap_no_fuel:"\u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u09B6\u09C7\u09B7!",ap_fail:"\u0995\u09CB\u09A8\u09CB \u09AA\u09A5 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF",ap_need_orbit:"\u0986\u0997\u09C7 \u09B8\u09CD\u09A5\u09BF\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5 \u09A6\u09B0\u0995\u09BE\u09B0",ap_cant_land:"\u0997\u09CD\u09AF\u09BE\u09B8\u09C0\u09AF\u09BC \u0997\u09CD\u09B0\u09B9\u09C7 \u09A8\u09BE\u09AE\u09BE \u09AF\u09BE\u09AF\u09BC \u09A8\u09BE",ap_done:"\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8",pickTarget:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF \u09AC\u09C7\u099B\u09C7 \u09A8\u09BE\u0993",travelTime:"\u09AF\u09BE\u09A4\u09CD\u09B0\u09BE",needDv:"\u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC",available:"\u0986\u099B\u09C7",days:"\u09A6\u09BF\u09A8",hours:"\u0998",liftoff:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3!",soiIn:"{body}-\u098F\u09B0 \u09AE\u09B9\u09BE\u0995\u09B0\u09CD\u09B7\u09C7 \u09AA\u09CD\u09B0\u09AC\u09C7\u09B6",soiOut:"{body} \u099B\u09C7\u09A1\u09BC\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7",crash:"\u09AF\u09BE\u09A8 \u09A7\u09CD\u09AC\u0982\u09B8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7",landedOn:"{body}-\u098F \u0985\u09AC\u09A4\u09B0\u09A3",splash:"\u09B8\u09BE\u0997\u09B0\u09C7 \u0985\u09AC\u09A4\u09B0\u09A3!",sep:"\u09AC\u09BF\u099A\u09CD\u099B\u09BF\u09A8\u09CD\u09A8: {part}",chutesOut:"\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09B8\u09CD\u09AF\u09C1\u099F \u0996\u09C1\u09B2\u09C7\u099B\u09C7",maxq:"\u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A \u099A\u09BE\u09AA",eva:"\u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09BE\u0993",board:"\u09AF\u09BE\u09A8\u09C7 \u0993\u09A0\u09CB",plantFlag:"\u09AA\u09A4\u09BE\u0995\u09BE \u0997\u09BE\u09A1\u09BC\u09CB",sample:"\u09A8\u09AE\u09C1\u09A8\u09BE \u09A8\u09BE\u0993",jump:"\u09B2\u09BE\u09AB",flagPlanted:"{body}-\u098F \u09AA\u09A4\u09BE\u0995\u09BE \u0997\u09BE\u09A1\u09BC\u09BE \u09B9\u09B2\u09CB!",sampleGot:"\u09A8\u09AE\u09C1\u09A8\u09BE \u09B8\u0982\u0997\u09CD\u09B0\u09B9 ({n})",map:"\u09AE\u09CD\u09AF\u09BE\u09AA",camera:"\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE",cam_chase:"\u09AA\u09C7\u099B\u09A8 \u09A5\u09C7\u0995\u09C7",cam_free:"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6",cam_onboard:"\u09AF\u09BE\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7",focus:"\u09AB\u09CB\u0995\u09BE\u09B8",setTarget:"\u098F\u0996\u09BE\u09A8\u09C7 \u09AF\u09BE\u0993",paused:"\u09AC\u09BF\u09B0\u09A4\u09BF",resume:"\u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0993",revert:"\u0986\u09AC\u09BE\u09B0 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",mainMenu:"\u09AE\u09C2\u09B2 \u09AE\u09C7\u09A8\u09C1",visited:"\u0997\u09BF\u09AF\u09BC\u09C7\u099B\u09BF",orbited:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5",landed:"\u0985\u09AC\u09A4\u09B0\u09A3",flags:"\u09AA\u09A4\u09BE\u0995\u09BE",samples:"\u09A8\u09AE\u09C1\u09A8\u09BE",notYet:"\u098F\u0996\u09A8\u09CB \u09A8\u09BE",sas_hold:"\u09B8\u09CD\u09A5\u09BF\u09B0",sas_pro:"\u09B8\u09BE\u09AE\u09A8\u09C7",sas_retro:"\u09AA\u09C7\u099B\u09A8\u09C7",sas_up:"\u0989\u09AA\u09B0\u09C7",sas_down:"\u09A8\u09BF\u099A\u09C7",sas_off:"\u09AE\u09C1\u0995\u09CD\u09A4",tipLook:"\u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6 \u09A6\u09C7\u0996\u09CB \xB7 \u09A6\u09C1\u0987 \u0986\u0999\u09C1\u09B2\u09C7 \u099C\u09C1\u09AE",tipLaunch:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3 \u099A\u09BE\u09AA\u09CB \u0985\u09A5\u09AC\u09BE \u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09CB",loading:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3 \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 \u09B9\u099A\u09CD\u099B\u09C7\u2026",failed:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09AC\u09CD\u09AF\u09B0\u09CD\u09A5",tryAgain:"\u0986\u09AC\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE",cut:"\u09AC\u09A8\u09CD\u09A7",full:"\u09AA\u09C2\u09B0\u09CD\u09A3",sun:"\u09B8\u09C2\u09B0\u09CD\u09AF",mercury:"\u09AC\u09C1\u09A7",venus:"\u09B6\u09C1\u0995\u09CD\u09B0",earth:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0",moon:"\u099A\u09BE\u0981\u09A6",mars:"\u09AE\u0999\u09CD\u0997\u09B2",jupiter:"\u09AC\u09C3\u09B9\u09B8\u09CD\u09AA\u09A4\u09BF",europa:"\u0987\u0989\u09B0\u09CB\u09AA\u09BE",saturn:"\u09B6\u09A8\u09BF",titan:"\u099F\u09BE\u0987\u099F\u09BE\u09A8",uranus:"\u0987\u0989\u09B0\u09C7\u09A8\u09BE\u09B8",neptune:"\u09A8\u09C7\u09AA\u099A\u09C1\u09A8",km:"\u0995\u09BF\u09AE\u09BF",m:"\u09AE\u09BF",ms:"\u09AE\u09BF/\u09B8\u09C7",Mm:"\u09AE\u09C7\u0997\u09BE\u09AE\u09BF",Gm:"\u0997\u09BF\u0997\u09BE\u09AE\u09BF",t:"\u099F\u09A8",orbitAround:"{body}-\u098F\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7",landedAt:"{body}-\u098F\u09B0 \u09AE\u09BE\u099F\u09BF\u09A4\u09C7",flyingAt:"{body}-\u098F\u09B0 \u0989\u09AA\u09B0 \u09A6\u09BF\u09AF\u09BC\u09C7",record:"\u09B0\u09C7\u0995\u09B0\u09CD\u09A1 \u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF",secs:"\u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1",controlCenter:"\u0995\u09A8\u09CD\u099F\u09CD\u09B0\u09CB\u09B2 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",quickLaunch:"\u09A6\u09CD\u09B0\u09C1\u09A4 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",ssMap:"\u09B8\u09CC\u09B0\u099C\u0997\u09CE",missionStatus:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8\u09C7\u09B0 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE",destination:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF",landing:"\u0985\u09AC\u09A4\u09B0\u09A3",vehicle:"\u09AF\u09BE\u09A8",weather:"\u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE",range:"\u09B0\u09C7\u099E\u09CD\u099C",readyForLaunch:"\u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4",station:"\u09AE\u09B9\u09BE\u0995\u09BE\u09B6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8",siteChosen:"\u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE",auto:"\u09B8\u09CD\u09AC\u09AF\u09BC\u0982\u0995\u09CD\u09B0\u09BF\u09AF\u09BC",hs_plan:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE",hs_pad:"\u09B2\u099E\u09CD\u099A\u09AA\u09CD\u09AF\u09BE\u09A1\u09C7 \u09AF\u09BE\u0993",hs_sleep:"\u09AC\u09BF\u09B6\u09CD\u09B0\u09BE\u09AE (\u09EE \u0998\u09A3\u09CD\u099F\u09BE)",hs_cook:"\u0995\u09AB\u09BF \u09AC\u09BE\u09A8\u09BE\u0993",hs_eat:"\u0996\u09BE\u09AC\u09BE\u09B0 \u0996\u09BE\u0993",hs_ship:"\u09AF\u09BE\u09A8\u09C7 \u09AB\u09C7\u09B0\u09CB",rested:"\u09AC\u09BF\u09B6\u09CD\u09B0\u09BE\u09AE \u09B9\u09B2\u09CB\u0964 \u09EE \u0998\u09A3\u09CD\u099F\u09BE \u09AA\u09BE\u09B0 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964",ateMeal:"\u09AE\u099C\u09BE\u09B0 \u0996\u09BE\u09AC\u09BE\u09B0! \u09A6\u09B2\u09C7\u09B0 \u09AE\u09A8\u09CB\u09AC\u09B2 +\u09E7",coffee:"\u0997\u09B0\u09AE \u0995\u09AB\u09BF \u09A4\u09C8\u09B0\u09BF \u2615",whereBase:"\u09AE\u09BF\u09B6\u09A8 \u0995\u09A8\u09CD\u099F\u09CD\u09B0\u09CB\u09B2 \u09B8\u09C7\u09A8\u09CD\u099F\u09BE\u09B0",whereStation:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8",plan:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE",planLand:"\u09AE\u09BE\u099F\u09BF\u09A4\u09C7 \u09A8\u09BE\u09AE\u09AC\u09C7",pickSite:"\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u09A8\u09BE\u09AE\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u099B\u09C7 \u09A8\u09BE\u0993",siteSet:"\u09A8\u09BE\u09AE\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE: \u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u2714",siteAuto:"\u09A8\u09BE\u09AE\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE: \u09B8\u09CD\u09AC\u09AF\u09BC\u0982\u0995\u09CD\u09B0\u09BF\u09AF\u09BC",launchAuto:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F\u09C7 \u0989\u09CE\u0995\u09CD\u09B7\u09C7\u09AA\u09A3",goPad:"\u09B2\u099E\u09CD\u099A\u09AA\u09CD\u09AF\u09BE\u09A1\u09C7 \u09AF\u09BE\u0993 (\u09A8\u09BF\u099C\u09C7 \u099A\u09BE\u09B2\u09BE\u0993)",startMission:"\u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09B6\u09C1\u09B0\u09C1",earthOrbit:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09B0 \u0995\u0995\u09CD\u09B7\u09AA\u09A5",tapSite:"\u0997\u09CD\u09B0\u09B9\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u099F\u09CD\u09AF\u09BE\u09AA \u0995\u09B0\u09C7 \u09A8\u09BE\u09AE\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u099B\u09C7 \u09A8\u09BE\u0993",confirm:"\u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09CB",ap_mission:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8\u2026",ap_missionD:"\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF \u0993 \u09A8\u09BE\u09AE\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u099B\u09C7 \u09A8\u09BE\u0993 \u2014 \u09AC\u09BE\u0995\u09BF\u099F\u09BE \u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u0995\u09B0\u09AC\u09C7",ap_station:"\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A1\u0995 \u0995\u09B0\u09CB",ap_stationD:"\u0995\u0995\u09CD\u09B7\u09AA\u09A5\u09C7\u09B0 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u0993",ap_rdv:"\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09A6\u09BF\u0995\u09C7 \u09AF\u09BE\u099A\u09CD\u099B\u09C7",ap_docked:"\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7!",ap_landSite:"\u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u09AF\u09BC \u09A8\u09BE\u09AE\u09CB",ap_landSiteD:"\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u099B\u09C7 \u09A6\u09BE\u0993, \u0985\u099F\u09CB\u09AA\u09BE\u0987\u09B2\u099F \u09B8\u09C7\u0996\u09BE\u09A8\u09C7 \u09A8\u09BE\u09AE\u09BE\u09AC\u09C7",enterStation:"\u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A2\u09CB\u0995\u09CB",undock:"\u0986\u09B2\u09BE\u09A6\u09BE \u09B9\u0993",undocked:"\u09B8\u09CD\u099F\u09C7\u09B6\u09A8 \u09A5\u09C7\u0995\u09C7 \u0986\u09B2\u09BE\u09A6\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7",speedLimit:"\u0997\u09A4\u09BF"},sp={en:rp,bn:B_},Ir="en";try{Ir=localStorage.getItem("ov_lang")||"en"}catch{}var ap=[];function ul(){return Ir}function dl(i){Ir=i;try{localStorage.setItem("ov_lang",i)}catch{}document.documentElement.lang=i,document.body.classList.toggle("bn",i==="bn");for(let t of ap)t(i)}function op(i){ap.push(i)}var H_="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF";function tn(i){return Ir==="bn"?String(i).replace(/[0-9]/g,t=>H_[t]):String(i)}function Q(i,t){let e=sp[Ir]&&sp[Ir][i]||rp[i]||i;if(t)for(let n in t){let s=t[n];(n==="body"||n==="to"||n==="part")&&(s=Q(s)),e=e.replace(`{${n}}`,typeof s=="number"?tn(s):s)}return e}function _a(i=document){i.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=Q(t.dataset.i18n)})}function ki(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e&&e(s.getContext("2d"),i,t);let r=new Oe(s);return n&&(r.colorSpace=ie),r.anisotropy=4,r.userData={canvas:s},r}var mn=(()=>{let i=99;return()=>(i=i*16807%2147483647,i/2147483647)})();function Mu(i,t,e=8,n=512){let s=ki(n,n,(r,a,o)=>{r.fillStyle=i,r.fillRect(0,0,a,o);for(let l=0;l<2500;l++)r.fillStyle=`rgba(${mn()<.5?"0,0,0":"255,255,255"},${mn()*.035})`,r.fillRect(mn()*a,mn()*o,3,3);r.strokeStyle=t,r.lineWidth=3;for(let l=0;l<=e;l++)r.beginPath(),r.moveTo(l*a/e,0),r.lineTo(l*a/e,o),r.stroke(),r.beginPath(),r.moveTo(0,l*o/e),r.lineTo(a,l*o/e),r.stroke()});return s.wrapS=s.wrapT=rn,s}function z_(){let i=ki(512,512,(t,e,n)=>{t.fillStyle="#d9dde2",t.fillRect(0,0,e,n),t.fillStyle="#c4cad1",t.fillRect(0,n*.62,e,n*.38),t.fillStyle="#2b6cb0",t.fillRect(0,n*.6,e,8),t.strokeStyle="rgba(80,90,100,.35)",t.lineWidth=2;for(let s=0;s<=4;s++)t.beginPath(),t.moveTo(s*e/4,0),t.lineTo(s*e/4,n),t.stroke()});return i.wrapS=i.wrapT=rn,i}function k_(){let i=ki(512,512,(t,e,n)=>{t.fillStyle="#e9ebe6",t.fillRect(0,0,e,n);let s=["#3b6ea8","#c97b2b","#7d8a96","#a33","#2e8b57","#555"];for(let r=0;r<6;r++)for(let a=0;a<4;a++){let o=a*e/4+6,l=r*n/6+6,c=e/4-12,h=n/6-12;if(t.fillStyle=mn()<.3?"#d4d7d1":"#f4f5f1",t.fillRect(o,l,c,h),t.strokeStyle="#9aa0a6",t.lineWidth=2,t.strokeRect(o,l,c,h),mn()<.6&&(t.fillStyle=s[Math.floor(mn()*s.length)],t.fillRect(o+6,l+6,c*.3,8)),mn()<.4){t.fillStyle="#222";for(let u=0;u<4;u++)t.fillRect(o+10+u*14,l+h-18,8,8)}mn()<.25&&(t.strokeStyle="#444",t.lineWidth=3,t.beginPath(),t.moveTo(o,l+h/2),t.bezierCurveTo(o+c/3,l+h,o+c*2/3,l,o+c,l+h/2),t.stroke())}});return i.wrapS=i.wrapT=rn,i}var fl=class{constructor(t,e){this.kind=t,this.scene=new Fn,this.scene.background=new Rt(t==="base"?1711652:856084),this.scene.environment=e,this.scene.environmentIntensity=.38,this.camera=new We(72,1,.05,400),this.pos=new T,this.vel=new T,this.yaw=0,this.pitch=0,this.hotspots=[],this.areas=[],this.obs=[],this.viewMats=[],this.screens=[],this.time=0,this.M={floor:new dt({map:Mu("#4a4f57","rgba(20,20,25,.6)",8),roughness:.6,metalness:.1}),wall:new dt({map:z_(),roughness:.8}),ceil:new dt({map:Mu("#e8eaec","rgba(150,150,150,.6)",6),roughness:.9}),dark:new dt({color:2303790,roughness:.5,metalness:.3}),desk:new dt({color:3817288,roughness:.35,metalness:.4}),wood:new dt({color:9069632,roughness:.6}),white:new dt({color:15921902,roughness:.5}),steel:new dt({color:12106946,roughness:.3,metalness:.85}),blue:new dt({color:2906784,roughness:.7}),orange:new dt({color:14710826,roughness:.6}),red:new dt({color:11745838,roughness:.6}),fabric:new dt({color:3099242,roughness:.95}),light:new dt({color:16777215,emissive:16774888,emissiveIntensity:1.6}),glow:new dt({color:0,emissive:5227519,emissiveIntensity:1.5}),rack:new dt({map:k_(),roughness:.7}),yellow:new dt({color:15254330,roughness:.5,metalness:.3}),glass:new dt({color:9417936,roughness:.05,metalness:.2,transparent:!0,opacity:.25})},this.scrA=ki(512,320),this.scrB=ki(512,320),this.scrMap=ki(1024,640),this.scrStat=ki(1024,640),this.scrMatA=new Ie({map:this.scrA,toneMapped:!1}),this.scrMatB=new Ie({map:this.scrB,toneMapped:!1}),this.scrMatMap=new Ie({map:this.scrMap,toneMapped:!1}),this.scrMatStat=new Ie({map:this.scrStat,toneMapped:!1}),this.viewMat=new Ie({color:16777215,toneMapped:!1}),t==="base"?this.buildBase():this.buildStation()}add(t,e,n,s,r,a=this.scene){let o=new Et(t,e);return o.position.set(n,s,r),a.add(o),o}box(t,e,n,s,r,a,o,l=!1){let c=this.add(new Ft(t,e,n),s,r,a,o);return l&&this.obs.push({x0:r-t/2,x1:r+t/2,z0:o-n/2,z1:o+n/2}),c}room(t,e,n,s,r,a=[],o={}){var v;let l=n-t,c=s-e,h=this.add(new Ae(l,c),o.floor||this.M.floor,(t+n)/2,0,(e+s)/2);h.rotation.x=-Math.PI/2,(v=h.material.map.repeat)==null||v.set(l/4,c/4);let u=this.add(new Ae(l,c),this.M.ceil,(t+n)/2,r,(e+s)/2);u.rotation.x=Math.PI/2;let p=.2,d=m=>{let f=a.filter(R=>R.side===m).sort((R,w)=>R.at-w.at),y=m==="n"||m==="s",M=y?t:e,_=y?n:s,C=M,S=(R,w)=>{if(w-R<.01)return;let b=w-R,E=(R+w)/2,P;y?P=this.add(new Ft(b,r,p),this.M.wall,E,r/2,m==="n"?e:s):P=this.add(new Ft(p,r,b),this.M.wall,m==="w"?t:n,r/2,E),P.material=this.M.wall};for(let R of f){S(C,R.at-R.w/2);let w=r-2.4;if(w>.05&&(y?this.add(new Ft(R.w,w,p),this.M.wall,R.at,2.4+w/2,m==="n"?e:s):this.add(new Ft(p,w,R.w),this.M.wall,m==="w"?t:n,2.4+w/2,R.at)),y?this.add(new Ft(R.w+.2,.08,p+.06),this.M.glow,R.at,2.44,m==="n"?e:s):this.add(new Ft(p+.06,.08,R.w+.2),this.M.glow,m==="w"?t:n,2.44,R.at),C=R.at+R.w/2,y){let b=m==="n"?e:s;this.areas.push({x0:R.at-R.w/2,x1:R.at+R.w/2,z0:b-1.2,z1:b+1.2})}else{let b=m==="w"?t:n;this.areas.push({x0:b-1.2,x1:b+1.2,z0:R.at-R.w/2,z1:R.at+R.w/2})}}S(C,_)};["n","s","e","w"].forEach(d),this.areas.push({x0:t,x1:n,z0:e,z1:s});for(let m=t+2;m<n-1;m+=4)for(let f=e+2;f<s-1;f+=4){let y=this.add(new Ae(1.4,.6),this.M.light,m,r-.01,f);y.rotation.x=Math.PI/2}let g=new mi(16773856,10*(l*c)/60,Math.max(l,c)*1.6,1.5);g.position.set((t+n)/2,r-.5,(e+s)/2),this.scene.add(g)}label(t,e,n,s,r=0,a=.35){let o=ki(512,96,(c,h,u)=>{c.fillStyle="#16243f",c.fillRect(0,0,h,u),c.fillStyle="#4fc3ff",c.fillRect(0,u-8,h,8),c.fillStyle="#fff",c.font="700 54px Arial",c.textAlign="center",c.textBaseline="middle",c.fillText(t,h/2,u/2-2)}),l=this.add(new Ae(a*5.33,a),new Ie({map:o}),e,n,s);return l.rotation.y=r,l}buildBase(){let t=this.M;this.scene.add(new Rs(14674175,3814704,.6)),this.room(-10,-8,10,8,6,[{side:"s",at:0,w:2}]),this.label("MISSION CONTROL",0,5.2,7.85,Math.PI,.45),this.box(18.6,4.4,.25,t.dark,0,3.4,-7.8);let e=this.add(new Ae(8.4,3.9),this.viewMat,0,3.45,-7.66);this.add(new Ae(4.6,3.9),this.scrMatMap,-6.6,3.45,-7.66),this.add(new Ae(4.6,3.9),this.scrMatStat,6.6,3.45,-7.66),[{z:-3.5,n:5},{z:.2,n:6},{z:3.8,n:6}].forEach((l,c)=>{let h=l.n*2.1;for(let u=0;u<l.n;u++){let p=-h/2+1.05+u*2.1,d=l.z+Math.abs(p)*.06;this.box(2,.78,.9,t.desk,p,.39,d,!0),this.box(2.05,.06,.95,t.dark,p,.8,d);for(let g of[-.48,.48]){let v=this.add(new Ft(.85,.52,.05),t.dark,p+g,1.15,d-.25);v.rotation.x=-.12;let m=this.add(new Ae(.78,.46),(u+c+(g>0?1:0))%2?this.scrMatA:this.scrMatB,p+g,1.15,d-.22);m.rotation.x=-.12}this.chair(p,d+.85,0)}}),this.box(3.2,.9,1.1,t.desk,0,.45,6.4,!0),this.box(3.3,.06,1.15,t.blue,0,.92,6.4);let s=this.add(new Ae(1.4,.8),this.scrMatMap,0,1.45,6.1);s.rotation.x=-.25,this.hotspots.push({p:new T(0,1.2,5.4),r:2.2,key:"hs_plan",action:"plan"});let r=this.add(new Ae(7,3),this.viewMat,9.86,2.8,2.5);r.rotation.y=-Math.PI/2,this.add(new Ft(.1,3.2,7.2),t.dark,9.95,2.8,2.5),this.plant(-9,7),this.plant(9,7),this.room(-2,8,2,32,3.2,[{side:"n",at:0,w:2},{side:"w",at:13,w:1.8},{side:"e",at:12,w:1.8},{side:"e",at:25,w:1.8},{side:"w",at:27,w:1.8}]),this.label("QUARTERS",-1.85,2.75,13,Math.PI/2,.22),this.label("KITCHEN",1.85,2.75,12,-Math.PI/2,.22),this.label("DINING",1.85,2.75,25,-Math.PI/2,.22),this.label("SUIT UP \xB7 PAD",-1.85,2.75,27,Math.PI/2,.22),this.room(-12,9,-2,19,3.2,[{side:"e",at:13,w:1.8}],{floor:new dt({map:Mu("#5a4a3a","rgba(30,20,10,.4)",4),roughness:.8})});for(let l=0;l<3;l++)this.bunk(-11,10.5+l*3);for(let l=0;l<4;l++)this.box(.8,2.1,.6,t.steel,-4-l*.85,1.05,18.5,!0);this.box(1.6,.75,.8,t.wood,-6.5,.375,10,!0),this.hotspots.push({p:new T(-9.5,1,13.5),r:2.2,key:"hs_sleep",action:"sleep"}),this.room(2,9,12,18,3.2,[{side:"e",at:0,w:0},{side:"w",at:12,w:1.8}]),this.kitchen(),this.hotspots.push({p:new T(9,1,13.5),r:2.4,key:"hs_cook",action:"cook"}),this.room(2,20,12,30,3.2,[{side:"w",at:25,w:1.8}]);for(let[l,c]of[[5,23],[9,23],[5,27],[9,27]])this.table(l,c);let a=this.add(new Ae(8,2.2),this.viewMat,7,1.8,29.88);a.rotation.y=Math.PI,this.hotspots.push({p:new T(7,1,25),r:2.6,key:"hs_eat",action:"eat"}),this.room(-12,21,-2,32,3.2,[{side:"e",at:27,w:1.8}]);for(let l=0;l<5;l++)this.suitRack(-11.2,22.5+l*1.6);this.box(.2,2.4,1.6,t.orange,-11.9,1.2,30.5),this.label("LAUNCH PAD \u2192",-11.8,2.75,30.5,Math.PI/2,.26),this.hotspots.push({p:new T(-10.5,1,30.4),r:1.8,key:"hs_pad",action:"pad"});let o=(l,c,h,u,p,d,g)=>{let v=ki(256,360,(f,y,M)=>{let _=f.createLinearGradient(0,0,0,M);_.addColorStop(0,"#050b1a"),_.addColorStop(1,"#16243f"),f.fillStyle=_,f.fillRect(0,0,y,M);for(let S=0;S<80;S++)f.fillStyle=`rgba(255,255,255,${mn()*.8})`,f.fillRect(mn()*y,mn()*M*.75,1.5,1.5);let C=f.createRadialGradient(y*.42,M*.38,8,y/2,M*.42,90);C.addColorStop(0,c),C.addColorStop(1,h),f.fillStyle=C,f.beginPath(),f.arc(y/2,M*.42,80,0,7),f.fill(),u&&(f.strokeStyle="rgba(230,210,170,.8)",f.lineWidth=7,f.beginPath(),f.ellipse(y/2,M*.42,118,26,-.3,0,7),f.stroke()),f.fillStyle="#fff",f.font="800 30px Arial",f.textAlign="center",f.fillText(l,y/2,M-50),f.fillStyle="#4fc3ff",f.font="600 16px Arial",f.fillText("ORBIT VOYAGER PROGRAM",y/2,M-22)}),m=this.add(new Ae(.9,1.26),new dt({map:v,roughness:.6}),p,1.7,d);m.rotation.y=g,this.add(new Ft(.96,1.32,.03),t.dark,p-Math.sin(g)*.02,1.7,d-Math.cos(g)*.02).rotation.y=g};o("MOON","#e8e8e8","#5a5a5a",!1,-1.88,17,Math.PI/2),o("MARS","#ffb07a","#7a2a12",!1,1.88,17,-Math.PI/2),o("SATURN","#f5e2b0","#8a6a3a",!0,-1.88,21,Math.PI/2),o("EARTH","#7fc4ff","#0d3a7a",!1,1.88,21,-Math.PI/2),o("EUROPA","#f0e6d8","#8a5a3a",!1,11.88,23,-Math.PI/2),o("JUPITER","#f0d0a8","#8a5a32",!1,11.88,27,-Math.PI/2),this.add(new jn(.45,32),t.white,-9.88,4.6,-4).rotation.y=Math.PI/2,this.pos.set(0,1.65,4.6),this.yaw=0,this.pitch=-.05,this.gravity=!0}chair(t,e,n){let s=this.M,r=new Ct;r.position.set(t,0,e),r.rotation.y=n,this.scene.add(r),this.add(new Mt(.05,.05,.45,8),s.steel,0,.23,0,r),this.add(new Ft(.55,.1,.55),s.fabric,0,.5,0,r),this.add(new Ft(.55,.6,.08),s.fabric,0,.85,.26,r),this.add(new Mt(.3,.3,.04,5),s.dark,0,.03,0,r)}plant(t,e){this.add(new Mt(.3,.25,.6,12),this.M.white,t,.3,e);let n=new dt({color:3111482,roughness:.8});for(let s=0;s<6;s++)this.add(new ti(.2,1.1,6),n,t+Math.cos(s)*.12,1.1,e+Math.sin(s)*.12).rotation.set(Math.sin(s*2)*.4,0,Math.cos(s*3)*.4)}bunk(t,e){let n=this.M;this.box(2.1,.12,1,n.steel,t+1.05,.45,e,!0),this.box(2,.18,.92,n.white,t+1.05,.6,e),this.box(2.1,.12,1,n.steel,t+1.05,1.75,e),this.box(2,.18,.92,n.white,t+1.05,1.9,e),this.box(1.2,.08,.9,n.blue,t+1.4,.73,e),this.box(1.2,.08,.9,n.red,t+1.4,2.03,e),this.box(.4,.12,.6,n.white,t+.3,.75,e),this.box(.4,.12,.6,n.white,t+.3,2.05,e);for(let s of[.02,2.08])for(let r of[-.48,.48])this.box(.06,2.2,.06,n.steel,t+s,1.1,e+r)}kitchen(){let t=this.M;this.box(8,.9,.7,t.white,7.5,.45,9.45,!0),this.box(8,.05,.75,t.dark,7.5,.92,9.45),this.box(8,.8,.4,t.white,7.5,2.2,9.3),this.box(.9,2,.75,t.steel,11.4,1,10.2,!0),this.box(.04,.6,.04,t.dark,11,1.2,10.6);for(let n=0;n<4;n++){let s=this.add(new Mt(.13,.13,.02,16),t.dark,4.6+n%2*.4,.96,9.3+Math.floor(n/2)*.32)}this.box(.5,.4,.35,t.dark,6.5,1.14,9.35),this.box(.6,.12,.45,t.steel,9,.9,9.4),this.box(3,.9,1.2,t.wood,7.5,.45,14,!0);for(let n=0;n<3;n++)this.add(new Mt(.2,.18,.7,12),t.dark,6.5+n,.35,15.1);this.add(new ce(.25,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),t.white,7.5,1.1,14);let e=[14038060,15905076,7126842];for(let n=0;n<5;n++)this.add(new ce(.07,10,8),new dt({color:e[n%3],roughness:.5}),7.4+n%3*.08,1.02,13.95+n%2*.08)}table(t,e){let n=this.M;this.box(1.8,.06,1,n.wood,t,.76,e,!0),this.add(new Mt(.06,.08,.74,8),n.steel,t,.37,e);for(let[s,r,a]of[[-.5,.75,0],[.5,.75,0],[-.5,-.75,Math.PI],[.5,-.75,Math.PI]])this.chair(t+s,e+r,a);for(let s of[-.5,.5])this.add(new Mt(.14,.12,.03,16),n.white,t+s,.8,e+.25),this.add(new Mt(.04,.035,.12,10),n.blue,t+s+.2,.85,e+.15)}suitRack(t,e){let n=this.M,s=new Ct;s.position.set(t,0,e),this.scene.add(s),this.add(new Qn(.25,.6,4,10),n.white,0,1.35,0,s),this.add(new ce(.2,16,12),n.white,0,1.95,0,s);let r=this.add(new ce(.17,16,10,-1.2,2.4,.7,1.4),new dt({color:16762475,metalness:1,roughness:.08}),.05,1.96,0,s);r.rotation.y=Math.PI/2;for(let a of[-1,1])this.add(new Qn(.08,.5,4,8),n.white,0,1.3,a*.32,s),this.add(new Qn(.1,.6,4,8),n.white,0,.6,a*.13,s);this.add(new Ft(.3,.6,.45),n.white,-.25,1.4,0,s),this.obs.push({x0:t-.4,x1:t+.4,z0:e-.5,z1:e+.5})}buildStation(){let t=this.M;this.scene.add(new Rs(15397631,5922920,1)),this.boxes=[];let e=1.1,n=(l,c,h,u={})=>{let p=c-l,d=(l+c)/2,g=u.h||e;this.boxes.push({min:new T(l,-g,-g),max:new T(c,g,g)});let v=[t.rack,t.rack,u.floorMat||t.rack,t.rack];[[0,g,0,Math.PI/2,0],[0,-g,0,-Math.PI/2,0],[0,0,g,0,Math.PI],[0,0,-g,0,0]].forEach(([,y,M,_,C],S)=>{var w;let R=this.add(new Ae(p,g*2),v[S],d,y,M);R.rotation.set(_,C,0),S<2&&R.rotation.set(_,0,0),(w=R.material.map.repeat)==null||w.set(p/2.2,1)});for(let[y,M]of[[g-.05,g-.05],[g-.05,-g+.05]])this.add(new Ft(p-.4,.05,.12),t.light,d,y,M*.92);for(let[y,M]of[[-g+.25,g-.08],[g-.25,-g+.08]])this.add(new Ft(p-1,.04,.04),t.yellow,d,y,M);let f=new mi(16054527,10*p/6,p*1.3,1.6);f.position.set(d,.3,0),this.scene.add(f),h&&this.label(h,d,g-.3,-g+.02,0,.18);for(let y of[l,c]){let M=this.add(new Bn(.75,.06,8,24),t.steel,y,0,0);M.rotation.y=Math.PI/2}};n(11.5,19.2,"DOCKING NODE"),n(1.2,11.5,"LABORATORY"),n(-3.4,1.2,"NODE 1",{h:1.3}),n(-12.5,-3.4,"GALLEY"),n(-18.5,-12.5,"SERVICE");let s=(l,c,h)=>{let u=(l+c)/2,p=Math.abs(c-l),d=Math.min(l,c),g=Math.max(l,c);this.boxes.push({min:new T(-1.2-e,-e,d),max:new T(-1.2+e,e,g)}),[[-1.2,e,u,Math.PI/2,0],[-1.2,-e,u,-Math.PI/2,0],[-1.2+e,0,u,0,-Math.PI/2],[-1.2-e,0,u,0,Math.PI/2]].forEach(([f,y,M,_,C],S)=>{let R=this.add(new Ae(S<2?e*2:p,S<2?p:e*2),t.rack,f,y,M);R.rotation.set(_,C,0),S<2&&(R.rotation.set(_,0,0),R.rotation.z=Math.PI/2,R.scale.set(p/(e*2),e*2/p,1))}),this.add(new Ft(.12,.05,p-.4),t.light,-1.2,e-.05,u);let m=new mi(16054527,10,p*1.4,1.6);m.position.set(-1.2,.3,u),this.scene.add(m),this.label(h,-1.2+e-.02,e-.3,u,-Math.PI/2,.18)};s(1.3,8.8,"CREW QUARTERS"),s(-1.3,-8.8,"EXERCISE"),this.boxes.push({min:new T(-2.1,-3.3,-.9),max:new T(-.3,-1.2,.9)});let r=this.add(new Mt(1,1.3,2.1,7,1,!0),t.rack,-1.2,-2.25,0);r.material=t.white,r.material.side=pe;let a=this.add(new jn(.85,32),this.viewMat,-1.2,-3.32,0);a.rotation.x=-Math.PI/2;for(let l=0;l<7;l++){let c=l/7*Math.PI*2+.2;this.add(new Ae(.7,.9),this.viewMat,-1.2+Math.cos(c)*1.08,-2.5,Math.sin(c)*1.08).lookAt(-1.2+Math.cos(c)*3,-3.4,Math.sin(c)*3)}this.label("CUPOLA",-1.2,-1.45,.92,Math.PI,.14);for(let l=2;l<11;l+=2.5){let c=this.add(new Ft(.45,.03,.32),t.dark,l,-.2,-1);c.rotation.x=.2;let h=this.add(new Ae(.42,.27),this.scrMatA,l,-.05,-1.07);h.rotation.x=.1}this.box(1.2,.8,.5,t.glass,6,0,.85),this.box(1.2,.05,.8,t.steel,-8,-.75,0),this.add(new Mt(.03,.03,.35,8),t.steel,-8,-.93,0);for(let l=0;l<6;l++){let c=this.add(new Ft(.16,.04,.12),[t.orange,t.blue,t.red][l%3],-8.4+l%3*.3,-.7,-.2+Math.floor(l/3)*.3);c.rotation.y=mn()}this.box(.6,.4,.4,t.steel,-6,.5,-.9),this.hotspots.push({p:new T(-8,0,0),r:1.6,key:"hs_eat",action:"eat"}),this.floaters=[];for(let l=0;l<5;l++){let c=this.add(new Ft(.12,.05,.09),[t.orange,t.blue,t.red,t.yellow,t.white][l],-7-l*.6,.3+mn()*.4,-.3+mn()*.6);this.floaters.push({m:c,ph:mn()*6})}for(let l=0;l<4;l++){let c=2.4+l*1.6;this.box(.05,2,1.4,t.white,-1.2+1,0,c);let h=this.add(new Qn(.28,1.1,4,10),t.blue,-1.2+.8,0,c);h.rotation.z=0}this.hotspots.push({p:new T(-1.2,0,5),r:1.8,key:"hs_sleep",action:"sleep"}),this.box(1.6,.12,.7,t.dark,-1.2,-1,-4),this.box(.5,.6,.3,t.dark,-1.2,-.75,-6.5);let o=this.add(new Mt(.72,.72,.1,32),t.steel,19.15,0,0);o.rotation.z=Math.PI/2,this.add(new Mt(.12,.12,.2,12),t.yellow,19.05,.3,0).rotation.z=Math.PI/2,this.label("TO SHIP",18.4,.8,1.08,Math.PI,.18),this.hotspots.push({p:new T(18.4,0,0),r:1.6,key:"hs_ship",action:"ship"}),this.pos.set(17.5,0,0),this.yaw=Math.PI/2,this.pitch=0,this.gravity=!1}valid(t){if(this.kind==="base"){let n=!1;for(let s of this.areas)if(t.x>=s.x0+.32&&t.x<=s.x1-.32&&t.z>=s.z0+.32&&t.z<=s.z1-.32){n=!0;break}if(!n)return!1;for(let s of this.obs)if(t.x>s.x0-.32&&t.x<s.x1+.32&&t.z>s.z0-.32&&t.z<s.z1+.32)return!1;return!0}for(let n of this.boxes)if(t.x>=n.min.x+.32&&t.x<=n.max.x-.32&&t.y>=n.min.y+.32&&t.y<=n.max.y-.32&&t.z>=n.min.z+.32&&t.z<=n.max.z-.32)return!0;return!1}update(t,e){this.time+=t;let n=new T(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),s=new T(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),r=new T(Math.cos(this.yaw),0,-Math.sin(this.yaw)),a=new T;if(this.gravity){a.addScaledVector(s,-e.y*3.2).addScaledVector(r,e.x*3.2),this.bob=(this.bob||0)+a.length()*t*2.2;let c=a.multiplyScalar(t),h=u=>{let p=this.pos.clone().add(u);return this.valid(p)?(this.pos.copy(p),!0):!1};h(c)||(h(new T(c.x,0,0)),h(new T(0,0,c.z))),this.pos.y=1.65+Math.sin(this.bob*3)*.03}else{let c=new T(0,1,0),h=new T().addScaledVector(n,-e.y*2.2).addScaledVector(r,e.x*2.2).addScaledVector(c,(e.up-e.down)*2.2);this.vel.addScaledVector(h,t).multiplyScalar(Math.exp(-t*1.4));let u=this.vel.clone().multiplyScalar(t);for(let p of["x","y","z"]){let d=this.pos.clone();d[p]+=u[p],this.valid(d)?this.pos.copy(d):this.vel[p]*=-.3}for(let p of this.floaters||[])p.m.rotation.x+=t*.3,p.m.rotation.y+=t*.2,p.m.position.y+=Math.sin(this.time*.5+p.ph)*t*.03}this.camera.position.copy(this.pos),this.camera.lookAt(this.pos.clone().add(n));let o=null,l=1e9;for(let c of this.hotspots){let h=c.p.distanceTo(this.pos);h<c.r&&h<l&&(l=h,o=c)}return o}drawScreens(t){let e=t.veh,n=t.t,s=(r,a)=>{let o=r.userData.canvas,l=o.getContext("2d"),c=o.width,h=o.height;l.fillStyle="#04101e",l.fillRect(0,0,c,h),l.strokeStyle="rgba(79,195,255,.25)",l.lineWidth=1;for(let u=0;u<10;u++)l.beginPath(),l.moveTo(0,u*h/10),l.lineTo(c,u*h/10),l.stroke();l.strokeStyle=a?"#7ee787":"#4fc3ff",l.lineWidth=3,l.beginPath();for(let u=0;u<=100;u++){let p=h*.55+Math.sin(u*.2+this.time*(a?2:1.3))*30*Math.sin(u*.05+a)+Math.sin(u*.9+this.time*3)*6;u?l.lineTo(u*c/100,p):l.moveTo(0,p)}l.stroke(),l.fillStyle="#9fd8ff",l.font="700 26px monospace",l.fillText(a?"GUIDANCE \xB7 NAV":"PROPULSION \xB7 EECOM",16,36),l.fillStyle="#ffd54f",l.font="700 22px monospace",l.fillText(`T+ ${Math.floor(n)} s`,16,h-20),l.fillText(`\u0394v ${Math.round(e.deltaV())}`,c-200,h-20),r.needsUpdate=!0};s(this.scrA,0),s(this.scrB,1);{let r=this.scrMap.userData.canvas,a=r.getContext("2d"),o=r.width,l=r.height;a.fillStyle="#020812",a.fillRect(0,0,o,l),a.fillStyle="#4fc3ff",a.font="700 34px Arial",a.fillText(Q("ssMap"),24,48);let c=o/2,h=l/2+20,u=p=>Math.pow(p/136e8,.42)*120;a.fillStyle="#ffd27a",a.beginPath(),a.arc(c,h,14,0,7),a.fill();for(let p of Pn){if(!p.parentBody||p.parentBody.id!=="sun")continue;let d=u(p.a);a.strokeStyle="rgba(160,200,255,.25)",a.lineWidth=2,a.beginPath(),a.arc(c,h,d,0,7),a.stroke();let g=ge(p,n),v=Math.atan2(-g.z,g.x),m=c+Math.cos(v)*d,f=h-Math.sin(v)*d;a.fillStyle="#dfeaff",a.beginPath(),a.arc(m,f,6,0,7),a.fill(),a.font="600 20px Arial",a.fillText(Q(p.id),m+9,f-8)}this.scrMap.needsUpdate=!0}{let r=this.scrStat.userData.canvas,a=r.getContext("2d"),o=r.width,l=r.height;a.fillStyle="#020812",a.fillRect(0,0,o,l),a.fillStyle="#7ee787",a.font="700 34px Arial",a.fillText(Q("missionStatus"),24,48),a.fillStyle="#dfeaff",a.font="600 28px Arial";let c=t.plan;[`${Q("destination")}: ${c?Q(c.station?"station":c.target):"\u2014"}`,`${Q("landing")}: ${c&&c.land?c.site?Q("siteChosen"):Q("auto"):"\u2014"}`,`${Q("vehicle")}: ORBIT VOYAGER \xB7 OV-1`,`\u0394v: ${Math.round(e.deltaV())} m/s`,`${Q("time")}: ${Math.floor(n/86400)}d ${new Date(n%86400*1e3).toISOString().substr(11,8)}`,`${Q("weather")}: GO \xB7 ${Q("range")}: GO`].forEach((u,p)=>a.fillText(tn(u),30,110+p*62)),a.fillStyle=Math.floor(this.time*2)%2?"#ffd54f":"#ff8a5c",a.font="800 40px Arial",a.fillText(Q("readyForLaunch"),30,l-40),this.scrStat.needsUpdate=!0}}};var pl=class extends Fn{constructor(){super();let t=new Ft;t.deleteAttribute("uv");let e=new dt({side:ke}),n=new dt,s=new mi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Et(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Et(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Et(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Et(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Et(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Et(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Et(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let p=new Et(t,Lr(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let d=new Et(t,Lr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Et(t,Lr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Et(t,Lr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Et(t,Lr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Et(t,Lr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Lr(i){let t=new Ie;return t.color.setScalar(i),t}var ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V_=new is(-1,1,1,-1,0,1),bu=class extends le{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},G_=new bu,us=class{constructor(t){this._mesh=new Et(G_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Is=class extends In{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=rs.clone(t.uniforms),this.material=new re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ma=class extends In{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},gl=class extends In{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Is(ml),this.copyPass.material.blending=hi,this.clock=new Go}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ma!==void 0&&(a instanceof Ma?n=!0:a instanceof gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xl=class extends In{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Rt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var lp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Dr=class i extends In{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new an(r,a,{type:Sn});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new an(r,a,{type:Sn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=lp;this.highPassUniforms=rs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new re({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ml;this.copyUniforms=rs.clone(h.uniforms),this.blendMaterial=new re({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Rt,this.oldClearAlpha=1,this.basic=new Ie,this.fsQuad=new us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Dr.BlurDirectionX=new ot(1,0);Dr.BlurDirectionY=new ot(0,1);var cp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var yl=class extends In{constructor(){super();let t=cp;this.uniforms=rs.clone(t.uniforms),this.material=new Ho({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $=i=>document.getElementById(i),hp=136e8,Se=Object.assign({gfx:"high",sound:!0,music:!0,fuel:"realistic",flag:"bd"},Cl("ov_settings")||{});Se.v2||(Se.v2=1,Se.gfx==="medium"&&(Se.gfx="high"));function Cl(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}function La(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}var ri=Object.assign({bodies:{},flags:[]},Cl("ov_log")||{}),W_=$("gl"),He=new Po({canvas:W_,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});He.outputColorSpace=ie;He.toneMapping=pa;He.toneMappingExposure=1;He.shadowMap.enabled=!0;He.shadowMap.type=Hh;He.autoClear=!1;var fe=new Fn;fe.background=new Rt(0);var Be=new We(60,1,.25,3e13);fe.add(Be);var q_=new an(1,1,{type:Sn,samples:4}),Gn=new vl(He,q_),Sl=new xl(fe,Be);Gn.addPass(Sl);Gn.addPass(new Is({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec4(0.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 60.0), 1.0); }"}));var Uu=new Dr(new ot(512,256),.5,.6,1.5);Gn.addPass(Uu);Gn.addPass(new yl);var Mp=new Is({uniforms:{tDiffuse:{value:null},uSat:{value:1.12},uCon:{value:1.06},uVig:{value:.28}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uSat, uCon, uVig; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat); c = (c - 0.5) * uCon + 0.5;
      vec2 d = vUv - 0.5; c *= 1.0 - uVig * dot(d, d) * 1.6;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }`});Gn.addPass(Mp);function up(i,t){Sl.scene=i,Sl.camera=t,Gn.render()}var gn=new Vo(16777215,3);gn.castShadow=!0;gn.shadow.bias=-4e-4;gn.shadow.normalBias=.05;fe.add(gn);fe.add(gn.target);var Ea=new Rs(8952251,4469538,.3);fe.add(Ea);var dp={low:{pr:.8,sh:0,msaa:0,sky:6,terr:.7,bloom:!1,grade:!1,aniso:2},medium:{pr:1.25,sh:1024,msaa:2,sky:9,terr:1,bloom:!0,grade:!0,aniso:4},high:{pr:1.75,sh:2048,msaa:4,sky:12,terr:1.35,bloom:!0,grade:!0,aniso:8},ultra:{pr:2.6,sh:4096,msaa:4,sky:16,terr:1.8,bloom:!0,grade:!0,aniso:16}};function bp(){return dp[Se.gfx]||dp.high}function Ep(){let i=window.devicePixelRatio||1,t=bp();He.setPixelRatio(Math.min(i,t.pr)),t.sh&&gn.shadow.mapSize.set(t.sh,t.sh),gn.shadow.map&&(gn.shadow.map.dispose(),gn.shadow.map=null),gn.castShadow=t.sh>0,gn.shadow.radius=3,Uu.enabled=t.bloom,Mp.enabled=t.grade;for(let n of[Gn.renderTarget1,Gn.renderTarget2])n.samples!==t.msaa&&(n.samples=t.msaa,n.dispose());let e=Math.min(t.aniso,He.capabilities.getMaxAnisotropy());for(let n of[nl(),vu()])n.anisotropy=e,n.needsUpdate=!0;for(let n of Fu||[])n.sky&&(n.sky.material.uniforms.uSamples.value=t.sky),n.terrain&&n.terrain.setUltra(Se.gfx==="ultra");wl&&wl.setPixelRatio(He.getPixelRatio()),Nu()}function Nu(){let i=window.innerWidth,t=window.innerHeight;He.setSize(i,t,!1),typeof Gn<"u"&&(Gn.setPixelRatio(He.getPixelRatio()),Gn.setSize(i,t)),Be.aspect=i/t,Be.updateProjectionMatrix()}window.addEventListener("resize",Nu);var Sp=new xr(He);function _l(i,t,e){let n=new Fn,s=new re({side:ke,uniforms:{a:{value:new Rt(i)},b:{value:new Rt(t)},c:{value:new Rt(e)}},vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 a,b,c; varying vec3 p; void main(){ float y=p.y; vec3 col = y>0.0 ? mix(b,a,pow(y,0.5)) : mix(b,c,pow(-y,0.4)); gl_FragColor=vec4(col,1.0);}"});return n.add(new Et(new ce(10,32,16),s)),Sp.fromScene(n,.02).texture}var wp={day:_l(6000600,14214901,6116422),space:_l(131846,724242,131587),mars:_l(13214332,15255968,7030320),dusk:_l(2373214,15968357,2958366)};fe.environment=wp.space;var Fu=Pn.map(i=>new el(i,fe)),Da={};for(let i of Fu)Da[i.body.id]=i;var wl=new sl(fe),hn=new ya;fe.add(hn.root);var Nr=new rl;fe.add(Nr.group);var Dn=new al(fe),ds=new ol;ds.root.visible=!1;fe.add(ds.root);var Ta=new ll;fe.add(Ta.group);var Fr=new il;fe.add(Fr.group);var Tp=new cl,Ap=new Fn,X_=new is(-1,1,1,-1,0,1),Rp=[];{let i=(n,s,r=!1)=>{let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,0,64,64,64);r?(l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(.78,"rgba(0,0,0,0)"),l.addColorStop(.88,s),l.addColorStop(1,"rgba(0,0,0,0)")):(l.addColorStop(0,n),l.addColorStop(.35,s),l.addColorStop(1,"rgba(0,0,0,0)")),o.fillStyle=l,o.fillRect(0,0,128,128);let c=new Oe(a);return c.colorSpace=ie,c},t=(()=>{let n=document.createElement("canvas");n.width=256,n.height=32;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,256,0);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.5,"rgba(255,240,220,0.9)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,12,256,8);let a=new Oe(n);return a.colorSpace=ie,a})(),e=[[i("rgba(255,250,240,1)","rgba(255,220,170,.35)"),0,.42,1],[t,0,1.1,.6,.06],[i("rgba(140,190,255,.35)","rgba(90,140,255,.12)"),.35,.09,.8],[i("rgba(255,200,120,.3)","rgba(255,160,80,.1)"),.6,.05,.8],[i("rgba(0,0,0,0)","rgba(140,255,200,.18)",!0),.85,.22,.7],[i("rgba(255,140,220,.25)","rgba(200,90,255,.08)"),1.2,.13,.7],[i("rgba(120,200,255,.3)","rgba(80,160,255,.1)"),1.55,.07,.7]];for(let[n,s,r,a,o]of e){let l=new Et(new Ae(1,1),new Ie({map:n,transparent:!0,blending:sn,depthTest:!1,depthWrite:!1,opacity:a,toneMapped:!1}));l.userData={k:s,size:r,op:a,sy:o||1},Ap.add(l),Rp.push(l)}}var ba=0;function Y_(i){let t=0,e=0,n=0;if(L.mode!=="menu"&&L.mode!=="interior"&&L.view!=="map"||L.mode==="menu"){let r=x.sub({x:0,y:0,z:0},de),a=new T(r.x,r.y,r.z).project(Be);if(a.z<1&&Math.abs(a.x)<1.15&&Math.abs(a.y)<1.15){t=1,e=a.x,n=a.y;let o=x.norm(r);for(let l of Pn){if(l.type==="star")continue;let c=x.sub(ge(l,L.t),de),h=x.dot(c,o);if(h<=0)continue;let u=x.sub(x.scale(o,h),c);if(x.len2(u)<l.R*l.R*.995){t=0;break}}t*=1-Math.min(1,Math.hypot(e,n)*.55)}}ba+=(t-ba)*Math.min(1,i*8);let s=window.innerWidth/window.innerHeight;for(let r of Rp){let a=r.userData;r.visible=ba>.01,r.position.set(e-e*a.k*2,n-n*a.k*2,0),r.scale.set(a.size/s*2,a.size*2*a.sy,1),r.material.opacity=a.op*ba*.8}return ba>.01}var ut=new hl;ut.enabled=Se.sound;ut.musicOn=Se.music;var bl=[],Us=[],Pl=new Ct;fe.add(Pl);var Ds=Xf();fe.add(Ds);var $_=Sp.fromScene(new pl,.04).texture,Ca=new an(768,432,{type:Sn});Ca.texture.colorSpace=ie;var Vi=new Ct;{let i=new Et(new Mt(1.2,1.2,600,16,1,!0),new Ie({color:5227519,transparent:!0,opacity:.35,blending:sn,depthWrite:!1,side:pe}));i.position.y=300,Vi.add(i);let t=new Et(new br(6,9,48),new Ie({color:5227519,transparent:!0,opacity:.6,blending:sn,depthWrite:!1,side:pe}));t.rotation.x=-Math.PI/2,t.position.y=1,Vi.add(t),Vi.visible=!1,fe.add(Vi)}var Ns=new fi(new Kn({map:(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d");t.strokeStyle="#ffd54f",t.lineWidth=6,t.beginPath(),t.arc(32,32,20,0,7),t.stroke(),t.fillStyle="#ffd54f",t.beginPath(),t.arc(32,32,7,0,7),t.fill();let e=new Oe(i);return e.colorSpace=ie,e})(),depthTest:!1,transparent:!0}));Ns.visible=!1;Ns.renderOrder=50;fe.add(Ns);Ep();var L={t:0,warp:1,warpEff:1,veh:new ls,mode:"menu",view:"flight",paused:!1,countdown:null,sas:"hold",joy:{x:0,y:0,on:!1},roll:0,throttleUI:0,launched:!1,failed:!1,notify(i,t){Ye(Q(i,t))},startCountdown(){this.countdown===null&&this.veh.onPad&&!this.veh.parts.core.lit&&(this.countdown=10,this.lastBeep=11)},visit(i,t){Tl(i,t)},manualControl(i){Q_(i)},afterStep(){let i=this.veh;i.nearStation=i.body===Ve.body&&!i.docked&&x.dist(i.r,yi(this.t))<5e3,j_()},plan:null,interior:null,dock(){let i=this.veh;i.docked=!0,i.rcs=null,i.throttle=0,this.syncDocked(),ut.clunk(),Tl("station","visited"),Fs()},syncDocked(){let i=this.veh,t=this.t,e=x.norm(yn(t));i.q.setFromUnitVectors(new T(0,1,0),new T(-e.x,-e.y,-e.z)),i.r=x.add(va(t),x.scale(e,i.stackHeight()+.3)),i.v=yn(t),i.gforce=0},undock(){let i=this.veh;i.docked&&(i.docked=!1,i.v=x.add(yn(this.t),x.scale(x.norm(yn(this.t)),.6)),Ye(Q("undocked")),ut.clunk())}};L.ap=new cs(L);L.veh.unlimitedFuel=Se.fuel==="unlimited";function Tl(i,t){let e=ri.bodies[i]||(ri.bodies[i]={visited:!1,orbit:!1,landed:!1,samples:0}),n=e[t];return t==="samples"?e.samples++:e[t]=!0,t==="visited"&&!n&&(e.visited=!0),(t==="landed"||t==="orbit")&&(e.visited=!0),La("ov_log",ri),!n}var ft={mode:"free",yaw:2.4,pitch:.12,dist:120,mapYaw:.5,mapPitch:.6,mapDist:4e6,mapFocus:null,selected:null},de={x:0,y:0,z:0};function Gi(i){let t=x.norm(i),e=x.sub({x:0,y:1,z:0},x.scale(t,t.y));x.len(e)<1e-6&&(e=x.sub({x:1,y:0,z:0},x.scale(t,t.x))),e=x.norm(e);let n=x.norm(x.cross(e,t));return{U:t,N:e,E:n}}function Z_(){let i=L.veh,t=i.forward(),e=Math.max(i.stackHeight(),4),n=ge(i.body,L.t);return x.add(x.add(n,i.r),x.scale(t,e*.45))}var Br=$("touch"),bi=new Map,Or=null;Br.addEventListener("pointerdown",i=>{if(ut.init(),bi.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t0:performance.now()}),Br.setPointerCapture(i.pointerId),bi.size===2){let[t,e]=[...bi.values()];Or={d:Math.hypot(t.x-e.x,t.y-e.y),dist:L.view==="map"?ft.mapDist:ft.dist}}});Br.addEventListener("pointermove",i=>{let t=bi.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,bi.size===1){if(L.mode==="interior"&&L.view!=="map"&&L.interior){let r=L.interior;r.yaw-=e*.005,r.pitch=Math.max(-1.45,Math.min(1.45,r.pitch-n*.005));return}L.view==="map"?(ft.mapYaw-=e*.006,ft.mapPitch=Math.max(-1.45,Math.min(1.45,ft.mapPitch+n*.006))):(ft.yaw-=e*.006,ft.pitch=Math.max(-1.4,Math.min(1.45,ft.pitch+n*.006)))}else if(bi.size===2&&Or){let[s,r]=[...bi.values()],a=Math.hypot(s.x-r.x,s.y-r.y),o=Or.d/Math.max(a,1);L.view==="map"?ft.mapDist=Math.max(Ip(),Math.min(4e12,Or.dist*o)):ft.dist=Math.max(Pp(),Math.min(2e7,Or.dist*o))}});var Cp=i=>{let t=bi.get(i.pointerId);t&&L.view==="map"&&L.sitePick&&Math.hypot(t.x-t.x0,t.y-t.y0)<10&&performance.now()-t.t0<500&&J_(i.clientX,i.clientY),bi.delete(i.pointerId),bi.size<2&&(Or=null)};function J_(i,t){let e=L.sitePick.body,n=new ot(i/window.innerWidth*2-1,-(t/window.innerHeight)*2+1),s=new Wo;s.setFromCamera(n,Be);let r=x.sub(ge(e,L.t),de),a=s.ray.direction,o=r.x*a.x+r.y*a.y+r.z*a.z,l=x.sub({x:a.x*o,y:a.y*o,z:a.z*o},r),c=x.len2(l);if(o<0||c>e.R*e.R)return;let h=Math.sqrt(e.R*e.R-c),u={x:a.x*(o-h),y:a.y*(o-h),z:a.z*(o-h)},p=x.norm(x.sub(u,r));if(Math.abs(p.y)>.87){Ye("\xB1 60\xB0");return}L.sitePick.site=p,ut.click(),Vp()}Br.addEventListener("pointerup",Cp);Br.addEventListener("pointercancel",Cp);Br.addEventListener("wheel",i=>{let t=Math.exp(i.deltaY*.0015);L.view==="map"?ft.mapDist=Math.max(Ip(),Math.min(4e12,ft.mapDist*t)):ft.dist=Math.max(Pp(),Math.min(2e7,ft.dist*t))},{passive:!0});function Pp(){return L.mode==="eva"?3:8}function Ip(){return(ft.mapFocus||L.veh.body).R*1.6}function Ou(i,t){let e=i.querySelector(".stick"),n=null,s=a=>{let o=i.getBoundingClientRect(),l=(a.clientX-(o.left+o.width/2))/(o.width/2),c=(a.clientY-(o.top+o.height/2))/(o.height/2),h=Math.hypot(l,c);h>1&&(l/=h,c/=h),e.style.transform=`translate(${l*75}%, ${c*75}%)`,t(l,c,!0)};i.addEventListener("pointerdown",a=>{ut.init(),n=a.pointerId,i.setPointerCapture(n),s(a)}),i.addEventListener("pointermove",a=>{a.pointerId===n&&s(a)});let r=a=>{a.pointerId===n&&(n=null,e.style.transform="",t(0,0,!1))};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}Ou($("joy"),(i,t,e)=>{L.joy={x:i,y:t,on:e}});var Aa={x:0,y:0,on:!1};Ou($("evaJoy"),(i,t,e)=>{Aa.x=i,Aa.y=t,Aa.on=e});function Il(i,t,e){i.addEventListener("pointerdown",s=>{ut.init(),i.classList.add("down"),t(),i.setPointerCapture(s.pointerId)});let n=()=>{i.classList.remove("down"),e&&e()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}Il($("rollL"),()=>{L.roll=-1},()=>{L.roll=0});Il($("rollR"),()=>{L.roll=1},()=>{L.roll=0});(()=>{let i=$("thr"),t=null,e=n=>{let s=i.getBoundingClientRect(),r=1-(n.clientY-s.top)/s.height;Bu(Math.max(0,Math.min(1,r)))};i.addEventListener("pointerdown",n=>{ut.init(),t=n.pointerId,i.setPointerCapture(t),e(n)}),i.addEventListener("pointermove",n=>{n.pointerId===t&&e(n)}),i.addEventListener("pointerup",()=>{t=null})})();function Bu(i){L.throttleUI=i,!L.ap.active()&&(L.veh.throttle=L.veh.onPad&&!L.veh.parts.core.lit?0:i)}$("thrCut").onclick=()=>{ut.click(),L.ap.active()&&L.ap.stop(),Bu(0)};$("thrFull").onclick=()=>{ut.click(),Bu(1)};$("stageBtn").onclick=()=>{ut.init(),ut.click();let i=L.veh;if(!L.failed){if(i.onPad&&!i.parts.core.lit){L.startCountdown();return}i.stage()}};$("wUp").onclick=()=>{ut.click();let i=_i.indexOf(L.warp);L.warp=_i[Math.min(_i.length-1,i+1)]};$("wDown").onclick=()=>{ut.click();let i=_i.indexOf(L.warp);L.warp=_i[Math.max(0,i-1)]};$("bCam").onclick=()=>{ut.click();let i=["free","chase","onboard"];ft.mode=i[(i.indexOf(ft.mode)+1)%3],Ye(Q("cam_"+ft.mode)),ft.mode==="free"&&(ft.dist=Math.max(ft.dist,60))};$("bMap").onclick=()=>{ut.click(),Wi()};$("mapClose").onclick=()=>{ut.click(),L.sitePick?Du():Wi(!1)};$("bPause").onclick=()=>{ut.click(),Pa()};$("bPause2").onclick=()=>{ut.click(),Pa()};$("bAP").onclick=()=>{ut.click(),cM()};var K_=["hold","pro","retro","up","down","off"];function Ua(){let i=$("sas");i.innerHTML="";for(let e of K_){let n={hold:"\u25C9",pro:"\u2295",retro:"\u2297",up:"\u21E1",down:"\u21E3",off:"\u25CB"}[e],s=document.createElement("button");s.className="btn"+(L.sas===e?" on":""),s.innerHTML=`<b>${n}</b>`,s.title=Q("sas_"+e),s.onclick=()=>{ut.click(),L.sas=e,L.ap.active()&&e!=="hold"&&L.ap.stop(),Ua()},i.appendChild(s)}let t=document.createElement("span");t.className="saslab",t.textContent=Q("sas_"+L.sas),i.appendChild(t)}function Ye(i,t=""){let e=document.createElement("div");e.className="toast glass "+t,e.textContent=i;let n=$("toasts");for(n.appendChild(e);n.children.length>3;)n.firstChild.remove();setTimeout(()=>e.remove(),3800)}function Sa(i){if(!isFinite(i))return"\u221E";let t=Math.abs(i),e;return t<1e4?e=`${i.toFixed(0)} ${Q("m")}`:t<1e7?e=`${(i/1e3).toFixed(1)} ${Q("km")}`:t<1e10?e=`${(i/1e6).toFixed(2)} ${Q("Mm")}`:e=`${(i/1e9).toFixed(2)} ${Q("Gm")}`,tn(e)}function Eu(i){return tn(`${Math.abs(i)<100?i.toFixed(1):i.toFixed(0)} ${Q("ms")}`)}function fp(i){if(!isFinite(i))return"\u2014";i=Math.max(0,i);let t=Math.floor(i/86400),e=Math.floor(i%86400/3600),n=Math.floor(i%3600/60),s=Math.floor(i%60),r=a=>String(a).padStart(2,"0");return tn(t>0?`${t}${Q("days")} ${r(e)}:${r(n)}:${r(s)}`:`${r(e)}:${r(n)}:${r(s)}`)}function Q_(i){let t=L.veh;if(L.mode!=="flight"||t.landed&&!t.engineLit())return;let e=L.joy;if(e.on||L.roll){t.rotateBy(e.y*.7,-e.x*.7,L.roll*.7,i),L.sas!=="hold"&&L.sas!=="off"&&(L.sas="hold",Ua());return}let n=t.v,s=t.up(),r=null;x.len(n)>1&&(L.sas==="pro"?r=x.norm(n):L.sas==="retro"&&(r=x.scale(x.norm(n),-1))),L.sas==="up"?r=s:L.sas==="down"&&(r=x.scale(s,-1)),r&&t.rotateToward(r,i,.8)}function j_(){let t=L.veh.events.splice(0);for(let e of t)if(e.type==="soi"){L.ap.onSOI(e);let n=Ee[e.to];e.dir==="in"||e.dir==="out"&&n.id!=="sun"?Ye(Q("soiIn",{body:e.to})):Ye(Q("soiOut",{body:e.from})),Tl(e.to,"visited"),Dn.clear(),Fs()}else if(e.type==="stage"){if(e.name==="launch")continue;if(e.name==="chutes"){ut.chute(),Ye(Q("chutesOut"));continue}e.name==="les"?ut.pyro():ut.clunk(),Ye(Q("sep",{part:"act_"+e.name})),e.debris&&eM(e.debris)}else if(e.type==="liftoff")L.launched||(L.launched=!0,Ye(Q("liftoff"),"big"));else if(e.type==="landed"){ut.thud();let n=Tl(e.body,"landed");Ye(e.splash?Q("splash"):Q("landedOn",{body:e.body})),n&&ut.success(),Fs()}else e.type==="crash"&&tM(e)}function tM(){let i=L.veh;ut.boom();let t=i.up();for(let e=0;e<120;e++){let n=x.norm({x:Math.random()-.5,y:Math.random()-.5,z:Math.random()-.5});Dn.emit(i.body,x.addScaled(i.r,t,3),x.addScaled(x.scale(n,15+Math.random()*50),t,10),2+Math.random()*4,4,30,e<70?1:4,1.2,2)}L.ap.stop(),L.failed=!0,hn.root.visible=!1,Ye(Q("crash"),"big"),setTimeout(()=>lM(),2200)}function eM(i){let t=i.kind==="fairing"?hn.petals.map((e,n)=>({grp:e,i:n})):[{grp:null}];for(let e of t){let n;if(i.kind==="fairing"){n=new Ct;let l=e.grp;hn.parts.fairing.remove(l),n.add(l),l.position.y=0,l.position.set(0,0,0),n.userData.spinAxis=new T(Math.cos(l.userData.angle),0,-Math.sin(l.userData.angle)).normalize()}else if(n=hn.detach(i.kind),!n)continue;fe.add(n);let s=i.q.clone(),r=i.kind==="fairing"?x.norm(new T(Math.cos(e.grp.userData.angle),0,Math.sin(e.grp.userData.angle)).applyQuaternion(s)):i.side,a=i.kind==="fairing"?x.add(x.scale(L.veh.forward(),56-hn.bottom),x.v()):x.v(),o=i.kind==="fairing"?x.scale(r,6):i.kind==="boosters"?x.scale(r,.5):x.v();Us.push({holder:n,kind:i.kind,body:i.body,r:x.add(i.r,a),v:x.add(i.v,o),q:s,spin:new T((Math.random()-.5)*.3,(Math.random()-.5)*.2,(Math.random()-.5)*.3).multiplyScalar(i.kind==="fairing"?4:1),age:0,landed:!1,axis:n.userData.spinAxis})}}function nM(i){for(let t=Us.length-1;t>=0;t--){let e=Us[t];if(e.age+=i,e.body!==L.veh.body||e.age>400){fe.remove(e.holder),Us.splice(t,1);continue}if(!e.landed){let r=Math.min(20,Math.ceil(i/.05)),a=i/r;for(let l=0;l<r;l++){let c=x.len(e.r),h=x.scale(e.r,-e.body.mu/(c*c*c)),u=Tr(e.body,c-e.body.R),p=x.len(e.v),d=e.kind==="fairing"?.02:e.kind==="les"?.004:.0015,g=p>0?x.scale(e.v,-.5*u*p*d):x.v();e.v=x.add(e.v,x.scale(x.add(h,g),a)),e.r=x.add(e.r,x.scale(e.v,a));let v=x.scale(e.r,1/c);if(e.body.type==="rocky"&&c-e.body.R-Qe(e.body,v,2)<1){e.landed=!0,e.v=x.v();break}}let o=new _e().setFromEuler(new En(e.spin.x*i,e.spin.y*i,e.spin.z*i));e.q.multiply(o)}let n=x.sub(de,ge(e.body,L.t)),s=x.sub(e.r,n);if(x.len(s)>3e5){fe.remove(e.holder),Us.splice(t,1);continue}e.holder.position.set(s.x,s.y,s.z),e.holder.quaternion.copy(e.q)}}function Hu(){for(let i of Us)fe.remove(i.holder);Us.length=0}var kt={r:null,v:x.v(),heading:0,onGround:!0,flagged:!1};function iM(){let i=L.veh;if(!i.landed||i.onPad||i.crashed||i.body.type!=="rocky")return!1;let t=ii(i.body,i.up(),1,{h:0,r:0,g:0,b:0,water:0});return!t.water||t.h>0}function Lp(){let i=L.veh,{U:t,E:e}=Gi(i.up()),n=x.add(i.r,x.scale(e,5)),s=x.norm(n);kt.r=x.scale(s,i.body.R+Qe(i.body,s,.5)),kt.v=x.v(),kt.heading=0,kt.onGround=!0,L.mode="eva",ft.dist=7,ft.pitch=.25,ds.root.visible=!0,$("flightUI").classList.add("hide"),$("evaUI").classList.remove("hide")}function Dp(){L.mode="flight",ds.root.visible=!1,ft.dist=60,$("flightUI").classList.remove("hide"),$("evaUI").classList.add("hide")}$("bJump").onclick=()=>{if(kt.onGround){let i=x.norm(kt.r),t=L.veh.body.g;kt.v=x.add(kt.v,x.scale(i,Math.min(4.5,2.2+4/Math.sqrt(t)))),kt.onGround=!1}};$("bBoard").onclick=()=>{x.dist(kt.r,L.veh.r)<12&&(ut.click(),Dp())};$("bFlag").onclick=()=>{ut.click();let i=L.veh.body,{N:t,E:e}=Gi(x.norm(kt.r)),n=x.add(x.scale(e,Math.cos(kt.heading)),x.scale(t,Math.sin(kt.heading)));ri.flags.push({body:i.id,dir:x.norm(x.add(kt.r,x.scale(n,1.3))),kind:Se.flag}),La("ov_log",ri),Up(),Ye(Q("flagPlanted",{body:i.id})),ut.success()};$("bSample").onclick=()=>{ut.click();let i=L.veh.body,t=kt.r;if(!Ta.rocks.some(s=>x.dist(x.scale(s.dir,s.r),t)<3.5)&&Math.random()<0)return;let n=ri.bodies[i.id]||(ri.bodies[i.id]={visited:!0,orbit:!1,landed:!0,samples:0});n.samples=(n.samples||0)+1,La("ov_log",ri),Ye(Q("sampleGot",{n:n.samples})),ut.step()};function sM(i){let t=L.veh.body,e=x.norm(kt.r),{U:n,N:s,E:r}=Gi(e),a={x:Math.cos(ft.yaw),y:Math.sin(ft.yaw)},o=x.norm(x.add(x.scale(r,-a.x),x.scale(s,-a.y))),l=x.norm(x.cross(o,n)),c=t.g<3?2.2:3.2,h=x.add(x.scale(o,-Aa.y),x.scale(l,Aa.x)),u=x.len(h);u>1&&(h=x.scale(h,1/u));let p=t.mu/x.len2(kt.r);if(kt.onGround){let m=x.scale(h,c);kt.v=m,u>.1&&(kt.heading=Math.atan2(x.dot(h,s),x.dot(h,r)),Math.random()<i*3*u&&ut.step())}else kt.v=x.add(kt.v,x.scale(e,-p*i)),kt.v=x.add(kt.v,x.scale(h,c*i*.5));kt.r=x.add(kt.r,x.scale(kt.v,i));let d=x.norm(kt.r),g=Qe(t,d,.4),v=t.R+g;if(x.len(kt.r)<=v){kt.r=x.scale(d,v),kt.onGround||(kt.onGround=!0,ut.step());let m=x.dot(kt.v,d);m<0&&(kt.v=x.sub(kt.v,x.scale(d,m)))}else x.len(kt.r)>v+.05&&(kt.onGround=!1);ds.animate(i,kt.onGround?u*c:0,!kt.onGround,t.g<3),$("bBoard").classList.toggle("hide",x.dist(kt.r,L.veh.r)>12)}function Up(){for(let i of bl)fe.remove(i.mesh);bl.length=0;for(let i of ri.flags){let t=Ee[i.body],e=ip(i.kind||"bd"),n=Qe(t,i.dir,.4);bl.push({mesh:e,body:t,r:x.scale(i.dir,t.R+n-.15),dir:i.dir}),fe.add(e)}}var Hr={sun:"#ffd27a",mercury:"#b9a99a",venus:"#f0d39b",earth:"#5fa8ff",moon:"#cfcfcf",mars:"#ff8a5c",jupiter:"#e3b98d",europa:"#e8dccb",saturn:"#f2d99c",titan:"#f0a64a",uranus:"#9fe3ea",neptune:"#5c7cff"},Al={};function Np(){let i=$("mapLabels");i.innerHTML="";for(let e of Pn){let n=document.createElement("div");n.className="mlabel",n.style.color=Hr[e.id],n.innerHTML=`<i></i><span>${Q(e.id)}</span>`,n.onclick=s=>{s.stopPropagation(),ut.click(),rM(e)},i.appendChild(n),Al[e.id]=n}let t=document.createElement("div");t.className="mlabel ship",t.innerHTML="<i></i><span>\u25B2</span>",i.appendChild(t),Al.ship=t,t.onclick=()=>{ft.mapFocus=L.veh.body,ft.selected=null,$("mapInfo").classList.add("hide")}}function rM(i){ft.selected=i,ft.mapFocus=i,ft.mapDist=Math.max(ft.mapDist,i.R*4),i.children.length&&ft.mapDist<i.children.reduce((n,s)=>Math.max(n,s.a),0)*1.8&&(ft.mapDist=Math.max(i.R*6,Math.min(ft.mapDist,i.children.reduce((n,s)=>Math.max(n,s.a),0)*2.5)));let t=$("mapInfo");t.classList.remove("hide");let e=i!==L.veh.body&&i.id!=="sun";t.innerHTML=`<span style="color:${Hr[i.id]}">\u25CF ${Q(i.id)}</span><span style="color:#9fc0e0">${Sa(i.R)} \xB7 ${tn(i.g.toFixed(2))} m/s\xB2</span>`+(e?`<button class="btn" id="mapGo">${Q("setTarget")}</button>`:""),e&&($("mapGo").onclick=()=>{ut.click(),ku(i),Wi(!1)})}function Wi(i){let t=i!==void 0?i:L.view!=="map";if(L.view=t?"map":"flight",$("mapUI").classList.toggle("hide",!t),$("left").classList.toggle("hide",t),$("navWrap").classList.toggle("hide",t),$("navInfo").classList.toggle("hide",t),$("right").classList.toggle("hide",t),Pl.visible=t,t){ft.mapFocus=L.veh.body;let e=L.veh.orbit();ft.mapDist=Math.max(L.veh.body.R*3.2,Math.min(isFinite(e.ra)?e.ra*2.6:L.veh.body.soi,L.veh.body.soi*1.2)),Np()}else $("mapInfo").classList.add("hide");L.mode==="interior"&&$("intUI").classList.toggle("hide",t)}var pp=new Map;function Su(i,t,e=.6){let n=pp.get(i);if(!n){let s=new le;s.setAttribute("position",new ne(new Float32Array(3*600),3)),n=new ua(s,new Oi({color:t,transparent:!0,opacity:e,depthWrite:!1})),n.frustumCulled=!1,Pl.add(n),pp.set(i,n)}return n}function Ml(i,t){let e=i.geometry.attributes.position.array,n=Math.min(t.length,600);for(let s=0;s<n;s++)e[s*3]=t[s].x,e[s*3+1]=t[s].y,e[s*3+2]=t[s].z;i.geometry.setDrawRange(0,n),i.geometry.attributes.position.needsUpdate=!0}var wu=0;function aM(i){let t=L.veh;for(let c of Pn){if(!c.parentBody)continue;let h=Su("o_"+c.id,Hr[c.id],.45);if(!h.userData.done){let p=[];for(let d=0;d<=256;d++){let g=d/256*Math.PI*2;p.push({x:Math.cos(g)*c.a,y:0,z:-Math.sin(g)*c.a})}Ml(h,p),h.userData.done=!0}let u=x.sub(ge(c.parentBody,L.t),de);h.position.set(u.x,u.y,u.z)}wu-=i;let e=Su("traj",8316807,.95),n=Su("traj2",16766287,.9);if(wu<=0)if(wu=.2,t.landed)Ml(e,[]),n.visible=!1;else{Ml(e,au(t.r,t.v,t.body.mu,t.body.soi,300));let c=uu(t.r,t.v,t.body,L.t);if(n.visible=!1,c<1e11){let h=on(t.r,t.v,c*1.0001,t.body.mu);for(let u of t.body.children){let p=Je(u,L.t+c);if(x.dist(h.r,p)<u.soi*1.01){let d=x.sub(h.r,p),g=x.sub(h.v,zn(u,L.t+c));Ml(n,au(d,g,u.mu,u.soi,200)),n.userData.body=u,n.userData.tAt=L.t+c,n.visible=!0}}}}let s=x.sub(ge(t.body,L.t),de);if(e.position.set(s.x,s.y,s.z),n.visible){let c=n.userData.body,h=x.sub(x.add(ge(c.parentBody,L.t),Je(c,n.userData.tAt)),de);n.position.set(h.x,h.y,h.z)}let r=window.innerWidth,a=window.innerHeight,o=new T,l=(c,h)=>{if(o.set(h.x,h.y,h.z).project(Be),o.z>1||o.z<-1){c.style.display="none";return}c.style.display="",c.style.left=`${(o.x*.5+.5)*r}px`,c.style.top=`${(-o.y*.5+.5)*a}px`};for(let c of Pn){let h=Al[c.id];if(!h)continue;let u=x.sub(ge(c,L.t),de),p=x.len(u);if(c.parentBody&&c.parentBody.id!=="sun"&&c.a/p<.012){h.style.display="none";continue}l(h,u),h.classList.toggle("sel",ft.selected===c)}l(Al.ship,x.sub(x.add(ge(t.body,L.t),t.r),de))}function Hs(i,t){let e=$("modal"),n=$("panel");n.innerHTML=i,e.classList.remove("hide"),e.onclick=s=>{s.target===e&&cn()},t&&t(n)}function cn(){$("modal").classList.add("hide"),L.mode!=="menu"&&(L.paused=!1)}function Ur(i,t,e){return`<div class="seg" data-seg="${i}">${t.map(([n,s])=>`<button class="btn ${e===n?"on":""}" data-v="${n}">${Q(s)}</button>`).join("")}</div>`}function zu(){Hs(`<h2>${Q("settings")}</h2>
    <div class="opt"><span>${Q("language")}</span>${Ur("lang",[["en","English"],["bn","\u09AC\u09BE\u0982\u09B2\u09BE"]],ul())}</div>
    <div class="opt"><span>${Q("graphics")}</span>${Ur("gfx",[["low","low"],["medium","medium"],["high","high"],["ultra","ultra"]],Se.gfx)}</div>
    <div class="opt"><span>${Q("sound")}</span>${Ur("sound",[["1","on"],["0","off"]],Se.sound?"1":"0")}</div>
    <div class="opt"><span>${Q("music")}</span>${Ur("music",[["1","on"],["0","off"]],Se.music?"1":"0")}</div>
    <div class="opt"><span>${Q("fuel")}</span>${Ur("fuel",[["realistic","realistic"],["unlimited","unlimited"]],Se.fuel)}</div>
    <div class="opt"><span>${Q("flag")}</span>${Ur("flag",[["bd","flagBD"],["ov","flagOV"]],Se.flag)}</div>
    <button class="btn" id="setClose">${Q("close")}</button>`,i=>{i.querySelectorAll("[data-seg]").forEach(t=>t.querySelectorAll("button").forEach(e=>e.onclick=()=>{ut.init(),ut.click();let n=t.dataset.seg,s=e.dataset.v;n==="lang"?dl(s):n==="gfx"?(Se.gfx=s,Ep()):n==="sound"?(Se.sound=s==="1",ut.setEnabled(Se.sound)):n==="music"?(Se.music=s==="1",ut.setMusic(Se.music)):n==="fuel"?(Se.fuel=s,L.veh.unlimitedFuel=s==="unlimited"):n==="flag"&&(Se.flag=s),La("ov_settings",Se),zu()})),$("setClose").onclick=()=>{ut.click(),cn()}})}function oM(){let i=Pn.filter(t=>t.id!=="sun").map(t=>{let e=ri.bodies[t.id]||{},n=ri.flags.filter(r=>r.body===t.id).length,s=r=>r?'<b style="color:#7ee787">\u2714</b>':'<span style="opacity:.35">\u2014</span>';return`<div class="opt"><span style="color:${Hr[t.id]}">\u25CF ${Q(t.id)}</span><span>${Q("visited")} ${s(e.visited)} \xB7 ${Q("orbited")} ${s(e.orbit)} \xB7 ${Q("landed")} ${s(e.landed)} \xB7 ${Q("flags")} ${tn(n)} \xB7 ${Q("samples")} ${tn(e.samples||0)}</span></div>`}).join("");Hs(`<h2>${Q("explorerLog")}</h2>${i}<button class="btn" id="logClose">${Q("close")}</button>`,()=>{$("logClose").onclick=()=>{ut.click(),cn()}})}function Pa(){L.paused=!0,Hs(`<h2>${Q("paused")}</h2>
    <button class="btn" id="pRes">${Q("resume")}</button>
    <button class="btn" id="pSet">${Q("settings")}</button>
    <button class="btn" id="pRev">${Q("revert")}</button>
    <button class="btn" id="pMenu">${Q("mainMenu")}</button>`,()=>{$("pRes").onclick=()=>{ut.click(),cn()},$("pSet").onclick=()=>{ut.click(),zu()},$("pRev").onclick=()=>{ut.click(),cn(),Os()},$("pMenu").onclick=()=>{ut.click(),cn(),Fs(),Gu()}})}function lM(){Hs(`<h2>${Q("failed")}</h2><button class="btn" id="fRev">${Q("tryAgain")}</button><button class="btn" id="fMenu">${Q("mainMenu")}</button>`,()=>{$("fRev").onclick=()=>{ut.click(),cn(),Os()},$("fMenu").onclick=()=>{ut.click(),cn(),Gu()}})}function cM(){let i=L.veh,t=i.body,e=[];L.ap.active()&&e.push(["cancel","ap_cancel",""]),e.push(["mission","ap_mission","ap_missionD"]),i.onPad?e.push(["ascent","ap_launchOrbit","ap_launchOrbitD"]):i.landed&&e.push(["ascent","ap_takeoff","ap_takeoffD"]),!i.landed&&!i.docked&&e.push(["circ","ap_circ","ap_circD"]),!i.landed&&!i.docked&&t.type==="rocky"&&(e.push(["land","ap_land","ap_landD"]),e.push(["landSite","ap_landSite","ap_landSiteD"])),t.id==="earth"&&!i.docked&&e.push(["station","ap_station","ap_stationD"]),e.push(["goto","ap_goto","ap_gotoD"]),t.id!=="earth"&&e.push(["home","ap_home","ap_homeD"]);let n=`<h2>${Q("autopilot")}</h2>`+e.map(([s,r,a])=>`<button class="btn apItem" data-ap="${s}"><span>${Q(r)}</span>${a?`<small>${Q(a)}</small>`:""}</button>`).join("");Hs(n,s=>{s.querySelectorAll("[data-ap]").forEach(r=>r.onclick=()=>{ut.click();let a=r.dataset.ap;cn(),i.docked&&a!=="cancel"&&L.undock(),a==="cancel"?L.ap.stop("ap_off"):a==="mission"?Ra(!0):a==="ascent"?L.ap.startAscent():a==="circ"?L.ap.startCirc():a==="land"?L.ap.startLand(null):a==="landSite"?kp(t,o=>{o&&L.ap.startLand(o)}):a==="station"?L.ap.startStation():a==="goto"?uM():a==="home"&&ku(Ee.earth,!0)})})}function hM(i,t){let e=Ko(i,t),n=0,s=0,r=i,a=i.R+os(i),o=(l,c,h)=>Math.sqrt(c*c+2*l.mu/h)-Math.sqrt(l.mu/h);return e.forEach((l,c)=>{let h=l.to,u=e[c+1],p=du(h,u,!1);if(l.type==="side"){let d=r.parentBody,g=r.a,v=h.a,m=d.mu,f=(g+v)/2,y=Math.abs(Math.sqrt(m/g)*(Math.sqrt(2*v/(g+v))-1)),M=Math.abs(Math.sqrt(m/v)*(1-Math.sqrt(2*g/(g+v))));n+=o(r,y,a)+o(h,M,p),s+=Math.PI*Math.sqrt(f*f*f/m)}else if(l.type==="up"){let d=h,g=r.a,v=Math.sqrt(2*d.mu*p/(g*(g+p)));n+=o(r,r.vOrb-v,a);let m=Math.sqrt(2*d.mu/p-2*d.mu/(g+p));d.id!=="earth"&&(n+=m-Math.sqrt(d.mu/p));let f=(g+p)/2;s+=Math.PI*Math.sqrt(f*f*f/d.mu)}else{let d=r,g=h.a,v=(a+g)/2;n+=Math.abs(Math.sqrt(d.mu/a)*(Math.sqrt(2*g/(a+g))-1));let m=Math.sqrt(d.mu/g)*Math.sqrt(2*a/(a+g));n+=o(h,Math.abs(Math.sqrt(d.mu/g)-m),p),s+=Math.PI*Math.sqrt(v*v*v/d.mu)}r=h,a=p}),{dv:n,time:s}}function uM(){let i=L.veh,t=i.deltaV(),e=Pn.filter(s=>s.id!=="sun"&&s!==i.body),n=`<h2>${Q("pickTarget")}</h2><div class="grid">`+e.map(s=>{let r=hM(i.body,s),a=i.unlimitedFuel||r.dv<t,o=r.time/86400,l=o>=1?`${tn(o.toFixed(0))} ${Q("days")}`:`${tn((r.time/3600).toFixed(1))} ${Q("hours")}`;return`<button class="btn tgt" data-t="${s.id}"><i style="background:${Hr[s.id]}"></i><div><span>${Q(s.id)} <b style="color:${a?"#7ee787":"#ff6b6b"}">\u25CF</b></span><small>\u0394v \u2248 ${tn(Math.round(r.dv))} ${Q("ms")} \xB7 ${l}</small></div></button>`}).join("")+`</div><div style="font-size:calc(var(--fs)*.85);color:#9fc0e0">${Q("available")}: \u0394v ${i.unlimitedFuel?"\u221E":tn(Math.round(t))} ${Q("ms")} \xB7 <b style="color:#7ee787">\u25CF</b>/<b style="color:#ff6b6b">\u25CF</b></div><button class="btn" id="tClose">${Q("close")}</button>`;Hs(n,s=>{s.querySelectorAll("[data-t]").forEach(r=>r.onclick=()=>{ut.click(),cn(),ku(Ee[r.dataset.t])}),$("tClose").onclick=()=>{ut.click(),cn()}})}function ku(i,t=!1){let e=L.veh;if(e.onPad){L.ap.startTransfer(i,t);return}let n=e.orbit();if(!e.landed&&n.e>=1&&e.body!==i){Ye(Q("ap_need_orbit"));return}L.ap.startTransfer(i,t)||Ye(Q("ap_fail"))}var Tu=0;function Fs(){L.mode==="menu"||L.failed||L.veh.crashed||La("ov_save",{t:L.t,veh:L.veh.serialize(),launched:L.launched})}function dM(){let i=Cl("ov_save");return i?(L.veh=new ls,L.veh.load(i.veh),L.t=i.t,L.launched=i.launched,L.veh.unlimitedFuel=Se.fuel==="unlimited",L.ap=new cs(L),!0):!1}function Vu(){fe.remove(hn.root);let i=new ya;Object.assign(hn,i),fe.add(hn.root),hn.root.visible=!0}function Fp(){$("intUI").classList.add("hide"),L.interior=null,L.mode="flight",L.view="flight",L.paused=!1,L.failed=!1,L.countdown=null,L.warp=1,L.sas="hold",Hu(),Dn.clear(),Vu(),$("menu").classList.add("hide"),$("langSw").classList.add("hide"),$("hud").classList.remove("hide"),$("flightUI").classList.remove("hide"),$("evaUI").classList.add("hide"),Wi(!1),ft.mode="free",ft.dist=L.veh.onPad?140:60,ft.yaw=2.4,ft.pitch=.1,Ua(),_a(),Up(),$("loading").classList.remove("hide"),wa=0,Op=performance.now(),$("tip").textContent=L.veh.onPad?Q("tipLaunch"):Q("tipLook"),setTimeout(()=>{$("tip").textContent=""},9e3)}var wa=-1,Op=0;function Os(){L.veh=new ls,L.veh.unlimitedFuel=Se.fuel==="unlimited",L.ap=new cs(L),L.launched=!1,L.throttleUI=0,Fp()}function Gu(){$("intUI").classList.add("hide"),L.interior=null,L.sitePick=null,L.mode="menu",L.view="flight",L.veh=new ls,L.ap=new cs(L),L.countdown=null,L.failed=!1,Vu(),Hu(),$("menu").classList.remove("hide"),$("langSw").classList.remove("hide"),$("hud").classList.add("hide"),$("mCont").classList.toggle("hide",!Cl("ov_save")),ft.mode="free",ft.dist=190,ft.pitch=.05,ft.yaw=2.9,ds.root.visible=!1,Pl.visible=!1}$("mNew").onclick=()=>{ut.init(),ut.click(),zp()};$("mQuick").onclick=()=>{ut.init(),ut.click(),Os()};$("mCont").onclick=()=>{ut.init(),ut.click(),dM()&&Fp()};$("mLog").onclick=()=>{ut.init(),ut.click(),oM()};$("mSet").onclick=()=>{ut.init(),ut.click(),zu()};document.querySelectorAll("#langSw [data-lang]").forEach(i=>i.onclick=()=>{ut.init(),ut.click(),dl(i.dataset.lang)});op(()=>{_a(),Ua(),document.querySelectorAll("#langSw [data-lang]").forEach(i=>i.classList.toggle("on",i.dataset.lang===ul())),L.view==="map"&&Np()});window.onAndroidBack=()=>$("modal").classList.contains("hide")?L.view==="map"?(Wi(!1),!0):L.mode==="eva"?(Dp(),!0):L.mode==="interior"||L.mode==="flight"?(Pa(),!0):!1:(cn(),!0);window.ovSave=()=>Fs();document.addEventListener("visibilitychange",()=>{document.hidden&&Fs()});var Au=0,Ln=null;function fM(){let i=L.veh,t=i.body,e=i.orbit(),n=i.landed?0:i.terrainAlt(),s=x.len(i.v),r=x.dot(i.v,i.up()),a=i.landed?Q("landedAt",{body:t.id}):e.e<1&&e.rp>t.R+(t.atmo?t.atmo.h:0)?Q("orbitAround",{body:t.id}):Q("flyingAt",{body:t.id}),o=(_,C)=>`<div class="row"><span class="k">${_}</span><span class="v">${C}</span></div>`,l=`<div class="hd">${a}</div>`;l+=o(Q("altitude"),Sa(i.altitude()>5e4?i.altitude():n)),l+=o(Q("speed"),Eu(s)),l+=`<div class="row"><span class="k">${Q("vspeed")}</span><span class="v ${r>.5?"up":r<-.5?"dn":""}">${r>.5?"\u25B2":r<-.5?"\u25BC":""} ${Eu(Math.abs(r))}</span></div>`,i.landed||(l+=o(Q("apoapsis"),e.e<1?Sa(e.ra-t.R):"\u221E"),l+=o(Q("periapsis"),Sa(e.rp-t.R))),l+=o(Q("time"),fp(L.t)),i.gforce>.05&&!i.landed&&(l+=o(Q("gforce"),tn(i.gforce.toFixed(1)))),$("data").innerHTML=l;let c=L.warpEff||1;$("wVal").innerHTML=tn(c>=1e3?c>=1e6?`${c/1e6}M\xD7`:`${c/1e3}k\xD7`:`${c}\xD7`)+`<small>${Q("speedLimit")}</small>`;let h=$("apmsg");if(L.ap.active()){h.classList.remove("hide");let _=L.ap.mode==="land"?"ap_landmsg":L.ap.msg||"autopilot",C=L.ap.eta!==void 0&&(L.ap.phase.includes("wait")||L.ap.phase==="coast")&&L.ap.eta<1e10?` \xB7 ${Q("eta")} ${fp(L.ap.eta)}`:"";h.textContent=`\u{1F916} ${Q(_)}${C}`}else h.classList.add("hide");let u=i.parts,p=[],d=(_,C)=>`<div class="fbar"><span class="nm">${Q(_)}</span><span class="bar"><i style="width:${Math.max(0,Math.min(100,C*100)).toFixed(0)}%"></i></span></div>`;u.boosters.attached&&p.push(d("act_boosters",u.boosters.fuel/u.boosters.maxFuel)),u.core.attached&&p.push(d("act_core",u.core.fuel/u.core.maxFuel)),u.upper.attached&&p.push(d("act_upper",u.upper.fuel/u.upper.maxFuel)),u.lander.attached&&p.push(d("act_lander",u.lander.fuel/u.lander.maxFuel));let g=i.activeStageKey(),v=g?g==="core"&&u.boosters.attached?(u.boosters.fuel+u.core.fuel)/(u.boosters.maxFuel+u.core.maxFuel):u[g].fuel/u[g].maxFuel:0;$("stageWrap").style.setProperty("--sf",`${Math.max(0,Math.min(1,i.unlimitedFuel?1:v))*100}%`),$("fuel").innerHTML=`<div class="hd2">\u26FD ${Q("fuel")}</div>`+p.join("")+`<div id="dv">${Q("deltaV")} ${i.unlimitedFuel?"\u221E":tn(Math.round(i.deltaV()))} ${Q("ms")}</div>`;let m=i.nextAction();$("stageNext").textContent=m?Q("act_"+m):"\u2014",$("stageBtn").style.opacity=m?1:.4;let f=i.throttle;$("thrFill").style.height=`${f*100}%`,$("thrKnob").style.bottom=`${f*100}%`,$("thrTxt").textContent=tn(`${Math.round(f*100)}%`),$("niSpd").textContent=Eu(s),$("niAlt").textContent=Sa(n);let y=iM()&&L.mode==="flight";y&&!Ln?(Ln=document.createElement("button"),Ln.className="btn",Ln.id="bEVA",Ln.textContent=Q("eva"),Ln.onclick=()=>{ut.click(),Lp()},Ln.classList.add("go"),$("ctx").appendChild(Ln)):!y&&Ln&&(Ln.remove(),Ln=null),Ln&&(Ln.textContent=Q("eva"));let M=i.docked&&L.mode==="flight";M&&!Ls?Ls=[["enterStation",()=>Wu("station")],["undock",()=>L.undock()]].map(([_,C])=>{let S=document.createElement("button");return S.className="btn go",S.dataset.k=_,S.onclick=()=>{ut.click(),C()},$("ctx").appendChild(S),S}):!M&&Ls&&(Ls.forEach(_=>_.remove()),Ls=null),Ls&&Ls.forEach(_=>{_.textContent=Q(_.dataset.k)})}var Ls=null,mp={h:0,r:0,g:0,b:0,water:0},Ru=null,gp=null;function pM(i,t,e){if(!i.atmo)return[1,1,1];let n=Da[i.id].atmoU,s=x.len(t),r=Math.max(0,s-i.R);if(r>i.atmo.h)return[1,1,1];let a=x.scale(t,1/s),o=x.dot(a,e),l=-x.dot(t,e);if(l>0){let y=x.add(t,x.scale(e,l));if(x.len(y)<i.R*.999)return[0,0,0]}let c=n.uAHR.value,h=n.uAHM.value,u=Math.sqrt(s/c*1.5708),p=Math.sqrt(s/h*1.5708),d=Math.max(o,0),g=Math.exp(-r/c)*c*u/((u-1)*d+1),v=Math.exp(-r/h)*h*p/((p-1)*d+1),m=n.uABetaR.value,f=n.uABetaM.value;return[Math.exp(-(m.x*g+f.x*1.1*v)),Math.exp(-(m.y*g+f.y*1.1*v)),Math.exp(-(m.z*g+f.z*1.1*v))]}function vp(i){var K;let t=L.veh,e=L.t,n,s;if(L.view==="map"){let z=ft.mapFocus||t.body;n=ge(z,e);let Y=Math.cos(ft.mapPitch),j={x:Math.cos(ft.mapYaw)*Y*ft.mapDist,y:Math.sin(ft.mapPitch)*ft.mapDist,z:Math.sin(ft.mapYaw)*Y*ft.mapDist};x.set(de,x.add(n,j)),Be.up.set(0,1,0),Be.lookAt(-j.x,-j.y,-j.z)}else if(L.mode==="interior"){let z,Y;if(L.interior.kind==="base"){let pt=ge(Ee.earth,e),mt=Qe(Ee.earth,Ke,1),St=x.add(pt,x.scale(Ke,Ee.earth.R+mt)),{U:Yt,N:Ht,E:he}=Gi(Ke);n=x.add(St,x.scale(Yt,38)),x.set(de,x.add(x.add(St,x.scale(Yt,22)),x.add(x.scale(he,-260),x.scale(Ht,-140)))),z=n,Y=Yt}else{let pt=x.add(ge(Ee.earth,e),yi(e)),mt=x.norm(yi(e)),St=x.norm(yn(e));x.set(de,x.add(pt,x.scale(mt,-6))),n=pt,z=x.add(de,x.add(x.scale(mt,-1e3),x.scale(St,700))),Y=St}Be.up.set(Y.x,Y.y,Y.z);let j=x.sub(z,de);Be.lookAt(j.x,j.y,j.z),Be.aspect=Ca.width/Ca.height}else{L.mode==="eva"?n=x.add(ge(t.body,e),x.addScaled(kt.r,x.norm(kt.r),1.2)):n=Z_();let z=ge(t.body,e);s=x.norm(x.sub(n,z));let{U:Y,N:j,E:pt}=Gi(s),mt,St=null,Yt=Y;if(ft.mode==="chase"&&L.mode==="flight"){let F=t.forward(),we=x.norm(x.cross(F,Y.y>.99?pt:Y));mt=x.add(x.scale(F,-ft.dist*.9),x.scale(we,ft.dist*.25)),mt=x.add(mt,x.scale(Y,ft.dist*.15))}else if(ft.mode==="onboard"&&L.mode==="flight"){let F=t.forward(),we=new T(1,0,0).applyQuaternion(t.q),Vt={x:we.x,y:we.y,z:we.z},Gt=t.stackHeight(),Dt=t.parts.core.attached?2.6:2.4;mt=x.add(x.scale(F,Gt*.42),x.scale(Vt,Dt+.6)),St=x.add(x.scale(F,-Gt*.9),x.scale(Vt,Dt*.3)),Yt=Vt}else{let F=Math.cos(ft.pitch);mt=x.add(x.add(x.scale(pt,Math.cos(ft.yaw)*F*ft.dist),x.scale(j,Math.sin(ft.yaw)*F*ft.dist)),x.scale(Y,Math.sin(ft.pitch)*ft.dist))}let Ht=x.add(n,mt);if(t.body.type==="rocky"){let F=x.sub(Ht,z),we=x.len(F),Vt=Qe(t.body,x.scale(F,1/we),2),Gt=t.body.R+Vt+2+Math.min(60,ft.dist*.04);we<Gt&&(Ht=x.add(z,x.scale(F,Gt/we)))}x.set(de,Ht),Be.up.set(Yt.x,Yt.y,Yt.z);let he=St?x.sub(x.add(n,St),de):x.sub(n,de);Be.lookAt(he.x,he.y,he.z)}Be.position.set(0,0,0),L.mode==="interior"&&L.view!=="map"||(Be.aspect=window.innerWidth/window.innerHeight),Be.updateMatrixWorld();let r=L.view==="map"&&ft.mapFocus||t.body,a=x.sub(de,ge(t.body,e)),o=x.len(a)-t.body.R;Be.near=L.view==="map"?Math.max(1,ft.mapDist*.001):o>2e5?5:.25,Be.far=3e13,Be.updateProjectionMatrix();let l={x:0,y:0,z:0},c=x.norm(x.sub(l,de)),h=x.len(de),u=3.2*Math.min(4,Math.pow(hp/Math.max(h,1e9),.85)),p=t.body,d=pM(p,a,c),g=1;for(let z of[p,p.parentBody].filter(Y=>Y&&Y.type!=="star")){let Y=x.sub(de,ge(z,e)),j=-x.dot(Y,c);if(j>0){let pt=x.add(Y,x.scale(c,j));x.len(pt)<z.R*.998&&(g=0)}}let v=new Rt(d[0]*g,d[1]*g,d[2]*g);gn.color.copy(v),gn.intensity=u;let m=L.view==="map"?{x:0,y:0,z:0}:x.sub(n,de);gn.target.position.set(m.x,m.y,m.z),gn.position.set(m.x+c.x*400,m.y+c.y*400,m.z+c.z*400);let f=L.mode==="eva"?25:Math.max(45,t.stackHeight()*.9),y=gn.shadow.camera;y.left=-f,y.right=f,y.top=f,y.bottom=-f,y.near=50,y.far=900,y.updateProjectionMatrix();let M=x.norm(a),_=x.dot(M,c),C=Tr(p,o),S=ga.smoothstep(_,-.18,.25),R=new Rt(.02,.025,.035),w=new Rt(.01,.01,.01),b=1;if(p.atmo&&o<p.atmo.h){let z=Da[p.id].atmoU.uABetaR.value,Y=Math.min(1,C/p.atmo.rho0*1.2+.1),j=new Rt(z.x,z.y,z.z).multiplyScalar(1/Math.max(z.x,z.y,z.z));p.id!=="earth"&&j.set(p.atmo.color[0],p.atmo.color[1],p.atmo.color[2]),R=j.multiplyScalar(.55*S*Y+.015),w=new Rt(.35,.3,.25).multiplyScalar(.35*S+.01)}else if((p.type==="rocky"||p.type==="gas")&&o<p.R*2){let z=ii(p,M,5e4,mp),Y=Math.min(1,p.R/Math.max(o,1)*.6);w=new Rt(z.r,z.g,z.b).multiplyScalar((.9*S+.01)*Y),p.id==="earth"&&w.lerp(new Rt(.35,.5,.8).multiplyScalar(.9*S*Y),.5)}Ea.color.copy(R),Ea.groundColor.copy(w),Ea.intensity=b*Math.min(1.5,u/3.2+.3),Ea.position.set(M.x,M.y,M.z);let E=p.atmo&&o<p.atmo.h?p.id==="earth"?S>.6?"day":S>.05?"dusk":"space":"mars":"space";fe.environment=wp[E],fe.environmentIntensity=E==="space"?.35:.7*Math.max(.15,S);let P=p.atmo&&o<p.atmo.h?S*Math.min(1,Math.exp(-o/p.atmo.H)*(p.atmo.rho0>.5?6:30)):0;wl.fade.value=ga.clamp(1-P*1.3,0,1)*(L.view==="map"?.7:1),wl.update(),He.toneMappingExposure=1+(1-S)*(p.atmo&&o<p.atmo.h?.6:0);for(let z of Fu){let Y=z.body,j=ge(Y,e),pt=x.sub(j,de),mt=Y.type==="star"?{x:1,y:0,z:0}:x.norm(x.scale(j,-1)),St=Y===t.body||L.view==="map"&&Y===ft.mapFocus,Yt=3.2*Math.min(4,Math.pow(hp/Math.max(x.len(j),1e9),.85)),Ht=St?Se.gfx==="low"?4:7:1.2,he=bp().terr;z.sunTCamU.value.set(Math.max(d[0],.03),Math.max(d[1],.03),Math.max(d[2],.03)),Y!==t.body&&z.sunTCamU.value.set(1,1,1),z.update(pt,mt,Yt,e,Ht,x.scale(pt,-1),he)}{let z=x.add(ge(Ee.earth,e),yi(e)),Y=x.sub(z,de),j=x.len(Y);if(Ds.visible=j<4e5&&L.view!=="map",Ds.visible){Ds.position.set(Y.x,Y.y,Y.z),Ds.quaternion.copy(qf(e));let pt=x.norm(x.scale(z,-1)),mt=Ds.quaternion.clone().invert(),St=new T(pt.x,pt.y,pt.z).applyQuaternion(mt),Yt=Math.atan2(St.x,St.y);for(let Ht of Ds.userData.wings)Ht.rotation.z=-Yt}}{let z=L.ap.site||(L.plan&&L.plan.site&&L.plan.target===t.body.id?L.plan.site:null);if(Vi.visible=!1,z&&L.view!=="map"&&t.body.type==="rocky"){let j=ge(t.body,e),pt=x.add(j,x.scale(z,t.body.R+Qe(t.body,z,2))),mt=x.sub(pt,de);if(x.len(mt)<25e4){Vi.visible=!0,Vi.position.set(mt.x,mt.y,mt.z),Vi.quaternion.setFromUnitVectors(new T(0,1,0),new T(z.x,z.y,z.z));let St=Math.max(1,x.len(mt)/2500);Vi.scale.set(St,Math.max(1,St*.5),St)}}let Y=L.sitePick&&L.sitePick.site?{b:L.sitePick.body,s:L.sitePick.site}:z?{b:t.body,s:z}:null;if(Ns.visible=!!Y&&L.view==="map",Ns.visible){let j=x.sub(x.add(ge(Y.b,e),x.scale(Y.s,Y.b.R*1.01)),de);Ns.position.set(j.x,j.y,j.z);let pt=x.len(j)*.025;Ns.scale.set(pt,pt,1)}}let U=x.add(ge(t.body,e),t.r),N=x.sub(U,de);hn.root.position.set(N.x,N.y,N.z),hn.root.quaternion.copy(t.q);let V=t.pressureRatio();hn.sync(t,i,V),hn.root.visible=!L.failed&&L.view!=="map"||L.view==="map"&&!1;let J=ge(Ee.earth,e),X=Qe(Ee.earth,Ke,1),rt=x.add(J,x.scale(Ke,Ee.earth.R+X)),k=x.sub(rt,de),et=x.len(k);if(Nr.group.visible=et<3e5&&L.view!=="map",Nr.group.visible){Nr.group.position.set(k.x,k.y,k.z);let{U:z,E:Y}=Gi(Ke),j=new Xt().makeBasis(new T(Y.x,Y.y,Y.z),new T(z.x,z.y,z.z),new T().crossVectors(new T(Y.x,Y.y,Y.z),new T(z.x,z.y,z.z)));Nr.group.quaternion.setFromRotationMatrix(j),Nr.update(L.countdown,L.launched||t.parts.core.lit,S<.2)}mM(i,V);let tt=x.sub(de,ge(Dn.body||t.body,e));if(Dn.update(Math.min(i,.1)*Math.min(L.warpEff||1,4),tt,new Rt(v.r*u*.35,v.g*u*.35,v.b*u*.35),new Rt(R.r*2+.1,R.g*2+.1,R.b*2+.12),c,window.innerHeight*He.getPixelRatio()/(2*Math.tan(Be.fov*Math.PI/360))),Dn.points.visible=L.view!=="map",nM(Math.min(i,.1)*Math.min(L.warpEff||1,4)),L.mode==="eva"){let z=x.sub(x.add(ge(t.body,e),kt.r),de);ds.root.position.set(z.x,z.y,z.z);let{U:Y,N:j,E:pt}=Gi(x.norm(kt.r)),mt=x.add(x.scale(pt,Math.cos(kt.heading)),x.scale(j,Math.sin(kt.heading))),St=new T(mt.x,mt.y,mt.z),Yt=new T(Y.x,Y.y,Y.z),Ht=new T().crossVectors(Yt,St);ds.root.quaternion.setFromRotationMatrix(new Xt().makeBasis(Ht,Yt,St))}let ht=t.body.type==="rocky"&&t.body.id!=="earth"&&(t.landed||t.terrainAlt()<400)&&L.view!=="map";if(Ta.group.visible=ht,ht){let z=x.norm(L.mode==="eva"?kt.r:t.r);if(!Ru||gp!==t.body||x.dist(z,Ru)*t.body.R>45){Ru=z,gp=t.body;let Y=ii(t.body,z,1,mp);Ta.rebuild(t.body,z,j=>Qe(t.body,j,.5),[Math.pow(Y.r,.4545)*.85,Math.pow(Y.g,.4545)*.85,Math.pow(Y.b,.4545)*.85])}Ta.place(a)}{let z=Ee.earth,Y=x.sub(de,ge(z,e)),pt=x.len(Y)-z.R<4e3&&L.view!=="map";if(Fr.group.visible=pt,pt){let mt=x.norm(Y);(!Fr.center||Fr.center.distanceTo(new T(mt.x,mt.y,mt.z))*z.R>260)&&Fr.rebuild(z,mt,St=>Qe(z,St,2)),Fr.place(Y)}}tp(performance.now()/1e3);for(let z of bl){let Y=z.body===t.body&&L.view!=="map";if(z.mesh.visible=Y,!Y)continue;let j=x.sub(x.add(ge(z.body,e),z.r),de);if(x.len(j)>8e3){z.mesh.visible=!1;continue}z.mesh.position.set(j.x,j.y,j.z),z.mesh.quaternion.setFromUnitVectors(new T(0,1,0),new T(z.dir.x,z.dir.y,z.dir.z))}let Bt=L.view==="map"?.25:Math.max(.15,Math.min(1,300/Math.max(x.len(N),1))),Kt=t.engineLit()&&(((K=t.parts[t.activeStageKey()])==null?void 0:K.fuel)>0||t.unlimitedFuel);if(ut.update({thrust:Kt?t.throttle:0,pressure:V,bigEngine:t.parts.core.attached,near:Bt,dynP:t.dynP||0,heat:t.heat||0,speed:x.len(t.v)}),L.view!=="map"&&L.mode==="flight"){let z=x.len(t.v)>.5?x.norm(t.v):null;Tp.update(t.q,t.up(),z,null)}}function mM(i,t){var c;let e=L.veh;if(L.failed||i<=0)return;let n=e.engineLit()&&e.throttle>0&&(((c=e.parts[e.activeStageKey()])==null?void 0:c.fuel)>0||e.unlimitedFuel),s=e.forward(),r=e.q,a=e.up(),o=e.terrainAlt(),l=e.body;if(n&&t>.01&&(L.warpEff||1)<=4){let h=hn.activeNozzles(e),u=(e.parts.core.attached?70:25)*e.throttle*Math.min(1,t*3),p=Math.min(8,Math.floor(u*i+Math.random()));for(let d=0;d<p;d++){let g=h[Math.floor(Math.random()*h.length)],v=new T(g.x,g.y-3,g.z).applyQuaternion(r),m=x.add(e.r,{x:v.x,y:v.y,z:v.z}),f=x.add(x.scale(s,-(40+Math.random()*40)),{x:(Math.random()-.5)*8,y:(Math.random()-.5)*8,z:(Math.random()-.5)*8});Dn.emit(l,m,x.add(e.v,f),6+Math.random()*6,2+g.r*2,18+Math.random()*14,(o<3e3,0),1.4,.4)}}if(e.onPad&&!e.parts.core.lit&&l.id==="earth"&&Math.random()<i*9){let h=[36,42.5,54.5,23],u=h[Math.floor(Math.random()*h.length)]-hn.bottom,p=Math.random()*Math.PI*2,d=new T(Math.cos(p)*2.4,u,Math.sin(p)*2.4).applyQuaternion(r),g=new T(Math.cos(p),-.4,Math.sin(p)).applyQuaternion(r);Dn.emit(l,x.add(e.r,{x:d.x,y:d.y,z:d.z}),{x:g.x*2.5,y:g.y*2.5,z:g.z*2.5},3.5+Math.random()*2,1.2,7,0,.6,-.5)}if(n&&e.parts.core.attached&&o<160&&l.id==="earth"){let{U:h,N:u}=Gi(a),p=Math.min(10,Math.floor(40*i+Math.random()));for(let d=0;d<p;d++){let g=Math.random()<.5?1:-1,v=x.scale(Ke,l.R+Qe(l,Ke,1)+3),m=x.add(v,x.scale(u,g*(5+Math.random()*10))),f=x.add(x.scale(u,g*(25+Math.random()*35)),x.add(x.scale(h,3+Math.random()*8),x.scale(x.norm(x.cross(h,u)),(Math.random()-.5)*20)));Dn.emit(l,m,f,10+Math.random()*8,8,40+Math.random()*30,d%6===0?1:0,.35,1.2)}}if(n&&l.type==="rocky"&&o<40&&!e.parts.core.attached&&l.id!=="earth"){let{U:h,N:u,E:p}=Gi(a),d=Math.min(6,Math.floor(30*i*e.throttle*(1-o/40)+Math.random()));for(let g=0;g<d;g++){let v=Math.random()*Math.PI*2,m=x.add(x.scale(p,Math.cos(v)),x.scale(u,Math.sin(v))),f=x.scale(a,l.R+Qe(l,a,1)+.5);Dn.emit(l,x.add(f,x.scale(m,2)),x.add(x.scale(m,15+Math.random()*20),x.scale(h,2)),2.5+Math.random()*2,2,12,2,l.atmo?.8:.15,0)}}if(e.heat>3e6&&!e.landed){let h=Math.min(6,Math.floor(Math.min(1,e.heat/3e7)*60*i+Math.random()));for(let u=0;u<h;u++){let p=x.norm(e.v);Dn.emit(l,x.addScaled(e.r,p,-3),x.add(e.v,x.scale(p,-300-Math.random()*200)),.8+Math.random()*.6,4,14,3,1.5,0)}}}function Bp(i){if(L.countdown===null){$("countdown").classList.add("hide");return}L.countdown-=i;let t=Math.ceil(L.countdown),e=$("countdown");e.classList.remove("hide"),e.textContent=t>0?tn(t):Q("liftoff"),t<L.lastBeep&&t>=0&&(L.lastBeep=t,ut.beep(t===0));let n=L.veh;L.countdown<=0&&!n.parts.core.lit&&(n.throttle=L.ap.active()?1:Math.max(L.throttleUI,1),L.throttleUI=n.throttle,n.doAction("launch")),L.countdown<-1.5&&(L.countdown=null,e.classList.add("hide"))}var xp=performance.now(),Cu=0,Iu=0;function Hp(i){requestAnimationFrame(Hp),Iu++;let t=Math.min(.1,(i-xp)/1e3);if(xp=i,L.mode==="menu")Cu+=t,ft.yaw=2.9+Math.sin(Cu*.05)*.6,ft.pitch=.04+Math.sin(Cu*.07)*.03,L.t+=t*20;else if(L.mode==="interior"){if(!L.paused){L.veh.docked?Qo(L,t):L.t+=t;let e=L.interior.update(t,Bs);e!==Ia&&(Ia=e,$("intAct").classList.toggle("hide",!e),e&&($("intAct").textContent=Q(e.key))),Pu-=t,Pu<=0&&(Pu=.5,L.interior.drawScreens(L))}}else!L.paused&&wa<0&&(Bp(t),L.mode==="eva"?(sM(t),L.t+=t):Qo(L,t),L.veh.parts.core.lit&&L.veh.onPad,Tu+=t,Tu>20&&(Tu=0,Fs()));if(L.mode==="interior"&&L.view!=="map"){Iu%3===0&&(vp(L.paused?0:t*3),He.setRenderTarget(Ca),He.clear(),He.render(fe,Be),He.setRenderTarget(null),L.interior.viewMat.map=Ca.texture,L.interior.viewMat.needsUpdate=!L.interior.viewMat.userData.set,L.interior.viewMat.userData.set=!0);let e=L.interior;e.camera.aspect=window.innerWidth/window.innerHeight,e.camera.updateProjectionMatrix(),He.setViewport(0,0,window.innerWidth,window.innerHeight),up(e.scene,e.camera);return}if(vp(L.paused?0:t),L.view==="map"&&aM(t),wa>=0){wa++;let e=Da[L.veh.body.id].terrain,n=e?e.pending:0,s=(performance.now()-Op)/1e3;$("loadBar").style.width=`${Math.min(100,s/6*100)}%`,(s>.8&&n===0||s>7)&&(wa=-1,$("loading").classList.add("hide"))}if(Au-=t,Au<=0&&(L.mode==="flight"||L.mode==="eva")&&(Au=.1,fM()),He.setViewport(0,0,window.innerWidth,window.innerHeight),up(fe,Be),Y_(t)&&Se.gfx!=="low"&&He.render(Ap,X_),L.mode==="flight"&&L.view!=="map"&&!$("hud").classList.contains("hide")){let e=$("navWrap").getBoundingClientRect();Tp.render(He,{x:e.left,y:window.innerHeight-e.bottom,w:e.width,h:e.height})}}var Bs={x:0,y:0,up:0,down:0},Ia=null,Pu=0;Ou($("intJoy"),(i,t)=>{Bs.x=i,Bs.y=t});Il($("intUp"),()=>{Bs.up=1},()=>{Bs.up=0});Il($("intDown"),()=>{Bs.down=1},()=>{Bs.down=0});$("intPause").onclick=()=>{ut.click(),Pa()};$("intMap").onclick=()=>{ut.click(),Wi()};$("intAct").onclick=()=>{ut.click(),Ia&&gM(Ia.action)};var El={};function Wu(i){El[i]||(El[i]=new fl(i,$_));let t=El[i];i==="station"&&(t.pos.set(17.4,0,0),t.yaw=Math.PI/2,t.pitch=0,t.vel.set(0,0,0)),L.interior=t,L.mode="interior",L.view="flight",Ia=null,$("menu").classList.add("hide"),$("langSw").classList.add("hide"),$("loading").classList.add("hide"),$("hud").classList.remove("hide"),$("flightUI").classList.add("hide"),$("evaUI").classList.add("hide"),$("mapUI").classList.add("hide"),$("intUI").classList.remove("hide"),$("intAct").classList.add("hide"),$("intUD").classList.toggle("hide",i!=="station"),$("intWhere").textContent=Q(i==="base"?"whereBase":"whereStation"),t.drawScreens(L)}function Rl(){$("intUI").classList.add("hide"),L.interior=null}function zp(){L.veh=new ls,L.veh.unlimitedFuel=Se.fuel==="unlimited",L.ap=new cs(L),L.launched=!1,L.failed=!1,L.countdown=null,Vu(),Hu(),Dn.clear(),Wu("base")}function gM(i){i==="plan"?Ra(!1):i==="pad"?(Rl(),Os()):i==="sleep"?(L.veh.docked,L.t+=8*3600,L.veh.docked&&L.syncDocked(),Ye(Q("rested"))):i==="eat"?(Ye(Q("ateMeal")),ut.success()):i==="cook"?(Ye(Q("coffee")),ut.step()):i==="ship"&&(Rl(),L.mode="flight",$("flightUI").classList.remove("hide"),ft.dist=60,Ua(),_a())}var yp=i=>i.type==="rocky";function Ra(i){let t=L.plan||(L.plan={target:"moon",land:!0,site:null,station:!1}),e=L.veh,n=[["station",Q("station")],["earthOrbit",Q("earthOrbit")],...Pn.filter(o=>o.id!=="sun").map(o=>[o.id,Q(o.id)])],s=t.station?"station":t.orbitOnly?"earthOrbit":t.target,r=Ee[t.target],a=`<h2>${Q("plan")}</h2><div class="grid">`+n.map(([o,l])=>{let c=o==="station"?"#bfe3ff":o==="earthOrbit"?"#5fa8ff":Hr[o];return`<button class="btn tgt ${s===o?"on":""}" data-d="${o}"><i style="background:${c}"></i><div><span>${l}</span></div></button>`}).join("")+"</div>"+(!t.station&&!t.orbitOnly&&yp(r)?`<div class="planRow"><button class="btn ${t.land?"on":""}" id="pLand">${t.land?"\u2611":"\u2610"} ${Q("planLand")}</button>`+(t.land?`<button class="btn" id="pSite">\u{1F4CD} ${Q("pickSite")}</button><span style="color:#9fc0e0;font-size:calc(var(--fs)*.85)">${t.site?Q("siteSet"):Q("siteAuto")}</span>`:"")+"</div>":"")+'<div class="planRow">'+(i?`<button class="btn primary" id="pStart">\u{1F916} ${Q("startMission")}</button>`:`<button class="btn go" id="pLaunch">\u{1F680} ${Q("launchAuto")}</button><button class="btn" id="pPad">${Q("goPad")}</button>`)+`<button class="btn" id="pClose">${Q("close")}</button></div>`;Hs(a,o=>{o.querySelectorAll("[data-d]").forEach(l=>l.onclick=()=>{ut.click();let c=l.dataset.d;t.station=c==="station",t.orbitOnly=c==="earthOrbit",!t.station&&!t.orbitOnly?(t.target!==c&&(t.site=null),t.target=c,t.land=yp(Ee[c])):t.target="earth",Ra(i)}),$("pLand")&&($("pLand").onclick=()=>{ut.click(),t.land=!t.land,Ra(i)}),$("pSite")&&($("pSite").onclick=()=>{ut.click(),cn(),kp(Ee[t.target],l=>{t.site=l,Ra(i)})}),$("pLaunch")&&($("pLaunch").onclick=()=>{ut.click(),cn(),Rl(),Os(),_p()}),$("pPad")&&($("pPad").onclick=()=>{ut.click(),cn(),Rl(),Os()}),$("pStart")&&($("pStart").onclick=()=>{ut.click(),cn(),_p()}),$("pClose").onclick=()=>{ut.click(),cn()}})}function _p(){let i=L.plan;if(!i)return;let t=i.station||i.orbitOnly?Ee.earth:Ee[i.target];!L.ap.startMission(t,{land:!i.station&&!i.orbitOnly&&i.land,site:i.land?i.site:null,station:i.station})&&!L.ap.active()&&Ye(Q("ap_fail"))}var Lu=null;function kp(i,t){let e=L.mode==="interior";L.sitePick={body:i,site:null,cb:t},Lu={wasInterior:e},e&&$("intUI").classList.add("hide"),Wi(!0),ft.mapFocus=i,ft.selected=null,ft.mapDist=i.R*3.2;let n=x.norm(x.scale(ge(i,L.t),-1));ft.mapYaw=Math.atan2(n.z,n.x)+.35,ft.mapPitch=.25,Vp()}function Vp(){let i=$("mapInfo");i.classList.remove("hide");let t=L.sitePick;i.innerHTML=`<span>\u{1F4CD} ${Q("tapSite")}</span>`+(t.site?`<button class="btn go" id="siteOk">${Q("confirm")}</button>`:"")+`<button class="btn" id="siteX">${Q("close")}</button>`,$("siteOk")&&($("siteOk").onclick=()=>{ut.click();let e=L.sitePick;Du(),e.cb(e.site)}),$("siteX").onclick=()=>{ut.click(),Du()}}function Du(){L.sitePick=null,Wi(!1),Lu&&Lu.wasInterior&&($("intUI").classList.remove("hide"),$("flightUI").classList.add("hide"))}dl(ul());_a();Gu();Nu();requestAnimationFrame(Hp);function vM(i,t,e){let n=Ee[i],s=L.veh,r=s.parts;r.boosters.attached=r.core.attached=r.les.attached=r.fairing.attached=!1,t!=="orbitFull"&&(r.upper.attached=!1),r.lander.lit=!0,s.onPad=!1,L.launched=!0,s.body=n;let a=x.norm(x.scale(ge(n,L.t),-1)),o=x.norm(e||x.add(x.rotY(a,-.9),{x:0,y:.08,z:0}));if(t==="landed")s.r=x.scale(o,n.R+Qe(n,o,1)+.04),s.v=x.v(),s.landed=!0,r.lander.legs=!0,hn.setLegs(1);else{let l=n.R+os(n);s.r=x.scale(o,l),s.v=x.scale(x.norm(x.cross({x:0,y:1,z:0},o)),Math.sqrt(n.mu/l)),s.landed=!1}return s.q.setFromUnitVectors(new T(0,1,0),new T(o.x,o.y,o.z)),n.id}window.__ov={particles:Dn,composer:Gn,bloomPass:Uu,renderPass:Sl,teleport:vM,startEVA:Lp,enterInterior:Wu,interiors:El,enterBase:zp,sim:i=>{let t=Math.round(i*60);for(let e=0;e<t;e++)Bp(1/60),Qo(L,1/60);return L.veh.altitude()},terrainPoolSize:tl,frames:()=>Iu,game:L,cam:ft,settings:Se,toast:Ye,newLaunch:Os,toggleMap:Wi,pv:Da,renderer:He,scene:fe,camera:Be};})();
