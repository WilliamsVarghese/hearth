(()=>{var pT=Object.create;var V0=Object.defineProperty;var mT=Object.getOwnPropertyDescriptor;var gT=Object.getOwnPropertyNames;var xT=Object.getPrototypeOf,yT=Object.prototype.hasOwnProperty;var Bi=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var _T=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of gT(e))!yT.call(t,i)&&i!==a&&V0(t,i,{get:()=>e[i],enumerable:!(n=mT(e,i))||n.enumerable});return t};var wc=(t,e,a)=>(a=t!=null?pT(xT(t)):{},_T(e||!t||!t.__esModule?V0(a,"default",{value:t,enumerable:!0}):a,t));var ty=Bi(ze=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pp=Symbol.for("react.transitional.element"),vT=Symbol.for("react.portal"),ST=Symbol.for("react.fragment"),MT=Symbol.for("react.strict_mode"),bT=Symbol.for("react.profiler"),TT=Symbol.for("react.consumer"),CT=Symbol.for("react.context"),AT=Symbol.for("react.forward_ref"),LT=Symbol.for("react.suspense"),ET=Symbol.for("react.memo"),Y0=Symbol.for("react.lazy"),wT=Symbol.for("react.activity"),IT=Symbol.for("react.view_transition"),G0=Symbol.iterator;function RT(t){return t===null||typeof t!="object"?null:(t=G0&&t[G0]||t["@@iterator"],typeof t=="function"?t:null)}var Z0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},K0=Object.assign,J0={};function Rr(t,e,a){this.props=t,this.context=e,this.refs=J0,this.updater=a||Z0}Rr.prototype.isReactComponent={};Rr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Rr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Q0(){}Q0.prototype=Rr.prototype;function mp(t,e,a){this.props=t,this.context=e,this.refs=J0,this.updater=a||Z0}var gp=mp.prototype=new Q0;gp.constructor=mp;K0(gp,Rr.prototype);gp.isPureReactComponent=!0;var q0=Array.isArray;function hp(){}var bt={H:null,A:null,T:null,S:null},j0=Object.prototype.hasOwnProperty;function xp(t,e,a){var n=a.ref;return{$$typeof:pp,type:t,key:e,ref:n!==void 0?n:null,props:a}}function DT(t,e){return xp(t.type,e,t.props)}function yp(t){return typeof t=="object"&&t!==null&&t.$$typeof===pp}function PT(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var X0=/\/+/g;function dp(t,e){return typeof t=="object"&&t!==null&&t.key!=null?PT(""+t.key):e.toString(36)}function UT(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(hp,hp):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ir(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case pp:case vT:r=!0;break;case Y0:return r=t._init,Ir(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+dp(t,0):n,q0(i)?(a="",r!=null&&(a=r.replace(X0,"$&/")+"/"),Ir(i,e,a,"",function(u){return u})):i!=null&&(yp(i)&&(i=DT(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(X0,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(q0(t))for(var l=0;l<t.length;l++)n=t[l],s=o+dp(n,l),r+=Ir(n,e,a,s,i);else if(l=RT(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+dp(n,l++),r+=Ir(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Ir(UT(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Ic(t,e,a){if(t==null)return t;var n=[],i=0;return Ir(t,n,"","",function(s){return e.call(a,s,i++)}),n}function OT(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var W0=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function $0(t){var e=bt.T,a={};a.types=e!==null?e.types:null,bt.T=a;try{var n=t(),i=bt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(hp,W0)}catch(s){W0(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),bt.T=e}}function ey(t){var e=bt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else $0(ey.bind(null,t))}var NT={map:Ic,forEach:function(t,e,a){Ic(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Ic(t,function(){e++}),e},toArray:function(t){return Ic(t,function(e){return e})||[]},only:function(t){if(!yp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ze.Activity=wT;ze.Children=NT;ze.Component=Rr;ze.Fragment=ST;ze.Profiler=bT;ze.PureComponent=mp;ze.StrictMode=MT;ze.Suspense=LT;ze.ViewTransition=IT;ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=bt;ze.__COMPILER_RUNTIME={__proto__:null,c:function(t){return bt.H.useMemoCache(t)}};ze.addTransitionType=ey;ze.cache=function(t){return function(){return t.apply(null,arguments)}};ze.cacheSignal=function(){return null};ze.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=K0({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!j0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return xp(t.type,i,n)};ze.createContext=function(t){return t={$$typeof:CT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:TT,_context:t},t};ze.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)j0.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return xp(t,s,i)};ze.createRef=function(){return{current:null}};ze.forwardRef=function(t){return{$$typeof:AT,render:t}};ze.isValidElement=yp;ze.lazy=function(t){return{$$typeof:Y0,_payload:{_status:-1,_result:t},_init:OT}};ze.memo=function(t,e){return{$$typeof:ET,type:t,compare:e===void 0?null:e}};ze.startTransition=$0;ze.unstable_useCacheRefresh=function(){return bt.H.useCacheRefresh()};ze.use=function(t){return bt.H.use(t)};ze.useActionState=function(t,e,a){return bt.H.useActionState(t,e,a)};ze.useCallback=function(t,e){return bt.H.useCallback(t,e)};ze.useContext=function(t){return bt.H.useContext(t)};ze.useDebugValue=function(){};ze.useDeferredValue=function(t,e){return bt.H.useDeferredValue(t,e)};ze.useEffect=function(t,e){return bt.H.useEffect(t,e)};ze.useEffectEvent=function(t){return bt.H.useEffectEvent(t)};ze.useId=function(){return bt.H.useId()};ze.useImperativeHandle=function(t,e,a){return bt.H.useImperativeHandle(t,e,a)};ze.useInsertionEffect=function(t,e){return bt.H.useInsertionEffect(t,e)};ze.useLayoutEffect=function(t,e){return bt.H.useLayoutEffect(t,e)};ze.useMemo=function(t,e){return bt.H.useMemo(t,e)};ze.useOptimistic=function(t,e){return bt.H.useOptimistic(t,e)};ze.useReducer=function(t,e,a){return bt.H.useReducer(t,e,a)};ze.useRef=function(t){return bt.H.useRef(t)};ze.useState=function(t){return bt.H.useState(t)};ze.useSyncExternalStore=function(t,e,a){return bt.H.useSyncExternalStore(t,e,a)};ze.useTransition=function(){return bt.H.useTransition()};ze.version="19.3.1"});var Dr=Bi((v3,ay)=>{"use strict";ay.exports=ty()});var dy=Bi(It=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Mp(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<Rc(i,e))t[n]=e,t[a]=i,a=n;else break e}}function Hn(t){return t.length===0?null:t[0]}function Pc(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>Rc(o,a))l<i&&0>Rc(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>Rc(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function Rc(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}It.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ny=performance,It.unstable_now=function(){return ny.now()}):(_p=Date,iy=_p.now(),It.unstable_now=function(){return _p.now()-iy});var ny,_p,iy,ui=[],Fi=[],BT=1,rn=null,pa=3,bp=!1,xl=!1,yl=!1,Tp=!1,oy=typeof setTimeout=="function"?setTimeout:null,ly=typeof clearTimeout=="function"?clearTimeout:null,sy=typeof setImmediate<"u"?setImmediate:null;function Dc(t){for(var e=Hn(Fi);e!==null;){if(e.callback===null)Pc(Fi);else if(e.startTime<=t)Pc(Fi),e.sortIndex=e.expirationTime,Mp(ui,e);else break;e=Hn(Fi)}}function Cp(t){if(yl=!1,Dc(t),!xl)if(Hn(ui)!==null)xl=!0,Ur||(Ur=!0,Pr());else{var e=Hn(Fi);e!==null&&Ap(Cp,e.startTime-t)}}var Ur=!1,_l=-1,uy=5,cy=-1;function fy(){return Tp?!0:!(It.unstable_now()-cy<uy)}function vp(){if(Tp=!1,Ur){var t=It.unstable_now();cy=t;var e=!0;try{e:{xl=!1,yl&&(yl=!1,ly(_l),_l=-1),bp=!0;var a=pa;try{t:{for(Dc(t),rn=Hn(ui);rn!==null&&!(rn.expirationTime>t&&fy());){var n=rn.callback;if(typeof n=="function"){rn.callback=null,pa=rn.priorityLevel;var i=n(rn.expirationTime<=t);if(t=It.unstable_now(),typeof i=="function"){rn.callback=i,Dc(t),e=!0;break t}rn===Hn(ui)&&Pc(ui),Dc(t)}else Pc(ui);rn=Hn(ui)}if(rn!==null)e=!0;else{var s=Hn(Fi);s!==null&&Ap(Cp,s.startTime-t),e=!1}}break e}finally{rn=null,pa=a,bp=!1}e=void 0}}finally{e?Pr():Ur=!1}}}var Pr;typeof sy=="function"?Pr=function(){sy(vp)}:typeof MessageChannel<"u"?(Sp=new MessageChannel,ry=Sp.port2,Sp.port1.onmessage=vp,Pr=function(){ry.postMessage(null)}):Pr=function(){oy(vp,0)};var Sp,ry;function Ap(t,e){_l=oy(function(){t(It.unstable_now())},e)}It.unstable_IdlePriority=5;It.unstable_ImmediatePriority=1;It.unstable_LowPriority=4;It.unstable_NormalPriority=3;It.unstable_Profiling=null;It.unstable_UserBlockingPriority=2;It.unstable_cancelCallback=function(t){t.callback=null};It.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):uy=0<t?Math.floor(1e3/t):5};It.unstable_getCurrentPriorityLevel=function(){return pa};It.unstable_next=function(t){switch(pa){case 1:case 2:case 3:var e=3;break;default:e=pa}var a=pa;pa=e;try{return t()}finally{pa=a}};It.unstable_requestPaint=function(){Tp=!0};It.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=pa;pa=t;try{return e()}finally{pa=a}};It.unstable_scheduleCallback=function(t,e,a){var n=It.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:BT++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Mp(Fi,t),Hn(ui)===null&&t===Hn(Fi)&&(yl?(ly(_l),_l=-1):yl=!0,Ap(Cp,a-n))):(t.sortIndex=i,Mp(ui,t),xl||bp||(xl=!0,Ur||(Ur=!0,Pr()))),t};It.unstable_shouldYield=fy;It.unstable_wrapCallback=function(t){var e=pa;return function(){var a=pa;pa=e;try{return t.apply(this,arguments)}finally{pa=a}}}});var py=Bi((M3,hy)=>{"use strict";hy.exports=dy()});var xy=Bi(ma=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var FT=Dr();function gy(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zi(){}var Ma={d:{f:zi,r:function(){throw Error(gy(522))},D:zi,C:zi,L:zi,m:zi,X:zi,S:zi,M:zi},p:0,findDOMNode:null},zT=Symbol.for("react.portal"),kT=Symbol.for("react.recoverable"),my=Symbol.for("react.optimistic_key");function HT(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zT,key:n==null?null:n===my?my:""+n,children:t,containerInfo:e,implementation:a}}var vl=FT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Uc(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}ma.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ma;ma.browser=function(t){return{$$typeof:kT,_reason:t}};ma.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(gy(299));return HT(t,e,null,a)};ma.flushSync=function(t){var e=vl.T,a=Ma.p;try{if(vl.T=null,Ma.p=2,t)return t()}finally{vl.T=e,Ma.p=a,Ma.d.f()}};ma.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ma.d.C(t,e))};ma.prefetchDNS=function(t){typeof t=="string"&&Ma.d.D(t)};ma.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Uc(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Ma.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&Ma.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};ma.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Uc(e.as,e.crossOrigin);Ma.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Ma.d.M(t)};ma.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Uc(a,e.crossOrigin);Ma.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};ma.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Uc(e.as,e.crossOrigin);Ma.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Ma.d.m(t)};ma.requestFormReset=function(t){Ma.d.r(t)};ma.unstable_batchedUpdates=function(t,e){return t(e)};ma.useFormState=function(t,e,a){return vl.H.useFormState(t,e,a)};ma.useFormStatus=function(){return vl.H.useHostTransitionStatus()};ma.version="19.3.1"});var vy=Bi((T3,_y)=>{"use strict";function yy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yy)}catch(t){console.error(t)}}yy(),_y.exports=xy()});var rb=Bi(gd=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kt=py(),sv=Dr(),VT=vy();function Z(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function rv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ou(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function ov(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function lv(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Sy(t){if(ou(t)!==t)throw Error(Z(188))}function GT(t){var e=t.alternate;if(!e){if(e=ou(t),e===null)throw Error(Z(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return Sy(i),t;if(s===n)return Sy(i),e;s=s.sibling}throw Error(Z(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(Z(189))}}if(a.alternate!==n)throw Error(Z(190))}if(a.tag!==3)throw Error(Z(188));return a.stateNode.current===a?t:e}function uv(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=uv(t),e!==null)return e;t=t.sibling}return null}function Na(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&Na(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function ar(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function My(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function cv(t){var e=[null,null],a=ar(t);return a===null||fv(e,t,a.child,{foundSelf:!1}),e}function fv(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&fv(t,e,a.child,n))return!0;a=a.sibling}return!1}function Zt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(Z(559))}}var Hr=null,im=null;function qT(t,e,a){return t===a?!0:t===e?(Hr=t,!0):!1}function XT(t,e,a){return t===a?(im=t,!1):t===e?(im!==null&&(Hr=t),!0):!1}function by(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function sm(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var St=Object.assign,WT=Symbol.for("react.element"),Oc=Symbol.for("react.transitional.element"),Ll=Symbol.for("react.portal"),Vr=Symbol.for("react.fragment"),dv=Symbol.for("react.strict_mode"),rm=Symbol.for("react.profiler"),hv=Symbol.for("react.consumer"),Yn=Symbol.for("react.context"),mg=Symbol.for("react.forward_ref"),om=Symbol.for("react.suspense"),lm=Symbol.for("react.suspense_list"),gg=Symbol.for("react.memo"),Gi=Symbol.for("react.lazy");Symbol.for("react.scope");var um=Symbol.for("react.activity"),YT=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var ZT=Symbol.for("react.memo_cache_sentinel"),cm=Symbol.for("react.view_transition"),KT=Symbol.for("react.recoverable"),Ty=Symbol.iterator;function Sl(t){return t===null||typeof t!="object"?null:(t=Ty&&t[Ty]||t["@@iterator"],typeof t=="function"?t:null)}var JT=Symbol.for("react.client.reference");function fm(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===JT?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Vr:return"Fragment";case rm:return"Profiler";case dv:return"StrictMode";case om:return"Suspense";case lm:return"SuspenseList";case um:return"Activity";case cm:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Ll:return"Portal";case Yn:return t.displayName||"Context";case hv:return(t._context.displayName||"Context")+".Consumer";case mg:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gg:return e=t.displayName||null,e!==null?e:fm(t.type)||"Memo";case Gi:e=t._payload,t=t._init;try{return fm(t(e))}catch{}}return null}var El=Array.isArray,Oe=sv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot=VT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gs={pending:!1,data:null,method:null,action:null},dm=[],Gr=-1;function ei(t){return{current:t}}function la(t){0>Gr||(t.current=dm[Gr],dm[Gr]=null,Gr--)}function At(t,e){Gr++,dm[Gr]=t.current,t.current=e}var Qn=ei(null),Xl=ei(null),ji=ei(null),Mf=ei(null);function bf(t,e){switch(At(ji,e),At(Xl,t),At(Qn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?F_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=F_(e),t=OM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}la(Qn),At(Qn,t)}function uo(){la(Qn),la(Xl),la(ji)}function hm(t){var e=t.memoizedState;e!==null&&(vo._currentValue=e.memoizedState,At(Mf,t)),e=Qn.current;var a=OM(e,t.type);e!==a&&(At(Xl,t),At(Qn,a))}function Tf(t){Xl.current===t&&(la(Qn),la(Xl)),Mf.current===t&&(la(Mf),vo._currentValue=Gs)}var Lp,Cy;function Hi(t){if(Lp===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Lp=e&&e[1]||"",Cy=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lp+t+Cy}var Ep=!1;function wp(t,e){if(!t||Ep)return"";Ep=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(x){var d=x}Reflect.construct(t,[],h)}else{try{h.call()}catch(x){d=x}h=!1;try{var p=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new t}finally{h&&(p!==void 0?Object.defineProperty(t.prototype,"props",p):delete t.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var c=`
`+l[n].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=n&&0<=i);break}}}finally{Ep=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Hi(a):""}function QT(t,e){switch(t.tag){case 26:case 27:case 5:return Hi(t.type);case 16:return Hi("Lazy");case 13:return t.child!==e&&e!==null?Hi("Suspense Fallback"):Hi("Suspense");case 19:return Hi("SuspenseList");case 0:case 15:return wp(t.type,!1);case 11:return wp(t.type.render,!1);case 1:return wp(t.type,!0);case 31:return Hi("Activity");case 30:return Hi("ViewTransition");default:return""}}function Ay(t){try{var e="",a=null;do e+=QT(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var pm=Object.prototype.hasOwnProperty,xg=Kt.unstable_scheduleCallback,Ip=Kt.unstable_cancelCallback,jT=Kt.unstable_shouldYield,$T=Kt.unstable_requestPaint,Ya=Kt.unstable_now,eC=Kt.unstable_getCurrentPriorityLevel,pv=Kt.unstable_ImmediatePriority,mv=Kt.unstable_UserBlockingPriority,Cf=Kt.unstable_NormalPriority,tC=Kt.unstable_LowPriority,gv=Kt.unstable_IdlePriority,aC=Kt.log,nC=Kt.unstable_setDisableYieldValue,lu=null,Za=null;function Wi(t){if(typeof aC=="function"&&nC(t),Za&&typeof Za.setStrictMode=="function")try{Za.setStrictMode(lu,t)}catch{}}var Ka=Math.clz32?Math.clz32:rC,iC=Math.log,sC=Math.LN2;function rC(t){return t>>>=0,t===0?32:31-(iC(t)/sC|0)|0}var Nc=256,Bc=262144,Fc=4194304;function Fs(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Qf(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Fs(n):(r&=o,r!==0?i=Fs(r):a||(a=o&~t,a!==0&&(i=Fs(a))))):(o=n&~s,o!==0?i=Fs(o):r!==0?i=Fs(r):a||(a=n&~t,a!==0&&(i=Fs(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function uu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function xv(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-Ka(a),i=1<<n;e|=t[n],a&=~i}return e}function oC(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yv(){var t=Fc;return Fc<<=1,(Fc&62914560)===0&&(Fc=4194304),t}function Rp(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function cu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function lC(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var c=31-Ka(a),h=1<<c;o[c]=0,l[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var p=d[c];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&_v(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function _v(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Ka(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function vv(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Ka(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function Sv(t,e){var a=e&-e;return a=(a&42)!==0?1:yg(a),(a&(t.suspendedLanes|e))!==0?0:a}function yg(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function _g(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Mv(){var t=ot.p;return t!==0?t:(t=window.event,t===void 0?32:nb(t.type))}function Ly(t,e){var a=ot.p;try{return ot.p=t,e()}finally{ot.p=a}}var Mi=Math.random().toString(36).slice(2),ra="__reactFiber$"+Mi,Ba="__reactProps$"+Mi,bo="__reactContainer$"+Mi,Ey="__reactEvents$"+Mi,uC="__reactListeners$"+Mi,cC="__reactHandles$"+Mi,wy="__reactResources$"+Mi,fu="__reactMarker$"+Mi,Af="__reactLoad$"+Mi;function jf(t){delete t[ra],delete t[Ba],delete t[uC],delete t[cC]}function Hs(t){var e;if(e=t[ra])return e;for(var a=t.parentNode;a;){if(e=a[bo]||a[ra]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=W_(t);t!==null;){if(a=t[ra])return a;t=W_(t)}return e}t=a,a=t.parentNode}return null}function To(t){if(t=t[ra]||t[bo]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function wl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Z(33))}function $r(t){var e=t[wy];return e||(e=t[wy]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ta(t){t[fu]=!0}function bv(t){t[Af]=void 0}var Tv=new Set,Cv={};function nr(t,e){co(t,e),co(t+"Capture",e)}function co(t,e){for(Cv[t]=e,t=0;t<e.length;t++)Tv.add(e[t])}var fC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Iy={},Ry={};function dC(t){return pm.call(Ry,t)?!0:pm.call(Iy,t)?!1:fC.test(t)?Ry[t]=!0:(Iy[t]=!0,!1)}var nt=!1;function Dy(){var t=nt;return nt=!1,t}function af(t,e,a){if(dC(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function zc(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function ci(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function Ga(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Av(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function hC(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function mm(t){if(!t._valueTracker){var e=Av(t)?"checked":"value";t._valueTracker=hC(t,e,""+t[e])}}function Lv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=Av(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var pC=/[\n"\\]/g;function fn(t){return t.replace(pC,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function gm(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ga(e)):t.value!==""+Ga(e)&&(t.value=""+Ga(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?Dp(t,Ga(t.value)):Dp(t,Ga(e)):a!=null?Dp(t,Ga(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Ga(o):t.removeAttribute("name")}function Ev(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){mm(t);return}a=a!=null?""+Ga(a):"",e=e!=null?""+Ga(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),mm(t)}function Dp(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function eo(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Ga(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function wv(t,e,a){if(e!=null&&(e=""+Ga(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Ga(a):""}function Iv(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(Z(92));if(El(n)){if(1<n.length)throw Error(Z(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Ga(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),mm(t)}function fo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var mC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Py(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||mC.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Rv(t,e,a){if(e!=null&&typeof e!="object")throw Error(Z(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",nt=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(Py(t,i,n),nt=!0)}else for(var s in e)e.hasOwnProperty(s)&&Py(t,s,e[s])}function vg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nf(t){return xC.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zn(){}var xm=null;function Sg(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var qr=null,to=null;function Uy(t){var e=To(t);if(e&&(t=e.stateNode)){var a=t[Ba]||null;e:switch(t=e.stateNode,e.type){case"input":if(gm(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Ba]||null;if(!i)throw Error(Z(90));gm(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Lv(n)}break e;case"textarea":wv(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&eo(t,!!a.multiple,e,!1)}}}var Pp=!1;function Dv(t,e,a){if(Pp)return t(e,a);Pp=!0;try{var n=t(e);return n}finally{if(Pp=!1,(qr!==null||to!==null)&&(dd(),qr&&(e=qr,t=to,to=qr=null,Uy(e),t)))for(e=0;e<t.length;e++)Uy(t[e])}}function Wl(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Ba]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Z(231,e,typeof a));return a}var gi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ym=!1;if(gi)try{Or={},Object.defineProperty(Or,"passive",{get:function(){ym=!0}}),window.addEventListener("test",Or,Or),window.removeEventListener("test",Or,Or)}catch{ym=!1}var Or,Yi=null,Mg=null,sf=null;function Pv(){if(sf)return sf;var t,e=Mg,a=e.length,n,i="value"in Yi?Yi.value:Yi.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return sf=i.slice(t,1<n?1-n:void 0)}function rf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function kc(){return!0}function Oy(){return!1}function Aa(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?kc:Oy,this.isPropagationStopped=Oy,this}return St(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=kc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=kc)},persist:function(){},isPersistent:kc}),e}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$f=Aa(hs),du=St({},hs,{view:0,detail:0}),yC=Aa(du),Up,Op,Ml,ed=St({},du,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ml&&(Ml&&t.type==="mousemove"?(Up=t.screenX-Ml.screenX,Op=t.screenY-Ml.screenY):Op=Up=0,Ml=t),Up)},movementY:function(t){return"movementY"in t?t.movementY:Op}}),Ny=Aa(ed),_C=St({},ed,{dataTransfer:0}),vC=Aa(_C),SC=St({},du,{relatedTarget:0}),Np=Aa(SC),MC=St({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),bC=Aa(MC),TC=St({},hs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),CC=Aa(TC),AC=St({},hs,{data:0}),By=Aa(AC),LC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},EC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function IC(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=wC[t])?!!e[t]:!1}function bg(){return IC}var RC=St({},du,{key:function(t){if(t.key){var e=LC[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=rf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?EC[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bg,charCode:function(t){return t.type==="keypress"?rf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?rf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),DC=Aa(RC),PC=St({},ed,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fy=Aa(PC),UC=St({},hs,{submitter:0}),OC=Aa(UC),NC=St({},du,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bg}),BC=Aa(NC),FC=St({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),zC=Aa(FC),kC=St({},ed,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),HC=Aa(kC),VC=St({},hs,{newState:0,oldState:0,source:0}),GC=Aa(VC),qC=[9,13,27,32],Tg=gi&&"CompositionEvent"in window,Dl=null;gi&&"documentMode"in document&&(Dl=document.documentMode);var XC=gi&&"TextEvent"in window&&!Dl,Uv=gi&&(!Tg||Dl&&8<Dl&&11>=Dl),zy=" ",ky=!1;function Ov(t,e){switch(t){case"keyup":return qC.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Xr=!1;function WC(t,e){switch(t){case"compositionend":return Nv(e);case"keypress":return e.which!==32?null:(ky=!0,zy);case"textInput":return t=e.data,t===zy&&ky?null:t;default:return null}}function YC(t,e){if(Xr)return t==="compositionend"||!Tg&&Ov(t,e)?(t=Pv(),sf=Mg=Yi=null,Xr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Uv&&e.locale!=="ko"?null:e.data;default:return null}}var ZC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hy(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ZC[t.type]:e==="textarea"}function Bv(t,e,a,n){qr?to?to.push(n):to=[n]:qr=n,e=Zf(e,"onChange"),0<e.length&&(a=new $f("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Pl=null,Yl=null;function KC(t){DM(t,0)}function td(t){var e=wl(t);if(Lv(e))return t}function Vy(t,e){if(t==="change")return e}var Fv=!1;gi&&(gi?(Vc="oninput"in document,Vc||(Bp=document.createElement("div"),Bp.setAttribute("oninput","return;"),Vc=typeof Bp.oninput=="function"),Hc=Vc):Hc=!1,Fv=Hc&&(!document.documentMode||9<document.documentMode));var Hc,Vc,Bp;function Gy(){Pl&&(Pl.detachEvent("onpropertychange",zv),Yl=Pl=null)}function zv(t){if(t.propertyName==="value"&&td(Yl)){var e=[];Bv(e,Yl,t,Sg(t)),Dv(KC,e)}}function JC(t,e,a){t==="focusin"?(Gy(),Pl=e,Yl=a,Pl.attachEvent("onpropertychange",zv)):t==="focusout"&&Gy()}function QC(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return td(Yl)}function jC(t,e){if(t==="click")return td(e)}function $C(t,e){if(t==="input"||t==="change")return td(e)}function eA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qa=typeof Object.is=="function"?Object.is:eA;function Zl(t,e){if(Qa(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!pm.call(e,i)||!Qa(t[i],e[i]))return!1}return!0}function _m(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function qy(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Xy(t,e){var a=qy(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=qy(a)}}function kv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?kv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Hv(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=_m(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=_m(t.document)}return e}function Cg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var tA=gi&&"documentMode"in document&&11>=document.documentMode,Wr=null,vm=null,Ul=null,Sm=!1;function Wy(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Sm||Wr==null||Wr!==_m(n)||(n=Wr,"selectionStart"in n&&Cg(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Ul&&Zl(Ul,n)||(Ul=n,n=Zf(vm,"onSelect"),0<n.length&&(e=new $f("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Wr)))}function Ns(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Yr={animationend:Ns("Animation","AnimationEnd"),animationiteration:Ns("Animation","AnimationIteration"),animationstart:Ns("Animation","AnimationStart"),transitionrun:Ns("Transition","TransitionRun"),transitionstart:Ns("Transition","TransitionStart"),transitioncancel:Ns("Transition","TransitionCancel"),transitionend:Ns("Transition","TransitionEnd")},Fp={},Vv={};gi&&(Vv=document.createElement("div").style,"AnimationEvent"in window||(delete Yr.animationend.animation,delete Yr.animationiteration.animation,delete Yr.animationstart.animation),"TransitionEvent"in window||delete Yr.transitionend.transition);function ir(t){if(Fp[t])return Fp[t];if(!Yr[t])return t;var e=Yr[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Vv)return Fp[t]=e[a];return t}var Gv=ir("animationend"),qv=ir("animationiteration"),Xv=ir("animationstart"),aA=ir("transitionrun"),nA=ir("transitionstart"),iA=ir("transitioncancel"),Wv=ir("transitionend"),Yv=new Map,Mm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mm.push("scrollEnd");function En(t,e){Yv.set(t,e),nr(e,[t])}var sA=0;function xi(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ln.identifierPrefix;var a=sA++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function Yy(t){if(t==null||typeof t=="string")return t;var e=null,a=lo;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function bi(t,e){return t=Yy(t),e=Yy(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Lf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ln=[],Zr=0,Ag=0;function ad(){for(var t=Zr,e=Ag=Zr=0;e<t;){var a=ln[e];ln[e++]=null;var n=ln[e];ln[e++]=null;var i=ln[e];ln[e++]=null;var s=ln[e];if(ln[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&Zv(a,i,s)}}function nd(t,e,a,n){ln[Zr++]=t,ln[Zr++]=e,ln[Zr++]=a,ln[Zr++]=n,Ag|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Lg(t,e,a,n){return nd(t,e,a,n),Ef(t)}function sr(t,e){return nd(t,null,null,e),Ef(t)}function Zv(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Ka(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Ef(t){if(50<ql)throw ql=0,gf=null,Error(Z(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Kr={};function rA(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ua(t,e,a,n){return new rA(t,e,a,n)}function Eg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pi(t,e){var a=t.alternate;return a===null?(a=Ua(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Kv(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function of(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")Eg(n)&&(r=1);else if(typeof n=="string")r=DL(t,a,Qn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case um:return t=Ua(31,a,e,i),t.elementType=um,t.lanes=s,t;case Vr:return qs(a.children,i,s,e);case dv:r=8,i|=24;break;case rm:return t=Ua(12,a,e,i|2),t.elementType=rm,t.lanes=s,t;case om:return t=Ua(13,a,e,i),t.elementType=om,t.lanes=s,t;case lm:return t=Ua(19,a,e,i),t.elementType=lm,t.lanes=s,t;case YT:case cm:return t=i|32,t=Ua(30,a,e,t),t.elementType=cm,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Yn:r=10;break e;case hv:r=9;break e;case mg:r=11;break e;case gg:r=14;break e;case Gi:r=16,n=null;break e}r=29,a=Error(Z(130,t===null?"null":typeof t,"")),n=null}return e=Ua(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function qs(t,e,a,n){return t=Ua(7,t,n,e),t.lanes=a,t}function zp(t,e,a){return t=Ua(6,t,null,e),t.lanes=a,t}function Jv(t){var e=Ua(18,null,null,0);return e.stateNode=t,e}function kp(t,e,a){return e=Ua(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Zy=new WeakMap;function dn(t,e){if(typeof t=="object"&&t!==null){var a=Zy.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Ay(e)},Zy.set(t,e),e)}return{value:t,source:e,stack:Ay(e)}}var Jr=[],Qr=0,wf=null,Kl=0,un=[],cn=0,ls=null,Kn=1,Jn="";function di(t,e){Jr[Qr++]=Kl,Jr[Qr++]=wf,wf=t,Kl=e}function Qv(t,e,a){un[cn++]=Kn,un[cn++]=Jn,un[cn++]=ls,ls=t;var n=Kn;t=Jn;var i=32-Ka(n)-1;n&=~(1<<i),a+=1;var s=32-Ka(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Kn=1<<32-Ka(e)+i|a<<i|n,Jn=s+t}else Kn=1<<s|a<<i|n,Jn=t}function id(t){t.return!==null&&(di(t,1),Qv(t,1,0))}function wg(t){for(;t===wf;)wf=Jr[--Qr],Jr[Qr]=null,Kl=Jr[--Qr],Jr[Qr]=null;for(;t===ls;)ls=un[--cn],un[cn]=null,Jn=un[--cn],un[cn]=null,Kn=un[--cn],un[cn]=null}function jv(t,e){un[cn++]=Kn,un[cn++]=Jn,un[cn++]=ls,Kn=e.id,Jn=e.overflow,ls=t}var aa=null,Ct=null,Ze=!1,$i=null,hn=!1,bm=Error(Z(519));function us(t){var e=Error(Z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jl(dn(e,t)),bm}function Ky(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[ra]=t,e[Ba]=n,a){case"dialog":Je("cancel",e),Je("close",e);break;case"iframe":case"object":case"embed":Je("load",e);break;case"video":case"audio":for(a=0;a<eu.length;a++)Je(eu[a],e);break;case"source":Je("error",e);break;case"img":case"image":case"link":Je("error",e),Je("load",e);break;case"details":Je("toggle",e);break;case"input":Je("invalid",e),Ev(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Je("invalid",e);break;case"textarea":Je("invalid",e),Iv(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||UM(e.textContent,a)?(n.popover!=null&&(Je("beforetoggle",e),Je("toggle",e)),n.onScroll!=null&&Je("scroll",e),n.onScrollEnd!=null&&Je("scrollend",e),n.onClick!=null&&(e.onclick=Zn),e=!0):e=!1,e||us(t,!0)}function If(t){for(aa=t.return;aa;)switch(aa.tag){case 5:case 31:case 13:hn=!1;return;case 27:case 3:hn=!0;return;default:aa=aa.return}}function Nr(t){if(t!==aa)return!1;if(!Ze)return If(t),Ze=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||og(t.type,t.memoizedProps)),a=!a),a&&Ct&&us(t),If(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Z(317));Ct=X_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Z(317));Ct=X_(t)}else e===27?(e=Ct,ps(t.type)?(t=fg,fg=null,Ct=t):Ct=e):Ct=aa?pn(t.stateNode.nextSibling):null;return!0}function Zs(){Ct=aa=null,Ze=!1}function Hp(){var t=$i;return t!==null&&(Da===null?Da=t:Da.push.apply(Da,t),$i=null),t}function Jl(t){$i===null?$i=[t]:$i.push(t)}var Tm=ei(null),rr=null,hi=null;function Zi(t,e,a){At(Tm,e._currentValue),e._currentValue=a}function mi(t){t._currentValue=Tm.current,la(Tm)}function lf(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Cm(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),lf(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(Z(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),lf(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),lf(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Ks(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(Z(387));if(r=r.memoizedProps,r!==null){var o=i.type;Qa(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===Mf.current){if(r=i.alternate,r===null)throw Error(Z(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(vo):t=[vo])}i=i.return}return t!==null&&Cm(e,t,a,n),e.flags|=262144,t!==null}function Rf(t){for(t=t.firstContext;t!==null;){if(!Qa(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Js(t){rr=t,hi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function oa(t){return $v(rr,t)}function Gc(t,e){return rr===null&&Js(t),$v(t,e)}function $v(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},hi===null){if(t===null)throw Error(Z(308));hi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else hi=hi.next=e;return a}var oA=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},lA=Kt.unstable_scheduleCallback,uA=Kt.unstable_NormalPriority,Gt={$$typeof:Yn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ig(){return{controller:new oA,data:new Map,refCount:0}}function hu(t){t.refCount--,t.refCount===0&&lA(uA,function(){t.controller.abort()})}function Jy(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var Il=null;function cA(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ol=null,Am=0,Qs=0,ao=null;function fA(t,e){if(Ol===null){var a=Ol=[];Am=0,Qs=ix(),ao={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Am++,e.then(Qy,Qy),e}function Qy(){if(--Am===0&&(Il=null,Ol!==null)){ao!==null&&(ao.status="fulfilled");var t=Ol;Ol=null,Qs=0,ao=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function dA(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var jy=Oe.S;Oe.S=function(t,e){if(xM=Ya(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&fA(t,e),Il!==null)for(var a=xo;a!==null;)Jy(a,Il),a=a.next;if(a=t.types,a!==null){for(var n=xo;n!==null;)Jy(n,a),n=n.next;if(Qs!==0){n=Il,n===null&&(n=Il=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}jy!==null&&jy(t,e)};var Xs=ei(null);function Rg(){var t=Xs.current;return t!==null?t:vt.pooledCache}function uf(t,e){e===null?At(Xs,Xs.current):At(Xs,e.pool)}function eS(){var t=Rg();return t===null?null:{parent:Gt._currentValue,pool:t}}var Co=Error(Z(460)),Dg=Error(Z(474)),sd=Error(Z(542)),Df={then:function(){}};function $y(t){return t=t.status,t==="fulfilled"||t==="rejected"}function tS(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Zn,Zn),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,t_(t),t===void 0&&!("reason"in e)?Error(Z(600)):t;default:if(typeof e.status=="string")e.then(Zn,Zn);else{if(t=vt,t!==null&&100<t.shellSuspendCounter)throw Error(Z(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,t_(t),t}throw Ws=e,Co}}function zs(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ws=a,Co):a}}var Ws=null;function e_(){if(Ws===null)throw Error(Z(459));var t=Ws;return Ws=null,t}function t_(t){if(t===Co||t===sd)throw Error(Z(483))}var no=null,Ql=0;function qc(t){var e=Ql;return Ql+=1,no===null&&(no=[]),tS(no,t,e)}function ki(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Xc(t,e){throw e.$$typeof===WT?Error(Z(525)):(t=Object.prototype.toString.call(e),Error(Z(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function aS(t){function e(f,g){if(t){var v=f.deletions;v===null?(f.deletions=[g],f.flags|=16):v.push(g)}}function a(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function n(f){for(var g=new Map;f!==null;)f.key===null?g.set(f.index,f):g.set(f.key,f),f=f.sibling;return g}function i(f,g){return f=pi(f,g),f.index=0,f.sibling=null,f}function s(f,g,v){return f.index=v,t?(v=f.alternate,v!==null?(v=v.index,v<g?(f.flags|=2,g):v):(f.flags|=134217730,g)):(f.flags|=1048576,g)}function r(f){return t&&f.alternate===null&&(f.flags|=134217730),f}function o(f,g,v,_){return g===null||g.tag!==6?(g=zp(v,f.mode,_),g.return=f,g):(g=i(g,v),g.return=f,g)}function l(f,g,v,_){var C=v.type;return C===Vr?(f=c(f,g,v.props.children,_,v.key),ki(f,v),f):g!==null&&(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Gi&&zs(C)===g.type)?(g=i(g,v.props),ki(g,v),g.return=f,g):(g=of(v.type,v.key,v.props,null,f.mode,_),ki(g,v),g.return=f,g)}function u(f,g,v,_){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=kp(v,f.mode,_),g.return=f,g):(g=i(g,v.children||[]),g.return=f,g)}function c(f,g,v,_,C){return g===null||g.tag!==7?(g=qs(v,f.mode,_,C),g.return=f,g):(g=i(g,v),g.return=f,g)}function h(f,g,v){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=zp(""+g,f.mode,v),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Oc:return v=of(g.type,g.key,g.props,null,f.mode,v),ki(v,g),v.return=f,v;case Ll:return g=kp(g,f.mode,v),g.return=f,g;case Gi:return g=zs(g),h(f,g,v)}if(El(g)||Sl(g))return g=qs(g,f.mode,v,null),g.return=f,g;if(typeof g.then=="function")return h(f,qc(g),v);if(g.$$typeof===Yn)return h(f,Gc(f,g),v);Xc(f,g)}return null}function d(f,g,v,_){var C=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return C!==null?null:o(f,g,""+v,_);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Oc:return v.key===C?l(f,g,v,_):null;case Ll:return v.key===C?u(f,g,v,_):null;case Gi:return v=zs(v),d(f,g,v,_)}if(El(v)||Sl(v))return C!==null?null:c(f,g,v,_,null);if(typeof v.then=="function")return d(f,g,qc(v),_);if(v.$$typeof===Yn)return d(f,g,Gc(f,v),_);Xc(f,v)}return null}function p(f,g,v,_,C){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return f=f.get(v)||null,o(g,f,""+_,C);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Oc:return f=f.get(_.key===null?v:_.key)||null,l(g,f,_,C);case Ll:return f=f.get(_.key===null?v:_.key)||null,u(g,f,_,C);case Gi:return _=zs(_),p(f,g,v,_,C)}if(El(_)||Sl(_))return f=f.get(v)||null,c(g,f,_,C,null);if(typeof _.then=="function")return p(f,g,v,qc(_),C);if(_.$$typeof===Yn)return p(f,g,v,Gc(g,_),C);Xc(g,_)}return null}function x(f,g,v,_){for(var C=null,L=null,E=g,w=g=0,T=null;E!==null&&w<v.length;w++){E.index>w?(T=E,E=null):T=E.sibling;var M=d(f,E,v[w],_);if(M===null){E===null&&(E=T);break}t&&E&&M.alternate===null&&e(f,E),g=s(M,g,w),L===null?C=M:L.sibling=M,L=M,E=T}if(w===v.length)return a(f,E),Ze&&di(f,w),C;if(E===null){for(;w<v.length;w++)E=h(f,v[w],_),E!==null&&(g=s(E,g,w),L===null?C=E:L.sibling=E,L=E);return Ze&&di(f,w),C}for(E=n(E);w<v.length;w++)T=p(E,f,w,v[w],_),T!==null&&(t&&(M=T.alternate,M!==null&&E.delete(M.key===null?w:M.key)),g=s(T,g,w),L===null?C=T:L.sibling=T,L=T);return t&&E.forEach(function(R){return e(f,R)}),Ze&&di(f,w),C}function y(f,g,v,_){if(v==null)throw Error(Z(151));for(var C=null,L=null,E=g,w=g=0,T=null,M=v.next();E!==null&&!M.done;w++,M=v.next()){E.index>w?(T=E,E=null):T=E.sibling;var R=d(f,E,M.value,_);if(R===null){E===null&&(E=T);break}t&&E&&R.alternate===null&&e(f,E),g=s(R,g,w),L===null?C=R:L.sibling=R,L=R,E=T}if(M.done)return a(f,E),Ze&&di(f,w),C;if(E===null){for(;!M.done;w++,M=v.next())M=h(f,M.value,_),M!==null&&(g=s(M,g,w),L===null?C=M:L.sibling=M,L=M);return Ze&&di(f,w),C}for(E=n(E);!M.done;w++,M=v.next())M=p(E,f,w,M.value,_),M!==null&&(t&&(T=M.alternate,T!==null&&E.delete(T.key===null?w:T.key)),g=s(M,g,w),L===null?C=M:L.sibling=M,L=M);return t&&E.forEach(function(z){return e(f,z)}),Ze&&di(f,w),C}function m(f,g,v,_){if(typeof v=="object"&&v!==null&&v.type===Vr&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Oc:e:{for(var C=v.key;g!==null;){if(g.key===C){if(C=v.type,C===Vr){if(g.tag===7){a(f,g.sibling),_=i(g,v.props.children),ki(_,v),_.return=f,f=_;break e}}else if(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Gi&&zs(C)===g.type){a(f,g.sibling),_=i(g,v.props),ki(_,v),_.return=f,f=_;break e}a(f,g);break}else e(f,g);g=g.sibling}v.type===Vr?(_=qs(v.props.children,f.mode,_,v.key),ki(_,v),_.return=f,f=_):(_=of(v.type,v.key,v.props,null,f.mode,_),ki(_,v),_.return=f,f=_)}return r(f);case Ll:e:{for(C=v.key;g!==null;){if(g.key===C)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){a(f,g.sibling),_=i(g,v.children||[]),_.return=f,f=_;break e}else{a(f,g);break}else e(f,g);g=g.sibling}_=kp(v,f.mode,_),_.return=f,f=_}return r(f);case Gi:return v=zs(v),m(f,g,v,_)}if(El(v))return x(f,g,v,_);if(Sl(v)){if(C=Sl(v),typeof C!="function")throw Error(Z(150));return v=C.call(v),y(f,g,v,_)}if(typeof v.then=="function")return m(f,g,qc(v),_);if(v.$$typeof===Yn)return m(f,g,Gc(f,v),_);Xc(f,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,g!==null&&g.tag===6?(a(f,g.sibling),_=i(g,v),_.return=f,f=_):(a(f,g),_=zp(v,f.mode,_),_.return=f,f=_),r(f)):a(f,g)}return function(f,g,v,_){try{Ql=0;var C=m(f,g,v,_);return no=null,C}catch(E){if(E===Co||E===sd)throw E;var L=Ua(29,E,null,f.mode);return L.lanes=_,L.return=f,L}finally{}}}var js=aS(!0),nS=aS(!1),qi=!1;function Pg(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function es(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ts(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(rt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Ef(t),Zv(t,null,a),e}return nd(t,n,e,a),Ef(t)}function Nl(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,vv(t,a)}}function Vp(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Em=!1;function Bl(){if(Em){var t=ao;if(t!==null)throw t}}function Fl(t,e,a,n){Em=!1;var i=t.updateQueue;qi=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==r&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=i.baseState;r=0,c=u=l=null,o=s;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?($e&d)===d:(n&d)===d){d!==0&&d===Qs&&(Em=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,y=o;d=e;var m=a;switch(y.tag){case 1:if(x=y.payload,typeof x=="function"){h=x.call(m,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=y.payload,d=typeof x=="function"?x.call(m,h,d):x,d==null)break e;h=St({},h,d);break e;case 2:qi=!0}}d=o.callback,d!==null&&(t.flags|=64,p&&(t.flags|=8192),p=i.callbacks,p===null?i.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);c===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=c,s===null&&(i.shared.lanes=0),ds|=r,t.lanes=r,t.memoizedState=h}}function iS(t,e){if(typeof t!="function")throw Error(Z(191,t));t.call(e)}function sS(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)iS(a[t],e)}var cs=ei(null),Pf=ei(0);function a_(t,e){t=Si,At(Pf,t),At(cs,e),Si=t|e.baseLanes}function wm(){At(Pf,Si),At(cs,cs.current)}function Ug(){Si=Pf.current,la(cs),la(Pf)}var fa=ei(null),ga=null;function as(t){var e=t.alternate;At(ua,ua.current&1),At(fa,t),ga===null&&(e===null||cs.current!==null||e.memoizedState!==null)&&(ga=t)}function Im(t){At(ua,ua.current),At(fa,t),ga===null&&(ga=t)}function rS(t){t.tag===22?(At(ua,ua.current),At(fa,t),ga===null&&(ga=t)):ns()}function ns(){At(ua,ua.current),At(fa,fa.current)}function qa(t){la(fa),ga===t&&(ga=null),la(ua)}var ua=ei(0);function jl(t,e){At(fa,fa.current),At(ua,e)}function Og(t){la(ua),la(fa),ga===t&&(ga=null)}function Uf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||cg(a)||lx(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var yi=0,He=null,gt=null,Vt=null,Of=!1,io=!1,$s=!1,Nf=0,$l=0,so=null,hA=0;function Ft(){throw Error(Z(321))}function Ng(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Qa(t[a],e[a]))return!1;return!0}function Bg(t,e,a,n,i,s){return yi=s,He=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Oe.H=t===null||t.memoizedState===null?BS:FS,$s=!1,s=a(n,i),$s=!1,io&&(s=lS(e,a,n,i)),oS(t),s}function oS(t){Oe.H=Bf;var e=gt!==null&&gt.next!==null;if(yi=0,Vt=gt=He=null,Of=!1,$l=0,so=null,e)throw Error(Z(300));t===null||qt||(t=t.dependencies,t!==null&&Rf(t)&&(qt=!0))}function lS(t,e,a,n){He=t;var i=0;do{if(io&&(so=null),$l=0,io=!1,25<=i)throw Error(Z(301));if(i+=1,Vt=gt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Oe.H=SA,s=e(a,n)}while(io);return s}function pA(){var t=Oe.H,e=t.useState()[0];return e=typeof e.then=="function"?pu(e):e,t=t.useState()[0],(gt!==null?gt.memoizedState:null)!==t&&(He.flags|=1024),e}function Fg(){var t=Nf!==0;return Nf=0,t}function zg(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function kg(t){if(Of){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Of=!1}yi=0,Vt=gt=He=null,io=!1,$l=Nf=0,so=null}function Ca(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?He.memoizedState=Vt=t:Vt=Vt.next=t,Vt}function Ht(){if(gt===null){var t=He.alternate;t=t!==null?t.memoizedState:null}else t=gt.next;var e=Vt===null?He.memoizedState:Vt.next;if(e!==null)Vt=e,gt=t;else{if(t===null)throw He.alternate===null?Error(Z(467)):Error(Z(310));gt=t,t={memoizedState:gt.memoizedState,baseState:gt.baseState,baseQueue:gt.baseQueue,queue:gt.queue,next:null},Vt===null?He.memoizedState=Vt=t:Vt=Vt.next=t}return Vt}function rd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pu(t){var e=$l;return $l+=1,so===null&&(so=[]),t=tS(so,t,e),e=He,(Vt===null?e.memoizedState:Vt.next)===null&&(e=e.alternate,Oe.H=e===null||e.memoizedState===null?BS:FS),t}function od(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return pu(t);if(t.$$typeof===KT)return;if(t.$$typeof===Yn)return oa(t)}throw Error(Z(438,String(t)))}function Hg(t){var e=null,a=He.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=He.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=rd(),He.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=ZT;return e.index++,a}function _i(t,e){return typeof e=="function"?e(t):e}function cf(t){var e=Ht();return Vg(e,gt,t)}function Vg(t,e,a){var n=t.queue;if(n===null)throw Error(Z(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,c=!1;do{var h=u.lane&-536870913;if(h!==u.lane?($e&h)===h:(yi&h)===h){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),h===Qs&&(c=!0);else if((yi&d)===d){u=u.next,d===Qs&&(c=!0);continue}else h={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,r=s):l=l.next=h,He.lanes|=d,ds|=d;h=u.action,$s&&a(s,h),s=u.hasEagerState?u.eagerState:a(s,h)}else d={lane:h,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,He.lanes|=h,ds|=h;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Qa(s,t.memoizedState)&&(qt=!0,c&&(a=ao,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function Gp(t){var e=Ht(),a=e.queue;if(a===null)throw Error(Z(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Qa(s,e.memoizedState)||(qt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function uS(t,e,a){var n=He,i=Ht(),s=Ze;if(s){if(a===void 0)throw Error(Z(407));a=a()}else a=e();var r=!Qa((gt||i).memoizedState,a);if(r&&(i.memoizedState=a,qt=!0),i=i.queue,Gg(dS.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||Vt!==null&&(Vt.memoizedState.tag&1)!==0,ho(t?9:8,{destroy:void 0},fS.bind(null,n,i,a,e),null),t){if(n.flags|=2048,vt===null)throw Error(Z(349));s||(yi&127)!==0||cS(n,e,a)}return a}function cS(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=He.updateQueue,e===null?(e=rd(),He.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function fS(t,e,a,n){e.value=a,e.getSnapshot=n,hS(e)&&pS(t)}function dS(t,e,a){return a(function(){hS(e)&&pS(t)})}function hS(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Qa(t,a)}catch{return!0}}function pS(t){var e=sr(t,2);e!==null&&Oa(e,t,2)}function Rm(t){var e=Ca();if(typeof t=="function"){var a=t;if(t=a(),$s){Wi(!0);try{a()}finally{Wi(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_i,lastRenderedState:t},e}function mS(t,e,a,n){return t.baseState=a,Vg(t,gt,typeof n=="function"?n:_i)}function mA(t,e,a,n,i){if(ud(t))throw Error(Z(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Oe.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,gS(e,s)):(s.next=a.next,e.pending=a.next=s)}}function gS(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Oe.T,r={};r.types=s!==null?s.types:null,Oe.T=r;try{var o=a(i,n),l=Oe.S;l!==null&&l(r,o),n_(t,e,o)}catch(u){Dm(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Oe.T=s}}else try{s=a(i,n),n_(t,e,s)}catch(u){Dm(t,e,u)}}function n_(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){i_(t,e,n)},function(n){return Dm(t,e,n)}):i_(t,e,a)}function i_(t,e,a){e.status="fulfilled",e.value=a,xS(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,gS(t,a)))}function Dm(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,xS(e),e=e.next;while(e!==n)}t.action=null}function xS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function yS(t,e){return e}function s_(t,e){if(Ze){var a=vt.formState;if(a!==null){e:{var n=He;if(Ze){if(Ct){t:{for(var i=Ct,s=hn;i.nodeType!==8;){if(!s){i=null;break t}if(i=pn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Ct=pn(i.nextSibling),n=i.data==="F!";break e}}us(n)}n=!1}n&&(e=a[0])}}return a=Ca(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yS,lastRenderedState:e},a.queue=n,a=US.bind(null,He,n),n.dispatch=a,n=Rm(!1),s=Yg.bind(null,He,!1,n.queue),n=Ca(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=mA.bind(null,He,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function r_(t){var e=Ht();return _S(e,gt,t)}function _S(t,e,a){if(e=Vg(t,e,yS)[0],t=cf(_i)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=pu(e)}catch(r){throw r===Co?sd:r}else n=e;e=Ht();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(He.flags|=2048,ho(9,{destroy:void 0},gA.bind(null,i,a),null)),[n,s,t]}function gA(t,e){t.action=e}function o_(t){var e=Ht(),a=gt;if(a!==null)return _S(e,a,t);Ht(),e=e.memoizedState,a=Ht();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function ho(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=He.updateQueue,e===null&&(e=rd(),He.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function vS(){return Ht().memoizedState}function ff(t,e,a,n){var i=Ca();He.flags|=t,i.memoizedState=ho(1|e,{destroy:void 0},a,n===void 0?null:n)}function ld(t,e,a,n){var i=Ht();n=n===void 0?null:n;var s=i.memoizedState.inst;gt!==null&&n!==null&&Ng(n,gt.memoizedState.deps)?i.memoizedState=ho(e,s,a,n):(He.flags|=t,i.memoizedState=ho(1|e,s,a,n))}function l_(t,e){ff(8390656,8,t,e)}function Gg(t,e){ld(2048,8,t,e)}function xA(t){He.flags|=4;var e=He.updateQueue;if(e===null)e=rd(),He.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function SS(t){var e=Ht().memoizedState;return xA({ref:e,nextImpl:t}),function(){if((rt&2)!==0)throw Error(Z(440));return e.impl.apply(void 0,arguments)}}function MS(t,e){return ld(4,2,t,e)}function bS(t,e){return ld(4,4,t,e)}function TS(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function CS(t,e,a){a=a!=null?a.concat([t]):null,ld(4,4,TS.bind(null,e,t),a)}function qg(){}function AS(t,e){var a=Ht();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Ng(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function LS(t,e){var a=Ht();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Ng(e,n[1]))return n[0];if(n=t(),$s){Wi(!0);try{t()}finally{Wi(!1)}}return a.memoizedState=[n,e],n}function Xg(t,e,a){return a===void 0||(yi&1073741824)!==0&&($e&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=_M(),He.lanes|=t,ds|=t,a)}function ES(t,e,a,n){return Qa(a,e)?a:cs.current!==null?(t=Xg(t,a,n),Qa(t,e)||(qt=!0),t):(yi&106)===0||(yi&1073741824)!==0&&($e&261930)===0?(qt=!0,t.memoizedState=a):(t=_M(),He.lanes|=t,ds|=t,e)}function wS(t,e,a,n,i){var s=ot.p;ot.p=s!==0&&8>s?s:8;var r=Oe.T,o={};o.types=r!==null?r.types:null,Oe.T=o,Yg(t,!1,e,a);try{var l=i(),u=Oe.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=dA(l,n);zl(t,e,c,Ja(t))}else zl(t,e,n,Ja(t))}catch(h){zl(t,e,{then:function(){},status:"rejected",reason:h},Ja())}finally{ot.p=s,r!==null&&o.types!==null&&(r.types=o.types),Oe.T=r}}function yA(){}function Pm(t,e,a,n){if(t.tag!==5)throw Error(Z(476));var i=IS(t).queue;wS(t,i,e,Gs,a===null?yA:function(){return RS(t),a(n)})}function IS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Gs,baseState:Gs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_i,lastRenderedState:Gs},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_i,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function RS(t){var e=IS(t);e.next===null&&(e=t.alternate.memoizedState),zl(t,e.next.queue,{},Ja())}function Wg(){return oa(vo)}function DS(){return Ht().memoizedState}function PS(){return Ht().memoizedState}function _A(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ja();t=es(a);var n=ts(e,t,a);n!==null&&(Oa(n,e,a),Nl(n,e,a)),e={cache:Ig()},t.payload=e;return}e=e.return}}function vA(t,e,a){var n=Ja();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ud(t)?OS(e,a):(a=Lg(t,e,a,n),a!==null&&(Oa(a,t,n),NS(a,e,n)))}function US(t,e,a){var n=Ja();zl(t,e,a,n)}function zl(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ud(t))OS(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Qa(o,r))return nd(t,e,i,0),vt===null&&ad(),!1}catch{}finally{}if(a=Lg(t,e,i,n),a!==null)return Oa(a,t,n),NS(a,e,n),!0}return!1}function Yg(t,e,a,n){if(n={lane:2,revertLane:ix(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ud(t)){if(e)throw Error(Z(479))}else e=Lg(t,a,n,2),e!==null&&Oa(e,t,2)}function ud(t){var e=t.alternate;return t===He||e!==null&&e===He}function OS(t,e){io=Of=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function NS(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,vv(t,a)}}var Bf={readContext:oa,use:od,useCallback:Ft,useContext:Ft,useEffect:Ft,useImperativeHandle:Ft,useLayoutEffect:Ft,useInsertionEffect:Ft,useMemo:Ft,useReducer:Ft,useRef:Ft,useState:Ft,useDebugValue:Ft,useDeferredValue:Ft,useTransition:Ft,useSyncExternalStore:Ft,useId:Ft,useHostTransitionStatus:Ft,useFormState:Ft,useActionState:Ft,useOptimistic:Ft,useMemoCache:Ft,useCacheRefresh:Ft,useEffectEvent:Ft},BS={readContext:oa,use:od,useCallback:function(t,e){return Ca().memoizedState=[t,e===void 0?null:e],t},useContext:oa,useEffect:l_,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,ff(4194308,4,TS.bind(null,e,t),a)},useLayoutEffect:function(t,e){return ff(4194308,4,t,e)},useInsertionEffect:function(t,e){ff(4,2,t,e)},useMemo:function(t,e){var a=Ca();e=e===void 0?null:e;var n=t();if($s){Wi(!0);try{t()}finally{Wi(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Ca();if(a!==void 0){var i=a(e);if($s){Wi(!0);try{a(e)}finally{Wi(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=vA.bind(null,He,t),[n.memoizedState,t]},useRef:function(t){var e=Ca();return t={current:t},e.memoizedState=t},useState:function(t){t=Rm(t);var e=t.queue,a=US.bind(null,He,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:qg,useDeferredValue:function(t,e){var a=Ca();return Xg(a,t,e)},useTransition:function(){var t=Rm(!1);return t=wS.bind(null,He,t.queue,!0,!1),Ca().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=He,i=Ca();if(Ze){if(a===void 0)throw Error(Z(407));a=a()}else{if(a=e(),vt===null)throw Error(Z(349));($e&127)!==0||cS(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,l_(dS.bind(null,n,s,t),[t]),n.flags|=2048,ho(9,{destroy:void 0},fS.bind(null,n,s,a,e),null),a},useId:function(){var t=Ca(),e=vt.identifierPrefix;if(Ze){var a=Jn,n=Kn;a=(n&~(1<<32-Ka(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Nf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=hA++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Wg,useFormState:s_,useActionState:s_,useOptimistic:function(t){var e=Ca();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Yg.bind(null,He,!0,a),a.dispatch=e,[t,e]},useMemoCache:Hg,useCacheRefresh:function(){return Ca().memoizedState=_A.bind(null,He)},useEffectEvent:function(t){var e=Ca(),a={impl:t};return e.memoizedState=a,function(){if((rt&2)!==0)throw Error(Z(440));return a.impl.apply(void 0,arguments)}}},FS={readContext:oa,use:od,useCallback:AS,useContext:oa,useEffect:Gg,useImperativeHandle:CS,useInsertionEffect:MS,useLayoutEffect:bS,useMemo:LS,useReducer:cf,useRef:vS,useState:function(){return cf(_i)},useDebugValue:qg,useDeferredValue:function(t,e){var a=Ht();return ES(a,gt.memoizedState,t,e)},useTransition:function(){var t=cf(_i)[0],e=Ht().memoizedState;return[typeof t=="boolean"?t:pu(t),e]},useSyncExternalStore:uS,useId:DS,useHostTransitionStatus:Wg,useFormState:r_,useActionState:r_,useOptimistic:function(t,e){var a=Ht();return mS(a,gt,t,e)},useMemoCache:Hg,useCacheRefresh:PS,useEffectEvent:SS},SA={readContext:oa,use:od,useCallback:AS,useContext:oa,useEffect:Gg,useImperativeHandle:CS,useInsertionEffect:MS,useLayoutEffect:bS,useMemo:LS,useReducer:Gp,useRef:vS,useState:function(){return Gp(_i)},useDebugValue:qg,useDeferredValue:function(t,e){var a=Ht();return gt===null?Xg(a,t,e):ES(a,gt.memoizedState,t,e)},useTransition:function(){var t=Gp(_i)[0],e=Ht().memoizedState;return[typeof t=="boolean"?t:pu(t),e]},useSyncExternalStore:uS,useId:DS,useHostTransitionStatus:Wg,useFormState:o_,useActionState:o_,useOptimistic:function(t,e){var a=Ht();return gt!==null?mS(a,gt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Hg,useCacheRefresh:PS,useEffectEvent:SS};function qp(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:St({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Um={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Ja(),i=es(n);i.payload=e,a!=null&&(i.callback=a),e=ts(t,i,n),e!==null&&(Oa(e,t,n),Nl(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Ja(),i=es(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=ts(t,i,n),e!==null&&(Oa(e,t,n),Nl(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ja(),n=es(a);n.tag=2,e!=null&&(n.callback=e),e=ts(t,n,a),e!==null&&(Oa(e,t,a),Nl(e,t,a))}};function u_(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!Zl(a,n)||!Zl(i,s):!0}function c_(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&Um.enqueueReplaceState(e,e.state,null)}function er(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=St({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function zS(t){Lf(t)}function kS(t){console.error(t)}function HS(t){Lf(t)}function Ff(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function f_(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Om(t,e,a){return a=es(a),a.tag=3,a.payload={element:null},a.callback=function(){Ff(t,e)},a}function VS(t){return t=es(t),t.tag=3,t}function GS(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){f_(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){f_(e,a,n),typeof i!="function"&&(is===null?is=new Set([this]):is.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function MA(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Ks(e,a,i,!0),a=fa.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ga===null?Wf():a.alternate===null&&zt===0&&(zt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Df?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Qp(t,n,i)),!1;case 22:return a.flags|=65536,n===Df?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Qp(t,n,i)),!1}throw Error(Z(435,a.tag))}return Qp(t,n,i),Wf(),!1}if(Ze)return e=fa.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==bm&&(t=Error(Z(422),{cause:n}),Jl(dn(t,a)))):(n!==bm&&(e=Error(Z(423),{cause:n}),Jl(dn(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=dn(n,a),i=Om(t.stateNode,n,i),Vp(t,i),zt!==4&&(zt=2)),!1;var s=Error(Z(520),{cause:n});if(s=dn(s,a),Gl===null?Gl=[s]:Gl.push(s),zt!==4&&(zt=2),e===null)return!0;n=dn(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=Om(a.stateNode,n,t),Vp(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(is===null||!is.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=VS(i),GS(i,t,a,n),Vp(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Zg=Error(Z(461)),qt=!1;function Yt(t,e,a,n){e.child=t===null?nS(e,null,a,n):js(e,t.child,a,n)}function d_(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return Js(e),n=Bg(t,e,a,r,s,i),o=Fg(),t!==null&&!qt?(zg(t,e,i),vi(t,e,i)):(Ze&&o&&id(e),e.flags|=1,Yt(t,e,n,i),e.child)}function h_(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!Eg(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,qS(t,e,s,n,i)):(t=of(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Jg(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:Zl,a(r,n)&&t.ref===e.ref)return vi(t,e,i)}return e.flags|=1,t=pi(s,n),t.ref=e.ref,t.return=e,e.child=t}function qS(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(Zl(s,n)&&t.ref===e.ref)if(qt=!1,e.pendingProps=n=s,Jg(t,i))(t.flags&131072)!==0&&(qt=!0);else return e.lanes=t.lanes,vi(t,e,i)}return Nm(t,e,a,n,i)}function XS(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return p_(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&uf(e,s!==null?s.cachePool:null),s!==null?a_(e,s):wm(),rS(e);else return n=e.lanes=536870912,p_(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(uf(e,s.cachePool),a_(e,s),ns(),e.memoizedState=null):(t!==null&&uf(e,null),wm(),ns());return Yt(t,e,i,a),e.child}function kl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function p_(t,e,a,n,i){var s=Rg();return s=s===null?null:{parent:Gt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&uf(e,null),wm(),rS(e),t!==null&&Ks(t,e,n,!0),e.childLanes=i,null}function df(t,e){return e=cd({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function m_(t,e,a){return js(e,t.child,null,a),t=df(e,e.pendingProps),t.flags|=2,qa(e),e.memoizedState=null,t}function bA(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Ze){if(n.mode==="hidden")return t=df(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},kl(null,t);if(Im(e),(t=Ct)?(t=XM(t,hn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ls!==null?{id:Kn,overflow:Jn}:null,retryLane:536870912,hydrationErrors:null},a=Jv(t),a.return=e,e.child=a,aa=e,Ct=null)):t=null,t===null)throw us(e);return e.lanes=536870912,null}return df(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Im(e),i)if(e.flags&256)e.flags&=-257,e=m_(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Z(558));else if(qt||Ks(t,e,a,!1),i=(a&t.childLanes)!==0,qt||i){if(cs.current===null){if(n=vt,n!==null&&(r=Sv(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,sr(t,r),Oa(n,t,r),Zg;Wf()}e=m_(t,e,a)}else t=s.treeContext,Ct=pn(r.nextSibling),aa=e,Ze=!0,$i=null,hn=!1,t!==null&&jv(e,t),e=df(e,n),e.flags|=134221824;return e}return t=pi(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Fr(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Z(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Nm(t,e,a,n,i){return Js(e),a=Bg(t,e,a,n,void 0,i),n=Fg(),t!==null&&!qt?(zg(t,e,i),vi(t,e,i)):(Ze&&n&&id(e),e.flags|=1,Yt(t,e,a,i),e.child)}function g_(t,e,a,n,i,s){return Js(e),e.updateQueue=null,a=lS(e,n,a,i),oS(t),n=Fg(),t!==null&&!qt?(zg(t,e,s),vi(t,e,s)):(Ze&&n&&id(e),e.flags|=1,Yt(t,e,a,s),e.child)}function x_(t,e,a,n,i){if(Js(e),e.stateNode===null){var s=Kr,r=a.contextType;typeof r=="object"&&r!==null&&(s=oa(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Um,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},Pg(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?oa(r):Kr,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(qp(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Um.enqueueReplaceState(s,s.state,null),Fl(e,n,s,i),Bl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=er(a,o);s.props=l;var u=s.context,c=a.contextType;r=Kr,typeof c=="object"&&c!==null&&(r=oa(c));var h=a.getDerivedStateFromProps;c=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,c||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&c_(e,s,n,r),qi=!1;var d=e.memoizedState;s.state=d,Fl(e,n,s,i),Bl(),u=e.memoizedState,o||d!==u||qi?(typeof h=="function"&&(qp(e,a,h,n),u=e.memoizedState),(l=qi||u_(e,a,l,n,d,u,r))?(c||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,Lm(t,e),r=e.memoizedProps,c=er(a,r),s.props=c,h=e.pendingProps,d=s.context,u=a.contextType,l=Kr,typeof u=="object"&&u!==null&&(l=oa(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==h||d!==l)&&c_(e,s,n,l),qi=!1,d=e.memoizedState,s.state=d,Fl(e,n,s,i),Bl();var p=e.memoizedState;r!==h||d!==p||qi||t!==null&&t.dependencies!==null&&Rf(t.dependencies)?(typeof o=="function"&&(qp(e,a,o,n),p=e.memoizedState),(c=qi||u_(e,a,c,n,d,p,l)||t!==null&&t.dependencies!==null&&Rf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,p,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),s.props=n,s.state=p,s.context=l,n=c):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Fr(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=js(e,t.child,null,i),e.child=js(e,null,a,i)):Yt(t,e,a,i),e.memoizedState=s.state,t=e.child):t=vi(t,e,i),t}function y_(t,e,a,n){return Zs(),e.flags|=256,Yt(t,e,a,n),e.child}var Bm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Fm(t){return{baseLanes:t,cachePool:eS()}}function zm(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Wa),t}function WS(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(ua.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(Ze){if(i?as(e):ns(),(t=Ct)?(t=XM(t,hn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ls!==null?{id:Kn,overflow:Jn}:null,retryLane:536870912,hydrationErrors:null},a=Jv(t),a.return=e,e.child=a,aa=e,Ct=null)):t=null,t===null)throw us(e);return lx(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(ns(),i=e.mode,s=cd({mode:"hidden",children:s},i),n=qs(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=Fm(a),n.childLanes=zm(t,r,a),e.memoizedState=Bm,kl(null,n)):(as(e),Kg(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return TA(t,e,s,r,n,l,o,a)}return i?(ns(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=pi(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=pi(l,i):(i=qs(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,kl(null,n),n=e.child,i=t.child.memoizedState,i===null?i=Fm(a):(s=i.cachePool,s!==null?(o=Gt._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=eS(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=zm(t,r,a),e.memoizedState=Bm,kl(t.child,n)):(as(e),a=t.child,t=a.sibling,a=pi(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function Kg(t,e){return e=cd({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function cd(t,e){return t=Ua(22,t,null,e),t.lanes=0,t}function Wc(t,e,a){return js(e,t.child,null,a),t=Kg(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function TA(t,e,a,n,i,s,r,o){if(a)return e.flags&256?(as(e),e.flags&=-257,Wc(t,e,o)):e.memoizedState!==null?(ns(),e.child=t.child,e.flags|=128,null):(ns(),s=i.fallback,r=e.mode,i=cd({mode:"visible",children:i.children},r),s=qs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,js(e,t.child,null,o),i=e.child,i.memoizedState=Fm(o),i.childLanes=zm(t,n,o),e.memoizedState=Bm,kl(null,i));if(as(e),lx(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(Z(419)),i.stack="",i.digest=n,Jl({value:i,source:null,stack:null})),Wc(t,e,o)}if(qt||Ks(t,e,o,!1),n=(o&t.childLanes)!==0,qt||n){if(cs.current!==null)return Wc(t,e,o);if(n=vt,n!==null&&(i=Sv(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,sr(t,i),Oa(n,t,i),Zg;return cg(s)||Wf(),Wc(t,e,o)}return cg(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,Ct=pn(s.nextSibling),aa=e,Ze=!0,$i=null,hn=!1,t!==null&&jv(e,t),e=Kg(e,i.children),e.flags|=134221824,e)}function __(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),lf(t.return,e,a)}function v_(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Uf(a)===null&&(e=t),t=t.sibling}return e}function Yc(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function Xp(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function km(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=ua.current;if(e.flags&128)return jl(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,jl(e,r),i==="backwards"&&t!==null?(Xp(t),Yt(t,e,n,a),Xp(t)):Yt(t,e,n,a),n=Ze?Kl:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&__(t,a,e);else if(t.tag===19)__(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=v_(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,Xp(e)),Yc(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Uf(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Yc(e,!0,a,null,s,n);break;case"together":Yc(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=v_(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Yc(e,!1,i,a,s,n)}return e.child}function S_(t,e,a){var n=e.pendingProps;return Zi(e,e.type,n.value),Yt(t,e,n.children,a),e.child}function vi(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),ds|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Ks(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Z(153));if(e.child!==null){for(t=e.child,a=pi(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=pi(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Jg(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Rf(t)))}function CA(t,e,a){switch(e.tag){case 3:bf(e,e.stateNode.containerInfo),Zi(e,Gt,t.memoizedState.cache),Zs();break;case 27:case 5:hm(e);break;case 4:bf(e,e.stateNode.containerInfo);break;case 10:Zi(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Im(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return as(e),e.flags|=128,null;n=Ks(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?WS(t,e,a):(as(e),t=vi(t,e,a),t!==null?t.sibling:null)}as(e);break;case 19:if(e.flags&128)return km(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(Ks(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return km(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),jl(e,ua.current),n)break;return null;case 22:return e.lanes=0,XS(t,e,a,e.pendingProps);case 24:Zi(e,Gt,t.memoizedState.cache)}return vi(t,e,a)}function YS(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)qt=!0;else{if(!Jg(t,a)&&(e.flags&128)===0)return qt=!1,CA(t,e,a);qt=(t.flags&131072)!==0}else qt=!1,Ze&&(e.flags&1048576)!==0&&Qv(e,Kl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=zs(e.elementType),e.type=t,typeof t=="function")Eg(t)?(n=er(t,n),e.tag=1,e=x_(null,e,t,n,a)):(e.tag=0,e=Nm(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===mg){e.tag=11,e=d_(null,e,t,n,a);break e}else if(i===gg){e.tag=14,e=h_(null,e,t,n,a);break e}else if(i===Yn){e.tag=10,e.type=t,e=S_(null,e,a);break e}}throw e=fm(t)||t,Error(Z(306,e,""))}}return e;case 0:return Nm(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=er(n,e.pendingProps),x_(t,e,n,i,a);case 3:e:{if(bf(e,e.stateNode.containerInfo),t===null)throw Error(Z(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,Lm(t,e),Fl(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Zi(e,Gt,n),n!==s.cache&&Cm(e,[Gt],a,!0),Bl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=y_(t,e,n,a);break e}else if(n!==i){i=dn(Error(Z(424)),e),Jl(i),e=y_(t,e,n,a);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ct=pn(t.firstChild),aa=e,Ze=!0,$i=null,hn=!0,a=nS(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Zs(),n===i){e=vi(t,e,a);break e}Yt(t,e,n,a)}e=e.child}return e;case 26:return Fr(t,e),t===null?(a=Z_(e.type,null,e.pendingProps,null))?e.memoizedState=a:Ze||(e.stateNode=NM(e.type,e.pendingProps,ji.current,e)):e.memoizedState=Z_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return hm(e),t===null&&Ze&&(n=e.stateNode=WM(e.type,e.pendingProps,ji.current),aa=e,hn=!0,i=Ct,ps(e.type)?(fg=i,Ct=pn(n.firstChild)):Ct=i),Yt(t,e,e.pendingProps.children,a),Fr(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Ze&&((i=n=Ct)&&(n=xL(n,e.type,e.pendingProps,hn),n!==null?(e.stateNode=n,aa=e,Ct=pn(n.firstChild),hn=!1,i=!0):i=!1),i||us(e)),hm(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,og(i,s)?n=null:r!==null&&og(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=Bg(t,e,pA,null,null,a),vo._currentValue=i),Fr(t,e),Yt(t,e,n,a),e.child;case 6:return t===null&&Ze&&((t=a=Ct)&&(a=yL(a,e.pendingProps,hn),a!==null?(e.stateNode=a,aa=e,Ct=null,t=!0):t=!1),t||us(e)),null;case 13:return WS(t,e,a);case 4:return bf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=js(e,null,n,a):Yt(t,e,n,a),e.child;case 11:return d_(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,Fr(t,e),Yt(t,e,n,a),e.child;case 8:return Yt(t,e,e.pendingProps.children,a),e.child;case 12:return Yt(t,e,e.pendingProps.children,a),e.child;case 10:return S_(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,Js(e),i=oa(i),n=n(i),e.flags|=1,Yt(t,e,n,a),e.child;case 14:return h_(t,e,e.type,e.pendingProps,a);case 15:return qS(t,e,e.type,e.pendingProps,a);case 19:return km(t,e,a);case 31:return bA(t,e,a);case 22:return XS(t,e,a,e.pendingProps);case 24:return Js(e),n=oa(Gt),t===null?(i=Rg(),i===null&&(i=vt,s=Ig(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},Pg(e),Zi(e,Gt,i)):((t.lanes&a)!==0&&(Lm(t,e),Fl(e,null,null,a),Bl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Zi(e,Gt,n)):(n=s.cache,Zi(e,Gt,n),n!==i.cache&&Cm(e,[Gt],a,!0))),Yt(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:Ze&&id(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:Fr(t,e),Yt(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(Z(156,e.tag))}function fi(t){t.flags|=4}function Wp(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?Q_(e,n):Q_(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(MM())t.flags|=8192;else throw Ws=Df,Dg}else t.flags&=-16777217}function M_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!JM(e))if(MM())t.flags|=8192;else throw Ws=Df,Dg}function Zc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?yv():536870912,t.lanes|=e,po|=e)}function bl(t,e){if(!Ze)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Tt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function AA(t,e,a){var n=e.pendingProps;switch(wg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tt(e),null;case 1:return Tt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),mi(Gt),uo(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Nr(e)?fi(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Hp())),Tt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(fi(e),s!==null?(Tt(e),M_(e,s)):(Tt(e),Wp(e,i,null,n,a))):s?s!==t.memoizedState?(fi(e),Tt(e),M_(e,s)):(Tt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&fi(e),Tt(e),Wp(e,i,t,n,a)),null;case 27:if(Tf(e),a=ji.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&fi(e);else{if(!n){if(e.stateNode===null)throw Error(Z(166));return Tt(e),e.subtreeFlags&=-33554433,null}t=Qn.current,Nr(e)?Ky(e,t):(t=WM(i,n,a),e.stateNode=t,fi(e))}return Tt(e),e.subtreeFlags&=-33554433,null;case 5:if(Tf(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&fi(e);else{if(!n){if(e.stateNode===null)throw Error(Z(166));return Tt(e),e.subtreeFlags&=-33554433,null}if(s=Qn.current,Nr(e))Ky(e,s);else{var r=au(ji.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[ra]=e,s[Ba]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(ca(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&fi(e)}}return Tt(e),e.subtreeFlags&=-33554433,Wp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&fi(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(Z(166));if(t=ji.current,Nr(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=aa,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[ra]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||UM(t.nodeValue,a)),t||us(e,!0)}else t=au(t).createTextNode(n),t[ra]=e,e.stateNode=t}return Tt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Nr(e),a!==null){if(t===null){if(!n)throw Error(Z(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Z(557));t[ra]=e}else Zs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Tt(e),t=!1}else a=Hp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(qa(e),e):(qa(e),null);if((e.flags&128)!==0)throw Error(Z(558))}return Tt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Nr(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(Z(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(Z(317));i[ra]=e}else Zs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Tt(e),i=!1}else i=Hp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(qa(e),e):(qa(e),null)}return qa(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Zc(e,e.updateQueue),Tt(e),null);case 4:return uo(),t===null&&sx(e.stateNode.containerInfo),e.flags|=67108864,Tt(e),null;case 10:return mi(e.type),Tt(e),null;case 19:if(Og(e),n=e.memoizedState,n===null)return Tt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)bl(n,!1);else{if(zt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Uf(t),s!==null){for(e.flags|=128,bl(n,!1),t=s.updateQueue,e.updateQueue=t,Zc(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)Kv(a,t),a=a.sibling;return jl(e,ua.current&1|2),Ze&&di(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Ya()>qf&&(e.flags|=128,i=!0,bl(n,!1),e.lanes=4194304)}else{if(!i)if(t=Uf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,Zc(e,t),bl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!Ze)return Tt(e),null}else 2*Ya()-n.renderingStartTime>qf&&a!==536870912&&(e.flags|=128,i=!0,bl(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Ya(),t.sibling=null,s=ua.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||Ze?jl(e,s):(a=s,At(fa,e),At(ua,a),ga===null&&(ga=e)),Ze&&di(e,n.treeForkCount),t}return Tt(e),null;case 22:case 23:return qa(e),Ug(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Tt(e),e.subtreeFlags&6&&(e.flags|=8192)):Tt(e),a=e.updateQueue,a!==null&&Zc(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&la(Xs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),mi(Gt),Tt(e),null;case 25:return null;case 30:return e.flags|=33554432,Tt(e),null}throw Error(Z(156,e.tag))}function LA(t,e){switch(wg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return mi(Gt),uo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Tf(e),null;case 31:if(e.memoizedState!==null){if(qa(e),e.alternate===null)throw Error(Z(340));Zs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(qa(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Z(340));Zs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Og(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return uo(),null;case 10:return mi(e.type),null;case 22:case 23:return qa(e),Ug(),t!==null&&la(Xs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return mi(Gt),null;case 25:return null;default:return null}}function ZS(t,e){switch(wg(e),e.tag){case 3:mi(Gt),uo();break;case 26:case 27:case 5:Tf(e);break;case 4:uo();break;case 31:e.memoizedState!==null&&qa(e);break;case 13:qa(e);break;case 19:Og(e);break;case 10:mi(e.type);break;case 22:case 23:qa(e),Ug(),t!==null&&la(Xs);break;case 24:mi(Gt)}}function mu(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){ht(e,e.return,o)}}function fs(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(c){ht(i,l,c)}}}n=n.next}while(n!==s)}}catch(c){ht(e,e.return,c)}}function KS(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{sS(e,a)}catch(n){ht(t,t.return,n)}}}function JS(t,e,a){a.props=er(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){ht(t,e,n)}}function Xn(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=xi(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=kM(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new ja(t);Na(t.child,!1,mL,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){ht(t,e,o)}}function sa(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){ht(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){ht(t,e,i)}else a.current=null}function zf(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)qM(t.stateNode,e[a])}function b_(t){for(var e=t.return;e!==null&&(jg(e)&&qM(t.stateNode,e.stateNode),!Qg(e));)e=e.return}function Hl(t){for(var e=t.return;e!==null&&(jg(e)&&gL(t.stateNode,e.stateNode),!Qg(e));)e=e.return}function Qg(t){return t.tag===5||t.tag===3||t.tag===27}function jg(t){return t&&t.tag===7&&t.stateNode!==null}function Hm(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){ht(t,t.return,i)}}function Yp(t,e,a){try{var n=t.stateNode;QA(n,t.type,a,e),n[Ba]=e}catch(i){ht(t,t.return,i)}}function QS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ps(t.type)||t.tag===4}function Zp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||QS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ps(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vm(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Zn)),zf(t,n),nt=!0;else if(i!==4&&(i===27&&(zf(t,n),n=null,ps(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(Vm(t,e,a,n),t=t.sibling;t!==null;)Vm(t,e,a,n),t=t.sibling}function kf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),zf(t,n),nt=!0;else if(i!==4&&(i===27&&(zf(t,n),n=null,ps(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(kf(t,e,a,n),t=t.sibling;t!==null;)kf(t,e,a,n),t=t.sibling}function jS(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);ca(e,n,a),e[ra]=t,e[Ba]=a}catch(s){ht(t,t.return,s)}}var Hf=!1,Xa=null;function T_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Hf=!0)}var Wn=null;function C_(){var t=Wn;return Wn=null,t}var Pa=0;function Ao(t,e,a,n,i){return Pa=0,$S(t.child,e,a,n,i)}function $S(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=lg(r);n.push(o),o.view&&(s=!0)}else s||lg(r).view&&(s=!0);Hf=!0,BM(r,Pa===0?e:e+"_"+Pa,a),Pa++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||$S(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function $n(t,e){for(;t!==null;)t.tag===5?FM(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||$n(t.child,e)),t=t.sibling}function hf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(Z(544));var a=e.name;e=bi(e.default,e.share),e!=="none"&&(Ao(t,a,e,null,!1)||$n(t.child,!1))}t=t.sibling}}function Gm(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=xi(n,a),s=bi(n.default,a.paired?n.share:n.enter);s!=="none"?Ao(t,i,s,null,!1)?(hf(t),a.paired||e||mo(t,n.onEnter)):$n(t.child,!1):hf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Gm(t,e),t=t.sibling;else hf(t)}function qm(t){if(Xa!==null&&Xa.size!==0){var e=Xa;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=bi(a.default,a.share);if(s!=="none"&&(Ao(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,mo(t,a.onShare)):$n(t.child,!1)),e.delete(n),e.size===0)break}}}qm(t)}t=t.sibling}}}function Xm(t){if(t.tag===30){var e=t.memoizedProps,a=xi(e,t.stateNode),n=Xa!==null?Xa.get(a):void 0,i=bi(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(Ao(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,Xa.delete(a),mo(t,e.onShare)):mo(t,e.onExit):$n(t.child,!1)),Xa!==null&&qm(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Xm(t),t=t.sibling;else Xa!==null&&qm(t)}function eM(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=xi(e,t.stateNode);e=bi(e.default,e.update),t.flags&=-5,e!=="none"&&Ao(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&eM(t);t=t.sibling}}function Wm(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,$n(t.child,!1))}Wm(t)}t=t.sibling}}function pf(t){if(t.tag===30)t.stateNode.paired=null,$n(t.child,!1),Wm(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pf(t),t=t.sibling;else Wm(t)}function tM(t){for(t=t.child;t!==null;)t.tag===30?$n(t.child,!1):(t.subtreeFlags&33554432)!==0&&tM(t),t=t.sibling}function $g(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Pa<s.length){var u=s[Pa],c=lg(l);(u.view||c.view)&&(o=!0);var h;if(h=(t.flags&4)===0)if(c.clip)h=!0;else{h=u.rect;var d=c.rect;h=h.y!==d.y||h.x!==d.x||h.height!==d.height||h.width!==d.width}h&&(t.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&BM(l,Pa===0?a:a+"_"+Pa,i),o&&(t.flags&4)!==0||(Wn===null&&(Wn=[]),Wn.push(l,Pa===0?n:n+"_"+Pa,e.memoizedProps)),Pa++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:$g(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function aM(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=xi(a,n),s=bi(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(nL)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;Pa=0,i=$g(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||mo(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&aM(t,e);t=t.sibling}}var $t=!1,ut=!1,Vn=!1,Kp=!1,A_=typeof WeakSet=="function"?WeakSet:Set,ea=null,Gn=!1,Rl=!1,Vf=!1,Ym=!1;function EA(t,e,a){if(t=t.containerInfo,sg=So,t=Hv(t),Cg(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,c=0,h=0,d=t,p=null;t:for(;;){for(var x;d!==n||s!==0&&d.nodeType!==3||(l=o+s),d!==r||i!==0&&d.nodeType!==3||(u=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(x=d.firstChild)!==null;)p=d,d=x;for(;;){if(d===t)break t;if(p===n&&++c===s&&(l=o),p===r&&++h===i&&(u=o),(x=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(rg={focusedElem:t,selectionRange:n},So=!1,a=(a&335544064)===a,ea=e,e=a?9270:1024;ea!==null;){if(t=ea,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&Xm(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&T_(t),Kc(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Xm(n),Kc(a);continue}else if(n!==null&&n.memoizedState!==null){a&&T_(t),Kc(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,ea=n):(a&&eM(t),Kc(a))}}Xa=null}function Kc(t){for(;ea!==null;){var e=ea,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=er(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){ht(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)ug(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":ug(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=xi(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=bi(i.default,i.update),i!=="none"&&Ao(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(Z(163))}if(n=e.sibling,n!==null){n.return=e.return,ea=n;break}ea=e.return}}function nM(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:qn(t,a),n&4&&mu(5,a);break;case 1:if(qn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){ht(a,a.return,r)}else{var i=er(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){ht(a,a.return,r)}}n&64&&KS(a),n&512&&Xn(a,a.return);break;case 3:if(qn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{sS(t,e)}catch(r){ht(a,a.return,r)}}break;case 27:e===null&&n&4&&jS(a);case 26:case 5:qn(t,a),e===null&&n&4&&Hm(a),n&512&&Xn(a,a.return);break;case 12:qn(t,a);break;case 31:qn(t,a),n&4&&oM(t,a);break;case 13:qn(t,a),n&4&&lM(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=kA.bind(null,a),_L(t,a))));break;case 22:if(n=a.memoizedState!==null||$t,!n){var s=e!==null&&e.memoizedState!==null||ut;e=$t,i=ut,$t=n,(ut=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),Tn(t,a,n)):qn(t,a),$t=e,ut=i}break;case 30:qn(t,a),n&512&&Xn(a,a.return);break;case 7:n&512&&Xn(a,a.return);default:qn(t,a)}}function Zm(t,e){for(t=t.child;t!==null;)iM(t,e),t=t.sibling}function iM(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ht(t,t.return,l)}Km(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,nt=!0}catch(l){ht(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?V_(o,!0):V_(t.stateNode,!1)}catch(l){ht(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&Zm(t,e);break;default:Zm(t,e)}}function Km(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:iM(a,n);break e;case 22:a.memoizedState===null&&Km(a,n);break e;default:Km(a,n)}}t=t.sibling}}function sM(t){var e=t.alternate;e!==null&&(t.alternate=null,sM(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&jf(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Rt=null,Ra=!1;function bn(t,e,a){for(a=a.child;a!==null;)rM(t,e,a),a=a.sibling}function rM(t,e,a){if(Za&&typeof Za.onCommitFiberUnmount=="function")try{Za.onCommitFiberUnmount(lu,a)}catch{}switch(a.tag){case 26:ut||sa(a,e),bn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ut&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ut||sa(a,e),Hl(a);var n=Rt,i=Ra;ps(a.type)&&(Rt=a.stateNode,Ra=!1),bn(t,e,a),YM(a.stateNode,a.type,a.memoizedProps),Rt=n,Ra=i;break;case 5:ut||sa(a,e),Hl(a);case 6:if(a.tag===6&&Hl(a),n=Rt,i=Ra,Rt=null,bn(t,e,a),Rt=n,Ra=i,Rt!==null)if(Ra)try{(Rt.nodeType===9?Rt.body:Rt.nodeName==="HTML"?Rt.ownerDocument.body:Rt).removeChild(a.stateNode),nt=!0}catch(s){ht(a,e,s)}else try{Rt.removeChild(a.stateNode),nt=!0}catch(s){ht(a,e,s)}break;case 18:Rt!==null&&(Ra?(t=Rt,H_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Mo(t)):H_(Rt,a.stateNode));break;case 4:n=Rt,i=Ra,Rt=a.stateNode.containerInfo,Ra=!0,bn(t,e,a),Rt=n,Ra=i;break;case 0:case 11:case 14:case 15:fs(2,a,e),ut||fs(4,a,e),bn(t,e,a);break;case 1:ut||(sa(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&JS(a,e,n)),bn(t,e,a);break;case 21:bn(t,e,a);break;case 22:ut=(n=ut)||a.memoizedState!==null,bn(t,e,a),ut=n;break;case 30:sa(a,e),bn(t,e,a);break;case 7:ut||sa(a,e),bn(t,e,a);break;default:bn(t,e,a)}}function oM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Mo(t)}catch(a){ht(e,e.return,a)}}}function lM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Mo(t)}catch(a){ht(e,e.return,a)}}function wA(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new A_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new A_),e;default:throw Error(Z(435,t.tag))}}function Jc(t,e){var a=wA(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=HA.bind(null,t,n);n.then(i,i)}})}function ba(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(ps(l.type)){Rt=l.stateNode,Ra=!1;break e}break;case 5:Rt=l.stateNode,Ra=!1;break e;case 3:case 4:Rt=l.stateNode.containerInfo,Ra=!0;break e}l=l.return}if(Rt===null)throw Error(Z(160));rM(r,o,s),Rt=null,Ra=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)uM(e,t,a),e=e.sibling}var Cn=null;function uM(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}ba(e,t,a),Ta(t),i&4&&(fs(3,t,t.return),mu(3,t),fs(5,t,t.return));break;case 1:ba(e,t,a),Ta(t),i&512&&(ut||n===null||sa(n,n.return)),i&64&&$t&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=Cn,ba(e,t,a),Ta(t),i&512&&(ut||n===null||sa(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if($t)t.stateNode=NM(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[fu]||n[ra]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),ca(n,e,a),n[ra]=t,ta(n),e=n;break e;case"link":if(s=J_("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),ca(n,e,a),i.head.appendChild(n);break;case"meta":if(s=J_("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),ca(n,e,a),i.head.appendChild(n);break;default:throw Error(Z(468,e))}n[ra]=t,ta(n),e=n}t.stateNode=e}else $t||dg(s,t.type,t.stateNode);else t.stateNode=K_(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||ut||e.parentNode.removeChild(e)):i.count--,a===null?$t||dg(s,t.type,t.stateNode):K_(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Yp(t,t.memoizedProps,n.memoizedProps);break;case 27:ba(e,t,a),Ta(t),i&512&&(ut||n===null||sa(n,n.return)),n!==null&&i&4&&Yp(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=Vn,Vn=!1,ba(e,t,a),Vn=s,Ta(t),i&512&&(ut||n===null||sa(n,n.return)),t.flags&32){e=t.stateNode;try{fo(e,""),nt=!0}catch(c){ht(t,t.return,c)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,Yp(t,e,n!==null?n.memoizedProps:e)),i&1024&&(Kp=!0);break;case 6:if(ba(e,t,a),Ta(t),i&4){if(t.stateNode===null)throw Error(Z(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,nt=!0}catch(c){ht(t,t.return,c)}}break;case 3:if(nt=!1,yf=null,s=Cn,Cn=nu(e.containerInfo),ba(e,t,a),Cn=s,Ta(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Mo(e.containerInfo)}catch(c){ht(t,t.return,c)}Kp&&(Kp=!1,cM(t)),nt=!1;break;case 4:i=Vn,Vn=$t,n=Dy(),s=Cn,Cn=nu(t.stateNode.containerInfo),ba(e,t,a),Ta(t),Cn=s,nt&&Rl&&(Vf=!0),nt=n,Vn=i;break;case 12:ba(e,t,a),Ta(t);break;case 31:ba(e,t,a),Ta(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jc(t,e)));break;case 13:ba(e,t,a),Ta(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(fd=Ya()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jc(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=$t,l=ut,u=Vn;$t=o||s,Vn=u||s,ut=l||r,ba(e,t,a),ut=l,Vn=u,$t=o,Ta(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||$t||ut||(e=r||ut,a=$t,n=ut,$t=s||$t,ut=e,Vi(t,2),$t=a,ut=n),!s&&Vn||Zm(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,Jc(t,a))));break;case 19:ba(e,t,a),Ta(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jc(t,e)));break;case 30:i&512&&(ut||n===null||sa(n,n.return)),i=Dy(),s=Rl,r=(a&335544064)===a,o=t.memoizedProps,Rl=r&&bi(o.default,o.update)!=="none",ba(e,t,a),Ta(t),r&&n!==null&&nt&&(t.flags|=4),Rl=s,nt=i;break;case 21:break;case 7:i&512&&(ut||n===null||sa(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:ba(e,t,a),Ta(t)}}function Ta(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(QS(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(jg(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(Qg(i))break;i=i.return}var r=n;if(a==null)throw Error(Z(160));switch(a.tag){case 27:var o=a.stateNode,l=Zp(t);kf(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(fo(u,""),a.flags&=-33);var c=Zp(t);kf(t,c,u,r);break;case 3:case 4:var h=a.stateNode.containerInfo,d=Zp(t);Vm(t,d,h,r);break;default:throw Error(Z(161))}}catch(p){ht(t,t.return,p)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function cM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;cM(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,So=!0,e.reset(),So=!1),t=t.sibling}}function Br(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)fM(e,t),e=e.sibling;else aM(e,!1)}function fM(t,e){var a=t.alternate;if(a===null)Gm(t,!1);else switch(t.tag){case 3:if(Ym=Gn=!1,C_(),Br(e,t),!Gn&&!Vf){if(t=Wn,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];FM(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ym=!0}Wn=null;break;case 5:Br(e,t);break;case 4:n=Gn,Gn=!1,Br(e,t),Gn&&(Vf=!0),Gn=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Gm(t,!1):Br(e,t));break;case 30:n=Gn,i=C_(),Gn=!1,Br(e,t),Gn&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=xi(s,r),r=xi(a.memoizedProps,r);var o=bi(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,Pa=0,e=$g(t,a,e,r,o,s,!0),Pa!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(mo(t,t.memoizedProps.onUpdate),Wn=i):i!==null&&(i.push.apply(i,Wn),Wn=i),Gn=(t.flags&32)!==0?!0:n;break;default:Br(e,t)}}function qn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)nM(t,e.alternate,e),e=e.sibling}function Vi(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:fs(4,a,a.return),Vi(a,n);break;case 1:sa(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&JS(a,a.return,i),Vi(a,n);break;case 27:(n&2)!==0&&YM(a.stateNode,a.type,a.memoizedProps);case 5:sa(a,a.return),a.tag!==5&&a.tag!==27||Hl(a),Vi(a,n);break;case 6:Hl(a);break;case 26:sa(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||ut||i.parentNode.removeChild(i),Vi(a,n);break;case 22:a.memoizedState===null&&Vi(a,n);break;case 30:sa(a,a.return),Vi(a,n);break;case 7:sa(a,a.return);default:Vi(a,n)}t=t.sibling}}function Tn(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:Tn(i,s,a),mu(4,s);break;case 1:if(Tn(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(c){ht(n,n.return,c)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)iS(u[i],l)}catch(c){ht(n,n.return,c)}}o&&r&64&&KS(s),Xn(s,s.return);break;case 27:(a&2)!==0&&jS(s);case 5:s.tag!==5&&s.tag!==27||b_(s),Tn(i,s,a),o&&n===null&&r&4&&Hm(s),Xn(s,s.return);break;case 6:b_(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||$t||dg(nu(l.ownerDocument),s.type,l),Tn(i,s,a),o&&n===null&&r&4&&Hm(s),Xn(s,s.return);break;case 12:Tn(i,s,a);break;case 31:Tn(i,s,a),o&&r&4&&oM(i,s);break;case 13:Tn(i,s,a),o&&r&4&&lM(i,s);break;case 22:s.memoizedState===null&&Tn(i,s,a),Xn(s,s.return);break;case 30:Tn(i,s,a),Xn(s,s.return);break;case 7:Xn(s,s.return);default:Tn(i,s,a)}e=e.sibling}}function ex(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&hu(a))}function tx(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&hu(t))}function on(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)dM(t,e,a,n),e=e.sibling;else i&&tM(e)}function dM(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&pf(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:on(t,e,a,n),s&2048&&mu(9,e);break;case 1:on(t,e,a,n);break;case 3:on(t,e,a,n),i&&Ym&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&hu(s)));break;case 12:if(s&2048){on(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){ht(e,e.return,u)}}else on(t,e,a,n);break;case 31:on(t,e,a,n);break;case 13:on(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&pf(o),r._visibility&2?on(t,e,a,n):Vl(t,e)):(i&&o!==null&&o.memoizedState!==null&&pf(e),r._visibility&2?on(t,e,a,n):(r._visibility|=2,zr(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&ex(o,e);break;case 24:on(t,e,a,n),s&2048&&tx(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&($n(s.child,!0),$n(e.child,!0))),on(t,e,a,n);break;default:on(t,e,a,n)}}function zr(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:zr(s,r,o,l,i),mu(8,r);break;case 23:break;case 22:var c=r.stateNode;r.memoizedState!==null?c._visibility&2?zr(s,r,o,l,i):Vl(s,r):(c._visibility|=2,zr(s,r,o,l,i)),i&&u&2048&&ex(r.alternate,r);break;case 24:zr(s,r,o,l,i),i&&u&2048&&tx(r.alternate,r);break;default:zr(s,r,o,l,i)}e=e.sibling}}function Vl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Vl(a,n),i&2048&&ex(n.alternate,n);break;case 24:Vl(a,n),i&2048&&tx(n.alternate,n);break;default:Vl(a,n)}e=e.sibling}}var ks=8192;function Bs(t,e,a){if(t.subtreeFlags&ks)for(t=t.child;t!==null;)hM(t,e,a),t=t.sibling}function hM(t,e,a){switch(t.tag){case 26:Bs(t,e,a),t.flags&ks&&(t.memoizedState!==null?PL(a,Cn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&j_(a,t)));break;case 5:Bs(t,e,a),t.flags&ks&&(t=t.stateNode,(e&335544128)===e&&j_(a,t));break;case 3:case 4:var n=Cn;Cn=nu(t.stateNode.containerInfo),Bs(t,e,a),Cn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=ks,ks=16777216,Bs(t,e,a),ks=n):Bs(t,e,a));break;case 30:if((t.flags&ks)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,Xa===null&&(Xa=new Map),Xa.set(n,i)}Bs(t,e,a);break;default:Bs(t,e,a)}}function pM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Tl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ea=n,gM(n,t)}pM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)mM(t),t=t.sibling}function mM(t){switch(t.tag){case 0:case 11:case 15:Tl(t),t.flags&2048&&fs(9,t,t.return);break;case 3:Tl(t);break;case 12:Tl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,mf(t)):Tl(t);break;default:Tl(t)}}function mf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ea=n,gM(n,t)}pM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:fs(8,e,e.return),mf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,mf(e));break;default:mf(e)}t=t.sibling}}function gM(t,e){for(;ea!==null;){var a=ea;switch(a.tag){case 0:case 11:case 15:fs(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:hu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ea=n;else e:for(a=t;ea!==null;){n=ea;var i=n.sibling,s=n.return;if(sM(n),n===a){ea=null;break e}if(i!==null){i.return=s,ea=i;break e}ea=s}}}var IA={getCacheForType:function(t){var e=oa(Gt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return oa(Gt).controller.signal}},RA=typeof WeakMap=="function"?WeakMap:Map,rt=0,vt=null,Qe=null,$e=0,ft=0,Va=null,Ki=!1,Lo=!1,ax=!1,Si=0,zt=0,ds=0,Ys=0,Gf=0,Wa=0,po=0,Gl=null,Da=null,Jm=!1,fd=0,xM=0,qf=1/0,Xf=null,is=null,Ut=0,Ln=null,tr=null,jn=0,Qm=0,jm=null,yM=null,ro=null,oo=null,lo=null,ql=0,gf=null;function Ja(){return(rt&2)!==0&&$e!==0?$e&-$e:Oe.T!==null?ix():Mv()}function _M(){if(Wa===0)if(($e&536870912)===0||Ze){var t=Bc;Bc<<=1,(Bc&3932160)===0&&(Bc=262144),Wa=t}else Wa=536870912;return t=fa.current,t!==null&&(t.flags|=32),Wa}function mo(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=kM(xi(t.memoizedProps,a))),oo===null&&(oo=[]),oo.push(e.bind(null,n))}}function Oa(t,e,a){(t===vt&&(ft===2||ft===9)||t.cancelPendingCommit!==null)&&(go(t,0),Ji(t,$e,Wa,!1)),cu(t,a),((rt&2)===0||t!==vt)&&(t===vt&&((rt&2)===0&&(Ys|=a),zt===4&&Ji(t,$e,Wa,!1)),ti(t))}function vM(t,e,a){if((rt&6)!==0)throw Error(Z(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||uu(t,e),i=n?UA(t,e):Jp(t,e,!0),s=n;do{if(i===0){Lo&&!n&&Ji(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!DA(a)){i=Jp(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Gl;var l=o.current.memoizedState.isDehydrated;if(l&&(go(o,r).flags|=256),r=Jp(o,r,!1),r!==2&&r!==6){if(ax&&!l){o.errorRecoveryDisabledLanes|=s,Ys|=s,i=4;break e}s=Da,Da=i,s!==null&&(Da===null?Da=s:Da.push.apply(Da,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){go(t,0),Ji(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(Z(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ji(n,e,Wa,!Ki);break e;case 2:Da=null;break;case 3:case 5:break;default:throw Error(Z(329))}if((e&62914560)===e&&(i=fd+300-Ya(),10<i)){if(Ji(n,e,Wa,!Ki),Qf(n,0,!0)!==0)break e;jn=e,n.timeoutHandle=rx(L_.bind(null,n,a,Da,Xf,Jm,e,Wa,Ys,po,Ki,s,"Throttled",-0,0),i);break e}L_(n,a,Da,Xf,Jm,e,Wa,Ys,po,Ki,s,null,-0,0)}}break}while(!0);ti(t)}function L_(t,e,a,n,i,s,r,o,l,u,c,h,d,p){t.timeoutHandle=-1;var x=e.subtreeFlags,y=(s&335544064)===s;if(h=null,(y||x&8192||(x&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zn},Xa=null,hM(e,s,h),y&&(x=h,y=t.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(x.count++,x.waitingForViewTransition=!0,x=iu.bind(x),y.finished.then(x,x))),x=(s&62914560)===s?fd-Ya():(s&4194048)===s?xM-Ya():0,x=UL(h,x),x!==null)){jn=s,t.cancelPendingCommit=x(w_.bind(null,t,e,s,a,n,i,r,o,l,u,c,h,null,d,p)),Ji(t,s,r,!u);return}w_(t,e,s,a,n,i,r,o,l,u,c,h)}function DA(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Qa(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ji(t,e,a,n){e=xv(t,e),e&=~Gf,e&=~Ys,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Ka(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&_v(t,a,e)}function dd(){return(rt&6)===0?(gu(0,!1),!1):!0}function nx(){if(Qe!==null){if(ft===0)var t=Qe.return;else t=Qe,hi=rr=null,kg(t),no=null,Ql=0,t=Qe;for(;t!==null;)ZS(t.alternate,t),t=t.return;Qe=null}}function go(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,eL(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),jn=0,nx(),vt=t,Qe=a=pi(t.current,null),$e=e,ft=0,Va=null,Ki=!1,Lo=uu(t,e),ax=!1,po=Wa=Gf=Ys=ds=zt=0,Da=Gl=null,Jm=!1,Si=xv(t,e),ad(),a}function SM(t,e){He=null,Oe.H=Bf,e===Co||e===sd?(e=e_(),ft=3):e===Dg?(e=e_(),ft=4):ft=e===Zg?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Va=e,Qe===null&&(zt=1,Ff(t,dn(e,t.current)))}function MM(){var t=fa.current;return t===null?!0:($e&4194048)===$e?ga===null:($e&62914560)===$e||($e&536870912)!==0?t===ga:!1}function bM(){var t=Oe.H;return Oe.H=Bf,t===null?Bf:t}function TM(){var t=Oe.A;return Oe.A=IA,t}function Wf(){zt=4,Ki||($e&4194048)!==$e&&fa.current!==null||(Lo=!0),(ds&134217727)===0&&(Ys&134217727)===0||vt===null||Ji(vt,$e,Wa,!1)}function Jp(t,e,a){var n=rt;rt|=2;var i=bM(),s=TM();(vt!==t||$e!==e)&&(Xf=null,go(t,e)),e=!1;var r=zt;e:do try{if(ft!==0&&Qe!==null){var o=Qe,l=Va;switch(ft){case 8:nx(),r=6;break e;case 3:case 2:case 9:case 6:fa.current===null&&(e=!0);var u=ft;if(ft=0,Va=null,jr(t,o,l,u),a&&Lo){r=0;break e}break;default:u=ft,ft=0,Va=null,jr(t,o,l,u)}}PA(),r=zt;break}catch(c){SM(t,c)}while(!0);return e&&t.shellSuspendCounter++,hi=rr=null,rt=n,Oe.H=i,Oe.A=s,Qe===null&&(vt=null,$e=0,ad()),r}function PA(){for(;Qe!==null;)CM(Qe)}function UA(t,e){var a=rt;rt|=2;var n=bM(),i=TM();vt!==t||$e!==e?(Xf=null,qf=Ya()+500,go(t,e)):Lo=uu(t,e);e:do try{if(ft!==0&&Qe!==null){e=Qe;var s=Va;t:switch(ft){case 1:ft=0,Va=null,jr(t,e,s,1);break;case 2:case 9:if($y(s)){ft=0,Va=null,E_(e);break}e=function(){ft!==2&&ft!==9||vt!==t||(ft=7),ti(t)},s.then(e,e);break e;case 3:ft=7;break e;case 4:ft=5;break e;case 7:$y(s)?(ft=0,Va=null,E_(e)):(ft=0,Va=null,jr(t,e,s,7));break;case 5:var r=null;switch(Qe.tag){case 26:r=Qe.memoizedState;case 5:case 27:var o=Qe;if(r?JM(r):o.stateNode.complete){ft=0,Va=null;var l=o.sibling;if(l!==null)Qe=l;else{var u=o.return;u!==null?(Qe=u,hd(u)):Qe=null}break t}}ft=0,Va=null,jr(t,e,s,5);break;case 6:ft=0,Va=null,jr(t,e,s,6);break;case 8:nx(),zt=6;break e;default:throw Error(Z(462))}}OA();break}catch(c){SM(t,c)}while(!0);return hi=rr=null,Oe.H=n,Oe.A=i,rt=a,Qe!==null?0:(vt=null,$e=0,ad(),zt)}function OA(){for(;Qe!==null&&!jT();)CM(Qe)}function CM(t){var e=YS(t.alternate,t,Si);t.memoizedProps=t.pendingProps,e===null?hd(t):Qe=e}function E_(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=g_(a,e,e.pendingProps,e.type,void 0,$e);break;case 11:e=g_(a,e,e.pendingProps,e.type.render,e.ref,$e);break;case 5:kg(e);var n=e;n===aa&&(Ze?(If(n),n.tag===5&&n.stateNode!=null&&(Ct=n.stateNode)):(If(n),Ze=!0));default:ZS(a,e),e=Qe=Kv(e,Si),e=YS(a,e,Si)}t.memoizedProps=t.pendingProps,e===null?hd(t):Qe=e}function jr(t,e,a,n){hi=rr=null,kg(e),no=null,Ql=0;var i=e.return;try{if(MA(t,i,e,a,$e)){zt=1,Ff(t,dn(a,t.current)),Qe=null;return}}catch(s){if(i!==null)throw Qe=i,s;zt=1,Ff(t,dn(a,t.current)),Qe=null;return}e.flags&32768?(Ze||n===1?t=!0:Lo||($e&536870912)!==0?t=!1:(Ki=t=!0,(n===2||n===9||n===3||n===6)&&(n=fa.current,n!==null&&n.tag===13&&(n.flags|=16384))),AM(e,t)):hd(e)}function hd(t){var e=t;do{if((e.flags&32768)!==0){AM(e,Ki);return}t=e.return;var a=AA(e.alternate,e,Si);if(a!==null){Qe=a;return}if(e=e.sibling,e!==null){Qe=e;return}Qe=e=t}while(e!==null);zt===0&&(zt=5)}function AM(t,e){do{var a=LA(t.alternate,t);if(a!==null){a.flags&=32767,Qe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){Qe=t;return}Qe=t=a}while(t!==null);zt=6,Qe=null}function w_(t,e,a,n,i,s,r,o,l,u,c,h){t.cancelPendingCommit=null;do pd();while(Ut!==0);if((rt&6)!==0)throw Error(Z(327));if(e!==null){if(e===t.current)throw Error(Z(177));t===vt&&(Qe=vt=null,$e=0),tr=e,Ln=t,jn=a,jm=i,yM=n,NA(t,e,a,r,o,l,h)}}function NA(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(Qm=o,o|=Ag,lC(t,a,o,n,i,s),oo=null,(a&335544064)===a?(lo=cA(t),n=10262):(lo=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,VA(Cf,function(){return ag(),null})):(t.callbackNode=null,t.callbackPriority=0),Hf=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Oe.T,Oe.T=null,i=ot.p,ot.p=2,s=rt,rt|=4;try{EA(t,e,a)}finally{rt=s,ot.p=i,Oe.T=n}}Ut=1,Hf?ro=rL(r,t.containerInfo,lo,$m,eg,FA,tg,ag,BA,null,null):($m(),eg(),tg())}function BA(t){if(Ut!==0){var e=Ln.onRecoverableError;e(t,{componentStack:null})}}function FA(){Ut===3&&(Ut=0,fM(tr,Ln),Ut=4)}function $m(){if(Ut===1){Ut=0;var t=Ln,e=tr,a=jn,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Oe.T,Oe.T=null;var i=ot.p;ot.p=2;var s=rt;rt|=4;try{Rl=Vf=!1,uM(e,t,a),a=rg;var r=Hv(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&kv(o.ownerDocument.documentElement,o)){if(l!==null&&Cg(o)){var u=l.start,c=l.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var h=o.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var p=d.getSelection(),x=o.textContent.length,y=Math.min(l.start,x),m=l.end===void 0?y:Math.min(l.end,x);!p.extend&&y>m&&(r=m,m=y,y=r);var f=Xy(o,y),g=Xy(o,m);if(f&&g&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var v=h.createRange();v.setStart(f.node,f.offset),p.removeAllRanges(),y>m?(p.addRange(v),p.extend(g.node,g.offset)):(v.setEnd(g.node,g.offset),p.addRange(v))}}}}for(h=[],p=o;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var _=h[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}So=!!sg,rg=sg=null}finally{rt=s,ot.p=i,Oe.T=n}}t.current=e,Ut=2}}function eg(){if(Ut===2){Ut=0;var t=Ln,e=tr,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Oe.T,Oe.T=null;var n=ot.p;ot.p=2;var i=rt;rt|=4;try{nM(t,e.alternate,e)}finally{rt=i,ot.p=n,Oe.T=a}}Ut=3}}function tg(){if(Ut===4||Ut===3){Ut=0;var t=ro;ro=null,$T();var e=Ln,a=tr,n=jn,i=yM,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?Ut=5:(Ut=0,tr=Ln=null,LM(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(is=null),_g(n),a=a.stateNode,Za&&typeof Za.onCommitFiberRoot=="function")try{Za.onCommitFiberRoot(lu,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Oe.T,s=ot.p,ot.p=2,Oe.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{Oe.T=a,ot.p=s}}if(i=oo,r=lo,lo=null,i!==null&&(oo=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(jn&3)!==0&&pd(),ti(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===gf?ql++:(ql=0,gf=e):(ql=0,gf=null),gu(0,!1)}}function LM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,hu(e)))}function pd(){return ro!==null&&(ro.skipTransition(),ro=null),$m(),eg(),tg(),ag()}function ag(){if(Ut!==5)return!1;var t=Ln,e=Qm;Qm=0;var a=_g(jn),n=Oe.T,i=ot.p;try{ot.p=32>a?32:a,Oe.T=null,a=jm,jm=null;var s=Ln,r=jn;if(Ut=0,tr=Ln=null,jn=0,(rt&6)!==0)throw Error(Z(331));var o=rt;if(rt|=4,mM(s.current),dM(s,s.current,r,a),rt=o,gu(0,!1),Za&&typeof Za.onPostCommitFiberRoot=="function")try{Za.onPostCommitFiberRoot(lu,s)}catch{}return!0}finally{ot.p=i,Oe.T=n,LM(t,e)}}function I_(t,e,a){e=dn(a,e),e=Om(t.stateNode,e,2),t=ts(t,e,2),t!==null&&(cu(t,2),ti(t))}function ht(t,e,a){if(t.tag===3)I_(t,t,a);else for(;e!==null;){if(e.tag===3){I_(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(is===null||!is.has(n))){t=dn(a,t),a=VS(2),n=ts(e,a,2),n!==null&&(GS(a,n,e,t),cu(n,2),ti(n));break}}e=e.return}}function Qp(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new RA;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(ax=!0,i.add(a),t=zA.bind(null,t,e,a),e.then(t,t))}function zA(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,vt===t&&($e&a)===a&&((zt===4||zt===3&&($e&62914560)===$e&&300>Ya()-fd)&&(rt&2)===0?go(t,0):Gf|=a,po===$e&&(po=0)),ti(t)}function EM(t,e){e===0&&(e=yv()),t=sr(t,e),t!==null&&(cu(t,e),ti(t))}function kA(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),EM(t,a)}function HA(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(Z(314))}n!==null&&n.delete(e),EM(t,a)}function VA(t,e){return xg(t,e)}var xo=null,kr=null,ng=!1,Yf=!1,jp=!1,Qi=0;function ti(t){t!==kr&&t.next===null&&(kr===null?xo=kr=t:kr=kr.next=t),Yf=!0,ng||(ng=!0,qA())}function gu(t,e){if(!jp&&Yf){jp=!0;do for(var a=!1,n=xo;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Ka(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,R_(n,s))}else s=$e,s=Qf(n,n===vt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||uu(n,s)||(a=!0,R_(n,s));n=n.next}while(a);jp=!1}}function GA(){wM()}function wM(){Yf=ng=!1;var t=0;Qi!==0&&$A()&&(t=Qi);for(var e=Ya(),a=null,n=xo;n!==null;){var i=n.next,s=IM(n,e);s===0?(n.next=null,a===null?xo=i:a.next=i,i===null&&(kr=a)):(a=n,(t!==0||(s&3)!==0)&&(Yf=!0)),n=i}Ut!==0&&Ut!==5||gu(t,!1),Qi!==0&&(Qi=0)}function IM(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Ka(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=oC(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=vt,a=$e,a=Qf(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(ft===2||ft===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&Ip(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||uu(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&Ip(n),_g(a)){case 2:case 8:a=mv;break;case 32:a=Cf;break;case 268435456:a=gv;break;default:a=Cf}return n=RM.bind(null,t),a=xg(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&Ip(n),t.callbackPriority=2,t.callbackNode=null,2}function RM(t,e){if(Ut!==0&&Ut!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(pd()&&t.callbackNode!==a)return null;var n=$e;return n=Qf(t,t===vt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(vM(t,n,e),IM(t,Ya()),t.callbackNode!=null&&t.callbackNode===a?RM.bind(null,t):null)}function R_(t,e){if(pd())return null;vM(t,e,!0)}function qA(){tL(function(){(rt&6)!==0?xg(pv,GA):wM()})}function ix(){if(Qi===0){var t=Qs;t===0&&(t=Nc,Nc<<=1,(Nc&261888)===0&&(Nc=256)),Qi=t}return Qi}function D_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:nf(t)}function XA(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=D_((i[Ba]||null).action),r=n.submitter;r&&(e=(e=r[Ba]||null)?D_(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new $f("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Qi!==0){var l=new FormData(i,r);Pm(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),Pm(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(Qc=0;Qc<Mm.length;Qc++)jc=Mm[Qc],P_=jc.toLowerCase(),U_=jc[0].toUpperCase()+jc.slice(1),En(P_,"on"+U_);var jc,P_,U_,Qc;En(Gv,"onAnimationEnd");En(qv,"onAnimationIteration");En(Xv,"onAnimationStart");En("dblclick","onDoubleClick");En("focusin","onFocus");En("focusout","onBlur");En(aA,"onTransitionRun");En(nA,"onTransitionStart");En(iA,"onTransitionCancel");En(Wv,"onTransitionEnd");co("onMouseEnter",["mouseout","mouseover"]);co("onMouseLeave",["mouseout","mouseover"]);co("onPointerEnter",["pointerout","pointerover"]);co("onPointerLeave",["pointerout","pointerover"]);nr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));nr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));nr("onBeforeInput",["compositionend","keypress","textInput","paste"]);nr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));nr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));nr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(eu));function DM(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){Lf(c)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(c){Lf(c)}i.currentTarget=null,s=l}}}}function Je(t,e){var a=e[Ey];a===void 0&&(a=e[Ey]=new Set);var n=t+"__bubble";a.has(n)||(PM(e,t,2,!1),a.add(n))}function $p(t,e,a){var n=0;e&&(n|=4),PM(a,t,n,e)}var $c="_reactListening"+Math.random().toString(36).slice(2);function sx(t){if(!t[$c]){t[$c]=!0,Tv.forEach(function(a){a!=="selectionchange"&&(WA.has(a)||$p(a,!1,t),$p(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[$c]||(e[$c]=!0,$p("selectionchange",!1,e))}}function PM(t,e,a,n){switch(nb(e)){case 2:var i=FL;break;case 8:i=zL;break;default:i=dx}a=i.bind(null,e,a,t),i=void 0,!ym||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function em(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Hs(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}Dv(function(){var u=s,c=Sg(a),h=[];e:{var d=Yv.get(t);if(d!==void 0){var p=$f,x=t;switch(t){case"keypress":if(rf(a)===0)break e;case"keydown":case"keyup":p=DC;break;case"focusin":x="focus",p=Np;break;case"focusout":x="blur",p=Np;break;case"beforeblur":case"afterblur":p=Np;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Ny;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=vC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=BC;break;case Gv:case qv:case Xv:p=bC;break;case Wv:p=zC;break;case"scroll":case"scrollend":p=yC;break;case"wheel":p=HC;break;case"copy":case"cut":case"paste":p=CC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Fy;break;case"submit":p=OC;break;case"toggle":case"beforetoggle":p=GC}var y=(e&4)!==0,m=!y&&(t==="scroll"||t==="scrollend"),f=y?d!==null?d+"Capture":null:d;y=[];for(var g=u,v;g!==null;){var _=g;if(v=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||v===null||f===null||(_=Wl(g,f),_!=null&&y.push(tu(g,_,v))),m)break;g=g.return}0<y.length&&(d=new p(d,x,null,a,c),h.push({event:d,listeners:y}))}}if((e&7)===0){e:{if(p=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",p&&a!==xm&&(x=a.relatedTarget||a.fromElement)&&(Hs(x)||x[bo]))break e;(d||p)&&(x=c.window===c?c:(p=c.ownerDocument)?p.defaultView||p.parentWindow:window,d?(p=a.relatedTarget||a.toElement,d=u,p=p?Hs(p):null,p!==null&&(m=ou(p),y=p.tag,p!==m||y!==5&&y!==27&&y!==6)&&(p=null)):(d=null,p=u),d!==p&&(y=Ny,_="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=Fy,_="onPointerLeave",f="onPointerEnter",g="pointer"),m=d==null?x:wl(d),v=p==null?x:wl(p),x=new y(_,g+"leave",d,a,c),x.target=m,x.relatedTarget=v,_=null,Hs(c)===u&&(y=new y(f,g+"enter",p,a,c),y.target=v,y.relatedTarget=m,_=y),m=_,y=d&&p?sm(d,p,YA):null,d!==null&&O_(h,x,d,y,!1),p!==null&&m!==null&&O_(h,m,p,y,!0)))}e:{if(d=u?wl(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var C=Vy;else if(Hy(d))if(Fv)C=$C;else{C=QC;var L=JC}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&vg(u.elementType)&&(C=Vy):C=jC;if(C&&(C=C(t,u))){Bv(h,C,a,c);break e}L&&L(t,d,u)}switch(L=u?wl(u):window,t){case"focusin":(Hy(L)||L.contentEditable==="true")&&(Wr=L,vm=u,Ul=null);break;case"focusout":Ul=vm=Wr=null;break;case"mousedown":Sm=!0;break;case"contextmenu":case"mouseup":case"dragend":Sm=!1,Wy(h,a,c);break;case"selectionchange":if(tA)break;case"keydown":case"keyup":Wy(h,a,c)}var E;if(Tg)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Xr?Ov(t,a)&&(w="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(w="onCompositionStart");w&&(Uv&&a.locale!=="ko"&&(Xr||w!=="onCompositionStart"?w==="onCompositionEnd"&&Xr&&(E=Pv()):(Yi=c,Mg="value"in Yi?Yi.value:Yi.textContent,Xr=!0)),L=Zf(u,w),0<L.length&&(w=new By(w,t,null,a,c),h.push({event:w,listeners:L}),E?w.data=E:(E=Nv(a),E!==null&&(w.data=E)))),(E=XC?WC(t,a):YC(t,a))&&(w=Zf(u,"onBeforeInput"),0<w.length&&(L=new By("onBeforeInput","beforeinput",null,a,c),h.push({event:L,listeners:w}),L.data=E)),XA(h,t,u,a,c)}DM(h,e)})}function tu(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Zf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Wl(t,a),i!=null&&n.unshift(tu(t,i,s)),i=Wl(t,e),i!=null&&n.push(tu(t,i,s))),t.tag===3)return n;t=t.return}return[]}function YA(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function O_(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Wl(a,s),u!=null&&r.unshift(tu(a,u,l))):i||(u=Wl(a,s),u!=null&&r.push(tu(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var ZA=/\r\n?/g,KA=/\u0000|\uFFFD/g;function N_(t){return(typeof t=="string"?t:""+t).replace(ZA,`
`).replace(KA,"")}function UM(t,e){return e=N_(e),N_(t)===e}function dt(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||fo(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&fo(t,""+n);else return;break;case"className":zc(t,"class",n);break;case"tabIndex":zc(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":zc(t,a,n);break;case"style":Rv(t,n,s);return;case"data":if(e!=="object"){zc(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=nf(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&dt(t,e,"name",i.name,i,null),dt(t,e,"formEncType",i.formEncType,i,null),dt(t,e,"formMethod",i.formMethod,i,null),dt(t,e,"formTarget",i.formTarget,i,null)):(dt(t,e,"encType",i.encType,i,null),dt(t,e,"method",i.method,i,null),dt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=nf(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Zn);return;case"onScroll":n!=null&&Je("scroll",t);return;case"onScrollEnd":n!=null&&Je("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Z(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Z(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=nf(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":Je("beforetoggle",t),Je("toggle",t),af(t,"popover",n);break;case"xlinkActuate":ci(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ci(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ci(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ci(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ci(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ci(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ci(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ci(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ci(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":af(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=gC.get(a)||a,af(t,a,n);else return}nt=!0}function ig(t,e,a,n,i,s){switch(a){case"style":Rv(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Z(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Z(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")fo(t,n);else if(typeof n=="number"||typeof n=="bigint")fo(t,""+n);else return;break;case"onScroll":n!=null&&Je("scroll",t);return;case"onScrollEnd":n!=null&&Je("scrollend",t);return;case"onClick":n!=null&&(t.onclick=Zn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Cv.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[Ba]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}nt=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):af(t,a,n)}return}nt=!0}function ca(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Je("error",t),Je("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Z(137,e));default:dt(t,e,s,r,a,null)}}i&&dt(t,e,"srcSet",a.srcSet,a,null),n&&dt(t,e,"src",a.src,a,null);return;case"input":Je("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var c=a[n];if(c!=null)switch(n){case"name":i=c;break;case"type":r=c;break;case"checked":l=c;break;case"defaultChecked":u=c;break;case"value":s=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(Z(137,e));break;default:dt(t,e,n,c,a,null)}}Ev(t,s,o,l,u,r,i,!1);return;case"select":Je("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:dt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?eo(t,!!n,e,!1):a!=null&&eo(t,!!n,a,!0);return;case"textarea":Je("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Z(91));break;default:dt(t,e,r,o,a,null)}Iv(t,n,i,s);return;case"option":for(l in a)if(a.hasOwnProperty(l)&&(n=a[l],n!=null))switch(l){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:dt(t,e,l,n,a,null)}return;case"dialog":Je("beforetoggle",t),Je("toggle",t),Je("cancel",t),Je("close",t);break;case"iframe":case"object":Je("load",t);break;case"video":case"audio":for(n=0;n<eu.length;n++)Je(eu[n],t);break;case"image":Je("error",t),Je("load",t);break;case"details":Je("toggle",t);break;case"embed":case"source":case"link":Je("error",t),Je("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(Z(137,e));default:dt(t,e,u,n,a,null)}return;default:if(vg(e)){for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!==void 0&&ig(t,e,c,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&dt(t,e,o,n,a,null))}var JA={};function QA(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,c=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||dt(t,e,p,null,n,h)}}for(var d in n){var p=n[d];if(h=a[d],n.hasOwnProperty(d)&&(p!=null||h!=null))switch(d){case"type":p!==h&&(nt=!0),s=p;break;case"name":p!==h&&(nt=!0),i=p;break;case"checked":p!==h&&(nt=!0),u=p;break;case"defaultChecked":p!==h&&(nt=!0),c=p;break;case"value":p!==h&&(nt=!0),r=p;break;case"defaultValue":p!==h&&(nt=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Z(137,e));break;default:p!==h&&dt(t,e,d,p,n,h)}}gm(t,r,o,l,u,c,s,i);return;case"select":p=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(s)||dt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(nt=!0),d=s;break;case"defaultValue":s!==l&&(nt=!0),o=s;break;case"multiple":s!==l&&(nt=!0),r=s;default:s!==l&&dt(t,e,i,s,n,l)}e=o,a=r,n=p,d!=null?eo(t,!!a,d,!1):!!n!=!!a&&(e!=null?eo(t,!!a,e,!0):eo(t,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:dt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(nt=!0),d=i;break;case"defaultValue":i!==s&&(nt=!0),p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Z(91));break;default:i!==s&&dt(t,e,r,i,n,s)}wv(t,d,p);return;case"option":for(var x in a)if(d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:dt(t,e,x,null,n,d)}for(l in n)if(d=n[l],p=a[l],n.hasOwnProperty(l)&&d!==p&&(d!=null||p!=null))switch(l){case"selected":d!==p&&(nt=!0),t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:dt(t,e,l,d,n,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in a)d=a[y],a.hasOwnProperty(y)&&d!=null&&!n.hasOwnProperty(y)&&dt(t,e,y,null,n,d);for(u in n)if(d=n[u],p=a[u],n.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Z(137,e));break;default:dt(t,e,u,d,n,p)}return;default:if(vg(e)){for(var m in a)d=a[m],a.hasOwnProperty(m)&&d!==void 0&&!n.hasOwnProperty(m)&&ig(t,e,m,void 0,n,d);for(c in n)d=n[c],p=a[c],!n.hasOwnProperty(c)||d===p||d===void 0&&p===void 0||ig(t,e,c,d,n,p);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&dt(t,e,f,null,n,d);for(h in n)d=n[h],p=a[h],!n.hasOwnProperty(h)||d===p||d==null&&p==null||dt(t,e,h,d,n,p)}function B_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jA(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&B_(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var c=l.transferSize,h=l.initiatorType;c&&B_(h)&&(l=l.responseEnd,r+=c*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var sg=null,rg=null;function au(t){return t.nodeType===9?t:t.ownerDocument}function F_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function OM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function NM(t,e,a,n){return a=au(a).createElement(t),a[ra]=n,a[Ba]=e,ca(a,t,e),ta(a),a}function og(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var tm=null;function $A(){var t=window.event;return t&&t.type==="popstate"?t===tm?!1:(tm=t,!0):(tm=null,!1)}var rx=typeof setTimeout=="function"?setTimeout:void 0,eL=typeof clearTimeout=="function"?clearTimeout:void 0,z_=typeof Promise=="function"?Promise:void 0,k_=typeof requestAnimationFrame=="function"?requestAnimationFrame:rx,tL=typeof queueMicrotask=="function"?queueMicrotask:typeof z_<"u"?function(t){return z_.resolve(null).then(t).catch(aL)}:rx;function aL(t){setTimeout(function(){throw t})}function ps(t){return t==="head"}function H_(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),Mo(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")nm(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,nm(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[fu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&nm(t.ownerDocument.body);a=i}while(a);Mo(e)}function V_(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function BM(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function FM(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function zM(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function lg(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return zM(e,a,t)}function nL(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return zM(e,a,t)}function iL(t){return t.documentElement.clientHeight}function sL(t){this.addEventListener("load",t),this.addEventListener("error",t)}function rL(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var c=u.startViewTransition({update:function(){var d=u.defaultView,p=d.navigation&&d.navigation.transition,x=u.fonts.status;n();var y=[];if(x==="loaded"&&(iL(u),u.fonts.status==="loading"&&y.push(u.fonts.ready)),x=y.length,t!==null)for(var m=t.suspenseyImages,f=0,g=0;g<m.length;g++){var v=m[g];if(!v.complete){var _=v.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<d.innerHeight&&_.left<d.innerWidth){if(f+=QM(v),f>_f){y.length=x;break}v=new Promise(sL.bind(v)),y.push(v)}}}if(0<y.length)return d=Promise.race([Promise.all(y),new Promise(function(C){return setTimeout(C,500)})]).then(i,i),(p?Promise.allSettled([p.finished,d]):d).then(s,s);if(i(),p)return p.finished.then(s,s);s()},types:a});u.__reactViewTransition=c;var h=[];return c.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),p=0;p<d.length;p++){var x=d[p],y=x.effect,m=y.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){h.push(x),x=y.getKeyframes();for(var f=m=void 0,g=!0,v=0;v<x.length;v++){var _=x[v],C=_.width;if(m===void 0)m=C;else if(m!==C){g=!1;break}if(C=_.height,f===void 0)f=C;else if(f!==C){g=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}g&&m!==void 0&&f!==void 0&&(y.setKeyframes(x),g=getComputedStyle(y.target,y.pseudoElement),g.width!==m||g.height!==f)&&(g=x[0],g.width=m,g.height=f,g=x[x.length-1],g.width=m,g.height=f,y.setKeyframes(x))}}r()},function(d){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&l(d)}finally{n(),i(),r()}}),c.finished.finally(function(){for(var d=0;d<h.length;d++)h[d].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),o()}),c}catch{return n(),i(),r(),null}}function Vs(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Vs.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:St({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Vs.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};Vs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function kM(t){return{name:t,group:new Vs("group",t),imagePair:new Vs("image-pair",t),old:new Vs("old",t),new:new Vs("new",t)}}function ja(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ja.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(HM(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=yo(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),Na(this._fragmentFiber.child,!1,oL,t,o,n)}this._eventListeners=s}};function oL(t,e,a,n){return Zt(t).addEventListener(e,a,n),!1}ja.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=HM(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=yo(i.optionsOrUseCapture),Na(this._fragmentFiber.child,!1,lL,t,a,i),n.splice(e,1),s!==null&&s()}};function lL(t,e,a,n){return Zt(t).removeEventListener(e,a,n),!1}function yo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function G_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function HM(t,e,a,n){if(t.length===0)return-1;n=G_(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&G_(s.optionsOrUseCapture)===n)return i}return-1}ja.prototype.dispatchEvent=function(t){var e=ar(this._fragmentFiber);if(e===null)return!0;e=Zt(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,yo(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,yo(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};ja.prototype.focus=function(t){Na(this._fragmentFiber.child,!0,VM,t,void 0,void 0)};function VM(t,e){return t.tag===6?!1:(t=Zt(t),vL(t,e))}ja.prototype.focusLast=function(t){var e=[];Na(this._fragmentFiber.child,!0,ox,e,void 0,void 0);for(var a=e.length-1;0<=a&&!VM(e[a],t);a--);};function ox(t,e){return e.push(t),!1}ja.prototype.blur=function(){var t=ar(this._fragmentFiber);t!==null&&(t=Zt(t),t=au(t).activeElement,t!==null&&Na(this._fragmentFiber.child,!1,uL,t,void 0,void 0))};function uL(t,e){return t.tag===6?!1:(t=Zt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ja.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Na(this._fragmentFiber.child,!1,cL,t,void 0,void 0)};function cL(t,e){return t.tag===6||(t=Zt(t),e.observe(t)),!1}ja.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),Na(this._fragmentFiber.child,!1,fL,t,void 0,void 0);for(var a=e=0;a<An.length;a++){var n=An[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):An[e++]=n}An.length=e}};function fL(t,e){return t.tag===6||(t=Zt(t),e.unobserve(t)),!1}var An=[],am=!1;function dL(t,e,a){An.push({fragmentInstance:t,observer:e,instance:a}),am||(am=!0,SL(function(){am=!1;var n=An;An=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}ja.prototype.getClientRects=function(){var t=[];return Na(this._fragmentFiber.child,!1,hL,t,void 0,void 0),t};function hL(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=Zt(t),e.push.apply(e,t.getClientRects());return!1}ja.prototype.getRootNode=function(t){var e=ar(this._fragmentFiber);return e===null?this:Zt(e).getRootNode(t)};ja.prototype.compareDocumentPosition=function(t){var e=ar(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Na(this._fragmentFiber.child,!1,ox,a,void 0,void 0);var n=Zt(e);if(a.length===0){if(a=n,My(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=cv(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=Zt(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=Zt(a[0]),i=Zt(a[a.length-1]);var s=My(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||pL(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function pL(t,e,a,n,i){var s=Hs(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=ar(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=sm(a,s,by),e===null?e=!1:(Na(e,!0,qT,s,a),s=Hr,Hr=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=sm(n,s,by),e===null?e=!1:(Na(e,!0,XT,s,n),s=Hr,im=Hr=null,e=s!==null)),e):!1}function q_(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ja.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(Z(566));var e=[];Na(this._fragmentFiber.child,!1,ox,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=cv(this._fragmentFiber);if(n=a?n[1]||n[0]||ar(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=Zt(n),q_(t,a);return}if(n=Zt(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=Zt(i),q_(i,a)):Zt(i).scrollIntoView(t),n+=a?-1:1}};function mL(t,e){return t=Zt(t),GM(t,e),!1}function GM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function qM(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,yo(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<An.length;o++){var l=An[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(An[r++]=l)}An.length=r,s.observe(t)}),GM(t,e))}function gL(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,yo(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?dL(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function ug(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ug(a),jf(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function xL(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[fu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=pn(t.nextSibling),t===null)break}return null}function yL(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=pn(t.nextSibling),t===null))return null;return t}function XM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=pn(t.nextSibling),t===null))return null;return t}function cg(t){return t.data==="$?"||t.data==="$~"}function lx(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function _L(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function pn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var fg=null;function X_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return pn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function W_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function vL(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function SL(t){k_(function(){k_(function(e){return t(e)})})}function WM(t,e,a){switch(e=au(a),t){case"html":if(t=e.documentElement,!t)throw Error(Z(452));return t;case"head":if(t=e.head,!t)throw Error(Z(453));return t;case"body":if(t=e.body,!t)throw Error(Z(454));return t;default:throw Error(Z(451))}}function YM(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&dt(t,e,n,null,JA,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Zn&&(t.onclick=null),jf(t)}function nm(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);jf(t)}var mn=new Map,Y_=new Set;function nu(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ti=ot.d;ot.d={f:ML,r:bL,D:TL,C:CL,L:AL,m:LL,X:wL,S:EL,M:IL};function ML(){var t=Ti.f(),e=dd();return t||e}function bL(t){var e=To(t);e!==null&&e.tag===5&&e.type==="form"?RS(e):Ti.r(t)}var Eo=typeof document>"u"?null:document;function ZM(t,e,a){var n=Eo;if(n&&typeof e=="string"&&e){var i=fn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Y_.has(i)||(Y_.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),ca(e,"link",t),ta(e),n.head.appendChild(e)))}}function TL(t){Ti.D(t),ZM("dns-prefetch",t,null)}function CL(t,e){Ti.C(t,e),ZM("preconnect",t,e)}function AL(t,e,a){Ti.L(t,e,a);var n=Eo;if(n&&t&&e){var i='link[rel="preload"][as="'+fn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+fn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+fn(a.imageSizes)+'"]')):i+='[href="'+fn(t)+'"]';var s=i;switch(e){case"style":s=_o(t);break;case"script":s=wo(t)}if(!(mn.has(s)||(t=St({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),mn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(xu(s))||e==="script"&&n.querySelector(yu(s))))){var r=n.createElement("link");ca(r,"link",t),e==="style"&&(r[Af]=!0,r.onload=r.onerror=function(){bv(r)}),ta(r),n.head.appendChild(r)}}}function LL(t,e){Ti.m(t,e);var a=Eo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+fn(n)+'"][href="'+fn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=wo(t)}if(!mn.has(s)&&(t=St({rel:"modulepreload",href:t},e),mn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(yu(s)))return}n=a.createElement("link"),ca(n,"link",t),ta(n),a.head.appendChild(n)}}}function EL(t,e,a){Ti.S(t,e,a);var n=Eo;if(n&&t){var i=$r(n).hoistableStyles,s=_o(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(xu(s)))o.loading=5;else{t=St({rel:"stylesheet",href:t,"data-precedence":e},a),(a=mn.get(s))&&ux(t,a);var l=r=n.createElement("link");ta(l),ca(l,"link",t),l._p=new Promise(function(u,c){l.onload=u,l.onerror=c}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,xf(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function wL(t,e){Ti.X(t,e);var a=Eo;if(a&&t){var n=$r(a).hoistableScripts,i=wo(t),s=n.get(i);s||(s=a.querySelector(yu(i)),s||(t=St({src:t,async:!0},e),(e=mn.get(i))&&cx(t,e),s=a.createElement("script"),ta(s),ca(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function IL(t,e){Ti.M(t,e);var a=Eo;if(a&&t){var n=$r(a).hoistableScripts,i=wo(t),s=n.get(i);s||(s=a.querySelector(yu(i)),s||(t=St({src:t,async:!0,type:"module"},e),(e=mn.get(i))&&cx(t,e),s=a.createElement("script"),ta(s),ca(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Z_(t,e,a,n){var i=(i=ji.current)?nu(i):null;if(!i)throw Error(Z(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=_o(a.href),e=$r(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=_o(a.href);var s=$r(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(xu(t)))?s._p||(r.instance=s,r.state.loading=5):(s=mn.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},mn.set(t,s)),RL(i,t,s,r.state))),e&&n===null)throw Error(Z(528,""));return r}if(e&&n!==null)throw Error(Z(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=wo(a),e=$r(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(Z(444,t))}}function _o(t){return'href="'+fn(t)+'"'}function xu(t){return'link[rel="stylesheet"]['+t+"]"}function KM(t){return St({},t,{"data-precedence":t.precedence,precedence:null})}function RL(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Af]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[Af]=!0,e.onload=e.onerror=bv.bind(null,e),ca(e,"link",a),ta(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function wo(t){return'[src="'+fn(t)+'"]'}function yu(t){return"script[async]"+t}function K_(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+fn(a.href)+'"]');if(n)return e.instance=n,ta(n),n;var i=St({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),ta(n),ca(n,"style",i),xf(n,a.precedence,t),e.instance=n;case"stylesheet":i=_o(a.href);var s=t.querySelector(xu(i));if(s)return e.state.loading|=4,e.instance=s,ta(s),s;n=KM(a),(i=mn.get(i))&&ux(n,i),s=(t.ownerDocument||t).createElement("link"),ta(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ca(s,"link",n),e.state.loading|=4,xf(s,a.precedence,t),e.instance=s;case"script":return s=wo(a.src),(i=t.querySelector(yu(s)))?(e.instance=i,ta(i),i):(n=a,(i=mn.get(s))&&(n=St({},a),cx(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),ta(i),ca(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(Z(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,xf(n,a.precedence,t));return e.instance}function xf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function ux(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function cx(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var yf=null;function J_(t,e,a){if(yf===null){var n=new Map,i=yf=new Map;i.set(a,n)}else i=yf,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[fu]||s[ra]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function dg(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function DL(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Q_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function JM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function QM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function j_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=QM(e),t.suspenseyImages.push(e)),t=OL.bind(t),e.decode().then(t,t))}function PL(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=_o(n.href),s=e.querySelector(xu(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=iu.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,ta(s);return}s=e.ownerDocument||e,n=KM(n),(i=mn.get(i))&&ux(n,i),s=s.createElement("link"),ta(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ca(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=iu.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var _f=0;function UL(t,e){return t.stylesheets&&t.count===0&&vf(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&vf(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&_f===0&&(_f=62500*jA());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&vf(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>_f?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function jM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)vf(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function iu(){this.count--,jM(this)}function OL(){this.imgCount--,jM(this)}var Kf=null;function vf(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Kf=new Map,e.forEach(NL,t),Kf=null,iu.call(t))}function NL(t,e){if(!(e.state.loading&4)){var a=Kf.get(t);if(a)var n=a.get(null);else{a=new Map,Kf.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=iu.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var vo={$$typeof:Yn,Provider:null,Consumer:null,_currentValue:Gs,_currentValue2:Gs,_threadCount:0};function BL(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Rp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rp(0),this.hiddenUpdates=Rp(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function $M(t,e,a,n,i,s,r,o,l,u,c,h){return t=new BL(t,e,a,r,l,u,c,h,o),e=1,s===!0&&(e|=24),s=Ua(3,null,null,e),t.current=s,s.stateNode=t,e=Ig(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},Pg(s),t}function eb(t){return t?(t=Kr,t):Kr}function tb(t,e,a,n,i,s){i=eb(i),n.context===null?n.context=i:n.pendingContext=i,n=es(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=ts(t,n,e),a!==null&&(Oa(a,t,e),Nl(a,t,e))}function $_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function fx(t,e){$_(t,e),(t=t.alternate)&&$_(t,e)}function ab(t){if(t.tag===13||t.tag===31){var e=sr(t,67108864);e!==null&&Oa(e,t,67108864),fx(t,67108864)}}function ev(t){if(t.tag===13||t.tag===31){var e=Ja();e=yg(e);var a=sr(t,e);a!==null&&Oa(a,t,e),fx(t,e)}}var So=!0;function FL(t,e,a,n){var i=Oe.T;Oe.T=null;var s=ot.p;try{ot.p=2,dx(t,e,a,n)}finally{ot.p=s,Oe.T=i}}function zL(t,e,a,n){var i=Oe.T;Oe.T=null;var s=ot.p;try{ot.p=8,dx(t,e,a,n)}finally{ot.p=s,Oe.T=i}}function dx(t,e,a,n){if(So){var i=hg(n);if(i===null)em(t,e,n,Jf,a),tv(t,n);else if(HL(i,t,e,a,n))n.stopPropagation();else if(tv(t,n),e&4&&-1<kL.indexOf(t)){for(;i!==null;){var s=To(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Fs(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Ka(r);o.entanglements[1]|=l,r&=~l}ti(s),(rt&6)===0&&(qf=Ya()+500,gu(0,!1))}}break;case 31:case 13:o=sr(s,2),o!==null&&Oa(o,s,2),dd(),fx(s,2)}if(s=hg(n),s===null&&em(t,e,n,Jf,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else em(t,e,n,null,a)}}function hg(t){return t=Sg(t),hx(t)}var Jf=null;function hx(t){if(Jf=null,t=Hs(t),t!==null){var e=ou(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=ov(e),t!==null)return t;t=null}else if(a===31){if(t=lv(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Jf=t,null}function nb(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(eC()){case pv:return 2;case mv:return 8;case Cf:case tC:return 32;case gv:return 268435456;default:return 32}default:return 32}}var pg=!1,ss=null,rs=null,os=null,su=new Map,ru=new Map,Xi=[],kL="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function tv(t,e){switch(t){case"focusin":case"focusout":ss=null;break;case"dragenter":case"dragleave":rs=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":su.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ru.delete(e.pointerId)}}function Cl(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=To(e),e!==null&&ab(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function HL(t,e,a,n,i){switch(e){case"focusin":return ss=Cl(ss,t,e,a,n,i),!0;case"dragenter":return rs=Cl(rs,t,e,a,n,i),!0;case"mouseover":return os=Cl(os,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return su.set(s,Cl(su.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,ru.set(s,Cl(ru.get(s)||null,t,e,a,n,i)),!0}return!1}function ib(t){var e=Hs(t.target);if(e!==null){var a=ou(e);if(a!==null){if(e=a.tag,e===13){if(e=ov(a),e!==null){t.blockedOn=e,Ly(t.priority,function(){ev(a)});return}}else if(e===31){if(e=lv(a),e!==null){t.blockedOn=e,Ly(t.priority,function(){ev(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Sf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=hg(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);xm=n,a.target.dispatchEvent(n),xm=null}else return e=To(a),e!==null&&ab(e),t.blockedOn=a,!1;e.shift()}return!0}function av(t,e,a){Sf(t)&&a.delete(e)}function VL(){pg=!1,ss!==null&&Sf(ss)&&(ss=null),rs!==null&&Sf(rs)&&(rs=null),os!==null&&Sf(os)&&(os=null),su.forEach(av),ru.forEach(av)}function ef(t,e){t.blockedOn===e&&(t.blockedOn=null,pg||(pg=!0,Kt.unstable_scheduleCallback(Kt.unstable_NormalPriority,VL)))}var tf=null;function nv(t){tf!==t&&(tf=t,Kt.unstable_scheduleCallback(Kt.unstable_NormalPriority,function(){tf===t&&(tf=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(hx(n||a)===null)continue;break}var s=To(a);s!==null&&(t.splice(e,3),e-=3,Pm(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Mo(t){function e(l){return ef(l,t)}ss!==null&&ef(ss,t),rs!==null&&ef(rs,t),os!==null&&ef(os,t),su.forEach(e),ru.forEach(e);for(var a=0;a<Xi.length;a++){var n=Xi[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Xi.length&&(a=Xi[0],a.blockedOn===null);)ib(a),a.blockedOn===null&&Xi.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Ba]||null;if(typeof s=="function")r||nv(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Ba]||null)o=r.formAction;else if(hx(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),nv(a)}}}function sb(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function px(t){this._internalRoot=t}md.prototype.render=px.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Z(409));var a=e.current,n=Ja();tb(a,n,t,e,null,null)};md.prototype.unmount=px.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;tb(t.current,2,null,t,null,null),dd(),e[bo]=null}};function md(t){this._internalRoot=t}md.prototype.unstable_scheduleHydration=function(t){if(t){var e=Mv();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Xi.length&&e!==0&&e<Xi[a].priority;a++);Xi.splice(a,0,t),a===0&&ib(t)}};var iv=sv.version;if(iv!=="19.3.1")throw Error(Z(527,iv,"19.3.1"));ot.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Z(188)):(t=Object.keys(t).join(","),Error(Z(268,t)));return t=GT(e),t=t!==null?uv(t):null,t=t===null?null:t.stateNode,t};var GL={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Oe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Al=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Al.isDisabled&&Al.supportsFiber))try{lu=Al.inject(GL),Za=Al}catch{}var Al;gd.createRoot=function(t,e){if(!rv(t))throw Error(Z(299));var a=!1,n="",i=zS,s=kS,r=HS;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=$M(t,1,!1,null,null,a,n,null,i,s,r,sb),t[bo]=e.current,sx(t),new px(e)};gd.hydrateRoot=function(t,e,a){if(!rv(t))throw Error(Z(299));var n=!1,i="",s=zS,r=kS,o=HS,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=$M(t,1,!0,e,a??null,n,i,l,s,r,o,sb),e.context=eb(null),a=e.current,n=Ja(),n=yg(n),i=es(n),i.callback=null,ts(a,i,n),a=n,e.current.lanes=a,cu(e,a),ti(e),t[bo]=e.current,sx(t),new md(e)};gd.version="19.3.1"});var ub=Bi((A3,lb)=>{"use strict";function ob(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ob)}catch(t){console.error(t)}}ob(),lb.exports=rb()});var O=wc(Dr()),oT=wc(ub());var yd=wc(Dr());/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cb=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),qL=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase()),mx=t=>{let e=qL(t);return e.charAt(0).toUpperCase()+e.slice(1)},xd=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim(),fb=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var _u=wc(Dr());/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var db={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hb=(0,_u.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>(0,_u.createElement)("svg",{ref:l,...db,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:xd("lucide",i),...!s&&!fb(o)&&{"aria-hidden":"true"},...o},[...r.map(([u,c])=>(0,_u.createElement)(u,c)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ye=(t,e)=>{let a=(0,yd.forwardRef)(({className:n,...i},s)=>(0,yd.createElement)(hb,{ref:s,iconNode:e,className:xd(`lucide-${cb(mx(t))}`,`lucide-${t}`,n),...i}));return a.displayName=mx(t),a};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var XL=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],or=ye("activity",XL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var WL=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",key:"irtipd"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"1qyhux"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],vu=ye("armchair",WL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var YL=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Su=ye("arrow-up-right",YL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ZL=[["path",{d:"M22 14v-4",key:"14q9d5"}],["path",{d:"M6 14v-4",key:"14a6bd"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2",key:"13zb55"}]],Mu=ye("battery-low",ZL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var KL=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",key:"1k78r4"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",key:"fb3tl2"}],["path",{d:"M12 4v6",key:"1dcgq2"}],["path",{d:"M2 18h20",key:"ajqnye"}]],bu=ye("bed-double",KL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var JL=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Tu=ye("bot",JL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var QL=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],Cu=ye("box",QL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jL=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Au=ye("chevron-down",jL);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $L=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ms=ye("circle-check",$L);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eE=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Lu=ye("clock-3",eE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tE=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1",key:"1estib"}],["path",{d:"M17 14v7",key:"7m2elx"}],["path",{d:"M7 14v7",key:"1cm7wv"}],["path",{d:"M17 3v3",key:"1v4jwn"}],["path",{d:"M7 3v3",key:"7o6guu"}],["path",{d:"M10 14 2.3 6.3",key:"1023jk"}],["path",{d:"m14 6 7.7 7.7",key:"1s8pl2"}],["path",{d:"m8 6 8 8",key:"hl96qh"}]],Io=ye("construction",tE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],Eu=ye("footprints",aE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nE=[["path",{d:"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16",key:"1v1a37"}],["path",{d:"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95",key:"fhfbnt"}],["path",{d:"m2 15 6 6",key:"10dquu"}],["path",{d:"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91",key:"1x6kdw"}]],lr=ye("hand-heart",nE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iE=[["path",{d:"M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z",key:"n9s7kx"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],wu=ye("house-heart",iE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Iu=ye("map-pin",sE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rE=[["path",{d:"M5 12h14",key:"1ays0h"}]],Ru=ye("minus",rE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oE=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Du=ye("pause",oE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lE=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["path",{d:"m9 20 3-6 3 6",key:"se2kox"}],["path",{d:"m6 8 6 2 6-2",key:"4o3us4"}],["path",{d:"M12 10v4",key:"1kjpxc"}]],Pu=ye("person-standing",lE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uE=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]],Ro=ye("pill",uE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cE=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Uu=ye("play",cE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fE=[["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m18 3-4 4h6l-4 4",key:"16psg9"}]],gs=ye("plug-zap",fE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ou=ye("plus",dE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Nu=ye("rotate-ccw",hE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pE=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Bu=ye("route",pE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mE=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]],Fu=ye("scan",mE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],zu=ye("shield-check",gE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xE=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],ku=ye("sun",xE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yE=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],wn=ye("triangle-alert",yE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _E=[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]],Ci=ye("user-round",_E);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vE=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Do=ye("wifi-off",vE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var SE=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],Po=ye("wifi",SE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ME=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Hu=ye("x",ME);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 *//**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nb=0,Yx=1,Bb=2;var Zx=1,ch=2,si=3,Di=0,wa=1,an=2,Ui=0,pr=1,Kx=2,Jx=3,Qx=4,Fb=5,Cs=100,zb=101,kb=102,Hb=103,Vb=104,Gb=200,qb=201,Xb=202,Wb=203,Hd=204,Vd=205,Yb=206,Zb=207,Kb=208,Jb=209,Qb=210,jb=211,$b=212,e1=213,t1=214,fh=0,dh=1,hh=2,mr=3,ph=4,mh=5,gh=6,xh=7,jx=0,a1=1,n1=2,Oi=0,i1=1,s1=2,r1=3,o1=4,l1=5,u1=6,c1=7;var $x=300,Mr=301,br=302,yh=303,_h=304,yc=306,Ko=1e3,Ts=1001,Gd=1002,yn=1003,f1=1004;var _c=1005;var On=1006,vh=1007;var Ds=1008;var zn=1009,e0=1010,t0=1011,ol=1012,Sh=1013,Ps=1014,ri=1015,ll=1016,Mh=1017,bh=1018,ul=1020,a0=35902,n0=35899,i0=1021,s0=1022,vn=1023,Jo=1026,cl=1027,r0=1028,Th=1029,o0=1030,Ch=1031;var Ah=1033,vc=33776,Sc=33777,Mc=33778,bc=33779,Lh=35840,Eh=35841,wh=35842,Ih=35843,Rh=36196,Dh=37492,Ph=37496,Uh=37808,Oh=37809,Nh=37810,Bh=37811,Fh=37812,zh=37813,kh=37814,Hh=37815,Vh=37816,Gh=37817,qh=37818,Xh=37819,Wh=37820,Yh=37821,Zh=36492,Kh=36494,Jh=36495,Qh=36283,jh=36284,$h=36285,ep=36286;var Ku=2300,qd=2301,zd=2302,zx=2400,kx=2401,Hx=2402;var d1=3200,h1=3201;var l0=0,p1=1,Ni="",Ea="srgb",gr="srgb-linear",Ju="linear",pt="srgb";var hr=7680;var Vx=519,m1=512,g1=513,x1=514,u0=515,y1=516,_1=517,v1=518,S1=519,Gx=35044;var c0="300 es",Pn=2e3,Qu=2001;var ai=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},xa=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pb=1234567,Yu=Math.PI/180,Qo=180/Math.PI;function fl(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xa[t&255]+xa[t>>8&255]+xa[t>>16&255]+xa[t>>24&255]+"-"+xa[e&255]+xa[e>>8&255]+"-"+xa[e>>16&15|64]+xa[e>>24&255]+"-"+xa[a&63|128]+xa[a>>8&255]+"-"+xa[a>>16&255]+xa[a>>24&255]+xa[n&255]+xa[n>>8&255]+xa[n>>16&255]+xa[n>>24&255]).toLowerCase()}function Ke(t,e,a){return Math.max(e,Math.min(a,t))}function f0(t,e){return(t%e+e)%e}function bE(t,e,a,n,i){return n+(t-e)*(i-n)/(a-e)}function TE(t,e,a){return t!==e?(a-t)/(e-t):0}function Zu(t,e,a){return(1-a)*t+a*e}function CE(t,e,a,n){return Zu(t,e,1-Math.exp(-a*n))}function AE(t,e=1){return e-Math.abs(f0(t,e*2)-e)}function LE(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*(3-2*t))}function EE(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*t*(t*(t*6-15)+10))}function wE(t,e){return t+Math.floor(Math.random()*(e-t+1))}function IE(t,e){return t+Math.random()*(e-t)}function RE(t){return t*(.5-Math.random())}function DE(t){t!==void 0&&(pb=t);let e=pb+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function PE(t){return t*Yu}function UE(t){return t*Qo}function OE(t){return(t&t-1)===0&&t!==0}function NE(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function BE(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function FE(t,e,a,n,i){let s=Math.cos,r=Math.sin,o=s(a/2),l=r(a/2),u=s((e+n)/2),c=r((e+n)/2),h=s((e-n)/2),d=r((e-n)/2),p=s((n-e)/2),x=r((n-e)/2);switch(i){case"XYX":t.set(o*c,l*h,l*d,o*u);break;case"YZY":t.set(l*d,o*c,l*h,o*u);break;case"ZXZ":t.set(l*h,l*d,o*c,o*u);break;case"XZX":t.set(o*c,l*x,l*p,o*u);break;case"YXY":t.set(l*p,o*c,l*x,o*u);break;case"ZYZ":t.set(l*x,l*p,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function La(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Tc={DEG2RAD:Yu,RAD2DEG:Qo,generateUUID:fl,clamp:Ke,euclideanModulo:f0,mapLinear:bE,inverseLerp:TE,lerp:Zu,damp:CE,pingpong:AE,smoothstep:LE,smootherstep:EE,randInt:wE,randFloat:IE,randFloatSpread:RE,seededRandom:DE,degToRad:PE,radToDeg:UE,isPowerOfTwo:OE,ceilPowerOfTwo:NE,floorPowerOfTwo:BE,setQuaternionFromProperEuler:FE,normalize:La,denormalize:Yo},Fe=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Ke(this.x,e.x,a.x),this.y=Ke(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Ke(this.x,e,a),this.y=Ke(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],p=s[r+1],x=s[r+2],y=s[r+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=c,e[a+3]=h;return}if(o===1){e[a+0]=d,e[a+1]=p,e[a+2]=x,e[a+3]=y;return}if(h!==y||l!==d||u!==p||c!==x){let m=1-o,f=l*d+u*p+c*x+h*y,g=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let C=Math.sqrt(v),L=Math.atan2(C,f*g);m=Math.sin(m*L)/C,o=Math.sin(o*L)/C}let _=o*g;if(l=l*m+d*_,u=u*m+p*_,c=c*m+x*_,h=h*m+y*_,m===1-o){let C=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=C,u*=C,c*=C,h*=C}}e[a]=l,e[a+1]=u,e[a+2]=c,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],c=n[i+3],h=s[r],d=s[r+1],p=s[r+2],x=s[r+3];return e[a]=o*x+c*h+l*p-u*d,e[a+1]=l*x+c*d+u*h-o*p,e[a+2]=u*x+c*p+o*d-l*h,e[a+3]=c*x-o*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(i/2),h=o(s/2),d=l(n/2),p=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=d*c*h+u*p*x,this._y=u*p*h-d*c*x,this._z=u*c*x+d*p*h,this._w=u*c*h-d*p*x;break;case"YXZ":this._x=d*c*h+u*p*x,this._y=u*p*h-d*c*x,this._z=u*c*x-d*p*h,this._w=u*c*h+d*p*x;break;case"ZXY":this._x=d*c*h-u*p*x,this._y=u*p*h+d*c*x,this._z=u*c*x+d*p*h,this._w=u*c*h-d*p*x;break;case"ZYX":this._x=d*c*h-u*p*x,this._y=u*p*h+d*c*x,this._z=u*c*x-d*p*h,this._w=u*c*h+d*p*x;break;case"YZX":this._x=d*c*h+u*p*x,this._y=u*p*h+d*c*x,this._z=u*c*x-d*p*h,this._w=u*c*h-d*p*x;break;case"XZY":this._x=d*c*h-u*p*x,this._y=u*p*h-d*c*x,this._z=u*c*x+d*p*h,this._w=u*c*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],c=a[6],h=a[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(r-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(c-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+u)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-u)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,c=a._w;return this._x=n*c+r*o+i*u-s*l,this._y=i*c+r*l+s*o-n*u,this._z=s*c+r*u+n*l-i*o,this._w=r*c-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-a;return this._w=p*r+a*this._w,this._x=p*n+a*this._x,this._y=p*i+a*this._y,this._z=p*s+a*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),h=Math.sin((1-a)*c)/u,d=Math.sin(a*c)/u;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(mb.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(mb.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),c=2*(o*a-s*i),h=2*(s*n-r*a);return this.x=a+l*u+r*h-o*c,this.y=n+l*c+o*u-s*h,this.z=i+l*h+s*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Ke(this.x,e.x,a.x),this.y=Ke(this.y,e.y,a.y),this.z=Ke(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Ke(this.x,e,a),this.y=Ke(this.y,e,a),this.z=Ke(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gx.copy(this).projectOnVector(e),this.sub(gx)}reflect(e){return this.sub(gx.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gx=new U,mb=new _n,Ve=class t{constructor(e,a,n,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=a,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],p=n[5],x=n[8],y=i[0],m=i[3],f=i[6],g=i[1],v=i[4],_=i[7],C=i[2],L=i[5],E=i[8];return s[0]=r*y+o*g+l*C,s[3]=r*m+o*v+l*L,s[6]=r*f+o*_+l*E,s[1]=u*y+c*g+h*C,s[4]=u*m+c*v+h*L,s[7]=u*f+c*_+h*E,s[2]=d*y+p*g+x*C,s[5]=d*m+p*v+x*L,s[8]=d*f+p*_+x*E,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return a*r*c-a*o*u-n*s*c+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*r-o*u,d=o*l-c*s,p=u*s-r*l,x=a*h+n*d+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(i*u-c*n)*y,e[2]=(o*n-i*r)*y,e[3]=d*y,e[4]=(c*a-i*l)*y,e[5]=(i*s-o*a)*y,e[6]=p*y,e[7]=(n*l-u*a)*y,e[8]=(r*a-n*s)*y,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(xx.makeScale(e,a)),this}rotate(e){return this.premultiply(xx.makeRotation(-e)),this}translate(e,a){return this.premultiply(xx.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xx=new Ve;function d0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function jo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function M1(){let t=jo("canvas");return t.style.display="block",t}var gb={};function $o(t){t in gb||(gb[t]=!0,console.warn(t))}function b1(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var xb=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yb=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zE(){let t={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===pt&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(i.r=Zo(i.r),i.g=Zo(i.g),i.b=Zo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?Ju:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return $o("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return $o("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[gr]:{primaries:e,whitePoint:n,transfer:Ju,toXYZ:xb,fromXYZ:yb,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ea},outputColorSpaceConfig:{drawingBufferColorSpace:Ea}},[Ea]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:xb,fromXYZ:yb,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ea}}}),t}var et=zE();function Ri(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Zo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Uo,Xd=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Uo===void 0&&(Uo=jo("canvas")),Uo.width=e.width,Uo.height=e.height;let i=Uo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Uo}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=jo("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ri(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(Ri(a[n]/255)*255):a[n]=Ri(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kE=0,el=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=fl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(yx(i[r].image)):s.push(yx(i[r]))}else s=yx(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function yx(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Xd.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var HE=0,_x=new U,Fa=class t extends ai{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=Ts,i=Ts,s=On,r=Ds,o=vn,l=zn,u=t.DEFAULT_ANISOTROPY,c=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=fl(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_x).x}get height(){return this.source.getSize(_x).y}get depth(){return this.source.getSize(_x).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ko:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Gd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ko:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Gd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fa.DEFAULT_IMAGE=null;Fa.DEFAULT_MAPPING=$x;Fa.DEFAULT_ANISOTROPY=1;var Nt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],x=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let v=(u+1)/2,_=(p+1)/2,C=(f+1)/2,L=(c+d)/4,E=(h+y)/4,w=(x+m)/4;return v>_&&v>C?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=L/n,s=E/n):_>C?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=L/i,s=w/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=E/s,i=w/s),this.set(n,i,s,a),this}let g=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(d-c)*(d-c));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(h-y)/g,this.z=(d-c)/g,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Ke(this.x,e.x,a.x),this.y=Ke(this.y,e.y,a.y),this.z=Ke(this.z,e.z,a.z),this.w=Ke(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Ke(this.x,e,a),this.y=Ke(this.y,e,a),this.z=Ke(this.z,e,a),this.w=Ke(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wd=class extends ai{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Nt(0,0,e,a),this.scissorTest=!1,this.viewport=new Nt(0,0,e,a);let i={width:e,height:a,depth:n.depth},s=new Fa(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new el(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Wd{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},ju=class extends Fa{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yd=class extends Fa{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class{constructor(e=new U(1/0,1/0,1/0),a=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(In.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(In.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=In.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,In):In.fromBufferAttribute(s,r),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_d.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_d.copy(n.boundingBox)),_d.applyMatrix4(e.matrixWorld),this.union(_d)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vu),vd.subVectors(this.max,Vu),Oo.subVectors(e.a,Vu),No.subVectors(e.b,Vu),Bo.subVectors(e.c,Vu),xs.subVectors(No,Oo),ys.subVectors(Bo,No),ur.subVectors(Oo,Bo);let a=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-ur.z,ur.y,xs.z,0,-xs.x,ys.z,0,-ys.x,ur.z,0,-ur.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-ur.y,ur.x,0];return!vx(a,Oo,No,Bo,vd)||(a=[1,0,0,0,1,0,0,0,1],!vx(a,Oo,No,Bo,vd))?!1:(Sd.crossVectors(xs,ys),a=[Sd.x,Sd.y,Sd.z],vx(a,Oo,No,Bo,vd))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new U,new U,new U,new U,new U,new U,new U,new U],In=new U,_d=new As,Oo=new U,No=new U,Bo=new U,xs=new U,ys=new U,ur=new U,Vu=new U,vd=new U,Sd=new U,cr=new U;function vx(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){cr.fromArray(t,s);let o=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),l=e.dot(cr),u=a.dot(cr),c=n.dot(cr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var VE=new As,Gu=new U,Sx=new U,xr=class{constructor(e=new U,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):VE.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gu.subVectors(e,this.center);let a=Gu.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(Gu,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sx.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gu.copy(e.center).add(Sx)),this.expandByPoint(Gu.copy(e.center).sub(Sx))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new U,Mx=new U,Md=new U,_s=new U,bx=new U,bd=new U,Tx=new U,yr=class{constructor(e=new U,a=new U(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=Li.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,a),Li.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){Mx.copy(e).add(a).multiplyScalar(.5),Md.copy(a).sub(e).normalize(),_s.copy(this.origin).sub(Mx);let s=e.distanceTo(a)*.5,r=-this.direction.dot(Md),o=_s.dot(this.direction),l=-_s.dot(Md),u=_s.lengthSq(),c=Math.abs(1-r*r),h,d,p,x;if(c>0)if(h=r*l-o,d=r*o-l,x=s*c,h>=0)if(d>=-x)if(d<=x){let y=1/c;h*=y,d*=y,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+u}else d=s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d<=-x?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Mx).addScaledVector(Md,d),p}intersectSphere(e,a){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,a,n,i,s){bx.subVectors(a,e),bd.subVectors(n,e),Tx.crossVectors(bx,bd);let r=this.direction.dot(Tx),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;_s.subVectors(this.origin,e);let l=o*this.direction.dot(bd.crossVectors(_s,bd));if(l<0)return null;let u=o*this.direction.dot(bx.cross(_s));if(u<0||l+u>r)return null;let c=-o*_s.dot(Tx);return c<0?null:this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class t{constructor(e,a,n,i,s,r,o,l,u,c,h,d,p,x,y,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,c,h,d,p,x,y,m)}set(e,a,n,i,s,r,o,l,u,c,h,d,p,x,y,m){let f=this.elements;return f[0]=e,f[4]=a,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/Fo.setFromMatrixColumn(e,0).length(),s=1/Fo.setFromMatrixColumn(e,1).length(),r=1/Fo.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,p=r*h,x=o*c,y=o*h;a[0]=l*c,a[4]=-l*h,a[8]=u,a[1]=p+x*u,a[5]=d-y*u,a[9]=-o*l,a[2]=y-d*u,a[6]=x+p*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*c,p=l*h,x=u*c,y=u*h;a[0]=d+y*o,a[4]=x*o-p,a[8]=r*u,a[1]=r*h,a[5]=r*c,a[9]=-o,a[2]=p*o-x,a[6]=y+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*c,p=l*h,x=u*c,y=u*h;a[0]=d-y*o,a[4]=-r*h,a[8]=x+p*o,a[1]=p+x*o,a[5]=r*c,a[9]=y-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*c,p=r*h,x=o*c,y=o*h;a[0]=l*c,a[4]=x*u-p,a[8]=d*u+y,a[1]=l*h,a[5]=y*u+d,a[9]=p*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,p=r*u,x=o*l,y=o*u;a[0]=l*c,a[4]=y-d*h,a[8]=x*h+p,a[1]=h,a[5]=r*c,a[9]=-o*c,a[2]=-u*c,a[6]=p*h+x,a[10]=d-y*h}else if(e.order==="XZY"){let d=r*l,p=r*u,x=o*l,y=o*u;a[0]=l*c,a[4]=-h,a[8]=u*c,a[1]=d*h+y,a[5]=r*c,a[9]=p*h-x,a[2]=x*h-p,a[6]=o*c,a[10]=y*h+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(GE,e,qE)}lookAt(e,a,n){let i=this.elements;return $a.subVectors(e,a),$a.lengthSq()===0&&($a.z=1),$a.normalize(),vs.crossVectors(n,$a),vs.lengthSq()===0&&(Math.abs(n.z)===1?$a.x+=1e-4:$a.z+=1e-4,$a.normalize(),vs.crossVectors(n,$a)),vs.normalize(),Td.crossVectors($a,vs),i[0]=vs.x,i[4]=Td.x,i[8]=$a.x,i[1]=vs.y,i[5]=Td.y,i[9]=$a.y,i[2]=vs.z,i[6]=Td.z,i[10]=$a.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],p=n[13],x=n[2],y=n[6],m=n[10],f=n[14],g=n[3],v=n[7],_=n[11],C=n[15],L=i[0],E=i[4],w=i[8],T=i[12],M=i[1],R=i[5],z=i[9],V=i[13],X=i[2],K=i[6],W=i[10],ie=i[14],G=i[3],le=i[7],ge=i[11],Te=i[15];return s[0]=r*L+o*M+l*X+u*G,s[4]=r*E+o*R+l*K+u*le,s[8]=r*w+o*z+l*W+u*ge,s[12]=r*T+o*V+l*ie+u*Te,s[1]=c*L+h*M+d*X+p*G,s[5]=c*E+h*R+d*K+p*le,s[9]=c*w+h*z+d*W+p*ge,s[13]=c*T+h*V+d*ie+p*Te,s[2]=x*L+y*M+m*X+f*G,s[6]=x*E+y*R+m*K+f*le,s[10]=x*w+y*z+m*W+f*ge,s[14]=x*T+y*V+m*ie+f*Te,s[3]=g*L+v*M+_*X+C*G,s[7]=g*E+v*R+_*K+C*le,s[11]=g*w+v*z+_*W+C*ge,s[15]=g*T+v*V+_*ie+C*Te,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],x=e[3],y=e[7],m=e[11],f=e[15];return x*(+s*l*h-i*u*h-s*o*d+n*u*d+i*o*p-n*l*p)+y*(+a*l*p-a*u*d+s*r*d-i*r*p+i*u*c-s*l*c)+m*(+a*u*h-a*o*p-s*r*h+n*r*p+s*o*c-n*u*c)+f*(-i*o*c-a*l*h+a*o*d+i*r*h-n*r*d+n*l*c)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],x=e[12],y=e[13],m=e[14],f=e[15],g=h*m*u-y*d*u+y*l*p-o*m*p-h*l*f+o*d*f,v=x*d*u-c*m*u-x*l*p+r*m*p+c*l*f-r*d*f,_=c*y*u-x*h*u+x*o*p-r*y*p-c*o*f+r*h*f,C=x*h*l-c*y*l-x*o*d+r*y*d+c*o*m-r*h*m,L=a*g+n*v+i*_+s*C;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/L;return e[0]=g*E,e[1]=(y*d*s-h*m*s-y*i*p+n*m*p+h*i*f-n*d*f)*E,e[2]=(o*m*s-y*l*s+y*i*u-n*m*u-o*i*f+n*l*f)*E,e[3]=(h*l*s-o*d*s-h*i*u+n*d*u+o*i*p-n*l*p)*E,e[4]=v*E,e[5]=(c*m*s-x*d*s+x*i*p-a*m*p-c*i*f+a*d*f)*E,e[6]=(x*l*s-r*m*s-x*i*u+a*m*u+r*i*f-a*l*f)*E,e[7]=(r*d*s-c*l*s+c*i*u-a*d*u-r*i*p+a*l*p)*E,e[8]=_*E,e[9]=(x*h*s-c*y*s-x*n*p+a*y*p+c*n*f-a*h*f)*E,e[10]=(r*y*s-x*o*s+x*n*u-a*y*u-r*n*f+a*o*f)*E,e[11]=(c*o*s-r*h*s-c*n*u+a*h*u+r*n*p-a*o*p)*E,e[12]=C*E,e[13]=(c*y*i-x*h*i+x*n*d-a*y*d-c*n*m+a*h*m)*E,e[14]=(x*o*i-r*y*i-x*n*l+a*y*l+r*n*m-a*o*m)*E,e[15]=(r*h*i-c*o*i+c*n*l-a*h*l-r*n*d+a*o*d)*E,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,c=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,c*o+n,c*l-i*r,0,u*l-i*o,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,c=r+r,h=o+o,d=s*u,p=s*c,x=s*h,y=r*c,m=r*h,f=o*h,g=l*u,v=l*c,_=l*h,C=n.x,L=n.y,E=n.z;return i[0]=(1-(y+f))*C,i[1]=(p+_)*C,i[2]=(x-v)*C,i[3]=0,i[4]=(p-_)*L,i[5]=(1-(d+f))*L,i[6]=(m+g)*L,i[7]=0,i[8]=(x+v)*E,i[9]=(m-g)*E,i[10]=(1-(d+y))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,s=Fo.set(i[0],i[1],i[2]).length(),r=Fo.set(i[4],i[5],i[6]).length(),o=Fo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Rn.copy(this);let u=1/s,c=1/r,h=1/o;return Rn.elements[0]*=u,Rn.elements[1]*=u,Rn.elements[2]*=u,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,a.setFromRotationMatrix(Rn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,a,n,i,s,r,o=Pn,l=!1){let u=this.elements,c=2*s/(a-e),h=2*s/(n-i),d=(a+e)/(a-e),p=(n+i)/(n-i),x,y;if(l)x=s/(r-s),y=r*s/(r-s);else if(o===Pn)x=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===Qu)x=-r/(r-s),y=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=Pn,l=!1){let u=this.elements,c=2/(a-e),h=2/(n-i),d=-(a+e)/(a-e),p=-(n+i)/(n-i),x,y;if(l)x=1/(r-s),y=r/(r-s);else if(o===Pn)x=-2/(r-s),y=-(r+s)/(r-s);else if(o===Qu)x=-1/(r-s),y=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=x,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},Fo=new U,Rn=new kt,GE=new U(0,0,0),qE=new U(1,1,1),vs=new U,Td=new U,$a=new U,_b=new kt,vb=new _n,Nn=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],c=i[9],h=i[2],d=i[6],p=i[10];switch(a){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return _b.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_b,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return vb.setFromEuler(this),this.setFromQuaternion(vb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var $u=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},XE=0,Sb=new U,zo=new _n,Ei=new kt,Cd=new U,qu=new U,WE=new U,YE=new _n,Mb=new U(1,0,0),bb=new U(0,1,0),Tb=new U(0,0,1),Cb={type:"added"},ZE={type:"removed"},ko={type:"childadded",child:null},Cx={type:"childremoved",child:null},ha=class t extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new U,a=new Nn,n=new _n,i=new U(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new Ve}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return zo.setFromAxisAngle(e,a),this.quaternion.multiply(zo),this}rotateOnWorldAxis(e,a){return zo.setFromAxisAngle(e,a),this.quaternion.premultiply(zo),this}rotateX(e){return this.rotateOnAxis(Mb,e)}rotateY(e){return this.rotateOnAxis(bb,e)}rotateZ(e){return this.rotateOnAxis(Tb,e)}translateOnAxis(e,a){return Sb.copy(e).applyQuaternion(this.quaternion),this.position.add(Sb.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(Mb,e)}translateY(e){return this.translateOnAxis(bb,e)}translateZ(e){return this.translateOnAxis(Tb,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Cd.copy(e):Cd.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(qu,Cd,this.up):Ei.lookAt(Cd,qu,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),zo.setFromRotationMatrix(Ei),this.quaternion.premultiply(zo.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cb),ko.child=e,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(ZE),Cx.child=e,this.dispatchEvent(Cx),Cx.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cb),ko.child=e,this.dispatchEvent(ko),ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qu,e,WE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qu,YE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),p=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ha.DEFAULT_UP=new U(0,1,0);ha.DEFAULT_MATRIX_AUTO_UPDATE=!0;ha.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new U,wi=new U,Ax=new U,Ii=new U,Ho=new U,Vo=new U,Ab=new U,Lx=new U,Ex=new U,wx=new U,Ix=new Nt,Rx=new Nt,Dx=new Nt,bs=class t{constructor(e=new U,a=new U,n=new U){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Dn.subVectors(e,a),i.cross(Dn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Dn.subVectors(i,a),wi.subVectors(n,a),Ax.subVectors(e,a);let r=Dn.dot(Dn),o=Dn.dot(wi),l=Dn.dot(Ax),u=wi.dot(wi),c=wi.dot(Ax),h=r*u-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(u*l-o*c)*d,x=(r*c-o*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(r,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return Ix.setScalar(0),Rx.setScalar(0),Dx.setScalar(0),Ix.fromBufferAttribute(e,a),Rx.fromBufferAttribute(e,n),Dx.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ix,s.x),r.addScaledVector(Rx,s.y),r.addScaledVector(Dx,s.z),r}static isFrontFacing(e,a,n,i){return Dn.subVectors(n,a),wi.subVectors(e,a),Dn.cross(wi).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Dn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;Ho.subVectors(i,n),Vo.subVectors(s,n),Lx.subVectors(e,n);let l=Ho.dot(Lx),u=Vo.dot(Lx);if(l<=0&&u<=0)return a.copy(n);Ex.subVectors(e,i);let c=Ho.dot(Ex),h=Vo.dot(Ex);if(c>=0&&h<=c)return a.copy(i);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),a.copy(n).addScaledVector(Ho,r);wx.subVectors(e,s);let p=Ho.dot(wx),x=Vo.dot(wx);if(x>=0&&p<=x)return a.copy(s);let y=p*u-l*x;if(y<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(Vo,o);let m=c*x-p*h;if(m<=0&&h-c>=0&&p-x>=0)return Ab.subVectors(s,i),o=(h-c)/(h-c+(p-x)),a.copy(i).addScaledVector(Ab,o);let f=1/(m+y+d);return r=y*f,o=d*f,a.copy(n).addScaledVector(Ho,r).addScaledVector(Vo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},T1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Ad={h:0,s:0,l:0};function Px(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var Xe=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Ea){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=et.workingColorSpace){return this.r=e,this.g=a,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=et.workingColorSpace){if(e=f0(e,1),a=Ke(a,0,1),n=Ke(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=Px(r,s,e+1/3),this.g=Px(r,s,e),this.b=Px(r,s,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,a=Ea){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,a);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Ea){let n=T1[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ea){return et.workingToColorSpace(ya.copy(this),e),Math.round(Ke(ya.r*255,0,255))*65536+Math.round(Ke(ya.g*255,0,255))*256+Math.round(Ke(ya.b*255,0,255))}getHexString(e=Ea){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=et.workingColorSpace){et.workingToColorSpace(ya.copy(this),a);let n=ya.r,i=ya.g,s=ya.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let h=r-o;switch(u=c<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,a=et.workingColorSpace){return et.workingToColorSpace(ya.copy(this),a),e.r=ya.r,e.g=ya.g,e.b=ya.b,e}getStyle(e=Ea){et.workingToColorSpace(ya.copy(this),e);let a=ya.r,n=ya.g,i=ya.b;return e!==Ea?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+a,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(Ss),e.getHSL(Ad);let n=Zu(Ss.h,Ad.h,a),i=Zu(Ss.s,Ad.s,a),s=Zu(Ss.l,Ad.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ya=new Xe;Xe.NAMES=T1;var KE=0,ii=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=fl(),this.name="",this.type="Material",this.blending=pr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hd,this.blendDst=Vd,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hd&&(n.blendSrc=this.blendSrc),this.blendDst!==Vd&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vx&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ls=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=jx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new U,Ld=new Fe,JE=0,da=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JE++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Gx,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)Ld.fromBufferAttribute(this,a),Ld.applyMatrix3(e),this.setXY(a,Ld.x,Ld.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)Xt.fromBufferAttribute(this,a),Xt.applyMatrix3(e),this.setXYZ(a,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)Xt.fromBufferAttribute(this,a),Xt.applyMatrix4(e),this.setXYZ(a,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)Xt.fromBufferAttribute(this,a),Xt.applyNormalMatrix(e),this.setXYZ(a,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)Xt.fromBufferAttribute(this,a),Xt.transformDirection(e),this.setXYZ(a,Xt.x,Xt.y,Xt.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=Yo(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=La(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Yo(a,this.array)),a}setX(e,a){return this.normalized&&(a=La(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Yo(a,this.array)),a}setY(e,a){return this.normalized&&(a=La(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Yo(a,this.array)),a}setZ(e,a){return this.normalized&&(a=La(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Yo(a,this.array)),a}setW(e,a){return this.normalized&&(a=La(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=La(a,this.array),n=La(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=La(a,this.array),n=La(n,this.array),i=La(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=La(a,this.array),n=La(n,this.array),i=La(i,this.array),s=La(s,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gx&&(e.usage=this.usage),e}};var ec=class extends da{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var tc=class extends da{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var Ot=class extends da{constructor(e,a,n){super(new Float32Array(e),a,n)}},QE=0,gn=new kt,Ux=new ha,Go=new U,en=new As,Xu=new As,na=new U,ia=class t extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d0(e)?tc:ec)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,a,n){return gn.makeTranslation(e,a,n),this.applyMatrix4(gn),this}scale(e,a,n){return gn.makeScale(e,a,n),this.applyMatrix4(gn),this}lookAt(e){return Ux.lookAt(e),Ux.updateMatrix(),this.applyMatrix4(Ux.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];en.setFromBufferAttribute(s),this.morphTargetsRelative?(na.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(na),na.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Xu.setFromBufferAttribute(o),this.morphTargetsRelative?(na.addVectors(en.min,Xu.min),en.expandByPoint(na),na.addVectors(en.max,Xu.max),en.expandByPoint(na)):(en.expandByPoint(Xu.min),en.expandByPoint(Xu.max))}en.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)na.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(na));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)na.fromBufferAttribute(o,u),l&&(Go.fromBufferAttribute(e,u),na.add(Go)),i=Math.max(i,n.distanceToSquared(na))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new da(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new U,l[w]=new U;let u=new U,c=new U,h=new U,d=new Fe,p=new Fe,x=new Fe,y=new U,m=new U;function f(w,T,M){u.fromBufferAttribute(n,w),c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,M),c.sub(u),h.sub(u),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(y.copy(c).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(R),o[w].add(y),o[T].add(y),o[M].add(y),l[w].add(m),l[T].add(m),l[M].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let w=0,T=g.length;w<T;++w){let M=g[w],R=M.start,z=M.count;for(let V=R,X=R+z;V<X;V+=3)f(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new U,_=new U,C=new U,L=new U;function E(w){C.fromBufferAttribute(i,w),L.copy(C);let T=o[w];v.copy(T),v.sub(C.multiplyScalar(C.dot(T))).normalize(),_.crossVectors(L,T);let R=_.dot(l[w])<0?-1:1;r.setXYZW(w,v.x,v.y,v.z,R)}for(let w=0,T=g.length;w<T;++w){let M=g[w],R=M.start,z=M.count;for(let V=R,X=R+z;V<X;V+=3)E(e.getX(V+0)),E(e.getX(V+1)),E(e.getX(V+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new da(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,r=new U,o=new U,l=new U,u=new U,c=new U,h=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,y),r.fromBufferAttribute(a,m),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,m),o.add(c),l.add(c),u.add(c),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=a.count;d<p;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)na.fromBufferAttribute(e,a),na.normalize(),e.setXYZ(a,na.x,na.y,na.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,h=o.normalized,d=new u.constructor(l.length*c),p=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let f=0;f<c;f++)d[x++]=u[p++]}return new da(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){let d=u[c],p=e(d,n);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(i[l]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(a))}let s=e.morphAttributes;for(let u in s){let c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(a));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lb=new kt,fr=new yr,Ed=new xr,Eb=new U,wd=new U,Id=new U,Rd=new U,Ox=new U,Dd=new U,wb=new U,Pd=new U,Wt=class extends ha{constructor(e=new ia,a=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Dd.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let c=o[l],h=s[l];c!==0&&(Ox.fromBufferAttribute(h,e),r?Dd.addScaledVector(Ox,c):Dd.addScaledVector(Ox.sub(a),c))}a.add(Dd)}return a}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ed.copy(n.boundingSphere),Ed.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(Ed.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ed,Eb)===null||fr.origin.distanceToSquared(Eb)>(e.far-e.near)**2))&&(Lb.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Lb),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,fr)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,y=d.length;x<y;x++){let m=d[x],f=r[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,C=v;_<C;_+=3){let L=o.getX(_),E=o.getX(_+1),w=o.getX(_+2);i=Ud(this,f,e,n,u,c,h,L,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=x,f=y;m<f;m+=3){let g=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=Ud(this,r,e,n,u,c,h,g,v,_),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,y=d.length;x<y;x++){let m=d[x],f=r[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,C=v;_<C;_+=3){let L=_,E=_+1,w=_+2;i=Ud(this,f,e,n,u,c,h,L,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,f=y;m<f;m+=3){let g=m,v=m+1,_=m+2;i=Ud(this,r,e,n,u,c,h,g,v,_),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}}};function jE(t,e,a,n,i,s,r,o){let l;if(e.side===wa?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Di,o),l===null)return null;Pd.copy(o),Pd.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(Pd);return u<a.near||u>a.far?null:{distance:u,point:Pd.clone(),object:t}}function Ud(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,wd),t.getVertexPosition(l,Id),t.getVertexPosition(u,Rd);let c=jE(t,e,a,n,wd,Id,Rd,wb);if(c){let h=new U;bs.getBarycoord(wb,wd,Id,Rd,h),i&&(c.uv=bs.getInterpolatedAttribute(i,o,l,u,h,new Fe)),s&&(c.uv1=bs.getInterpolatedAttribute(s,o,l,u,h,new Fe)),r&&(c.normal=bs.getInterpolatedAttribute(r,o,l,u,h,new U),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new U,materialIndex:0};bs.getNormal(wd,Id,Rd,d.normal),c.face=d,c.barycoord=h}return c}var Bn=class t extends ia{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],c=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2));function x(y,m,f,g,v,_,C,L,E,w,T){let M=_/E,R=C/w,z=_/2,V=C/2,X=L/2,K=E+1,W=w+1,ie=0,G=0,le=new U;for(let ge=0;ge<W;ge++){let Te=ge*R-V;for(let qe=0;qe<K;qe++){let ct=qe*M-z;le[y]=ct*g,le[m]=Te*v,le[f]=X,u.push(le.x,le.y,le.z),le[y]=0,le[m]=0,le[f]=L>0?1:-1,c.push(le.x,le.y,le.z),h.push(qe/E),h.push(1-ge/w),ie+=1}}for(let ge=0;ge<w;ge++)for(let Te=0;Te<E;Te++){let qe=d+Te+K*ge,ct=d+Te+K*(ge+1),yt=d+(Te+1)+K*(ge+1),tt=d+(Te+1)+K*ge;l.push(qe,ct,tt),l.push(ct,yt,tt),G+=6}o.addGroup(p,G,T),p+=G,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Tr(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function va(t){let e={};for(let a=0;a<t.length;a++){let n=Tr(t[a]);for(let i in n)e[i]=n[i]}return e}function $E(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function h0(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var C1={clone:Tr,merge:va},ew=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ew,this.fragmentShader=tw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=$E(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},ac=class extends ha{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new U,Ib=new Fe,Rb=new Fe,_a=class extends ac{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,a){return this.getViewBounds(e,Ib,Rb),a.subVectors(Rb,Ib)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(Yu*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},qo=-90,Xo=1,Zd=class extends ha{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _a(qo,Xo,e,a);i.layers=this.layers,this.add(i);let s=new _a(qo,Xo,e,a);s.layers=this.layers,this.add(s);let r=new _a(qo,Xo,e,a);r.layers=this.layers,this.add(r);let o=new _a(qo,Xo,e,a);o.layers=this.layers,this.add(o);let l=new _a(qo,Xo,e,a);l.layers=this.layers,this.add(l);let u=new _a(qo,Xo,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qu)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,s),e.setRenderTarget(n,1,i),e.render(a,r),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(a,c),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},nc=class extends Fa{constructor(e=[],a=Mr,n,i,s,r,o,l,u,c){super(e,a,n,i,s,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kd=class extends ni{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new nc(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bn(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wa,blending:Ui});s.uniforms.tEquirect.value=a;let r=new Wt(i,s),o=a.minFilter;return a.minFilter===Ds&&(a.minFilter=On),new Zd(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},Un=class extends ha{constructor(){super(),this.isGroup=!0,this.type="Group"}},aw={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let y of e.hand.values()){let m=a.getJointPose(y,n),f=this._getHandJoint(u,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,x=.005;u.inputState.pinching&&d>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(aw)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}};var ic=class extends ha{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var Nx=new U,nw=new U,iw=new Ve,xn=class{constructor(e=new U(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=Nx.subVectors(n,a).cross(nw.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(Nx),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:a.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||iw.getNormalMatrix(e),i=this.coplanarPoint(Nx).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new xr,sw=new Fe(.5,.5),Od=new U,al=class{constructor(e=new xn,a=new xn,n=new xn,i=new xn,s=new xn,r=new xn){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=Pn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],x=s[8],y=s[9],m=s[10],f=s[11],g=s[12],v=s[13],_=s[14],C=s[15];if(i[0].setComponents(u-r,p-c,f-x,C-g).normalize(),i[1].setComponents(u+r,p+c,f+x,C+g).normalize(),i[2].setComponents(u+o,p+h,f+y,C+v).normalize(),i[3].setComponents(u-o,p-h,f-y,C-v).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(u-l,p-d,f-m,C-_).normalize();else if(i[4].setComponents(u-l,p-d,f-m,C-_).normalize(),a===Pn)i[5].setComponents(u+l,p+d,f+m,C+_).normalize();else if(a===Qu)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),dr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let a=sw.distanceTo(e.center);return dr.radius=.7071067811865476+a,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(Od.x=i.normal.x>0?e.max.x:e.min.x,Od.y=i.normal.y>0?e.max.y:e.min.y,Od.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Od)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sc=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jd=new U,Qd=new U,Db=new kt,Wu=new yr,Nd=new xr,Bx=new U,Pb=new U,rc=class extends ha{constructor(e=new ia,a=new sc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let a=e.attributes.position,n=[0];for(let i=1,s=a.count;i<s;i++)Jd.fromBufferAttribute(a,i-1),Qd.fromBufferAttribute(a,i),n[i]=n[i-1],n[i]+=Jd.distanceTo(Qd);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nd.copy(n.boundingSphere),Nd.applyMatrix4(i),Nd.radius+=s,e.ray.intersectsSphere(Nd)===!1)return;Db.copy(i).invert(),Wu.copy(e.ray).applyMatrix4(Db);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,r.start),x=Math.min(c.count,r.start+r.count);for(let y=p,m=x-1;y<m;y+=u){let f=c.getX(y),g=c.getX(y+1),v=Bd(this,e,Wu,l,f,g,y);v&&a.push(v)}if(this.isLineLoop){let y=c.getX(x-1),m=c.getX(p),f=Bd(this,e,Wu,l,y,m,x-1);f&&a.push(f)}}else{let p=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let y=p,m=x-1;y<m;y+=u){let f=Bd(this,e,Wu,l,y,y+1,y);f&&a.push(f)}if(this.isLineLoop){let y=Bd(this,e,Wu,l,x-1,p,x-1);y&&a.push(y)}}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Bd(t,e,a,n,i,s,r){let o=t.geometry.attributes.position;if(Jd.fromBufferAttribute(o,i),Qd.fromBufferAttribute(o,s),a.distanceSqToSegment(Jd,Qd,Bx,Pb)>n)return;Bx.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo(Bx);if(!(u<e.near||u>e.far))return{distance:u,point:Pb.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var oc=class extends Fa{constructor(e,a,n=Ps,i,s,r,o=yn,l=yn,u,c=Jo,h=1){if(c!==Jo&&c!==cl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:h};super(d,i,s,r,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},lc=class extends Fa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var nl=class t extends ia{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],p=[],x=0,y=[],m=n/2,f=0;g(),r===!1&&(e>0&&v(!0),a>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(p,2));function g(){let _=new U,C=new U,L=0,E=(a-e)/n;for(let w=0;w<=s;w++){let T=[],M=w/s,R=M*(a-e)+e;for(let z=0;z<=i;z++){let V=z/i,X=V*l+o,K=Math.sin(X),W=Math.cos(X);C.x=R*K,C.y=-M*n+m,C.z=R*W,h.push(C.x,C.y,C.z),_.set(K,E,W).normalize(),d.push(_.x,_.y,_.z),p.push(V,1-M),T.push(x++)}y.push(T)}for(let w=0;w<i;w++)for(let T=0;T<s;T++){let M=y[T][w],R=y[T+1][w],z=y[T+1][w+1],V=y[T][w+1];(e>0||T!==0)&&(c.push(M,R,V),L+=3),(a>0||T!==s-1)&&(c.push(R,z,V),L+=3)}u.addGroup(f,L,0),f+=L}function v(_){let C=x,L=new Fe,E=new U,w=0,T=_===!0?e:a,M=_===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),x++;let R=x;for(let z=0;z<=i;z++){let X=z/i*l+o,K=Math.cos(X),W=Math.sin(X);E.x=T*W,E.y=m*M,E.z=T*K,h.push(E.x,E.y,E.z),d.push(0,M,0),L.x=K*.5+.5,L.y=W*.5*M+.5,p.push(L.x,L.y),x++}for(let z=0;z<i;z++){let V=C+z,X=R+z;_===!0?c.push(X,X+1,V):c.push(X+1,X,V),w+=3}u.addGroup(f,w,_===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _r=class t extends ia{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,c=l+1,h=e/o,d=a/l,p=[],x=[],y=[],m=[];for(let f=0;f<c;f++){let g=f*d-r;for(let v=0;v<u;v++){let _=v*h-s;x.push(_,-g,0),y.push(0,0,1),m.push(v/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<o;g++){let v=g+u*f,_=g+u*(f+1),C=g+1+u*(f+1),L=g+1+u*f;p.push(v,_,L),p.push(_,C,L)}this.setIndex(p),this.setAttribute("position",new Ot(x,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},uc=class t extends ia{constructor(e=.5,a=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:a,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],u=[],c=[],h=e,d=(a-e)/i,p=new U,x=new Fe;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let f=s+m/n*r;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),x.x=(p.x/a+1)/2,x.y=(p.y/a+1)/2,c.push(x.x,x.y)}h+=d}for(let y=0;y<i;y++){let m=y*(n+1);for(let f=0;f<n;f++){let g=f+m,v=g,_=g+n+1,C=g+n+2,L=g+1;o.push(v,_,L),o.push(_,C,L)}}this.setIndex(o),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var il=class t extends ia{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,c=[],h=new U,d=new U,p=[],x=[],y=[],m=[];for(let f=0;f<=n;f++){let g=[],v=f/n,_=0;f===0&&r===0?_=.5/a:f===n&&l===Math.PI&&(_=-.5/a);for(let C=0;C<=a;C++){let L=C/a;h.x=-e*Math.cos(i+L*s)*Math.sin(r+v*o),h.y=e*Math.cos(r+v*o),h.z=e*Math.sin(i+L*s)*Math.sin(r+v*o),x.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(L+_,1-v),g.push(u++)}c.push(g)}for(let f=0;f<n;f++)for(let g=0;g<a;g++){let v=c[f][g+1],_=c[f][g],C=c[f+1][g],L=c[f+1][g+1];(f!==0||r>0)&&p.push(v,_,L),(f!==n-1||l<Math.PI)&&p.push(_,C,L)}this.setIndex(p),this.setAttribute("position",new Ot(x,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cc=class extends ii{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Pi=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=l0,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jd=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$d=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var fc=class extends sc{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Fd(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function rw(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var vr=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eh=class extends vr{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zx,endingEnd:zx}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case kx:s=e,o=2*a-n;break;case Hx:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kx:r=e,l=2*n-a;break;case Hx:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,c=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-a)/(i-a),y=x*x,m=y*x,f=-d*m+2*d*y-d*x,g=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*y+.5*x,_=p*m-p*y;for(let C=0;C!==o;++C)s[C]=f*r[c+C]+g*r[u+C]+v*r[l+C]+_*r[h+C];return s}},th=class extends vr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(n-a)/(i-a),h=1-c;for(let d=0;d!==o;++d)s[d]=r[u+d]*h+r[l+d]*c;return s}},ah=class extends vr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fd(a,this.TimeBufferType),this.values=Fd(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:Fd(e.times,Array),values:Fd(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case Ku:a=this.InterpolantFactoryMethodDiscrete;break;case qd:a=this.InterpolantFactoryMethodLinear;break;case zd:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ku;case this.InterpolantFactoryMethodLinear:return qd;case this.InterpolantFactoryMethodSmooth:return zd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&rw(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zd,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let y=a[h+x];if(y!==a[d+x]||y!==a[p+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let p=0;p!==n;++p)a[d+p]=a[h+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=qd;var Es=class extends tn{constructor(e,a,n){super(e,a,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ku;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}};nh.prototype.ValueTypeName="color";var ih=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}};ih.prototype.ValueTypeName="number";var sh=class extends vr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let c=u+o;u!==c;u+=4)_n.slerpFlat(s,0,r,u-o,r,u,l);return s}},dc=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};dc.prototype.ValueTypeName="quaternion";dc.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends tn{constructor(e,a,n){super(e,a,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ku;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}};rh.prototype.ValueTypeName="vector";var kd={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},oh=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let p=u[h],x=u[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},A1=new oh,sl=class{constructor(e){this.manager=e!==void 0?e:A1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wo=new WeakMap,lh=class extends sl{constructor(e){super(e)}load(e,a,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=kd.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){a&&a(r),s.manager.itemEnd(e)},0);else{let h=Wo.get(r);h===void 0&&(h=[],Wo.set(r,h)),h.push({onLoad:a,onError:i})}return r}let o=jo("img");function l(){c(),a&&a(this);let h=Wo.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Wo.delete(this),s.manager.itemEnd(e)}function u(h){c(),i&&i(h),kd.remove(`image:${e}`);let d=Wo.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(h)}Wo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),kd.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var hc=class extends sl{constructor(e){super(e)}load(e,a,n,i){let s=new Fa,r=new lh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,a!==void 0&&a(s)},n,i),s}},pc=class extends ha{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}},mc=class extends pc{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}},Fx=new kt,Ub=new U,Ob=new U,qx=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;Ub.setFromMatrixPosition(e.matrixWorld),a.position.copy(Ub),Ob.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Ob),a.updateMatrixWorld(),Fx.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fx,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fx)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sr=class extends ac{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},Xx=class extends qx{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gc=class extends pc{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ha.DEFAULT_UP),this.updateMatrix(),this.target=new ha,this.shadow=new Xx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var uh=class extends _a{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var p0="\\[\\]\\.:\\/",ow=new RegExp("["+p0+"]","g"),m0="[^"+p0+"]",lw="[^"+p0.replace("\\.","")+"]",uw=/((?:WC+[\/:])*)/.source.replace("WC",m0),cw=/(WCOD+)?/.source.replace("WCOD",lw),fw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",m0),dw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",m0),hw=new RegExp("^"+uw+cw+fw+dw+"$"),pw=["material","materials","bones","map"],Wx=class{constructor(e,a,n){let i=n||Et.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Et=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ow,"")}static parseTrackName(e){let a=hw.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);pw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Wx;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TU=new Float32Array(1);var rl=class{constructor(e=1,a=0,n=0){this.radius=e,this.phi=a,this.theta=n}set(e,a,n){return this.radius=e,this.phi=a,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,a,n){return this.radius=Math.sqrt(e*e+a*a+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(a/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xc=class extends ai{constructor(e,a=null){super(),this.object=e,this.domElement=a,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function g0(t,e,a,n){let i=mw(n);switch(a){case i0:return t*e;case r0:return t*e/i.components*i.byteLength;case Th:return t*e/i.components*i.byteLength;case o0:return t*e*2/i.components*i.byteLength;case Ch:return t*e*2/i.components*i.byteLength;case s0:return t*e*3/i.components*i.byteLength;case vn:return t*e*4/i.components*i.byteLength;case Ah:return t*e*4/i.components*i.byteLength;case vc:case Sc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Mc:case bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Ih:return Math.max(t,16)*Math.max(e,8)/4;case Lh:case wh:return Math.max(t,8)*Math.max(e,8)/2;case Rh:case Dh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ph:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case zh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case qh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Zh:case Kh:case Jh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Qh:case jh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case $h:case ep:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function mw(t){switch(t){case zn:case e0:return{byteLength:1,components:1};case ol:case t0:case ll:return{byteLength:2,components:1};case Mh:case bh:return{byteLength:2,components:4};case Ps:case Sh:case ri:return{byteLength:4,components:1};case a0:case n0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function J1(){let t=null,e=!1,a=null,n=null;function i(s,r){a(s,r),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function bw(t){let e=new WeakMap;function a(o,l){let u=o.array,c=o.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let c=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,c);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],y=h[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let y=h[p];t.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var Tw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cw=`#ifdef USE_ALPHAHASH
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
#endif`,Aw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ew=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ww=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iw=`#ifdef USE_AOMAP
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
#endif`,Rw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dw=`#ifdef USE_BATCHING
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
#endif`,Pw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ow=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bw=`#ifdef USE_IRIDESCENCE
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
#endif`,Fw=`#ifdef USE_BUMPMAP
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
#endif`,zw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ww=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yw=`#define PI 3.141592653589793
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
} // validated`,Zw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kw=`vec3 transformedNormal = objectNormal;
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
#endif`,Jw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$w=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eI="gl_FragColor = linearToOutputTexel( gl_FragColor );",tI=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aI=`#ifdef USE_ENVMAP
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
#endif`,nI=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iI=`#ifdef USE_ENVMAP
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
#endif`,sI=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rI=`#ifdef USE_ENVMAP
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
#endif`,oI=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lI=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uI=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cI=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fI=`#ifdef USE_GRADIENTMAP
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
}`,dI=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hI=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mI=`uniform bool receiveShadow;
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
#endif`,gI=`#ifdef USE_ENVMAP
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
#endif`,xI=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_I=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SI=`PhysicalMaterial material;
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
#endif`,MI=`struct PhysicalMaterial {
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
}`,bI=`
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
#endif`,TI=`#if defined( RE_IndirectDiffuse )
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
#endif`,CI=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,II=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RI=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DI=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PI=`#if defined( USE_POINTS_UV )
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
#endif`,UI=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OI=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NI=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BI=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,FI=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zI=`#ifdef USE_MORPHTARGETS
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
#endif`,kI=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HI=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VI=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XI=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,WI=`#ifdef USE_NORMALMAP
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
#endif`,YI=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZI=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KI=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JI=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QI=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jI=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$I=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,r2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l2=`float getShadowMask() {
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
}`,u2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c2=`#ifdef USE_SKINNING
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
#endif`,f2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,h2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x2=`#ifdef USE_TRANSMISSION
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
#endif`,y2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T2=`uniform sampler2D t2D;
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
}`,C2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w2=`#include <common>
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
}`,I2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,D2=`#define DISTANCE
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`uniform float scale;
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
}`,N2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,F2=`uniform vec3 diffuse;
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
}`,z2=`#define LAMBERT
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
}`,k2=`#define LAMBERT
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
}`,H2=`#define MATCAP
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
}`,V2=`#define MATCAP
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
}`,G2=`#define NORMAL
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
}`,q2=`#define NORMAL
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
}`,X2=`#define PHONG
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
}`,W2=`#define PHONG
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
}`,Y2=`#define STANDARD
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
}`,Z2=`#define STANDARD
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
}`,K2=`#define TOON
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
}`,J2=`#define TOON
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
}`,Q2=`uniform float size;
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
}`,j2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,eR=`uniform vec3 color;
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
}`,tR=`uniform float rotation;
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
}`,aR=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Tw,alphahash_pars_fragment:Cw,alphamap_fragment:Aw,alphamap_pars_fragment:Lw,alphatest_fragment:Ew,alphatest_pars_fragment:ww,aomap_fragment:Iw,aomap_pars_fragment:Rw,batching_pars_vertex:Dw,batching_vertex:Pw,begin_vertex:Uw,beginnormal_vertex:Ow,bsdfs:Nw,iridescence_fragment:Bw,bumpmap_pars_fragment:Fw,clipping_planes_fragment:zw,clipping_planes_pars_fragment:kw,clipping_planes_pars_vertex:Hw,clipping_planes_vertex:Vw,color_fragment:Gw,color_pars_fragment:qw,color_pars_vertex:Xw,color_vertex:Ww,common:Yw,cube_uv_reflection_fragment:Zw,defaultnormal_vertex:Kw,displacementmap_pars_vertex:Jw,displacementmap_vertex:Qw,emissivemap_fragment:jw,emissivemap_pars_fragment:$w,colorspace_fragment:eI,colorspace_pars_fragment:tI,envmap_fragment:aI,envmap_common_pars_fragment:nI,envmap_pars_fragment:iI,envmap_pars_vertex:sI,envmap_physical_pars_fragment:gI,envmap_vertex:rI,fog_vertex:oI,fog_pars_vertex:lI,fog_fragment:uI,fog_pars_fragment:cI,gradientmap_pars_fragment:fI,lightmap_pars_fragment:dI,lights_lambert_fragment:hI,lights_lambert_pars_fragment:pI,lights_pars_begin:mI,lights_toon_fragment:xI,lights_toon_pars_fragment:yI,lights_phong_fragment:_I,lights_phong_pars_fragment:vI,lights_physical_fragment:SI,lights_physical_pars_fragment:MI,lights_fragment_begin:bI,lights_fragment_maps:TI,lights_fragment_end:CI,logdepthbuf_fragment:AI,logdepthbuf_pars_fragment:LI,logdepthbuf_pars_vertex:EI,logdepthbuf_vertex:wI,map_fragment:II,map_pars_fragment:RI,map_particle_fragment:DI,map_particle_pars_fragment:PI,metalnessmap_fragment:UI,metalnessmap_pars_fragment:OI,morphinstance_vertex:NI,morphcolor_vertex:BI,morphnormal_vertex:FI,morphtarget_pars_vertex:zI,morphtarget_vertex:kI,normal_fragment_begin:HI,normal_fragment_maps:VI,normal_pars_fragment:GI,normal_pars_vertex:qI,normal_vertex:XI,normalmap_pars_fragment:WI,clearcoat_normal_fragment_begin:YI,clearcoat_normal_fragment_maps:ZI,clearcoat_pars_fragment:KI,iridescence_pars_fragment:JI,opaque_fragment:QI,packing:jI,premultiplied_alpha_fragment:$I,project_vertex:e2,dithering_fragment:t2,dithering_pars_fragment:a2,roughnessmap_fragment:n2,roughnessmap_pars_fragment:i2,shadowmap_pars_fragment:s2,shadowmap_pars_vertex:r2,shadowmap_vertex:o2,shadowmask_pars_fragment:l2,skinbase_vertex:u2,skinning_pars_vertex:c2,skinning_vertex:f2,skinnormal_vertex:d2,specularmap_fragment:h2,specularmap_pars_fragment:p2,tonemapping_fragment:m2,tonemapping_pars_fragment:g2,transmission_fragment:x2,transmission_pars_fragment:y2,uv_pars_fragment:_2,uv_pars_vertex:v2,uv_vertex:S2,worldpos_vertex:M2,background_vert:b2,background_frag:T2,backgroundCube_vert:C2,backgroundCube_frag:A2,cube_vert:L2,cube_frag:E2,depth_vert:w2,depth_frag:I2,distanceRGBA_vert:R2,distanceRGBA_frag:D2,equirect_vert:P2,equirect_frag:U2,linedashed_vert:O2,linedashed_frag:N2,meshbasic_vert:B2,meshbasic_frag:F2,meshlambert_vert:z2,meshlambert_frag:k2,meshmatcap_vert:H2,meshmatcap_frag:V2,meshnormal_vert:G2,meshnormal_frag:q2,meshphong_vert:X2,meshphong_frag:W2,meshphysical_vert:Y2,meshphysical_frag:Z2,meshtoon_vert:K2,meshtoon_frag:J2,points_vert:Q2,points_frag:j2,shadow_vert:$2,shadow_frag:eR,sprite_vert:tR,sprite_frag:aR},ue={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},oi={basic:{uniforms:va([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:va([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:va([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:va([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:va([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:va([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:va([ue.points,ue.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:va([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:va([ue.common,ue.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:va([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:va([ue.sprite,ue.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:va([ue.common,ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:va([ue.lights,ue.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};oi.physical={uniforms:va([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var tp={r:0,b:0,g:0},Cr=new Nn,nR=new kt;function iR(t,e,a,n,i,s,r){let o=new Xe(0),l=s===!0?0:1,u,c,h=null,d=0,p=null;function x(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?a:e).get(_)),_}function y(v){let _=!1,C=x(v);C===null?f(o,l):C&&C.isColor&&(f(C,1),_=!0);let L=t.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(v,_){let C=x(_);C&&(C.isCubeTexture||C.mapping===yc)?(c===void 0&&(c=new Wt(new Bn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Tr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Cr.copy(_.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),c.material.uniforms.envMap.value=C,c.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nR.makeRotationFromEuler(Cr)),c.material.toneMapped=et.getTransfer(C.colorSpace)!==pt,(h!==C||d!==C.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,p=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new Wt(new _r(2,2),new Fn({name:"BackgroundMaterial",uniforms:Tr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=et.getTransfer(C.colorSpace)!==pt,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,p=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function f(v,_){v.getRGB(tp,h0(t)),n.buffers.color.setClear(tp.r,tp.g,tp.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(o,l)},render:y,addToRenderList:m,dispose:g}}function sR(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(M,R,z,V,X){let K=!1,W=h(V,z,R);s!==W&&(s=W,u(s.object)),K=p(M,V,z,X),K&&x(M,V,z,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,_(M,R,z,V),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function u(M){return t.bindVertexArray(M)}function c(M){return t.deleteVertexArray(M)}function h(M,R,z){let V=z.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let K=X[R.id];K===void 0&&(K={},X[R.id]=K);let W=K[V];return W===void 0&&(W=d(l()),K[V]=W),W}function d(M){let R=[],z=[],V=[];for(let X=0;X<a;X++)R[X]=0,z[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,R,z,V){let X=s.attributes,K=R.attributes,W=0,ie=z.getAttributes();for(let G in ie)if(ie[G].location>=0){let ge=X[G],Te=K[G];if(Te===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),ge===void 0||ge.attribute!==Te||Te&&ge.data!==Te.data)return!0;W++}return s.attributesNum!==W||s.index!==V}function x(M,R,z,V){let X={},K=R.attributes,W=0,ie=z.getAttributes();for(let G in ie)if(ie[G].location>=0){let ge=K[G];ge===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor));let Te={};Te.attribute=ge,ge&&ge.data&&(Te.data=ge.data),X[G]=Te,W++}s.attributes=X,s.attributesNum=W,s.index=V}function y(){let M=s.newAttributes;for(let R=0,z=M.length;R<z;R++)M[R]=0}function m(M){f(M,0)}function f(M,R){let z=s.newAttributes,V=s.enabledAttributes,X=s.attributeDivisors;z[M]=1,V[M]===0&&(t.enableVertexAttribArray(M),V[M]=1),X[M]!==R&&(t.vertexAttribDivisor(M,R),X[M]=R)}function g(){let M=s.newAttributes,R=s.enabledAttributes;for(let z=0,V=R.length;z<V;z++)R[z]!==M[z]&&(t.disableVertexAttribArray(z),R[z]=0)}function v(M,R,z,V,X,K,W){W===!0?t.vertexAttribIPointer(M,R,z,X,K):t.vertexAttribPointer(M,R,z,V,X,K)}function _(M,R,z,V){y();let X=V.attributes,K=z.getAttributes(),W=R.defaultAttributeValues;for(let ie in K){let G=K[ie];if(G.location>=0){let le=X[ie];if(le===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let ge=le.normalized,Te=le.itemSize,qe=e.get(le);if(qe===void 0)continue;let ct=qe.buffer,yt=qe.type,tt=qe.bytesPerElement,J=yt===t.INT||yt===t.UNSIGNED_INT||le.gpuType===Sh;if(le.isInterleavedBufferAttribute){let P=le.data,j=P.stride,fe=le.offset;if(P.isInstancedInterleavedBuffer){for(let re=0;re<G.locationSize;re++)f(G.location+re,P.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);t.bindBuffer(t.ARRAY_BUFFER,ct);for(let re=0;re<G.locationSize;re++)v(G.location+re,Te/G.locationSize,yt,ge,j*tt,(fe+Te/G.locationSize*re)*tt,J)}else{if(le.isInstancedBufferAttribute){for(let P=0;P<G.locationSize;P++)f(G.location+P,le.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let P=0;P<G.locationSize;P++)m(G.location+P);t.bindBuffer(t.ARRAY_BUFFER,ct);for(let P=0;P<G.locationSize;P++)v(G.location+P,Te/G.locationSize,yt,ge,Te*tt,Te/G.locationSize*P*tt,J)}}else if(W!==void 0){let ge=W[ie];if(ge!==void 0)switch(ge.length){case 2:t.vertexAttrib2fv(G.location,ge);break;case 3:t.vertexAttrib3fv(G.location,ge);break;case 4:t.vertexAttrib4fv(G.location,ge);break;default:t.vertexAttrib1fv(G.location,ge)}}}}g()}function C(){w();for(let M in n){let R=n[M];for(let z in R){let V=R[z];for(let X in V)c(V[X].object),delete V[X];delete R[z]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let z in R){let V=R[z];for(let X in V)c(V[X].object),delete V[X];delete R[z]}delete n[M.id]}function E(M){for(let R in n){let z=n[R];if(z[M.id]===void 0)continue;let V=z[M.id];for(let X in V)c(V[X].object),delete V[X];delete z[M.id]}}function w(){T(),r=!0,s!==i&&(s=i,u(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:g}}function rR(t,e,a){let n;function i(u){n=u}function s(u,c){t.drawArrays(n,u,c),a.update(c,n,1)}function r(u,c,h){h!==0&&(t.drawArraysInstanced(n,u,c,h),a.update(c,n,h))}function o(u,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,h);let p=0;for(let x=0;x<h;x++)p+=c[x];a.update(p,n,1)}function l(u,c,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u.length;x++)r(u[x],c[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,c,0,d,0,h);let x=0;for(let y=0;y<h;y++)x+=c[y]*d[y];a.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function oR(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==vn&&n.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let w=E===ll&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ri&&!w)}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=a.logarithmicDepthBuffer===!0,d=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,L=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:L}}function lR(t){let e=this,a=null,n=0,i=!1,s=!1,r=new xn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){a=c(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,f=t.get(h);if(!i||x===null||x.length===0||s&&!m)s?c(null):u();else{let g=s?0:n,v=g*4,_=f.clippingState||null;l.value=_,_=c(x,d,v,p);for(let C=0;C!==v;++C)_[C]=a[C];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,d,p,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let f=p+y*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==y;++v,_+=4)r.copy(h[v]).applyMatrix4(g,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function uR(t){let e=new WeakMap;function a(r,o){return o===yh?r.mapping=Mr:o===_h&&(r.mapping=br),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===yh||o===_h)if(e.has(r)){let l=e.get(r).texture;return a(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new Kd(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),a(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var hl=4,L1=[.125,.215,.35,.446,.526,.582],Er=20,x0=new Sr,E1=new Xe,y0=null,_0=0,v0=0,S0=!1,Lr=(1+Math.sqrt(5))/2,dl=1/Lr,w1=[new U(-Lr,dl,0),new U(Lr,dl,0),new U(-dl,0,Lr),new U(dl,0,Lr),new U(0,Lr,-dl),new U(0,Lr,dl),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],cR=new U,ip=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=cR}=s;y0=this._renderer.getRenderTarget(),_0=this._renderer.getActiveCubeFace(),v0=this._renderer.getActiveMipmapLevel(),S0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(y0,_0,v0),this._renderer.xr.enabled=S0,e.scissorTest=!1,ap(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===Mr||e.mapping===br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),y0=this._renderer.getRenderTarget(),_0=this._renderer.getActiveCubeFace(),v0=this._renderer.getActiveMipmapLevel(),S0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:ll,format:vn,colorSpace:gr,depthBuffer:!1},i=I1(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I1(e,a,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fR(s)),this._blurMaterial=dR(s,e,a)}return i}_compileMaterial(e){let a=new Wt(this._lodPlanes[0],e);this._renderer.compile(a,x0)}_sceneToCubeUV(e,a,n,i,s){let l=new _a(90,1,a,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(E1),h.toneMapping=Oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let y=new Ls({name:"PMREM.Background",side:wa,depthWrite:!1,depthTest:!1}),m=new Wt(new Bn,y),f=!1,g=e.background;g?g.isColor&&(y.color.copy(g),e.background=null,f=!0):(y.color.copy(E1),f=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[v],s.y,s.z)):_===1?(l.up.set(0,0,u[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[v],s.z)):(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[v]));let C=this._cubeSize;ap(i,_*C,v>2?C:0,C,C),h.setRenderTarget(i),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=g}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===Mr||e.mapping===br;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=D1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=R1());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Wt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ap(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(r,x0)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=w1[(i-s-1)%w1.length];this._blur(e,s-1,s,r,o)}a.autoClear=n}_blur(e,a,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,a,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,a,n,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Wt(this._lodPlanes[i],u),d=u.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Er-1),y=s/x,m=isFinite(s)?1+Math.floor(c*y):Er;m>Er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let f=[],g=0;for(let E=0;E<Er;++E){let w=E/y,T=Math.exp(-w*w/2);f.push(T),E===0?g+=T:E<m&&(g+=2*T)}for(let E=0;E<f.length;E++)f[E]=f[E]/g;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let _=this._sizeLods[i],C=3*_*(i>v-hl?i-v+hl:0),L=4*(this._cubeSize-_);ap(a,C,L,3*_,2*_),l.setRenderTarget(a),l.render(h,x0)}};function fR(t){let e=[],a=[],n=[],i=t,s=t-hl+1+L1.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let l=1/o;r>t-hl?l=L1[r-t+hl-1]:r===0&&(l=0),n.push(l);let u=1/(o-2),c=-u,h=1+u,d=[c,c,h,c,h,h,c,c,h,h,c,h],p=6,x=6,y=3,m=2,f=1,g=new Float32Array(y*x*p),v=new Float32Array(m*x*p),_=new Float32Array(f*x*p);for(let L=0;L<p;L++){let E=L%3*2/3-1,w=L>2?0:-1,T=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];g.set(T,y*x*L),v.set(d,m*x*L);let M=[L,L,L,L,L,L];_.set(M,f*x*L)}let C=new ia;C.setAttribute("position",new da(g,y)),C.setAttribute("uv",new da(v,m)),C.setAttribute("faceIndex",new da(_,f)),e.push(C),i>hl&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function I1(t,e,a){let n=new ni(t,e,a);return n.texture.mapping=yc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ap(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function dR(t,e,a){let n=new Float32Array(Er),i=new U(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:R0(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function R1(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:R0(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function D1(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:R0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function R0(){return`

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
	`}function hR(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===yh||l===_h,c=l===Mr||l===br;if(u||c){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return a===null&&(a=new ip(t)),h=u?a.fromEquirectangular(o,h):a.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return u&&p&&p.height>0||c&&p&&i(p)?(a===null&&(a=new ip(t)),h=u?a.fromEquirectangular(o):a.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:r}}function pR(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&$o("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mR(t,e,a,n){let i={},s=new WeakMap;function r(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete i[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,a.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,a.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function u(h){let d=[],p=h.index,x=h.attributes.position,y=0;if(p!==null){let g=p.array;y=p.version;for(let v=0,_=g.length;v<_;v+=3){let C=g[v+0],L=g[v+1],E=g[v+2];d.push(C,L,L,E,E,C)}}else if(x!==void 0){let g=x.array;y=x.version;for(let v=0,_=g.length/3-1;v<_;v+=3){let C=v+0,L=v+1,E=v+2;d.push(C,L,L,E,E,C)}}else return;let m=new(d0(d)?tc:ec)(d,1);m.version=y;let f=s.get(h);f&&e.remove(f),s.set(h,m)}function c(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function gR(t,e,a){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,p){t.drawElements(n,p,s,d*r),a.update(p,n,1)}function u(d,p,x){x!==0&&(t.drawElementsInstanced(n,p,s,d*r,x),a.update(p,n,x))}function c(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];a.update(m,n,1)}function h(d,p,x,y){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)u(d[f]/r,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,y,0,x);let f=0;for(let g=0;g<x;g++)f+=p[g]*y[g];a.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function xR(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function yR(t,e,a){let n=new WeakMap,i=new Nt;function s(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==h){let T=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let L=new Float32Array(_*C*4*h),E=new ju(L,_,C,h);E.type=ri,E.needsUpdate=!0;let w=v*4;for(let M=0;M<h;M++){let R=m[M],z=f[M],V=g[M],X=_*C*4*M;for(let K=0;K<R.count;K++){let W=K*w;p===!0&&(i.fromBufferAttribute(R,K),L[X+W+0]=i.x,L[X+W+1]=i.y,L[X+W+2]=i.z,L[X+W+3]=0),x===!0&&(i.fromBufferAttribute(z,K),L[X+W+4]=i.x,L[X+W+5]=i.y,L[X+W+6]=i.z,L[X+W+7]=0),y===!0&&(i.fromBufferAttribute(V,K),L[X+W+8]=i.x,L[X+W+9]=i.y,L[X+W+10]=i.z,L[X+W+11]=V.itemSize===4?i.w:1)}}d={count:h,texture:E,size:new Fe(_,C)},n.set(o,d),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let p=0;for(let y=0;y<u.length;y++)p+=u[y];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function _R(t,e,a,n){let i=new WeakMap;function s(l){let u=n.render.frame,c=l.geometry,h=e.get(l,c);if(i.get(h)!==u&&(e.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==u&&(d.update(),i.set(d,u))}return h}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:r}}var Q1=new Fa,P1=new oc(1,1),j1=new ju,$1=new Yd,eT=new nc,U1=[],O1=[],N1=new Float32Array(16),B1=new Float32Array(9),F1=new Float32Array(4);function ml(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=U1[i];if(s===void 0&&(s=new Float32Array(i),U1[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function Jt(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function Qt(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function rp(t,e){let a=O1[e];a===void 0&&(a=new Int32Array(e),O1[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function vR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function SR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Jt(a,e))return;t.uniform2fv(this.addr,e),Qt(a,e)}}function MR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(Jt(a,e))return;t.uniform3fv(this.addr,e),Qt(a,e)}}function bR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Jt(a,e))return;t.uniform4fv(this.addr,e),Qt(a,e)}}function TR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Jt(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(a,e)}else{if(Jt(a,n))return;F1.set(n),t.uniformMatrix2fv(this.addr,!1,F1),Qt(a,n)}}function CR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Jt(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(a,e)}else{if(Jt(a,n))return;B1.set(n),t.uniformMatrix3fv(this.addr,!1,B1),Qt(a,n)}}function AR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Jt(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(a,e)}else{if(Jt(a,n))return;N1.set(n),t.uniformMatrix4fv(this.addr,!1,N1),Qt(a,n)}}function LR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function ER(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Jt(a,e))return;t.uniform2iv(this.addr,e),Qt(a,e)}}function wR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Jt(a,e))return;t.uniform3iv(this.addr,e),Qt(a,e)}}function IR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Jt(a,e))return;t.uniform4iv(this.addr,e),Qt(a,e)}}function RR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function DR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Jt(a,e))return;t.uniform2uiv(this.addr,e),Qt(a,e)}}function PR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Jt(a,e))return;t.uniform3uiv(this.addr,e),Qt(a,e)}}function UR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Jt(a,e))return;t.uniform4uiv(this.addr,e),Qt(a,e)}}function OR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(P1.compareFunction=u0,s=P1):s=Q1,a.setTexture2D(e||s,i)}function NR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||$1,i)}function BR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||eT,i)}function FR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||j1,i)}function zR(t){switch(t){case 5126:return vR;case 35664:return SR;case 35665:return MR;case 35666:return bR;case 35674:return TR;case 35675:return CR;case 35676:return AR;case 5124:case 35670:return LR;case 35667:case 35671:return ER;case 35668:case 35672:return wR;case 35669:case 35673:return IR;case 5125:return RR;case 36294:return DR;case 36295:return PR;case 36296:return UR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return NR;case 35680:case 36300:case 36308:case 36293:return BR;case 36289:case 36303:case 36311:case 36292:return FR}}function kR(t,e){t.uniform1fv(this.addr,e)}function HR(t,e){let a=ml(e,this.size,2);t.uniform2fv(this.addr,a)}function VR(t,e){let a=ml(e,this.size,3);t.uniform3fv(this.addr,a)}function GR(t,e){let a=ml(e,this.size,4);t.uniform4fv(this.addr,a)}function qR(t,e){let a=ml(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function XR(t,e){let a=ml(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function WR(t,e){let a=ml(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function YR(t,e){t.uniform1iv(this.addr,e)}function ZR(t,e){t.uniform2iv(this.addr,e)}function KR(t,e){t.uniform3iv(this.addr,e)}function JR(t,e){t.uniform4iv(this.addr,e)}function QR(t,e){t.uniform1uiv(this.addr,e)}function jR(t,e){t.uniform2uiv(this.addr,e)}function $R(t,e){t.uniform3uiv(this.addr,e)}function eD(t,e){t.uniform4uiv(this.addr,e)}function tD(t,e,a){let n=this.cache,i=e.length,s=rp(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture2D(e[r]||Q1,s[r])}function aD(t,e,a){let n=this.cache,i=e.length,s=rp(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||$1,s[r])}function nD(t,e,a){let n=this.cache,i=e.length,s=rp(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTextureCube(e[r]||eT,s[r])}function iD(t,e,a){let n=this.cache,i=e.length,s=rp(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||j1,s[r])}function sD(t){switch(t){case 5126:return kR;case 35664:return HR;case 35665:return VR;case 35666:return GR;case 35674:return qR;case 35675:return XR;case 35676:return WR;case 5124:case 35670:return YR;case 35667:case 35671:return ZR;case 35668:case 35672:return KR;case 35669:case 35673:return JR;case 5125:return QR;case 36294:return jR;case 36295:return $R;case 36296:return eD;case 35678:case 36198:case 36298:case 36306:case 35682:return tD;case 35679:case 36299:case 36307:return aD;case 35680:case 36300:case 36308:case 36293:return nD;case 36289:case 36303:case 36311:case 36292:return iD}}var b0=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=zR(a.type)}},T0=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=sD(a.type)}},C0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},M0=/(\w+)(\])?(\[|\.)?/g;function z1(t,e){t.seq.push(e),t.map[e.id]=e}function rD(t,e,a){let n=t.name,i=n.length;for(M0.lastIndex=0;;){let s=M0.exec(n),r=M0.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){z1(a,u===void 0?new b0(o,t,e):new T0(o,t,e));break}else{let h=a.map[o];h===void 0&&(h=new C0(o),z1(a,h)),a=h}}}var pl=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(a,i),r=e.getUniformLocation(a,s.name);rD(s,r,this)}}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function k1(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var oD=37297,lD=0;function uD(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var H1=new Ve;function cD(t){et._getMatrix(H1,et.workingColorSpace,t);let e=`mat3( ${H1.elements.map(a=>a.toFixed(4))} )`;switch(et.getTransfer(t)){case Ju:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function V1(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+uD(t.getShaderSource(e),o)}else return s}function fD(t,e){let a=cD(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function dD(t,e){let a;switch(e){case i1:a="Linear";break;case s1:a="Reinhard";break;case r1:a="Cineon";break;case o1:a="ACESFilmic";break;case u1:a="AgX";break;case c1:a="Neutral";break;case l1:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var np=new U;function hD(){et.getLuminanceCoefficients(np);let t=np.x.toFixed(4),e=np.y.toFixed(4),a=np.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pD(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function mD(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function gD(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function Cc(t){return t!==""}function G1(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function q1(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xD=/^[ \t]*#include +<([\w\d./]+)>/gm;function A0(t){return t.replace(xD,_D)}var yD=new Map;function _D(t,e){let a=We[e];if(a===void 0){let n=yD.get(e);if(n!==void 0)a=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return A0(a)}var vD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X1(t){return t.replace(vD,SD)}function SD(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function W1(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function MD(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Zx?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function bD(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Mr:case br:e="ENVMAP_TYPE_CUBE";break;case yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TD(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case br:e="ENVMAP_MODE_REFRACTION";break}return e}function CD(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case jx:e="ENVMAP_BLENDING_MULTIPLY";break;case a1:e="ENVMAP_BLENDING_MIX";break;case n1:e="ENVMAP_BLENDING_ADD";break}return e}function AD(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function LD(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=MD(a),u=bD(a),c=TD(a),h=CD(a),d=AD(a),p=pD(a),x=mD(s),y=i.createProgram(),m,f,g=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(m=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Cc).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Cc).join(`
`),f.length>0&&(f+=`
`)):(m=[W1(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),f=[W1(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+c:"",a.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Oi?"#define TONE_MAPPING":"",a.toneMapping!==Oi?We.tonemapping_pars_fragment:"",a.toneMapping!==Oi?dD("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,fD("linearToOutputTexel",a.outputColorSpace),hD(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Cc).join(`
`)),r=A0(r),r=G1(r,a),r=q1(r,a),o=A0(o),o=G1(o,a),o=q1(o,a),r=X1(r),o=X1(o),a.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",a.glslVersion===c0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===c0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=g+m+r,_=g+f+o,C=k1(i,i.VERTEX_SHADER,v),L=k1(i,i.FRAGMENT_SHADER,_);i.attachShader(y,C),i.attachShader(y,L),a.index0AttributeName!==void 0?i.bindAttribLocation(y,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function E(R){if(t.debug.checkShaderErrors){let z=i.getProgramInfoLog(y)||"",V=i.getShaderInfoLog(C)||"",X=i.getShaderInfoLog(L)||"",K=z.trim(),W=V.trim(),ie=X.trim(),G=!0,le=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,y,C,L);else{let ge=V1(i,C,"vertex"),Te=V1(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+K+`
`+ge+`
`+Te)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(W===""||ie==="")&&(le=!1);le&&(R.diagnostics={runnable:G,programLog:K,vertexShader:{log:W,prefix:m},fragmentShader:{log:ie,prefix:f}})}i.deleteShader(C),i.deleteShader(L),w=new pl(i,y),T=gD(i,y)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let M=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(y,oD)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=lD++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=L,this}var ED=0,L0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new E0(e),a.set(e,n)),n}},E0=class{constructor(e){this.id=ED++,this.code=e,this.usedTimes=0}};function wD(t,e,a,n,i,s,r){let o=new $u,l=new L0,u=new Set,c=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return u.add(T),T===0?"uv":`uv${T}`}function m(T,M,R,z,V){let X=z.fog,K=V.geometry,W=T.isMeshStandardMaterial?z.environment:null,ie=(T.isMeshStandardMaterial?a:e).get(T.envMap||W),G=ie&&ie.mapping===yc?ie.image.height:null,le=x[T.type];T.precision!==null&&(p=i.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Te=ge!==void 0?ge.length:0,qe=0;K.morphAttributes.position!==void 0&&(qe=1),K.morphAttributes.normal!==void 0&&(qe=2),K.morphAttributes.color!==void 0&&(qe=3);let ct,yt,tt,J;if(le){let lt=oi[le];ct=lt.vertexShader,yt=lt.fragmentShader}else ct=T.vertexShader,yt=T.fragmentShader,l.update(T),tt=l.getVertexShaderID(T),J=l.getFragmentShaderID(T);let P=t.getRenderTarget(),j=t.state.buffers.depth.getReversed(),fe=V.isInstancedMesh===!0,re=V.isBatchedMesh===!0,Ee=!!T.map,it=!!T.matcap,I=!!ie,Be=!!T.aoMap,we=!!T.lightMap,be=!!T.bumpMap,ce=!!T.normalMap,Ye=!!T.displacementMap,pe=!!T.emissiveMap,Pe=!!T.metalnessMap,wt=!!T.roughnessMap,st=T.anisotropy>0,A=T.clearcoat>0,S=T.dispersion>0,F=T.iridescence>0,Y=T.sheen>0,$=T.transmission>0,q=st&&!!T.anisotropyMap,_e=A&&!!T.clearcoatMap,se=A&&!!T.clearcoatNormalMap,Ce=A&&!!T.clearcoatRoughnessMap,Ae=F&&!!T.iridescenceMap,ae=F&&!!T.iridescenceThicknessMap,me=Y&&!!T.sheenColorMap,Ue=Y&&!!T.sheenRoughnessMap,Le=!!T.specularMap,de=!!T.specularColorMap,Ge=!!T.specularIntensityMap,D=$&&!!T.transmissionMap,ne=$&&!!T.thicknessMap,oe=!!T.gradientMap,ve=!!T.alphaMap,ee=T.alphaTest>0,Q=!!T.alphaHash,Me=!!T.extensions,ke=Oi;T.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ke=t.toneMapping);let Mt={shaderID:le,shaderType:T.type,shaderName:T.name,vertexShader:ct,fragmentShader:yt,defines:T.defines,customVertexShaderID:tt,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:re,batchingColor:re&&V._colorsTexture!==null,instancing:fe,instancingColor:fe&&V.instanceColor!==null,instancingMorph:fe&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:P===null?t.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gr,alphaToCoverage:!!T.alphaToCoverage,map:Ee,matcap:it,envMap:I,envMapMode:I&&ie.mapping,envMapCubeUVHeight:G,aoMap:Be,lightMap:we,bumpMap:be,normalMap:ce,displacementMap:d&&Ye,emissiveMap:pe,normalMapObjectSpace:ce&&T.normalMapType===p1,normalMapTangentSpace:ce&&T.normalMapType===l0,metalnessMap:Pe,roughnessMap:wt,anisotropy:st,anisotropyMap:q,clearcoat:A,clearcoatMap:_e,clearcoatNormalMap:se,clearcoatRoughnessMap:Ce,dispersion:S,iridescence:F,iridescenceMap:Ae,iridescenceThicknessMap:ae,sheen:Y,sheenColorMap:me,sheenRoughnessMap:Ue,specularMap:Le,specularColorMap:de,specularIntensityMap:Ge,transmission:$,transmissionMap:D,thicknessMap:ne,gradientMap:oe,opaque:T.transparent===!1&&T.blending===pr&&T.alphaToCoverage===!1,alphaMap:ve,alphaTest:ee,alphaHash:Q,combine:T.combine,mapUv:Ee&&y(T.map.channel),aoMapUv:Be&&y(T.aoMap.channel),lightMapUv:we&&y(T.lightMap.channel),bumpMapUv:be&&y(T.bumpMap.channel),normalMapUv:ce&&y(T.normalMap.channel),displacementMapUv:Ye&&y(T.displacementMap.channel),emissiveMapUv:pe&&y(T.emissiveMap.channel),metalnessMapUv:Pe&&y(T.metalnessMap.channel),roughnessMapUv:wt&&y(T.roughnessMap.channel),anisotropyMapUv:q&&y(T.anisotropyMap.channel),clearcoatMapUv:_e&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:se&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:me&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&y(T.sheenRoughnessMap.channel),specularMapUv:Le&&y(T.specularMap.channel),specularColorMapUv:de&&y(T.specularColorMap.channel),specularIntensityMapUv:Ge&&y(T.specularIntensityMap.channel),transmissionMapUv:D&&y(T.transmissionMap.channel),thicknessMapUv:ne&&y(T.thicknessMap.channel),alphaMapUv:ve&&y(T.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ce||st),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(Ee||ve),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ee&&T.map.isVideoTexture===!0&&et.getTransfer(T.map.colorSpace)===pt,decodeVideoTextureEmissive:pe&&T.emissiveMap.isVideoTexture===!0&&et.getTransfer(T.emissiveMap.colorSpace)===pt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===an,flipSided:T.side===wa,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Me&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&T.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Mt.vertexUv1s=u.has(1),Mt.vertexUv2s=u.has(2),Mt.vertexUv3s=u.has(3),u.clear(),Mt}function f(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)M.push(R),M.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(g(M,T),v(M,T),M.push(t.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function g(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function v(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){let M=x[T.type],R;if(M){let z=oi[M];R=C1.clone(z.uniforms)}else R=T.uniforms;return R}function C(T,M){let R;for(let z=0,V=c.length;z<V;z++){let X=c[z];if(X.cacheKey===M){R=X,++R.usedTimes;break}}return R===void 0&&(R=new LD(t,M,T,s),c.push(R)),R}function L(T){if(--T.usedTimes===0){let M=c.indexOf(T);c[M]=c[c.length-1],c.pop(),T.destroy()}}function E(T){l.remove(T)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:C,releaseProgram:L,releaseShaderCache:E,programs:c,dispose:w}}function ID(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function RD(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Y1(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Z1(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(h,d,p,x,y,m){let f=t[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},t[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=y,f.group=m),e++,f}function o(h,d,p,x,y,m){let f=r(h,d,p,x,y,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):a.push(f)}function l(h,d,p,x,y,m){let f=r(h,d,p,x,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):a.unshift(f)}function u(h,d){a.length>1&&a.sort(h||RD),n.length>1&&n.sort(d||Y1),i.length>1&&i.sort(d||Y1)}function c(){for(let h=e,d=t.length;h<d;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:c,sort:u}}function DD(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new Z1,t.set(n,[r])):i>=s.length?(r=new Z1,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function PD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new U,color:new Xe};break;case"SpotLight":a={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":a={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=a,a}}}function UD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var OD=0;function ND(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function BD(t){let e=new PD,a=UD(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new U);let i=new U,s=new kt,r=new kt;function o(u){let c=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,x=0,y=0,m=0,f=0,g=0,v=0,_=0,C=0,L=0,E=0;u.sort(ND);for(let T=0,M=u.length;T<M;T++){let R=u[T],z=R.color,V=R.intensity,X=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=z.r*V,h+=z.g*V,d+=z.b*V;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],V);E++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,G=a.get(R);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=R.shadow.matrix,g++}n.directional[p]=W,p++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(z).multiplyScalar(V),W.distance=X,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[y]=W;let ie=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,ie.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[y]=ie.matrix,R.castShadow){let G=a.get(R);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=K,_++}y++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(z).multiplyScalar(V),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let ie=R.shadow,G=a.get(R);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,G.shadowCameraNear=ie.camera.near,G.shadowCameraFar=ie.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=R.shadow.matrix,v++}n.point[x]=W,x++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(V),W.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[f]=W,f++}}m>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==p||w.pointLength!==x||w.spotLength!==y||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==g||w.numPointShadows!==v||w.numSpotShadows!==_||w.numSpotMaps!==C||w.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+C-L,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=E,w.directionalLength=p,w.pointLength=x,w.spotLength=y,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=g,w.numPointShadows=v,w.numSpotShadows=_,w.numSpotMaps=C,w.numLightProbes=E,n.version=OD++)}function l(u,c){let h=0,d=0,p=0,x=0,y=0,m=c.matrixWorldInverse;for(let f=0,g=u.length;f<g;f++){let v=u[f];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(v.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function K1(t){let e=new BD(t),a=[],n=[];function i(c){u.camera=c,a.length=0,n.length=0}function s(c){a.push(c)}function r(c){n.push(c)}function o(){e.setup(a)}function l(c){e.setupView(a,c)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function FD(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new K1(t),e.set(i,[o])):s>=r.length?(o=new K1(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var zD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kD=`uniform sampler2D shadow_pass;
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
}`;function HD(t,e,a){let n=new al,i=new Fe,s=new Fe,r=new Nt,o=new jd({depthPacking:h1}),l=new $d,u={},c=a.maxTextureSize,h={[Di]:wa,[wa]:Di,[an]:an},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:zD,fragmentShader:kD}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ia;x.setAttribute("position",new da(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Wt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zx;let f=this.type;this.render=function(L,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let T=t.getRenderTarget(),M=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),z=t.state;z.setBlending(Ui),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=f!==si&&this.type===si,X=f===si&&this.type!==si;for(let K=0,W=L.length;K<W;K++){let ie=L[K],G=ie.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let le=G.getFrameExtents();if(i.multiply(le),s.copy(G.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/le.x),i.x=s.x*le.x,G.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/le.y),i.y=s.y*le.y,G.mapSize.y=s.y)),G.map===null||V===!0||X===!0){let Te=this.type!==si?{minFilter:yn,magFilter:yn}:{};G.map!==null&&G.map.dispose(),G.map=new ni(i.x,i.y,Te),G.map.texture.name=ie.name+".shadowMap",G.camera.updateProjectionMatrix()}t.setRenderTarget(G.map),t.clear();let ge=G.getViewportCount();for(let Te=0;Te<ge;Te++){let qe=G.getViewport(Te);r.set(s.x*qe.x,s.y*qe.y,s.x*qe.z,s.y*qe.w),z.viewport(r),G.updateMatrices(ie,Te),n=G.getFrustum(),_(E,w,G.camera,ie,this.type)}G.isPointLightShadow!==!0&&this.type===si&&g(G,w),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(T,M,R)};function g(L,E){let w=e.update(y);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ni(i.x,i.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,t.setRenderTarget(L.mapPass),t.clear(),t.renderBufferDirect(E,null,w,d,y,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,t.setRenderTarget(L.map),t.clear(),t.renderBufferDirect(E,null,w,p,y,null)}function v(L,E,w,T){let M=null,R=w.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)M=R;else if(M=w.isPointLight===!0?l:o,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let z=M.uuid,V=E.uuid,X=u[z];X===void 0&&(X={},u[z]=X);let K=X[V];K===void 0&&(K=M.clone(),X[V]=K,E.addEventListener("dispose",C)),M=K}if(M.visible=E.visible,M.wireframe=E.wireframe,T===si?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=t.properties.get(M);z.light=w}return M}function _(L,E,w,T,M){if(L.visible===!1)return;if(L.layers.test(E.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===si)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,L.matrixWorld);let V=e.update(L),X=L.material;if(Array.isArray(X)){let K=V.groups;for(let W=0,ie=K.length;W<ie;W++){let G=K[W],le=X[G.materialIndex];if(le&&le.visible){let ge=v(L,le,T,M);L.onBeforeShadow(t,L,E,w,V,ge,G),t.renderBufferDirect(w,null,V,ge,L,G),L.onAfterShadow(t,L,E,w,V,ge,G)}}}else if(X.visible){let K=v(L,X,T,M);L.onBeforeShadow(t,L,E,w,V,K,null),t.renderBufferDirect(w,null,V,K,L,null),L.onAfterShadow(t,L,E,w,V,K,null)}}let z=L.children;for(let V=0,X=z.length;V<X;V++)_(z[V],E,w,T,M)}function C(L){L.target.removeEventListener("dispose",C);for(let w in u){let T=u[w],M=L.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var VD={[fh]:dh,[hh]:gh,[ph]:xh,[mr]:mh,[dh]:fh,[gh]:hh,[xh]:ph,[mh]:mr};function GD(t,e){function a(){let D=!1,ne=new Nt,oe=null,ve=new Nt(0,0,0,0);return{setMask:function(ee){oe!==ee&&!D&&(t.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){D=ee},setClear:function(ee,Q,Me,ke,Mt){Mt===!0&&(ee*=ke,Q*=ke,Me*=ke),ne.set(ee,Q,Me,ke),ve.equals(ne)===!1&&(t.clearColor(ee,Q,Me,ke),ve.copy(ne))},reset:function(){D=!1,oe=null,ve.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,oe=null,ve=null,ee=null;return{setReversed:function(Q){if(ne!==Q){let Me=e.get("EXT_clip_control");Q?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ne=Q;let ke=ee;ee=null,this.setClear(ke)}},getReversed:function(){return ne},setTest:function(Q){Q?P(t.DEPTH_TEST):j(t.DEPTH_TEST)},setMask:function(Q){oe!==Q&&!D&&(t.depthMask(Q),oe=Q)},setFunc:function(Q){if(ne&&(Q=VD[Q]),ve!==Q){switch(Q){case fh:t.depthFunc(t.NEVER);break;case dh:t.depthFunc(t.ALWAYS);break;case hh:t.depthFunc(t.LESS);break;case mr:t.depthFunc(t.LEQUAL);break;case ph:t.depthFunc(t.EQUAL);break;case mh:t.depthFunc(t.GEQUAL);break;case gh:t.depthFunc(t.GREATER);break;case xh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ve=Q}},setLocked:function(Q){D=Q},setClear:function(Q){ee!==Q&&(ne&&(Q=1-Q),t.clearDepth(Q),ee=Q)},reset:function(){D=!1,oe=null,ve=null,ee=null,ne=!1}}}function i(){let D=!1,ne=null,oe=null,ve=null,ee=null,Q=null,Me=null,ke=null,Mt=null;return{setTest:function(lt){D||(lt?P(t.STENCIL_TEST):j(t.STENCIL_TEST))},setMask:function(lt){ne!==lt&&!D&&(t.stencilMask(lt),ne=lt)},setFunc:function(lt,li,kn){(oe!==lt||ve!==li||ee!==kn)&&(t.stencilFunc(lt,li,kn),oe=lt,ve=li,ee=kn)},setOp:function(lt,li,kn){(Q!==lt||Me!==li||ke!==kn)&&(t.stencilOp(lt,li,kn),Q=lt,Me=li,ke=kn)},setLocked:function(lt){D=lt},setClear:function(lt){Mt!==lt&&(t.clearStencil(lt),Mt=lt)},reset:function(){D=!1,ne=null,oe=null,ve=null,ee=null,Q=null,Me=null,ke=null,Mt=null}}}let s=new a,r=new n,o=new i,l=new WeakMap,u=new WeakMap,c={},h={},d=new WeakMap,p=[],x=null,y=!1,m=null,f=null,g=null,v=null,_=null,C=null,L=null,E=new Xe(0,0,0),w=0,T=!1,M=null,R=null,z=null,V=null,X=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ie=0,G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=ie>=2);let le=null,ge={},Te=t.getParameter(t.SCISSOR_BOX),qe=t.getParameter(t.VIEWPORT),ct=new Nt().fromArray(Te),yt=new Nt().fromArray(qe);function tt(D,ne,oe,ve){let ee=new Uint8Array(4),Q=t.createTexture();t.bindTexture(D,Q),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Me=0;Me<oe;Me++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(ne,0,t.RGBA,1,1,ve,0,t.RGBA,t.UNSIGNED_BYTE,ee):t.texImage2D(ne+Me,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ee);return Q}let J={};J[t.TEXTURE_2D]=tt(t.TEXTURE_2D,t.TEXTURE_2D,1),J[t.TEXTURE_CUBE_MAP]=tt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[t.TEXTURE_2D_ARRAY]=tt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),J[t.TEXTURE_3D]=tt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),P(t.DEPTH_TEST),r.setFunc(mr),be(!1),ce(Yx),P(t.CULL_FACE),Be(Ui);function P(D){c[D]!==!0&&(t.enable(D),c[D]=!0)}function j(D){c[D]!==!1&&(t.disable(D),c[D]=!1)}function fe(D,ne){return h[D]!==ne?(t.bindFramebuffer(D,ne),h[D]=ne,D===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ne),D===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ne),!0):!1}function re(D,ne){let oe=p,ve=!1;if(D){oe=d.get(ne),oe===void 0&&(oe=[],d.set(ne,oe));let ee=D.textures;if(oe.length!==ee.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let Q=0,Me=ee.length;Q<Me;Q++)oe[Q]=t.COLOR_ATTACHMENT0+Q;oe.length=ee.length,ve=!0}}else oe[0]!==t.BACK&&(oe[0]=t.BACK,ve=!0);ve&&t.drawBuffers(oe)}function Ee(D){return x!==D?(t.useProgram(D),x=D,!0):!1}let it={[Cs]:t.FUNC_ADD,[zb]:t.FUNC_SUBTRACT,[kb]:t.FUNC_REVERSE_SUBTRACT};it[Hb]=t.MIN,it[Vb]=t.MAX;let I={[Gb]:t.ZERO,[qb]:t.ONE,[Xb]:t.SRC_COLOR,[Hd]:t.SRC_ALPHA,[Qb]:t.SRC_ALPHA_SATURATE,[Kb]:t.DST_COLOR,[Yb]:t.DST_ALPHA,[Wb]:t.ONE_MINUS_SRC_COLOR,[Vd]:t.ONE_MINUS_SRC_ALPHA,[Jb]:t.ONE_MINUS_DST_COLOR,[Zb]:t.ONE_MINUS_DST_ALPHA,[jb]:t.CONSTANT_COLOR,[$b]:t.ONE_MINUS_CONSTANT_COLOR,[e1]:t.CONSTANT_ALPHA,[t1]:t.ONE_MINUS_CONSTANT_ALPHA};function Be(D,ne,oe,ve,ee,Q,Me,ke,Mt,lt){if(D===Ui){y===!0&&(j(t.BLEND),y=!1);return}if(y===!1&&(P(t.BLEND),y=!0),D!==Fb){if(D!==m||lt!==T){if((f!==Cs||_!==Cs)&&(t.blendEquation(t.FUNC_ADD),f=Cs,_=Cs),lt)switch(D){case pr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Kx:t.blendFunc(t.ONE,t.ONE);break;case Jx:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Qx:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Kx:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Jx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qx:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,v=null,C=null,L=null,E.set(0,0,0),w=0,m=D,T=lt}return}ee=ee||ne,Q=Q||oe,Me=Me||ve,(ne!==f||ee!==_)&&(t.blendEquationSeparate(it[ne],it[ee]),f=ne,_=ee),(oe!==g||ve!==v||Q!==C||Me!==L)&&(t.blendFuncSeparate(I[oe],I[ve],I[Q],I[Me]),g=oe,v=ve,C=Q,L=Me),(ke.equals(E)===!1||Mt!==w)&&(t.blendColor(ke.r,ke.g,ke.b,Mt),E.copy(ke),w=Mt),m=D,T=!1}function we(D,ne){D.side===an?j(t.CULL_FACE):P(t.CULL_FACE);let oe=D.side===wa;ne&&(oe=!oe),be(oe),D.blending===pr&&D.transparent===!1?Be(Ui):Be(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let ve=D.stencilWrite;o.setTest(ve),ve&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?P(t.SAMPLE_ALPHA_TO_COVERAGE):j(t.SAMPLE_ALPHA_TO_COVERAGE)}function be(D){M!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),M=D)}function ce(D){D!==Nb?(P(t.CULL_FACE),D!==R&&(D===Yx?t.cullFace(t.BACK):D===Bb?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):j(t.CULL_FACE),R=D}function Ye(D){D!==z&&(W&&t.lineWidth(D),z=D)}function pe(D,ne,oe){D?(P(t.POLYGON_OFFSET_FILL),(V!==ne||X!==oe)&&(t.polygonOffset(ne,oe),V=ne,X=oe)):j(t.POLYGON_OFFSET_FILL)}function Pe(D){D?P(t.SCISSOR_TEST):j(t.SCISSOR_TEST)}function wt(D){D===void 0&&(D=t.TEXTURE0+K-1),le!==D&&(t.activeTexture(D),le=D)}function st(D,ne,oe){oe===void 0&&(le===null?oe=t.TEXTURE0+K-1:oe=le);let ve=ge[oe];ve===void 0&&(ve={type:void 0,texture:void 0},ge[oe]=ve),(ve.type!==D||ve.texture!==ne)&&(le!==oe&&(t.activeTexture(oe),le=oe),t.bindTexture(D,ne||J[D]),ve.type=D,ve.texture=ne)}function A(){let D=ge[le];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{t.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{t.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{t.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{t.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{t.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{t.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{t.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{t.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){ct.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),ct.copy(D))}function Ue(D){yt.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),yt.copy(D))}function Le(D,ne){let oe=u.get(ne);oe===void 0&&(oe=new WeakMap,u.set(ne,oe));let ve=oe.get(D);ve===void 0&&(ve=t.getUniformBlockIndex(ne,D.name),oe.set(D,ve))}function de(D,ne){let ve=u.get(ne).get(D);l.get(ne)!==ve&&(t.uniformBlockBinding(ne,ve,D.__bindingPointIndex),l.set(ne,ve))}function Ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),c={},le=null,ge={},h={},d=new WeakMap,p=[],x=null,y=!1,m=null,f=null,g=null,v=null,_=null,C=null,L=null,E=new Xe(0,0,0),w=0,T=!1,M=null,R=null,z=null,V=null,X=null,ct.set(0,0,t.canvas.width,t.canvas.height),yt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:P,disable:j,bindFramebuffer:fe,drawBuffers:re,useProgram:Ee,setBlending:Be,setMaterial:we,setFlipSided:be,setCullFace:ce,setLineWidth:Ye,setPolygonOffset:pe,setScissorTest:Pe,activeTexture:wt,bindTexture:st,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:F,texImage2D:Ae,texImage3D:ae,updateUBOMapping:Le,uniformBlockBinding:de,texStorage2D:se,texStorage3D:Ce,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:q,compressedTexSubImage3D:_e,scissor:me,viewport:Ue,reset:Ge}}function qD(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Fe,c=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return p?new OffscreenCanvas(A,S):jo("canvas")}function y(A,S,F){let Y=1,$=st(A);if(($.width>F||$.height>F)&&(Y=F/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(Y*$.width),_e=Math.floor(Y*$.height);h===void 0&&(h=x(q,_e));let se=S?x(q,_e):h;return se.width=q,se.height=_e,se.getContext("2d").drawImage(A,0,0,q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+_e+")."),se}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){t.generateMipmap(A)}function g(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(A,S,F,Y,$=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=S;if(S===t.RED&&(F===t.FLOAT&&(q=t.R32F),F===t.HALF_FLOAT&&(q=t.R16F),F===t.UNSIGNED_BYTE&&(q=t.R8)),S===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(q=t.R8UI),F===t.UNSIGNED_SHORT&&(q=t.R16UI),F===t.UNSIGNED_INT&&(q=t.R32UI),F===t.BYTE&&(q=t.R8I),F===t.SHORT&&(q=t.R16I),F===t.INT&&(q=t.R32I)),S===t.RG&&(F===t.FLOAT&&(q=t.RG32F),F===t.HALF_FLOAT&&(q=t.RG16F),F===t.UNSIGNED_BYTE&&(q=t.RG8)),S===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(q=t.RG8UI),F===t.UNSIGNED_SHORT&&(q=t.RG16UI),F===t.UNSIGNED_INT&&(q=t.RG32UI),F===t.BYTE&&(q=t.RG8I),F===t.SHORT&&(q=t.RG16I),F===t.INT&&(q=t.RG32I)),S===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(q=t.RGB8UI),F===t.UNSIGNED_SHORT&&(q=t.RGB16UI),F===t.UNSIGNED_INT&&(q=t.RGB32UI),F===t.BYTE&&(q=t.RGB8I),F===t.SHORT&&(q=t.RGB16I),F===t.INT&&(q=t.RGB32I)),S===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),F===t.UNSIGNED_INT&&(q=t.RGBA32UI),F===t.BYTE&&(q=t.RGBA8I),F===t.SHORT&&(q=t.RGBA16I),F===t.INT&&(q=t.RGBA32I)),S===t.RGB&&(F===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),S===t.RGBA){let _e=$?Ju:et.getTransfer(Y);F===t.FLOAT&&(q=t.RGBA32F),F===t.HALF_FLOAT&&(q=t.RGBA16F),F===t.UNSIGNED_BYTE&&(q=_e===pt?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(A,S){let F;return A?S===null||S===Ps||S===ul?F=t.DEPTH24_STENCIL8:S===ri?F=t.DEPTH32F_STENCIL8:S===ol&&(F=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ps||S===ul?F=t.DEPTH_COMPONENT24:S===ri?F=t.DEPTH_COMPONENT32F:S===ol&&(F=t.DEPTH_COMPONENT16),F}function C(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==yn&&A.minFilter!==On?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){let S=A.target;S.removeEventListener("dispose",L),w(S),S.isVideoTexture&&c.delete(S)}function E(A){let S=A.target;S.removeEventListener("dispose",E),M(S)}function w(A){let S=n.get(A);if(S.__webglInit===void 0)return;let F=A.source,Y=d.get(F);if(Y){let $=Y[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&T(A),Object.keys(Y).length===0&&d.delete(F)}n.remove(A)}function T(A){let S=n.get(A);t.deleteTexture(S.__webglTexture);let F=A.source,Y=d.get(F);delete Y[S.__cacheKey],r.memory.textures--}function M(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let $=0;$<S.__webglFramebuffer[Y].length;$++)t.deleteFramebuffer(S.__webglFramebuffer[Y][$]);else t.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)t.deleteFramebuffer(S.__webglFramebuffer[Y]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let F=A.textures;for(let Y=0,$=F.length;Y<$;Y++){let q=n.get(F[Y]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),r.memory.textures--),n.remove(F[Y])}n.remove(A)}let R=0;function z(){R=0}function V(){let A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function X(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function K(A,S){let F=n.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,A,S);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+S)}function W(A,S){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){J(F,A,S);return}a.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+S)}function ie(A,S){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){J(F,A,S);return}a.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+S)}function G(A,S){let F=n.get(A);if(A.version>0&&F.__version!==A.version){P(F,A,S);return}a.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+S)}let le={[Ko]:t.REPEAT,[Ts]:t.CLAMP_TO_EDGE,[Gd]:t.MIRRORED_REPEAT},ge={[yn]:t.NEAREST,[f1]:t.NEAREST_MIPMAP_NEAREST,[_c]:t.NEAREST_MIPMAP_LINEAR,[On]:t.LINEAR,[vh]:t.LINEAR_MIPMAP_NEAREST,[Ds]:t.LINEAR_MIPMAP_LINEAR},Te={[m1]:t.NEVER,[S1]:t.ALWAYS,[g1]:t.LESS,[u0]:t.LEQUAL,[x1]:t.EQUAL,[v1]:t.GEQUAL,[y1]:t.GREATER,[_1]:t.NOTEQUAL};function qe(A,S){if(S.type===ri&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===On||S.magFilter===vh||S.magFilter===_c||S.magFilter===Ds||S.minFilter===On||S.minFilter===vh||S.minFilter===_c||S.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,le[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,le[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,le[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,ge[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,ge[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==_c&&S.minFilter!==Ds||S.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(A,S){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",L));let Y=S.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let q=X(S);if(q!==A.__cacheKey){$[q]===void 0&&($[q]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,F=!0),$[q].usedTimes++;let _e=$[A.__cacheKey];_e!==void 0&&($[A.__cacheKey].usedTimes--,_e.usedTimes===0&&T(S)),A.__cacheKey=q,A.__webglTexture=$[q].texture}return F}function yt(A,S,F){return Math.floor(Math.floor(A/F)/S)}function tt(A,S,F,Y){let q=A.updateRanges;if(q.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,F,Y,S.data);else{q.sort((ae,me)=>ae.start-me.start);let _e=0;for(let ae=1;ae<q.length;ae++){let me=q[_e],Ue=q[ae],Le=me.start+me.count,de=yt(Ue.start,S.width,4),Ge=yt(me.start,S.width,4);Ue.start<=Le+1&&de===Ge&&yt(Ue.start+Ue.count-1,S.width,4)===de?me.count=Math.max(me.count,Ue.start+Ue.count-me.start):(++_e,q[_e]=Ue)}q.length=_e+1;let se=t.getParameter(t.UNPACK_ROW_LENGTH),Ce=t.getParameter(t.UNPACK_SKIP_PIXELS),Ae=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let ae=0,me=q.length;ae<me;ae++){let Ue=q[ae],Le=Math.floor(Ue.start/4),de=Math.ceil(Ue.count/4),Ge=Le%S.width,D=Math.floor(Le/S.width),ne=de,oe=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(t.UNPACK_SKIP_ROWS,D),a.texSubImage2D(t.TEXTURE_2D,0,Ge,D,ne,oe,F,Y,S.data)}A.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,se),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ae)}}function J(A,S,F){let Y=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=t.TEXTURE_3D);let $=ct(A,S),q=S.source;a.bindTexture(Y,A.__webglTexture,t.TEXTURE0+F);let _e=n.get(q);if(q.version!==_e.__version||$===!0){a.activeTexture(t.TEXTURE0+F);let se=et.getPrimaries(et.workingColorSpace),Ce=S.colorSpace===Ni?null:et.getPrimaries(S.colorSpace),Ae=S.colorSpace===Ni||se===Ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ae=y(S.image,!1,i.maxTextureSize);ae=wt(S,ae);let me=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type),Le=v(S.internalFormat,me,Ue,S.colorSpace,S.isVideoTexture);qe(Y,S);let de,Ge=S.mipmaps,D=S.isVideoTexture!==!0,ne=_e.__version===void 0||$===!0,oe=q.dataReady,ve=C(S,ae);if(S.isDepthTexture)Le=_(S.format===cl,S.type),ne&&(D?a.texStorage2D(t.TEXTURE_2D,1,Le,ae.width,ae.height):a.texImage2D(t.TEXTURE_2D,0,Le,ae.width,ae.height,0,me,Ue,null));else if(S.isDataTexture)if(Ge.length>0){D&&ne&&a.texStorage2D(t.TEXTURE_2D,ve,Le,Ge[0].width,Ge[0].height);for(let ee=0,Q=Ge.length;ee<Q;ee++)de=Ge[ee],D?oe&&a.texSubImage2D(t.TEXTURE_2D,ee,0,0,de.width,de.height,me,Ue,de.data):a.texImage2D(t.TEXTURE_2D,ee,Le,de.width,de.height,0,me,Ue,de.data);S.generateMipmaps=!1}else D?(ne&&a.texStorage2D(t.TEXTURE_2D,ve,Le,ae.width,ae.height),oe&&tt(S,ae,me,Ue)):a.texImage2D(t.TEXTURE_2D,0,Le,ae.width,ae.height,0,me,Ue,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&ne&&a.texStorage3D(t.TEXTURE_2D_ARRAY,ve,Le,Ge[0].width,Ge[0].height,ae.depth);for(let ee=0,Q=Ge.length;ee<Q;ee++)if(de=Ge[ee],S.format!==vn)if(me!==null)if(D){if(oe)if(S.layerUpdates.size>0){let Me=g0(de.width,de.height,S.format,S.type);for(let ke of S.layerUpdates){let Mt=de.data.subarray(ke*Me/de.data.BYTES_PER_ELEMENT,(ke+1)*Me/de.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,ke,de.width,de.height,1,me,Mt)}S.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,ae.depth,me,de.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ee,Le,de.width,de.height,ae.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?oe&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,ae.depth,me,Ue,de.data):a.texImage3D(t.TEXTURE_2D_ARRAY,ee,Le,de.width,de.height,ae.depth,0,me,Ue,de.data)}else{D&&ne&&a.texStorage2D(t.TEXTURE_2D,ve,Le,Ge[0].width,Ge[0].height);for(let ee=0,Q=Ge.length;ee<Q;ee++)de=Ge[ee],S.format!==vn?me!==null?D?oe&&a.compressedTexSubImage2D(t.TEXTURE_2D,ee,0,0,de.width,de.height,me,de.data):a.compressedTexImage2D(t.TEXTURE_2D,ee,Le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?oe&&a.texSubImage2D(t.TEXTURE_2D,ee,0,0,de.width,de.height,me,Ue,de.data):a.texImage2D(t.TEXTURE_2D,ee,Le,de.width,de.height,0,me,Ue,de.data)}else if(S.isDataArrayTexture)if(D){if(ne&&a.texStorage3D(t.TEXTURE_2D_ARRAY,ve,Le,ae.width,ae.height,ae.depth),oe)if(S.layerUpdates.size>0){let ee=g0(ae.width,ae.height,S.format,S.type);for(let Q of S.layerUpdates){let Me=ae.data.subarray(Q*ee/ae.data.BYTES_PER_ELEMENT,(Q+1)*ee/ae.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,me,Ue,Me)}S.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,me,Ue,ae.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,Le,ae.width,ae.height,ae.depth,0,me,Ue,ae.data);else if(S.isData3DTexture)D?(ne&&a.texStorage3D(t.TEXTURE_3D,ve,Le,ae.width,ae.height,ae.depth),oe&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,me,Ue,ae.data)):a.texImage3D(t.TEXTURE_3D,0,Le,ae.width,ae.height,ae.depth,0,me,Ue,ae.data);else if(S.isFramebufferTexture){if(ne)if(D)a.texStorage2D(t.TEXTURE_2D,ve,Le,ae.width,ae.height);else{let ee=ae.width,Q=ae.height;for(let Me=0;Me<ve;Me++)a.texImage2D(t.TEXTURE_2D,Me,Le,ee,Q,0,me,Ue,null),ee>>=1,Q>>=1}}else if(Ge.length>0){if(D&&ne){let ee=st(Ge[0]);a.texStorage2D(t.TEXTURE_2D,ve,Le,ee.width,ee.height)}for(let ee=0,Q=Ge.length;ee<Q;ee++)de=Ge[ee],D?oe&&a.texSubImage2D(t.TEXTURE_2D,ee,0,0,me,Ue,de):a.texImage2D(t.TEXTURE_2D,ee,Le,me,Ue,de);S.generateMipmaps=!1}else if(D){if(ne){let ee=st(ae);a.texStorage2D(t.TEXTURE_2D,ve,Le,ee.width,ee.height)}oe&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,me,Ue,ae)}else a.texImage2D(t.TEXTURE_2D,0,Le,me,Ue,ae);m(S)&&f(Y),_e.__version=q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function P(A,S,F){if(S.image.length!==6)return;let Y=ct(A,S),$=S.source;a.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+F);let q=n.get($);if($.version!==q.__version||Y===!0){a.activeTexture(t.TEXTURE0+F);let _e=et.getPrimaries(et.workingColorSpace),se=S.colorSpace===Ni?null:et.getPrimaries(S.colorSpace),Ce=S.colorSpace===Ni||_e===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,me=[];for(let Q=0;Q<6;Q++)!Ae&&!ae?me[Q]=y(S.image[Q],!0,i.maxCubemapSize):me[Q]=ae?S.image[Q].image:S.image[Q],me[Q]=wt(S,me[Q]);let Ue=me[0],Le=s.convert(S.format,S.colorSpace),de=s.convert(S.type),Ge=v(S.internalFormat,Le,de,S.colorSpace),D=S.isVideoTexture!==!0,ne=q.__version===void 0||Y===!0,oe=$.dataReady,ve=C(S,Ue);qe(t.TEXTURE_CUBE_MAP,S);let ee;if(Ae){D&&ne&&a.texStorage2D(t.TEXTURE_CUBE_MAP,ve,Ge,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){ee=me[Q].mipmaps;for(let Me=0;Me<ee.length;Me++){let ke=ee[Me];S.format!==vn?Le!==null?D?oe&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,ke.width,ke.height,Le,ke.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ge,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,ke.width,ke.height,Le,de,ke.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ge,ke.width,ke.height,0,Le,de,ke.data)}}}else{if(ee=S.mipmaps,D&&ne){ee.length>0&&ve++;let Q=st(me[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,ve,Ge,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){D?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,me[Q].width,me[Q].height,Le,de,me[Q].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,me[Q].width,me[Q].height,0,Le,de,me[Q].data);for(let Me=0;Me<ee.length;Me++){let Mt=ee[Me].image[Q].image;D?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,Mt.width,Mt.height,Le,de,Mt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ge,Mt.width,Mt.height,0,Le,de,Mt.data)}}else{D?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Le,de,me[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,Le,de,me[Q]);for(let Me=0;Me<ee.length;Me++){let ke=ee[Me];D?oe&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,Le,de,ke.image[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ge,Le,de,ke.image[Q])}}}m(S)&&f(t.TEXTURE_CUBE_MAP),q.__version=$.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function j(A,S,F,Y,$,q){let _e=s.convert(F.format,F.colorSpace),se=s.convert(F.type),Ce=v(F.internalFormat,_e,se,F.colorSpace),Ae=n.get(S),ae=n.get(F);if(ae.__renderTarget=S,!Ae.__hasExternalTextures){let me=Math.max(1,S.width>>q),Ue=Math.max(1,S.height>>q);$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?a.texImage3D($,q,Ce,me,Ue,S.depth,0,_e,se,null):a.texImage2D($,q,Ce,me,Ue,0,_e,se,null)}a.bindFramebuffer(t.FRAMEBUFFER,A),pe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,$,ae.__webglTexture,0,Ye(S)):($===t.TEXTURE_2D||$>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Y,$,ae.__webglTexture,q),a.bindFramebuffer(t.FRAMEBUFFER,null)}function fe(A,S,F){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){let Y=S.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,q=_(S.stencilBuffer,$),_e=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=Ye(S);pe(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se,q,S.width,S.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,se,q,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,q,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,_e,t.RENDERBUFFER,A)}else{let Y=S.textures;for(let $=0;$<Y.length;$++){let q=Y[$],_e=s.convert(q.format,q.colorSpace),se=s.convert(q.type),Ce=v(q.internalFormat,_e,se,q.colorSpace),Ae=Ye(S);F&&pe(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ae,Ce,S.width,S.height):pe(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ae,Ce,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Ce,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function re(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);let $=Y.__webglTexture,q=Ye(S);if(S.depthTexture.format===Jo)pe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0);else if(S.depthTexture.format===cl)pe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ee(A){let S=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=Y}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?re(S.__webglFramebuffer[0],A):re(S.__webglFramebuffer,A)}else if(F){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=t.createRenderbuffer(),fe(S.__webglDepthbuffer[Y],A,!1);else{let $=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Y];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,q)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),fe(S.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,q)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function it(A,S,F){let Y=n.get(A);S!==void 0&&j(Y.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Ee(A)}function I(A){let S=A.texture,F=n.get(A),Y=n.get(S);A.addEventListener("dispose",E);let $=A.textures,q=A.isWebGLCubeRenderTarget===!0,_e=$.length>1;if(_e||(Y.__webglTexture===void 0&&(Y.__webglTexture=t.createTexture()),Y.__version=S.version,r.memory.textures++),q){F.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[se]=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)F.__webglFramebuffer[se][Ce]=t.createFramebuffer()}else F.__webglFramebuffer[se]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)F.__webglFramebuffer[se]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(_e)for(let se=0,Ce=$.length;se<Ce;se++){let Ae=n.get($[se]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&pe(A)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let se=0;se<$.length;se++){let Ce=$[se];F.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[se]);let Ae=s.convert(Ce.format,Ce.colorSpace),ae=s.convert(Ce.type),me=v(Ce.internalFormat,Ae,ae,Ce.colorSpace,A.isXRRenderTarget===!0),Ue=Ye(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue,me,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,F.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),fe(F.__webglDepthRenderbuffer,A,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){a.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture),qe(t.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ce=0;Ce<S.mipmaps.length;Ce++)j(F.__webglFramebuffer[se][Ce],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce);else j(F.__webglFramebuffer[se],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(S)&&f(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(_e){for(let se=0,Ce=$.length;se<Ce;se++){let Ae=$[se],ae=n.get(Ae),me=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(me=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(me,ae.__webglTexture),qe(me,Ae),j(F.__webglFramebuffer,A,Ae,t.COLOR_ATTACHMENT0+se,me,0),m(Ae)&&f(me)}a.unbindTexture()}else{let se=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(se,Y.__webglTexture),qe(se,S),S.mipmaps&&S.mipmaps.length>0)for(let Ce=0;Ce<S.mipmaps.length;Ce++)j(F.__webglFramebuffer[Ce],A,S,t.COLOR_ATTACHMENT0,se,Ce);else j(F.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,se,0);m(S)&&f(se),a.unbindTexture()}A.depthBuffer&&Ee(A)}function Be(A){let S=A.textures;for(let F=0,Y=S.length;F<Y;F++){let $=S[F];if(m($)){let q=g(A),_e=n.get($).__webglTexture;a.bindTexture(q,_e),f(q),a.unbindTexture()}}}let we=[],be=[];function ce(A){if(A.samples>0){if(pe(A)===!1){let S=A.textures,F=A.width,Y=A.height,$=t.COLOR_BUFFER_BIT,q=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=n.get(A),se=S.length>1;if(se)for(let Ae=0;Ae<S.length;Ae++)a.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Ce=A.texture.mipmaps;Ce&&Ce.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,_e.__webglColorRenderbuffer[Ae]);let ae=n.get(S[Ae]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ae,0)}t.blitFramebuffer(0,0,F,Y,0,0,F,Y,$,t.NEAREST),l===!0&&(we.length=0,be.length=0,we.push(t.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(we.push(q),be.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,be)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,we))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let Ae=0;Ae<S.length;Ae++){a.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,_e.__webglColorRenderbuffer[Ae]);let ae=n.get(S[Ae]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,ae,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Ye(A){return Math.min(i.maxSamples,A.samples)}function pe(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pe(A){let S=r.render.frame;c.get(A)!==S&&(c.set(A,S),A.update())}function wt(A,S){let F=A.colorSpace,Y=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==gr&&F!==Ni&&(et.getTransfer(F)===pt?(Y!==vn||$!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function st(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=ie,this.setTextureCube=G,this.rebindTextures=it,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=j,this.useMultisampledRTT=pe}function XD(t,e){function a(n,i=Ni){let s,r=et.getTransfer(i);if(n===zn)return t.UNSIGNED_BYTE;if(n===Mh)return t.UNSIGNED_SHORT_4_4_4_4;if(n===bh)return t.UNSIGNED_SHORT_5_5_5_1;if(n===a0)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===n0)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===e0)return t.BYTE;if(n===t0)return t.SHORT;if(n===ol)return t.UNSIGNED_SHORT;if(n===Sh)return t.INT;if(n===Ps)return t.UNSIGNED_INT;if(n===ri)return t.FLOAT;if(n===ll)return t.HALF_FLOAT;if(n===i0)return t.ALPHA;if(n===s0)return t.RGB;if(n===vn)return t.RGBA;if(n===Jo)return t.DEPTH_COMPONENT;if(n===cl)return t.DEPTH_STENCIL;if(n===r0)return t.RED;if(n===Th)return t.RED_INTEGER;if(n===o0)return t.RG;if(n===Ch)return t.RG_INTEGER;if(n===Ah)return t.RGBA_INTEGER;if(n===vc||n===Sc||n===Mc||n===bc)if(r===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===vc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===vc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Eh||n===wh||n===Ih)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rh||n===Dh||n===Ph)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Rh||n===Dh)return r===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ph)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uh||n===Oh||n===Nh||n===Bh||n===Fh||n===zh||n===kh||n===Hh||n===Vh||n===Gh||n===qh||n===Xh||n===Wh||n===Yh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Uh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zh||n===Kh||n===Jh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zh)return r===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qh||n===jh||n===$h||n===ep)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$h)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ep)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ul?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var WD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YD=`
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

}`,w0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new lc(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Fn({vertexShader:WD,fragmentShader:YD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Wt(new _r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},I0=class extends ai{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,x=null,y=typeof XRWebGLBinding<"u",m=new w0,f={},g=a.getContextAttributes(),v=null,_=null,C=[],L=[],E=new Fe,w=null,T=new _a;T.viewport=new Nt;let M=new _a;M.viewport=new Nt;let R=[T,M],z=new uh,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let P=C[J];return P===void 0&&(P=new tl,C[J]=P),P.getTargetRaySpace()},this.getControllerGrip=function(J){let P=C[J];return P===void 0&&(P=new tl,C[J]=P),P.getGripSpace()},this.getHand=function(J){let P=C[J];return P===void 0&&(P=new tl,C[J]=P),P.getHandSpace()};function K(J){let P=L.indexOf(J.inputSource);if(P===-1)return;let j=C[P];j!==void 0&&(j.update(J.inputSource,J.frame,u||r),j.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",ie);for(let J=0;J<C.length;J++){let P=L[J];P!==null&&(L[J]=null,C[J].disconnect(P))}V=null,X=null,m.reset();for(let J in f)delete f[J];e.setRenderTarget(v),p=null,d=null,h=null,i=null,_=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,a)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",W),i.addEventListener("inputsourceschange",ie),g.xrCompatible!==!0&&await a.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,fe=null,re=null;g.depth&&(re=g.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,j=g.stencil?cl:Jo,fe=g.stencil?ul:Ps);let Ee={colorFormat:a.RGBA8,depthFormat:re,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ni(d.textureWidth,d.textureHeight,{format:vn,type:zn,depthTexture:new oc(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,a,j),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ni(p.framebufferWidth,p.framebufferHeight,{format:vn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(J){for(let P=0;P<J.removed.length;P++){let j=J.removed[P],fe=L.indexOf(j);fe>=0&&(L[fe]=null,C[fe].disconnect(j))}for(let P=0;P<J.added.length;P++){let j=J.added[P],fe=L.indexOf(j);if(fe===-1){for(let Ee=0;Ee<C.length;Ee++)if(Ee>=L.length){L.push(j),fe=Ee;break}else if(L[Ee]===null){L[Ee]=j,fe=Ee;break}if(fe===-1)break}let re=C[fe];re&&re.connect(j)}}let G=new U,le=new U;function ge(J,P,j){G.setFromMatrixPosition(P.matrixWorld),le.setFromMatrixPosition(j.matrixWorld);let fe=G.distanceTo(le),re=P.projectionMatrix.elements,Ee=j.projectionMatrix.elements,it=re[14]/(re[10]-1),I=re[14]/(re[10]+1),Be=(re[9]+1)/re[5],we=(re[9]-1)/re[5],be=(re[8]-1)/re[0],ce=(Ee[8]+1)/Ee[0],Ye=it*be,pe=it*ce,Pe=fe/(-be+ce),wt=Pe*-be;if(P.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(wt),J.translateZ(Pe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),re[10]===-1)J.projectionMatrix.copy(P.projectionMatrix),J.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let st=it+Pe,A=I+Pe,S=Ye-wt,F=pe+(fe-wt),Y=Be*I/A*st,$=we*I/A*st;J.projectionMatrix.makePerspective(S,F,Y,$,st,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Te(J,P){P===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(P.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let P=J.near,j=J.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&(j=m.depthFar)),z.near=M.near=T.near=P,z.far=M.far=T.far=j,(V!==z.near||X!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,X=z.far),z.layers.mask=J.layers.mask|6,T.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;let fe=J.parent,re=z.cameras;Te(z,fe);for(let Ee=0;Ee<re.length;Ee++)Te(re[Ee],fe);re.length===2?ge(z,T,M):z.projectionMatrix.copy(T.projectionMatrix),qe(J,z,fe)};function qe(J,P,j){j===null?J.matrix.copy(P.matrixWorld):(J.matrix.copy(j.matrixWorld),J.matrix.invert(),J.matrix.multiply(P.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(P.projectionMatrix),J.projectionMatrixInverse.copy(P.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(J){return f[J]};let ct=null;function yt(J,P){if(c=P.getViewerPose(u||r),x=P,c!==null){let j=c.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let fe=!1;j.length!==z.cameras.length&&(z.cameras.length=0,fe=!0);for(let I=0;I<j.length;I++){let Be=j[I],we=null;if(p!==null)we=p.getViewport(Be);else{let ce=h.getViewSubImage(d,Be);we=ce.viewport,I===0&&(e.setRenderTargetTextures(_,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(_))}let be=R[I];be===void 0&&(be=new _a,be.layers.enable(I),be.viewport=new Nt,R[I]=be),be.matrix.fromArray(Be.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Be.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(we.x,we.y,we.width,we.height),I===0&&(z.matrix.copy(be.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),fe===!0&&z.cameras.push(be)}let re=i.enabledFeatures;if(re&&re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let I=h.getDepthInformation(j[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<j.length;I++){let Be=j[I].camera;if(Be){let we=f[Be];we||(we=new lc,f[Be]=we);let be=h.getCameraImage(Be);we.sourceTexture=be}}}}for(let j=0;j<C.length;j++){let fe=L[j],re=C[j];fe!==null&&re!==void 0&&re.update(fe,P,u||r)}ct&&ct(J,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),x=null}let tt=new J1;tt.setAnimationLoop(yt),this.setAnimationLoop=function(J){ct=J},this.dispose=function(){}}},Ar=new Nn,ZD=new kt;function KD(t,e){function a(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,h0(t)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,g,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),c(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,g,v):f.isSpriteMaterial?u(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,a(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,a(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,a(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===wa&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,a(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===wa&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,a(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,a(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,a(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let g=e.get(f),v=g.envMap,_=g.envMapRotation;v&&(m.envMap.value=v,Ar.copy(_),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),m.envMapRotation.value.setFromMatrix4(ZD.makeRotationFromEuler(Ar)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,a(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,a(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,a(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,g,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*g,m.scale.value=v*.5,f.map&&(m.map.value=f.map,a(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,a(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,a(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,a(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,a(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,a(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,g){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,a(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,a(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,a(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,a(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,a(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wa&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,a(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,a(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,a(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,a(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,a(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,a(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,a(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let g=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function JD(t,e,a,n){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,v){let _=v.program;n.uniformBlockBinding(g,_)}function u(g,v){let _=i[g.id];_===void 0&&(x(g),_=c(g),i[g.id]=_,g.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(g,C);let L=e.render.frame;s[g.id]!==L&&(d(g),s[g.id]=L)}function c(g){let v=h();g.__bindingPointIndex=v;let _=t.createBuffer(),C=g.__size,L=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,C,L),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,_),_}function h(){for(let g=0;g<o;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let v=i[g.id],_=g.uniforms,C=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let L=0,E=_.length;L<E;L++){let w=Array.isArray(_[L])?_[L]:[_[L]];for(let T=0,M=w.length;T<M;T++){let R=w[T];if(p(R,L,T,C)===!0){let z=R.__offset,V=Array.isArray(R.value)?R.value:[R.value],X=0;for(let K=0;K<V.length;K++){let W=V[K],ie=y(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,z+X,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,X),X+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,z,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(g,v,_,C){let L=g.value,E=v+"_"+_;if(C[E]===void 0)return typeof L=="number"||typeof L=="boolean"?C[E]=L:C[E]=L.clone(),!0;{let w=C[E];if(typeof L=="number"||typeof L=="boolean"){if(w!==L)return C[E]=L,!0}else if(w.equals(L)===!1)return w.copy(L),!0}return!1}function x(g){let v=g.uniforms,_=0,C=16;for(let E=0,w=v.length;E<w;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,R=T.length;M<R;M++){let z=T[M],V=Array.isArray(z.value)?z.value:[z.value];for(let X=0,K=V.length;X<K;X++){let W=V[X],ie=y(W),G=_%C,le=G%ie.boundary,ge=G+le;_+=le,ge!==0&&C-ge<ie.storage&&(_+=C-ge),z.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=ie.storage}}}let L=_%C;return L>0&&(_+=C-L),g.__size=_,g.__cache={},this}function y(g){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function m(g){let v=g.target;v.removeEventListener("dispose",m);let _=r.indexOf(v.__bindingPointIndex);r.splice(_,1),t.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function f(){for(let g in i)t.deleteBuffer(i[g]);r=[],i={},s={}}return{bind:l,update:u,dispose:f}}var sp=class{constructor(e={}){let{canvas:a=M1(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,g=[],v=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1;this._outputColorSpace=Ea;let L=0,E=0,w=null,T=-1,M=null,R=new Nt,z=new Nt,V=null,X=new Xe(0),K=0,W=a.width,ie=a.height,G=1,le=null,ge=null,Te=new Nt(0,0,W,ie),qe=new Nt(0,0,W,ie),ct=!1,yt=new al,tt=!1,J=!1,P=new kt,j=new U,fe=new Nt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function it(){return w===null?G:1}let I=n;function Be(b,N){return a.getContext(b,N)}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",oe,!1),a.addEventListener("webglcontextrestored",ve,!1),a.addEventListener("webglcontextcreationerror",ee,!1),I===null){let N="webgl2";if(I=Be(N,b),I===null)throw Be(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let we,be,ce,Ye,pe,Pe,wt,st,A,S,F,Y,$,q,_e,se,Ce,Ae,ae,me,Ue,Le,de,Ge;function D(){we=new pR(I),we.init(),Le=new XD(I,we),be=new oR(I,we,e,Le),ce=new GD(I,we),be.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Ye=new xR(I),pe=new ID,Pe=new qD(I,we,ce,pe,be,Le,Ye),wt=new uR(_),st=new hR(_),A=new bw(I),de=new sR(I,A),S=new mR(I,A,Ye,de),F=new _R(I,S,A,Ye),ae=new yR(I,be,Pe),se=new lR(pe),Y=new wD(_,wt,st,we,be,de,se),$=new KD(_,pe),q=new DD,_e=new FD(we),Ae=new iR(_,wt,st,ce,F,p,l),Ce=new HD(_,F,be),Ge=new JD(I,Ye,be,ce),me=new rR(I,we,Ye),Ue=new gR(I,we,Ye),Ye.programs=Y.programs,_.capabilities=be,_.extensions=we,_.properties=pe,_.renderLists=q,_.shadowMap=Ce,_.state=ce,_.info=Ye}D();let ne=new I0(_,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=we.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=we.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(W,ie,!1))},this.getSize=function(b){return b.set(W,ie)},this.setSize=function(b,N,k=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,ie=N,a.width=Math.floor(b*G),a.height=Math.floor(N*G),k===!0&&(a.style.width=b+"px",a.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(W*G,ie*G).floor()},this.setDrawingBufferSize=function(b,N,k){W=b,ie=N,G=k,a.width=Math.floor(b*k),a.height=Math.floor(N*k),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(Te)},this.setViewport=function(b,N,k,H){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,N,k,H),ce.viewport(R.copy(Te).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(qe)},this.setScissor=function(b,N,k,H){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,N,k,H),ce.scissor(z.copy(qe).multiplyScalar(G).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(b){ce.setScissorTest(ct=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){ge=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,k=!0){let H=0;if(b){let B=!1;if(w!==null){let te=w.texture.format;B=te===Ah||te===Ch||te===Th}if(B){let te=w.texture.type,he=te===zn||te===Ps||te===ol||te===ul||te===Mh||te===bh,Se=Ae.getClearColor(),xe=Ae.getClearAlpha(),De=Se.r,Ne=Se.g,Ie=Se.b;he?(x[0]=De,x[1]=Ne,x[2]=Ie,x[3]=xe,I.clearBufferuiv(I.COLOR,0,x)):(y[0]=De,y[1]=Ne,y[2]=Ie,y[3]=xe,I.clearBufferiv(I.COLOR,0,y))}else H|=I.COLOR_BUFFER_BIT}N&&(H|=I.DEPTH_BUFFER_BIT),k&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",oe,!1),a.removeEventListener("webglcontextrestored",ve,!1),a.removeEventListener("webglcontextcreationerror",ee,!1),Ae.dispose(),q.dispose(),_e.dispose(),pe.dispose(),wt.dispose(),st.dispose(),F.dispose(),de.dispose(),Ge.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",kn),ne.removeEventListener("sessionend",N0),Us.stop()};function oe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let b=Ye.autoReset,N=Ce.enabled,k=Ce.autoUpdate,H=Ce.needsUpdate,B=Ce.type;D(),Ye.autoReset=b,Ce.enabled=N,Ce.autoUpdate=k,Ce.needsUpdate=H,Ce.type=B}function ee(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){let N=b.target;N.removeEventListener("dispose",Q),Me(N)}function Me(b){ke(b),pe.remove(b)}function ke(b){let N=pe.get(b).programs;N!==void 0&&(N.forEach(function(k){Y.releaseProgram(k)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,k,H,B,te){N===null&&(N=re);let he=B.isMesh&&B.matrixWorld.determinant()<0,Se=lT(b,N,k,H,B);ce.setMaterial(H,he);let xe=k.index,De=1;if(H.wireframe===!0){if(xe=S.getWireframeAttribute(k),xe===void 0)return;De=2}let Ne=k.drawRange,Ie=k.attributes.position,je=Ne.start*De,mt=(Ne.start+Ne.count)*De;te!==null&&(je=Math.max(je,te.start*De),mt=Math.min(mt,(te.start+te.count)*De)),xe!==null?(je=Math.max(je,0),mt=Math.min(mt,xe.count)):Ie!=null&&(je=Math.max(je,0),mt=Math.min(mt,Ie.count));let Bt=mt-je;if(Bt<0||Bt===1/0)return;de.setup(B,H,Se,k,xe);let Lt,_t=me;if(xe!==null&&(Lt=A.get(xe),_t=Ue,_t.setIndex(Lt)),B.isMesh)H.wireframe===!0?(ce.setLineWidth(H.wireframeLinewidth*it()),_t.setMode(I.LINES)):_t.setMode(I.TRIANGLES);else if(B.isLine){let Re=H.linewidth;Re===void 0&&(Re=1),ce.setLineWidth(Re*it()),B.isLineSegments?_t.setMode(I.LINES):B.isLineLoop?_t.setMode(I.LINE_LOOP):_t.setMode(I.LINE_STRIP)}else B.isPoints?_t.setMode(I.POINTS):B.isSprite&&_t.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)$o("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))_t.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Re=B._multiDrawStarts,Dt=B._multiDrawCounts,at=B._multiDrawCount,ka=xe?A.get(xe).bytesPerElement:1,wr=pe.get(H).currentProgram.getUniforms();for(let Ha=0;Ha<at;Ha++)wr.setValue(I,"_gl_DrawID",Ha),_t.render(Re[Ha]/ka,Dt[Ha])}else if(B.isInstancedMesh)_t.renderInstances(je,Bt,B.count);else if(k.isInstancedBufferGeometry){let Re=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Dt=Math.min(k.instanceCount,Re);_t.renderInstances(je,Bt,Dt)}else _t.render(je,Bt)};function Mt(b,N,k){b.transparent===!0&&b.side===an&&b.forceSinglePass===!1?(b.side=wa,b.needsUpdate=!0,Ec(b,N,k),b.side=Di,b.needsUpdate=!0,Ec(b,N,k),b.side=an):Ec(b,N,k)}this.compile=function(b,N,k=null){k===null&&(k=b),f=_e.get(k),f.init(N),v.push(f),k.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),b!==k&&b.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let H=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){let Se=te[he];Mt(Se,k,B),H.add(Se)}else Mt(te,k,B),H.add(te)}),f=v.pop(),H},this.compileAsync=function(b,N,k=null){let H=this.compile(b,N,k);return new Promise(B=>{function te(){if(H.forEach(function(he){pe.get(he).currentProgram.isReady()&&H.delete(he)}),H.size===0){B(b);return}setTimeout(te,10)}we.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let lt=null;function li(b){lt&&lt(b)}function kn(){Us.stop()}function N0(){Us.start()}let Us=new J1;Us.setAnimationLoop(li),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(b){lt=b,ne.setAnimationLoop(b),b===null?Us.stop():Us.start()},ne.addEventListener("sessionstart",kn),ne.addEventListener("sessionend",N0),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,w),f=_e.get(b,v.length),f.init(N),v.push(f),P.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),yt.setFromProjectionMatrix(P,Pn,N.reversedDepth),J=this.localClippingEnabled,tt=se.init(this.clippingPlanes,J),m=q.get(b,g.length),m.init(),g.push(m),ne.enabled===!0&&ne.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&cp(te,N,-1/0,_.sortObjects)}cp(b,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(le,ge),Ee=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ee&&Ae.addToRenderList(m,b),this.info.render.frame++,tt===!0&&se.beginShadows();let k=f.state.shadowsArray;Ce.render(k,b,N),tt===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,B=m.transmissive;if(f.setupLights(),N.isArrayCamera){let te=N.cameras;if(B.length>0)for(let he=0,Se=te.length;he<Se;he++){let xe=te[he];F0(H,B,b,xe)}Ee&&Ae.render(b);for(let he=0,Se=te.length;he<Se;he++){let xe=te[he];B0(m,b,xe,xe.viewport)}}else B.length>0&&F0(H,B,b,N),Ee&&Ae.render(b),B0(m,b,N);w!==null&&E===0&&(Pe.updateMultisampleRenderTarget(w),Pe.updateRenderTargetMipmap(w)),b.isScene===!0&&b.onAfterRender(_,b,N),de.resetDefaultState(),T=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],tt===!0&&se.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function cp(b,N,k,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||yt.intersectsSprite(b)){H&&fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(P);let he=F.update(b),Se=b.material;Se.visible&&m.push(b,he,Se,k,fe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||yt.intersectsObject(b))){let he=F.update(b),Se=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),fe.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),fe.copy(he.boundingSphere.center)),fe.applyMatrix4(b.matrixWorld).applyMatrix4(P)),Array.isArray(Se)){let xe=he.groups;for(let De=0,Ne=xe.length;De<Ne;De++){let Ie=xe[De],je=Se[Ie.materialIndex];je&&je.visible&&m.push(b,he,je,k,fe.z,Ie)}}else Se.visible&&m.push(b,he,Se,k,fe.z,null)}}let te=b.children;for(let he=0,Se=te.length;he<Se;he++)cp(te[he],N,k,H)}function B0(b,N,k,H){let B=b.opaque,te=b.transmissive,he=b.transparent;f.setupLightsView(k),tt===!0&&se.setGlobalState(_.clippingPlanes,k),H&&ce.viewport(R.copy(H)),B.length>0&&Lc(B,N,k),te.length>0&&Lc(te,N,k),he.length>0&&Lc(he,N,k),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function F0(b,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new ni(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?ll:zn,minFilter:Ds,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let te=f.state.transmissionRenderTarget[H.id],he=H.viewport||R;te.setSize(he.z*_.transmissionResolutionScale,he.w*_.transmissionResolutionScale);let Se=_.getRenderTarget(),xe=_.getActiveCubeFace(),De=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(X),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Ee&&Ae.render(k);let Ne=_.toneMapping;_.toneMapping=Oi;let Ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),tt===!0&&se.setGlobalState(_.clippingPlanes,H),Lc(b,k,H),Pe.updateMultisampleRenderTarget(te),Pe.updateRenderTargetMipmap(te),we.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let mt=0,Bt=N.length;mt<Bt;mt++){let Lt=N[mt],_t=Lt.object,Re=Lt.geometry,Dt=Lt.material,at=Lt.group;if(Dt.side===an&&_t.layers.test(H.layers)){let ka=Dt.side;Dt.side=wa,Dt.needsUpdate=!0,z0(_t,k,H,Re,Dt,at),Dt.side=ka,Dt.needsUpdate=!0,je=!0}}je===!0&&(Pe.updateMultisampleRenderTarget(te),Pe.updateRenderTargetMipmap(te))}_.setRenderTarget(Se,xe,De),_.setClearColor(X,K),Ie!==void 0&&(H.viewport=Ie),_.toneMapping=Ne}function Lc(b,N,k){let H=N.isScene===!0?N.overrideMaterial:null;for(let B=0,te=b.length;B<te;B++){let he=b[B],Se=he.object,xe=he.geometry,De=he.group,Ne=he.material;Ne.allowOverride===!0&&H!==null&&(Ne=H),Se.layers.test(k.layers)&&z0(Se,N,k,xe,Ne,De)}}function z0(b,N,k,H,B,te){b.onBeforeRender(_,N,k,H,B,te),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(_,N,k,H,b,te),B.transparent===!0&&B.side===an&&B.forceSinglePass===!1?(B.side=wa,B.needsUpdate=!0,_.renderBufferDirect(k,N,H,B,b,te),B.side=Di,B.needsUpdate=!0,_.renderBufferDirect(k,N,H,B,b,te),B.side=an):_.renderBufferDirect(k,N,H,B,b,te),b.onAfterRender(_,N,k,H,B,te)}function Ec(b,N,k){N.isScene!==!0&&(N=re);let H=pe.get(b),B=f.state.lights,te=f.state.shadowsArray,he=B.state.version,Se=Y.getParameters(b,B.state,te,N,k),xe=Y.getProgramCacheKey(Se),De=H.programs;H.environment=b.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(b.isMeshStandardMaterial?st:wt).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",Q),De=new Map,H.programs=De);let Ne=De.get(xe);if(Ne!==void 0){if(H.currentProgram===Ne&&H.lightsStateVersion===he)return H0(b,Se),Ne}else Se.uniforms=Y.getUniforms(b),b.onBeforeCompile(Se,_),Ne=Y.acquireProgram(Se,xe),De.set(xe,Ne),H.uniforms=Se.uniforms;let Ie=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=se.uniform),H0(b,Se),H.needsLights=cT(b),H.lightsStateVersion=he,H.needsLights&&(Ie.ambientLightColor.value=B.state.ambient,Ie.lightProbe.value=B.state.probe,Ie.directionalLights.value=B.state.directional,Ie.directionalLightShadows.value=B.state.directionalShadow,Ie.spotLights.value=B.state.spot,Ie.spotLightShadows.value=B.state.spotShadow,Ie.rectAreaLights.value=B.state.rectArea,Ie.ltc_1.value=B.state.rectAreaLTC1,Ie.ltc_2.value=B.state.rectAreaLTC2,Ie.pointLights.value=B.state.point,Ie.pointLightShadows.value=B.state.pointShadow,Ie.hemisphereLights.value=B.state.hemi,Ie.directionalShadowMap.value=B.state.directionalShadowMap,Ie.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ie.spotShadowMap.value=B.state.spotShadowMap,Ie.spotLightMatrix.value=B.state.spotLightMatrix,Ie.spotLightMap.value=B.state.spotLightMap,Ie.pointShadowMap.value=B.state.pointShadowMap,Ie.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ne,H.uniformsList=null,Ne}function k0(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=pl.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function H0(b,N){let k=pe.get(b);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function lT(b,N,k,H,B){N.isScene!==!0&&(N=re),Pe.resetTextureUnits();let te=N.fog,he=H.isMeshStandardMaterial?N.environment:null,Se=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:gr,xe=(H.isMeshStandardMaterial?st:wt).get(H.envMap||he),De=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ne=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!k.morphAttributes.position,je=!!k.morphAttributes.normal,mt=!!k.morphAttributes.color,Bt=Oi;H.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Bt=_.toneMapping);let Lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=Lt!==void 0?Lt.length:0,Re=pe.get(H),Dt=f.state.lights;if(tt===!0&&(J===!0||b!==M)){let Sa=b===M&&H.id===T;se.setState(H,b,Sa)}let at=!1;H.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Dt.state.version||Re.outputColorSpace!==Se||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==xe||H.fog===!0&&Re.fog!==te||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==se.numPlanes||Re.numIntersection!==se.numIntersection)||Re.vertexAlphas!==De||Re.vertexTangents!==Ne||Re.morphTargets!==Ie||Re.morphNormals!==je||Re.morphColors!==mt||Re.toneMapping!==Bt||Re.morphTargetsCount!==_t)&&(at=!0):(at=!0,Re.__version=H.version);let ka=Re.currentProgram;at===!0&&(ka=Ec(H,N,B));let wr=!1,Ha=!1,gl=!1,Pt=ka.getUniforms(),nn=Re.uniforms;if(ce.useProgram(ka.program)&&(wr=!0,Ha=!0,gl=!0),H.id!==T&&(T=H.id,Ha=!0),wr||M!==b){ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Pt.setValue(I,"projectionMatrix",b.projectionMatrix),Pt.setValue(I,"viewMatrix",b.matrixWorldInverse);let Ia=Pt.map.cameraPosition;Ia!==void 0&&Ia.setValue(I,j.setFromMatrixPosition(b.matrixWorld)),be.logarithmicDepthBuffer&&Pt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Pt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Ha=!0,gl=!0)}if(B.isSkinnedMesh){Pt.setOptional(I,B,"bindMatrix"),Pt.setOptional(I,B,"bindMatrixInverse");let Sa=B.skeleton;Sa&&(Sa.boneTexture===null&&Sa.computeBoneTexture(),Pt.setValue(I,"boneTexture",Sa.boneTexture,Pe))}B.isBatchedMesh&&(Pt.setOptional(I,B,"batchingTexture"),Pt.setValue(I,"batchingTexture",B._matricesTexture,Pe),Pt.setOptional(I,B,"batchingIdTexture"),Pt.setValue(I,"batchingIdTexture",B._indirectTexture,Pe),Pt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Pt.setValue(I,"batchingColorTexture",B._colorsTexture,Pe));let sn=k.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ae.update(B,k,ka),(Ha||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,Pt.setValue(I,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(nn.envMap.value=xe,nn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),Ha&&(Pt.setValue(I,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&uT(nn,gl),te&&H.fog===!0&&$.refreshFogUniforms(nn,te),$.refreshMaterialUniforms(nn,H,G,ie,f.state.transmissionRenderTarget[b.id]),pl.upload(I,k0(Re),nn,Pe)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pl.upload(I,k0(Re),nn,Pe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Pt.setValue(I,"center",B.center),Pt.setValue(I,"modelViewMatrix",B.modelViewMatrix),Pt.setValue(I,"normalMatrix",B.normalMatrix),Pt.setValue(I,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Sa=H.uniformsGroups;for(let Ia=0,fp=Sa.length;Ia<fp;Ia++){let Os=Sa[Ia];Ge.update(Os,ka),Ge.bind(Os,ka)}}return ka}function uT(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function cT(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(b,N,k){let H=pe.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),pe.get(b.texture).__webglTexture=N,pe.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let k=pe.get(b);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};let fT=I.createFramebuffer();this.setRenderTarget=function(b,N=0,k=0){w=b,L=N,E=k;let H=!0,B=null,te=!1,he=!1;if(b){let xe=pe.get(b);if(xe.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(xe.__webglFramebuffer===void 0)Pe.setupRenderTarget(b);else if(xe.__hasExternalTextures)Pe.rebindTextures(b,pe.get(b.texture).__webglTexture,pe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ie=b.depthTexture;if(xe.__boundDepthTexture!==Ie){if(Ie!==null&&pe.has(Ie)&&(b.width!==Ie.image.width||b.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(b)}}let De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(he=!0);let Ne=pe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[N])?B=Ne[N][k]:B=Ne[N],te=!0):b.samples>0&&Pe.useMultisampledRTT(b)===!1?B=pe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?B=Ne[k]:B=Ne,R.copy(b.viewport),z.copy(b.scissor),V=b.scissorTest}else R.copy(Te).multiplyScalar(G).floor(),z.copy(qe).multiplyScalar(G).floor(),V=ct;if(k!==0&&(B=fT),ce.bindFramebuffer(I.FRAMEBUFFER,B)&&H&&ce.drawBuffers(b,B),ce.viewport(R),ce.scissor(z),ce.setScissorTest(V),te){let xe=pe.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,k)}else if(he){let xe=N;for(let De=0;De<b.textures.length;De++){let Ne=pe.get(b.textures[De]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+De,Ne.__webglTexture,k,xe)}}else if(b!==null&&k!==0){let xe=pe.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,k)}T=-1},this.readRenderTargetPixels=function(b,N,k,H,B,te,he,Se=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){ce.bindFramebuffer(I.FRAMEBUFFER,xe);try{let De=b.textures[Se],Ne=De.format,Ie=De.type;if(!be.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&k>=0&&k<=b.height-B&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(N,k,H,B,Le.convert(Ne),Le.convert(Ie),te))}finally{let De=w!==null?pe.get(w).__webglFramebuffer:null;ce.bindFramebuffer(I.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,N,k,H,B,te,he,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe)if(N>=0&&N<=b.width-H&&k>=0&&k<=b.height-B){ce.bindFramebuffer(I.FRAMEBUFFER,xe);let De=b.textures[Se],Ne=De.format,Ie=De.type;if(!be.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,je),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(N,k,H,B,Le.convert(Ne),Le.convert(Ie),0);let mt=w!==null?pe.get(w).__webglFramebuffer:null;ce.bindFramebuffer(I.FRAMEBUFFER,mt);let Bt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await b1(I,Bt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(je),I.deleteSync(Bt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,k=0){let H=Math.pow(2,-k),B=Math.floor(b.image.width*H),te=Math.floor(b.image.height*H),he=N!==null?N.x:0,Se=N!==null?N.y:0;Pe.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,he,Se,B,te),ce.unbindTexture()};let dT=I.createFramebuffer(),hT=I.createFramebuffer();this.copyTextureToTexture=function(b,N,k=null,H=null,B=0,te=null){te===null&&(B!==0?($o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let he,Se,xe,De,Ne,Ie,je,mt,Bt,Lt=b.isCompressedTexture?b.mipmaps[te]:b.image;if(k!==null)he=k.max.x-k.min.x,Se=k.max.y-k.min.y,xe=k.isBox3?k.max.z-k.min.z:1,De=k.min.x,Ne=k.min.y,Ie=k.isBox3?k.min.z:0;else{let sn=Math.pow(2,-B);he=Math.floor(Lt.width*sn),Se=Math.floor(Lt.height*sn),b.isDataArrayTexture?xe=Lt.depth:b.isData3DTexture?xe=Math.floor(Lt.depth*sn):xe=1,De=0,Ne=0,Ie=0}H!==null?(je=H.x,mt=H.y,Bt=H.z):(je=0,mt=0,Bt=0);let _t=Le.convert(N.format),Re=Le.convert(N.type),Dt;N.isData3DTexture?(Pe.setTexture3D(N,0),Dt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Pe.setTexture2DArray(N,0),Dt=I.TEXTURE_2D_ARRAY):(Pe.setTexture2D(N,0),Dt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let at=I.getParameter(I.UNPACK_ROW_LENGTH),ka=I.getParameter(I.UNPACK_IMAGE_HEIGHT),wr=I.getParameter(I.UNPACK_SKIP_PIXELS),Ha=I.getParameter(I.UNPACK_SKIP_ROWS),gl=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Lt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Lt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,De),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie);let Pt=b.isDataArrayTexture||b.isData3DTexture,nn=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let sn=pe.get(b),Sa=pe.get(N),Ia=pe.get(sn.__renderTarget),fp=pe.get(Sa.__renderTarget);ce.bindFramebuffer(I.READ_FRAMEBUFFER,Ia.__webglFramebuffer),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,fp.__webglFramebuffer);for(let Os=0;Os<xe;Os++)Pt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get(b).__webglTexture,B,Ie+Os),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get(N).__webglTexture,te,Bt+Os)),I.blitFramebuffer(De,Ne,he,Se,je,mt,he,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||pe.has(b)){let sn=pe.get(b),Sa=pe.get(N);ce.bindFramebuffer(I.READ_FRAMEBUFFER,dT),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,hT);for(let Ia=0;Ia<xe;Ia++)Pt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,B,Ie+Ia):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,B),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Sa.__webglTexture,te,Bt+Ia):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Sa.__webglTexture,te),B!==0?I.blitFramebuffer(De,Ne,he,Se,je,mt,he,Se,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(Dt,te,je,mt,Bt+Ia,De,Ne,he,Se):I.copyTexSubImage2D(Dt,te,je,mt,De,Ne,he,Se);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Dt,te,je,mt,Bt,he,Se,xe,_t,Re,Lt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,te,je,mt,Bt,he,Se,xe,_t,Lt.data):I.texSubImage3D(Dt,te,je,mt,Bt,he,Se,xe,_t,Re,Lt):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,je,mt,he,Se,_t,Re,Lt.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,je,mt,Lt.width,Lt.height,_t,Lt.data):I.texSubImage2D(I.TEXTURE_2D,te,je,mt,he,Se,_t,Re,Lt);I.pixelStorei(I.UNPACK_ROW_LENGTH,at),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ka),I.pixelStorei(I.UNPACK_SKIP_PIXELS,wr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ha),I.pixelStorei(I.UNPACK_SKIP_IMAGES,gl),te===0&&N.generateMipmaps&&I.generateMipmap(Dt),ce.unbindTexture()},this.initRenderTarget=function(b){pe.get(b).__webglFramebuffer===void 0&&Pe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Pe.setTextureCube(b,0):b.isData3DTexture?Pe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Pe.setTexture2DArray(b,0):Pe.setTexture2D(b,0),ce.unbindTexture()},this.resetState=function(){L=0,E=0,w=null,ce.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),a.unpackColorSpace=et._getUnpackColorSpace()}};var Ac=new U;function Sn(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Ac.copy(e),Ac[n]=0,Ac.normalize();let u=.5*r/(r+o),c=1-Ac.angleTo(t)/l;return Math.sign(Ac[a])===1?c*u:o/(r+o)+u+u*(1-c)}var op=class t extends Bn{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,u=new U,c=new U(e,a,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=h.length/6,y=new U,m=.5/r;for(let f=0,g=0;f<h.length;f+=3,g+=2)switch(l.fromArray(h,f),u.copy(l),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),h[f+0]=c.x*Math.sign(l.x)+u.x*s,h[f+1]=c.y*Math.sign(l.y)+u.y*s,h[f+2]=c.z*Math.sign(l.z)+u.z*s,d[f+0]=u.x,d[f+1]=u.y,d[f+2]=u.z,Math.floor(f/x)){case 0:y.set(1,0,0),p[g+0]=Sn(y,u,"z","y",s,n),p[g+1]=1-Sn(y,u,"y","z",s,a);break;case 1:y.set(-1,0,0),p[g+0]=1-Sn(y,u,"z","y",s,n),p[g+1]=1-Sn(y,u,"y","z",s,a);break;case 2:y.set(0,1,0),p[g+0]=1-Sn(y,u,"x","z",s,e),p[g+1]=Sn(y,u,"z","x",s,n);break;case 3:y.set(0,-1,0),p[g+0]=1-Sn(y,u,"x","z",s,e),p[g+1]=1-Sn(y,u,"z","x",s,n);break;case 4:y.set(0,0,1),p[g+0]=1-Sn(y,u,"x","y",s,e),p[g+1]=1-Sn(y,u,"y","x",s,a);break;case 5:y.set(0,0,-1),p[g+0]=Sn(y,u,"x","y",s,e),p[g+1]=1-Sn(y,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};var tT={type:"change"},P0={type:"start"},nT={type:"end"},lp=new yr,aT=new xn,jD=Math.cos(70*Tc.DEG2RAD),jt=new U,za=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},D0=1e-6,up=class extends xc{constructor(e,a=null){super(e,a),this.state=xt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Is.ROTATE,MIDDLE:Is.DOLLY,RIGHT:Is.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new _n,this._lastTargetPosition=new U,this._quat=new _n().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rl,this._sphericalDelta=new rl,this._scale=1,this._panOffset=new U,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new U,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e3.bind(this),this._onPointerDown=$D.bind(this),this._onPointerUp=t3.bind(this),this._onContextMenu=l3.bind(this),this._onMouseWheel=i3.bind(this),this._onKeyDown=s3.bind(this),this._onTouchStart=r3.bind(this),this._onTouchMove=o3.bind(this),this._onMouseDown=a3.bind(this),this._onMouseMove=n3.bind(this),this._interceptControlDown=u3.bind(this),this._interceptControlUp=c3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tT),this.update(),this.state=xt.NONE}update(e=null){let a=this.object.position;jt.copy(a).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=za:n>Math.PI&&(n-=za),i<-Math.PI?i+=za:i>Math.PI&&(i-=za),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),a.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=jt.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let u=new U(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(lp.origin.copy(this.object.position),lp.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lp.direction))<jD?this.object.lookAt(this.target):(aT.setFromNormalAndCoplanarPoint(this.object.up,this.target),lp.intersectPlane(aT,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>D0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>D0||this._lastTargetPosition.distanceToSquared(this.target)>D0?(this.dispatchEvent(tT),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?za/60*this.autoRotateSpeed*e:za/60/60*this.autoRotateSpeed}_getZoomScale(e){let a=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*a)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,a){jt.setFromMatrixColumn(a,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,a){this.screenSpacePanning===!0?jt.setFromMatrixColumn(a,1):(jt.setFromMatrixColumn(a,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,a){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;jt.copy(i).sub(this.target);let s=jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*a*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(a*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,a){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=a-n.top,r=n.width,o=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let a=this.domElement;this._rotateLeft(za*this._rotateDelta.x/a.clientHeight),this._rotateUp(za*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let a=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(za*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),a=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-za*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),a=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(za*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),a=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-za*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),a=!0;break}a&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),n=.5*(e.pageX+a.x),i=.5*(e.pageY+a.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),n=.5*(e.pageX+a.x),i=.5*(e.pageY+a.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let a=this._getSecondPointerPosition(e),n=e.pageX-a.x,i=e.pageY-a.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let a=this.domElement;this._rotateLeft(za*this._rotateDelta.x/a.clientHeight),this._rotateUp(za*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),n=.5*(e.pageX+a.x),i=.5*(e.pageY+a.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let a=this._getSecondPointerPosition(e),n=e.pageX-a.x,i=e.pageY-a.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+a.x)*.5,o=(e.pageY+a.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==e.pointerId){this._pointers.splice(a,1);return}}_isTrackingPointer(e){for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==e.pointerId)return!0;return!1}_trackPointer(e){let a=this._pointerPositions[e.pointerId];a===void 0&&(a=new Fe,this._pointerPositions[e.pointerId]=a),a.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let a=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[a]}_customWheelEvent(e){let a=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(a){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $D(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function e3(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function t3(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nT),this.state=xt.NONE;break;case 1:let e=this._pointers[0],a=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:a.x,pageY:a.y});break}}function a3(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=xt.DOLLY;break;case Is.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=xt.ROTATE}break;case Is.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(P0)}function n3(t){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function i3(t){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(t.preventDefault(),this.dispatchEvent(P0),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(nT))}function s3(t){this.enabled!==!1&&this._handleKeyDown(t)}function r3(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=xt.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=xt.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(P0)}function o3(t){switch(this._trackPointer(t),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=xt.NONE}}function l3(t){this.enabled!==!1&&t.preventDefault()}function u3(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c3(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sT(t,e=!1){let a=t[0].index!==null,n=new Set(Object.keys(t[0].attributes)),i=new Set(Object.keys(t[0].morphAttributes)),s={},r={},o=t[0].morphTargetsRelative,l=new ia,u=0;for(let c=0;c<t.length;++c){let h=t[c],d=0;if(a!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p])}if(e){let p;if(a)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(a){let c=0,h=[];for(let d=0;d<t.length;++d){let p=t[d].index;for(let x=0;x<p.count;++x)h.push(p.getX(x)+c);c+=t[d].attributes.position.count}l.setIndex(h)}for(let c in s){let h=iT(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in r){let h=r[c][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let p=[];for(let y=0;y<r[c].length;++y)p.push(r[c][y][d]);let x=iT(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(x)}}return l}function iT(t){let e,a,n,i=-1,s=0;for(let u=0;u<t.length;++u){let c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=c.itemSize),a!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*a}let r=new e(s),o=new da(r,a,n),l=0;for(let u=0;u<t.length;++u){let c=t[u];if(c.isInterleavedBufferAttribute){let h=l/a;for(let d=0,p=c.count;d<p;d++)for(let x=0;x<a;x++){let y=c.getComponent(d,x);o.setComponent(d+h,x,y)}}else r.set(c.array,l);l+=c.count*a}return i!==void 0&&(o.gpuType=i),o}function f3(t,e){let a=new Pi({color:12208935,map:e,side:an}),n=new Pi({color:5844768}),i=new Pi({color:11883051});function s(f,g,v,_){let C=new U(...f),L=new U(...g),E=L.clone().sub(C),w=new Wt(new nl(v,v,E.length(),10),_);w.position.copy(C).lerp(L,.5),w.quaternion.setFromUnitVectors(new U(0,1,0),E.normalize()),w.castShadow=!0,t.add(w)}function r(f){let g=new ia().setFromPoints(f.map(E=>new U(...E))),v=new U(...f[0]),_=new U(...f[1]).sub(v).normalize(),C=f.flatMap(E=>{let w=new U(...E).sub(v);return[w.dot(_)/2.14,w.z/.98]});g.setAttribute("uv",new Ot(C,2)),g.setIndex(f.length===4?[0,1,2,0,2,3]:[0,1,2]),g.computeVertexNormals();let L=new Wt(g,a);L.castShadow=L.receiveShadow=!0,t.add(L),s(f[0],f[1],.105,n),s(f[1],f[2],.09,i)}let o=[-7.16,-5.65,2.88],l=[7.16,-5.65,2.88],u=[7.16,5.65,2.88],c=[-7.16,5.65,2.88],h=[-2.4,0,5.07],d=[2.4,0,5.07];r([o,l,d,h]),r([l,u,d]),r([u,c,h,d]),r([c,o,h]),s(h,d,.13,i);let p=[-6.37,-7.28,2.72],x=[-.32,-7.28,2.72],y=[-3.345,-7.28,3.97],m=f=>[f[0],-3.1,f[2]];r([m(p),p,y,m(y)]),r([x,m(x),m(y),y]),s(y,m(y),.1,i),s(p,x,.095,n),s(p,y,.1,n),s(x,y,.1,n);for(let f=-8;f<=8;f++)s([y[0]+f*.32,-7.27,2.74],[y[0]+f*.32,-7.27,3.95-Math.abs(f)*.132],.042,n)}function rT(t,e){let a=new ic,n=new sp({alpha:!0,antialias:!0});n.setPixelRatio(Math.min(devicePixelRatio,1.6)),n.shadowMap.enabled=!0,n.shadowMap.type=ch,t.append(n.domElement);let i=new Sr(-8,8,6,-6,.1,80),s=new _a(63,1,.045,55);i.up.set(0,0,1),s.up.set(0,0,1);let r=new up(i,n.domElement);r.enablePan=!1,r.maxPolarAngle=1.47,r.minZoom=.75,r.maxZoom=3.6,r.zoomSpeed=.7,a.add(new mc(16775920,12572904,1.74));let o=new gc(16773082,2.15);o.position.set(-5,-7,13),o.castShadow=!0,Object.assign(o.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:34}),o.shadow.mapSize.set(1024,1024),o.shadow.normalBias=.018,o.shadow.bias=-3e-4,a.add(o);let l=!0,u,c="3D",h,d,p,x=new Map,y=new Map;function m(P){if(!x.has(P)){let j=new hc().load("/"+P+".png",()=>l=!0);j.wrapS=j.wrapT=Ko,j.colorSpace=Ea,j.anisotropy=4,x.set(P,j)}return x.get(P)}function f(P,j=a){let fe=new Un,re=new Map;for(let[Ee,it,I,Be,we,be,ce,Ye,pe,Pe,wt]of P){let st=(pe||"plain")+(Pe==="glass"?"Glass":"");y.has(st)||y.set(st,new Pi({vertexColors:!0,roughness:pe==="stone"?.43:.81,map:pe?m(pe):null,transparent:Pe==="glass",opacity:Pe==="glass"?.37:1,depthWrite:Pe!=="glass"}));let A=Math.min(.066,Be*.136,we*.136,be*.26),S=Ye==="cyl"?new nl(Be/2,Be/2,be,16).rotateX(Math.PI/2):Ye==="ball"?new il(Be/2,14,10):A>.009&&pe!=="lime"&&Pe!=="upper"?new op(Be,we,be,1,A):new Bn(Be,we,be);S.index&&(S=S.toNonIndexed());let F=S.attributes.position.count,Y=new Float32Array(F*3),$=new Xe("#"+ce),q=S.attributes.uv;for(let _e=0;_e<F;_e++)$.toArray(Y,_e*3),pe&&Math.max(Be,we)>2&&q.setXY(_e,q.getX(_e)*Math.max(1,Be/2.55),q.getY(_e)*Math.max(1,we/2.55));S.setAttribute("color",new da(Y,3)),S.rotateX(wt||0).translate(Ee,it,I),re.has(st)||re.set(st,[]),re.get(st).push(S)}for(let[Ee,it]of re){let I=new Wt(sT(it),y.get(Ee));I.castShadow=!Ee.endsWith("Glass"),I.receiveShadow=!0,fe.add(I);for(let Be of it)Be.dispose()}return j.add(fe),fe}f(e.home.filter(P=>!P[9]));let g=f(e.home.filter(P=>P[9]==="upper")),v=f(e.home.filter(P=>P[9]==="frame"||P[9]==="glass")),_=new Un;a.add(_),f3(_,m("clay"));let C=new Wt(new Bn(13.32,10.32,.08),new Ls({color:15854044}));C.position.z=2.88,a.add(C);let L=[];function E(P,j,fe,re,Ee,it,I,Be="box",we=""){L.push([P,j,fe,re,Ee,it,I,Be,we])}E(0,0,-.43,20,18,.2,"8ba677","box","lime");for(let P=0;P<4;P++)E(-2.98,-7.42-.43*P,-.289,2.27,.355,.08,"d1be9a","box","stone");for(let P=0;P<13;P++){let j=1.1+P*.51;E(j,-5.84,.02,.53,.53,.53,P%2?"508245":"6e993c","ball")}for(let[P,j]of[[-8,2],[8.12,2],[7.98,-5.2],[-7.93,-4.64]]){E(P,j,1.74,.245,.245,4.16,"947150","cyl");for(let fe=0;fe<11;fe++){let re=fe*2.399,Ee=new Wt(new il(1,9,6),new Pi({color:fe%2?4224840:6721080}));Ee.scale.set(1.35,.286,.089),Ee.rotation.order="ZYX",Ee.rotation.set(0,.29-.09*fe,re),Ee.position.set(P+Math.cos(re)*1.01,j+Math.sin(re)*1.01,3.53+fe*.091),Ee.castShadow=!0,_.add(Ee)}}f(L,_);let w=f(e.bot),T=new Un,M=f(e.crate);a.add(T);let R={};for(let[P,j]of Object.entries(e.rig)){let fe=f(j.parts,j.parent?R[j.parent]:T);fe.position.set(...j.offset),R[P]=fe}M.position.set(...e.barrier.slice(0,2),0);let z=new Wt(new _r(50,50),new cc({opacity:.17}));z.position.z=-.55,z.receiveShadow=!0,a.add(z);function V(P,j,fe){let re=new Wt(new uc(j,j+.063,48),new Ls({color:fe,side:an}));return re.position.z=.042,P.add(re),re}V(w,.361,361329);let X=V(T,.39,13328727);function K(P){let j=new rc(new ia,new fc({color:P,dashSize:.16,gapSize:.095}));return a.add(j),j}let W=K(421990),ie=K(12342594);function G(P,j,fe){P.geometry.dispose(),P.geometry=new ia().setFromPoints([j,...fe].map(([re,Ee])=>new U(re,Ee,.056))),P.computeLineDistances()}let le=[];function ge(P,j,fe,re,Ee=""){let it=document.createElement("span");it.className="maplabel "+Ee,it.textContent=P,t.append(it);let I=new U(j,fe,re);return le.push({tag:it,pos:I}),{tag:it,pos:I}}for(let[P,[j,fe]]of Object.entries(e.labels))ge(P,j,fe,.17);let Te=ge("H1",0,0,1.2,"pin");function qe(){d=t.clientWidth,p=t.clientHeight;let P=d/Math.max(1,p),[j,fe]={Top:[6.52,7.38],House:[6.28,10.93],Resident:[1.8,2.55]}[c]||[6.32,8.55],re=Math.max(j,fe/P);Object.assign(i,{left:-re*P,right:re*P,top:re,bottom:-re}),i.updateProjectionMatrix(),s.aspect=P,s.updateProjectionMatrix(),n.setSize(d,p),l=!0}function ct(P){c=P;let j=P==="Robot";r.enabled=!j,g.visible=P==="House"||j,v.visible=g.visible||P==="3D",_.visible=P==="House",C.visible=j,w.visible=!j,a.background=j?new Xe(11984108):null,i.position.set(...P==="Top"?[0,-.661,20]:P==="House"?[8,-23,10]:P==="Resident"?[2.8,-5,6.6]:[3,-16,18]),r.target.set(0,-.66,P==="House"?1.3:.38),i.zoom=1,r.update(),qe()}ct("3D");let yt=new ResizeObserver(qe);yt.observe(t),r.addEventListener("change",()=>l=!0);function tt(P){i.position.add(P.clone().sub(r.target)),r.target.copy(P),r.update()}function J(){if(u=requestAnimationFrame(J),!h||c==="Cameras"||document.hidden)return;let[P,j,fe]=h.pose,[re,Ee,it,I]=h.rig.root;function Be(ce,Ye,pe,Pe=!1){let wt=pe-ce[Ye],st=Pe?Math.atan2(Math.sin(wt),Math.cos(wt)):wt;Math.abs(st)>7e-4&&(ce[Ye]+=st*(Math.abs(st)>2.9?1:.38),l=!0)}Be(w.position,"x",P),Be(w.position,"y",j),Be(w.rotation,"z",fe,!0),Be(T.position,"x",re),Be(T.position,"y",Ee),Be(T.rotation,"z",I,!0),Be(R.hips.position,"z",it);for(let[ce,Ye]of Object.entries(h.rig.joints))Be(R[ce].rotation,"y",Ye);if(!l)return;let we=T.position,be=w.position;if(c==="Resident"&&tt(new U(we.x,we.y,.78)),c==="Robot"){let ce=Math.cos(w.rotation.z),Ye=Math.sin(w.rotation.z);s.position.set(be.x+.218*ce,be.y+.218*Ye,.8),s.lookAt(be.x+ce,be.y+Ye,.71)}Te.pos.set(be.x,be.y,1.18),n.render(a,c==="Robot"?s:i);for(let{tag:ce,pos:Ye}of le){let pe=Ye.clone().project(i);ce.style.left=(pe.x+1)*d/2+"px",ce.style.top=(1-pe.y)*p/2+"px",ce.hidden=!["3D","Top"].includes(c)||ce!==Te.tag&&(i.zoom>1.55||Ye.distanceTo(Te.pos)<1.47||Ye.distanceTo(we)<.96)}l=!1}return J(),{setView:ct,zoom(P){i.zoom=Tc.clamp(i.zoom*P,.75,3.6),i.updateProjectionMatrix(),l=!0},apply(P){(!h||h.t>P.t)&&(w.position.set(P.pose[0],P.pose[1],.01),T.position.set(...P.person,0),T.rotation.z=P.rig.root[3],w.rotation.z=P.pose[2],R.hips.position.z=P.rig.root[2]),!(h?.t===P.t&&h.blocked===P.blocked&&h.fallen===P.fallen)&&(h=P,X.material.color.setHex(P.fallen?15349029:13328727),M.visible=P.blocked,G(W,P.pose,P.path),G(ie,P.person,P.humanPath),l=!0)},dispose(){cancelAnimationFrame(u),yt.disconnect(),r.dispose(),a.traverse(P=>{P.geometry?.dispose(),P.material?.dispose()});for(let P of x.values())P.dispose();n.dispose(),t.replaceChildren()}}}var Mn=t=>fetch("/command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:t})}),U0=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t%60)].map(e=>("0"+e).slice(-2)).join(":"),d3={system:or,person:Ci,fall:wn,charge:gs,assist:lr,medicine:Ro,patrol:Bu,wifi:Po,block:Io,check:ms},h3=[["fall","Fall",wn,"#ca4b43","#fce9e6"],["medicine","Medicine",Ro,"#7862b5","#f0ebfd"],["assist","Assistance",lr,"#2671b3","#e5f2fe"],["block","Block path",Io,"#b17020","#fff1d8"],["offline","Internet loss",Do,"#526779","#ebeff5"],["low","Low battery",Mu,"#bf602e","#ffecdf"]];function O0({label:t,icon:e,onClick:a}){return O.default.createElement("button",{className:"square","aria-label":t,title:t,onClick:a},O.default.createElement(e,{size:18}))}function p3({s:t,layout:e,stale:a}){let n=(0,O.useRef)(),i=(0,O.useRef)(),[s,r]=(0,O.useState)("3D"),[o,l]=(0,O.useState)(!1);(0,O.useEffect)(()=>{t.engine!=="Webots"&&s==="Cameras"&&r("3D")},[t.engine,s]),(0,O.useEffect)(()=>{try{i.current=rT(n.current,e)}catch(c){console.warn("WebGL unavailable",c),l(!0)}return()=>i.current?.dispose()},[]),(0,O.useEffect)(()=>i.current?.apply(t),[t]);let u=c=>{r(c),i.current?.setView(c)};return O.default.createElement("section",{className:"panel map"},O.default.createElement("div",{className:"maphead"},O.default.createElement("h2",null,O.default.createElement("span",{className:"live",style:{background:t.paused||a?"#d99139":""}}),"Live floor plan"),O.default.createElement("div",{className:"tabs"},(o?["Plan"]:["3D","Top","Resident","Robot","House"]).concat(t.engine==="Webots"?["Cameras"]:[]).map(c=>O.default.createElement("button",{key:c,className:c===s?"selected":"",onClick:()=>u(c)},c)))),O.default.createElement("div",{className:"stage"},O.default.createElement("div",{ref:n,className:"scene","aria-label":"Interactive model of the home"}),o&&O.default.createElement("svg",{className:"flat",viewBox:"-7.35 -5.55 14.7 13"},e.home.filter(c=>!c[9]).map(([c,h,d,p,x,y,m],f)=>O.default.createElement("rect",{key:f,x:c-p/2,y:-h-x/2,width:p,height:x,fill:"#"+m})),t.blocked&&O.default.createElement("rect",{x:e.barrier[0]-e.barrier[2]/2,y:-e.barrier[1]-e.barrier[3]/2,width:e.barrier[2],height:e.barrier[3],fill:"#c57140"}),O.default.createElement("polyline",{points:[t.pose,...t.path].map(c=>c[0]+","+-c[1]).join(" "),fill:"none",stroke:"#027d73",strokeWidth:".04",strokeDasharray:".14 .08"}),O.default.createElement("circle",{cx:t.pose[0],cy:-t.pose[1],r:".27",fill:"#087469",stroke:"white",strokeWidth:".05"}),O.default.createElement("ellipse",{cx:t.person[0],cy:-t.person[1],rx:".22",ry:t.fallen?.84:.25,fill:"#cf5757"})),s==="Cameras"?O.default.createElement("div",{className:"feeds"},["front","rear"].map(c=>O.default.createElement("div",{key:c},O.default.createElement("img",{src:"/"+c+"?t="+Math.floor(t.t*3)}),O.default.createElement("small",null,c," camera")))):!o&&s!=="Robot"&&O.default.createElement("div",{className:"tools"},O.default.createElement(O0,{label:"Zoom in",icon:Ou,onClick:()=>i.current.zoom(1.2)}),O.default.createElement(O0,{label:"Zoom out",icon:Ru,onClick:()=>i.current.zoom(1/1.2)}),O.default.createElement(O0,{label:"Reset view",icon:Fu,onClick:()=>u(s)}))),O.default.createElement("div",{className:"mapfoot"},O.default.createElement("span",null,O.default.createElement("i",null),"H1 robot"),O.default.createElement("span",null,O.default.createElement("i",null),"Resident"),O.default.createElement("span",null,O.default.createElement("b",null),"Planned route"),O.default.createElement("small",null,s==="Cameras"?t.vision:s==="Robot"?"Rendered H1 view":s==="Resident"?t.activity.toLowerCase().replaceAll("_"," "):o?"2D fallback":"Drag to orbit")))}function m3({s:t,layout:e}){let[a,n]=(0,O.useState)("Bedroom"),i=t.fallen||t.activity==="RECOVERING"||t.active==="assist",s=[["sit","Sit",vu],["stand","Stand",Pu],["sleep","Sleep",bu],["wake","Wake",ku]];return O.default.createElement("section",{className:"panel resident"},O.default.createElement("div",{className:"row"},O.default.createElement("div",{className:"badge"},O.default.createElement(Ci,{size:20})),O.default.createElement("div",null,O.default.createElement("h2",null,"Resident"),O.default.createElement("small",{"aria-live":"polite"},t.waiting?"Waiting for space":t.activity.toLowerCase().replaceAll("_"," ")," \xB7 ",t.resident)),O.default.createElement("button",{className:"automatic "+(t.automatic?"on":""),"aria-pressed":t.automatic,disabled:i,onClick:()=>Mn(t.automatic?"manual":"routine")},O.default.createElement("span",null),"Routine")),O.default.createElement("div",{className:"walk"},O.default.createElement("select",{"aria-label":"Walking destination",value:a,disabled:i,onChange:r=>n(r.target.value)},e.rooms.map(r=>O.default.createElement("option",{key:r},r))),O.default.createElement("button",{disabled:i,onClick:()=>Mn("walk:"+a)},O.default.createElement(Eu,{size:16}),"Walk")),O.default.createElement("div",{className:"motions"},s.map(([r,o,l])=>O.default.createElement("button",{disabled:i,key:r,onClick:()=>Mn(r)},O.default.createElement(l,{size:17}),o))),O.default.createElement("div",{className:"rescue"},O.default.createElement("button",{disabled:t.fallen||t.activity==="RECOVERING",onClick:()=>Mn("fall")},O.default.createElement(wn,{size:15}),"Fall"),O.default.createElement("button",{disabled:i,onClick:()=>Mn("assist")},O.default.createElement(lr,{size:16}),"Request help")))}function g3({s:t,layout:e,stale:a}){let[n,i]=(0,O.useState)(!1),[s,r]=(0,O.useState)(!1),o=t.mqtt==="Connected"&&!t.offline&&!a,l=o?Po:Do;return O.default.createElement(O.default.Fragment,null,O.default.createElement("header",null,O.default.createElement("nav",null,O.default.createElement("div",{className:"logo"},O.default.createElement(wu,{size:24,strokeWidth:2.2})),O.default.createElement("strong",null,"MediCare AI"),O.default.createElement("div",{className:"divider"}),O.default.createElement("span",null,"Caregiver dashboard"),O.default.createElement("div",{className:"grow"}),O.default.createElement("div",{className:"source"},O.default.createElement(Cu,{size:16}),t.engine),O.default.createElement("div",{className:"mqtt "+(o?"":"down")},O.default.createElement(l,{size:16}),a?"Disconnected":t.offline?"Internet down":t.mqtt==="Local only"?"Local only":"MQTT "+t.mqtt.toLowerCase()))),O.default.createElement("main",null,O.default.createElement("div",{className:"bar"},O.default.createElement("h1",null,"Home overview"),O.default.createElement("div",{className:"controls"},O.default.createElement("span",{className:"clock"},O.default.createElement(Lu,{size:16}),U0(t.t)),O.default.createElement("label",null,O.default.createElement("select",{"aria-label":"Simulation scenario",value:t.scenario,onChange:u=>Mn(u.target.value)},e.cases.map(u=>O.default.createElement("option",{key:u},u))),O.default.createElement(Au,{size:16})),t.engine!=="Webots"&&O.default.createElement("button",{className:"speed",onClick:()=>Mn((t.speed===4?1:t.speed*2)+"x")},t.speed,"\xD7"),O.default.createElement("button",{className:"reset",title:"Reset simulation",onClick:()=>Mn(t.scenario)},O.default.createElement(Nu,{size:16}),"Reset"),O.default.createElement("button",{className:"primary",onClick:()=>Mn(t.paused?"resume":"pause")},t.paused?O.default.createElement(Uu,null):O.default.createElement(Du,null),t.paused?"Resume":"Pause"))),a&&O.default.createElement("div",{className:"notice"},"Controller unavailable. Showing the last received state."),t.offline&&O.default.createElement("div",{className:"notice"},"Internet failure simulated. Local controls remain available. ",t.buffered," MQTT events buffered."),O.default.createElement("div",{className:"grid"},O.default.createElement("div",{className:"left"},O.default.createElement(p3,{s:t,layout:e,stale:a}),O.default.createElement("section",{className:"panel actions"},O.default.createElement("h2",null,"Trigger an event"),O.default.createElement("div",null,h3.map(([u,c,h,d,p])=>{let x=u==="block"&&t.blocked?"clear":u==="offline"&&t.offline?"online":u;return O.default.createElement("button",{key:u,disabled:u==="fall"&&(t.fallen||t.activity==="RECOVERING"),onClick:()=>Mn(x)},O.default.createElement("i",{style:{color:d,background:p}},O.default.createElement(h,{size:20})),x==="clear"?"Clear path":x==="online"?"Reconnect":c)})))),O.default.createElement("aside",null,O.default.createElement("section",{className:"robot"},O.default.createElement("div",{className:"row"},O.default.createElement("div",{className:"avatar"},O.default.createElement(Tu,{size:26})),O.default.createElement("div",null,O.default.createElement("h2",null,"Hearth H1"),O.default.createElement("div",{className:"task"},t.paused?"Paused":t.status)),O.default.createElement("div",{className:"grow"}),!t.active&&!t.paused&&!a&&O.default.createElement("button",{className:"patrol",onClick:()=>Mn("patrol")},"Start patrol"),O.default.createElement("button",{className:"details",onClick:()=>r(!s),"aria-label":"Toggle telemetry",title:"Toggle telemetry"},s?O.default.createElement(Hu,null):O.default.createElement(or,null))),O.default.createElement("div",{className:"stats"},O.default.createElement("div",null,O.default.createElement("small",null,"Location"),O.default.createElement("strong",null,O.default.createElement(Iu,null),t.room)),O.default.createElement("div",null,O.default.createElement("small",null,"Battery"),O.default.createElement("strong",null,O.default.createElement("span",{className:"battery"},O.default.createElement("i",{style:{width:t.battery+"%",background:t.battery<21?"#ffa97b":""}})),Math.round(t.battery),"%"))),t.queue.length>0&&O.default.createElement("p",null,"Waiting \xB7 ",t.queue.join(", ")),s&&O.default.createElement("div",{className:"metrics"},"Position (",t.pose.slice(0,2).map(u=>u.toFixed(2)).join(", "),") m",O.default.createElement("br",null),"Distance traveled ",t.travel.toFixed(1)," m \xB7 ",t.plans," plans",O.default.createElement("br",null),"Nearest sensor ",Math.min(...t.ranges).toFixed(2)," m",O.default.createElement("br",null),"Resident in ",t.resident.toLowerCase()," \xB7 ",t.completed," tasks done",t.engine==="Webots"&&O.default.createElement(O.default.Fragment,null,O.default.createElement("br",null),"Front camera \xB7 ",t.vision))),O.default.createElement("section",{className:"panel alerts "+(t.fallen?"alarm":"")},t.fallen?O.default.createElement(O.default.Fragment,null,O.default.createElement(wn,null),O.default.createElement("div",null,O.default.createElement("h2",null,"Fall in ",t.resident.toLowerCase()),O.default.createElement("span",null,t.acked?"Acknowledged \xB7 drill active":"Emergency \xB7 "+U0(t.alarm_time))),!t.acked&&O.default.createElement("button",{onClick:()=>Mn("ack")},"Acknowledge")):O.default.createElement(O.default.Fragment,null,O.default.createElement("div",{className:"shield"},O.default.createElement(zu,{size:23})),O.default.createElement("div",null,O.default.createElement("h2",null,"Emergency alerts"),O.default.createElement("span",null,a?"Status unavailable":"No active alerts")))),O.default.createElement(m3,{s:t,layout:e}),O.default.createElement("section",{className:"panel history "+(n?"full":"")},O.default.createElement("div",{className:"row"},O.default.createElement("h2",null,"Activity history"),O.default.createElement("button",{onClick:()=>i(!n)},n?"Show less":"View all",O.default.createElement(Su,{size:14}))),O.default.createElement("div",{className:"entries"},t.history.map(u=>{let c=d3[u.kind]||or;return O.default.createElement("div",{key:t.scenario+u.id,className:"entry "+u.kind},O.default.createElement("i",null,O.default.createElement(c,{size:16})),O.default.createElement("span",null,u.text),O.default.createElement("time",null,U0(u.at)))}))))),O.default.createElement("footer",null,"Simulation only \xB7 No real emergency services are contacted")))}function x3(){let[t,e]=(0,O.useState)(),[a,n]=(0,O.useState)(),[i,s]=(0,O.useState)(!1);return(0,O.useEffect)(()=>{let r=!1,o=!1;async function l(){try{r||(n(await(await fetch("/layout")).json()),r=!0),e(await(await fetch("/state",{signal:AbortSignal.timeout(2500)})).json()),s(!1)}catch{s(!0)}o||setTimeout(l,145)}return l(),()=>{o=!0}},[]),t&&a?O.default.createElement(g3,{s:t,layout:a,stale:i}):O.default.createElement("main",null,i?"Waiting for controller\u2026":"Connecting to Hearth\u2026")}(0,oT.createRoot)(document.getElementById("root")).render(O.default.createElement(x3,null));})();
