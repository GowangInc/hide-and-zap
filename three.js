/*! three.js r187 • three@0.187.0 • https://github.com/mrdoob/three.js
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var wW="187";var TW=0,ZQ=1,SW=2;var m8=1,jW=2,M8=3,k8=0,yJ=1,dJ=2,u9=0,l8=1,KQ=2,HQ=3,YQ=4,yW=5;var L8=100,vW=101,fW=102,hW=103,bW=104,xW=200,gW=201,pW=202,mW=203,lW=204,dW=205,uW=206,cW=207,nW=208,sW=209,iW=210,oW=211,aW=212,rW=213,tW=214,eW=0,JZ=1,QZ=2,XQ=3,$Z=4,WZ=5,ZZ=6,KZ=7,HZ=0,YZ=1,XZ=2,W9=0,UQ=1,GQ=2,NQ=3,d8=4,EQ=5,qQ=6,FQ=7;var u8=301,V8=302,x7=303,g7=304,p7=1000,m7=1001,UZ=1002,C9=1003,GZ=1004;var c8=1005;var uJ=1006,l7=1007;var w9=1008;var tJ=1009,NZ=1010,EZ=1011,n8=1012,DQ=1013,T9=1014,O9=1015,Z9=1016,OQ=1017,RQ=1018,c9=1020,qZ=35902,FZ=35899,DZ=1021,OZ=1022,R9=1023,B8=1026,S9=1027,RZ=1028,MQ=1029,n9=1030,kQ=1031;var LQ=1033,d7=33776,u7=33777,c7=33778,n7=33779,VQ=35840,BQ=35841,zQ=35842,IQ=35843,AQ=36196,_Q=37492,PQ=37496,CQ=37488,wQ=37489,s7=37490,TQ=37491,SQ=37808,jQ=37809,yQ=37810,vQ=37811,fQ=37812,hQ=37813,bQ=37814,xQ=37815,gQ=37816,pQ=37817,mQ=37818,lQ=37819,dQ=37820,uQ=37821,cQ=36492,nQ=36494,sQ=36495,iQ=36283,oQ=36284,i7=36285,aQ=36286;var rQ=0,MZ=1,s9="",o7="srgb",tQ="srgb-linear",eQ="linear",NJ="srgb";var kZ=512,LZ=513,VZ=514,J$=515,BZ=516,zZ=517,Q$=518,$$=519;var W$="300 es",Z$=2000;function SK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function jK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function b8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function IZ(){let J=b8("canvas");return J.style.display="block",J}var a$={},O8=null;function K$(...J){let Q="THREE."+J.shift();if(O8)O8("log",Q,...J);else console.log(Q,...J)}function AZ(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function x0(...J){J=AZ(J);let Q="THREE."+J.shift();if(O8)O8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function g0(...J){J=AZ(J);let Q="THREE."+J.shift();if(O8)O8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function v8(...J){let Q=J.join(" ");if(Q in a$)return;a$[Q]=!0,x0(...J)}function _Z(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var PZ={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class M9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var SJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var w6=Math.PI/180,f7=180/Math.PI;function z8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(SJ[J&255]+SJ[J>>8&255]+SJ[J>>16&255]+SJ[J>>24&255]+"-"+SJ[Q&255]+SJ[Q>>8&255]+"-"+SJ[Q>>16&15|64]+SJ[Q>>24&255]+"-"+SJ[$&63|128]+SJ[$>>8&255]+"-"+SJ[$>>16&255]+SJ[$>>24&255]+SJ[W&255]+SJ[W>>8&255]+SJ[W>>16&255]+SJ[W>>24&255]).toLowerCase()}function a0(J,Q,$){return Math.max(Q,Math.min($,J))}function yK(J,Q){return(J%Q+Q)%Q}function T6(J,Q,$){return(1-$)*J+$*Q}function CZ(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function H$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vK(J,Q){if(Q.constructor===Float32Array)return J;let $=H$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function fK(J,Q){if(Q.constructor===Float32Array)return J;let $=H$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class q0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(a0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class k9{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let Y=$[W+0],X=$[W+1],U=$[W+2],E=$[W+3],N=Z[K+0],G=Z[K+1],O=Z[K+2],M=Z[K+3];if(E!==M||Y!==N||X!==G||U!==O){let I=Y*N+X*G+U*O+E*M;if(I<0)N=-N,G=-G,O=-O,M=-M,I=-I;let F=1-H;if(I<0.9995){let q=Math.acos(I),z=Math.sin(q);F=Math.sin(F*q)/z,H=Math.sin(H*q)/z,Y=Y*F+N*H,X=X*F+G*H,U=U*F+O*H,E=E*F+M*H}else{Y=Y*F+N*H,X=X*F+G*H,U=U*F+O*H,E=E*F+M*H;let q=1/Math.sqrt(Y*Y+X*X+U*U+E*E);Y*=q,X*=q,U*=q,E*=q}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],Y=$[W+1],X=$[W+2],U=$[W+3],E=Z[K],N=Z[K+1],G=Z[K+2],O=Z[K+3];return J[Q]=H*O+U*E+Y*G-X*N,J[Q+1]=Y*O+U*N+X*E-H*G,J[Q+2]=X*O+U*G+H*N-Y*E,J[Q+3]=U*O-H*E-Y*N-X*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(W/2),E=H(Z/2),N=Y($/2),G=Y(W/2),O=Y(Z/2);switch(K){case"XYZ":this._x=N*U*E+X*G*O,this._y=X*G*E-N*U*O,this._z=X*U*O+N*G*E,this._w=X*U*E-N*G*O;break;case"YXZ":this._x=N*U*E+X*G*O,this._y=X*G*E-N*U*O,this._z=X*U*O-N*G*E,this._w=X*U*E+N*G*O;break;case"ZXY":this._x=N*U*E-X*G*O,this._y=X*G*E+N*U*O,this._z=X*U*O+N*G*E,this._w=X*U*E-N*G*O;break;case"ZYX":this._x=N*U*E-X*G*O,this._y=X*G*E+N*U*O,this._z=X*U*O-N*G*E,this._w=X*U*E+N*G*O;break;case"YZX":this._x=N*U*E+X*G*O,this._y=X*G*E+N*U*O,this._z=X*U*O-N*G*E,this._w=X*U*E-N*G*O;break;case"XZY":this._x=N*U*E-X*G*O,this._y=X*G*E-N*U*O,this._z=X*U*O+N*G*E,this._w=X*U*E+N*G*O;break;default:x0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],E=Q[10],N=$+H+E;if(N>0){let G=0.5/Math.sqrt(N+1);this._w=0.25/G,this._x=(U-Y)*G,this._y=(Z-X)*G,this._z=(K-W)*G}else if($>H&&$>E){let G=2*Math.sqrt(1+$-H-E);this._w=(U-Y)/G,this._x=0.25*G,this._y=(W+K)/G,this._z=(Z+X)/G}else if(H>E){let G=2*Math.sqrt(1+H-$-E);this._w=(Z-X)/G,this._x=(W+K)/G,this._y=0.25*G,this._z=(Y+U)/G}else{let G=2*Math.sqrt(1+E-$-H);this._w=(K-W)/G,this._x=(Z+X)/G,this._y=(Y+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(a0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*H+W*X-Z*Y,this._y=W*U+K*Y+Z*H-$*X,this._z=Z*U+K*X+$*Y-W*H,this._w=K*U-$*H-W*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(r$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(r$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*W-H*$),U=2*(H*Q-Z*W),E=2*(Z*$-K*Q);return this.x=Q+Y*X+K*E-H*U,this.y=$+Y*U+H*X-Z*E,this.z=W+Y*E+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=W*Y-Z*H,this.y=Z*K-$*Y,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return S6.copy(this).projectOnVector(J),this.sub(S6)}reflect(J){return this.sub(S6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(a0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var S6=new v,r$=new k9;class m0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X)}set(J,Q,$,W,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],E=$[7],N=$[2],G=$[5],O=$[8],M=W[0],I=W[3],F=W[6],q=W[1],z=W[4],B=W[7],L=W[2],_=W[5],P=W[8];return Z[0]=K*M+H*q+Y*L,Z[3]=K*I+H*z+Y*_,Z[6]=K*F+H*B+Y*P,Z[1]=X*M+U*q+E*L,Z[4]=X*I+U*z+E*_,Z[7]=X*F+U*B+E*P,Z[2]=N*M+G*q+O*L,Z[5]=N*I+G*z+O*_,Z[8]=N*F+G*B+O*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-$*Z*U+$*H*Y+W*Z*X-W*K*Y}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],E=U*K-H*X,N=H*Y-U*Z,G=X*Z-K*Y,O=Q*E+$*N+W*G;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/O;return J[0]=E*M,J[1]=(W*X-U*$)*M,J[2]=(H*$-W*K)*M,J[3]=N*M,J[4]=(U*Q-W*Y)*M,J[5]=(W*Z-H*Q)*M,J[6]=G*M,J[7]=($*Y-X*Q)*M,J[8]=(K*Q-$*Z)*M,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set($*Y,$*X,-$*(Y*K+X*H)+K+J,-W*X,W*Y,-W*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return v8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(j6.makeScale(J,Q)),this}rotate(J){return v8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(j6.makeRotation(-J)),this}translate(J,Q){return v8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(j6.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var j6=new m0,t$=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),e$=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function hK(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=F9(Z.r),Z.g=F9(Z.g),Z.b=F9(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=D8(Z.r),Z.g=D8(Z.g),Z.b=D8(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:t$,fromXYZ:e$,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:t$,fromXYZ:e$,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var e0=hK();function F9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function D8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Q8;class Y${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(Q8===void 0)Q8=b8("canvas");Q8.width=J.width,Q8.height=J.height;let W=Q8.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=Q8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=b8("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=F9(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(F9(Q[$]/255)*255);else Q[$]=F9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return x0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var bK=0;class s8{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bK++}),this.uuid=z8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(y6(W[K].image));else Z.push(y6(W[K]))}else Z=y6(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function y6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return Y$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return x0("Texture: Unable to serialize Texture."),{}}var xK=0,v6=new v;class CJ extends M9{constructor(J=CJ.DEFAULT_IMAGE,Q=CJ.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,Y=1009,X=CJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:xK++}),this.uuid=z8(),this.name="",this.source=new s8(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new q0(0,0),this.repeat=new q0(1,1),this.center=new q0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(v6).x}get height(){return this.source.getSize(v6).y}get depth(){return this.source.getSize(v6).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){x0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){x0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}CJ.DEFAULT_IMAGE=null;CJ.DEFAULT_MAPPING=300;CJ.DEFAULT_ANISOTROPY=1;class DJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],E=Y[8],N=Y[1],G=Y[5],O=Y[9],M=Y[2],I=Y[6],F=Y[10];if(Math.abs(U-N)<0.01&&Math.abs(E-M)<0.01&&Math.abs(O-I)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(E+M)<0.1&&Math.abs(O+I)<0.1&&Math.abs(X+G+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(X+1)/2,B=(G+1)/2,L=(F+1)/2,_=(U+N)/4,P=(E+M)/4,D=(O+I)/4;if(z>B&&z>L)if(z<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(z),W=_/$,Z=P/$;else if(B>L)if(B<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(B),$=_/W,Z=D/W;else if(L<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(L),$=P/Z,W=D/Z;return this.set($,W,Z,Q),this}let q=Math.sqrt((I-O)*(I-O)+(E-M)*(E-M)+(N-U)*(N-U));if(Math.abs(q)<0.001)q=1;return this.x=(I-O)/q,this.y=(E-M)/q,this.z=(N-U)/q,this.w=Math.acos((X+G+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this.w=a0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this.w=a0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(a0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class X$ extends M9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new DJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new DJ(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new CJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new s8(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cJ extends X${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class a7 extends CJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class U$ extends CJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class KJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,Y,X,U,E,N,G,O,M,I){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X,U,E,N,G,O,M,I)}set(J,Q,$,W,Z,K,H,Y,X,U,E,N,G,O,M,I){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=W,F[1]=Z,F[5]=K,F[9]=H,F[13]=Y,F[2]=X,F[6]=U,F[10]=E,F[14]=N,F[3]=G,F[7]=O,F[11]=M,F[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new KJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/$8.setFromMatrixColumn(J,0).length(),Z=1/$8.setFromMatrixColumn(J,1).length(),K=1/$8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),Y=Math.cos(W),X=Math.sin(W),U=Math.cos(Z),E=Math.sin(Z);if(J.order==="XYZ"){let N=K*U,G=K*E,O=H*U,M=H*E;Q[0]=Y*U,Q[4]=-Y*E,Q[8]=X,Q[1]=G+O*X,Q[5]=N-M*X,Q[9]=-H*Y,Q[2]=M-N*X,Q[6]=O+G*X,Q[10]=K*Y}else if(J.order==="YXZ"){let N=Y*U,G=Y*E,O=X*U,M=X*E;Q[0]=N+M*H,Q[4]=O*H-G,Q[8]=K*X,Q[1]=K*E,Q[5]=K*U,Q[9]=-H,Q[2]=G*H-O,Q[6]=M+N*H,Q[10]=K*Y}else if(J.order==="ZXY"){let N=Y*U,G=Y*E,O=X*U,M=X*E;Q[0]=N-M*H,Q[4]=-K*E,Q[8]=O+G*H,Q[1]=G+O*H,Q[5]=K*U,Q[9]=M-N*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let N=K*U,G=K*E,O=H*U,M=H*E;Q[0]=Y*U,Q[4]=O*X-G,Q[8]=N*X+M,Q[1]=Y*E,Q[5]=M*X+N,Q[9]=G*X-O,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let N=K*Y,G=K*X,O=H*Y,M=H*X;Q[0]=Y*U,Q[4]=M-N*E,Q[8]=O*E+G,Q[1]=E,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=G*E+O,Q[10]=N-M*E}else if(J.order==="XZY"){let N=K*Y,G=K*X,O=H*Y,M=H*X;Q[0]=Y*U,Q[4]=-E,Q[8]=X*U,Q[1]=N*E+M,Q[5]=K*U,Q[9]=G*E-O,Q[2]=O*E-G,Q[6]=H*U,Q[10]=M*E+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(gK,J,pK)}lookAt(J,Q,$){let W=this.elements;if(xJ.subVectors(J,Q),xJ.lengthSq()===0)xJ.z=1;if(xJ.normalize(),B9.crossVectors($,xJ),B9.lengthSq()===0){if(Math.abs($.z)===1)xJ.x+=0.0001;else xJ.z+=0.0001;xJ.normalize(),B9.crossVectors($,xJ)}return B9.normalize(),E7.crossVectors(xJ,B9),W[0]=B9.x,W[4]=E7.x,W[8]=xJ.x,W[1]=B9.y,W[5]=E7.y,W[9]=xJ.y,W[2]=B9.z,W[6]=E7.z,W[10]=xJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],E=$[5],N=$[9],G=$[13],O=$[2],M=$[6],I=$[10],F=$[14],q=$[3],z=$[7],B=$[11],L=$[15],_=W[0],P=W[4],D=W[8],V=W[12],w=W[1],f=W[5],S=W[9],p=W[13],r=W[2],C=W[6],c=W[10],n=W[14],x=W[3],Z0=W[7],d=W[11],a=W[15];return Z[0]=K*_+H*w+Y*r+X*x,Z[4]=K*P+H*f+Y*C+X*Z0,Z[8]=K*D+H*S+Y*c+X*d,Z[12]=K*V+H*p+Y*n+X*a,Z[1]=U*_+E*w+N*r+G*x,Z[5]=U*P+E*f+N*C+G*Z0,Z[9]=U*D+E*S+N*c+G*d,Z[13]=U*V+E*p+N*n+G*a,Z[2]=O*_+M*w+I*r+F*x,Z[6]=O*P+M*f+I*C+F*Z0,Z[10]=O*D+M*S+I*c+F*d,Z[14]=O*V+M*p+I*n+F*a,Z[3]=q*_+z*w+B*r+L*x,Z[7]=q*P+z*f+B*C+L*Z0,Z[11]=q*D+z*S+B*c+L*d,Z[15]=q*V+z*p+B*n+L*a,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],E=J[6],N=J[10],G=J[14],O=J[3],M=J[7],I=J[11],F=J[15],q=Y*G-X*N,z=H*G-X*E,B=H*N-Y*E,L=K*G-X*U,_=K*N-Y*U,P=K*E-H*U;return Q*(M*q-I*z+F*B)-$*(O*q-I*L+F*_)+W*(O*z-M*L+F*P)-Z*(O*B-M*_+I*P)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-$*(Z*U-H*Y)+W*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],E=J[9],N=J[10],G=J[11],O=J[12],M=J[13],I=J[14],F=J[15],q=Q*H-$*K,z=Q*Y-W*K,B=Q*X-Z*K,L=$*Y-W*H,_=$*X-Z*H,P=W*X-Z*Y,D=U*M-E*O,V=U*I-N*O,w=U*F-G*O,f=E*I-N*M,S=E*F-G*M,p=N*F-G*I,r=q*p-z*S+B*f+L*w-_*V+P*D;if(r===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/r;return J[0]=(H*p-Y*S+X*f)*C,J[1]=(W*S-$*p-Z*f)*C,J[2]=(M*P-I*_+F*L)*C,J[3]=(N*_-E*P-G*L)*C,J[4]=(Y*w-K*p-X*V)*C,J[5]=(Q*p-W*w+Z*V)*C,J[6]=(I*B-O*P-F*z)*C,J[7]=(U*P-N*B+G*z)*C,J[8]=(K*S-H*w+X*D)*C,J[9]=($*w-Q*S-Z*D)*C,J[10]=(O*_-M*B+F*q)*C,J[11]=(E*B-U*_-G*q)*C,J[12]=(H*V-K*f-Y*D)*C,J[13]=(Q*f-$*V+W*D)*C,J[14]=(M*z-O*L-I*q)*C,J[15]=(U*L-E*z+N*q)*C,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+$,X*H-W*Y,X*Y+W*H,0,X*H+W*Y,U*H+$,U*Y-W*K,0,X*Y-W*H,U*Y+W*K,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,E=H+H,N=Z*X,G=Z*U,O=Z*E,M=K*U,I=K*E,F=H*E,q=Y*X,z=Y*U,B=Y*E,L=$.x,_=$.y,P=$.z;return W[0]=(1-(M+F))*L,W[1]=(G+B)*L,W[2]=(O-z)*L,W[3]=0,W[4]=(G-B)*_,W[5]=(1-(N+F))*_,W[6]=(I+q)*_,W[7]=0,W[8]=(O+z)*P,W[9]=(I-q)*P,W[10]=(1-(N+M))*P,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=$8.set(W[0],W[1],W[2]).length(),H=$8.set(W[4],W[5],W[6]).length(),Y=$8.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;oJ.copy(this);let X=1/K,U=1/H,E=1/Y;return oJ.elements[0]*=X,oJ.elements[1]*=X,oJ.elements[2]*=X,oJ.elements[4]*=U,oJ.elements[5]*=U,oJ.elements[6]*=U,oJ.elements[8]*=E,oJ.elements[9]*=E,oJ.elements[10]*=E,Q.setFromRotationMatrix(oJ),$.x=K,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),E=2*Z/($-W),N=(Q+J)/(Q-J),G=($+W)/($-W),O,M;if(Y)O=Z/(K-Z),M=K*Z/(K-Z);else if(H===2000)O=-(K+Z)/(K-Z),M=-2*K*Z/(K-Z);else if(H===2001)O=-K/(K-Z),M=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=E,X[9]=G,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=M,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),E=2/($-W),N=-(Q+J)/(Q-J),G=-($+W)/($-W),O,M;if(Y)O=1/(K-Z),M=K/(K-Z);else if(H===2000)O=-2/(K-Z),M=-(K+Z)/(K-Z);else if(H===2001)O=-1/(K-Z),M=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=E,X[9]=0,X[13]=G,X[2]=0,X[6]=0,X[10]=O,X[14]=M,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var $8=new v,oJ=new KJ,gK=new v(0,0,0),pK=new v(1,1,1),B9=new v,E7=new v,xJ=new v,JW=new KJ,QW=new k9;class D9{constructor(J=0,Q=0,$=0,W=D9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],Y=W[1],X=W[5],U=W[9],E=W[2],N=W[6],G=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(a0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-a0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,G),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-E,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(a0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-E,G),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-a0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(N,G),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(a0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-E,Z);else this._x=0,this._y=Math.atan2(H,G);break;case"XZY":if(this._z=Math.asin(-a0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,G),this._y=0;break;default:x0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return JW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(JW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return QW.setFromEuler(this),this.setFromQuaternion(QW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}D9.DEFAULT_ORDER="XYZ";class i8{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var mK=0,$W=new v,W8=new k9,U9=new KJ,q7=new v,P8=new v,lK=new v,dK=new k9,WW=new v(1,0,0),ZW=new v(0,1,0),KW=new v(0,0,1),HW={type:"added"},uK={type:"removed"},Z8={type:"childadded",child:null},f6={type:"childremoved",child:null};class kJ extends M9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:mK++}),this.uuid=z8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kJ.DEFAULT_UP.clone();let J=new v,Q=new D9,$=new k9,W=new v(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new KJ},normalMatrix:{value:new m0}}),this.matrix=new KJ,this.matrixWorld=new KJ,this.matrixAutoUpdate=kJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new i8,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return W8.setFromAxisAngle(J,Q),this.quaternion.multiply(W8),this}rotateOnWorldAxis(J,Q){return W8.setFromAxisAngle(J,Q),this.quaternion.premultiply(W8),this}rotateX(J){return this.rotateOnAxis(WW,J)}rotateY(J){return this.rotateOnAxis(ZW,J)}rotateZ(J){return this.rotateOnAxis(KW,J)}translateOnAxis(J,Q){return $W.copy(J).applyQuaternion(this.quaternion),this.position.add($W.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(WW,J)}translateY(J){return this.translateOnAxis(ZW,J)}translateZ(J){return this.translateOnAxis(KW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(U9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)q7.copy(J);else q7.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),P8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)U9.lookAt(P8,q7,this.up);else U9.lookAt(q7,P8,this.up);if(this.quaternion.setFromRotationMatrix(U9),W)U9.extractRotation(W.matrixWorld),W8.setFromRotationMatrix(U9),this.quaternion.premultiply(W8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return g0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(HW),Z8.child=J,this.dispatchEvent(Z8),Z8.child=null;else g0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(uK),f6.child=J,this.dispatchEvent(f6),f6.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),U9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),U9.multiply(J.parent.matrixWorld);return J.applyMatrix4(U9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(HW),Z8.child=J,this.dispatchEvent(Z8),Z8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(P8,J,lK),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(P8,dK,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let E=Y[X];Z(J.shapes,E)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];W.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),E=K(J.shapes),N=K(J.skeletons),G=K(J.animations),O=K(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(E.length>0)$.shapes=E;if(N.length>0)$.skeletons=N;if(G.length>0)$.animations=G;if(O.length>0)$.nodes=O}return $.object=W,$;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kJ.DEFAULT_UP=new v(0,1,0);kJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;kJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class P9 extends kJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var cK={type:"move"};class o8{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new P9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new P9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new P9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let M of J.hand.values()){let I=Q.getJointPose(M,$),F=this._getHandJoint(X,M);if(I!==null)F.matrix.fromArray(I.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=I.radius;F.visible=I!==null}let U=X.joints["index-finger-tip"],E=X.joints["thumb-tip"],N=U.position.distanceTo(E.position),G=0.02,O=0.005;if(X.inputState.pinching&&N>G+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=G-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(cK)}}}if(H!==null)H.visible=W!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new P9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var wZ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},z9={h:0,s:0,l:0},F7={h:0,s:0,l:0};function h6(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class i0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,e0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=e0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,e0.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=e0.workingColorSpace){if(J=yK(J,1),Q=a0(Q,0,1),$=a0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=h6(K,Z,J+0.3333333333333333),this.g=h6(K,Z,J),this.b=h6(K,Z,J-0.3333333333333333)}return e0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)x0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:x0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else x0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=wZ[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else x0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=F9(J.r),this.g=F9(J.g),this.b=F9(J.b),this}copyLinearToSRGB(J){return this.r=D8(J.r),this.g=D8(J.g),this.b=D8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return e0.workingToColorSpace(jJ.copy(this),J),Math.round(a0(jJ.r*255,0,255))*65536+Math.round(a0(jJ.g*255,0,255))*256+Math.round(a0(jJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=e0.workingColorSpace){e0.workingToColorSpace(jJ.copy(this),Q);let{r:$,g:W,b:Z}=jJ,K=Math.max($,W,Z),H=Math.min($,W,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let E=K-H;switch(X=U<=0.5?E/(K+H):E/(2-K-H),K){case $:Y=(W-Z)/E+(W<Z?6:0);break;case W:Y=(Z-$)/E+2;break;case Z:Y=($-W)/E+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=e0.workingColorSpace){return e0.workingToColorSpace(jJ.copy(this),Q),J.r=jJ.r,J.g=jJ.g,J.b=jJ.b,J}getStyle(J="srgb"){e0.workingToColorSpace(jJ.copy(this),J);let{r:Q,g:$,b:W}=jJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(z9),this.setHSL(z9.h+J,z9.s+Q,z9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(z9),J.getHSL(F7);let $=T6(z9.h,F7.h,Q),W=T6(z9.s,F7.s,Q),Z=T6(z9.l,F7.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var jJ=new i0;i0.NAMES=wZ;class a8{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new a8(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class r7 extends kJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new D9,this.environmentIntensity=1,this.environmentRotation=new D9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var aJ=new v,G9=new v,b6=new v,N9=new v,K8=new v,H8=new v,YW=new v,x6=new v,g6=new v,p6=new v,m6=new DJ,l6=new DJ,d6=new DJ;class lJ{constructor(J=new v,Q=new v,$=new v){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),aJ.subVectors(J,Q),W.cross(aJ);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){aJ.subVectors(W,Q),G9.subVectors($,Q),b6.subVectors(J,Q);let K=aJ.dot(aJ),H=aJ.dot(G9),Y=aJ.dot(b6),X=G9.dot(G9),U=G9.dot(b6),E=K*X-H*H;if(E===0)return Z.set(0,0,0),null;let N=1/E,G=(X*Y-H*U)*N,O=(K*U-H*Y)*N;return Z.set(1-G-O,O,G)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,N9)===null)return!1;return N9.x>=0&&N9.y>=0&&N9.x+N9.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,Y){if(this.getBarycoord(J,Q,$,W,N9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,N9.x),Y.addScaledVector(K,N9.y),Y.addScaledVector(H,N9.z),Y}static getInterpolatedAttribute(J,Q,$,W,Z,K){return m6.setScalar(0),l6.setScalar(0),d6.setScalar(0),m6.fromBufferAttribute(J,Q),l6.fromBufferAttribute(J,$),d6.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(m6,Z.x),K.addScaledVector(l6,Z.y),K.addScaledVector(d6,Z.z),K}static isFrontFacing(J,Q,$,W){return aJ.subVectors($,Q),G9.subVectors(J,Q),aJ.cross(G9).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return aJ.subVectors(this.c,this.b),G9.subVectors(this.a,this.b),aJ.cross(G9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return lJ.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return lJ.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return lJ.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return lJ.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return lJ.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;K8.subVectors(W,$),H8.subVectors(Z,$),x6.subVectors(J,$);let Y=K8.dot(x6),X=H8.dot(x6);if(Y<=0&&X<=0)return Q.copy($);g6.subVectors(J,W);let U=K8.dot(g6),E=H8.dot(g6);if(U>=0&&E<=U)return Q.copy(W);let N=Y*E-U*X;if(N<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy($).addScaledVector(K8,K);p6.subVectors(J,Z);let G=K8.dot(p6),O=H8.dot(p6);if(O>=0&&G<=O)return Q.copy(Z);let M=G*X-Y*O;if(M<=0&&X>=0&&O<=0)return H=X/(X-O),Q.copy($).addScaledVector(H8,H);let I=U*O-G*E;if(I<=0&&E-U>=0&&G-O>=0)return YW.subVectors(Z,W),H=(E-U)/(E-U+(G-O)),Q.copy(W).addScaledVector(YW,H);let F=1/(I+M+N);return K=M*F,H=N*F,Q.copy($).addScaledVector(K8,K).addScaledVector(H8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class L9{constructor(J=new v(1/0,1/0,1/0),Q=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(rJ.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(rJ.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=rJ.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,rJ);else rJ.fromBufferAttribute(Z,K);rJ.applyMatrix4(J.matrixWorld),this.expandByPoint(rJ)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();D7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();D7.copy($.boundingBox)}D7.applyMatrix4(J.matrixWorld),this.union(D7)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,rJ),rJ.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(C8),O7.subVectors(this.max,C8),Y8.subVectors(J.a,C8),X8.subVectors(J.b,C8),U8.subVectors(J.c,C8),I9.subVectors(X8,Y8),A9.subVectors(U8,X8),b9.subVectors(Y8,U8);let Q=[0,-I9.z,I9.y,0,-A9.z,A9.y,0,-b9.z,b9.y,I9.z,0,-I9.x,A9.z,0,-A9.x,b9.z,0,-b9.x,-I9.y,I9.x,0,-A9.y,A9.x,0,-b9.y,b9.x,0];if(!u6(Q,Y8,X8,U8,O7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!u6(Q,Y8,X8,U8,O7))return!1;return R7.crossVectors(I9,A9),Q=[R7.x,R7.y,R7.z],u6(Q,Y8,X8,U8,O7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,rJ).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(rJ).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return E9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),E9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),E9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),E9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),E9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),E9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),E9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),E9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(E9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var E9=[new v,new v,new v,new v,new v,new v,new v,new v],rJ=new v,D7=new L9,Y8=new v,X8=new v,U8=new v,I9=new v,A9=new v,b9=new v,C8=new v,O7=new v,R7=new v,x9=new v;function u6(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){x9.fromArray(J,K);let Y=Z.x*Math.abs(x9.x)+Z.y*Math.abs(x9.y)+Z.z*Math.abs(x9.z),X=Q.dot(x9),U=$.dot(x9),E=W.dot(x9);if(Math.max(-Math.max(X,U,E),Math.min(X,U,E))>Y)return!1}return!0}var MJ=new v,M7=new q0,nK=0;class $9 extends M9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nK++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?H$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)M7.fromBufferAttribute(this,Q),M7.applyMatrix3(J),this.setXY(Q,M7.x,M7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)MJ.fromBufferAttribute(this,Q),MJ.applyMatrix3(J),this.setXYZ(Q,MJ.x,MJ.y,MJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)MJ.fromBufferAttribute(this,Q),MJ.applyMatrix4(J),this.setXYZ(Q,MJ.x,MJ.y,MJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)MJ.fromBufferAttribute(this,Q),MJ.applyNormalMatrix(J),this.setXYZ(Q,MJ.x,MJ.y,MJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)MJ.fromBufferAttribute(this,Q),MJ.transformDirection(J),this.setXYZ(Q,MJ.x,MJ.y,MJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):vK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):fK(J,this.array)}}class t7 extends $9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class e7 extends $9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class GJ extends $9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var sK=new L9,w8=new v,c6=new v;class i9{constructor(J=new v,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else sK.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;w8.subVectors(J,this.center);let Q=w8.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(w8,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else c6.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(w8.copy(J.center).add(c6)),this.expandByPoint(w8.copy(J.center).sub(c6));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var iK=0,mJ=new KJ,n6=new kJ,G8=new v,gJ=new L9,T8=new L9,_J=new v;class hJ extends M9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iK++}),this.uuid=z8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((SK(J))?e7:t7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new m0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return mJ.makeRotationFromQuaternion(J),this.applyMatrix4(mJ),this}rotateX(J){return mJ.makeRotationX(J),this.applyMatrix4(mJ),this}rotateY(J){return mJ.makeRotationY(J),this.applyMatrix4(mJ),this}rotateZ(J){return mJ.makeRotationZ(J),this.applyMatrix4(mJ),this}translate(J,Q,$){return mJ.makeTranslation(J,Q,$),this.applyMatrix4(mJ),this}scale(J,Q,$){return mJ.makeScale(J,Q,$),this.applyMatrix4(mJ),this}lookAt(J){return n6.lookAt(J),n6.updateMatrix(),this.applyMatrix4(n6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(G8).negate(),this.translate(G8.x,G8.y,G8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new GJ($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)x0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new L9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(gJ.setFromBufferAttribute(Z),this.morphTargetsRelative)_J.addVectors(this.boundingBox.min,gJ.min),this.boundingBox.expandByPoint(_J),_J.addVectors(this.boundingBox.max,gJ.max),this.boundingBox.expandByPoint(_J);else this.boundingBox.expandByPoint(gJ.min),this.boundingBox.expandByPoint(gJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))g0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new i9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(J){let $=this.boundingSphere.center;if(gJ.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(T8.setFromBufferAttribute(H),this.morphTargetsRelative)_J.addVectors(gJ.min,T8.min),gJ.expandByPoint(_J),_J.addVectors(gJ.max,T8.max),gJ.expandByPoint(_J);else gJ.expandByPoint(T8.min),gJ.expandByPoint(T8.max)}gJ.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)_J.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(_J));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(_J.fromBufferAttribute(H,X),Y)G8.fromBufferAttribute(J,X),_J.add(G8);W=Math.max(W,$.distanceToSquared(_J))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))g0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){g0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new $9(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array($.count);for(let V=0;V<$.count;V++)H[V]=new v,Y[V]=new v;let U=new v,E=new v,N=new v,G=new q0,O=new q0,M=new q0,I=new v,F=new v;function q(V,w,f){X[V]=X[w]=X[f]=1,U.fromBufferAttribute($,V),E.fromBufferAttribute($,w),N.fromBufferAttribute($,f),G.fromBufferAttribute(Z,V),O.fromBufferAttribute(Z,w),M.fromBufferAttribute(Z,f),E.sub(U),N.sub(U),O.sub(G),M.sub(G);let S=1/(O.x*M.y-M.x*O.y);if(!isFinite(S))return;I.copy(E).multiplyScalar(M.y).addScaledVector(N,-O.y).multiplyScalar(S),F.copy(N).multiplyScalar(O.x).addScaledVector(E,-M.x).multiplyScalar(S),H[V].add(I),H[w].add(I),H[f].add(I),Y[V].add(F),Y[w].add(F),Y[f].add(F)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let V=0,w=z.length;V<w;++V){let f=z[V],S=f.start,p=f.count;for(let r=S,C=S+p;r<C;r+=3)q(J.getX(r+0),J.getX(r+1),J.getX(r+2))}let B=new v,L=new v,_=new v,P=new v;function D(V){_.fromBufferAttribute(W,V),P.copy(_);let w=H[V];B.copy(w),B.sub(_.multiplyScalar(_.dot(w))).normalize(),L.crossVectors(P,w);let S=L.dot(Y[V])<0?-1:1;K.setXYZW(V,B.x,B.y,B.z,S)}for(let V=0,w=$.count;V<w;++V)if(X[V])D(V);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new $9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,G=$.count;N<G;N++)$.setXYZ(N,0,0,0);let W=new v,Z=new v,K=new v,H=new v,Y=new v,X=new v,U=new v,E=new v;if(J)for(let N=0,G=J.count;N<G;N+=3){let O=J.getX(N+0),M=J.getX(N+1),I=J.getX(N+2);W.fromBufferAttribute(Q,O),Z.fromBufferAttribute(Q,M),K.fromBufferAttribute(Q,I),U.subVectors(K,Z),E.subVectors(W,Z),U.cross(E),H.fromBufferAttribute($,O),Y.fromBufferAttribute($,M),X.fromBufferAttribute($,I),H.add(U),Y.add(U),X.add(U),$.setXYZ(O,H.x,H.y,H.z),$.setXYZ(M,Y.x,Y.y,Y.z),$.setXYZ(I,X.x,X.y,X.z)}else for(let N=0,G=Q.count;N<G;N+=3)W.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),U.subVectors(K,Z),E.subVectors(W,Z),U.cross(E),$.setXYZ(N+0,U.x,U.y,U.z),$.setXYZ(N+1,U.x,U.y,U.z),$.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)_J.fromBufferAttribute(J,Q),_J.normalize(),J.setXYZ(Q,_J.x,_J.y,_J.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:E}=H,N=new X.constructor(Y.length*U),G=0,O=0;for(let M=0,I=Y.length;M<I;M++){if(H.isInterleavedBufferAttribute)G=Y[M]*H.data.stride+H.offset;else G=Y[M]*U;for(let F=0;F<U;F++)N[O++]=X[G++]}return new $9(N,U,E)}if(this.index===null)return x0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new hJ,$=this.index.array,W=this.attributes;for(let H in W){let Y=W[H],X=J(Y,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,E=X.length;U<E;U++){let N=X[U],G=J(N,$);Y.push(G)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let W={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let E=0,N=X.length;E<N;E++){let G=X[E];U.push(G.toJSON(J.data))}if(U.length>0)W[Y]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let X in W){let U=W[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],E=Z[X];for(let N=0,G=E.length;N<G;N++)U.push(E[N].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let E=K[X];this.addGroup(E.start,E.count,E.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var s6=new v,oK=new v,aK=new m0;class Q9{constructor(J=new v(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=s6.subVectors($,Q).cross(oK.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(s6),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||aK.getNormalMatrix(J),W=this.coplanarPoint(s6).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var rK=0;class o9 extends M9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:rK++}),this.uuid=z8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){x0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){x0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new i0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new Q9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new q0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new q0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var q9=new v,i6=new v,k7=new v,L7=new v;class J6{constructor(J=new v,Q=new v(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,q9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=q9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return q9.copy(this.origin).addScaledVector(this.direction,Q),q9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){i6.copy(J).add(Q).multiplyScalar(0.5),k7.copy(Q).sub(J).normalize(),L7.copy(this.origin).sub(i6);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(k7),H=L7.dot(this.direction),Y=-L7.dot(k7),X=L7.lengthSq(),U=Math.abs(1-K*K),E,N,G,O;if(U>0)if(E=K*Y-H,N=K*H-Y,O=Z*U,E>=0)if(N>=-O)if(N<=O){let M=1/U;E*=M,N*=M,G=E*(E+K*N+2*H)+N*(K*E+N+2*Y)+X}else N=Z,E=Math.max(0,-(K*N+H)),G=-E*E+N*(N+2*Y)+X;else N=-Z,E=Math.max(0,-(K*N+H)),G=-E*E+N*(N+2*Y)+X;else if(N<=-O)E=Math.max(0,-(-K*Z+H)),N=E>0?-Z:Math.min(Math.max(-Z,-Y),Z),G=-E*E+N*(N+2*Y)+X;else if(N<=O)E=0,N=Math.min(Math.max(-Z,-Y),Z),G=N*(N+2*Y)+X;else E=Math.max(0,-(K*Z+H)),N=E>0?Z:Math.min(Math.max(-Z,-Y),Z),G=-E*E+N*(N+2*Y)+X;else N=K>0?-Z:Z,E=Math.max(0,-(K*N+H)),G=-E*E+N*(N+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(W)W.copy(i6).addScaledVector(k7,N);return G}intersectSphere(J,Q){if(J.radius<0)return null;q9.subVectors(J.center,this.origin);let $=q9.dot(this.direction),W=q9.dot(q9)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,Y=$+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,E=1/this.direction.z,N=this.origin;if(X>=0)$=(J.min.x-N.x)*X,W=(J.max.x-N.x)*X;else $=(J.max.x-N.x)*X,W=(J.min.x-N.x)*X;if(U>=0)Z=(J.min.y-N.y)*U,K=(J.max.y-N.y)*U;else Z=(J.max.y-N.y)*U,K=(J.min.y-N.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(E>=0)H=(J.min.z-N.z)*E,Y=(J.max.z-N.z)*E;else H=(J.max.z-N.z)*E,Y=(J.min.z-N.z)*E;if($>Y||H>W)return null;if(H>$||$!==$)$=H;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,q9)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,E=J.x-K.x,N=J.y-K.y,G=J.z-K.z,O=Q.x-K.x,M=Q.y-K.y,I=Q.z-K.z,F=$.x-K.x,q=$.y-K.y,z=$.z-K.z,B=Math.abs(Y),L=Math.abs(X),_=Math.abs(U),P,D,V,w,f,S,p,r,C,c,n,x;if(B>=L&&B>=_)if(V=Y,S=E,C=O,x=F,Y>=0)P=X,D=U,w=N,f=G,p=M,r=I,c=q,n=z;else P=U,D=X,w=G,f=N,p=I,r=M,c=z,n=q;else if(L>=_)if(V=X,S=N,C=M,x=q,X>=0)P=U,D=Y,w=G,f=E,p=I,r=O,c=z,n=F;else P=Y,D=U,w=E,f=G,p=O,r=I,c=F,n=z;else if(V=U,S=G,C=I,x=z,U>=0)P=Y,D=X,w=E,f=N,p=O,r=M,c=F,n=q;else P=X,D=Y,w=N,f=E,p=M,r=O,c=q,n=F;if(V===0)return null;let Z0=P/V,d=D/V,a=1/V,Q0=w-Z0*S,B0=f-d*S,i=p-Z0*C,$0=r-d*C,I0=c-Z0*x,j0=n-d*x,y0=I0*$0-j0*i,L0=Q0*j0-B0*I0,QJ=i*B0-$0*Q0;if(W){if(y0<0||L0<0||QJ<0)return null}else if((y0<0||L0<0||QJ<0)&&(y0>0||L0>0||QJ>0))return null;let c0=y0+L0+QJ;if(c0===0)return null;let b0=a*(y0*S+L0*C+QJ*x);if(c0>0?b0<0:b0>0)return null;return this.at(b0/c0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class r8 extends o9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new D9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var XW=new KJ,g9=new J6,V7=new i9,UW=new v,B7=new v,z7=new v,I7=new v,o6=new v,A7=new v,GW=new v,_7=new v;class pJ extends kJ{constructor(J=new hJ,Q=new r8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let H=this.morphTargetInfluences;if(Z&&H){A7.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],E=Z[Y];if(U===0)continue;if(o6.fromBufferAttribute(E,J),K)A7.addScaledVector(o6,U);else A7.addScaledVector(o6.sub(Q),U)}Q.add(A7)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(V7.copy($.boundingSphere),V7.applyMatrix4(Z),g9.copy(J.ray).recast(J.near),V7.containsPoint(g9.origin)===!1){if(g9.intersectSphere(V7,UW)===null)return;if(g9.origin.distanceToSquared(UW)>(J.far-J.near)**2)return}if(XW.copy(Z).invert(),g9.copy(J.ray).applyMatrix4(XW),$.boundingBox!==null){if(g9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,g9)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,E=Z.attributes.normal,N=Z.groups,G=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let O=0,M=N.length;O<M;O++){let I=N[O],F=K[I.materialIndex],q=Math.max(I.start,G.start),z=Math.min(H.count,Math.min(I.start+I.count,G.start+G.count));for(let B=q,L=z;B<L;B+=3){let _=H.getX(B),P=H.getX(B+1),D=H.getX(B+2);if(W=P7(this,F,J,$,X,U,E,_,P,D),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=I.materialIndex,Q.push(W)}}else{let O=Math.max(0,G.start),M=Math.min(H.count,G.start+G.count);for(let I=O,F=M;I<F;I+=3){let q=H.getX(I),z=H.getX(I+1),B=H.getX(I+2);if(W=P7(this,K,J,$,X,U,E,q,z,B),W)W.faceIndex=Math.floor(I/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(K))for(let O=0,M=N.length;O<M;O++){let I=N[O],F=K[I.materialIndex],q=Math.max(I.start,G.start),z=Math.min(Y.count,Math.min(I.start+I.count,G.start+G.count));for(let B=q,L=z;B<L;B+=3){let _=B,P=B+1,D=B+2;if(W=P7(this,F,J,$,X,U,E,_,P,D),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=I.materialIndex,Q.push(W)}}else{let O=Math.max(0,G.start),M=Math.min(Y.count,G.start+G.count);for(let I=O,F=M;I<F;I+=3){let q=I,z=I+1,B=I+2;if(W=P7(this,K,J,$,X,U,E,q,z,B),W)W.faceIndex=Math.floor(I/3),Q.push(W)}}}}function tK(J,Q,$,W,Z,K,H,Y){let X;if(Q.side===1)X=W.intersectTriangle(H,K,Z,!0,Y);else X=W.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;_7.copy(Y),_7.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(_7);if(U<$.near||U>$.far)return null;return{distance:U,point:_7.clone(),object:J}}function P7(J,Q,$,W,Z,K,H,Y,X,U){J.getVertexPosition(Y,B7),J.getVertexPosition(X,z7),J.getVertexPosition(U,I7);let E=tK(J,Q,$,W,B7,z7,I7,GW);if(E){let N=new v;if(lJ.getBarycoord(GW,B7,z7,I7,N),Z)E.uv=lJ.getInterpolatedAttribute(Z,Y,X,U,N,new q0);if(K)E.uv1=lJ.getInterpolatedAttribute(K,Y,X,U,N,new q0);if(H){if(E.normal=lJ.getInterpolatedAttribute(H,Y,X,U,N,new v),E.normal.dot(W.direction)>0)E.normal.multiplyScalar(-1)}let G={a:Y,b:X,c:U,normal:new v,materialIndex:0};lJ.getNormal(B7,z7,I7,G.normal),E.face=G,E.barycoord=N}return E}class Q6 extends CJ{constructor(J=null,Q=1,$=1,W,Z,K,H,Y,X=1003,U=1003,E,N){super(null,K,H,Y,X,U,W,Z,E,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class h7 extends $9{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var N8=new KJ,NW=new KJ,C7=[],EW=new L9,eK=new KJ,S8=new pJ,j8=new i9;class $6 extends pJ{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new h7(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,eK)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new L9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,N8),EW.copy(J.boundingBox).applyMatrix4(N8),this.boundingBox.union(EW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new i9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,N8),j8.copy(J.boundingSphere).applyMatrix4(N8),this.boundingSphere.union(j8)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let H=0;H<$.length;H++)$[H]=W[K+H]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(S8.geometry=this.geometry,S8.material=this.material,S8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(j8.copy(this.boundingSphere),j8.applyMatrix4($),J.ray.intersectsSphere(j8)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,N8),NW.multiplyMatrices($,N8),S8.matrixWorld=NW,S8.raycast(J,C7);for(let K=0,H=C7.length;K<H;K++){let Y=C7[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}C7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new h7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new Q6(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<$.length;X++)K+=$[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=W*J;return Z[Y]=H,Z.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var p9=new i9,JH=new q0(0.5,0.5),w7=new v;class l9{constructor(J=new Q9,Q=new Q9,$=new Q9,W=new Q9,Z=new Q9,K=new Q9){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],E=Z[5],N=Z[6],G=Z[7],O=Z[8],M=Z[9],I=Z[10],F=Z[11],q=Z[12],z=Z[13],B=Z[14],L=Z[15];if(W[0].setComponents(X-K,G-U,F-O,L-q).normalize(),W[1].setComponents(X+K,G+U,F+O,L+q).normalize(),W[2].setComponents(X+H,G+E,F+M,L+z).normalize(),W[3].setComponents(X-H,G-E,F-M,L-z).normalize(),$)W[4].setComponents(Y,N,I,B).normalize(),W[5].setComponents(X-Y,G-N,F-I,L-B).normalize();else if(W[4].setComponents(X-Y,G-N,F-I,L-B).normalize(),Q===2000)W[5].setComponents(X+Y,G+N,F+I,L+B).normalize();else if(Q===2001)W[5].setComponents(Y,N,I,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();p9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();p9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(p9)}intersectsSprite(J){p9.center.set(0,0,0);let Q=JH.distanceTo(J.center);return p9.radius=0.7071067811865476+Q,p9.applyMatrix4(J.matrixWorld),this.intersectsSphere(p9)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(w7.x=W.normal.x>0?J.max.x:J.min.x,w7.y=W.normal.y>0?J.max.y:J.min.y,w7.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(w7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var qW=new KJ;class W6{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if(qW.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new l9;$[W].setFromProjectionMatrix(qW,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new l9;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new W6().copy(this)}}class Z6 extends CJ{constructor(J=[],Q=301,$,W,Z,K,H,Y,X,U){super(J,Q,$,W,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class K6 extends CJ{constructor(J,Q,$,W,Z,K,H,Y,X){super(J,Q,$,W,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class j9 extends CJ{constructor(J,Q,$=1014,W,Z,K,H=1003,Y=1003,X,U=1026,E=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:E};super(N,W,Z,K,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new s8(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class H6 extends j9{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},E=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,Y,X);this.image=E,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class Y6 extends CJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class y9 extends hJ{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],E=[],N=0,G=0;O("z","y","x",-1,-1,$,Q,J,K,Z,0),O("z","y","x",1,-1,$,Q,-J,K,Z,1),O("x","z","y",1,1,J,$,Q,W,K,2),O("x","z","y",1,-1,J,$,-Q,W,K,3),O("x","y","z",1,-1,J,Q,$,W,Z,4),O("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(Y),this.setAttribute("position",new GJ(X,3)),this.setAttribute("normal",new GJ(U,3)),this.setAttribute("uv",new GJ(E,2));function O(M,I,F,q,z,B,L,_,P,D,V){let w=B/P,f=L/D,S=B/2,p=L/2,r=_/2,C=P+1,c=D+1,n=0,x=0,Z0=new v;for(let d=0;d<c;d++){let a=d*f-p;for(let Q0=0;Q0<C;Q0++){let B0=Q0*w-S;Z0[M]=B0*q,Z0[I]=a*z,Z0[F]=r,X.push(Z0.x,Z0.y,Z0.z),Z0[M]=0,Z0[I]=0,Z0[F]=_>0?1:-1,U.push(Z0.x,Z0.y,Z0.z),E.push(Q0/P),E.push(1-d/D),n+=1}}for(let d=0;d<D;d++)for(let a=0;a<P;a++){let Q0=N+a+C*d,B0=N+a+C*(d+1),i=N+(a+1)+C*(d+1),$0=N+(a+1)+C*d;Y.push(Q0,B0,$0),Y.push(B0,i,$0),x+=6}H.addGroup(G,x,V),G+=x,N+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class I8 extends hJ{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],E=[],N=[],G=[],O=0,M=[],I=$/2,F=0;if(q(),K===!1){if(J>0)z(!0);if(Q>0)z(!1)}this.setIndex(U),this.setAttribute("position",new GJ(E,3)),this.setAttribute("normal",new GJ(N,3)),this.setAttribute("uv",new GJ(G,2));function q(){let B=new v,L=new v,_=0,P=(Q-J)/$;for(let D=0;D<=Z;D++){let V=[],w=D/Z,f=w*(Q-J)+J;for(let S=0;S<=W;S++){let p=S/W,r=p*Y+H,C=Math.sin(r),c=Math.cos(r);L.x=f*C,L.y=-w*$+I,L.z=f*c,E.push(L.x,L.y,L.z),B.set(C,P,c).normalize(),N.push(B.x,B.y,B.z),G.push(p,1-w),V.push(O++)}M.push(V)}for(let D=0;D<W;D++)for(let V=0;V<Z;V++){let w=M[V][D],f=M[V+1][D],S=M[V+1][D+1],p=M[V][D+1];if(J>0||V!==0)U.push(w,f,p),_+=3;if(Q>0||V!==Z-1)U.push(f,S,p),_+=3}X.addGroup(F,_,0),F+=_}function z(B){let L=O,_=new q0,P=new v,D=0,V=B===!0?J:Q,w=B===!0?1:-1;for(let S=1;S<=W;S++)E.push(0,I*w,0),N.push(0,w,0),G.push(0.5,0.5),O++;let f=O;for(let S=0;S<=W;S++){let r=S/W*Y+H,C=Math.cos(r),c=Math.sin(r);P.x=V*c,P.y=I*w,P.z=V*C,E.push(P.x,P.y,P.z),N.push(0,w,0),_.x=C*0.5+0.5,_.y=c*0.5*w+0.5,G.push(_.x,_.y),O++}for(let S=0;S<W;S++){let p=L+S,r=f+S;if(B===!0)U.push(r,r+1,p);else U.push(r+1,r,p);D+=3}X.addGroup(F,D,B===!0?1:2),F+=D}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new I8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class t8 extends I8{constructor(J=1,Q=1,$=32,W=1,Z=!1,K=0,H=Math.PI*2){super(0,J,Q,$,W,Z,K,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:W,openEnded:Z,thetaStart:K,thetaLength:H}}static fromJSON(J){return new t8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class X6 extends hJ{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let Z=[],K=[];if(H(W),X($),U(),this.setAttribute("position",new GJ(Z,3)),this.setAttribute("normal",new GJ(Z.slice(),3)),this.setAttribute("uv",new GJ(K,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function H(q){let z=new v,B=new v,L=new v;for(let _=0;_<Q.length;_+=3)G(Q[_+0],z),G(Q[_+1],B),G(Q[_+2],L),Y(z,B,L,q)}function Y(q,z,B,L){let _=L+1,P=[];for(let D=0;D<=_;D++){P[D]=[];let V=q.clone().lerp(B,D/_),w=z.clone().lerp(B,D/_),f=_-D;for(let S=0;S<=f;S++)if(S===0&&D===_)P[D][S]=V;else P[D][S]=V.clone().lerp(w,S/f)}for(let D=0;D<_;D++)for(let V=0;V<2*(_-D)-1;V++){let w=Math.floor(V/2);if(V%2===0)N(P[D][w+1]),N(P[D+1][w]),N(P[D][w]);else N(P[D][w+1]),N(P[D+1][w+1]),N(P[D+1][w])}}function X(q){let z=new v;for(let B=0;B<Z.length;B+=3)z.x=Z[B+0],z.y=Z[B+1],z.z=Z[B+2],z.normalize().multiplyScalar(q),Z[B+0]=z.x,Z[B+1]=z.y,Z[B+2]=z.z}function U(){let q=new v;for(let z=0;z<Z.length;z+=3){q.x=Z[z+0],q.y=Z[z+1],q.z=Z[z+2];let B=I(q)/2/Math.PI+0.5,L=F(q)/Math.PI+0.5;K.push(B,1-L)}O(),E()}function E(){for(let q=0;q<K.length;q+=6){let z=K[q+0],B=K[q+2],L=K[q+4],_=Math.max(z,B,L),P=Math.min(z,B,L);if(_>0.9&&P<0.1){if(z<0.2)K[q+0]+=1;if(B<0.2)K[q+2]+=1;if(L<0.2)K[q+4]+=1}}}function N(q){Z.push(q.x,q.y,q.z)}function G(q,z){let B=q*3;z.x=J[B+0],z.y=J[B+1],z.z=J[B+2]}function O(){let q=new v,z=new v,B=new v,L=new v,_=new q0,P=new q0,D=new q0;for(let V=0,w=0;V<Z.length;V+=9,w+=6){q.set(Z[V+0],Z[V+1],Z[V+2]),z.set(Z[V+3],Z[V+4],Z[V+5]),B.set(Z[V+6],Z[V+7],Z[V+8]),_.set(K[w+0],K[w+1]),P.set(K[w+2],K[w+3]),D.set(K[w+4],K[w+5]),L.copy(q).add(z).add(B).divideScalar(3);let f=I(L);M(_,w+0,q,f),M(P,w+2,z,f),M(D,w+4,B,f)}}function M(q,z,B,L){if(L<0&&q.x===1)K[z]=q.x-1;if(B.x===0&&B.z===0)K[z]=L/2/Math.PI+0.5}function I(q){return Math.atan2(q.z,-q.x)}function F(q){return Math.atan2(-q.y,Math.sqrt(q.x*q.x+q.z*q.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X6(J.vertices,J.indices,J.radius,J.detail)}}class nJ{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){x0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,K;if(Q)K=Q;else K=J*$[Z-1];let H=0,Y=Z-1,X;while(H<=Y)if(W=Math.floor(H+(Y-H)/2),X=$[W]-K,X<0)H=W+1;else if(X>0)Y=W-1;else{Y=W;break}if(W=Y,$[W]===K)return W/(Z-1);let U=$[W],N=$[W+1]-U,G=(K-U)/N;return(W+G)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let K=this.getPoint(W),H=this.getPoint(Z),Y=Q||(K.isVector2?new q0:new v);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new v,W=[],Z=[],K=[],H=new v,Y=new KJ;for(let G=0;G<=J;G++){let O=G/J;W[G]=this.getTangentAt(O,new v)}Z[0]=new v,K[0]=new v;let X=Number.MAX_VALUE,U=Math.abs(W[0].x),E=Math.abs(W[0].y),N=Math.abs(W[0].z);if(U<=X)X=U,$.set(1,0,0);if(E<=X)X=E,$.set(0,1,0);if(N<=X)$.set(0,0,1);H.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],H),K[0].crossVectors(W[0],Z[0]);for(let G=1;G<=J;G++){if(Z[G]=Z[G-1].clone(),K[G]=K[G-1].clone(),H.crossVectors(W[G-1],W[G]),H.length()>Number.EPSILON){H.normalize();let O=Math.acos(a0(W[G-1].dot(W[G]),-1,1));Z[G].applyMatrix4(Y.makeRotationAxis(H,O))}K[G].crossVectors(W[G],Z[G])}if(Q===!0){let G=Math.acos(a0(Z[0].dot(Z[J]),-1,1));if(G/=J,W[0].dot(H.crossVectors(Z[0],Z[J]))>0)G=-G;for(let O=1;O<=J;O++)Z[O].applyMatrix4(Y.makeRotationAxis(W[O],G*O)),K[O].crossVectors(W[O],Z[O])}return{tangents:W,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class e8 extends nJ{constructor(J=0,Q=0,$=1,W=1,Z=0,K=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=H,this.aRotation=Y}getPoint(J,Q=new q0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(K)Z=0;else Z=W;if(this.aClockwise===!0&&!K)if(Z===W)Z=-W;else Z=Z-W;let H=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),E=Math.sin(this.aRotation),N=Y-this.aX,G=X-this.aY;Y=N*U-G*E+this.aX,X=N*E+G*U+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class G$ extends e8{constructor(J,Q,$,W,Z,K){super(J,Q,$,$,W,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function N$(){let J=0,Q=0,$=0,W=0;function Z(K,H,Y,X){J=K,Q=Y,$=-3*K+3*H-2*Y-X,W=2*K-2*H+Y+X}return{initCatmullRom:function(K,H,Y,X,U){Z(H,Y,U*(Y-K),U*(X-H))},initNonuniformCatmullRom:function(K,H,Y,X,U,E,N){let G=(H-K)/U-(Y-K)/(U+E)+(Y-H)/E,O=(Y-H)/E-(X-H)/(E+N)+(X-Y)/N;G*=E,O*=E,Z(H,Y,G,O)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+$*H+W*Y}}}var FW=new v,DW=new v,a6=new N$,r6=new N$,t6=new N$;class E$ extends nJ{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new v){let $=Q,W=this.points,Z=W.length,K=(Z-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(Y===0&&H===Z-1)H=Z-2,Y=1;let X,U;if(this.closed||H>0)X=W[(H-1)%Z];else DW.subVectors(W[0],W[1]).add(W[0]),X=DW;let E=W[H%Z],N=W[(H+1)%Z];if(this.closed||H+2<Z)U=W[(H+2)%Z];else FW.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=FW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,O=Math.pow(X.distanceToSquared(E),G),M=Math.pow(E.distanceToSquared(N),G),I=Math.pow(N.distanceToSquared(U),G);if(M<0.0001)M=1;if(O<0.0001)O=M;if(I<0.0001)I=M;a6.initNonuniformCatmullRom(X.x,E.x,N.x,U.x,O,M,I),r6.initNonuniformCatmullRom(X.y,E.y,N.y,U.y,O,M,I),t6.initNonuniformCatmullRom(X.z,E.z,N.z,U.z,O,M,I)}else if(this.curveType==="catmullrom")a6.initCatmullRom(X.x,E.x,N.x,U.x,this.tension),r6.initCatmullRom(X.y,E.y,N.y,U.y,this.tension),t6.initCatmullRom(X.z,E.z,N.z,U.z,this.tension);return $.set(a6.calc(Y),r6.calc(Y),t6.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new v().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function OW(J,Q,$,W,Z){let K=(W-Q)*0.5,H=(Z-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*W+K+H)*X+(-3*$+3*W-2*K-H)*Y+K*J+$}function QH(J,Q){let $=1-J;return $*$*Q}function $H(J,Q){return 2*(1-J)*J*Q}function WH(J,Q){return J*J*Q}function f8(J,Q,$,W){return QH(J,Q)+$H(J,$)+WH(J,W)}function ZH(J,Q){let $=1-J;return $*$*$*Q}function KH(J,Q){let $=1-J;return 3*$*$*J*Q}function HH(J,Q){return 3*(1-J)*J*J*Q}function YH(J,Q){return J*J*J*Q}function h8(J,Q,$,W,Z){return ZH(J,Q)+KH(J,$)+HH(J,W)+YH(J,Z)}class U6 extends nJ{constructor(J=new q0,Q=new q0,$=new q0,W=new q0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new q0){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(h8(J,W.x,Z.x,K.x,H.x),h8(J,W.y,Z.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class q$ extends nJ{constructor(J=new v,Q=new v,$=new v,W=new v){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new v){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(h8(J,W.x,Z.x,K.x,H.x),h8(J,W.y,Z.y,K.y,H.y),h8(J,W.z,Z.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class G6 extends nJ{constructor(J=new q0,Q=new q0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new q0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new q0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class F$ extends nJ{constructor(J=new v,Q=new v){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new v){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new v){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class N6 extends nJ{constructor(J=new q0,Q=new q0,$=new q0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new q0){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(f8(J,W.x,Z.x,K.x),f8(J,W.y,Z.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class D$ extends nJ{constructor(J=new v,Q=new v,$=new v){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new v){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(f8(J,W.x,Z.x,K.x),f8(J,W.y,Z.y,K.y),f8(J,W.z,Z.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class E6 extends nJ{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new q0){let $=Q,W=this.points,Z=(W.length-1)*J,K=Math.floor(Z),H=Z-K,Y=W[K===0?K:K-1],X=W[K],U=W[K>W.length-2?W.length-1:K+1],E=W[K>W.length-3?W.length-1:K+2];return $.set(OW(H,Y.x,X.x,U.x,E.x),OW(H,Y.y,X.y,U.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new q0().fromArray(W))}return this}}var JQ=Object.freeze({__proto__:null,ArcCurve:G$,CatmullRomCurve3:E$,CubicBezierCurve:U6,CubicBezierCurve3:q$,EllipseCurve:e8,LineCurve:G6,LineCurve3:F$,QuadraticBezierCurve:N6,QuadraticBezierCurve3:D$,SplineCurve:E6});class O$ extends nJ{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new JQ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),W=this.getCurveLengths(),Z=0;while(Z<W.length){if(W[Z]>=$){let K=W[Z]-$,H=this.curves[Z],Y=H.getLength(),X=Y===0?0:1-K/Y;return H.getPointAt(X,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,W=this.curves.length;$<W;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let W=0,Z=this.curves;W<Z.length;W++){let K=Z[W],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,Y=K.getPoints(H);for(let X=0;X<Y.length;X++){let U=Y[X];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(W.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let W=this.curves[Q];J.curves.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(new JQ[W.type]().fromJSON(W))}return this.cacheLengths=null,this}}class b7 extends O${constructor(J){super();if(this.type="Path",this.currentPoint=new q0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new G6(this.currentPoint.clone(),new q0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,W){let Z=new N6(this.currentPoint.clone(),new q0(J,Q),new q0($,W));return this.curves.push(Z),this.currentPoint.set($,W),this}bezierCurveTo(J,Q,$,W,Z,K){let H=new U6(this.currentPoint.clone(),new q0(J,Q),new q0($,W),new q0(Z,K));return this.curves.push(H),this.currentPoint.set(Z,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new E6(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,W,Z,K){let H=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+H,Q+Y,$,W,Z,K),this}absarc(J,Q,$,W,Z,K){return this.absellipse(J,Q,$,$,W,Z,K),this}ellipse(J,Q,$,W,Z,K,H,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Q+U,$,W,Z,K,H,Y),this}absellipse(J,Q,$,W,Z,K,H,Y){let X=new e8(J,Q,$,W,Z,K,H,Y);if(this.curves.length>0){let E=X.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class J7 extends b7{constructor(J){super(J);this.uuid=z8(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,W=this.holes.length;$<W;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let W=this.holes[Q];J.holes.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(new b7().fromJSON(W))}return this}}function XH(J,Q,$=2){let W=Q&&Q.length,Z=W?Q[0]*$:J.length,K=TZ(J,0,Z,$,!0),H=[];if(!K||K.next===K.prev)return H;let Y,X,U;if(W)K=qH(J,Q,K,$);if(J.length>80*$){Y=J[0],X=J[1];let E=Y,N=X;for(let G=$;G<Z;G+=$){let O=J[G],M=J[G+1];if(O<Y)Y=O;if(M<X)X=M;if(O>E)E=O;if(M>N)N=M}U=Math.max(E-Y,N-X),U=U!==0?32767/U:0}return x8(K,H,$,Y,X,U,0),H}function TZ(J,Q,$,W,Z){let K;if(Z===IH(J,Q,$,W)>0)for(let H=Q;H<$;H+=W)K=RW(H/W|0,J[H],J[H+1],K);else for(let H=$-W;H>=Q;H-=W)K=RW(H/W|0,J[H],J[H+1],K);if(K&&R8(K,K.next))p8(K),K=K.next;return K}function d9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,W;do if(W=!1,!$.steiner&&(R8($,$.next)||FJ($.prev,$,$.next)===0)){if(p8($),$=Q=$.prev,$===$.next)break;W=!0}else $=$.next;while(W||$!==Q);return Q}function x8(J,Q,$,W,Z,K,H){if(!J)return;if(!H&&K)MH(J,W,Z,K);let Y=J;while(J.prev!==J.next){let{prev:X,next:U}=J;if(K?GH(J,W,Z,K):UH(J)){Q.push(X.i,J.i,U.i),p8(J),J=U.next,Y=U.next;continue}if(J=U,J===Y){if(!H)x8(d9(J),Q,$,W,Z,K,1);else if(H===1)J=NH(d9(J),Q),x8(J,Q,$,W,Z,K,2);else if(H===2)EH(J,Q,$,W,Z,K);break}}}function UH(J){let Q=J.prev,$=J,W=J.next;if(FJ(Q,$,W)>=0)return!1;let Z=Q.x,K=$.x,H=W.x,Y=Q.y,X=$.y,U=W.y,E=Math.min(Z,K,H),N=Math.min(Y,X,U),G=Math.max(Z,K,H),O=Math.max(Y,X,U),M=W.next;while(M!==Q){if(M.x>=E&&M.x<=G&&M.y>=N&&M.y<=O&&y8(Z,Y,K,X,H,U,M.x,M.y)&&FJ(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function GH(J,Q,$,W){let Z=J.prev,K=J,H=J.next;if(FJ(Z,K,H)>=0)return!1;let Y=Z.x,X=K.x,U=H.x,E=Z.y,N=K.y,G=H.y,O=Math.min(Y,X,U),M=Math.min(E,N,G),I=Math.max(Y,X,U),F=Math.max(E,N,G),q=QQ(O,M,Q,$,W),z=QQ(I,F,Q,$,W),B=J.prevZ,L=J.nextZ;while(B&&B.z>=q&&L&&L.z<=z){if(B.x>=O&&B.x<=I&&B.y>=M&&B.y<=F&&B!==Z&&B!==H&&y8(Y,E,X,N,U,G,B.x,B.y)&&FJ(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,L.x>=O&&L.x<=I&&L.y>=M&&L.y<=F&&L!==Z&&L!==H&&y8(Y,E,X,N,U,G,L.x,L.y)&&FJ(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(B&&B.z>=q){if(B.x>=O&&B.x<=I&&B.y>=M&&B.y<=F&&B!==Z&&B!==H&&y8(Y,E,X,N,U,G,B.x,B.y)&&FJ(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(L&&L.z<=z){if(L.x>=O&&L.x<=I&&L.y>=M&&L.y<=F&&L!==Z&&L!==H&&y8(Y,E,X,N,U,G,L.x,L.y)&&FJ(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function NH(J,Q){let $=J;do{let W=$.prev,Z=$.next.next;if(!R8(W,Z)&&jZ(W,$,$.next,Z)&&g8(W,Z)&&g8(Z,W))Q.push(W.i,$.i,Z.i),p8($),p8($.next),$=J=Z;$=$.next}while($!==J);return d9($)}function EH(J,Q,$,W,Z,K){let H=J;do{let Y=H.next.next;while(Y!==H.prev){if(H.i!==Y.i&&VH(H,Y)){let X=yZ(H,Y);H=d9(H,H.next),X=d9(X,X.next),x8(H,Q,$,W,Z,K,0),x8(X,Q,$,W,Z,K,0);return}Y=Y.next}H=H.next}while(H!==J)}function qH(J,Q,$,W){let Z=[];for(let K=0,H=Q.length;K<H;K++){let Y=Q[K]*W,X=K<H-1?Q[K+1]*W:J.length,U=TZ(J,Y,X,W,!1);if(U===U.next)U.steiner=!0;Z.push(LH(U))}Z.sort(FH);for(let K=0;K<Z.length;K++)$=DH(Z[K],$);return $}function FH(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let W=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=W-Z}}return $}function DH(J,Q){let $=OH(J,Q);if(!$)return Q;let W=yZ($,J);return d9(W,W.next),d9($,$.next)}function OH(J,Q){let $=Q,W=J.x,Z=J.y,K=-1/0,H;if(R8(J,$))return $;do{if(R8(J,$.next))return $.next;else if(Z<=$.y&&Z>=$.next.y&&$.next.y!==$.y){let N=$.x+(Z-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=W&&N>K){if(K=N,H=$.x<$.next.x?$:$.next,N===W)return H}}$=$.next}while($!==Q);if(!H)return null;let Y=H,X=H.x,U=H.y,E=1/0;$=H;do{if(W>=$.x&&$.x>=X&&W!==$.x&&SZ(Z<U?W:K,Z,X,U,Z<U?K:W,Z,$.x,$.y)){let N=Math.abs(Z-$.y)/(W-$.x);if(g8($,J)&&(N<E||N===E&&($.x>H.x||$.x===H.x&&RH(H,$))))H=$,E=N}$=$.next}while($!==Y);return H}function RH(J,Q){return FJ(J.prev,J,Q.prev)<0&&FJ(Q.next,J,J.next)<0}function MH(J,Q,$,W){let Z=J;do{if(Z.z===0)Z.z=QQ(Z.x,Z.y,Q,$,W);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,kH(Z)}function kH(J){let Q,$=1;do{let W=J,Z;J=null;let K=null;Q=0;while(W){Q++;let H=W,Y=0;for(let U=0;U<$;U++)if(Y++,H=H.nextZ,!H)break;let X=$;while(Y>0||X>0&&H){if(Y!==0&&(X===0||!H||W.z<=H.z))Z=W,W=W.nextZ,Y--;else Z=H,H=H.nextZ,X--;if(K)K.nextZ=Z;else J=Z;Z.prevZ=K,K=Z}W=H}K.nextZ=null,$*=2}while(Q>1);return J}function QQ(J,Q,$,W,Z){return J=(J-$)*Z|0,Q=(Q-W)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function LH(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function SZ(J,Q,$,W,Z,K,H,Y){return(Z-H)*(Q-Y)>=(J-H)*(K-Y)&&(J-H)*(W-Y)>=($-H)*(Q-Y)&&($-H)*(K-Y)>=(Z-H)*(W-Y)}function y8(J,Q,$,W,Z,K,H,Y){return!(J===H&&Q===Y)&&SZ(J,Q,$,W,Z,K,H,Y)}function VH(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!BH(J,Q)&&(g8(J,Q)&&g8(Q,J)&&zH(J,Q)&&(FJ(J.prev,J,Q.prev)||FJ(J,Q.prev,Q))||R8(J,Q)&&FJ(J.prev,J,J.next)>0&&FJ(Q.prev,Q,Q.next)>0)}function FJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function R8(J,Q){return J.x===Q.x&&J.y===Q.y}function jZ(J,Q,$,W){let Z=S7(FJ(J,Q,$)),K=S7(FJ(J,Q,W)),H=S7(FJ($,W,J)),Y=S7(FJ($,W,Q));if(Z!==K&&H!==Y)return!0;if(Z===0&&T7(J,$,Q))return!0;if(K===0&&T7(J,W,Q))return!0;if(H===0&&T7($,J,W))return!0;if(Y===0&&T7($,Q,W))return!0;return!1}function T7(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function S7(J){return J>0?1:J<0?-1:0}function BH(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&jZ($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function g8(J,Q){return FJ(J.prev,J,J.next)<0?FJ(J,Q,J.next)>=0&&FJ(J,J.prev,Q)>=0:FJ(J,Q,J.prev)<0||FJ(J,J.next,Q)<0}function zH(J,Q){let $=J,W=!1,Z=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&Z<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)W=!W;$=$.next}while($!==J);return W}function yZ(J,Q){let $=$Q(J.i,J.x,J.y),W=$Q(Q.i,Q.x,Q.y),Z=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,W.next=$,$.prev=W,K.next=W,W.prev=K,W}function RW(J,Q,$,W){let Z=$Q(J,Q,$);if(!W)Z.prev=Z,Z.next=Z;else Z.next=W.next,Z.prev=W,W.next.prev=Z,W.next=Z;return Z}function p8(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function $Q(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function IH(J,Q,$,W){let Z=0;for(let K=Q,H=$-W;K<$;K+=W)Z+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return Z}class vZ{static triangulate(J,Q,$=2){return XH(J,Q,$)}}class m9{static area(J){let Q=J.length,$=0;for(let W=Q-1,Z=0;Z<Q;W=Z++)$+=J[W].x*J[Z].y-J[Z].x*J[W].y;return $*0.5}static isClockWise(J){return m9.area(J)<0}static triangulateShape(J,Q){let $=[],W=[],Z=[];MW(J),kW($,J);let K=J.length;Q.forEach(MW);for(let Y=0;Y<Q.length;Y++)W.push(K),K+=Q[Y].length,kW($,Q[Y]);let H=vZ.triangulate($,W);for(let Y=0;Y<H.length;Y+=3)Z.push(H.slice(Y,Y+3));return Z}}function MW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function kW(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class Q7 extends hJ{constructor(J=new J7([new q0(0.5,0.5),new q0(-0.5,0.5),new q0(-0.5,-0.5),new q0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,W=[],Z=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H];K(X)}this.setAttribute("position",new GJ(W,3)),this.setAttribute("uv",new GJ(Z,2)),this.computeVertexNormals();function K(H){let Y=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,G=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,O=Q.bevelSize!==void 0?Q.bevelSize:G-0.1,M=Q.bevelOffset!==void 0?Q.bevelOffset:0,I=Q.bevelSegments!==void 0?Q.bevelSegments:3,F=Q.extrudePath,q=Q.UVGenerator!==void 0?Q.UVGenerator:AH,z,B=!1,L,_,P,D;if(F){z=F.getSpacedPoints(U),B=!0,N=!1;let t=F.isCatmullRomCurve3?F.closed:!1;L=F.computeFrenetFrames(U,t),_=new v,P=new v,D=new v}if(!N)I=0,G=0,O=0,M=0;let V=H.extractPoints(X),w=V.shape,f=V.holes;if(!m9.isClockWise(w)){w=w.reverse();for(let t=0,K0=f.length;t<K0;t++){let X0=f[t];if(m9.isClockWise(X0))f[t]=X0.reverse()}}function p(t){let z0=t[0];for(let V0=1;V0<=t.length;V0++){let f0=V0%t.length,T0=t[f0],s0=T0.x-z0.x,o0=T0.y-z0.y,WJ=s0*s0+o0*o0,y=Math.max(Math.abs(T0.x),Math.abs(T0.y),Math.abs(z0.x),Math.abs(z0.y)),LJ=0.000000000000000000010000000000000001*y*y;if(WJ<=LJ){t.splice(f0,1),V0--;continue}z0=T0}}p(w),f.forEach(p);let r=f.length,C=w;for(let t=0;t<r;t++){let K0=f[t];w=w.concat(K0)}function c(t,K0,X0){if(!K0)g0("ExtrudeGeometry: vec does not exist");return t.clone().addScaledVector(K0,X0)}let n=w.length;function x(t,K0,X0){let z0,V0,f0,T0=t.x-K0.x,s0=t.y-K0.y,o0=X0.x-t.x,WJ=X0.y-t.y,y=T0*T0+s0*s0,LJ=T0*WJ-s0*o0;if(Math.abs(LJ)>Number.EPSILON){let d0=Math.sqrt(y),OJ=Math.sqrt(o0*o0+WJ*WJ),D0=K0.x-s0/d0,HJ=K0.y+T0/d0,h0=X0.x-WJ/OJ,p0=X0.y+o0/OJ,VJ=((h0-D0)*WJ-(p0-HJ)*o0)/(T0*WJ-s0*o0);z0=D0+T0*VJ-t.x,V0=HJ+s0*VJ-t.y;let A=z0*z0+V0*V0;if(A<=2)return new q0(z0,V0);else f0=Math.sqrt(A/2)}else{let d0=!1;if(T0>Number.EPSILON){if(o0>Number.EPSILON)d0=!0}else if(T0<-Number.EPSILON){if(o0<-Number.EPSILON)d0=!0}else if(Math.sign(s0)===Math.sign(WJ))d0=!0;if(d0)z0=-s0,V0=T0,f0=Math.sqrt(y);else z0=T0,V0=s0,f0=Math.sqrt(y/2)}return new q0(z0/f0,V0/f0)}let Z0=[];for(let t=0,K0=C.length,X0=K0-1,z0=t+1;t<K0;t++,X0++,z0++){if(X0===K0)X0=0;if(z0===K0)z0=0;Z0[t]=x(C[t],C[X0],C[z0])}let d=[],a,Q0=Z0.concat();for(let t=0,K0=r;t<K0;t++){let X0=f[t];a=[];for(let z0=0,V0=X0.length,f0=V0-1,T0=z0+1;z0<V0;z0++,f0++,T0++){if(f0===V0)f0=0;if(T0===V0)T0=0;a[z0]=x(X0[z0],X0[f0],X0[T0])}d.push(a),Q0=Q0.concat(a)}let B0;if(I===0)B0=m9.triangulateShape(C,f);else{let t=[],K0=[];for(let X0=0;X0<I;X0++){let z0=X0/I,V0=G*Math.cos(z0*Math.PI/2),f0=O*Math.sin(z0*Math.PI/2)+M;for(let T0=0,s0=C.length;T0<s0;T0++){let o0=c(C[T0],Z0[T0],f0);if(L0(o0.x,o0.y,-V0),z0===0)t.push(o0)}for(let T0=0,s0=r;T0<s0;T0++){let o0=f[T0];a=d[T0];let WJ=[];for(let y=0,LJ=o0.length;y<LJ;y++){let d0=c(o0[y],a[y],f0);if(L0(d0.x,d0.y,-V0),z0===0)WJ.push(d0)}if(z0===0)K0.push(WJ)}}B0=m9.triangulateShape(t,K0)}let i=B0.length,$0=O+M;for(let t=0;t<n;t++){let K0=N?c(w[t],Q0[t],$0):w[t];if(!B)L0(K0.x,K0.y,0);else P.copy(L.normals[0]).multiplyScalar(K0.x),_.copy(L.binormals[0]).multiplyScalar(K0.y),D.copy(z[0]).add(P).add(_),L0(D.x,D.y,D.z)}for(let t=1;t<=U;t++)for(let K0=0;K0<n;K0++){let X0=N?c(w[K0],Q0[K0],$0):w[K0];if(!B)L0(X0.x,X0.y,E/U*t);else P.copy(L.normals[t]).multiplyScalar(X0.x),_.copy(L.binormals[t]).multiplyScalar(X0.y),D.copy(z[t]).add(P).add(_),L0(D.x,D.y,D.z)}for(let t=I-1;t>=0;t--){let K0=t/I,X0=G*Math.cos(K0*Math.PI/2),z0=O*Math.sin(K0*Math.PI/2)+M;for(let V0=0,f0=C.length;V0<f0;V0++){let T0=c(C[V0],Z0[V0],z0);L0(T0.x,T0.y,E+X0)}for(let V0=0,f0=f.length;V0<f0;V0++){let T0=f[V0];a=d[V0];for(let s0=0,o0=T0.length;s0<o0;s0++){let WJ=c(T0[s0],a[s0],z0);if(!B)L0(WJ.x,WJ.y,E+X0);else L0(WJ.x,WJ.y+z[U-1].y,z[U-1].x+X0)}}}I0(),j0();function I0(){let t=W.length/3;if(N){let K0=0,X0=n*K0;for(let z0=0;z0<i;z0++){let V0=B0[z0];QJ(V0[2]+X0,V0[1]+X0,V0[0]+X0)}K0=U+I*2,X0=n*K0;for(let z0=0;z0<i;z0++){let V0=B0[z0];QJ(V0[0]+X0,V0[1]+X0,V0[2]+X0)}}else{for(let K0=0;K0<i;K0++){let X0=B0[K0];QJ(X0[2],X0[1],X0[0])}for(let K0=0;K0<i;K0++){let X0=B0[K0];QJ(X0[0]+n*U,X0[1]+n*U,X0[2]+n*U)}}$.addGroup(t,W.length/3-t,0)}function j0(){let t=W.length/3,K0=0;y0(C,K0),K0+=C.length;for(let X0=0,z0=f.length;X0<z0;X0++){let V0=f[X0];y0(V0,K0),K0+=V0.length}$.addGroup(t,W.length/3-t,1)}function y0(t,K0){let X0=t.length;while(--X0>=0){let z0=X0,V0=X0-1;if(V0<0)V0=t.length-1;for(let f0=0,T0=U+I*2;f0<T0;f0++){let s0=n*f0,o0=n*(f0+1),WJ=K0+z0+s0,y=K0+V0+s0,LJ=K0+V0+o0,d0=K0+z0+o0;c0(WJ,y,LJ,d0)}}}function L0(t,K0,X0){Y.push(t),Y.push(K0),Y.push(X0)}function QJ(t,K0,X0){b0(t),b0(K0),b0(X0);let z0=W.length/3,V0=q.generateTopUV($,W,z0-3,z0-2,z0-1);JJ(V0[0]),JJ(V0[1]),JJ(V0[2])}function c0(t,K0,X0,z0){b0(t),b0(K0),b0(z0),b0(K0),b0(X0),b0(z0);let V0=W.length/3,f0=q.generateSideWallUV($,W,V0-6,V0-3,V0-2,V0-1);JJ(f0[0]),JJ(f0[1]),JJ(f0[3]),JJ(f0[1]),JJ(f0[2]),JJ(f0[3])}function b0(t){W.push(Y[t*3+0]),W.push(Y[t*3+1]),W.push(Y[t*3+2])}function JJ(t){Z.push(t.x),Z.push(t.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return _H(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let H=Q[J.shapes[Z]];$.push(H)}let W=J.options.extrudePath;if(W!==void 0)J.options.extrudePath=new JQ[W.type]().fromJSON(W);return new Q7($,J.options)}}var AH={generateTopUV:function(J,Q,$,W,Z){let K=Q[$*3],H=Q[$*3+1],Y=Q[W*3],X=Q[W*3+1],U=Q[Z*3],E=Q[Z*3+1];return[new q0(K,H),new q0(Y,X),new q0(U,E)]},generateSideWallUV:function(J,Q,$,W,Z,K){let H=Q[$*3],Y=Q[$*3+1],X=Q[$*3+2],U=Q[W*3],E=Q[W*3+1],N=Q[W*3+2],G=Q[Z*3],O=Q[Z*3+1],M=Q[Z*3+2],I=Q[K*3],F=Q[K*3+1],q=Q[K*3+2];if(Math.abs(Y-E)<Math.abs(H-U))return[new q0(H,1-X),new q0(U,1-N),new q0(G,1-M),new q0(I,1-q)];else return[new q0(Y,1-X),new q0(E,1-N),new q0(O,1-M),new q0(F,1-q)]}};function _H(J,Q,$){if($.shapes=[],Array.isArray(J))for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.shapes.push(K.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class $7 extends X6{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,W=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(W,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new $7(J.radius,J.detail)}}class a9 extends hJ{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),Y=Math.floor(W),X=H+1,U=Y+1,E=J/H,N=Q/Y,G=[],O=[],M=[],I=[];for(let F=0;F<U;F++){let q=F*N-K;for(let z=0;z<X;z++){let B=z*E-Z;O.push(B,-q,0),M.push(0,0,1),I.push(z/H),I.push(1-F/Y)}}for(let F=0;F<Y;F++)for(let q=0;q<H;q++){let z=q+X*F,B=q+X*(F+1),L=q+1+X*(F+1),_=q+1+X*F;G.push(z,B,_),G.push(B,L,_)}this.setIndex(G),this.setAttribute("position",new GJ(O,3)),this.setAttribute("normal",new GJ(M,3)),this.setAttribute("uv",new GJ(I,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a9(J.width,J.height,J.widthSegments,J.heightSegments)}}class W7 extends hJ{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(K+H,Math.PI),X=0,U=[],E=new v,N=new v,G=[],O=[],M=[],I=[];for(let F=0;F<=$;F++){let q=[],z=F/$,B=K+z*H,L=J*Math.cos(B),_=Math.sqrt(J*J-L*L),P=0;if(F===0&&K===0)P=0.5/Q;else if(F===$&&Y===Math.PI)P=-0.5/Q;for(let D=0;D<=Q;D++){let V=D/Q,w=W+V*Z;E.x=-_*Math.cos(w),E.y=L,E.z=_*Math.sin(w),O.push(E.x,E.y,E.z),N.copy(E).normalize(),M.push(N.x,N.y,N.z),I.push(V+P,1-z),q.push(X++)}U.push(q)}for(let F=0;F<$;F++)for(let q=0;q<Q;q++){let z=U[F][q+1],B=U[F][q],L=U[F+1][q],_=U[F+1][q+1];if(F!==0||K>0)G.push(z,B,_);if(F!==$-1||Y<Math.PI)G.push(B,L,_)}this.setIndex(G),this.setAttribute("position",new GJ(O,3)),this.setAttribute("normal",new GJ(M,3)),this.setAttribute("uv",new GJ(I,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class Z7 extends hJ{constructor(J=1,Q=0.4,$=12,W=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:Z,thetaStart:K,thetaLength:H},$=Math.floor($),W=Math.floor(W);let Y=[],X=[],U=[],E=[],N=new v,G=new v,O=new v;for(let M=0;M<=$;M++){let I=K+M/$*H;for(let F=0;F<=W;F++){let q=F/W*Z;G.x=(J+Q*Math.cos(I))*Math.cos(q),G.y=(J+Q*Math.cos(I))*Math.sin(q),G.z=Q*Math.sin(I),X.push(G.x,G.y,G.z),N.x=J*Math.cos(q),N.y=J*Math.sin(q),O.subVectors(G,N).normalize(),U.push(O.x,O.y,O.z),E.push(F/W),E.push(M/$)}}for(let M=1;M<=$;M++)for(let I=1;I<=W;I++){let F=(W+1)*M+I-1,q=(W+1)*(M-1)+I-1,z=(W+1)*(M-1)+I,B=(W+1)*M+I;Y.push(F,q,B),Y.push(q,z,B)}this.setIndex(Y),this.setAttribute("position",new GJ(X,3)),this.setAttribute("normal",new GJ(U,3)),this.setAttribute("uv",new GJ(E,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Z7(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function r9(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(LW(Z))if(Z.isRenderTargetTexture)x0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(LW(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function vJ(J){let Q={};for(let $=0;$<J.length;$++){let W=r9(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function LW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function PH(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function R$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return e0.workingColorSpace}var fZ={clone:r9,merge:vJ},CH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class eJ extends o9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CH,this.fragmentShader=wH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=r9(J.uniforms),this.uniformsGroups=PH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new i0().setHex(W.value);break;case"v2":this.uniforms[$].value=new q0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new v().fromArray(W.value);break;case"v4":this.uniforms[$].value=new DJ().fromArray(W.value);break;case"m3":this.uniforms[$].value=new m0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new KJ().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class M$ extends eJ{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class q6 extends o9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new D9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class k$ extends o9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class L$ extends o9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function E8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function j7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class t9{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];$:{J:{let K;Q:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break J}K=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(W=Z,Z=Q[--$-1],J>=Z)break J}K=$,$=0;break Q}break $}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class V$ extends t9{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],Y=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*$-Q;break;case 2402:K=1,Y=$+W[1]-W[0];break;default:K=J-1,Y=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,E=this._offsetNext,N=this._weightPrev,G=this._weightNext,O=($-Q)/(W-Q),M=O*O,I=M*O,F=-N*I+2*N*M-N*O,q=(1+N)*I+(-1.5-2*N)*M+(-0.5+N)*O+1,z=(-1-G)*I+(1.5+G)*M+0.5*O,B=G*I-G*M;for(let L=0;L!==H;++L)Z[L]=F*K[U+L]+q*K[X+L]+z*K[Y+L]+B*K[E+L];return Z}}class B$ extends t9{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Q)/(W-Q),E=1-U;for(let N=0;N!==H;++N)Z[N]=K[X+N]*E+K[Y+N]*U;return Z}}class z$ extends t9{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class I$ extends t9{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,E=this.outTangents;if(!U||!E){let O=($-Q)/(W-Q),M=1-O;for(let I=0;I!==H;++I)Z[I]=K[X+I]*M+K[Y+I]*O;return Z}let N=H*2,G=J-1;for(let O=0;O!==H;++O){let M=K[X+O],I=K[Y+O],F=G*N+O*2,q=E[F],z=E[F+1],B=J*N+O*2,L=U[B],_=U[B+1],P=SH($,Q,q,L,W);Z[O]=hZ(P,M,z,_,I)}return Z}}function hZ(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function TH(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function SH(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=hZ(K,Q,$,W,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=TH(K,Q,$,W,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class sJ{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=E8(Q,this.TimeBufferType),this.values=E8($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:E8(J.times,Array),values:E8(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(j7(J.settings))$.settings={inTangents:E8(J.settings.inTangents,Array),outTangents:E8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new z$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new B$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new V$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new I$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return x0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(j7(this.settings))VW(this.settings.inTangents,J),VW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(j7(this.settings))BW(this.settings.inTangents,J),BW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)g0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)g0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){g0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){g0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(W!==void 0){if(jK(W))for(let H=0,Y=W.length;H!==Y;++H){let X=W[H];if(isNaN(X)){g0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!W){let E=H*$,N=E-$,G=E+$;for(let O=0;O!==$;++O){let M=Q[E+O];if(M!==Q[N+O]||M!==Q[G+O]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let E=H*$,N=K*$;for(let G=0;G!==$;++G)Q[N+G]=Q[E+G]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,Y=K*$,X=0;X!==$;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,j7(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function VW(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function BW(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}sJ.prototype.ValueTypeName="";sJ.prototype.TimeBufferType=Float32Array;sJ.prototype.ValueBufferType=Float32Array;sJ.prototype.DefaultInterpolation=2301;class e9 extends sJ{constructor(J,Q,$){super(J,Q,$)}}e9.prototype.ValueTypeName="bool";e9.prototype.ValueBufferType=Array;e9.prototype.DefaultInterpolation=2300;e9.prototype.InterpolantFactoryMethodLinear=void 0;e9.prototype.InterpolantFactoryMethodSmooth=void 0;class A$ extends sJ{constructor(J,Q,$,W){super(J,Q,$,W)}}A$.prototype.ValueTypeName="color";class _$ extends sJ{constructor(J,Q,$,W){super(J,Q,$,W)}}_$.prototype.ValueTypeName="number";class P$ extends t9{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=($-Q)/(W-Q),X=J*H;for(let U=X+H;X!==U;X+=4)k9.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class F6 extends sJ{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new P$(this.times,this.values,this.getValueSize(),J)}}F6.prototype.ValueTypeName="quaternion";F6.prototype.InterpolantFactoryMethodSmooth=void 0;class J8 extends sJ{constructor(J,Q,$){super(J,Q,$)}}J8.prototype.ValueTypeName="string";J8.prototype.ValueBufferType=Array;J8.prototype.DefaultInterpolation=2300;J8.prototype.InterpolantFactoryMethodLinear=void 0;J8.prototype.InterpolantFactoryMethodSmooth=void 0;class C$ extends sJ{constructor(J,Q,$,W){super(J,Q,$,W)}}C$.prototype.ValueTypeName="vector";class w${constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,E){return X.push(U,E),this},this.removeHandler=function(U){let E=X.indexOf(U);if(E!==-1)X.splice(E,2);return this},this.getHandler=function(U){for(let E=0,N=X.length;E<N;E+=2){let G=X[E],O=X[E+1];if(G.global)G.lastIndex=0;if(G.test(U))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var bZ=new w$;class T${constructor(J){if(this.manager=J!==void 0?J:bZ,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}T$.DEFAULT_MATERIAL_NAME="__DEFAULT";class D6 extends kJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class O6 extends D6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var e6=new KJ,zW=new v,IW=new v;class S${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new KJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new l9,this._frameExtents=new q0(1,1),this._viewportCount=1,this._viewports=[new DJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;zW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(zW),IW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(IW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){e6.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(e6,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,Y=W?W.x/Z.x:0,X=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(e6)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var y7=new v,v7=new k9,J9=new v;class R6 extends kJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new KJ,this.projectionMatrix=new KJ,this.projectionMatrixInverse=new KJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(y7,v7,J9),J9.x===1&&J9.y===1&&J9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(y7,v7,J9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(y7,v7,J9),J9.x===1&&J9.y===1&&J9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(y7,v7,J9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var _9=new v,AW=new q0,_W=new q0;class bJ extends R6{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=f7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(w6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return f7*2*Math.atan(Math.tan(w6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){_9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(_9.x,_9.y).multiplyScalar(-J/_9.z),_9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(_9.x,_9.y).multiplyScalar(-J/_9.z)}getViewSize(J,Q){return this.getViewBounds(J,AW,_W),Q.subVectors(_W,AW)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(w6*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*W/Y,Q-=K.offsetY*$/X,W*=K.width/Y,$*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class M6 extends R6{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class xZ extends S${constructor(){super(new M6(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class k6 extends D6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kJ.DEFAULT_UP),this.updateMatrix(),this.target=new kJ,this.shadow=new xZ}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var q8=-90,F8=1;class K7 extends kJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new bJ(q8,F8,J,Q);W.layers=this.layers,this.add(W);let Z=new bJ(q8,F8,J,Q);Z.layers=this.layers,this.add(Z);let K=new bJ(q8,F8,J,Q);K.layers=this.layers,this.add(K);let H=new bJ(q8,F8,J,Q);H.layers=this.layers,this.add(H);let Y=new bJ(q8,F8,J,Q);Y.layers=this.layers,this.add(Y);let X=new bJ(q8,F8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,E=J.getRenderTarget(),N=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let M=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let I=!1;if(J.isWebGLRenderer===!0)I=J.state.buffers.depth.getReversed();else I=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=M,J.setRenderTarget($,5,W),I&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(E,N,G),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class j$ extends bJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var y$="\\[\\]\\.:\\/",jH=new RegExp("["+y$+"]","g"),v$="[^"+y$+"]",yH="[^"+y$.replace("\\.","")+"]",vH=/((?:WC+[\/:])*)/.source.replace("WC",v$),fH=/(WCOD+)?/.source.replace("WCOD",yH),hH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",v$),bH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",v$),xH=new RegExp("^"+vH+fH+hH+bH+"$"),gH=["material","materials","bones","map"];class gZ{constructor(J,Q,$){let W=$||YJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class YJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||YJ.parseTrackName(Q),this.node=YJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new YJ(J,Q,$);else return new YJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(jH,"")}static parseTrackName(J){let Q=xH.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(gH.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=$(H.children);if(Y)return Y}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=YJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){x0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){g0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){g0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){g0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){g0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){g0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[W];if(K===void 0){let X=Q.nodeName;g0("PropertyBinding: Trying to update property for track: "+X+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}YJ.Composite=gZ;YJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};YJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};YJ.prototype.GetterByBindingType=[YJ.prototype._getValue_direct,YJ.prototype._getValue_array,YJ.prototype._getValue_arrayElement,YJ.prototype._getValue_toArray];YJ.prototype.SetterByBindingTypeAndVersioning=[[YJ.prototype._setValue_direct,YJ.prototype._setValue_direct_setNeedsUpdate,YJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_array,YJ.prototype._setValue_array_setNeedsUpdate,YJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_arrayElement,YJ.prototype._setValue_arrayElement_setNeedsUpdate,YJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_fromArray,YJ.prototype._setValue_fromArray_setNeedsUpdate,YJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _N=new Float32Array(1);var PW=new KJ;class L6{constructor(J,Q,$=0,W=1/0){this.ray=new J6(J,Q),this.near=$,this.far=W,this.camera=null,this.layers=new i8,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else g0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return PW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(PW),this}intersectObject(J,Q=!0,$=[]){return WQ(J,this,$,Q),$.sort(CW),$}intersectObjects(J,Q=!0,$=[]){for(let W=0,Z=J.length;W<Z;W++)WQ(J[W],this,$,Q);return $.sort(CW),$}}function CW(J,Q){return J.distance-Q.distance}function WQ(J,Q,$,W){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&W===!0){let K=J.children;for(let H=0,Y=K.length;H<Y;H++)WQ(K[H],Q,$,!0)}}class pZ{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function f$(J,Q,$,W){let Z=pH(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function pH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)x0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function XK(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function mH(J){let Q=new WeakMap;function $(Y,X){let{array:U,usage:E}=Y,N=U.byteLength,G=J.createBuffer();J.bindBuffer(X,G),J.bufferData(X,U,E),Y.onUploadCallback();let O;if(U instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)O=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)O=J.SHORT;else if(U instanceof Uint32Array)O=J.UNSIGNED_INT;else if(U instanceof Int32Array)O=J.INT;else if(U instanceof Int8Array)O=J.BYTE;else if(U instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:G,type:O,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:N}}function W(Y,X,U){let{array:E,updateRanges:N}=X;if(J.bindBuffer(U,Y),N.length===0)J.bufferSubData(U,0,E);else{N.sort((O,M)=>O.start-M.start);let G=0;for(let O=1;O<N.length;O++){let M=N[G],I=N[O];if(I.start<=M.start+M.count+1)M.count=Math.max(M.count,I.start+I.count-M.start);else++G,N[G]=I}N.length=G+1;for(let O=0,M=N.length;O<M;O++){let I=N[O];J.bufferSubData(U,I.start*E.BYTES_PER_ELEMENT,E,I.start,I.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let E=Q.get(Y);if(!E||E.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,$(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var lH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dH=`#ifdef USE_ALPHAHASH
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
#endif`,uH=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cH=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nH=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sH=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iH=`#ifdef USE_AOMAP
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
#endif`,oH=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aH=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rH=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tH=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eH=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,QY=`#ifdef USE_IRIDESCENCE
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
#endif`,$Y=`#ifdef USE_BUMPMAP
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
#endif`,WY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,KY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,XY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,GY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,NY=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,EY=`vec3 transformedNormal = objectNormal;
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
#endif`,qY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RY="gl_FragColor = linearToOutputTexel( gl_FragColor );",MY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kY=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,LY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,VY=`#ifdef USE_ENVMAP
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
#endif`,BY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zY=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,IY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,AY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_Y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CY=`#ifdef USE_GRADIENTMAP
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
}`,wY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jY=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,yY=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xY=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,gY=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pY=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mY=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lY=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dY=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,uY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rY=`#if defined( USE_POINTS_UV )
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
#endif`,tY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QX=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$X=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WX=`#ifdef USE_MORPHTARGETS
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
#endif`,ZX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,HX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,YX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,GX=`#ifdef USE_NORMALMAP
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
#endif`,NX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,RX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zX=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,IX=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,AX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,_X=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,PX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CX=`#ifdef USE_SKINNING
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
#endif`,wX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TX=`#ifdef USE_SKINNING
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
#endif`,SX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fX=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hX=`#ifdef USE_TRANSMISSION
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
#endif`,bX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,xX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,gX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,pX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lX=`uniform sampler2D t2D;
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
}`,dX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uX=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sX=`#include <common>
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
}`,iX=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,oX=`#define DISTANCE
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
}`,aX=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eX=`uniform float scale;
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
}`,JU=`uniform vec3 diffuse;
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
}`,QU=`#include <common>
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
}`,$U=`uniform vec3 diffuse;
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
}`,WU=`#define LAMBERT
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
}`,ZU=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,KU=`#define MATCAP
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
}`,HU=`#define MATCAP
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
}`,YU=`#define NORMAL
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
}`,XU=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,UU=`#define PHONG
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
}`,GU=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,NU=`#define STANDARD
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
}`,EU=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,qU=`#define TOON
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
}`,FU=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,DU=`uniform float size;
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
}`,OU=`uniform vec3 diffuse;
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
}`,RU=`#include <common>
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
}`,MU=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,kU=`uniform float rotation;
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
}`,LU=`uniform vec3 diffuse;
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
}`,n0={alphahash_fragment:lH,alphahash_pars_fragment:dH,alphamap_fragment:uH,alphamap_pars_fragment:cH,alphatest_fragment:nH,alphatest_pars_fragment:sH,aomap_fragment:iH,aomap_pars_fragment:oH,batching_pars_vertex:aH,batching_vertex:rH,begin_vertex:tH,beginnormal_vertex:eH,bsdfs:JY,iridescence_fragment:QY,bumpmap_pars_fragment:$Y,clipping_planes_fragment:WY,clipping_planes_pars_fragment:ZY,clipping_planes_pars_vertex:KY,clipping_planes_vertex:HY,color_fragment:YY,color_pars_fragment:XY,color_pars_vertex:UY,color_vertex:GY,common:NY,defaultnormal_vertex:EY,displacementmap_pars_vertex:qY,displacementmap_vertex:FY,emissivemap_fragment:DY,emissivemap_pars_fragment:OY,colorspace_fragment:RY,colorspace_pars_fragment:MY,envmap_fragment:kY,envmap_common_pars_fragment:LY,envmap_pars_fragment:VY,envmap_pars_vertex:BY,envmap_physical_pars_fragment:yY,envmap_vertex:zY,fog_vertex:IY,fog_pars_vertex:AY,fog_fragment:_Y,fog_pars_fragment:PY,gradientmap_pars_fragment:CY,lightmap_pars_fragment:wY,lights_lambert_fragment:TY,lights_lambert_pars_fragment:SY,lights_pars_begin:jY,lights_toon_fragment:vY,lights_toon_pars_fragment:fY,lights_phong_fragment:hY,lights_phong_pars_fragment:bY,lights_physical_fragment:xY,lights_physical_pars_fragment:gY,lights_fragment_begin:pY,lights_fragment_maps:mY,lights_fragment_end:lY,lightprobes_pars_fragment:dY,logdepthbuf_fragment:uY,logdepthbuf_pars_fragment:cY,logdepthbuf_pars_vertex:nY,logdepthbuf_vertex:sY,map_fragment:iY,map_pars_fragment:oY,map_particle_fragment:aY,map_particle_pars_fragment:rY,metalnessmap_fragment:tY,metalnessmap_pars_fragment:eY,morphinstance_vertex:JX,morphcolor_vertex:QX,morphnormal_vertex:$X,morphtarget_pars_vertex:WX,morphtarget_vertex:ZX,normal_fragment_begin:KX,normal_fragment_maps:HX,normal_pars_fragment:YX,normal_pars_vertex:XX,normal_vertex:UX,normalmap_pars_fragment:GX,clearcoat_normal_fragment_begin:NX,clearcoat_normal_fragment_maps:EX,clearcoat_pars_fragment:qX,iridescence_pars_fragment:FX,opaque_fragment:DX,packing:OX,premultiplied_alpha_fragment:RX,project_vertex:MX,dithering_fragment:kX,dithering_pars_fragment:LX,roughnessmap_fragment:VX,roughnessmap_pars_fragment:BX,shadowmap_pars_fragment:zX,shadowmap_pars_vertex:IX,shadowmap_vertex:AX,shadowmask_pars_fragment:_X,skinbase_vertex:PX,skinning_pars_vertex:CX,skinning_vertex:wX,skinnormal_vertex:TX,specularmap_fragment:SX,specularmap_pars_fragment:jX,tonemapping_fragment:yX,tonemapping_pars_fragment:vX,transmission_fragment:fX,transmission_pars_fragment:hX,uv_pars_fragment:bX,uv_pars_vertex:xX,uv_vertex:gX,worldpos_vertex:pX,background_vert:mX,background_frag:lX,backgroundCube_vert:dX,backgroundCube_frag:uX,cube_vert:cX,cube_frag:nX,depth_vert:sX,depth_frag:iX,distance_vert:oX,distance_frag:aX,equirect_vert:rX,equirect_frag:tX,linedashed_vert:eX,linedashed_frag:JU,meshbasic_vert:QU,meshbasic_frag:$U,meshlambert_vert:WU,meshlambert_frag:ZU,meshmatcap_vert:KU,meshmatcap_frag:HU,meshnormal_vert:YU,meshnormal_frag:XU,meshphong_vert:UU,meshphong_frag:GU,meshphysical_vert:NU,meshphysical_frag:EU,meshtoon_vert:qU,meshtoon_frag:FU,points_vert:DU,points_frag:OU,shadow_vert:RU,shadow_frag:MU,sprite_vert:kU,sprite_frag:LU},O0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new q0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new q0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},H9={basic:{uniforms:vJ([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:n0.meshbasic_vert,fragmentShader:n0.meshbasic_frag},lambert:{uniforms:vJ([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new i0(0)},envMapIntensity:{value:1}}]),vertexShader:n0.meshlambert_vert,fragmentShader:n0.meshlambert_frag},phong:{uniforms:vJ([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:n0.meshphong_vert,fragmentShader:n0.meshphong_frag},standard:{uniforms:vJ([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag},toon:{uniforms:vJ([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new i0(0)}}]),vertexShader:n0.meshtoon_vert,fragmentShader:n0.meshtoon_frag},matcap:{uniforms:vJ([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:n0.meshmatcap_vert,fragmentShader:n0.meshmatcap_frag},points:{uniforms:vJ([O0.points,O0.fog]),vertexShader:n0.points_vert,fragmentShader:n0.points_frag},dashed:{uniforms:vJ([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:n0.linedashed_vert,fragmentShader:n0.linedashed_frag},depth:{uniforms:vJ([O0.common,O0.displacementmap]),vertexShader:n0.depth_vert,fragmentShader:n0.depth_frag},normal:{uniforms:vJ([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:n0.meshnormal_vert,fragmentShader:n0.meshnormal_frag},sprite:{uniforms:vJ([O0.sprite,O0.fog]),vertexShader:n0.sprite_vert,fragmentShader:n0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:n0.background_vert,fragmentShader:n0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:n0.backgroundCube_vert,fragmentShader:n0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:n0.cube_vert,fragmentShader:n0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:n0.equirect_vert,fragmentShader:n0.equirect_frag},distance:{uniforms:vJ([O0.common,O0.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:n0.distance_vert,fragmentShader:n0.distance_frag},shadow:{uniforms:vJ([O0.lights,O0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:n0.shadow_vert,fragmentShader:n0.shadow_frag}};H9.physical={uniforms:vJ([H9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new q0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new m0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new q0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new q0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag};var V6={r:0,b:0,g:0},VU=new KJ,UK=new m0;UK.set(-1,0,0,0,1,0,0,0,1);function BU(J,Q,$,W,Z,K){let H=new i0(0),Y=Z===!0?0:1,X,U,E=null,N=0,G=null;function O(z){let B=z.isScene===!0?z.background:null;if(B&&B.isTexture){let L=z.backgroundBlurriness>0;B=Q.get(B,L)}return B}function M(z){let B=!1,L=O(z);if(L===null)F(H,Y);else if(L&&L.isColor)F(L,1),B=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(_==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||B)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function I(z,B){let L=O(B);if(L&&L.isCubeTexture){if(U===void 0)U=new pJ(new y9(1,1,1),new eJ({name:"BackgroundCubeMaterial",uniforms:r9(H9.backgroundCube.uniforms),vertexShader:H9.backgroundCube.vertexShader,fragmentShader:H9.backgroundCube.fragmentShader,side:yJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(_,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=L,U.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(VU.makeRotationFromEuler(B.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(UK);if(U.material.toneMapped=e0.getTransfer(L.colorSpace)!==NJ,E!==L||N!==L.version||G!==J.toneMapping)U.material.needsUpdate=!0,E=L,N=L.version,G=J.toneMapping;U.layers.enableAll(),z.unshift(U,U.geometry,U.material,0,0,null)}else if(L&&L.isTexture){if(X===void 0)X=new pJ(new a9(2,2),new eJ({name:"BackgroundMaterial",uniforms:r9(H9.background.uniforms),vertexShader:H9.background.vertexShader,fragmentShader:H9.background.fragmentShader,side:k8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(X);if(X.material.uniforms.t2D.value=L,X.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,X.material.toneMapped=e0.getTransfer(L.colorSpace)!==NJ,L.matrixAutoUpdate===!0)L.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(L.matrix),E!==L||N!==L.version||G!==J.toneMapping)X.material.needsUpdate=!0,E=L,N=L.version,G=J.toneMapping;X.layers.enableAll(),z.unshift(X,X.geometry,X.material,0,0,null)}}function F(z,B){z.getRGB(V6,R$(J)),$.buffers.color.setClear(V6.r,V6.g,V6.b,B,K)}function q(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(z,B=1){H.set(z),Y=B,F(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(z){Y=z,F(H,Y)},render:M,addToRenderList:I,dispose:q}}function zU(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=G(null),K=Z,H=!1;function Y(S,p,r,C,c){let n=!1,x=N(S,C,r,p);if(K!==x)K=x,U(K.object);if(n=O(S,C,r,c),n)M(S,C,r,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(n||H){if(H=!1,L(S,p,r,C),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(S){return J.bindVertexArray(S)}function E(S){return J.deleteVertexArray(S)}function N(S,p,r,C){let c=C.wireframe===!0,n=W[p.id];if(n===void 0)n={},W[p.id]=n;let x=S.isInstancedMesh===!0?S.id:0,Z0=n[x];if(Z0===void 0)Z0={},n[x]=Z0;let d=Z0[r.id];if(d===void 0)d={},Z0[r.id]=d;let a=d[c];if(a===void 0)a=G(X()),d[c]=a;return a}function G(S){let p=[],r=[],C=[];for(let c=0;c<$;c++)p[c]=0,r[c]=0,C[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:r,attributeDivisors:C,object:S,attributes:{},index:null}}function O(S,p,r,C){let c=K.attributes,n=p.attributes,x=0,Z0=r.getAttributes();for(let d in Z0)if(Z0[d].location>=0){let Q0=c[d],B0=n[d];if(B0===void 0){if(d==="instanceMatrix"&&S.instanceMatrix)B0=S.instanceMatrix;if(d==="instanceColor"&&S.instanceColor)B0=S.instanceColor}if(Q0===void 0)return!0;if(Q0.attribute!==B0)return!0;if(B0&&Q0.data!==B0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==C)return!0;return!1}function M(S,p,r,C){let c={},n=p.attributes,x=0,Z0=r.getAttributes();for(let d in Z0)if(Z0[d].location>=0){let Q0=n[d];if(Q0===void 0){if(d==="instanceMatrix"&&S.instanceMatrix)Q0=S.instanceMatrix;if(d==="instanceColor"&&S.instanceColor)Q0=S.instanceColor}let B0={};if(B0.attribute=Q0,Q0&&Q0.data)B0.data=Q0.data;c[d]=B0,x++}K.attributes=c,K.attributesNum=x,K.index=C}function I(){let S=K.newAttributes;for(let p=0,r=S.length;p<r;p++)S[p]=0}function F(S){q(S,0)}function q(S,p){let{newAttributes:r,enabledAttributes:C,attributeDivisors:c}=K;if(r[S]=1,C[S]===0)J.enableVertexAttribArray(S),C[S]=1;if(c[S]!==p)J.vertexAttribDivisor(S,p),c[S]=p}function z(){let{newAttributes:S,enabledAttributes:p}=K;for(let r=0,C=p.length;r<C;r++)if(p[r]!==S[r])J.disableVertexAttribArray(r),p[r]=0}function B(S,p,r,C,c,n,x){if(x===!0)J.vertexAttribIPointer(S,p,r,c,n);else J.vertexAttribPointer(S,p,r,C,c,n)}function L(S,p,r,C){I();let c=C.attributes,n=r.getAttributes(),x=p.defaultAttributeValues;for(let Z0 in n){let d=n[Z0];if(d.location>=0){let a=c[Z0];if(a===void 0){if(Z0==="instanceMatrix"&&S.instanceMatrix)a=S.instanceMatrix;if(Z0==="instanceColor"&&S.instanceColor)a=S.instanceColor}if(a!==void 0){let{normalized:Q0,itemSize:B0}=a,i=Q.get(a);if(i===void 0)continue;let{buffer:$0,type:I0,bytesPerElement:j0}=i,y0=I0===J.INT||I0===J.UNSIGNED_INT||a.gpuType===DQ;if(a.isInterleavedBufferAttribute){let L0=a.data,QJ=L0.isInterleavedBuffer===!0?L0.stride:L0.itemSize,c0=a.offset;if(L0.isInstancedInterleavedBuffer||L0.isInstancedBufferAttribute){for(let b0=0;b0<d.locationSize;b0++)q(d.location+b0,L0.meshPerAttribute);if(S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=L0.meshPerAttribute*L0.count}else for(let b0=0;b0<d.locationSize;b0++)F(d.location+b0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let b0=0;b0<d.locationSize;b0++)B(d.location+b0,B0/d.locationSize,I0,Q0,QJ*j0,(c0+B0/d.locationSize*b0)*j0,y0)}else{if(a.isInstancedBufferAttribute){for(let L0=0;L0<d.locationSize;L0++)q(d.location+L0,a.meshPerAttribute);if(S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=a.meshPerAttribute*a.count}else for(let L0=0;L0<d.locationSize;L0++)F(d.location+L0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let L0=0;L0<d.locationSize;L0++)B(d.location+L0,B0/d.locationSize,I0,Q0,B0*j0,B0/d.locationSize*L0*j0,y0)}}else if(x!==void 0){let Q0=x[Z0];if(Q0!==void 0)switch(Q0.length){case 2:J.vertexAttrib2fv(d.location,Q0);break;case 3:J.vertexAttrib3fv(d.location,Q0);break;case 4:J.vertexAttrib4fv(d.location,Q0);break;default:J.vertexAttrib1fv(d.location,Q0)}}}}z()}function _(){w();for(let S in W){let p=W[S];for(let r in p){let C=p[r];for(let c in C){let n=C[c];for(let x in n)E(n[x].object),delete n[x];delete C[c]}}delete W[S]}}function P(S){if(W[S.id]===void 0)return;let p=W[S.id];for(let r in p){let C=p[r];for(let c in C){let n=C[c];for(let x in n)E(n[x].object),delete n[x];delete C[c]}}delete W[S.id]}function D(S){for(let p in W){let r=W[p];for(let C in r){let c=r[C];if(c[S.id]===void 0)continue;let n=c[S.id];for(let x in n)E(n[x].object),delete n[x];delete c[S.id]}}}function V(S){for(let p in W){let r=W[p],C=S.isInstancedMesh===!0?S.id:0,c=r[C];if(c===void 0)continue;for(let n in c){let x=c[n];for(let Z0 in x)E(x[Z0].object),delete x[Z0];delete c[n]}if(delete r[C],Object.keys(r).length===0)delete W[p]}}function w(){if(f(),H=!0,K===Z)return;K=Z,U(K.object)}function f(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:w,resetDefaultState:f,dispose:_,releaseStatesOfGeometry:P,releaseStatesOfObject:V,releaseStatesOfProgram:D,initAttributes:I,enableAttribute:F,disableUnusedAttributes:z}}function IU(J,Q,$){let W;function Z(X){W=X}function K(X,U){J.drawArrays(W,X,U),$.update(U,W,1)}function H(X,U,E){if(E===0)return;J.drawArraysInstanced(W,X,U,E),$.update(U,W,E)}function Y(X,U,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,X,0,U,0,E);let G=0;for(let O=0;O<E;O++)G+=U[O];$.update(G,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function AU(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let D=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(D){if(D!==R9&&W.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(D){let V=D===Z9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(D!==tJ&&D!==O9&&!V&&W.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(D){if(D==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",E=X(U);if(E!==U)x0("WebGLRenderer:",U,"not supported, using",E,"instead."),U=E;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)x0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)x0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),q=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:G,reversedDepthBuffer:N,maxTextures:O,maxVertexTextures:M,maxTextureSize:I,maxCubemapSize:F,maxAttributes:q,maxVertexUniforms:z,maxVaryings:B,maxFragmentUniforms:L,maxSamples:_,samples:P}}function _U(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new Q9,Y=new m0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,G){let O=N.length!==0||G||W!==0||Z;return Z=G,W=N.length,O},this.beginShadows=function(){K=!0,E(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,G){$=E(N,G,0)},this.setState=function(N,G,O){let{clippingPlanes:M,clipIntersection:I,clipShadows:F}=N,q=J.get(N);if(!Z||M===null||M.length===0||K&&!F)if(K)E(null);else U();else{let z=K?0:W,B=z*4,L=q.clippingState||null;X.value=L,L=E(M,G,B,O);for(let _=0;_!==B;++_)L[_]=$[_];q.clippingState=L,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=z}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function E(N,G,O,M){let I=N!==null?N.length:0,F=null;if(I!==0){if(F=X.value,M!==!0||F===null){let q=O+I*4,z=G.matrixWorldInverse;if(Y.getNormalMatrix(z),F===null||F.length<q)F=new Float32Array(q);for(let B=0,L=O;B!==I;++B,L+=4)H.copy(N[B]).applyMatrix4(z,Y),H.normal.toArray(F,L),F[L+3]=H.constant}X.value=F,X.needsUpdate=!0}return Q.numPlanes=I,Q.numIntersection=0,F}}class I6 extends cJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new Z6(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new y9(5,5,5),Z=new eJ({name:"CubemapFromEquirect",uniforms:r9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:yJ,blending:u9});Z.uniforms.tEquirect.value=Q;let K=new pJ(W,Z),H=Q.minFilter;if(Q.minFilter===w9)Q.minFilter=uJ;return new K7(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}var mZ=256,PU=3,CU=20,GK=256,NK=16,wU=3,TU=new v,SU=new i0;class z6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new K7(1,10,null),this._boxMesh=new pJ(new y9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=TU}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:E,autoClearColor:N,autoClearDepth:G,autoClearStencil:O}=Y,M=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,M===null)J.background=Y.getClearColor(SU);let I=new K7($,W,U);if(I.position.copy(H),I.update(Y,J),Y.autoClear=E,Y.autoClearColor=N,Y.autoClearDepth=G,Y.autoClearStencil=O,J.background=M,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=uZ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=dZ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(mZ,CZ(J))}_fromTexture(J,Q){if(J.mapping===u8||J.mapping===V8)this._setSize(J.image.length===0?mZ:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=lZ(J,!1,!1),$=Math.log2(J)-PU;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=lZ(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===u8||J.mapping===V8){if(this._cubemapMaterial===null)this._cubemapMaterial=uZ();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=dZ();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=jU(),this._integrationMaterial=yU();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/NK);for(let K=0;K<=$;K++){let H=z6.lodToRoughness(K,$);if(K>$-wU)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(GK*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=vU();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._renderCube(J,0,$),W.envMap.value=J.texture,this._renderCube(Z,0,$)}}function lZ(J,Q,$){return new I6(J,{minFilter:w9,generateMipmaps:Q,type:Z9,colorSpace:tQ,depthBuffer:$})}function U7(J,Q,$){return new eJ({name:J,uniforms:Q,vertexShader:n0.cube_vert,fragmentShader:$,side:yJ,blending:u9,depthTest:!1,depthWrite:!1})}function jU(){return U7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${GK}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yU(){return U7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:NK}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vU(){return U7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CU}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function dZ(){return U7("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function uZ(){return U7("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fU(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(G,O=!1){if(G===null||G===void 0)return null;if(O)return H(G);return K(G)}function K(G){if(G&&G.isTexture){let O=G.mapping;if(O===x7||O===g7)if(Q.has(G)){let M=Q.get(G).texture;return Y(M,G.mapping)}else{let M=G.image;if(M&&M.height>0){let I=new I6(M.height);return I.fromEquirectangularTexture(J,G),Q.set(G,I),G.addEventListener("dispose",U),Y(I.texture,G.mapping)}else return null}}return G}function H(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let O=G.mapping,M=O===x7||O===g7,I=O===u8||O===V8;if(M||I){let F=$.get(G),q=F!==void 0?F.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==q){if(W===null)W=new z6(J);return F=M?W.fromEquirectangular(G,F):W.fromCubemap(G,F),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),F.texture}else if(F!==void 0)return F.texture;else{let z=G.image;if(M&&z&&z.height>0||I&&z&&X(z)){if(W===null)W=new z6(J);return F=M?W.fromEquirectangular(G):W.fromCubemap(G),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),G.addEventListener("dispose",E),F.texture}else return null}}}return G}function Y(G,O){if(O===x7)G.mapping=u8;else if(O===g7)G.mapping=V8;return G}function X(G){let O=0,M=6;for(let I=0;I<M;I++)if(G[I]!==void 0)O++;return O===M}function U(G){let O=G.target;O.removeEventListener("dispose",U);let M=Q.get(O);if(M!==void 0)Q.delete(O),M.dispose()}function E(G){let O=G.target;O.removeEventListener("dispose",E);let M=$.get(O);if(M!==void 0)$.delete(O),M.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:N}}function hU(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)v8("WebGLRenderer: "+W+" extension not supported.");return Z}}}function bU(J,Q,$,W){let Z={},K=new WeakMap,H=new FinalizationRegistry((M)=>delete Z[M]);function Y(M){X(M.target)}function X(M){if(M.index!==null)Q.remove(M.index);for(let F in M.attributes)Q.remove(M.attributes[F]);M.removeEventListener("dispose",Y),delete Z[M.id],H.unregister(M);let I=K.get(M);if(I)Q.remove(I),K.delete(M);if(W.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0)delete M._maxInstanceCount;$.memory.geometries--}function U(M,I){if(Z[I.id]!==void 0)return I;return I.addEventListener("dispose",Y),Z[I.id]=new WeakRef(I),H.register(I,I.id,I),$.memory.geometries++,I}function E(M){let I=M.attributes;for(let F in I)Q.update(I[F],J.ARRAY_BUFFER)}function N(M){let I=M.index,F=M.attributes.position,q=0;if(F===void 0)return;let z=I!==null?I.array.length:F.array.length/3-1,L=new(F.count>=65535?e7:t7)(Math.ceil(z/3)*6,1),_=L.array;if(I!==null){let D=I.array;q=I.version;for(let V=0,w=0;V<z;V+=3){let f=D[V+0],S=D[V+1],p=D[V+2];_[w++]=f,_[w++]=S,_[w++]=S,_[w++]=p,_[w++]=p,_[w++]=f}}else{q=F.version;for(let D=0,V=0;D<z;D+=3){let w=D+0,f=D+1,S=D+2;_[V++]=w,_[V++]=f,_[V++]=f,_[V++]=S,_[V++]=S,_[V++]=w}}L.version=q;let P=K.get(M);if(P)Q.remove(P);K.set(M,L)}function G(M){let I=K.get(M);if(I){let F=M.index;if(F!==null){if(I.version<F.version)N(M)}}else N(M);return K.get(M)}function O(){for(let M in Z){let I=Z[M].deref();if(I!==void 0)X(I)}}return{get:U,update:E,getWireframeAttribute:G,dispose:O}}function xU(J,Q,$){let W;function Z(N){W=N}let K,H;function Y(N){K=N.type,H=N.bytesPerElement}function X(N,G){J.drawElements(W,G,K,N*H),$.update(G,W,1)}function U(N,G,O){if(O===0)return;J.drawElementsInstanced(W,G,K,N*H,O),$.update(G,W,O)}function E(N,G,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,G,0,K,N,0,O);let I=0;for(let F=0;F<O;F++)I+=G[F];$.update(I,W,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=E}function gU(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(K/3);break;case J.LINES:$.lines+=Y*(K/2);break;case J.LINE_STRIP:$.lines+=Y*(K-1);break;case J.LINE_LOOP:$.lines+=Y*K;break;case J.POINTS:$.points+=Y*K;break;default:g0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function pU(J,Q,$){let W=new WeakMap,Z=new DJ;function K(H,Y,X){let U=H.morphTargetInfluences,E=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=E!==void 0?E.length:0,G=W.get(Y);if(G===void 0||G.count!==N){let w=function(){D.dispose(),W.delete(Y),Y.removeEventListener("dispose",w)};if(G!==void 0)G.texture.dispose();let O=Y.morphAttributes.position!==void 0,M=Y.morphAttributes.normal!==void 0,I=Y.morphAttributes.color!==void 0,F=Y.morphAttributes.position||[],q=Y.morphAttributes.normal||[],z=Y.morphAttributes.color||[],B=0;if(O===!0)B=1;if(M===!0)B=2;if(I===!0)B=3;let L=Y.attributes.position.count*B,_=1;if(L>Q.maxTextureSize)_=Math.ceil(L/Q.maxTextureSize),L=Q.maxTextureSize;let P=new Float32Array(L*_*4*N),D=new a7(P,L,_,N);D.type=O9,D.needsUpdate=!0;let V=B*4;for(let f=0;f<N;f++){let S=F[f],p=q[f],r=z[f],C=L*_*4*f;for(let c=0;c<S.count;c++){let n=c*V;if(O===!0)Z.fromBufferAttribute(S,c),P[C+n+0]=Z.x,P[C+n+1]=Z.y,P[C+n+2]=Z.z,P[C+n+3]=0;if(M===!0)Z.fromBufferAttribute(p,c),P[C+n+4]=Z.x,P[C+n+5]=Z.y,P[C+n+6]=Z.z,P[C+n+7]=0;if(I===!0)Z.fromBufferAttribute(r,c),P[C+n+8]=Z.x,P[C+n+9]=Z.y,P[C+n+10]=Z.z,P[C+n+11]=r.itemSize===4?Z.w:1}}G={count:N,texture:D,size:new q0(L,_)},W.set(Y,G),Y.addEventListener("dispose",w)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let O=0;for(let I=0;I<U.length;I++)O+=U[I];let M=Y.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",M),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:K}}function mU(J,Q,$,W,Z){let K=new WeakMap;function H(U){let E=Z.render.frame,N=U.geometry,G=Q.get(U,N);if(K.get(G)!==E)Q.update(G),K.set(G,E);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==E){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,E)}}if(U.isSkinnedMesh){let O=U.skeleton;if(K.get(O)!==E)O.update(),K.set(O,E)}return G}function Y(){K=new WeakMap}function X(U){let E=U.target;if(E.removeEventListener("dispose",X),W.releaseStatesOfObject(E),$.remove(E.instanceMatrix),E.instanceColor!==null)$.remove(E.instanceColor)}return{update:H,dispose:Y}}var lU={[UQ]:"LINEAR_TONE_MAPPING",[GQ]:"REINHARD_TONE_MAPPING",[NQ]:"CINEON_TONE_MAPPING",[d8]:"ACES_FILMIC_TONE_MAPPING",[qQ]:"AGX_TONE_MAPPING",[FQ]:"NEUTRAL_TONE_MAPPING",[EQ]:"CUSTOM_TONE_MAPPING"};function dU(J,Q,$,W,Z,K){let H=new cJ(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,E=new hJ;E.setAttribute("position",new GJ([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new GJ([0,2,0,0,2,0],2));let N=new M$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),G=new pJ(E,N),O=new M6(-1,1,1,-1,0,1),M=null,I=null,F=!1,q,z=null,B=[],L=!1;this.setSize=function(_,P){if(H.setSize(_,P),Y!==null)Y.setSize(_,P);if(X!==null)X.setSize(_,P);for(let D=0;D<B.length;D++){let V=B[D];if(V.setSize)V.setSize(_,P)}},this.setEffects=function(_){B=_,L=B.length>0&&B[0].isRenderPass===!0;let{width:P,height:D}=H;if(B.length>0&&Y===null)Y=new cJ(P,D,{type:Z9,depthBuffer:!1,stencilBuffer:!1}),X=new cJ(P,D,{type:Z9,depthBuffer:!1,stencilBuffer:!1});let V=Z===!0&&B.some((w)=>w.needsDepthTexture===!0);if(V!==(H.depthTexture!==null)){if(V===!0&&U===null){if(U=new j9(P,D),K===!0)U.format=S9,U.type=c9}H.dispose(),H.depthTexture=V?U:null,H.resolveDepthBuffer=V,H.storeMultisampledDepthBuffer=V}for(let w=0;w<B.length;w++){let f=B[w];if(f.setSize)f.setSize(P,D);if(V&&f.needsDepthTexture===!0&&f.setDepthTexture)f.setDepthTexture(U)}},this.begin=function(_,P){if(F)return!1;if(_.toneMapping===W9&&B.length===0)return!1;if(z=P,P!==null){let{width:D,height:V}=P;if(H.width!==D||H.height!==V)this.setSize(D,V)}if(L===!1)_.setRenderTarget(H);return q=_.toneMapping,_.toneMapping=W9,!0},this.hasRenderPass=function(){return L},this.end=function(_,P){_.toneMapping=q,F=!0;let D=H,V=Y;for(let w=0;w<B.length;w++){let f=B[w];if(f.enabled===!1)continue;if(f.render(_,V,D,P),f.needsSwap!==!1)D=V,V=V===Y?X:Y}if(M!==_.outputColorSpace||I!==_.toneMapping){if(M=_.outputColorSpace,I=_.toneMapping,N.defines={},e0.getTransfer(M)===NJ)N.defines.SRGB_TRANSFER="";let w=lU[I];if(w)N.defines[w]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(z),_.render(G,O),z=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();E.dispose(),N.dispose()}}var EK=new CJ,qK=new j9(1,1),FK=new H6(1),DK=new a7,OK=new U$,RK=new Z6,cZ=[],nZ=[],sZ=new Float32Array(16),iZ=new Float32Array(9),oZ=new Float32Array(4);function A8(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=cZ[Z];if(K===void 0)K=new Float32Array(Z),cZ[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=$,J[H].toArray(K,Y)}return K}function BJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function zJ(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function A6(J,Q){let $=nZ[Q];if($===void 0)$=new Int32Array(Q),nZ[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function uU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function cU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(BJ($,Q))return;J.uniform2fv(this.addr,Q),zJ($,Q)}}function nU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(BJ($,Q))return;J.uniform3fv(this.addr,Q),zJ($,Q)}}function sU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(BJ($,Q))return;J.uniform4fv(this.addr,Q),zJ($,Q)}}function iU(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(BJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),zJ($,Q)}else{if(BJ($,W))return;oZ.set(W),J.uniformMatrix2fv(this.addr,!1,oZ),zJ($,W)}}function oU(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(BJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),zJ($,Q)}else{if(BJ($,W))return;iZ.set(W),J.uniformMatrix3fv(this.addr,!1,iZ),zJ($,W)}}function aU(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(BJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),zJ($,Q)}else{if(BJ($,W))return;sZ.set(W),J.uniformMatrix4fv(this.addr,!1,sZ),zJ($,W)}}function rU(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function tU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(BJ($,Q))return;J.uniform2iv(this.addr,Q),zJ($,Q)}}function eU(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(BJ($,Q))return;J.uniform3iv(this.addr,Q),zJ($,Q)}}function JG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(BJ($,Q))return;J.uniform4iv(this.addr,Q),zJ($,Q)}}function QG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function $G(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(BJ($,Q))return;J.uniform2uiv(this.addr,Q),zJ($,Q)}}function WG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(BJ($,Q))return;J.uniform3uiv(this.addr,Q),zJ($,Q)}}function ZG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(BJ($,Q))return;J.uniform4uiv(this.addr,Q),zJ($,Q)}}function _6(J){if(J.version===0)J.compareFunction=$$,J.needsUpdate=!0;return J}function KG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=_6(qK);else K=EK;$.setTexture2D(Q||K,Z)}function HG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||OK,Z)}function YG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=_6(FK);else K=RK;$.setTextureCube(Q||K,Z)}function XG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||DK,Z)}function UG(J){switch(J){case 5126:return uU;case 35664:return cU;case 35665:return nU;case 35666:return sU;case 35674:return iU;case 35675:return oU;case 35676:return aU;case 5124:case 35670:return rU;case 35667:case 35671:return tU;case 35668:case 35672:return eU;case 35669:case 35673:return JG;case 5125:return QG;case 36294:return $G;case 36295:return WG;case 36296:return ZG;case 35678:case 36198:case 36298:case 36306:case 35682:return KG;case 35679:case 36299:case 36307:return HG;case 35680:case 36300:case 36308:case 36293:return YG;case 36289:case 36303:case 36311:case 36292:return XG}}function GG(J,Q){J.uniform1fv(this.addr,Q)}function NG(J,Q){let $=A8(Q,this.size,2);J.uniform2fv(this.addr,$)}function EG(J,Q){let $=A8(Q,this.size,3);J.uniform3fv(this.addr,$)}function qG(J,Q){let $=A8(Q,this.size,4);J.uniform4fv(this.addr,$)}function FG(J,Q){let $=A8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function DG(J,Q){let $=A8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function OG(J,Q){let $=A8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function RG(J,Q){J.uniform1iv(this.addr,Q)}function MG(J,Q){J.uniform2iv(this.addr,Q)}function kG(J,Q){J.uniform3iv(this.addr,Q)}function LG(J,Q){J.uniform4iv(this.addr,Q)}function VG(J,Q){J.uniform1uiv(this.addr,Q)}function BG(J,Q){J.uniform2uiv(this.addr,Q)}function zG(J,Q){J.uniform3uiv(this.addr,Q)}function IG(J,Q){J.uniform4uiv(this.addr,Q)}function AG(J,Q,$){let W=this.cache,Z=Q.length,K=A6($,Z);if(!BJ(W,K))J.uniform1iv(this.addr,K),zJ(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=_6(qK);else H=EK;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||H,K[Y])}function _G(J,Q,$){let W=this.cache,Z=Q.length,K=A6($,Z);if(!BJ(W,K))J.uniform1iv(this.addr,K),zJ(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||OK,K[H])}function PG(J,Q,$){let W=this.cache,Z=Q.length,K=A6($,Z);if(!BJ(W,K))J.uniform1iv(this.addr,K),zJ(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=_6(FK);else H=RK;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||H,K[Y])}function CG(J,Q,$){let W=this.cache,Z=Q.length,K=A6($,Z);if(!BJ(W,K))J.uniform1iv(this.addr,K),zJ(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||DK,K[H])}function wG(J){switch(J){case 5126:return GG;case 35664:return NG;case 35665:return EG;case 35666:return qG;case 35674:return FG;case 35675:return DG;case 35676:return OG;case 5124:case 35670:return RG;case 35667:case 35671:return MG;case 35668:case 35672:return kG;case 35669:case 35673:return LG;case 5125:return VG;case 36294:return BG;case 36295:return zG;case 36296:return IG;case 35678:case 36198:case 36298:case 36306:case 35682:return AG;case 35679:case 36299:case 36307:return _G;case 35680:case 36300:case 36308:case 36293:return PG;case 36289:case 36303:case 36311:case 36292:return CG}}class MK{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=UG(Q.type)}}class kK{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=wG(Q.type)}}class LK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var h$=/(\w+)(\])?(\[|\.)?/g;function aZ(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function TG(J,Q,$){let W=J.name,Z=W.length;h$.lastIndex=0;while(!0){let K=h$.exec(W),H=h$.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){aZ($,U===void 0?new MK(Y,J,Q):new kK(Y,J,Q));break}else{let N=$.map[Y];if(N===void 0)N=new LK(Y),aZ($,N);$=N}}}class X7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);TG(H,Y,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function rZ(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var SG=37297,jG=0;function yG(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let Y=H+1;W.push(`${Y===Q?">":" "} ${Y}: ${$[H]}`)}return W.join(`
`)}var tZ=new m0;function vG(J){e0._getMatrix(tZ,e0.workingColorSpace,J);let Q=`mat3( ${tZ.elements.map(($)=>$.toFixed(4))} )`;switch(e0.getTransfer(J)){case eQ:return[Q,"LinearTransferOETF"];case NJ:return[Q,"sRGBTransferOETF"];default:return x0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function eZ(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+yG(J.getShaderSource(Q),Y)}else return K}function fG(J,Q){let $=vG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hG={[UQ]:"Linear",[GQ]:"Reinhard",[NQ]:"Cineon",[d8]:"ACESFilmic",[qQ]:"AgX",[FQ]:"Neutral",[EQ]:"Custom"};function bG(J,Q){let $=hG[Q];if($===void 0)return x0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var B6=new v;function xG(){e0.getLuminanceCoefficients(B6);let J=B6.x.toFixed(4),Q=B6.y.toFixed(4),$=B6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function gG(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Y7).join(`
`)}function pG(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function mG(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return $}function Y7(J){return J!==""}function JK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function QK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var lG=/^[ \t]*#include +<([\w\d./]+)>/gm;function x$(J){return J.replace(lG,dG)}function dG(J,Q){let $=n0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return x$($)}var uG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $K(J){return J.replace(uG,cG)}function cG(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function WK(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var nG={[m8]:"SHADOWMAP_TYPE_PCF",[M8]:"SHADOWMAP_TYPE_VSM"};function sG(J){return nG[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iG={[V8]:"ENVMAP_MODE_REFRACTION"};function oG(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return iG[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aG={[HZ]:"ENVMAP_BLENDING_MULTIPLY",[YZ]:"ENVMAP_BLENDING_MIX",[XZ]:"ENVMAP_BLENDING_ADD"};function rG(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return aG[J.combine]||"ENVMAP_BLENDING_NONE"}function tG(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=sG($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=oG($),N=rG($),G=gG($),O=pG(K),M=Z.createProgram(),I,F,q=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(I=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(Y7).join(`
`),I.length>0)I+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(Y7).join(`
`),F.length>0)F+=`
`}else I=[WK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Y7).join(`
`),F=[WK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+E:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==W9?"#define TONE_MAPPING":"",$.toneMapping!==W9?n0.tonemapping_pars_fragment:"",$.toneMapping!==W9?bG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",n0.colorspace_pars_fragment,fG("linearToOutputTexel",$.outputColorSpace),xG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(Y7).join(`
`);if(H=x$(H),H=JK(H,$),H=QK(H,$),Y=x$(Y),Y=JK(Y,$),Y=QK(Y,$),H=$K(H),Y=$K(Y),$.isRawShaderMaterial!==!0)q=`#version 300 es
`,I=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,F=["#define varying in",$.glslVersion===W$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===W$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let z=q+I+H,B=q+F+Y,L=rZ(Z,Z.VERTEX_SHADER,z),_=rZ(Z,Z.FRAGMENT_SHADER,B);if(Z.attachShader(M,L),Z.attachShader(M,_),$.index0AttributeName!==void 0)Z.bindAttribLocation(M,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(M,0,"position");Z.linkProgram(M);function P(f){if(J.debug.checkShaderErrors){let S=Z.getProgramInfoLog(M)||"",p=Z.getShaderInfoLog(L)||"",r=Z.getShaderInfoLog(_)||"",C=S.trim(),c=p.trim(),n=r.trim(),x=!0,Z0=!0;if(Z.getProgramParameter(M,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,M,L,_);else{let d=eZ(Z,L,"vertex"),a=eZ(Z,_,"fragment");g0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(M,Z.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+C+`
`+d+`
`+a)}else if(C!=="")x0("WebGLProgram: Program Info Log:",C);else if(c===""||n==="")Z0=!1;if(Z0)f.diagnostics={runnable:x,programLog:C,vertexShader:{log:c,prefix:I},fragmentShader:{log:n,prefix:F}}}Z.deleteShader(L),Z.deleteShader(_),D=new X7(Z,M),V=mG(Z,M)}let D;this.getUniforms=function(){if(D===void 0)P(this);return D};let V;this.getAttributes=function(){if(V===void 0)P(this);return V};let w=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=Z.getProgramParameter(M,SG);return w},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(M),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=jG++,this.cacheKey=Q,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=_,this}var eG=0;class VK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new BK(J),Q.set(J,$);return $}}class BK{constructor(J){this.id=eG++,this.code=J,this.usedTimes=0}}function JN(J){return J===n9||J===s7||J===i7}function QN(J,Q,$,W,Z,K){let H=new i8,Y=new VK,X=new Set,U=[],E=new Map,N=W.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(D){if(X.add(D),D===0)return"uv";return`uv${D}`}function M(D,V,w,f,S,p){let r=f.fog,C=S.geometry,c=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?f.environment:null,n=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,x=Q.get(D.envMap||c,n),Z0=G[D.type],d=W.precision;if(D.precision!==null){if(d=W.getMaxPrecision(D.precision),d!==D.precision)x0("WebGLProgram.getParameters:",D.precision,"not supported, using",d,"instead.")}let a=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q0=a!==void 0?a.length:0,B0=0;if(C.morphAttributes.position!==void 0)B0=1;if(C.morphAttributes.normal!==void 0)B0=2;if(C.morphAttributes.color!==void 0)B0=3;let i,$0,I0,j0;if(Z0){let M0=H9[Z0];i=M0.vertexShader,$0=M0.fragmentShader}else{i=D.vertexShader,$0=D.fragmentShader;let M0=Y.getVertexShaderStage(D),XJ=Y.getFragmentShaderStage(D);Y.update(D,M0,XJ),I0=M0.id,j0=XJ.id}let y0=J.getRenderTarget(),L0=J.state.buffers.depth.getReversed(),QJ=S.isInstancedMesh===!0,c0=S.isBatchedMesh===!0,b0=!!D.map,JJ=!!D.matcap,t=!!x,K0=t&&x.isPMREMTexture===!0,X0=!!D.aoMap,z0=!!D.lightMap,V0=!!D.bumpMap&&D.wireframe===!1,f0=!!D.normalMap,T0=!!D.displacementMap,s0=!!D.emissiveMap,o0=!!D.metalnessMap,WJ=!!D.roughnessMap,y=D.anisotropy>0,LJ=D.clearcoat>0,d0=D.diffuseRoughness>0,OJ=D.dispersion>0,D0=D.retroreflectivity>0,HJ=D.iridescence>0,h0=D.sheen>0,p0=D.transmission>0,VJ=y&&!!D.anisotropyMap,A=LJ&&!!D.clearcoatMap,R=LJ&&!!D.clearcoatNormalMap,h=LJ&&!!D.clearcoatRoughnessMap,J0=d0&&!!D.diffuseRoughnessMap,e=HJ&&!!D.iridescenceMap,Y0=HJ&&!!D.iridescenceThicknessMap,N0=h0&&!!D.sheenColorMap,l=h0&&!!D.sheenRoughnessMap,o=!!D.specularMap,U0=!!D.specularColorMap,T=!!D.specularIntensityMap,s=p0&&!!D.transmissionMap,u=p0&&!!D.thicknessMap,W0=!!D.gradientMap,H0=!!D.alphaMap,F0=D.alphaTest>0,S0=!!D.alphaHash,w0=!!D.extensions,R0=W9;if(D.toneMapped){if(y0===null||y0.isXRRenderTarget===!0)R0=J.toneMapping}let v0=K0?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,u0={shaderID:Z0,shaderType:D.type,shaderName:D.name,vertexShader:i,fragmentShader:$0,defines:D.defines,customVertexShaderID:I0,customFragmentShaderID:j0,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:d,batching:c0,batchingColor:c0&&S._colorsTexture!==null,instancing:QJ,instancingColor:QJ&&S.instanceColor!==null,instancingMorph:QJ&&S.morphTexture!==null,outputColorSpace:y0===null?J.outputColorSpace:y0.isXRRenderTarget===!0?y0.texture.colorSpace:e0.workingColorSpace,alphaToCoverage:!!D.alphaToCoverage,map:b0,matcap:JJ,envMap:t,envMapMode:t&&x.mapping,envMapPMREM:K0,envMapMaxLod:K0?v0.length-1:null,envMapSize:K0?v0[0].width:null,aoMap:X0,lightMap:z0,bumpMap:V0,normalMap:f0,displacementMap:T0,emissiveMap:s0,normalMapObjectSpace:f0&&D.normalMapType===MZ,normalMapTangentSpace:f0&&D.normalMapType===rQ,packedNormalMap:f0&&D.normalMapType===rQ&&JN(D.normalMap.format),metalnessMap:o0,roughnessMap:WJ,anisotropy:y,anisotropyMap:VJ,clearcoat:LJ,clearcoatMap:A,clearcoatNormalMap:R,clearcoatRoughnessMap:h,diffuseRoughness:d0,diffuseRoughnessMap:J0,dispersion:OJ,retroreflection:D0,iridescence:HJ,iridescenceMap:e,iridescenceThicknessMap:Y0,sheen:h0,sheenColorMap:N0,sheenRoughnessMap:l,specularMap:o,specularColorMap:U0,specularIntensityMap:T,transmission:p0,transmissionMap:s,thicknessMap:u,gradientMap:W0,opaque:D.transparent===!1&&D.blending===l8&&D.alphaToCoverage===!1,alphaMap:H0,alphaTest:F0,alphaHash:S0,combine:D.combine,mapUv:b0&&O(D.map.channel),aoMapUv:X0&&O(D.aoMap.channel),lightMapUv:z0&&O(D.lightMap.channel),bumpMapUv:V0&&O(D.bumpMap.channel),normalMapUv:f0&&O(D.normalMap.channel),displacementMapUv:T0&&O(D.displacementMap.channel),emissiveMapUv:s0&&O(D.emissiveMap.channel),metalnessMapUv:o0&&O(D.metalnessMap.channel),roughnessMapUv:WJ&&O(D.roughnessMap.channel),anisotropyMapUv:VJ&&O(D.anisotropyMap.channel),clearcoatMapUv:A&&O(D.clearcoatMap.channel),clearcoatNormalMapUv:R&&O(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:h&&O(D.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J0&&O(D.diffuseRoughnessMap.channel),iridescenceMapUv:e&&O(D.iridescenceMap.channel),iridescenceThicknessMapUv:Y0&&O(D.iridescenceThicknessMap.channel),sheenColorMapUv:N0&&O(D.sheenColorMap.channel),sheenRoughnessMapUv:l&&O(D.sheenRoughnessMap.channel),specularMapUv:o&&O(D.specularMap.channel),specularColorMapUv:U0&&O(D.specularColorMap.channel),specularIntensityMapUv:T&&O(D.specularIntensityMap.channel),transmissionMapUv:s&&O(D.transmissionMap.channel),thicknessMapUv:u&&O(D.thicknessMap.channel),alphaMapUv:H0&&O(D.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(f0||y),vertexNormals:!!C.attributes.normal,vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!C.attributes.uv&&(b0||H0),fog:!!r,useFog:D.fog===!0,fogExp2:!!r&&r.isFogExp2,flatShading:D.wireframe===!1&&(D.flatShading===!0||C.attributes.normal===void 0&&f0===!1&&(D.isMeshLambertMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isMeshPhysicalMaterial)),sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:L0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q0,morphTextureStride:B0,numSunLights:V.sun.length,numDirLights:V.directional.length,numPointLights:V.point.length,numSpotLights:V.spot.length,numSpotLightMaps:V.spotLightMap.length,numRectAreaLights:V.rectArea.length,numHemiLights:V.hemi.length,numSunLightShadows:V.sunShadowMap.length,numDirLightShadows:V.directionalShadowMap.length,numPointLightShadows:V.pointShadowMap.length,numSpotLightShadows:V.spotShadowMap.length,numSpotLightShadowsWithMaps:V.numSpotLightShadowsWithMaps,numLightProbes:V.numLightProbes,numLightProbeGrids:p.filter((M0)=>M0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:D.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:R0,decodeVideoTexture:b0&&D.map.isVideoTexture===!0&&e0.getTransfer(D.map.colorSpace)===NJ,decodeVideoTextureEmissive:s0&&D.emissiveMap.isVideoTexture===!0&&e0.getTransfer(D.emissiveMap.colorSpace)===NJ,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===dJ,flipSided:D.side===yJ,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:w0&&D.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(w0&&D.extensions.multiDraw===!0||c0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return u0.vertexUv1s=X.has(1),u0.vertexUv2s=X.has(2),u0.vertexUv3s=X.has(3),X.clear(),u0}function I(D){let V=[];if(D.shaderID)V.push(D.shaderID);else V.push(D.customVertexShaderID),V.push(D.customFragmentShaderID);if(D.defines!==void 0)for(let w in D.defines)V.push(w),V.push(D.defines[w]);if(D.isRawShaderMaterial===!1)F(V,D),q(V,D),V.push(J.outputColorSpace);return V.push(D.customProgramCacheKey),V.join()}function F(D,V){D.push(V.precision),D.push(V.outputColorSpace),D.push(V.envMapMode),D.push(V.envMapPMREM),D.push(V.envMapMaxLod),D.push(V.envMapSize),D.push(V.mapUv),D.push(V.alphaMapUv),D.push(V.lightMapUv),D.push(V.aoMapUv),D.push(V.bumpMapUv),D.push(V.normalMapUv),D.push(V.displacementMapUv),D.push(V.emissiveMapUv),D.push(V.metalnessMapUv),D.push(V.roughnessMapUv),D.push(V.anisotropyMapUv),D.push(V.clearcoatMapUv),D.push(V.clearcoatNormalMapUv),D.push(V.clearcoatRoughnessMapUv),D.push(V.diffuseRoughnessMapUv),D.push(V.iridescenceMapUv),D.push(V.iridescenceThicknessMapUv),D.push(V.sheenColorMapUv),D.push(V.sheenRoughnessMapUv),D.push(V.specularMapUv),D.push(V.specularColorMapUv),D.push(V.specularIntensityMapUv),D.push(V.transmissionMapUv),D.push(V.thicknessMapUv),D.push(V.combine),D.push(V.fogExp2),D.push(V.sizeAttenuation),D.push(V.morphTargetsCount),D.push(V.numSunLights),D.push(V.numDirLights),D.push(V.numPointLights),D.push(V.numSpotLights),D.push(V.numSpotLightMaps),D.push(V.numHemiLights),D.push(V.numRectAreaLights),D.push(V.numSunLightShadows),D.push(V.numDirLightShadows),D.push(V.numPointLightShadows),D.push(V.numSpotLightShadows),D.push(V.numSpotLightShadowsWithMaps),D.push(V.numLightProbes),D.push(V.numLightProbeGrids),D.push(V.shadowMapType),D.push(V.toneMapping),D.push(V.numClippingPlanes),D.push(V.numClipIntersection),D.push(V.depthPacking)}function q(D,V){if(H.disableAll(),V.instancing)H.enable(0);if(V.instancingColor)H.enable(1);if(V.instancingMorph)H.enable(2);if(V.matcap)H.enable(3);if(V.envMap)H.enable(4);if(V.normalMapObjectSpace)H.enable(5);if(V.normalMapTangentSpace)H.enable(6);if(V.clearcoat)H.enable(7);if(V.iridescence)H.enable(8);if(V.alphaTest)H.enable(9);if(V.vertexColors)H.enable(10);if(V.vertexAlphas)H.enable(11);if(V.vertexUv1s)H.enable(12);if(V.vertexUv2s)H.enable(13);if(V.vertexUv3s)H.enable(14);if(V.vertexTangents)H.enable(15);if(V.anisotropy)H.enable(16);if(V.alphaHash)H.enable(17);if(V.batching)H.enable(18);if(V.dispersion)H.enable(19);if(V.retroreflection)H.enable(24);if(V.diffuseRoughness)H.enable(25);if(V.batchingColor)H.enable(20);if(V.gradientMap)H.enable(21);if(V.packedNormalMap)H.enable(22);if(V.vertexNormals)H.enable(23);if(D.push(H.mask),H.disableAll(),V.fog)H.enable(0);if(V.useFog)H.enable(1);if(V.flatShading)H.enable(2);if(V.logarithmicDepthBuffer)H.enable(3);if(V.reversedDepthBuffer)H.enable(4);if(V.skinning)H.enable(5);if(V.morphTargets)H.enable(6);if(V.morphNormals)H.enable(7);if(V.morphColors)H.enable(8);if(V.premultipliedAlpha)H.enable(9);if(V.shadowMapEnabled)H.enable(10);if(V.doubleSided)H.enable(11);if(V.flipSided)H.enable(12);if(V.useDepthPacking)H.enable(13);if(V.dithering)H.enable(14);if(V.transmission)H.enable(15);if(V.sheen)H.enable(16);if(V.opaque)H.enable(17);if(V.pointsUvs)H.enable(18);if(V.decodeVideoTexture)H.enable(19);if(V.decodeVideoTextureEmissive)H.enable(20);if(V.alphaToCoverage)H.enable(21);if(V.numLightProbeGrids>0)H.enable(22);if(V.hasPositionAttribute)H.enable(23);D.push(H.mask)}function z(D){let V=G[D.type],w;if(V){let f=H9[V];w=fZ.clone(f.uniforms)}else w=D.uniforms;return w}function B(D,V){let w=E.get(V);if(w!==void 0)++w.usedTimes;else w=new tG(J,V,D,Z),U.push(w),E.set(V,w);return w}function L(D){if(--D.usedTimes===0){let V=U.indexOf(D);U[V]=U[U.length-1],U.pop(),E.delete(D.cacheKey),D.destroy()}}function _(D){Y.remove(D)}function P(){Y.dispose()}return{getParameters:M,getProgramCacheKey:I,getUniforms:z,acquireProgram:B,releaseProgram:L,releaseShaderCache:_,programs:U,dispose:P}}function $N(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function W(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function WN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function ZK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function KK(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(G){let O=0;if(G.isInstancedMesh)O+=2;if(G.isSkinnedMesh)O+=1;return O}function Y(G,O,M,I,F,q){let z=J[Q];if(z===void 0)z={id:G.id,object:G,geometry:O,material:M,materialVariant:H(G),groupOrder:I,renderOrder:G.renderOrder,z:F,group:q},J[Q]=z;else z.id=G.id,z.object=G,z.geometry=O,z.material=M,z.materialVariant=H(G),z.groupOrder=I,z.renderOrder=G.renderOrder,z.z=F,z.group=q;return Q++,z}function X(G,O,M,I,F,q,z){if(z.reversedDepth===!0)F=-F;let B=Y(G,O,M,I,F,q);if(M.transmission>0)W.push(B);else if(M.transparent===!0)Z.push(B);else $.push(B)}function U(G,O,M,I,F,q){let z=Y(G,O,M,I,F,q);if(M.transmission>0)W.unshift(z);else if(M.transparent===!0)Z.unshift(z);else $.unshift(z)}function E(G,O){if($.length>1)$.sort(G||WN);if(W.length>1)W.sort(O||ZK);if(Z.length>1)Z.sort(O||ZK)}function N(){for(let G=Q,O=J.length;G<O;G++){let M=J[G];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:X,unshift:U,finish:N,sort:E}}function ZN(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new KK,J.set(W,[H]);else if(Z>=K.length)H=new KK,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function KN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new v,color:new i0};break;case"SpotLight":$={position:new v,direction:new v,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new v,color:new i0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new v,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":$={color:new i0,position:new v,halfWidth:new v,halfHeight:new v};break}return J[Q.id]=$,$}}}function HN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var YN=0;function XN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function UN(J){let Q=new KN,$=HN(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new v);let Z=new v,K=new KJ,H=new KJ;function Y(U){let E=0,N=0,G=0;for(let p=0;p<9;p++)W.probe[p].set(0,0,0);let O=0,M=0,I=0,F=0,q=0,z=0,B=0,L=0,_=0,P=0,D=0,V=0,w=0,f=0;U.sort(XN);for(let p=0,r=U.length;p<r;p++){let C=U[p],c=C.color,n=C.intensity,x=C.distance,Z0=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===n9)Z0=C.shadow.map.texture;else Z0=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)E+=c.r*n,N+=c.g*n,G+=c.b*n;else if(C.isLightProbe){for(let d=0;d<9;d++)W.probe[d].addScaledVector(C.sh.coefficients[d],n);f++}else if(C.isSunLight){let d=Q.get(C);if(d.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let a=C.shadow,Q0=$.get(C);Q0.shadowIntensity=a.intensity,Q0.shadowBias=a.bias,Q0.shadowNormalBias=a.normalBias,Q0.shadowRadius=a.radius,Q0.shadowMapSize.copy(a.mapSize).multiply(a.getFrameExtents()),W.sunShadow[M]=Q0,W.sunShadowMap[M]=Z0;let B0=a.getViewportCount();for(let i=0;i<B0;i++)W.sunShadowMatrix[I+i]=a.getMatrix(i),W.sunShadowCascade[I+i]=a._cascadeData[i];I+=B0,M++}W.sun[O]=d,O++}else if(C.isDirectionalLight){let d=Q.get(C);if(d.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let a=C.shadow,Q0=$.get(C);Q0.shadowIntensity=a.intensity,Q0.shadowBias=a.bias,Q0.shadowNormalBias=a.normalBias,Q0.shadowRadius=a.radius,Q0.shadowMapSize=a.mapSize,W.directionalShadow[F]=Q0,W.directionalShadowMap[F]=Z0,W.directionalShadowMatrix[F]=C.shadow.matrix,_++}W.directional[F]=d,F++}else if(C.isSpotLight){let d=Q.get(C);d.position.setFromMatrixPosition(C.matrixWorld),d.color.copy(c).multiplyScalar(n),d.distance=x,d.coneCos=Math.cos(C.angle),d.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),d.decay=C.decay,W.spot[z]=d;let a=C.shadow;if(C.map){if(W.spotLightMap[V]=C.map,V++,a.updateMatrices(C),C.castShadow)w++}if(W.spotLightMatrix[z]=a.matrix,C.castShadow){let Q0=$.get(C);Q0.shadowIntensity=a.intensity,Q0.shadowBias=a.bias,Q0.shadowNormalBias=a.normalBias,Q0.shadowRadius=a.radius,Q0.shadowMapSize=a.mapSize,W.spotShadow[z]=Q0,W.spotShadowMap[z]=Z0,D++}z++}else if(C.isRectAreaLight){let d=Q.get(C);d.color.copy(c).multiplyScalar(n),d.halfWidth.set(C.width*0.5,0,0),d.halfHeight.set(0,C.height*0.5,0),W.rectArea[B]=d,B++}else if(C.isPointLight){let d=Q.get(C);if(d.color.copy(C.color).multiplyScalar(C.intensity),d.distance=C.distance,d.decay=C.decay,C.castShadow){let a=C.shadow,Q0=$.get(C);Q0.shadowIntensity=a.intensity,Q0.shadowBias=a.bias,Q0.shadowNormalBias=a.normalBias,Q0.shadowRadius=a.radius,Q0.shadowMapSize=a.mapSize,Q0.shadowCameraNear=a.camera.near,Q0.shadowCameraFar=a.camera.far,W.pointShadow[q]=Q0,W.pointShadowMap[q]=Z0,W.pointShadowMatrix[q]=C.shadow.matrix,P++}W.point[q]=d,q++}else if(C.isHemisphereLight){let d=Q.get(C);d.skyColor.copy(C.color).multiplyScalar(n),d.groundColor.copy(C.groundColor).multiplyScalar(n),W.hemi[L]=d,L++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=O0.LTC_FLOAT_1,W.rectAreaLTC2=O0.LTC_FLOAT_2;else W.rectAreaLTC1=O0.LTC_HALF_1,W.rectAreaLTC2=O0.LTC_HALF_2;W.ambient[0]=E,W.ambient[1]=N,W.ambient[2]=G;let S=W.hash;if(S.sunLength!==O||S.directionalLength!==F||S.pointLength!==q||S.spotLength!==z||S.rectAreaLength!==B||S.hemiLength!==L||S.numSunShadows!==M||S.numDirectionalShadows!==_||S.numPointShadows!==P||S.numSpotShadows!==D||S.numSpotMaps!==V||S.numLightProbes!==f)W.sun.length=O,W.directional.length=F,W.spot.length=z,W.rectArea.length=B,W.point.length=q,W.hemi.length=L,W.sunShadow.length=M,W.sunShadowMap.length=M,W.sunShadowMatrix.length=I,W.sunShadowCascade.length=I,W.directionalShadow.length=_,W.directionalShadowMap.length=_,W.directionalShadowMatrix.length=_,W.pointShadow.length=P,W.pointShadowMap.length=P,W.pointShadowMatrix.length=P,W.spotShadow.length=D,W.spotShadowMap.length=D,W.spotLightMatrix.length=D+V-w,W.spotLightMap.length=V,W.numSpotLightShadowsWithMaps=w,W.numLightProbes=f,S.sunLength=O,S.directionalLength=F,S.pointLength=q,S.spotLength=z,S.rectAreaLength=B,S.hemiLength=L,S.numSunShadows=M,S.numDirectionalShadows=_,S.numPointShadows=P,S.numSpotShadows=D,S.numSpotMaps=V,S.numLightProbes=f,W.version=YN++}function X(U,E){let N=0,G=0,O=0,M=0,I=0,F=0,q=E.matrixWorldInverse;for(let z=0,B=U.length;z<B;z++){let L=U[z];if(L.isSunLight){let _=W.sun[N];_.direction.setFromMatrixPosition(L.matrixWorld),_.direction.transformDirection(q),N++}else if(L.isDirectionalLight){let _=W.directional[G];_.direction.setFromMatrixPosition(L.matrixWorld),Z.setFromMatrixPosition(L.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(q),G++}else if(L.isSpotLight){let _=W.spot[M];_.position.setFromMatrixPosition(L.matrixWorld),_.position.applyMatrix4(q),_.direction.setFromMatrixPosition(L.matrixWorld),Z.setFromMatrixPosition(L.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(q),M++}else if(L.isRectAreaLight){let _=W.rectArea[I];_.position.setFromMatrixPosition(L.matrixWorld),_.position.applyMatrix4(q),H.identity(),K.copy(L.matrixWorld),K.premultiply(q),H.extractRotation(K),_.halfWidth.set(L.width*0.5,0,0),_.halfHeight.set(0,L.height*0.5,0),_.halfWidth.applyMatrix4(H),_.halfHeight.applyMatrix4(H),I++}else if(L.isPointLight){let _=W.point[O];_.position.setFromMatrixPosition(L.matrixWorld),_.position.applyMatrix4(q),O++}else if(L.isHemisphereLight){let _=W.hemi[F];_.direction.setFromMatrixPosition(L.matrixWorld),_.direction.transformDirection(q),F++}}}return{setup:Y,setupView:X,state:W}}function HK(J){let Q=new UN(J),$=[],W=[],Z=[];function K(N){E.camera=N,$.length=0,W.length=0,Z.length=0}function H(N){if(N.isLightProbeGrid)Z.push(N);else $.push(N)}function Y(N){W.push(N)}function X(){Q.setup($),Z.sort((N,G)=>N.priority-G.priority||N.id-G.id)}function U(N){Q.setupView($,N)}let E={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:E,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function GN(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new HK(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new HK(J),H.push(Y);else Y=H[K];return Y}function W(){Q=new WeakMap}return{get:$,dispose:W}}var NN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EN=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qN=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],FN=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],YK=new KJ,H7=new v,b$=new v;function DN(J,Q,$){let W=new l9,Z=new q0,K=new q0,H=new DJ,Y=new k$,X=new L$,U={},E=$.maxTextureSize,N={[k8]:yJ,[yJ]:k8,[dJ]:dJ},G=new eJ({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q0},radius:{value:4}},vertexShader:NN,fragmentShader:EN}),O=G.clone();O.defines.HORIZONTAL_PASS=1;let M=new hJ;M.setAttribute("position",new $9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let I=new pJ(M,G),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=m8;let q=this.type;this.render=function(P,D,V){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(P.length===0)return;if(this.type===jW)x0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=m8;let w=J.getRenderTarget(),f=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(u9),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let r=q!==this.type;if(r)D.traverse(function(C){if(C.material)if(Array.isArray(C.material))C.material.forEach((c)=>c.needsUpdate=!0);else C.material.needsUpdate=!0});for(let C=0,c=P.length;C<c;C++){let n=P[C],x=n.shadow;if(x===void 0){x0("WebGLShadowMap:",n,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let Z0=x.getFrameExtents();if(Z.multiply(Z0),K.copy(x.mapSize),Z.x>E||Z.y>E){if(Z.x>E)K.x=Math.floor(E/Z0.x),Z.x=K.x*Z0.x,x.mapSize.x=K.x;if(Z.y>E)K.y=Math.floor(E/Z0.y),Z.y=K.y*Z0.y,x.mapSize.y=K.y}let d=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=d,x.map===null||r===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===M8){if(n.isPointLight){x0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new cJ(Z.x,Z.y,{format:n9,type:Z9,minFilter:uJ,magFilter:uJ,generateMipmaps:!1}),x.map.texture.name=n.name+".shadowMap",x.map.depthTexture=new j9(Z.x,Z.y,O9),x.map.depthTexture.name=n.name+".shadowMapDepth",x.map.depthTexture.format=B8,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=C9,x.map.depthTexture.magFilter=C9}else{if(n.isPointLight)x.map=new I6(Z.x),x.map.depthTexture=new H6(Z.x,T9);else x.map=new cJ(Z.x,Z.y),x.map.depthTexture=new j9(Z.x,Z.y,T9);if(x.map.depthTexture.name=n.name+".shadowMap",x.map.depthTexture.format=B8,this.type===m8)x.map.depthTexture.compareFunction=d?Q$:J$,x.map.depthTexture.minFilter=uJ,x.map.depthTexture.magFilter=uJ;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=C9,x.map.depthTexture.magFilter=C9}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let a=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(n.isPointLight!==!0)x.updateMatrices(n,V);let Q0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:V.layers;for(let B0=0;B0<a;B0++){let i=x.getCamera(B0);if(n.isPointLight){let{camera:$0,matrix:I0}=x,j0=n.distance||$0.far;if(j0!==$0.far)$0.far=j0,$0.updateProjectionMatrix();H7.setFromMatrixPosition(n.matrixWorld),$0.position.copy(H7),b$.copy($0.position),b$.add(qN[B0]),$0.up.copy(FN[B0]),$0.lookAt(b$),$0.updateMatrixWorld(),I0.makeTranslation(-H7.x,-H7.y,-H7.z),YK.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(YK,$0.coordinateSystem,$0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,B0),J.clear();else{if(B0===0)J.setRenderTarget(x.map),J.clear();let $0=x.getViewport(B0);H.set(K.x*$0.x,K.y*$0.y,K.x*$0.z,K.y*$0.w),p.viewport(H)}W=x.getFrustum(B0),L(D,V,i,n,Q0,this.type)}if(x.isPointLightShadow!==!0&&this.type===M8)z(x,V);x.needsUpdate=!1}q=this.type,F.needsUpdate=!1,J.setRenderTarget(w,f,S)};function z(P,D){let V=Q.update(I);if(G.defines.VSM_SAMPLES!==P.blurSamples)G.defines.VSM_SAMPLES=P.blurSamples,O.defines.VSM_SAMPLES=P.blurSamples,G.needsUpdate=!0,O.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new cJ(Z.x,Z.y,{format:n9,type:Z9});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);G.uniforms.shadow_pass.value=P.map.depthTexture,G.uniforms.resolution.value.set(P.map.width,P.map.height),G.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(D,null,V,G,I,null),O.uniforms.shadow_pass.value=P.mapPass.texture,O.uniforms.resolution.value.set(P.map.width,P.map.height),O.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(D,null,V,O,I,null)}function B(P,D,V,w){let f=null,S=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)f=S;else if(f=V.isPointLight===!0?X:Y,J.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let p=f.uuid,r=D.uuid,C=U[p];if(C===void 0)C={},U[p]=C;let c=C[r];if(c===void 0)c=f.clone(),C[r]=c,D.addEventListener("dispose",_);f=c}if(f.visible=D.visible,f.wireframe=D.wireframe,w===M8)f.side=D.shadowSide!==null?D.shadowSide:D.side;else f.side=D.shadowSide!==null?D.shadowSide:N[D.side];if(f.alphaMap=D.alphaMap,f.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,f.map=D.map,f.clipShadows=D.clipShadows,f.clippingPlanes=D.clippingPlanes,f.clipIntersection=D.clipIntersection,f.displacementMap=D.displacementMap,f.displacementScale=D.displacementScale,f.displacementBias=D.displacementBias,f.wireframeLinewidth=D.wireframeLinewidth,f.linewidth=D.linewidth,V.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let p=J.properties.get(f);p.light=V}return f}function L(P,D,V,w,f,S){if(P.visible===!1)return;if(P.layers.test(f)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&S===M8)&&(!P.frustumCulled||P.intersectsFrustum(W))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);let C=Q.update(P),c=P.material;if(Array.isArray(c)){let n=C.groups;for(let x=0,Z0=n.length;x<Z0;x++){let d=n[x],a=c[d.materialIndex];if(a&&a.visible){let Q0=B(P,a,w,S);P.onBeforeShadow(J,P,D,V,C,Q0,d),J.renderBufferDirect(V,null,C,Q0,P,d),P.onAfterShadow(J,P,D,V,C,Q0,d)}}}else if(c.visible){let n=B(P,c,w,S);P.onBeforeShadow(J,P,D,V,C,n,null),J.renderBufferDirect(V,null,C,n,P,null),P.onAfterShadow(J,P,D,V,C,n,null)}}}let r=P.children;for(let C=0,c=r.length;C<c;C++)L(r[C],D,V,w,f,S)}function _(P){P.target.removeEventListener("dispose",_);for(let V in U){let w=U[V],f=P.target.uuid;if(f in w)w[f].dispose(),delete w[f]}}}function ON(J,Q){function $(){let T=!1,s=new DJ,u=null,W0=new DJ(0,0,0,0);return{setMask:function(H0){if(u!==H0&&!T)J.colorMask(H0,H0,H0,H0),u=H0},setLocked:function(H0){T=H0},setClear:function(H0,F0,S0,w0,R0){if(R0===!0)H0*=w0,F0*=w0,S0*=w0;if(s.set(H0,F0,S0,w0),W0.equals(s)===!1)J.clearColor(H0,F0,S0,w0),W0.copy(s)},reset:function(){T=!1,u=null,W0.set(-1,0,0,0)}}}function W(){let T=!1,s=!1,u=null,W0=null,H0=null;return{setReversed:function(F0){if(s!==F0){let S0=Q.get("EXT_clip_control");if(F0)S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.ZERO_TO_ONE_EXT);else S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.NEGATIVE_ONE_TO_ONE_EXT);s=F0;let w0=H0;H0=null,this.setClear(w0)}},getReversed:function(){return s},setTest:function(F0){if(F0)L0(J.DEPTH_TEST);else QJ(J.DEPTH_TEST)},setMask:function(F0){if(u!==F0&&!T)J.depthMask(F0),u=F0},setFunc:function(F0){if(s)F0=PZ[F0];if(W0!==F0){switch(F0){case eW:J.depthFunc(J.NEVER);break;case JZ:J.depthFunc(J.ALWAYS);break;case QZ:J.depthFunc(J.LESS);break;case XQ:J.depthFunc(J.LEQUAL);break;case $Z:J.depthFunc(J.EQUAL);break;case WZ:J.depthFunc(J.GEQUAL);break;case ZZ:J.depthFunc(J.GREATER);break;case KZ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=F0}},setLocked:function(F0){T=F0},setClear:function(F0){if(H0!==F0){if(H0=F0,s)F0=1-F0;J.clearDepth(F0)}},reset:function(){T=!1,u=null,W0=null,H0=null,s=!1}}}function Z(){let T=!1,s=null,u=null,W0=null,H0=null,F0=null,S0=null,w0=null,R0=null;return{setTest:function(v0){if(!T)if(v0)L0(J.STENCIL_TEST);else QJ(J.STENCIL_TEST)},setMask:function(v0){if(s!==v0&&!T)J.stencilMask(v0),s=v0},setFunc:function(v0,u0,M0){if(u!==v0||W0!==u0||H0!==M0)J.stencilFunc(v0,u0,M0),u=v0,W0=u0,H0=M0},setOp:function(v0,u0,M0){if(F0!==v0||S0!==u0||w0!==M0)J.stencilOp(v0,u0,M0),F0=v0,S0=u0,w0=M0},setLocked:function(v0){T=v0},setClear:function(v0){if(R0!==v0)J.clearStencil(v0),R0=v0},reset:function(){T=!1,s=null,u=null,W0=null,H0=null,F0=null,S0=null,w0=null,R0=null}}}let K=new $,H=new W,Y=new Z,X={},U=new WeakMap,E={},N={},G={},O=new WeakMap,M=[],I=null,F=!1,q=null,z=null,B=null,L=null,_=null,P=null,D=null,V=new i0(0,0,0),w=0,f=!1,S=null,p=null,r=null,C=null,c=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,Z0=0,d=J.getParameter(J.VERSION);if(d.indexOf("WebGL")!==-1)Z0=parseFloat(/^WebGL (\d)/.exec(d)[1]),x=Z0>=1;else if(d.indexOf("OpenGL ES")!==-1)Z0=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),x=Z0>=2;let a=null,Q0={},B0=J.getParameter(J.SCISSOR_BOX),i=J.getParameter(J.VIEWPORT),$0=new DJ().fromArray(B0),I0=new DJ().fromArray(i);function j0(T,s,u,W0){let H0=new Uint8Array(4),F0=J.createTexture();J.bindTexture(T,F0),J.texParameteri(T,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(T,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let S0=0;S0<u;S0++)if(T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,H0);else J.texImage2D(s+S0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,H0);return F0}let y0={};y0[J.TEXTURE_2D]=j0(J.TEXTURE_2D,J.TEXTURE_2D,1),y0[J.TEXTURE_CUBE_MAP]=j0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),y0[J.TEXTURE_2D_ARRAY]=j0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),y0[J.TEXTURE_3D]=j0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),L0(J.DEPTH_TEST),H.setFunc(XQ),V0(!1),f0(ZQ),L0(J.CULL_FACE),X0(u9);function L0(T){if(E[T]!==!0)J.enable(T),E[T]=!0}function QJ(T){if(E[T]!==!1)J.disable(T),E[T]=!1}function c0(T,s){if(G[T]!==s){if(J.bindFramebuffer(T,s),G[T]=s,T===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=s;if(T===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=s;return!0}return!1}function b0(T,s){let u=M,W0=!1;if(T){if(u=O.get(s),u===void 0)u=[],O.set(s,u);let H0=T.textures;if(u.length!==H0.length||u[0]!==J.COLOR_ATTACHMENT0){for(let F0=0,S0=H0.length;F0<S0;F0++)u[F0]=J.COLOR_ATTACHMENT0+F0;u.length=H0.length,W0=!0}}else if(u[0]!==J.BACK)u[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(u)}function JJ(T){if(I!==T)return J.useProgram(T),I=T,!0;return!1}let t={[L8]:J.FUNC_ADD,[vW]:J.FUNC_SUBTRACT,[fW]:J.FUNC_REVERSE_SUBTRACT};t[hW]=J.MIN,t[bW]=J.MAX;let K0={[xW]:J.ZERO,[gW]:J.ONE,[pW]:J.SRC_COLOR,[lW]:J.SRC_ALPHA,[iW]:J.SRC_ALPHA_SATURATE,[nW]:J.DST_COLOR,[uW]:J.DST_ALPHA,[mW]:J.ONE_MINUS_SRC_COLOR,[dW]:J.ONE_MINUS_SRC_ALPHA,[sW]:J.ONE_MINUS_DST_COLOR,[cW]:J.ONE_MINUS_DST_ALPHA,[oW]:J.CONSTANT_COLOR,[aW]:J.ONE_MINUS_CONSTANT_COLOR,[rW]:J.CONSTANT_ALPHA,[tW]:J.ONE_MINUS_CONSTANT_ALPHA};function X0(T,s,u,W0,H0,F0,S0,w0,R0,v0){if(T===u9){if(F===!0)QJ(J.BLEND),F=!1;return}if(F===!1)L0(J.BLEND),F=!0;if(T!==yW){if(T!==q||v0!==f){if(z!==L8||_!==L8)J.blendEquation(J.FUNC_ADD),z=L8,_=L8;if(v0)switch(T){case l8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case KQ:J.blendFunc(J.ONE,J.ONE);break;case HQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case YQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:g0("WebGLState: Invalid blending: ",T);break}else switch(T){case l8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case KQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case HQ:g0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case YQ:g0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:g0("WebGLState: Invalid blending: ",T);break}B=null,L=null,P=null,D=null,V.set(0,0,0),w=0,q=T,f=v0}return}if(H0=H0||s,F0=F0||u,S0=S0||W0,s!==z||H0!==_)J.blendEquationSeparate(t[s],t[H0]),z=s,_=H0;if(u!==B||W0!==L||F0!==P||S0!==D)J.blendFuncSeparate(K0[u],K0[W0],K0[F0],K0[S0]),B=u,L=W0,P=F0,D=S0;if(w0.equals(V)===!1||R0!==w)J.blendColor(w0.r,w0.g,w0.b,R0),V.copy(w0),w=R0;q=T,f=!1}function z0(T,s){T.side===dJ?QJ(J.CULL_FACE):L0(J.CULL_FACE);let u=T.side===yJ;if(s)u=!u;V0(u),T.blending===l8&&T.transparent===!1?X0(u9):X0(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),H.setFunc(T.depthFunc),H.setTest(T.depthTest),H.setMask(T.depthWrite),K.setMask(T.colorWrite);let W0=T.stencilWrite;if(Y.setTest(W0),W0)Y.setMask(T.stencilWriteMask),Y.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),Y.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass);s0(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?L0(J.SAMPLE_ALPHA_TO_COVERAGE):QJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function V0(T){if(S!==T){if(T)J.frontFace(J.CW);else J.frontFace(J.CCW);S=T}}function f0(T){if(T!==TW){if(L0(J.CULL_FACE),T!==p)if(T===ZQ)J.cullFace(J.BACK);else if(T===SW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else QJ(J.CULL_FACE);p=T}function T0(T){if(T!==r){if(x)J.lineWidth(T);r=T}}function s0(T,s,u){if(T){if(L0(J.POLYGON_OFFSET_FILL),C!==s||c!==u){if(C=s,c=u,H.getReversed())s=-s,u=-u;J.polygonOffset(s,u)}}else QJ(J.POLYGON_OFFSET_FILL)}function o0(T){if(T)L0(J.SCISSOR_TEST);else QJ(J.SCISSOR_TEST)}function WJ(T){if(T===void 0)T=J.TEXTURE0+n-1;if(a!==T)J.activeTexture(T),a=T}function y(T,s,u){if(u===void 0)if(a===null)u=J.TEXTURE0+n-1;else u=a;let W0=Q0[u];if(W0===void 0)W0={type:void 0,texture:void 0},Q0[u]=W0;if(W0.type!==T||W0.texture!==s){if(a!==u)J.activeTexture(u),a=u;J.bindTexture(T,s||y0[T]),W0.type=T,W0.texture=s}}function LJ(){let T=Q0[a];if(T!==void 0&&T.type!==void 0)J.bindTexture(T.type,null),T.type=void 0,T.texture=void 0}function d0(){try{J.compressedTexImage2D(...arguments)}catch(T){g0("WebGLState:",T)}}function OJ(){try{J.compressedTexImage3D(...arguments)}catch(T){g0("WebGLState:",T)}}function D0(){try{J.texSubImage2D(...arguments)}catch(T){g0("WebGLState:",T)}}function HJ(){try{J.texSubImage3D(...arguments)}catch(T){g0("WebGLState:",T)}}function h0(){try{J.compressedTexSubImage2D(...arguments)}catch(T){g0("WebGLState:",T)}}function p0(){try{J.compressedTexSubImage3D(...arguments)}catch(T){g0("WebGLState:",T)}}function VJ(){try{J.texStorage2D(...arguments)}catch(T){g0("WebGLState:",T)}}function A(){try{J.texStorage3D(...arguments)}catch(T){g0("WebGLState:",T)}}function R(){try{J.texImage2D(...arguments)}catch(T){g0("WebGLState:",T)}}function h(){try{J.texImage3D(...arguments)}catch(T){g0("WebGLState:",T)}}function J0(T){if(N[T]!==void 0)return N[T];else return J.getParameter(T)}function e(T,s){if(N[T]!==s)J.pixelStorei(T,s),N[T]=s}function Y0(T){if($0.equals(T)===!1)J.scissor(T.x,T.y,T.z,T.w),$0.copy(T)}function N0(T){if(I0.equals(T)===!1)J.viewport(T.x,T.y,T.z,T.w),I0.copy(T)}function l(T,s){let u=U.get(s);if(u===void 0)u=new WeakMap,U.set(s,u);let W0=u.get(T);if(W0===void 0)W0=J.getUniformBlockIndex(s,T.name),J.uniformBlockBinding(s,W0,W0),u.set(T,W0)}function o(T,s,u){let H0=U.get(s).get(T);if(X[H0]!==u)J.bindBufferBase(J.UNIFORM_BUFFER,H0,u),X[H0]=u}function U0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),E={},N={},a=null,Q0={},G={},X={},O=new WeakMap,M=[],I=null,F=!1,q=null,z=null,B=null,L=null,_=null,P=null,D=null,V=new i0(0,0,0),w=0,f=!1,S=null,p=null,r=null,C=null,c=null,$0.set(0,0,J.canvas.width,J.canvas.height),I0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:L0,disable:QJ,bindFramebuffer:c0,drawBuffers:b0,useProgram:JJ,setBlending:X0,setMaterial:z0,setFlipSided:V0,setCullFace:f0,setLineWidth:T0,setPolygonOffset:s0,setScissorTest:o0,activeTexture:WJ,bindTexture:y,unbindTexture:LJ,compressedTexImage2D:d0,compressedTexImage3D:OJ,texImage2D:R,texImage3D:h,pixelStorei:e,getParameter:J0,updateUBOMapping:l,uniformBlockBinding:o,texStorage2D:VJ,texStorage3D:A,texSubImage2D:D0,texSubImage3D:HJ,compressedTexSubImage2D:h0,compressedTexSubImage3D:p0,scissor:Y0,viewport:N0,reset:U0}}function RN(J,Q,$,W,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new q0,E=new WeakMap,N=new Set,G,O=new WeakMap,M=new Set,I=new FinalizationRegistry((A)=>M.delete(A)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function q(A,R){return F?new OffscreenCanvas(A,R):b8("canvas")}function z(A,R,h){let J0=1,e=VJ(A);if(e.width>h||e.height>h)J0=h/Math.max(e.width,e.height);if(J0<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y0=Math.floor(J0*e.width),N0=Math.floor(J0*e.height);if(G===void 0)G=q(Y0,N0);let l=R?q(Y0,N0):G;return l.width=Y0,l.height=N0,l.getContext("2d").drawImage(A,0,0,Y0,N0),x0("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+Y0+"x"+N0+")."),l}else{if("data"in A)x0("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return A}return A}function B(A){return A.generateMipmaps}function L(A){J.generateMipmap(A)}function _(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(A,R,h,J0,e,Y0=!1){if(A!==null){if(J[A]!==void 0)return J[A];x0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let N0;if(J0){if(N0=Q.get("EXT_texture_norm16"),!N0)x0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let l=R;if(R===J.RED){if(h===J.FLOAT)l=J.R32F;if(h===J.HALF_FLOAT)l=J.R16F;if(h===J.UNSIGNED_BYTE)l=J.R8;if(h===J.UNSIGNED_SHORT&&N0)l=N0.R16_EXT;if(h===J.SHORT&&N0)l=N0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.R8UI;if(h===J.UNSIGNED_SHORT)l=J.R16UI;if(h===J.UNSIGNED_INT)l=J.R32UI;if(h===J.BYTE)l=J.R8I;if(h===J.SHORT)l=J.R16I;if(h===J.INT)l=J.R32I}if(R===J.RG){if(h===J.FLOAT)l=J.RG32F;if(h===J.HALF_FLOAT)l=J.RG16F;if(h===J.UNSIGNED_BYTE)l=J.RG8;if(h===J.UNSIGNED_SHORT&&N0)l=N0.RG16_EXT;if(h===J.SHORT&&N0)l=N0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.RG8UI;if(h===J.UNSIGNED_SHORT)l=J.RG16UI;if(h===J.UNSIGNED_INT)l=J.RG32UI;if(h===J.BYTE)l=J.RG8I;if(h===J.SHORT)l=J.RG16I;if(h===J.INT)l=J.RG32I}if(R===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.RGB8UI;if(h===J.UNSIGNED_SHORT)l=J.RGB16UI;if(h===J.UNSIGNED_INT)l=J.RGB32UI;if(h===J.BYTE)l=J.RGB8I;if(h===J.SHORT)l=J.RGB16I;if(h===J.INT)l=J.RGB32I}if(R===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)l=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)l=J.RGBA16UI;if(h===J.UNSIGNED_INT)l=J.RGBA32UI;if(h===J.BYTE)l=J.RGBA8I;if(h===J.SHORT)l=J.RGBA16I;if(h===J.INT)l=J.RGBA32I}if(R===J.RGB){if(h===J.UNSIGNED_SHORT&&N0)l=N0.RGB16_EXT;if(h===J.SHORT&&N0)l=N0.RGB16_SNORM_EXT;if(h===J.UNSIGNED_INT_5_9_9_9_REV)l=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)l=J.R11F_G11F_B10F}if(R===J.RGBA){let o=Y0?eQ:e0.getTransfer(e);if(h===J.FLOAT)l=J.RGBA32F;if(h===J.HALF_FLOAT)l=J.RGBA16F;if(h===J.UNSIGNED_BYTE)l=o===NJ?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT&&N0)l=N0.RGBA16_EXT;if(h===J.SHORT&&N0)l=N0.RGBA16_SNORM_EXT;if(h===J.UNSIGNED_SHORT_4_4_4_4)l=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)l=J.RGB5_A1}if(l===J.R16F||l===J.R32F||l===J.RG16F||l===J.RG32F||l===J.RGBA16F||l===J.RGBA32F)Q.get("EXT_color_buffer_float");return l}function D(A,R){let h;if(A){if(R===null||R===T9||R===c9)h=J.DEPTH24_STENCIL8;else if(R===O9)h=J.DEPTH32F_STENCIL8;else if(R===n8)h=J.DEPTH24_STENCIL8,x0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===T9||R===c9)h=J.DEPTH_COMPONENT24;else if(R===O9)h=J.DEPTH_COMPONENT32F;else if(R===n8)h=J.DEPTH_COMPONENT16;return h}function V(A,R){if(B(A)===!0||A.isFramebufferTexture&&A.minFilter!==C9&&A.minFilter!==uJ)return Math.log2(Math.max(R.width,R.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return R.mipmaps.length;else return 1}function w(A){let R=new WeakRef(A);W.get(A).__ref=R,M.add(R),I.register(A,R,R)}function f(A){let R=W.get(A).__ref;if(R===void 0)return;M.delete(R),I.unregister(R)}function S(A){r(A.target)}function p(A){C(A.target)}function r(A){if(A.removeEventListener("dispose",S),f(A),n(A),A.isVideoTexture)E.delete(A);if(A.isHTMLTexture)N.delete(A)}function C(A){A.removeEventListener("dispose",p),f(A),Z0(A)}function c(){for(let A of M){let R=A.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)C(R);else r(R)}M.clear(),N.clear()}function n(A){let R=W.get(A);if(R.__webglInit===void 0)return;let h=A.source,J0=O.get(h);if(J0){let e=J0[R.__cacheKey];if(e.usedTimes--,e.usedTimes===0)x(A);if(Object.keys(J0).length===0)O.delete(h)}W.remove(A)}function x(A){let R=W.get(A);J.deleteTexture(R.__webglTexture);let h=A.source,J0=O.get(h);delete J0[R.__cacheKey],H.memory.textures--}function Z0(A){let R=W.get(A);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let h=A.depthTexture;if(h&&h.renderTarget===A)r(h);if(A.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(R.__webglFramebuffer[e]))for(let Y0=0;Y0<R.__webglFramebuffer[e].length;Y0++)J.deleteFramebuffer(R.__webglFramebuffer[e][Y0]);else J.deleteFramebuffer(R.__webglFramebuffer[e]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[e])}else{if(Array.isArray(R.__webglFramebuffer))for(let e=0;e<R.__webglFramebuffer.length;e++)J.deleteFramebuffer(R.__webglFramebuffer[e]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let e=0;e<R.__webglColorRenderbuffer.length;e++)if(R.__webglColorRenderbuffer[e])J.deleteRenderbuffer(R.__webglColorRenderbuffer[e])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let J0=A.textures;for(let e=0,Y0=J0.length;e<Y0;e++){let N0=W.get(J0[e]);if(N0.__webglTexture)J.deleteTexture(N0.__webglTexture),H.memory.textures--;W.remove(J0[e])}W.remove(A)}let d=0;function a(){d=0}function Q0(){return d}function B0(A){d=A}function i(){let A=d;if(A>=Z.maxTextures)x0("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+Z.maxTextures);return d+=1,A}function $0(A){let R=[];return R.push(A.wrapS),R.push(A.wrapT),R.push(A.wrapR||0),R.push(A.magFilter),R.push(A.minFilter),R.push(A.anisotropy),R.push(A.internalFormat),R.push(A.format),R.push(A.type),R.push(A.generateMipmaps),R.push(A.mipmapsAutoUpdate),R.push(A.premultiplyAlpha),R.push(A.flipY),R.push(A.unpackAlignment),R.push(A.colorSpace),R.join()}function I0(A,R){let h=W.get(A);if(A.isVideoTexture)h0(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&h.__version!==A.version){let J0=A.image;if(J0===null)x0("WebGLRenderer: Texture marked for update but no image data found.");else if(J0.complete===!1)x0("WebGLRenderer: Texture marked for update but image is incomplete");else{z0(h,A,R);return}}else if(A.isExternalTexture)h.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+R)}function j0(A,R){let h=W.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&h.__version!==A.version){z0(h,A,R);return}else if(A.isExternalTexture)h.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+R)}function y0(A,R){let h=W.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&h.__version!==A.version){z0(h,A,R);return}$.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+R)}function L0(A,R){let h=W.get(A);if(A.version>0&&h.__version!==A.version){V0(h,A,R);return}$.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+R)}let QJ={[p7]:J.REPEAT,[m7]:J.CLAMP_TO_EDGE,[UZ]:J.MIRRORED_REPEAT},c0={[C9]:J.NEAREST,[GZ]:J.NEAREST_MIPMAP_NEAREST,[c8]:J.NEAREST_MIPMAP_LINEAR,[uJ]:J.LINEAR,[l7]:J.LINEAR_MIPMAP_NEAREST,[w9]:J.LINEAR_MIPMAP_LINEAR},b0={[kZ]:J.NEVER,[$$]:J.ALWAYS,[LZ]:J.LESS,[J$]:J.LEQUAL,[VZ]:J.EQUAL,[Q$]:J.GEQUAL,[BZ]:J.GREATER,[zZ]:J.NOTEQUAL};function JJ(A,R){if(R.type===O9&&Q.has("OES_texture_float_linear")===!1&&(R.magFilter===uJ||R.magFilter===l7||R.magFilter===c8||R.magFilter===w9||R.minFilter===uJ||R.minFilter===l7||R.minFilter===c8||R.minFilter===w9))x0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(A,J.TEXTURE_WRAP_S,QJ[R.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,QJ[R.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,QJ[R.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,c0[R.magFilter]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,c0[R.minFilter]),R.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,b0[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===C9)return;if(R.minFilter!==c8&&R.minFilter!==w9)return;if(R.type===O9&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||W.get(R).__currentAnisotropy){let h=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,Z.getMaxAnisotropy())),W.get(R).__currentAnisotropy=R.anisotropy}}}function t(A,R){let h=!1;if(A.__webglInit===void 0)A.__webglInit=!0,R.addEventListener("dispose",S),w(R);let J0=R.source,e=O.get(J0);if(e===void 0)e={},O.set(J0,e);let Y0=$0(R);if(Y0!==A.__cacheKey){if(e[Y0]===void 0)e[Y0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,h=!0;e[Y0].usedTimes++;let N0=e[A.__cacheKey];if(N0!==void 0){if(e[A.__cacheKey].usedTimes--,N0.usedTimes===0)x(R)}A.__cacheKey=Y0,A.__webglTexture=e[Y0].texture}return h}function K0(A,R,h){return Math.floor(Math.floor(A/h)/R)}function X0(A,R,h,J0){let Y0=A.updateRanges;if(Y0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,h,J0,R.data);else{Y0.sort((T,s)=>T.start-s.start);let N0=0;for(let T=1;T<Y0.length;T++){let s=Y0[N0],u=Y0[T],W0=s.start+s.count,H0=K0(u.start,R.width,4),F0=K0(s.start,R.width,4);if(u.start<=W0+1&&H0===F0&&K0(u.start+u.count-1,R.width,4)===H0)s.count=Math.max(s.count,u.start+u.count-s.start);else++N0,Y0[N0]=u}Y0.length=N0+1;let l=$.getParameter(J.UNPACK_ROW_LENGTH),o=$.getParameter(J.UNPACK_SKIP_PIXELS),U0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let T=0,s=Y0.length;T<s;T++){let u=Y0[T],W0=Math.floor(u.start/4),H0=Math.ceil(u.count/4),F0=W0%R.width,S0=Math.floor(W0/R.width),w0=H0,R0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,F0),$.pixelStorei(J.UNPACK_SKIP_ROWS,S0),$.texSubImage2D(J.TEXTURE_2D,0,F0,S0,w0,1,h,J0,R.data)}A.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,l),$.pixelStorei(J.UNPACK_SKIP_PIXELS,o),$.pixelStorei(J.UNPACK_SKIP_ROWS,U0)}}function z0(A,R,h){let J0=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)J0=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)J0=J.TEXTURE_3D;let e=t(A,R),Y0=R.source;$.bindTexture(J0,A.__webglTexture,J.TEXTURE0+h);let N0=W.get(Y0);if(Y0.version!==N0.__version||e===!0){if($.activeTexture(J.TEXTURE0+h),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let R0=e0.getPrimaries(e0.workingColorSpace),v0=R.colorSpace===s9?null:e0.getPrimaries(R.colorSpace),u0=R.colorSpace===s9||R0===v0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,u0)}$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let o=z(R.image,!1,Z.maxTextureSize);o=p0(R,o);let U0=K.convert(R.format,R.colorSpace),T=K.convert(R.type),s=P(R.internalFormat,U0,T,R.normalized,R.colorSpace,R.isVideoTexture);JJ(J0,R);let u,W0=R.mipmaps,H0=R.isVideoTexture!==!0,F0=N0.__version===void 0||e===!0,S0=Y0.dataReady,w0=V(R,o);if(R.isDepthTexture){if(s=D(R.format===S9,R.type),F0)if(H0)$.texStorage2D(J.TEXTURE_2D,1,s,o.width,o.height);else $.texImage2D(J.TEXTURE_2D,0,s,o.width,o.height,0,U0,T,null)}else if(R.isDataTexture)if(W0.length>0){if(H0&&F0)$.texStorage2D(J.TEXTURE_2D,w0,s,W0[0].width,W0[0].height);for(let R0=0,v0=W0.length;R0<v0;R0++)if(u=W0[R0],H0){if(S0)$.texSubImage2D(J.TEXTURE_2D,R0,0,0,u.width,u.height,U0,T,u.data)}else $.texImage2D(J.TEXTURE_2D,R0,s,u.width,u.height,0,U0,T,u.data);R.generateMipmaps=!1}else if(H0){if(F0)$.texStorage2D(J.TEXTURE_2D,w0,s,o.width,o.height);if(S0)X0(R,o,U0,T)}else $.texImage2D(J.TEXTURE_2D,0,s,o.width,o.height,0,U0,T,o.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(H0&&F0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,s,W0[0].width,W0[0].height,o.depth);for(let R0=0,v0=W0.length;R0<v0;R0++)if(u=W0[R0],R.format!==R9)if(U0!==null)if(H0){if(S0)if(R.layerUpdates.size>0){let u0=f$(u.width,u.height,R.format,R.type);for(let M0 of R.layerUpdates){let XJ=u.data.subarray(M0*u0/u.data.BYTES_PER_ELEMENT,(M0+1)*u0/u.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,M0,u.width,u.height,1,U0,XJ)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,u.width,u.height,o.depth,U0,u.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,R0,s,u.width,u.height,o.depth,0,u.data,0,0);else x0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(S0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,u.width,u.height,o.depth,U0,T,u.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,R0,s,u.width,u.height,o.depth,0,U0,T,u.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(H0&&F0)$.texStorage2D(J.TEXTURE_2D,w0,s,W0[0].width,W0[0].height);for(let R0=0,v0=W0.length;R0<v0;R0++)if(u=W0[R0],R.format!==R9)if(U0!==null)if(H0){if(S0)$.compressedTexSubImage2D(J.TEXTURE_2D,R0,0,0,u.width,u.height,U0,u.data)}else $.compressedTexImage2D(J.TEXTURE_2D,R0,s,u.width,u.height,0,u.data);else x0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(S0)$.texSubImage2D(J.TEXTURE_2D,R0,0,0,u.width,u.height,U0,T,u.data)}else $.texImage2D(J.TEXTURE_2D,R0,s,u.width,u.height,0,U0,T,u.data)}else if(R.isDataArrayTexture)if(H0){if(F0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,s,o.width,o.height,o.depth);if(S0)if(R.layerUpdates.size>0){let R0=f$(o.width,o.height,R.format,R.type);for(let v0 of R.layerUpdates){let u0=o.data.subarray(v0*R0/o.data.BYTES_PER_ELEMENT,(v0+1)*R0/o.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,v0,o.width,o.height,1,U0,T,u0)}R.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,U0,T,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,s,o.width,o.height,o.depth,0,U0,T,o.data);else if(R.isData3DTexture)if(H0){if(F0)$.texStorage3D(J.TEXTURE_3D,w0,s,o.width,o.height,o.depth);if(S0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,U0,T,o.data)}else $.texImage3D(J.TEXTURE_3D,0,s,o.width,o.height,o.depth,0,U0,T,o.data);else if(R.isFramebufferTexture){if(F0)if(H0)$.texStorage2D(J.TEXTURE_2D,w0,s,o.width,o.height);else{let{width:R0,height:v0}=o;for(let u0=0;u0<w0;u0++)$.texImage2D(J.TEXTURE_2D,u0,s,R0,v0,0,U0,T,null),R0>>=1,v0>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in J){let R0=J.canvas;if(!R0.hasAttribute("layoutsubtree"))R0.setAttribute("layoutsubtree","true");if(o.parentNode!==R0){R0.appendChild(o),N.add(R),R0.onpaint=(v0)=>{let u0=v0.changedElements;for(let M0 of N)if(u0.includes(M0.image))M0.needsUpdate=!0},R0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,o);else{let{RGBA:u0,RGBA:M0,UNSIGNED_BYTE:XJ}=J;J.texElementImage2D(J.TEXTURE_2D,0,u0,M0,XJ,o)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(W0.length>0){if(H0&&F0){let R0=VJ(W0[0]);$.texStorage2D(J.TEXTURE_2D,w0,s,R0.width,R0.height)}for(let R0=0,v0=W0.length;R0<v0;R0++)if(u=W0[R0],H0){if(S0)$.texSubImage2D(J.TEXTURE_2D,R0,0,0,U0,T,u)}else $.texImage2D(J.TEXTURE_2D,R0,s,U0,T,u);R.generateMipmaps=!1}else if(H0){if(F0){let R0=VJ(o);$.texStorage2D(J.TEXTURE_2D,w0,s,R0.width,R0.height)}if(S0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,U0,T,o)}else $.texImage2D(J.TEXTURE_2D,0,s,U0,T,o);if(B(R)&&R.mipmapsAutoUpdate===!0)L(J0);if(N0.__version=Y0.version,R.onUpdate)R.onUpdate(R)}A.__version=R.version}function V0(A,R,h){if(R.image.length!==6)return;let J0=t(A,R),e=R.source;$.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+h);let Y0=W.get(e);if(e.version!==Y0.__version||J0===!0){$.activeTexture(J.TEXTURE0+h);let N0=e0.getPrimaries(e0.workingColorSpace),l=R.colorSpace===s9?null:e0.getPrimaries(R.colorSpace),o=R.colorSpace===s9||N0===l?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,o);let U0=R.isCompressedTexture||R.image[0].isCompressedTexture,T=R.image[0]&&R.image[0].isDataTexture,s=[];for(let M0=0;M0<6;M0++){if(!U0&&!T)s[M0]=z(R.image[M0],!0,Z.maxCubemapSize);else s[M0]=T?R.image[M0].image:R.image[M0];s[M0]=p0(R,s[M0])}let u=s[0],W0=K.convert(R.format,R.colorSpace),H0=K.convert(R.type),F0=P(R.internalFormat,W0,H0,R.normalized,R.colorSpace),S0=R.isVideoTexture!==!0,w0=Y0.__version===void 0||J0===!0,R0=e.dataReady,v0=V(R,u);JJ(J.TEXTURE_CUBE_MAP,R);let u0;if(R.isDepthTexture){if(F0=D(R.format===S9,R.type),w0)if(S0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,F0,u.width,u.height);else for(let M0=0;M0<6;M0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,F0,u.width,u.height,0,W0,H0,null)}else if(U0){if(S0&&w0)$.texStorage2D(J.TEXTURE_CUBE_MAP,v0,F0,u.width,u.height);for(let M0=0;M0<6;M0++){u0=s[M0].mipmaps;for(let XJ=0;XJ<u0.length;XJ++){let IJ=u0[XJ];if(R.format!==R9)if(W0!==null)if(S0){if(R0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ,0,0,IJ.width,IJ.height,W0,IJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ,F0,IJ.width,IJ.height,0,IJ.data);else x0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(S0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ,0,0,IJ.width,IJ.height,W0,H0,IJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ,F0,IJ.width,IJ.height,0,W0,H0,IJ.data)}}}else{if(u0=R.mipmaps,S0&&w0){if(u0.length>0)v0++;let M0=VJ(s[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,v0,F0,M0.width,M0.height)}for(let M0=0;M0<6;M0++)if(T){if(S0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,s[M0].width,s[M0].height,W0,H0,s[M0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,F0,s[M0].width,s[M0].height,0,W0,H0,s[M0].data);for(let XJ=0;XJ<u0.length;XJ++){let Y9=u0[XJ].image[M0].image;if(S0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ+1,0,0,Y9.width,Y9.height,W0,H0,Y9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ+1,F0,Y9.width,Y9.height,0,W0,H0,Y9.data)}}else{if(S0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,W0,H0,s[M0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,F0,W0,H0,s[M0]);for(let XJ=0;XJ<u0.length;XJ++){let IJ=u0[XJ];if(S0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ+1,0,0,W0,H0,IJ.image[M0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,XJ+1,F0,W0,H0,IJ.image[M0])}}}if(B(R)&&R.mipmapsAutoUpdate===!0)L(J.TEXTURE_CUBE_MAP);if(Y0.__version=e.version,R.onUpdate)R.onUpdate(R)}A.__version=R.version}function f0(A,R,h,J0,e,Y0){let N0=K.convert(h.format,h.colorSpace),l=K.convert(h.type),o=P(h.internalFormat,N0,l,h.normalized,h.colorSpace),U0=W.get(R),T=W.get(h);if(T.__renderTarget=R,!U0.__hasExternalTextures){let s=Math.max(1,R.width>>Y0),u=Math.max(1,R.height>>Y0);if(e===J.TEXTURE_3D||e===J.TEXTURE_2D_ARRAY)$.texImage3D(e,Y0,o,s,u,R.depth,0,N0,l,null);else $.texImage2D(e,Y0,o,s,u,0,N0,l,null)}if($.bindFramebuffer(J.FRAMEBUFFER,A),HJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J0,e,T.__webglTexture,0,D0(R));else if(e===J.TEXTURE_2D||e>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,J0,e,T.__webglTexture,Y0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function T0(A,R,h){if(J.bindRenderbuffer(J.RENDERBUFFER,A),R.depthBuffer){let J0=R.depthTexture,e=J0&&J0.isDepthTexture?J0.type:null,Y0=D(R.stencilBuffer,e),N0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(HJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,D0(R),Y0,R.width,R.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,D0(R),Y0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,Y0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,A)}else{let J0=R.textures;for(let e=0;e<J0.length;e++){let Y0=J0[e],N0=K.convert(Y0.format,Y0.colorSpace),l=K.convert(Y0.type),o=P(Y0.internalFormat,N0,l,Y0.normalized,Y0.colorSpace);if(HJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,D0(R),o,R.width,R.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,D0(R),o,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,o,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function s0(A,R,h){let J0=R.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,A),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e=W.get(R.depthTexture);e.__renderTarget=R;let Y0=J0?R.depthTexture.image[0]:R.depthTexture.image;if(!e.__webglTexture||Y0.width!==R.width||Y0.height!==R.height)Y0.width=R.width,Y0.height=R.height,R.depthTexture.needsUpdate=!0;if(J0)L0(R.depthTexture,0);else I0(R.depthTexture,0);let N0=e.__webglTexture,l=D0(R),o=J0?J.TEXTURE_CUBE_MAP_POSITIVE_X+h:J.TEXTURE_2D,U0=R.depthTexture.format===S9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===B8)if(HJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,o,N0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,o,N0,0);else if(R.depthTexture.format===S9)if(HJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,o,N0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,o,N0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function o0(A){let R=W.get(A),h=A.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==A.depthTexture){let J0=A.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(J0){let e=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J0.removeEventListener("dispose",e)};J0.addEventListener("dispose",e),R.__depthDisposeCallback=e}R.__boundDepthTexture=J0}if(A.depthTexture&&!R.__autoAllocateDepthBuffer)if(h)for(let J0=0;J0<6;J0++)s0(R.__webglFramebuffer[J0],A,J0);else if(A.texture.mipmaps.length>0)s0(R.__webglFramebuffer[0],A,0);else s0(R.__webglFramebuffer,A,0);else if(h){R.__webglDepthbuffer=[];for(let J0=0;J0<6;J0++)if($.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[J0]),R.__webglDepthbuffer[J0]===void 0)R.__webglDepthbuffer[J0]=J.createRenderbuffer(),T0(R.__webglDepthbuffer[J0],A,!1);else{let e=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=R.__webglDepthbuffer[J0];J.bindRenderbuffer(J.RENDERBUFFER,Y0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Y0)}}else{if(A.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),T0(R.__webglDepthbuffer,A,!1);else{let e=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Y0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Y0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function WJ(A,R,h){let J0=W.get(A);if(R!==void 0)f0(J0.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)o0(A)}function y(A){let R=A.texture,h=W.get(A),J0=W.get(R);A.addEventListener("dispose",p),w(A);let e=A.textures,Y0=A.isWebGLCubeRenderTarget===!0,N0=e.length>1;if(!N0){if(J0.__webglTexture===void 0)J0.__webglTexture=J.createTexture();J0.__version=R.version,H.memory.textures++}if(Y0){h.__webglFramebuffer=[];for(let l=0;l<6;l++)if(R.mipmaps.length>0){h.__webglFramebuffer[l]=[];for(let o=0;o<R.mipmaps.length;o++)h.__webglFramebuffer[l][o]=J.createFramebuffer()}else h.__webglFramebuffer[l]=J.createFramebuffer()}else{if(R.mipmaps.length>0){h.__webglFramebuffer=[];for(let l=0;l<R.mipmaps.length;l++)h.__webglFramebuffer[l]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(N0)for(let l=0,o=e.length;l<o;l++){let U0=W.get(e[l]);if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture(),H.memory.textures++}if(A.samples>0&&HJ(A)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let l=0;l<e.length;l++){let o=e[l];h.__webglColorRenderbuffer[l]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[l]);let U0=K.convert(o.format,o.colorSpace),T=K.convert(o.type),s=P(o.internalFormat,U0,T,o.normalized,o.colorSpace,A.isXRRenderTarget===!0),u=D0(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,u,s,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+l,J.RENDERBUFFER,h.__webglColorRenderbuffer[l])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),T0(h.__webglDepthRenderbuffer,A,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Y0){$.bindTexture(J.TEXTURE_CUBE_MAP,J0.__webglTexture),JJ(J.TEXTURE_CUBE_MAP,R);for(let l=0;l<6;l++)if(R.mipmaps.length>0)for(let o=0;o<R.mipmaps.length;o++)f0(h.__webglFramebuffer[l][o],A,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,o);else f0(h.__webglFramebuffer[l],A,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,0);if(B(R))L(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}else if(N0){for(let l=0,o=e.length;l<o;l++){let U0=e[l],T=W.get(U0),s=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)s=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,T.__webglTexture),JJ(s,U0),f0(h.__webglFramebuffer,A,U0,J.COLOR_ATTACHMENT0+l,s,0),B(U0))L(s)}$.unbindTexture()}else{let l=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)l=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(l,J0.__webglTexture),JJ(l,R),R.mipmaps.length>0)for(let o=0;o<R.mipmaps.length;o++)f0(h.__webglFramebuffer[o],A,R,J.COLOR_ATTACHMENT0,l,o);else f0(h.__webglFramebuffer,A,R,J.COLOR_ATTACHMENT0,l,0);if(B(R))L(l);else if(R.mipmaps.length>0)J.texParameteri(l,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}if(A.depthBuffer)o0(A)}function LJ(A){let R=A.textures;for(let h=0,J0=R.length;h<J0;h++){let e=R[h];if(B(e)&&e.mipmapsAutoUpdate===!0){let Y0=_(A),N0=W.get(e).__webglTexture;$.bindTexture(Y0,N0),L(Y0),$.unbindTexture()}}}let d0=[];function OJ(A){if(A.samples>0){if(HJ(A)===!1){let{textures:R,width:h,height:J0}=A,e=J.COLOR_BUFFER_BIT,Y0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=W.get(A),l=R.length>1;if(l)for(let U0=0;U0<R.length;U0++)$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,N0.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer);for(let U0=0;U0<R.length;U0++){if(A.resolveDepthBuffer){if(A.depthBuffer)e|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)e|=J.STENCIL_BUFFER_BIT}if(l){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[U0]);let T=W.get(R[U0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,T,0)}if(J.blitFramebuffer(0,0,h,J0,0,0,h,J0,e,J.NEAREST),X===!0){if(d0.length=0,d0.push(J.COLOR_ATTACHMENT0+U0),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)d0.push(Y0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,d0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),l)for(let U0=0;U0<R.length;U0++){$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[U0]);let T=W.get(R[U0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,T,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&X){let R=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function D0(A){return Math.min(Z.maxSamples,A.samples)}function HJ(A){let R=W.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function h0(A){let R=H.render.frame;if(E.get(A)!==R)E.set(A,R),A.update()}function p0(A,R){let{colorSpace:h,format:J0,type:e}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return R;if(h!==tQ&&h!==s9)if(e0.getTransfer(h)===NJ){if(J0!==R9||e!==tJ)x0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else g0("WebGLTextures: Unsupported texture color space:",h);return R}function VJ(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)U.width=A.naturalWidth||A.width,U.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)U.width=A.displayWidth,U.height=A.displayHeight;else U.width=A.width,U.height=A.height;return U}this.allocateTextureUnit=i,this.resetTextureUnits=a,this.getTextureUnits=Q0,this.setTextureUnits=B0,this.setTexture2D=I0,this.setTexture2DArray=j0,this.setTexture3D=y0,this.setTextureCube=L0,this.rebindTextures=WJ,this.setupRenderTarget=y,this.updateRenderTargetMipmap=LJ,this.updateMultisampleRenderTarget=OJ,this.setupDepthRenderbuffer=o0,this.setupFrameBufferTexture=f0,this.useMultisampledRTT=HJ,this.dispose=c}function MN(J,Q){function $(W,Z=s9){let K,H=e0.getTransfer(Z);if(W===tJ)return J.UNSIGNED_BYTE;if(W===OQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===RQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===qZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===FZ)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===NZ)return J.BYTE;if(W===EZ)return J.SHORT;if(W===n8)return J.UNSIGNED_SHORT;if(W===DQ)return J.INT;if(W===T9)return J.UNSIGNED_INT;if(W===O9)return J.FLOAT;if(W===Z9)return J.HALF_FLOAT;if(W===DZ)return J.ALPHA;if(W===OZ)return J.RGB;if(W===R9)return J.RGBA;if(W===B8)return J.DEPTH_COMPONENT;if(W===S9)return J.DEPTH_STENCIL;if(W===RZ)return J.RED;if(W===MQ)return J.RED_INTEGER;if(W===n9)return J.RG;if(W===kQ)return J.RG_INTEGER;if(W===LQ)return J.RGBA_INTEGER;if(W===d7||W===u7||W===c7||W===n7)if(H===NJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===d7)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===u7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===c7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===n7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===d7)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===u7)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===c7)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===n7)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===VQ||W===BQ||W===zQ||W===IQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===VQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===BQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===zQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===IQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===AQ||W===_Q||W===PQ||W===CQ||W===wQ||W===s7||W===TQ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===AQ||W===_Q)return H===NJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===PQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===CQ)return K.COMPRESSED_R11_EAC;if(W===wQ)return K.COMPRESSED_SIGNED_R11_EAC;if(W===s7)return K.COMPRESSED_RG11_EAC;if(W===TQ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===SQ||W===jQ||W===yQ||W===vQ||W===fQ||W===hQ||W===bQ||W===xQ||W===gQ||W===pQ||W===mQ||W===lQ||W===dQ||W===uQ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===SQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===jQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===yQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===vQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===fQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===hQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===bQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===xQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===gQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===pQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===mQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===lQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===dQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===uQ)return H===NJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===cQ||W===nQ||W===sQ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===cQ)return H===NJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===nQ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===sQ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===iQ||W===oQ||W===i7||W===aQ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===iQ)return K.COMPRESSED_RED_RGTC1_EXT;if(W===oQ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===i7)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===aQ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===c9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var kN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LN=`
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

}`;class zK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new Y6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new eJ({vertexShader:kN,fragmentShader:LN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new pJ(new a9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IK extends M9{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,E=null,N=null,G=null,O=null,M=typeof XRWebGLBinding<"u",I=new zK,F={},q=Q.getContextAttributes(),z=null,B=null,L=[],_=[],P=new q0,D=null,V=null,w=new bJ;w.viewport=new DJ;let f=new bJ;f.viewport=new DJ;let S=[w,f],p=new j$,r=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let $0=L[i];if($0===void 0)$0=new o8,L[i]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(i){let $0=L[i];if($0===void 0)$0=new o8,L[i]=$0;return $0.getGripSpace()},this.getHand=function(i){let $0=L[i];if($0===void 0)$0=new o8,L[i]=$0;return $0.getHandSpace()};function c(i){let $0=_.indexOf(i.inputSource);if($0===-1)return;let I0=L[$0];if(I0!==void 0)I0.update(i.inputSource,i.frame,X||K),I0.dispatchEvent({type:i.type,data:i.inputSource})}function n(){W.removeEventListener("select",c),W.removeEventListener("selectstart",c),W.removeEventListener("selectend",c),W.removeEventListener("squeeze",c),W.removeEventListener("squeezestart",c),W.removeEventListener("squeezeend",c),W.removeEventListener("end",n),W.removeEventListener("inputsourceschange",x);for(let i=0;i<L.length;i++){let $0=_[i];if($0===null)continue;_[i]=null,L[i].disconnect($0)}r=null,C=null,I.reset();for(let i in F)delete F[i];if(J.setRenderTarget(z),G=null,N=null,E=null,W=null,B=null,B0.stop(),$.isPresenting=!1,J.setPixelRatio(D),J.setSize(P.width,P.height,!1),V!==null){let i=V.camera;i.fov=V.fov,i.zoom=V.zoom,i.updateProjectionMatrix(),V=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(Z=i,$.isPresenting===!0)x0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(H=i,$.isPresenting===!0)x0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(i){X=i},this.getBaseLayer=function(){return N!==null?N:G},this.getBinding=function(){if(E===null&&M)E=new XRWebGLBinding(W,Q);return E},this.getFrame=function(){return O},this.getSession=function(){return W},this.setSession=async function(i){if(W=i,W!==null){if(z=J.getRenderTarget(),W.addEventListener("select",c),W.addEventListener("selectstart",c),W.addEventListener("selectend",c),W.addEventListener("squeeze",c),W.addEventListener("squeezestart",c),W.addEventListener("squeezeend",c),W.addEventListener("end",n),W.addEventListener("inputsourceschange",x),q.xrCompatible!==!0)await Q.makeXRCompatible();if(D=J.getPixelRatio(),J.getSize(P),!(M&&("createProjectionLayer"in XRWebGLBinding.prototype))){let I0={antialias:q.antialias,alpha:!0,depth:q.depth,stencil:q.stencil,framebufferScaleFactor:Z};G=new XRWebGLLayer(W,Q,I0),W.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),B=new cJ(G.framebufferWidth,G.framebufferHeight,{format:R9,type:tJ,colorSpace:J.outputColorSpace,stencilBuffer:q.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let I0=null,j0=null,y0=null;if(q.depth)y0=q.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,I0=q.stencil?S9:B8,j0=q.stencil?c9:T9;let L0={colorFormat:Q.RGBA8,depthFormat:y0,scaleFactor:Z};E=this.getBinding(),N=E.createProjectionLayer(L0),W.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),B=new cJ(N.textureWidth,N.textureHeight,{format:R9,type:tJ,depthTexture:new j9(N.textureWidth,N.textureHeight,j0,void 0,void 0,void 0,void 0,void 0,void 0,I0),stencilBuffer:q.stencil,colorSpace:J.outputColorSpace,samples:q.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await W.requestReferenceSpace(H),B0.setContext(W),B0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function x(i){for(let $0=0;$0<i.removed.length;$0++){let I0=i.removed[$0],j0=_.indexOf(I0);if(j0>=0)_[j0]=null,L[j0].disconnect(I0)}for(let $0=0;$0<i.added.length;$0++){let I0=i.added[$0],j0=_.indexOf(I0);if(j0===-1){for(let L0=0;L0<L.length;L0++)if(L0>=_.length){_.push(I0),j0=L0;break}else if(_[L0]===null){_[L0]=I0,j0=L0;break}if(j0===-1)break}let y0=L[j0];if(y0)y0.connect(I0)}}function Z0(i,$0){if($0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices($0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if(W===null)return;let{near:$0,far:I0}=i;if(I.texture!==null){if(I.depthNear>0)$0=I.depthNear;if(I.depthFar>0)I0=I.depthFar}if(p.near=f.near=w.near=$0,p.far=f.far=w.far=I0,r!==p.near||C!==p.far)W.updateRenderState({depthNear:p.near,depthFar:p.far}),r=p.near,C=p.far;p.layers.mask=i.layers.mask|6,w.layers.mask=p.layers.mask&-5,f.layers.mask=p.layers.mask&-3;let j0=i.parent,y0=p.cameras;Z0(p,j0);for(let L0=0;L0<y0.length;L0++)Z0(y0[L0],j0);if(p.projectionMatrix.copy(w.projectionMatrix),p.projectionMatrixInverse.copy(w.projectionMatrixInverse),V===null&&i.isPerspectiveCamera)V={camera:i,fov:i.fov,zoom:i.zoom};d(i,p,j0)};function d(i,$0,I0){if(I0===null)i.matrix.copy($0.matrixWorld);else i.matrix.copy(I0.matrixWorld),i.matrix.invert(),i.matrix.multiply($0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy($0.projectionMatrix),i.projectionMatrixInverse.copy($0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=f7*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(N===null&&G===null)return;return Y},this.setFoveation=function(i){if(Y=i,N!==null)N.fixedFoveation=i;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=i},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(p)},this.getCameraTexture=function(i){return F[i]};let a=null;function Q0(i,$0){if(U=$0.getViewerPose(X||K),O=$0,U!==null){let I0=U.views;if(G!==null)J.setRenderTargetFramebuffer(B,G.framebuffer),J.setRenderTarget(B);let j0=!1;if(I0.length!==p.cameras.length)p.cameras.length=0,j0=!0;for(let c0=0;c0<I0.length;c0++){let b0=I0[c0],JJ=null;if(G!==null)JJ=G.getViewport(b0);else{let K0=E.getViewSubImage(N,b0);if(JJ=K0.viewport,c0===0)J.setRenderTargetTextures(B,K0.colorTexture,K0.depthStencilTexture),J.setRenderTarget(B)}let t=S[c0];if(t===void 0)t=new bJ,t.layers.enable(c0),t.viewport=new DJ,S[c0]=t;if(t.matrix.fromArray(b0.transform.matrix),t.matrix.decompose(t.position,t.quaternion,t.scale),t.projectionMatrix.fromArray(b0.projectionMatrix),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.viewport.set(JJ.x,JJ.y,JJ.width,JJ.height),c0===0)p.matrix.copy(t.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(j0===!0)p.cameras.push(t)}let y0=W.enabledFeatures;if(y0&&y0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&M){E=$.getBinding();let c0=E.getDepthInformation(I0[0]);if(c0&&c0.isValid&&c0.texture)I.init(c0,W.renderState)}if(y0&&y0.includes("camera-access")&&M){J.state.unbindTexture(),E=$.getBinding();for(let c0=0;c0<I0.length;c0++){let b0=I0[c0].camera;if(b0){let JJ=F[b0];if(!JJ)JJ=new Y6,F[b0]=JJ;let t=E.getCameraImage(b0);JJ.sourceTexture=t}}}}for(let I0=0;I0<L.length;I0++){let j0=_[I0],y0=L[I0];if(j0!==null&&y0!==void 0)y0.update(j0,$0,X||K)}if(a)a(i,$0);if($0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:$0});O=null}let B0=new XK;B0.setAnimationLoop(Q0),this.setAnimationLoop=function(i){a=i},this.dispose=function(){}}}var VN=new KJ,AK=new m0;AK.set(-1,0,0,0,1,0,0,0,1);function BN(J,Q){function $(F,q){if(F.matrixAutoUpdate===!0)F.updateMatrix();q.value.copy(F.matrix)}function W(F,q){if(q.color.getRGB(F.fogColor.value,R$(J)),q.isFog)F.fogNear.value=q.near,F.fogFar.value=q.far;else if(q.isFogExp2)F.fogDensity.value=q.density}function Z(F,q,z,B,L){if(q.isNodeMaterial)q.uniformsNeedUpdate=!1;else if(q.isMeshBasicMaterial)K(F,q);else if(q.isMeshLambertMaterial){if(K(F,q),q.envMap)F.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshToonMaterial)K(F,q),N(F,q);else if(q.isMeshPhongMaterial){if(K(F,q),E(F,q),q.envMap)F.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshStandardMaterial){if(K(F,q),G(F,q),q.isMeshPhysicalMaterial)O(F,q,L)}else if(q.isMeshMatcapMaterial)K(F,q),M(F,q);else if(q.isMeshDepthMaterial)K(F,q);else if(q.isMeshDistanceMaterial)K(F,q),I(F,q);else if(q.isMeshNormalMaterial)K(F,q);else if(q.isLineBasicMaterial){if(H(F,q),q.isLineDashedMaterial)Y(F,q)}else if(q.isPointsMaterial)X(F,q,z,B);else if(q.isSpriteMaterial)U(F,q);else if(q.isShadowMaterial)F.color.value.copy(q.color),F.opacity.value=q.opacity;else if(q.isShaderMaterial)q.uniformsNeedUpdate=!1}function K(F,q){if(F.opacity.value=q.opacity,q.color)F.diffuse.value.copy(q.color);if(q.emissive)F.emissive.value.copy(q.emissive).multiplyScalar(q.emissiveIntensity);if(q.map)F.map.value=q.map,$(q.map,F.mapTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,$(q.alphaMap,F.alphaMapTransform);if(q.bumpMap){if(F.bumpMap.value=q.bumpMap,$(q.bumpMap,F.bumpMapTransform),F.bumpScale.value=q.bumpScale,q.side===yJ)F.bumpScale.value*=-1}if(q.normalMap){if(F.normalMap.value=q.normalMap,$(q.normalMap,F.normalMapTransform),F.normalScale.value.copy(q.normalScale),q.side===yJ)F.normalScale.value.negate()}if(q.displacementMap)F.displacementMap.value=q.displacementMap,$(q.displacementMap,F.displacementMapTransform),F.displacementScale.value=q.displacementScale,F.displacementBias.value=q.displacementBias;if(q.emissiveMap)F.emissiveMap.value=q.emissiveMap,$(q.emissiveMap,F.emissiveMapTransform);if(q.specularMap)F.specularMap.value=q.specularMap,$(q.specularMap,F.specularMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest;let z=Q.get(q),B=z.envMap,L=z.envMapRotation;if(B){if(F.envMap.value=B,F.envMapRotation.value.setFromMatrix4(VN.makeRotationFromEuler(L)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(AK);F.reflectivity.value=q.reflectivity,F.ior.value=q.ior,F.refractionRatio.value=q.refractionRatio}if(q.lightMap)F.lightMap.value=q.lightMap,F.lightMapIntensity.value=q.lightMapIntensity,$(q.lightMap,F.lightMapTransform);if(q.aoMap)F.aoMap.value=q.aoMap,F.aoMapIntensity.value=q.aoMapIntensity,$(q.aoMap,F.aoMapTransform)}function H(F,q){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,q.map)F.map.value=q.map,$(q.map,F.mapTransform)}function Y(F,q){F.dashSize.value=q.dashSize,F.totalSize.value=q.dashSize+q.gapSize,F.scale.value=q.scale}function X(F,q,z,B){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,F.size.value=q.size*z,F.scale.value=B*0.5,q.map)F.map.value=q.map,$(q.map,F.uvTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,$(q.alphaMap,F.alphaMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest}function U(F,q){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,F.rotation.value=q.rotation,q.map)F.map.value=q.map,$(q.map,F.mapTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,$(q.alphaMap,F.alphaMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest}function E(F,q){F.specular.value.copy(q.specular),F.shininess.value=Math.max(q.shininess,0.0001)}function N(F,q){if(q.gradientMap)F.gradientMap.value=q.gradientMap}function G(F,q){if(F.metalness.value=q.metalness,q.metalnessMap)F.metalnessMap.value=q.metalnessMap,$(q.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=q.roughness,q.roughnessMap)F.roughnessMap.value=q.roughnessMap,$(q.roughnessMap,F.roughnessMapTransform);if(q.envMap)F.envMapIntensity.value=q.envMapIntensity}function O(F,q,z){if(F.ior.value=q.ior,q.diffuseRoughness>0){if(F.diffuseRoughness.value=q.diffuseRoughness,q.diffuseRoughnessMap)F.diffuseRoughnessMap.value=q.diffuseRoughnessMap,$(q.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(q.sheen>0){if(F.sheenColor.value.copy(q.sheenColor).multiplyScalar(q.sheen),F.sheenRoughness.value=q.sheenRoughness,q.sheenColorMap)F.sheenColorMap.value=q.sheenColorMap,$(q.sheenColorMap,F.sheenColorMapTransform);if(q.sheenRoughnessMap)F.sheenRoughnessMap.value=q.sheenRoughnessMap,$(q.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(q.clearcoat>0){if(F.clearcoat.value=q.clearcoat,F.clearcoatRoughness.value=q.clearcoatRoughness,q.clearcoatMap)F.clearcoatMap.value=q.clearcoatMap,$(q.clearcoatMap,F.clearcoatMapTransform);if(q.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=q.clearcoatRoughnessMap,$(q.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(q.clearcoatNormalMap){if(F.clearcoatNormalMap.value=q.clearcoatNormalMap,$(q.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(q.clearcoatNormalScale),q.side===yJ)F.clearcoatNormalScale.value.negate()}}if(q.dispersion>0)F.dispersion.value=q.dispersion;if(q.retroreflectivity>0)F.retroreflectivity.value=q.retroreflectivity;if(q.iridescence>0){if(F.iridescence.value=q.iridescence,F.iridescenceIOR.value=q.iridescenceIOR,F.iridescenceThicknessMinimum.value=q.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=q.iridescenceThicknessMaximum,q.iridescenceMap)F.iridescenceMap.value=q.iridescenceMap,$(q.iridescenceMap,F.iridescenceMapTransform);if(q.iridescenceThicknessMap)F.iridescenceThicknessMap.value=q.iridescenceThicknessMap,$(q.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(q.transmission>0){if(F.transmission.value=q.transmission,F.transmissionSamplerMap.value=z.texture,F.transmissionSamplerSize.value.set(z.width,z.height),q.transmissionMap)F.transmissionMap.value=q.transmissionMap,$(q.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=q.thickness,q.thicknessMap)F.thicknessMap.value=q.thicknessMap,$(q.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=q.attenuationDistance,F.attenuationColor.value.copy(q.attenuationColor)}if(q.anisotropy>0){if(F.anisotropyVector.value.set(q.anisotropy*Math.cos(q.anisotropyRotation),q.anisotropy*Math.sin(q.anisotropyRotation)),q.anisotropyMap)F.anisotropyMap.value=q.anisotropyMap,$(q.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=q.specularIntensity,F.specularColor.value.copy(q.specularColor),q.specularColorMap)F.specularColorMap.value=q.specularColorMap,$(q.specularColorMap,F.specularColorMapTransform);if(q.specularIntensityMap)F.specularIntensityMap.value=q.specularIntensityMap,$(q.specularIntensityMap,F.specularIntensityMapTransform)}function M(F,q){if(q.matcap)F.matcap.value=q.matcap}function I(F,q){let z=Q.get(q).light;F.referencePosition.value.setFromMatrixPosition(z.matrixWorld),F.nearDistance.value=z.shadow.camera.near,F.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function zN(J,Q,$,W){let Z={},K={};function H(z,B){let L=B.program;W.uniformBlockBinding(z,L,Z[z.id])}function Y(z,B){let L=Z[z.id];if(L===void 0)M(z),L=X(z),Z[z.id]=L,z.addEventListener("dispose",F);let _=B.program;W.updateUBOMapping(z,_);let P=Q.render.frame;if(K[z.id]!==P)U(z),K[z.id]=P}function X(z){let B=J.createBuffer(),L=z.__size,_=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,L,_),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function U(z){let B=Z[z.id],L=z.uniforms,_=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let P=0,D=L.length;P<D;P++){let V=L[P];if(Array.isArray(V))for(let w=0,f=V.length;w<f;w++)E(V[w],P,w,_);else E(V,P,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(z,B,L,_){if(G(z,B,L,_)===!0){let{__offset:P,value:D}=z;if(Array.isArray(D)){let V=0;for(let w=0;w<D.length;w++){let f=D[w],S=I(f,!0);N(f,z.__data,V),V+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else N(D,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,z.__data)}}function N(z,B,L){if(typeof z==="number"||typeof z==="boolean")B[L]=z;else if(z.isMatrix3)B[L]=z.elements[0],B[L+1]=z.elements[1],B[L+2]=z.elements[2],B[L+3]=0,B[L+4]=z.elements[3],B[L+5]=z.elements[4],B[L+6]=z.elements[5],B[L+7]=0,B[L+8]=z.elements[6],B[L+9]=z.elements[7],B[L+10]=z.elements[8],B[L+11]=0;else if(ArrayBuffer.isView(z))B.set(z.subarray(0,B.length-L),L);else z.toArray(B,L)}function G(z,B,L,_){let P=z.value,D=B+"_"+L;if(Array.isArray(P)){if(_[D]===void 0)_[D]=[];let V=_[D],w=!1;for(let f=0;f<P.length;f++)if(O(P[f],V,f)===!0)w=!0;return w}return O(P,_,D)}function O(z,B,L){if(B[L]===void 0){if(typeof z==="number"||typeof z==="boolean")B[L]=z;else if(ArrayBuffer.isView(z))B[L]=z.slice();else B[L]=z.clone();return!0}else{let _=B[L];if(typeof z==="number"||typeof z==="boolean"){if(_!==z)return B[L]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(_.equals(z)===!1)return _.copy(z),!0}return!1}function M(z){let B=z.uniforms,L=0,_=16;for(let D=0,V=B.length;D<V;D++){let w=Array.isArray(B[D])?B[D]:[B[D]];for(let f=0,S=w.length;f<S;f++){let p=w[f],r=Array.isArray(p.value)?p.value:[p.value],C=Array.isArray(B[D])||Array.isArray(p.value),c=L;for(let x=0,Z0=r.length;x<Z0;x++){let d=r[x],a=I(d,C),Q0=L%_,B0=Q0%a.boundary,i=Q0+B0;if(L+=B0,i!==0&&_-i<a.storage)L+=_-i;if(x===0)c=L;L+=a.storage}let n=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new n((L-c)/Float32Array.BYTES_PER_ELEMENT),p.__offset=c}}let P=L%_;if(P>0)L+=_-P;return z.__size=L,z.__cache={},this}function I(z,B){let L={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")L.boundary=4,L.storage=4;else if(z.isVector2)L.boundary=8,L.storage=8;else if(z.isVector3||z.isColor)L.boundary=16,L.storage=12;else if(z.isVector4)L.boundary=16,L.storage=16;else if(z.isMatrix3)L.boundary=16,L.storage=48;else if(z.isMatrix4)L.boundary=16,L.storage=64;else if(z.isTexture)x0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))L.boundary=16,L.storage=z.byteLength;else x0("WebGLRenderer: Unsupported uniform value type.",z);if(B===!0)L.boundary=16,L.storage=Math.ceil(L.storage/16)*16;return L}function F(z){let B=z.target;B.removeEventListener("dispose",F),J.deleteBuffer(Z[B.id]),delete Z[B.id],delete K[B.id]}function q(){for(let z in Z)J.deleteBuffer(Z[z]);Z={},K={}}return{bind:H,update:Y,dispose:q}}var IN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),K9=null;function AN(){if(K9===null)K9=new Q6(IN,16,16,n9,Z9),K9.name="DFG_LUT",K9.minFilter=uJ,K9.magFilter=uJ,K9.wrapS=m7,K9.wrapT=m7,K9.generateMipmaps=!1,K9.needsUpdate=!0;return K9}class g${constructor(J={}){let{canvas:Q=IZ(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:N=!1,outputBufferType:G=tJ}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=K;let M=G,I=new Set([LQ,kQ,MQ]),F=new Set([tJ,T9,n8,c9,OQ,RQ]),q=new Uint32Array(4),z=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[]},L=null,_=null,P=[],D=[],V=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=W9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,f=!1,S=null,p=null,r=null,C=null;this._outputColorSpace=o7;let c=0,n=0,x=null,Z0=-1,d=null,a=new DJ,Q0=new DJ,B0=null,i=new i0(0),$0=0,I0=Q.width,j0=Q.height,y0=1,L0=null,QJ=null,c0=new DJ(0,0,I0,j0),b0=new DJ(0,0,I0,j0),JJ=!1,t=new l9,K0=new W6,X0=!1,z0=!1,V0=new KJ,f0=new v,T0=new DJ,s0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},o0=!1;function WJ(){return x===null?y0:1}let y=$;function LJ(k,j){return Q.getContext(k,j)}let d0,OJ,D0,HJ,h0,p0,VJ,A,R,h,J0,e,Y0,N0,l,o,U0,T,s,u,W0,H0,F0;try{let k={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${wW}`);if(Q.addEventListener("webglcontextlost",R0,!1),Q.addEventListener("webglcontextrestored",v0,!1),Q.addEventListener("webglcontextcreationerror",u0,!1),y===null){if(y=LJ("webgl2",k),y===null)if(LJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}S0()}catch(k){throw Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",v0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),g0("WebGLRenderer: "+k.message),k}function S0(){if(d0=new hU(y),d0.init(),W0=new MN(y,d0),OJ=new AU(y,d0,J,W0),D0=new ON(y,d0),OJ.reversedDepthBuffer&&N)D0.buffers.depth.setReversed(!0);p=y.createFramebuffer(),r=y.createFramebuffer(),C=y.createFramebuffer(),HJ=new gU(y),h0=new $N,p0=new RN(y,d0,D0,h0,OJ,W0,HJ),VJ=new fU(w),A=new mH(y),H0=new zU(y,A),R=new bU(y,A,HJ,H0),h=new mU(y,R,A,H0,HJ),T=new pU(y,OJ,p0),l=new _U(h0),J0=new QN(w,VJ,d0,OJ,H0,l),e=new BN(w,h0),Y0=new ZN,N0=new GN(d0),U0=new BU(w,VJ,D0,h,O,Y),o=new DN(w,h,OJ),F0=new zN(y,HJ,OJ,D0),s=new IU(y,d0,HJ),u=new xU(y,d0,HJ),HJ.programs=J0.programs,w.capabilities=OJ,w.extensions=d0,w.properties=h0,w.renderLists=Y0,w.shadowMap=o,w.state=D0,w.info=HJ}if(M!==tJ)V=new dU(M,Q.width,Q.height,H,W,Z);let w0=new IK(w,y);this.xr=w0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let k=d0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=d0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return y0},this.setPixelRatio=function(k){if(k===void 0)return;y0=k,this.setSize(I0,j0,!1)},this.getSize=function(k){return k.set(I0,j0)},this.setSize=function(k,j,m=!0){if(w0.isPresenting){x0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(I0=k,j0=j,Q.width=Math.floor(k*y0),Q.height=Math.floor(j*y0),m===!0)Q.style.width=k+"px",Q.style.height=j+"px";if(V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,k,j)},this.getDrawingBufferSize=function(k){return k.set(I0*y0,j0*y0).floor()},this.setDrawingBufferSize=function(k,j,m){I0=k,j0=j,y0=m,Q.width=Math.floor(k*m),Q.height=Math.floor(j*m),this.setViewport(0,0,k,j)},this.setEffects=function(k){if(M===tJ){g0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let j=0;j<k.length;j++)if(k[j].isOutputPass===!0){x0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(a)},this.getViewport=function(k){return k.copy(c0)},this.setViewport=function(k,j,m,b){if(k.isVector4)c0.set(k.x,k.y,k.z,k.w);else c0.set(k,j,m,b);D0.viewport(a.copy(c0).multiplyScalar(WJ()).round())},this.getScissor=function(k){return k.copy(b0)},this.setScissor=function(k,j,m,b){if(k.isVector4)b0.set(k.x,k.y,k.z,k.w);else b0.set(k,j,m,b);D0.scissor(Q0.copy(b0).multiplyScalar(WJ()).round())},this.getScissorTest=function(){return JJ},this.setScissorTest=function(k){D0.setScissorTest(JJ=k)},this.setOpaqueSort=function(k){L0=k},this.setTransparentSort=function(k){QJ=k},this.getClearColor=function(k){return k.copy(U0.getClearColor())},this.setClearColor=function(){U0.setClearColor(...arguments)},this.getClearAlpha=function(){return U0.getClearAlpha()},this.setClearAlpha=function(){U0.setClearAlpha(...arguments)},this.clear=function(k=!0,j=!0,m=!0){let b=0;if(k){let g=!1;if(x!==null){let E0=x.texture.format;g=I.has(E0)}if(g){let E0=x.texture.type,A0=F.has(E0),G0=U0.getClearColor(),k0=U0.getClearAlpha(),C0=G0.r,l0=G0.g,r0=G0.b;if(A0)q[0]=C0,q[1]=l0,q[2]=r0,q[3]=k0,y.clearBufferuiv(y.COLOR,0,q);else z[0]=C0,z[1]=l0,z[2]=r0,z[3]=k0,y.clearBufferiv(y.COLOR,0,z)}else b|=y.COLOR_BUFFER_BIT}if(j)b|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(m)b|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(b!==0)y.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),S=k},this.dispose=function(){Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",v0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),U0.dispose(),Y0.dispose(),N0.dispose(),p0.dispose(),h0.dispose(),VJ.dispose(),h.dispose(),R.dispose(),H0.dispose(),F0.dispose(),J0.dispose(),w0.dispose(),w0.removeEventListener("sessionstart",p$),w0.removeEventListener("sessionend",m$),v9.stop()};function R0(k){k.preventDefault(),K$("WebGLRenderer: Context Lost."),f=!0}function v0(){K$("WebGLRenderer: Context Restored."),f=!1;let k=HJ.autoReset,j=o.enabled,m=o.autoUpdate,b=o.needsUpdate,g=o.type;S0(),HJ.autoReset=k,o.enabled=j,o.autoUpdate=m,o.needsUpdate=b,o.type=g}function u0(k){g0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function M0(k){let j=k.target;j.removeEventListener("dispose",M0),XJ(j)}function XJ(k){IJ(k),h0.remove(k)}function IJ(k){let j=h0.get(k).programs;if(j!==void 0){if(j.forEach(function(m){J0.releaseProgram(m)}),k.isShaderMaterial)J0.releaseShaderCache(k)}}this.renderBufferDirect=function(k,j,m,b,g,E0){if(j===null)j=s0;let A0=g.isMesh&&g.matrixWorld.determinantAffine()<0,G0=CK(k,j,m,b,g);D0.setMaterial(b,A0);let k0=m.index,C0=1;if(b.wireframe===!0){if(k0=R.getWireframeAttribute(m),k0===void 0)return;C0=2}let l0=m.drawRange,r0=m.attributes.position,_0=l0.start*C0,t0=(l0.start+l0.count)*C0;if(E0!==null)_0=Math.max(_0,E0.start*C0),t0=Math.min(t0,(E0.start+E0.count)*C0);if(k0!==null)_0=Math.max(_0,0),t0=Math.min(t0,k0.count);else if(r0!==void 0&&r0!==null)_0=Math.max(_0,0),t0=Math.min(t0,r0.count);let RJ=t0-_0;if(RJ<0||RJ===1/0)return;H0.setup(g,b,G0,m,k0);let EJ,UJ=s;if(k0!==null)EJ=A.get(k0),UJ=u,UJ.setIndex(EJ);if(g.isMesh)if(b.wireframe===!0)D0.setLineWidth(b.wireframeLinewidth*WJ()),UJ.setMode(y.LINES);else UJ.setMode(y.TRIANGLES);else if(g.isLine){let wJ=b.linewidth;if(wJ===void 0)wJ=1;if(D0.setLineWidth(wJ*WJ()),g.isLineSegments)UJ.setMode(y.LINES);else if(g.isLineLoop)UJ.setMode(y.LINE_LOOP);else UJ.setMode(y.LINE_STRIP)}else if(g.isPoints)UJ.setMode(y.POINTS);else if(g.isSprite)UJ.setMode(y.TRIANGLES);if(g.isBatchedMesh)if(!d0.get("WEBGL_multi_draw")){let{_multiDrawStarts:wJ,_multiDrawCounts:P0,_multiDrawCount:fJ}=g,ZJ=k0?A.get(k0).bytesPerElement:1,f9=h0.get(b).currentProgram.getUniforms();for(let TJ=0;TJ<fJ;TJ++)f9.setValue(y,"_gl_DrawID",TJ),UJ.render(wJ[TJ]/ZJ,P0[TJ])}else UJ.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else if(g.isInstancedMesh)UJ.renderInstances(_0,RJ,g.count);else if(m.isInstancedBufferGeometry){let wJ=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,P0=Math.min(m.instanceCount,wJ);UJ.renderInstances(_0,RJ,P0)}else UJ.render(_0,RJ)};function Y9(k,j,m,b){if(S!==null&&k.isNodeMaterial)S.setObject(b,k);if(X0===!0)l.setState(k,m,!1);if(k.transparent===!0&&k.side===dJ&&k.forceSinglePass===!1)k.side=yJ,k.needsUpdate=!0,_8(k,j,b),k.side=k8,k.needsUpdate=!0,_8(k,j,b),k.side=dJ;else _8(k,j,b)}this.compile=function(k,j,m=null){if(m===null)m=k;if(S!==null)S.renderStart(k,j,m);if(_=N0.get(m),_.init(j),D.push(_),m.traverseVisible(function(g){if(g.isLight&&g.layers.test(j.layers)){if(_.pushLight(g),g.castShadow)_.pushShadow(g)}}),k!==m)k.traverseVisible(function(g){if(g.isLight&&g.layers.test(j.layers)){if(_.pushLight(g),g.castShadow)_.pushShadow(g)}});if(_.setupLights(),S!==null)S.updateLights(_.state.lightsArray);if(z0=this.localClippingEnabled,X0=l.init(this.clippingPlanes,z0),X0===!0)l.setGlobalState(this.clippingPlanes,j);if(S!==null)o.render(_.state.shadowsArray,m,j);let b=new Set;if(k.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;let E0=g.material;if(E0)if(Array.isArray(E0))for(let A0=0;A0<E0.length;A0++){let G0=E0[A0];Y9(G0,m,j,g),b.add(G0)}else Y9(E0,m,j,g),b.add(E0)}),_=D.pop(),S!==null)S.renderEnd();return b},this.compileAsync=function(k,j,m=null){let b=this.compile(k,j,m);return new Promise((g)=>{function E0(){if(b.forEach(function(A0){let k0=h0.get(A0).currentProgram;if(k0===void 0||k0.isReady())b.delete(A0)}),b.size===0){g(k);return}setTimeout(E0,10)}if(d0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let P6=null;function _K(k){if(P6)P6(k)}function p$(){v9.stop()}function m$(){v9.start()}let v9=new XK;if(v9.setAnimationLoop(_K),typeof self<"u")v9.setContext(self);this.setAnimationLoop=function(k){P6=k,w0.setAnimationLoop(k),k===null?v9.stop():v9.start()},w0.addEventListener("sessionstart",p$),w0.addEventListener("sessionend",m$),this.render=function(k,j){if(j!==void 0&&j.isCamera!==!0){g0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(S!==null)S.renderStart(k,j);let m=w0.enabled===!0&&w0.isPresenting===!0,b=V!==null&&(x===null||m)&&V.begin(w,x);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(w0.enabled===!0&&w0.isPresenting===!0&&(V===null||V.isCompositing()===!1)){if(w0.cameraAutoUpdate===!0)w0.updateCamera(j);j=w0.getCamera()}if(k.isScene===!0)k.onBeforeRender(w,k,j,x);if(_=N0.get(k,D.length),_.init(j),_.state.textureUnits=p0.getTextureUnits(),D.push(_),V0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera)K0.setFromArrayCamera(j);else t.setFromProjectionMatrix(V0,Z$,j.reversedDepth);if(z0=this.localClippingEnabled,X0=l.init(this.clippingPlanes,z0),L=Y0.get(k,P.length),L.init(),P.push(L),this.info.render.frame++,w0.enabled===!0&&w0.isPresenting===!0){let A0=w.xr.getDepthSensingMesh();if(A0!==null)C6(A0,j,-1/0,w.sortObjects)}if(C6(k,j,0,w.sortObjects),L.finish(),S!==null)S.updateLights(_.state.lightsArray);if(w.sortObjects===!0)L.sort(L0,QJ);if(o0=w0.enabled===!1||w0.isPresenting===!1||w0.hasDepthSensing()===!1,o0)U0.addToRenderList(L,k);if(this.info.autoReset===!0)this.info.reset();if(X0===!0)l.beginShadows();let g=_.state.shadowsArray;if(o.render(g,k,j),X0===!0)l.endShadows();if((b&&V.hasRenderPass())===!1){let{opaque:A0,transmissive:G0}=L;if(_.setupLights(),j.isArrayCamera){let k0=j.cameras;if(G0.length>0)for(let C0=0,l0=k0.length;C0<l0;C0++){let r0=k0[C0];d$(A0,G0,k,r0)}if(o0)U0.render(k);for(let C0=0,l0=k0.length;C0<l0;C0++){let r0=k0[C0];l$(L,k,r0,r0.viewport)}}else{if(G0.length>0)d$(A0,G0,k,j);if(o0)U0.render(k);l$(L,k,j)}}if(x!==null&&n===0)p0.updateMultisampleRenderTarget(x),p0.updateRenderTargetMipmap(x);if(b)V.end(w);if(k.isScene===!0)k.onAfterRender(w,k,j);if(H0.resetDefaultState(),Z0=-1,d=null,D.pop(),D.length>0){if(_=D[D.length-1],p0.setTextureUnits(_.state.textureUnits),X0===!0)l.setGlobalState(w.clippingPlanes,_.state.camera)}else _=null;if(P.pop(),P.length>0)L=P[P.length-1];else L=null;if(S!==null)S.renderEnd()};function C6(k,j,m,b){if(k.visible===!1)return;if(k.layers.test(j.layers)){if(k.isGroup)m=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(j)}else if(k.isLight){if(_.pushLight(k),k.castShadow)_.pushShadow(k)}else if(k.isSprite){let A0=j.isArrayCamera?K0:t;if(!k.frustumCulled||k.intersectsFrustum(A0)){if(b)T0.setFromMatrixPosition(k.matrixWorld).applyMatrix4(V0);let G0=h.update(k),k0=k.material;if(k0.visible)L.push(k,G0,k0,m,T0.z,null,j)}}else if(k.isMesh||k.isLine||k.isPoints){let A0=j.isArrayCamera?K0:t;if(!k.frustumCulled||k.intersectsFrustum(A0)){let G0=h.update(k),k0=k.material;if(b){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();T0.copy(k.boundingSphere.center)}else{if(G0.boundingSphere===null)G0.computeBoundingSphere();T0.copy(G0.boundingSphere.center)}T0.applyMatrix4(k.matrixWorld).applyMatrix4(V0)}if(Array.isArray(k0)){let C0=G0.groups;for(let l0=0,r0=C0.length;l0<r0;l0++){let _0=C0[l0],t0=k0[_0.materialIndex];if(t0&&t0.visible)L.push(k,G0,t0,m,T0.z,_0,j)}}else if(k0.visible)L.push(k,G0,k0,m,T0.z,null,j)}}}let E0=k.children;for(let A0=0,G0=E0.length;A0<G0;A0++)C6(E0[A0],j,m,b)}function l$(k,j,m,b){let{opaque:g,transmissive:E0,transparent:A0}=k;if(_.setupLightsView(m),X0===!0)l.setGlobalState(w.clippingPlanes,m);if(b)D0.viewport(a.copy(b));if(g.length>0)G7(g,j,m);if(E0.length>0)G7(E0,j,m);if(A0.length>0)G7(A0,j,m);D0.buffers.depth.setTest(!0),D0.buffers.depth.setMask(!0),D0.buffers.color.setMask(!0),D0.setPolygonOffset(!1)}function d$(k,j,m,b){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[b.id]===void 0){let _0=d0.has("EXT_color_buffer_half_float")||d0.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[b.id]=new cJ(1,1,{generateMipmaps:!0,type:_0?Z9:tJ,minFilter:w9,samples:Math.max(4,OJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:e0.workingColorSpace})}let E0=_.state.transmissionRenderTarget[b.id],A0=b.viewport||a;E0.setSize(A0.z*w.transmissionResolutionScale,A0.w*w.transmissionResolutionScale);let G0=w.getRenderTarget(),k0=w.getActiveCubeFace(),C0=w.getActiveMipmapLevel();if(w.setRenderTarget(E0),w.getClearColor(i),$0=w.getClearAlpha(),$0<1)w.setClearColor(16777215,0.5);if(w.clear(),o0)U0.render(m);let l0=w.toneMapping;w.toneMapping=W9;let r0=b.viewport;if(b.viewport!==void 0)b.viewport=void 0;if(_.setupLightsView(b),X0===!0)l.setGlobalState(w.clippingPlanes,b);if(G7(k,m,b),p0.updateMultisampleRenderTarget(E0),p0.updateRenderTargetMipmap(E0),d0.has("WEBGL_multisampled_render_to_texture")===!1){let _0=!1;for(let t0=0,RJ=j.length;t0<RJ;t0++){let EJ=j[t0],{object:UJ,geometry:wJ,material:P0,group:fJ}=EJ;if(P0.side===dJ&&UJ.layers.test(b.layers)){let ZJ=P0.side;P0.side=yJ,P0.needsUpdate=!0,u$(UJ,m,b,wJ,P0,fJ),P0.side=ZJ,P0.needsUpdate=!0,_0=!0}}if(_0===!0)p0.updateMultisampleRenderTarget(E0),p0.updateRenderTargetMipmap(E0)}if(w.setRenderTarget(G0,k0,C0),w.setClearColor(i,$0),r0!==void 0)b.viewport=r0;w.toneMapping=l0}function G7(k,j,m){let b=j.isScene===!0?j.overrideMaterial:null;for(let g=0,E0=k.length;g<E0;g++){let A0=k[g],{object:G0,geometry:k0,group:C0}=A0,l0=A0.material;if(l0.allowOverride===!0&&b!==null)l0=b;if(G0.layers.test(m.layers))u$(G0,j,m,k0,l0,C0)}}function u$(k,j,m,b,g,E0){if(S!==null&&g.isNodeMaterial)S.setObject(k,g);if(k.onBeforeRender(w,j,m,b,g,E0),k.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),g.onBeforeRender(w,j,m,b,k,E0),g.transparent===!0&&g.side===dJ&&g.forceSinglePass===!1)g.side=yJ,g.needsUpdate=!0,w.renderBufferDirect(m,j,b,g,k,E0),g.side=k8,g.needsUpdate=!0,w.renderBufferDirect(m,j,b,g,k,E0),g.side=dJ;else w.renderBufferDirect(m,j,b,g,k,E0);k.onAfterRender(w,j,m,b,g,E0)}function c$(k){let j=0;for(let m of k)if(m.texture!==null)j++;return j}function _8(k,j,m){if(j.isScene!==!0)j=s0;let b=h0.get(k),g=_.state.lights,E0=_.state.shadowsArray,A0=g.state.version,G0=J0.getParameters(k,g.state,E0,j,m,_.state.lightProbeGridArray),k0=J0.getProgramCacheKey(G0),C0=b.programs;b.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?j.environment:null,b.fog=j.fog;let l0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(b.envMap=VJ.get(k.envMap||b.environment,l0),b.envMapRotation=b.environment!==null&&k.envMap===null?j.environmentRotation:k.envMapRotation,C0===void 0)k.addEventListener("dispose",M0),C0=new Map,b.programs=C0,b.programVariants=new Map;let r0=C0.get(k0);if(r0!==void 0){if(b.currentProgram===r0&&b.lightsStateVersion===A0)return s$(k,G0),r0}else{if(G0.uniforms=J0.getUniforms(k),S!==null&&k.isNodeMaterial)S.build(k,m,G0);k.onBeforeCompile(G0,w),r0=J0.acquireProgram(G0,k0),C0.set(k0,r0),b.uniforms=G0.uniforms}let _0=b.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)_0.clippingPlanes=l.uniform;if(s$(k,G0),b.needsLights=TK(k),b.lightsStateVersion=A0,b.needsLights)_0.ambientLightColor.value=g.state.ambient,_0.lightProbe.value=g.state.probe,_0.sunLights.value=g.state.sun,_0.sunLightShadows.value=g.state.sunShadow,_0.directionalLights.value=g.state.directional,_0.directionalLightShadows.value=g.state.directionalShadow,_0.spotLights.value=g.state.spot,_0.spotLightShadows.value=g.state.spotShadow,_0.rectAreaLights.value=g.state.rectArea,_0.ltc_1.value=g.state.rectAreaLTC1,_0.ltc_2.value=g.state.rectAreaLTC2,_0.pointLights.value=g.state.point,_0.pointLightShadows.value=g.state.pointShadow,_0.hemisphereLights.value=g.state.hemi,_0.sunShadowMatrix.value=g.state.sunShadowMatrix,_0.sunShadowCascade.value=g.state.sunShadowCascade,_0.directionalShadowMatrix.value=g.state.directionalShadowMatrix,_0.spotLightMatrix.value=g.state.spotLightMatrix,_0.spotLightMap.value=g.state.spotLightMap,_0.pointShadowMatrix.value=g.state.pointShadowMatrix;return b.numLightProbeGrids=c$(_.state.lightProbeGridArray),b.currentProgram=r0,b.uniformsList=null,r0}function PK(k,j,m,b,g){let E0=h0.get(k),A0=E0.currentProgram.id+","+b+","+g,G0=E0.programVariants.get(A0);if(G0===void 0)G0=_8(k,j,m),E0.programVariants.set(A0,G0);else E0.currentProgram=G0,E0.uniformsList=null,E0.outputColorSpace=b,E0.toneMapping=g;return G0}function n$(k){if(k.uniformsList===null){let j=k.currentProgram.getUniforms();k.uniformsList=X7.seqWithValue(j.seq,k.uniforms)}return k.uniformsList}function s$(k,j){let m=h0.get(k);m.outputColorSpace=j.outputColorSpace,m.batching=j.batching,m.batchingColor=j.batchingColor,m.instancing=j.instancing,m.instancingColor=j.instancingColor,m.instancingMorph=j.instancingMorph,m.skinning=j.skinning,m.morphTargets=j.morphTargets,m.morphNormals=j.morphNormals,m.morphColors=j.morphColors,m.morphTargetsCount=j.morphTargetsCount,m.numClippingPlanes=j.numClippingPlanes,m.numIntersection=j.numClipIntersection,m.vertexAlphas=j.vertexAlphas,m.vertexTangents=j.vertexTangents,m.toneMapping=j.toneMapping}function CK(k,j,m,b,g){if(j.isScene!==!0)j=s0;p0.resetTextureUnits();let E0=j.fog,A0=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?j.environment:null,G0=x===null?w.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:e0.workingColorSpace,k0=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,C0=VJ.get(b.envMap||A0,k0),l0=b.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,r0=!!m.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),_0=!!m.morphAttributes.position,t0=!!m.morphAttributes.normal,RJ=!!m.morphAttributes.color,EJ=W9;if(b.toneMapped){if(x===null||x.isXRRenderTarget===!0)EJ=w.toneMapping}let UJ=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,wJ=UJ!==void 0?UJ.length:0,P0=h0.get(b),fJ=_.state.lights;if(X0===!0){if(z0===!0||k!==d){let qJ=k===d&&b.id===Z0;l.setState(b,k,qJ)}}let ZJ=!1,f9=!1;if(b.version===P0.__version){if(P0.needsLights&&P0.lightsStateVersion!==fJ.state.version)ZJ=!0;else if(g.isBatchedMesh&&P0.batching===!1)ZJ=!0;else if(!g.isBatchedMesh&&P0.batching===!0)ZJ=!0;else if(g.isBatchedMesh&&P0.batchingColor===!0&&g._colorsTexture===null)ZJ=!0;else if(g.isBatchedMesh&&P0.batchingColor===!1&&g._colorsTexture!==null)ZJ=!0;else if(g.isInstancedMesh&&P0.instancing===!1)ZJ=!0;else if(!g.isInstancedMesh&&P0.instancing===!0)ZJ=!0;else if(g.isSkinnedMesh&&P0.skinning===!1)ZJ=!0;else if(!g.isSkinnedMesh&&P0.skinning===!0)ZJ=!0;else if(g.isInstancedMesh&&P0.instancingColor===!0&&g.instanceColor===null)ZJ=!0;else if(g.isInstancedMesh&&P0.instancingColor===!1&&g.instanceColor!==null)ZJ=!0;else if(g.isInstancedMesh&&P0.instancingMorph===!0&&g.morphTexture===null)ZJ=!0;else if(g.isInstancedMesh&&P0.instancingMorph===!1&&g.morphTexture!==null)ZJ=!0;else if(P0.envMap!==C0)ZJ=!0;else if(b.fog===!0&&P0.fog!==E0)ZJ=!0;else if(P0.numClippingPlanes!==void 0&&(P0.numClippingPlanes!==l.numPlanes||P0.numIntersection!==l.numIntersection))ZJ=!0;else if(P0.vertexAlphas!==l0)ZJ=!0;else if(P0.vertexTangents!==r0)ZJ=!0;else if(P0.morphTargets!==_0)ZJ=!0;else if(P0.morphNormals!==t0)ZJ=!0;else if(P0.morphColors!==RJ)ZJ=!0;else if(P0.morphTargetsCount!==wJ)ZJ=!0;else if(P0.numLightProbeGrids!==c$(_.state.lightProbeGridArray))ZJ=!0;else if(P0.outputColorSpace!==G0||P0.toneMapping!==EJ)f9=!0}else ZJ=!0,P0.__version=b.version;let TJ=P0.currentProgram;if(ZJ===!0||f9===!0){if(TJ=f9===!0?PK(b,j,g,G0,EJ):_8(b,j,g),S&&b.isNodeMaterial)S.onUpdateProgram(b,TJ,P0)}let N7=!1,V9=!1,h9=!1,$J=TJ.getUniforms(),PJ=P0.uniforms;if(D0.useProgram(TJ.program))N7=!0,V9=!0,h9=!0;if(b.id!==Z0)Z0=b.id,V9=!0;if(N7||d!==k){if(D0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();$J.setValue(y,"projectionMatrix",k.projectionMatrix),$J.setValue(y,"viewMatrix",k.matrixWorldInverse);let AJ=$J.map.cameraPosition;if(AJ!==void 0)AJ.setValue(y,f0.setFromMatrixPosition(k.matrixWorld));if(OJ.logarithmicDepthBuffer)$J.setValue(y,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)$J.setValue(y,"isOrthographic",k.isOrthographicCamera===!0);if(d!==k)d=k,V9=!0,h9=!0}if(P0.needsLights){if(fJ.state.sunShadowMap.length>0)$J.setValue(y,"sunShadowMap",fJ.state.sunShadowMap,p0);if(fJ.state.directionalShadowMap.length>0)$J.setValue(y,"directionalShadowMap",fJ.state.directionalShadowMap,p0);if(fJ.state.spotShadowMap.length>0)$J.setValue(y,"spotShadowMap",fJ.state.spotShadowMap,p0);if(fJ.state.pointShadowMap.length>0)$J.setValue(y,"pointShadowMap",fJ.state.pointShadowMap,p0)}if(g.isSkinnedMesh){$J.setOptional(y,g,"bindMatrix"),$J.setOptional(y,g,"bindMatrixInverse");let qJ=g.skeleton;if(qJ){if(qJ.boneTexture===null)qJ.computeBoneTexture();$J.setValue(y,"boneTexture",qJ.boneTexture,p0)}}if(g.isBatchedMesh){if($J.setOptional(y,g,"batchingTexture"),$J.setValue(y,"batchingTexture",g._matricesTexture,p0),$J.setOptional(y,g,"batchingIdTexture"),$J.setValue(y,"batchingIdTexture",g._indirectTexture,p0),$J.setOptional(y,g,"batchingColorTexture"),g._colorsTexture!==null)$J.setValue(y,"batchingColorTexture",g._colorsTexture,p0)}let iJ=m.morphAttributes;if(iJ.position!==void 0||iJ.normal!==void 0||iJ.color!==void 0)T.update(g,m,TJ);if(V9||P0.receiveShadow!==g.receiveShadow)P0.receiveShadow=g.receiveShadow,$J.setValue(y,"receiveShadow",g.receiveShadow);if((b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&j.environment!==null)PJ.envMapIntensity.value=j.environmentIntensity;if(PJ.dfgLUT!==void 0)PJ.dfgLUT.value=AN();if(V9){if($J.setValue(y,"toneMappingExposure",w.toneMappingExposure),P0.needsLights)wK(PJ,h9);if(E0&&b.fog===!0)e.refreshFogUniforms(PJ,E0);if(e.refreshMaterialUniforms(PJ,b,y0,j0,_.state.transmissionRenderTarget[k.id]),P0.needsLights&&P0.numLightProbeGrids>0){let qJ=B,AJ=0;for(let X9 of _.state.lightProbeGridArray){if(X9.texture===null)continue;qJ.textures[AJ]=X9.texture,qJ.min[AJ]=X9.boundingBox.min,qJ.max[AJ]=X9.boundingBox.max,qJ.resolution[AJ]=X9.resolution,AJ++}for(let X9 in qJ)qJ[X9].length=AJ;PJ.probesSH.value=qJ.textures,PJ.probesMin.value=qJ.min,PJ.probesMax.value=qJ.max,PJ.probesResolution.value=qJ.resolution}X7.upload(y,n$(P0),PJ,p0)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0)X7.upload(y,n$(P0),PJ,p0),b.uniformsNeedUpdate=!1;if(b.isSpriteMaterial)$J.setValue(y,"center",g.center);if($J.setValue(y,"modelViewMatrix",g.modelViewMatrix),$J.setValue(y,"normalMatrix",g.normalMatrix),$J.setValue(y,"modelMatrix",g.matrixWorld),b.uniformsGroups!==void 0){let qJ=b.uniformsGroups;for(let AJ=0,X9=qJ.length;AJ<X9;AJ++){let o$=qJ[AJ];F0.update(o$,TJ),F0.bind(o$,TJ)}}return TJ}function wK(k,j){k.ambientLightColor.needsUpdate=j,k.lightProbe.needsUpdate=j,k.sunLights.needsUpdate=j,k.sunLightShadows.needsUpdate=j,k.directionalLights.needsUpdate=j,k.directionalLightShadows.needsUpdate=j,k.pointLights.needsUpdate=j,k.pointLightShadows.needsUpdate=j,k.spotLights.needsUpdate=j,k.spotLightShadows.needsUpdate=j,k.rectAreaLights.needsUpdate=j,k.hemisphereLights.needsUpdate=j}function TK(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return n},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(k,j,m){let b=h0.get(k);if(b.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1)b.__useRenderToTexture=!1;h0.get(k.texture).__webglTexture=j,h0.get(k.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:m,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,j){let m=h0.get(k);m.__webglFramebuffer=j,m.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(k,j=0,m=0){x=k,c=j,n=m;let b=null,g=!1,E0=!1;if(k){let G0=h0.get(k);if(G0.__useDefaultFramebuffer!==void 0){D0.bindFramebuffer(y.FRAMEBUFFER,G0.__webglFramebuffer),a.copy(k.viewport),Q0.copy(k.scissor),B0=k.scissorTest,D0.viewport(a),D0.scissor(Q0),D0.setScissorTest(B0),Z0=-1;return}else if(G0.__webglFramebuffer===void 0)p0.setupRenderTarget(k);else if(G0.__hasExternalTextures)p0.rebindTextures(k,h0.get(k.texture).__webglTexture,h0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let l0=k.depthTexture;if(G0.__boundDepthTexture!==l0){if(l0!==null&&h0.has(l0)&&(k.width!==l0.image.width||k.height!==l0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");p0.setupDepthRenderbuffer(k)}}let k0=k.texture;if(k0.isData3DTexture||k0.isDataArrayTexture||k0.isCompressedArrayTexture)E0=!0;let C0=h0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(C0[j]))b=C0[j][m];else b=C0[j];g=!0}else if(k.samples>0&&p0.useMultisampledRTT(k)===!1)b=h0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(C0))b=C0[m];else b=C0;a.copy(k.viewport),Q0.copy(k.scissor),B0=k.scissorTest}else a.copy(c0).multiplyScalar(y0).floor(),Q0.copy(b0).multiplyScalar(y0).floor(),B0=JJ;if(m!==0)b=p;if(D0.bindFramebuffer(y.FRAMEBUFFER,b))D0.drawBuffers(k,b);if(D0.viewport(a),D0.scissor(Q0),D0.setScissorTest(B0),g){let G0=h0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+j,G0.__webglTexture,m)}else if(E0){let G0=j;for(let k0=0;k0<k.textures.length;k0++){let C0=h0.get(k.textures[k0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+k0,C0.__webglTexture,m,G0)}}else if(k!==null&&m!==0){let G0=h0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,G0.__webglTexture,m)}Z0=-1};function i$(k){let j=h0.get(k);if(j.__readFormat!==k.format||j.__readType!==k.type)j.__readFormat=k.format,j.__readType=k.type,j.__formatReadable=OJ.textureFormatReadable(k.format),j.__typeReadable=OJ.textureTypeReadable(k.type);return j}if(this.readRenderTargetPixels=function(k,j,m,b,g,E0,A0,G0=0){if(!(k&&k.isWebGLRenderTarget)){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k0=h0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&A0!==void 0){if(k0=k0[A0],Array.isArray(k0))k0=k0[0]}if(k0){D0.bindFramebuffer(y.FRAMEBUFFER,k0);try{let C0=k.textures[G0],l0=C0.format,r0=C0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+G0);let _0=i$(C0);if(_0.__formatReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_0.__typeReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=k.width-b&&(m>=0&&m<=k.height-g))y.readPixels(j,m,b,g,W0.convert(l0),W0.convert(r0),E0)}finally{let C0=x!==null?h0.get(x).__webglFramebuffer:null;D0.bindFramebuffer(y.FRAMEBUFFER,C0)}}},this.readRenderTargetPixelsAsync=async function(k,j,m,b,g,E0,A0,G0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k0=h0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&A0!==void 0){if(k0=k0[A0],Array.isArray(k0))k0=k0[0]}if(k0)if(j>=0&&j<=k.width-b&&(m>=0&&m<=k.height-g)){D0.bindFramebuffer(y.FRAMEBUFFER,k0);let C0=k.textures[G0],l0=C0.format,r0=C0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+G0);let _0=i$(C0);if(_0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let t0=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,t0),y.bufferData(y.PIXEL_PACK_BUFFER,E0.byteLength,y.STREAM_READ),y.readPixels(j,m,b,g,W0.convert(l0),W0.convert(r0),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let RJ=x!==null?h0.get(x).__webglFramebuffer:null;D0.bindFramebuffer(y.FRAMEBUFFER,RJ);let EJ=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await _Z(y,EJ,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,t0),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,E0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(t0),y.deleteSync(EJ),E0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,j=null,m=0){let b=Math.pow(2,-m),g=Math.floor(k.image.width*b),E0=Math.floor(k.image.height*b),A0=j!==null?j.x:0,G0=j!==null?j.y:0;p0.setTexture2D(k,0),y.copyTexSubImage2D(y.TEXTURE_2D,m,0,0,A0,G0,g,E0),D0.unbindTexture()},this.copyTextureToTexture=function(k,j,m=null,b=null,g=0,E0=0){let A0,G0,k0,C0,l0,r0,_0,t0,RJ,EJ=k.isCompressedTexture?k.mipmaps[E0]:k.image;if(m!==null)A0=m.max.x-m.min.x,G0=m.max.y-m.min.y,k0=m.isBox3?m.max.z-m.min.z:1,C0=m.min.x,l0=m.min.y,r0=m.isBox3?m.min.z:0;else{let $J=Math.pow(2,-g);if(A0=Math.floor(EJ.width*$J),G0=Math.floor(EJ.height*$J),k.isDataArrayTexture)k0=EJ.depth;else if(k.isData3DTexture)k0=Math.floor(EJ.depth*$J);else k0=1;C0=0,l0=0,r0=0}if(b!==null)_0=b.x,t0=b.y,RJ=b.z;else _0=0,t0=0,RJ=0;let UJ=W0.convert(j.format),wJ=W0.convert(j.type),P0;if(j.isData3DTexture)p0.setTexture3D(j,0),P0=y.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)p0.setTexture2DArray(j,0),P0=y.TEXTURE_2D_ARRAY;else p0.setTexture2D(j,0),P0=y.TEXTURE_2D;D0.activeTexture(y.TEXTURE0),D0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,j.flipY),D0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D0.pixelStorei(y.UNPACK_ALIGNMENT,j.unpackAlignment);let fJ=D0.getParameter(y.UNPACK_ROW_LENGTH),ZJ=D0.getParameter(y.UNPACK_IMAGE_HEIGHT),f9=D0.getParameter(y.UNPACK_SKIP_PIXELS),TJ=D0.getParameter(y.UNPACK_SKIP_ROWS),N7=D0.getParameter(y.UNPACK_SKIP_IMAGES);D0.pixelStorei(y.UNPACK_ROW_LENGTH,EJ.width),D0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,EJ.height),D0.pixelStorei(y.UNPACK_SKIP_PIXELS,C0),D0.pixelStorei(y.UNPACK_SKIP_ROWS,l0),D0.pixelStorei(y.UNPACK_SKIP_IMAGES,r0);let V9=k.isDataArrayTexture||k.isData3DTexture,h9=j.isDataArrayTexture||j.isData3DTexture;if(k.isDepthTexture){let $J=h0.get(k),PJ=h0.get(j),iJ=h0.get($J.__renderTarget),qJ=h0.get(PJ.__renderTarget);D0.bindFramebuffer(y.READ_FRAMEBUFFER,iJ.__webglFramebuffer),D0.bindFramebuffer(y.DRAW_FRAMEBUFFER,qJ.__webglFramebuffer);for(let AJ=0;AJ<k0;AJ++){if(V9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,h0.get(k).__webglTexture,g,r0+AJ),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,h0.get(j).__webglTexture,E0,RJ+AJ);y.blitFramebuffer(C0,l0,C0+A0,l0+G0,_0,t0,_0+A0,t0+G0,y.DEPTH_BUFFER_BIT,y.NEAREST)}D0.bindFramebuffer(y.READ_FRAMEBUFFER,null),D0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(g!==0||k.isRenderTargetTexture||h0.has(k)){let $J=h0.get(k),PJ=h0.get(j);D0.bindFramebuffer(y.READ_FRAMEBUFFER,r),D0.bindFramebuffer(y.DRAW_FRAMEBUFFER,C);for(let iJ=0;iJ<k0;iJ++){if(V9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,$J.__webglTexture,g,r0+iJ);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,$J.__webglTexture,g);if(h9)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,PJ.__webglTexture,E0,RJ+iJ);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,PJ.__webglTexture,E0);if(g!==0)y.blitFramebuffer(C0,l0,C0+A0,l0+G0,_0,t0,_0+A0,t0+G0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(h9)y.copyTexSubImage3D(P0,E0,_0,t0,RJ+iJ,C0,l0,A0,G0);else y.copyTexSubImage2D(P0,E0,_0,t0,C0,l0,A0,G0)}D0.bindFramebuffer(y.READ_FRAMEBUFFER,null),D0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(h9)if(k.isDataTexture||k.isData3DTexture)y.texSubImage3D(P0,E0,_0,t0,RJ,A0,G0,k0,UJ,wJ,EJ.data);else if(j.isCompressedArrayTexture)y.compressedTexSubImage3D(P0,E0,_0,t0,RJ,A0,G0,k0,UJ,EJ.data);else y.texSubImage3D(P0,E0,_0,t0,RJ,A0,G0,k0,UJ,wJ,EJ);else if(k.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,E0,_0,t0,A0,G0,UJ,wJ,EJ.data);else if(k.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,E0,_0,t0,EJ.width,EJ.height,UJ,EJ.data);else y.texSubImage2D(y.TEXTURE_2D,E0,_0,t0,A0,G0,UJ,wJ,EJ);if(D0.pixelStorei(y.UNPACK_ROW_LENGTH,fJ),D0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ZJ),D0.pixelStorei(y.UNPACK_SKIP_PIXELS,f9),D0.pixelStorei(y.UNPACK_SKIP_ROWS,TJ),D0.pixelStorei(y.UNPACK_SKIP_IMAGES,N7),E0===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0)y.generateMipmap(P0);D0.unbindTexture()},this.initRenderTarget=function(k){if(h0.get(k).__webglFramebuffer===void 0)p0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)p0.setTextureCube(k,0);else if(k.isData3DTexture)p0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)p0.setTexture2DArray(k,0);else p0.setTexture2D(k,0);D0.unbindTexture()},this.resetState=function(){c=0,n=0,x=null,D0.reset(),H0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Z$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=e0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=e0._getUnpackColorSpace()}}globalThis.THREE={ACESFilmicToneMapping:d8,BackSide:yJ,BoxGeometry:y9,BufferGeometry:hJ,CanvasTexture:K6,Color:i0,ConeGeometry:t8,CylinderGeometry:I8,DirectionalLight:k6,DoubleSide:dJ,ExtrudeGeometry:Q7,Float32BufferAttribute:GJ,FogExp2:a8,Group:P9,HemisphereLight:O6,IcosahedronGeometry:$7,InstancedMesh:$6,Matrix4:KJ,Mesh:pJ,MeshBasicMaterial:r8,MeshStandardMaterial:q6,Object3D:kJ,PerspectiveCamera:bJ,PlaneGeometry:a9,Raycaster:L6,RepeatWrapping:p7,Scene:r7,ShaderMaterial:eJ,Shape:J7,SphereGeometry:W7,SRGBColorSpace:o7,TorusGeometry:Z7,Vector2:q0,Vector3:v,WebGLRenderer:g$};})();
