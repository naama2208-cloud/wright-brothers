(()=>{var Gh=2;var qu=0,Wl=1,vn=2;var ia=5,ci=100,Yu=101,Zu=102;var tr=200,nr=201,Ju=202,Ku=203,Ar=204,Rr=205,$u=206,Qu=207,ed=208,td=209,nd=210,id=211,rd=212,sd=213,ad=214,od=0,ld=1,cd=2,hd=3,ud=4,dd=5,pd=6,md=7;var Wh=300,Gi=301,Wi=302,go=303,vo=304,ra=306,on=1e3,Cr=1001,xo=1002,sn=1003,fd=1004;var Kr=1005;var _t=1006,Da=1007;var At=1008;var Vn=1009,Xh=1010,jh=1011,Pr=1012,Xl=1013,Rn=1014,gn=1015,hn=1016,jl=1017,ql=1018,Xi=1020,qh=35902,Yh=1021,Zh=1022,Rt=1023,Jh=1024,Kh=1025,Lr=1026,ji=1027,Yl=1028,Zl=1029,$h=1030,Jl=1031;var Kl=1033,Rs=33776,Cs=33777,Ps=33778,Ls=33779,_o=35840,yo=35841,Mo=35842,So=35843,bo=36196,wo=37492,To=37496,Eo=37808,Ao=37809,Ro=37810,Co=37811,Po=37812,Lo=37813,Io=37814,Uo=37815,Do=37816,No=37817,Oo=37818,Fo=37819,Bo=37820,zo=37821,Is=36492,Ho=36494,ko=36495,Qh=36283,Vo=36284,Go=36285,Wo=36286;var Ds=2300,Xo=2301,Na=2302,Fc=2400,Bc=2401,zc=2402;var eu=3201;var zi="",Gt="srgb",Yn="srgb-linear",sa="linear",We="srgb";var Ti=7680;var gd=512,vd=513,xd=514,_d=515,yd=516,Md=517,Sd=518,bd=519,Hc=35044,tu=35048;var Ns="300 es",qi=2e3,Os=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Us=Math.PI/180,jo=180/Math.PI;function ir(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(vt[255&r]+vt[r>>8&255]+vt[r>>16&255]+vt[r>>24&255]+"-"+vt[255&e]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[63&t|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[255&n]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function mt(r,e,t){return Math.max(e,Math.min(t,r))}function wd(r,e){return(r%e+e)%e}function Oa(r,e,t){return(1-t)*r+t*e}function mr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Et(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ie=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],d=n[5],f=n[8],v=i[0],m=i[3],g=i[6],x=i[1],_=i[4],y=i[7],S=i[2],M=i[5],C=i[8];return s[0]=a*v+o*x+l*S,s[3]=a*m+o*_+l*M,s[6]=a*g+o*y+l*C,s[1]=c*v+h*x+p*S,s[4]=c*m+h*_+p*M,s[7]=c*g+h*y+p*C,s[2]=u*v+d*x+f*S,s[5]=u*m+d*_+f*M,s[8]=u*g+d*y+f*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*s,d=c*s-a*l,f=t*p+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=p*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fa.makeScale(e,t)),this}rotate(e){return this.premultiply(Fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new Re;function nu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Fs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Td(){let r=Fs("canvas");return r.style.display="block",r}var kc={};function br(r){r in kc||(kc[r]=!0,console.warn(r))}var He={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===We&&(r.r=An(r.r),r.g=An(r.g),r.b=An(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===We&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?sa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function An(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ki(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Vc=[.64,.33,.3,.6,.15,.06],Gc=[.2126,.7152,.0722],Wc=[.3127,.329],Xc=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ei;He.define({[Yn]:{primaries:Vc,whitePoint:Wc,transfer:sa,toXYZ:Xc,fromXYZ:jc,luminanceCoefficients:Gc,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:Vc,whitePoint:Wc,transfer:We,toXYZ:Xc,fromXYZ:jc,luminanceCoefficients:Gc,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});var qo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=Fs("canvas")),Ei.width=e.width,Ei.height=e.height;let n=Ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*An(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*An(t[n]/255)):t[n]=An(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ed=0,Bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ba(i[a].image)):s.push(Ba(i[a]))}else s=Ba(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ba(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ad=0,Ft=class r extends Gn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ir(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null,Ft.DEFAULT_MAPPING=Wh,Ft.DEFAULT_ANISOTROPY=1;var ke=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,S=(g+1)/2,M=(h+u)/4,C=(p+v)/4,R=(f+m)/4;return _>y&&_>S?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=M/n,s=C/n):y>S?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=M/i,s=R/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=C/s,i=R/s),this.set(n,i,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(p-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ke(0,0,e,t),this.scissorTest=!1,this.viewport=new ke(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ft(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zs=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],p=n[i+3],u=s[a+0],d=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=d,e[t+2]=f,void(e[t+3]=v);if(p!==v||l!==u||c!==d||h!==f){let m=1-o,g=l*u+c*d+h*f+p*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let S=Math.sqrt(_),M=Math.atan2(S,g*x);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S}let y=o*x;if(l=l*m+u*y,c=c*m+d*y,h=h*m+f*y,p=p*m+v*y,m===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=S,c*=S,h*=S,p*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],p=s[a],u=s[a+1],d=s[a+2],f=s[a+3];return e[t]=o*f+h*p+l*d-c*u,e[t+1]=l*f+h*u+c*p-o*d,e[t+2]=c*f+h*d+o*u-l*p,e[t+3]=h*f-o*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),p=o(s/2),u=l(n/2),d=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*p+c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p-u*d*f;break;case"YXZ":this._x=u*h*p+c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p+u*d*f;break;case"ZXY":this._x=u*h*p-c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p-u*d*f;break;case"ZYX":this._x=u*h*p-c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p+u*d*f;break;case"YZX":this._x=u*h*p+c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p-u*d*f;break;case"XZY":this._x=u*h*p-c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*p+this._w*u,this._x=n*p+this._x*u,this._y=i*p+this._y*u,this._z=s*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),p=2*(s*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-s*p,this.z=i+l*p+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},za=new E,qc=new Pt,Bt=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(s,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Qr.subVectors(this.max,fr),Ai.subVectors(e.a,fr),Ri.subVectors(e.b,fr),Ci.subVectors(e.c,fr),Dn.subVectors(Ri,Ai),Nn.subVectors(Ci,Ri),ni.subVectors(Ai,Ci);let t=[0,-Dn.z,Dn.y,0,-Nn.z,Nn.y,0,-ni.z,ni.y,Dn.z,0,-Dn.x,Nn.z,0,-Nn.x,ni.z,0,-ni.x,-Dn.y,Dn.x,0,-Nn.y,Nn.x,0,-ni.y,ni.x,0];return!!Ha(t,Ai,Ri,Ci,Qr)&&(t=[1,0,0,0,1,0,0,0,1],!!Ha(t,Ai,Ri,Ci,Qr)&&(es.crossVectors(Dn,Nn),t=[es.x,es.y,es.z],Ha(t,Ai,Ri,Ci,Qr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(tn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yn=[new E,new E,new E,new E,new E,new E,new E,new E],tn=new E,$r=new Bt,Ai=new E,Ri=new E,Ci=new E,Dn=new E,Nn=new E,ni=new E,fr=new E,Qr=new E,es=new E,ii=new E;function Ha(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ii.fromArray(r,s);let o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rd=new Bt,gr=new E,ka=new E,ln=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(ka)),this.expandByPoint(gr.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mn=new E,Va=new E,ts=new E,On=new E,Ga=new E,ns=new E,Wa=new E,Yi=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Va.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Va);let s=.5*e.distanceTo(t),a=-this.direction.dot(ts),o=On.dot(this.direction),l=-On.dot(ts),c=On.lengthSq(),h=Math.abs(1-a*a),p,u,d,f;if(h>0)if(p=a*l-o,u=a*o-l,f=s*h,p>=0)if(u>=-f)if(u<=f){let v=1/h;p*=v,u*=v,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-f?(p=Math.max(0,-(-a*s+o)),u=p>0?-s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c):u<=f?(p=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(p=Math.max(0,-(a*s+o)),u=p>0?s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c);else u=a>0?-s:s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Va).addScaledVector(ts,u),d}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let n=Mn.dot(this.direction),i=Mn.dot(Mn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,i,s){Ga.subVectors(t,e),ns.subVectors(n,e),Wa.crossVectors(Ga,ns);let a,o=this.direction.dot(Wa);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}On.subVectors(this.origin,e);let l=a*this.direction.dot(ns.crossVectors(On,ns));if(l<0)return null;let c=a*this.direction.dot(Ga.cross(On));if(c<0||l+c>o)return null;let h=-a*On.dot(Wa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class r{constructor(e,t,n,i,s,a,o,l,c,h,p,u,d,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,p,u,d,f,v,m)}set(e,t,n,i,s,a,o,l,c,h,p,u,d,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=u,g[3]=d,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Pi.setFromMatrixColumn(e,0).length(),s=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*p,f=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+f*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=f+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*p,f=c*h,v=c*p;t[0]=u+v*o,t[4]=f*o-d,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=d*o-f,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*p,f=c*h,v=c*p;t[0]=u-v*o,t[4]=-a*p,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*p,f=o*h,v=o*p;t[0]=l*h,t[4]=f*c-d,t[8]=u*c+v,t[1]=l*p,t[5]=v*c+u,t[9]=d*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-u*p,t[8]=f*p+d,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*p+f,t[10]=u-v*p}else if(e.order==="XZY"){let u=a*l,d=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+v,t[5]=a*h,t[9]=d*p-f,t[2]=f*p-d,t[6]=o*h,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Pd)}lookAt(e,t,n){let i=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Fn.crossVectors(n,Nt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Fn.crossVectors(n,Nt)),Fn.normalize(),is.crossVectors(Nt,Fn),i[0]=Fn.x,i[4]=is.x,i[8]=Nt.x,i[1]=Fn.y,i[5]=is.y,i[9]=Nt.y,i[2]=Fn.z,i[6]=is.z,i[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],d=n[13],f=n[2],v=n[6],m=n[10],g=n[14],x=n[3],_=n[7],y=n[11],S=n[15],M=i[0],C=i[4],R=i[8],L=i[12],F=i[1],O=i[5],z=i[9],G=i[13],W=i[2],Y=i[6],I=i[10],V=i[14],Z=i[3],ae=i[7],le=i[11],K=i[15];return s[0]=a*M+o*F+l*W+c*Z,s[4]=a*C+o*O+l*Y+c*ae,s[8]=a*R+o*z+l*I+c*le,s[12]=a*L+o*G+l*V+c*K,s[1]=h*M+p*F+u*W+d*Z,s[5]=h*C+p*O+u*Y+d*ae,s[9]=h*R+p*z+u*I+d*le,s[13]=h*L+p*G+u*V+d*K,s[2]=f*M+v*F+m*W+g*Z,s[6]=f*C+v*O+m*Y+g*ae,s[10]=f*R+v*z+m*I+g*le,s[14]=f*L+v*G+m*V+g*K,s[3]=x*M+_*F+y*W+S*Z,s[7]=x*C+_*O+y*Y+S*ae,s[11]=x*R+_*z+y*I+S*le,s[15]=x*L+_*G+y*V+S*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],d=e[14];return e[3]*(+s*l*p-i*c*p-s*o*u+n*c*u+i*o*d-n*l*d)+e[7]*(+t*l*d-t*c*u+s*a*u-i*a*d+i*c*h-s*l*h)+e[11]*(+t*c*p-t*o*d-s*a*p+n*a*d+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*p+t*o*u+i*a*p-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],d=e[11],f=e[12],v=e[13],m=e[14],g=e[15],x=p*m*c-v*u*c+v*l*d-o*m*d-p*l*g+o*u*g,_=f*u*c-h*m*c-f*l*d+a*m*d+h*l*g-a*u*g,y=h*v*c-f*p*c+f*o*d-a*v*d-h*o*g+a*p*g,S=f*p*l-h*v*l-f*o*u+a*v*u+h*o*m-a*p*m,M=t*x+n*_+i*y+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=x*C,e[1]=(v*u*s-p*m*s-v*i*d+n*m*d+p*i*g-n*u*g)*C,e[2]=(o*m*s-v*l*s+v*i*c-n*m*c-o*i*g+n*l*g)*C,e[3]=(p*l*s-o*u*s-p*i*c+n*u*c+o*i*d-n*l*d)*C,e[4]=_*C,e[5]=(h*m*s-f*u*s+f*i*d-t*m*d-h*i*g+t*u*g)*C,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*g-t*l*g)*C,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*d+t*l*d)*C,e[8]=y*C,e[9]=(f*p*s-h*v*s-f*n*d+t*v*d+h*n*g-t*p*g)*C,e[10]=(a*v*s-f*o*s+f*n*c-t*v*c-a*n*g+t*o*g)*C,e[11]=(h*o*s-a*p*s-h*n*c+t*p*c+a*n*d-t*o*d)*C,e[12]=S*C,e[13]=(h*v*i-f*p*i+f*n*u-t*v*u-h*n*m+t*p*m)*C,e[14]=(f*o*i-a*v*i-f*n*l+t*v*l+a*n*m-t*o*m)*C,e[15]=(a*p*i-h*o*i+h*n*l-t*p*l-a*n*u+t*o*u)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,p=o+o,u=s*c,d=s*h,f=s*p,v=a*h,m=a*p,g=o*p,x=l*c,_=l*h,y=l*p,S=n.x,M=n.y,C=n.z;return i[0]=(1-(v+g))*S,i[1]=(d+y)*S,i[2]=(f-_)*S,i[3]=0,i[4]=(d-y)*M,i[5]=(1-(u+g))*M,i[6]=(m+x)*M,i[7]=0,i[8]=(f+_)*C,i[9]=(m-x)*C,i[10]=(1-(u+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Pi.set(i[0],i[1],i[2]).length(),a=Pi.set(i[4],i[5],i[6]).length(),o=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],nn.copy(this);let l=1/s,c=1/a,h=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=c,nn.elements[5]*=c,nn.elements[6]*=c,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,t.setFromRotationMatrix(nn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),p=(t+e)/(t-e),u=(n+i)/(n-i),d,f;if(o===qi)d=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Os)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),p=1/(a-s),u=(t+e)*c,d=(n+i)*h,f,v;if(o===qi)f=(a+s)*p,v=-2*p;else{if(o!==Os)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*p,v=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pi=new E,nn=new Me,Cd=new E(0,0,0),Pd=new E(1,1,1),Fn=new E,is=new E,Nt=new E,Yc=new Me,Zc=new Pt,Lt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],p=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Ld=0,Jc=new E,Li=new Pt,Sn=new Me,rs=new E,vr=new E,Id=new E,Ud=new Pt,Kc=new E(1,0,0),$c=new E(0,1,0),Qc=new E(0,0,1),eh={type:"added"},Dd={type:"removed"},Ii={type:"childadded",child:null},Xa={type:"childremoved",child:null},bt=class r extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new Lt,n=new Pt,i=new E(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis($c,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis($c,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rs.copy(e):rs.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(vr,rs,this.up):Sn.lookAt(rs,vr,this.up),this.quaternion.setFromRotationMatrix(Sn),i&&(Sn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(Sn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eh),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eh),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};bt.DEFAULT_UP=new E(0,1,0),bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new E,bn=new E,ja=new E,wn=new E,Ui=new E,Di=new E,th=new E,qa=new E,Ya=new E,Za=new E,Ja=new ke,Ka=new ke,$a=new ke,Hn=class r{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rn.subVectors(e,t),i.cross(rn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){rn.subVectors(i,t),bn.subVectors(n,t),ja.subVectors(e,t);let a=rn.dot(rn),o=rn.dot(bn),l=rn.dot(ja),c=bn.dot(bn),h=bn.dot(ja),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wn)!==null&&wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ja.setScalar(0),Ka.setScalar(0),$a.setScalar(0),Ja.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,n),$a.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ja,s.x),a.addScaledVector(Ka,s.y),a.addScaledVector($a,s.z),a}static isFrontFacing(e,t,n,i){return rn.subVectors(n,t),bn.subVectors(e,t),rn.cross(bn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),.5*rn.cross(bn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ui.subVectors(i,n),Di.subVectors(s,n),qa.subVectors(e,n);let l=Ui.dot(qa),c=Di.dot(qa);if(l<=0&&c<=0)return t.copy(n);Ya.subVectors(e,i);let h=Ui.dot(Ya),p=Di.dot(Ya);if(h>=0&&p<=h)return t.copy(i);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ui,a);Za.subVectors(e,s);let d=Ui.dot(Za),f=Di.dot(Za);if(f>=0&&d<=f)return t.copy(s);let v=d*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Di,o);let m=h*f-d*p;if(m<=0&&p-h>=0&&d-f>=0)return th.subVectors(s,i),o=(p-h)/(p-h+(d-f)),t.copy(i).addScaledVector(th,o);let g=1/(m+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(Ui,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Qa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=wd(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Qa(a,s,e+1/3),this.g=Qa(a,s,e),this.b=Qa(a,s,e-1/3)}return He.toWorkingColorSpace(this,i),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return He.fromWorkingColorSpace(xt.copy(this),e),65536*Math.round(mt(255*xt.r,0,255))+256*Math.round(mt(255*xt.g,0,255))+Math.round(mt(255*xt.b,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(xt.copy(this),t);let n=xt.r,i=xt.g,s=xt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=Gt){He.fromWorkingColorSpace(xt.copy(this),e);let t=xt.r,n=xt.g,i=xt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(ss);let n=Oa(Bn.h,ss.h,t),i=Oa(Bn.s,ss.s,t),s=Oa(Bn.l,ss.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new Le;Le.NAMES=iu;var Nd=0,Wn=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ir(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ar,this.blendDst=Rr,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ar&&(n.blendSrc=this.blendSrc),this.blendDst!==Rr&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ks=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},En=Od();function Od(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Fd(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=mt(r,-65504,65504),En.floatView[0]=r;let e=En.uint32View[0],t=e>>23&511;return En.baseTable[t]+((8388607&e)>>En.shiftTable[t])}function Bd(r){let e=r>>10;return En.uint32View[0]=En.mantissaTable[En.offsetTable[e]+(1023&r)]+En.exponentTable[e],En.floatView[0]}var aa={toHalfFloat:Fd,fromHalfFloat:Bd},lt=new E,as=new ie,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix3(e),this.setXY(t,as.x,as.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}};var Vs=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gs=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var fe=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},zd=0,Vt=new Me,eo=new bt,Ni=new E,Ot=new Bt,xr=new Bt,pt=new E,ze=class r extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nu(e)?Gs:Vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Re().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,n){return Vt.makeTranslation(e,t,n),this.applyMatrix4(Vt),this}scale(e,t,n){return Vt.makeScale(e,t,n),this.applyMatrix4(Vt),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new E,1/0);if(e){let n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(Ot.min,xr.min),Ot.expandByPoint(pt),pt.addVectors(Ot.max,xr.max),Ot.expandByPoint(pt)):(Ot.expandByPoint(xr.min),Ot.expandByPoint(xr.max))}Ot.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)pt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(pt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pt.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(e,c),pt.add(Ni)),i=Math.max(i,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new E,l[R]=new E;let c=new E,h=new E,p=new E,u=new ie,d=new ie,f=new ie,v=new E,m=new E;function g(R,L,F){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),p.fromBufferAttribute(n,F),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,F),h.sub(c),p.sub(c),d.sub(u),f.sub(u);let O=1/(d.x*f.y-f.x*d.y);isFinite(O)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(p,-d.y).multiplyScalar(O),m.copy(p).multiplyScalar(d.x).addScaledVector(h,-f.x).multiplyScalar(O),o[R].add(v),o[L].add(v),o[F].add(v),l[R].add(m),l[L].add(m),l[F].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,L=x.length;R<L;++R){let F=x[R],O=F.start;for(let z=O,G=O+F.count;z<G;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new E,y=new E,S=new E,M=new E;function C(R){S.fromBufferAttribute(i,R),M.copy(S);let L=o[R];_.copy(L),_.sub(S.multiplyScalar(S.dot(L))).normalize(),y.crossVectors(M,L);let F=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,F)}for(let R=0,L=x.length;R<L;++R){let F=x[R],O=F.start;for(let z=O,G=O+F.count;z<G;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new E,s=new E,a=new E,o=new E,l=new E,c=new E,h=new E,p=new E;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),p.subVectors(i,s),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,f=0;for(let v=0,m=l.length;v<m;v++){d=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)u[f++]=c[d++]}return new it(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],p=s[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new Me,ri=new Yi,os=new ln,ih=new E,ls=new E,cs=new E,hs=new E,to=new E,us=new E,rh=new E,ds=new E,Fe=class extends bt{constructor(e=new ze,t=new ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],p=s[l];h!==0&&(to.fromBufferAttribute(p,e),a?us.addScaledVector(to,h):us.addScaledVector(to.sub(t),h))}t.add(us)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(s),ri.copy(e.ray).recast(e.near),os.containsPoint(ri.origin)===!1&&(ri.intersectSphere(os,ih)===null||ri.origin.distanceToSquared(ih)>(e.far-e.near)**2))return;nh.copy(s).invert(),ri.copy(e.ray).applyMatrix4(nh),n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ri)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=a[m.materialIndex];for(let x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));x<_;x+=3)i=ps(this,g,e,n,c,h,p,o.getX(x),o.getX(x+1),o.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);f<v;f+=3)i=ps(this,a,e,n,c,h,p,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=a[m.materialIndex];for(let x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));x<_;x+=3)i=ps(this,g,e,n,c,h,p,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);f<v;f+=3)i=ps(this,a,e,n,c,h,p,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function ps(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,ls),r.getVertexPosition(l,cs),r.getVertexPosition(c,hs);let h=(function(p,u,d,f,v,m,g,x){let _;if(_=u.side===1?f.intersectTriangle(g,m,v,!0,x):f.intersectTriangle(v,m,g,u.side===0,x),_===null)return null;ds.copy(x),ds.applyMatrix4(p.matrixWorld);let y=d.ray.origin.distanceTo(ds);return y<d.near||y>d.far?null:{distance:y,point:ds.clone(),object:p}})(r,e,t,n,ls,cs,hs,rh);if(h){let p=new E;Hn.getBarycoord(rh,ls,cs,hs,p),i&&(h.uv=Hn.getInterpolatedAttribute(i,o,l,c,p,new ie)),s&&(h.uv1=Hn.getInterpolatedAttribute(s,o,l,c,p,new ie)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,l,c,p,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new E,materialIndex:0};Hn.getNormal(ls,cs,hs,u.normal),h.face=u,h.barycoord=p}return h}var cn=class r extends ze{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,d=0;function f(v,m,g,x,_,y,S,M,C,R,L){let F=y/C,O=S/R,z=y/2,G=S/2,W=M/2,Y=C+1,I=R+1,V=0,Z=0,ae=new E;for(let le=0;le<I;le++){let K=le*O-G;for(let re=0;re<Y;re++){let de=re*F-z;ae[v]=de*x,ae[m]=K*_,ae[g]=W,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[g]=M>0?1:-1,h.push(ae.x,ae.y,ae.z),p.push(re/C),p.push(1-le/R),V+=1}}for(let le=0;le<R;le++)for(let K=0;K<C;K++){let re=u+K+Y*le,de=u+K+Y*(le+1),me=u+(K+1)+Y*(le+1),ce=u+(K+1)+Y*le;l.push(re,de,ce),l.push(de,me,ce),Z+=6}o.addGroup(d,Z,L),d+=Z,u+=V}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Mt(r){let e={};for(let t=0;t<r.length;t++){let n=Zi(r[t]);for(let i in n)e[i]=n[i]}return e}function ru(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var Hd={clone:Zi,merge:Mt},rt=class extends Wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},di=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zn=new E,sh=new ie,ah=new ie,St=class extends di{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*jo*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Us*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*jo*Math.atan(Math.tan(.5*Us*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,sh,ah),t.subVectors(ah,sh)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Us*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oi=-90,Jo=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St(Oi,1,e,t);i.layers=this.layers,this.add(i);let s=new St(Oi,1,e,t);s.layers=this.layers,this.add(s);let a=new St(Oi,1,e,t);a.layers=this.layers,this.add(a);let o=new St(Oi,1,e,t);o.layers=this.layers,this.add(o);let l=new St(Oi,1,e,t);l.layers=this.layers,this.add(l);let c=new St(Oi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Os)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ws=class extends Ft{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Gi,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ws(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new cn(5,5,5),s=new rt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Fe(i,s),o=t.minFilter;return t.minFilter===At&&(t.minFilter=_t),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},no=new E,kd=new E,Vd=new Re,Tn=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=no.subVectors(n,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(no),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vd.getNormalMatrix(e),i=this.coplanarPoint(no).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},si=new ln,ms=new E,Xn=class{constructor(e=new Tn,t=new Tn,n=new Tn,i=new Tn,s=new Tn,a=new Tn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],p=i[6],u=i[7],d=i[8],f=i[9],v=i[10],m=i[11],g=i[12],x=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-s,u-c,m-d,y-g).normalize(),n[1].setComponents(l+s,u+c,m+d,y+g).normalize(),n[2].setComponents(l+a,u+h,m+f,y+x).normalize(),n[3].setComponents(l-a,u-h,m-f,y-x).normalize(),n[4].setComponents(l-o,u-p,m-v,y-_).normalize(),t===qi)n[5].setComponents(l+o,u+p,m+v,y+_).normalize();else{if(t!==Os)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,p,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ms.x=i.normal.x>0?e.max.x:e.min.x,ms.y=i.normal.y>0?e.max.y:e.min.y,ms.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ms)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function su(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Gd(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),p;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)p=r.FLOAT;else if(o instanceof Uint16Array)p=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=r.SHORT;else if(o instanceof Uint32Array)p=r.UNSIGNED_INT;else if(o instanceof Int32Array)p=r.INT;else if(o instanceof Int8Array)p=r.BYTE;else if(o instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);p=r.UNSIGNED_BYTE}return{buffer:h,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((p,u)=>p.start-u.start));let h=0;for(let p=1;p<c.length;p++){let u=c[h],d=c[p];d.start<=u.start+u.count+1?u.count=Math.max(u.count,d.start+d.count-u.start):(++h,c[h]=d)}c.length=h+1;for(let p=0,u=c.length;p<u;p++){let d=c[p];r.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ir=class r extends ze{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,p=e/o,u=t/l,d=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let _=0;_<c;_++){let y=_*p-s;f.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+c*g,y=x+c*(g+1),S=x+1+c*(g+1),M=x+1+c*g;d.push(_,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ee={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},oe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},fn={basic:{uniforms:Mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Mt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Mt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Mt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Mt([oe.points,oe.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Mt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Mt([oe.common,oe.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Mt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Mt([oe.sprite,oe.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:Mt([oe.common,oe.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:Mt([oe.lights,oe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};fn.physical={uniforms:Mt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var fs={r:0,b:0,g:0},ai=new Lt,Wd=new Me;function Xd(r,e,t,n,i,s,a){let o=new Le(0),l,c,h=s===!0?0:1,p=null,u=0,d=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(fs,ru(r)),n.buffers.color.setClear(fs.r,fs.g,fs.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,x=f(m);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===ra)?(c===void 0&&(c=new Fe(new cn(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:Zi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ai.copy(g.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wd.makeRotationFromEuler(ai)),c.material.toneMapped=He.getTransfer(x.colorSpace)!==We,p===x&&u===x.version&&d===r.toneMapping||(c.material.needsUpdate=!0,p=x,u=x.version,d=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Fe(new Ir(2,2),new rt({name:"BackgroundMaterial",uniforms:Zi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=He.getTransfer(x.colorSpace)!==We,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),p===x&&u===x.version&&d===r.toneMapping||(l.material.needsUpdate=!0,p=x,u=x.version,d=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function jd(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let x=[],_=[],y=[];for(let S=0;S<t;S++)x[S]=0,_[S]=0,y[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function p(g){u(g,0)}function u(g,x){let _=s.newAttributes,y=s.enabledAttributes,S=s.attributeDivisors;_[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),S[g]!==x&&(r.vertexAttribDivisor(g,x),S[g]=x)}function d(){let g=s.newAttributes,x=s.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==g[_]&&(r.disableVertexAttribArray(_),x[_]=0)}function f(g,x,_,y,S,M,C){C===!0?r.vertexAttribIPointer(g,x,_,S,M):r.vertexAttribPointer(g,x,_,y,S,M)}function v(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,x,_,y,S){let M=!1,C=(function(R,L,F){let O=F.wireframe===!0,z=n[R.id];z===void 0&&(z={},n[R.id]=z);let G=z[L.id];G===void 0&&(G={},z[L.id]=G);let W=G[O];return W===void 0&&(W=c(r.createVertexArray()),G[O]=W),W})(y,_,x);s!==C&&(s=C,o(s.object)),M=(function(R,L,F,O){let z=s.attributes,G=L.attributes,W=0,Y=F.getAttributes();for(let I in Y)if(Y[I].location>=0){let V=z[I],Z=G[I];if(Z===void 0&&(I==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),I==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),V===void 0||V.attribute!==Z||Z&&V.data!==Z.data)return!0;W++}return s.attributesNum!==W||s.index!==O})(g,y,_,S),M&&(function(R,L,F,O){let z={},G=L.attributes,W=0,Y=F.getAttributes();for(let I in Y)if(Y[I].location>=0){let V=G[I];V===void 0&&(I==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),I==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let Z={};Z.attribute=V,V&&V.data&&(Z.data=V.data),z[I]=Z,W++}s.attributes=z,s.attributesNum=W,s.index=O})(g,y,_,S),S!==null&&e.update(S,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(R,L,F,O){h();let z=O.attributes,G=F.getAttributes(),W=L.defaultAttributeValues;for(let Y in G){let I=G[Y];if(I.location>=0){let V=z[Y];if(V===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let Z=V.normalized,ae=V.itemSize,le=e.get(V);if(le===void 0)continue;let K=le.buffer,re=le.type,de=le.bytesPerElement,me=re===r.INT||re===r.UNSIGNED_INT||V.gpuType===Xl;if(V.isInterleavedBufferAttribute){let ce=V.data,A=ce.stride,T=V.offset;if(ce.isInstancedInterleavedBuffer){for(let B=0;B<I.locationSize;B++)u(I.location+B,ce.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let B=0;B<I.locationSize;B++)p(I.location+B);r.bindBuffer(r.ARRAY_BUFFER,K);for(let B=0;B<I.locationSize;B++)f(I.location+B,ae/I.locationSize,re,Z,A*de,(T+ae/I.locationSize*B)*de,me)}else{if(V.isInstancedBufferAttribute){for(let ce=0;ce<I.locationSize;ce++)u(I.location+ce,V.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<I.locationSize;ce++)p(I.location+ce);r.bindBuffer(r.ARRAY_BUFFER,K);for(let ce=0;ce<I.locationSize;ce++)f(I.location+ce,ae/I.locationSize,re,Z,ae*de,ae/I.locationSize*ce*de,me)}}else if(W!==void 0){let Z=W[Y];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(I.location,Z);break;case 3:r.vertexAttrib3fv(I.location,Z);break;case 4:r.vertexAttrib4fv(I.location,Z);break;default:r.vertexAttrib1fv(I.location,Z)}}}}d()})(g,x,_,y),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let x=n[g];for(let _ in x){let y=x[_];for(let S in y)l(y[S].object),delete y[S];delete x[_]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let _ in x){let y=x[_];for(let S in y)l(y[S].object),delete y[S];delete x[_]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let _=n[x];if(_[g.id]===void 0)continue;let y=_[g.id];for(let S in y)l(y[S].object),delete y[S];delete _[g.id]}},initAttributes:h,enableAttribute:p,disableUnusedAttributes:d}}function qd(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let p=0;p<o;p++)h+=a[p]*l[p];t.update(h,n,1)}}}function Yd(r,e,t,n){let i;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(u){return u===Rt||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let d=u===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Vn&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==gn&&!d)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:p>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Zd(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Tn,o=new Re,l={value:null,needsUpdate:!1};function c(h,p,u,d){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,d!==!0||v===null){let m=u+4*f,g=p.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,_=u;x!==f;++x,_+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||n!==0||i;return i=p,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,u){let d=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!i||d===null||d.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,x=4*g,_=m.clippingState||null;l.value=_,_=c(d,p,x,u);for(let y=0;y!==x;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function Jd(r){let e=new WeakMap;function t(i,s){return s===go?i.mapping=Gi:s===vo&&(i.mapping=Wi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===go||s===vo){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Ko(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Xs=class extends di{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=[.125,.215,.35,.446,.526,.582],_r=20,io=new Xs,lh=new Le,ro=null,so=0,ao=0,oo=!1,li=(1+Math.sqrt(5))/2,Fi=1/li,ch=[new E(-li,Fi,0),new E(li,Fi,0),new E(-Fi,0,li),new E(Fi,0,li),new E(0,li,-Fi),new E(0,li,Fi),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Ji=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ro=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ro,so,ao),this._renderer.xr.enabled=oo,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ro=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:hn,format:Rt,colorSpace:Yn,depthBuffer:!1},i=hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,p=a-4+1+oh.length;for(let u=0;u<p;u++){let d=Math.pow(2,h);l.push(d);let f=1/d;u>a-4?f=oh[u-a+4-1]:u===0&&(f=0),c.push(f);let v=1/(d-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,y=6,S=3,M=2,C=1,R=new Float32Array(S*y*_),L=new Float32Array(M*y*_),F=new Float32Array(C*y*_);for(let z=0;z<_;z++){let G=z%3*2/3-1,W=z>2?0:-1,Y=[G,W,0,G+2/3,W,0,G+2/3,W+1,0,G,W,0,G+2/3,W+1,0,G,W+1,0];R.set(Y,S*y*z),L.set(x,M*y*z);let I=[z,z,z,z,z,z];F.set(I,C*y*z)}let O=new ze;O.setAttribute("position",new it(R,S)),O.setAttribute("uv",new it(L,M)),O.setAttribute("faceIndex",new it(F,C)),o.push(O),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(_r),h=new E(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:$l(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,n,i){let s=new St(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(lh),l.toneMapping=0,l.autoClear=!1;let p=new ks({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Fe(new cn,p),d=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,d=!0):(p.color.copy(lh),d=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;gs(i,m*g,v>2?g:0,g,g),l.setRenderTarget(i),d&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Gi||e.mapping===Wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Fe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;gs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,io)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ch[(i-s-1)%ch.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Fe(this._lodPlanes[i],c),p=c.uniforms,u=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/d,v=isFinite(s)?1+Math.floor(3*f):_r;v>_r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<_r;++y){let S=y/f,M=Math.exp(-S*S/2);m.push(M),y===0?g+=M:y<v&&(g+=2*M)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:x}=this;p.dTheta.value=d,p.mipInt.value=x-n;let _=this._sizeLods[i];gs(t,3*_*(i>x-4?i-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,io)}};function hh(r,e,t){let n=new wt(r,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function uh(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function dh(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $l(){return`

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
	`}function Kd(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===go||s===vo,o=s===Gi||s===Wi;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Ji(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(p){let u=0,d=6;for(let f=0;f<d;f++)p[f]!==void 0&&u++;return u===d})(h)?(t===null&&(t=new Ji(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function $d(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qd(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let u=c.morphAttributes[p];for(let d=0,f=u.length;d<f;d++)e.remove(u[d])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],_=v[m+1],y=v[m+2];c.push(x,_,_,y,y,x)}}else{if(p===void 0)return;{let v=p.array;u=p.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,_=m+1,y=m+2;c.push(x,_,_,y,y,x)}}}let d=new(nu(c)?Gs:Vs)(c,1);d.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,d)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let u=h[p];for(let d=0,f=u.length;d<f;d++)e.update(u[d],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function ep(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let p=0;p<c;p++)h+=l[p];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{p.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=l[d]*h[d];t.update(u,n,1)}}}function tp(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function np(r,e,t){let n=new WeakMap,i=new ke;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,p=n.get(a);if(p===void 0||p.count!==h){let R=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;u===!0&&(x=1),d===!0&&(x=2),f===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*y*4*h),M=new zs(S,_,y,h);M.type=gn,M.needsUpdate=!0;let C=4*x;for(let L=0;L<h;L++){let F=v[L],O=m[L],z=g[L],G=_*y*4*L;for(let W=0;W<F.count;W++){let Y=W*C;u===!0&&(i.fromBufferAttribute(F,W),S[G+Y+0]=i.x,S[G+Y+1]=i.y,S[G+Y+2]=i.z,S[G+Y+3]=0),d===!0&&(i.fromBufferAttribute(O,W),S[G+Y+4]=i.x,S[G+Y+5]=i.y,S[G+Y+6]=i.z,S[G+Y+7]=0),f===!0&&(i.fromBufferAttribute(z,W),S[G+Y+8]=i.x,S[G+Y+9]=i.y,S[G+Y+10]=i.z,S[G+Y+11]=z.itemSize===4?i.w:1)}}p={count:h,texture:M,size:new ie(_,y)},n.set(a,p),a.addEventListener("dispose",R)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let d=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}}}function ip(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Ki=class extends Ft{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==Lr&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Lr&&(n=Rn),n===void 0&&h===ji&&(n=Xi),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},au=new Ft,ph=new Ki(1,1),ou=new zs,lu=new Zo,cu=new Ws,mh=[],fh=[],gh=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function rr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=mh[i];if(s===void 0&&(s=new Float32Array(i),mh[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ht(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function ut(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function oa(r,e){let t=fh[e];t===void 0&&(t=new Int32Array(e),fh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function rp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function sp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;r.uniform2fv(this.addr,e),ut(t,e)}}function ap(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ht(t,e))return;r.uniform3fv(this.addr,e),ut(t,e)}}function op(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;r.uniform4fv(this.addr,e),ut(t,e)}}function lp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,n))return;xh.set(n),r.uniformMatrix2fv(this.addr,!1,xh),ut(t,n)}}function cp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,n))return;vh.set(n),r.uniformMatrix3fv(this.addr,!1,vh),ut(t,n)}}function hp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,n))return;gh.set(n),r.uniformMatrix4fv(this.addr,!1,gh),ut(t,n)}}function up(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function dp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;r.uniform2iv(this.addr,e),ut(t,e)}}function pp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;r.uniform3iv(this.addr,e),ut(t,e)}}function mp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;r.uniform4iv(this.addr,e),ut(t,e)}}function fp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function gp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;r.uniform2uiv(this.addr,e),ut(t,e)}}function vp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;r.uniform3uiv(this.addr,e),ut(t,e)}}function xp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;r.uniform4uiv(this.addr,e),ut(t,e)}}function _p(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(ph.compareFunction=515,s=ph):s=au,t.setTexture2D(e||s,i)}function yp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||lu,i)}function Mp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||cu,i)}function Sp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ou,i)}function bp(r,e){r.uniform1fv(this.addr,e)}function wp(r,e){let t=rr(e,this.size,2);r.uniform2fv(this.addr,t)}function Tp(r,e){let t=rr(e,this.size,3);r.uniform3fv(this.addr,t)}function Ep(r,e){let t=rr(e,this.size,4);r.uniform4fv(this.addr,t)}function Ap(r,e){let t=rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Rp(r,e){let t=rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Cp(r,e){let t=rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Pp(r,e){r.uniform1iv(this.addr,e)}function Lp(r,e){r.uniform2iv(this.addr,e)}function Ip(r,e){r.uniform3iv(this.addr,e)}function Up(r,e){r.uniform4iv(this.addr,e)}function Dp(r,e){r.uniform1uiv(this.addr,e)}function Np(r,e){r.uniform2uiv(this.addr,e)}function Op(r,e){r.uniform3uiv(this.addr,e)}function Fp(r,e){r.uniform4uiv(this.addr,e)}function Bp(r,e,t){let n=this.cache,i=e.length,s=oa(t,i);ht(n,s)||(r.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||au,s[a])}function zp(r,e,t){let n=this.cache,i=e.length,s=oa(t,i);ht(n,s)||(r.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||lu,s[a])}function Hp(r,e,t){let n=this.cache,i=e.length,s=oa(t,i);ht(n,s)||(r.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||cu,s[a])}function kp(r,e,t){let n=this.cache,i=e.length,s=oa(t,i);ht(n,s)||(r.uniform1iv(this.addr,s),ut(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ou,s[a])}var $o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return rp;case 35664:return sp;case 35665:return ap;case 35666:return op;case 35674:return lp;case 35675:return cp;case 35676:return hp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return fp;case 36294:return gp;case 36295:return vp;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return yp;case 35680:case 36300:case 36308:case 36293:return Mp;case 36289:case 36303:case 36311:case 36292:return Sp}})(t.type)}},Qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return bp;case 35664:return wp;case 35665:return Tp;case 35666:return Ep;case 35674:return Ap;case 35675:return Rp;case 35676:return Cp;case 5124:case 35670:return Pp;case 35667:case 35671:return Lp;case 35668:case 35672:return Ip;case 35669:case 35673:return Up;case 5125:return Dp;case 36294:return Np;case 36295:return Op;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return kp}})(t.type)}},el=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},lo=/(\w+)(\])?(\[|\.)?/g;function _h(r,e){r.seq.push(e),r.map[e.id]=e}function Vp(r,e,t){let n=r.name,i=n.length;for(lo.lastIndex=0;;){let s=lo.exec(n),a=lo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){_h(t,c===void 0?new $o(o,r,e):new Qo(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new el(o),_h(t,h)),t=h}}}var Vi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Vp(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function yh(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Gp=0,Mh=new Re;function Sh(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let d=p;d<u;d++){let f=d+1;h.push(`${f===l?">":" "} ${f}: ${c[d]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Wp(r,e){let t=(function(n){He._getMatrix(Mh,He.workingColorSpace,n);let i=`mat3( ${Mh.elements.map((s=>s.toFixed(4)))} )`;switch(He.getTransfer(n)){case sa:return[i,"LinearTransferOETF"];case We:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xp(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vs=new E;function jp(){return He.getLuminanceCoefficients(vs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${vs.x.toFixed(4)}, ${vs.y.toFixed(4)}, ${vs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yr(r){return r!==""}function bh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(r){return r.replace(qp,Zp)}var Yp=new Map;function Zp(r,e){let t=Ee[e];if(t===void 0){let n=Yp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return tl(t)}var Jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(r){return r.replace(Jp,Kp)}function Kp(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Eh(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $p(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(O){let z="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===1?z="SHADOWMAP_TYPE_PCF":O.shadowMapType===2?z="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===3&&(z="SHADOWMAP_TYPE_VSM"),z})(t),c=(function(O){let z="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case Gi:case Wi:z="ENVMAP_TYPE_CUBE";break;case ra:z="ENVMAP_TYPE_CUBE_UV"}return z})(t),h=(function(O){let z="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===Wi&&(z="ENVMAP_MODE_REFRACTION"),z})(t),p=(function(O){let z="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case 0:z="ENVMAP_BLENDING_MULTIPLY";break;case 1:z="ENVMAP_BLENDING_MIX";break;case 2:z="ENVMAP_BLENDING_ADD"}return z})(t),u=(function(O){let z=O.envMapCubeUVHeight;if(z===null)return null;let G=Math.log2(z)-2,W=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:W,maxMip:G}})(t),d=(function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)})(t),f=(function(O){let z=[];for(let G in O){let W=O[G];W!==!1&&z.push("#define "+G+" "+W)}return z.join(`
`)})(s),v=i.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(yr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(m=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),g=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ee.tonemapping_pars_fragment:"",t.toneMapping!==0?Xp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Wp("linearToOutputTexel",t.outputColorSpace),jp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),a=tl(a),a=bh(a,t),a=wh(a,t),o=tl(o),o=bh(o,t),o=wh(o,t),a=Th(a),o=Th(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Ns?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ns?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+a,y=x+g+o,S=yh(i,i.VERTEX_SHADER,_),M=yh(i,i.FRAGMENT_SHADER,y);function C(O){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(v).trim(),G=i.getShaderInfoLog(S).trim(),W=i.getShaderInfoLog(M).trim(),Y=!0,I=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,S,M);else{let V=Sh(i,S,"vertex"),Z=Sh(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+z+`
`+V+`
`+Z)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):G!==""&&W!==""||(I=!1);I&&(O.diagnostics={runnable:Y,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:W,prefix:g}})}i.deleteShader(S),i.deleteShader(M),R=new Vi(i,v),L=(function(z,G){let W={},Y=z.getProgramParameter(G,z.ACTIVE_ATTRIBUTES);for(let I=0;I<Y;I++){let V=z.getActiveAttrib(G,I),Z=V.name,ae=1;V.type===z.FLOAT_MAT2&&(ae=2),V.type===z.FLOAT_MAT3&&(ae=3),V.type===z.FLOAT_MAT4&&(ae=4),W[Z]={type:V.type,location:z.getAttribLocation(G,Z),locationSize:ae}}return W})(i,v)}let R,L;i.attachShader(v,S),i.attachShader(v,M),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),this.getUniforms=function(){return R===void 0&&C(this),R},this.getAttributes=function(){return L===void 0&&C(this),L};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(v,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var Qp=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new il(e),t.set(e,n)),n}},il=class{constructor(e){this.id=Qp++,this.code=e,this.usedTimes=0}};function em(r,e,t,n,i,s,a){let o=new Hs,l=new nl,c=new Set,h=[],p=i.logarithmicDepthBuffer,u=i.vertexTextures,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,_,y){let S=_.fog,M=y.geometry,C=m.isMeshStandardMaterial?_.environment:null,R=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),L=R&&R.mapping===ra?R.image.height:null,F=f[m.type];m.precision!==null&&(d=i.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let O=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,z=O!==void 0?O.length:0,G,W,Y,I,V=0;if(M.morphAttributes.position!==void 0&&(V=1),M.morphAttributes.normal!==void 0&&(V=2),M.morphAttributes.color!==void 0&&(V=3),F){let ur=fn[F];G=ur.vertexShader,W=ur.fragmentShader}else G=m.vertexShader,W=m.fragmentShader,l.update(m),Y=l.getVertexShaderID(m),I=l.getFragmentShaderID(m);let Z=r.getRenderTarget(),ae=r.state.buffers.depth.getReversed(),le=y.isInstancedMesh===!0,K=y.isBatchedMesh===!0,re=!!m.map,de=!!m.matcap,me=!!R,ce=!!m.aoMap,A=!!m.lightMap,T=!!m.bumpMap,B=!!m.normalMap,N=!!m.displacementMap,P=!!m.emissiveMap,D=!!m.metalnessMap,b=!!m.roughnessMap,U=m.anisotropy>0,k=m.clearcoat>0,te=m.dispersion>0,H=m.iridescence>0,Q=m.sheen>0,$=m.transmission>0,ne=U&&!!m.anisotropyMap,ue=k&&!!m.clearcoatMap,he=k&&!!m.clearcoatNormalMap,_e=k&&!!m.clearcoatRoughnessMap,we=H&&!!m.iridescenceMap,Be=H&&!!m.iridescenceThicknessMap,Ie=Q&&!!m.sheenColorMap,ye=Q&&!!m.sheenRoughnessMap,Ve=!!m.specularMap,je=!!m.specularColorMap,$e=!!m.specularIntensityMap,ge=$&&!!m.transmissionMap,De=$&&!!m.thicknessMap,Xe=!!m.gradientMap,bi=!!m.alphaMap,Yr=m.alphaTest>0,Kt=!!m.alphaHash,pn=!!m.extensions,$n=0;m.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||($n=r.toneMapping));let X={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:W,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:I,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:K,batchingColor:K&&y._colorsTexture!==null,instancing:le,instancingColor:le&&y.instanceColor!==null,instancingMorph:le&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Yn,alphaToCoverage:!!m.alphaToCoverage,map:re,matcap:de,envMap:me,envMapMode:me&&R.mapping,envMapCubeUVHeight:L,aoMap:ce,lightMap:A,bumpMap:T,normalMap:B,displacementMap:u&&N,emissiveMap:P,normalMapObjectSpace:B&&m.normalMapType===1,normalMapTangentSpace:B&&m.normalMapType===0,metalnessMap:D,roughnessMap:b,anisotropy:U,anisotropyMap:ne,clearcoat:k,clearcoatMap:ue,clearcoatNormalMap:he,clearcoatRoughnessMap:_e,dispersion:te,iridescence:H,iridescenceMap:we,iridescenceThicknessMap:Be,sheen:Q,sheenColorMap:Ie,sheenRoughnessMap:ye,specularMap:Ve,specularColorMap:je,specularIntensityMap:$e,transmission:$,transmissionMap:ge,thicknessMap:De,gradientMap:Xe,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:bi,alphaTest:Yr,alphaHash:Kt,combine:m.combine,mapUv:re&&v(m.map.channel),aoMapUv:ce&&v(m.aoMap.channel),lightMapUv:A&&v(m.lightMap.channel),bumpMapUv:T&&v(m.bumpMap.channel),normalMapUv:B&&v(m.normalMap.channel),displacementMapUv:N&&v(m.displacementMap.channel),emissiveMapUv:P&&v(m.emissiveMap.channel),metalnessMapUv:D&&v(m.metalnessMap.channel),roughnessMapUv:b&&v(m.roughnessMap.channel),anisotropyMapUv:ne&&v(m.anisotropyMap.channel),clearcoatMapUv:ue&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(m.sheenRoughnessMap.channel),specularMapUv:Ve&&v(m.specularMap.channel),specularColorMapUv:je&&v(m.specularColorMap.channel),specularIntensityMapUv:$e&&v(m.specularIntensityMap.channel),transmissionMapUv:ge&&v(m.transmissionMap.channel),thicknessMapUv:De&&v(m.thicknessMap.channel),alphaMapUv:bi&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(B||U),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(re||bi),fog:!!S,useFog:m.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:ae,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:V,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:$n,decodeVideoTexture:re&&m.map.isVideoTexture===!0&&He.getTransfer(m.map.colorSpace)===We,decodeVideoTextureEmissive:P&&m.emissiveMap.isVideoTexture===!0&&He.getTransfer(m.emissiveMap.colorSpace)===We,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pn&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pn&&m.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return X.vertexUv1s=c.has(1),X.vertexUv2s=c.has(2),X.vertexUv3s=c.has(3),c.clear(),X},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(g,m),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let _=fn[g];x=Hd.clone(_.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let _=0,y=h.length;_<y;_++){let S=h[_];if(S.cacheKey===g){x=S,++x.usedTimes;break}}return x===void 0&&(x=new $p(r,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function tm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function nm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ah(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Rh(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,p){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:p},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,p){let u=s(a,o,l,c,h,p);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(a,o,l,c,h,p){let u=s(a,o,l,c,h,p);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||nm),n.length>1&&n.sort(o||Ah),i.length>1&&i.sort(o||Ah)}}}function im(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Rh,r.set(e,[i])):t>=n.length?(i=new Rh,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function rm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Le};break;case"SpotLight":t={position:new E,direction:new E,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new E,halfWidth:new E,halfHeight:new E}}return r[e.id]=t,t}}}var sm=0;function am(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function om(r){let e=new rm,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new E);let i=new E,s=new Me,a=new Me;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,u=0,d=0,f=0,v=0,m=0,g=0,x=0,_=0,y=0,S=0;o.sort(am);for(let C=0,R=o.length;C<R;C++){let L=o[C],F=L.color,O=L.intensity,z=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)l+=F.r*O,c+=F.g*O,h+=F.b*O;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],O);S++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,I=t.get(L);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,n.directionalShadow[p]=I,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=L.shadow.matrix,m++}n.directional[p]=W,p++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(F).multiplyScalar(O),W.distance=z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[d]=W;let Y=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,Y.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[d]=Y.matrix,L.castShadow){let I=t.get(L);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,n.spotShadow[d]=I,n.spotShadowMap[d]=G,x++}d++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(F).multiplyScalar(O),W.halfWidth.set(.5*L.width,0,0),W.halfHeight.set(0,.5*L.height,0),n.rectArea[f]=W,f++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let Y=L.shadow,I=t.get(L);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,I.shadowCameraNear=Y.camera.near,I.shadowCameraFar=Y.camera.far,n.pointShadow[u]=I,n.pointShadowMap[u]=G,n.pointShadowMatrix[u]=L.shadow.matrix,g++}n.point[u]=W,u++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(O),W.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[v]=W,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===p&&M.pointLength===u&&M.spotLength===d&&M.rectAreaLength===f&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===x&&M.numSpotMaps===_&&M.numLightProbes===S||(n.directional.length=p,n.spot.length=d,n.rectArea.length=f,n.point.length=u,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+_-y,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=S,M.directionalLength=p,M.pointLength=u,M.spotLength=d,M.rectAreaLength=f,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=x,M.numSpotMaps=_,M.numLightProbes=S,n.version=sm++)},setupView:function(o,l){let c=0,h=0,p=0,u=0,d=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),c++}else if(g.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),p++}else if(g.isRectAreaLight){let x=n.rectArea[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),u++}else if(g.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=n.hemi[d];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),d++}}},state:n}}function Ch(r){let e=new om(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function lm(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Ch(r),e.set(t,[s])):n>=i.length?(s=new Ch(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Ur=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cm(r,e,t){let n=new Xn,i=new ie,s=new ie,a=new ke,o=new Ur({depthPacking:3201}),l=new rl,c={},h=t.maxTextureSize,p={[qu]:1,[Wl]:0,[vn]:2},u=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new ze;f.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Fe(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(M,C){let R=e.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new wt(i.x,i.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(C,null,R,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(C,null,R,d,v,null)}function _(M,C,R,L){let F=null,O=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)F=O;else if(F=R.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let z=F.uuid,G=C.uuid,W=c[z];W===void 0&&(W={},c[z]=W);let Y=W[G];Y===void 0&&(Y=F.clone(),W[G]=Y,C.addEventListener("dispose",S)),F=Y}return F.visible=C.visible,F.wireframe=C.wireframe,F.side=L===3?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:p[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(r.properties.get(F).light=R),F}function y(M,C,R,L,F){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let z=e.update(M),G=M.material;if(Array.isArray(G)){let W=z.groups;for(let Y=0,I=W.length;Y<I;Y++){let V=W[Y],Z=G[V.materialIndex];if(Z&&Z.visible){let ae=_(M,Z,L,F);M.onBeforeShadow(r,M,C,R,z,ae,V),r.renderBufferDirect(R,null,z,ae,M,V),M.onAfterShadow(r,M,C,R,z,ae,V)}}}else if(G.visible){let W=_(M,G,L,F);M.onBeforeShadow(r,M,C,R,z,W,null),r.renderBufferDirect(R,null,z,W,M,null),M.onAfterShadow(r,M,C,R,z,W,null)}}let O=M.children;for(let z=0,G=O.length;z<G;z++)y(O[z],C,R,L,F)}function S(M){M.target.removeEventListener("dispose",S);for(let C in c){let R=c[C],L=M.target.uuid;L in R&&(R[L].dispose(),delete R[L])}}this.render=function(M,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let L=r.getRenderTarget(),F=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),z=r.state;z.setBlending(0),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=g!==3&&this.type===3,W=g===3&&this.type!==3;for(let Y=0,I=M.length;Y<I;Y++){let V=M[Y],Z=V.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let ae=Z.getFrameExtents();if(i.multiply(ae),s.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ae.x),i.x=s.x*ae.x,Z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ae.y),i.y=s.y*ae.y,Z.mapSize.y=s.y)),Z.map===null||G===!0||W===!0){let K=this.type!==3?{minFilter:sn,magFilter:sn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new wt(i.x,i.y,K),Z.map.texture.name=V.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();let le=Z.getViewportCount();for(let K=0;K<le;K++){let re=Z.getViewport(K);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),z.viewport(a),Z.updateMatrices(V,K),n=Z.getFrustum(),y(C,R,Z.camera,V,this.type)}Z.isPointLightShadow!==!0&&this.type===3&&x(Z,R),Z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(L,F,O)}}var hm={[od]:1,[cd]:6,[ud]:7,[hd]:5,[ld]:0,[pd]:2,[md]:4,[dd]:3};function um(r,e){let t=new function(){let b=!1,U=new ke,k=null,te=new ke(0,0,0,0);return{setMask:function(H){k===H||b||(r.colorMask(H,H,H,H),k=H)},setLocked:function(H){b=H},setClear:function(H,Q,$,ne,ue){ue===!0&&(H*=ne,Q*=ne,$*=ne),U.set(H,Q,$,ne),te.equals(U)===!1&&(r.clearColor(H,Q,$,ne),te.copy(U))},reset:function(){b=!1,k=null,te.set(-1,0,0,0)}}},n=new function(){let b=!1,U=!1,k=null,te=null,H=null;return{setReversed:function(Q){if(U!==Q){let $=e.get("EXT_clip_control");U?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT);let ne=H;H=null,this.setClear(ne)}U=Q},getReversed:function(){return U},setTest:function(Q){Q?me(r.DEPTH_TEST):ce(r.DEPTH_TEST)},setMask:function(Q){k===Q||b||(r.depthMask(Q),k=Q)},setFunc:function(Q){if(U&&(Q=hm[Q]),te!==Q){switch(Q){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}te=Q}},setLocked:function(Q){b=Q},setClear:function(Q){H!==Q&&(U&&(Q=1-Q),r.clearDepth(Q),H=Q)},reset:function(){b=!1,k=null,te=null,H=null,U=!1}}},i=new function(){let b=!1,U=null,k=null,te=null,H=null,Q=null,$=null,ne=null,ue=null;return{setTest:function(he){b||(he?me(r.STENCIL_TEST):ce(r.STENCIL_TEST))},setMask:function(he){U===he||b||(r.stencilMask(he),U=he)},setFunc:function(he,_e,we){k===he&&te===_e&&H===we||(r.stencilFunc(he,_e,we),k=he,te=_e,H=we)},setOp:function(he,_e,we){Q===he&&$===_e&&ne===we||(r.stencilOp(he,_e,we),Q=he,$=_e,ne=we)},setLocked:function(he){b=he},setClear:function(he){ue!==he&&(r.clearStencil(he),ue=he)},reset:function(){b=!1,U=null,k=null,te=null,H=null,Q=null,$=null,ne=null,ue=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],p=null,u=!1,d=null,f=null,v=null,m=null,g=null,x=null,_=null,y=new Le(0,0,0),S=0,M=!1,C=null,R=null,L=null,F=null,O=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=W>=1):Y.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=W>=2);let I=null,V={},Z=r.getParameter(r.SCISSOR_BOX),ae=r.getParameter(r.VIEWPORT),le=new ke().fromArray(Z),K=new ke().fromArray(ae);function re(b,U,k,te){let H=new Uint8Array(4),Q=r.createTexture();r.bindTexture(b,Q),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $=0;$<k;$++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(U,0,r.RGBA,1,1,te,0,r.RGBA,r.UNSIGNED_BYTE,H):r.texImage2D(U+$,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,H);return Q}let de={};function me(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function ce(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}de[r.TEXTURE_2D]=re(r.TEXTURE_2D,r.TEXTURE_2D,1),de[r.TEXTURE_CUBE_MAP]=re(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[r.TEXTURE_2D_ARRAY]=re(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),de[r.TEXTURE_3D]=re(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),me(r.DEPTH_TEST),n.setFunc(3),N(!1),P(1),me(r.CULL_FACE),B(0);let A={[ci]:r.FUNC_ADD,[Yu]:r.FUNC_SUBTRACT,[Zu]:r.FUNC_REVERSE_SUBTRACT};A[103]=r.MIN,A[104]=r.MAX;let T={[tr]:r.ZERO,[nr]:r.ONE,[Ju]:r.SRC_COLOR,[Ar]:r.SRC_ALPHA,[nd]:r.SRC_ALPHA_SATURATE,[ed]:r.DST_COLOR,[$u]:r.DST_ALPHA,[Ku]:r.ONE_MINUS_SRC_COLOR,[Rr]:r.ONE_MINUS_SRC_ALPHA,[td]:r.ONE_MINUS_DST_COLOR,[Qu]:r.ONE_MINUS_DST_ALPHA,[id]:r.CONSTANT_COLOR,[rd]:r.ONE_MINUS_CONSTANT_COLOR,[sd]:r.CONSTANT_ALPHA,[ad]:r.ONE_MINUS_CONSTANT_ALPHA};function B(b,U,k,te,H,Q,$,ne,ue,he){if(b!==0){if(u===!1&&(me(r.BLEND),u=!0),b===5)H=H||U,Q=Q||k,$=$||te,U===f&&H===g||(r.blendEquationSeparate(A[U],A[H]),f=U,g=H),k===v&&te===m&&Q===x&&$===_||(r.blendFuncSeparate(T[k],T[te],T[Q],T[$]),v=k,m=te,x=Q,_=$),ne.equals(y)!==!1&&ue===S||(r.blendColor(ne.r,ne.g,ne.b,ue),y.copy(ne),S=ue),d=b,M=!1;else if(b!==d||he!==M){if(f===ci&&g===ci||(r.blendEquation(r.FUNC_ADD),f=ci,g=ci),he)switch(b){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}v=null,m=null,x=null,_=null,y.set(0,0,0),S=0,d=b,M=he}}else u===!0&&(ce(r.BLEND),u=!1)}function N(b){C!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),C=b)}function P(b){b!==0?(me(r.CULL_FACE),b!==R&&(b===1?r.cullFace(r.BACK):b===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ce(r.CULL_FACE),R=b}function D(b,U,k){b?(me(r.POLYGON_OFFSET_FILL),F===U&&O===k||(r.polygonOffset(U,k),F=U,O=k)):ce(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:me,disable:ce,bindFramebuffer:function(b,U){return l[b]!==U&&(r.bindFramebuffer(b,U),l[b]=U,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=U),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=U),!0)},drawBuffers:function(b,U){let k=h,te=!1;if(b){k=c.get(U),k===void 0&&(k=[],c.set(U,k));let H=b.textures;if(k.length!==H.length||k[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,$=H.length;Q<$;Q++)k[Q]=r.COLOR_ATTACHMENT0+Q;k.length=H.length,te=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,te=!0);te&&r.drawBuffers(k)},useProgram:function(b){return p!==b&&(r.useProgram(b),p=b,!0)},setBlending:B,setMaterial:function(b,U){b.side===2?ce(r.CULL_FACE):me(r.CULL_FACE);let k=b.side===1;U&&(k=!k),N(k),b.blending===1&&b.transparent===!1?B(0):B(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let te=b.stencilWrite;i.setTest(te),te&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),D(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):ce(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:P,setLineWidth:function(b){b!==L&&(G&&r.lineWidth(b),L=b)},setPolygonOffset:D,setScissorTest:function(b){b?me(r.SCISSOR_TEST):ce(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+z-1),I!==b&&(r.activeTexture(b),I=b)},bindTexture:function(b,U,k){k===void 0&&(k=I===null?r.TEXTURE0+z-1:I);let te=V[k];te===void 0&&(te={type:void 0,texture:void 0},V[k]=te),te.type===b&&te.texture===U||(I!==k&&(r.activeTexture(k),I=k),r.bindTexture(b,U||de[b]),te.type=b,te.texture=U)},unbindTexture:function(){let b=V[I];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,U){let k=a.get(U);k===void 0&&(k=new WeakMap,a.set(U,k));let te=k.get(b);te===void 0&&(te=r.getUniformBlockIndex(U,b.name),k.set(b,te))},uniformBlockBinding:function(b,U){let k=a.get(U).get(b);s.get(U)!==k&&(r.uniformBlockBinding(U,k,b.__bindingPointIndex),s.set(U,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){le.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),le.copy(b))},viewport:function(b){K.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),K.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},I=null,V={},l={},c=new WeakMap,h=[],p=null,u=!1,d=null,f=null,v=null,m=null,g=null,x=null,_=null,y=new Le(0,0,0),S=0,M=!1,C=null,R=null,L=null,F=null,O=null,le.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Ph(r,e,t,n){let i=(function(s){switch(s){case Vn:case Xh:return{byteLength:1,components:1};case Pr:case jh:case hn:return{byteLength:2,components:1};case jl:case ql:return{byteLength:2,components:4};case Rn:case Xl:case gn:return{byteLength:4,components:1};case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Yh:case Jh:return r*e;case Kh:return r*e*2;case Yl:case Zl:return r*e/i.components*i.byteLength;case $h:case Jl:return r*e*2/i.components*i.byteLength;case Zh:return r*e*3/i.components*i.byteLength;case Rt:case Kl:return r*e*4/i.components*i.byteLength;case Rs:case Cs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ps:case Ls:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case yo:case So:return Math.max(r,16)*Math.max(e,8)/4;case _o:case Mo:return Math.max(r,8)*Math.max(e,8)/2;case bo:case wo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case To:case Eo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Is:case Ho:case ko:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Qh:case Vo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Go:case Wo:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dm(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,T){return d?new OffscreenCanvas(A,T):Fs("canvas")}function v(A,T,B){let N=1,P=ce(A);if((P.width>B||P.height>B)&&(N=B/Math.max(P.width,P.height)),N<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let D=Math.floor(N*P.width),b=Math.floor(N*P.height);p===void 0&&(p=f(D,b));let U=T?f(D,b):p;return U.width=D,U.height=b,U.getContext("2d").drawImage(A,0,0,D,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+D+"x"+b+")."),U}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),A}return A}function m(A){return A.generateMipmaps}function g(A){r.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(A,T,B,N,P=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let D=T;if(T===r.RED&&(B===r.FLOAT&&(D=r.R32F),B===r.HALF_FLOAT&&(D=r.R16F),B===r.UNSIGNED_BYTE&&(D=r.R8)),T===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(D=r.R8UI),B===r.UNSIGNED_SHORT&&(D=r.R16UI),B===r.UNSIGNED_INT&&(D=r.R32UI),B===r.BYTE&&(D=r.R8I),B===r.SHORT&&(D=r.R16I),B===r.INT&&(D=r.R32I)),T===r.RG&&(B===r.FLOAT&&(D=r.RG32F),B===r.HALF_FLOAT&&(D=r.RG16F),B===r.UNSIGNED_BYTE&&(D=r.RG8)),T===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(D=r.RG8UI),B===r.UNSIGNED_SHORT&&(D=r.RG16UI),B===r.UNSIGNED_INT&&(D=r.RG32UI),B===r.BYTE&&(D=r.RG8I),B===r.SHORT&&(D=r.RG16I),B===r.INT&&(D=r.RG32I)),T===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(D=r.RGB8UI),B===r.UNSIGNED_SHORT&&(D=r.RGB16UI),B===r.UNSIGNED_INT&&(D=r.RGB32UI),B===r.BYTE&&(D=r.RGB8I),B===r.SHORT&&(D=r.RGB16I),B===r.INT&&(D=r.RGB32I)),T===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),B===r.UNSIGNED_INT&&(D=r.RGBA32UI),B===r.BYTE&&(D=r.RGBA8I),B===r.SHORT&&(D=r.RGBA16I),B===r.INT&&(D=r.RGBA32I)),T===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),T===r.RGBA){let b=P?sa:He.getTransfer(N);B===r.FLOAT&&(D=r.RGBA32F),B===r.HALF_FLOAT&&(D=r.RGBA16F),B===r.UNSIGNED_BYTE&&(D=b===We?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return D!==r.R16F&&D!==r.R32F&&D!==r.RG16F&&D!==r.RG32F&&D!==r.RGBA16F&&D!==r.RGBA32F||e.get("EXT_color_buffer_float"),D}function y(A,T){let B;return A?T===null||T===Rn||T===Xi?B=r.DEPTH24_STENCIL8:T===gn?B=r.DEPTH32F_STENCIL8:T===Pr&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Rn||T===Xi?B=r.DEPTH_COMPONENT24:T===gn?B=r.DEPTH_COMPONENT32F:T===Pr&&(B=r.DEPTH_COMPONENT16),B}function S(A,T){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==sn&&A.minFilter!==_t?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function M(A){let T=A.target;T.removeEventListener("dispose",M),(function(B){let N=n.get(B);if(N.__webglInit===void 0)return;let P=B.source,D=u.get(P);if(D){let b=D[N.__cacheKey];b.usedTimes--,b.usedTimes===0&&R(B),Object.keys(D).length===0&&u.delete(P)}n.remove(B)})(T),T.isVideoTexture&&h.delete(T)}function C(A){let T=A.target;T.removeEventListener("dispose",C),(function(B){let N=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(N.__webglFramebuffer[D]))for(let b=0;b<N.__webglFramebuffer[D].length;b++)r.deleteFramebuffer(N.__webglFramebuffer[D][b]);else r.deleteFramebuffer(N.__webglFramebuffer[D]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[D])}else{if(Array.isArray(N.__webglFramebuffer))for(let D=0;D<N.__webglFramebuffer.length;D++)r.deleteFramebuffer(N.__webglFramebuffer[D]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let D=0;D<N.__webglColorRenderbuffer.length;D++)N.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[D]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let P=B.textures;for(let D=0,b=P.length;D<b;D++){let U=n.get(P[D]);U.__webglTexture&&(r.deleteTexture(U.__webglTexture),a.memory.textures--),n.remove(P[D])}n.remove(B)})(T)}function R(A){let T=n.get(A);r.deleteTexture(T.__webglTexture);let B=A.source;delete u.get(B)[T.__cacheKey],a.memory.textures--}let L=0;function F(A,T){let B=n.get(A);if(A.isVideoTexture&&(function(N){let P=a.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let N=A.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void I(B,A,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+T)}let O={[on]:r.REPEAT,[Cr]:r.CLAMP_TO_EDGE,[xo]:r.MIRRORED_REPEAT},z={[sn]:r.NEAREST,[fd]:r.NEAREST_MIPMAP_NEAREST,[Kr]:r.NEAREST_MIPMAP_LINEAR,[_t]:r.LINEAR,[Da]:r.LINEAR_MIPMAP_NEAREST,[At]:r.LINEAR_MIPMAP_LINEAR},G={[gd]:r.NEVER,[bd]:r.ALWAYS,[vd]:r.LESS,[_d]:r.LEQUAL,[xd]:r.EQUAL,[Sd]:r.GEQUAL,[yd]:r.GREATER,[Md]:r.NOTEQUAL};function W(A,T){if(T.type!==gn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==_t&&T.magFilter!==Da&&T.magFilter!==Kr&&T.magFilter!==At&&T.minFilter!==_t&&T.minFilter!==Da&&T.minFilter!==Kr&&T.minFilter!==At||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,O[T.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,O[T.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,O[T.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,z[T.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,z[T.minFilter]),T.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==Kr&&T.minFilter!==At||T.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Y(A,T){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",M));let N=T.source,P=u.get(N);P===void 0&&(P={},u.set(N,P));let D=(function(b){let U=[];return U.push(b.wrapS),U.push(b.wrapT),U.push(b.wrapR||0),U.push(b.magFilter),U.push(b.minFilter),U.push(b.anisotropy),U.push(b.internalFormat),U.push(b.format),U.push(b.type),U.push(b.generateMipmaps),U.push(b.premultiplyAlpha),U.push(b.flipY),U.push(b.unpackAlignment),U.push(b.colorSpace),U.join()})(T);if(D!==A.__cacheKey){P[D]===void 0&&(P[D]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),P[D].usedTimes++;let b=P[A.__cacheKey];b!==void 0&&(P[A.__cacheKey].usedTimes--,b.usedTimes===0&&R(T)),A.__cacheKey=D,A.__webglTexture=P[D].texture}return B}function I(A,T,B){let N=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(N=r.TEXTURE_3D);let P=Y(A,T),D=T.source;t.bindTexture(N,A.__webglTexture,r.TEXTURE0+B);let b=n.get(D);if(D.version!==b.__version||P===!0){t.activeTexture(r.TEXTURE0+B);let U=He.getPrimaries(He.workingColorSpace),k=T.colorSpace===zi?null:He.getPrimaries(T.colorSpace),te=T.colorSpace===zi||U===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let H=v(T.image,!1,i.maxTextureSize);H=me(T,H);let Q=s.convert(T.format,T.colorSpace),$=s.convert(T.type),ne,ue=_(T.internalFormat,Q,$,T.colorSpace,T.isVideoTexture);W(N,T);let he=T.mipmaps,_e=T.isVideoTexture!==!0,we=b.__version===void 0||P===!0,Be=D.dataReady,Ie=S(T,H);if(T.isDepthTexture)ue=y(T.format===ji,T.type),we&&(_e?t.texStorage2D(r.TEXTURE_2D,1,ue,H.width,H.height):t.texImage2D(r.TEXTURE_2D,0,ue,H.width,H.height,0,Q,$,null));else if(T.isDataTexture)if(he.length>0){_e&&we&&t.texStorage2D(r.TEXTURE_2D,Ie,ue,he[0].width,he[0].height);for(let ye=0,Ve=he.length;ye<Ve;ye++)ne=he[ye],_e?Be&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ne.width,ne.height,Q,$,ne.data):t.texImage2D(r.TEXTURE_2D,ye,ue,ne.width,ne.height,0,Q,$,ne.data);T.generateMipmaps=!1}else _e?(we&&t.texStorage2D(r.TEXTURE_2D,Ie,ue,H.width,H.height),Be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,H.width,H.height,Q,$,H.data)):t.texImage2D(r.TEXTURE_2D,0,ue,H.width,H.height,0,Q,$,H.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ue,he[0].width,he[0].height,H.depth);for(let ye=0,Ve=he.length;ye<Ve;ye++)if(ne=he[ye],T.format!==Rt)if(Q!==null)if(_e){if(Be)if(T.layerUpdates.size>0){let je=Ph(ne.width,ne.height,T.format,T.type);for(let $e of T.layerUpdates){let ge=ne.data.subarray($e*je/ne.data.BYTES_PER_ELEMENT,($e+1)*je/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,$e,ne.width,ne.height,1,Q,ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ne.width,ne.height,H.depth,Q,ne.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,ue,ne.width,ne.height,H.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ne.width,ne.height,H.depth,Q,$,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,ue,ne.width,ne.height,H.depth,0,Q,$,ne.data)}else{_e&&we&&t.texStorage2D(r.TEXTURE_2D,Ie,ue,he[0].width,he[0].height);for(let ye=0,Ve=he.length;ye<Ve;ye++)ne=he[ye],T.format!==Rt?Q!==null?_e?Be&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,ne.width,ne.height,Q,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,ue,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Be&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ne.width,ne.height,Q,$,ne.data):t.texImage2D(r.TEXTURE_2D,ye,ue,ne.width,ne.height,0,Q,$,ne.data)}else if(T.isDataArrayTexture)if(_e){if(we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,ue,H.width,H.height,H.depth),Be)if(T.layerUpdates.size>0){let ye=Ph(H.width,H.height,T.format,T.type);for(let Ve of T.layerUpdates){let je=H.data.subarray(Ve*ye/H.data.BYTES_PER_ELEMENT,(Ve+1)*ye/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ve,H.width,H.height,1,Q,$,je)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,Q,$,H.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ue,H.width,H.height,H.depth,0,Q,$,H.data);else if(T.isData3DTexture)_e?(we&&t.texStorage3D(r.TEXTURE_3D,Ie,ue,H.width,H.height,H.depth),Be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,Q,$,H.data)):t.texImage3D(r.TEXTURE_3D,0,ue,H.width,H.height,H.depth,0,Q,$,H.data);else if(T.isFramebufferTexture){if(we)if(_e)t.texStorage2D(r.TEXTURE_2D,Ie,ue,H.width,H.height);else{let ye=H.width,Ve=H.height;for(let je=0;je<Ie;je++)t.texImage2D(r.TEXTURE_2D,je,ue,ye,Ve,0,Q,$,null),ye>>=1,Ve>>=1}}else if(he.length>0){if(_e&&we){let ye=ce(he[0]);t.texStorage2D(r.TEXTURE_2D,Ie,ue,ye.width,ye.height)}for(let ye=0,Ve=he.length;ye<Ve;ye++)ne=he[ye],_e?Be&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Q,$,ne):t.texImage2D(r.TEXTURE_2D,ye,ue,Q,$,ne);T.generateMipmaps=!1}else if(_e){if(we){let ye=ce(H);t.texStorage2D(r.TEXTURE_2D,Ie,ue,ye.width,ye.height)}Be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Q,$,H)}else t.texImage2D(r.TEXTURE_2D,0,ue,Q,$,H);m(T)&&g(N),b.__version=D.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function V(A,T,B,N,P,D){let b=s.convert(B.format,B.colorSpace),U=s.convert(B.type),k=_(B.internalFormat,b,U,B.colorSpace),te=n.get(T),H=n.get(B);if(H.__renderTarget=T,!te.__hasExternalTextures){let Q=Math.max(1,T.width>>D),$=Math.max(1,T.height>>D);P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?t.texImage3D(P,D,k,Q,$,T.depth,0,b,U,null):t.texImage2D(P,D,k,Q,$,0,b,U,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),de(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,P,H.__webglTexture,0,re(T)):(P===r.TEXTURE_2D||P>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,P,H.__webglTexture,D),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(A,T,B){if(r.bindRenderbuffer(r.RENDERBUFFER,A),T.depthBuffer){let N=T.depthTexture,P=N&&N.isDepthTexture?N.type:null,D=y(T.stencilBuffer,P),b=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=re(T);de(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,U,D,T.width,T.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,U,D,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,D,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,A)}else{let N=T.textures;for(let P=0;P<N.length;P++){let D=N[P],b=s.convert(D.format,D.colorSpace),U=s.convert(D.type),k=_(D.internalFormat,b,U,D.colorSpace),te=re(T);B&&de(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,k,T.width,T.height):de(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,k,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,k,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ae(A){let T=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let N=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),N){let P=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,N.removeEventListener("dispose",P)};N.addEventListener("dispose",P),T.__depthDisposeCallback=P}T.__boundDepthTexture=N}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(P.depthTexture);D.__renderTarget=P,D.__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),F(P.depthTexture,0);let b=D.__webglTexture,U=re(P);if(P.depthTexture.format===Lr)de(P)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0);else{if(P.depthTexture.format!==ji)throw new Error("Unknown depthTexture format");de(P)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0)}})(T.__webglFramebuffer,A)}else if(B){T.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[N]),T.__webglDepthbuffer[N]===void 0)T.__webglDepthbuffer[N]=r.createRenderbuffer(),Z(T.__webglDepthbuffer[N],A,!1);else{let P=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,P,r.RENDERBUFFER,D)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Z(T.__webglDepthbuffer,A,!1);else{let N=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,P),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,P)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let le=[],K=[];function re(A){return Math.min(i.maxSamples,A.samples)}function de(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(A,T){let B=A.colorSpace,N=A.format,P=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Yn&&B!==zi&&(He.getTransfer(B)===We?N===Rt&&P===Vn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=L;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),L+=1,A},this.resetTextureUnits=function(){L=0},this.setTexture2D=F,this.setTexture2DArray=function(A,T){let B=n.get(A);A.version>0&&B.__version!==A.version?I(B,A,T):t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+T)},this.setTexture3D=function(A,T){let B=n.get(A);A.version>0&&B.__version!==A.version?I(B,A,T):t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+T)},this.setTextureCube=function(A,T){let B=n.get(A);A.version>0&&B.__version!==A.version?(function(N,P,D){if(P.image.length!==6)return;let b=Y(N,P),U=P.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+D);let k=n.get(U);if(U.version!==k.__version||b===!0){t.activeTexture(r.TEXTURE0+D);let te=He.getPrimaries(He.workingColorSpace),H=P.colorSpace===zi?null:He.getPrimaries(P.colorSpace),Q=P.colorSpace===zi||te===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let $=P.isCompressedTexture||P.image[0].isCompressedTexture,ne=P.image[0]&&P.image[0].isDataTexture,ue=[];for(let ge=0;ge<6;ge++)ue[ge]=$||ne?ne?P.image[ge].image:P.image[ge]:v(P.image[ge],!0,i.maxCubemapSize),ue[ge]=me(P,ue[ge]);let he=ue[0],_e=s.convert(P.format,P.colorSpace),we=s.convert(P.type),Be=_(P.internalFormat,_e,we,P.colorSpace),Ie=P.isVideoTexture!==!0,ye=k.__version===void 0||b===!0,Ve=U.dataReady,je,$e=S(P,he);if(W(r.TEXTURE_CUBE_MAP,P),$){Ie&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,$e,Be,he.width,he.height);for(let ge=0;ge<6;ge++){je=ue[ge].mipmaps;for(let De=0;De<je.length;De++){let Xe=je[De];P.format!==Rt?_e!==null?Ie?Ve&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,0,0,Xe.width,Xe.height,_e,Xe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,Be,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?Ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,0,0,Xe.width,Xe.height,_e,we,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,Be,Xe.width,Xe.height,0,_e,we,Xe.data)}}}else{if(je=P.mipmaps,Ie&&ye){je.length>0&&$e++;let ge=ce(ue[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,$e,Be,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ne){Ie?Ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue[ge].width,ue[ge].height,_e,we,ue[ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Be,ue[ge].width,ue[ge].height,0,_e,we,ue[ge].data);for(let De=0;De<je.length;De++){let Xe=je[De].image[ge].image;Ie?Ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,0,0,Xe.width,Xe.height,_e,we,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,Be,Xe.width,Xe.height,0,_e,we,Xe.data)}}else{Ie?Ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,_e,we,ue[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Be,_e,we,ue[ge]);for(let De=0;De<je.length;De++){let Xe=je[De];Ie?Ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,0,0,_e,we,Xe.image[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,Be,_e,we,Xe.image[ge])}}}m(P)&&g(r.TEXTURE_CUBE_MAP),k.__version=U.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version})(B,A,T):t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+T)},this.rebindTextures=function(A,T,B){let N=n.get(A);T!==void 0&&V(N.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&ae(A)},this.setupRenderTarget=function(A){let T=A.texture,B=n.get(A),N=n.get(T);A.addEventListener("dispose",C);let P=A.textures,D=A.isWebGLCubeRenderTarget===!0,b=P.length>1;if(b||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=T.version,a.memory.textures++),D){B.__webglFramebuffer=[];for(let U=0;U<6;U++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[U]=[];for(let k=0;k<T.mipmaps.length;k++)B.__webglFramebuffer[U][k]=r.createFramebuffer()}else B.__webglFramebuffer[U]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let U=0;U<T.mipmaps.length;U++)B.__webglFramebuffer[U]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(b)for(let U=0,k=P.length;U<k;U++){let te=n.get(P[U]);te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let U=0;U<P.length;U++){let k=P[U];B.__webglColorRenderbuffer[U]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[U]);let te=s.convert(k.format,k.colorSpace),H=s.convert(k.type),Q=_(k.internalFormat,te,H,k.colorSpace,A.isXRRenderTarget===!0),$=re(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,Q,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.RENDERBUFFER,B.__webglColorRenderbuffer[U])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Z(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),W(r.TEXTURE_CUBE_MAP,T);for(let U=0;U<6;U++)if(T.mipmaps&&T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)V(B.__webglFramebuffer[U][k],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,k);else V(B.__webglFramebuffer[U],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);m(T)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let U=0,k=P.length;U<k;U++){let te=P[U],H=n.get(te);t.bindTexture(r.TEXTURE_2D,H.__webglTexture),W(r.TEXTURE_2D,te),V(B.__webglFramebuffer,A,te,r.COLOR_ATTACHMENT0+U,r.TEXTURE_2D,0),m(te)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let U=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(U,N.__webglTexture),W(U,T),T.mipmaps&&T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)V(B.__webglFramebuffer[k],A,T,r.COLOR_ATTACHMENT0,U,k);else V(B.__webglFramebuffer,A,T,r.COLOR_ATTACHMENT0,U,0);m(T)&&g(U),t.unbindTexture()}A.depthBuffer&&ae(A)},this.updateRenderTargetMipmap=function(A){let T=A.textures;for(let B=0,N=T.length;B<N;B++){let P=T[B];if(m(P)){let D=x(A),b=n.get(P).__webglTexture;t.bindTexture(D,b),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(de(A)===!1){let T=A.textures,B=A.width,N=A.height,P=r.COLOR_BUFFER_BIT,D=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,b=n.get(A),U=T.length>1;if(U)for(let k=0;k<T.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let k=0;k<T.length;k++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(P|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(P|=r.STENCIL_BUFFER_BIT)),U){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,b.__webglColorRenderbuffer[k]);let te=n.get(T[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,te,0)}r.blitFramebuffer(0,0,B,N,0,0,B,N,P,r.NEAREST),l===!0&&(le.length=0,K.length=0,le.push(r.COLOR_ATTACHMENT0+k),A.depthBuffer&&A.resolveDepthBuffer===!1&&(le.push(D),K.push(D),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,K)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),U)for(let k=0;k<T.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,b.__webglColorRenderbuffer[k]);let te=n.get(T[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let T=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=V,this.useMultisampledRTT=de}function pm(r,e){return{convert:function(t,n=""){let i,s=He.getTransfer(n);if(t===Vn)return r.UNSIGNED_BYTE;if(t===jl)return r.UNSIGNED_SHORT_4_4_4_4;if(t===ql)return r.UNSIGNED_SHORT_5_5_5_1;if(t===qh)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Xh)return r.BYTE;if(t===jh)return r.SHORT;if(t===Pr)return r.UNSIGNED_SHORT;if(t===Xl)return r.INT;if(t===Rn)return r.UNSIGNED_INT;if(t===gn)return r.FLOAT;if(t===hn)return r.HALF_FLOAT;if(t===Yh)return r.ALPHA;if(t===Zh)return r.RGB;if(t===Rt)return r.RGBA;if(t===Jh)return r.LUMINANCE;if(t===Kh)return r.LUMINANCE_ALPHA;if(t===Lr)return r.DEPTH_COMPONENT;if(t===ji)return r.DEPTH_STENCIL;if(t===Yl)return r.RED;if(t===Zl)return r.RED_INTEGER;if(t===$h)return r.RG;if(t===Jl)return r.RG_INTEGER;if(t===Kl)return r.RGBA_INTEGER;if(t===Rs||t===Cs||t===Ps||t===Ls)if(s===We){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Rs)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Cs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ps)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ls)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Rs)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Cs)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ps)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ls)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===_o||t===yo||t===Mo||t===So){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===_o)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===yo)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Mo)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===So)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===bo||t===wo||t===To){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===bo||t===wo)return s===We?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===To)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Eo||t===Ao||t===Ro||t===Co||t===Po||t===Lo||t===Io||t===Uo||t===Do||t===No||t===Oo||t===Fo||t===Bo||t===zo){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Eo)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ao)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ro)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Co)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Po)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Lo)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Io)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Uo)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Do)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===No)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Oo)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Fo)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Bo)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===zo)return s===We?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Is||t===Ho||t===ko){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Is)return s===We?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Ho)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ko)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Qh||t===Vo||t===Go||t===Wo){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Is)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Vo)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Go)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Wo)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Xi?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var sl=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,f=.005;c.inputState.pinching&&u>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ft;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Ir(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ol=class extends Gn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,f=null,v=new al,m=t.getContextAttributes(),g=null,x=null,_=[],y=[],S=new ie,M=null,C=new St;C.viewport=new ke;let R=new St;R.viewport=new ke;let L=[C,R],F=new sl,O=null,z=null;function G(K){let re=y.indexOf(K.inputSource);if(re===-1)return;let de=_[re];de!==void 0&&(de.update(K.inputSource,K.frame,c||a),de.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<_.length;K++){let re=y[K];re!==null&&(y[K]=null,_[K].disconnect(re))}O=null,z=null,v.reset(),e.setRenderTarget(g),d=null,u=null,p=null,i=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}function Y(K){for(let re=0;re<K.removed.length;re++){let de=K.removed[re],me=y.indexOf(de);me>=0&&(y[me]=null,_[me].disconnect(de))}for(let re=0;re<K.added.length;re++){let de=K.added[re],me=y.indexOf(de);if(me===-1){for(let A=0;A<_.length;A++){if(A>=y.length){y.push(de),me=A;break}if(y[A]===null){y[A]=de,me=A;break}}if(me===-1)break}let ce=_[me];ce&&ce.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=_[K];return re===void 0&&(re=new wr,_[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=_[K];return re===void 0&&(re=new wr,_[K]=re),re.getGripSpace()},this.getHand=function(K){let re=_[K];return re===void 0&&(re=new wr,_[K]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),i.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new wt(d.framebufferWidth,d.framebufferHeight,{format:Rt,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,de=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?ji:Lr,de=m.stencil?Xi:Rn);let ce={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};p=new XRWebGLBinding(i,t),u=p.createProjectionLayer(ce),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new wt(u.textureWidth,u.textureHeight,{format:Rt,type:Vn,depthTexture:new Ki(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let I=new E,V=new E;function Z(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let re=K.near,de=K.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(de=v.depthFar)),F.near=R.near=C.near=re,F.far=R.far=C.far=de,O===F.near&&z===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,z=F.far),C.layers.mask=2|K.layers.mask,R.layers.mask=4|K.layers.mask,F.layers.mask=C.layers.mask|R.layers.mask;let me=K.parent,ce=F.cameras;Z(F,me);for(let A=0;A<ce.length;A++)Z(ce[A],me);ce.length===2?(function(A,T,B){I.setFromMatrixPosition(T.matrixWorld),V.setFromMatrixPosition(B.matrixWorld);let N=I.distanceTo(V),P=T.projectionMatrix.elements,D=B.projectionMatrix.elements,b=P[14]/(P[10]-1),U=P[14]/(P[10]+1),k=(P[9]+1)/P[5],te=(P[9]-1)/P[5],H=(P[8]-1)/P[0],Q=(D[8]+1)/D[0],$=b*H,ne=b*Q,ue=N/(-H+Q),he=ue*-H;if(T.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(he),A.translateZ(ue),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),P[10]===-1)A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let _e=b+ue,we=U+ue,Be=$-he,Ie=ne+(N-he),ye=k*U/we*_e,Ve=te*U/we*_e;A.projectionMatrix.makePerspective(Be,Ie,ye,Ve,_e,we),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(F,C,R):F.projectionMatrix.copy(C.projectionMatrix),(function(A,T,B){B===null?A.matrix.copy(T.matrixWorld):(A.matrix.copy(B.matrixWorld),A.matrix.invert(),A.matrix.multiply(T.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*jo*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(K,F,me)},this.getCamera=function(){return F},this.getFoveation=function(){if(u!==null||d!==null)return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)};let ae=null,le=new su;le.setAnimationLoop((function(K,re){if(h=re.getViewerPose(c||a),f=re,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let me=!1;de.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let A=0;A<de.length;A++){let T=de[A],B=null;if(d!==null)B=d.getViewport(T);else{let P=p.getViewSubImage(u,T);B=P.viewport,A===0&&(e.setRenderTargetTextures(x,P.colorTexture,u.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(x))}let N=L[A];N===void 0&&(N=new St,N.layers.enable(A),N.viewport=new ke,L[A]=N),N.matrix.fromArray(T.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(T.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(B.x,B.y,B.width,B.height),A===0&&(F.matrix.copy(N.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(N)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let A=p.getDepthInformation(de[0]);A&&A.isValid&&A.texture&&v.init(e,A,i.renderState)}}for(let de=0;de<_.length;de++){let me=y[de],ce=_[de];me!==null&&ce!==void 0&&ce.update(me,re,c||a)}ae&&ae(K,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),f=null})),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}},oi=new Lt,fm=new Me;function gm(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,oi.copy(l),oi.x*=-1,oi.y*=-1,oi.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),i.envMapRotation.value.setFromMatrix4(fm.makeRotationFromEuler(oi)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,ru(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,p,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function vm(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(p,u,d,f){let v=p.value,m=u+"_"+d;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=a.indexOf(u.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(p,u){let d=u.program;n.uniformBlockBinding(p,d)},update:function(p,u){let d=i[p.id];d===void 0&&((function(m){let g=m.uniforms,x=0,_=16;for(let S=0,M=g.length;S<M;S++){let C=Array.isArray(g[S])?g[S]:[g[S]];for(let R=0,L=C.length;R<L;R++){let F=C[R],O=Array.isArray(F.value)?F.value:[F.value];for(let z=0,G=O.length;z<G;z++){let W=c(O[z]),Y=x%_,I=Y%W.boundary,V=Y+I;x+=I,V!==0&&_-V<W.storage&&(x+=_-V),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=W.storage}}}let y=x%_;y>0&&(x+=_-y),m.__size=x,m.__cache={}})(p),d=(function(m){let g=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=r.createBuffer(),_=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,_,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,x),x})(p),i[p.id]=d,p.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(p,f);let v=e.render.frame;s[p.id]!==v&&((function(m){let g=i[m.id],x=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,S=x.length;y<S;y++){let M=Array.isArray(x[y])?x[y]:[x[y]];for(let C=0,R=M.length;C<R;C++){let L=M[C];if(l(L,y,C,_)===!0){let F=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],z=0;for(let G=0;G<O.length;G++){let W=O[G],Y=c(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,F+z,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(p),s[p.id]=v)},dispose:function(){for(let p in i)r.deleteBuffer(i[p]);a=[],i={},s={}}}}var js=class{constructor(e={}){let{canvas:t=Td(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:u=!1}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,S=!1,M=0,C=0,R=null,L=-1,F=null,O=new ke,z=new ke,G=null,W=new Le(0),Y=0,I=t.width,V=t.height,Z=1,ae=null,le=null,K=new ke(0,0,I,V),re=new ke(0,0,I,V),de=!1,me=new Xn,ce=!1,A=!1,T=new Me,B=new Me,N=new E,P=new ke,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function U(){return R===null?Z:1}let k,te,H,Q,$,ne,ue,he,_e,we,Be,Ie,ye,Ve,je,$e,ge,De,Xe,bi,Yr,Kt,pn,$n,X=n;function ur(w,j){return t.getContext(w,j)}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Mc,!1),t.addEventListener("webglcontextrestored",Sc,!1),t.addEventListener("webglcontextcreationerror",bc,!1),X===null){let j="webgl2";if(X=ur(j,w),X===null)throw ur(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function yc(){k=new $d(X),k.init(),Kt=new pm(X,k),te=new Yd(X,k,e,Kt),H=new um(X,k),te.reverseDepthBuffer&&u&&H.buffers.depth.setReversed(!0),Q=new tp(X),$=new tm,ne=new dm(X,k,H,$,te,Kt,Q),ue=new Jd(y),he=new Kd(y),_e=new Gd(X),pn=new jd(X,_e),we=new Qd(X,_e,Q,pn),Be=new ip(X,we,_e,Q),Xe=new np(X,te,ne),$e=new Zd($),Ie=new em(y,ue,he,k,te,pn,$e),ye=new gm(y,$),Ve=new im,je=new lm(k),De=new Xd(y,ue,he,H,Be,d,l),ge=new cm(y,Be,te),$n=new vm(X,Q,te,H),bi=new qd(X,k,Q),Yr=new ep(X,k,Q),Q.programs=Ie.programs,y.capabilities=te,y.extensions=k,y.properties=$,y.renderLists=Ve,y.shadowMap=ge,y.state=H,y.info=Q}yc();let dt=new ol(y,X);function Mc(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Sc(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let w=Q.autoReset,j=ge.enabled,J=ge.autoUpdate,ee=ge.needsUpdate,q=ge.type;yc(),Q.autoReset=w,ge.enabled=j,ge.autoUpdate=J,ge.needsUpdate=ee,ge.type=q}function bc(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wc(w){let j=w.target;j.removeEventListener("dispose",wc),(function(J){(function(ee){let q=$.get(ee).programs;q!==void 0&&(q.forEach((function(se){Ie.releaseProgram(se)})),ee.isShaderMaterial&&Ie.releaseShaderCache(ee))})(J),$.remove(J)})(j)}function Tc(w,j,J){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,Jr(w,j,J),w.side=0,w.needsUpdate=!0,Jr(w,j,J),w.side=2):Jr(w,j,J)}this.xr=dt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let w=k.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=k.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(I,V,!1))},this.getSize=function(w){return w.set(I,V)},this.setSize=function(w,j,J=!0){dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(I=w,V=j,t.width=Math.floor(w*Z),t.height=Math.floor(j*Z),J===!0&&(t.style.width=w+"px",t.style.height=j+"px"),this.setViewport(0,0,w,j))},this.getDrawingBufferSize=function(w){return w.set(I*Z,V*Z).floor()},this.setDrawingBufferSize=function(w,j,J){I=w,V=j,Z=J,t.width=Math.floor(w*J),t.height=Math.floor(j*J),this.setViewport(0,0,w,j)},this.getCurrentViewport=function(w){return w.copy(O)},this.getViewport=function(w){return w.copy(K)},this.setViewport=function(w,j,J,ee){w.isVector4?K.set(w.x,w.y,w.z,w.w):K.set(w,j,J,ee),H.viewport(O.copy(K).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,j,J,ee){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,j,J,ee),H.scissor(z.copy(re).multiplyScalar(Z).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){H.setScissorTest(de=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(w=!0,j=!0,J=!0){let ee=0;if(w){let q=!1;if(R!==null){let se=R.texture.format;q=se===Kl||se===Jl||se===Zl}if(q){let se=R.texture.type,pe=se===Vn||se===Rn||se===Pr||se===Xi||se===jl||se===ql,ve=De.getClearColor(),Se=De.getClearAlpha(),Ae=ve.r,Ce=ve.g,be=ve.b;pe?(f[0]=Ae,f[1]=Ce,f[2]=be,f[3]=Se,X.clearBufferuiv(X.COLOR,0,f)):(v[0]=Ae,v[1]=Ce,v[2]=be,v[3]=Se,X.clearBufferiv(X.COLOR,0,v))}else ee|=X.COLOR_BUFFER_BIT}j&&(ee|=X.DEPTH_BUFFER_BIT),J&&(ee|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Mc,!1),t.removeEventListener("webglcontextrestored",Sc,!1),t.removeEventListener("webglcontextcreationerror",bc,!1),Ve.dispose(),je.dispose(),$.dispose(),ue.dispose(),he.dispose(),Be.dispose(),pn.dispose(),$n.dispose(),Ie.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ec),dt.removeEventListener("sessionend",Ac),Qn.stop()},this.renderBufferDirect=function(w,j,J,ee,q,se){j===null&&(j=D);let pe=q.isMesh&&q.matrixWorld.determinant()<0,ve=(function(Oe,yt,gt,Pe,Te){yt.isScene!==!0&&(yt=D),ne.resetTextureUnits();let $t=yt.fog,Ra=Pe.isMeshStandardMaterial?yt.environment:null,dr=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yn,wi=(Pe.isMeshStandardMaterial?he:ue).get(Pe.envMap||Ra),Ca=Pe.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Pa=!!gt.attributes.tangent&&(!!Pe.normalMap||Pe.anisotropy>0),La=!!gt.morphAttributes.position,In=!!gt.morphAttributes.normal,Wu=!!gt.morphAttributes.color,Uc=0;Pe.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(Uc=y.toneMapping));let Dc=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Xu=Dc!==void 0?Dc.length:0,Ne=$.get(Pe),ju=g.state.lights;if(ce===!0&&(A===!0||Oe!==F)){let kt=Oe===F&&Pe.id===L;$e.setState(Pe,Oe,kt)}let Qt=!1;Pe.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==ju.state.version||Ne.outputColorSpace!==dr||Te.isBatchedMesh&&Ne.batching===!1?Qt=!0:Te.isBatchedMesh||Ne.batching!==!0?Te.isBatchedMesh&&Ne.batchingColor===!0&&Te.colorTexture===null||Te.isBatchedMesh&&Ne.batchingColor===!1&&Te.colorTexture!==null||Te.isInstancedMesh&&Ne.instancing===!1?Qt=!0:Te.isInstancedMesh||Ne.instancing!==!0?Te.isSkinnedMesh&&Ne.skinning===!1?Qt=!0:Te.isSkinnedMesh||Ne.skinning!==!0?Te.isInstancedMesh&&Ne.instancingColor===!0&&Te.instanceColor===null||Te.isInstancedMesh&&Ne.instancingColor===!1&&Te.instanceColor!==null||Te.isInstancedMesh&&Ne.instancingMorph===!0&&Te.morphTexture===null||Te.isInstancedMesh&&Ne.instancingMorph===!1&&Te.morphTexture!==null||Ne.envMap!==wi||Pe.fog===!0&&Ne.fog!==$t?Qt=!0:Ne.numClippingPlanes===void 0||Ne.numClippingPlanes===$e.numPlanes&&Ne.numIntersection===$e.numIntersection?(Ne.vertexAlphas!==Ca||Ne.vertexTangents!==Pa||Ne.morphTargets!==La||Ne.morphNormals!==In||Ne.morphColors!==Wu||Ne.toneMapping!==Uc||Ne.morphTargetsCount!==Xu)&&(Qt=!0):Qt=!0:Qt=!0:Qt=!0:Qt=!0:(Qt=!0,Ne.__version=Pe.version);let ei=Ne.currentProgram;Qt===!0&&(ei=Jr(Pe,yt,Te));let Nc=!1,pr=!1,Ia=!1,nt=ei.getUniforms(),Un=Ne.uniforms;if(H.useProgram(ei.program)&&(Nc=!0,pr=!0,Ia=!0),Pe.id!==L&&(L=Pe.id,pr=!0),Nc||F!==Oe){H.buffers.depth.getReversed()?(T.copy(Oe.projectionMatrix),(function(ti){let Ze=ti.elements;Ze[2]=.5*Ze[2]+.5*Ze[3],Ze[6]=.5*Ze[6]+.5*Ze[7],Ze[10]=.5*Ze[10]+.5*Ze[11],Ze[14]=.5*Ze[14]+.5*Ze[15]})(T),(function(ti){let Ze=ti.elements;Ze[11]===-1?(Ze[10]=-Ze[10]-1,Ze[14]=-Ze[14]):(Ze[10]=-Ze[10],Ze[14]=1-Ze[14])})(T),nt.setValue(X,"projectionMatrix",T)):nt.setValue(X,"projectionMatrix",Oe.projectionMatrix),nt.setValue(X,"viewMatrix",Oe.matrixWorldInverse);let kt=nt.map.cameraPosition;kt!==void 0&&kt.setValue(X,N.setFromMatrixPosition(Oe.matrixWorld)),te.logarithmicDepthBuffer&&nt.setValue(X,"logDepthBufFC",2/(Math.log(Oe.far+1)/Math.LN2)),(Pe.isMeshPhongMaterial||Pe.isMeshToonMaterial||Pe.isMeshLambertMaterial||Pe.isMeshBasicMaterial||Pe.isMeshStandardMaterial||Pe.isShaderMaterial)&&nt.setValue(X,"isOrthographic",Oe.isOrthographicCamera===!0),F!==Oe&&(F=Oe,pr=!0,Ia=!0)}if(Te.isSkinnedMesh){nt.setOptional(X,Te,"bindMatrix"),nt.setOptional(X,Te,"bindMatrixInverse");let kt=Te.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),nt.setValue(X,"boneTexture",kt.boneTexture,ne))}Te.isBatchedMesh&&(nt.setOptional(X,Te,"batchingTexture"),nt.setValue(X,"batchingTexture",Te._matricesTexture,ne),nt.setOptional(X,Te,"batchingIdTexture"),nt.setValue(X,"batchingIdTexture",Te._indirectTexture,ne),nt.setOptional(X,Te,"batchingColorTexture"),Te._colorsTexture!==null&&nt.setValue(X,"batchingColorTexture",Te._colorsTexture,ne));let Ua=gt.morphAttributes;Ua.position===void 0&&Ua.normal===void 0&&Ua.color===void 0||Xe.update(Te,gt,ei),(pr||Ne.receiveShadow!==Te.receiveShadow)&&(Ne.receiveShadow=Te.receiveShadow,nt.setValue(X,"receiveShadow",Te.receiveShadow)),Pe.isMeshGouraudMaterial&&Pe.envMap!==null&&(Un.envMap.value=wi,Un.flipEnvMap.value=wi.isCubeTexture&&wi.isRenderTargetTexture===!1?-1:1),Pe.isMeshStandardMaterial&&Pe.envMap===null&&yt.environment!==null&&(Un.envMapIntensity.value=yt.environmentIntensity),pr&&(nt.setValue(X,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&(en=Ia,(mn=Un).ambientLightColor.needsUpdate=en,mn.lightProbe.needsUpdate=en,mn.directionalLights.needsUpdate=en,mn.directionalLightShadows.needsUpdate=en,mn.pointLights.needsUpdate=en,mn.pointLightShadows.needsUpdate=en,mn.spotLights.needsUpdate=en,mn.spotLightShadows.needsUpdate=en,mn.rectAreaLights.needsUpdate=en,mn.hemisphereLights.needsUpdate=en),$t&&Pe.fog===!0&&ye.refreshFogUniforms(Un,$t),ye.refreshMaterialUniforms(Un,Pe,Z,V,g.state.transmissionRenderTarget[Oe.id]),Vi.upload(X,Lc(Ne),Un,ne));var mn,en;if(Pe.isShaderMaterial&&Pe.uniformsNeedUpdate===!0&&(Vi.upload(X,Lc(Ne),Un,ne),Pe.uniformsNeedUpdate=!1),Pe.isSpriteMaterial&&nt.setValue(X,"center",Te.center),nt.setValue(X,"modelViewMatrix",Te.modelViewMatrix),nt.setValue(X,"normalMatrix",Te.normalMatrix),nt.setValue(X,"modelMatrix",Te.matrixWorld),Pe.isShaderMaterial||Pe.isRawShaderMaterial){let kt=Pe.uniformsGroups;for(let ti=0,Ze=kt.length;ti<Ze;ti++){let Oc=kt[ti];$n.update(Oc,ei),$n.bind(Oc,ei)}}return ei})(w,j,J,ee,q);H.setMaterial(ee,pe);let Se=J.index,Ae=1;if(ee.wireframe===!0){if(Se=we.getWireframeAttribute(J),Se===void 0)return;Ae=2}let Ce=J.drawRange,be=J.attributes.position,Ue=Ce.start*Ae,et=(Ce.start+Ce.count)*Ae;se!==null&&(Ue=Math.max(Ue,se.start*Ae),et=Math.min(et,(se.start+se.count)*Ae)),Se!==null?(Ue=Math.max(Ue,0),et=Math.min(et,Se.count)):be!=null&&(Ue=Math.max(Ue,0),et=Math.min(et,be.count));let qe=et-Ue;if(qe<0||qe===1/0)return;let ct;pn.setup(q,ee,ve,J,Se);let Ye=bi;if(Se!==null&&(ct=_e.get(Se),Ye=Yr,Ye.setIndex(ct)),q.isMesh)ee.wireframe===!0?(H.setLineWidth(ee.wireframeLinewidth*U()),Ye.setMode(X.LINES)):Ye.setMode(X.TRIANGLES);else if(q.isLine){let Oe=ee.linewidth;Oe===void 0&&(Oe=1),H.setLineWidth(Oe*U()),q.isLineSegments?Ye.setMode(X.LINES):q.isLineLoop?Ye.setMode(X.LINE_LOOP):Ye.setMode(X.LINE_STRIP)}else q.isPoints?Ye.setMode(X.POINTS):q.isSprite&&Ye.setMode(X.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ye.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))Ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Oe=q._multiDrawStarts,yt=q._multiDrawCounts,gt=q._multiDrawCount,Pe=Se?_e.get(Se).bytesPerElement:1,Te=$.get(ee).currentProgram.getUniforms();for(let $t=0;$t<gt;$t++)Te.setValue(X,"_gl_DrawID",$t),Ye.render(Oe[$t]/Pe,yt[$t])}else if(q.isInstancedMesh)Ye.renderInstances(Ue,qe,q.count);else if(J.isInstancedBufferGeometry){let Oe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,yt=Math.min(J.instanceCount,Oe);Ye.renderInstances(Ue,qe,yt)}else Ye.render(Ue,qe)},this.compile=function(w,j,J=null){J===null&&(J=w),g=je.get(J),g.init(j),_.push(g),J.traverseVisible((function(q){q.isLight&&q.layers.test(j.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))})),w!==J&&w.traverseVisible((function(q){q.isLight&&q.layers.test(j.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))})),g.setupLights();let ee=new Set;return w.traverse((function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let se=q.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let ve=se[pe];Tc(ve,J,q),ee.add(ve)}else Tc(se,J,q),ee.add(se)})),_.pop(),g=null,ee},this.compileAsync=function(w,j,J=null){let ee=this.compile(w,j,J);return new Promise((q=>{function se(){ee.forEach((function(pe){$.get(pe).currentProgram.isReady()&&ee.delete(pe)})),ee.size!==0?setTimeout(se,10):q(w)}k.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)}))};let Ea=null;function Ec(){Qn.stop()}function Ac(){Qn.start()}let Qn=new su;function Aa(w,j,J,ee){if(w.visible===!1)return;if(w.layers.test(j.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(j);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||me.intersectsSprite(w)){ee&&P.setFromMatrixPosition(w.matrixWorld).applyMatrix4(B);let se=Be.update(w),pe=w.material;pe.visible&&m.push(w,se,pe,J,P.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||me.intersectsObject(w))){let se=Be.update(w),pe=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),P.copy(w.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),P.copy(se.boundingSphere.center)),P.applyMatrix4(w.matrixWorld).applyMatrix4(B)),Array.isArray(pe)){let ve=se.groups;for(let Se=0,Ae=ve.length;Se<Ae;Se++){let Ce=ve[Se],be=pe[Ce.materialIndex];be&&be.visible&&m.push(w,se,be,J,P.z,Ce)}}else pe.visible&&m.push(w,se,pe,J,P.z,null)}}let q=w.children;for(let se=0,pe=q.length;se<pe;se++)Aa(q[se],j,J,ee)}function Rc(w,j,J,ee){let q=w.opaque,se=w.transmissive,pe=w.transparent;g.setupLightsView(J),ce===!0&&$e.setGlobalState(y.clippingPlanes,J),ee&&H.viewport(O.copy(ee)),q.length>0&&Zr(q,j,J),se.length>0&&Zr(se,j,J),pe.length>0&&Zr(pe,j,J),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Cc(w,j,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ee.id]===void 0&&(g.state.transmissionRenderTarget[ee.id]=new wt(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?hn:Vn,minFilter:At,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));let q=g.state.transmissionRenderTarget[ee.id],se=ee.viewport||O;q.setSize(se.z,se.w);let pe=y.getRenderTarget();y.setRenderTarget(q),y.getClearColor(W),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),b&&De.render(J);let ve=y.toneMapping;y.toneMapping=0;let Se=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),g.setupLightsView(ee),ce===!0&&$e.setGlobalState(y.clippingPlanes,ee),Zr(w,J,ee),ne.updateMultisampleRenderTarget(q),ne.updateRenderTargetMipmap(q),k.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ce=0,be=j.length;Ce<be;Ce++){let Ue=j[Ce],et=Ue.object,qe=Ue.geometry,ct=Ue.material,Ye=Ue.group;if(ct.side===2&&et.layers.test(ee.layers)){let Oe=ct.side;ct.side=1,ct.needsUpdate=!0,Pc(et,J,ee,qe,ct,Ye),ct.side=Oe,ct.needsUpdate=!0,Ae=!0}}Ae===!0&&(ne.updateMultisampleRenderTarget(q),ne.updateRenderTargetMipmap(q))}y.setRenderTarget(pe),y.setClearColor(W,Y),Se!==void 0&&(ee.viewport=Se),y.toneMapping=ve}function Zr(w,j,J){let ee=j.isScene===!0?j.overrideMaterial:null;for(let q=0,se=w.length;q<se;q++){let pe=w[q],ve=pe.object,Se=pe.geometry,Ae=ee===null?pe.material:ee,Ce=pe.group;ve.layers.test(J.layers)&&Pc(ve,j,J,Se,Ae,Ce)}}function Pc(w,j,J,ee,q,se){w.onBeforeRender(y,j,J,ee,q,se),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(y,j,J,ee,w,se),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=1,q.needsUpdate=!0,y.renderBufferDirect(J,j,ee,q,w,se),q.side=0,q.needsUpdate=!0,y.renderBufferDirect(J,j,ee,q,w,se),q.side=2):y.renderBufferDirect(J,j,ee,q,w,se),w.onAfterRender(y,j,J,ee,q,se)}function Jr(w,j,J){j.isScene!==!0&&(j=D);let ee=$.get(w),q=g.state.lights,se=g.state.shadowsArray,pe=q.state.version,ve=Ie.getParameters(w,q.state,se,j,J),Se=Ie.getProgramCacheKey(ve),Ae=ee.programs;ee.environment=w.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(w.isMeshStandardMaterial?he:ue).get(w.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&w.envMap===null?j.environmentRotation:w.envMapRotation,Ae===void 0&&(w.addEventListener("dispose",wc),Ae=new Map,ee.programs=Ae);let Ce=Ae.get(Se);if(Ce!==void 0){if(ee.currentProgram===Ce&&ee.lightsStateVersion===pe)return Ic(w,ve),Ce}else ve.uniforms=Ie.getUniforms(w),w.onBeforeCompile(ve,y),Ce=Ie.acquireProgram(ve,Se),Ae.set(Se,Ce),ee.uniforms=ve.uniforms;let be=ee.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(be.clippingPlanes=$e.uniform),Ic(w,ve),ee.needsLights=(function(Ue){return Ue.isMeshLambertMaterial||Ue.isMeshToonMaterial||Ue.isMeshPhongMaterial||Ue.isMeshStandardMaterial||Ue.isShadowMaterial||Ue.isShaderMaterial&&Ue.lights===!0})(w),ee.lightsStateVersion=pe,ee.needsLights&&(be.ambientLightColor.value=q.state.ambient,be.lightProbe.value=q.state.probe,be.directionalLights.value=q.state.directional,be.directionalLightShadows.value=q.state.directionalShadow,be.spotLights.value=q.state.spot,be.spotLightShadows.value=q.state.spotShadow,be.rectAreaLights.value=q.state.rectArea,be.ltc_1.value=q.state.rectAreaLTC1,be.ltc_2.value=q.state.rectAreaLTC2,be.pointLights.value=q.state.point,be.pointLightShadows.value=q.state.pointShadow,be.hemisphereLights.value=q.state.hemi,be.directionalShadowMap.value=q.state.directionalShadowMap,be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,be.spotShadowMap.value=q.state.spotShadowMap,be.spotLightMatrix.value=q.state.spotLightMatrix,be.spotLightMap.value=q.state.spotLightMap,be.pointShadowMap.value=q.state.pointShadowMap,be.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Ce,ee.uniformsList=null,Ce}function Lc(w){if(w.uniformsList===null){let j=w.currentProgram.getUniforms();w.uniformsList=Vi.seqWithValue(j.seq,w.uniforms)}return w.uniformsList}function Ic(w,j){let J=$.get(w);J.outputColorSpace=j.outputColorSpace,J.batching=j.batching,J.batchingColor=j.batchingColor,J.instancing=j.instancing,J.instancingColor=j.instancingColor,J.instancingMorph=j.instancingMorph,J.skinning=j.skinning,J.morphTargets=j.morphTargets,J.morphNormals=j.morphNormals,J.morphColors=j.morphColors,J.morphTargetsCount=j.morphTargetsCount,J.numClippingPlanes=j.numClippingPlanes,J.numIntersection=j.numClipIntersection,J.vertexAlphas=j.vertexAlphas,J.vertexTangents=j.vertexTangents,J.toneMapping=j.toneMapping}Qn.setAnimationLoop((function(w){Ea&&Ea(w)})),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(w){Ea=w,dt.setAnimationLoop(w),w===null?Qn.stop():Qn.start()},dt.addEventListener("sessionstart",Ec),dt.addEventListener("sessionend",Ac),this.render=function(w,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(j),j=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,j,R),g=je.get(w,_.length),g.init(j),_.push(g),B.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),me.setFromProjectionMatrix(B),A=this.localClippingEnabled,ce=$e.init(this.clippingPlanes,A),m=Ve.get(w,x.length),m.init(),x.push(m),dt.enabled===!0&&dt.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&Aa(se,j,-1/0,y.sortObjects)}Aa(w,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ae,le),b=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,b&&De.addToRenderList(m,w),this.info.render.frame++,ce===!0&&$e.beginShadows();let J=g.state.shadowsArray;ge.render(J,w,j),ce===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,q=m.transmissive;if(g.setupLights(),j.isArrayCamera){let se=j.cameras;if(q.length>0)for(let pe=0,ve=se.length;pe<ve;pe++)Cc(ee,q,w,se[pe]);b&&De.render(w);for(let pe=0,ve=se.length;pe<ve;pe++){let Se=se[pe];Rc(m,w,Se,Se.viewport)}}else q.length>0&&Cc(ee,q,w,j),b&&De.render(w),Rc(m,w,j);R!==null&&(ne.updateMultisampleRenderTarget(R),ne.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,j),pn.resetDefaultState(),L=-1,F=null,_.pop(),_.length>0?(g=_[_.length-1],ce===!0&&$e.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,j,J){$.get(w.texture).__webglTexture=j,$.get(w.depthTexture).__webglTexture=J;let ee=$.get(w);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=J===void 0,ee.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,j){let J=$.get(w);J.__webglFramebuffer=j,J.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(w,j=0,J=0){R=w,M=j,C=J;let ee=!0,q=null,se=!1,pe=!1;if(w){let ve=$.get(w);if(ve.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(X.FRAMEBUFFER,null),ee=!1;else if(ve.__webglFramebuffer===void 0)ne.setupRenderTarget(w);else if(ve.__hasExternalTextures)ne.rebindTextures(w,$.get(w.texture).__webglTexture,$.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ce=w.depthTexture;if(ve.__boundDepthTexture!==Ce){if(Ce!==null&&$.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(w)}}let Se=w.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let Ae=$.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(q=Array.isArray(Ae[j])?Ae[j][J]:Ae[j],se=!0):q=w.samples>0&&ne.useMultisampledRTT(w)===!1?$.get(w).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[J]:Ae,O.copy(w.viewport),z.copy(w.scissor),G=w.scissorTest}else O.copy(K).multiplyScalar(Z).floor(),z.copy(re).multiplyScalar(Z).floor(),G=de;if(H.bindFramebuffer(X.FRAMEBUFFER,q)&&ee&&H.drawBuffers(w,q),H.viewport(O),H.scissor(z),H.setScissorTest(G),se){let ve=$.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve.__webglTexture,J)}else if(pe){let ve=$.get(w.texture),Se=j||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,ve.__webglTexture,J||0,Se)}L=-1},this.readRenderTargetPixels=function(w,j,J,ee,q,se,pe){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=$.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){H.bindFramebuffer(X.FRAMEBUFFER,ve);try{let Se=w.texture,Ae=Se.format,Ce=Se.type;if(!te.textureFormatReadable(Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=w.width-ee&&J>=0&&J<=w.height-q&&X.readPixels(j,J,ee,q,Kt.convert(Ae),Kt.convert(Ce),se)}finally{let Se=R!==null?$.get(R).__webglFramebuffer:null;H.bindFramebuffer(X.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,j,J,ee,q,se,pe){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=$.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){let Se=w.texture,Ae=Se.format,Ce=Se.type;if(!te.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=w.width-ee&&J>=0&&J<=w.height-q){H.bindFramebuffer(X.FRAMEBUFFER,ve);let be=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,be),X.bufferData(X.PIXEL_PACK_BUFFER,se.byteLength,X.STREAM_READ),X.readPixels(j,J,ee,q,Kt.convert(Ae),Kt.convert(Ce),0);let Ue=R!==null?$.get(R).__webglFramebuffer:null;H.bindFramebuffer(X.FRAMEBUFFER,Ue);let et=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await(function(qe,ct,Ye){return new Promise((function(Oe,yt){setTimeout((function gt(){switch(qe.clientWaitSync(ct,qe.SYNC_FLUSH_COMMANDS_BIT,0)){case qe.WAIT_FAILED:yt();break;case qe.TIMEOUT_EXPIRED:setTimeout(gt,Ye);break;default:Oe()}}),Ye)}))})(X,et,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,be),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,se),X.deleteBuffer(be),X.deleteSync(et),se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,j=null,J=0){w.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1]);let ee=Math.pow(2,-J),q=Math.floor(w.image.width*ee),se=Math.floor(w.image.height*ee),pe=j!==null?j.x:0,ve=j!==null?j.y:0;ne.setTexture2D(w,0),X.copyTexSubImage2D(X.TEXTURE_2D,J,0,0,pe,ve,q,se),H.unbindTexture()},this.copyTextureToTexture=function(w,j,J=null,ee=null,q=0){let se,pe,ve,Se,Ae,Ce,be,Ue,et;w.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,w=arguments[1],j=arguments[2],q=arguments[3]||0,J=null);let qe=w.isCompressedTexture?w.mipmaps[q]:w.image;J!==null?(se=J.max.x-J.min.x,pe=J.max.y-J.min.y,ve=J.isBox3?J.max.z-J.min.z:1,Se=J.min.x,Ae=J.min.y,Ce=J.isBox3?J.min.z:0):(se=qe.width,pe=qe.height,ve=qe.depth||1,Se=0,Ae=0,Ce=0),ee!==null?(be=ee.x,Ue=ee.y,et=ee.z):(be=0,Ue=0,et=0);let ct=Kt.convert(j.format),Ye=Kt.convert(j.type),Oe;j.isData3DTexture?(ne.setTexture3D(j,0),Oe=X.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ne.setTexture2DArray(j,0),Oe=X.TEXTURE_2D_ARRAY):(ne.setTexture2D(j,0),Oe=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,j.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,j.unpackAlignment);let yt=X.getParameter(X.UNPACK_ROW_LENGTH),gt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Pe=X.getParameter(X.UNPACK_SKIP_PIXELS),Te=X.getParameter(X.UNPACK_SKIP_ROWS),$t=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,qe.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,qe.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Se),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ae),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ce);let Ra=w.isDataArrayTexture||w.isData3DTexture,dr=j.isDataArrayTexture||j.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let wi=$.get(w),Ca=$.get(j),Pa=$.get(wi.__renderTarget),La=$.get(Ca.__renderTarget);H.bindFramebuffer(X.READ_FRAMEBUFFER,Pa.__webglFramebuffer),H.bindFramebuffer(X.DRAW_FRAMEBUFFER,La.__webglFramebuffer);for(let In=0;In<ve;In++)Ra&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$.get(w).__webglTexture,q,Ce+In),w.isDepthTexture?(dr&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$.get(j).__webglTexture,q,et+In),X.blitFramebuffer(Se,Ae,se,pe,be,Ue,se,pe,X.DEPTH_BUFFER_BIT,X.NEAREST)):dr?X.copyTexSubImage3D(Oe,q,be,Ue,et+In,Se,Ae,se,pe):X.copyTexSubImage2D(Oe,q,be,Ue,et+In,Se,Ae,se,pe);H.bindFramebuffer(X.READ_FRAMEBUFFER,null),H.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else dr?w.isDataTexture||w.isData3DTexture?X.texSubImage3D(Oe,q,be,Ue,et,se,pe,ve,ct,Ye,qe.data):j.isCompressedArrayTexture?X.compressedTexSubImage3D(Oe,q,be,Ue,et,se,pe,ve,ct,qe.data):X.texSubImage3D(Oe,q,be,Ue,et,se,pe,ve,ct,Ye,qe):w.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,q,be,Ue,se,pe,ct,Ye,qe.data):w.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,q,be,Ue,qe.width,qe.height,ct,qe.data):X.texSubImage2D(X.TEXTURE_2D,q,be,Ue,se,pe,ct,Ye,qe);X.pixelStorei(X.UNPACK_ROW_LENGTH,yt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,gt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Pe),X.pixelStorei(X.UNPACK_SKIP_ROWS,Te),X.pixelStorei(X.UNPACK_SKIP_IMAGES,$t),q===0&&j.generateMipmaps&&X.generateMipmap(Oe),H.unbindTexture()},this.copyTextureToTexture3D=function(w,j,J=null,ee=null,q=0){return w.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,ee=arguments[1]||null,w=arguments[2],j=arguments[3],q=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,j,J,ee,q)},this.initRenderTarget=function(w){$.get(w).__webglFramebuffer===void 0&&ne.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ne.setTextureCube(w,0):w.isData3DTexture?ne.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ne.setTexture2DArray(w,0):ne.setTexture2D(w,0),H.unbindTexture()},this.resetState=function(){M=0,C=0,R=null,H.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var pi=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lt,this.environmentIntensity=1,this.environmentRotation=new Lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pf=new E;var mf=new E,ff=new E,gf=new E,vf=new ie,xf=new ie,_f=new Me,yf=new E,Mf=new E,Sf=new E,bf=new ie,wf=new ie,Tf=new ie;var Ef=new E,Af=new E;var Rf=new E,Cf=new ke,Pf=new ke,Lf=new E,If=new Me,Uf=new E,Df=new ln,Nf=new Me,Of=new Yi;var Dr=class extends Ft{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,p,u){super(null,a,o,l,c,h,i,s,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Me,Bf=new Me;var jn=class extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bi=new Me,Lh=new Me,xs=[],Ih=new Bt,xm=new Me,Mr=new Fe,Sr=new ln,qs=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),Ih.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),Sr.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Bi),Lh.multiplyMatrices(n,Bi),Mr.matrixWorld=Lh,Mr.raycast(e,xs);for(let a=0,o=xs.length;a<o;a++){let l=xs[a];l.instanceId=s,l.object=this,t.push(l)}xs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(i*this.count),i,this.count,Yl,gn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ll=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},zf=new Me,Hf=new Le(1,1,1),kf=new Xn,Vf=new Bt,Gf=new ln,Wf=new E,Xf=new E,jf=new E,qf=new ll,Yf=new Fe;var Zf=new E,Jf=new E,Kf=new Me,$f=new Yi,Qf=new ln,eg=new E,tg=new E;var ng=new E,ig=new E;var cl=class extends Wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new Me,hl=new Yi,_s=new ln,ys=new E,Ys=class extends bt{constructor(e=new ze,t=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),_s.radius+=s,e.ray.intersectsSphere(_s)===!1)return;Uh.copy(i).invert(),hl.copy(e.ray).applyMatrix4(Uh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);p<u;p++){let d=c.getX(p);ys.fromBufferAttribute(h,d),Dh(ys,d,l,i,e,t,this)}else for(let p=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);p<u;p++)ys.fromBufferAttribute(h,p),Dh(ys,p,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Dh(r,e,t,n,i,s,a){let o=hl.distanceSqToPoint(r);if(o<t){let l=new E;hl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new ie:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new E,i=[],s=[],a=[],o=new E,l=new Me;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new E)}s[0]=new E,a[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),p=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(mt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,f))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(mt(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],d*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends Wt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Nr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,d*=h,i(a,o,u,d)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Ms=new E,co=new Ql,ho=new Ql,uo=new Ql,dl=class extends Wt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Ms.subVectors(i[0],i[1]).add(i[0]),o=Ms);let p=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Ms.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(l),d);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),co.initNonuniformCatmullRom(o.x,p.x,u.x,l.x,f,v,m),ho.initNonuniformCatmullRom(o.y,p.y,u.y,l.y,f,v,m),uo.initNonuniformCatmullRom(o.z,p.z,u.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(co.initCatmullRom(o.x,p.x,u.x,l.x,this.tension),ho.initCatmullRom(o.y,p.y,u.y,l.y,this.tension),uo.initCatmullRom(o.z,p.z,u.z,l.z,this.tension));return n.set(co.calc(h),ho.calc(h),uo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nh(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Tr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Er(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Zs=class extends Wt{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,i.x,s.x,a.x,o.x),Er(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Wt{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Er(e,i.x,s.x,a.x,o.x),Er(e,i.y,s.y,a.y,o.y),Er(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Js=class extends Wt{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Wt{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends Wt{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Tr(e,i.x,s.x,a.x),Tr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends Wt{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Tr(e,i.x,s.x,a.x),Tr(e,i.y,s.y,a.y),Tr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Wt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(Nh(o,l.x,c.x,h.x,p.x),Nh(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:dl,CubicBezierCurve:Zs,CubicBezierCurve3:pl,EllipseCurve:Nr,LineCurve:Js,LineCurve3:ml,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:$s,SplineCurve:Qs}),fl=class extends Wt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ea[i.type]().fromJSON(i))}return this}},Or=class extends fl{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Js(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ks(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Zs(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Nr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qn=class r extends ze{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=mt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,p=new E,u=new ie,d=new E,f=new E,v=new E,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=1*g,d.y=-m,d.z=0*g,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=1*g,d.y=-m,d.z=0*g,f.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(f)}for(let x=0;x<=t;x++){let _=n+x*h*i,y=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*y,p.y=e[M].y,p.z=e[M].x*S,a.push(p.x,p.y,p.z),u.x=x/t,u.y=M/(e.length-1),o.push(u.x,u.y);let C=l[3*M+0]*y,R=l[3*M+1],L=l[3*M+0]*S;c.push(C,R,L)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,S=y,M=y+e.length,C=y+e.length+1,R=y+1;s.push(S,M,R),s.push(C,R,M)}this.setIndex(s),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},gl=class r extends qn{constructor(e=1,t=1,n=4,i=8){let s=new Or;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},vl=class r extends ze{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new E,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=n+p/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mi=class r extends ze{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],p=[],u=[],d=[],f=0,v=[],m=n/2,g=0;function x(_){let y=f,S=new ie,M=new E,C=0,R=_===!0?e:t,L=_===!0?1:-1;for(let O=1;O<=i;O++)p.push(0,m*L,0),u.push(0,L,0),d.push(.5,.5),f++;let F=f;for(let O=0;O<=i;O++){let z=O/i*l+o,G=Math.cos(z),W=Math.sin(z);M.x=R*W,M.y=m*L,M.z=R*G,p.push(M.x,M.y,M.z),u.push(0,L,0),S.x=.5*G+.5,S.y=.5*W*L+.5,d.push(S.x,S.y),f++}for(let O=0;O<i;O++){let z=y+O,G=F+O;_===!0?h.push(G,G+1,z):h.push(G+1,G,z),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}(function(){let _=new E,y=new E,S=0,M=(t-e)/n;for(let C=0;C<=s;C++){let R=[],L=C/s,F=L*(t-e)+e;for(let O=0;O<=i;O++){let z=O/i,G=z*l+o,W=Math.sin(G),Y=Math.cos(G);y.x=F*W,y.y=-L*n+m,y.z=F*Y,p.push(y.x,y.y,y.z),_.set(W,M,Y).normalize(),u.push(_.x,_.y,_.z),d.push(z,1-L),R.push(f++)}v.push(R)}for(let C=0;C<i;C++)for(let R=0;R<s;R++){let L=v[R][C],F=v[R+1][C],O=v[R+1][C+1],z=v[R][C+1];(e>0||R!==0)&&(h.push(L,F,z),S+=3),(t>0||R!==s-1)&&(h.push(F,O,z),S+=3)}c.addGroup(g,S,0),g+=S})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xl=class r extends mi{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fi=class r extends ze{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(u,d,f,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let _=u.clone().lerp(f,x/m),y=d.clone().lerp(f,x/m),S=m-x;for(let M=0;M<=S;M++)g[x][M]=M===0&&x===m?_:_.clone().lerp(y,M/S)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let y=Math.floor(_/2);_%2==0?(l(g[x][y+1]),l(g[x+1][y]),l(g[x][y])):(l(g[x][y+1]),l(g[x+1][y+1]),l(g[x+1][y]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,d){let f=3*u;d.x=e[f+0],d.y=e[f+1],d.z=e[f+2]}function h(u,d,f,v){v<0&&u.x===1&&(a[d]=u.x-1),f.x===0&&f.z===0&&(a[d]=v/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let d=new E,f=new E,v=new E;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],f),c(t[m+2],v),o(d,f,v,u)})(i),(function(u){let d=new E;for(let f=0;f<s.length;f+=3)d.x=s[f+0],d.y=s[f+1],d.z=s[f+2],d.normalize().multiplyScalar(u),s[f+0]=d.x,s[f+1]=d.y,s[f+2]=d.z})(n),(function(){let u=new E;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let v=p(u)/2/Math.PI+.5,m=(d=u,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);a.push(v,1-m)}var d;(function(){let f=new E,v=new E,m=new E,g=new E,x=new ie,_=new ie,y=new ie;for(let S=0,M=0;S<s.length;S+=9,M+=6){f.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),m.set(s[S+6],s[S+7],s[S+8]),x.set(a[M+0],a[M+1]),_.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),g.copy(f).add(v).add(m).divideScalar(3);let C=p(g);h(x,M+0,f,C),h(_,M+2,v,C),h(y,M+4,m,C)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],g=a[f+4],x=Math.max(v,m,g),_=Math.min(v,m,g);x>.9&&_<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(s.slice(),3)),this.setAttribute("uv",new fe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},_l=class r extends fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ss=new E,bs=new E,po=new E,ws=new Hn,yl=class extends ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Us*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),u={},d=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=ws;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ws.getNormal(po),p[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,p[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,p[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=p[x],S=p[_],M=ws[h[x]],C=ws[h[_]],R=`${y}_${S}`,L=`${S}_${y}`;L in u&&u[L]?(po.dot(u[L].normal)<=s&&(d.push(M.x,M.y,M.z),d.push(C.x,C.y,C.z)),u[L]=null):R in u||(u[R]={index0:c[x],index1:c[_],normal:po.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];Ss.fromBufferAttribute(o,v),bs.fromBufferAttribute(o,m),d.push(Ss.x,Ss.y,Ss.z),d.push(bs.x,bs.y,bs.z)}this.setAttribute("position",new fe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$i=class extends Or{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Or().fromJSON(i))}return this}},_m=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Oh(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,p,u,d;if(n&&(s=(function(f,v,m,g){let x=[],_,y,S,M,C;for(_=0,y=v.length;_<y;_++)S=v[_]*g,M=_<y-1?v[_+1]*g:f.length,C=Oh(f,S,M,g,!1),C===C.next&&(C.steiner=!0),x.push(Am(C));for(x.sort(wm),_=0;_<x.length;_++)m=Tm(x[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)p=r[f],u=r[f+1],p<o&&(o=p),u<l&&(l=u),p>c&&(c=p),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Fr(s,a,t,o,l,d,0),a};function Oh(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let p=0;for(let u=l,d=c-h;u<c;u+=h)p+=(o[d]-o[u])*(o[u+1]+o[d+1]),d=u;return p})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Fh(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Fh(s,r[s],r[s+1],a);return a&&la(a,a.next)&&(zr(a),a=a.next),a}function gi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!la(n,n.next)&&Qe(n.prev,n,n.next)!==0)n=n.next;else{if(zr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Fr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,p,u,d){let f=h;do f.z===0&&(f.z=Ml(f.x,f.y,p,u,d)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,g,x,_,y,S,M,C,R=1;do{for(g=v,v=null,y=null,S=0;g;){for(S++,x=g,M=0,m=0;m<R&&(M++,x=x.nextZ,x);m++);for(C=R;M>0||C>0&&x;)M!==0&&(C===0||!x||g.z<=x.z)?(_=g,g=g.nextZ,M--):(_=x,x=x.nextZ,C--),y?y.nextZ=_:v=_,_.prevZ=y,y=_;g=x}y.nextZ=null,R*=2}while(S>1)})(f)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Mm(r,n,i,s):ym(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),zr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Fr(r=Sm(gi(r),e,t),e,t,n,i,s,2):a===2&&bm(r,e,t,n,i,s):Fr(gi(r),e,t,n,i,s,1);break}}function ym(r){let e=r.prev,t=r,n=r.next;if(Qe(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,p=o<l?o<c?o:c:l<c?l:c,u=i>s?i>a?i:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=p&&f.y<=d&&Hi(i,o,s,l,a,c,f.x,f.y)&&Qe(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Mm(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Qe(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,p=s.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,f=h<p?h<u?h:u:p<u?p:u,v=o>l?o>c?o:c:l>c?l:c,m=h>p?h>u?h:u:p>u?p:u,g=Ml(d,f,e,t,n),x=Ml(v,m,e,t,n),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=g&&y&&y.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&Hi(o,h,l,p,c,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Hi(o,h,l,p,c,u,y.x,y.y)&&Qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==a&&Hi(o,h,l,p,c,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Hi(o,h,l,p,c,u,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sm(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!la(i,s)&&hu(i,n,n.next,s)&&Br(i,s)&&Br(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),zr(n),zr(n.next),n=r=s),n=n.next}while(n!==r);return gi(n)}function bm(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rm(a,o)){let l=uu(a,o);return a=gi(a,a.next),l=gi(l,l.next),Fr(a,e,t,n,i,s,0),void Fr(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function wm(r,e){return r.x-e.x}function Tm(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let p=a,u=a.x,d=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Hi(h<d?c:l,h,u,d,h<d?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Br(o,i)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&Em(a,o)))&&(a=o,v=f)),o=o.next;while(o!==p);return a})(r,e);if(!t)return e;let n=uu(t,r);return gi(n,n.next),gi(t,t.next)}function Em(r,e){return Qe(r.prev,r,e.prev)<0&&Qe(e.next,r,r.next)<0}function Ml(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Am(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Hi(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Rm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&hu(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Br(r,e)&&Br(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Qe(r.prev,r,e.prev)||Qe(r,e.prev,e))||la(r,e)&&Qe(r.prev,r,r.next)>0&&Qe(e.prev,e,e.next)>0)}function Qe(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function la(r,e){return r.x===e.x&&r.y===e.y}function hu(r,e,t,n){let i=Es(Qe(r,e,t)),s=Es(Qe(r,e,n)),a=Es(Qe(t,n,r)),o=Es(Qe(t,n,e));return i!==s&&a!==o||!(i!==0||!Ts(r,t,e))||!(s!==0||!Ts(r,n,e))||!(a!==0||!Ts(t,r,n))||!(o!==0||!Ts(t,e,n))}function Ts(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Es(r){return r>0?1:r<0?-1:0}function Br(r,e){return Qe(r.prev,r,r.next)<0?Qe(r,e,r.next)>=0&&Qe(r,r.prev,e)>=0:Qe(r,e,r.prev)<0||Qe(r,r.next,e)<0}function uu(r,e){let t=new Sl(r.i,r.x,r.y),n=new Sl(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Fh(r,e,t,n){let i=new Sl(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Sl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var kn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Bh(e),zh(n,e);let a=e.length;t.forEach(Bh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,zh(n,t[l]);let o=_m(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Bh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function zh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Hr=class r extends ze{constructor(e=new $i([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Cm,_,y,S,M,C,R=!1;g&&(_=g.getSpacedPoints(h),R=!0,u=!1,y=g.computeFrenetFrames(h,!1),S=new E,M=new E,C=new E),u||(m=0,d=0,f=0,v=0);let L=o.extractPoints(c),F=L.shape,O=L.holes;if(!kn.isClockWise(F)){F=F.reverse();for(let N=0,P=O.length;N<P;N++){let D=O[N];kn.isClockWise(D)&&(O[N]=D.reverse())}}let z=kn.triangulateShape(F,O),G=F;for(let N=0,P=O.length;N<P;N++){let D=O[N];F=F.concat(D)}function W(N,P,D){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(P,D)}let Y=F.length,I=z.length;function V(N,P,D){let b,U,k,te=N.x-P.x,H=N.y-P.y,Q=D.x-N.x,$=D.y-N.y,ne=te*te+H*H,ue=te*$-H*Q;if(Math.abs(ue)>Number.EPSILON){let he=Math.sqrt(ne),_e=Math.sqrt(Q*Q+$*$),we=P.x-H/he,Be=P.y+te/he,Ie=((D.x-$/_e-we)*$-(D.y+Q/_e-Be)*Q)/(te*$-H*Q);b=we+te*Ie-N.x,U=Be+H*Ie-N.y;let ye=b*b+U*U;if(ye<=2)return new ie(b,U);k=Math.sqrt(ye/2)}else{let he=!1;te>Number.EPSILON?Q>Number.EPSILON&&(he=!0):te<-Number.EPSILON?Q<-Number.EPSILON&&(he=!0):Math.sign(H)===Math.sign($)&&(he=!0),he?(b=-H,U=te,k=Math.sqrt(ne)):(b=te,U=H,k=Math.sqrt(ne/2))}return new ie(b/k,U/k)}let Z=[];for(let N=0,P=G.length,D=P-1,b=N+1;N<P;N++,D++,b++)D===P&&(D=0),b===P&&(b=0),Z[N]=V(G[N],G[D],G[b]);let ae=[],le,K=Z.concat();for(let N=0,P=O.length;N<P;N++){let D=O[N];le=[];for(let b=0,U=D.length,k=U-1,te=b+1;b<U;b++,k++,te++)k===U&&(k=0),te===U&&(te=0),le[b]=V(D[b],D[k],D[te]);ae.push(le),K=K.concat(le)}for(let N=0;N<m;N++){let P=N/m,D=d*Math.cos(P*Math.PI/2),b=f*Math.sin(P*Math.PI/2)+v;for(let U=0,k=G.length;U<k;U++){let te=W(G[U],Z[U],b);me(te.x,te.y,-D)}for(let U=0,k=O.length;U<k;U++){let te=O[U];le=ae[U];for(let H=0,Q=te.length;H<Q;H++){let $=W(te[H],le[H],b);me($.x,$.y,-D)}}}let re=f+v;for(let N=0;N<Y;N++){let P=u?W(F[N],K[N],re):F[N];R?(M.copy(y.normals[0]).multiplyScalar(P.x),S.copy(y.binormals[0]).multiplyScalar(P.y),C.copy(_[0]).add(M).add(S),me(C.x,C.y,C.z)):me(P.x,P.y,0)}for(let N=1;N<=h;N++)for(let P=0;P<Y;P++){let D=u?W(F[P],K[P],re):F[P];R?(M.copy(y.normals[N]).multiplyScalar(D.x),S.copy(y.binormals[N]).multiplyScalar(D.y),C.copy(_[N]).add(M).add(S),me(C.x,C.y,C.z)):me(D.x,D.y,p/h*N)}for(let N=m-1;N>=0;N--){let P=N/m,D=d*Math.cos(P*Math.PI/2),b=f*Math.sin(P*Math.PI/2)+v;for(let U=0,k=G.length;U<k;U++){let te=W(G[U],Z[U],b);me(te.x,te.y,p+D)}for(let U=0,k=O.length;U<k;U++){let te=O[U];le=ae[U];for(let H=0,Q=te.length;H<Q;H++){let $=W(te[H],le[H],b);R?me($.x,$.y+_[h-1].y,_[h-1].x+D):me($.x,$.y,p+D)}}}function de(N,P){let D=N.length;for(;--D>=0;){let b=D,U=D-1;U<0&&(U=N.length-1);for(let k=0,te=h+2*m;k<te;k++){let H=Y*k,Q=Y*(k+1);A(P+b+H,P+U+H,P+U+Q,P+b+Q)}}}function me(N,P,D){l.push(N),l.push(P),l.push(D)}function ce(N,P,D){T(N),T(P),T(D);let b=i.length/3,U=x.generateTopUV(n,i,b-3,b-2,b-1);B(U[0]),B(U[1]),B(U[2])}function A(N,P,D,b){T(N),T(P),T(b),T(P),T(D),T(b);let U=i.length/3,k=x.generateSideWallUV(n,i,U-6,U-3,U-2,U-1);B(k[0]),B(k[1]),B(k[3]),B(k[1]),B(k[2]),B(k[3])}function T(N){i.push(l[3*N+0]),i.push(l[3*N+1]),i.push(l[3*N+2])}function B(N){s.push(N.x),s.push(N.y)}(function(){let N=i.length/3;if(u){let P=0,D=Y*P;for(let b=0;b<I;b++){let U=z[b];ce(U[2]+D,U[1]+D,U[0]+D)}P=h+2*m,D=Y*P;for(let b=0;b<I;b++){let U=z[b];ce(U[0]+D,U[1]+D,U[2]+D)}}else{for(let P=0;P<I;P++){let D=z[P];ce(D[2],D[1],D[0])}for(let P=0;P<I;P++){let D=z[P];ce(D[0]+Y*h,D[1]+Y*h,D[2]+Y*h)}}n.addGroup(N,i.length/3-N,0)})(),(function(){let N=i.length/3,P=0;de(G,P),P+=G.length;for(let D=0,b=O.length;D<b;D++){let U=O[D];de(U,P),P+=U.length}n.addGroup(N,i.length/3-N,1)})()}this.setAttribute("position",new fe(i,3)),this.setAttribute("uv",new fe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ea[i.type]().fromJSON(i)),new r(n,e.options)}},Cm={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new ie(s,a),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],p=e[3*n+2],u=e[3*i],d=e[3*i+1],f=e[3*i+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-p),new ie(u,1-f),new ie(v,1-g)]:[new ie(o,1-l),new ie(h,1-p),new ie(d,1-f),new ie(m,1-g)]}},bl=class r extends fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},wl=class r extends fi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Tl=class r extends ze{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/(i=Math.max(1,i)),d=new E,f=new ie;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=s+m/n*a;d.x=p*Math.cos(g),d.y=p*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,h.push(f.x,f.y)}p+=u}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let x=g+m,_=x,y=x+n+1,S=x+n+2,M=x+1;o.push(_,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},El=class r extends ze{constructor(e=new $i([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=i.length/3,u=h.extractPoints(t),d=u.shape,f=u.holes;kn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];kn.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=kn.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];i.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],_=x[0]+p,y=x[1]+p,S=x[2]+p;n.push(_,y,S),l+=3}}this.setIndex(n),this.setAttribute("position",new fe(i,3)),this.setAttribute("normal",new fe(s,3)),this.setAttribute("uv",new fe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Al=class r extends ze{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new E,u=new E,d=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],_=g/n,y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let M=S/t;p.x=-e*Math.cos(i+M*s)*Math.sin(a+_*o),p.y=e*Math.cos(a+_*o),p.z=e*Math.sin(i+M*s)*Math.sin(a+_*o),f.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),m.push(M+y,1-_),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let _=h[g][x+1],y=h[g][x],S=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&d.push(_,y,M),(g!==n-1||l<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Rl=class r extends fi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},kr=class r extends ze{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new E,p=new E,u=new E;for(let d=0;d<=n;d++)for(let f=0;f<=i;f++){let v=f/i*s,m=d/n*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(p,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=i;f++){let v=(i+1)*d+f-1,m=(i+1)*(d-1)+f-1,g=(i+1)*(d-1)+f,x=(i+1)*d+f;a.push(v,m,x),a.push(m,g,x)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Cl=class r extends ze{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],p=new E,u=new E,d=new E,f=new E,v=new E,m=new E,g=new E;for(let _=0;_<=n;++_){let y=_/n*s*Math.PI*2;x(y,s,a,e,d),x(y+.01,s,a,e,f),m.subVectors(f,d),g.addVectors(f,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let S=0;S<=i;++S){let M=S/i*Math.PI*2,C=-t*Math.cos(M),R=t*Math.sin(M);p.x=d.x+(C*g.x+R*v.x),p.y=d.y+(C*g.y+R*v.y),p.z=d.z+(C*g.z+R*v.z),l.push(p.x,p.y,p.z),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(_/n),h.push(S/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let S=(i+1)*(_-1)+(y-1),M=(i+1)*_+(y-1),C=(i+1)*_+y,R=(i+1)*(_-1)+y;o.push(S,M,R),o.push(M,C,R)}function x(_,y,S,M,C){let R=Math.cos(_),L=Math.sin(_),F=S/y*_,O=Math.cos(F);C.x=M*(2+O)*.5*R,C.y=M*(2+O)*L*.5,C.z=M*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Pl=class r extends ze{constructor(e=new $s(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,l=new E,c=new ie,h=new E,p=[],u=[],d=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],x=a.binormals[m];for(let _=0;_<=i;_++){let y=_/i*Math.PI*2,S=Math.sin(y),M=-Math.cos(y);l.x=M*g.x+S*x.x,l.y=M*g.y+S*x.y,l.z=M*g.z+S*x.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=i;g++)c.x=m/t,c.y=g/i,d.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=i;g++){let x=(i+1)*(m-1)+(g-1),_=(i+1)*m+(g-1),y=(i+1)*m+g,S=(i+1)*(m-1)+g;f.push(x,_,S),f.push(_,y,S)}})()})(),this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ll=class extends ze{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new E,s=new E;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start;for(let d=u,f=u+p.count;d<f;d+=3)for(let v=0;v<3;v++){let m=o.getX(d+v),g=o.getX(d+(v+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),Hh(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,p),Hh(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Hh(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var rg=Object.freeze({__proto__:null,BoxGeometry:cn,CapsuleGeometry:gl,CircleGeometry:vl,ConeGeometry:xl,CylinderGeometry:mi,DodecahedronGeometry:_l,EdgesGeometry:yl,ExtrudeGeometry:Hr,IcosahedronGeometry:bl,LatheGeometry:qn,OctahedronGeometry:wl,PlaneGeometry:Ir,PolyhedronGeometry:fi,RingGeometry:Tl,ShapeGeometry:El,SphereGeometry:Al,TetrahedronGeometry:Rl,TorusGeometry:kr,TorusKnotGeometry:Cl,TubeGeometry:Pl,WireframeGeometry:Ll});var Xt=class extends Wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function As(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Pm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends Qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bc:s=e,o=2*t-n;break;case zc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:a=e,l=2*n-t;break;case zc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),v=f*f,m=v*f,g=-u*m+2*u*v-u*f,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,_=(-1-d)*m+(1.5+d)*v+.5*f,y=d*m-d*v;for(let S=0;S!==o;++S)s[S]=g*a[h+S]+x*a[c+S]+_*a[l+S]+y*a[p+S];return s}},Ul=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),p=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*p+a[l+u]*h;return s}},Dl=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Pm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Na,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,p=h-n,u=h+n;for(let d=0;d!==n;++d){let f=t[h+d];if(f!==t[p+d]||f!==t[u+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,p=a*n;for(let u=0;u!==n;++u)t[p+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};an.prototype.TimeBufferType=Float32Array,an.prototype.ValueBufferType=Float32Array,an.prototype.DefaultInterpolation=Xo;var hi=class extends an{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool",hi.prototype.ValueBufferType=Array,hi.prototype.DefaultInterpolation=Ds,hi.prototype.InterpolantFactoryMethodLinear=void 0,hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends an{};Nl.prototype.ValueTypeName="color";var Ol=class extends an{};Ol.prototype.ValueTypeName="number";var Fl=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pt.slerpFlat(s,0,a,c-o,a,c,l);return s}},ta=class extends an{InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion",ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends an{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string",ui.prototype.ValueBufferType=Array,ui.prototype.DefaultInterpolation=Ds,ui.prototype.InterpolantFactoryMethodLinear=void 0,ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends an{};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],f=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},Lm=new zl,Hl=class{constructor(e){this.manager=e!==void 0?e:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var kl=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var mo=new Me,kh=new E,Vh=new E,Vl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sg=new Me,ag=new E,og=new E;var Gl=class extends Vl{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var er=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lg=new Me,cg=new Me,hg=new Me;var ug=new E,dg=new Pt,pg=new E,mg=new E;var fg=new E,gg=new Pt,vg=new E,xg=new E;var ec="\\[\\]\\.:\\/",Im=new RegExp("["+ec+"]","g"),fo="[^"+ec+"]",Um="[^"+ec.replace("\\.","")+"]",Dm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",fo)+/(WCOD+)?/.source.replace("WCOD",Um)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fo)+"$"),Nm=["material","materials","bones","map"],Je=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(e){let t=Dm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Nm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=class{constructor(r,e,t){let n=t||Je.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray],Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _g=new Float32Array(1);var yg=new Me;var Mg=new ie;var Sg=new E,bg=new E;var wg=new E;var Tg=new E,Eg=new Me,Ag=new Me;var Rg=new E,Cg=new Le,Pg=new Le;var Lg=new E,Ig=new E,Ug=new E;var Dg=new E,Ng=new di;var Og=new Bt;var Fg=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Vr=`
uvec3 pcg3(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
float h31(ivec3 p){return float(pcg3(uvec3(p+ivec3(100000))).x)*(1./4294967295.);}
vec2 h22(ivec2 p){uvec3 r=pcg3(uvec3(uvec2(p+ivec2(100000)),77u));return vec2(r.xy)*(1./4294967295.);}
float h21(ivec2 p){return h22(p).x;}
float n2(vec2 p){ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h21(i),h21(i+ivec2(1,0)),f.x),mix(h21(i+ivec2(0,1)),h21(i+ivec2(1,1)),f.x),f.y);}
float n3(vec3 p){ivec3 i=ivec3(floor(p));vec3 f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+ivec3(1,0,0)),f.x),mix(h31(i+ivec3(0,1,0)),h31(i+ivec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+ivec3(0,0,1)),h31(i+ivec3(1,0,1)),f.x),mix(h31(i+ivec3(0,1,1)),h31(i+ivec3(1,1,1)),f.x),f.y),f.z);}
float fbm2(vec2 p,int o){float a=.5,s=0.;for(int i=0;i<o;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+17.3;a*=.5;}return s;}
`,Gr=`
vec2 skyUV(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5, sqrt(clamp((d.y+.02)/1.02,0.,1.)));}
`,Wr=`
uniform sampler2D uSky; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uHaze; uniform float uTime; uniform vec3 uEye;
${Gr}
vec3 skyLod(vec3 d,float l){return textureLod(uSky,skyUV(normalize(d)),l).rgb;}
vec3 hazeCol(vec3 rd){vec3 d=normalize(vec3(rd.x,.035+max(rd.y,0.)*.6,rd.z));return mix(skyLod(d,4.5),skyLod(d,6.),.5);}
vec3 haze(vec3 c,vec3 wp){vec3 v=wp-uEye;float L=length(v);vec3 rd=v/max(L,1e-3);
  float hm=max((uEye.y+wp.y)*.5,0.);
  float od=L*uHaze*mix(.55,1.35,exp(-hm*.035));
  od+=.10*(1.-exp(-L*.004))*exp(-max(wp.y,0.)*.25);            // low mist hugging the ground
  vec3 T=exp(-od*vec3(.90,1.,1.10));
  float g=pow(max(dot(rd,uSunDir),0.),10.);
  return c*T+(hazeCol(rd)+uSunCol*g*.035)*(1.-T);}
float cloudShade(vec2 p){float n=textureLod(uNoise,p*.00033+uTime*.0011*vec2(.8,.5),0.).r*.65+textureLod(uNoise,p*.0009+uTime*.002*vec2(.8,.5),0.).g*.35;return mix(.30,1.,smoothstep(.40,.60,n));}
`,du="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";var Om=new di,pu=new ze;pu.setAttribute("position",new fe([-1,-1,0,3,-1,0,-1,3,0],3));var mu=new pi,tc=new Fe(pu);tc.frustumCulled=!1;mu.add(tc);function It(r,e,t={}){return new rt({glslVersion:Ns,vertexShader:du,fragmentShader:`precision highp float;precision highp int;precision highp sampler2D;in vec2 vUv;
`+r,uniforms:e,depthTest:!1,depthWrite:!1,...t})}function Ut(r,e,t){tc.material=e;let n=r.getRenderTarget();r.setRenderTarget(t),r.render(mu,Om),r.setRenderTarget(n)}function un(r,e,t={}){return new wt(r,e,{type:hn,format:Rt,minFilter:_t,magFilter:_t,depthBuffer:!1,...t})}var xn=new E(-.4,.36,-.86).normalize(),ca=new Le(1,.86,.68).multiplyScalar(4.6),Fm=`
out vec4 o; uniform vec3 uSunDir,uSunCol; uniform int uSteps;
${Vr}${Gr}
const float R=6371.,B=1.05,T=1.95; // km
float f3(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*n3(p);p=p*2.03+vec3(3.1,7.7,1.3);a*=.5;}return s;}
float dens(vec3 p,int n){float h=(length(p+vec3(0,R,0))-R-B)/(T-B);if(h<0.||h>1.)return 0.;
  float cov=fbm2(p.xz*.17+vec2(4.2,1.7),4);
  float big=fbm2(p.xz*.55+11.,3);
  float c=smoothstep(.27,.66,cov*.72+big*.32);
  float prof=smoothstep(0.,.16,h)*smoothstep(1.,.35+.4*c,h);
  float d=f3(p*vec3(1.9,2.6,1.9)+vec3(0,cov*3.,0),n);
  return max(0.,(c*prof*1.12-(1.-d)*.92+.07))*2.3;}
float hg(float c,float g){float g2=g*g;return (1.-g2)/(12.566*pow(1.+g2-2.*g*c,1.5));}
vec3 base(vec3 d){float y=max(d.y,0.);float mu=max(dot(d,uSunDir),0.);
  vec3 z=vec3(.17,.30,.50),h=vec3(.66,.72,.76);
  vec3 c=mix(h,z,1.-exp(-y*3.2));
  c+=vec3(1.,.82,.60)*(.55*pow(mu,6.)*exp(-y*1.5)+1.4*pow(mu,64.)+4.*pow(mu,900.));
  return c;}
void main(){
  float az=(vUv.x-.5)*6.2831853,y=vUv.y*vUv.y*1.02-.02;y=clamp(y,-.02,1.);
  float c=sqrt(max(1.-y*y,0.));vec3 d=vec3(cos(az)*c,y,sin(az)*c);
  vec3 bg=base(d);float yy=max(d.y,.006);
  float b=R*yy,t0=-b+sqrt(b*b+2.*R*B+B*B),t1=-b+sqrt(b*b+2.*R*T+T*T);
  t1=min(t1,t0+14.);
  int N=uSteps;float dt=(t1-t0)/float(N);float t=t0+dt*h21(ivec2(gl_FragCoord.xy));
  float mu=dot(d,uSunDir),ph=mix(hg(mu,.72),hg(mu,-.15),.35)*1.0+hg(mu,.93)*.12;
  float tr=1.;vec3 L=vec3(0);float dist=0.,wsum=0.;
  vec3 ambTop=vec3(.62,.70,.80),ambBot=vec3(.33,.36,.385);
  for(int i=0;i<N;i++){vec3 p=d*t;float q=dens(p,6);
    if(q>.002){float od=0.,s=.07;vec3 lp=p;for(int j=0;j<5;j++){lp+=uSunDir*s;od+=dens(lp,3)*s;s*=1.7;}
      float h=clamp((p.y-B+dot(p.xz,p.xz)/(2.*R))/(T-B),0.,1.);
      vec3 sun=uSunCol*(exp(-od*9.)*ph*5.2+exp(-od*2.2)*.055+exp(-od*.7)*.018)*(1.-.6*exp(-q*14.));
      vec3 amb=mix(ambBot,ambTop,h)*.62;
      float e=q*9.5,a=1.-exp(-e*dt);L+=tr*a*(sun+amb);wsum+=tr*a;dist+=tr*a*t;tr*=1.-a;if(tr<.01)break;}
    t+=dt;}
  dist=wsum>0.?dist/wsum:t0;
  float hz=1.-exp(-dist*.045);                                     // distance melts clouds into the horizon
  vec3 hcol=base(normalize(vec3(d.x,.03,d.z)))*vec3(.93,.96,.97);
  vec3 col=bg*tr+mix(L,hcol*(1.-tr),hz);
  col=mix(col,hcol,exp(-yy*26.)*.85);
  float disc=smoothstep(.99990,.99996,mu);col+=disc*uSunCol*22.*tr*tr;
  o=vec4(min(col,vec3(300.)),1.);}
`;function fu(r,e){let t=e.sky,n=t/4,i=un(t,n,{minFilter:At,generateMipmaps:!1,wrapS:on}),s=It(Fm,{uSunDir:{value:xn},uSunCol:{value:ca},uSteps:{value:e.skySteps}}),a=16,o=8,l=0;function c(){if(l>=a*o)return 1;let h=l%a,p=l/a|0;i.scissorTest=!0,i.scissor.set(h*t/a,p*n/o,t/a,n/o);let u=r.autoClear;if(r.autoClear=!1,Ut(r,s,i),r.autoClear=u,++l===a*o){i.scissorTest=!1,i.texture.generateMipmaps=!0;let d=r.getRenderTarget();r.setRenderTarget(i),r.setRenderTarget(d);let f=r.getContext();f.bindTexture(f.TEXTURE_2D,r.properties.get(i.texture).__webglTexture),f.generateMipmap(f.TEXTURE_2D),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),r.resetState()}return l/(a*o)}return{texture:i.texture,bake:c}}function nc(r,e=400){let t=new Fe(new cn(2,2,2),new rt({side:Wl,depthWrite:!1,depthTest:!1,uniforms:{...r,uCap:{value:e}},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;uniform sampler2D uSky;uniform vec3 uGround;uniform float uCap;
      vec2 skyUV(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5,sqrt(clamp((d.y+.02)/1.02,0.,1.)));}
      void main(){vec3 d=normalize(vD);vec3 c=textureLod(uSky,skyUV(d),0.).rgb;c=mix(uGround,c,smoothstep(-.06,-.01,d.y));gl_FragColor=vec4(min(c,vec3(uCap)),1.);}`}));return t.frustumCulled=!1,t.renderOrder=-10,t}var zt=8192,ha=zt/2,ft=2048,Bm=`
float isl(vec2 p,vec2 c,float r,vec2 st){vec2 q=(p-c)*st;float a=fbm2(p*.0042+c*.01,4)-.47;return r*(1.+1.5*a)-length(q);}
vec3 land(vec2 p){ // height, distance inland, hill mask
  float w=(fbm2(vec2(p.x*.0021,3.7),4)-.47)*150.+(n2(p*.013)-.5)*14.;
  float a=p.y+235.+w;
  float d=min(a,1500.-p.y-(fbm2(p*.0016+9.,4)-.5)*700.);
  d=min(d,(3650.-abs(p.x))*.8);
  float L=-1e4;
  L=max(L,isl(p,vec2(-560.,-1010.),215.,vec2(.62,1.25)));
  L=max(L,isl(p,vec2(640.,-900.),260.,vec2(.70,1.15)));
  L=max(L,isl(p,vec2(95.,-1560.),150.,vec2(.75,1.3)));
  L=max(L,isl(p,vec2(-1700.,-1750.),380.,vec2(.6,1.3)));
  L=max(L,isl(p,vec2(1850.,-2050.),420.,vec2(.5,1.4)));
  float hi=smoothstep(-60.,60.,L-d)*step(d,L);
  d=max(d,L);
  float h;
  if(d<0.) h=max(d*.034,-14.)+.35*sin(clamp(d,-90.,0.)*.105)*smoothstep(-90.,-30.,d)*smoothstep(0.,-20.,d);
  else h=2.1*(1.-exp(-d*.022));
  float in1=smoothstep(38.,85.,d);
  float fore=exp(-pow((d-105.)/38.,2.))*(2.2+6.5*smoothstep(.30,.68,fbm2(p*vec2(.013,.013)+21.,3)));
  vec2 q=p+vec2(18.,11.)*fbm2(p*.02,3);
  float r=1.-abs(fbm2(q*vec2(.0105,.0135)+3.1,4)*2.-1.);
  float roll=pow(clamp(r,0.,1.),2.4)*8.5+fbm2(p*.028,4)*2.6;
  float back=mix(1.,.45,smoothstep(400.,900.,d));
  h+=in1*(fore+roll*smoothstep(60.,190.,d)*back);
  h+=hi*smoothstep(25.,150.,d)*(4.+13.*fbm2(p*.011+5.,4));
  // Kill Devil Hill: long windward ramp, steeper lee
  vec2 k=p-vec2(0.,14.);k+=(vec2(fbm2(p*.012,3),fbm2(p*.012+7.,3))-.45)*34.;
  float e=length(k*vec2(.78,k.y<0.?.80:1.22));float hill=exp(-pow(e/88.,2.1));
  h=mix(h,h*.35,hill)+hill*25.;
  return vec3(h,d,hill);}
`,zm=`
float vegFine(vec2 p,float v){return smoothstep(.46,.62,v+(texture(uNoise,p*.031).g-.5)*.75+(texture(uNoise,p*.11).r-.5)*.35);}
`;function gu(r){let e="out vec4 o;"+Vr+Bm+`vec2 P(){return (vUv-.5)*${zt}.;}`,t=un(ft,ft),n=un(ft,ft,{minFilter:At,generateMipmaps:!0,anisotropy:4});Ut(r,It(e+"void main(){vec3 l=land(P());o=vec4(l.x,l.y,l.z,1.);}",{}),t),Ut(r,It(e+`uniform sampler2D uH;float g(vec2 d){return textureLod(uH,vUv+d/${ft}.,0.).x;}
    void main(){vec2 p=P();float c=g(vec2(0));float sx=(g(vec2(1,0))-g(vec2(-1,0)))/8.,sz=(g(vec2(0,1))-g(vec2(0,-1)))/8.;
    float lap=0.;for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a));lap+=(g(d*2.5)-c)*.6+(g(d*7.)-c)*.35;}
    float ao=clamp(1.-lap*.045,.35,1.12);
    vec3 l=textureLod(uH,vUv,0.).xyz;float sl=length(vec2(sx,sz));
    float v=smoothstep(48.,95.,l.y)*(.30+.78*smoothstep(.34,.62,fbm2(p*.0125+31.,4))+.16*smoothstep(260.,700.,l.y));
    v+=.30*exp(-pow((l.y-112.)/34.,2.));
    v*=1.-.75*smoothstep(.25,.85,l.z);v*=1.-smoothstep(.42,.75,sl);v*=smoothstep(1.3,2.4,l.x);
    o=vec4(-sx,-sz,ao,clamp(v,0.,1.));}`,{uH:{value:t.texture}}),n);let i=new Uint16Array(ft*ft*4);r.readRenderTargetPixels(t,0,0,ft,ft,i);let s=new Float32Array(ft*ft),a=null,o=aa.fromHalfFloat;for(let h=0;h<s.length;h++)s[h]=o(i[h*4]);function l(h,p){let u=(h/zt+.5)*ft-.5,d=(p/zt+.5)*ft-.5;u=Math.min(Math.max(u,0),ft-1.001),d=Math.min(Math.max(d,0),ft-1.001);let f=u|0,v=d|0,m=u-f,g=d-v,x=v*ft+f;return(s[x]*(1-m)+s[x+1]*m)*(1-g)+(s[x+ft]*(1-m)+s[x+ft+1]*m)*g}function c(h,p,u){return u.set(l(h-3,p)-l(h+3,p),6,l(h,p-3)-l(h,p+3)).normalize()}return{H:t.texture,N:n.texture,heightAt:l,normalAt:c,h:s}}function vu(r){let t=un(1024,1024,{wrapS:on,wrapT:on,minFilter:At,generateMipmaps:!0,anisotropy:8});return Ut(r,It(`out vec4 o;${Vr}
    float pn(vec2 p,int per,int s){ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
      #define H(a,b) h21(ivec2((i.x+a)%per+s,(i.y+b)%per+s*3))
      return mix(mix(H(0,0),H(1,0),f.x),mix(H(0,1),H(1,1),f.x),f.y);}
    float pf(vec2 u,int b,int o,int s){float a=.5,r=0.;int p=b;for(int i=0;i<o;i++){r+=a*pn(u*float(p),p,s+i*31);p*=2;a*=.5;}return r/(1.-pow(.5,float(o)));}
    void main(){vec2 u=vUv;float a=pf(u,5,7,3),b=pf(u,7,7,211);
      float w1=pf(u,3,4,57),w2=pf(u,9,3,91);
      float ph=(u.y*26.+(w1-.5)*3.6+(w2-.5)*1.5);float s=fract(ph);
      float rp=s<.68?smoothstep(0.,.68,s):1.-smoothstep(.68,1.,s);           // asymmetric wind ripple
      rp*=.55+.9*smoothstep(.3,.65,pf(u,4,4,133));
      o=vec4(a,b,rp,h21(ivec2(gl_FragCoord.xy)));}`,{}),t),t.texture}var Hm=`#include <tonemapping_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vWP);`;function sr(r,e,{vdecl:t="",v:n={},fdecl:i="",f:s={},u:a={}}={}){return r.onBeforeCompile=o=>{Object.assign(o.uniforms,e,a);let l=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+t).replace("#include <project_vertex>",`#include <project_vertex>
        {vec4 q=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;
        #endif
        vWP=(modelMatrix*q).xyz;}`),c=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+Wr+i).replace("#include <tonemapping_fragment>",Hm);for(let h in n)l=l.replace(`#include <${h}>`,n[h]);for(let h in s)c=c.replace(`#include <${h}>`,s[h]);o.vertexShader=l,o.fragmentShader=c},r.customProgramCacheKey=()=>t+i+Object.values(n).join("")+Object.values(s).join(""),r}function km(r){let e=[],t=[],n=r+3;for(let s=0;s<n;s++)for(let a=0;a<n;a++){let o=a===0||s===0||a===n-1||s===n-1;e.push(Math.min(Math.max(a-1,0),r)/r,o?-1:0,Math.min(Math.max(s-1,0),r)/r)}for(let s=0;s<n-1;s++)for(let a=0;a<n-1;a++){let o=s*n+a;t.push(o,o+n,o+1,o+1,o+n,o+n+1)}let i=new ze;return i.setAttribute("position",new fe(e,3)),i.setAttribute("normal",new fe(new Float32Array(e.length).map((s,a)=>a%3===1?1:0),3)),i.setIndex(t),i}function xu(r,e){let n=[];for(let p=-ha;p<ha;p+=128)for(let u=-ha;u<ha;u+=128){let d=-99,f=99;for(let v=0;v<=8;v++)for(let m=0;m<=8;m++){let g=r.heightAt(u+m*128/8,p+v*128/8);d=Math.max(d,g),f=Math.min(f,g)}d>-6&&n.push({x:u,z:p,box:new Bt(new E(u,f-2,p),new E(u+128,d+2,p+128))})}let i=sr(new Xt({color:16777215,roughness:1,metalness:0}),e,{u:{uH:{value:r.H},uN:{value:r.N}},vdecl:"uniform sampler2D uH;",v:{begin_vertex:`vec3 transformed=position;{vec4 w=instanceMatrix*vec4(position.x,0.,position.z,1.);float h=textureLod(uH,w.xz/${zt}.+.5,0.).x;h=h<0.?h*2.2-.05:h;transformed.y=h+(position.y<0.?-5.:0.);}`},fdecl:`uniform sampler2D uH,uN;${zm}
      float rip(vec2 p){return texture(uNoise,p/3.4).b;} vec4 gN;vec3 gW;float gAO,gR,gWet,gVeg;`,f:{color_fragment:`{
        vec2 p=vWP.xz;vec2 muv=p/${zt}.+.5;gN=texture(uN,muv);vec2 hd=texture(uH,muv).xy;float D=length(vWP-uEye);
        vec2 q=mat2(.82,.57,-.57,.82)*p;                                    // wind comes in off the water
        float veg=vegFine(p,gN.a);gVeg=veg;
        float wetLine=1.05+.25*sin(p.x*.05)+.5*(texture(uNoise,p*.006).r-.5);
        float wet=(1.-smoothstep(.05,wetLine,vWP.y))*smoothstep(46.,30.,hd.y);gWet=wet;
        float nearF=1.-smoothstep(25.,120.,D);
        float e=.03;float r0=rip(q),rx=rip(q+vec2(e,0)),rz=rip(q+vec2(0,e));
        vec2 rg=vec2(rx-r0,rz-r0)/e*.0072*(.35+.9*smoothstep(.35,.65,texture(uNoise,p*.013).g))*(1.-wet)*(1.-veg*.8);
        vec4 m1=texture(uNoise,p*.047),m2=texture(uNoise,p*.0083),m3=texture(uNoise,p*.6);
        vec2 e2=vec2(1./1024.,0.);
        vec2 lump=vec2(texture(uNoise,p*.09+e2.xy*3.).r-texture(uNoise,p*.09).r,texture(uNoise,p*.09+e2.yx*3.).r-texture(uNoise,p*.09).r)*5.5*(1.-wet*.9);
        vec2 grain=vec2(m3.a-.5,texture(uNoise,p*.6+.37).a-.5)*.22*(1.-smoothstep(4.,26.,D));
        vec2 s=gN.xy-mat2(.82,-.57,.57,.82)*rg-lump*.6+grain;
        gW=normalize(vec3(s.x,1.,s.y));
        vec3 sand=mix(vec3(.50,.435,.335),vec3(.64,.575,.465),smoothstep(.3,.7,m2.r*.6+m1.g*.4));
        sand*=.90+.20*m3.r;sand*=.93+.10*r0;
        sand=mix(sand,sand*vec3(.80,.77,.75),smoothstep(.55,.72,m1.r)*.5);    // darker heavy-mineral streaks
        float shell=smoothstep(.986,.995,texture(uNoise,p*.23).a)*smoothstep(2.6,1.2,vWP.y)*(1.-smoothstep(10.,40.,D));
        sand=mix(sand,vec3(.72,.68,.6),shell*.6);
        vec3 wetC=sand*vec3(.36,.345,.335);
        vec3 col=mix(sand,wetC,smoothstep(0.,.75,wet));
        vec3 gA=mix(vec3(.072,.086,.036),vec3(.165,.168,.084),smoothstep(.35,.65,m1.r));
        gA=mix(gA,vec3(.09,.10,.055),smoothstep(.55,.75,texture(uNoise,p*.0021).g));
        float far=smoothstep(60.,260.,D);
        col=mix(col,mix(sand*.42,gA,mix(.62,.92,far)),veg*mix(.72,.90,far));
        // wind-driven sand skimming the surface
        vec2 wd=vec2(.57,.82);vec2 sp=vec2(dot(p,vec2(-wd.y,wd.x))*.10,dot(p,wd)*.018-uTime*.16);
        float sm=smoothstep(.52,.80,texture(uNoise,sp).r*.6+texture(uNoise,sp*2.7+uTime*.02).g*.4)*(1.-wet)*(1.-veg);
        col=mix(col,vec3(.70,.64,.54),sm*.5);
        gAO=gN.b*mix(1.,.62,veg*(1.-far))*(.93+.07*r0);
        gR=mix(mix(.96,.88,sm),.16+.35*(1.-smoothstep(.35,1.,wet)),smoothstep(.15,.8,wet));
        diffuseColor.rgb=col;}`,roughnessmap_fragment:"float roughnessFactor=gR;",normal_fragment_maps:"normal=normalize((viewMatrix*vec4(mix(gW,normalize(vec3(gN.x,1.,gN.y)+vec3(0,2.5,0)),smoothstep(.55,1.,gWet)*.8),0.)).xyz);",aomap_fragment:`reflectedLight.indirectDiffuse*=gAO*gAO;reflectedLight.indirectSpecular*=mix(.35,1.,gWet)*gAO;
        {float cs=cloudShade(vWP.xz)*mix(.6,1.,gAO);reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;}`}}),s=[64,24,6].map(p=>{let u=new qs(km(p),i,n.length);return u.frustumCulled=!1,u.receiveShadow=!0,u.instanceMatrix.setUsage(tu),u}),a=new Ct;a.add(...s);let o=new Xn,l=new Me,c=new Me;function h(p){l.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),o.setFromProjectionMatrix(l);let u=[0,0,0];for(let d of n){if(!o.intersectsBox(d.box))continue;let f=d.box.distanceToPoint(p.position),v=f<110?0:f<620?1:2;c.makeScale(128,1,128).setPosition(d.x,0,d.z),s[v].setMatrixAt(u[v]++,c)}s.forEach((d,f)=>{d.count=u[f],d.visible=u[f]>0,d.instanceMatrix.needsUpdate=!0})}return{group:a,update:h}}function Vm(r){let n=()=>{let u=document.createElement("canvas");return u.width=2048,u.height=512,u.getContext("2d",{willReadFrequently:!0})},i=n(),s=n(),a=11,o=()=>(a=a*16807%2147483647)/2147483647;i.fillStyle="rgb(110,110,60)",i.fillRect(0,0,512*4,512),s.fillStyle="#000",s.fillRect(0,0,512*4,512);for(let u=0;u<4;u++){let d=u*512,f=92+u*14,v=m=>{m.save(),m.beginPath(),m.rect(d+5,0,502,512),m.clip()};v(i),v(s);for(let m=0;m<f;m++){let g=m/f,x=512*(.5+(o()+o()+o()-1.5)*.26),_=(x/512-.5)*1.5+(o()-.5)*.62,y=512*(.4+.54*Math.pow(o(),.8))*(1-Math.abs(_)*.32),S=Math.pow(o(),2.2)*.5,M=x+_*512*.52,C=512-y*(1-S*.45),R=x+_*512*.13,L=512-y*1.02,F=2.2+o()*2.4,O=70+130*g*(.55+.45*o()),z=Math.pow(o(),.95)*255,G=16,W=x,Y=514;for(let I=1;I<=G;I++){let V=I/G,Z=(1-V)*(1-V)*x+2*V*(1-V)*R+V*V*M,ae=(1-V)*(1-V)*514+2*V*(1-V)*L+V*V*C,le=F*(1-Math.pow(V,2.4)*.86);for(let K of[i,s])K.strokeStyle=K===s?"#fff":`rgb(${O*(.55+.6*V)|0},${z*(.55+.45*V)|0},${V*255|0})`,K.lineWidth=K===s?le:le+2,K.lineCap="round",K.beginPath(),K.moveTo(d+W,Y),K.lineTo(d+Z,ae),K.stroke();W=Z,Y=ae}if(u%2&&m>f-4)for(let I=0;I<10;I++){let V=I/10,Z=d+M+(o()-.5)*13*(1-V*.5)+_*14*V,ae=Math.max(12,C+6-V*44+20),le=5+o()*6;for(let K of[i,s])K.fillStyle=K===s?"#fff":`rgb(${115+o()*45|0},235,240)`,K.beginPath(),K.ellipse(Z,ae,2.1,le,(o()-.5)*1.1,0,7),K.fill()}}i.restore(),s.restore()}let l=i.getImageData(0,0,512*4,512).data,c=s.getImageData(0,0,512*4,512).data,h=new Uint8Array(l.length);for(let u=0;u<512;u++)for(let d=0;d<512*4;d++){let f=(u*512*4+d)*4,v=((511-u)*512*4+d)*4;h[v]=l[f],h[v+1]=l[f+1],h[v+2]=l[f+2],h[v+3]=c[f]}let p=new Dr(h,512*4,512);return p.minFilter=At,p.magFilter=_t,p.generateMipmaps=!0,p.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy()),p.needsUpdate=!0,p}function _u(r,e,t,n){let i=new Ct,s=Vm(n),a=7,o=()=>(a=a*16807%2147483647)/2147483647;function l(u,d,f,v,m){let g=[],x=[],_=[],y=[];for(let S=0;S<u;S++){let M=o()*6.283,C=Math.sqrt(o())*d*.5,R=Math.cos(M)*C,L=Math.sin(M)*C,F=o()*6.283,O=m*(.45+.75*o()),z=.15+.55*o(),G=g.length/3,W=o();for(let Y=0;Y<=f;Y++){let I=Y/f,V=v*(1-I*I);for(let Z of Y===f?[0]:[-1,1])g.push(R,I,L),x.push(F,Z*V,O,z),_.push(-1,W)}for(let Y=0;Y<f;Y++){let I=G+Y*2;y.push(I,I+1,I+2),Y<f-1&&y.push(I+1,I+3,I+2)}}return[g,x,_,y]}function c(u,d,f,v,m){let g=[],x=[],_=[],y=[];for(let S=0;S<u;S++){let M=S/u*6.283+(o()-.5)*.5,C=d*(.1+.16*o()),R=g.length/3,L=m*(.85+.3*o()),F=S%4,O=o()<.5;for(let z=0;z<=f;z++)for(let G of[-1,1])g.push(Math.cos(M)*C,z/f,Math.sin(M)*C),x.push(M,G*v*.5,L,.22+.16*(S%3)),_.push((F+(O?.5-G*.485:.5+G*.485))/4,S/u);for(let z=0;z<f;z++){let G=R+z*2;y.push(G,G+1,G+2,G+1,G+3,G+2)}}return[g,x,_,y]}function h(u,d,f,v,m){let g=[],x=[],_=[],y=[];for(let[R,L,F,O]of f){let z=g.length/3;g.push(...R),x.push(...L),_.push(...F),y.push(...O.map(G=>G+z))}let S=new er;S.setAttribute("position",new fe(g,3)),S.setAttribute("aB",new fe(x,4)),S.setAttribute("aU",new fe(_,2)),S.setIndex(y);let M=new Float32Array(d*d*2);for(let R=0;R<d*d;R++)M[R*2]=R%d,M[R*2+1]=R/d|0;for(let R=d*d-1;R>0;R--){let L=o()*(R+1)|0;for(let F of[0,1]){let O=M[R*2+F];M[R*2+F]=M[L*2+F],M[L*2+F]=O}}S.setAttribute("aI",new jn(M,2)),S.instanceCount=d*d;let C=new Fe(S,new rt({side:vn,alphaToCoverage:t.msaa>0,defines:t.msaa>0?{A2C:1}:{},blending:ia,blendSrc:nr,blendDst:tr,blendSrcAlpha:tr,blendDstAlpha:nr,uniforms:{...e,uH:{value:r.H},uN:{value:r.N},uAt:{value:s},uC:{value:new ke(u,d,v,m)}},vertexShader:`precision highp sampler2D;attribute vec4 aB;attribute vec2 aI,aU;uniform sampler2D uH,uN,uNoise;uniform vec4 uC;uniform vec3 uEye;uniform float uTime;
        varying vec3 vWP,vNo;varying vec4 vK;varying vec2 vT;
        float vegF(vec2 p,float v){return smoothstep(.46,.62,v+(textureLod(uNoise,p*.031,0.).g-.5)*.75+(textureLod(uNoise,p*.11,0.).r-.5)*.35);}
        void main(){float cell=uC.x,n=uC.y;vec2 c=floor(uEye.xz/cell);vec2 g=mod(aI-c,n)+c-floor(n*.5);
          vec4 rn=textureLod(uNoise,(g*vec2(7.13,3.71)+.5)/1024.,0.),rn2=textureLod(uNoise,(g*vec2(3.17,9.31)+31.5)/1024.,0.);
          vec2 b=(g+vec2(rn.a,rn2.a))*cell;gl_Position=vec4(2.,2.,2.,1.);
          vec4 fc=projectionMatrix*viewMatrix*vec4(b.x,textureLod(uH,b/${zt}.+.5,0.).x,b.y,1.);if(fc.w<-2.||abs(fc.x)>fc.w*1.1+3.)return;
          float D=distance(b,uEye.xz);vec4 N=textureLod(uN,b/${zt}.+.5,0.);float v=vegF(b,N.a);
          float k=step(rn2.a*.75+.12,v)*(1.-smoothstep(uC.w*.8,uC.w,D+rn.a*uC.w*.12))*smoothstep(uC.z-6.,uC.z+2.,D+rn.a*4.);if(k<.05)return;
          bool card=aU.x>=0.;float t=position.y,clump=smoothstep(.35,.65,textureLod(uNoise,b*.043,0.).r);
          float h=aB.z*mix(.50,1.30,clump*.65+.35*rn.a)*mix(.6,1.,v)*k,tone=card?fract(aU.y+rn.a*3.7):aU.y;
          float an=aB.x+rn.a*6.283,ca=cos(an),sa=sin(an),cr=cos(rn.a*6.283),sr=sin(rn.a*6.283);vec2 dir=vec2(ca,sa),side=vec2(-sa,ca);
          vec2 p=b+mat2(cr,sr,-sr,cr)*position.xz*mix(.7,1.15,rn2.a);vec2 gp=card?p+side*aB.y*mix(.8,1.2,rn.r):p;float gy=mix(textureLod(uH,p/${zt}.+.5,0.).x,textureLod(uH,gp/${zt}.+.5,0.).x,1.-t*.6);
          vec2 wd=vec2(.57,.82);float gu=textureLod(uNoise,p*.012-wd*uTime*.10,0.).r;float fl=sin(uTime*(4.6+tone*2.5)+p.x*1.7+p.y*2.3+tone*20.);
          vec2 bend=dir*aB.w*(card?1.:.9)+wd*(.12+(card?.75:1.10)*smoothstep(.35,.7,gu))+wd*fl*(card?.045:.09);
          vec2 off=bend*mix(t,t*t,.6)*h*.62;float y=t*h*(1.-.20*dot(bend,bend)*t);
          float w=aB.y*(card?mix(.8,1.2,rn.r)*k:1.);if(!card)w=sign(aB.y)*max(abs(aB.y),D*.00055*(1.-t));
          vec3 W=vec3(p.x+off.x+side.x*w,gy+y-(card?.11:.03),p.y+off.y+side.y*w);
          vNo=normalize(vec3(dir.x*.5,.9,dir.y*.5)+vec3(side.x,0.,side.y)*sign(aB.y)*(card?.35:.5));
          vWP=W;vK=vec4(t,tone,rn.g,card?1.:0.);vT=vec2(aU.x,t);gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`,fragmentShader:`${Wr}varying vec3 vWP,vNo;varying vec4 vK;varying vec2 vT;uniform vec3 uAmb;uniform sampler2D uAt;uniform vec4 uPlane;
        void main(){float t=vK.x,al=1.,br=1.,dry=vK.y;
          if(vK.w>.5){vec4 m=texture2D(uAt,vT);vec2 px=vT*vec2(2048.,512.);float lod=max(0.,.5*log2(max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px)))+1e-6));
            al=m.a*(1.+lod*.13);
            #ifdef A2C
            al=mix(clamp((al-.42)/max(fwidth(al),.08)+.5,0.,1.),clamp(al*1.15,0.,1.),smoothstep(1.2,3.,lod));if(al<.03)discard;
            #else
            if(al<.42)discard;al=1.;
            #endif
            br=mix(.45+1.25*m.r,1.02,smoothstep(1.5,4.,lod)*.6);dry=clamp(m.g*.85+vK.y*.34-.02,0.,1.);t=m.b;}
          vec3 a=mix(vec3(.105,.108,.056),vec3(.262,.250,.140),t*.8+.2*vK.y);
          a=mix(a,vec3(.44,.372,.235),smoothstep(.36,.95,dry+.25*(vK.z-.5)+.12*t));a*=(.75+.5*vK.z)*br;
          vec3 V=normalize(uEye-vWP),N=normalize(vNo);if(dot(N,V)<0.)N.xz=-N.xz;
          float cs=cloudShade(vWP.xz);
          {vec2 g=vWP.xz-uSunDir.xz/uSunDir.y*vWP.y-uPlane.xy;g=mat2(cos(uPlane.z),-sin(uPlane.z),sin(uPlane.z),cos(uPlane.z))*g;float so=clamp(uPlane.w*.022,.05,3.);cs*=1.-.8*smoothstep(4.3+so,4.3-so,abs(g.x))*smoothstep(1.7+so,1.7-so,abs(g.y))/(1.+so*.8);}
          float d=max(dot(N,uSunDir),0.)*.6+.12,tr=pow(max(dot(-V,uSunDir),0.),3.)*.9*t,ao=mix(.34,1.,smoothstep(0.,.55,t));
          vec3 c=a*(uAmb*(.75+.35*N.y)*ao+uSunCol*cs*.3183*(d+tr*vec3(1.1,1.,.5))*ao);
          c+=uSunCol*cs*.014*pow(max(dot(N,normalize(V+uSunDir)),0.),24.)*t;
          gl_FragColor=vec4(haze(c,vWP),al);}`}));C.frustumCulled=!1,i.add(C)}let p=t.grass;return h(.92,Math.round(84*p),[c(4,.92,3,1.05,.98),l(13,.92,4,.0085,.95)],-20,37*p),h(1.7,Math.round(196*p),[c(5,1.7,2,1.45,1)],32*p,162*p),i}{let r="shadowmap_pars_fragment",e=Ee[r],t="#if defined( SHADOWMAP_TYPE_PCF )";e.includes(t)||console.warn("soft shadows unavailable"),Ee[r]=e.replace("float getShadow(",`
    vec2 vogel(int i,int n,float a){float r=sqrt((float(i)+.5)/float(n)),t=float(i)*2.39996+a;return vec2(cos(t),sin(t))*r;}
    float pcss(sampler2D m,vec3 q){
      const float SIZE=16.,RANGE=279.,SUN=.021;                       // metres across, metres deep, half-width of a hazy sun
      float a=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      float s=0.,n=0.,far=1.4/SIZE;
      for(int i=0;i<14;i++){vec2 o=vogel(i,14,a);float d=unpackRGBAToDepth(texture2D(m,q.xy+o*far));if(d<q.z){s+=d;n+=1.;}}
      if(n<.5)return 1.;
      float w=clamp((q.z-s/n)*RANGE*SUN,.012,1.9)/SIZE,l=0.;
      for(int i=0;i<22;i++)l+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vogel(i,22,a)*w)));
      return l/22.;}
    float getShadow(`).replace(t,`#if 1
 shadow=pcss(shadowMap,shadowCoord.xyz);
`+t.replace("#if","#elif"))}function yu(r,e){let t=new Ct,n=x=>sr(new Xt({color:16777215,roughness:.9,vertexColors:!0}),e,x),i=(x,_,y,S)=>{let M=x.attributes.position.count,C=new Float32Array(M*3);for(let R=0;R<M;R++)C.set([_,y,S],R*3);return x.setAttribute("color",new it(C,3)),x},s=95,a=-1560,o=r.heightAt(s,a),l=new Ct;l.position.set(s,o-1,a);let c=n({vdecl:"varying float vY;",v:{uv_vertex:`#include <uv_vertex>
vY=position.y;`},fdecl:"varying float vY;",f:{color_fragment:"{float b=step(.5,fract(vY/15.));vec3 c=mix(vec3(.035,.035,.038),vec3(.62,.61,.57),b);vec2 p=vec2(atan(vWP.x-95.,vWP.z+1560.)*3.,vWP.y);c*=.78+.34*texture(uNoise,p*vec2(.12,.02)).r+.12*texture(uNoise,p*.21).g;diffuseColor.rgb=c;}"}}),h=[[0,0],[5.2,0],[5.1,1.5],[4.6,2],[2.75,40],[3.5,41.2],[3.9,41.6],[3.9,42],[0,42]].map(x=>new ie(...x)),p=new Fe(i(new qn(h,40),1,1,1),c);l.add(p);let u=sr(new Xt({color:1316119,roughness:.5,metalness:.4}),e);l.add(new Fe(new qn([[1.5,42],[1.6,42.2],[1.6,42.8],[0,42.8]].map(x=>new ie(...x)),24),u)),l.add(new Fe(new qn([[1.9,46],[1.7,46.4],[.3,48],[.1,49.6],[0,49.6]].map(x=>new ie(...x)),24),u));let d=sr(new Xt({color:16773324,roughness:.15,emissive:16767392,emissiveIntensity:1.6}),e),f=new Fe(new mi(1.4,1.4,3.3,16),d);f.position.y=44.4,l.add(f);for(let x=0;x<16;x++){let _=x/16*6.283,y=new Fe(new mi(.05,.05,1.2,5),u);y.position.set(Math.cos(_)*3.7,42.6,Math.sin(_)*3.7),l.add(y)}let v=new Fe(new kr(3.7,.06,6,32),u);v.rotation.x=Math.PI/2,v.position.y=43.1,l.add(v),t.add(l);let m=n({vdecl:"varying vec3 vL;varying vec3 vNL;",v:{uv_vertex:`#include <uv_vertex>
vL=position;vNL=normal;`},fdecl:"varying vec3 vL;varying vec3 vNL;",f:{color_fragment:`{float u=abs(vNL.x)>.5?vL.z:vL.x;float roof=step(.3,vNL.y);float w=mix(.22,.28,roof);float k=fract((roof>.5?vL.z:u)/w);float id=floor((roof>.5?vL.z:u)/w);
      vec2 p=vec2(u*1.3,vL.y*.12+id*.37);vec3 c=mix(vec3(.17,.155,.135),vec3(.36,.335,.295),texture(uNoise,p*vec2(1.,.6)).r);c*=.75+.5*fract(sin(id*91.7)*437.);c*=mix(.3,1.,smoothstep(0.,.07,k)*smoothstep(1.,.93,k));
      c=mix(c,vec3(.02),vColor.r<.5?1.:0.);diffuseColor.rgb=c*mix(1.,.72,roof);}`}});function g(x,_,y,S,M,C,R){let L=new $i;L.moveTo(-y/2,0),L.lineTo(y/2,0),L.lineTo(y/2,M),L.lineTo(0,M+C),L.lineTo(-y/2,M),L.closePath();let F=new Hr(L,{depth:S,bevelEnabled:!1});F.translate(0,0,-S/2);let O=new Fe(i(F,1,1,1),m);O.position.set(x,r.heightAt(x,_)-.5,_),O.rotation.y=R;for(let G of[-1,1]){let W=Math.atan2(C,y/2),Y=Math.hypot(C,y/2)+.5,I=new Fe(i(new cn(Y,.07,S+.7),1,1,1),m);I.position.set(G*(y/4+.1),M+C/2+.02,0),I.rotation.z=-G*W,O.add(I)}let z=new Fe(i(new cn(y*.5,M*.82,.08),0,0,0),m);z.position.set(0,M*.41+.1,-S/2-.02),O.add(z),t.add(O)}return g(-118,-66,6.5,13,2.6,1.5,.5),g(-134,-52,5,8.5,2.4,1.3,.62),g(120,-1540,9,13,4.5,3,1.1),t}var ar=44;function Mu(r,e,t,n,i,s){let a=s,o=()=>(a=a*16807%2147483647)/2147483647,l=[],c=[],h=0;for(let u=0;u<ar;u++){let d=e*Math.pow(t/e,(u+o())/ar),f=Math.sqrt(-2*Math.log(1-o()*.999))*Math.cos(6.283*o()),v=n+f*(.3+.45*u/ar),m=Math.round(Math.cos(v)*d),g=Math.round(Math.sin(v)*d),x=Math.hypot(m,g)||1;if(!m&&!g){l.push(new ke(1,0,0,0)),c.push(1);continue}let _=x*6.2832/r,y=Math.pow(_,-1.32)*(.5+o());h+=y*y/2,l.push(new ke(m,g,y,o()*6.2832)),c.push(Math.sqrt(9.81*_*Math.tanh(_*12)))}let p=i/Math.sqrt(h);return l.forEach(u=>u.z*=p),{a:l,w:c}}function Su(r,e,t,n){let i=n.waves,s=127,a=21.3,o=()=>new wt(i,i,{count:2,type:hn,format:Rt,depthBuffer:!1,wrapS:on,wrapT:on,minFilter:At,magFilter:_t,generateMipmaps:!0,anisotropy:8}),l=o(),c=o(),h=Math.atan2(.82,.57),p=Mu(s,1.6,17,h,.34,4242),u=Mu(a,3,34,h+.15,.06,991),d=It(`layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform vec4 uW[${ar}];uniform float uO[${ar}];uniform float uTime,uL,uChop;
    void main(){vec3 D=vec3(0);vec2 s=vec2(0);float jx=0.,jz=0.,jm=0.;float q=6.2831853/uL;
    for(int i=0;i<${ar};i++){vec4 w=uW[i];float p=6.2831853*dot(w.xy,vUv)+w.w-uO[i]*uTime;float c=cos(p),n=sin(p);vec2 k=w.xy*q;float K=length(k);vec2 u=k/max(K,1e-4);
      D.y+=w.z*c;D.xz-=u*w.z*n*uChop;s-=k*w.z*n;float a=w.z*c*uChop;jx-=u.x*k.x*a;jz-=u.y*k.y*a;jm-=u.x*k.y*a;}
    float J=(1.+jx)*(1.+jz)-jm*jm;o0=vec4(D,J);o1=vec4(s,dot(s,s),smoothstep(.50,.05,J));}`,{uW:{value:null},uO:{value:null},uTime:t.uTime,uL:{value:1},uChop:{value:1.15}}),f=n.rings,v=n.segs,m=[],g=[];m.push(0,0,0);for(let R=0;R<f;R++){let L=.35*Math.pow(32857.14285714286,Math.pow(R/(f-1),.82));for(let F=0;F<v;F++){let O=(F+(R&1)*.5)/v*6.2831853;m.push(Math.cos(O)*L,L*6.28/v,Math.sin(O)*L)}}for(let R=0;R<v;R++)g.push(0,1+(R+1)%v,1+R);for(let R=0;R<f-1;R++)for(let L=0;L<v;L++){let F=1+R*v+L,O=1+R*v+(L+1)%v,z=F+v,G=O+v;g.push(F,O,z,O,G,z)}let x=new ze;x.setAttribute("position",new fe(m,3)),x.setIndex(g);let _={...t,uH:{value:e.H},a0:{value:l.textures[0]},a1:{value:l.textures[1]},b0:{value:c.textures[0]},b1:{value:c.textures[1]}},y=`
    const float LA=${s.toFixed(1)},LB=${a.toFixed(1)};
    vec2 rotB(vec2 p){return mat2(.8,.6,-.6,.8)*p;} vec2 irotB(vec2 p){return mat2(.8,-.6,.6,.8)*p;}
    // breaker trains rolling to the beach: x crest, y phase
    vec2 surf(vec2 p,float d){float n=textureLod(uNoise,p*.0045,0.).r*9.+textureLod(uNoise,p*.017,0.).g*2.2;float ph=d*.155-uTime*.62+n;float f=fract(ph/6.2831853);
      float env=smoothstep(-62.,-30.,d)*smoothstep(3.,-9.,d);float c=exp(-pow((f-.5)*7.,2.));return vec2(c*env,f);}
    float swash(vec2 p){return .10*sin(uTime*.62+textureLod(uNoise,p*.0045,0.).r*9.+1.2)+.02;}`,S=new rt({uniforms:_,side:vn,vertexShader:`precision highp sampler2D;uniform sampler2D a0,b0,uH,uNoise;uniform vec3 uEye;uniform float uTime;varying vec3 vWP;varying vec2 vP;varying float vHt;${y}
      void main(){vec2 p=position.xz+uEye.xz;float sp=position.y;vec2 hd=textureLod(uH,p/${zt}.+.5,0.).xy;
        float dep=max(-hd.x,0.),at=1.-exp(-dep*.55);
        vec3 D=textureLod(a0,p/LA,log2(max(sp*${i}./LA*1.5,1.))).xyz*at;D+=textureLod(b0,rotB(p)/LB,log2(max(sp*${i}./LB*1.5,1.))).xyz*at;
        vec2 sf=surf(p,hd.y);vP=p;vHt=D.y;vec3 w=vec3(p.x+D.x,D.y+sf.x*.75*exp(-sp*.1)+swash(p)*(1.-at),p.y+D.z);vWP=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`${Wr}uniform sampler2D a1,b1,uH;uniform vec3 uAmb;uniform vec4 uPlane;varying vec3 vWP;varying vec2 vP;varying float vHt;${y}
      float caus(vec2 p){vec2 a=(texture(uNoise,p*.021+uTime*.004).rg-.5)*1.3;float r=1e3;
        for(int i=0;i<2;i++){float n=texture(uNoise,p*(.060+.035*float(i))+a*.12+vec2(uTime*.008,-uTime*.006)*(i==0?1.:-1.3)).r;r=min(r,abs(n-.5));}return pow(1.-clamp(r*7.,0.,1.),5.);}
      void main(){vec2 p=vP;vec3 V=uEye-vWP;float L=length(V);V/=L;
        vec2 hd=texture(uH,p/${zt}.+.5).xy;float dep=max(vWP.y-hd.x,0.);float at=1.-exp(-max(-hd.x,0.)*.55);
        float gust=.55+.9*smoothstep(.3,.7,textureLod(uNoise,p*.0011+uTime*.0016,0.).r);
        vec4 A1=texture(a1,p/LA),B1=texture(b1,rotB(p)/LB),C1=texture(b1,rotB(p.yx)/(LB*.247)+uTime*.012),A2=texture(a1,irotB(p)/(LA*2.7)+.3);
        float far=smoothstep(250.,1400.,L);
        vec2 s=(A1.xy*mix(1.,.6,far)+A2.xy*.8*far)*mix(.25,1.,at)+irotB(B1.xy)*gust+C1.xy*.85*gust;
        float var=max(A1.z-dot(A1.xy,A1.xy),0.)+gust*gust*(max(B1.z-dot(B1.xy,B1.xy),0.)+.72*max(C1.z-dot(C1.xy,C1.xy),0.))+.0011;
        vec2 sf=surf(p,hd.y);
        vec3 N=normalize(vec3(-s.x,1.,-s.y));if(dot(N,V)<.02)N=normalize(N+V*(.03-dot(N,V)));
        float nv=max(dot(N,V),.02);float sg=sqrt(var);
        float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
        vec3 R=reflect(-V,N);R.y=abs(R.y)+sg*.35;R=normalize(R);
        vec3 refl=skyLod(R,clamp(2.6+sg*15.,0.,6.5));
        float cs=cloudShade(vWP.xz);
        // glider shadow
        vec2 gd=vWP.xz+uSunDir.xz/uSunDir.y*(-vWP.y)-uPlane.xy;gd=mat2(cos(uPlane.z),-sin(uPlane.z),sin(uPlane.z),cos(uPlane.z))*gd;
        float soft=1.+uPlane.w*.05;float sh=1.-.65*smoothstep(4.6*soft,3.6,abs(gd.x))*smoothstep(1.5*soft,.4,abs(gd.y))/soft;cs*=sh;
        vec3 H=normalize(V+uSunDir);float nh=dot(N,H);float a2=clamp(var*2.,.0012,.2);float t2=(1.-nh*nh)/(nh*nh);
        float Dg=exp(-t2/a2)/(3.1416*a2*nh*nh*nh*nh);vec3 spec=uSunCol*cs*Dg*(.02+.98*pow(1.-max(dot(V,H),0.),5.))/(4.*max(nv,.12));spec=min(spec,vec3(60.));
        vec3 E=uAmb*1.05+uSunCol*cs*uSunDir.y*.3183;
        // body of water
        vec3 deep=vec3(.010,.047,.056);
        float back=pow(max(dot(-V,normalize(uSunDir+N*.45)),0.),3.);
        vec3 sss=vec3(.030,.150,.125)*(.35*smoothstep(-.2,.9,vHt)+back*max(vHt+.35,0.)*.9);
        vec3 body=(deep+sss*.55)*E;
        float path=dep*(1.+.6/max(V.y,.25));vec3 T=exp(-path*vec3(.62,.20,.19));
        vec2 rp=p-V.xz/max(V.y,.3)*min(dep,2.5)*.6+s*dep*.5;
        vec3 sand=vec3(.38,.33,.25)*(.82+.36*texture(uNoise,rp*.05).r);
        float ca=caus(rp)*exp(-dep*.35)*smoothstep(.05,.5,dep);
        vec3 bot=sand*(E*.75+uSunCol*cs*ca*.30);
        vec3 milk=vec3(.16,.205,.175)*E*smoothstep(-75.,-5.,hd.y)*.55;                 // stirred-up sand in the surf zone
        body=mix(body+milk*(1.-T),bot,T);
        vec3 c=mix(body,refl,F)+spec;
        // foam
        float fn=texture(uNoise,p*.075+s*.02+uTime*.004).r*.55+texture(uNoise,p*.29-uTime*.006).g*.45;
        float lace=1.-smoothstep(.0,.055,abs(texture(uNoise,p*.05+vec2(uTime*.003,0.)).g-.5));lace=max(lace,1.-smoothstep(.0,.06,abs(texture(uNoise,p*.11).r-.5)))*smoothstep(.35,.6,texture(uNoise,p*.37).r);
        float front=smoothstep(.35,.52,sf.y)*smoothstep(.98,.52,sf.y);
        float env=smoothstep(-58.,-34.,hd.y)*smoothstep(5.,0.,hd.y);
        float broken=smoothstep(.28,.62,textureLod(uNoise,p*vec2(.006,.006)+uTime*.002,0.).g+env*.12);
        float fm=env*broken*(smoothstep(.62,.95,sf.x+fn*.62)*1.0+front*.42*smoothstep(.40,.62,fn)+.55*lace*smoothstep(-34.,-4.,hd.y)*smoothstep(.35,.6,fn));
        fm+=smoothstep(.16,.02,dep)*smoothstep(.36,.60,fn)*.75;
        float wc=(A1.w*.9+.35*B1.w*A1.w)*at*gust;fm+=.55*smoothstep(.42,.66,texture(uNoise,p*.23+s*.06).g)*smoothstep(.45,.95,wc*smoothstep(.38,.72,fn)*1.5)*(1.-.75*far)*smoothstep(.45,.62,textureLod(uNoise,p*.004-uTime*.003,0.).g);
        {float fine=texture(uNoise,p*.31+s*.05).r*.6+texture(uNoise,p*.9-uTime*.01).g*.4;fm*=mix(1.,smoothstep(.30,.62,fine+fm*.22),.75);}fm=clamp(fm,0.,1.);
        vec3 foam=vec3(.80,.82,.81)*(uAmb*.95+uSunCol*cs*.3183*(.35+.65*max(dot(N,uSunDir),0.)))*(.72+.4*fn);
        c=mix(c,foam,fm*.92);
        float edge=smoothstep(.0,.05,dep);c=mix(sand*vec3(.40,.385,.37)*E+refl*.10,c,edge);
        if(hd.x>.9)discard;
        gl_FragColor=vec4(haze(c,vWP),1.);}`}),M=new Fe(x,S);M.frustumCulled=!1;function C(){for(let[R,L,F]of[[l,p,s],[c,u,a]])d.uniforms.uW.value=L.a,d.uniforms.uO.value=L.w,d.uniforms.uL.value=F,Ut(r,d,R)}return{mesh:M,update:C,plane:_.uPlane.value}}var da=4.3,or=.92,ic=1.5,xe=(r,e,t)=>new E(r,e,t);function oc(r,e,t,n){let i=new ze;return i.setAttribute("position",new fe(r,3)),i.setAttribute("uv",new fe(t,2)),i.setAttribute("aX",new fe(n,2)),i.setIndex(e),i.computeVertexNormals(),i}function rc(r){let e=0,t=0;for(let l of r)e+=l.attributes.position.count,t+=l.index.count;let n=Object.keys(r[0].attributes),i=new ze;for(let l of n){let c=r[0].attributes[l].itemSize,h=new Float32Array(e*c),p=0;for(let u of r)h.set(u.attributes[l].array,p),p+=u.attributes[l].array.length;i.setAttribute(l,new it(h,c))}let s=new Uint32Array(t),a=0,o=0;for(let l of r){let c=l.index.array;for(let h=0;h<c.length;h++)s[a++]=c[h]+o;o+=l.attributes.position.count}return i.setIndex(new it(s,1)),i}var sc=r=>-.045*(r/da)**2,ac=r=>.085*(Math.pow(r,.55)*(1-r)*1.9);function bu(r){let s=[],a=[],o=[],l=[];for(let c=0;c<2;c++){let h=s.length/3;for(let u=0;u<=216;u++)for(let d=0;d<=22;d++){let f=u/216,v=Math.pow(d/22,1.35),m=(f*2-1)*da,g=f*27,x=Math.abs(m),_=Math.max(0,(x-(da-.62))/.62),y=Math.abs((g%1+1)%1-.5)*2,S=or-.035*(1-y*y)*(1-_)-.52*Math.pow(_,2.6),M=-or+.1*Math.pow(_,2.2),C=M+(S-M)*v,R=.01*(1-y*y)*Math.sin(Math.PI*v),L=.019*Math.pow(1-v,.7)*(v<.02?v/.02:1)+.0025;s.push(m,r+sc(m)+ac(v)-(c?L:-L)-R,C),o.push(m,C),l.push(g,v)}let p=23;for(let u=0;u<216;u++)for(let d=0;d<22;d++){let f=h+u*p+d,v=f+p;c?a.push(f,v,f+1,v,v+1,f+1):a.push(f,f+1,v,v,f+1,v+1)}}return oc(s,a,o,l)}function wu(r,e,t,n,i){let s=[],a=[],o=[],l=[];for(let p=0;p<2;p++){let u=s.length/3;for(let d=0;d<=72;d++)for(let f=0;f<=12;f++){let v=d/72*6.28318,[m,g]=n(v),x=f/12,_=(p?-1:1)*.012*(1-x*x*.8),y=m*x,S=g*x;i?s.push(r+_,e+S,t+y):s.push(r+S,e+_,t+y),o.push(y,S),l.push(d/72*10+.5,.1+x*.8)}for(let d=0;d<72;d++)for(let f=0;f<12;f++){let v=u+d*13+f,m=v+12+1;p^(i?1:0)?a.push(v,m,v+1,m,m+1,v+1):a.push(v,v+1,m,m,v+1,m+1)}}return oc(s,a,o,l)}function Tt(r,e,t,n=1,i=10,s=0){let a=e.clone().sub(r),o=a.length();a.normalize();let l=Math.abs(a.x)>.9?xe(0,0,1):xe(1,0,0),c=l.clone().sub(a.clone().multiplyScalar(l.dot(a))).normalize(),h=a.clone().cross(c),p=[],u=[],d=[],f=[],v=Math.max(1,Math.round(o/.5)),m=Math.random,g=(r.x*7.1+r.z*3.3+e.x*5.7+e.y)%10;for(let x=0;x<=v;x++){let _=x/v,y=t*(1-s*Math.pow(Math.abs(_*2-1),3));for(let S=0;S<=i;S++){let M=S/i*6.28318,C=Math.cos(M)*y*n,R=Math.sin(M)*y;p.push(r.x+a.x*o*_+c.x*C+h.x*R,r.y+a.y*o*_+c.y*C+h.y*R,r.z+a.z*o*_+c.z*C+h.z*R),d.push(_*o+g,S/i),f.push(_,g)}}for(let x=0;x<v;x++)for(let _=0;_<i;_++){let y=x*(i+1)+_,S=y+i+1;u.push(y,y+1,S,S,y+1,S+1)}for(let x of[0,1]){let _=p.length/3,y=x?e:r;p.push(y.x,y.y,y.z),d.push(0,0),f.push(0,g);let S=x*v*(i+1);for(let M=0;M<i;M++)x?u.push(_,S+M,S+M+1):u.push(_,S+M+1,S+M)}return oc(p,u,d,f)}function Tu(r,e,t){let n=[];for(let i=0;i<r.length-1;i++)n.push(Tt(r[i],r[i+1],e,t));return n}var lc=Math.hypot;function _n(r,e,t,n,i){let s=t[0]-e[0],a=t[1]-e[1],o=t[2]-e[2],l=r[0]-e[0],c=r[1]-e[1],h=r[2]-e[2],p=Math.min(1,Math.max(0,(l*s+c*a+h*o)/(s*s+a*a+o*o)));return lc(l-s*p,c-a*p,h-o*p)-(n+(i-n)*p)}function jt(r,e,t){let n=(r[0]-e[0])/t[0],i=(r[1]-e[1])/t[1],s=(r[2]-e[2])/t[2],a=lc(n,i,s),o=Math.min(...t);return(a-1)*o*(a>1,1)}var qt=(r,e,t)=>{let n=Math.max(t-Math.abs(r-e),0)/t;return Math.min(r,e)-n*n*t*.25},Gm=[.026,.027,.031],Wm=[.047,.048,.052],Xm=[.012,.01,.009],jm=[.5,.31,.225],qm=[.018,.019,.022],Ym=[.55,.53,.48],Zm=[.05,.032,.02];function ua(r){let e=[Math.abs(r[0]),r[1],r[2]],t=.0035*Math.sin(r[2]*58+Math.sin(r[0]*31)*2.2)*Math.sin(r[0]*23+r[1]*37),n=_n(e,[.075,.235,-.52],[.055,.185,-.02],.125,.118);n=qt(n,jt(r,[0,.25,-.5],[.225,.125,.15]),.08),n=qt(n,jt(r,[0,.285,-.28],[.17,.1,.26]),.1),n=qt(n,_n(e,[.2,.25,-.56],[.315,.105,-.7],.068,.054),.06),n=Math.min(qt(n,_n(e,[.315,.105,-.7],[.165,.085,-.93],.054,.041),.03),n)+t,n=qt(n,_n(r,[0,.3,-.6],[0,.33,-.68],.075,.068),.03);let i=jt(r,[0,.185,.1],[.18,.115,.19]);i=qt(i,_n(e,[.085,.165,.14],[.105,.125,.56],.082,.062),.06),i=qt(i,_n(e,[.105,.125,.56],[.115,.12,.97],.06,.056),.03)+t*.8;let s=_n(e,[.115,.115,.99],[.12,.17,1.1],.047,.042);s=qt(s,jt(e,[.122,.085,1.115],[.042,.115,.038]),.03);let a=jt(r,[0,.42,-.8],[.077,.108,.098]);a=qt(a,_n(r,[0,.33,-.68],[0,.385,-.77],.055,.056),.02),a=qt(a,jt(r,[0,.385,-.885],[.045,.055,.035]),.04),a=qt(a,jt(r,[0,.41,-.908],[.011,.02,.018]),.012),a=Math.min(a,jt(e,[.08,.415,-.79],[.012,.032,.021])),a=Math.min(a,jt(e,[.15,.082,-.975],[.04,.036,.062]));let o=_n(r,[0,.335,-.7],[0,.325,-.68],.066,.074);o=Math.min(o,_n(e,[.178,.086,-.915],[.166,.084,-.94],.038,.036));let l=jt(r,[0,.438,-.768],[.082,.1,.096]),c=jt(r,[0,.505,-.79],[.108,.05,.122]);c=qt(c,jt(r,[0,.488,-.895],[.08,.012,.075]),.015);let h=[[n,Gm],[i,Wm],[s,Xm],[a,jm],[o,Ym],[l,Zm],[c,qm]],p=h[0];for(let u of h)u[0]<p[0]&&(p=u);return p}function Jm(){let r=[-.42,0,-1.08],e=[.42,.6,1.22],t=.0135,n=r.map((v,m)=>Math.ceil((e[m]-v)/t)+1),[i,s,a]=n,o=new Float32Array(i*s*a),l=(v,m,g)=>(g*s+m)*i+v;for(let v=0;v<a;v++)for(let m=0;m<s;m++)for(let g=0;g<i;g++)o[l(g,m,v)]=ua([r[0]+g*t,r[1]+m*t,r[2]+v*t])[0];let c=[],h=[],p=[],u=[],d=new Int32Array(i*s*a).fill(-1);for(let v=0;v<a-1;v++)for(let m=0;m<s-1;m++)for(let g=0;g<i-1;g++){let x=0,_=0,y=0,S=0,M=[];for(let O=0;O<8;O++)M.push(o[l(g+(O&1),m+(O>>1&1),v+(O>>2))]);for(let O=0;O<8;O++)for(let z of[1,2,4])if(!(O&z)){let G=M[O],W=M[O|z];if(G<0!=W<0){let Y=G/(G-W);_+=(O&1)+(z===1?Y:0),y+=(O>>1&1)+(z===2?Y:0),S+=(O>>2)+(z===4?Y:0),x++}}if(!x)continue;d[l(g,m,v)]=c.length/3;let C=[r[0]+(g+_/x)*t,r[1]+(m+y/x)*t,r[2]+(v+S/x)*t];c.push(...C),h.push(...ua(C)[1]);let R=.006,L=[0,1,2].map(O=>{let z=[...C],G=[...C];return z[O]+=R,G[O]-=R,ua(z)[0]-ua(G)[0]}),F=lc(...L)||1;p.push(L[0]/F,L[1]/F,L[2]/F)}for(let v=1;v<a-1;v++)for(let m=1;m<s-1;m++)for(let g=1;g<i-1;g++){let x=o[l(g,m,v)]<0,_=(y,S)=>{if(x===y)return;let[M,C,R,L]=S.map(F=>d[l(...F)]);x?u.push(M,C,R,M,R,L):u.push(M,R,C,M,L,R)};_(o[l(g+1,m,v)]<0,[[g,m-1,v-1],[g,m,v-1],[g,m,v],[g,m-1,v]]),_(o[l(g,m+1,v)]<0,[[g-1,m,v-1],[g-1,m,v],[g,m,v],[g,m,v-1]]),_(o[l(g,m,v+1)]<0,[[g-1,m-1,v],[g,m-1,v],[g,m,v],[g-1,m,v]])}let f=new ze;return f.setAttribute("position",new fe(c,3)),f.setAttribute("normal",new fe(p,3)),f.setAttribute("color",new fe(h,3)),f.setIndex(u),f}var Eu=`uniform float uWarp,uFlex,uTime2;
vec3 warp(vec3 p){float s=p.x/${da.toFixed(1)};float k=smoothstep(2.4,1.2,p.z);float a=uWarp*s*abs(s)*.0+uWarp*s*smoothstep(.12,1.,abs(s))*.20*k;
  float tz=clamp(p.z+.45,-.4,1.3);p.y+=a*tz;p.y+=uFlex*s*s*.10*k;return p;}`;function Au(r){let e=new Ct,t={uWarp:{value:0},uFlex:{value:0},uTime2:r.uTime,uCut:{value:0}},n=`#include <tonemapping_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vWP);gl_FragColor.a=0.;`,i=(I,V)=>{let Z=sr(I,r,{...V,u:{...t,...V.u||{}},vdecl:Eu+(V.vdecl||""),v:{begin_vertex:"vec3 transformed=warp(position);"+(V.vs||"")}}),ae=Z.onBeforeCompile;Z.onBeforeCompile=K=>{ae(K),K.fragmentShader=K.fragmentShader.replace(/#include <tonemapping_fragment>\s*gl_FragColor\.rgb=haze\(gl_FragColor\.rgb,vWP\);/,n)};let le=Z.customProgramCacheKey;return Z.customProgramCacheKey=()=>"g"+le(),Z},s=new Ur({depthPacking:eu,side:vn});s.onBeforeCompile=I=>{Object.assign(I.uniforms,t),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
`+Eu).replace("#include <begin_vertex>","vec3 transformed=warp(position);")};let a=i(new Xt({color:16777215,roughness:.92,metalness:0}),{vdecl:"attribute vec2 aX;varying vec2 vX;varying vec2 vC;varying vec3 vOP;",vs:"vX=aX;vC=uv;vOP=position;",fdecl:"varying vec2 vX,vC;varying vec3 vOP;float gRib;",f:{color_fragment:`{float r=abs(fract(vX.x+.5)-.5);float w=fwidth(vX.x);gRib=1.-smoothstep(.035,.06+w,r);
        float st=1.-smoothstep(.0,.012+w,abs(r-.075));
        float spar=max(1.-smoothstep(.02,.035,abs(vX.y-.045)),1.-smoothstep(.018,.03,abs(vX.y-.68)));
        vec3 c=mix(vec3(.60,.49,.32),vec3(.73,.625,.445),texture(uNoise,vC*.21+vOP.y*.3).r*1.4-.2);
        c*=.86+.22*texture(uNoise,vC*vec2(.5,1.6)+.3).g;
        c=mix(c,c*vec3(.70,.60,.46),smoothstep(.58,.80,texture(uNoise,vC*.11+.7).g)*.55);          // tea-coloured stains
        c*=1.-.16*st*(1.-smoothstep(.02,.06,w));c*=1.-.10*gRib;c*=1.-.12*max(spar-gRib,0.);
        c*=1.-.35*smoothstep(.965,1.,vX.y);
        vec2 wv=vC*820.;float wf=1.-smoothstep(.2,1.2,fwidth(wv.x));c*=1.+wf*.10*(sin(wv.x)*sin(wv.y));diffuseColor.rgb=c;}`,normal_fragment_maps:`{float e=1.5/1024.;vec2 q=vC*vec2(.55,.16);float a=texture(uNoise,q).r;vec2 g=vec2(texture(uNoise,q+vec2(e,0)).r-a,texture(uNoise,q+vec2(0,e)).r-a);
        float rs=(fract(vX.x+.5)-.5);float bump=-sign(rs)*smoothstep(.10,.05,abs(rs))*smoothstep(.0,.03,abs(rs))*.30;
        vec3 gx=dFdx(vOP),gy=dFdy(vOP);vec3 n=normal;n+=(viewMatrix*vec4(0.,0.,0.,0.)).xyz;
        vec3 vx=normalize(dFdx(-vViewPosition)*dFdy(vC.y)-dFdy(-vViewPosition)*dFdx(vC.y)+1e-7);if(dot(vx,vx)>.5){float sg=sign(dFdx(vC.x)*dFdy(vC.y)-dFdy(vC.x)*dFdx(vC.y));vx*=sg;vec3 vz=cross(vx,normal);normal=normalize(normal+vx*(bump-g.x*5.)+vz*g.y*3.);}}`,aomap_fragment:`{float cs=cloudShade(vWP.xz);vec3 Nw=inverseTransformDirection(normal,viewMatrix);
        // light coming through the cloth, ribs and spars stay dark
        float thru=max(dot(-Nw,uSunDir),0.);float lit=1.;
        #if NUM_DIR_LIGHT_SHADOWS>0
        lit=1.;
        #endif
        float spar=max(1.-smoothstep(.03,.05,abs(vX.y-.045)),1.-smoothstep(.025,.04,abs(vX.y-.68)));
        reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;
        float gap=vOP.z<2.?smoothstep(0.,1.4,abs(vOP.y-(Nw.y>0.?1.5:0.)))*.0+1.:1.;
        float inner=(vOP.z<2.5)?((vOP.y<.6)==(Nw.y>0.)?.62:1.):1.;reflectedLight.indirectDiffuse*=inner;
        reflectedLight.directDiffuse+=diffuseColor.rgb*diffuseColor.rgb*vec3(1.25,1.08,.82)*uSunCol*cs*thru*.30*(1.-.72*max(gRib,spar))*(vOP.y<.6&&vOP.z<2.5?.45:1.);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*diffuseColor.rgb*uAmb*.34*(1.-.6*max(gRib,spar))*max(-Nw.y,0.);}`}});a.side=vn;let o=i(new Xt({color:16777215,roughness:.5,metalness:0}),{vdecl:"attribute vec2 aX;varying vec2 vX;varying vec2 vC;",vs:"vX=aX;vC=uv;",fdecl:"varying vec2 vX,vC;float gG;",f:{color_fragment:`{float s=texture(uNoise,vec2(vC.x*.10+vX.y*.13,vC.y*.9+vX.y*.31)).r,f=texture(uNoise,vec2(vC.x*.35,vC.y*5.+vX.y)).g;gG=f;
        vec3 c=mix(vec3(.150,.066,.022),vec3(.400,.205,.078),clamp(s*1.5-.25,0.,1.));c*=.72+.55*f;c=mix(c,c*.45,smoothstep(.06,0.,min(vX.x,1.-vX.x))*.6);diffuseColor.rgb=c;}`,roughnessmap_fragment:"float roughnessFactor=mix(.36,.62,gG);",aomap_fragment:"{float cs=cloudShade(vWP.xz);reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;}"}}),l=i(new Xt({color:1776153,roughness:.42,metalness:.75}),{vdecl:"attribute vec2 aX;"}),c=i(new Xt({color:16777215,roughness:.95,vertexColors:!0}),{vdecl:"varying vec3 vOP;",vs:"vOP=position;",fdecl:"varying vec3 vOP;uniform float uCut;",f:{normal_fragment_maps:`{float sk=step(.2,vColor.r);vec3 q=vOP;float e=.004;
        #define FL(a) (texture(uNoise,(a).xz*.75+(a).y*.4).r+.5*texture(uNoise,(a).zy*1.9).g)
        float b=FL(q);vec3 g=vec3(FL(q+vec3(e,0,0))-b,FL(q+vec3(0,e,0))-b,FL(q+vec3(0,0,e))-b)/e*.032*(1.-sk);
        normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz);}`,color_fragment:"if(uCut>.5&&vOP.y>.20)discard;diffuseColor.rgb*=vColor;{float n=texture(uNoise,vOP.xz*2.3+vOP.y).r;diffuseColor.rgb*=.75+.5*n;}",aomap_fragment:`{float cs=cloudShade(vWP.xz);vec3 Nw=inverseTransformDirection(normal,viewMatrix);reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;
        float ao=mix(.35,1.,smoothstep(.02,.30,vOP.y))*(.6+.4*max(Nw.y,0.));reflectedLight.indirectDiffuse*=ao;
        float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),4.);reflectedLight.indirectDiffuse+=uAmb*rim*.045*ao;}`}});for(let I of[a,c]){let V=I.onBeforeCompile;I.onBeforeCompile=Z=>{V(Z),Z.uniforms.uAmb=r.uAmb,Z.fragmentShader=Z.fragmentShader.replace("varying vec3 vWP;","varying vec3 vWP;uniform vec3 uAmb;")}}let h=I=>{let V=Math.sin(I);return[Math.cos(I)*.43*(1-.2*V)+.02,V*.9*(V>0?1.05:.92)]},p=I=>{let V=Math.sin(I);return[Math.cos(I)*.3,V*.98]},u=4.15,d=.62,f=rc([bu(0),bu(ic),wu(0,d,u,h,!0),wu(0,d+.02,u+.05,p,!1)]),v=(I,V)=>xe(I,sc(I)+ac((V+or)/(2*or)),V),m=(I,V)=>xe(I,ic+sc(I)+ac((V+or)/(2*or)),V),g=-.78,x=.5,_=[],y=(I,V,Z=.024,ae=.55)=>_.push(Tt(I,V,Z,ae,12,.25)),S=[.72,2.25,3.92];for(let I of[-1,1]){for(let V of S)y(v(I*V,g),m(I*(V+(V>3?.12:0)),g-.1)),y(v(I*V,x),m(I*(V+(V>3?.12:0)),x+.05));y(v(I*.34,g+.02),m(I*.98,x-.15),.026),y(xe(I*.16,.05,-1.02),m(I*.3,g+.05),.027)}let M=xe(0,2.62,-.34);y(m(0,g+.12),M,.032,.8),_.push(...Tu([xe(0,-.05,-1.62),xe(0,-.045,1),xe(0,-.02,u+.42)],.043,.8)),y(xe(0,-.02,u+.02),xe(0,d+.93,u-.02),.024),y(xe(0,d+.03,u+.05),xe(.96,d+.03,u+.06),.014),y(xe(0,d+.03,u+.05),xe(-.96,d+.03,u+.06),.014);for(let I of[-1,1])_.push(...Tu([xe(I*.42,-.12,-1.72),xe(I*.43,-.3,-1.56),xe(I*.43,-.385,-1.3),xe(I*.43,-.4,-.8),xe(I*.43,-.4,.75),xe(I*.43,-.37,1.05)],.022,1)),y(xe(I*.43,-.39,-.95),v(I*.43,g),.017),y(xe(I*.43,-.39,.35),v(I*.43,x),.017),y(xe(I*.43,-.39,-.95),xe(I*.1,-.04,-1.25),.015);_.push(Tt(xe(-.43,-.385,-1.2),xe(.43,-.385,-1.2),.016),Tt(xe(-.43,-.385,.4),xe(.43,-.385,.4),.016));for(let I of[g,x])for(let V of[0,ic]){let Z=V?m:v;for(let ae=-9;ae<9;ae++){let le=Z(ae/9*4.1,I),K=Z((ae+1)/9*4.1,I);le.y-=.022,K.y-=.022,_.push(Tt(le,K,.017,1,6))}}_.push(Tt(xe(-.24,.075,-1),xe(.24,.075,-1),.018));let C=[],R=(I,V,Z=.0032)=>C.push(Tt(I,V,Z,1,4)),L=[-3.92,-2.25,-.72,.72,2.25,3.92];for(let I of[g,x])for(let V=0;V<5;V++)V===2&&I===g||(R(v(L[V],I),m(L[V+1],I)),R(m(L[V],I),v(L[V+1],I)));for(let I of L)R(v(I,g),m(I,x)),R(m(I,g),v(I,x));for(let I of[-1,1]){for(let V of[2.25,3.92])R(M,m(I*V,g)),R(M,m(I*V,x));R(M,m(I*.9,x)),R(m(I*.72,x),xe(I*.03,d+.1,u-.3)),R(v(I*.72,x),xe(I*.03,d,u-.3)),R(v(I*2.25,x),xe(I*.9,d+.03,u+.05)),R(xe(I*.9,d+.03,u+.05),xe(0,d+.85,u)),R(xe(I*.9,d+.03,u+.05),xe(0,-.02,u+.1))}R(M,xe(0,d+.1,u-.35));for(let I of[-1,1])R(M,xe(I*.43,-.29,-1.56));for(let I of L)for(let V of[g,x])for(let Z of[v,m]){let ae=Z(I,V),le=Z===v?1:-1;C.push(Tt(xe(ae.x,ae.y+le*.02,ae.z),xe(ae.x,ae.y+le*.075,ae.z),.031,.7,8))}C.push(Tt(xe(0,2.55,-.345),xe(0,2.65,-.34),.04,1,10)),C.push(Tt(xe(-.13,.02,-1.1),xe(.13,.02,-1.1),.05,1,14),Tt(xe(-.16,.02,-1.1),xe(-.13,.02,-1.1),.075,1,18),Tt(xe(.13,.02,-1.1),xe(.16,.02,-1.1),.075,1,18),Tt(xe(-.2,.1,-1.12),xe(.2,.1,-1.12),.012,1,8),Tt(xe(.2,.02,-1.02),xe(.2,.15,-1.13),.014,1,8),Tt(xe(-.2,.02,-1.02),xe(-.2,.15,-1.13),.014,1,8));let F=(I,V)=>{let Z=new Fe(I,V);return Z.castShadow=Z.receiveShadow=!0,Z.customDepthMaterial=s,Z.frustumCulled=!1,Z},O=F(rc(_),o),z=F(f,a),G=F(rc(C),l),W=F(Jm(),c),Y=new Ct;return Y.add(W),W.position.y=.055,W.customDepthMaterial=void 0,e.add(z,O,G,Y),{root:e,rider:Y,man:W,cut:t.uCut,set(I,V,Z){t.uWarp.value=I,t.uFlex.value=V,Y.position.x=Z*.1,Y.rotation.y=-Z*.07}}}var Dt=(r,e,t)=>Math.min(t,Math.max(e,r)),Jn=(r,e,t)=>r+(e-r)*t,pa={x:0,z:22},lr=.43;function Ru(r){let e={state:"ready",t:0,p:new E,v:new E,V:0,th:0,thv:0,ph:0,phv:0,psi:0,alt:0,airTime:0,best:0,warp:0,flex:0,shake:0,hit:0,event:null,q:new Pt,up:new E(0,1,0)},t=new E,n=new Lt(0,0,0,"YXZ"),i=r.heightAt;function s(){Object.assign(e,{state:"ready",t:0,V:0,th:0,thv:0,ph:0,phv:0,psi:0,airTime:0,warp:0,flex:0,shake:0,hit:0,event:null}),e.p.set(pa.x,i(pa.x,pa.z)+lr,pa.z),e.v.set(0,0,0),o(1)}function a(d){r.normalAt(e.p.x,e.p.z,t);let f=Math.cos(e.psi),v=Math.sin(e.psi),m=-(t.x*-v+t.z*-f)/t.y,g=-(t.x*f+t.z*-v)/t.y;e.th=Jn(e.th,Math.atan(m),d),e.ph=Jn(e.ph,-Math.atan(g),d)}function o(){e.state==="ready"&&a(1),e.q.setFromEuler(n.set(e.th,e.psi,-e.ph))}function l(){e.state==="ready"&&(e.state="run",e.t=0,e.V=2)}function c(d,f,v){r.normalAt(d,f-14,t);let m=Dt(-t.z*2.6,-.35,1)*Math.exp(-v/32),g=Math.sin(d*.011+e.t*.05)*Math.cos(f*.013-e.t*.04);return m*1.5+g*.28+Jn(.92,-.55,Dt((v-26)/60,0,1))*(i(d,f)>.15?Jn(.12,1,Dt((v-1.5)/7,0,1)):1)}function h(d,f,v){e.t+=d,e.event=null;let m=i(e.p.x,e.p.z);if(e.warp+=(f-e.warp)*(1-Math.exp(-d*9)),e.hit*=Math.exp(-d*3),e.state==="ready")return e.p.y=m+lr,o(),e;if(e.state==="run"){e.V+=(3.8+e.t*1.1)*d,e.psi-=f*.1*d,a(1-Math.exp(-d*5)),e.p.x-=Math.sin(e.psi)*e.V*d,e.p.z-=Math.cos(e.psi)*e.V*d;let g=i(e.p.x,e.p.z)+lr,x=(g-e.p.y)/d;return e.p.y=g,e.shake=.5*e.V/10,e.flex=e.V/14,e.V>10.5&&(e.state="fly",e.vy=x*.4,e.airTime=0,e.event="takeoff"),e.v.set(-Math.sin(e.psi)*e.V,x,-Math.cos(e.psi)*e.V),o(),e}if(e.state==="fly"){e.airTime+=d;let g=e.p.y-Math.max(m,0);e.alt=g;let x=Math.hypot(e.p.x,e.p.z+700),_=Dt((x-2300)/700,0,1),y=0;if(_>0){let T=Math.atan2(e.p.x,e.p.z+700)-e.psi;T=Math.atan2(Math.sin(T),Math.cos(T)),y=-Dt(T,-1,1)*_}let S=.035*Math.sin(e.t*1.7)+.03*Math.sin(e.t*2.9+1),M=.012*Math.sin(e.t*1.3+2)+.01*Math.sin(e.t*3.7),C=Dt(e.airTime/2.2,0,1),R=Dt(f+y,-1,1)*.74*Jn(.35,1,C)+S;e.phv+=((R-e.ph)*7.5-e.phv*4.6)*d,e.ph+=e.phv*d;let L=Dt((10.2-e.V)*.16,0,.5),F=Dt((e.p.y-95)/40,0,.5),O=(v>0?v*.3:v*.36)*Jn(.4,1,C)+Jn(.05,0,C)-L-F+M;e.thv+=((O-e.th)*9-e.thv*5.2)*d,e.th+=e.thv*d;let z=14.5;e.V+=(-9.81*Math.sin(e.th)*.62-(e.V-z)*.22)*d,e.V=Dt(e.V,7,25);let G=e.V/z,W=1-.45*Math.exp(-g/3.2),Y=(.38*G*G*G+.42/Math.max(G,.4))*W/Math.pow(Math.max(Math.cos(e.ph),.5),1.6)+L*5,I=e.V*Math.sin(e.th)-Y+c(e.p.x,e.p.z,g)*(v<-.15?Dt(1+v*1.6,0,1):1);e.vy+=(I-e.vy)*(1-Math.exp(-d*3.2)),e.psi-=9.81*Math.tan(e.ph)/Math.max(e.V,9)*.92*d;let V=e.V*1.22;e.v.set(-Math.sin(e.psi)*V,e.vy,-Math.cos(e.psi)*V),e.p.addScaledVector(e.v,d),e.flex+=(.9+Math.abs(e.ph)*.8-e.flex)*d*3,e.shake=.1+.1*Dt((e.V-15)/8,0,1);let Z=i(e.p.x,e.p.z),ae=4.15,le=Math.cos(e.psi)*ae,K=-Math.sin(e.psi)*ae,re=Math.sin(e.ph)*ae,de=Math.max(i(e.p.x+le,e.p.z+K)-(e.p.y-re),i(e.p.x-le,e.p.z-K)-(e.p.y+re)),me=e.p.y-lr<=Z;if(Z<.12&&e.p.y-.3<=.1)e.state="water",e.t=0,e.event="splash",e.hit=1;else if(me||de>.15){r.normalAt(e.p.x,e.p.z,t);let A=-e.v.dot(t),T=me&&A<3.6&&Math.abs(e.ph)<.36&&e.airTime>1;me&&(e.p.y=Z+lr),e.state=T?"slide":"crash",e.t=0,e.event=T?"touch":"crash",e.hit=T?Dt(A/4,.15,.8):1.2,e.gs=V*(T?1:.75),e.side=Math.sign(e.ph)||1}return o(),e}if(e.state==="slide"||e.state==="crash"){let g=e.state==="slide";e.gs=Math.max(0,e.gs-(g?5.2+e.t*.6:11)*d),e.V=e.gs,e.psi-=(g?f*.25:e.side*1.1)*d*Dt(e.gs/10,0,1),e.p.x-=Math.sin(e.psi)*e.gs*d,e.p.z-=Math.cos(e.psi)*e.gs*d;let x=i(e.p.x,e.p.z)+lr;return e.p.y=Math.max(x,e.p.y-5*d),e.p.y<x+.02&&(e.p.y=x),a(1-Math.exp(-d*6)),g||(e.ph=Jn(e.ph,e.side*.17,.5),e.th-=1.1*d,e.p.y-=.02),e.shake=e.gs/14*(g?.6:1.4),e.flex*=Math.exp(-d*2),e.v.set(-Math.sin(e.psi)*e.gs,0,-Math.cos(e.psi)*e.gs),e.gs<.05&&e.t>.4&&!e.done&&(e.done=!0,e.event=g?"landed":"crashed"),o(),e}if(e.state==="water"){e.V*=Math.exp(-d*1.7),e.p.x-=Math.sin(e.psi)*e.V*d,e.p.z-=Math.cos(e.psi)*e.V*d;let g=1-Math.exp(-d*2.6);return e.p.y+=(.1+.13*Math.sin(e.t*1.1)-e.p.y)*g,e.th+=(-.05+.03*Math.sin(e.t*.9)-e.th)*g,e.ph+=(.05*Math.sin(e.t*.8+1)-e.ph)*g,e.shake=.5*Math.exp(-e.t*3),e.flex*=Math.exp(-d*2),e.v.set(-Math.sin(e.psi)*e.V,0,-Math.cos(e.psi)*e.V),e.t>2&&!e.done&&(e.done=!0,e.event="ditched"),o(),e}}let p=s;function u(){e.done=!1,p()}return u(),{s:e,step:h,launch:l,reset:u}}var cr=(r,e,t)=>Math.min(t,Math.max(e,r)),ma=class{constructor(e,t){this.min=e,this.beta=t,this.x=null,this.d=0}f(e,t){if(this.x===null)return this.x=e,e;let n=a=>1/(1+1/(6.283*a*t)),i=(e-this.x)/t;this.d+=(i-this.d)*n(1);let s=n(this.min+this.beta*Math.abs(this.d));return this.x+=(e-this.x)*s}},Cu=(r,e)=>{let t=Math.sign(r),n=cr((Math.abs(r)-e)/(1-e),0,1);return t*(n*.65+n*n*.35)};function Km(r,e){if(!r)return null;let t=p=>({x:r[p][0]*e,y:r[p][1],v:r[p][2]}),n=t(11),i=t(12);if(n.v<.5||i.v<.5)return null;let s=Math.hypot(n.x-i.x,n.y-i.y);if(s<.04)return null;let a=(p,u)=>{let d=t(p),f=t(u);return d.v>.45?d:f.v>.5?{x:f.x,y:f.y,v:f.v,elbow:!0}:null},o=a(15,13),l=a(16,14);if(!o||!l)return{visible:!1,sw:s};let c=Math.abs(o.x-l.x)/s,h=(n.y+i.y)/2;return{visible:!0,sw:s,span:c,open:c>(o.elbow||l.elbow?1.9:2.5)&&Math.abs(o.y+l.y-2*h)/2<s*1.1,roll:Math.atan2(l.y-o.y,Math.abs(o.x-l.x)),pitch:(h-(o.y+l.y)/2)/(c*s*.5)}}function Pu(){let r={on:!1,pts:null,m:null,roll:0,pitch:0,seen:0,openFor:0,hold:0,zero:null,error:null,ready:!1},e=0,t,n,i,s=!1,a=0,o,l,c=[],h;function p(d,f){let v=cr((f-a)/1e3||.033,.008,.2);a=f,r.pts=d;let m=r.m=Km(d,(t?.videoWidth||4)/(t?.videoHeight||3));if(!m||!m.visible){r.openFor=0;return}if(r.seen=f,r.openFor=m.open?r.openFor+v:0,!r.zero){if(m.open){if(c.push(m),r.hold+=v,r.hold>1.6&&c.length>6){let g=c.slice(-20),x=_=>g.reduce((y,S)=>y+S[_],0)/g.length;r.zero={roll:cr(x("roll"),-.2,.2),pitch:cr(x("pitch"),-.35,.35)}}}else c=[],r.hold=Math.max(0,r.hold-v*2);return}r.roll=Cu(cr(o.f(m.roll-r.zero.roll,v)/.5,-1,1),.07),r.pitch=Cu(cr(l.f(m.pitch-r.zero.pitch,v)/.55,-1,1),.1)}r.recalibrate=()=>{r.zero=null,r.hold=0,c=[],r.roll=r.pitch=0,o=new ma(1.6,1.4),l=new ma(1.3,1.1)},r.feed=p,r.recalibrate();let u=()=>{let d=new Error("camera off");return d.name="CameraOff",d};return r.start=async()=>{let d=++e,f=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},frameRate:{ideal:30},facingMode:"user"},audio:!1});if(d!==e)throw f.getTracks().forEach(x=>x.stop()),u();if(n=f,t=document.createElement("video"),t.muted=!0,t.playsInline=!0,t.srcObject=n,await t.play(),d!==e)throw u();r.video=t;let v=await window.POSE.files();await new Promise((x,_)=>{r.cancel=()=>_(u()),i=new Worker(window.POSE.worker()),i.onerror=y=>_(new Error(y.message||"worker")),i.onmessage=y=>{let S=y.data;S.type==="ready"?(r.ready=!0,x()):S.type==="error"?_(new Error(S.message)):S.type==="pose"&&(s=!1,p(S.pts,S.t))},i.postMessage({type:"init",files:v})}),r.on=!0;let m=-1;h=setInterval(async()=>{if(r.on&&!s&&t.currentTime!==m&&t.readyState>=2){m=t.currentTime,s=!0;try{let _=Math.round(288*t.videoWidth/t.videoHeight),y=await createImageBitmap(t,{resizeWidth:_,resizeHeight:288});i.postMessage({type:"frame",bitmap:y,t:performance.now()},[y])}catch{s=!1}}},16)},r.stop=()=>{e++,r.on=!1,clearInterval(h),n?.getTracks().forEach(d=>d.stop()),n=null,t&&(t.srcObject=null),r.cancel?.(),r.cancel=null,i?.terminate(),i=null,s=!1,r.pts=null,r.ready=!1},r}function Lu(){let r,e,t,n,i,s,a,o,l,c,h=!0;function p(){if(r){r.resume(),c.gain.setTargetAtTime(.9,r.currentTime,.5);return}let d=window.AudioContext||window.webkitAudioContext;if(!d)return;r=new d,r.resume();let f=r.sampleRate*6,v=r.createBuffer(2,f,r.sampleRate);for(let g=0;g<2;g++){let x=v.getChannelData(g),_=0;for(let y=0;y<f;y++)_=_*.985+(Math.random()*2-1)*.13,x[y]=_;for(let y=0;y<4e3;y++){let S=y/4e3;x[y]=x[y]*S+x[f-4e3+y]*(1-S)}}c=r.createGain(),c.gain.value=0,c.connect(r.destination),c.gain.linearRampToValueAtTime(h?.9:0,r.currentTime+2);let m=(g,x,_,y)=>{let S=r.createBufferSource();S.buffer=v,S.loop=!0,S.loopEnd=5.9,S.playbackRate.value=y;let M=r.createBiquadFilter();M.type=g,M.frequency.value=x,M.Q.value=_;let C=r.createGain();return C.gain.value=0,S.connect(M).connect(C).connect(c),S.start(0,Math.random()*4),[C,M]};[e,t]=m("bandpass",320,.7,1),[n,i]=m("highpass",1800,.5,1.7),[s,a]=m("lowpass",700,.3,.8),[o,l]=m("bandpass",95,2.2,.6)}function u(d,f,v,m,g,x){if(!r)return;let _=(M,C)=>M.setTargetAtTime(C,r.currentTime,.12),y=f/15,S=.8+.25*Math.sin(d*.7)+.15*Math.sin(d*1.9+1);_(e.gain,(.25+.95*y*y)*S),_(t.frequency,210+260*y*S),_(n.gain,.05+.22*y*y+x*.5),_(i.frequency,x>.1?1200:2400),_(s.gain,m*Math.exp(-v/45)*(.45+.4*Math.pow(.5+.5*Math.sin(d*.62),2))),_(o.gain,(.25*y+g*3+x*1.2)*(.6+.5*Math.sin(d*23)*Math.sin(d*7.3)))}return{start:p,update:u,quiet(){r&&c.gain.setTargetAtTime(0,r.currentTime,1.2)},toggle(){return h=!h,r&&c.gain.setTargetAtTime(h?.9:0,r.currentTime,.1),h}}}function Iu(r,e){let t,n=[],i=[],s={t:{value:null},d:{value:null},b:{value:null},uInv:{value:new Me},uPrev:{value:new Me},uSun:{value:new ke},uT:{value:0},uPx:{value:new ie},uBlur:{value:1},uFade:{value:0},uBlue:{value:0}},a=It("out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 s=vec3(0);float w=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec3 c=min(textureLod(t,vUv+vec2(i,j)*px,0.).rgb,vec3(40.));float a=(i==0?2.:1.)*(j==0?2.:1.);if(k>0.)a/=1.+max(c.r,max(c.g,c.b));s+=c*a;w+=a;}o=vec4(s/w,1.);}",{t:{value:null},px:{value:new ie},k:{value:0}}),o=It("out vec4 o;uniform sampler2D t,h;uniform vec2 px;void main(){vec3 s=vec3(0);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=textureLod(t,vUv+vec2(i,j)*px,0.).rgb*(i==0?2.:1.)*(j==0?2.:1.)/16.;o=vec4(mix(textureLod(h,vUv,0.).rgb,s,.62),1.);}",{t:{value:null},h:{value:null},px:{value:new ie}}),l=It(`out vec4 o;uniform sampler2D t,d,b;uniform mat4 uInv,uPrev;uniform vec4 uSun;uniform float uT,uBlur,uFade,uBlue;uniform vec2 uPx;
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,g=c*(.983729*c+.4329510)+.238081;c=a/g;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
    void main(){vec4 c0=texture(t,vUv);vec3 c=c0.rgb;
      if(c0.a>.5&&uBlur>0.){float z=textureLod(d,vUv,0.).r;vec4 w=uInv*vec4(vUv*2.-1.,z*2.-1.,1.);w/=w.w;vec4 p=uPrev*w;vec2 v=(vUv-(p.xy/p.w*.5+.5))*uBlur;float l=length(v*vec2(1.6,1.));v*=min(1.,.022/max(l,1e-5));
        if(l>.0007){float n=1.;float j=h(gl_FragCoord.xy+fract(uT)*61.)-.5;for(int i=0;i<9;i++){vec2 u=vUv+v*((float(i)+j+.5)/9.-.5);vec4 s=texture(t,u);if(s.a>.5){c+=min(s.rgb,vec3(30.));n+=1.;}}c/=n;}}
      vec3 bl=texture(b,vUv).rgb;c=mix(c,bl,.055)+max(bl-1.6,0.)*.05;
      if(uSun.z>0.){vec2 dv=(uSun.xy-vUv)/20.;vec2 u=vUv;vec3 s=vec3(0);float j=h(gl_FragCoord.xy+uT);u+=dv*j;for(int i=0;i<20;i++){s+=max(textureLod(b,clamp(u,.002,.998),0.).rgb-1.15,0.)*(1.-float(i)/20.);u+=dv;}c+=s/20.*.16*uSun.z*vec3(1.,.9,.76);}
      c*=.80;vec2 q=vUv-.5;c*=1.-dot(q*vec2(1.,.85),q)*.95;
      c=aces(c*1.5);float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,.93);c=mix(c,c*vec3(.955,1.,1.02),1.-y);c=mix(c,c*vec3(1.025,1.,.965),y);
      c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
      float g=h(gl_FragCoord.xy+floor(uT*24.)*7.7)+h(gl_FragCoord.xy*1.3+floor(uT*24.)*3.1)-1.;c+=g*.022*(1.-.5*y);
      if(uBlue>0.){float L=dot(c,vec3(.2126,.7152,.0722));vec3 bl2=mix(vec3(.08,.22,.72),vec3(.86,.92,.97),smoothstep(.08,.9,L));bl2=mix(bl2,vec3(.97,.985,1.),smoothstep(.85,1.,L));   /* one blue, from deep to milky (Naama's sky) */
        float gg=h(gl_FragCoord.xy*.73+floor(uT*18.)*5.3)+h(gl_FragCoord.xy*1.7+floor(uT*18.)*2.1)-1.;c=mix(c,bl2+gg*.06,uBlue);}   /* and a fine analogue grain */
      o=vec4(mix(c,vec3(.86,.88,.885),uFade),1.);}`,s);function c(p,u){[t,...n,...i].forEach(v=>v?.dispose()),t=new wt(p,u,{type:hn,samples:e.msaa,depthTexture:new Ki(p,u,Rn)}),n=[],i=[];let d=p,f=u;for(let v=0;v<6;v++)d=Math.max(2,d>>1),f=Math.max(2,f>>1),n.push(un(d,f)),i.push(un(d,f));s.uPx.value.set(1/p,1/u)}function h(){let p=t;n.forEach((u,d)=>{a.uniforms.t.value=p.texture,a.uniforms.px.value.set(1/p.width,1/p.height),a.uniforms.k.value=d?0:1,Ut(r,a,u),p=u});for(let u=4;u>=0;u--)o.uniforms.t.value=p.texture,o.uniforms.h.value=n[u].texture,o.uniforms.px.value.set(1/p.width,1/p.height),Ut(r,o,i[u]),p=i[u];s.t.value=t.texture,s.d.value=t.depthTexture,s.b.value=p.texture,Ut(r,l,null)}return{size:c,finish:h,U:s,get target(){return t}}}var zu=r=>document.getElementById(r),yi=(r,e,t)=>Math.min(t,Math.max(e,r)),xi=(r,e)=>1-Math.exp(-r*e),gc=new URLSearchParams(location.search),$m=gc.get("q")==="low",Hu=gc.has("still"),Kn=$m?{sky:1024,skySteps:26,waves:128,rings:90,segs:120,grass:.55,msaa:0,shadow:1024,max:1}:{sky:4096,skySteps:72,waves:256,rings:190,segs:220,grass:1,msaa:4,shadow:2048,max:1.5},Qm=zu("view"),tt;try{tt=new js({canvas:Qm,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Hu})}catch(r){throw window.WORLD_ERROR=r,r}tt.getContext().getExtension("EXT_color_buffer_float");tt.getContext().getExtension("EXT_color_buffer_half_float");tt.outputColorSpace=Yn;tt.shadowMap.enabled=!0;tt.shadowMap.type=Gh;tt.info.autoReset=!0;var st={uSky:{value:null},uNoise:{value:null},uSunDir:{value:xn},uSunCol:{value:ca},uHaze:{value:1/3600},uTime:{value:0},uEye:{value:new E},uAmb:{value:new E(.5,.55,.6)},uGround:{value:new E(.24,.24,.22)},uGust:{value:0},uPlane:{value:new ke}},_i=new pi,Ke=new St(50,1,.12,14e3),Uu=fu(tt,Kn),va=Iu(tt,Kn),ot=Pu(),xa=Lu();var Jt,pc,Ma,Pn,dn,Mi,Du,Nu,Ou,Sa,ku,Yt,wa=!1;function ef(){let e=new ze,t=new Float32Array(420*3),n=new Float32Array(420*4),i=[],s=new Float32Array(420),a=0;e.setAttribute("position",new it(t,3)),e.setAttribute("aA",new it(n,4));for(let l=0;l<420;l++)i.push([0,0,0,1]);let o=new Ys(e,new rt({transparent:!0,depthWrite:!1,blending:ia,blendSrc:Ar,blendDst:Rr,blendSrcAlpha:tr,blendDstAlpha:nr,uniforms:{...st,uH:{value:800}},vertexShader:"attribute vec4 aA;varying vec4 vA;uniform float uH;void main(){vA=aA;vec4 q=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(aA.y*uH/max(-q.z,.3),uH*.6);}",fragmentShader:"varying vec4 vA;uniform sampler2D uNoise;uniform vec3 uAmb,uSunCol;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.;float n=texture2D(uNoise,gl_PointCoord*.35+vA.w).r;float a=smoothstep(1.,.1,r+(n-.5)*1.3)*vA.x;if(a<.004)discard;vec3 c=mix(vec3(.56,.50,.40),vec3(.86,.90,.90),vA.z)*(uAmb+uSunCol*.13);gl_FragColor=vec4(c,a);}"}));return o.frustumCulled=!1,o.renderOrder=5,{mesh:o,emit(l,c,h,p,u,d,f,v,m,g){let x=a++%420;t.set([l,c,h],x*3),n.set([v,f,m,Math.random()],x*4),i[x]=[p,u,d,m,v,f,g],s[x]=g},step(l){for(let c=0;c<420;c++){if(s[c]<=0){n[c*4]=0;continue}s[c]-=l;let h=i[c],p=Math.max(s[c]/h[6],0);t[c*3]+=h[0]*l,t[c*3+1]+=h[1]*l,t[c*3+2]+=h[2]*l,h[1]-=(h[3]?7.5:.7)*l,h[0]+=((h[3]?0:1.6)-h[0])*l*1.2,h[2]+=((h[3]?0:2.4)-h[2])*l*1.2,n[c*4]=h[4]*p*Math.min(1,(1-p)*8),n[c*4+1]=h[5]*(1+(1-p)*2.2)}e.attributes.position.needsUpdate=e.attributes.aA.needsUpdate=!0}}}var tf=new E;function fa(r=11,e=[-60,34,-330],t=28,n=60,i=16,s=1.05,a=1){let o=[0,0,-.28,.07,.02,0,-.07,.02,0,0,.04,0,0,0,.3,.33,0,-.12,.34,0,.06,.72,0,.04,-.33,0,-.12,-.34,0,.06,-.72,0,.04,.05,0,-.1,.05,0,.1,-.05,0,-.1,-.05,0,.1],l=[0,2,3,0,3,1,1,3,4,3,2,4,0,1,2,1,4,2,11,5,6,11,6,12,5,7,6,13,9,8,13,14,9,8,9,10],c=new er;c.setAttribute("position",new fe(o,3)),c.setIndex(l);let h=new Float32Array(r*4);for(let u=0;u<r;u++)h.set([Math.random()*6.28,t+Math.random()*n,(Math.random()-.5)*i,(.8+Math.random()*.5)*a],u*4);c.setAttribute("aI",new jn(h,4)),c.instanceCount=r;let p=new Fe(c,new rt({side:vn,uniforms:{...st,uC:{value:new E(...e)},uS:{value:s}},vertexShader:`attribute vec4 aI;uniform vec3 uC;uniform float uTime,uS;varying vec3 vN;varying float vX;void main(){float a=aI.x+uTime*6.5/aI.y*aI.w;vec3 c=uC+vec3(cos(a)*aI.y,aI.z+sin(uTime*.3+aI.x)*3.,sin(a)*aI.y*.7);
    float f=sin(uTime*7.*aI.w+aI.x*9.)*smoothstep(.1,.7,sin(uTime*.45+aI.x*3.));vec3 p=position;float ax=abs(p.x);p.y+=ax*(.22+.55*f)-ax*ax*(.25+.35*f);float r=-a;p.xy=mat2(.92,.38,-.38,.92)*p.xy;p.xz=mat2(cos(r),-sin(r),sin(r),cos(r))*p.xz;vX=ax;vec4 w=vec4(c+p*uS,1.);vN=normalize(vec3(0.,1.,0.));gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"varying float vX;uniform vec3 uAmb;void main(){vec3 c=mix(vec3(.62),vec3(.05),smoothstep(.52,.62,vX));gl_FragColor=vec4(c*uAmb*(gl_FrontFacing?.8:1.05),1.);}"}));return p.frustumCulled=!1,p}var vi=()=>new Promise(r=>Hu?setTimeout(r,0):requestAnimationFrame(r));async function nf(){let r=c=>ba.progress(c),e=0;for(;(e=Uu.bake())<1;)r(e*.6),await vi();st.uSky.value=Uu.texture,st.uNoise.value=vu(tt),r(.65),await vi();let t=un(1,1),n=It(`out vec4 o;uniform sampler2D uSky;${Gr}void main(){vec3 s=vec3(0);float w=0.;for(int i=0;i<16;i++)for(int j=0;j<48;j++){float y=(float(i)+.5)/16.,a=float(j)/48.*6.283,c=sqrt(1.-y*y);s+=min(textureLod(uSky,skyUV(vec3(cos(a)*c,y,sin(a)*c)),4.).rgb,vec3(4.))*y;w+=y;}o=vec4(s/w,1.);}`,{uSky:st.uSky});Ut(tt,n,t);let i=new Uint16Array(4);tt.readRenderTargetPixels(t,0,0,1,1,i),st.uAmb.value.set(...[0,1,2].map(c=>aa.fromHalfFloat(i[c])));let s=st.uAmb.value;st.uGround.value.set(s.x*.36,s.y*.33,s.z*.27);let a=new Ji(tt),o=new pi;o.add(nc(st,5)),_i.environment=a.fromScene(o,0,.1,200).texture,r(.7),await vi(),Jt=gu(tt),r(.78),await vi(),Yt=new na(ca,1),Yt.castShadow=!0,Yt.shadow.mapSize.set(Kn.shadow,Kn.shadow);let l=Yt.shadow.camera;l.left=l.bottom=-8,l.right=l.top=8,l.near=1,l.far=280,Yt.shadow.radius=3,Yt.shadow.bias=-16e-5,Yt.shadow.normalBias=.02,_i.add(Yt,Yt.target),pc=xu(Jt,st),Ma=Su(tt,Jt,st,Kn),_i.add(nc(st),pc.group,ku=_u(Jt,st,Kn,tt),yu(Jt,st),Ma.mesh),r(.86),await vi(),Pn=Au(st),_i.add(Pn.root),Mi=ef(),Du=fa(),Nu=fa(16,[20,20,-240],14,38,10,1.1,1.1),Ou=fa(5,[0,5,-300],70,25,3,1.9,.35),Sa=fa(6,[0,30,0],9,16,6,1.15,1.2),_i.add(Mi.mesh,Du,Nu,Ou,Sa),r(.94),await vi(),dn=Ru(Jt),dn.s.up.set(0,1,0),vc(),Ta(1/60,!0),r(1),wa=!0,await vi(),document.body.dataset.state="intro"}var Zt={},Ln={x:0,y:0},Si="keys",Vu="chase",rf=()=>xc&&document.body.dataset.state==="fly";addEventListener("keydown",r=>{if(!rf())return;let e=r.key.toLowerCase();Zt[e]=1,e.startsWith("arrow")&&r.preventDefault()});addEventListener("keyup",r=>Zt[r.key.toLowerCase()]=0);addEventListener("blur",()=>{for(let r in Zt)Zt[r]=0});function sf(r){let e=0,t=0;if(Si==="body"){let a=performance.now()-ot.seen<700;e=a?ot.roll:0,t=a?ot.pitch:0}let n=(Zt.arrowright||Zt.d?1:0)-(Zt.arrowleft||Zt.a?1:0),i=(Zt.arrowup||Zt.w?1:0)-(Zt.arrowdown||Zt.s?1:0);(n||i)&&(e=n*.8,t=i*.75),fc.input&&([e,t]=fc.input);let s=xi(Si==="body"?11:7,r);Ln.x+=(e-Ln.x)*s,Ln.y+=(t-Ln.y)*s}var Ge={p:new E,l:new E,r:0,f:50,t:0},at=new E,Xr=new E,cc=new Pt,af=new Me,of=new E(0,1,0);function lf(r,e){let t=dn.s,n=document.body.dataset.state;Ge.t+=r;let i=t.shake*.03+t.hit*.1,s=(o,l)=>Math.sin(Ge.t*o)*Math.sin(Ge.t*l+o);if(Vu==="cradle"&&t.state!=="ready")at.set(0,.66,-.3).applyQuaternion(Pn.root.quaternion).add(Pn.root.position),Ke.position.copy(at),Ke.position.y+=s(31,19)*i*.35,cc.setFromEuler(new Lt(-.1+Ln.y*.05,-Ln.x*.16,s(23,13)*i*.25)),Ke.quaternion.copy(Pn.root.quaternion).multiply(cc),Ge.f+=(72-Ge.f)*(e?1:xi(4,r)),Ge.p.copy(Ke.position),Ge.l.copy(t.p),Ge.r=0;else{let o=Math.cos(t.psi),l=Math.sin(t.psi),c=yi((t.V-12)/10,0,1),h=t.done||n==="intro"||n==="calib",p=h?n==="intro"||n==="calib"?.55+.22*Math.sin(Ge.t*.1):.45*Math.sin(Ge.t*.12):0,u=h?12.4:13.2+c*1.4,d=h?2.5:3-t.th*3.2,f=t.psi+p-t.ph*.1;at.set(Math.sin(f)*u,d,Math.cos(f)*u).add(t.p);let v=Math.max(Jt.heightAt(at.x,at.z),0)+1.05;if(at.y<v&&(at.y=v),Xr.set(t.p.x-l*9*(h?.25:1),t.p.y+(h?1.35:1.25)+t.th*5,t.p.z-o*9*(h?.25:1)),e)Ge.p.copy(at),Ge.l.copy(Xr);else{let m=xi(h?1.6:5.2,r);h||Ge.p.addScaledVector(t.v,r),h||Ge.l.addScaledVector(t.v,r),Ge.p.lerp(at,m),Ge.l.lerp(Xr,xi(h?2:7,r));let g=Math.max(Jt.heightAt(Ge.p.x,Ge.p.z),0)+.9;Ge.p.y<g&&(Ge.p.y=g)}Ge.r+=((h?0:-t.ph*.34)-Ge.r)*(e?1:xi(4,r)),Ke.position.copy(Ge.p),Ke.position.x+=s(17,11)*i,Ke.position.y+=s(21,13)*i,Ke.quaternion.setFromRotationMatrix(af.lookAt(Ke.position,Ge.l,of)),Ke.quaternion.multiply(cc.setFromAxisAngle(Xr.set(0,0,1),Ge.r+s(9,7)*i*.2)),Ge.f+=((h?44:50+c*7)-Ge.f)*(e?1:xi(2,r))}let a=innerWidth/innerHeight;Ke.fov=a<1?yi(Ge.f*1.35,40,84):Ge.f,Ke.updateProjectionMatrix(),Ke.updateMatrixWorld()}var Fu=new Me,ga=new Me,hc=0,cf=0,uc=0;function Ta(r,e){st.uTime.value+=r,sf(r);let t=Math.max(1,Math.ceil(r/.012)),n=null,i=document.body.dataset.state==="fly"||document.body.dataset.state==="done";for(let h=0;h<t;h++)dn.step(r/t,i?Ln.x:Ln.x*.7,i?Ln.y:0),dn.s.event&&(n=dn.s.event);let s=dn.s;if(n&&uf(n),Pn.root.position.copy(s.p),Pn.root.quaternion.copy(s.q),Sa){let h=Sa.material.uniforms.uC.value;h.ready||(h.copy(s.p),h.ready=1),h.lerp(tf.set(s.p.x,s.p.y+4,s.p.z),.004)}if(Pn.set(s.warp,s.flex,s.warp),Pn.cut.value=Vu==="cradle"&&s.state!=="ready"?1:0,uc-=r,(s.state==="run"||s.state==="slide"||s.state==="crash")&&s.V>1.5&&uc<0){uc=.016;for(let h of[-.43,.43])at.set(h+(Math.random()-.5)*.2,-.38,.6+Math.random()*.5).applyQuaternion(s.q).add(s.p),Mi.emit(at.x,at.y+.03,at.z,s.v.x*.3+Math.random()-.5,.4+Math.random()*.8,s.v.z*.3+Math.random(),.28+Math.random()*.4,(s.state==="run"?.1:.26)*yi(s.V/9,0,1),0,.9+Math.random())}if(s.state==="water"&&s.V>1.5&&s.t<1.3)for(let h=0;h<5;h++)at.set((Math.random()-.5)*7,-.1,(Math.random()-.9)*1.3).applyQuaternion(s.q).add(s.p),Mi.emit(at.x,.15,at.z,s.v.x*.35+(Math.random()-.5)*3,1.5+Math.random()*3.2,s.v.z*.35+(Math.random()-.5)*3,.22+Math.random()*.4,.42,1,.7+Math.random()*.5);Mi.step(r),lf(r,e),st.uEye.value.copy(Ke.position),Yt.target.position.copy(s.p),Yt.position.copy(s.p).addScaledVector(xn,40),Yt.target.updateMatrixWorld();let a=Math.max(Jt.heightAt(s.p.x,s.p.z),0);Ma.plane.set(s.p.x-xn.x/xn.y*s.p.y,s.p.z-xn.z/xn.y*s.p.y,s.psi,s.p.y),pc.update(Ke),Ma.update(),ga.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse);let o=va.U;o.uInv.value.copy(ga).invert(),o.uPrev.value.copy(e?ga:Fu),Fu.copy(ga),o.uBlur.value=Math.min(1.6,1/50/r),o.uT.value=st.uTime.value%100,at.copy(xn).multiplyScalar(1e3).add(Ke.position).project(Ke);let l=Xr.copy(xn).dot(Ke.getWorldDirection(new E));o.uSun.value.set(at.x*.5+.5,at.y*.5+.5,yi((l-.25)*2,0,1)*yi(2.2-Math.max(Math.abs(at.x),Math.abs(at.y)),0,1),0),hc+=(cf-hc)*xi(7,r),o.uFade.value=hc,tt.setRenderTarget(va.target),tt.render(_i,Ke),tt.setRenderTarget(null),va.finish();let c=Math.exp(-Math.max(0,Math.abs(s.p.z+235)-30)/160)*.8+(s.p.z<-200?.3:0);xa.update(st.uTime.value,s.state==="ready"?5+Math.sin(st.uTime.value*.4):s.V,s.p.y-a,c,s.hit,/run|slide|crash/.test(s.state)?s.V/14:0)}var Cn=Math.min(devicePixelRatio||1,Kn.max),dc=0,Bu=0;function vc(){let r=innerWidth,e=innerHeight;tt.setPixelRatio(1);let t=Math.max(2,Math.round(r*Cn)),n=Math.max(2,Math.round(e*Cn));tt.setSize(t,n,!1),va.size(t,n),Mi&&(Mi.mesh.material.uniforms.uH.value=n*.9),Ke.aspect=r/e,Ke.updateProjectionMatrix()}addEventListener("resize",()=>{wa&&vc()});function jr(r){if(!xc){mc=!1;return}requestAnimationFrame(jr);let e=(r-jr.last)/1e3;if(jr.last=r,e<=0)return;let t=Math.min(e,.05);if(Ta(t),_c(),Gu(t),e<.25&&(dc+=e,++Bu===50)){let n=dc/50*1e3,i=Math.min(devicePixelRatio||1,Kn.max),s=Cn;if(n>21&&(s=Math.max(.5,Cn*yi(17/n,.72,.92))),n>24&&Cn<=.72)for(let a of ku.children)a.geometry.instanceCount=Math.max(1200,a.geometry.instanceCount*.7|0);else n<13&&Cn<i&&(s=Math.min(i,Cn*1.08));Math.abs(s-Cn)>.02&&(Cn=s,vc()),dc=0,Bu=0}}var xc=!1,mc=!1,hf=null,hr=r=>{document.body.dataset.state=r};function uf(r){/landed|crashed|ditched/.test(r)&&(hr("done"),ba.ended(r,qr.slice()))}var qr=[],_a=0;function df(r){let e=dn.s;document.body.dataset.state!=="fly"||e.state==="ready"||(_a-=r,!(_a>0||qr.length>6e3)&&(_a=.04,qr.push([e.p.x,e.p.y-(Jt.heightAt?Jt.heightAt(e.p.x,e.p.z):0),e.p.z])))}function Gu(r){df(r),document.body.dataset.state==="calib"&&ot.on&&ba.pose({hold:yi(ot.hold/1.6,0,1),ready:!!ot.zero,seen:!!ot.pts,hands:!!ot.m?.visible,open:!!ot.m?.open}),document.body.dataset.state==="done"&&ot.on&&ba.arms(ot.openFor)}var ya=zu("figure"),Ht=ya.getContext("2d");function _c(){let r=Si==="body"&&ot.on;if(ya.style.opacity=r?document.body.dataset.state==="fly"?.75:1:0,!r)return;let e=ya.width,t=ya.height;Ht.clearRect(0,0,e,t);let n=ot.pts;if(!n)return;let i=o=>(1-n[o][0])*e,s=o=>n[o][1]*t;Ht.strokeStyle=Ht.fillStyle="#1414B4",Ht.lineWidth=5,Ht.lineCap=Ht.lineJoin="round";let a=o=>{Ht.beginPath(),o.forEach((l,c)=>c?Ht.lineTo(i(l),s(l)):Ht.moveTo(i(l),s(l))),Ht.stroke()};a([15,13,11,12,14,16]),a([11,23,24,12]),n[25][2]>.5&&a([23,25]),n[26][2]>.5&&a([24,26]),Ht.beginPath(),Ht.arc(i(0),s(0),Math.hypot(i(11)-i(12),s(11)-s(12))*.28,0,7),Ht.stroke()}var fc={input:null};gc.has("test")&&(window.__fly={frame:Ta,get F(){return dn},A:st,cam:Ke,C:Ge,body:ot,test:fc,setState:hr,get maps(){return Jt},get ready(){return wa},renderer:tt,scene:_i,flow:Gu,figure:_c,setMode:r=>Si=r});var ba=window.World={progress(){},pose(){},ended(){},arms(){},load(){return hf||=nf()},get ready(){return wa},show(r){xc=r,r?mc||(mc=!0,jr.last=performance.now(),requestAnimationFrame(jr)):ot.stop()},wait(){dn.reset(),qr.length=0,_a=0,hr("intro"),Ta(1/60,!0)},async camera(){xa.start(),await ot.start(),Si="body",ot.recalibrate(),hr("calib")},again(){return ot.on?(ot.recalibrate(),hr("calib"),!0):!1},stopCamera(){ot.stop(),Si="keys",_c()},launch(r){r&&(xa.start(),Si="keys"),qr.length=0,hr("fly"),dn.launch()},hush(){xa.quiet()}};addEventListener("pagehide",()=>ot.stop());})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

